const {chromium,webkit}=require("playwright");
const {spawn}=require("node:child_process");
const assert=require("node:assert/strict");
(async()=>{
 const preview=spawn(process.execPath,["node_modules/vite/bin/vite.js","preview","--host","127.0.0.1","--port","4511","--strictPort","--bypass-lock"],{stdio:"ignore"});
 const addr="http://127.0.0.1:4511/myday/next/";
 let b;
 try{
  for(let i=0;i<60;i++){try{if((await fetch(addr)).ok)break;}catch{} await new Promise(r=>setTimeout(r,150));}
  b=await (process.env.BROWSER==="webkit"?webkit:chromium).launch({executablePath:process.env.CHROMIUM_EXECUTABLE,headless:true});
  const p=await b.newPage({viewport:{width:320,height:760},serviceWorkers:"block"});p.setDefaultTimeout(7500);
  await p.addInitScript(()=>{
   window.voiceLog=[];
   class Utterance { constructor(text){ this.text=text; } }
   Object.defineProperty(window,"SpeechSynthesisUtterance",{value:Utterance,configurable:true});
   Object.defineProperty(window,"speechSynthesis",{configurable:true,value:{
    getVoices:()=>[{lang:"en-US",localService:true},{lang:"ru-RU",localService:true,name:"fixture-ru"}],
    speak(u){window.voiceLog.push({text:u.text,lang:u.lang,voice:u.voice?.name});u.onstart?.();},
    cancel(){window.voiceLog.push({cancel:true});}
   }});
  });
  await p.route("**/backend-config.js",r=>r.fulfill({contentType:"application/javascript",body:'window.MYDAY_CONFIG={supabaseUrl:"https://quiz.test",supabaseAnonKey:"fixture",edgeFunctionName:"myday-sync"};'}));
  await p.route("https://telegram.org/**",r=>r.fulfill({contentType:"application/javascript",body:'window.Telegram={WebApp:{initData:"signed-fixture-data",initDataUnsafe:{user:{id:123456,first_name:"Дима"}},ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},onEvent(){},offEvent(){}}};'}));
  let gamePhase="lobby";
  await p.route("https://quiz.test/**",r=>{
   const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"content-type,apikey","Access-Control-Allow-Methods":"POST, OPTIONS"};
   if(r.request().method()==="OPTIONS")return r.fulfill({status:204,headers});
   if(!r.request().url().endsWith("myday-svoyak"))return r.fulfill({json:{data:null,revision:0},headers});
   const req=r.request().postDataJSON();
   assert.equal(req.initData,"signed-fixture-data");
   if(req.action!=="create")assert.equal(req.code,"ABC234");
   if(["create","join","start","pick","buzz","answer"].includes(req.action))gamePhase={create:"lobby",join:"lobby",start:"board",pick:"race",buzz:"answer",answer:"reveal"}[req.action];
   if(req.action==="create"){assert.equal(req.rules.answer,45);assert.equal(req.rules.pack,"dark");assert.equal(req.rules.bonus,false);assert.equal(req.rules.size,5);assert.ok(!req.rules.topics.includes("sports"));assert.equal(req.format,"arena");assert.equal(req.hybridArt,true);assert.equal(req.partyEdition,true);assert.equal(req.rules.typed,true);}

   return r.fulfill({headers,json:{room:{code:"ABC234",now:Date.now(),rev:2,phase:gamePhase,me:["board","race","answer","reveal"].includes(gamePhase)?0:1,host:["create","start","pick"].includes(req.action),rules:req.rules,arena:{round:2,total:3},prices:[200,400,600,800,1000],max:2,picker:0,players:[{name:"Первый",points:0},{name:"Дима",points:0,own:true}],themes:["Шлакоблокунь","Мемы декабря","География","Логика","Улики на барахолке"], seen:["race","answer","reveal"].includes(gamePhase)?[0]:[],openAt:Date.now()-1,deadline:Date.now()+23000,clue:["race","answer","reveal"].includes(gamePhase)?{cell:0,window:1,tried:[],winner:gamePhase==="reveal"?0:null,value:200,big:false,twist:"race",typed:false,tried:[]}:null,question:["race","answer","reveal"].includes(gamePhase)?{prompt:"Что это за здание?",photo:"late/a-real-duck.webp",alt:"Белое здание в форме утки",choices:["Ночная прачечная","Бывшая утиная лавка","Вокзал для чаек","Ремонт лодок"],...(gamePhase==="reveal"?{correct:1,explanation:"Фотография реального здания.",credit:"Jemattox · CC BY-SA 3.0",source:"https://commons.wikimedia.org/wiki/File:Big_Duck.JPG",license:"https://creativecommons.org/licenses/by-sa/3.0"}:{})}:null}}});
  });
  await p.goto(addr,{waitUntil:"domcontentloaded"});
  await p.locator('[data-prism-tab="games"]').click();
  await p.getByRole("button",{name:"Онлайн с друзьями",exact:true}).click();
  const hostControls=p.getByRole("button",{name:"Ведущий",exact:true});
  await hostControls.click();
  await p.waitForFunction(()=>window.voiceLog.some(x=>x.text?.startsWith("Ведущий включён")));
  await p.getByRole("group",{name:"Сколько секунд на ответ?"}).getByRole("button",{name:"45 с",exact:true}).click();
  await p.locator(".studio-select select").selectOption("dark");
  await p.getByText("Дополнительные правила",{exact:true}).click();
  await p.getByRole("checkbox",{name:/Случайный вопрос/}).uncheck();
  await p.getByText("Темы: случайные",{exact:true}).click(); await p.getByRole("button",{name:"Выбрать всё",exact:true}).click();assert.equal(await p.getByRole("button",{name:"Спорт",exact:true}).count(),0);
  await p.getByRole("button",{name:"Создать комнату",exact:true}).click();
  await p.getByRole("heading",{name:"Собираем компанию"}).waitFor();
  await p.getByText("45 с на ответ",{exact:true}).waitFor();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await p.getByRole("button",{name:"Начать игру"}).click();
  await p.getByRole("heading",{name:"Выбор вопроса",exact:true}).waitFor();
  assert.equal(await p.locator(".game-values button").count(),25);

  await p.getByRole("button",{name:"Шлакоблокунь, 200 очков",exact:true}).click();
  await p.getByRole("heading",{name:"Что это за здание?",exact:true}).waitFor();
  assert.equal(await p.locator(".arena-public-options button").count(),4);
  assert.equal(await p.locator(".arena-rebus").count(),0);
  await p.waitForFunction(()=>window.voiceLog.filter(x=>x.text==="Что это за здание?").length===1);
  await p.getByRole("button",{name:"Повторить вопрос"}).click();
  await p.waitForFunction(()=>window.voiceLog.filter(x=>x.text==="Что это за здание?").length===2);
  assert.equal(await p.evaluate(()=>window.voiceLog.filter(x=>x.text==="Что это за здание?").every(x=>x.lang==="ru-RU"&&x.voice==="fixture-ru")),true);
  const image=p.locator(".arena-hybrid-zoom img");
  await image.waitFor();
  await p.waitForFunction(()=>document.querySelector(".arena-hybrid-zoom img")?.naturalWidth>300);
  await p.getByRole("button",{name:"Рассмотреть иллюстрацию"}).click();
  await p.getByRole("dialog",{name:"Иллюстрация крупным планом"}).waitFor();
  await p.getByRole("button",{name:"Закрыть иллюстрацию"}).click();
  await p.getByText("СЕКРЕТНАЯ КЛЕТКА",{exact:true}).waitFor();
  await p.getByText("Все в кадре",{exact:true}).waitFor();
  await p.getByRole("button",{name:/Бывшая утиная лавка/}).click();
  await p.getByText("Фото"+"графия реального здания.",{exact:true}).waitFor();
  await p.getByRole("link",{name:"Оригинал",exact:true}).waitFor();
  assert.equal(await p.getByRole("button",{name:"Повторить вопрос"}).count(),0);
  assert.equal(await p.evaluate(()=>window.voiceLog.filter(x=>x.text==="Что это за здание?").length),2);
  assert.equal(await p.evaluate(()=>window.voiceLog.at(-1).cancel),true);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);

  await p.getByRole("button",{name:"К «Свояку»",exact:true}).click();
  await p.getByRole("button",{name:"Онлайн с друзьями",exact:true}).click();
  await p.getByRole("button",{name:/По коду друга/}).click();
  const field=p.getByRole("textbox",{name:"Код комнаты"});
  await field.fill("abc234");assert.equal(await field.inputValue(),"ABC234");
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await p.getByRole("button",{name:"Войти в игру",exact:true}).click();
  await p.getByRole("heading",{name:"Собираем компанию"}).waitFor();
  await p.getByText("Первый · ведущий",{exact:true}).waitFor();
  const photo=await p.request.get(addr+"svoyak/r01.jpg");
  assert.equal(photo.status(),200);
  assert.match(photo.headers()["content-type"],/image\/jpeg/);
  await p.getByRole("button",{name:"К «Свояку»",exact:true}).click();
  await p.getByRole("button",{name:"Играть",exact:true}).click();
  await p.getByRole("button",{name:"Ведущий",exact:true}).click();
  await p.getByRole("button",{name:"Открыть табло",exact:true}).click();
  await p.locator(".game-values button").first().click();
  await p.waitForFunction(()=>window.voiceLog.filter(x=>x.text&&!x.text.startsWith("Ведущий включён")).length===3);
  assert.equal(await p.getByRole("button",{name:"Повторить вопрос"}).count(),1);
  await p.getByRole("button",{name:"Ведущий",exact:true}).click();
  assert.equal(await p.getByRole("button",{name:"Повторить вопрос"}).count(),0);
  assert.equal(await p.evaluate(()=>window.voiceLog.at(-1).cancel),true);
  console.log("320px: online and local narration, one auto-read, replay, stop at reveal or mute");
 }finally{if(b)await b.close();preview.kill("SIGTERM");}
})().catch(e=>{console.error(e);process.exitCode=1;});
