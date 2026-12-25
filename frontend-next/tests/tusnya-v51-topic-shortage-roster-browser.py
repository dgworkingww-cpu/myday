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
def open_case(b,w,game,topics,intensity,audience):
 p=b.new_page(viewport={'width':w,'height':650},has_touch=True,is_mobile=True,reduced_motion='reduce')
 p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
 draft={'topics':topics,'exclude':['newYear'],'weights':{},'mode':'selected','match':'all','count':3,'intensity':intensity,'exactIntensity':True,'audience':audience}
 preset=[{'title':'Точная проверка','draft':draft}]
 p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
 errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
 local=p.locator('.tusnya-mode-button[data-mode="local"]')
 if local.count() and local.first.is_visible():local.first.click()
 if game=='wrong':btn(p,'Продолжить').click()
 btn(p,'Свои темы' if game=='identity' else 'Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Точная проверка').click()
 return p,tc,errs
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w in [320,390]:
  p,tc,errs=open_case(b,w,'identity',['money','humor'],2,'safe')
  status=tc.locator('.tc-ready [role=status]');expect(status).to_contain_text('2 доступно')
  p.get_by_role('button',name='Удалить игрока 3').click();expect(tc).to_be_visible()
  if not after:
   expect(tc.get_by_text('Темы · 0 выбрано',exact=True)).to_be_visible();print(w,'baseline roster edit resets strict draft',flush=True);p.close();continue
  expect(tc.get_by_text('Темы · 2 выбрано',exact=True)).to_be_visible();expect(btn(tc,'Только все сразу')).to_have_attribute('aria-pressed','true')
  expect(status).to_contain_text('2 доступно');expect(status).to_contain_text('3 нужно');expect(btn(tc,'Начать с моими темами')).to_be_disabled()
  expect(tc.locator('.tc-ready select')).to_have_value('3');btn(tc,'Точная проверка').click();expect(tc.get_by_text('Темы · 2 выбрано',exact=True)).to_be_visible();expect(tc.locator('.tc-ready select')).to_have_value('3')
  choice=tc.locator('[data-shortage="count"]');expect(choice).to_contain_text('2 доступно');choice.click()
  expect(status).to_contain_text('2 нужно');expect(btn(tc,'Начать с моими темами')).to_be_enabled()
  # Exclusion is still pressed in its collapsed group. Expand only this group.
  grp=tc.locator('.tc-topics details').filter(has=p.locator('button[aria-label="Исключить Новый год"]')).first
  assert grp.count()==1
  if grp.count():
   if grp.get_attribute('open') is None:grp.locator('summary').click()
   expect(grp.get_by_role('button',name='Исключить Новый год',exact=True)).to_have_attribute('aria-pressed','true')
  p.locator('.tc-ready').scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-roster-count-explicit.png'))
  btn(tc,'Начать с моими темами').click();expect(tc).to_have_count(0);btn(p,'Остальные готовы посмотреть').click();assert any(p.get_by_text(x,exact=True).is_visible() for x in ['Инкассатор','Оценщик антиквариата']);assert not errs,errs;print(w,'identity roster edit retains filters, explicit count2, actual strict secret card PASS',flush=True);p.close()
  p,tc,errs=open_case(b,w,'wrong',['adultCrush','awkwardConfession'],4,'adult')
  consent=tc.get_by_label('Все совершеннолетние и согласны на 18+');consent.check()
  status=tc.locator('.tc-ready [role=status]');expect(status).to_contain_text('0 доступно')
  tc.locator('[data-shortage="match-any"]').click();expect(status).to_contain_text('7 доступно');expect(btn(tc,'Начать с моими темами')).to_be_enabled()
  p.get_by_role('textbox',name='Имя игрока 1',exact=True).fill('Новый участник')
  expect(consent).not_to_be_checked();expect(status).to_contain_text('0 доступно');expect(btn(tc,'Начать с моими темами')).to_be_disabled();expect(tc.locator('.tc-shortage')).to_have_count(0)
  expect(tc.get_by_text('Темы · 2 выбрано',exact=True)).to_be_visible();expect(btn(tc,'Любая из выбранных')).to_have_attribute('aria-pressed','true');assert tc.get_by_label('Только выбранный уровень').is_checked()
  p.get_by_role('textbox',name='Имя игрока 1',exact=True).fill('Игрок 1')
  expect(consent).not_to_be_checked();expect(btn(tc,'Начать с моими темами')).to_be_disabled()
  p.locator('.tc-ready').scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-roster-reconsent.png'))
  consent.check();expect(status).to_contain_text('7 доступно');expect(btn(tc,'Начать с моими темами')).to_be_enabled();assert not errs,errs;print(w,'wrong rename and return requires renewed consent, filters preserved PASS',flush=True);p.close()
 b.close()
