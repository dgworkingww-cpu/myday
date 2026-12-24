"""Measure actual layout before/after, then exercise nav and local question gates.
TUSNYA_DIST supplies isolated built static files, BASELINE=1 only captures geometry."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve()
OUT=Path(os.environ.get('SCREENSHOTS','/tmp/v18ux-screens'));OUT.mkdir(exist_ok=True,parents=True)
BASELINE=os.environ.get('BASELINE')=='1'
F=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('multimedia-v17-browser-fixtures.mjs'))]))
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def open_page(b,w,game=True):
 p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
 p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
 p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
 if game:p.add_init_script('if(!localStorage.getItem("tusnya:myday-svoyak-s01-v1"))localStorage.setItem("tusnya:myday-svoyak-s01-v1",'+json.dumps(json.dumps(F['game']))+');')
 p.set_default_timeout(20000);p.goto(URL,wait_until='domcontentloaded');return p
def snap(p,w,kind):
 p.evaluate('window.scrollTo(0,0)');p.wait_for_timeout(120)
 p.screenshot(path=str(OUT/f'{w}-{kind}.png'))
 result=p.evaluate('''() => ({height:innerHeight,overflow:document.documentElement.scrollWidth>innerWidth+1,first:document.querySelector('.game-question .game-choices button')?.getBoundingClientRect().top,last:[...document.querySelectorAll('.game-question .game-choices button')].at(-1)?.getBoundingClientRect().bottom,back:[...document.querySelectorAll('.game-back,.tusnya-return')].filter(el=>el.getBoundingClientRect().width>0).map(x=>x.textContent.trim()),player:document.querySelector('.tusnya-players')?.getBoundingClientRect().height})''')
 print(w,kind,json.dumps(result,ensure_ascii=False),flush=True);assert not result['overflow']
 return result
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 for w in [320,390,430]:
  p=open_page(b,w);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.locator('.tusnya-game-tile[data-game=svoyak]').click()
  if not BASELINE:
   assert p.get_by_role('button',name='Все игры',exact=True).count()==1
   p.get_by_role('button',name='Все игры',exact=True).click()
   expect(p.get_by_role('dialog')).to_be_visible()
   p.get_by_role('button',name='Остаться в игре').click()
   assert p.get_by_role('button',name='Все игры',exact=True).evaluate('x=>document.activeElement===x')
  p.get_by_role('button',name='Продолжить',exact=True).click()
  snap(p,w,'board')
  for c in [F['photos'][0],F['other'][0],F['other'][1]]:
   p.locator('.game-values button').nth(c['cell']).click()
   mm=p.locator('.mm16-clue');expect(mm).to_have_attribute('data-status','ready')
   if c['media']['kind']=='image':p.get_by_role('button',name='Готов отвечать',exact=True).click()
   else:
    p.get_by_role('button',name='Воспроизвести',exact=True).click()
    expect(mm).to_have_attribute('data-gate','true',timeout=90000)
   start=p.get_by_role('button',name='Начать отсчёт',exact=True);start.click()
   opts=p.locator('.game-question .game-choices button');expect(opts.first).to_be_enabled()
   geo=snap(p,w,c['media']['kind'])
   if not BASELINE:
    assert len(geo['back'])==1 and geo['back'][0]=='К «Свояку»',geo
    assert geo['first']<845,geo
    assert opts.first.evaluate('(b)=>b.getBoundingClientRect().height>=44')
   p.get_by_role('button',name=c['choice'],exact=True).click();expect(p.locator('.game-explanation')).to_contain_text('Верно');p.get_by_role('button',name='К табло',exact=True).click()
  if not BASELINE:
   p.get_by_role('button',name='К «Свояку»').click();expect(p.get_by_role('button',name='Продолжить',exact=True)).to_be_visible()
  assert not errs,errs;p.close()
 b.close()
