import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';rows=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v55-o-ordinary-browser-fixture.mjs'))]))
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
  for i,f in enumerate(rows):
   if os.environ.get("ONLY_GAME") and f["game"]!=os.environ["ONLY_GAME"]:continue
   game=f['game'];tile='truth' if game in ('dare','truth') else game;p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(12000);p.route('**/*',route);key='tusnya:quick-seen:v1:'+game+':user:345'
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};Math.random=()=>.99999;localStorage.setItem("tusnya:company:v1:user:345",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3","Игрок 4"]));localStorage.setItem('+json.dumps(key)+','+json.dumps(json.dumps(f['history'],ensure_ascii=False))+');'+('localStorage.setItem("tusnya:quick-rating:v1:wrong:user:345",'+json.dumps(json.dumps(f['ratings']))+');' if game=='wrong' else ''))
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{tile}"]').click()
   local=p.locator('.tusnya-mode-button[data-mode="local"]')
   if local.count():local.click()
   mood=p.locator('.tusnya-mood-card[data-mood="'+f['mood']+'"]');mood.click()
   if f['adult']:
    assert mood.get_attribute('aria-pressed')=='false';expect(p.get_by_role('group',name='Подтверждение режима 18+')).to_be_visible();btn(p,'Не сейчас').click();assert mood.get_attribute('aria-pressed')=='false';assert not p.get_by_text(f['target'],exact=True).count();mood.click();btn(p,'Да, выбираем 18+').click();assert mood.get_attribute('aria-pressed')=='true'
   if game in ('phone','sync') and btn(p,'Продолжить').count():btn(p,'Продолжить').click()
   if game=='wrong':
    btn(p,'Продолжить').click()
    expect(p.get_by_role('textbox',name='Имя игрока 1')).to_be_visible()
    if btn(p,'Удалить игрока 4').count():btn(p,'Удалить игрока 4').click()
    expect(p.get_by_role('textbox',name='Имя игрока 4')).to_have_count(0)
   btn(p,'Начать' if game in ('dare','truth','never') else 'Играть').click()
   if game=='five':btn(p,'Старт').click()
   elif game=='alias':btn(p,'Начать').click()
   elif game=='charades':btn(p,'Начать показ').click()
   elif game=='dare':btn(p,'Действие').click()
   elif game=='truth':btn(p,'Правда').click()
   elif game=='lie':btn(p,'Готов писать').click();btn(p,'💡 Подкинь идею').click()
   elif game=='phone':btn(p,'По памяти').click();btn(p,'Мне можно смотреть').click()
   elif game=='story':btn(p,'Телефон у меня').click()
   elif game=='ranking':btn(p,'Телефон у меня').click()
   elif game=='wrong':btn(p,'Начать блиц').click();btn(p,'Старт').click()
   expect(p.get_by_text(f['target'],exact=True) if game!='never' else p.get_by_role('heading').filter(has_text=f['target'])).to_be_visible();assert f['old']==f['target'] or not p.get_by_text(f['old'],exact=True).count()
   if game=='sync':
    btn(p,'Голосовать').click();btn(p,'Мне можно смотреть').click()
    for choice in f['choices']:expect(p.get_by_text(choice,exact=True)).to_be_visible()
    assert not p.get_by_text('Селфи на память',exact=True).count()
   if game=='alias':
    for word in f['forbidden']:expect(p.get_by_text(word,exact=True)).to_be_visible()
   if game=='wrong':
    detail=p.locator('.tg-judge details');expect(detail.locator('p')).not_to_be_visible();detail.locator('summary').click();expect(detail.locator('p')).to_have_text(f['word']);detail.locator('summary').click();expect(detail.locator('p')).not_to_be_visible()
   if game=='dare':expect(p.get_by_role('button',name='Пропустить',exact=False)).to_be_visible()
   p.wait_for_function('(x)=>JSON.parse(localStorage.getItem(x.key)||"[]").includes(x.target)',arg={'key':key,'target':f['newKey']});saved=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key);assert f['oldKey'] in saved and f['newKey'] in saved
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors;p.screenshot(path=str(OUT/f'{w}-{game}-{i}.png'),full_page=True);p.close();print(w,game,'exact updated prompt, explicit adult confirmation where relevant, history and privacy PASS',flush=True)
 b.close()
