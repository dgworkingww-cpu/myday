import os,json,time
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['DIST']).resolve();OUT=Path(os.environ.get('SCREEN_DIR','/tmp/tusnya-v30-ux-screens'));OUT.mkdir(parents=True,exist_ok=True);URL='https://tusnya.test/myday/next/tusnya.html';MODE=os.environ.get('MODE','after')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w in [320,390,430]:
  p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce' if w==320 else 'no-preference')
  fail=[False]; serve=[False]; req=[]; err=[]
  def route(r):
   u=urlparse(r.request.url)
   if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
   if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
   if '/functions/v1/tusnya-hub' in u.path:
    d=r.request.post_data_json;req.append(d)
    if fail[0] or not serve[0]:return r.fulfill(status=503,content_type='application/json',body='{"error":"Связь прервалась. Попробуй ещё раз."}')
    room={'code':'ABC234','rev':1,'phase':'lobby','role':'player','me':'a','host':'a','max':10,'players':[{'seat':'a','name':d.get('name') or 'ДлинныйТестовыйНик','score':0,'ready':False,'host':True}], 'observerCount':0,'now':int(time.time()*1000),'available':['flag','sync'],'implemented':['flag','sync'],'history':[]}
    return r.fulfill(content_type='application/json',body=json.dumps({'room':room},ensure_ascii=False))
   if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
    f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
    if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
   return r.abort()
  p.route('**/*',route);p.on('pageerror',lambda e:err.append(str(e)));p.set_default_timeout(25000)
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345,first_name:"Тест"}},ready(){},expand(){}}};')
  def snap(s):
   p.screenshot(path=str(OUT/f'{MODE}-{w}-{s}.png'),full_page=False,timeout=20000)
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  def btn(n):return p.get_by_role('button',name=n,exact=True)
  def bounds(e):return e.evaluate('x=>({height:x.getBoundingClientRect().height,width:x.getBoundingClientRect().width,font:parseFloat(getComputedStyle(x).fontSize),clamp:getComputedStyle(x).webkitLineClamp,scroll:x.scrollHeight-x.clientHeight})')
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile').first.wait_for()
  q=p.get_by_role('searchbox',name='Найти игру'); q.scroll_into_view_if_needed();snap('catalog-search')
  desc=p.locator('.tusnya-tile-content p').first;desc.scroll_into_view_if_needed();snap('catalog-card')
  d=bounds(desc);qv=bounds(q);print(w,'catalog',qv,d,flush=True)
  if MODE=='after':assert qv['height']>=44 and d['font']>=14 and d['scroll']<=2
  q.fill('Свояк');assert p.locator('.tusnya-game-tile').count()==1;btn('Очистить поиск').click();assert p.locator('.tusnya-game-tile').count()==20
  p.locator('.tusnya-game-tile[data-game=svoyak]').click()
  s1=p.locator('.studio-offline summary');s2=p.locator('.game-rules summary').first
  s1.scroll_into_view_if_needed();snap('svoyak-intro')
  print(w,'rules',bounds(s1),bounds(s2),flush=True)
  if MODE=='after': assert bounds(s1)['height']>=44 and bounds(s2)['height']>=44
  btn('Играть').click();toggle=p.locator('.game-toggle');toggle.scroll_into_view_if_needed()
  box=bounds(toggle);print(w,'toggle label',box,flush=True)
  before=toggle.locator('input').is_checked();toggle.locator('span').click();assert toggle.locator('input').is_checked()!=before
  if MODE=='after':assert box['height']>=44
  snap('svoyak-setup')
  p.goto(URL,wait_until='domcontentloaded');btn('Собрать компанию').click();btn('По коду').click()
  code=p.get_by_label('Код комнаты');name=p.get_by_label('Псевдоним')
  code.fill('123456');name.fill('ДлинныйТестовыйНик');assert name.input_value()=='ДлинныйТестовыйНик';assert btn('Войти').is_disabled();print(w,'invalid',code.input_value(),code.get_attribute('aria-invalid'),flush=True);snap('join-invalid')
  if MODE=='after':assert code.input_value()=='123456' and code.get_attribute('aria-invalid')=='true';expect(p.locator('#hub-code-help')).to_contain_text('Проверь код')
  code.fill('abc234');assert code.input_value()=='ABC234';assert btn('Войти').is_enabled()
  btn('Войти').click();expect(p.get_by_text('Связь прервалась. Попробуй ещё раз.',exact=True)).to_be_visible();snap('join-offline')
  assert req[-1]['code']=='ABC234' and req[-1]['name']=='ДлинныйТестовыйНик'
  serve[0]=True;btn('Войти').click();expect(p.get_by_text('Компания собирается',exact=True)).to_be_visible();snap('join-room')
  if MODE=='after':
   fail[0]=True;expect(p.get_by_text('Связь прервалась. Место в комнате сохранено, пытаемся переподключиться…',exact=True)).to_be_visible(timeout=12000);snap('reconnect-pending')
   assert p.locator('.hub-player').count()==1
   fail[0]=False;expect(p.get_by_text('Связь прервалась. Место в комнате сохранено, пытаемся переподключиться…',exact=True)).to_have_count(0,timeout=12000);assert p.locator('.hub-player').count()==1;snap('reconnect-restored')
   p.reload(wait_until='domcontentloaded');btn('Вернуться в прошлую комнату').click();expect(p.get_by_text('Компания собирается',exact=True)).to_be_visible();assert p.locator('.hub-player').count()==1;snap('reopen')
  assert not err,err;print(w,MODE,'PASS',flush=True);p.close()
 b.close()
