"""Smoke every current catalogue tile: setup/chooser header is reachable, no duplicate back or sideways overflow."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':390,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
 p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
 p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
 p.set_default_timeout(30000);p.goto(URL,wait_until='domcontentloaded');expect(p.locator('.tusnya-game-tile').first).to_be_visible()
 ids=p.locator('.tusnya-game-tile[data-game]').evaluate_all('(xs)=>xs.map(x=>x.dataset.game)');assert len(ids)==20,ids
 for g in ids:
  p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game={g}]').click();expect(p.locator('.tusnya-game-screen')).to_be_visible()
  controls=p.locator('.tusnya-game-screen button').evaluate_all('''(xs)=>xs.filter(x=>x.getBoundingClientRect().width>0&&x.getBoundingClientRect().height>0&&(x.matches('.game-back,.tusnya-return')||['Назад','Все игры'].includes(x.getAttribute('aria-label')))).map(x=>({text:(x.getAttribute('aria-label')||x.textContent).trim(),width:x.getBoundingClientRect().width,height:x.getBoundingClientRect().height}))''')
  assert len(controls)==1,(g,controls)
  assert controls[0]['height']>=40 and controls[0]['width']>=40,(g,controls)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),g
  print(g,'single back tap target/no overflow PASS',controls,flush=True)
 p.close();b.close()
