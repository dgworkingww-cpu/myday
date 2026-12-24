"""Local built-app regression for actual batch06 candidate payloads, no server."""
import json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
DIST=Path(os.environ.get("TUSNYA_DIST",str(ROOT/"frontend-next/dist")))
js="""import {LOCAL_TOPIC_V16 as c} from './frontend-next/src/games/local-topic-v16.ts';import {TOPICS} from './frontend-next/src/games/topics-v15/party-topic-engine.ts';let out={};for(const g of ['spy','imposter','identity','alias','phone','wrong','lie','court','caption','ranking','story','auction']){let a=c.filter(x=>x.game===g),b=a.filter(x=>x.id.startsWith('b06-')&&!x.adult&&x.intensity<=3),id=b[0].topics[0];out[g]={topic:TOPICS[id],old:a.filter(x=>!x.id.startsWith('b06-')).map(x=>x.id),cards:b,filtered:b.filter(x=>x.topics.includes(id))}}console.log(JSON.stringify(out));"""
data=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',js],cwd=ROOT))
url='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST.resolve() in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'), args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [int(x) for x in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for game in os.environ.get('TEST_GAMES',','.join(data)).split(','):
   entry=data[game];p=b.new_page(viewport={'width':width,'height':844},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock", initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};localStorage.setItem('+json.dumps('tusnya:topics:v1:'+game+':history:user:345')+','+json.dumps(json.dumps(entry['old']))+');')
   errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
   p.goto(url,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game='+game+']').click(timeout=30000)
   def btn(name):return p.get_by_role('button',name=name,exact=True)
   if game in ('spy','imposter'):p.get_by_text('На одном телефоне',exact=True).click()
   if game in ('imposter','phone','wrong'):btn('Продолжить').click()
   btn('Свои темы' if game=='identity' else 'Конструктор тем · пилот').click()
   if game not in ('lie','identity','wrong'):
    p.locator('.tc-topics summary').filter(has_text=entry['topic']['group']).click()
    btn('Добавить '+entry['topic']['label']).click()
    p.locator('.tc-ready select').select_option('1');expected=entry['filtered']
   else:
    # default equal multiple of roster count. Old cards are all in history so no fallback.
    expected=entry['cards']
   btn('Начать с моими темами').wait_for(state='visible'); assert btn('Начать с моими темами').is_enabled(),game
   btn('Начать с моими темами').click()
   if game=='lie':
    btn('Готов писать').click();shown=p.locator('.pg-idea').inner_text()
   elif game=='spy':
    btn('Показать мою роль').click()
    if 'Ты шпион' in p.locator('.pg-stage h2').inner_text():
     btn('Скрыть карточку и передать').click();btn('Показать мою роль').click()
    shown=p.locator('.pg-stage h2').inner_text()
   elif game=='alias':
    btn('Начать').click();shown=p.locator('.pg-stage h2').inner_text()
   elif game=='identity':
    btn('Остальные готовы посмотреть').click();shown=p.locator('.fg-stage h2').inner_text()
   elif game in ('imposter','phone'):
    btn('Мне можно смотреть').click();shown=p.locator('.tg-stage h2').inner_text()
   elif game=='wrong':
    p.get_by_role('button',name='Начать блиц').click();btn('Старт').click();shown=p.locator('.tg-stage h2').inner_text();p.get_by_text('Верный ответ для судьи',exact=True).click()
   else:
    if game in ('caption','ranking','story'):btn('Телефон у меня').click()
    shown=p.locator('.np-card h2').inner_text()
   matches=[c for c in expected if (shown in c['pair'] if game=='imposter' else c['prompt'] in shown)];assert matches,(game,shown)
   if game=='alias':
    for word in matches[0]['forbidden']:assert p.get_by_text(word,exact=True).is_visible()
   if game=='wrong':assert p.get_by_text(matches[0]['answer'],exact=True).is_visible()
   if game=='spy':assert any(r in p.locator('.pg-stage').inner_text() for r in matches[0]['roles'])
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   assert not errs,errs
   seen=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:topics:v1:'+g+':history:user:345')||'[]')",game)
   assert any(c['id'] in seen for c in matches),(game,seen)
   print(width,game,'BATCH06 PASS',matches[0]['id'],flush=True)
   p.close()
 b.close()
