"""Actual compiled standalone four revised safe cards and Hub compatible secret role projection (test bridge only)."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OLD=Path(os.environ['TUSNYA_OLD_DIST']).resolve();REV=int(os.environ.get('ROOM_REV','27'));OUT=Path(os.environ.get('QA_OUT','/tmp'));OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/'
gate=[{"game":"imposter","mood":"smart","afterPayload":(["Отключить уведомления","Убрать чат в архив"] if REV==27 else ["Чёрный список","Блокировка"])}]
bridge=subprocess.Popen(['node','--experimental-strip-types','tests/v55-p-party-browser-bridge.mjs'],cwd=ROOT/'frontend-next',stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
def rpc(kind,data):
 bridge.stdin.write(json.dumps({'kind':kind,'data':data},ensure_ascii=False)+'\n');bridge.stdin.flush();res=json.loads(bridge.stdout.readline());return res
def route(legacy=False):
 def handler(r):
  u=urlparse(r.request.url)
  if '/functions/v1/tusnya-' in u.path:
   kind=u.path.rsplit('-',1)[-1];d=r.request.post_data_json
   assert d.get('partyBankRevision')==(26 if legacy else 27),(legacy,d.get('partyBankRevision'),d.get('action'))
   res=rpc(kind,d);return r.fulfill(status=res['status'],body=res['body'],content_type='application/json')
  if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
  if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
  if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
   root=OLD if legacy else DIST;f=(root/u.path.removeprefix('/myday/next/')).resolve()
   if f.is_file() and root in f.parents:return r.fulfill(path=f)
  return r.abort()
 return handler
def btn(p,t):return p.get_by_role('button',name=t,exact=True)
def make(b,actor,n,w,legacy=False,hub=None):
 p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
 p.set_default_timeout(30000);p.route('**/*',route(legacy));p.add_init_script('window.Telegram={WebApp:{initData:"hub-test-'+actor+'",initDataUnsafe:{user:{id:'+str(n)+',first_name:"'+actor+'"}},ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},onEvent(){},offEvent(){}}};')
 errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.goto(URL+('hub.html'+('?hub='+hub if hub else '') if hub is not None else 'tusnya.html'),wait_until='domcontentloaded');return p,errs
def raw(kind,actor,code,**kw):
 x=rpc(kind,{'initData':'hub-test-'+actor,'code':code,'partyBankRevision':27,**kw});return x['status'],json.loads(x['body'])
def fit(p,err):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not err,err
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
  for idx,row in enumerate(gate):
   game,mood=row['game'],row['mood'];pages=[make(b,a,i+1,320 if i==0 and idx%2==0 else 390,legacy=i==1 or (i==0 and REV==26)) for i,a in enumerate(['host','alice','bob'])]
   h,a,g=[p for p,e in pages]
   for p in (h,a,g):p.locator('.tusnya-game-tile[data-game="'+game+'"]').click();p.locator('.tusnya-mode-button[data-mode="online"]').click()
   h.locator('.tusnya-mood-card[data-mood="'+mood+'"]').click();btn(h,'Создать комнату').click();h.get_by_role('heading',name='Собираем компанию').wait_for()
   code=h.locator('.po-room-bar button strong').inner_text()
   for p in (a,g):btn(p,'По коду').click();p.get_by_placeholder('XXXXXX').fill(code);btn(p,'Войти').click();p.get_by_role('heading',name='Собираем компанию').wait_for();btn(p,'Я готов').click()
   expect(h.get_by_role('list',name='Табло игроков').get_by_role('listitem').filter(has_text='Готов')).to_have_count(3,timeout=20000)
   expect(btn(h,'Начать игру')).to_be_enabled();btn(h,'Начать игру').click()
   words=[]
   for p,actor in zip((h,a,g),('host','alice','bob')):
    expect(btn(p,'Показать секрет')).to_be_visible()
    for word in row['afterPayload']:assert not p.get_by_text(word,exact=True).count()
    btn(p,'Показать секрет').click()
    word=p.locator('.po-role strong').inner_text();assert word in row['afterPayload'];words.append(word)
    assert not p.get_by_text(next(x for x in row['afterPayload'] if x!=word),exact=True).count()
    status,state=raw('party',actor,code,action='state',game=game,partyBankRevision=26 if actor=='alice' or (actor=='host' and REV==26) else 27);assert status==200 and state['room']['bankRevision']==REV and state['room'].get('result') is None and state['room']['role']['word']==word
   assert set(words)==set(row['afterPayload'])
   btn(h,'Начать голосование').click()
   for p in (h,a,g):expect(p.locator('.po-choices button:not([disabled])').first).to_be_visible()
   for p in (h,a,g):p.locator('.po-choices button:not([disabled])').first.click()
   expect(btn(h,'Открыть результаты')).to_be_enabled();btn(h,'Открыть результаты').click()
   for p,e in pages:p.get_by_role('heading',name='Результаты').wait_for();fit(p,e)
   h.screenshot(path=str(OUT/f'online-{game}-{mood}.png'),full_page=True)
   print('actual standalone',game,mood,'exact bank',REV,'incl frozen actual old26 client, 3 phones, private vote and reveal PASS',flush=True)
   for p,e in pages:p.close()
  # New Hub room on same exact production adapter, safe revision22 and observer projection.
  hp=make(b,'host',1,320,legacy=REV==26,hub='');ap=make(b,'alice',2,390,True,hub='hub_player_ABC234');gp=make(b,'bob',3,390,hub='hub_player_ABC234')
  h,a,g=[x[0] for x in (hp,ap,gp)];btn(h,'Создать комнату').click();h.get_by_text('Компания собирается').wait_for()
  for p in (a,g):btn(p,'Войти').click();p.get_by_text('Компания собирается').wait_for()
  btn(h,'Создать ссылку для ТВ').click();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');field.wait_for();secret=field.input_value()
  # Real frozen V54 TV bundle, anonymous capability not signed observer.
  t=b.new_page(viewport={'width':1024,'height':768},reduced_motion='reduce');t.set_default_timeout(30000);t.route('**/*',route(True));tvErrors=[];t.on('pageerror',lambda e:tvErrors.append(str(e)));t.goto(secret,wait_until='domcontentloaded');t.get_by_role('heading',name='Компания собирается').wait_for();tp=(t,tvErrors)
  token=secret.split('#tv=')[-1].split('.',1)[1]
  for p in (h,a,g):btn(p,'Я готов!').click()
  for option in h.locator('.hub-game-options button').all():
   selected=option.get_attribute('aria-pressed')=='true'; desired='Самозванец' in option.inner_text()
   if selected!=desired:option.click()
  btn(h,'Начать голосование').click()
  for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();p.locator('.hub-choice-list button').filter(has_text='Самозванец').click()
  btn(h,'Показать выбор').click();h.get_by_role('heading',name='Самозванец',exact=True).wait_for();h.locator('.hub-card select').first.select_option('smart');btn(h,'Играть всей компанией').click()
  row=gate[0]['afterPayload']
  words=[]
  for p,actor in zip((h,a,g,t),('host','alice','bob','tv')):
   if actor!='tv':
    expect(btn(p,'Показать секрет только себе')).to_be_visible();btn(p,'Показать секрет только себе').click()
    word=p.locator('.hub-secret').inner_text().split('\n')[-1];assert word in row;words.append(word)
    assert not p.get_by_text(next(x for x in row if x!=word),exact=True).count()
   else:
    expect(p.get_by_text('Самозванец',exact=False).first).to_be_visible()
    for word in row:assert not p.get_by_text(word,exact=True).count()
   if actor=='tv':
    x=rpc('hub',{'action':'tvState','code':'ABC234','token':token,'partyBankRevision':26,'svoyakCatalog':53,'captionProtocol':1,'phoneProtocol':1,'lieProtocol':1});st,r=x['status'],json.loads(x['body'])
   else:st,r=raw('hub',actor,'ABC234',action='state',adultProtocol=1,captionProtocol=1,phoneProtocol=1,lieProtocol=1,partyBankRevision=26 if actor=='alice' or (actor=='host' and REV==26) else 27)
   assert st==200 and r['room']['match']['bankRevision']==REV and r['room']['match'].get('result') is None
   if actor=='tv':assert r['room']['match'].get('role') is None
  assert set(words)==set(row)
  btn(h,'Начать голосование').click()
  for p in (h,a,g):expect(p.locator('.hub-choice-list button:not([disabled])').first).to_be_visible()
  for p in (h,a,g):p.locator('.hub-choice-list button:not([disabled])').first.click()
  btn(h,'Открыть результаты').click();h.get_by_role('heading',name='Результаты раунда').wait_for()
  for p,e in (hp,ap,gp,tp):fit(p,e)
  t.get_by_text('Секрет:',exact=False).wait_for();t.get_by_text('Другое слово:',exact=False).wait_for();h.screenshot(path=str(OUT/'hub-imposter.png'),full_page=True);t.screenshot(path=str(OUT/'hub-tv-reveal.png'),full_page=True)
  print('actual Hub 3 phones + anonymous frozen V54 TV, bank',REV,'exact Imposter secrets and frozen V54 old26 client projection PASS',flush=True)
  b.close()
finally:bridge.terminate();bridge.wait(timeout=10)
