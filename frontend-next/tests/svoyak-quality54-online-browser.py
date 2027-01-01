"""Standalone browser transport against deterministic real-engine snapshots, not live rooms."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess,time
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve()
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-quality54-online-fixture.mjs'))]))
URL='https://tusnya.test/myday/next/tusnya.html';MODE=os.getenv('MODE','saddle')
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
  mediaRequests=[];page.on('request',lambda r:mediaRequests.append(r.url));requests=[];phase=['reading'];anchor=[int(time.time()*1000)]
  def online(r):
   data=r.request.post_data_json;requests.append(data)
   assert data['editorialRevision']==54
   action=data['action']
   if action=='read-done':phase[0]='ready';anchor[0]=int(time.time()*1000)
   elif action=='buzz':phase[0]='answer';anchor[0]=int(time.time()*1000)
   elif action=='answer':phase[0]='reveal';anchor[0]=int(time.time()*1000)
   elif action=='next':phase[0]='board';anchor[0]=int(time.time()*1000)
   room=dict(FIXTURE[phase[0]])
   delta=anchor[0]-room['now']
   for key in ['openAt','deadline']:
    if room[key]>0:room[key]+=delta
   room['now']=int(time.time()*1000)
   r.fulfill(json={'room':room})
  page.route('**/functions/v1/myday-svoyak',online)
  page.set_default_timeout(90000);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(URL,wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game="svoyak"]').click();page.get_by_role('button',name='Онлайн с друзьями',exact=False).click()
  page.get_by_role('button',name='Создать комнату',exact=True).click()
  assert page.locator('.sv-media-credit-links').count()==0;assert page.get_by_role('heading',name=FIXTURE['reading']['question']['prompt']).is_visible();assert not page.locator('a[href*='+json.dumps('minecraft.net' if MODE=='saddle' else 'guinnessworldrecords.com')+']').count()
  if MODE=='photo':page.locator('img[src$="hybrid/qa17-06.webp"]').first.wait_for();page.wait_for_function("document.querySelector('img[src$=\"hybrid/qa17-06.webp\"]')?.naturalWidth>0")
  start=page.get_by_role('button',name='Начать отсчёт после фрагмента' if MODE=='video' else 'Начать отсчёт',exact=True)
  assert (MODE!='video' or start.is_disabled()) and page.get_by_role('button',name='Ответить',exact=True).count()==0
  if MODE=='santa':assert FIXTURE['reading']['question']['prompt'].startswith('Из какой бытовой техники Дед Мороз') and not any('m-6b872f8283722a.webp' in x for x in mediaRequests) and not page.locator('a[href^="https://tass.ru/obschestvo/28446263"]').count()
  assert not any('m-99c47df86529c6.mp4' in x for x in mediaRequests);
  if MODE=='e118':assert not any('m-80ea55137def33.webp' in x for x in mediaRequests);assert not page.locator('a[href="https://memestand.com/meme/24-25-26-christmas-eve/"]').count()
  expect(page.get_by_test_id('question-reveal-media')).to_have_count(0)
  if MODE=='photo':assert page.get_by_role('heading',name=FIXTURE['reading']['question']['prompt']).is_visible()
  if MODE=='video':
   a=page.locator('.mm16-clue video');page.wait_for_function("document.querySelector('.mm16-clue video')?.readyState>=2");assert a.get_attribute('src').endswith('m-a29a5c56c3a5d4.mp4');page.locator('.mm16-clue').get_by_role('button',name='Воспроизвести',exact=True).click();page.wait_for_function("document.querySelector('.mm16-clue video')?.currentTime>0.15");assert start.is_disabled()
  expect(start).to_be_enabled(timeout=30000);start.click()
  page.get_by_role('button',name='Ответить',exact=True).click()
  expect(page.locator('.game-question .game-choices button').first).to_be_enabled()
  page.locator('.game-question .game-choices button').nth(FIXTURE['correct']).click()
  expect(page.locator('.game-explanation')).to_contain_text('Ответ:')
  if MODE=='photo':assert page.get_by_text('Оригинальная вымышленная иллюстрация, создана для ТУСНИ.',exact=False).count()>0
  else:assert page.locator('a[href*='+json.dumps('minecraft.net' if MODE=='saddle' else 'guinnessworldrecords.com')+']').count()>0
  if MODE=='egg':
   reveal=page.get_by_test_id('question-reveal-media');expect(reveal).to_be_visible()
   page.wait_for_function("document.querySelector('.sv-question-reveal-media video')?.readyState>=2")
   assert reveal.locator('video').evaluate('(m)=>m.paused && m.currentTime===0')
   reveal.get_by_role('button',name='Воспроизвести развязку',exact=True).click()
   page.wait_for_function("document.querySelector('.sv-question-reveal-media video')?.currentTime>0.1")
  else:assert page.get_by_test_id('question-reveal-media').count()==0
  if MODE=='vending':assert not any('m-487b6838eb40d9.webp' in x for x in mediaRequests)
  page.screenshot(path=str(Path(os.environ['SCREEN_DIR'])/f'online54-{MODE}-{w}-reveal.png'),full_page=True)
  page.get_by_role('button',name='Дальше',exact=True).click();expect(page.get_by_test_id('question-reveal-media')).to_have_count(0)
  assert [r['action'] for r in requests if r['action']!='state']==['create','read-done','buzz','answer','next']
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,MODE,'standalone revision54 real-engine snapshots, actual source-backed text and manual advance PASS',flush=True)
  page.close()
 b.close()
