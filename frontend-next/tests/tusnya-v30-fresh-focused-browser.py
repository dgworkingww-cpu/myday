import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ['DIST']).resolve();MODE=os.environ.get('MODE','after');OUT=Path(os.environ.get('SCREEN_DIR','/tmp/tusnya-v30-ux-screens'));OUT.mkdir(parents=True,exist_ok=True);URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def overlap(p):
 return p.evaluate('''() => {let a=document.querySelector('.fg-start button'),r=a.getBoundingClientRect();return [...document.querySelectorAll('.fg-root button,.fg-root input,.fg-root summary')].filter(e=>e!==a&&!e.closest('.fg-start')&&e.getBoundingClientRect().width>0&&!e.closest('details:not([open]) > :not(summary)')).map(e=>{let b=e.getBoundingClientRect(),x=Math.min(r.right,b.right)-Math.max(r.left,b.left),y=Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top);return {text:e.innerText||e.getAttribute('aria-label')||e.value,x,y}}).filter(v=>v.x>2&&v.y>2)}''')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w in [320,390,430]:
  p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce' if w==320 else 'no-preference')
  p.set_default_timeout(25000);p.route('**/*',route);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345,first_name:"Тест"}},ready(){},expand(){}}};')
  for g in ['flag','sync','identity']:
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{g}"]').click()
   local=p.locator('[data-mode=local]')
   if local.count() and local.first.is_visible():local.first.click()
   a=p.locator('.tusnya-mood-card[data-mood=party]');a.first.click()
   for i,e in enumerate(p.locator('input[aria-label^="Игрок "],.tg-name input').all()[:3]):
    if e.is_visible() and e.is_editable():e.fill(['АлександрОченьДлинный','ЕкатеринаСуперДлинная','ВладимирДлинноименный'][i])
   o=overlap(p);pos=p.locator('.fg-start').evaluate('x=>getComputedStyle(x).position')
   p.screenshot(path=str(OUT/f'fresh-{MODE}-{w}-{g}-setup.png'),full_page=False);assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   print(w,g,MODE,pos,len(o),json.dumps(o,ensure_ascii=False),flush=True)
   if MODE=='after':
    assert pos=='static' and not o
    # mood selector remains touchable before CTA, game start works; gameplay code untouched
    p.locator('.tusnya-mood-card[data-mood=memes]').first.click()
    p.get_by_role('button',name='Играть',exact=True).click()
    head=p.locator('.fg-stage h2').first;head.wait_for();p.screenshot(path=str(OUT/f'fresh-{MODE}-{w}-{g}-play.png'),full_page=False)
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  assert not errs,errs;p.close()
 b.close()
