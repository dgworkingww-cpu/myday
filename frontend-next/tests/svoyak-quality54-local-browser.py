"""Test-only original AI still-image fixture; run against explicit fixture build, never live."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1];DIST=ROOT/'dist';OUT=Path(os.environ['SCREEN_DIR'])
URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:myday-svoyak-s01-v1';RES='m-99c47df86529c6.mp4';MODE=os.getenv('MODE','saddle');SEED,CELL={'saddle':(3,2),'mountain':(0,11)}[MODE]
DATA=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"""import {newGame} from './src/games/svoyak.ts';import {localDeck} from './src/games/local-youth.ts';const seed=Number(process.argv[1]),cell=Number(process.argv[2]),game=newGame('solo',[],true,seed,30,'party-inline-v42',process.argv[3],[]), q=localDeck(game).groups[Math.floor(cell/5)].clues[cell%5];console.log(JSON.stringify({game,choice:q.choices[q.answer],q}));""",str(SEED),str(CELL),"party"],cwd=ROOT))
assert DATA['q']['prompt'].startswith({'saddle':'Что нужно закрепить на свинье','mountain':'В 2026 комик дал получасовой'}[MODE]) and DATA['choice']=={'saddle':'Седло','mountain':'Килиманджаро'}[MODE]
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(DIST/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 for w in [320,390]:
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000)
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem('+json.dumps(KEY)+',JSON.stringify('+json.dumps(DATA['game'],ensure_ascii=False)+'));');errors=[];requests=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda r:requests.append(r.url))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Продолжить',exact=True).click();p.locator('.game-values button').nth(CELL).click()
  if p.get_by_role('button',name='Показать вопрос',exact=True).is_visible():p.get_by_role('button',name='Показать вопрос',exact=True).click()
  mm=p.locator('.mm16-clue');assert p.locator('.sv-media-credit-links').count()==0;assert p.get_by_role('heading',name=DATA['q']['prompt']).is_visible();assert not p.locator('a[href*='+json.dumps('minecraft.net' if MODE=='saddle' else 'guinnessworldrecords.com')+']').count()
  if MODE=='photo':p.locator('img[src$="hybrid/qa17-06.webp"]').first.wait_for();p.wait_for_function("document.querySelector('img[src$=\"hybrid/qa17-06.webp\"]')?.naturalWidth>0")
  start=p.get_by_role('button',name='Начать отсчёт',exact=True);assert MODE!='video' or start.is_disabled()
  if MODE=='santa':assert DATA['q']['prompt'].startswith('Из какой бытовой техники Дед Мороз') and not any('m-6b872f8283722a.webp' in x for x in requests) and not p.locator('a[href^="https://tass.ru/obschestvo/28446263"]').count()
  assert not any(RES in x for x in requests);assert p.get_by_test_id('question-reveal-media').count()==0
  assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k)).turn.deadline',KEY)==0
  if MODE=='photo':assert p.get_by_role('heading',name=DATA['q']['prompt']).is_visible()
  if MODE=='video':
   a=mm.locator('video');p.wait_for_function("document.querySelector('.mm16-clue video')?.readyState>=2");assert a.get_attribute('src').endswith('m-a29a5c56c3a5d4.mp4');mm.get_by_role('button',name='Воспроизвести',exact=True).click();p.wait_for_function("document.querySelector('.mm16-clue video')?.currentTime>0.15");assert start.is_disabled();assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k)).turn.deadline',KEY)==0;expect(mm).to_have_attribute('data-gate','true',timeout=30000)
  expect(start).to_be_enabled(timeout=30000);start.click()
  if MODE=='e118':assert not any('m-80ea55137def33.webp' in x for x in requests);assert 'Зимняя улица в праздничных огнях.' not in p.locator('.game-question').inner_text();assert not p.locator('a[href="https://memestand.com/meme/24-25-26-christmas-eve/"]').count()
  p.screenshot(path=str(OUT/f'local54-{MODE}-{w}-question.png'),full_page=True)
  if MODE=='egg':p.route('**/'+RES,lambda r:r.abort())
  p.get_by_role('button',name=DATA['choice'],exact=True).click();expect(p.locator('.game-explanation')).to_contain_text('Верно')
  if MODE=='egg':
   reveal=p.get_by_test_id('question-reveal-media');expect(reveal).to_be_visible();expect(reveal.locator('.sv-media-error')).to_be_visible(timeout=16000)
   p.unroute('**/'+RES);reveal.get_by_role('button',name='Повторить загрузку',exact=True).click()
   video=reveal.locator('video');p.wait_for_function("document.querySelector('.sv-question-reveal-media video')?.readyState>=2")
   assert video.evaluate('(v)=>v.paused && v.currentTime===0');reveal.get_by_role('button',name='Воспроизвести развязку',exact=True).click()
   p.wait_for_function("document.querySelector('.sv-question-reveal-media video')?.currentTime>0.1")
  else:assert p.get_by_test_id('question-reveal-media').count()==0
  if MODE=='photo':assert 'Оригинальная вымышленная иллюстрация' in p.locator('.game-explanation').inner_text() or p.get_by_text('Оригинальная вымышленная иллюстрация, создана для ТУСНИ.',exact=False).count()>0
  else:assert p.locator('a[href*='+json.dumps('minecraft.net' if MODE=='saddle' else 'guinnessworldrecords.com')+']').count()>0
  if MODE=='vending':assert not any('m-487b6838eb40d9.webp' in x for x in requests)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(OUT/f'local54-{MODE}-{w}-reveal.png'),full_page=True)
  p.get_by_role('button',name='К табло',exact=True).click();assert p.get_by_test_id('question-reveal-media').count()==0;assert not errors,errors
  print(w,MODE,'local54 actual source-backed text, answer and source reveal, manual advance PASS',flush=True);p.close()
 b.close()
