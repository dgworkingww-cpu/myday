"""Actual built TUSNYA quick game entry; ensure history only records displayed catalog prompts, never player answers."""
from pathlib import Path
from urllib.parse import urlparse
import os,re,unicodedata
from playwright.sync_api import sync_playwright
DIST=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def normalized(s):return re.sub(r'[^\w]+',' ',unicodedata.normalize('NFKC',s).lower().replace('ё','е'),flags=re.UNICODE).strip()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for game in os.environ.get('TEST_GAMES','spy,lie,imposter,phone,wrong,auction,court,ranking,story,draw').split(','):
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(20000)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)));actualGame='phone' if game=='draw' else game;key=f'tusnya:quick-seen:v1:{actualGame}:user:123'
   def btn(s):return p.get_by_role('button',name=s,exact=True)
   def count_seen():return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k)||"[]").length',key)
   def open_game():
    p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="'+actualGame+'"]').click()
    if game in ('spy','imposter'):p.get_by_text('На одном телефоне',exact=True).click()
    if game in ('imposter','phone','draw','wrong'):btn('Продолжить').click()
    if game=='spy':btn('Раздать роли').click()
    else:btn('Играть').click()
   def card(expected_count):
    if game=='spy':
     assert count_seen()==expected_count;btn('Показать мою роль').click();h=p.locator('.pg-stage h2').inner_text()
     if h=='Ты шпион':btn('Скрыть карточку и передать').click();btn('Показать мою роль').click();h=p.locator('.pg-stage h2').inner_text()
     return h
    if game=='lie':
     assert count_seen()==expected_count;btn('Готов писать').click();assert count_seen()==expected_count
     btn('💡 Подкинь идею').click();return p.locator('.pg-idea [role=status]').inner_text()
    if game=='imposter':
     assert count_seen()==expected_count;words=set()
     while btn('Мне можно смотреть').is_visible():
      btn('Мне можно смотреть').click();words.add(p.locator('.tg-stage h2').inner_text());
      btn('Запомнил — скрыть').click()
     assert len(words)==2,words;return ' | '.join(f'{len(x)} {x}' for x in sorted(normalized(x) for x in words))
    if game=='phone':
     assert count_seen()==expected_count;btn('По памяти').click();assert count_seen()==expected_count;btn('Мне можно смотреть').click();return p.locator('.tg-stage h2').inner_text()
    if game=='draw':
     assert count_seen()==expected_count;btn('Рисунок и догадка').click();btn('Начать цепочку').click();assert count_seen()==expected_count;btn('Мне можно смотреть').click();return p.locator('.dt-phrase').inner_text()
    if game=='wrong':
     assert count_seen()==expected_count;btn('Начать блиц').click();btn('Старт').click();return p.locator('.tg-stage h2').inner_text()
    if game in ('ranking','story'):
     assert count_seen()==expected_count;btn('Телефон у меня').click()
    return p.locator('.np-card h2').inner_text()
   open_game();a=card(0);p.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)||"[]").length===1',arg=key)
   assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key)==[normalized(a)],(game,a,p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key))
   open_game();c=card(1);p.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)||"[]").length===2',arg=key)
   assert normalized(c)!=normalized(a),(game,a,c);assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key)==[normalized(a),normalized(c)],(game,a,c)
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors
   print(w,game,'real ordinary game two sessions, only displayed catalog prompts recorded PASS',flush=True);p.close()
 b.close()
