from playwright.sync_api import sync_playwright,expect
import os,json
BASE='http://127.0.0.1:4759/myday/next/'
API='http://127.0.0.1:4760/functions/v1/tusnya-hub'
mode=os.getenv('MODE','audio')
image=mode=='photo'
F={'egg':'media/v16/m-d6bc964d345f42.mp4','science':'media/v16/m-1116a56b2cf007.mp4','photo':'hybrid/qa17-06.webp','video':'media/v16/m-a29a5c56c3a5d4.mp4'}[mode]
cell={'egg':13,'science':7,'photo':7,'video':5}[mode]
pattern='**/'+F.split('/')[-1]
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4760",supabaseAnonKey:"local-test"};'
def phone(b,name,n,width=390,payload=None):
 c=b.new_context(viewport={'width':width,'height':844},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{name}",initDataUnsafe:{{user:{{id:{n},first_name:"{name}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(BASE+'hub.html'+('?hub='+payload if payload else ''),wait_until='domcontentloaded');return c,p
def raw(p,actor,action,**kw):
 res=p.request.post(API,data={'action':action,'code':'ABC234','initData':'hub-test-'+actor,'adultProtocol':1,'captionProtocol':1,'captionVisualProtocol':1,'captionRevision':7,'svoyakCatalog':52,'partyBankRevision':26,**kw})
 return res.status,res.json()
def state(p,actor):return raw(p,actor,'state')[1]['room']['svoyak']
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def videoReady(p):
 if image:
  p.locator('.mm16-clue img').wait_for();p.wait_for_function("document.querySelector('.mm16-clue img')?.naturalWidth>0")
 else:
  p.locator('.mm16-clue video').wait_for(state='attached');p.wait_for_function("document.querySelector('.mm16-clue video')?.readyState>=2")
def play(p):
 videoReady(p)
 p.locator('.mm16-clue').get_by_role('button',name='Готов отвечать' if image else 'Воспроизвести',exact=True).click()
def gate(p,n):p.get_by_text(f'Медиа готово у {n}/3 игроков',exact=True).wait_for(timeout=47600)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 ch,h=phone(b,'host',1,320);h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 h.wait_for_timeout(1800);h.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');field.wait_for();secret=field.input_value()
 ct=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');ct.add_init_script(config);ct.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));t=ct.new_page();t.set_default_timeout(60000);t.goto(secret,wait_until='domcontentloaded');t.get_by_role('heading',name='Компания собирается').wait_for()
 for p in (h,a,g):p.get_by_role('button',name='Я готов!',exact=True).click()
 h.get_by_role('button',name='Свояк',exact=True).click();h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name='Свояк',exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.locator('.hub-card select').first.select_option('party');h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Выбор вопроса').wait_for()
 h.locator('.game-values button').nth(cell).click()
 for p in (h,a,g,t):
  p.locator('img[src$="hybrid/qa17-06.webp"]').first.wait_for()
  p.wait_for_function("document.querySelector('img[src$=\"hybrid/qa17-06.webp\"]')?.naturalWidth>0")
 s=state(h,'host')
 assert s['question']['prompt']=='Что за пассажирский гибрид? Склей слова, не повторяя общий стык.'
 assert s['rules']['catalog']==52 and s['question']['photo']==F
 assert 'correct' not in s['question'] and not s['question'].get('credit')
 assert raw(a,'alice','state',svoyakCatalog=51)[0]==409
 assert s['deadline']==0
 # Legacy hybrid asset uses the existing plain-image flow, not opaque per-player readiness.
 h.get_by_role('button',name='Начать отсчёт',exact=True).click()
 a.get_by_role('button',name='Ответить',exact=True).click()
 a.locator('.game-question .game-choices button').filter(has_text='Котрамвай').click()
 for p in (h,a,g,t):
  p.get_by_text('Оригинальная вымышленная иллюстрация, создана для ТУСНИ.',exact=False).first.wait_for()
 for p,n in ((h,'host320'),(a,'guest390'),(g,'guest2-390'),(t,'tv')):
  p.screenshot(path=os.path.join(os.environ['SCREEN_DIR'],f'hub52-{n}-reveal.png'),full_page=True)
 result=state(h,'host')
 assert result['question']['choices'][result['question']['correct']]=='Котрамвай' and 'общий' in result['question']['explanation']
 h.get_by_role('button',name='Дальше',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Выбор вопроса').wait_for()
 for p in (h,a,g,t):overflow(p)
 print('PASS 3 phones + TV: legacy photo visible, old51 denied, answer and original AI credit after reveal, next board',flush=True)
 for c in (ch,ca,cb,ct):c.close()
 b.close()
