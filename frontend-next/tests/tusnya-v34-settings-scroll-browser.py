import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();W=int(os.environ.get('QA_WIDTH','320'));URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']);p=b.new_page(viewport={'width':W,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(60000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'));p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(Array.from({length:10},(_,i)=>"Ж".repeat(20)+(i+1))));');B=lambda t:p.get_by_role('button',name=t,exact=True);p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=caption]').click();expect(p.locator('.np-intro h1')).to_be_visible();assert not p.locator('.np-intro h1').evaluate('(e)=>document.activeElement===e');B('Играть').click();
 for i in range(3):B('Пропустить раунд').click();B('Финал' if i==2 else 'Следующий раунд').click()
 print('final',p.evaluate('scrollY'));B('Настройки').click();p.wait_for_timeout(150);assert p.evaluate('scrollY')==0;assert p.locator('.np-intro h1').evaluate('(e)=>document.activeElement===e');print(W,'after settings PASS',p.evaluate('scrollY'),p.locator('.np-intro h1').bounding_box(),flush=True);b.close()
