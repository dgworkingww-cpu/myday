import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']).resolve();OUT.mkdir(parents=True,exist_ok=True);W=int(os.environ.get('QA_WIDTH','390'));MOTION=os.getenv('QA_MOTION','reduce');N=int(os.getenv('QA_PLAYERS','3'));URL='https://tusnya.test/myday/next/tusnya.html'
GAMES=os.getenv('QA_GAMES','flag,sync,identity,spy,charades,who,truth,five,alias,never,lie,auction,court,caption,ranking,story').split(',');ONLINE={'flag','sync','who','spy','imposter'};START={'spy':'Раздать роли','who':'Первый вопрос','truth':'Начать','never':'Начать'}
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def within(el):return el.evaluate('(e)=>{const b=e.getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight+1&&b.width>=44&&b.height>=44}')
expect.set_options(timeout=30000)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=1']);report=[]
 for g in GAMES:
  p=b.new_page(viewport={'width':W,'height':845},has_touch=True,is_mobile=True,reduced_motion=MOTION);p.set_default_timeout(30000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'));p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};Math.random=()=>.3781;localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(Array.from({length:'+str(N)+'},(_,i)=>"Участник длинное имя "+(i+1))));');errs=[];p.on('pageerror',lambda e:errs.append(str(e)));btn=lambda t:p.get_by_role('button',name=t,exact=True)
  p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{g}"]').click()
  if g in ONLINE:p.get_by_text('На одном телефоне',exact=True).click()
  jump=btn('К запуску');expect(jump).to_be_visible();p.evaluate('window.scrollTo(0,0)');assert within(jump),(W,g,jump.bounding_box());start=btn(START.get(g,'Играть'));expect(start).to_be_visible();assert start.is_enabled();before=start.bounding_box();names=p.locator('.tusnya-game-screen input:not([type=checkbox]),.tusnya-game-screen textarea').evaluate_all('(xs)=>xs.map(x=>x.value)');moods=p.locator('.tusnya-game-screen [aria-pressed=true]').evaluate_all('(xs)=>xs.map(x=>x.textContent)');p.screenshot(path=str(OUT/f'{W}-{MOTION}-{N}-{g}-top.png'))
  # Keyboard activation focuses real enabled button without auto-start; on reduced motion this is instant.
  if MOTION=='no-preference':jump.focus();jump.press('Enter')
  else:jump.click()
  p.wait_for_function("()=>{const t=document.querySelector('[data-setup-start]');const b=t?.getBoundingClientRect();return b&&b.top>=0&&b.bottom<=innerHeight+1}");expect(start).to_be_focused();assert within(start),start.bounding_box();assert p.locator('.tusnya-game-screen input:not([type=checkbox]),.tusnya-game-screen textarea').evaluate_all('(xs)=>xs.map(x=>x.value)')==names;assert p.locator('.tusnya-game-screen [aria-pressed=true]').evaluate_all('(xs)=>xs.map(x=>x.textContent)')==moods;assert jump.count()==1;p.screenshot(path=str(OUT/f'{W}-{MOTION}-{N}-{g}-jump.png'))
  # Return to the top without any overlay; settings still editable.
  p.evaluate('window.scrollTo({top:0,behavior:"instant"})');assert within(jump);assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');
  if g in ('charades','alias'):
   summary=p.locator('.company-teams summary');
   if p.locator('.company-teams').get_attribute('open') is None:summary.click()
   removes=p.locator('.company-name button:visible');assert removes.count()>0;assert removes.evaluate_all('(xs)=>xs.every(e=>{const b=e.getBoundingClientRect();return b.width>=44&&b.height>=44})')
  if g=='caption':
   p.locator('[data-caption-mood=spicy]').click();assert start.is_disabled();p.evaluate('window.scrollTo({top:0,behavior:"instant"})');jump.click();p.wait_for_function("()=>{const t=document.querySelector('[data-setup-start]');const b=t?.getBoundingClientRect();return b&&b.top>=0&&b.bottom<=innerHeight+1}");assert start.is_disabled();assert not p.locator('.caption-consent input').first.is_checked();p.locator('.caption-consent input').first.check();assert start.is_enabled();p.locator('[data-caption-mood=party]').click()
  if g in ('flag','sync','identity'):
   p.get_by_role('button',name='Свои темы',exact=True).click();assert jump.count()==0;p.get_by_role('button',name='Готовые режимы',exact=True).click();expect(jump).to_be_visible()
  if g in ('who','auction'):
   p.get_by_role('button',name='Конструктор тем · пилот',exact=True).click();assert jump.count()==0;p.get_by_role('button',name='Вернуться к обычной колоде',exact=True).click();expect(jump).to_be_visible()
  start.click();expect(jump).to_have_count(0);assert not errs,errs;report.append({'game':g,'width':W,'motion':MOTION,'players':N,'startBefore':before,'jumpRect':jump.bounding_box() if jump.count() else None});print(W,MOTION,N,g,'PASS real launch target focus, no auto-start, top return, actual gameplay',flush=True);p.close();(OUT/f'jump-{W}-{MOTION}-{N}.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
 b.close()
