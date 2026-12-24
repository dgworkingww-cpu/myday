"""Actual compiled closed native dialog hidden, explicit open/continue/exit on all five local NewParty screens."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ.get('TUSNYA_DIST',str(ROOT/'frontend-next/dist'))).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (320,390):
  for game in ('caption','ranking','story','auction','court'):
   p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};');errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game='+game+']').click();d=p.locator('.np-dialog');d.wait_for(state='attached');assert not d.is_visible() and d.evaluate("x=>getComputedStyle(x).display==='none' && !x.open")
   p.get_by_role('button',name='Играть',exact=True).click();assert not d.is_visible() and not d.evaluate('x=>x.open')
   if game in ('caption','ranking','story'):p.get_by_role('button',name='Телефон у меня',exact=True).click();p.locator('.np-card h2').wait_for(state='visible')
   p.get_by_role('button',name='Назад',exact=True).click();assert d.is_visible() and d.evaluate('x=>x.open');p.get_by_role('button',name='Продолжить',exact=True).click();assert not d.is_visible() and not d.evaluate('x=>x.open')
   p.get_by_role('button',name='Назад',exact=True).click();assert d.is_visible();p.get_by_role('button',name='В каталог',exact=True).click();p.locator('.tusnya-game-tile[data-game='+game+']').wait_for(state='visible');assert not errs,errs;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');print(w,game,'closed hidden, open visible, continue and explicit exit PASS',flush=True);p.close()
 b.close()
