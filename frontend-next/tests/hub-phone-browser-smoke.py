from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base='http://127.0.0.1:4399/myday/next/';api='http://127.0.0.1:4400/functions/v1/tusnya-hub'
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4400",supabaseAnonKey:"local-test"};'
def phone(b,actor,n,width=390,height=844,payload=None,catalog=False):
 c=b.new_context(viewport={'width':width,'height':height},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.on('pageerror',lambda e:print('PAGE ERROR',actor,str(e)));p.goto(base+('tusnya.html' if catalog else 'hub.html'+('?hub='+payload if payload else '')),wait_until='domcontentloaded');return c,p
def raw(p,data):return p.evaluate('''async ({api,data})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',apikey:'local-test'},body:JSON.stringify({code:'ABC234',initData:window.Telegram?.WebApp?.initData??'',captionProtocol:1,phoneProtocol:1,adultProtocol:1,...data})});return {status:r.status,...await r.json()}}''',{'api':api,'data':data})
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def anonymous(b,link):
 c=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');c.add_init_script(config);c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(link,wait_until='domcontentloaded');return c,p
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 ch,h=phone(b,'host',1,320,catalog=True);tiles=h.locator('.tusnya-game-tile');expect(tiles).to_have_count(20);h.get_by_role('button',name='Онлайн по коду',exact=True).click();expect(tiles).to_have_count(8);h.get_by_role('button',name='Телефон онлайн',exact=True).click();h.wait_for_url('**/hub.html?game=phone');h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 ct,t=phone(b,'tv',4,1024,768,'hub_observer_ABC234');t.get_by_role('button',name='Войти',exact=True).click();t.get_by_text('Только просмотр').wait_for()
 h.get_by_text('3/10',exact=True).wait_for();h.get_by_text('Зрителей: 1',exact=True).wait_for();h.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');field.wait_for();secret=field.input_value();cx,anon=anonymous(b,secret);anon.get_by_role('heading',name='Компания собирается').wait_for()
 players=(h,a,g)
 for p in players:p.get_by_role('button',name='Я готов!',exact=True).click()
 h.get_by_text('Минимум два игрока и все должны быть готовы.').wait_for(state='hidden');h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in players:p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name='Испорченный телефон',exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.get_by_role('heading',name='Испорченный телефон',exact=True).wait_for();h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 print('PASS 20 local/8 online, catalogue CTA, three phones ready, phone selected',flush=True)
 old=raw(g,{'action':'state','phoneProtocol':None});assert old['status']==409 and old['code']=='UPDATE_REQUIRED' and 'phone' not in old['room']
 phrases=['Мандарин летит','Кактус поёт','Утка в шапке'];descs=['Круг и луч','Три полосы','Волна и точка']
 for i,p in enumerate(players):
  p.get_by_role('heading',name='Придумай фразу').wait_for();p.get_by_label('Твоя фраза',exact=True).fill(phrases[i]);p.get_by_role('button',name='Отправить тайно').click()
  if i<2:assert not players[i+1].get_by_text(phrases[i],exact=True).count()
 for i,p in enumerate(players):p.get_by_role('heading',name='Нарисуй фразу').wait_for();expect(p.get_by_text(phrases[(i+2)%3],exact=True)).to_be_visible();assert not p.get_by_text(phrases[i],exact=True).count()
 for p in (t,anon):p.get_by_role('heading',name='Нарисуй фразу').wait_for();assert not any(p.get_by_text(x,exact=True).count() for x in phrases);assert p.get_by_text('Цепочки появятся на ТВ только после третьего шага.').is_visible()
 # Host transfer mid-drawing and TV capability reissue; reconnect same seat.
 h.get_by_label('Управление alice').click();h.get_by_role('button',name='Передать ведущего',exact=True).click();a.get_by_role('button',name='Остановить матч',exact=True).wait_for();anon.get_by_text('Ссылка истекла или ведущий отключил ТВ.').wait_for();a.get_by_text('ТВ для этого матча',exact=True).click();a.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();link=a.get_by_role('textbox',name='Секретная ссылка ТВ');link.wait_for();cx.close();cx,anon=anonymous(b,link.input_value());anon.get_by_role('heading',name='Нарисуй фразу').wait_for()
 oldSeat=raw(g,{'action':'state'})['room']['me'];g.reload(wait_until='domcontentloaded');g.get_by_role('button',name='Вернуться в прошлую комнату',exact=True).click();g.get_by_role('heading',name='Нарисуй фразу').wait_for();assert raw(g,{'action':'state'})['room']['me']==oldSeat
 for i,p in enumerate(players):
  svg=p.get_by_role('application',name='Поле для рисунка');svg.scroll_into_view_if_needed();box=svg.bounding_box();x=box['x']+box['width']*.2;y=box['y']+box['height']*.2;p.mouse.move(x,y);p.mouse.down();p.mouse.move(x+30+10*i,y+30,steps=6);p.mouse.up();expect(p.get_by_role('button',name='Отправить тайно')).to_be_enabled();p.get_by_role('button',name='Отправить тайно').click()
 for p in players:p.get_by_role('heading',name='Что здесь нарисовано?').wait_for();expect(p.get_by_role('img',name='Рисунок игрока')).to_be_visible();assert not any(p.get_by_text(x,exact=True).count() for x in phrases)
 for p in (t,anon):p.get_by_role('heading',name='Что здесь нарисовано?').wait_for();assert not p.get_by_role('img',name='Рисунок игрока').count();assert not any(p.get_by_text(x,exact=True).count() for x in phrases)
 print('PASS private rotated text/drawing, actual pointer strokes, host transfer/TV replacement/reconnect, TV masked',flush=True)
 for i,p in enumerate(players):p.get_by_label('Твоё описание',exact=True).fill(descs[i]);p.get_by_role('button',name='Отправить тайно').click()
 for p in (*players,t,anon):
  p.get_by_role('heading',name='Вот что получилось!').wait_for();assert all(p.get_by_text(x,exact=True).count()==1 for x in phrases+descs);assert p.get_by_role('img',name='Рисунок игрока',include_hidden=True).count()==3;overflow(p)
 a.get_by_role('button',name='Завершить матч',exact=True).click()
 for p in (*players,t,anon):p.get_by_role('heading',name='Компания собирается').wait_for();overflow(p)
 result=raw(a,{'action':'state'})['room'];assert [p['score'] for p in result['players']]==[0,0,0];assert len(result['history'])==1 and result['history'][0]['game']=='phone'
 print('PASS full reveal on all 5 views, 3 chains, no score awards, same room, no horizontal overflow',flush=True)
 b.close()
