from playwright.sync_api import sync_playwright,expect
import json,os
base='http://127.0.0.1:4199/myday/next/hub.html'
api='http://127.0.0.1:4200/functions/v1/tusnya-hub'
def phone(b,actor,n,w=390,payload=None):
 c=b.new_context(viewport={'width':w,'height':844},device_scale_factor=1,locale='ru-RU');c.add_init_script(f'''window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};window.MYDAY_CONFIG={{supabaseUrl:"http://127.0.0.1:4200",supabaseAnonKey:"local-test"}};''');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.goto(base+('?hub='+payload if payload else ''),wait_until='domcontentloaded');return c,p
def state(p,actor,current=True):
 return p.request.post(api,data={'action':'state','code':'ABC234','initData':'hub-test-'+actor,'adultProtocol':1,**({'svoyakCatalog':44} if current else {'svoyakCatalog':43})})
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);ch,h=phone(b,'host',1,320);h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for();ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for();cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for();ct,t=phone(b,'tv',4,1024,payload='hub_observer_ABC234');t.get_by_role('button',name='Войти',exact=True).click();t.get_by_text('Только просмотр').wait_for();t.get_by_role('button',name='ТВ',exact=True).click();t.get_by_role('heading',name='ТУСНЯ · ТВ').wait_for()
 for p in (h,a,g):p.get_by_role('button',name='Я готов!',exact=True).click()
 # Restrict to Svoyak; if offered as toggle click only others off, then vote.
 h.get_by_role('button',name='Свояк',exact=True).click();h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name='Свояк',exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.locator('.hub-card select').first.select_option('memes');h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Выбор вопроса').wait_for(timeout=20000)
 for p,actor in ((h,'host'),(a,'alice'),(g,'bob')):
  s=state(p,actor).json()['room'];assert s['svoyak']['rules']['catalog']==44 and s['svoyakCatalog44Ready'] is True
 t.get_by_text('СВОЯК · РАУНД 1',exact=True).wait_for(timeout=15000)
 old=state(a,'alice',False);assert old.status==409 and old.json()['room']['svoyakHidden'] and 'svoyak' not in old.json()['room'];assert h.locator('.game-values button').count()==15 and a.locator('.game-values button:enabled').count()==0
 h.locator('.game-values button').first.click();h.locator('.game-question,.game-finale').first.wait_for(timeout=15000);a.locator('.game-question,.game-finale').first.wait_for(timeout=15000)
 for p,actor in ((h,'host'),(a,'alice'),(g,'bob'),(t,'tv')):
  s=state(p,actor).json()['room']['svoyak'];assert 'correct' not in s['question'] and 'source' not in s['question'];assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
 print('PASS 3 distinct mocked phones + read-only TV, actual catalog44 launch core, old-client projection hidden, fresh strict board/question, pre-reveal answer/source privacy, no overflow')
 for c in (ch,ca,cb,ct):c.close()
 b.close()
