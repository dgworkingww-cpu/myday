"""Actual compiled local constructor: counts and true launch, not a physical phone."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
MODE=os.environ.get('MODE','after'); URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
  p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
  errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="flag"]').click()
  p.get_by_role('button',name='На одном телефоне',exact=False).click();p.get_by_role('button',name='Свои темы',exact=True).click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000)
  tc.get_by_role('button',name='Приличные люди',exact=True).click()
  tc.locator('details > summary').filter(has_text='Жизнь').click()
  tc.get_by_role('button',name='Добавить Переписки',exact=True).click()
  tc.locator('.tc-ready select').select_option('1')
  status=tc.locator('[role=status]');expect(status).to_contain_text(('0' if MODE=='after' else '1')+' доступно')
  start=tc.get_by_role('button',name='Начать с моими темами',exact=True)
  if MODE=='after':expect(start).to_be_disabled();expect(tc.locator('.tc-warning')).to_contain_text('Карточек не хватает')
  else:expect(start).to_be_enabled()
  p.screenshot(path=str(OUT/f'{MODE}-{w}-shortage.png'),full_page=True)
  if MODE=='after':
   # Clearing history/feedback cannot reintroduce a confirmed hard-stop.
   tc.get_by_role('button',name='Сбросить темы',exact=True).click()
   tc.get_by_role('button',name='Пошла жара',exact=True).click()
   # Strict greenFlags remains playable with 17 exact eligible cards, not mixed.
   tc.locator('details > summary').filter(has_text='Отношения').click()
   tc.get_by_role('button',name='Добавить Зелёные флаги',exact=True).click()
   expect(status).to_contain_text('17 доступно')
   expect(start).to_be_enabled();p.screenshot(path=str(OUT/f'{MODE}-{w}-available.png'),full_page=True)
   start.click();expect(tc).to_have_count(0)
   # Actual game's first visible question must be one of the eligible remaining prompts.
   p.wait_for_timeout(200)
   body=p.locator('.fg-root').inner_text()
   eligible=json.loads(Path(os.environ['COMPARISON']).read_text())['reductions']
   allowed=next(x['remaining'] for x in eligible if x['game']=='flag' and x['topic']=='greenFlags' and x['intensity']==3)
   found=[x for x in allowed if x['prompt'] in body]
   assert len(found)==1,body
   p.screenshot(path=str(OUT/f'{MODE}-{w}-actual-game.png'),full_page=True)
  assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1'); assert not errors,errors
  print(MODE,w,'PASS',flush=True);p.close()
 b.close()
