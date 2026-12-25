"""Actual strict K named shortages: normal UI never silently replaces topics/cards."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def btn(p,s):return p.get_by_role('button',name=s,exact=True)
def draft(topics,count,intensity,audience):return {'topics':topics,'exclude':[],'weights':{},'mode':'selected','match':'all','count':count,'intensity':intensity,'exactIntensity':True,'audience':audience}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for game,adult in [('identity',False),('identity',True),('wrong',True)]:
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(12050)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   topics=['adultCrush','awkwardConfession'] if adult else ['money','humor']
   presets=[{'title':'Три карты','draft':draft(topics,3,4 if adult else 2,'adult' if adult else 'safe')},{'title':'Две карты','draft':draft(topics,2,4 if adult else 2,'adult' if adult else 'safe')}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(presets))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   local=p.locator('.tusnya-mode-button[data-mode="local"]')
   if local.count():local.click()
   if game=='wrong':btn(p,'Продолжить').click()
   btn(p,'Свои темы' if game=='identity' else 'Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Три карты').click()
   if adult:tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   status=tc.locator('.tc-ready [role=status]');start=btn(tc,'Начать с моими темами');expect(status).to_contain_text(('0' if adult else '2')+' доступно');expect(start).to_be_disabled();expect(tc.locator('.tc-fit-start')).to_have_count(0)
   p.screenshot(path=str(OUT/f'{w}-{game}-{adult}-blocked.png'),full_page=True)
   if not adult:
    p.get_by_role('button',name='Удалить игрока 3').click();expect(tc).to_be_visible();btn(tc,'Две карты').click();expect(status).to_contain_text('2 доступно');expect(start).to_be_enabled();p.screenshot(path=str(OUT/f'{w}-{game}-two-explicit.png'),full_page=True)
    start.click();expect(tc).to_have_count(0);assert not p.get_by_text('Продавец лотерейных билетов',exact=True).count()
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;print(w,game,'adult-zero' if adult else 'explicit 3 blocked, 2 viable','PASS',flush=True);p.close()
 b.close()
