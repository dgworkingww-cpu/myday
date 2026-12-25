import os,json,re,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';f=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v43-audit-g-quarantine-fixture.mjs'))]))
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
  p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  preset=[{'title':'Точная проверка','draft':f['draft']}]
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:topics:v1:wrong:history:user:123",'+json.dumps(json.dumps(f['history']))+');localStorage.setItem("tusnya:topics:v1:wrong:presets:user:123",'+json.dumps(json.dumps(preset))+');')
  errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="wrong"]').click();p.get_by_role('button',name='Продолжить',exact=False).click()
  p.get_by_role('button',name='Конструктор тем · пилот',exact=True).click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);tc.get_by_role('button',name='Точная проверка',exact=True).click()
  expect(tc.locator('.tc-ready [role=status]')).to_contain_text('0 доступно');expect(tc.get_by_role('button',name='Начать с моими темами',exact=True)).to_be_disabled();p.screenshot(path=str(OUT/f'{w}-quarantine-shortage.png'),full_page=True)
  assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;print(w,f['id'],'quarantine no fallback PASS',flush=True);p.close()
 b.close()
