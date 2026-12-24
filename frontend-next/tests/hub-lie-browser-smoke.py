from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base='http://127.0.0.1:4499/myday/next/';api='http://127.0.0.1:4500/functions/v1/tusnya-hub'
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4500",supabaseAnonKey:"local-test"};'
def phone(b,actor,n,width=390,height=844,payload=None,catalog=False):
 c=b.new_context(viewport={'width':width,'height':height},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.on('pageerror',lambda e:print('PAGE ERROR',actor,str(e)));p.goto(base+('tusnya.html' if catalog else 'hub.html'+('?hub='+payload if payload else '')),wait_until='domcontentloaded');return c,p
def raw(p,data):return p.evaluate('''async ({api,data})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',apikey:'local-test'},body:JSON.stringify({code:'ABC234',initData:window.Telegram?.WebApp?.initData??'',captionProtocol:1,phoneProtocol:1,lieProtocol:1,adultProtocol:1,...data})});return {status:r.status,...await r.json()}}''',{'api':api,'data':data})
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def anonymous(b,link):
 c=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');c.add_init_script(config);c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(link,wait_until='domcontentloaded');return c,p
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 ch,h=phone(b,'host',1,320,catalog=True);tiles=h.locator('.tusnya-game-tile');expect(tiles).to_have_count(20);h.get_by_role('button',name='Онлайн по коду',exact=True).click();expect(tiles).to_have_count(9);h.get_by_role('button',name='Две правды онлайн',exact=True).click();h.wait_for_url('**/hub.html?game=lie');h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 ct,t=phone(b,'tv',4,1024,768,'hub_observer_ABC234');t.get_by_role('button',name='Войти',exact=True).click();t.get_by_text('Только просмотр').wait_for()
 h.get_by_text('3/10',exact=True).wait_for();h.get_by_text('Зрителей: 1',exact=True).wait_for();h.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');field.wait_for();secret=field.input_value();cx,anon=anonymous(b,secret);anon.get_by_role('heading',name='Компания собирается').wait_for()
 players=(h,a,g)
 for p in players:p.get_by_role('button',name='Я готов!',exact=True).click()
 h.get_by_text('Минимум два игрока и все должны быть готовы.').wait_for(state='hidden');h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in players:p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name='Две правды, одна ложь',exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.get_by_role('heading',name='Две правды, одна ложь',exact=True).wait_for();h.get_by_role('button',name='Играть всей компанией',exact=True).click()

 print('PASS catalog 20/9, three phones ready, lie selected',flush=True)
 old=raw(g,{'action':'state','lieProtocol':None});assert old['status']==409 and 'lie' not in old['room']
 h.get_by_label('Фраза 1',exact=True).fill('Я прыгнул в снег');h.get_by_label('Фраза 2',exact=True).fill('Я был на Марсе');h.get_by_label('Фраза 3',exact=True).fill('Я потерял ключи')
 h.get_by_role('button',name='Это ложь 2',exact=True).click()
 for p in (a,g,t,anon):assert not p.get_by_text('Я был на Марсе',exact=False).count()
 h.get_by_role('button',name='Отправить три фразы').click()
 for p in (a,g,t,anon):p.get_by_text('2. Я был на Марсе',exact=True).wait_for();assert not p.get_by_text('— ЛОЖЬ',exact=False).count()
 a.get_by_role('button',name='Выбрать 2',exact=True).click()
 assert raw(g,{'action':'state'})['room']['lie'].get('ownVote') is None
 # Alice's vote increments the shared revision. A stale host mutation must
 # be rejected safely; wait for the real host UI to observe the new ballot
 # before requesting transfer. Never disable optimistic concurrency guards.
 before=raw(h,{'action':'state'})['room'];stale=raw(h,{'action':'transfer','target':'p2','rev':before['rev']-1});assert stale['status']==409 and stale['code']=='STALE' and stale['room']['host']==before['host'];assert stale['room']['rev']==before['rev'];print('PASS stale host transfer rejected without mutation',flush=True)
 h.get_by_text('Голосов: 1/2',exact=True).wait_for();h.get_by_label('Управление alice').click();h.get_by_role('button',name='Передать ведущего',exact=True).click();a.get_by_role('button',name='Отменить матч',exact=True).wait_for();anon.get_by_text('Ссылка истекла или ведущий отключил ТВ.').wait_for()
 a.get_by_text('ТВ для этого матча',exact=True).click();a.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();link=a.get_by_role('textbox',name='Секретная ссылка ТВ');link.wait_for();cx.close();cx,anon=anonymous(b,link.input_value());anon.get_by_text('2. Я был на Марсе',exact=True).wait_for()
 oldSeat=raw(g,{'action':'state'})['room']['me'];g.reload(wait_until='domcontentloaded');g.get_by_role('button',name='Вернуться в прошлую комнату',exact=True).click();g.get_by_role('button',name='Выбрать 1',exact=True).wait_for();assert raw(g,{'action':'state'})['room']['me']==oldSeat
 g.get_by_role('button',name='Выбрать 1',exact=True).click()
 for p in (*players,t,anon):p.get_by_text('2. Я был на Марсе — ЛОЖЬ',exact=True).wait_for();overflow(p)
 print('PASS private drafts, hidden lie/ballots, TV public after submit, reveal, transfer/reconnect',flush=True)
 a.get_by_role('button',name='Следующий ход').click();a.get_by_role('button',name='Пропустить ход').click();a.get_by_role('button',name='Следующий ход').click();g.get_by_role('button',name='Пропустить ход').click();a.get_by_role('button',name='Закончить игру').click()
 for p in (*players,t,anon):p.get_by_role('heading',name='Компания собирается').wait_for();overflow(p)
 result=raw(a,{'action':'state'})['room'];assert [p['score'] for p in result['players']]==[1,1,0];assert result['history'][0]['game']=='lie'
 print('PASS three turns, skips, final exact score once, same room, all viewports',flush=True)
 b.close()
