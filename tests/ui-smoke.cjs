const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');

const root = process.cwd();
const mime = { '.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png' };
const server = http.createServer((req,res) => {
  const pathname = decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/,'');
  const file = path.resolve(root,relative);
  if (!file.startsWith(root + path.sep) && file !== path.join(root,'index.html')) { res.writeHead(403).end(); return; }
  fs.readFile(file,(err,data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200,{'content-type':mime[path.extname(file)] || 'application/octet-stream'}); res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(4173,'127.0.0.1',resolve));
  const browserType = process.env.BROWSER === 'webkit' ? webkit : chromium;
  const browser = await browserType.launch({headless:true});
  const context = await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
  const page = await context.newPage();
  const pageErrors=[],consoleErrors=[],failedRequests=[];
  page.on('pageerror',e=>pageErrors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text())});
  page.on('requestfailed',r=>failedRequests.push(r.url()+': '+(r.failure()?.errorText||'failed')));
  await page.route('https://telegram.org/**',route=>route.fulfill({
    status:200,contentType:'application/javascript',
    body:'window.Telegram={WebApp:{ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){},onEvent(){}}};'
  }));
  try {
    await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});
    await page.waitForTimeout(500);
    if(!(await page.locator('#app .page-title').count())){
      const state=await page.evaluate(()=>({ready:document.readyState,app:document.querySelector('#app')?.innerHTML.slice(0,1200),nav:document.querySelector('#nav')?.innerHTML,appleLoaded:window.MYDAY_APPLE_UI_PENDING===false,body:document.body.innerText.slice(0,500)})).catch(e=>({evaluateError:e.message}));
      throw new Error('Initial MYDAY screen did not render ('+(process.env.BROWSER||'chromium')+'): '+JSON.stringify({pageErrors,consoleErrors,state}));
    }
    await page.locator('#app .page-title').waitFor({timeout:5000});
    await page.locator('#app .today-section').first().waitFor({timeout:5000});
    const workDateSchema=await page.evaluate(()=>{const profile=normalizeBackup({settings:{},tasks:[],hw:[],sched:{odd:{},even:{},work:{},workDates:{'2026-12-03':[{id:'backup-once'}]}}});return {seedHas:Object.prototype.hasOwnProperty.call(seed().sched,'workDates'),backupHas:profile.sched.workDates['2026-12-03']?.[0]?.id==='backup-once'}});
    if(!workDateSchema.seedHas||!workDateSchema.backupHas) throw new Error('Date-specific work shifts must survive fresh profiles and backup restore');

    // Allow zoom and vertical scrolling while keeping the layout within the viewport.
    const viewportLock = await page.evaluate(() => ({
      viewport: document.querySelector('meta[name="viewport"]')?.content || '',
      htmlTouch: getComputedStyle(document.documentElement).touchAction,
      bodyTouch: getComputedStyle(document.body).touchAction,
      htmlOverflowX: getComputedStyle(document.documentElement).overflowX,
      bodyOverflowX: getComputedStyle(document.body).overflowX
    }));
    if(/maximum-scale|user-scalable=no/.test(viewportLock.viewport)
      || !viewportLock.htmlTouch.includes('pinch-zoom') || !viewportLock.bodyTouch.includes('pinch-zoom')
      || viewportLock.htmlOverflowX!=='hidden' || viewportLock.bodyOverflowX!=='hidden') {
      throw new Error('Mobile zoom or layout constraints are incorrect: '+JSON.stringify(viewportLock));
    }

    // A previous manual date must never become the default when MYDAY is opened again.
    await page.evaluate(() => {
      const profile = JSON.parse(localStorage.getItem('myday2') || '{}');
      profile.scheduleConfig = { ...(profile.scheduleConfig || {}), selectedDate: '2026-11-28' };
      localStorage.setItem('myday2', JSON.stringify(profile));
    });
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#app .today-section').first().waitFor({timeout:5000});
    await page.locator('#nav button').nth(1).click();
    await page.locator('.schedule-page .day-pill').first().waitFor();
    const componentStyles = await page.evaluate(() => {
      const selectors = ['.schedule-page .schedule-add', '.schedule-page .day-pill', '.schedule-page .seg-btn'];
      return selectors.map(selector => {
        const node = document.querySelector(selector);
        if (!node) return { selector, missing: true };
        const style = getComputedStyle(node);
        return { selector, radius: parseFloat(style.borderTopLeftRadius), borderWidth: parseFloat(style.borderTopWidth), paddingX: parseFloat(style.paddingLeft) + parseFloat(style.paddingRight), background: style.backgroundColor, borderStyle: style.borderTopStyle };
      });
    });
    for (const item of componentStyles) {
      const needsBorder = !item.selector.endsWith('.seg-btn');
      if (item.missing || item.radius < 5 || (needsBorder && (item.borderWidth < 1 || item.borderStyle === 'none')) || (!needsBorder && item.paddingX < 4)) {
        throw new Error('A designed schedule control lost its component styling: ' + JSON.stringify(item));
      }
    }
    const todayPill = page.locator('.schedule-page .day-pill.today');
    await todayPill.waitFor();
    if (await todayPill.getAttribute('aria-pressed') !== 'true') {
      throw new Error('Schedule did not select the actual current weekday after reopening');
    }
    const expectedDate = await page.evaluate(() => {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
    });
    await page.locator('.schedule-advanced > summary').click();
    if (await page.locator('#lab-date').inputValue() !== expectedDate) {
      throw new Error('Saved stale schedule date was not reset to today');
    }
    await page.locator('.schedule-advanced > summary').click();
    const previousDay = page.locator('.schedule-page .day-pill').nth((
      (await page.locator('.schedule-page .day-pill.today').evaluate(el => [...el.parentElement.children].indexOf(el)) + 6) % 7
    ));
    await previousDay.click();
    const selectedBeforeResume = await page.locator('.schedule-page .day-pill[aria-pressed="true"]').innerText();
    await page.evaluate(() => MYDAY_LAB.syncToday());
    const selectedAfterResume = await page.locator('.schedule-page .day-pill[aria-pressed="true"]').innerText();
    if (selectedAfterResume !== selectedBeforeResume) {
      throw new Error('Returning to MYDAY on the same date should preserve a manually selected day');
    }
    await page.locator('#nav button').nth(0).click();
    if (await page.locator('.today-page .quick-add').count()) {
      throw new Error('Redundant inline add control should be hidden on the Today screen');
    }
    if(await page.locator('#nav button svg').count()!==5) throw new Error('New SVG navigation icons did not render');
    const navStructure = await page.evaluate(() => {
      const nav = document.querySelector('#nav');
      const box = nav.getBoundingClientRect();
      const buttons = [...nav.querySelectorAll(':scope > button')].map(button => {
        const r = button.getBoundingClientRect();
        return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height};
      });
      return {children:nav.children.length,buttonCount:buttons.length,box:{left:box.left,right:box.right,top:box.top,bottom:box.bottom},buttons};
    });
    if(navStructure.children!==5 || navStructure.buttonCount!==5) throw new Error('Bottom navigation must contain exactly five direct tab buttons: '+JSON.stringify(navStructure));
    if(navStructure.buttons.some(b=>b.width<40 || b.height<44 || b.left<navStructure.box.left || b.right>navStructure.box.right || b.top<navStructure.box.top || b.bottom>navStructure.box.bottom)) {
      throw new Error('Bottom navigation contains clipped or undersized tap targets: '+JSON.stringify(navStructure));
    }
    await page.locator('#app .page-top').waitFor();
    const quickCapture=page.locator('#app .page-top button[onclick="window.MYDAY_OPEN_QUICK_ADD()"]');
    if(await quickCapture.count()!==1) throw new Error('Today screen did not expose the quick-capture action: '+JSON.stringify(await page.locator('#app').innerText()));
    await quickCapture.click();
    const sheet=page.locator('#ov .sheet');
    await sheet.waitFor();
    await page.waitForTimeout(260);
    const sheetBounds=await sheet.boundingBox();
    const vh=await page.evaluate(()=>innerHeight);
    if(!sheetBounds || sheetBounds.x<0 || sheetBounds.x+sheetBounds.width>390 || sheetBounds.y+sheetBounds.height>vh+1) throw new Error('Quick action sheet exceeds phone viewport: '+JSON.stringify({sheetBounds,vh}));
    await page.getByRole('button',{name:'＋ Добавить пару'}).click();
    await page.locator('#ov #f1').waitFor();
    if(!(await page.locator('#ov h1').innerText()).includes('Новая пара')) throw new Error('The main plus action did not open the new lesson form');
    await page.locator('#ov #f1').fill('MYDAY plus button lesson');
    await page.locator('#ov #f2').fill('09:00');
    await page.locator('#ov #f3').fill('10:30');
    await page.locator('#ov .btn').filter({hasText:'Сохранить'}).click();
    await page.locator('#f1').waitFor({state:'detached'});
    const lessonAdded=await page.evaluate(()=>Object.values(S.sched).some(bucket=>bucket&&typeof bucket==='object'&&Object.values(bucket).flat().some(x=>x.subj==='MYDAY plus button lesson')));
    if(!lessonAdded) throw new Error('The main plus button did not persist the new lesson');

    if(await page.locator('#app button[onclick="window.MYDAY_OPEN_QUICK_ADD()"]').count()!==1) throw new Error('Quick add must use the dedicated namespaced handler');

    // The same plus menu must also open the note composer.
    await page.locator('#app .page-top button[onclick="window.MYDAY_OPEN_QUICK_ADD()"]').click();
    await page.getByRole('button',{name:'＋ Записать заметку'}).click();
    await page.locator('#ov #cq').waitFor();
    await page.locator('#ov #cq').fill('MYDAY freeform note with a link https://example.com');
    const captureDefault=await page.locator('#ov #capture-kind').inputValue();
    if(captureDefault!=='i') throw new Error('Freeform capture must default to the inbox; got '+JSON.stringify(captureDefault));
    await page.getByRole('button',{name:'Сохранить'}).click();
    await page.waitForTimeout(350);
    const captureState=await page.evaluate(()=>({
      inboxText:window.S?.inbox?.[0]?.text||null,
      storedText:JSON.parse(localStorage.getItem('myday2')||'{}').inbox?.[0]?.text||null,
      dialog:!!document.querySelector('#ov'),
      toast:document.querySelector('.toast')?.innerText||''
    }));
    if(captureState.dialog)throw new Error('Quick capture did not close after save: '+JSON.stringify(captureState));
    const inboxText=await page.evaluate(()=>JSON.parse(localStorage.getItem('myday2')).inbox[0].text);
    if(inboxText!=='MYDAY freeform note with a link https://example.com') throw new Error('Freeform text was not preserved in the inbox');

    // Search must find the note and let the user promote it to a task.
    await page.evaluate(()=>search());
    await page.locator('#ov #sq').fill('MYDAY freeform note');
    await page.getByRole('button',{name:/MYDAY freeform note/}).waitFor();
    await page.getByRole('button',{name:/MYDAY freeform note/}).click();
    await page.getByText('MYDAY freeform note with a link https://example.com',{exact:true}).waitFor();

    // Search events by date/time as well as title, and open the event details.
    await page.evaluate(()=>{
      const d='2026-12-09';
      S.events.push({title:'MYDAY searchable event',date:d,time:'14:30',note:'Event detail smoke'});
      save();
      search();
    });
    await page.locator('#ov #sq').fill('14:30');
    await page.getByRole('button',{name:/MYDAY searchable event/}).waitFor();
    await page.getByRole('button',{name:/MYDAY searchable event/}).click();
    await page.getByText('Event detail smoke',{exact:true}).waitFor();
    await page.locator('#ov .sheet-close').click();
    await page.locator('.ov').waitFor({state:'detached'});

    await page.waitForTimeout(150);
    const viewports=[
      {width:320,height:740,label:'small phone'},
      {width:360,height:667,label:'compact phone'},
      {width:375,height:812,label:'iPhone size'},
      {width:390,height:844,label:'modern phone'},
      {width:393,height:852,label:'large phone'},
      {width:414,height:896,label:'large phone'},
      {width:430,height:932,label:'max phone'},
      {width:667,height:375,label:'phone landscape'},
      {width:844,height:390,label:'wide phone landscape'},
      {width:768,height:1024,label:'tablet portrait'},
      {width:820,height:1180,label:'large tablet portrait'},
      {width:1024,height:768,label:'tablet landscape'},
      {width:1280,height:800,label:'laptop'},
      {width:1440,height:900,label:'desktop'}
    ],layout=[];
    for (const viewport of viewports) {
      const {width,height,label}=viewport;
      await page.setViewportSize({width,height});
      await page.waitForTimeout(40);
      for (let tab=0;tab<5;tab++) {
        await page.locator('#nav button').nth(tab).click();
        await page.locator('#app .page-title').waitFor();
        const m=await page.evaluate(()=>({
          viewport:window.innerWidth,viewportHeight:innerHeight,
          document:document.documentElement.scrollWidth,body:document.body.scrollWidth,
          appLeft:Math.round(document.querySelector('#app').getBoundingClientRect().left),
          appRight:Math.round(document.querySelector('#app').getBoundingClientRect().right),
          appWidth:Math.round(document.querySelector('#app').getBoundingClientRect().width),
          navLeft:Math.round(document.querySelector('#nav').getBoundingClientRect().left),
          navRight:Math.round(document.querySelector('#nav').getBoundingClientRect().right),
          navTop:Math.round(document.querySelector('#nav').getBoundingClientRect().top),
          navBottom:Math.round(document.querySelector('#nav').getBoundingClientRect().bottom),
          navHeight:Math.round(document.querySelector('#nav').getBoundingClientRect().height),
          navWidth:Math.round(document.querySelector('#nav').getBoundingClientRect().width),
          navRadius:parseFloat(getComputedStyle(document.querySelector('#nav')).borderBottomLeftRadius),
          titleRight:Math.round(document.querySelector('#app .page-title').getBoundingClientRect().right),
          unnamedButtons:[...document.querySelectorAll('#app button, #nav button')].filter(el=>{
            const r=el.getBoundingClientRect();
            return r.width>0 && r.height>0 && !el.disabled && !((el.getAttribute('aria-label')||el.textContent||el.title||'').trim());
          }).map(el=>el.outerHTML.slice(0,180))
        }));
        layout.push({...m,label,tab});
        if(m.unnamedButtons.length) throw new Error('Visible buttons lack accessible names at '+label+' / tab '+tab+': '+JSON.stringify(m.unnamedButtons));
        if(m.document>width || m.body>width || m.appLeft<0 || m.appRight>width+1 || m.titleRight>width+1) {
          throw new Error('Content overflow at '+label+' / tab '+tab+': '+JSON.stringify(m));
        }
        if(m.navLeft<8 || m.navRight>width-8 || m.navWidth>width-16 || m.navHeight<48 || m.navRadius<16 || m.navTop<0 || m.navBottom>height+1) {
          throw new Error('Navigation is clipped or misplaced at '+label+' / tab '+tab+': '+JSON.stringify(m));
        }
      }
    }
    await page.setViewportSize({width:390,height:844});
    const nav=page.locator('#nav button');
    if(await nav.count()!==5) throw new Error('Expected five navigation tabs');
    const screens=[];
    for(let i=0;i<5;i++){await nav.nth(i).click();await page.locator('#app .page-title').waitFor();screens.push(await page.locator('#app .page-title').first().innerText());}
    if(!screens[1].includes('Расписание') || !screens[2].includes('Задачи') || !screens[3].includes('Учёба') || !screens[4].includes('Настройки')) throw new Error('Unexpected screen navigation: '+screens.join(' | '));

    // Advanced settings are hidden until requested, keeping the default screen quiet.
    const advanced = page.locator('.advanced-disclosure');
    if (await advanced.count() !== 1 || await advanced.evaluate(el => el.open)) {
      throw new Error('Advanced settings must be collapsed by default');
    }
    await advanced.locator('summary').click();
    await page.locator('.advanced-content').waitFor();
    if (!(await page.locator('.advanced-content').isVisible())) throw new Error('Advanced settings did not expand');
    for (const width of [320,360,390,430]) {
      await page.setViewportSize({width,height:844});
      const layout = await page.evaluate(() => {
        const panel=document.querySelector('.advanced-disclosure');
        const content=document.querySelector('.advanced-content');
        const controls=[...content.querySelectorAll('input:not([type=checkbox]),select,.advanced-actions button')];
        const bounds=controls.map(el=>{const r=el.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width}});
        return {panel:panel.getBoundingClientRect().toJSON(),scroll:document.documentElement.scrollWidth,bounds};
      });
      if(layout.scroll>width || layout.panel.left<0 || layout.panel.right>width+1 || layout.bounds.some(b=>b.left<0 || b.right>width+1 || b.width<24)) {
        throw new Error('Advanced settings overflow at '+width+'px: '+JSON.stringify(layout));
      }
    }
    await page.setViewportSize({width:390,height:844});
    const appearance=page.locator('.settings-appearance');
    await appearance.waitFor();
    const lavenderSwatch=page.getByRole('button',{name:'Акцентный цвет Лавандовый'});
    const swatches=page.locator('.settings-swatches button');
    const contrastThemes=page.locator('.theme-options button');
    if(await swatches.count()!==5) throw new Error('Expected five accessible accent colors');
    for(const themeIndex of [0,1]){
      await contrastThemes.nth(themeIndex).click();
      for(let i=0;i<5;i++){
        await swatches.nth(i).click();
        const ratio=await page.locator('html').evaluate(el=>{
          const rgb=value=>{let c;if(value.trim().startsWith('#')){let h=value.trim().slice(1);if(h.length===3)h=h.split('').map(x=>x+x).join('');c=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}else c=value.match(/[\d.]+/g).slice(0,3).map(Number);return c.map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)})};
          const lum=value=>{const c=rgb(value);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
          const style=getComputedStyle(el);
          const ratio=(x,y)=>{const a=lum(x),b=lum(y);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
          return {button:ratio(style.getPropertyValue('--accent').trim(),style.getPropertyValue('--accent-ink').trim()),text:ratio(style.getPropertyValue('--accent-2').trim(),style.getPropertyValue('--surface').trim()),muted:ratio(style.getPropertyValue('--muted').trim(),style.getPropertyValue('--surface').trim())};
        });
        if(ratio.button<4.5||ratio.text<4.5||ratio.muted<4.5) throw new Error('Text contrast is below WCAG AA: theme '+themeIndex+', swatch '+i+', ratios '+JSON.stringify(ratio));
      }
    }
    await contrastThemes.nth(2).click();
    await lavenderSwatch.click();
    const appliedAccent=await page.locator('html').evaluate(el=>({theme:el.dataset.theme,accent:getComputedStyle(el).getPropertyValue('--accent').trim()}));
    if((appliedAccent.theme==='dark'&&appliedAccent.accent!=='#c1b2ea')||(appliedAccent.theme!=='dark'&&appliedAccent.accent!=='#9b8bc7')) {
      throw new Error('The lavender accent did not apply in the active theme: '+JSON.stringify(appliedAccent));
    }
    if(await lavenderSwatch.getAttribute('aria-pressed')!=='true') throw new Error('Selected accent state is not exposed accessibly');
    const themeRow=await page.locator('.theme-options').evaluate(el=>{
      const p=el.getBoundingClientRect(),items=[...el.querySelectorAll('button')].map(b=>b.getBoundingClientRect());
      return {left:p.left,right:p.right,items:items.map(r=>({left:r.left,right:r.right,top:r.top,bottom:r.bottom}))};
    });
    if(themeRow.items.length!==3 || themeRow.items.some(r=>r.top>themeRow.items[0].top+2 || r.left<themeRow.left || r.right>themeRow.right+1)) {
      throw new Error('Theme choices are not aligned in one row: '+JSON.stringify(themeRow));
    }
    if(!(await advanced.evaluate(el=>el.open))) await advanced.locator('summary').click();
    const notifications=advanced.locator('.advanced-group').filter({hasText:'Напоминания'}).first();
    await notifications.waitFor();
    for(const width of [320,360,390,430]){
      await page.setViewportSize({width,height:844});
      const timeBox=await page.locator('#ui-morning').evaluate(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el),d=el.parentElement.querySelector('.time-control-display'),dr=d.getBoundingClientRect(),ds=getComputedStyle(d);return {left:r.left,right:r.right,width:r.width,height:r.height,opacity:s.opacity,position:s.position,pointerEvents:s.pointerEvents,display:{left:dr.left,right:dr.right,width:dr.width,height:dr.height,visibility:ds.visibility,text:d.querySelector('.time-control-value').textContent}}});
      if(timeBox.left<0 || timeBox.right>width+1 || timeBox.width>width || timeBox.height!==42 || timeBox.opacity!=='0' || timeBox.position!=='absolute' || timeBox.pointerEvents!=='auto' || timeBox.display.width>width || timeBox.display.height!==42 || timeBox.display.visibility!=='visible') throw new Error('Custom time control is oversized, invisible, or not interactive at '+width+'px: '+JSON.stringify(timeBox));
    }
    await page.setViewportSize({width:390,height:844});
    await page.locator('#ui-morning').fill('09:15');
    await page.locator('#ui-morning').dispatchEvent('change');
    await page.locator('#ui-delay').fill('35');
    await page.locator('#ui-delay').dispatchEvent('change');
    const settingsState=await page.evaluate(()=>({morning:S.settings.morning,hwDelay:S.settings.hwDelay}));
    if(settingsState.morning!=='09:15' || settingsState.hwDelay!==35) throw new Error('Advanced setting controls did not save their values: '+JSON.stringify(settingsState));
    if((await page.locator('#ui-morning').evaluate(el=>el.parentElement.querySelector('.time-control-value').textContent))!=='09:15') throw new Error('Visible custom time label did not update after changing the value');
    // Changing the week causes a full render; the expanded settings panel must stay open.
    const originalWeek=await page.locator('#ui-week').inputValue();
    await page.locator('#ui-week').selectOption(originalWeek==='odd'?'even':'odd');
    if(!(await advanced.evaluate(el=>el.open))) throw new Error('Expanded settings collapsed after changing the study week');
    await page.locator('#ui-week').selectOption(originalWeek);
    if(!(await advanced.evaluate(el=>el.open))) throw new Error('Expanded settings collapsed after restoring the study week');
    await advanced.locator('summary').click();

    // Exercise the rebuilt secondary screens from the More tab.
    await page.locator('#nav button').nth(4).click();
    await page.getByRole('button',{name:/Календарь/}).click();
    await page.locator('.calendar-grid').nth(1).waitFor();
    if(!(await page.locator('#app .page-title').innerText()).includes('Календарь')) throw new Error('Calendar screen did not open');
    await page.evaluate(()=>{const date=today(),day=new Date(date+'T12:00:00').getDay();S.sched.work[day]=[...(S.sched.work[day]||[]),{id:'weekly-duplicate-check',subj:'MYDAY duplicate shift',s:'12:00',e:'13:00'}];S.sched.workDates[date]=[...(S.sched.workDates[date]||[]),{id:'dated-duplicate-check',subj:'MYDAY duplicate shift',s:'12:00',e:'13:00'}];save();render()});
    const duplicateShiftCount=await page.locator('.task-item').filter({hasText:'MYDAY duplicate shift'}).count();
    if(duplicateShiftCount!==1) throw new Error('Calendar shows a weekly and one-off shift twice: '+duplicateShiftCount);
    const calendarNav=await page.locator('#nav').evaluate(el=>{const r=el.getBoundingClientRect(),buttons=[...el.querySelectorAll('button')].map(b=>{const x=b.getBoundingClientRect();return {left:x.left,right:x.right,top:x.top,bottom:x.bottom,width:x.width,height:x.height}});return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height,viewport:window.innerWidth,buttons,scroll:document.documentElement.scrollWidth}});
    if(calendarNav.buttons.length!==5||calendarNav.scroll>calendarNav.viewport||calendarNav.left<4||calendarNav.right>calendarNav.viewport-4||calendarNav.buttons.some(b=>b.left<calendarNav.left||b.right>calendarNav.right||b.width<40||b.height<42)) throw new Error('Bottom navigation is misaligned on Calendar: '+JSON.stringify(calendarNav));
    await page.locator('#nav button').first().click();
    await page.getByRole('button',{name:'Быстрое добавление'}).click();
    await page.getByRole('button',{name:/Добавить пару/}).click();
    await page.locator('#f1').waitFor();
    await page.locator('#f1').fill('Тестовая пара из быстрого добавления');
    await page.locator('#f2').fill('08:00');await page.locator('#f3').fill('09:30');
    await page.locator('.sheet .btn.grow').click();
    const lessonSaved=await page.evaluate(()=>Object.values(S.sched).some(group=>group&&typeof group==='object'&&Object.values(group).some(day=>Array.isArray(day)&&day.some(x=>x.subj==='Тестовая пара из быстрого добавления'))));
    if(!lessonSaved)throw new Error('Quick add lesson did not persist');
    await page.locator('#nav button').nth(1).click();
    await page.getByRole('button',{name:'Добавить занятие'}).click();
    await page.locator('#f1').waitFor();
    await page.locator('#f1').fill('Тестовая пара из расписания');
    await page.locator('#f2').fill('10:00');await page.locator('#f3').fill('11:30');
    await page.locator('.sheet .btn.grow').click();
    const scheduleLessonSaved=await page.evaluate(()=>Object.values(S.sched).some(group=>group&&typeof group==='object'&&Object.values(group).some(day=>Array.isArray(day)&&day.some(x=>x.subj==='Тестовая пара из расписания'))));
    if(!scheduleLessonSaved)throw new Error('Schedule add-lesson button did not persist a lesson');
    await page.locator('#ov').waitFor({state:'detached'});

    await page.evaluate(()=>hwPrompt());
    const afterClass=page.locator('#ov.after-class .sheet');await afterClass.waitFor();
    const afterMotion=await page.locator('#ov').evaluate(el=>({overlay:getComputedStyle(el).animationName,panel:getComputedStyle(el.querySelector('.sheet')).animationName,rect:el.querySelector('.sheet').getBoundingClientRect().toJSON(),scroll:document.documentElement.scrollWidth,viewport:window.innerWidth}));
    if(afterMotion.overlay!=='myday-overlay-in'||afterMotion.panel!=='myday-sheet-in'||afterMotion.rect.left<0||afterMotion.rect.right>afterMotion.viewport+1||afterMotion.scroll>afterMotion.viewport) throw new Error('After-class prompt animation/layout is invalid: '+JSON.stringify(afterMotion));
    await page.locator('#ov .sheet-close').click();await page.locator('#ov').waitFor({state:'detached'});
    // Verify a one-off work entry stays on its selected date and is not copied into weekly recurrence.
    await page.locator('#nav button').nth(1).click();
    await page.locator('.schedule-space-switch button').nth(1).click();
    await page.locator('#lab-date').fill('2026-12-03');await page.locator('#lab-date').dispatchEvent('change');
    await page.getByRole('button',{name:'Добавить рабочую запись'}).click();
    await page.locator('#f1').fill('Тестовая разовая смена');
    await page.locator('#f2').fill('12:00');await page.locator('#f3').fill('16:00');
    await page.locator('#f6').waitFor();
    if(await page.locator('#f6').inputValue()!=='once') throw new Error('New work entry must default to one-off');
    await page.locator('.sheet .btn.grow').click();
    const workCheck=await page.evaluate(()=>({date:MYDAY_LAB.selectedWorkDate(),dated:S.sched.workDates,weekly:S.sched.work}));
    const savedDate=(workCheck.dated[workCheck.date]||[]).some(x=>x.subj==='Тестовая разовая смена');
    const leaked=Object.values(workCheck.weekly||{}).flat().some(x=>x.subj==='Тестовая разовая смена');
    if(!savedDate||leaked)throw new Error('One-off work event leaked into weekly schedule: '+JSON.stringify(workCheck));
    await page.locator('#nav button').nth(4).click();
    await page.getByRole('button',{name:/План недели/}).click();
    await page.locator('.week-list').waitFor();
    await page.locator('#nav button').nth(4).click();
    await page.locator('.advanced-disclosure > summary').click();
    await page.getByRole('button',{name:/Статистика/}).click();
    await page.locator('.stats-bars').waitFor();
    await page.locator('#nav button').nth(4).click();
    await page.getByRole('button',{name:/Университет/}).click();
    await page.locator('#u1').waitFor();
    await page.locator('#nav button').nth(4).click();
    await page.getByRole('button',{name:/Идеи и заметки/}).click();
    await page.locator('#app .page-title').waitFor();
    const typography = await page.evaluate(() => {
      const selectors = ['body', '#app .page-title', '#app h2', '#nav button', '#app button'];
      return selectors.map(selector => { const node = document.querySelector(selector); return node ? [selector, getComputedStyle(node).fontFamily] : null; }).filter(Boolean);
    });
    if (new Set(typography.map(([, family]) => family)).size !== 1) {
      throw new Error('MYDAY typography is inconsistent: ' + JSON.stringify(typography));
    }
    await page.locator('#nav button').nth(4).click();

    const themeButtons=page.locator('.theme-options button');
    if(await themeButtons.count()!==3) throw new Error('Expected Light, Dark and System theme controls');
    await themeButtons.nth(0).click();
    if(await page.locator('html').getAttribute('data-theme')!=='light') throw new Error('Light theme did not apply');
    await themeButtons.nth(1).click();
    if(await page.locator('html').getAttribute('data-theme')!=='dark') throw new Error('Dark theme did not apply');
    await themeButtons.nth(2).click();

    await page.locator('#nav button').nth(2).click();
    await page.getByRole('button',{name:/Новая задача/}).click();
    await sheet.waitFor();
    await page.waitForTimeout(260);
    const taskBounds=await sheet.boundingBox();
    if(!taskBounds || taskBounds.x<0 || taskBounds.x+taskBounds.width>390 || taskBounds.y+taskBounds.height>vh+1) throw new Error('Task editor sheet exceeds phone viewport: '+JSON.stringify({taskBounds,vh}));
    await page.locator('#ov #f1').fill('MYDAY UI smoke task');
    await page.getByRole('button',{name:'Сохранить'}).click();
    await page.locator('.ov').waitFor({state:'detached'});
    await page.getByText('MYDAY UI smoke task',{exact:true}).waitFor();
    // Check task-screen alignment at common phone widths; no card, filter or task row may overflow.
    await page.locator('#nav button').nth(2).click();
    for (const width of [320,360,390,430]) {
      await page.setViewportSize({width,height:844});
      await page.waitForTimeout(50);
      const taskLayout=await page.evaluate(()=>{
        const root=document.querySelector('#app'),selectors=['.task-overview','.segmented','#task-cat','.task-list','.task-item'];
        const boxes=selectors.map(selector=>{const el=root.querySelector(selector);if(!el)return {selector,missing:true};const r=el.getBoundingClientRect();return {selector,left:r.left,right:r.right,width:r.width,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth}});
        return {viewport:window.innerWidth,scroll:document.documentElement.scrollWidth,boxes};
      });
      if(taskLayout.scroll>width || taskLayout.boxes.some(b=>!b.missing&&(b.left<0||b.right>width+1||b.scrollWidth>b.clientWidth+2))) throw new Error('Task layout is misaligned at '+width+'px: '+JSON.stringify(taskLayout));
    }
    await page.setViewportSize({width:390,height:844});

    await page.locator('#nav button').nth(1).click();
    await page.locator('.schedule-space-switch button').first().click();
    await page.getByRole('button',{name:/Добавить занятие/}).click();
    const lessonSheet=page.locator('#ov .sheet');
    await lessonSheet.waitFor();
    for (const width of [320,360,390,430]) {
      await page.setViewportSize({width,height:844});
      await page.waitForTimeout(80);
      const bounds=await page.evaluate(()=>{
        const sheet=document.querySelector('#ov .sheet');
        const row=sheet?.querySelector('.row');
        const fields=[...row.querySelectorAll('input')].map(el=>{
          const r=el.getBoundingClientRect();
          return {left:r.left,right:r.right,width:r.width};
        });
        const timeFields=[...sheet.querySelectorAll('.time-fields input')].map(el=>{
          const r=el.getBoundingClientRect(),cs=getComputedStyle(el),d=el.parentElement.querySelector('.time-control-display'),dr=d.getBoundingClientRect();
          return {left:r.left,right:r.right,width:r.width,opacity:cs.opacity,position:cs.position,pointerEvents:cs.pointerEvents,displayLeft:dr.left,displayRight:dr.right,displayWidth:dr.width,displayHeight:dr.height};
        });
        const s=sheet.getBoundingClientRect();
        return {sheet:{left:s.left,right:s.right,width:s.width},fields,timeFields,scroll:document.documentElement.scrollWidth};
      });
      if(bounds.sheet.left<0 || bounds.sheet.right>width+1 || bounds.scroll>width || bounds.fields.some(f=>f.left<bounds.sheet.left || f.right>bounds.sheet.right+1 || f.width<80) || bounds.timeFields.length!==2 || bounds.timeFields.some(f=>f.left<bounds.sheet.left || f.right>bounds.sheet.right+1 || f.width<100 || f.opacity!=='0' || f.position!=='absolute' || f.pointerEvents!=='auto' || f.displayLeft<bounds.sheet.left || f.displayRight>bounds.sheet.right+1 || f.displayWidth<100 || f.displayHeight!==42)) {
        throw new Error('Lesson editor fields overflow at '+width+'px: '+JSON.stringify(bounds));
      }
    }
    await page.setViewportSize({width:390,height:844});
    await page.locator('#ov #f1').fill('MYDAY UI smoke class');
    await page.locator('#ov #f2').fill('09:00');
    await page.locator('#ov #f3').fill('10:00');
    await page.getByRole('button',{name:'Сохранить'}).click();
    await page.locator('.ov').waitFor({state:'detached'});
    await page.getByText('MYDAY UI smoke class',{exact:true}).waitFor();

    // Exercise the day -> night -> recovery -> off work rotation.
    await page.locator('#nav button').nth(4).click();
    await page.locator('.advanced-disclosure > summary').click();
    await page.getByRole('button',{name:/Сменный график/}).click();
    await page.locator('#work-mode').selectOption('rotation');
    await page.locator('#work-pattern').fill('ДНОВ');
    await page.locator('#work-anchor').fill('2026-11-28');
    await page.locator('#work-day-start').fill('08:00');
    await page.locator('#work-day-end').fill('20:00');
    await page.locator('#work-night-start').fill('20:00');
    await page.locator('#work-night-end').fill('08:00');
    await page.getByRole('button',{name:'Сохранить цикл'}).click();
    await page.locator('#nav button').nth(4).click();
    await page.locator('.advanced-disclosure > summary').click();
    await page.getByRole('button',{name:/Сменный график/}).click();
    await page.getByRole('button',{name:/Открыть рабочий план/}).click();
    await page.evaluate(()=>MYDAY_LAB.selectWorkDate('2026-11-28'));
    await page.locator('.work-shift-card b').filter({hasText:'Дневная смена'}).waitFor();
    await page.locator('.work-shift-card strong').filter({hasText:'08:00–20:00'}).waitFor();
    await page.evaluate(()=>MYDAY_LAB.selectWorkDate('2026-11-29'));
    await page.locator('.work-shift-card b').filter({hasText:'Ночная смена'}).waitFor();
    await page.locator('.work-shift-card strong').filter({hasText:'20:00–08:00'}).waitFor();
    await page.evaluate(()=>MYDAY_LAB.selectWorkDate('2026-11-30'));
    await page.locator('.work-shift-card b').filter({hasText:'Отсыпной'}).waitFor();
    await page.evaluate(()=>MYDAY_LAB.selectWorkDate('2026-12-01'));
    await page.locator('.empty-state b').filter({hasText:'Выходной'}).first().waitFor();
    await page.locator('#nav button').nth(1).click();
    await page.locator('.schedule-space-switch button').nth(1).click();
    await page.evaluate(()=>MYDAY_LAB.selectWorkDate('2026-12-01'));
    await page.getByRole('button',{name:'Добавить рабочую запись'}).click();
    await page.locator('#ov #f1').fill('MYDAY rotation date override');
    await page.locator('#ov #f2').fill('14:00');
    await page.locator('#ov #f3').fill('15:00');
    await page.getByRole('button',{name:'Сохранить'}).click();
    await page.locator('.ov').waitFor({state:'detached'});
    await page.getByText('MYDAY rotation date override',{exact:true}).waitFor();

    // Sunday is visible, selectable, and renders its own schedule view on mobile.
    await page.evaluate(()=>{schedSpace='study';st=null;render()});
    await page.locator('#nav button').nth(1).click();
    const dayPills = page.locator('.day-strip .day-pill');
    if (await dayPills.count() !== 7) throw new Error('Schedule must show all seven days');
    if (!(await dayPills.last().innerText()).includes('Вс')) throw new Error('Sunday is missing from the weekly schedule strip');
    await dayPills.last().click();
    await page.locator('.schedule-day-head h2').filter({hasText:'Вс'}).waitFor();
    const sundaySelected = await page.locator('.day-strip .day-pill').last().getAttribute('aria-pressed');
    if (sundaySelected !== 'true') throw new Error('Sunday could not be selected in the schedule');

    // Add a fresh inbox note and verify local-first persistence after a full reload.
    await page.locator('#nav button').nth(0).click();
    await page.locator('#app .page-top button[onclick="window.MYDAY_OPEN_QUICK_ADD()"]').click();
    const quickMenu = await page.locator('#ov').elementHandle();
    await page.getByRole('button',{name:/Записать заметку/}).click();
    // The menu closes before the composer opens; wait for its own deferred
    // initial focus before interacting, rather than racing the old sheet.
    await page.waitForFunction(menu => !menu.isConnected, quickMenu);
    await page.waitForFunction(() => {
      const sheet = document.querySelector('#ov:not(.bye) .sheet');
      return sheet?.querySelector('#cq') && document.activeElement === sheet.querySelector('h1');
    });
    const note = page.locator('#ov:not(.bye) #cq');
    const captureKind = page.locator('#ov:not(.bye) #capture-kind');
    const saveNote = page.locator('#ov:not(.bye) .sheet button[onclick="capSave()"]');
    await note.fill('MYDAY persistent inbox note');
    if (await note.inputValue() !== 'MYDAY persistent inbox note' || await captureKind.inputValue() !== 'i') {
      throw new Error('Inbox note composer did not retain the intended text or default note type before saving');
    }
    await saveNote.scrollIntoViewIfNeeded();
    await saveNote.click();
    try {
      await page.waitForFunction(() => {
        const profile = JSON.parse(localStorage.getItem('myday2') || '{}');
        return (profile.inbox || []).some(item => item.text === 'MYDAY persistent inbox note');
      }, null, { timeout: 10000 });
    } catch (error) {
      // Only synthetic fixture state. Preserve the persistence and reload
      // assertions; never retry the save or accept a different target.
      const state = await page.evaluate(() => ({
        activeDialog: document.querySelector('#ov:not(.bye) .sheet h1')?.textContent || null,
        noteStillInComposer: document.querySelector('#cq')?.value === 'MYDAY persistent inbox note',
        captureKind: document.querySelector('#capture-kind')?.value || null,
        savedAsTask: (JSON.parse(localStorage.getItem('myday2') || '{}').tasks || []).some(item => item.title === 'MYDAY persistent inbox note'),
        storageKey: localStoreKey
      }));
      throw new Error('Inbox local-first persistence failed: ' + JSON.stringify({state,pageErrors,consoleErrors,failedRequests}), {cause:error});
    }

    const beforeReload = await page.evaluate(() => {
      const profile = JSON.parse(localStorage.getItem('myday2') || '{}');
      return {
        hasNote: (profile.inbox || []).some(item => item.text === 'MYDAY persistent inbox note'),
        hasTask: (profile.tasks || []).some(item => item.title === 'MYDAY UI smoke task'),
        hasEvent: (profile.events || []).some(item => item.title === 'MYDAY searchable event')
      };
    });
    if (!beforeReload.hasNote || !beforeReload.hasTask || !beforeReload.hasEvent) {
      throw new Error('Local profile was incomplete before reload: ' + JSON.stringify(beforeReload));
    }
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#app .page-title').waitFor({timeout:10000});
    const afterReload = await page.evaluate(() => {
      const profile = JSON.parse(localStorage.getItem('myday2') || '{}');
      return {
        hasNote: (profile.inbox || []).some(item => item.text === 'MYDAY persistent inbox note'),
        hasTask: (profile.tasks || []).some(item => item.title === 'MYDAY UI smoke task'),
        hasEvent: (profile.events || []).some(item => item.title === 'MYDAY searchable event')
      };
    });
    if (JSON.stringify(afterReload) !== JSON.stringify(beforeReload)) {
      throw new Error('Local profile changed across reload: ' + JSON.stringify({beforeReload,afterReload}));
    }

    if(pageErrors.length) throw new Error('Page errors: '+pageErrors.join(' | '));
    if(consoleErrors.length) throw new Error('Console errors: '+consoleErrors.join(' | '));
    if(failedRequests.length) throw new Error('Failed requests: '+failedRequests.join(' | '));
    console.log(JSON.stringify({result:'passed',viewport:'390x844',testedViewports:viewports,layout,screens,themes:['light','dark','system'],dialogs:['quick capture','task editor'],pageErrors,consoleErrors,failedRequests},null,2));
  } finally { await context.close(); await browser.close(); await new Promise(resolve=>server.close(resolve)); }
})().catch(error=>{console.error(error);process.exitCode=1;server.close();});
