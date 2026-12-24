"""Actual V30/V31 local evening consent regression; no network, mocked Telegram."""
import os,json,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';COMPANY='tusnya:company:v1:user:123'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  p=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if p.is_file() and DIST in p.parents:return r.fulfill(path=p)
 return r.abort()
def force_rename(field):
 field.evaluate("""el=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'Новый участник X');el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}""")
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 # title, seed, ceiling, players, start setup helper
 for game,title,seed,ceiling,n in [('who','Кто из нас?',2,1,4),('flag','Красный флаг',3,1,3),('imposter','Самозванец',0,2,3),('ranking','Угадай рейтинг',0,1,3),('caption','Мем-баттл',21,2,3),('alias','Скажи иначе',0,3,4),('svoyak','Свояк',4,2,2)]:
  p=b.new_page(viewport={'width':390,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
  p.set_default_timeout(30000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  names=['Участник '+str(i+1) for i in range(n)]
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};Math.random=()=>('+str(seed)+'.5)/2147483647;if(!localStorage.getItem('+json.dumps(COMPANY)+'))localStorage.setItem('+json.dumps(COMPANY)+','+json.dumps(json.dumps(names,ensure_ascii=False),ensure_ascii=False)+');')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  btn=lambda s:p.get_by_role('button',name=s,exact=True)
  p.goto(URL,wait_until='domcontentloaded');btn('Собрать вечер').click();p.locator('.ev-root [data-mood="spicy"]').click()
  consent=p.locator('.ev-root label').filter(has_text='Все игроки 18+').locator('input');consent.check()
  if game=='who':
   # Parent roster edit after consent must revoke consent; rename, add and remove.
   first=p.get_by_role('textbox',name='Имя игрока 1');first.fill('Подмена');expect(consent).not_to_be_checked();expect(btn('Собрать вечер')).to_be_disabled();first.fill(names[0]);consent.check()
   btn('+ Игрок').click();expect(consent).not_to_be_checked();consent.check();p.locator('.ev-name').last.get_by_role('button',name='−').click();expect(consent).not_to_be_checked();consent.check()
  ramp=p.locator('.ev-root label').filter(has_text='Разгон').locator('input');ramp.uncheck()
  btn({1:'Чилл',2:'Движ',3:'Максимум'}[ceiling]).click();btn('Собрать вечер').click()
  # V30 recommendation or adaptive variant: if the first is different, select
  # a tested alternative when present. V31 can support seed suggestions differently.
  first_title=p.locator('.ev-next h2').first if p.locator('.ev-next h2').count() else p.locator('.ev-card h2').first
  if first_title.inner_text()!=title and p.get_by_role('button',name='Выбрать '+title,exact=True).count():btn('Выбрать '+title).click()
  expect(first_title).to_have_text(title);btn('Начать игру').click()
  if game=='svoyak':btn('Играть').click()
  if game in ('alias','svoyak'):
   p.locator('.company-teams summary').click()
  field=p.locator('.ev-root input[aria-label^="Имя игрока"],.ev-root input[aria-label^="Игрок "]')
  expect(field).to_have_count(n)
  assert field.evaluate_all('(xs)=>xs.every(x=>x.readOnly)')
  # Attempt a script/DOM-level rename bypass despite readOnly: handler and state
  # must ignore it, and real game launch must save exact original company.
  force_rename(field.first)
  if game=='svoyak':
   expect(btn('3')).to_be_disabled();expect(btn('4')).to_be_disabled()
   assert p.locator('.game-teams>label input').evaluate_all('(xs)=>xs.every(x=>x.readOnly)')
   force_rename(p.locator('.game-teams>label input').first);btn('Открыть табло').click()
  else:
   add=p.get_by_role('button',name=re.compile('Добавить игрока|^\+ Игрок$'))
   for x in add.all():assert not x.is_enabled()
   remove=p.get_by_role('button',name=re.compile('Удалить игрока|^−$'))
   for x in remove.all():assert not x.is_enabled()
   if game=='caption':expect(p.locator('[data-caption-mood="party"]')).to_be_disabled();p.locator('.caption-consent').filter(has_text='совершеннолетние').locator('input').check()
   start='Первый вопрос' if game=='who' else 'Играть'
   p.get_by_role('button',name=start,exact=True).click()
  actual=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',COMPANY)
  assert actual==names,(game,actual,names)
  assert not errors,errors;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  p.locator('.ev-root').screenshot(path=str(OUT/f'390-{game}-locked.png'))
  print(game,'390 locked roster/consent, direct DOM rename ignored, exact company after game launch PASS',flush=True)
  if game=='who':
   # Outside evening, normal setup remains editable with no global lock.
   p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="who"]').click();p.get_by_text('На одном телефоне',exact=True).click()
   f=p.get_by_role('textbox',name='Имя игрока 1');expect(f).to_be_editable();f.fill('Обычный новый игрок');btn('Первый вопрос').click()
   assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))[0]',COMPANY)=='Обычный новый игрок'
   print('ordinary who roster editable and saved PASS',flush=True)
  p.close()
 b.close()
