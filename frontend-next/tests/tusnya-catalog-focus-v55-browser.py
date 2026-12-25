import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def current(p):return p.evaluate('''()=>{let e=document.activeElement,r=e.getBoundingClientRect();return {role:e.tagName,label:e.getAttribute('aria-label'),scrollY,top:r.top,bottom:r.bottom,viewport:innerHeight,w:innerWidth,scrollWidth:document.documentElement.scrollWidth}}''')
def focused(p,locator):
 expect(locator).to_be_focused();d=current(p);assert d['top']>=-1 and d['bottom']<=d['viewport']+1,d;assert d['scrollWidth']==d['w'],d
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w in [320,390,430]:
  for motion in ['reduce','no-preference']:
   c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion=motion);c.route('**/*',route);c.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');p=c.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.goto('https://tusnya.test/myday/next/tusnya.html',wait_until='domcontentloaded');tiles=p.locator('.tusnya-game-tile');expect(tiles).to_have_count(20)
   favorite=lambda game:p.locator(f'.tusnya-game-wrap:has(.tusnya-game-tile[data-game="{game}"]) .tusnya-tile-favorite')
   button=lambda n:p.get_by_role('button',name=n,exact=True)
   # Touch pin two, using the existing order and untouched preferences.
   favorite('identity').tap();favorite('never').tap();expect(tiles.nth(0)).to_have_attribute('data-game','never');expect(tiles.nth(1)).to_have_attribute('data-game','identity')
   button('Избранное').tap();expect(tiles).to_have_count(2);fav=favorite('never');fav.focus();fav.press('Space');focused(p,favorite('identity'));expect(tiles).to_have_count(1)
   p.screenshot(path=str(OUT/f'{w}-{motion}-next.png'))
   # Touch remove the last favorite, then use keyboard for the empty action.
   favorite('identity').tap();expect(tiles).to_have_count(0);empty=p.locator('.tusnya-empty button');focused(p,empty);p.screenshot(path=str(OUT/f'{w}-{motion}-empty.png'));empty.press('Space');expect(tiles).to_have_count(20);focused(p,p.locator('.tusnya-catalog-title'))
   search=p.get_by_role('searchbox',name='Найти игру');search.fill('Свояк');expect(tiles).to_have_count(1);clear=button('Очистить поиск');clear.focus();clear.press('Space');focused(p,search);expect(search).to_have_value('');expect(tiles).to_have_count(20)
   search.fill('Красный флаг');expect(tiles).to_have_count(1);clear.tap();focused(p,search);expect(tiles).to_have_count(20)
   # Dismiss keyboard/focus first, then clear by touch. This must not reopen
   # the input; Chromium validates focus behavior, not a physical iOS keyboard.
   search.fill('Свояк');expect(tiles).to_have_count(1);search.blur();expect(search).not_to_be_focused();clear.scroll_into_view_if_needed();top_before=search.bounding_box()['y'];clear.tap();expect(search).not_to_be_focused();expect(search).to_have_value('');expect(tiles).to_have_count(20);assert abs(search.bounding_box()['y']-top_before)<3;assert p.evaluate('document.documentElement.scrollWidth===innerWidth')
   p.screenshot(path=str(OUT/f'{w}-{motion}-touch-cleared.png'))
   # Opening a game alone must not mark recent. Actual start does.
   favorite('identity').tap()
   p.locator('.tusnya-game-tile[data-game=never]').tap();button('Начать').wait_for();button('Начать').tap();expect(p.locator('.pg-stage')).to_be_visible();button('Назад').tap();button('Выйти из партии').tap();expect(tiles).to_have_count(20);expect(tiles.nth(0)).to_have_attribute('data-game','identity');expect(tiles.nth(1)).to_have_attribute('data-game','never');focused(p,p.locator('.tusnya-game-tile[data-game=never]'))
   p.reload(wait_until='domcontentloaded');expect(tiles).to_have_count(20);expect(tiles.nth(0)).to_have_attribute('data-game','identity');expect(tiles.nth(1)).to_have_attribute('data-game','never');assert not errs,errs
   print(w,motion,'touch/keyboard pin→next/empty focus, search clear focus, launch/back/reload preserves ordering PASS',flush=True);c.close()
 b.close()
