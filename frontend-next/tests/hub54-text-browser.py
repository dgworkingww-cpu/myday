from playwright.sync_api import sync_playwright,expect
import os,json
BASE='http://127.0.0.1:4859/myday/next/'
API='http://127.0.0.1:4860/functions/v1/tusnya-hub'
mode=os.getenv('MODE','saddle');CATALOG=int(os.getenv('CATALOG','54'))
image=mode=='photo'
F=''
cell={'saddle':12,'mountain':11}[mode]
pattern='**/'+F.split('/')[-1]
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4860",supabaseAnonKey:"local-test"};'
def phone(b,name,n,width=390,payload=None):
 c=b.new_context(viewport={'width':width,'height':844},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{name}",initDataUnsafe:{{user:{{id:{n},first_name:"{name}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(BASE+'hub.html'+('?hub='+payload if payload else ''),wait_until='domcontentloaded');return c,p
def raw(p,actor,action,**kw):
 res=p.request.post(API,data={'action':action,'code':'ABC234','initData':'hub-test-'+actor,'adultProtocol':1,'captionProtocol':1,'captionVisualProtocol':1,'captionRevision':8,'svoyakCatalog':CATALOG,'mediaSyncProtocol':1,'partyBankRevision':26,**kw})
 return res.status,res.json()
def state(p,actor):return raw(p,actor,'state')[1]['room']['svoyak']
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def videoReady(p):
 if image:
  p.locator('.mm16-clue img').wait_for();p.wait_for_function("document.querySelector('.mm16-clue img')?.naturalWidth>0")
 else:
  p.locator('.mm16-clue video').wait_for();p.wait_for_function("document.querySelector('.mm16-clue video')?.readyState>=2")
def play(p):
 videoReady(p)
 p.locator('.mm16-clue').get_by_role('button',name='Готов отвечать' if image else 'Воспроизвести',exact=True).click()
def gate(p,n):p.get_by_text(f'Медиа готово у {n}/3 игроков',exact=True).wait_for(timeout=48600)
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
 prompt=({'saddle':'Что нужно закрепить на свинье в Minecraft, чтобы сесть на неё?','mountain':'В 2026 комик дал получасовой стендап на высочайшей горе Африки. На какой?'} if CATALOG==54 else {'saddle':'Какой предмет помогает оседлать свинью в Minecraft?','mountain':'Комик Блейн поднялся на заснеженную вершину, чтобы 30 минут рассказывать шутки. На какую гору?'})[mode]
 for p in (h,a,g,t):p.get_by_text(prompt,exact=True).wait_for(timeout=48600)
 s=state(h,'host');assert s['rules']['catalog']==CATALOG and s['question']['prompt']==prompt and s['deadline']==0;assert 'correct' not in s['question'] and 'reference' not in s['question']
 assert raw(a,'alice','state',svoyakCatalog=CATALOG-1)[0]==409
 assert h.get_by_test_id('question-reveal-media').count()==0
 if mode=='santa':
  for p,actor in ((h,'host'),(a,'alice'),(g,'bob')):
   q=state(p,actor)['question'];assert not any(k in q for k in ('photo','alt','credit','source','license','reference'));assert not p.locator('img[src*="m-6b872f8283722a.webp"]').count()
  assert not t.locator('img[src*="m-6b872f8283722a.webp"]').count()
 h.get_by_role('button',name='Начать отсчёт',exact=True).click()
 h.wait_for_timeout(1000)
 started=state(h,'host')
 assert started['deadline']>0,started
 # The chosen seed may create a legitimate secret all-play race, which has
 # no buzz button by design. Follow actual state, not a stale test assumption.
 if started['phase']!='race':
  a.get_by_role('button',name='Ответить',exact=True).wait_for();a.get_by_role('button',name='Ответить',exact=True).click()
 else:
  a.get_by_text('Отвечай без кнопки сейчас',exact=True).wait_for()
 print('host start and mechanic',started['phase'],flush=True)
 a.locator('.game-question .game-choices button').filter(has_text={'saddle':'Седло','mountain':'Килиманджаро'}[mode]).click()
 for p in (h,a,g,t):p.get_by_text('Ответ:',exact=False).first.wait_for(timeout=48600)
 s=state(h,'host');assert s['question']['choices'][s['question']['correct']]=={'saddle':'Седло','mountain':'Килиманджаро'}[mode] and s['question']['reference'].startswith({'saddle':'https://www.minecraft.net/','mountain':'https://www.guinnessworldrecords.com/'}[mode])
 for p,n in ((h,'host320'),(a,'guest390'),(g,'guest2-390'),(t,'tv')):
  overflow(p);p.screenshot(path=os.path.join(os.environ['SCREEN_DIR'],f'hub{CATALOG}-{mode}-{n}-reveal.png'),full_page=True)
 h.get_by_role('button',name='Дальше',exact=True).click()
 h.get_by_role('heading',name='Выбор вопроса').wait_for()
 print(mode,'PASS 3 phones + TV: exact approved source-backed text, answer hidden before, older revision denied, answer/reveal/manual host next',flush=True)
 for c in (ch,ca,cb,ct):c.close()
 b.close()
