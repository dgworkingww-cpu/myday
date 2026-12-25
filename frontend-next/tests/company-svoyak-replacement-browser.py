"""Private mini-board actual entrypoint. Synthetic tone + silent solid-color video only."""
import io,os,json,math,struct,wave,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['TUSNYA_QA_OUT']).resolve();OUT.mkdir(parents=True,exist_ok=True)
VARIANT=os.environ.get('QA_AUDIO_VARIANT','reverse');SPEED={'reverse':1,'8bit':1,'fast':1.35,'slow':.72,'original':1}[VARIANT]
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
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');req=[];err=[];p=c.new_page();configure(p,req,err);open_packs(p)
  p.get_by_role('button',name='Создать набор',exact=True).click();p.get_by_label('Название набора',exact=True).fill('Медиатест');p.get_by_label('Название темы',exact=True).fill('Медиа')
  p.get_by_label('Вопрос 1',exact=True).fill('Что за звук?');p.get_by_label('Правильный ответ',exact=True).fill('Синтетический тон');p.get_by_role('group',name='Медиа для вопроса 1').get_by_role('button',name='Аудио').click();p.get_by_label('Эффект аудио').select_option(VARIANT)
  p.get_by_role('button',name='Добавить вопрос').click();p.get_by_label('Вопрос 2',exact=True).fill('Какого цвета кадр?');p.get_by_label('Правильный ответ',exact=True).nth(1).fill('Красный');p.get_by_role('group',name='Медиа для вопроса 2').get_by_role('button',name='Видео').click();shot(p,w,'editor');p.get_by_role('button',name='Сохранить набор').click()
  raw=p.evaluate('(k)=>localStorage.getItem(k)',KEY);lib=json.loads(raw);assert lib['packs'][0]['topics'][0]['questions'][0]['media']=={'kind':'audio','variant':VARIANT};assert lib['packs'][0]['topics'][0]['questions'][1]['media']=={'kind':'video','variant':'original'};assert 'blob:' not in raw and 'data:audio' not in raw and 'data:video' not in raw
  open_packs(p);choose(p);start=p.get_by_role('button',name='Начать мини-Свояк');expect(start).to_be_disabled();p.get_by_role('checkbox').check();expect(start).to_be_disabled();f1=p.get_by_label('Прикрепить файл для вопроса 1');f2=p.get_by_label('Прикрепить файл для вопроса 2')
  f1.set_input_files({'name':'PRIVATE-SYNTHETIC-ANSWER.wav','mimeType':'audio/wav','buffer':b'broken'});expect(p.get_by_text('Формат файла не воспроизводится.')).to_be_visible();expect(start).to_be_disabled()
  f1.set_input_files({'name':'PRIVATE-SYNTHETIC-ANSWER.wav','mimeType':'audio/wav','buffer':AUDIO});expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1);f2.set_input_files({'name':'PRIVATE-RED-ANSWER.webm','mimeType':'video/webm','buffer':VIDEO});expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(2);expect(start).to_be_enabled();shot(p,w,'attach');assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==raw
  # A failed single-file replacement should not discard an already verified local attachment.
  f1.set_input_files({'name':'PRIVATE-INVALID-REPLACEMENT.wav','mimeType':'audio/wav','buffer':b'broken'});expect(p.get_by_text('Формат файла не воспроизводится.',exact=False)).to_be_visible()
  expect(start).to_be_enabled();expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(2);expect(p.get_by_text('Предыдущий файл сохранён.',exact=False)).to_be_visible();shot(p,w,'failed-replacement-after')
  print(w,'FIX retained previous valid attachment and ready start',flush=True)
  assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==raw
  start.click();p.get_by_role('button',name='Медиа, 100 очков').click();expect(p.get_by_role('heading',name='Что за звук?')).to_be_visible();answer=p.get_by_label('Твой ответ');expect(answer).to_be_disabled();expect(p.get_by_role('button',name='Ответить',exact=True)).to_be_disabled();expect(p.get_by_role('button',name='Воспроизвести')).to_be_enabled();assert 'PRIVATE-' not in p.locator('.company-svoyak').inner_html();assert 'Синтетический тон' not in p.locator('.company-svoyak').inner_html();shot(p,w,'audio');p.get_by_role('button',name='Воспроизвести').click();expect(answer).to_be_enabled(timeout=12000);answer.fill('Синтетический тон');p.get_by_role('button',name='Ответить',exact=True).click();expect(p.get_by_text('Верно! +100')).to_be_visible();p.get_by_role('button',name='Дальше').click()
  p.get_by_role('button',name='Медиа, 200 очков').click();expect(p.locator('.mm16-clue video')).to_be_visible();expect(answer).to_be_disabled();expect(p.get_by_role('button',name='Воспроизвести')).to_be_enabled();assert p.locator('.mm16-clue video').evaluate('v=>v.videoWidth>0');shot(p,w,'video');p.get_by_role('button',name='Воспроизвести').click();expect(answer).to_be_enabled(timeout=12000);answer.fill('Красный');p.get_by_role('button',name='Ответить',exact=True).click();expect(p.get_by_text('Верно! +200')).to_be_visible();p.get_by_role('button',name='Дальше').click();expect(p.get_by_role('heading',name='Победитель: Дима')).to_be_visible();shot(p,w,'end')
  p.get_by_role('button',name='Реванш').click();expect(start).to_be_enabled()
  # A valid replacement should supersede the old file, rather than locking it permanently.
  V=io.BytesIO()
  with wave.open(V,'wb') as v:
   v.setnchannels(1);v.setsampwidth(2);v.setframerate(16000);v.writeframes(b''.join(struct.pack('<h',int(2000*math.sin(2*math.pi*687*i/16000))) for i in range(32000)))
  f1.set_input_files({'name':'PRIVATE-VALID-REPLACEMENT.wav','mimeType':'audio/wav','buffer':V.getvalue()});expect(start).to_be_enabled()
  start.click();p.get_by_role('button',name='Медиа, 100 очков').click();expect(answer).to_be_disabled();expect(p.get_by_role('button',name='Воспроизвести')).to_be_enabled()
  assert abs(p.locator('.mm16-clue audio').evaluate('a=>a.duration')-2/SPEED) <= .1
  p.get_by_role('button',name='Воспроизвести').click();expect(answer).to_be_enabled(timeout=12000);p.get_by_role('button',name='Пропустить',exact=True).click();expect(p.get_by_text('Пропуск · 0')).to_be_visible();p.get_by_role('button',name='Дальше').click();p.get_by_role('button',name='Медиа, 200 очков').click();p.get_by_role('button',name='Пропустить',exact=True).click();p.get_by_role('button',name='Дальше').click()
  p.get_by_role('button',name='Реванш').click();expect(start).to_be_enabled()
  # Revoke while an actual local File decode is pending (same event turn).
  p.evaluate('(bytes)=>{const f=document.querySelector(\'input[aria-label="Прикрепить файл для вопроса 1"]\');const d=new DataTransfer();d.items.add(new File([new Uint8Array(bytes)],\'PRIVATE-REVOKED-PENDING.wav\',{type:\'audio/wav\'}));f.files=d.files;f.dispatchEvent(new Event(\'change\',{bubbles:true}));document.querySelector(\'.cp-media-consent input\').click();}',list(AUDIO))
  expect(start).to_be_disabled();expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(0);p.wait_for_timeout(600);expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(0);p.get_by_role('checkbox').check();expect(start).to_be_disabled();f1.set_input_files({'name':'PRIVATE-SYNTHETIC-ANSWER.wav','mimeType':'audio/wav','buffer':AUDIO});expect(p.get_by_text('Файл выбран, формат проверен.')).to_have_count(1);f2.set_input_files({'name':'PRIVATE-RED-ANSWER.webm','mimeType':'video/webm','buffer':VIDEO});expect(start).to_be_enabled()
  assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==raw
  open_packs(p);choose(p);expect(start).to_be_disabled();expect(p.get_by_text('Файл пока не выбран.')).to_have_count(2);assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==raw
  assert not err,err;assert all(m=='GET' for m,_,_ in req);assert all('PRIVATE-' not in u+body and 'Синтетический тон' not in u+body for _,u,body in req);print(f'{w}px PASS real audio {VARIANT} + silent video gameplay, blocked answer before playback, error/reselect, revoke, replay, skip zero, reload reattach, no private filename/content sent or persisted, {len(req)} GET',flush=True);c.close()
 b.close()
