import os,json,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve();OUT=Path(os.environ.get('SCREEN_DIR','/tmp/v21ux-after'));OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html'
widths=[int(x) for x in os.environ.get('TEST_WIDTHS','320,360,375,390,430').split(',')]
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def snap(p,w,k,selector=None):
 if selector:p.locator(selector).first.evaluate("(x)=>x.scrollIntoView({block:'start',behavior:'instant'})")
 else:p.evaluate("window.scrollTo(0,0)")
 p.wait_for_timeout(80);p.screenshot(path=str(OUT/f'{w}-{k}.png'))
 result=p.evaluate('''() => {
 const target=(sel)=>[...document.querySelectorAll(sel)].filter(e=>e.getBoundingClientRect().width>0).map(e=>{let b=e.getBoundingClientRect();return [e.textContent.trim().slice(0,60),Math.round(b.x),Math.round(b.y+scrollY),Math.round(b.width),Math.round(b.height),e.scrollWidth-e.clientWidth]});
 const overflow=[...document.querySelectorAll('button,summary,h1,h2,h3,h4,label,p,select')].filter(e=>{let b=e.getBoundingClientRect();return b.width&&getComputedStyle(e).visibility!=='hidden'&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX!=='scroll'}).map(e=>[e.textContent.trim().slice(0,70),e.className,e.scrollWidth-e.clientWidth]);
 return {overflow:document.documentElement.scrollWidth-innerWidth,scrollY:Math.round(scrollY),height:document.documentElement.scrollHeight,small:target('.tusnya-tile-favorite,.tusnya-mode-hub-link,.tusnya-filter-list button,.tusnya-search button,.tusnya-catalog-preferences summary'),over:overflow.slice(0,20),cards:target('.tusnya-game-tile'),meta:target('.tusnya-tile-modes'),actions:target('.game-primary,.game-ghost,.pg-action,.np-primary,.np-secondary').slice(0,12)};
 }''')
 assert result['overflow']<=1,(w,k,result);assert not result['over'],(w,k,result['over']);print(w,k,json.dumps(result,ensure_ascii=False),flush=True)
 return result
def btn(p,t):return p.get_by_role('button',name=t,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in widths:
  p=b.new_page(viewport={'width':w,'height':845},device_scale_factor=1,is_mobile=True,has_touch=True,reduced_motion='reduce')
  p.set_default_timeout(10000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
  errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');expect(p.locator('.tusnya-game-tile[data-game="svoyak"]')).to_be_visible()
  home=snap(p,w,'home')
  expect(p.get_by_role('button',name='Выбрать игру',exact=True)).to_be_visible()
  assert p.evaluate("()=>[...document.querySelectorAll('.tusnya-feature-simple')].every(x=>x.querySelector('.tusnya-feature-copy').getBoundingClientRect().width>=x.clientWidth-32)"),'feature text still constrained to half card'
  btn(p,'Выбрать игру').click();expect(p.locator('.tusnya-catalog-title')).to_be_focused();assert 0<=p.locator('.tusnya-catalog-title').bounding_box()['y']<=32
  assert p.locator('.tusnya-game-tile').count()==20
  rows=p.evaluate("()=>[...document.querySelectorAll('.tusnya-game-wrap')].map(e=>{let b=e.querySelector('.tusnya-game-tile').getBoundingClientRect();return [Math.round(b.top),Math.round(b.height)]})")
  assert all(abs(rows[i][0]-rows[i+1][0])<=1 and abs(rows[i][1]-rows[i+1][1])<=1 for i in range(0,len(rows)-1,2)),rows
  assert p.evaluate("()=>[...document.querySelectorAll('.tusnya-tile-favorite,.tusnya-filter-list button')].every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)"),'undersized targets'
  assert p.evaluate("()=>[...document.querySelectorAll('.tusnya-holiday-stamp')].every(e=>{let a=e.getBoundingClientRect(),b=e.closest('.tusnya-game-wrap').querySelector('.tusnya-tile-favorite').getBoundingClientRect();return a.right<=b.left+1})"),'sticker overlaps favorite'
  p.get_by_role('button',name='В избранное: Свояк').click();expect(p.get_by_role('button',name='Убрать из избранного: Свояк')).to_be_visible()
  p.get_by_role('button',name='Избранное',exact=True).click();assert p.locator('.tusnya-game-tile').count()==1;p.get_by_role('button',name='Все игры',exact=True).click()
  p.get_by_role('searchbox',name='Найти игру').fill('крокодил');expect(p.locator('.tusnya-game-tile')).to_have_count(1);clear=p.get_by_role('button',name='Очистить поиск');assert clear.bounding_box()['width']>=44 and clear.bounding_box()['height']>=44;clear.click();expect(p.locator('.tusnya-game-tile')).to_have_count(20)
  p.locator('.tusnya-catalog-preferences summary').first.click();p.locator('.tusnya-recommend summary').click();snap(p,w,'settings','.tusnya-catalog-preferences');p.locator('.tusnya-recommend select').nth(1).select_option('short');assert p.evaluate("()=>[...document.querySelectorAll('.tusnya-recommend-options select,.tusnya-recommend-choices button')].every(x=>x.getBoundingClientRect().height>=44)");snap(p,w,'recommend','.tusnya-recommend');p.locator('.tusnya-catalog-preferences summary').first.click();p.locator('.tusnya-recommend summary').click()
  snap(p,w,'catalog','.tusnya-catalog-title');p.locator('.tusnya-game-tile[data-game="lie"]').scroll_into_view_if_needed();snap(p,w,'catalog-bottom','[data-game="lie"]')
  p.locator('.tusnya-game-tile[data-game="flag"]').click();snap(p,w,'mode');p.locator('[data-mode="local"]').click();snap(p,w,'flag-setup')
  btn(p,'Играть').click();expect(p.locator('.tg-stage')).to_have_attribute('data-scene','question');snap(p,w,'flag-question')
  btn(p,'Голосовать').click()
  for i in range(3):
   btn(p,'Мне можно смотреть').click();p.locator('.fg-choice').nth(i).click()
  expect(p.locator('.tg-stage')).to_have_attribute('data-scene','flag-reveal');expect(p.locator('.fg-anon-label strong')).to_contain_text('3 голоса');snap(p,w,'flag-result')
  # New page provides consistent game entry without relying on altered local history.
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();snap(p,w,'svoyak-lobby');btn(p,'Играть').click();snap(p,w,'svoyak-setup')
  contrast=p.locator('.game-modes button[aria-pressed=true] small').evaluate("el=>{const a=getComputedStyle(el).color,b=getComputedStyle(el.closest('button')).backgroundColor;const lum=(c)=>c.match(/[0-9]+/g).slice(0,3).map(v=>{v=Number(v)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}")
  assert contrast>=4.5,contrast;print(w,'selected mode subtitle contrast',round(contrast,2),flush=True)
  btn(p,'Открыть табло').click();expect(p.locator('.game-values button').first).to_be_visible();snap(p,w,'svoyak-board')
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();btn(p,'Визуальный раунд').click();snap(p,w,'visual-setup');p.locator('.vr-theme').filter(has_text='Мемная лаборатория').click();snap(p,w,'visual-play');btn(p,'Пропустить').click();snap(p,w,'visual-result');source=p.locator('.vr-credits summary');assert source.bounding_box()['height']>=44;source.click();expect(p.locator('.vr-credits')).to_have_attribute('open','');source.click();btn(p,'Следующее задание').click()
  # Complete one new local session with skips to exercise result.
  for i in range(2,6):
   btn(p,'Пропустить').click();btn(p,'Итоги раунда' if i==5 else 'Следующее задание').click()
  snap(p,w,'visual-final');assert not errs,errs;p.close()
 b.close()
