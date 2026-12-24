import os,json,time,subprocess,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['QA_OUT']).resolve();OUT.mkdir(parents=True,exist_ok=True);W=int(os.environ.get('QA_WIDTH','320'));N=int(os.environ.get('QA_PLAYERS','4'));URL='https://tusnya.test/myday/next/tusnya.html';GAMES=os.getenv('QA_GAMES','svoyak,caption,charades,court,phone,who,ranking').split(',');MOTION=os.getenv('QA_MOTION','reduce');NAMES=['Ж'*20+f'{i+1:02}' for i in range(N)]
FIXTURE={'seed':7,'cell':8,'prompt':'Декабрьские футболки про грязнулек обыграли две упаковки бытовой химии: лысого мистера и розовую. Назови розовый бренд.','answer':'Vanish'}
KEY='tusnya:myday-svoyak-s01-v1';PRIVATE='ПРИВАТНЫЙТЕСТ';TEXT=PRIVATE*8
report=[]
def route(r):
 u=urlparse(r.request.url)
 if 'studio-voice' in u.path:
  if u.path.endswith('manifest.json'):return r.fulfill(json={})
  return r.abort()
 if re.search(r'\.(mp3|wav|m4a|ogg|aac)(\?|$)',u.path):return r.abort()
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def geometry(p):
 return p.evaluate('''()=>{const small=[],outside=[],text=[],overlap=[];const rect=e=>{let b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)]};const desc=e=>[e.getAttribute('aria-label')||e.innerText?.trim()?.slice(0,100)||e.getAttribute('placeholder')||'',typeof e.className==='string'?e.className:'',...rect(e)];for(const e of document.querySelectorAll('.tusnya-game-screen button,.tusnya-game-screen summary,.tusnya-game-screen select,.tusnya-game-screen input:not([type=checkbox]):not([type=radio]),.tusnya-game-screen textarea')){let b=e.getBoundingClientRect(),s=getComputedStyle(e);if(!b.width||!b.height||s.visibility==='hidden'||s.display==='none')continue;if(b.left<-1||b.right>innerWidth+1)outside.push(desc(e));if(b.height<43||b.width<43){if(!e.disabled)small.push(desc(e))}if(!e.disabled&&b.top>=0&&b.bottom<=innerHeight+1){const hit=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);if(hit&&!e.contains(hit)&&!hit.contains(e))overlap.push([...desc(e),hit.className,hit.tagName])}}for(const e of document.querySelectorAll('.tusnya-game-screen h1,.tusnya-game-screen h2,.tusnya-game-screen h3,.tusnya-game-screen p,.tusnya-game-screen button,.tusnya-game-screen select,.tusnya-game-screen summary,.tusnya-game-screen .np-score span,.tusnya-game-screen .game-final-log li,.tusnya-game-screen .tg-chain-compare p,.tusnya-game-screen .caption-pair-line')){let b=e.getBoundingClientRect(),s=getComputedStyle(e);if(b.width&&b.height&&e.scrollWidth>e.clientWidth+3&&s.overflowX!=='scroll'&&s.textOverflow!=='ellipsis')text.push([...desc(e),e.scrollWidth-e.clientWidth])}return {width:innerWidth,height:innerHeight,scrollY:Math.round(scrollY),docHeight:document.documentElement.scrollHeight,horizontal:document.documentElement.scrollWidth-innerWidth,small,outside,text,overlap,headings:[...document.querySelectorAll('.tusnya-game-screen h1,.tusnya-game-screen h2')].filter(e=>e.getBoundingClientRect().width).slice(0,8).map(desc)}}''')
def snap(p,g,phase,errs):
 p.wait_for_timeout(120);v=geometry(p);v.update(game=g,phase=phase,pageErrors=errs[:]);
 if phase in ('long-result','second-voter-after-scroll'): assert v['scrollY']==0 and v['headings'] and v['headings'][0][3]>=0,(g,phase,v)
 report.append(v);p.screenshot(path=str(OUT/f'{W}-{N}-{g}-{phase}.png'));(OUT/f'geometry-{W}-{N}.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print(W,N,g,phase,'scroll',v['scrollY'],'doc',v['docHeight'],'tiny',len(v['small']),'horizontal',v['horizontal'],'text',len(v['text']),'outside',len(v['outside']),'overlap',len(v['overlap']),flush=True)
def btn(p,t):return p.get_by_role('button',name=t,exact=True)
def pic(p):p.locator('.caption-photo').evaluate('(el)=>new Promise((resolve,reject)=>{if(el.complete&&el.naturalWidth>0)resolve();else{el.addEventListener("load",resolve,{once:true});el.addEventListener("error",reject,{once:true});}})')
def boot(b,g):
 names=NAMES[:4] if g=='svoyak' else NAMES;p=b.new_page(viewport={'width':W,'height':845},has_touch=True,is_mobile=True,reduced_motion=MOTION);p.set_default_timeout(40000);expect.set_options(timeout=40000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'));p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};Math.random=()=>'+(str(FIXTURE['seed'])+'/4294967296' if g=='svoyak' else '.3781')+';if(!localStorage.getItem("tusnya:company:v1:user:123"))localStorage.setItem("tusnya:company:v1:user:123",'+json.dumps(json.dumps(names,ensure_ascii=False))+');window.spoken=[];Object.defineProperty(window,"speechSynthesis",{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),100)},20)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};');errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{g}"]').click()
 if g=='who':p.get_by_text('На одном телефоне',exact=True).click()
 if g=='phone':btn(p,'Продолжить').click()
 return p,errs
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=1']);
 for g in GAMES:
  p,errs=boot(b,g);B=lambda t:btn(p,t)
  try:
   if g=='svoyak':
    B('Играть').click();p.locator('[data-mood="memes"]').click();B('Ведущий').click();B('Открыть табло').click();snap(p,g,'board',errs);saved=json.loads(p.evaluate('(k)=>localStorage.getItem(k)',KEY));assert saved['seed']==FIXTURE['seed'];p.locator('.game-values button').nth(FIXTURE['cell']).click();expect(p.get_by_text(FIXTURE['prompt'],exact=True)).to_be_visible();p.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)).turn.deadline>0',arg=KEY);snap(p,g,'clue',errs);field=p.locator('.arena-written input');expect(field).to_be_visible();p.set_viewport_size({'width':W,'height':500});field.fill(FIXTURE['answer']);field.focus();snap(p,g,'keyboard',errs);p.set_viewport_size({'width':W,'height':845});p.locator('.arena-written button').click();expect(p.locator('.game-explanation')).to_contain_text('Верно');snap(p,g,'result',errs);p.reload(wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();B('Продолжить').click();expect(p.locator('.game-explanation')).to_contain_text('Верно');snap(p,g,'resume-result',errs);B('К табло').click();snap(p,g,'board-return',errs)
   elif g=='caption':
    p.locator('[data-caption-mood=party]').click();p.get_by_role('button',name='Две подписи',exact=False).click();B('Играть').click();snap(p,g,'handoff',errs)
    for i in range(N):
     B('Телефон у меня').click();pic(p);p.get_by_label('Твоя подпись').fill(TEXT+str(i));p.get_by_label('Альтернативная подпись').fill(TEXT[::-1]+str(i));
     if i==0:snap(p,g,'long-compose',errs)
     B('Скрыть и передать').click();assert PRIVATE not in p.locator('.caption-root').inner_text()
    for i in range(N):
     B('Телефон у меня').click();pic(p)
     if i==0:snap(p,g,'long-vote',errs)
     # choose last valid candidate, forcing scroll far down before next phase
     p.locator('.np-vote:not([disabled])').last.click()
     if i==N-2:snap(p,g,'handoff-after-scrolled-vote',errs)
    expect(p.get_by_role('heading',name='Итоги')).to_be_visible();snap(p,g,'long-result',errs);B('Следующий раунд').click();snap(p,g,'next-round',errs);assert PRIVATE not in p.evaluate('JSON.stringify(localStorage)')
   elif g=='charades':
    B('30 сек').click();p.get_by_role('button',name='2',exact=True).click();B('Играть').click();snap(p,g,'ready',errs)
    B('Начать показ').click();snap(p,g,'play',errs);B('Угадали').click();B('Пропустить').click();snap(p,g,'play-next',errs);B('Закончить ход').click();B('Закончить ход').last.click() if B('Закончить ход').count()>1 else B('Закончить ход').click();snap(p,g,'turn-summary',errs);B('Продолжить').click();snap(p,g,'next-team',errs)
   elif g=='court':
    B('Играть').click();snap(p,g,'charge',errs);B('Начать защиту').click();snap(p,g,'defense',errs);B('Защита окончена').click()
    for i in range(N-1):B('Телефон у меня').click();snap(p,g,'vote' if i==0 else f'vote-{i}',errs) if i==0 else None;B('Оправдать').click()
    expect(p.get_by_role('heading',name='Итоги')).to_be_visible();snap(p,g,'result',errs);p.locator('.qcf-review summary').click();snap(p,g,'review',errs);B('Следующий раунд').click();snap(p,g,'next-round',errs)
   elif g=='phone':
    B('Играть').click();B('По памяти').click()
    for i in range(N):
     B('Мне можно смотреть').click();B('Запомнил — скрыть').click();field=p.locator('.tg-form textarea');field.fill((TEXT*3)[:230]+str(i));
     if i==0:p.set_viewport_size({'width':W,'height':500});field.focus();snap(p,g,'keyboard',errs);p.set_viewport_size({'width':W,'height':845});snap(p,g,'write',errs)
     p.locator('.tg-form button[type=submit]').click()
    snap(p,g,'text-final',errs)
   elif g=='who':
    p.get_by_role('button',name=re.compile('Быстро')).click();B('Первый вопрос').click();snap(p,g,'question',errs)
    # inspect current buttons, then vote through every participant
    B('Голосование').click();snap(p,g,'long-vote',errs)
    for i in range(N):p.locator('.pg-votes button:not([disabled])').last.click();p.wait_for_timeout(350)
    snap(p,g,'result',errs);B('Следующий вопрос').click();snap(p,g,'next',errs)
   elif g=='story':
    B('Играть').click();snap(p,g,'handoff',errs)
    for i in range(N):
     B('Телефон у меня').click();p.get_by_role('textbox',name='Твой поворот').fill(TEXT+str(i));
     if i==0:snap(p,g,'compose',errs)
     B('Скрыть и передать').click()
    for i in range(N):
     B('Телефон у меня').click()
     if i==0:snap(p,g,'long-vote',errs)
     p.locator('.np-vote:not([disabled])').last.click()
    expect(p.get_by_role('heading',name='Итоги')).to_be_visible();snap(p,g,'long-result',errs);B('Следующий раунд').click();snap(p,g,'next-round',errs)
   elif g=='ranking':
    B('Играть').click()
    for i in range(N):
     B('Телефон у меня').click();B('10').click();
     if i==0:snap(p,g,'rating',errs)
     B('Скрыть и передать').click()
    snap(p,g,'result',errs);B('Следующий раунд').click();snap(p,g,'next-round',errs)
  except Exception as e:
   print(W,N,g,'TEST ERROR',str(e)[:800],flush=True);snap(p,g,'error',errs);report.append({'game':g,'testError':str(e)});(OUT/f'geometry-{W}-{N}.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
  p.close()
 b.close()
