"""Actual packaged video playback; local and online real-engine snapshots, mock network, no external traffic."""
import os,json,subprocess,time
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:myday-svoyak-s01-v1';ONLINE=os.environ.get('Q42_ONLINE')=='1';FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-quality42-video-'+('online' if ONLINE else 'local')+'-fixture.mjs'))]))
def route(r):
 p=urlparse(r.request.url)
 if 'studio-voice' in p.path:return r.fulfill(json={}) if p.path.endswith('manifest.json') else r.abort()
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f,content_type='video/mp4') if f.suffix=='.mp4' else r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for f in FIXTURE:
   p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(45000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123,first_name:"Тест"}},ready(){},expand(){}}};window.spoken=[];Object.defineProperty(window,"speechSynthesis",{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),400)},100)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};'+('' if ONLINE else 'Math.random=()=>'+str(f['seed'])+'/4294967296;'))
   if ONLINE:
    requests=[];phase=['reading'];anchor=[int(time.time()*1000)]
    def online(r):
     data=r.request.post_data_json;requests.append(data);assert data['editorialRevision']==42
     action=data['action']
     if action=='create':assert data['rules']['context24']=='memes'
     if action=='read-done':phase[0]='ready';anchor[0]=int(time.time()*1000)
     elif action=='buzz':phase[0]='answer';anchor[0]=int(time.time()*1000)
     elif action=='answer':phase[0]='reveal';anchor[0]=int(time.time()*1000)
     room=dict(f[phase[0]]);delta=anchor[0]-room['now']
     for key in ['openAt','deadline']:
      if room[key]>0:room[key]+=delta
     room['now']=int(time.time()*1000);r.fulfill(json={'room':room})
    p.route('**/functions/v1/myday-svoyak',online)
   p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click()
   if ONLINE:
    p.get_by_role('button',name='Онлайн с друзьями',exact=False).click();p.locator('[data-mood="memes"]').click();p.get_by_role('button',name='Быстрая партия',exact=False).click();p.get_by_role('button',name='Создать комнату',exact=True).click();q=f['reading']['question'];media=q['media']['file'];credit=f['reveal']['question']['credit'];source=f['reveal']['question']['source'];lic=f['reveal']['question']['license'];assert not q.get('correct') and not q.get('source') and not q.get('credit'); start=p.get_by_role('button',name='Начать отсчёт после фрагмента',exact=True);expect(start).to_be_disabled()
   else:
    p.get_by_role('button',name='Играть',exact=True).click();p.locator('[data-mood="memes"]').click();p.get_by_role('button',name='Ведущий',exact=True).click();p.get_by_role('button',name='Открыть табло').click();saved=json.loads(p.evaluate('localStorage.getItem("'+KEY+'")'));assert saved['edition']=='party-inline-v30' and saved['seed']==f['seed'];p.locator('.game-values button').nth(f['cell']).click();media=f['media']['file'];credit=f['credit'];source=f['source'];lic=f['license'];assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k)).turn.deadline',KEY)==0
   expect(p.get_by_text(f['prompt'],exact=True)).to_be_visible();expect(p.locator('.mm16-clue')).to_have_attribute('data-status','ready',timeout=20000);v=p.locator('.mm16-clue video');assert v.count()==1
   assert v.evaluate('el=>el.videoWidth>0&&el.videoHeight>0&&el.currentSrc.endsWith("'+media+'")');assert credit not in p.locator('.game-question').inner_text();assert not p.locator('a[href="'+source+'"]').count();assert not p.locator('a[href="'+lic+'"]').count();assert p.locator('.game-question .game-choices button').evaluate_all('xs=>xs.length===4&&xs.every(x=>x.disabled)');p.get_by_role('button',name='Воспроизвести',exact=True).click();p.wait_for_function('()=>document.querySelector(".mm16-clue video").currentTime>0.1');
   if ONLINE:assert start.is_disabled()
   else:assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k)).turn.deadline',KEY)==0
   expect(p.locator('.mm16-clue')).to_have_attribute('data-status','complete',timeout=25000)
   if ONLINE:expect(start).to_be_enabled();start.click();p.get_by_role('button',name='Ответить',exact=True).click();p.locator('.game-question .game-choices button').nth(f['correct']).click();expect(p.locator('.game-explanation')).to_contain_text('Ответ:')
   else:
    start=p.get_by_role('button',name='Начать отсчёт',exact=True);expect(start).to_be_enabled();start.click();p.wait_for_function('(k)=>JSON.parse(localStorage.getItem(k)).turn.deadline>0',arg=KEY);p.get_by_role('button',name=f['answer'],exact=True).click();expect(p.locator('.game-explanation')).to_contain_text('Верно')
   expect(p.locator('.game-question')).to_contain_text(credit);assert p.locator('a[href="'+source+'"]').count()>0 and p.locator('a[href="'+lic+'"]').count()>0;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
   if ONLINE:assert [x['action'] for x in requests if x['action']!='state']==['create','read-done','buzz','answer']
   print(w,('online' if ONLINE else 'local'),f['theme'],'actual video played, readiness/timer, correct answer and source/license reveal PASS',flush=True);p.close()
 b.close()
