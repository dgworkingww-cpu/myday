import os,json,re,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';fixtures=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v42-sparse-browser-fixture.mjs'))]))
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for f in fixtures:
   game=f['game'];p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   preset=[{'title':'Точная проверка','draft':{'topics':[f['topic']] if f['topic'] else [],'exclude':[],'weights':{},'match':'any','mode':'selected' if f['topic'] else 'random','intensity':f['intensity'],'exactIntensity':False,'audience':f['audience'],'count':3}}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:topics:v1:'+game+':history:user:123",'+json.dumps(json.dumps(f['history']))+');localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   if game in ('who','sync','flag'):p.get_by_role('button',name='На одном телефоне',exact=False).click()
   p.get_by_role('button',name='Свои темы' if game in ('sync','flag') else 'Конструктор тем · пилот',exact=True).click()
   tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);tc.get_by_role('button',name='Точная проверка',exact=True).click()
   status=tc.locator('.tc-ready [role=status]');start=tc.get_by_role('button',name='Начать с моими темами',exact=True)
   if f['audience']=='adult':
    expect(start).to_be_disabled();expect(status).to_contain_text('0 доступно')
    p.screenshot(path=str(OUT/f'{w}-{game}-consent.png'),full_page=True)
    tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   expect(status).to_contain_text('3 доступно');expect(start).to_be_enabled();p.screenshot(path=str(OUT/f'{w}-{game}-{f["audience"]}-preview.png'),full_page=True)
   start.click();expect(tc).to_have_count(0)
   if game=='five':p.get_by_role('button',name='Старт',exact=True).click()
   if game=='story':p.get_by_role('button',name='Телефон у меня',exact=True).click()
   body=p.locator('.tusnya-game-screen')
   expect(body).to_contain_text(re.compile('|'.join(map(re.escape,f['selected']))))
   text=body.inner_text();assert not any(x in text for x in f.get('adultPrompts',[]));found=[x for x in f['selected'] if x in text];assert len(found)==1,found
   p.screenshot(path=str(OUT/f'{w}-{game}-{f["audience"]}-actual.png'),full_page=True)
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;print(w,game,f['topic'],'3 exact eligible / actual',found[0],flush=True);p.close()
 b.close()
