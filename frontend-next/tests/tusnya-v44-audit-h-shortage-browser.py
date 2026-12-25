"""Actual compiled local strict H Who/Phone/Lie 320/390, 3-player complete Lie, exact history and consent."""
import os,json,re,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';fixtures=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v44-audit-h-shortage-fixture.mjs'))]))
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
   if os.environ.get('EXPECTED_IDENTITY') is not None:f['expected']=int(os.environ['EXPECTED_IDENTITY'])
   game=f['game'];p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   preset=[{'title':'Точная проверка','draft':f['draft']}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   local=p.locator('.tusnya-mode-button[data-mode="local"]')
   if local.count():local.click()
   if game=='wrong':btn(p,'Продолжить').click()
   btn(p,'Свои темы' if game=='identity' else 'Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Точная проверка').click()
   start=btn(tc,'Начать с моими темами');expect(start).to_be_disabled();expect(tc.locator('.tc-ready [role=status]')).to_contain_text('0 доступно');tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   expect(tc.locator('.tc-ready [role=status]')).to_contain_text(str(f['expected'])+' доступно');expect(start).to_be_disabled();expect(tc.locator('.tc-ready .tc-warning')).to_contain_text('Карточек не хватает. Уменьши число, измени темы или уровень.')
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;p.screenshot(path=str(OUT/f'{w}-{game}-{f["topics"]}.png'),full_page=True);print(w,game,f['topics'],f['expected'],'strict shortage disabled, explicit guidance PASS',flush=True);p.close()
 b.close()
