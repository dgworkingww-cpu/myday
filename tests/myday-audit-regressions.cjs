// Regression tests for the December 2026 audit hardening:
// quick-add date guessing, attachment sanitization, stale-toast undo safety,
// quick-add workspace filing, and the per-URL service-worker navigation cache.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const mime = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png' };

const { chromium } = require('playwright');
const server = http.createServer((req,res) => {
  const pathname = decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const file = path.resolve(root,relative);
  if (!file.startsWith(root + path.sep) && file !== path.join(root,'index.html')) { res.writeHead(403).end(); return; }
  fs.readFile(file,(err,data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200,{'content-type':mime[path.extname(file)] || 'application/octet-stream'}); res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(4193,'127.0.0.1',resolve));
  const browser = await chromium.launch({headless:true});
  const context = await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
  const page = await context.newPage();
  const pageErrors=[],consoleErrors=[];
  page.on('pageerror',e=>pageErrors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text())});
  await page.route('https://telegram.org/**',route=>route.fulfill({
    status:200,contentType:'application/javascript',
    body:'window.Telegram={WebApp:{ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){},onEvent(){}}};'
  }));
  await page.addInitScript(() => {
    const profile = {
      v:2, settings:{theme:'dark',morning:'07:30',notifications:{study:true,work:true,personal:true,updates:true}},
      sched:{odd:{},even:{},work:{},workDates:{},fixed:{},cycle:{},dates:{}},
      scheduleConfig:{studyMode:'alternating',cycleWeeks:2,cycleAnchor:'',selectedDate:''},
      workConfig:{mode:'weekly',pattern:['work','work','off','off'],anchorDate:'',start:'09:00',end:'18:00',title:'Рабочая смена',exceptions:{}},
      habits:[],tasks:[],inbox:[],fired:{},done:[],uni:{name:'',url:'',login:'',notes:'',links:'',teachers:''},subjects:[],hw:[],exc:[],events:[]
    };
    localStorage.setItem('myday2',JSON.stringify(profile));
  });
  try {
    await page.goto('http://127.0.0.1:4193/',{waitUntil:'domcontentloaded'});
    await page.locator('#app .page-title').waitFor({timeout:8000});

    const results = await page.evaluate(() => {
      const out = {};
      // 1. "завтрак" must no longer be read as "завтра".
      out.breakfastGuess = guess('Купить завтрак');
      out.tomorrowGuess = guess('Позвонить маме завтра');
      // 2. Attachment sanitization drops hostile sources, keeps valid ones.
      const sanitized = normalizeProfile({hw:[
        {id:'a',title:'Хостильное фото',photos:['javascript:alert(1)','<script>alert(2)</script>']},
        {id:'b',title:'Картинка',photos:['data:image/png;base64,iVBORw0KGgo=','https://example.com/photo.png']},
        {id:'c',title:'Файл',files:[{name:'x.pdf',data:'data:application/pdf;base64,JVBERi0='},{name:'bad',data:'javascript:alert(3)'}]}
      ]});
      out.hostileDropped = sanitized.hw[0].photos.length === 0;
      out.validKept = sanitized.hw[1].photos.length === 2;
      out.fileKept = sanitized.hw[2].files.length === 1 && sanitized.hw[2].files[0].name === 'x.pdf';
      // 3. Stale toast undo on a deleted item must not crash.
      let togOk = true;
      try { tog('t','missing-id-xyz'); } catch (_) { togOk = false; }
      out.togMissingSafe = togOk;
      // 4. Quick add files personal entries into the personal workspace (fallback UI path).
      S.tasks = [];
      document.body.insertAdjacentHTML('beforeend','<input id="qa">');
      const qa = document.querySelector('#qa');
      qa.value = 'Помыть машину';
      qadd();
      out.qaddSpace = S.tasks[0] && S.tasks[0].space;
      S.tasks = [];
      document.querySelector('#qa').remove();
      return out;
    });
    const tomorrow = (await page.evaluate(() => { const d=new Date();d.setDate(d.getDate()+1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }));
    const checks = [
      ['breakfast guess stays undated', results.breakfastGuess === ''],
      ['tomorrow guess still works', results.tomorrowGuess === tomorrow],
      ['hostile photo sources dropped', results.hostileDropped === true],
      ['valid photo sources kept', results.validKept === true],
      ['safe document kept', results.fileKept === true],
      ['tog() on missing item is safe', results.togMissingSafe === true],
      ['quick add files non-study items as personal', results.qaddSpace === 'personal'],
      ['no page errors', pageErrors.length === 0],
      ['no console errors', consoleErrors.length === 0]
    ];
    const failed = checks.filter(([,ok]) => !ok);
    if (failed.length) throw new Error('Audit regressions failed: ' + JSON.stringify({failed,results,pageErrors,consoleErrors}));

    const offline = await browser.newContext();
    try {
      const offlinePage = await offline.newPage();
      await offlinePage.route('https://telegram.org/**', route => route.fulfill({ status: 200, body: '' }));
      await offlinePage.goto('http://127.0.0.1:4193/', { waitUntil: 'domcontentloaded' });
      await offlinePage.waitForFunction(() => !!navigator.serviceWorker.controller);
      await offlinePage.goto('http://127.0.0.1:4193/ocr.html?from=next', { waitUntil: 'domcontentloaded' });
      await offline.setOffline(true);
      await offlinePage.goto('http://127.0.0.1:4193/?v=offline', { waitUntil: 'domcontentloaded' });
      await offlinePage.locator('#app .page-title').waitFor();
      await offlinePage.goto('http://127.0.0.1:4193/ocr.html?from=next&v=offline', { waitUntil: 'domcontentloaded' });
      if (await offlinePage.locator('#app').count()) {
        throw new Error('Offline OCR returned the planner shell');
      }
      await offlinePage.locator('#file').waitFor({ state: 'attached' });
      checks.push(['offline planner and OCR keep separate documents', true]);
    } finally {
      await offline.close();
    }
    const css = fs.readFileSync(path.join(root,'design-system.css'),'utf8');
    for (const token of ['.sheet-close{width:44px','[data-theme="dark"] #nav{border-color']) {
      if (!css.includes(token)) throw new Error('Audit CSS hardening missing: ' + token);
    }
    const ocr = fs.readFileSync(path.join(root,'ocr.html'),'utf8');
    if (!ocr.includes('function sanitizeAnalysis')) throw new Error('OCR page must sanitize AI proposals before saving');
    const index = fs.readFileSync(path.join(root,'index.html'),'utf8');
    if (!index.includes('src="${e(p)}"')) throw new Error('Homework photo src must be escaped in detail()');
    console.log(JSON.stringify({result:'passed',tests:checks.map(([name])=>name),pageErrors,consoleErrors},null,2));
  } finally {
    await browser.close();
    server.close();
  }
})().catch(err => { console.error(err.message); process.exit(1); });
