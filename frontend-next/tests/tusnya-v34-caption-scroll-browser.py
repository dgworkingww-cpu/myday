import os,json,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']);OUT.mkdir(exist_ok=True,parents=True);URL='https://tusnya.test/myday/next/tusnya.html';W=int(os.environ.get('QA_WIDTH','320'));N=int(os.environ.get('QA_PLAYERS','6'));MODES=os.getenv('QA_MODES','classic,alternate,author').split(',');MODE=os.getenv('QA_BASELINE','0');MOTION=os.getenv('QA_MOTION','reduce');names=['Ж'*20+f'{i+1:02}' for i in range(N)];TEXT='ПРИВАТНЫЙТЕСТ'*8
expect.set_options(timeout=60000)
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def ready(p):
 img=p.locator('.caption-photo');img.wait_for(state='visible');img.evaluate('(el)=>new Promise((resolve,reject)=>{if(el.complete&&el.naturalWidth>0)resolve();else{el.addEventListener("load",resolve,{once:true});el.addEventListener("error",reject,{once:true});}})')
def state(p,mode,phase,require=True):
 p.wait_for_timeout(100);data=p.evaluate('''()=>{const h=document.querySelector('.caption-root .np-card h2'),b=h?.getBoundingClientRect();return {scrollY:Math.round(scrollY),height:document.documentElement.scrollHeight,heading:h?.textContent,headingTop:b&&Math.round(b.top),headingBottom:b&&Math.round(b.bottom),focused:document.activeElement===h,overflow:document.documentElement.scrollWidth-innerWidth}}''');print(W,N,mode,phase,json.dumps(data,ensure_ascii=False),flush=True);p.screenshot(path=str(OUT/f'{W}-{N}-{mode}-{phase}.png'))
 assert data['overflow']<=1
 if MODE!='1' and require:assert data['scrollY']==0 and data['headingTop']>=0 and data['headingBottom']<=845,(mode,phase,data)
 return data
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=1']);results=[]
 for mode in MODES:
  p=b.new_page(viewport={'width':W,'height':845},has_touch=True,is_mobile=True,reduced_motion=MOTION);p.set_default_timeout(60000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'));p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};Math.random=()=>.3781;localStorage.setItem("tusnya:company:v1:user:123",'+json.dumps(json.dumps(names,ensure_ascii=False))+');');errs=[];p.on('pageerror',lambda e:errs.append(str(e)));B=lambda t:p.get_by_role('button',name=t,exact=True)
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=caption]').click();p.locator('[data-caption-mood=party]').click();p.get_by_role('button',name={'classic':'Одна подпись','alternate':'Две подписи','author':'Чей мем?'}[mode],exact=False).click();B('Играть').click();state(p,mode,'handoff')
  for i in range(N):
   B('Телефон у меня').click();ready(p)
   if i==0:state(p,mode,'compose-start')
   f=p.get_by_label('Твоя подпись');f.fill(TEXT+str(i));
   if i==0:
    p.set_viewport_size({'width':W,'height':500});f.focus();f.press('End');f.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})");p.wait_for_timeout(100);y=p.evaluate('scrollY');p.keyboard.insert_text('X');assert f.evaluate('(e)=>document.activeElement===e');assert abs(p.evaluate('scrollY')-y)<2,('typing rerouted scroll',y,p.evaluate('scrollY'));p.screenshot(path=str(OUT/f'{W}-{mode}-keyboard.png'));p.set_viewport_size({'width':W,'height':845});
   if mode=='alternate':p.get_by_label('Альтернативная подпись').fill(TEXT[::-1]+str(i))
   B('Скрыть и передать').click();assert 'ПРИВАТНЫЙТЕСТ' not in p.locator('.caption-root').inner_text();assert p.locator('textarea').count()==0
   if i==0:state(p,mode,'handoff-after-input')
  for i in range(N):
   B('Телефон у меня').click();ready(p)
   if i==0:state(p,mode,'vote-start')
   if mode=='author':
    assert p.locator('.caption-author-quote').count()==1;assert p.locator('.caption-author-choices button').count()==N-1;candidate=p.locator('.caption-author-choices button:not([disabled])').last
   else:candidate=p.locator('.np-vote:not([disabled])').last
   candidate.click()
   if i==0:state(p,mode,'handoff-after-vote');assert 'ПРИВАТНЫЙТЕСТ' not in p.locator('.caption-root').inner_text()
  expect(p.get_by_role('heading',name='Итоги')).to_be_visible();res=state(p,mode,'result');assert p.locator('.caption-pair-result').count()==N;assert len(p.locator('.np-score b').all_text_contents())==N;assert 'ПРИВАТНЫЙТЕСТ' not in p.evaluate('JSON.stringify(localStorage)');B('Следующий раунд').click();state(p,mode,'next-round')
  B('Пропустить раунд').click();state(p,mode,'skip-result');B('Следующий раунд').click();state(p,mode,'last-handoff');B('Пропустить раунд').click();B('Финал').click();state(p,mode,'final');B('Настройки').click();expect(p.get_by_role('heading',name='Мем-баттл')).to_be_visible();assert p.evaluate('scrollY')==0;assert p.locator('.np-intro h1').evaluate('(e)=>document.activeElement===e');assert not errs,errs;print(W,N,mode,'PASS actual long result/keyboard/privacy/scoring/skip/final',flush=True);results.append({'mode':mode,'result':res});p.close();(OUT/f'results-{W}-{N}.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
 b.close()
