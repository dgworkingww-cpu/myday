const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const root = process.cwd();
const mime = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png' };
const server = http.createServer((req,res) => {
  const pathname = decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
  const file = path.resolve(root,relative);
  if (!file.startsWith(root + path.sep) && file !== path.join(root,'index.html')) { res.writeHead(403).end(); return; }
  fs.readFile(file,(err,data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200,{'content-type':mime[path.extname(file)] || 'application/octet-stream'}); res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(4174,'127.0.0.1',resolve));
  const browserType = process.env.BROWSER === 'webkit' ? webkit : chromium;
  const browser = await browserType.launch({headless:true});
  const context = await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
  const page = await context.newPage();
  page.on('console', message => { if (message.type() === 'error' || /MYDAY cloud|синхронизац/i.test(message.text())) browserDiagnostics.push('console: ' + message.text()); });
  page.on('pageerror', error => browserDiagnostics.push('pageerror: ' + error.message));
  page.on('requestfailed', request => browserDiagnostics.push('requestfailed: ' + request.url() + ' · ' + (request.failure()?.errorText || 'unknown')));
  const userId = 42424242;
  const cloudUrl = 'https://rzgsctbvgzerqizfjhuq.supabase.co/functions/v1/myday-sync';
  const remoteData = {
    v:2,
    settings:{theme:'auto',morning:'07:30',timezone:'Europe/Moscow',shift:0,notif:true,hwDelay:60,notifications:{study:true,work:true,personal:true}},
    sched:{odd:{},even:{},work:{},fixed:{},cycle:{},dates:{}},
    scheduleConfig:{studyMode:'alternating',cycleWeeks:2,cycleAnchor:'',selectedDate:''},
    workConfig:{mode:'weekly',pattern:['work','work','off','off'],anchorDate:'',start:'09:00',end:'18:00',title:'Рабочая смена',exceptions:{}},
    habits:[],tasks:[{id:'cloud-task-1',title:'Task from Telegram',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0}],
    inbox:[],fired:{},done:[],uni:{name:'',url:'',login:'',notes:'',links:'',teachers:''},
    subjects:[],hw:[],exc:[],events:[],botState:{pending:null}
  };
  let revision = 7;
  const saves = [];
  const cloudRequests = [];
  let delayFirstCloudLoad = true;
  let injectConflictOnce = false;
  let injectInboxConflictOnce = false;
  const browserDiagnostics = [];
  try {
    await page.route('https://telegram.org/**',route=>route.fulfill({
      status:200,contentType:'application/javascript',
      body:'window.Telegram={WebApp:{initData:"signed-test-init-data",initDataUnsafe:{user:{id:'+userId+'}},ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){},onEvent(){}}};'
    }));
    await page.route(cloudUrl,async route=>{
      cloudRequests.push({method:route.request().method(),url:route.request().url(),body:route.request().postData() || ''});
      if(route.request().method()==='OPTIONS'){
        return route.fulfill({status:200,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info'}});
      }
      const body=route.request().postDataJSON();
      if(body.action==='load'){
        // Keep the first authenticated read in flight long enough to simulate a user edit
        // while startup is still waiting for the Telegram profile.
        if(delayFirstCloudLoad){delayFirstCloudLoad=false;await new Promise(resolve=>setTimeout(resolve,700));}
        return route.fulfill({status:200,headers:{'Access-Control-Allow-Origin':'*'},contentType:'application/json',body:JSON.stringify({data:remoteData,revision})});
      }
      if(body.action==='save'){
        saves.push(body);
        if(injectConflictOnce){
          injectConflictOnce=false;
          remoteData.tasks.push({id:'bot-race-task-'+saves.length,title:'Task from Telegram during local save',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
          if(injectInboxConflictOnce){injectInboxConflictOnce=false;remoteData.inbox.push({text:'Note from Telegram during local delete',d:'2026-12-01'});}
          revision++;
          return route.fulfill({status:409,contentType:'application/json',body:JSON.stringify({conflict:true,data:remoteData,revision})});
        }
        if(Number(body.expectedRevision)!==revision){
          return route.fulfill({status:409,contentType:'application/json',body:JSON.stringify({conflict:true,data:remoteData,revision})});
        }
        Object.keys(remoteData).forEach(key=>delete remoteData[key]);
        Object.assign(remoteData,JSON.parse(JSON.stringify(body.data)));
        revision++;
        return route.fulfill({status:200,headers:{'Access-Control-Allow-Origin':'*'},contentType:'application/json',body:JSON.stringify({ok:true,revision})});
      }
      return route.fulfill({status:400,headers:{'Access-Control-Allow-Origin':'*'},contentType:'application/json',body:JSON.stringify({error:'Unknown action'})});
    });
    await page.goto('http://127.0.0.1:4174/',{waitUntil:'domcontentloaded'});
    await page.locator('#app .page-title').waitFor({timeout:10000});
    // Simulate a genuine local edit before the initial cloud response returns.
    await page.evaluate(()=>{
      S.tasks.push({id:'local-during-load',title:'Local edit during cloud load',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
      save();
    });
    try {
      await page.waitForFunction(id=>{
        const profile=JSON.parse(localStorage.getItem('myday2:user:'+id)||'null');
        return profile?.tasks?.some(task=>task.title==='Task from Telegram') && profile?.tasks?.some(task=>task.title==='Local edit during cloud load');
      },userId,{timeout:10000});
    } catch (error) {
      const state=await page.evaluate(id=>({profile:localStorage.getItem('myday2:user:'+id),legacy:localStorage.getItem('myday2'),status:document.querySelector('[data-cloud-status]')?.textContent||'',telegram:!!(window.Telegram&&window.Telegram.WebApp&&window.Telegram.WebApp.initData)}),userId);
      throw new Error('Initial cloud profile was not loaded. State='+JSON.stringify(state)+' requests='+JSON.stringify(cloudRequests)+' diagnostics='+JSON.stringify(browserDiagnostics)+'; '+error.message);
    }
    await page.waitForFunction(()=>!cloudDirty&&!cloudSyncing,{timeout:10000});
    const initialMergeSave=saves.find(item=>item.data.tasks.some(task=>task.title==='Task from Telegram')&&item.data.tasks.some(task=>task.title==='Local edit during cloud load'));
    if(!initialMergeSave) throw new Error('A local edit made during startup was not merged with the Telegram profile before saving: '+JSON.stringify(saves.map(x=>({revision:x.expectedRevision,tasks:x.data?.tasks?.map(t=>t.title)||[]}))));
    if(cloudRequests.filter(x=>{try{return JSON.parse(x.body).action==='load'}catch(_){return false}}).length!==1) throw new Error('Initial cloud load should happen exactly once before subsequent sync operations');

    await page.evaluate(()=>{
      S.tasks.push({id:'miniapp-task-1',title:'Task from Mini App',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
      save();
    });
    await page.waitForFunction(()=>!cloudDirty&&!cloudSyncing,{timeout:10000});
    if(!saves.length || !saves.some(item=>item.data.tasks.some(task=>task.title==='Task from Mini App') && item.data.tasks.some(task=>task.title==='Task from Telegram') && item.data.tasks.some(task=>task.title==='Local edit during cloud load'))){
      throw new Error('Mini App changes were not written to the cloud profile');
    }

    // Simulate an out-of-band local cache mutation (for example, an old schema
    // default) without a user save. A clean client must still accept the newer
    // Telegram profile instead of unioning stale local records into it.
    await page.evaluate(()=>{
      const stale={...S,tasks:[...S.tasks,{id:'stale-local-cache',title:'Stale local cache record',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0}]};
      localStorage.setItem('myday2:user:42424242',JSON.stringify(stale));
    });
    remoteData.tasks.push({id:'bot-task-1',title:'Task from Telegram bot',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
    revision++;
    // Do not call cloudPull manually: verify the real 5-second background poll
    // receives bot-side writes and replaces stale clean cache state. Blur any
    // previously edited field so the client is genuinely idle and may safely pull.
    await page.evaluate(()=>{
      document.activeElement?.blur();
      // A scheduled after-class prompt is a real modal and intentionally pauses
      // background pulls; dismiss it so this test models an idle app session.
      document.querySelector("#ov .sheet-close")?.click();
    });
    await page.locator("#ov").waitFor({state:"detached"});
    try {
      await page.waitForFunction(id=>{
        const profile=JSON.parse(localStorage.getItem('myday2:user:'+id)||'null');
        return profile?.tasks?.some(task=>task.title==='Task from Telegram bot')
          && profile?.tasks?.some(task=>task.title==='Task from Mini App')
          && !profile?.tasks?.some(task=>task.title==='Stale local cache record')
          && window.S?.tasks?.some(task=>task.title==='Task from Telegram bot')
          && !window.S?.tasks?.some(task=>task.title==='Stale local cache record');
      },userId,{timeout:12000});
    } catch (error) {
      const state=await page.evaluate(id=>{
        const profile=JSON.parse(localStorage.getItem('myday2:user:'+id)||'null');
        return {
          hidden:document.hidden,activeElement:document.activeElement?.outerHTML?.slice(0,240)||'',
          sheet:!!document.querySelector('.sheet'),cloudReady,cloudDirty,cloudSyncing,cloudPulling,cloudConflict,
          cloudRevision,cloudStatus,profileTasks:profile?.tasks?.map(task=>task.title)||[],
          memoryTasks:S.tasks.map(task=>task.title)
        };
      },userId);
      throw new Error('Background Telegram sync did not replace stale cache: '+JSON.stringify({
        state,revision,remoteTasks:remoteData.tasks.map(task=>task.title),
        loadRequests:cloudRequests.filter(x=>{try{return JSON.parse(x.body).action==='load'}catch(_){return false}}).length,
        lastRequests:cloudRequests.slice(-5).map(x=>({action:JSON.parse(x.body).action,revision:JSON.parse(x.body).expectedRevision}))
      })+'; '+error.message);
    }

    await page.locator('#nav button').nth(2).click();
    await page.locator('.task-title').filter({hasText:'Task from Telegram bot'}).waitFor({timeout:5000});

    // Simulate a Telegram write landing between a Mini App edit and its cloud save.
    // The app should merge both changes and retry instead of leaving a conflict.
    injectConflictOnce=true;
    await page.evaluate(()=>{
      S.tasks.push({id:'app-race-task',title:'Task from Mini App during bot save',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
      save();
    });
    await page.waitForFunction(()=>!cloudDirty&&!cloudSyncing&&!cloudConflict,{timeout:10000});
    if(!remoteData.tasks.some(task=>task.title==='Task from Mini App during bot save')
      || !remoteData.tasks.some(task=>task.title==='Task from Telegram during local save')){
      throw new Error('Concurrent bot/app writes were not automatically merged: '+JSON.stringify(remoteData.tasks.map(x=>x.title)));
    }
    await page.waitForFunction(()=>window.S?.tasks?.some(task=>task.title==='Task from Telegram during local save'),null,{timeout:5000});

    await page.locator('.task-title').filter({hasText:'Task from Mini App during bot save'}).waitFor({timeout:5000});
    await page.locator('.task-title').filter({hasText:'Task from Telegram during local save'}).waitFor({timeout:5000});

    // A three-way merge must preserve a deliberate local deletion when the bot
    // concurrently adds an unrelated task. A plain array union would resurrect it.
    remoteData.tasks.push({id:'delete-race-task',title:'Task deleted in Mini App',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
    revision++;
    await page.evaluate(()=>cloudPull());
    await page.waitForFunction(()=>window.S?.tasks?.some(task=>task.id==='delete-race-task'),null,{timeout:5000});
    injectConflictOnce=true;
    await page.evaluate(()=>{
      S.tasks=S.tasks.filter(task=>task.id!=='delete-race-task');
      S.tasks.push({id:'local-after-delete',title:'Local task after deletion',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
      save();
    });
    await page.waitForFunction(()=>!cloudDirty&&!cloudSyncing&&!cloudConflict,{timeout:10000});
    if(remoteData.tasks.some(task=>task.id==='delete-race-task')
      || !remoteData.tasks.some(task=>task.title==='Local task after deletion')
      || !remoteData.tasks.some(task=>task.title==='Task from Telegram during local save')) {
      throw new Error('Concurrent sync resurrected a deleted task or lost an independent bot edit: '+JSON.stringify(remoteData.tasks.map(task=>task.title)));
    }

    // The opposite race matters too: a bot deletion must not be resurrected
    // just because the Mini App adds a different task before its next pull.
    remoteData.tasks.push({id:'delete-on-bot-task',title:'Task deleted in Telegram',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
    revision++;
    await page.evaluate(()=>cloudPull());
    await page.waitForFunction(()=>window.S?.tasks?.some(task=>task.id==='delete-on-bot-task'),null,{timeout:5000});
    remoteData.tasks=remoteData.tasks.filter(task=>task.id!=='delete-on-bot-task');
    revision++;
    injectConflictOnce=true;
    await page.evaluate(()=>{
      S.tasks.push({id:'local-after-bot-delete',title:'Local task after bot deletion',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
      save();
    });
    await page.waitForFunction(()=>!cloudDirty&&!cloudSyncing&&!cloudConflict,{timeout:10000});
    if(remoteData.tasks.some(task=>task.id==='delete-on-bot-task')
      || !remoteData.tasks.some(task=>task.id==='local-after-bot-delete')) {
      throw new Error('Concurrent sync resurrected a Telegram deletion or lost the local addition: '+JSON.stringify(remoteData.tasks.map(task=>task.title)));
    }

    // Inbox notes must support deletion across a concurrent Telegram write.
    // Legacy notes have no id, so their date+text identity must remain stable.
    remoteData.inbox=[{text:'Note deleted in Mini App',d:'2026-12-01'}];
    revision++;
    await page.evaluate(()=>cloudPull());
    await page.waitForFunction(()=>window.S?.inbox?.some(note=>note.text==='Note deleted in Mini App'),null,{timeout:5000});
    injectConflictOnce=true;
    injectInboxConflictOnce=true;
    await page.evaluate(()=>{
      S.inbox=S.inbox.filter(note=>note.text!=='Note deleted in Mini App');
      S.tasks.push({id:'local-after-inbox-delete',title:'Local task after inbox deletion',desc:'',space:'personal',cat:'Другое',due:'',prio:1,status:0});
      save();
    });
    await page.waitForFunction(()=>!cloudDirty&&!cloudSyncing&&!cloudConflict,{timeout:10000});
    if(remoteData.inbox.some(note=>note.text==='Note deleted in Mini App')
      || !remoteData.inbox.some(note=>note.text==='Note from Telegram during local delete')
      || !remoteData.tasks.some(task=>task.id==='local-after-inbox-delete')) {
      throw new Error('Inbox deletion sync resurrected a deleted note or lost a concurrent Telegram note: '+JSON.stringify({inbox:remoteData.inbox,tasks:remoteData.tasks.map(task=>task.title)}));
    }

    await page.locator('#nav button').nth(4).click();
    const settingsDisclosure=page.locator('.advanced-disclosure').first();
    if(!(await settingsDisclosure.evaluate(el=>el.open))) await settingsDisclosure.locator('summary').click();
    const loadCountBeforeCheck=cloudRequests.filter(x=>x.method==='POST'&&(()=>{try{return JSON.parse(x.body).action==='load'}catch(_){return false}})()).length;
    await page.locator('[data-cloud-check]').click();
    await page.waitForFunction(()=>/Связь с облаком работает/.test(document.querySelector('[data-cloud-status]')?.textContent||''),null,{timeout:5000});
    const disclosureStillOpen=await settingsDisclosure.evaluate(el=>el.open);
    if(!disclosureStillOpen) throw new Error('Checking cloud connection collapsed the expanded settings');
    const loadCountAfterCheck=cloudRequests.filter(x=>x.method==='POST'&&(()=>{try{return JSON.parse(x.body).action==='load'}catch(_){return false}})()).length;
    if(loadCountAfterCheck!==loadCountBeforeCheck+1) throw new Error('Cloud check button did not send exactly one load request');
    const result=await page.evaluate(id=>{
      const profile=JSON.parse(localStorage.getItem('myday2:user:'+id)||'{}');
      return {taskTitles:profile.tasks.map(task=>task.title),cloudStatus:document.querySelector('[data-cloud-status]')?.textContent||''};
    },userId);
    console.log(JSON.stringify({result:'passed',browser:process.env.BROWSER||'chromium',revision,saves:saves.length,cloudRequests:cloudRequests.map(x=>({method:x.method,body:x.body.slice(0,180)})),settingsDisclosurePreserved:disclosureStillOpen,...result},null,2));
  } finally {
    await context.close();
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(error=>{console.error(error);process.exitCode=1;server.close();});
