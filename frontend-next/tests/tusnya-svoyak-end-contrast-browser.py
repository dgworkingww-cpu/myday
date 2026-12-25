import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
SOURCE=Path(os.environ['TUSNYA_SRC']).resolve();URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:myday-svoyak-s01-v1'
DATA=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"""import {newGame,restore} from './src/games/svoyak.ts';import {localDeck} from './src/games/local-youth.ts';const names=['А1АлександрНеобычноДолго','А2АлександрНеобычноДолго','А3АлександрНеобычноДолго','А4АлександрНеобычноДолго'];const g={...newGame('party',names,false,11,30,'party-inline-v35','party',[]),phase:'finalStake',seen:Array.from({length:30},(_,i)=>i),found:15,attempted:22};g.teams=g.teams.map((x,i)=>({...x,score:[18000,17500,-2400,0][i]}));const q=localDeck(g).final;if(!restore(g)||q.media||q.revealMedia)throw Error('fixture');console.log(JSON.stringify({g,q}));"""],cwd=SOURCE))
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390,430]:
  for motion in ['reduce','no-preference']:
   c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion=motion);p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};localStorage.setItem('+json.dumps(KEY)+',JSON.stringify('+json.dumps(DATA['g'],ensure_ascii=False)+'));');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=svoyak]').click();btn=lambda n:p.get_by_role('button',name=n,exact=True);btn('Продолжить').click()
   for _ in range(4):
    btn('Показать вопрос').click();btn(DATA['q']['choices'][DATA['q']['answer']]).click()
   btn('Новая партия').wait_for();p.wait_for_timeout(350);p.evaluate('scrollTo(0,0)');d=p.evaluate('''()=>{let card=document.querySelector('.game-end');return {w:innerWidth,scrollWidth:document.documentElement.scrollWidth,title:card.querySelector('h2').textContent,titleH:card.querySelector('h2').getBoundingClientRect().height,replayY:card.querySelector('.game-primary').getBoundingClientRect().top,rows:[...card.querySelectorAll('.game-final-log li')].map(e=>({w:e.clientWidth,scrollWidth:e.scrollWidth,right:e.getBoundingClientRect().right,text:e.textContent})),cards:[...card.querySelectorAll('.tusnya-player-card')].map(e=>({w:e.clientWidth,scrollWidth:e.scrollWidth,text:e.textContent})),color:getComputedStyle(card.querySelector('.game-medal')).color,background:getComputedStyle(card.querySelector('.game-medal')).backgroundImage,animation:getComputedStyle(card.querySelector('.game-medal')).animationName}}''');print(w,motion,json.dumps(d,ensure_ascii=False),flush=True);p.screenshot(path=str(OUT/f'{w}-svoyak-{motion}.png'),full_page=True);assert d['scrollWidth']==w and d['color']=='rgb(96, 41, 30)' and d['replayY']<845 and d['animation']==('none' if motion=='reduce' else 'tusnya-mark-in');assert p.evaluate('JSON.parse(localStorage.getItem('+json.dumps(KEY)+')).teams.map(x=>x.score)')==[18000,17500,-2400,0];btn('Новая партия').click();assert not err,err;c.close()
 b.close()
