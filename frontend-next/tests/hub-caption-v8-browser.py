from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
base='http://127.0.0.1:4730/myday/next/';api='http://127.0.0.1:4731/functions/v1/tusnya-hub'
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4731",supabaseAnonKey:"local-test"};'
out=Path(os.environ['QA_OUT']);out.mkdir(exist_ok=True)
def phone(b,actor,n,width=390,height=844,payload=None,catalog=False):
 c=b.new_context(viewport={'width':width,'height':height},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(base+('tusnya.html' if catalog else 'hub.html'+('?hub='+payload if payload else '')),wait_until='domcontentloaded');return c,p
def raw(p,data):return p.evaluate('''async ({api,data})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',apikey:'local-test'},body:JSON.stringify({code:'ABC234',initData:window.Telegram?.WebApp?.initData??'',captionProtocol:1,captionVisualProtocol:1,captionRevision:8,adultProtocol:1,...data})});return {status:r.status,...await r.json()}}''',{'api':api,'data':data})
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def photo(p,previous=None):
 if previous: p.wait_for_function("prev=>{const i=document.querySelector('.hub-caption-photo img');return i?.naturalWidth>0&&i.getAttribute('src').split('?')[0]!==prev}",arg=previous)
 im=p.locator('.hub-caption-photo img');im.wait_for();p.wait_for_function("document.querySelector('.hub-caption-photo img')?.naturalWidth > 0");return im.get_attribute('src').split('?')[0]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/tmp/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=3'])
 ch,h=phone(b,'host',1,320,catalog=True);h.get_by_role('button',name='Мем-баттл онлайн',exact=True).click();h.wait_for_url('**/hub.html?game=caption');h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 h.wait_for_timeout(1800)
 h.get_by_role('button',name='Создать ссылку для ТВ',exact=True).click();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');field.wait_for();secret=field.input_value();ct=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');ct.add_init_script(config);ct.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));t=ct.new_page();t.set_default_timeout(60000);t.goto(secret,wait_until='domcontentloaded');t.get_by_role('heading',name='Компания собирается').wait_for()
 for p in (h,a,g):p.get_by_role('button',name='Я готов!',exact=True).click()
 h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name='Мем-баттл',exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.get_by_role('heading',name='Мем-баттл',exact=True).wait_for();h.get_by_text('Реальные фотографии',exact=False).wait_for();h.locator('.hub-card select').first.select_option('party');assert raw(h,{'action':'state'})['room']['captionBankRevision']==8;assert raw(h,{'action':'state'})['room']['captionRevision8Ready'] is True
 # Fail a real image on one phone, then retry. Player timer must not start early.
 pattern='**/svoyak/media/v16/m-1591df787d10c9.webp';cb.route(pattern,lambda r:r.abort());q=raw(h,{'action':'state'});oldtry=raw(h,{'action':'launch','rev':q['room']['rev'],'mood':'party','total':3,'captionVisual':True,'captionVisualRevision':7,'captionRevision':7});assert oldtry['status']==409 and oldtry['code']=='UPDATE_REQUIRED';h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 g.get_by_text('Кадр не загрузился').wait_for();h.get_by_text('Ошибка загрузки:',exact=False).wait_for();h.get_by_role('textbox',name='Твоя подпись').fill('early');assert h.get_by_role('button',name='Отправить тайно',exact=True).is_disabled();assert raw(h,{'action':'state'})['room']['caption']['deadline'] is None
 cb.unroute(pattern);g.get_by_role('button',name='Повторить загрузку').click();images=[photo(p) for p in (h,a,g,t)];assert len(set(images))==1;h.get_by_role('button',name='Отправить тайно',exact=True).wait_for();expect(h.get_by_role('button',name='Отправить тайно',exact=True)).to_be_enabled();print('PASS genuine same visual, blocked timer and successful retry, 3 phones/TV',flush=True)
 for p in (h,a,g,t):
  p.get_by_text('Как назвать этот десерт в меню дорогого ресторана?' if os.getenv('PIN')=='7' else 'Придумай тост, который эти двое скажут, если аппарат заработает.',exact=True).wait_for();assert p.locator('.hub-caption-photo img').get_attribute('src').split('?')[0].endswith('m-1591df787d10c9.webp')
 old=raw(g,{'action':'state','captionRevision':7});assert (old['status']==200 and old['room']['caption']['prompt']=='Как назвать этот десерт в меню дорогого ресторана?') if os.getenv('PIN')=='7' else (old['status']==409 and 'caption' not in old['room']);last=None
 assert raw(h,{'action':'state'})['room']['caption']['visual']['photo']['author']=='Tessa Bury'
 h.screenshot(path=str(out/'mayo320.png'));a.screenshot(path=str(out/'mayo390.png'));t.screenshot(path=str(out/'mayo-tv.png'))
 if os.getenv('PIN')=='7':
  cb.close();newbase=base;base='http://127.0.0.1:4732/myday/next/'
  cb,g=phone(b,'bob',3,payload='hub_player_ABC234')
  if g.get_by_role('button',name='Войти',exact=True).is_visible():g.get_by_role('button',name='Войти',exact=True).click()
  assert photo(g).endswith('m-1591df787d10c9.webp');g.get_by_text('Как назвать этот десерт в меню дорогого ресторана?',exact=True).wait_for()
  base=newbase
  print('PASS frozen Caption7 client rejoined pinned7, historical exact prompt',flush=True)
 for rnd in range(1,4):
  entries=[f'Кадр {rnd}: ответ {i}' for i in ('А','Б','В')];players=(h,a,g);images=[photo(p,last) for p in (*players,t)];assert len(set(images))==1 and images[0]!=last;last=images[0]
  assert last.endswith('.webp')
  if rnd==2:assert last.endswith('m-7ce879e6db0002.webp')
  for i,p in enumerate(players):
   p.get_by_role('heading',name='Придумай подпись',exact=True).wait_for();p.get_by_role('textbox',name='Твоя подпись').fill(entries[i]);p.get_by_role('button',name='Отправить тайно',exact=True).click();overflow(p)
   if i<2:assert not players[i+1].get_by_text(entries[i],exact=True).count()
  t.get_by_role('heading',name='Анонимное голосование',exact=True).wait_for();assert not any(t.get_by_text(x,exact=True).count() for x in entries);assert photo(t)==last
  # Existing vote screenshots captured by real-clock pass; avoid delays during voting.
  for i,p in enumerate(players):
   p.get_by_role('heading',name='Анонимное голосование',exact=True).wait_for();own=p.locator('.hub-caption button').filter(has_text=entries[i]);assert own.is_disabled();p.get_by_role('button',name=entries[(i+1)%3],exact=True).click(); p.get_by_text('Голос принят',exact=False).wait_for() if i<2 else None
  for p in (*players,t):p.get_by_role('heading',name='Итоги раунда',exact=True).wait_for();assert all(p.get_by_text(x,exact=True).count()==1 for x in entries);assert photo(p)==last;overflow(p)
  if rnd==1:
   print('PASS exact Caption8/pinned7 prompt policy and actual photo on all four displays',flush=True)
  print('PASS round',rnd,'photos, anonymous voting, results',flush=True)
  h.get_by_role('button',name='Завершить матч и сохранить очки' if rnd==3 else 'Следующий раунд',exact=True).click()
 for p in (h,a,g,t):p.get_by_role('heading',name='Компания собирается').wait_for();overflow(p)
 result=raw(a,{'action':'state'})['room'];assert [p['score'] for p in result['players']]==[3,3,3];assert len(result['history'])==1
 print('PASS 3 rounds via actual catalog; anonymous voting; identical photo each phase; distinct next photo; ties scoring; no overflow; same room',flush=True)
 b.close()
