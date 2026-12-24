"""Standalone browser transport against deterministic real-engine snapshots, not live rooms."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess,time
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve()
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-quality33-online-fixture.mjs'))]))
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  page=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
  page.route('**/*',route);page.route('https://telegram.org/**',lambda r:r.fulfill(body=''));page.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  page.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123,first_name:"Тест"}},ready(){},expand(){}}};')
  requests=[];phase=['reading'];anchor=[int(time.time()*1000)]
  def online(r):
   data=r.request.post_data_json;requests.append(data)
   assert data['editorialRevision']==33
   action=data['action']
   if action=='create':
    assert data['rules']['context24']=='party' and data['rules']['typed'] is True
   if action=='read-done':phase[0]='ready';anchor[0]=int(time.time()*1000)
   elif action=='buzz':phase[0]='answer';anchor[0]=int(time.time()*1000)
   elif action=='answer':phase[0]='reveal';anchor[0]=int(time.time()*1000)
   room=dict(FIXTURE[phase[0]])
   delta=anchor[0]-room['now']
   for key in ['openAt','deadline']:
    if room[key]>0:room[key]+=delta
   room['now']=int(time.time()*1000)
   r.fulfill(json={'room':room})
  page.route('**/functions/v1/myday-svoyak',online)
  page.set_default_timeout(90000);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(URL,wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game="svoyak"]').click();page.get_by_role('button',name='Онлайн с друзьями',exact=False).click()
  page.locator('[data-mood="party"]').click()
  page.get_by_role('button',name='Быстрая партия',exact=False).click()
  page.get_by_role('button',name='Создать комнату',exact=True).click()
  expect(page.get_by_text(FIXTURE['reading']['question']['prompt'],exact=True)).to_be_visible()
  assert page.get_by_role('link',name='Первичный источник').count()==0
  start=page.get_by_role('button',name='Начать отсчёт после фрагмента',exact=True)
  page.get_by_role('button',name='Готов отвечать').click();expect(start).to_be_enabled();assert page.get_by_role('button',name='Ответить',exact=True).count()==0;start.click()
  page.get_by_role('button',name='Ответить',exact=True).click()
  assert page.locator('.game-question .game-choices button').count()==0
  page.get_by_role('textbox',name='Напиши ответ').fill(FIXTURE['correct']);page.get_by_role('button',name='Отправить ответ').click()
  expect(page.locator('.game-explanation')).to_contain_text('Ответ:')
  expect(page.get_by_text(FIXTURE['correct'],exact=False).last).to_be_visible()
  assert [r['action'] for r in requests if r['action']!='state']==['create','read-done','buzz','answer']
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,'standalone revision33 actual engine snapshots, visual gate/typed input/buzz/reveal PASS',flush=True)
  page.close()
 b.close()
