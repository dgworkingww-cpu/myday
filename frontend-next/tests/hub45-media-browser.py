from playwright.sync_api import sync_playwright,expect
import os,json
BASE='http://127.0.0.1:4199/myday/next/'
API='http://127.0.0.1:4200/functions/v1/tusnya-hub'
mode=os.environ.get('MODE','retry')
image=mode=='image'
F='media/v16/m-8f74d9015ed408.webp' if image else 'media/v16/m-70f212f317c505.mp4'
cell=10 if image else 0
pattern='**/'+F.split('/')[-1]
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4200",supabaseAnonKey:"local-test"};'
def phone(b,name,n,width=390,payload=None):
 c=b.new_context(viewport={'width':width,'height':844},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{name}",initDataUnsafe:{{user:{{id:{n},first_name:"{name}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(BASE+'hub.html'+('?hub='+payload if payload else ''),wait_until='domcontentloaded');return c,p
def raw(p,actor,action,**kw):
 res=p.request.post(API,data={'action':action,'code':'ABC234','initData':'hub-test-'+actor,'adultProtocol':1,'captionProtocol':1,'captionVisualProtocol':1,'captionRevision':5,'svoyakCatalog':45,'partyBankRevision':21,**kw})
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
def gate(p,n):p.get_by_text(f'Медиа готово у {n}/3 игроков',exact=True).wait_for(timeout=45000)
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
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.locator('.hub-card select').first.select_option('party' if image else 'memes');h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Выбор вопроса').wait_for()
 cb.route(pattern,lambda r:r.abort())
 h.locator('.game-values button').nth(cell).click()
 for p in (h,a,g,t):gate(p,0)
 g.get_by_text('Фрагмент недоступен',exact=True).wait_for()
 for p in (h,a):
  videoReady(p);assert p.locator('.mm16-clue img' if image else '.mm16-clue video').get_attribute('src').endswith(F)
 t.locator('img[src$="'+F+'"]' if image else 'video').wait_for();assert t.locator('img[src$="'+F+'"]' if image else 'video').get_attribute('src').endswith(F)
 s=state(h,'host');assert image or s['question']['prompt']=='Что влетело в кадр лунной трансляции NASA?';assert s['rules']['catalog']==45 and (s['question'].get('photo') if image else s['question']['media']['file'])==F and s['deadline']==0;key=s['mediaGate']['key'];match=s['match'];assert 'correct' not in s['question'] and 'source' not in s['question']
 def move(p,actor,m,**kw):return raw(p,actor,'svoyakAction',match=match,round=0,cell=cell,move=m,**kw)
 assert move(h,'host','read-done',mediaKey=key)[1]['code']=='MEDIA_WAIT'
 assert move(a,'alice','read-done',mediaKey=key)[1]['code']=='HOST_ONLY'
 assert move(g,'bob','media-ready',mediaKey='stale',ready=True)[1]['code']=='STALE'
 assert raw(a,'alice','state',svoyakCatalog=44)[0]==409
 assert not a.get_by_role('button',name='Ответить',exact=True).count()
 assert not g.get_by_role('button',name='Пропустить',exact=True).count()
 if mode=='skip':
  scores=[p['points'] for p in s['players']]
  assert move(a,'alice','media-skip',mediaKey=key)[1]['code']=='HOST_ONLY'
  h.get_by_role('button',name='Пропустить вопрос',exact=True).click()
  h.wait_for_function("document.querySelector('.online-game')?.dataset.phase==='reveal'")
  result=state(h,'host');assert result['clue']['outcome']=='missed' and [p['points'] for p in result['players']]==scores
  assert 'mediaGate' not in result
  print('PASS host-only neutral skip pre-answer, actual failed media, all scores unchanged, three phones + read-only TV',flush=True)
 else:
  play(h);play(a)
  for p in (h,a,g,t):gate(p,2)
  assert state(h,'host')['deadline']==0
  hostStart=h.get_by_role('button',name='Начать отсчёт после фрагмента',exact=True)
  expect(hostStart).to_be_disabled()
  assert not a.get_by_role('button',name='Ответить',exact=True).count()
  cb.unroute(pattern);g.get_by_role('button',name='Повторить загрузку',exact=True).click();play(g)
  for p in (h,a,g,t):gate(p,3)
  assert state(h,'host')['deadline']==0
  expect(hostStart).to_be_enabled();hostStart.click()
  a.get_by_role('button',name='Ответить',exact=True).wait_for();expect(a.get_by_role('button',name='Ответить',exact=True)).to_be_enabled()
  assert state(h,'host')['deadline']>0;assert 'mediaGate' not in state(h,'host')
  assert move(h,'host','media-skip',mediaKey=key)[1]['code']=='STALE'
  assert move(g,'bob','media-ready',mediaKey=key,ready=True)[1]['code']=='STALE'
  print('PASS three actual photo-ready acknowledgements on existing approved rebus' if image else 'PASS three actual silent NASA playbacks', 'failed guest blocks timer/buzz, retry+all3 readiness then host open, stale/old/nonhost denied, anonymous TV aggregate',flush=True)
 for p in (h,a,g,t):overflow(p)
 for c in (ch,ca,cb,ct):c.close()
 b.close()
