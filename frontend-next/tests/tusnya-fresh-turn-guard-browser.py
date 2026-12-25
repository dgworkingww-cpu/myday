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
 c=b.new_context(viewport={'width':w,'height':650},has_touch=True,is_mobile=True,reduced_motion=motion);p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game={g}]').click();local=p.locator('[data-mode=local]');
 if local.count() and local.first.is_visible():local.first.click()
 p.locator('.tusnya-mood-card[data-mood=party]').click();return c,p,err
def geom(p):return p.evaluate('''()=>{let stage=document.querySelector('.fg-stage,.tg-stage');let head=stage.querySelector('h2');let buttons=[...stage.querySelectorAll('button')];return {scrollY:scrollY,headingY:head.getBoundingClientRect().top,heading:head.textContent,kicker:stage.querySelector('.tg-kicker')?.textContent,viewport:innerHeight,w:innerWidth,scrollWidth:document.documentElement.scrollWidth,buttons:buttons.map(e=>({label:e.textContent.trim(),y:Math.round(e.getBoundingClientRect().top),height:Math.round(e.getBoundingClientRect().height),width:Math.round(e.getBoundingClientRect().width)})),rows:[...stage.querySelectorAll('.fg-sync-card,.tg-rank-list>div')].map(e=>({w:e.clientWidth,scrollWidth:e.scrollWidth,h:e.clientHeight,text:e.textContent}))}}''')
def shot(p,w,g,s):
 print(w,g,s,json.dumps(geom(p),ensure_ascii=False),flush=True);p.screenshot(path=str(OUT/f'{w}-{g}-{s}.png'),full_page=False)
def double(b):b.evaluate('e=>{e.click();e.click()}')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,430]:
  motion='reduce' if w!=390 else 'no-preference';c,p,err=open_game(b,w,'sync',motion);btn=lambda n:p.get_by_role('button',name=n,exact=True)
  for _ in range(7):btn('＋ Добавить игрока').click()
  for i,e in enumerate(p.locator('.tg-name input').all()):e.fill(f'ИмяАлександровичОчень{i+1:02d}')
  btn('Играть').click();double(btn('Голосовать'))
  for n in range(10):
   expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ИГРОК {n+1} ИЗ 10');double(btn('Мне можно смотреть'));expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ГОЛОС {n+1}/10');double(p.locator('.fg-choice').first)
  expect(btn('Следующий вопрос')).to_be_visible();p.wait_for_timeout(300);p.evaluate('scrollTo(0,0)');shot(p,w,'sync','result-top');d=geom(p);next_y=next(x['y'] for x in d['buttons'] if x['label']=='Следующий вопрос');assert next_y+54<=650,(next_y,d);assert p.locator('.fg-sync-card').count()==10;assert p.locator('.fg-points').all_text_contents()==['+9']*10;assert p.get_by_role('button',name='Скучно',exact=True).count()==1
  double(btn('Следующий вопрос'));expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text('ВОПРОС 2/5');shot(p,w,'sync','next');
  for j in range(2,6):
   expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ВОПРОС {j}/5');double(btn('Пропустить вопрос'))
  expect(btn('Реванш')).to_be_visible();p.evaluate('scrollTo(0,0)');shot(p,w,'sync','recap');assert p.locator('.tg-score-amount').evaluate_all("xs=>xs.map(e=>Number(e.firstChild.textContent))")==[9]*10;assert next(x['y'] for x in geom(p)['buttons'] if x['label']=='Реванш')+54<=650;double(btn('Реванш'));expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text('ВОПРОС 1/5');assert not err,err;c.close();print(w,'SYNC PASS actual ten long names, ten ordered duplicate-vote handoffs, one scored round9 each, next in viewport, four skip cards, recap/replay, feedback retained',flush=True)
  c,p,err=open_game(b,w,'flag',motion);btn('Играть').click()
  for rnd in range(1,6):
   expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ВОПРОС {rnd}/5');double(btn('Голосовать'))
   for n in range(3):
    expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ИГРОК {n+1} ИЗ 3')
    if n==1 and rnd==1:shot(p,w,'flag','double-first-vote')
    double(btn('Мне можно смотреть'));expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ГОЛОС {n+1}/3');double(p.locator('.fg-choice').nth(n))
   expect(p.locator('.fg-poll-totals b')).to_have_text(['1','1','1']);double(btn('Следующий вопрос' if rnd<5 else 'Итоги партии'))
  expect(p.locator('.fg-poll-totals b')).to_have_text(['5','5','5']);double(btn('Реванш'));expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text('ВОПРОС 1/5');assert not err,err;c.close();print(w,'FLAG PASS five questions, each three ordered votes, exact1/1/1 per round, final5/5/5, replay',flush=True)
  c,p,err=open_game(b,w,'identity',motion);btn('Играть').click();p.clock.install()
  for turn in range(1,4):
   expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ХОД {turn}/3')
   if turn==2:shot(p,w,'identity','double-next')
   if turn==3:double(btn('Пропустить ход'))
   else:
    double(btn('Остальные готовы посмотреть'));secret=p.locator('.fg-stage h2').inner_text();double(btn('Скрыть слово и начать'));expect(p.locator('.fg-stage h2')).to_have_text('Задавай вопросы «да» или «нет»');assert not p.get_by_text(secret,exact=True).is_visible()
    if turn==1:double(btn('Угадал!'))
    else:
     p.clock.fast_forward(46000);expect(btn('Показать карточку')).to_be_visible();double(btn('Показать карточку'))
   expect(btn('Следующий игрок' if turn<3 else 'Финальные итоги')).to_be_visible();assert sum(p.locator('.tg-score-amount').evaluate_all("xs=>xs.map(e=>Number(e.firstChild.textContent))"))==1;double(btn('Следующий игрок' if turn<3 else 'Финальные итоги'))
  expect(btn('Реванш')).to_be_visible();assert p.locator('.tg-score-amount').evaluate_all("xs=>xs.map(e=>Number(e.firstChild.textContent))")==[1,0,0];assert p.locator('.fg-stage .fg-story').count()==3;shot(p,w,'identity','recap');double(btn('Реванш'));expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text('ХОД 1/3');assert not err,err;c.close();print(w,'IDENTITY PASS ordered all3, duplicate buttons/score, real deadline expiry, voluntary skip, exact 1/0/0 and3 history, secret not shown in play, replay',flush=True)
 b.close()
