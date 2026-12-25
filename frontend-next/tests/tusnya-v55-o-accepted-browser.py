"""Actual compiled K exact 3 local selected constructor cards, mobile 320/390."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';fixtures=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('v55-o-accepted-browser-fixture.mjs'))]))
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def btn(p,s):return p.get_by_role('button',name=s,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [int(x) for x in os.getenv('QA_WIDTHS','320,390').split(',')]:
  for f in fixtures:
   game=f['game'];
   if os.getenv('ONLY_GAME') and game!=os.getenv('ONLY_GAME'):continue
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12050);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   preset=[{'title':'Точная проверка','draft':f['draft']}]
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':history:user:123",'+json.dumps(json.dumps(f['history']))+');localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{("truth" if game=="dare" else game)}"]').click()
   local=p.locator('.tusnya-mode-button[data-mode="local"]')
   if local.count():local.click()
   if game in ('wrong','phone','imposter'):btn(p,'Продолжить').click()
   btn(p,'Свои темы' if game in ('sync','flag','identity') else 'Конструктор тем · пилот').click()
   if game=='dare':btn(p,'Действие').click()
   tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);btn(tc,'Точная проверка').click()
   status=tc.locator('.tc-ready [role=status]');start=btn(tc,'Начать с моими темами')
   if f['draft']['audience']=='adult':
    expect(start).to_be_disabled();expect(status).to_contain_text('0 доступно');assert not p.get_by_text(f['target'],exact=True).count()
    tc.get_by_label('Все совершеннолетние и согласны на 18+').check()
   expect(status).to_contain_text(str(f['draft']['count'])+' доступно');expect(start).to_be_enabled()
   p.screenshot(path=str(OUT/f'{w}-{f["id"]}-preview.png'),full_page=True);start.click();expect(tc).to_have_count(0)
   if game=='alias':btn(p,'Начать').click();expect(p.locator('.pg-alias-card')).to_contain_text(f['target']);assert all(x in p.locator('.pg-alias-card').inner_text() for x in f['forbidden'])
   elif game=='charades':p.get_by_role('button',name='Начать показ',exact=False).click()
   elif game=='dare':btn(p,'Действие').click()
   elif game=='truth':btn(p,'Правда').click()
   elif game in ('ranking','story'):btn(p,'Телефон у меня').click()
   elif game=='sync':
    expect(p.get_by_text(f['target'],exact=True)).to_be_visible();btn(p,'Голосовать').click();btn(p,'Мне можно смотреть').click()
    for q in f['selectedCards'][0]['choices']:expect(p.get_by_text(q,exact=True)).to_be_visible()
    p.locator('.fg-choice').first.click()
    for _ in range(2):
     btn(p,'Мне можно смотреть').click();p.locator('.fg-choice').first.click()
    expect(p.get_by_role('heading',name='Все на одной волне!')).to_be_visible();p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
   elif game=='spy':
    seen=0
    for i in range(3):
     assert not p.get_by_text(f['target'],exact=True).count();btn(p,'Показать мою роль').click();word=p.locator('.pg-secret h2').inner_text()
     if word!='Ты шпион':
      assert word==f['target'];seen+=1;p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
     p.get_by_role('button',name='Скрыть карточку',exact=False).click()
    assert seen==2
   elif game=='identity':
    seen=[]
    for i in range(3):
     btn(p,'Остальные готовы посмотреть').click();word=p.locator('.tg-stage h2').inner_text();assert word in f['selected'] and word not in seen;seen.append(word)
     if word==f['target']:p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
     btn(p,'Скрыть слово и начать').click();assert not p.get_by_text(word,exact=True).count();btn(p,'Угадал!').click();btn(p,'Следующий игрок' if i<2 else 'Финальные итоги').click()
    assert set(seen)==set(f['selected'])
   elif game=='lie':
    seen=[]
    for i in range(3):
     btn(p,'Готов писать').click();word=p.locator('.pg-idea [role=status]').inner_text().removeprefix('Твоя тема:').strip();assert word in f['selected'] and word not in seen;seen.append(word)
     if word==f['target']:p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
     for j in range(1,4):p.get_by_role('textbox',name='Утверждение '+str(j)).fill('Тест '+str(i)+'-'+str(j))
     p.get_by_role('button',name='Отметить ложью',exact=True).nth(2).click();btn(p,'Скрыть ответ').click();assert not p.get_by_text(word,exact=True).count();btn(p,'К голосованию').click()
     for j in range(2):btn(p,'Мне можно смотреть').click();p.locator('.pg-votes button').first.click()
     btn(p,'Следующий раунд').click()
    assert set(seen)==set(f['selected'])
   elif game=='five':
    seen=[]
    for turn in range(3):
     p.get_by_role('button',name='Старт',exact=False).click()
     q=p.locator('.pg-stage h2').inner_text();assert q in f['selected'] and q not in seen;seen.append(q)
     if q==f['target']:p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
     p.get_by_role('button',name='Все три названы',exact=False).click()
    assert set(seen)==set(f['selected']);expect(p.get_by_role('heading',name='Финальное табло')).to_be_visible()
   elif game=='imposter':
    words=f['selectedCards'][0]['pair'];seen=[]
    for i in range(3):
     assert not any(p.get_by_text(q,exact=True).count() for q in words);btn(p,'Мне можно смотреть').click();word=p.locator('.tg-stage h2').inner_text();assert word in words;seen.append(word);p.screenshot(path=str(OUT/f'{w}-{f["id"]}-role{i}.png'),full_page=True);btn(p,'Запомнил — скрыть').click()
    assert sorted([seen.count(q) for q in words])==[1,2],seen;assert not any(p.get_by_text(q,exact=True).count() for q in words)
   elif game=='phone':
    for i in range(3):
     assert not p.get_by_text(f['target'],exact=True).count();btn(p,'Мне можно смотреть').click()
     if i==0:
      expect(p.get_by_role('heading',name=f['target'],exact=True)).to_be_visible();p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
     btn(p,'Запомнил — скрыть').click();assert not p.get_by_text(f['target'],exact=True).count();p.get_by_role('textbox',name='Твоя версия').fill('Версия игрока '+str(i+1));btn(p,'Скрыть и передать').click()
    expect(p.get_by_role('heading',name='Что осталось от оригинала?')).to_be_visible();expect(p.locator('.tg-chain-compare')).to_contain_text(f['target'])
   elif game=='wrong':
    p.get_by_role('button',name='Начать блиц',exact=False).click();ids=[]
    for i in range(3):
     btn(p,'Старт').click();q=p.locator('.tg-stage h2').inner_text();r=next(x for x in f['selectedCards'] if x['prompt']==q);assert r['id'] not in ids;ids.append(r['id']);detail=p.locator('.tg-judge details');expect(detail.locator('p')).not_to_be_visible();detail.locator('summary').click();expect(detail.locator('p')).to_have_text(r['answer'])
     if r['id']==f['id']:p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
     btn(p,'Неправильно! +1').click();btn(p,'Передать ход' if i<2 else 'Финальные результаты').click()
    assert f['id'] in ids;expect(p.get_by_role('heading',name='Кто мастер неправильных ответов?')).to_be_visible()
   elif game=='never':
    expect(p.locator('.pg-stage h2')).to_contain_text(f['target'].removeprefix('Я никогда не '))
    p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
    btn(p,'Тайное голосование').click()
    for _ in range(3):btn(p,'Мне можно смотреть').click();btn(p,'Не хочу отвечать').click()
    expect(p.get_by_role('heading',name='0 из 0 ответивших')).to_be_visible()
   if game not in ('five','never','phone','wrong','imposter','spy','identity','lie','sync'):
    expect(p.locator('.tusnya-game-screen')).to_contain_text(f['target']);p.screenshot(path=str(OUT/f'{w}-{f["id"]}-actual.png'),full_page=True)
   seen=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:topics:v1:'+g+':history:user:123')||'[]')",game);assert f['id'] in seen,(game,seen)
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors
   print(w,game,f['id'],f['poolSize'],'exact actual prompt/consent/history PASS',flush=True);p.close()
 b.close()
