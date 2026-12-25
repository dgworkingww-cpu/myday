"""Bulk mapping actual entrypoint. Synthetic tones and silent red video only."""
import io,os,json,math,struct,wave,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['TUSNYA_QA_OUT']).resolve();OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:company-svoyak-packs:v1:user:345'
W=io.BytesIO()
with wave.open(W,'wb') as w:
 w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(b''.join(struct.pack('<h',int(2000*math.sin(2*math.pi*523*i/16000))) for i in range(24000)))
AUDIO=W.getvalue();fixture=OUT/'synthetic-silent-red.webm';subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','lavfi','-i','color=c=red:s=160x100:r=15:d=1.5','-an','-c:v','libvpx',str(fixture)],check=True);VIDEO=fixture.read_bytes()
def configure(p,requests,errors):
 def route(r):
  u=urlparse(r.request.url)
  if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
  if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
  if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
   f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
   if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
  return r.abort()
 p.set_default_timeout(30000);p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};')
 p.on('request',lambda r:requests.append((r.method,r.url,r.post_data or '')));p.on('pageerror',lambda e:errors.append(str(e)))
def open_packs(p):
 p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Свои наборы',exact=True).click();expect(p.get_by_role('heading',name='Свояк про своих',exact=True)).to_be_visible()
def shot(p,w,s):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(OUT/f'{w}-{s}.png'))
def choose(p):
 p.get_by_role('button',name='Играть',exact=True).click();p.get_by_label('Игрок 1',exact=True).fill('Аня');p.get_by_label('Игрок 2',exact=True).fill('Дима')
def tone(seconds,freq):
 buffer=io.BytesIO()
 with wave.open(buffer,'wb') as w:
  w.setnchannels(1);w.setsampwidth(2);w.setframerate(16000);w.writeframes(b''.join(struct.pack('<h',int(2000*math.sin(2*math.pi*freq*i/16000))) for i in range(int(seconds*16000))))
 return buffer.getvalue()
short={'name':'PRIVATE-SHORT.wav','mimeType':'audio/wav','buffer':tone(1.0,440)}
long={'name':'PRIVATE-LONG.wav','mimeType':'audio/wav','buffer':tone(2.2,660)}
first={'name':'PRIVATE-INDIVIDUAL.wav','mimeType':'audio/wav','buffer':tone(1.5,220)}
video={'name':'PRIVATE-RED.webm','mimeType':'video/webm','buffer':VIDEO}
bad={'name':'PRIVATE-CORRUPT.wav','mimeType':'audio/wav','buffer':b'broken'}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');req=[];err=[];p=c.new_page();configure(p,req,err);open_packs(p)
  p.get_by_role('button',name='Создать набор',exact=True).click();p.get_by_label('Название набора',exact=True).fill('Пакетный тест');p.get_by_label('Название темы',exact=True).fill('Медиа')
  for i,(prompt,answer,kind) in enumerate([('Первый звук?','Первый','Аудио'),('Долгий звук?','Долгий','Аудио'),('Цвет кадра?','Красный','Видео'),('Короткий звук?','Короткий','Аудио')],1):
   if i>1:p.get_by_role('button',name='Добавить вопрос').click()
   p.get_by_label('Вопрос '+str(i),exact=True).fill(prompt);p.get_by_label('Правильный ответ',exact=True).nth(i-1).fill(answer);p.get_by_role('group',name='Медиа для вопроса '+str(i)).get_by_role('button',name=kind).click()
  p.get_by_role('button',name='Сохранить набор').click();raw=p.evaluate('(k)=>localStorage.getItem(k)',KEY);open_packs(p);choose(p);start=p.get_by_role('button',name='Начать мини-Свояк');bulk=p.get_by_label('Выбрать несколько медиафайлов');expect(bulk).to_be_disabled();expect(start).to_be_disabled();p.get_by_role('checkbox').check()
  individual=p.get_by_label('Прикрепить файл для вопроса 1');individual.set_input_files(first);expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1)
  bulk.set_input_files([short,video,long]);expect(p.get_by_text('Проверь сопоставление')).to_be_visible();expect(start).to_be_disabled();expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1);p.get_by_role('button',name='Отменить сопоставление').click();expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1)
  bulk.set_input_files([short,video,long]);p.evaluate("() => {const a=[...document.querySelectorAll('.cp-bulk button')];a.find(x=>x.textContent.includes('Подтвердить')).click();a.find(x=>x.textContent.includes('Отменить')).click();}");expect(p.get_by_text('Проверь сопоставление')).to_have_count(0);expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1)
  bulk.set_input_files([short,video,long]);p.get_by_role('checkbox').uncheck();expect(p.get_by_text('Проверь сопоставление')).to_have_count(0);expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(0);expect(start).to_be_disabled();p.get_by_role('checkbox').check();individual.set_input_files(first);expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1)
  bulk.set_input_files([short,video,bad]);p.get_by_role('button',name='Подтвердить сопоставление и проверить').click();expect(p.get_by_text('Файл для вопроса 3 не прошёл проверку.',exact=False)).to_be_visible(timeout=12000);expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1);expect(start).to_be_disabled()
  p.get_by_label('Выбрать медиафайлы заново').set_input_files([short,video,long]);q1=p.get_by_label('Сопоставить файл для вопроса 1');q2=p.get_by_label('Сопоставить файл для вопроса 2');q3=p.get_by_label('Сопоставить файл для вопроса 3');expect(q1).to_have_value('0');expect(q2).to_have_value('1');expect(q3).to_have_value('2');q1.select_option('2');expect(q3).to_have_value('');q3.select_option('0');expect(q1).to_have_value('2');expect(q3).to_have_value('0');shot(p,w,'mapping');p.get_by_role('button',name='Подтвердить сопоставление и проверить').click();expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(4);expect(start).to_be_enabled();assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==raw;start.click();expect(p.get_by_text('Проверь сопоставление')).to_have_count(0)
  for i,(answer,duration) in enumerate([('Первый',1.5),('Долгий',2.2),('Красный',1.5),('Короткий',1.0)],1):
   p.get_by_role('button',name=f'Медиа, {i*100} очков').click();field=p.get_by_label('Твой ответ');expect(field).to_be_disabled();expect(p.get_by_role('button',name='Воспроизвести')).to_be_enabled();assert 'PRIVATE-' not in p.locator('.company-svoyak').inner_html();node=p.locator('.mm16-clue video' if i==3 else '.mm16-clue audio');assert abs(node.evaluate('m=>m.duration')-duration)<.2,(i,node.evaluate('m=>m.duration'),duration);p.get_by_role('button',name='Воспроизвести').click();expect(field).to_be_enabled(timeout=12000);field.fill(answer);p.get_by_role('button',name='Ответить',exact=True).click();expect(p.get_by_text(f'Верно! +{i*100}')).to_be_visible();p.get_by_role('button',name='Дальше').click()
  expect(p.get_by_role('heading',name='Победитель: Дима')).to_be_visible();shot(p,w,'end');open_packs(p);choose(p);expect(start).to_be_disabled();expect(p.get_by_text('Файл пока не выбран.')).to_have_count(4);assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==raw
  assert not err,err;assert all(m=='GET' for m,_,_ in req);assert all('PRIVATE-' not in u+body for _,u,body in req);print(f'{w}px PASS 4-cell actual board + individual/atomic bulk mapping + explicit reorder, duplicate assignment prevention, invalid batch keeps old file, preview and same-tick cancel, revoke, no name leaked, reload reattach, {len(req)} static GET',flush=True);c.close()
 b.close()
