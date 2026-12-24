"""Actual standalone local catalog29 screen with deterministic saved games. No external media."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve()
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-v20-browser-fixtures.mjs'))]))
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 for w in [320,390]:
  page=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
  page.route('**/*',route);page.route('https://telegram.org/**',lambda r:r.fulfill(body=''));page.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  page.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
  page.add_init_script('localStorage.setItem("tusnya:myday-svoyak-s01-v1",'+json.dumps(json.dumps(FIXTURE['game']))+');')
  page.set_default_timeout(90000);errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.goto(URL,wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game="svoyak"]').click();page.get_by_role('button',name='Продолжить',exact=True).click()
  assert json.loads(page.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'))['edition']=='party-inline-v17'
  for label,cell in FIXTURE['chosen'].items():
   kind=cell['kind']
   assert not cell.get('special')
   page.locator('.game-values button').nth(cell['cell']).click()
   if kind=='text':
    assert page.get_by_role('link',name='Проверка факта',exact=True).count()==0
    page.get_by_role('button',name='Начать отсчёт',exact=True).click()
    page.get_by_role('button',name=cell['choice'],exact=True).click()
    expect(page.get_by_role('link',name='Проверка факта',exact=True)).to_have_attribute('href',cell['reference'])
    page.get_by_role('button',name='К табло',exact=True).click();print(w,label,'source shown only after answer PASS',flush=True);continue
   mm=page.locator('.mm16-clue');expect(mm).to_have_attribute('data-kind',kind)
   expect(mm).not_to_have_attribute('data-status','loading',timeout=90000)
   expect(mm).to_have_attribute('data-status','ready')
   assert all(x.is_disabled() for x in page.locator('.game-question .game-choices button').all())
   start=page.get_by_role('button',name='Начать отсчёт',exact=True);assert start.is_disabled()
   if kind=='image':
    assert mm.locator('img').evaluate('(x)=>x.complete && x.naturalWidth>0')
    page.get_by_role('button',name='Ещё подсказка',exact=True).click();page.get_by_role('button',name='Готов отвечать',exact=True).click()
   else:
    media=mm.locator(kind);assert media.evaluate('(m)=>m.readyState>=2 && m.duration>0')
    page.get_by_role('button',name='Воспроизвести',exact=True).click()
   expect(mm).to_have_attribute('data-gate','true',timeout=90000)
   expect(start).to_be_enabled();start.click()
   expect(page.locator('.game-question .game-choices button').first).to_be_enabled()
   page.get_by_role('button',name=cell['choice'],exact=True).click()
   expect(page.locator('.game-explanation')).to_contain_text('Верно')
   if cell.get('rebus'):expect(page.locator('.game-explanation')).to_contain_text('ИИ-иллюстрация')
   else:expect(page.get_by_role('link',name='Источник',exact=True)).to_be_visible()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   page.get_by_role('button',name='К табло',exact=True).click()
   print(w,label,'actual decode/play gate/answer/credit PASS',flush=True)
  assert not errs,errs;page.close()
 b.close()
