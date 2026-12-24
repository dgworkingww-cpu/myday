"""Compiled local conductor report, actual game, host mark, PNG export, resume and reduced motion."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
from PIL import Image
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:evening:v1:user:123'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  path=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if path.is_file() and DIST in path.parents:return r.fulfill(path=path)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=1'])
 for w in (320,390):
  p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce',accept_downloads=True);p.set_default_timeout(60000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};Math.random=()=>77.5/2147483647;window.__painted=[];const native=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(text,...args){if(this.canvas.width===1080&&this.canvas.height===1350)window.__painted.push(String(text));return native.call(this,text,...args);};')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)));btn=lambda s:p.get_by_role('button',name=s,exact=True)
  def open_evening():p.goto(URL,wait_until='domcontentloaded');btn('Собрать вечер').click();expect(p.locator('.ev-root h1')).to_contain_text('Весь вечер')
  def mobile():
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert p.locator('.ev-report button:visible').evaluate_all('(xs)=>xs.every(x=>x.getBoundingClientRect().height>=44)');assert p.locator('.ev-report-share').evaluate('el=>getComputedStyle(el).animationName')=='none'
  open_evening();secret='Секретный участник X';p.get_by_role('textbox',name='Имя игрока 1').fill(secret);p.locator('.ev-root [data-mood="party"]').click();btn('Собрать вечер').click();btn('Итоги вечера').click();expect(p.locator('.ev-report-rank')).to_contain_text('Победителя пока не отмечали');assert btn('Сохранить карточку PNG').count()==0;mobile();btn('Продолжить вечер').click()
  btn('Выбрать миссию').click();btn('Выполнено').click();btn('Выбрать Кто из нас?').click();btn('Начать игру').click();btn('Первый вопрос').click();expect(p.locator('.pg-stage')).to_be_visible();btn('Вернуться к вечеру').click();p.locator('.ev-root input[type=number]').fill('4');p.locator('.ev-root select').select_option(secret);btn('Сыграли — дальше').click();btn('Пропустить').first.click();btn('Итоги вечера').click();mobile()
  expect(p.locator('.ev-report-rank')).to_contain_text(secret);expect(p.locator('.ev-report-leaders')).to_contain_text(secret);assert secret not in p.locator('.ev-report-share').inner_text();expect(p.locator('.ev-report-row').first).to_contain_text('Кто из нас?');values=p.locator('.ev-report-stats strong').all_text_contents();assert values==['1','3','4','1'],values;p.screenshot(path=str(OUT/f'report-{w}.png'),full_page=True)
  with p.expect_download() as download:btn('Сохранить карточку PNG').click()
  file=OUT/f'card-{w}.png';download.value.save_as(file);assert Image.open(file).size==(1080,1350);assert download.value.suggested_filename=='tusnya-evening.png';drawn=p.evaluate('window.__painted');assert drawn==['ТУСНЯ / ВЕСЬ ВЕЧЕР','Вечер ТУСНИ','1','Сыграли','3','В компании','4','Минут по отметкам','1','Пропустили','Результаты отмечены компанией.','До следующего вечера!','Без имён и личных ответов'],drawn
  stored=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',KEY);assert secret not in json.dumps(stored,ensure_ascii=False);assert len(stored['events'])==2
  btn('В каталог').click();btn('Собрать вечер').click();btn('Продолжить сохранённый вечер').click();btn('Итоги вечера').click();expect(p.locator('.ev-report-rank')).to_contain_text('Победителя пока не отмечали');assert p.locator('.ev-report-stats strong').all_text_contents()==values;assert p.locator('.ev-report-player').count()==0;mobile();assert not errors,errors;p.close();print(f'PASS {w}: empty report, actual game and mission/host marks, numeric-only PNG, private names excluded, aggregate resume, reduced motion/no overflow/errors',flush=True)
 b.close()
