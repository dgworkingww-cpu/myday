"""Actual compiled local three-player Phone (memory and drawing), Wrong (3 turns) exact F ordinary replacements. No live network/rooms."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';F=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v42-ordinary-f-browser-fixture.mjs'))]))
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def btn(p,t):return p.get_by_role('button',name=t,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  for game,mode in [('phone','text'),('phone','draw'),('wrong','wrong')]:
   f=F[game];p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);key='tusnya:quick-seen:v1:'+game+':user:345'
   hist=f['drawHistory'] if mode=='draw' else f['history']
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};Math.random=()=>.99999;localStorage.setItem("tusnya:company:v1:user:345",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem('+json.dumps(key)+','+json.dumps(json.dumps(hist,ensure_ascii=False))+');'+('localStorage.setItem("tusnya:quick-rating:v1:wrong:user:345",'+json.dumps(json.dumps(f['ratings']))+');' if game=='wrong' else ''))
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   localmode=p.locator('.tusnya-mode-button[data-mode="local"]')
   if localmode.count():localmode.click()
   p.locator('.tusnya-mood-card[data-mood="memes"]').click();btn(p,'Продолжить').click()
   expect(p.get_by_role('textbox',name='Имя игрока 1')).to_be_visible()
   if p.get_by_role('button',name='Удалить игрока 4').count():p.get_by_role('button',name='Удалить игрока 4').click()
   expect(p.get_by_role('textbox',name='Имя игрока 1')).to_be_visible();btn(p,'Играть').click()
   if mode=='text':
    btn(p,'По памяти').click()
    for i in range(3):
     assert not p.get_by_text(f['target'],exact=True).count()
     btn(p,'Мне можно смотреть').click()
     if i==0:expect(p.get_by_role('heading',name=f['target'],exact=True)).to_be_visible()
     btn(p,'Запомнил — скрыть').click();assert not p.get_by_text(f['target'],exact=True).count()
     p.get_by_role('textbox',name='Твоя версия').fill('Версия игрока '+str(i+1));btn(p,'Скрыть и передать').click()
    expect(p.get_by_role('heading',name='Что осталось от оригинала?')).to_be_visible();expect(p.locator('.tg-chain-compare')).to_contain_text(f['target'])
   elif mode=='draw':
    btn(p,'Рисунок и догадка').click();btn(p,'Без таймера').click();btn(p,'Начать цепочку').click()
    for i in range(3):
     assert not p.get_by_text(f['target'],exact=True).count()
     btn(p,'Мне можно смотреть').click()
     if i==0:expect(p.get_by_text(f['target'],exact=True)).to_be_visible()
     if i in (0,2):
      field=p.get_by_role('application',name='Поле для рисунка');expect(field).to_be_visible();field.scroll_into_view_if_needed();box=field.bounding_box();p.mouse.move(box['x']+box['width']*.25,box['y']+box['height']*.3);p.mouse.down();p.mouse.move(box['x']+box['width']*.65,box['y']+box['height']*.65,steps=6);p.mouse.up()
     else:
      expect(p.get_by_role('img',name='Рисунок игрока')).to_be_visible();assert not p.get_by_text(f['target'],exact=True).count();p.get_by_role('textbox',name='Твоя догадка').fill('Корона у пчелы')
     btn(p,'Скрыть и передать').click()
    expect(p.get_by_role('heading',name='Вот что получилось!')).to_be_visible();expect(p.locator('.dt-reveal')).to_contain_text(f['target'])
    for j in range(1,4):p.get_by_role('button',name='Следующий шаг · '+str(j)+'/4').click()
    expect(p.locator('.dt-reveal li')).to_have_count(4)
   else:
    btn(p,'Начать блиц').click();actual=[]
    for i in range(3):
     btn(p,'Старт').click();q=p.locator('.tg-stage h2').inner_text();actual.append(q);row=next(x for x in f['selected'] if x[0]==q)
     detail=p.locator('.tg-judge details');expect(detail.locator('p')).not_to_be_visible();detail.locator('summary').click();expect(detail.locator('p')).to_have_text(row[1]);detail.locator('summary').click();expect(detail.locator('p')).not_to_be_visible()
     btn(p,'Неправильно! +1').click();btn(p,'Передать ход' if i<2 else 'Финальные результаты').click()
    assert set(actual)=={x[0] for x in f['selected']} and actual[0]==f['target'];expect(p.get_by_role('heading',name='Кто мастер неправильных ответов?')).to_be_visible()
   saved=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key);assert f['oldKey'] in saved and f['newKey'] in saved
   if mode=='draw':assert f['drawDummyKey'] not in saved
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;p.screenshot(path=str(OUT/f'{w}-{game}-{mode}.png'),full_page=True)
   print(w,game,mode,'3 players exact updated card and preserved history/privacy PASS',flush=True);p.close()
 b.close()
