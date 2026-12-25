"""Actual compiled local strict I Who/Story/Flag/Sync/Never on mobile, exact selected ID/consent/history."""
import os,json,re,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';fixtures=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v45-audit-i-browser-fixture.mjs'))]))
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def btn(p,s):return p.get_by_role('button',name=s,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for f in fixtures:
   game=f['game'];p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   preset=[{'title':'Точная проверка','draft':f['draft']}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':history:user:123",'+json.dumps(json.dumps(f['history']))+');localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   local=p.locator('.tusnya-mode-button[data-mode="local"]')
   if local.count():local.click()
   btn(p,'Свои темы' if game in ('sync','flag') else 'Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Точная проверка').click()
   status=tc.locator('.tc-ready [role=status]');start=btn(tc,'Начать с моими темами')
   expect(start).to_be_disabled();expect(status).to_contain_text('0 доступно');assert not p.get_by_text(f['target'],exact=True).count()
   tc.get_by_label('Все совершеннолетние и согласны на 18+').check();expect(status).to_contain_text('1 доступно');expect(start).to_be_enabled()
   p.screenshot(path=str(OUT/f'{w}-{game}-preview.png'),full_page=True);start.click();expect(tc).to_have_count(0)
   if game=='story':btn(p,'Телефон у меня').click()
   expect(p.locator('.tusnya-game-screen')).to_contain_text(f['target']);assert f['target'] in p.locator('.tusnya-game-screen').inner_text()
   seen=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:topics:v1:'+g+':history:user:123')||'[]')",game);assert f['id'] in seen,(game,seen)
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;p.screenshot(path=str(OUT/f'{w}-{game}-actual.png'),full_page=True)
   print(w,game,f['poolSize'],'exact 1 selected, consent/history PASS',flush=True);p.close()
 b.close()
