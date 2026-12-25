"""Actual compiled standalone four revised safe cards and Hub compatible secret role projection (test bridge only)."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ.get('QA_OUT','/tmp'));OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/'
gate=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"import {ordinaryChangesV45} from './src/games/editorial-ordinary-v45.ts';console.log(JSON.stringify(ordinaryChangesV45.filter(x=>x.game==='spy'&&!x.adult)));"],cwd=ROOT/'frontend-next'))
bridge=subprocess.Popen(['node','--experimental-strip-types','tests/v45-party-browser-bridge.mjs'],cwd=ROOT/'frontend-next',stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
def rpc(kind,data):
 bridge.stdin.write(json.dumps({'kind':kind,'data':data},ensure_ascii=False)+'\n');bridge.stdin.flush();res=json.loads(bridge.stdout.readline());return res
def route(legacy=False):
 def handler(r):
  u=urlparse(r.request.url)
  if '/functions/v1/tusnya-' in u.path:
   kind=u.path.rsplit('-',1)[-1];d=r.request.post_data_json
   if legacy:d['partyBankRevision']=24
   res=rpc(kind,d);return r.fulfill(status=res['status'],body=res['body'],content_type='application/json')
  if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
  if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
  if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
   f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
   if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
  return r.abort()
 return handler
def btn(p,t):return p.get_by_role('button',name=t,exact=True)
def make(b,actor,n,w,legacy=False,hub=None):
 p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
 p.set_default_timeout(30000);p.route('**/*',route(legacy));p.add_init_script('window.Telegram={WebApp:{initData:"hub-test-'+actor+'",initDataUnsafe:{user:{id:'+str(n)+',first_name:"'+actor+'"}},ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},onEvent(){},offEvent(){}}};')
 errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.goto(URL+('hub.html'+('?hub='+hub if hub else '') if hub is not None else 'tusnya.html'),wait_until='domcontentloaded');return p,errs
def raw(kind,actor,code,**kw):
 x=rpc(kind,{'initData':'hub-test-'+actor,'code':code,'partyBankRevision':25,**kw});return x['status'],json.loads(x['body'])
def fit(p,err):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not err,err
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
  for idx,row in enumerate(gate):
   game,mood=row['game'],row['mood'];pages=[make(b,a,i+1,320 if i==0 and idx%2==0 else 390,legacy=i==1) for i,a in enumerate(['host','alice','bob'])]
   h,a,g=[p for p,e in pages]
   for p in (h,a,g):p.locator('.tusnya-game-tile[data-game="'+game+'"]').click();p.locator('.tusnya-mode-button[data-mode="online"]').click()
   h.locator('.tusnya-mood-card[data-mood="'+mood+'"]').click();btn(h,'Создать комнату').click();h.get_by_role('heading',name='Собираем компанию').wait_for()
   code=h.locator('.po-room-bar button strong').inner_text()
   for p in (a,g):btn(p,'По коду').click();p.get_by_placeholder('XXXXXX').fill(code);btn(p,'Войти').click();p.get_by_role('heading',name='Собираем компанию').wait_for();btn(p,'Я готов').click()
   expect(h.get_by_role('list',name='Табло игроков').get_by_role('listitem').filter(has_text='Готов')).to_have_count(3,timeout=20000)
   expect(btn(h,'Начать игру')).to_be_enabled();btn(h,'Начать игру').click()
   if game=='imposter':
    words=[]
    for p,actor in zip((h,a,g),('host','alice','bob')):
     btn(p,'Показать секрет').click();word=p.locator('.po-role strong').inner_text();words.append(word)
     status,s=raw('party',actor,code,action='state',game=game,partyBankRevision=24 if actor=='alice' else 25);assert status==200 and s['room']['bankRevision']==25 and s['room'].get('result') is None and 'deck' not in s['room'];assert s['room']['role']['word']==word
     assert not any(p.get_by_text(v,exact=True).count() for v in row['afterPayload'] if v!=word)
     btn(p,'Скрыть секрет').click()
    assert set(words)==set(row['afterPayload']);btn(h,'Начать голосование').click()
   elif game=='spy':
    seen=0
    for p,actor in zip((h,a,g),('host','alice','bob')):
     btn(p,'Показать секрет').click();status,s=raw('party',actor,code,action='state',game=game,partyBankRevision=24 if actor=='alice' else 25);assert status==200 and s['room']['bankRevision']==25 and 'deck' not in s['room'];role=s['room']['role'];word=p.locator('.po-role strong').inner_text()
     if role['kind']=='spy':assert word=='Не знаешь место' and 'word' not in role
     else:assert word==row['afterPayload'][0] and role['detail'] in row['afterPayload'][1:];seen+=1
     btn(p,'Скрыть секрет').click()
    assert seen==2;btn(h,'Начать голосование').click()
   else:
    for p,actor in zip((h,a,g),('host','alice','bob')):
     expect(p.get_by_role('heading',name=row['afterPayload'],exact=True)).to_be_visible();assert not p.get_by_text(row['beforePayload'],exact=True).count()
     status,s=raw('party',actor,code,action='state',game=game,partyBankRevision=24 if actor=='alice' else 25);assert status==200 and s['room']['bankRevision']==25 and s['room'].get('result') is None
   for p in (h,a,g):p.locator('.po-choices button:not([disabled])').first.click()
   expect(btn(h,'Открыть результаты')).to_be_enabled();btn(h,'Открыть результаты').click()
   for p,e in pages:p.get_by_role('heading',name='Результаты').wait_for();fit(p,e)
   if game=='imposter':
    for p in (h,a,g):assert row['afterPayload'][0] in p.locator('.po-reveal-secret').all_text_contents() or any(row['afterPayload'][0] in t for t in p.locator('.po-reveal-secret').all_text_contents())
   h.screenshot(path=str(OUT/f'online-{game}-{mood}.png'),full_page=True)
   print('actual standalone',game,mood,'exact bank25 incl old24 client, 3 phones, private vote and reveal PASS',flush=True)
   for p,e in pages:p.close()
  # New Hub room on same exact production adapter, safe revision22 and observer projection.
  hp=make(b,'host',1,320,hub='');ap=make(b,'alice',2,390,True,hub='hub_player_ABC234');gp=make(b,'bob',3,390,hub='hub_player_ABC234')
  h,a,g=[x[0] for x in (hp,ap,gp)];btn(h,'Создать комнату').click();h.get_by_text('Компания собирается').wait_for()
  for p in (a,g):btn(p,'Войти').click();p.get_by_text('Компания собирается').wait_for()
  tp=make(b,'tv',4,1024,True,hub='hub_observer_ABC234');t=tp[0];btn(t,'Войти').click();t.get_by_text('Только просмотр').wait_for()
  for p in (h,a,g):btn(p,'Я готов!').click()
  btn(h,'Шпион').click();btn(h,'Начать голосование').click()
  for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();btn(p,'Шпион').click()
  btn(h,'Показать выбор').click();h.get_by_role('heading',name='Шпион',exact=True).wait_for();h.locator('.hub-card select').first.select_option('memes');btn(h,'Играть всей компанией').click()
  pair=next(x['afterPayload'] for x in gate if x['game']=='spy' and x['mood']=='memes');words=[]
  for p,actor in zip((h,a,g),('host','alice','bob')):
   p.get_by_text('Шпион · 1/3',exact=False).wait_for(timeout=30000)
   st,r=raw('hub',actor,'ABC234',action='state',adultProtocol=1,captionProtocol=1,phoneProtocol=1,lieProtocol=1,partyBankRevision=24 if actor=='alice' else 25);assert st==200 and r['room']['match']['bankRevision']==25
   role=r['room']['match']['role'];btn(p,'Показать секрет только себе').click();secret=p.locator('.hub-secret').inner_text()
   if role['kind']=='spy':assert role.get('word') is None and pair[0] not in secret
   else:assert role['word']==pair[0] and pair[0] in secret and role['detail'] in pair[1:];words.append(role['word'])
  assert words==[pair[0],pair[0]]
  st,r=raw('hub','tv','ABC234',action='state',adultProtocol=1,captionProtocol=1,phoneProtocol=1,lieProtocol=1,partyBankRevision=24);assert st==200 and r['room']['match'].get('role') is None and r['room']['match'].get('result') is None
  assert not any(t.get_by_text(x,exact=True).count() for x in pair)
  btn(h,'Начать голосование').click()
  for p in (h,a,g):p.locator('.hub-choice-list button:not([disabled])').first.click()
  btn(h,'Открыть результаты').click();h.get_by_role('heading',name='Результаты раунда').wait_for()
  for p,e in (hp,ap,gp,tp):fit(p,e)
  print('actual Hub 3 phones + observer new25 secret location and old24 client projection PASS',flush=True)
  b.close()
finally:bridge.terminate();bridge.wait(timeout=10)
