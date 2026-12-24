import os,json,time
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ.get('SCREEN_DIR','/tmp/tusnya-v30-motion-screens'));OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';MODE=os.environ.get('MODE','after')
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def btn(p,t):return p.get_by_role('button',name=t,exact=True)
def box(p,s):return p.locator(s).first.bounding_box()
def assert_geometry(p):
 r=p.evaluate('''()=>{const doc=document.documentElement;const active=[...document.querySelectorAll('button:not([disabled]),summary,input:not([disabled])')].filter(e=>{let b=e.getBoundingClientRect();return b.width&&b.height&&b.top>=0&&b.bottom<=innerHeight&&getComputedStyle(e).visibility!=='hidden'&&!e.closest('dialog:not([open])')});return {overflow:doc.scrollWidth-innerWidth,small:active.filter(e=>{let b=e.getBoundingClientRect();return b.width<43.9||b.height<43.9}).map(e=>[e.innerText,e.className]),flight:document.querySelectorAll('.tusnya-art-flight').length}}''')
 assert r['overflow']<=1,r
 return r
def prepare_tile(p,g):
 t=p.locator(f'.tusnya-game-tile[data-game="{g}"]');t.scroll_into_view_if_needed();t.locator('.tusnya-tile-cover').evaluate('(x)=>x.scrollIntoView({block:"center",behavior:"instant"})');p.wait_for_timeout(330);p.wait_for_function('''(g)=>{const x=[...document.querySelectorAll('.tusnya-game-tile')].find(t=>t.dataset.game===g)?.querySelector('.tusnya-tile-cover img');return x?.complete&&x.naturalWidth>0}''',arg=g)
 return t
def get_flight(p):return p.evaluate('''()=>{let img=document.querySelector('.tusnya-art-flight>img'),a=img?.getAnimations()[0];return a?{time:a.currentTime,state:a.playState,duration:a.effect.getTiming().duration,src:img.src}:null}''')
def pin(p,t):return p.evaluate('''(t)=>{let a=document.querySelector('.tusnya-art-flight>img')?.getAnimations()[0];if(!a)return false;a.pause();a.currentTime=t;return true}''',t)
def click_and_pin(p,t):
 # actual pointer input followed by DOM animation observation; pause only for visual evidence.
 b=t.bounding_box();p.mouse.click(b['x']+b['width']/2,b['y']+min(55,b['height']/2))
 return pin(p,40)
def mock(p):
 p.route('**/*',route);p.add_init_script('window.__haptics=[];window.__anim=[];window.__flights=[];new MutationObserver(rs=>{for(const r of rs){for(const x of r.addedNodes)if(x.nodeType===1&&x.matches?.(".tusnya-art-flight"))window.__flights.push({type:"start",time:performance.now()});for(const x of r.removedNodes)if(x.nodeType===1&&x.matches?.(".tusnya-art-flight"))window.__flights.push({type:"end",time:performance.now()});}}).observe(document,{subtree:true,childList:true});window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){},HapticFeedback:{impactOccurred(s){window.__haptics.push("impact:"+s)},selectionChanged(){window.__haptics.push("selection")}}}};document.addEventListener("animationstart",e=>window.__anim.push({name:e.animationName,cls:e.target.className,time:performance.now()}),true);')
def frames(p,w,direction):
 for t in (0,115,265):
  assert pin(p,t),direction
  p.screenshot(path=str(OUT/f'{w}-{direction}-{t:03}.png'))
def run(p,w,reduced):
 errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.goto(URL,wait_until='domcontentloaded');t=prepare_tile(p,'truth')
 old=t.bounding_box();assert old['width']>=44
 if MODE=='before':
  t.click();expect(p.locator('.pg-root')).to_be_visible();paused=p.evaluate('()=>{let a=document.querySelector(".tusnya-game-screen")?.getAnimations()[0];if(!a)return false;a.pause();a.currentTime=115;return true}');p.screenshot(path=str(OUT/f'{w}-baseline-route.png'));return {'baseline':True,'pausedAt115':paused,'geometry':assert_geometry(p),'errors':errs}
 # Press via pointer and keep it briefly: hit box doesn't scale.
 r=t.bounding_box();p.mouse.move(r['x']+r['width']/2,r['y']+55);p.mouse.down();p.wait_for_timeout(80);pressed=t.bounding_box();assert abs(pressed['width']-old['width'])<.8 and abs(pressed['height']-old['height'])<.8,(old,pressed);p.mouse.up()
 expect(p.locator('.pg-root')).to_be_visible()
 flight=get_flight(p)
 if reduced:
  assert flight is None and p.locator('.tusnya-art-flight').count()==0 and not p.evaluate('window.__flights.length')
  p.locator('.pg-header button[aria-label="Назад"]').click();expect(p.locator('.tusnya-home')).to_be_visible();p.locator('.tusnya-game-tile[data-game="truth"]').click();expect(p.locator('.pg-root')).to_be_visible();assert p.locator('.tusnya-art-flight').count()==0
 else:
  assert p.evaluate('window.__flights.some(x=>x.type==="start")'),('no flight started',p.locator('.pg-cover img').count(),p.locator('.pg-cover img').get_attribute('src'))
  if w==390 and os.environ.get('CAPTURE_FRAMES')=='1':frames(p,w,'open');p.evaluate('document.querySelector(".tusnya-art-flight img").getAnimations()[0].play()')
  # Overlay never blocks actual back control, even while artwork moving.
  back=p.locator('.pg-header button[aria-label="Назад"]');b=back.bounding_box();assert p.evaluate('([x,y])=>!!document.elementFromPoint(x,y)?.closest(".pg-header button")',[b['x']+b['width']/2,b['y']+b['height']/2])
  # Immediate back while animation exists; old flight cancels and reverse is independent.
  back.click(force=True);expect(p.locator('.tusnya-home')).to_be_visible()
  if w==390 and os.environ.get('CAPTURE_FRAMES')=='1' and get_flight(p):frames(p,w,'return');p.evaluate('document.querySelector(".tusnya-art-flight img").getAnimations()[0].play()')
  expect(p.locator('.tusnya-art-flight')).to_have_count(0,timeout=1000);expect(p.locator('[data-tusnya-art-moving]')).to_have_count(0,timeout=1000)
  again=p.locator('.tusnya-game-tile[data-game="truth"]');assert again.evaluate('x=>document.activeElement===x')
  assert abs(again.bounding_box()['y']-max(12,min(845-100,old['y'])))<3,(old,again.bounding_box())
  # Rapid reopening and preference switch while in flight cancels without stale layer.
  again.click();expect(p.locator('.pg-root')).to_be_visible()
  p.emulate_media(reduced_motion='reduce');assert p.evaluate('()=>[...document.querySelectorAll(".tusnya-art-flight")].every(e=>getComputedStyle(e).display==="none")');expect(p.locator('.tusnya-art-flight')).to_have_count(0,timeout=1000);expect(p.locator('[data-tusnya-art-moving]')).to_have_count(0,timeout=1000)
  p.emulate_media(reduced_motion='no-preference')
 # Test real mood haptics only when changed; same click no duplicate, adult dialog pending not haptic.
 mood=p.locator('.tusnya-mood-card[data-mood="memes"]');mood.click();n=p.evaluate('window.__haptics.filter(x=>x==="selection").length');mood.click();assert p.evaluate('window.__haptics.filter(x=>x==="selection").length')==n
 p.locator('.tusnya-mood-card[data-mood="spicy"]').click();assert p.evaluate('window.__haptics.filter(x=>x==="selection").length')==n;btn(p,'Не сейчас').click()
 btn(p,'Начать').click();btn(p,'Правда').click();assert p.locator('.pg-truth-card h2').is_visible();before=p.locator('.pg-truth-card h2').inner_text();btn(p,'Ответил').click();btn(p,'Действие').click();assert p.locator('.pg-truth-card h2').inner_text()!=before;assert_geometry(p)
 # Fresh route: ranking heading keyed on phase+prompt. Rating selection and timer-independent state cannot replay it.
 p.goto(URL,wait_until='domcontentloaded');t=prepare_tile(p,'ranking');t.click();expect(p.locator('.np-root')).to_be_visible();p.wait_for_timeout(330)
 btn(p,'Играть').click();btn(p,'Телефон у меня').click();expect(p.locator('.np-motion-heading')).to_be_visible();p.wait_for_timeout(300)
 initial=p.evaluate('window.__anim.filter(x=>x.name==="tusnya-heading-in").length');btn(p,'10').click();p.wait_for_timeout(300);final=p.evaluate('window.__anim.filter(x=>x.name==="tusnya-heading-in").length');assert final==initial,(initial,final);assert initial==0 if reduced else initial>0
 assert p.locator('.np-rating button[aria-pressed=true]').inner_text()=='10';assert_geometry(p)
 btn(p,'Скрыть и передать').click();assert p.locator('.np-motion-heading').inner_text()=='Передай телефон';assert not errs,errs
 return {'normalOrReduced':not reduced,'flightOnOpen':not reduced,'geometry':assert_geometry(p),'headingAnimations':initial,'errors':errs}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [int(x) for x in os.environ.get('TEST_WIDTHS','320,390,430').split(',')]:
  for reduce in ([False] if MODE=='before' else [False,True]):
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce' if reduce else 'no-preference');p.set_default_timeout(30000);mock(p)
   try:print(json.dumps({'width':w,'reduced':reduce,'mode':MODE,**run(p,w,reduce)},ensure_ascii=False),flush=True)
   except Exception as e:
    print('FAIL',w,reduce,str(e),p.locator('body').inner_text()[:1000],flush=True);p.screenshot(path=str(OUT/f'FAIL-{w}-{reduce}.png'));raise
   finally:p.close()
 b.close()
