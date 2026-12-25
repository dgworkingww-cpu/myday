from playwright.sync_api import sync_playwright,expect
import os,json
BASE='http://127.0.0.1:4499/myday/next/'
API='http://127.0.0.1:4500/functions/v1/tusnya-hub'
mode=os.getenv('MODE','audio')
image=mode=='photo'
F={'egg':'media/v16/m-d6bc964d345f42.mp4','science':'media/v16/m-1116a56b2cf007.mp4','photo':'media/v16/m-fcf6abfee5a8da.webp','audio':'media/v16/m-3e1f4a6da87ebc.mp3'}[mode]
cell={'egg':13,'science':7,'photo':9,'audio':3}[mode]
pattern='**/'+F.split('/')[-1]
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4500",supabaseAnonKey:"local-test"};'
def phone(b,name,n,width=390,payload=None):
 c=b.new_context(viewport={'width':width,'height':844},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{name}",initDataUnsafe:{{user:{{id:{n},first_name:"{name}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(BASE+'hub.html'+('?hub='+payload if payload else ''),wait_until='domcontentloaded');return c,p
def raw(p,actor,action,**kw):
 res=p.request.post(API,data={'action':action,'code':'ABC234','initData':'hub-test-'+actor,'adultProtocol':1,'captionProtocol':1,'captionVisualProtocol':1,'captionRevision':5,'svoyakCatalog':48,'partyBankRevision':22,**kw})
 return res.status,res.json()
def state(p,actor):return raw(p,actor,'state')[1]['room']['svoyak']
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def videoReady(p):
 if image:
  p.locator('.mm16-clue img').wait_for();p.wait_for_function("document.querySelector('.mm16-clue img')?.naturalWidth>0")
 else:
  p.locator('.mm16-clue audio').wait_for(state='attached');p.wait_for_function("document.querySelector('.mm16-clue audio')?.readyState>=2")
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
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.locator('.hub-card select').first.select_option('party');h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Выбор вопроса').wait_for()
 requests={p:[] for p in (h,a,g,t)}
 for p in (h,a,g,t):p.on('request',lambda r,p=p:requests[p].append(r.url))
 cb.route(pattern,lambda r:r.abort())
 h.locator('.game-values button').nth(cell).click()
 h.wait_for_timeout(1500);print('after pick',json.dumps(state(h,'host'),ensure_ascii=False),flush=True);
 for p in (h,a,g,t):gate(p,0)
 g.get_by_text('Фрагмент недоступен',exact=True).wait_for()
 for p in (h,a):
  videoReady(p);assert p.locator('.mm16-clue img' if image else '.mm16-clue audio').get_attribute('src').endswith(F)
 t.locator('img[src$="'+F+'"]' if image else 'audio').wait_for(state='attached');assert t.locator('img[src$="'+F+'"]' if image else 'audio').get_attribute('src').endswith(F)
 s=state(h,'host');assert s['question']['prompt']=={'egg':'Что произошло с этим яйцом после раскрутки?','science':'Что смешали с водой, чтобы масса стала то твёрдой, то жидкой?','photo':'Зачем в багажник этого Citroën 2CV поставили второй мотор?','audio':'Этот лай записали в английском парке. Кто лает, хотя это не собака?'}[mode];assert s['rules']['catalog']==48 and (s['question'].get('photo') if image else s['question']['media']['file'])==F and s['deadline']==0;key=s['mediaGate']['key'];match=s['match'];assert 'correct' not in s['question'] and 'source' not in s['question'];assert not t.get_by_role('link',name='Лицензия',exact=True).count()
 def move(p,actor,m,**kw):return raw(p,actor,'svoyakAction',match=match,round=0,cell=cell,move=m,**kw)
 assert move(h,'host','read-done',mediaKey=key)[1]['code']=='MEDIA_WAIT'
 assert move(a,'alice','read-done',mediaKey=key)[1]['code']=='HOST_ONLY'
 assert move(g,'bob','media-ready',mediaKey='stale',ready=True)[1]['code']=='STALE'
 assert raw(a,'alice','state',svoyakCatalog=47)[0]==409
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
  if not image:
   for p in (h,a):p.wait_for_function("document.querySelector('.mm16-clue audio')?.currentTime>0.15")
  assert state(h,'host')['deadline']==0;assert h.get_by_role('button',name='Начать отсчёт после фрагмента',exact=True).is_disabled()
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
  RES='m-99c47df86529c6.mp4'
  for p,actor in ((h,'host'),(a,'alice'),(g,'bob')):
   r=state(p,actor);assert 'revealMedia' not in r['question'] and RES not in json.dumps(r)
  for p in (h,a,g,t):
   assert p.get_by_test_id('question-reveal-media').count()==0 and not any(RES in x for x in requests[p])
  a.get_by_role('button',name='Ответить',exact=True).click()
  a.locator('.game-question .game-choices button').filter(has_text={'egg':'Встало почти вертикально','science':'Картофельный крахмал','photo':'Чтобы сделать полный привод','audio':'Лисица'}[mode]).click()
  if mode=='egg':
   for p in (h,a,g,t):
    reveal=p.get_by_test_id('question-reveal-media');expect(reveal).to_be_visible(timeout=45000)
    p.wait_for_function("document.querySelector('.sv-question-reveal-media video')?.readyState>=2")
    assert reveal.locator('video').evaluate('(m)=>m.paused && m.currentTime===0')
   for p,actor in ((h,'host'),(a,'alice'),(g,'bob')):
    r=state(p,actor);assert r['deadline']==0 and r['question']['revealMedia']['file'].endswith(RES)
   t.get_by_test_id('question-reveal-media').get_by_role('button',name='Воспроизвести развязку',exact=True).click()
   t.wait_for_function("document.querySelector('.sv-question-reveal-media video')?.currentTime>0.1")
  else:
   h.wait_for_function("document.querySelector('.online-game')?.dataset.phase==='reveal'")
   assert state(h,'host')['question']['correct'] is not None
   expect(t.get_by_role('link',name='Лицензия',exact=True)).to_be_visible(timeout=45000)
   assert t.get_by_role('link',name='Источник',exact=True).get_attribute('href')==state(h,'host')['question']['source']
   for p in (h,a,g,t):expect(p.locator('.sv-media-credit-links')).to_be_visible(timeout=45000);assert p.locator('.sv-media-credit-links a').evaluate_all('(links)=>links.length===2&&links.every(el=>el.offsetWidth>=44&&el.offsetHeight>=44&&getComputedStyle(el).whiteSpace==="nowrap")')
  for p,n in ((h,'host320'),(a,'guest390'),(g,'guest2-390'),(t,'tv')):
   p.screenshot(path=os.path.join(os.environ['SCREEN_DIR'],f'hub48-{mode}-{n}-reveal.png'),full_page=True)
  if mode=='egg':assert t.locator('.sv-question-reveal-media').evaluate('el=>el.getBoundingClientRect().right<=el.closest(".hub-card").getBoundingClientRect().right')
  if mode=='egg':assert t.locator('.sv-question-reveal-media video').evaluate('el=>el.getBoundingClientRect().right<=el.closest(".hub-card").getBoundingClientRect().right')
  h.get_by_role('button',name='Дальше',exact=True).click()
  for p in (h,a,g,t):expect(p.get_by_test_id('question-reveal-media')).to_have_count(0,timeout=45000)
  print(mode,'PASS 3 phones + TV: actual playable media, failed guest retry, capability gate, optional explicit post-judge reveal, host next',flush=True)
 for p in (h,a,g,t):overflow(p)
 for c in (ch,ca,cb,ct):c.close()
 b.close()
