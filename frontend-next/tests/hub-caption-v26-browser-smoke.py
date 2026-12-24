from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
base='http://127.0.0.1:4390/myday/next/';api='http://127.0.0.1:4391/functions/v1/tusnya-hub'
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4391",supabaseAnonKey:"local-test"};'
out=Path('../validation');out.mkdir(exist_ok=True)
def phone(b,actor,n,width=390,height=844,payload=None,catalog=False):
 c=b.new_context(viewport={'width':width,'height':height},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.goto(base+('tusnya.html' if catalog else 'hub.html'+('?hub='+payload if payload else '')),wait_until='domcontentloaded');return c,p
def raw(p,data):return p.evaluate('''async ({api,data})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',apikey:'local-test'},body:JSON.stringify({code:'ABC234',initData:window.Telegram?.WebApp?.initData??'',captionProtocol:1,captionVisualProtocol:1,adultProtocol:1,...data})});return {status:r.status,...await r.json()}}''',{'api':api,'data':data})
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def photo(p,previous=None):
 if previous: p.wait_for_function("prev=>{const i=document.querySelector('.hub-caption-photo img');return i?.naturalWidth>0&&i.getAttribute('src').split('?')[0]!==prev}",arg=previous)
 im=p.locator('.hub-caption-photo img');im.wait_for();p.wait_for_function("document.querySelector('.hub-caption-photo img')?.naturalWidth > 0");return im.get_attribute('src').split('?')[0]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=3'])
 ch,h=phone(b,'host',1,320,catalog=True);h.get_by_role('button',name='Мем-баттл онлайн',exact=True).click();h.wait_for_url('**/hub.html?game=caption');h.get_by_role('button',name='Создать комнату',exact=True).click();h.get_by_text('Компания собирается').wait_for()
 ca,a=phone(b,'alice',2,payload='hub_player_ABC234');a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for()
 cb,g=phone(b,'bob',3,payload='hub_player_ABC234');g.get_by_role('button',name='Войти',exact=True).click();g.get_by_text('Компания собирается').wait_for()
 h.get_by_text('bob',exact=False).last.wait_for();field=h.get_by_role('textbox',name='Секретная ссылка ТВ');pair_button=h.get_by_role('button',name='Создать ссылку для ТВ',exact=True)
 for i in range(3):
  pair_button.click()
  try:field.wait_for(timeout=8000);break
  except Exception:print('Retry TV pair after room poll',i,flush=True)
 field.wait_for();secret=field.input_value();ct=b.new_context(viewport={'width':1024,'height':768},locale='ru-RU');ct.add_init_script(config);ct.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));t=ct.new_page();t.set_default_timeout(60000);t.goto(secret,wait_until='domcontentloaded');t.get_by_role('heading',name='Компания собирается').wait_for()
 for p in (h,a,g):p.get_by_role('button',name='Я готов!',exact=True).click()
 h.get_by_role('button',name='Начать голосование',exact=True).click()
 for p in (h,a,g):p.get_by_role('heading',name='Во что играем?').wait_for();p.get_by_role('button',name='Мем-баттл',exact=True).click()
 h.get_by_role('button',name='Показать выбор',exact=True).click();h.get_by_role('heading',name='Мем-баттл',exact=True).wait_for();h.get_by_text('Реальные фотографии',exact=False).wait_for()
 h.get_by_label('Категория').select_option('holiday');h.get_by_role('button',name='Играть всей компанией',exact=True).click()
 expected='Напиши маме, почему эта ёлка стоила ровно ноль рублей.'
 players=(h,a,g)
 for p in (*players,t):
  p.get_by_role('heading',name=expected,exact=True).wait_for();assert photo(p).endswith('m-8e8fc7b16f2d1b.webp');overflow(p)
 q=raw(h,{'action':'state'});assert q['room']['captionBankRevision']==3;assert q['room']['caption']['prompt']==expected;assert q['room']['caption']['visual']['photo']['id']=='caption-photo-v26-christmasdiy';assert 'entries' not in q['room']['caption'];assert 'prompts' not in q['room']['caption']
 for i,p in enumerate(players):
  p.get_by_role('textbox',name='Твоя подпись').fill('Отзыв '+str(i));p.get_by_role('button',name='Отправить тайно',exact=True).click()
  if i<2:assert not players[i+1].get_by_text('Отзыв '+str(i),exact=True).count()
 t.get_by_role('heading',name='Анонимное голосование',exact=True).wait_for();assert not t.get_by_text('Отзыв 0',exact=True).count()
 for i,p in enumerate(players):p.get_by_role('button',name='Отзыв '+str((i+1)%3),exact=True).click()
 for p,label in ((h,'320'),(a,'390'),(t,'tv')):
  p.get_by_role('heading',name='Итоги раунда',exact=True).wait_for();assert photo(p).endswith('m-8e8fc7b16f2d1b.webp');assert p.get_by_role('heading',name=expected,exact=True).is_visible();p.locator('.hub-caption').screenshot(path=str(out/f'v26-{label}-result.png'))
 print('PASS real catalog launch revision3, deterministic new Christmas DIY prompt and new licensed photo on 3 phones + TV, private submissions, blind votes, reveal, no overflow',flush=True)
 for w in (320,390):
  cl=b.new_context(viewport={'width':w,'height':845},locale='ru-RU');cl.add_init_script(config+'Math.random=()=>0.35;window.Telegram={WebApp:{initData:"mock-local",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};');cl.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));cl.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=cl.new_page();p.set_default_timeout(60000);p.goto(base+'tusnya.html',wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=caption]').click();p.locator('[data-caption-mood=holiday]').click();p.get_by_role('button',name='Играть',exact=True).click();p.get_by_role('button',name='Телефон у меня',exact=True).click();im=p.locator('.caption-photo');im.wait_for();p.wait_for_function("document.querySelector('.caption-photo')?.naturalWidth>0");assert im.get_attribute('src').endswith('m-8e8fc7b16f2d1b.webp');assert p.get_by_role('heading',name=expected,exact=True).is_visible();overflow(p);p.locator('.caption-root').screenshot(path=str(out/f'v26-local-{w}.png'));cl.close();print('PASS local same revision3 image+prompt width',w,flush=True)
 b.close()
