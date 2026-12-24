from pathlib import Path
from playwright.sync_api import sync_playwright,expect
base='http://127.0.0.1:4299/myday/next/';api='http://127.0.0.1:4300/functions/v1/tusnya-hub'
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4300",supabaseAnonKey:"local-test"};'
def phone(b,actor,n,width=390,height=844,payload=None,catalog=False):
 c=b.new_context(viewport={'width':width,'height':height},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.on('pageerror',lambda e:print('PAGE ERROR',actor,str(e)));p.goto(base+('tusnya.html' if catalog else 'hub.html'+('?hub='+payload if payload else '')),wait_until='domcontentloaded');return c,p
def raw(p,data):return p.evaluate('''async ({api,data})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',apikey:'local-test'},body:JSON.stringify({code:'ABC234',initData:window.Telegram?.WebApp?.initData??'',captionProtocol:1,adultProtocol:1,...data})});return {status:r.status,...await r.json()}}''',{'api':api,'data':data})
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def anonymous(b,link):
 c=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');c.add_init_script(config);c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(link,wait_until='domcontentloaded');return c,p
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 ch,h=phone(b,'host',1,320,catalog=True);h.get_by_role('button',name='Мем-баттл онлайн',exact=True).click();h.wait_for_url('**/hub.html?game=caption');h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 ct,t=phone(b,'tv',4,1024,768,'hub_observer_ABC234');t.get_by_role('button',name='Войти',exact=True).click();t.get_by_text('Только просмотр').wait_for()
 h.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');field.wait_for();secret=field.input_value();cx,anon=anonymous(b,secret);anon.get_by_role('heading',name='Компания собирается').wait_for()
 for p in (h,a,g):p.get_by_role('button',name='Я готов!',exact=True).click()
 h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name='Мем-баттл',exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.get_by_role('heading',name='Мем-баттл',exact=True).wait_for();h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 print('PASS catalog entry → unified room, 3 phones ready, Caption selected',flush=True)
 old=raw(g,{'action':'state','captionProtocol':None});assert old['status']==409 and old['code']=='UPDATE_REQUIRED' and 'caption' not in old['room']
 lead=h
 for rnd in range(1,4):
  entries=[f'Кадр {rnd}: ответ {i}' for i in ('А','Б','В')];players=(h,a,g)
  for i,p in enumerate(players):
   p.get_by_role('heading',name='Придумай подпись').wait_for();p.get_by_role('textbox',name='Твоя подпись').fill(entries[i]);p.get_by_role('button',name='Отправить тайно',exact=True).click()
   if i<2:assert not players[i+1].get_by_text(entries[i],exact=True).count()
  for p in (t,anon):p.get_by_role('heading',name='Анонимное голосование').wait_for();assert not any(p.get_by_text(x,exact=True).count() for x in entries);assert p.get_by_text('Подписи появятся на ТВ после голосования.').is_visible()
  for i,p in enumerate(players):
   p.get_by_role('heading',name='Анонимное голосование').wait_for();own=p.locator('.hub-caption button').filter(has_text=entries[i]);assert own.is_disabled();p.get_by_role('button',name=entries[(i+1)%3],exact=True).click()
  for p in (*players,t,anon):p.get_by_role('heading',name='Итоги раунда').wait_for();assert all(p.get_by_text(x,exact=True).count()==1 for x in entries);overflow(p)
  if rnd==1:
   # Transfer while match is active; old TV capability revoked, new host can reissue it.
   h.get_by_label('Управление alice').click();h.get_by_role('button',name='Передать ведущего',exact=True).click();a.get_by_role('button',name='Следующий раунд',exact=True).wait_for();lead=a
   anon.get_by_text('Ссылка истекла или ведущий отключил ТВ.').wait_for();a.get_by_text('ТВ для этого матча',exact=True).click();a.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();link=a.get_by_role('textbox',name='Секретная ссылка ТВ');link.wait_for();cx.close();cx,anon=anonymous(b,link.input_value());anon.get_by_role('heading',name='Итоги раунда').wait_for()
   oldSeat=raw(g,{'action':'state'})['room']['me'];g.reload(wait_until='domcontentloaded');g.get_by_role('button',name='Вернуться в прошлую комнату',exact=True).click();g.get_by_role('heading',name='Итоги раунда').wait_for();assert raw(g,{'action':'state'})['room']['me']==oldSeat
   print('PASS round 1 blind captions, TV masked until reveal, host transfer/TV replacement/reconnect',flush=True)
  if rnd==3:
   lead.get_by_role('button',name='Завершить матч и сохранить очки',exact=True).click()
  else:lead.get_by_role('button',name='Следующий раунд',exact=True).click()
 for p in (h,a,g,t,anon):p.get_by_role('heading',name='Компания собирается').wait_for();overflow(p)
 result=raw(a,{'action':'state'})['room'];assert [p['score'] for p in result['players']]==[3,3,3];assert len(result['history'])==1 and result['history'][0]['game']=='caption'
 print('PASS all three rounds, exact one-point ties, award once, return to same room, all 5 viewports no overflow',flush=True)
 b.close()
