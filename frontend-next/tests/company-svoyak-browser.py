"""Actual TUSNYA catalog → Svoyak → private packs, desktop Chromium mobile emulation.
All app assets routed from exact Vite build; no external endpoint reachable.
"""
import io,os,json
from pathlib import Path
from urllib.parse import urlparse
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve()
OUT=Path(os.environ['TUSNYA_QA_OUT']).resolve();OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html'
TITLE='PRIVATE-QA-НАБОР'
ANSWER1='PRIVATE-QA-ЕЛЬ'
ANSWER2='PRIVATE-QA-ПАРОЛЬ'
photo=Image.new('RGB',(480,330),'#8f2840');ImageDraw.Draw(photo).ellipse((100,55,390,290),fill='#fba54e')
buf=io.BytesIO();photo.save(buf,format='JPEG');PHOTO=buf.getvalue()
key='tusnya:company-svoyak-packs:v1:user:345'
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
 p.on('request',lambda r:requests.append((r.method,r.url,r.post_data or '')))
 p.on('pageerror',lambda e:errors.append(str(e)))
def open_packs(p):
 p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click()
 p.get_by_role('button',name='Свои наборы',exact=True).click()
 expect(p.get_by_role('heading',name='Свояк про своих',exact=True)).to_be_visible()
def geometry(p,stage,width):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(width,stage,p.evaluate('[document.documentElement.scrollWidth,innerWidth]'))
 p.screenshot(path=str(OUT/f'{width}-{stage}.png'),full_page=False)
def save(p):p.get_by_role('button',name='Сохранить набор',exact=True).click()
def enter_setup(p):
 p.get_by_role('button',name='Играть',exact=True).click();expect(p.get_by_role('heading',name='Кто играет?',exact=True)).to_be_visible()
 p.get_by_role('group',name='Количество игроков').get_by_role('button',name='2',exact=True).click()
 p.get_by_label('Игрок 1',exact=True).fill('Аня');p.get_by_label('Игрок 2',exact=True).fill('Дима')
 p.get_by_role('button',name='Начать мини-Свояк',exact=True).click()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [320,390,430]:
  c=b.new_context(viewport={'width':width,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
  req=[];err=[];p=c.new_page();configure(p,req,err);open_packs(p);geometry(p,'empty',width)
  p.get_by_role('button',name='Создать набор',exact=True).click();save(p);expect(p.get_by_role('alert')).to_contain_text('Проверь набор')
  p.get_by_label('Название набора',exact=True).fill(TITLE);p.get_by_label('Название темы',exact=True).fill('Вечеринка')
  p.get_by_label('Вопрос 1',exact=True).fill('Кто был героем той вечеринки?');p.get_by_label('Правильный ответ',exact=True).fill(ANSWER1)
  p.get_by_text('Другие допустимые ответы',exact=True).click();p.get_by_label('До 4 вариантов, каждый с новой строки',exact=True).fill('Ель')
  p.locator('.cp-upload input').first.set_input_files({'name':'test-photo.jpg','mimeType':'image/jpeg','buffer':PHOTO})
  expect(p.locator('.cp-photo-edit img')).to_be_visible();assert p.locator('.cp-photo-edit img').evaluate('(img)=>img.complete && img.naturalWidth>0')
  p.get_by_role('button',name='Добавить вопрос',exact=True).click();p.get_by_label('Вопрос 2',exact=True).fill('Как назывался наш чат?');p.get_by_label('Правильный ответ',exact=True).nth(1).fill('Старое название')
  geometry(p,'editor',width);save(p);expect(p.get_by_text('Набор сохранён только на этом устройстве.',exact=True)).to_be_visible()
  raw=p.evaluate('(k)=>localStorage.getItem(k)',key);lib=json.loads(raw);assert lib['packs'][0]['topics'][0]['questions'][0]['photo'].startswith('data:image/jpeg;base64,')
  open_packs(p);expect(p.get_by_role('heading',name=TITLE,exact=True)).to_be_visible();p.get_by_role('button',name='Изменить',exact=True).click()
  p.get_by_label('Правильный ответ',exact=True).nth(1).fill(ANSWER2);save(p);expect(p.get_by_role('heading',name=TITLE,exact=True)).to_be_visible();geometry(p,'saved',width)
  enter_setup(p);geometry(p,'board',width);p.get_by_role('button',name='Вечеринка, 100 очков',exact=True).click()
  expect(p.get_by_role('heading',name='Кто был героем той вечеринки?',exact=True)).to_be_visible();expect(p.locator('.cp-clue-photo')).to_be_visible()
  assert ANSWER1 not in p.locator('.company-svoyak').inner_html();assert ANSWER2 not in p.locator('.company-svoyak').inner_html()
  geometry(p,'clue',width);p.get_by_label('Твой ответ',exact=True).fill('ЕЛЬ!');p.get_by_role('button',name='Ответить',exact=True).click()
  expect(p.get_by_text('Верно! +100',exact=True)).to_be_visible();expect(p.get_by_text(ANSWER1,exact=True)).to_be_visible();geometry(p,'reveal',width)
  p.get_by_role('button',name='Дальше',exact=True).click();expect(p.get_by_role('button',name='Вечеринка, 100 очков',exact=True)).to_be_disabled()
  p.get_by_role('button',name='Вечеринка, 200 очков',exact=True).click();assert ANSWER2 not in p.locator('.company-svoyak').inner_text()
  p.get_by_label('Твой ответ',exact=True).fill('Неправильно');p.get_by_role('button',name='Ответить',exact=True).click();expect(p.get_by_text('Не угадал. −200',exact=True)).to_be_visible()
  p.get_by_role('button',name='Дальше',exact=True).click();expect(p.get_by_role('heading',name='Победитель: Аня',exact=True)).to_be_visible();geometry(p,'end',width)
  p.get_by_role('button',name='Реванш',exact=True).click();p.get_by_role('button',name='Начать мини-Свояк',exact=True).click();p.get_by_role('button',name='Вечеринка, 100 очков',exact=True).click();p.get_by_role('button',name='Пропустить',exact=True).click();expect(p.get_by_text('Пропуск · 0',exact=True)).to_be_visible();p.get_by_role('button',name='К наборам',exact=True).click();expect(p.get_by_role('alertdialog')).to_be_visible();p.get_by_role('button',name='Отмена',exact=True).click();expect(p.get_by_text('Пропуск · 0',exact=True)).to_be_visible();p.get_by_role('button',name='К наборам',exact=True).click();p.get_by_role('button',name='Подтвердить',exact=True).click()
  if width==390:
   # Actual second tab removes the pack while first tab has a modified editor.
   p.get_by_role('button',name='Изменить',exact=True).click();p.get_by_label('Название набора',exact=True).fill('Несохранённый черновик')
   p2=c.new_page();configure(p2,req,err);open_packs(p2);p2.get_by_role('button',name='Удалить '+TITLE,exact=True).click();p2.get_by_role('button',name='Подтвердить',exact=True).click();expect(p2.get_by_role('heading',name='Пока пусто',exact=True)).to_be_visible()
   save(p);expect(p.get_by_role('status')).to_contain_text('Наборы изменились');assert p.get_by_label('Название набора',exact=True).input_value()=='Несохранённый черновик'
   p.get_by_role('button',name='К наборам',exact=True).click();p.get_by_role('button',name='Подтвердить',exact=True).click();expect(p.get_by_role('heading',name='Пока пусто',exact=True)).to_be_visible();p2.close()
  else:
   p.get_by_role('button',name='Удалить '+TITLE,exact=True).click();p.get_by_role('button',name='Отмена',exact=True).click();expect(p.get_by_role('heading',name=TITLE,exact=True)).to_be_visible()
   p.get_by_role('button',name='Удалить '+TITLE,exact=True).click();p.get_by_role('button',name='Подтвердить',exact=True).click();expect(p.get_by_role('heading',name='Пока пусто',exact=True)).to_be_visible()
  assert json.loads(p.evaluate('(k)=>localStorage.getItem(k)',key))['packs']==[]
  # Corrupt storage is not silently discarded and reset is explicit.
  p.evaluate('(k)=>{localStorage.setItem(k,"{bad");localStorage.setItem("unrelated-qa","keep")}',key);open_packs(p);expect(p.get_by_role('heading',name='Библиотека повреждена',exact=True)).to_be_visible()
  assert p.evaluate('(k)=>localStorage.getItem(k)',key)=='{bad';p.get_by_role('button',name='Очистить локальные данные',exact=True).click()
  if width==390:
   # Actual second browsing context restores previously saved valid bytes while reset confirm is open.
   p2=c.new_page();configure(p2,req,err);p2.goto(URL,wait_until='domcontentloaded');p2.evaluate('([k,v])=>localStorage.setItem(k,v)',[key,raw]);p2.close()
   p.get_by_role('button',name='Подтвердить',exact=True).click();expect(p.get_by_text('Библиотека уже изменилась. Ничего не удалено.',exact=True)).to_be_visible();assert p.evaluate('(k)=>localStorage.getItem(k)',key)==raw;expect(p.get_by_role('heading',name=TITLE,exact=True)).to_be_visible()
   p.evaluate('(k)=>localStorage.setItem(k,"{bad")',key);open_packs(p);p.get_by_role('button',name='Очистить локальные данные',exact=True).click()
  p.get_by_role('button',name='Подтвердить',exact=True).click();expect(p.get_by_role('heading',name='Пока пусто',exact=True)).to_be_visible();assert p.evaluate('localStorage.getItem("unrelated-qa")')=='keep'
  assert not err,err
  assert all(m=='GET' for m,_,_ in req),[(m,u) for m,u,_ in req if m!='GET']
  assert all(not any(s in u+body for s in [TITLE,ANSWER1,ANSWER2,'PRIVATE-QA','data:image/jpeg;base64']) for _,u,body in req)
  print(f'{width}px PASS complete private editor + local photo + save/reload/change + 2-player gameplay + score/skip + delete/stale/corrupt; {len(req)} static GET requests, zero private network or errors',flush=True)
  c.close()
 b.close()
