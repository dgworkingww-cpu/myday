"""Actual built TUSNYA quick-start cards, two consecutive parties, no live backend."""
from pathlib import Path
from urllib.parse import urlparse
import os,unicodedata,re
from playwright.sync_api import sync_playwright
DIST=Path(os.environ.get('TUSNYA_DIST','/tmp/tusnya-quick-repeat-dist')).resolve()
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def normalized(s):return re.sub(r'[^\w]+',' ',unicodedata.normalize('NFKC',s).lower().replace('ё','е'),flags=re.UNICODE).strip()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for game in os.environ.get('TEST_GAMES','truth,dare,never,who,five,charades,alias,flag,sync,identity').split(','):
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(12000)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   def btn(s):return p.get_by_role('button',name=s,exact=True)
   def open_game():
    p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="'+('truth' if game=='dare' else game)+'"]').click()
    if game in ('who','flag','sync'):p.get_by_text('На одном телефоне',exact=True).click()
    if game in ('truth','dare','never'):btn('Начать').click()
    elif game=='who':btn('Первый вопрос').click()
    else:btn('Играть').click()
   def card():
    if game in ('truth','dare'):btn('Правда' if game=='truth' else 'Действие').click()
    elif game=='five':btn('Старт').click()
    elif game=='charades':btn('Начать показ').click()
    elif game=='alias':btn('Начать').click()
    elif game=='identity':btn('Остальные готовы посмотреть').click()
    t=p.locator('.fg-stage h2' if game in ('flag','sync','identity') else '.pg-stage h2').inner_text();return t.split('\n')[-1] if game=='never' else t
   open_game();a=card();key=f'tusnya:quick-seen:v1:{game}:user:123';p.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)||"[]").length===1',arg=key)
   assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key)==[normalized(a)],(game,a)
   open_game();c=card();p.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)||"[]").length===2',arg=key)
   assert normalized(c)!=normalized(a),(game,a,c);assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key)==[normalized(a),normalized(c)],(game,a,c)
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors
   print(w,game,'real ordinary game two sessions, distinct displayed cards and saved history PASS',flush=True);p.close()
 b.close()
