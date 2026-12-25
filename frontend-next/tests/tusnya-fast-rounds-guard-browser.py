"""Actual local mobile fast games: complete turns, duplicate actions, real timer expiry, replay. Browser clock simulates waiting only; no external endpoints or protected media."""
import os,re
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
def shot(p,w,g,s):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(OUT/f'{w}-{g}-{s}.png'))
def double(b):b.evaluate('e=>{e.click();e.click()}')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  for game in ['charades','alias','five','wrong']:
   c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game={game}]').click();p.locator('.tusnya-mood-card[data-mood=party]').click()
   btn=lambda name:p.get_by_role('button',name=name,exact=True)
   if game=='wrong':btn('Продолжить').click()
   if game in ('charades','alias'):
    btn('30 сек').click();p.locator('.pg-panel .pg-options').last.get_by_role('button',name='2',exact=True).click()
   elif game=='five':p.locator('.pg-panel .pg-options').last.get_by_role('button',name='2',exact=True).click()
   btn('Играть').click();shot(p,w,game,'ready');p.clock.install()
   if game in ('charades','alias'):
    start='Начать показ' if game=='charades' else 'Начать'
    teams=[]
    for turn in range(1,5):
     expect(p.locator('.pg-step')).to_have_text(f'ХОД {turn} / 4')
     team=p.locator('.pg-stage h2').inner_text();teams.append(team)
     double(btn(start));expect(btn('Угадали')).to_be_visible();shot(p,w,game,f'play-{turn}');double(btn('Угадали'))
     # On odd turns manually end; even turns let timer expire with confirmation open.
     btn('Закончить ход').click()
     if turn%2:double(btn('Закончить ход'))
     else:p.clock.fast_forward(31000)
     expect(btn('Продолжить')).to_be_visible();expect(p.locator('.pg-stage h2')).to_contain_text('+1 за ход');shot(p,w,game,f'summary-{turn}');double(btn('Продолжить'))
    expect(btn('Реванш')).to_be_visible();assert teams[0]==teams[2] and teams[1]==teams[3] and teams[0]!=teams[1],teams
    assert p.locator('.pg-scene-table b').all_text_contents()==['2','2'];shot(p,w,game,'final');btn('Реванш').click();expect(p.locator('.pg-step')).to_have_text('ХОД 1 / 4');assert p.locator('.pg-scene-table b').all_text_contents()==['0','0']
    double(btn(start));expect(btn('Угадали')).to_be_visible();btn('Закончить ход').click();btn('Закончить ход').click();btn('Продолжить').click();expect(p.locator('.pg-step')).to_have_text('ХОД 2 / 4')
    print(w,game,'PASS 4 ordered turns, manual/timeout, exact tie 2/2, replay resets to 0/0, ordinary retry next2',flush=True)
   elif game=='five':
    for turn in range(1,7):
     expect(p.locator('.pg-truth-player')).to_contain_text(f'Ход {turn} / 6')
     if turn==1:
      double(btn('Старт'));expect(btn('Все три названы')).to_be_visible();shot(p,w,game,'play');double(btn('Все три названы'))
     elif turn==2:
      btn('Старт').click();p.clock.fast_forward(6000);expect(btn('Успел')).to_be_visible();shot(p,w,game,'judge');double(btn('Успел'))
     elif turn==3:double(btn('Пропустить ход'))
     elif turn==4:
      btn('Старт').click();p.clock.fast_forward(6000);expect(btn('Не успел')).to_be_visible();double(btn('Не успел'))
     elif turn==5:
      btn('Старт').click();double(btn('Не получилось'))
     else:btn('Пропустить ход').click()
    expect(p.get_by_role('heading',name='Финальное табло')).to_be_visible();assert p.locator('.pg-scene-table b').all_text_contents()==['1','1','0'];shot(p,w,game,'final')
    btn('Реванш').click();expect(p.locator('.pg-truth-player')).to_contain_text('Ход 1 / 6');btn('Старт').click();btn('Все три названы').click();expect(p.locator('.pg-truth-player')).to_contain_text('Ход 2 / 6')
    print(w,game,'PASS 6 ordered turns, ready/active/judge double, timer expiry, score1/1/0, replay ordinary next2',flush=True)
   else:
    btn('10 с').click();double(btn('Начать блиц'))
    for turn in range(1,5):
     expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ХОД {turn}/4');expect(p.locator('.tg-stage h2')).to_contain_text(f'Игрок {turn}')
     double(btn('Старт'));expect(btn('Неправильно! +1')).to_be_visible();shot(p,w,game,f'play-{turn}')
     double(btn('Неправильно! +1'));p.clock.fast_forward(11000);expect(p.locator('.tg-stage h2')).to_have_text('+1 за ход');shot(p,w,game,f'summary-{turn}')
     double(btn('Передать ход' if turn<4 else 'Финальные результаты'))
    expect(btn('Реванш')).to_be_visible();assert p.locator('.tg-score-amount').evaluate_all("xs=>xs.map(e=>Number(e.firstChild.textContent))")==[1,1,1,1];shot(p,w,game,'final')
    btn('Реванш').click();expect(p.locator('.tg-stage h2')).to_have_text('Сколько секунд на игрока?');btn('Начать блиц').click();expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text('ХОД 1/4');btn('Старт').click();btn('Неправильно! +1').click();p.clock.fast_forward(11000);expect(btn('Передать ход')).to_be_visible();btn('Передать ход').click();expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text('ХОД 2/4')
    print(w,game,'PASS all 4 ordered handoffs, real clock timer, same-tick start/judge/next guards, scores1/1/1/1, replay ordinary next2',flush=True)
   assert not err,err;c.close()
 b.close()
