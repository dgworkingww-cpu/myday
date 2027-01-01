"""Actual compiled standalone/Hub 3 phones. Only real existing licensed/AI photo, no music playback."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/';MODE=os.getenv('MODE','hub');CATALOG=int(os.getenv('CATALOG','54'));legacy=os.getenv('QA_LEGACY')=='1';voice_mode=os.getenv('QA_VOICE');opaque=os.getenv('QA_OPAQUE')=='1';F='media/v16/m-0d0236ddd91e56.webp' if opaque else 'hybrid/qa17-03.webp';pattern='**/'+F.split('/')[-1];cell=5
bridge=subprocess.Popen(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-media-sync-v54-browser-bridge.mjs'))],cwd=ROOT/'frontend-next',stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
def rpc(kind,data):
 bridge.stdin.write(json.dumps({'kind':kind,'data':data},ensure_ascii=False)+'\n');bridge.stdin.flush();res=json.loads(bridge.stdout.readline());assert 'error' not in res,res;return res
def route(r):
 u=urlparse(r.request.url)
 if '/functions/v1/' in u.path:
  data=r.request.post_data_json
  if legacy:data.pop('mediaSyncProtocol',None)
  x=rpc('solo' if u.path.endswith('myday-svoyak') else 'hub',data);return r.fulfill(status=x['status'],body=x['body'],content_type='application/json')
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def req(a,act,**kw):
 d={'action':act,'app':'tusnya','code':'ABC234','initData':'test:'+a,'adultProtocol':1,'svoyakCatalog':CATALOG,'editorialRevision':CATALOG,'format':'arena','partyEdition':True,'mediaEdition':True,'youthEdition':True,'renewEdition':True,'partyRoom':True,'studioEdition':True,'editorialEdition':True,'hybridArt':True,**({} if legacy else {'mediaSyncProtocol':1}),**kw}
 if MODE=='hub' and act!='state' and act!='join':d={'action':'svoyakAction','move':act,'match':1,'round':0,'cell':cell,**{k:v for k,v in d.items() if k!='action'}}
 x=rpc(MODE,d);return x['status'],json.loads(x['body'])
def state(a):
 status,x=req(a,'state');assert status==200,x;return x['room']['svoyak'] if MODE=='hub' else x['room']
def btn(p,n):return p.get_by_role('button',name=n,exact=True)
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
  contexts=[];pages=[];errors=[]
  for i,a in enumerate(['h','a','b']):
   c=b.new_context(viewport={'width':320 if i==0 else 390,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   c.route('**/*',route);c.add_init_script('window.Telegram={WebApp:{initData:"test:'+a+'",initDataUnsafe:{user:{id:'+str(10001+i)+',first_name:"'+a+'"}},ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},onEvent(){},offEvent(){}}};')
   # Test-only silent voice fallback; never fetch or play musical assets.
   if voice_mode and i==0:
    c.add_init_script("""Object.defineProperty(window,'AudioContext',{value:undefined,configurable:true});
     window.__qaUtterance=null;window.__qaUtterances=0;
     Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[],cancel:()=>{},speak:u=>{window.__qaUtterance=u;window.__qaUtterances++;queueMicrotask(()=>u.onstart?.());if(window.__qaUtterances===1)queueMicrotask(()=>u.onend?.());}}});
     Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class{constructor(t){this.text=t;}}});""")
   else:c.add_init_script('Object.defineProperty(window,"speechSynthesis",{value:undefined,configurable:true});')
   p=c.new_page();p.set_default_timeout(30000);p.on('pageerror',lambda e:errors.append(str(e)));contexts.append(c);pages.append(p)
   if MODE=='hub':p.goto(URL+'hub.html?hub=hub_player_ABC234',wait_until='domcontentloaded');btn(p,'Войти').click()
   else:
    p.goto(URL+'tusnya.html',wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Онлайн с друзьями',exact=False).click();p.get_by_role('button',name='Войти По коду друга',exact=False).click();p.locator('input[placeholder="K7PT5M"]').fill('ABC234');btn(p,'Войти в игру').click()
   p.get_by_role('heading',name='Выбор вопроса').wait_for()
  h,a,g=pages
  if voice_mode:
   btn(h,'Ведущий').click();h.wait_for_function('window.__qaUtterances===1')
  contexts[2].route(pattern,lambda r:r.abort())
  h.locator('.game-values button').nth(cell).click()
  for p in (h,a):
   selector='.mm16-clue img' if opaque else '.arena-hybrid img'
   p.locator(selector).first.wait_for();p.wait_for_function('(s)=>document.querySelector(s)?.naturalWidth>0',arg=selector)
   if opaque:btn(p,'Готов отвечать').click()
  g.get_by_text('Фрагмент недоступен' if opaque else 'Картинка не загрузилась. Ответ не раскрывается.',exact=True).wait_for()
  if legacy:
   expect(btn(h,'Начать отсчёт')).to_be_enabled();assert state('h')['deadline']==0;btn(h,'Начать отсчёт').click();h.get_by_role('button',name='Ответить',exact=True).wait_for();assert state('h')['deadline']>0;print(MODE,'legacy pinned behavior preserved: no new readiness gate',flush=True)
  else:
   k=state('h')['mediaGate']['key'];assert k=='0:5:'+F
   for p in pages:expect(p.get_by_text('Медиа готово у 2/3 игроков',exact=True)).to_be_visible(timeout=30000)
   assert state('h')['deadline']==0
   if voice_mode:
    h.wait_for_function('window.__qaUtterances===2');expect(btn(h,'Начать отсчёт после фото')).to_have_count(0)
   else:expect(btn(h,'Начать отсчёт после фрагмента' if opaque else 'Начать отсчёт после фото')).to_be_disabled()
   s,x=req('h','read-done',round=0,cell=cell,mediaKey=k);assert x.get('error'),x
   s,x=req('b','media-ready',round=0,cell=cell,mediaKey=k,ready=True,mediaSyncProtocol=0);assert x.get('code')=='UPDATE_REQUIRED',x
   s,x=req('b','media-ready',round=0,cell=cell,mediaKey='stale',ready=True);assert x.get('error'),x
   for p in pages:assert not p.get_by_role('button',name='Ответить',exact=True).count()
   manual='Озвучка не сработала. Прочитай вопрос вслух, дождись готовности медиа у всех и запусти отсчёт или пропусти вопрос.'
   if voice_mode=='error':
    h.evaluate('window.__qaUtterance.onerror()');expect(h.get_by_text(manual,exact=True)).to_be_visible();expect(btn(h,'Начать отсчёт после фото')).to_be_disabled();assert state('h')['deadline']==0
   h.screenshot(path=str(OUT/(MODE+('-opaque' if opaque else '')+'-waiting.png')),full_page=True)
   contexts[2].unroute(pattern);btn(g,'Повторить загрузку').click()
   if opaque:btn(g,'Готов отвечать').click()
   for p in pages:expect(p.get_by_text('Медиа готово у 3/3 игроков',exact=True)).to_be_visible(timeout=30000)
   assert state('h')['deadline']==0
   if voice_mode:
    if voice_mode=='end':
     expect(btn(h,'Начать отсчёт после фото')).to_have_count(0);assert state('h')['deadline']==0;h.evaluate('window.__qaUtterance.onend()')
    expect(h.get_by_text(manual,exact=True)).to_have_count(1 if voice_mode=='error' else 0)
    for p in (a,g):expect(p.get_by_text(manual,exact=True)).to_have_count(0)
    assert state('h')['deadline']==0
   expect(btn(h,'Начать отсчёт после фрагмента' if opaque else 'Начать отсчёт после фото')).to_be_enabled();btn(h,'Начать отсчёт после фрагмента' if opaque else 'Начать отсчёт после фото').click()
   for p in pages:expect(p.get_by_role('button',name='Ответить',exact=True)).to_be_enabled(timeout=30000)
   views=[state(x) for x in ['h','a','b']];assert len({s['deadline'] for s in views})==1 and views[0]['deadline']>0 and all('mediaGate' not in s for s in views);assert all('correct' not in s['question'] and 'source' not in s['question'] for s in views)
   h.screenshot(path=str(OUT/(MODE+('-opaque' if opaque else '')+'-opened.png')),full_page=True)
   for p in pages:assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   print(MODE,'3 phones, failed load/retry, exact all-ready and same deadline, stale/old rejected, no answer leak PASS',flush=True)
  assert not errors,errors
  for c in contexts:c.close()
  b.close()
finally:bridge.terminate();bridge.wait()
