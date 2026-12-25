"""Compiled local game as reached from the actual Tusnya catalog, responsive and full anonymous round."""
import os,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ.get('TUSNYA_DIST',str(ROOT/'frontend-next/dist'))).resolve();URL='https://tusnya.test/myday/next/tusnya.html';OUT=Path(os.environ['QA_OUT']);OUT.mkdir(exist_ok=True)
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def assert_no_overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),p.evaluate('({width:innerWidth,scroll:document.documentElement.scrollWidth})')
def loaded(p):
 img=p.locator('.caption-photo');img.wait_for(state='visible');img.evaluate('(el)=>new Promise((resolve,reject)=>{if(el.complete&&el.naturalWidth>0)resolve();else{el.addEventListener("load",resolve,{once:true});el.addEventListener("error",reject,{once:true});}})');assert img.evaluate('el=>el.naturalWidth>0 && el.complete');assert_no_overflow(p);return p.locator('[data-caption-id]').get_attribute('data-caption-id')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=1'])
 for w in (320,390):
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'));p.add_init_script('Math.random=()=>0.36;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};');p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=caption]').click();p.locator('[data-caption-mood=party]').click();p.get_by_role('button',name='Играть',exact=True).click();p.get_by_role('button',name='Телефон у меня',exact=True).click();assert loaded(p)=='caption-photo-v21-mayonnaise';assert p.get_by_role('heading',name='Придумай тост, который эти двое скажут, если аппарат заработает.',exact=True).is_visible();assert p.locator('.caption-photo').get_attribute('src').endswith('m-1591df787d10c9.webp');p.screenshot(path=str(OUT/f'v43-local-{w}.png'),full_page=True);p.close();print('PASS local actual catalog revision8 same image corrected+prompt width',w,flush=True)
 b.close()
