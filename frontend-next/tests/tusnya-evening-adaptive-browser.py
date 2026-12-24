"""Actual built app, mocked Telegram, 320/390 px, reduced motion. No network."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:evening:v1:user:123'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  p=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if p.is_file() and DIST in p.parents:return r.fulfill(path=p)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [320,390]:
  p=b.new_page(viewport={'width':width,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
  p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};Math.random=()=>77.5/2147483647;')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  btn=lambda s:p.get_by_role('button',name=s,exact=True)
  def open_evening():
   p.goto(URL,wait_until='domcontentloaded');btn('Собрать вечер').click();expect(p.locator('.ev-root h1')).to_contain_text('Весь вечер')
  def stored():
   return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',KEY)
  def check_mobile():
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   assert p.locator('.ev-root button:visible').evaluate_all('(xs)=>xs.every(x=>x.getBoundingClientRect().height>=44)')
  open_evening();p.locator('.ev-root [data-mood="party"]').click();btn('Собрать вечер').click();expect(p.locator('.ev-next h2')).to_have_text('Две правды, одна ложь')
  expect(p.locator('.ev-reason')).to_contain_text('Подходит');check_mobile();p.locator('.ev-next').screenshot(path=str(OUT/f'{width}-recommendation.png'))
  btn('Выбрать Кто из нас?').click();expect(p.locator('.ev-next h2')).to_have_text('Кто из нас?')
  assert stored()['night']['cursor']==0 and stored()['night']['feedback']==[]
  btn('Начать игру').click();assert stored()['wasPlaying'];f=p.get_by_role('textbox',name='Имя игрока 1');expect(f).not_to_be_editable();f.evaluate("el=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'Новый X');el.dispatchEvent(new Event('input',{bubbles:true}));}");btn('Первый вопрос').click();assert 'Новый X' not in p.evaluate("localStorage.getItem('tusnya:company:v1:user:123')")
  q=p.locator('.qcf');expect(q).to_be_visible();q.get_by_role('button',name='Скучно').click();expect(q.get_by_role('button',name='Скучно')).to_have_attribute('aria-pressed','true')
  # Card rating does not move the game or launch a new one.
  expect(p.locator('.ev-playbar')).to_contain_text('Кто из нас?');expect(p.locator('.pg-stage')).to_be_visible()
  btn('Вернуться к вечеру').click();expect(p.get_by_text('Как прошла игра?',exact=True)).to_be_visible();btn('Не зашло').click()
  expect(p.locator('.ev-signal')).to_contain_text('1 скучно');expect(p.locator('.ev-reason')).to_contain_text('меняем формат')
  saved=stored();assert saved['night']['cursor']==1 and saved['night']['feedback'][0]['ratings']=={'great':0,'boring':1,'repeat':0};assert saved['night']['options']['vibe']=='party' and not saved['night']['options']['adultConsent']
  assert len(saved['events'])==1 and saved['events'][0]['kind']=='skipped';assert not saved['wasPlaying']
  assert not any(x in json.dumps(saved,ensure_ascii=False) for x in ['Игрок 1','q1-','nomination','mission":"'])
  check_mobile();p.locator('.ev-next').screenshot(path=str(OUT/f'{width}-adapted.png'))
  btn('В каталог').click();btn('Собрать вечер').click();expect(btn('Продолжить сохранённый вечер')).to_be_enabled();btn('Продолжить сохранённый вечер').click();expect(p.locator('.ev-signal')).to_contain_text('1 скучно');expect(p.locator('.ev-note')).to_contain_text('Программа восстановлена')
  # Setup/consent of a different explicit adult route, interrupted round resume.
  btn('Новая программа').click();p.locator('.ev-root [data-mood="spicy"]').click();expect(btn('Собрать вечер')).to_be_disabled();p.locator('.ev-root label').filter(has_text='Все игроки 18+').locator('input').check();btn('Собрать вечер').click();btn('Начать игру').click()
  assert stored()['wasPlaying'];open_evening();expect(btn('Продолжить сохранённый вечер')).to_be_disabled()
  p.locator('.ev-resume input[type=checkbox]').check();expect(btn('Продолжить сохранённый вечер')).to_be_enabled();p.get_by_role('textbox',name='Имя игрока 1').fill('  Алексеи\u0306  ');expect(btn('Продолжить сохранённый вечер')).to_be_disabled();p.locator('.ev-resume input[type=checkbox]').check();btn('Продолжить сохранённый вечер').click();expect(p.locator('.ev-note')).to_contain_text('Незавершённый раунд не сохранён');expect(p.locator('.ev-hero')).to_contain_text('18+')
  check_mobile();assert not errors,errors;p.locator('.ev-next').screenshot(path=str(OUT/f'{width}-resume-adult.png'))
  # Resume keeps the same canonical confirmed roster in parent and actual child.
  assert p.evaluate("JSON.parse(localStorage.getItem('tusnya:company:v1:user:123'))[0]")=='Алексей'
  btn('Выбрать Кто из нас?').click();btn('Начать игру').click()
  actual_name=p.get_by_role('textbox',name='Имя игрока 1');expect(actual_name).to_have_value('Алексей');expect(actual_name).not_to_be_editable()
  btn('Первый вопрос').click();expect(p.locator('.pg-stage')).to_be_visible()
  assert p.evaluate("JSON.parse(localStorage.getItem('tusnya:company:v1:user:123'))[0]")=='Алексей'
  print(width,'adaptive real rating, alternative, same-device recovery, explicit adult reconsent, reduced-motion layout PASS',flush=True);p.close()
 b.close()
