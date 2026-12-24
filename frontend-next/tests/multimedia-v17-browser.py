"""Actual local Svoyak catalog and local files. No third-party media or services."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve()
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('multimedia-v17-browser-fixtures.mjs'))]))
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def context(b,w,game=True,reduced='reduce'):
 page=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion=reduced)
 page.route('**/*',route);page.route('https://telegram.org/**',lambda r:r.fulfill(body=''));page.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
 page.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
 if game:page.add_init_script('if(!localStorage.getItem("tusnya:myday-svoyak-s01-v1"))localStorage.setItem("tusnya:myday-svoyak-s01-v1",'+json.dumps(json.dumps(FIXTURE['game']))+');')
 page.set_default_timeout(25000);return page
def open_game(page,resume=True):
 page.goto(URL,wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game="svoyak"]').click()
 if resume:page.get_by_role('button',name='Продолжить',exact=True).click()
def btn(p,name):return p.get_by_role('button',name=name,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  page=context(b,w);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  open_game(page)
  def select(c):
   page.locator('.game-values button').nth(c['cell']).click()
   mm=page.locator('.mm16-clue');expect(mm).to_have_attribute('data-kind',c['media']['kind'])
   expect(mm).to_have_attribute('data-status','ready',timeout=20000)
   assert all(x.is_disabled() for x in page.locator('.game-question .game-choices button').all())
   start=btn(page,'Начать отсчёт');assert start.is_disabled()
   return mm,start
  def answer(c,start):
   expect(start).to_be_enabled();start.click();expect(page.locator('.game-question .game-choices button').first).to_be_enabled()
   btn(page,c['choice']).click();expect(page.locator('.game-explanation')).to_contain_text('Верно')
   assert page.get_by_role('link',name='Источник',exact=True).is_visible()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   btn(page,'К табло').click()
  for c in FIXTURE['photos']:
   mode=c['media']['photoMode'];mm,start=select(c);photo=mm.locator('.mm16-photo');expect(photo).to_have_attribute('data-effect',mode)
   assert photo.locator('img').evaluate('(x)=>x.complete && x.naturalWidth>0')
   def effect():
    if mode=='pixel':return photo.locator('canvas').evaluate('(c)=>[c.width,c.height,getComputedStyle(c).imageRendering]')
    return photo.locator('img').evaluate('(n)=>{let s=getComputedStyle(n);return [s.filter,s.transform,s.clipPath]}')
   if mode=="pixel":page.wait_for_function("document.querySelector('.mm16-photo canvas')?.width<=12")
   first=effect()
   if w==390 and mode=="pixel":page.screenshot(path="/tmp/v17-media-photo-390.png",full_page=True)
   btn(page,'Ещё подсказка').click();expect(photo).to_have_attribute('data-stage','1');assert effect()!=first,(mode,first,effect())
   btn(page,'Сначала').click();expect(photo).to_have_attribute('data-stage','0');assert effect()==first
   for i in [1,2,3]:
    btn(page,'Ещё подсказка').click();expect(photo).to_have_attribute('data-stage',str(i))
   expect(photo).to_have_attribute('data-effect','original');assert start.is_disabled()
   btn(page,'Готов отвечать').click();expect(mm).to_have_attribute('data-gate','true');assert btn(page,'Ещё подсказка').is_disabled()
   if mode=='progressive':
    start.click();expect(page.locator('.game-question .game-choices button').first).to_be_enabled();page.reload(wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game=svoyak]').click();btn(page,'Продолжить').click();expect(page.locator('.mm16-clue')).to_have_attribute('data-gate','true');expect(page.locator('.game-question .game-choices button').first).to_be_enabled();assert btn(page,'Начать отсчёт').count()==0;btn(page,c['choice']).click();expect(page.locator('.game-explanation')).to_contain_text('Верно');btn(page,'К табло').click();print(w,'started timer reload preserves gate PASS',flush=True)
   else:answer(c,start)
   print(w,mode,'photo effect, four stages, reset, ready gate, answer PASS',flush=True)
  c=FIXTURE['skip'];failed=[False]
  def fail_once(r):
   if not failed[0]:failed[0]=True;r.fulfill(status=404,body='not found')
   else:r.fallback()
  page.route('**/'+c['media']['file'],fail_once)
  page.locator('.game-values button').nth(c['cell']).click();mm=page.locator('.mm16-clue')
  expect(mm).to_have_attribute('data-status','error',timeout=20000);expect(mm).to_have_attribute('data-gate','false')
  start=btn(page,'Начать отсчёт');assert start.is_disabled()
  btn(page,'Повторить загрузку').click();expect(mm).to_have_attribute('data-status','ready',timeout=20000);assert start.is_disabled()
  before=json.loads(page.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'))['teams'][0]['score']
  btn(page,'Пропустить вопрос').click();expect(page.locator('.game-explanation')).to_contain_text('Вопрос пропущен')
  after=json.loads(page.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'))['teams'][0]['score'];assert after==before
  btn(page,'К табло').click();print(w,'failure retry / skip pre-ready no points PASS',flush=True)
  for c in FIXTURE['other']:
   kind=c['media']['kind'];mm,start=select(c);media=mm.locator(kind);assert media.evaluate('(m)=>m.readyState>=2 && m.duration>0')
   btn(page,'Воспроизвести').click();expect(mm).to_have_attribute('data-status','playing')
   if w==390 and kind=='audio':page.screenshot(path='/tmp/v17-media-audio-390.png',full_page=True)
   page.wait_for_timeout(150);assert 0<=mm.locator('progress').evaluate('(p)=>p.value')<=mm.locator('progress').evaluate('(p)=>p.max')<=12
   if mm.get_attribute('data-gate')=='false':
    btn(page,'Пауза').click();expect(mm).to_have_attribute('data-status','paused');assert start.is_disabled()
   btn(page,'Сначала').click();expect(mm).to_have_attribute('data-gate','true',timeout=20000)
   if mm.get_attribute('data-status')!='complete':expect(mm).to_have_attribute('data-status','complete',timeout=20000)
   btn(page,'Ещё раз').click();expect(mm).to_have_attribute('data-gate','true');expect(start).to_be_enabled();answer(c,start)
   print(w,kind,'actual decode, pause, replay, sticky gate, answer PASS',flush=True)
  assert not errs,errs;page.close()
  # Existing repo assets are directly selected by the tester, explicit opt-in.
  page=context(b,w,game=False);open_game(page,False);page.get_by_text('Свои файлы · локальная игра',exact=True).click();btn(page,'Свой медиараунд').click()
  files=sorted((ROOT/'svoyak/media/v16').glob('*.mp3'))[:2];assert len(files)==2
  page.locator('input[type=file]').set_input_files([str(f) for f in files])
  assert btn(page,'Начать раунд').is_disabled();page.get_by_role('checkbox',name='Разрешаю использовать и обработать выбранные локальные файлы для этой игры.').check()
  btn(page,'Реверс').click();btn(page,'Начать раунд').click();mm=page.locator('.mm16-clue');expect(mm).to_have_attribute('data-status','ready',timeout=25000)
  assert mm.locator('audio').evaluate('(m)=>m.src.startsWith("blob:")');assert all(x.is_disabled() for x in page.locator('.game-choices button').all())
  btn(page,'Воспроизвести').click();expect(mm).to_have_attribute('data-gate','true',timeout=20000)
  page.locator('.game-choices button').first.click();expect(page.locator('.game-explanation')).to_be_visible();print(w,'explicit authorized local reverse actual blob playback/answer PASS',flush=True)
  page.close()
 b.close()
