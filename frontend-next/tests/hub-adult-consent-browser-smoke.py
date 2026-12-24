from playwright.sync_api import sync_playwright
base='http://127.0.0.1:4199/myday/next/hub.html';api='http://127.0.0.1:4200/functions/v1/tusnya-hub'
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4200",supabaseAnonKey:"local-test"};'
def phone(b,actor,n,width=390,height=844,payload=None):
 c=b.new_context(viewport={'width':width,'height':height},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.on('pageerror',lambda e:print('PAGE ERROR',actor,str(e)));p.goto(base+('?hub='+payload if payload else ''),wait_until='domcontentloaded');return c,p
def raw(p,data):return p.evaluate('''async ({api,data})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',apikey:'local-test'},body:JSON.stringify({code:'ABC234',initData:window.Telegram?.WebApp?.initData??'',...data})});return {status:r.status,...await r.json()}}''',{'api':api,'data':data})
def consent(p):p.get_by_role('button',name='Мне исполнилось 18 лет, я согласен на 18+',exact=True).click();p.get_by_role('button',name='Отозвать согласие 18+',exact=True).wait_for()
def select(h,a,g,game):
 for p in (h,a,g):p.get_by_role('button',name='Я готов!',exact=True).click()
 if game=='Свояк':h.get_by_role('button',name='Свояк',exact=True).click()
 h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name=game,exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.get_by_role('heading',name=game,exact=True).wait_for()
def no_overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 ch,h=phone(b,'host',1,320);h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 ct,t=phone(b,'tv',4,1024,768,'hub_observer_ABC234');t.get_by_role('button',name='Войти',exact=True).click();t.get_by_text('Только просмотр').wait_for();assert t.get_by_role('region',name='Согласие 18+').count()==0
 h.get_by_text('Согласны: 0 из 3 · режим закрыт',exact=True).wait_for();consent(h);a.get_by_text('Согласны: 1 из 3 · режим закрыт',exact=True).wait_for();assert a.get_by_role('button',name='Мне исполнилось 18 лет, я согласен на 18+',exact=True).is_visible()
 # Host creates anonymous browser TV while still in lobby.
 h.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');field.wait_for();secret=field.input_value()
 ca_tv=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');ca_tv.add_init_script(config);ca_tv.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));anon=ca_tv.new_page();anon.set_default_timeout(60000);anon.goto(secret,wait_until='domcontentloaded');anon.get_by_role('heading',name='Компания собирается').wait_for();assert anon.evaluate('typeof window.Telegram')=='undefined'
 select(h,a,g,'Красный флаг');category=h.locator('.hub-card select').first;assert category.input_value()=='holiday';assert category.locator('option[value="spicy"]').evaluate('(node)=>node.disabled')
 state=raw(h,{'action':'state','adultProtocol':1});r=raw(h,{'action':'launch','mood':'spicy','total':3,'acceptedSpicy':True,'rev':state['room']['rev'],'adultProtocol':1});assert r['status']==403 and r['code']=='SPICY_CONSENT'
 consent(a);consent(g);h.get_by_text('Согласны: 3 из 3 · можно выбрать 18+',exact=True).wait_for();assert not category.locator('option[value="spicy"]').evaluate('(node)=>node.disabled');category.select_option('spicy');h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 for p in (h,a,g):p.get_by_text('Красный флаг · 1/3 · 18+ · согласие всех',exact=True).wait_for()
 for p in (t,anon):p.get_by_role('heading',name='18+ · экран закрыт',exact=True).wait_for();assert p.get_by_role('button',name='Отозвать согласие 18+',exact=True).count()==0
 player=raw(h,{'action':'state','adultProtocol':1})['room'];prompt=player['match']['prompt'];assert prompt and not t.get_by_text(prompt,exact=True).count() and not anon.get_by_text(prompt,exact=True).count()
 old=raw(a,{'action':'state'});assert old['status']==409 and old['code']=='UPDATE_REQUIRED' and 'match' not in old['room']
 # Revoke while active: never reveal the revoker, no points, return to lobby.
 g.get_by_role('button',name='Отозвать согласие 18+',exact=True).click()
 for p in (h,a,g):p.get_by_text('Компания собирается').wait_for();p.get_by_text('18+ матч остановлен: согласие отозвано. Прежние очки сохранены.',exact=True).wait_for()
 assert h.locator('.hub-player strong').all_text_contents()==['0','0','0'];assert raw(h,{'action':'state','adultProtocol':1})['room']['adult']['consented']==2
 for p in (t,anon):p.get_by_role('heading',name='Компания собирается',exact=True).wait_for();assert not p.get_by_text(prompt,exact=True).count()
 print('PASS unanimous Flag consent, strict default/disabled option, forced request denied, signed/anonymous TV masked, old client update-required, player revoke returns all with no score')
 # Same consenting pair plus re-consent of revoking player, explicit select again.
 consent(g);select(h,a,g,'Свояк');category=h.locator('.hub-card select').first;assert category.input_value()=='holiday';category.select_option('spicy');h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Выбор вопроса',exact=True).wait_for();assert p.get_by_role('button',name='Отозвать согласие 18+',exact=True).is_visible()
 for p in (t,anon):p.get_by_role('heading',name='18+ · экран закрыт',exact=True).wait_for()
 a.get_by_role('button',name='Отозвать согласие 18+',exact=True).click()
 for p in (h,a,g):p.get_by_text('Компания собирается').wait_for()
 h.get_by_role('button',name='Сбросить согласие всех',exact=True).click();h.get_by_text('Согласны: 0 из 3 · режим закрыт',exact=True).wait_for()
 for p in (h,a,g,t,anon):no_overflow(p)
 print('PASS real adult Svoyak board, individual revoke accessible during game, host clears remaining consents, next match would default clean, no overflow')
 b.close()
