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
  let gamePhase="lobby",mediaKind="audio",opened=0,lastCell=0;
  await p.route("https://quiz.test/**",r=>{
   const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"content-type,apikey","Access-Control-Allow-Methods":"POST, OPTIONS"};
   if(r.request().method()==="OPTIONS")return r.fulfill({status:204,headers});
   if(!r.request().url().endsWith("myday-svoyak"))return r.fulfill({json:{data:null,revision:0},headers});
   const req=r.request().postDataJSON();
   assert.equal(req.initData,"signed-fixture-data");
   if(req.action!=="create")assert.equal(req.code,"ABC234");
   if(["create","join","start","pick","buzz","answer","next"].includes(req.action))gamePhase={create:"lobby",join:"lobby",start:"board",pick:"race",buzz:"answer",answer:"reveal",next:"board"}[req.action];
   if(req.action==="pick"){opened++;lastCell=req.cell;mediaKind=opened===1?"audio":"video";}
   if(req.action==="create"){assert.equal(req.rules.answer,45);assert.equal(req.rules.pack,"dark");assert.equal(req.rules.bonus,false);assert.equal(req.rules.size,5);assert.ok(!req.rules.topics.includes("sports"));assert.equal(req.format,"arena");assert.equal(req.hybridArt,true);assert.equal(req.partyEdition,true);assert.equal(req.rules.typed,true);}

   return r.fulfill({headers,json:{room:{code:"ABC234",now:Date.now(),rev:opened,phase:gamePhase,me:["board","race","answer","reveal"].includes(gamePhase)?0:1,host:req.action!=="join",rules:req.rules,arena:{round:2,total:3},prices:[200,400,600,800,1000],max:2,picker:0,players:[{name:"Первый",points:0},{name:"Дима",points:0,own:true}],themes:["Шлакоблокунь","Мемы декабря","География","Логика","Улики на барахолке"], seen:["race","answer","reveal"].includes(gamePhase)?[0]:[],openAt:Date.now()-1,deadline:Date.now()+23000,clue:["race","answer","reveal"].includes(gamePhase)?{cell:lastCell,window:1,tried:[],winner:gamePhase==="reveal"?0:null,value:200,big:false,twist:"race",typed:false,tried:[]}:null,question:["race","answer","reveal"].includes(gamePhase)?{prompt:mediaKind==="audio"?"Что за мелодия?":"Что за фильм?",media:{kind:mediaKind,file:mediaKind==="audio"?"media/beat-01.mp3":"media/short-v071.mp4"},choices:["Ночная прачечная","Бывшая утиная лавка","Вокзал для чаек","Ремонт лодок"],...(gamePhase==="reveal"?{correct:1,explanation:"Фотография реального здания.",credit:"Jemattox · CC BY-SA 3.0",source:"https://commons.wikimedia.org/wiki/File:Big_Duck.JPG",license:"https://creativecommons.org/licenses/by-sa/3.0"}:{})}:null}}});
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
  await p.getByRole("heading",{name:"Что за мелодия?"}).waitFor();
  await p.waitForFunction(()=>window.voiceLog.some(x=>x.text==="Что за мелодия?"));
  await p.locator("audio").evaluate(a=>{a.muted=true;return a.play();});
  await p.waitForFunction(()=>document.querySelector("audio")?.currentTime>0.15);
  assert.equal(await p.evaluate(()=>window.voiceLog.at(-1).cancel),true);
  await p.getByRole("button",{name:"Повторить вопрос"}).click();
  assert.equal(await p.locator("audio").evaluate(a=>a.paused),true);
  await p.getByRole("button",{name:/Бывшая утиная лавка/}).click();
  await p.getByRole("button",{name:"Дальше"}).click();
  await p.getByRole("button",{name:"Шлакоблокунь, 400 очков",exact:true}).click();
  await p.getByRole("heading",{name:"Что за фильм?"}).waitFor();
  await p.locator("video").evaluate(v=>{v.muted=true;return v.play();});
  await p.waitForFunction(()=>document.querySelector("video")?.currentTime>0.15);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  assert.equal(await p.locator("video").evaluate(v=>v.playsInline&&v.videoWidth===320&&v.videoHeight===568),true);
  console.log("320px: original beat and vertical short play; screen fits; narrator/media do not overlap");
 }finally{if(b)await b.close();preview.kill("SIGTERM");}
})().catch(e=>{console.error(e);process.exitCode=1;});
