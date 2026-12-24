"""Court timer must continue in skip confirmation and close stale modal at expiry."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1];DIST=Path(os.environ.get('TUSNYA_DIST',ROOT/'dist')).resolve()
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in (320,390):
  p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(12000)
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto('https://tusnya.test/myday/next/tusnya.html',wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="court"]').click()
  def btn(s):return p.get_by_role('button',name=s,exact=True)
  btn('Играть').click();p.clock.install();btn('Начать защиту').click();btn('Пропустить раунд').click();expect(p.get_by_role('alertdialog')).to_be_visible();p.clock.fast_forward(31_000);expect(p.get_by_role('alertdialog')).to_have_count(0);expect(p.locator('.np-card h2')).to_have_text('Передай телефон');expect(btn('Телефон у меня')).to_be_enabled();assert not errors,errors;print(w,'court timer expired and skip modal closed, no accidental skip PASS',flush=True);p.close()
 b.close()
