"""Run prebuilt Vite static app; mock Telegram identity only. No live rooms."""
from pathlib import Path
from urllib.parse import urlparse
import subprocess
import json,os,re
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST','/tmp/feedback16-dist')).resolve()
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
catalog=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"import {LOCAL_TOPIC_V16} from './src/games/local-topic-v16.ts';console.log(JSON.stringify(LOCAL_TOPIC_V16))"],cwd=Path(__file__).resolve().parents[1]))
with sync_playwright() as runner:
 browser=runner.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  page=browser.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
  page.route('**/*',route);page.route('https://telegram.org/**',lambda r:r.fulfill(body=''));page.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  page.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
  page.set_default_timeout(30000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  def btn(s):return page.get_by_role('button',name=s,exact=True)
  def overflow():assert page.evaluate('document.documentElement.scrollWidth')<=w
  def available():return int(re.search(r'(\d+) доступно',page.locator('.tc-ready [role=status]').inner_text()).group(1))
  page.goto(URL,wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game="flag"]').click();page.get_by_role('button',name='На одном телефоне',exact=False).last.click()
  btn('Свои темы').click();expected=available()
  page.locator('.tc-ready select').select_option('1');btn('Начать с моими темами').click()
  q=page.locator('.fg-stage h2').inner_text();cid=next(c['id'] for c in catalog if c['game']=='flag' and c['prompt']==q)
  btn('Голосовать').click()
  for _ in range(3):btn('Мне можно смотреть').click();page.locator('.fg-choice').first.click()
  expect(page.get_by_role('region',name='Оценка карточки')).to_be_visible()
  btn('😂 Разъебало').click();btn('😂 Разъебало').click();btn('😐 Скучно').click()
  page.get_by_text('Сообщить о проблеме',exact=True).click();btn('❌ Неверно').click();btn('❌ Неверно').click();btn('🔁 Уже было').click()
  assert page.get_by_role('button',name='🔇 Проблема со звуком').count()==0
  raw=page.evaluate('JSON.parse(localStorage.getItem("tusnya:feedback:v1:flag:user:123"))')
  assert raw=={cid:{'rating':'boring','reports':['repeat','wrong']}},raw;overflow()
  btn('Итоги партии').click();btn('Новая подборка').click()
  expect(page.get_by_text('Исключено по оценкам и жалобам: 1')).to_be_visible();assert available()==expected-1
  btn('Разрешить повтор уже виденных').click();btn('Очистить историю').click();assert available()==expected-1
  with page.expect_download() as dl:btn('Скачать локальные оценки JSON').click()
  e=json.loads(Path(dl.value.path()).read_text());assert len(e['cards'])==1 and e['cards'][0]['cardId']==cid and e['cards'][0]['counts']['wrong']==1
  assert 'user' not in json.dumps(e).lower() and q not in json.dumps(e);overflow()
  btn('Сбросить оценки и жалобы этой игры').click();btn('Отмена').click();assert available()==expected-1
  btn('Сбросить оценки и жалобы этой игры').click();btn('Да, сбросить оценки').click();assert available()==expected
  assert page.evaluate('JSON.parse(localStorage.getItem("tusnya:feedback:v1:flag:user:123"))')=={}
  assert not errors,errors;print(w,'real Flag feedback dedup + strict exclusions + history separate + JSON export + explicit restore PASS',flush=True)
  page.close()
 browser.close()
