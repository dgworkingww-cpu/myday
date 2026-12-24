import json, urllib.request
from playwright.sync_api import sync_playwright
base="http://127.0.0.1:4199/myday/next/hub.html"
api="http://127.0.0.1:4200/functions/v1/tusnya-hub"
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4200",supabaseAnonKey:"local-test"};'
pattern="**/functions/v1/tusnya-hub"
def phone(browser,actor,n,width=390,height=844,payload=None):
 c=browser.new_context(viewport={"width":width,"height":height},device_scale_factor=1,locale="ru-RU")
 c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};')
 c.route("**/telegram-web-app.js",lambda r:r.fulfill(status=200,body=""));c.route("**/backend-config.js",lambda r:r.fulfill(status=200,body=""))
 p=c.new_page();p.set_default_timeout(60000);p.on("pageerror",lambda e: print("PAGE ERROR",actor,str(e)))
 p.goto(base+("?hub="+payload if payload else ""),wait_until="domcontentloaded")
 return c,p
def response_is(action):
 def check(r):
  if r.request.method!='POST' or not r.url.endswith('/tusnya-hub'):return False
  try:return r.request.post_data_json.get('action')==action
  except:return False
 return check
def strip_field(action,field):
 def handler(route):
  if route.request.method=='POST':
   body=route.request.post_data_json
   if body['action']==action and field in body:
    del body[field];route.continue_(post_data=json.dumps(body));return
  route.continue_()
 return handler
def raw(p,body):
 return p.evaluate('''async ({api,body})=>{const r=await fetch(api,{method:"POST",headers:{"Content-Type":"application/json",apikey:"local-test"},body:JSON.stringify({...body,initData:window.Telegram?.WebApp?.initData??""})});return {status:r.status,...await r.json()}}''',{'api':api,'body':body})
def ready_vote(h,a,g,game):
 for p in (h,a,g):p.get_by_role('button',name='Я готов!',exact=True).click()
 h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in (h,a,g):
  p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name=game,exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.get_by_role('heading',name=game,exact=True).wait_for()
def assert_no_overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 ch,h=phone(b,'host',1,320);h.goto(base.replace('hub.html','tusnya.html'),wait_until='domcontentloaded');h.get_by_role('button',name='Собрать вечер',exact=True).wait_for();h.get_by_role('button',name='Собрать компанию',exact=True).click();h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 # Legacy host launch intentionally strips new protocol marker; old client vote
 # omits epoch. Actual real UI/handler must still work for existing active rooms.
 ready_vote(h,a,g,'На одной волне');legacy_launch=strip_field('launch','matchProtocol');h.route(pattern,legacy_launch)
 h.get_by_role('button',name='Играть всей компанией',exact=True).click();h.get_by_text('На одной волне · 1/3 · Новый год',exact=True).wait_for();h.unroute(pattern,legacy_launch)
 old_vote=strip_field('gameVote','match');g.route(pattern,old_vote)
 first=None
 for i in range(1,4):
  for p in (h,a,g):p.get_by_text(f'На одной волне · {i}/3 · Новый год',exact=True).wait_for()
  h.locator('.hub-choice-list button').first.click()
  with a.expect_response(response_is('gameVote')) as capture:a.locator('.hub-choice-list button').first.click()
  response=capture.value;assert response.status==200
  if i==1:first=response.request.post_data_json;assert isinstance(first['match'],int)
  with g.expect_response(response_is('gameVote')) as legacy:g.locator('.hub-choice-list button').first.click()
  assert legacy.value.status==200,legacy.value.status
  for p in (h,a,g):p.get_by_text('Голос принят',exact=True).wait_for()
  h.get_by_role('button',name='Открыть результаты',exact=True).click()
  if i<3:h.get_by_role('button',name='Следующий раунд',exact=True).click()
  else:h.get_by_role('button',name='В лобби · сохранить очки',exact=True).click()
 for p in (h,a,g):p.get_by_text('Компания собирается').wait_for()
 assert h.locator('.hub-player strong').all_text_contents()==['6','6','6'];print('PASS legacy active Sync match: three contexts, old launch/vote without epoch, each scores 6')
 # New host sends protocol2. Same room, Flag round 1. Replay exact previous
 # request from Alice browser; server must refuse it without setting a vote.
 ready_vote(h,a,g,'Красный флаг')
 with h.expect_response(response_is('launch')) as launch:h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 assert launch.value.request.post_data_json['matchProtocol']==2
 for p in (h,a,g):p.get_by_text('Красный флаг · 1/3 · Новый год',exact=True).wait_for()
 stale=raw(a,first);assert stale['status']==409 and stale['code']=='STALE',stale
 state=raw(a,{'action':'state','code':'ABC234'});assert state['room']['match']['ownVote'] is None
 assert state['room']['match']['match']!=first['match']
 # Bob behaves as stale client in V2 room. UI must show update message, no vote.
 with g.expect_response(response_is('gameVote')) as rejected:g.locator('.hub-choice-list button').first.click()
 assert rejected.value.status==409;assert rejected.value.json()['code']=='UPDATE_REQUIRED';g.get_by_text('Обнови ТУСНЮ, чтобы продолжить эту игру.',exact=True).wait_for()
 assert raw(g,{'action':'state','code':'ABC234'})['room']['match']['ownVote'] is None
 g.unroute(pattern,old_vote);g.reload(wait_until='domcontentloaded');g.get_by_role('button',name='Вернуться в прошлую комнату',exact=True).click();g.get_by_text('Красный флаг · 1/3 · Новый год',exact=True).wait_for()
 for p in (h,a,g):
  with p.expect_response(response_is('gameVote')) as accepted:p.locator('.hub-choice-list button').first.click()
  assert accepted.value.status==200;assert accepted.value.request.post_data_json['match']==state['room']['match']['match'];p.get_by_text('Голос принят',exact=True).wait_for();assert_no_overflow(p)
 h.get_by_role('button',name='Открыть результаты',exact=True).click();h.get_by_role('heading',name='Результаты раунда',exact=True).wait_for();assert raw(h,{'action':'state','code':'ABC234'})['room']['match']['result']['counts']==[3,0,0]
 print('PASS V2 Sync→Flag: previous epoch 409, old client UPDATE_REQUIRED, reload/reconnect preserved seat, valid current votes accepted and tally 3')
 # Genuine seeded auction fixture, generated through production child engine.
 urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:4200/__fixture/auction',method='POST'),timeout=30).read()
 h.goto(base+'?hub=hub_player_TVA234',wait_until='domcontentloaded');h.get_by_role('button',name='Войти',exact=True).click();h.get_by_role('heading',name='Аукцион на фантики',exact=True).wait_for();state=raw(h,{'action':'state','code':'TVA234'});assert state['room']['svoyak']['phase']=='bid';assert isinstance(state['room']['svoyak']['clue']['bidMax'],int)
 ct,t=phone(b,'tv',4,1024,768,'hub_observer_TVA234');t.get_by_role('button',name='Войти',exact=True).click();t.get_by_text('СВОЯК · РАУНД 1',exact=True).wait_for();t.get_by_role('button',name='ТВ',exact=True).click();t.get_by_role('heading',name='ТУСНЯ · ТВ',exact=True).wait_for()
 signed=raw(t,{'action':'state','code':'TVA234'});assert signed['status']==200;assert signed['room']['svoyak']['phase']=='bid';assert 'bidMax' not in signed['room']['svoyak']['clue'];assert 'ownBid' not in signed['room']['svoyak']['clue']
 pair=raw(h,{'action':'tvPair','code':'TVA234','rev':state['room']['rev']});assert pair['status']==200
 anonymous=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');anonymous.add_init_script(config);anonymous.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));tv=anonymous.new_page();tv.set_default_timeout(60000);tv.goto(base.replace('hub.html','hub-tv.html')+'#tv=TVA234.'+pair['tvPair']['token'],wait_until='domcontentloaded');tv.get_by_text('СВОЯК · РАУНД 1',exact=True).wait_for();assert tv.evaluate('typeof window.Telegram')=='undefined';assert '#tv=' not in tv.url
 # Actual host button submits a bid; both TV contexts remain healthy, no private stakes.
 h.get_by_role('button',name='Пас',exact=True).click();h.get_by_text('Ты пасуешь.',exact=False).wait_for();signed=raw(t,{'action':'state','code':'TVA234'});assert signed['status']==200 and signed['room']['svoyak']['clue']['offered']==1;assert 'ownBid' not in signed['room']['svoyak']['clue'] and 'bidMax' not in signed['room']['svoyak']['clue']
 tv_state=tv.evaluate('''async ({api,token})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'tvState',code:'TVA234',token})});return {status:r.status,...await r.json()}}''',{'api':api,'token':pair['tvPair']['token']});assert tv_state['status']==200 and tv_state['room']['svoyak']['clue']['offered']==1;assert 'ownBid' not in tv_state['room']['svoyak']['clue'] and 'bidMax' not in tv_state['room']['svoyak']['clue']
 for p in (h,t,tv):assert_no_overflow(p)
 print('PASS real Svoyak auction: player bid and signed/anonymous TV HTTP200, no private bid/max; TV stays usable')
 b.close()
