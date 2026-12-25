"""Actual compiled I strict repair four games 320/390, private roles/consent/history."""
import os,json,re,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';fixtures=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v45-audit-i-repair-fixture.mjs'))]))
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def btn(p,s):return p.get_by_role('button',name=s,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for f in fixtures:
   game=f['game'];p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   preset=[{'title':'Точная проверка','draft':f['draft']}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
   if f.get('history'):p.add_init_script('localStorage.setItem('+json.dumps('tusnya:topics:v1:'+game+':history:user:123')+','+json.dumps(json.dumps(f['history']))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   local=p.locator('.tusnya-mode-button[data-mode="local"]')
   if local.count():local.click()
   if game in ('phone','imposter'):btn(p,'Продолжить').click()
   btn(p,'Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Точная проверка').click()
   start=btn(tc,'Начать с моими темами')
   if f['draft']['audience']=='adult':
    expect(start).to_be_disabled();expect(tc.locator('.tc-ready [role=status]')).to_contain_text('0 доступно');tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   expect(tc.locator('.tc-ready [role=status]')).to_contain_text(str(f['draft']['count'])+' доступно');expect(start).to_be_enabled();p.screenshot(path=str(OUT/f'{w}-{game}-{f["draft"]["topics"]}-restored.png'),full_page=True);start.click();expect(tc).to_have_count(0)
   if game=='alias':
    btn(p,'Начать').click();expect(p.locator('.pg-stage h2')).to_have_text(f['target'])
    for word in f['selected'][0]['forbidden']:expect(p.get_by_text(word,exact=True)).to_be_visible()
   elif game=='phone':
    for i in range(3):
     assert not p.get_by_text(f['target'],exact=True).count();btn(p,'Мне можно смотреть').click()
     if i==0:expect(p.get_by_role('heading',name=f['target'],exact=True)).to_be_visible();p.screenshot(path=str(OUT/f'{w}-{game}-actual.png'),full_page=True)
     btn(p,'Запомнил — скрыть').click();assert not p.get_by_text(f['target'],exact=True).count();p.get_by_role('textbox',name='Твоя версия').fill('Версия игрока '+str(i+1));btn(p,'Скрыть и передать').click()
    expect(p.get_by_role('heading',name='Что осталось от оригинала?')).to_be_visible();expect(p.locator('.tg-chain-compare')).to_contain_text(f['target'])
   elif game=='imposter':
    words=f['selected'][0]['pair'];seen=[]
    for i in range(3):
     assert not any(p.get_by_text(q,exact=True).count() for q in words);btn(p,'Мне можно смотреть').click();word=p.locator('.tg-stage h2').inner_text();assert word in words;seen.append(word);p.screenshot(path=str(OUT/f'{w}-{game}-{i}-role.png'),full_page=True);btn(p,'Запомнил — скрыть').click()
    assert sorted([seen.count(q) for q in words])==[1,2],seen;assert not any(p.get_by_text(q,exact=True).count() for q in words)
   else:
    # Secret role dealt privately to each of three seats; spy does not see location.
    loc=f['selected'][0]['prompt'];honest=0;spies=0
    for i in range(3):
     assert not p.get_by_text(loc,exact=True).count();p.get_by_role('button',name='Показать мою роль',exact=False).click()
     if p.get_by_text(loc,exact=True).count():honest+=1
     else:spies+=1
     p.screenshot(path=str(OUT/f'{w}-{game}-{i}-role.png'),full_page=True);p.get_by_role('button',name='Скрыть карточку',exact=False).click()
    assert honest==2 and spies==1,(honest,spies)
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;p.screenshot(path=str(OUT/f'{w}-{game}-{f["draft"]["topics"]}-result.png'),full_page=True);print(w,game,f['draft']['topics'],'restored exact eligible round PASS',flush=True);p.close()
 b.close()
