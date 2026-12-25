"""Actual compiled catalog and filters; compare baseline with BASELINE=1.
Mock Telegram, static assets only. No private accounts, network or gameplay data."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:catalog:v1:user:345';BASELINE=os.environ.get('BASELINE')=='1'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def shot(p,w,s):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(OUT/f'{w}-{s}.png'))
def names(p):return p.locator('.tusnya-game-tile').evaluate_all('xs=>xs.map(e=>e.dataset.game)')
def check_buttons(p):
 controls=p.locator('.tusnya-filter-list button:visible,.tusnya-filter-disclosure:visible,.tusnya-search button:visible')
 sizes=controls.evaluate_all("xs=>xs.map(x=>({text:(x.textContent||x.getAttribute('aria-label')).trim(),w:x.getBoundingClientRect().width,h:x.getBoundingClientRect().height,overflow:x.scrollWidth>x.clientWidth+1}))")
 assert all(x['w']>=44 and x['h']>=44 and not x['overflow'] for x in sizes),sizes
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion=os.environ.get('MOTION','reduce'));p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');tiles=p.locator('.tusnya-game-tile');expect(tiles).to_have_count(20)
  p.get_by_role('button',name='Выбрать игру',exact=False).click();expect(p.get_by_role('heading',name='Выбирай игру')).to_be_in_viewport();p.wait_for_function("document.querySelector('.tusnya-catalog-title').getBoundingClientRect().top <= 22")
  print(w,'firstTileY',round(tiles.first.bounding_box()['y'],1),'filterHeight',round(p.locator('.tusnya-filters' if BASELINE else '.tusnya-filter-quick').bounding_box()['height'],1),flush=True);shot(p,w,'catalog');check_buttons(p)
  if BASELINE:
   p.get_by_role('button',name='Новинки',exact=True).click();p.get_by_role('searchbox').fill('суд');expect(tiles).to_have_count(1);shot(p,w,'search');print(w,'baseline single novelty display',tiles.first.evaluate('e=>getComputedStyle(e).display'),flush=True);c.close();continue
  options=p.get_by_role('button',name='Подборки',exact=True);expect(options).to_have_attribute('aria-expanded','false');assert p.get_by_role('button',name='Новинки',exact=True).count()==0
  # Keyboard open, Tab through available controls, select category and safe focus return.
  options.focus();p.keyboard.press('Enter');expect(options).to_have_attribute('aria-expanded','true');expect(p.get_by_role('button',name='Новинки',exact=True)).to_be_visible();check_buttons(p);shot(p,w,'expanded')
  p.keyboard.press('Tab');expect(p.get_by_role('button',name='Все игры',exact=True)).to_be_focused();p.keyboard.press('Tab');expect(p.get_by_role('button',name='Избранное',exact=True)).to_be_focused();p.keyboard.press('Tab');expect(p.get_by_role('button',name='Онлайн по коду',exact=True)).to_be_focused();p.keyboard.press('Tab');expect(p.get_by_role('button',name='Новинки',exact=True)).to_be_focused();p.keyboard.press('Enter');expect(options).to_have_attribute('aria-expanded','false');expect(options).to_be_focused();expect(tiles).to_have_count(5);expect(p.locator('.tusnya-catalog-summary')).to_contain_text('Новинки');assert options.get_attribute('data-active')=='true';shot(p,w,'selected')
  p.get_by_role('searchbox').fill('суд');expect(tiles).to_have_count(1);assert names(p)==['court'];assert tiles.first.evaluate('e=>getComputedStyle(e).display')=='flex';assert tiles.first.locator('.tusnya-tile-content').bounding_box()['width']>=tiles.first.bounding_box()['width']-3;check_buttons(p);shot(p,w,'search')
  p.get_by_role('searchbox').fill('никогда');expect(tiles).to_have_count(0);expect(p.get_by_text('Ничего не нашлось')).to_be_visible();p.get_by_role('button',name='Очистить поиск').click();expect(tiles).to_have_count(5)
  options.click();p.get_by_role('button',name='Слова и пантомима',exact=True).click();expect(tiles).to_have_count(4);assert tiles.evaluate_all('xs=>xs.every(e=>getComputedStyle(e).display==="flex")');shot(p,w,'guess');options.click();p.keyboard.press('Escape');expect(options).to_have_attribute('aria-expanded','false');expect(options).to_be_focused()
  p.get_by_role('button',name='Онлайн по коду',exact=True).click();expect(tiles).to_have_count(9);assert 'svoyak' in names(p);p.get_by_role('button',name='Все игры',exact=True).click();expect(tiles).to_have_count(20)
  p.get_by_role('button',name='В избранное: Я никогда не',exact=True).click();assert names(p)[0]=='never';p.get_by_role('button',name='Избранное',exact=True).click();expect(tiles).to_have_count(1);assert names(p)==['never']
  p.get_by_role('button',name='Все игры',exact=True).click();options.click();p.get_by_role('button',name='Общение и блеф',exact=True).click();expect(tiles).to_have_count(8);assert names(p)[0]=='never';p.get_by_role('searchbox').fill('никогда');expect(tiles).to_have_count(1);p.locator('.tusnya-game-tile[data-game=never]').click();p.get_by_role('button',name='Начать',exact=True).click();p.get_by_role('button',name='Итоги партии').click();p.get_by_role('button',name='Назад',exact=True).click();expect(tiles).to_have_count(1);expect(p.get_by_role('searchbox')).to_have_value('никогда');expect(p.locator('.tusnya-catalog-summary')).to_contain_text('Общение и блеф');expect(tiles.first).to_be_focused();shot(p,w,'return')
  p.get_by_role('button',name='Очистить поиск').click();p.get_by_role('button',name='Все игры',exact=True).click();expect(tiles).to_have_count(20);assert names(p)[0]=='never';prefs=json.loads(p.evaluate('(k)=>localStorage.getItem(k)',KEY));assert prefs['recent'][0]=='never' and 'never' in prefs['favorites']
  p.reload(wait_until='domcontentloaded');expect(tiles).to_have_count(20);assert names(p)[0]=='never';assert not err,err;print(w,'PASS selection/search/empty/keyboard/escape/focus/favorites/recent/actual start/back/reload',flush=True);c.close()
 b.close()
