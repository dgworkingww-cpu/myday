import os,json,re,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';fixtures=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v43-audit-g-browser-fixture.mjs'))]))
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
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   preset=[{'title':'Точная проверка','draft':{'topics':f['topics'],'exclude':[],'weights':{},'match':'any','mode':'selected','intensity':f['intensity'],'exactIntensity':False,'audience':f['audience'],'count':3}}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:topics:v1:wrong:history:user:123",'+json.dumps(json.dumps(f['history']))+');localStorage.setItem("tusnya:topics:v1:wrong:presets:user:123",'+json.dumps(json.dumps(preset))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="wrong"]').click();p.get_by_role('button',name='Продолжить',exact=False).click()
   expect(p.get_by_role('textbox',name='Имя игрока 1')).to_be_visible()
   if p.get_by_role('button',name='Удалить игрока 4').count():p.get_by_role('button',name='Удалить игрока 4').click()
   expect(p.get_by_role('textbox',name=re.compile('Имя игрока'))).to_have_count(3)
   p.get_by_role('button',name='Конструктор тем · пилот',exact=True).click()
   tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);tc.get_by_role('button',name='Точная проверка',exact=True).click()
   status=tc.locator('.tc-ready [role=status]');start=tc.get_by_role('button',name='Начать с моими темами',exact=True)
   if f['audience']=='adult':
    expect(start).to_be_disabled();expect(status).to_contain_text('0 доступно')
    p.screenshot(path=str(OUT/f'{w}-{f["id"]}-consent.png'),full_page=True)
    tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   expect(status).to_contain_text('3 доступно');expect(start).to_be_enabled();p.screenshot(path=str(OUT/f'{w}-{f["id"]}-preview.png'),full_page=True)
   start.click();expect(tc).to_have_count(0);p.get_by_role('button',name='Начать блиц',exact=False).click()
   found=[]
   for i in range(3):
    p.get_by_role('button',name='Старт',exact=True).click();prompt=p.locator('.tg-stage h2').inner_text();selected=next(x for x in f['selected'] if x['prompt']==prompt);assert selected['id'] not in found;found.append(selected['id'])
    if selected['id']==f['id']:
     detail=p.locator('.tg-judge details');expect(detail.locator('p')).not_to_be_visible()
     p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual-hidden.png'),full_page=True)
     detail.locator('summary').click();expect(detail.locator('p')).to_have_text(selected['answer']);p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual-reveal.png'),full_page=True)
    p.get_by_role('button',name='Неправильно! +1',exact=False).click();p.get_by_role('button',name='Передать ход' if i<2 else 'Финальные результаты',exact=False).click()
   assert set(found)=={x['id'] for x in f['selected']};expect(p.locator('.tg-stage h2')).to_have_text('Кто мастер неправильных ответов?')
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;print(w,f['id'],'PASS',found,flush=True);p.close()
 b.close()
