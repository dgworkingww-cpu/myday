import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def open_game(b,w,g,motion):
 c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion=motion);p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game={g}]').click();return c,p,err
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,430]:
  for g in ['caption','court']:
   c,p,err=open_game(b,w,g,'reduce');btn=lambda n:p.get_by_role('button',name=n,exact=True)
   if g=='court':p.locator('.tusnya-mood-card[data-mood=party]').click()
   else:p.locator('[data-caption-mood=mix]').click()
   for _ in range(7):
    if btn('+ Игрок').is_enabled():btn('+ Игрок').click()
   names=p.locator('.np-name input'); print(w,g,'names',names.count(),flush=True)
   for i in range(names.count()):names.nth(i).fill(f'ИмяАлександровичОчень{i+1:02d}')
   btn('Играть').click();
   for j in range(3):
    btn('Пропустить раунд').click();
    if g=='court':btn('Да, пропустить').click()
    btn('Следующий раунд' if j<2 else 'Финал').click()
   expect(btn('Реванш')).to_be_visible();p.wait_for_timeout(300);p.evaluate('scrollTo(0,0)')
   d=p.evaluate('''()=>{const card=document.querySelector('.np-root .np-card');const header=card.querySelector('h2');const replay=[...card.querySelectorAll('button')].find(x=>x.textContent==='Реванш');const summary=card.querySelector('p');return {viewport:innerHeight,w:innerWidth,scrollWidth:document.documentElement.scrollWidth,summary:summary?.textContent,summaryHeight:summary?.getBoundingClientRect().height,headingY:header.getBoundingClientRect().top,replayY:replay.getBoundingClientRect().top,rows:[...card.querySelectorAll('.np-score>div')].map(e=>({h:e.getBoundingClientRect().height,w:e.getBoundingClientRect().width,scrollWidth:e.scrollWidth,txt:e.textContent})),anim:getComputedStyle(header).animationName,scoreAnim:getComputedStyle(card.querySelector('.np-score b')).animationName}}''');print(json.dumps(d,ensure_ascii=False),flush=True);p.screenshot(path=str(OUT/f'{w}-{g}-final.png'),full_page=True);assert d['summary']=='Без набранных баллов' and d['replayY']<350 and d['scrollWidth']==w and len(d['rows'])==10;assert p.locator('.np-final-standings [data-leading=true]').count()==0;assert len(set(p.locator('.np-final-player strong').all_text_contents()))==10;assert p.locator('.np-final-summary').evaluate('e=>getComputedStyle(e).animationName')=='none';btn('Реванш').click();expect(p.locator('.np-root header')).to_contain_text('1/3');assert not err,err;c.close()
  for g in ['caption','court']:
   c,p,err=open_game(b,w,g,'no-preference');btn=lambda n:p.get_by_role('button',name=n,exact=True)
   if g=='court':p.locator('.tusnya-mood-card[data-mood=party]').click()
   else:p.locator('[data-caption-mood=mix]').click()
   names=p.locator('.np-name input');assert names.count()==3
   for i in range(3):names.nth(i).fill(f'ИмяАлександровичОчень{i+1:02d}')
   btn('Играть').click();p.clock.install()
   for rnd in range(3):
    if g=='court':
     btn('Начать защиту').click();btn('Защита окончена').click()
     for _ in range(2):btn('Телефон у меня').click();btn('Оправдать').click()
    else:
     for i in range(3):
      btn('Телефон у меня').click();text=p.get_by_label('Твоя подпись');text.fill(f'Подпись {i}');expect(btn('Скрыть и передать')).to_be_enabled();btn('Скрыть и передать').click()
     for i in range(3):
      btn('Телефон у меня').click();p.locator('.caption-photo').wait_for();p.wait_for_function("document.querySelector('.caption-photo')?.naturalWidth>0 && [...document.querySelectorAll('.np-vote')].filter(e=>!e.disabled).length===2");p.get_by_role('button',name=f'Подпись {(i+1)%3}',exact=True).click()
    btn('Следующий раунд' if rnd<2 else 'Финал').click()
   expect(btn('Реванш')).to_be_visible();p.clock.fast_forward(500)
   expect(p.locator('.np-final-summary')).to_contain_text('Ничья · 3 лидера');assert p.locator('.np-final-standings [data-leading=true]').count()==3
   vals=p.locator('.np-score b').all_text_contents();assert vals==(['3','3','3'] if g=='caption' else ['1','1','1']),vals
   assert p.locator('.np-final-summary').evaluate('e=>getComputedStyle(e).animationName')=='np-final-arrive';assert p.evaluate('document.documentElement.scrollWidth===innerWidth');assert p.locator('.np-final-actions button').evaluate_all('xs=>xs.every(e=>e.getBoundingClientRect().height>=44)');assert len(set(p.locator('.np-final-player strong').all_text_contents()))==3
   p.screenshot(path=str(OUT/f'{w}-{g}-positive.png'),full_page=True);btn('Реванш').click();expect(p.locator('.np-root header')).to_contain_text('1/3');assert not err,err;print(w,g,'positive tie 3 players score',vals,'actual replay PASS',flush=True);c.close()
 b.close()
