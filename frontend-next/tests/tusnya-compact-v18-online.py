"""Standalone browser transport against deterministic real-engine snapshots, not live rooms."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess,time
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve()
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-v17-online-fixture.mjs'))]))
URL='https://tusnya.test/myday/next/tusnya.html'
OUT=Path(os.environ.get('SCREENSHOTS','/tmp/v18ux-online'));OUT.mkdir(exist_ok=True,parents=True)
BASELINE=os.environ.get('BASELINE')=='1'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,430]:
  page=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
  page.route('**/*',route);page.route('https://telegram.org/**',lambda r:r.fulfill(body=''));page.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  page.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123,first_name:"Тест"}},ready(){},expand(){}}};')
  requests=[];phase=['reading'];anchor=[int(time.time()*1000)]
  def online(r):
   data=r.request.post_data_json;requests.append(data)
   assert data['editorialRevision']==27
   action=data['action']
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
  page.set_default_timeout(25000);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(URL,wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game="svoyak"]').click();page.get_by_role('button',name='Онлайн с друзьями',exact=False).click()
  page.get_by_role('button',name='Создать комнату',exact=True).click()
  expect(page.locator('.mm16-clue')).to_have_attribute('data-status','ready')
  start=page.get_by_role('button',name='Начать отсчёт после фрагмента',exact=True)
  assert start.is_disabled() and page.get_by_role('button',name='Ответить',exact=True).count()==0
  page.get_by_role('button',name='Готов отвечать',exact=True).click();expect(start).to_be_enabled();start.click()
  buzz=page.get_by_role('button',name='Ответить',exact=True);expect(buzz).to_be_enabled()
  page.evaluate('window.scrollTo(0,0)');page.screenshot(path=str(OUT/f'{w}-online-buzz.png'))
  buzz.scroll_into_view_if_needed();old=buzz.bounding_box();point={'x':old['x']+old['width']/2,'y':old['y']+old['height']/2}
  buzz.click()
  expect(page.locator('.game-question .game-choices button').first).to_be_enabled()
  if not BASELINE:
   target=page.evaluate('(p)=>document.elementFromPoint(p.x,p.y)?.closest(".game-choices button")!==null',point)
   assert not target,'old buzzer overlaps answer tap'
   page.mouse.click(point['x'],point['y']);assert not any(r['action']=='answer' for r in requests)
  page.evaluate('window.scrollTo(0,0)');page.screenshot(path=str(OUT/f'{w}-online-answer.png'))
  geo=page.evaluate('''() => ({height:innerHeight,first:document.querySelector('.game-question .game-choices button')?.getBoundingClientRect().top,last:[...document.querySelectorAll('.game-question .game-choices button')].at(-1)?.getBoundingClientRect().bottom,back:[...document.querySelectorAll('.game-back,.tusnya-return')].map(x=>x.textContent.trim()),player:document.querySelector('.tusnya-players')?.getBoundingClientRect().height})''')
  print(w,'online',geo,flush=True)
  if not BASELINE:assert len(geo['back'])==1 and geo['first']<845,geo
  page.locator('.game-question .game-choices button').nth(FIXTURE['correct']).click()
  expect(page.locator('.game-explanation')).to_contain_text('Ответ:')
  assert page.locator('.game-question').get_by_role('link',name='Источник',exact=False).count() or page.get_by_role('link',name='Оригинал',exact=False).count()
  assert [r['action'] for r in requests if r['action']!='state']==['create','read-done','buzz','answer']
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,'standalone revision27 actual engine snapshots, host photo ready before timer/buzz, answer/reveal attribution PASS',flush=True)
  page.close()
 b.close()
