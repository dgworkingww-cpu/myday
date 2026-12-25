import os,json,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';inv=json.loads(Path(os.environ['TUSNYA_INVENTORY']).read_text())
cards=[r for r in inv['rows'] if r['scope']=='constructor' and r['game']=='charades'];target=next(r for r in cards if r['id']=='constructor:t15-charades-007')
history=[r['payload']['id'] for r in cards if r['id']!=target['id']]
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
  preset=[{'title':'Точная проверка','draft':{'topics':['afterDark','bawdy'],'exclude':[],'weights':{},'match':'all','mode':'selected','intensity':5,'exactIntensity':True,'audience':'adult','count':1}}]
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:topics:v1:charades:history:user:123",'+json.dumps(json.dumps(history))+');localStorage.setItem("tusnya:topics:v1:charades:presets:user:123",'+json.dumps(json.dumps(preset))+');')
  errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="charades"]').click();p.get_by_role('button',name='Конструктор тем · пилот',exact=True).click()
  tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);tc.get_by_role('button',name='Точная проверка',exact=True).click()
  status=tc.locator('.tc-ready [role=status]');start=tc.get_by_role('button',name='Начать с моими темами',exact=True)
  expect(start).to_be_disabled();expect(status).to_contain_text('0 доступно');expect(p.get_by_text(target['prompt'],exact=True)).to_have_count(0)
  tc.get_by_label('Все совершеннолетние и согласны на 18+').check();expect(status).to_contain_text('1 доступно')
  tc.locator('.tc-ready select').select_option('1');expect(start).to_be_enabled();p.screenshot(path=str(OUT/f'{w}-I25-preview.png'),full_page=True)
  start.click();expect(tc).to_have_count(0);p.get_by_role('button',name='Начать показ',exact=False).click()
  expect(p.locator('.tusnya-game-screen')).to_contain_text(target['prompt']);assert not p.get_by_text('Скрипучая кровать',exact=True).count()
  p.screenshot(path=str(OUT/f'{w}-I25-actual.png'),full_page=True)
  assert len(target['prompt'].split())==3;assert target['prompt']=='Бармен без штанов'
  p.get_by_role('button',name='Угадали',exact=False).click();expect(p.get_by_role('heading',name='+1 за ход!',exact=True)).to_be_visible()
  p.get_by_role('button',name='Продолжить',exact=False).click();expect(p.get_by_role('heading',name=re.compile('побеждает!'))).to_be_visible()
  seen=p.evaluate("JSON.parse(localStorage.getItem('tusnya:topics:v1:charades:history:user:123')||'[]')");assert 't15-charades-007' in seen
  assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;print(w,'I25 exact 3-word adult mime, before consent 0 / after 1, prompt visible only gameplay PASS',flush=True);p.close()
 b.close()
