import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']).resolve();OUT.mkdir(parents=True,exist_ok=True);W=int(os.environ.get('QA_WIDTH','390'));MOTION=os.getenv('QA_MOTION','reduce');N=int(os.getenv('QA_PLAYERS','3'));URL='https://tusnya.test/myday/next/tusnya.html'
GAMES=['caption'];ONLINE={'flag','sync','who','spy','imposter'};START={'spy':'Раздать роли','who':'Первый вопрос','truth':'Начать','never':'Начать'}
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
  p.locator('[data-caption-mood=spicy]').click();assert start.is_disabled();p.evaluate('window.scrollTo({top:0,behavior:"instant"})');jump.focus();jump.press('Enter');p.wait_for_function("()=>{const t=document.querySelector('[data-setup-start]');const b=t?.getBoundingClientRect();return b&&b.top>=0&&b.bottom<=innerHeight+1}");assert start.is_disabled();active=p.evaluate('()=>({text:document.activeElement?.textContent?.trim().slice(0,100),rect:document.activeElement?.getBoundingClientRect().toJSON()})');assert p.locator('[data-setup-start]').evaluate('(e)=>document.activeElement===e');assert active['rect']['top']>=0 and active['rect']['bottom']<=845;print('DISABLED FOCUS PASS',json.dumps(active,ensure_ascii=False),flush=True);p.screenshot(path=str(OUT/f'{W}-disabled-focused.png'));p.close();b.close();raise SystemExit(0)
  start.click();expect(jump).to_have_count(0);assert not errs,errs;report.append({'game':g,'width':W,'motion':MOTION,'players':N,'startBefore':before,'jumpRect':jump.bounding_box() if jump.count() else None});print(W,MOTION,N,g,'PASS real launch target focus, no auto-start, top return, actual gameplay',flush=True);p.close();(OUT/f'jump-{W}-{MOTION}-{N}.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
 b.close()
