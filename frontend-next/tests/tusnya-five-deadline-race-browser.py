"""Actual local Five Seconds deadline wall-clock jump race regression."""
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
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=five]').click();p.locator('.tusnya-mood-card[data-mood=party]').click()
  btn=lambda name:p.get_by_role('button',name=name,exact=True)
  p.locator('.pg-panel .pg-options').last.get_by_role('button',name='2',exact=True).click();btn('Играть').click();p.clock.install();btn('Старт').click();expect(btn('Все три названы')).to_be_visible()
  # System time jumps past the deadline without firing pending timer callbacks.
  # A late success click cannot award a point prematurely; it enters judge.
  p.clock.set_system_time(p.evaluate('Date.now()')+6000)
  double(btn('Все три названы'));expect(btn('Не успел')).to_be_visible();expect(p.locator('.pg-step')).to_contain_text('ХОД 1');shot(p,w,'five','deadline-race')
  double(btn('Не успел'));expect(p.locator('.pg-truth-player')).to_contain_text('Ход 2 / 6')
  for i in range(2,7):
   expect(p.locator('.pg-truth-player')).to_contain_text(f'Ход {i} / 6');double(btn('Пропустить ход'))
  expect(p.get_by_role('heading',name='Финальное табло')).to_be_visible();assert p.locator('.pg-scene-table b').all_text_contents()==['0','0','0'];assert not err,err;print(w,'PASS late click before interval after wall-clock jump enters judge, no auto point, duplicate judge advances one seat, final zeros',flush=True);c.close()
 b.close()
