"""Standalone browser transport against deterministic real-engine snapshots, not live rooms."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess,time
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve()
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-quality45-online-fixture.mjs'))]))
MODE=FIXTURE['mode'];MOOD=FIXTURE['mood'];TYPED=FIXTURE['typed']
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
   assert data['editorialRevision']==45
   action=data['action']
   if action=='create':
    assert data['rules']['context24']==MOOD and not data['rules']['themes24']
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
  page.locator(f'[data-mood="{MOOD}"]').click()
  page.get_by_role('button',name='Быстрая партия',exact=False).click()
  page.get_by_role('button',name='Создать комнату',exact=True).click()
  expect(page.get_by_text(FIXTURE['reading']['question']['prompt'],exact=True)).to_be_visible()
  if FIXTURE['reveal']['question'].get('reference'):assert not page.locator('a[href="'+FIXTURE['reveal']['question']['reference']+'"]').count()
  photo=FIXTURE['reading']['question'].get('photo')
  if photo:
   assert FIXTURE['reading']['question'].get('credit') is None and FIXTURE['reading']['question'].get('license') is None
   page.wait_for_function('(file)=>[...document.images].some(i=>i.src.endsWith(file)&&i.naturalWidth>0)',arg=photo)
   assert FIXTURE['reveal']['question']['credit'] not in page.locator('.game-question').inner_text()
  start=page.get_by_role('button',name='Начать отсчёт после фрагмента',exact=True)
  if photo:
   expect(start).to_be_disabled()
   page.get_by_role('button',name='Готов отвечать',exact=True).click()
  else:
   expect(start).to_be_disabled();page.locator('.mm16-clue video').wait_for();page.wait_for_function("document.querySelector('.mm16-clue video')?.readyState>=2");page.locator('.mm16-clue').get_by_role('button',name='Воспроизвести',exact=True).click()
  expect(start).to_be_enabled(timeout=20000);assert page.get_by_role('button',name='Ответить',exact=True).count()==0;start.click()
  page.get_by_role('button',name='Ответить',exact=True).click()
  if TYPED:
   expect(page.locator('.arena-written input')).to_be_visible();page.locator('.arena-written input').fill(FIXTURE['text']);page.locator('.arena-written button').click()
  else:
   expect(page.locator('.game-question .game-choices button').first).to_be_enabled();page.locator('.game-question .game-choices button').nth(FIXTURE['correct']).click()
  expect(page.locator('.game-explanation')).to_contain_text('Ответ:')
  if not photo and FIXTURE['reveal']['question'].get('reference'):assert page.locator('a[href="'+FIXTURE['reveal']['question']['reference']+'"]').count()>0
  if photo:
   if FIXTURE['reveal']['question'].get('source'):assert page.locator('a[href="'+FIXTURE['reveal']['question']['source']+'"]').count()>0
   expect(page.locator('.game-question')).to_contain_text(FIXTURE['reveal']['question']['credit'])
   if FIXTURE['reveal']['question'].get('license'):assert page.locator('a[href="'+FIXTURE['reveal']['question']['license']+'"]').count()>0
  assert [r['action'] for r in requests if r['action']!='state']==['create','read-done','buzz','answer']
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,'standalone revision45',MODE,'actual engine snapshots, timer/buzz, source-backed current quiz question/reveal PASS',flush=True)
  page.close()
 b.close()
