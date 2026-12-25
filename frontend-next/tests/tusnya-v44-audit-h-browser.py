"""Actual compiled local strict H Who/Phone/Lie 320/390, 3-player complete Lie, exact history and consent."""
import os,json,re,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';fixtures=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v44-audit-h-browser-fixture.mjs'))]))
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
   preset=[{'title':'Точная проверка','draft':{'topics':[f['topic']] if f['topic'] else [],'exclude':[],'weights':{},'match':'any','mode':'selected' if f['topic'] else 'random','intensity':f['intensity'],'exactIntensity':False,'audience':f['audience'],'count':f['count']}}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':history:user:123",'+json.dumps(json.dumps(f['history']))+');localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   if game in ('who','phone'):
    localmode=p.locator('.tusnya-mode-button[data-mode="local"]')
    if localmode.count():localmode.click()
   if game=='phone':btn(p,'Продолжить').click()
   btn(p,'Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Точная проверка').click()
   status=tc.locator('.tc-ready [role=status]');start=btn(tc,'Начать с моими темами')
   if f['audience']=='adult':
    expect(start).to_be_disabled();expect(status).to_contain_text('0 доступно')
    assert not p.get_by_text(f['target'],exact=True).count()
    p.screenshot(path=str(OUT/f'{w}-{game}-{f["topic"]}-consent.png'),full_page=True)
    tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   expect(status).to_contain_text(str(f['count'])+' доступно');expect(start).to_be_enabled();p.screenshot(path=str(OUT/f'{w}-{game}-{f["topic"]}-preview.png'),full_page=True)
   start.click();expect(tc).to_have_count(0)
   if game=='charades':p.get_by_role('button',name='Начать показ',exact=False).click()
   body=p.locator('.tusnya-game-screen')
   if game=='lie':
    seen=[]
    for i in range(3):
     btn(p,'Готов писать').click();prompt=p.locator('.pg-idea [role=status]').inner_text().removeprefix('Твоя тема:').strip()
     assert prompt in f['selected'] and prompt not in seen;seen.append(prompt)
     assert not any(x in prompt for x in f.get('adultPrompts',[]))
     if prompt==f.get('target'):p.screenshot(path=str(OUT/f'{w}-{game}-{f["topic"]}-actual.png'),full_page=True)
     # Synthetic test statements only, no personal disclosure.
     for j in range(1,4):p.get_by_role('textbox',name='Утверждение '+str(j)).fill('Тестовый ответ '+str(i+1)+'-'+str(j))
     p.get_by_role('button',name='Отметить ложью',exact=True).nth(2).click();btn(p,'Скрыть ответ').click()
     assert not p.get_by_text(prompt,exact=True).count();btn(p,'К голосованию').click()
     for j in range(2):btn(p,'Мне можно смотреть').click();p.locator('.pg-votes button').first.click()
     expect(p.get_by_role('heading',name='Ложь раскрыта!')).to_be_visible();btn(p,'Следующий раунд').click()
    assert set(seen)==set(f['selected']);expect(p.get_by_role('heading',name='Мастера блефа')).to_be_visible()
   elif game=='phone':
    for i in range(3):
     assert not p.get_by_text(f['target'],exact=True).count();btn(p,'Мне можно смотреть').click()
     if i==0:
      expect(p.get_by_role('heading',name=f['target'],exact=True)).to_be_visible();p.screenshot(path=str(OUT/f'{w}-{game}-{f["topic"]}-actual.png'),full_page=True)
     btn(p,'Запомнил — скрыть').click();assert not p.get_by_text(f['target'],exact=True).count();p.get_by_role('textbox',name='Твоя версия').fill('Версия игрока '+str(i+1));btn(p,'Скрыть и передать').click()
    expect(p.get_by_role('heading',name='Что осталось от оригинала?')).to_be_visible();expect(p.locator('.tg-chain-compare')).to_contain_text(f['target'])
   else:
    expect(body).to_contain_text(f['target']);assert f['target'] in body.inner_text();p.screenshot(path=str(OUT/f'{w}-{game}-{f["topic"]}-actual.png'),full_page=True)
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;print(w,game,f['topic'],f['poolSize'],'actual full strict pool, history-limited scenario / exact new content PASS',flush=True);p.close()
 b.close()
