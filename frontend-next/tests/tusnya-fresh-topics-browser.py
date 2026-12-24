from playwright.sync_api import sync_playwright,expect
import subprocess
import json
from pathlib import Path
catalog=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"import {LOCAL_TOPIC_V16} from './src/games/local-topic-v16.ts';console.log(JSON.stringify(LOCAL_TOPIC_V16))"],cwd=Path(__file__).resolve().parents[1]))
from playwright.sync_api import sync_playwright,expect
from pathlib import Path
from urllib.parse import urlparse
import time,os,json
ROOT=Path(os.environ.get('TUSNYA_DIST','/tmp/fresh16-dist')); URL='https://tusnya.test/myday/next/tusnya.html'
IDS=['svoyak','flag','sync','identity','spy','charades','who','truth','five','alias','never','lie','imposter','phone','wrong','auction','court','caption','ranking','story']
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT.resolve() in f.parents:return r.fulfill(path=f)
 return r.abort()
def page_for(b,w,reduced='no-preference'):
 page=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion=reduced)
 page.route('**/*',route);page.route('https://telegram.org/**',lambda r:r.fulfill(body=''));page.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
 page.add_init_script('window.Telegram={WebApp:{initData:"mock-id",initDataUnsafe:{user:{id:123,first_name:"Проверка"}},ready(){},expand(){}}};')
 page.set_default_timeout(12000);return page

def home(page):
 page.goto(URL,wait_until='domcontentloaded');expect(page.locator('.tusnya-home')).to_be_visible();
def open_game(page,game):
 home(page);page.locator('.tusnya-game-tile[data-game="'+game+'"]').click(no_wait_after=True)
 local=page.get_by_role('button',name='На одном телефоне',exact=False)
 if game in ['flag','sync','spy','who','imposter']:local.last.click(no_wait_after=True)
 page.wait_for_timeout(100)

def check_overflow(page,w):
 sw=page.evaluate('document.documentElement.scrollWidth');assert sw<=w,(sw,w)

with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [int(v) for v in os.environ.get('TUSNYA_WIDTHS','320,390').split(',')]:
  page=page_for(b,w,'reduce')
  
  page.set_default_timeout(20000); errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
  def btn(name):return page.get_by_role('button',name=name,exact=True)
  def overflow():assert page.evaluate('document.documentElement.scrollWidth')<=w
  for g in os.environ.get('TUSNYA_GAMES','flag,sync,identity').split(','):
   page.goto(URL,wait_until='domcontentloaded');page.locator('.tusnya-game-tile[data-game="'+g+'"]').click()
   if g!="identity":page.get_by_role("button",name="На одном телефоне",exact=False).last.click()
   btn('Свои темы').click();expect(page.get_by_role('region',name='Конструктор тем')).to_be_visible()
   # all safe selected from strict engine, history only actual seen; identity defaults player multiple.
   tags={"flag":["redFlags"],"sync":["humor"],"identity":["exes","parents","cars"]}[g]
   if os.environ.get("TUSNYA_SELECTED","1")=="1":
    names={"flag":[("Отношения","Красные флаги")],"sync":[("Юмор","Угар")],"identity":[("Отношения","Бывшие"),("Жизнь","Родители"),("Жизнь","Автомобили")]}[g]
    for group,tag in names:
     d=page.locator('.tc-topics details').filter(has=page.locator('summary').filter(has_text=group))
     if d.get_attribute('open') is None:d.locator('summary').click()
     btn('Добавить '+tag).click()
   target=page.locator('.tc-ready select').input_value(); print(w,g,'selected',target,flush=True)
   btn('Начать с моими темами').click()
   expected=[x for x in catalog if x['game']==g and not x['adult'] and x['intensity']<=3 and (os.environ.get('TUSNYA_SELECTED','1')!='1' or any(t in x['topics'] for t in tags))]
   seen=[]
   if g=='identity':
    for n in range(int(target)):
     btn('Остальные готовы посмотреть').click()
     q=page.locator('.fg-stage h2').inner_text(); assert q in [c['prompt'] for c in expected],q
     seen.append(next(c['id'] for c in expected if c['prompt']==q))
     btn('Скрыть слово и начать').click();assert q not in page.locator('.fg-stage').inner_text()
     btn('Угадал!' if n%2==0 else 'Сдаюсь / пропустить').click();assert q==page.locator('.fg-stage h2').inner_text();overflow()
     btn('Финальные итоги' if n+1==int(target) else 'Следующий игрок').click()
   else:
    for n in range(int(target)):
     q=page.locator('.fg-stage h2').inner_text(); row=next(c for c in expected if c['prompt']==q);seen.append(row['id'])
     if n==1:btn('Пропустить вопрос').click();continue
     btn('Голосовать').click()
     # default roster 3
     for i in range(3):
      btn('Мне можно смотреть').click()
      if g=='sync':assert page.locator('.fg-choice span:last-child').all_inner_texts()==row['choices']
      if i==1:btn('Пропустить голос').click()
      else:page.locator('.fg-choice').first.click()
     expect(page.locator('.fg-stage[data-scene$="reveal"]')).to_be_visible()
     overflow();btn('Итоги партии' if n+1==int(target) else 'Следующий вопрос').click()
   expect(page.locator('.fg-stage[data-scene=recap]')).to_be_visible();overflow()
   h=page.evaluate('(g)=>JSON.parse(localStorage.getItem("tusnya:topics:v1:"+g+":history:user:123"))',g);assert set(seen)<=set(h),(seen,h)
   assert len(set(seen))==int(target)
   btn('Новая подборка').click();expect(btn('Начать с моими темами')).to_be_visible();overflow();print(w,g,'round, history, replay to strict setup PASS',flush=True)
  assert not errors,errors;page.close()
 b.close()
