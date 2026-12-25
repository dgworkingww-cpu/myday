"""Actual compiled 320/390 local Never/Sync smart profiles, mock Telegram.
No media playback, real accounts, external messages or network."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
FIX=json.loads(Path(os.environ['PROFILE_FIXTURE']).read_text()) if 'PROFILE_FIXTURE' in os.environ else json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('topic-quick-profiles-fixture.mjs'))])); URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def expect_count(tc,n):expect(tc.locator('.tc-ready [role=status]')).to_contain_text(str(n)+' доступно')
def check_geometry(p,tc,w,scene):
 bounds=tc.locator('.tc-profile,.tc-fit-start:visible,.tc-quick-start:visible').evaluate_all('xs=>xs.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height,overflow:e.scrollWidth>e.clientWidth+1}))')
 assert all(x['w']>=44 and x['h']>=44 and not x['overflow'] for x in bounds),bounds
 assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1')
 p.screenshot(path=str(OUT/f'{w}-{scene}.png'),full_page=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for game in ['never','sync','identity']:
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   seed=json.dumps(FIX[game]['history']);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:topics:v1:'+game+':history:user:123",'+json.dumps(seed)+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   if game=='sync':p.get_by_role('button',name='На одном телефоне',exact=False).click()
   p.get_by_role('button',name='Конструктор тем · пилот' if game=='never' else 'Свои темы',exact=True).click()
   tc=p.locator('.tc');expect(tc.locator('.tc-quick-profiles')).to_be_visible(timeout=20000)
   def profile(id):return tc.locator('[data-profile='+id+']')
   def preview_in(rows):
    v=tc.locator('.tc-preview p');expect(v).to_be_visible();assert v.inner_text() in [x['prompt'] for x in rows]
   for id,info in FIX[game]['profiles'].items():
    if info['count'] is not None:expect(profile(id)).to_contain_text(str(info['count'])+' доступно')
    else:expect(profile(id)).to_contain_text('Нужно согласие 18+')
   check_geometry(p,tc,w,game+'-profiles')
   if game=='never':
    profile('memes').click();expect(profile('memes')).to_have_attribute('aria-pressed','true');expect_count(tc,FIX[game]['profiles']['memes']['count']);preview_in(FIX[game]['profiles']['memes']['eligible'])
    # Explicit exclusion cannot be cleared by a one-tap preset.
    tc.locator('details > summary').filter(has_text='Юмор').click();tc.get_by_role('button',name='Исключить Мемы',exact=True).click()
    expect(profile('memes')).to_be_disabled();profile('company').click();expect(tc.get_by_role('button',name='Исключить Мемы',exact=True)).to_have_attribute('aria-pressed','true')
    expect_count(tc,FIX[game]['excluded']['company']['count']);preview_in(FIX[game]['excluded']['company']['eligible'])
    profile('adult').click();expect_count(tc,0);expect(tc.locator('.tc-preview')).to_have_count(0);expect(tc.locator('.tc-ready .tc-start')).to_be_disabled();expect(tc.locator('.tc-quick-start')).to_have_count(0)
    consent=tc.get_by_role('checkbox',name='Все совершеннолетние и согласны на 18+');expect(consent).not_to_be_checked();consent.check()
    expect_count(tc,FIX[game]['adultCount']);expect(profile('adult')).to_contain_text(str(FIX[game]['adultCount'])+' доступно');check_geometry(p,tc,w,game+'-adult')
    profile('company').click();expect(consent).to_have_count(0);expect(tc.get_by_role('button',name='Исключить Мемы',exact=True)).to_have_attribute('aria-pressed','true')
    tc.locator('.tc-quick-start').click();expect(tc).to_have_count(0);body=p.locator('.pg-stage').inner_text();assert any(x['prompt'].removeprefix('Я никогда не ').rstrip('.') in body for x in FIX[game]['excluded']['company']['eligible']),body
   elif game=='sync':
    profile('holiday').click();expect_count(tc,2);preview_in(FIX[game]['profiles']['holiday']['eligible'])
    expect(tc.locator('.tc-ready .tc-start')).to_be_disabled();fit=tc.get_by_role('button',name='Начать с 2 карточками');expect(fit).to_be_enabled();check_geometry(p,tc,w,game+'-fit')
    expect(tc.locator('.tc-quick-start')).to_contain_text('Играть только доступные · карточек: 2');(fit if w==320 else tc.locator('.tc-quick-start')).click();expect(tc).to_have_count(0);body=p.locator('.fg-root').inner_text();assert any(x['prompt'] in body for x in FIX[game]['profiles']['holiday']['eligible']),body
   else:
    profile('memes').click();expect(tc.locator('.tc-preview')).to_have_count(0);expect(profile('memes')).to_have_attribute('aria-pressed','true');check_geometry(p,tc,w,game+'-secret-no-preview')
   assert not errors,errors;print(w,game,'PASS',flush=True);p.close()
 b.close()
