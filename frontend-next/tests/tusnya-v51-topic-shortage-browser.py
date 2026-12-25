import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';after=os.getenv('AFTER')=='1'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def btn(p,s):return p.get_by_role('button',name=s,exact=True)
cases=[('identity',['money','humor'],2,'safe',2,11),('charades',['adultExes','badDate'],4,'adult',1,27),('wrong',['adultCrush','awkwardConfession'],4,'adult',0,7),('lie',['greenFlags','love'],2,'safe',1,5)]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w in [320,390]:
  for game,topics,intensity,audience,n,anyn in cases:
   p=b.new_page(viewport={'width':w,'height':650},has_touch=True,is_mobile=True,reduced_motion='reduce' if w==320 else 'no-preference')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   draft={'topics':topics,'exclude':[],'weights':{},'mode':'selected','match':'all','count':3,'intensity':intensity,'exactIntensity':True,'audience':audience}
   preset=[{'title':'Точная проверка','draft':draft}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
   err=[];p.on('pageerror',lambda e:err.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   local=p.locator('.tusnya-mode-button[data-mode="local"]')
   if local.count() and local.first.is_visible():local.first.click()
   if game=='wrong':btn(p,'Продолжить').click()
   btn(p,'Свои темы' if game=='identity' else 'Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Точная проверка').click()
   if audience=='adult':
    expect(tc.locator('.tc-start').last).to_be_disabled()
    if after:assert tc.locator('.tc-shortage').count()==0
    tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   status=tc.locator('.tc-ready [role=status]');expect(status).to_contain_text(f'{n} доступно');expect(btn(tc,'Начать с моими темами')).to_be_disabled()
   p.locator('.tc-ready').scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-{game}-blocked.png'))
   print(w,game,'baseline/blocked',status.inner_text(),tc.locator('.tc-warning').inner_text(),flush=True)
   if after:
    advice=tc.locator('.tc-shortage');expect(advice).to_be_visible()
    choice=advice.locator('[data-shortage="match-any"]');expect(choice).to_contain_text(f'{anyn} доступно')
    # No auto change or start; current selected cards still exact before click.
    expect(btn(tc,'Только все сразу')).to_have_attribute('aria-pressed','true');expect(status).to_contain_text(f'{n} доступно')
    choice.click();expect(btn(tc,'Любая из выбранных')).to_have_attribute('aria-pressed','true');expect(status).to_contain_text(f'{anyn} доступно');expect(btn(tc,'Начать с моими темами')).to_be_enabled()
    expect(tc.get_by_text('Темы · 2 выбрано',exact=True)).to_be_visible()
    assert tc.get_by_label('Только выбранный уровень').is_checked()
    if audience=='adult':assert tc.get_by_label('Все совершеннолетние и согласны на 18+').is_checked()
    p.locator('.tc-ready').scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-{game}-updated.png'))
    print(w,game,'explicit match-any',status.inner_text(),'PASS',flush=True)
    if game in ('identity','charades'):
     btn(tc,'Точная проверка').click()
     if audience=='adult':tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
     removal='humor' if game=='identity' else 'adultExes'
     target=3 if game=='identity' else 18
     button=tc.locator('[data-shortage="remove-'+removal+'"]');expect(button).to_contain_text(f'{target} доступно');button.click()
     expect(status).to_contain_text(f'{target} доступно');expect(tc.get_by_text('Темы · 1 выбрано',exact=True)).to_be_visible();expect(btn(tc,'Только все сразу')).to_have_attribute('aria-pressed','true');assert tc.get_by_label('Только выбранный уровень').is_checked()
     if audience=='adult':assert tc.get_by_label('Все совершеннолетние и согласны на 18+').is_checked()
     print(w,game,'explicit remove topic',status.inner_text(),'PASS',flush=True)

   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not err,err;p.close()
 b.close()
