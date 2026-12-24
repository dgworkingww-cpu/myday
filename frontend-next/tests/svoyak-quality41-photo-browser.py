"""Actual compiled Mini App local source-backed memes clue; synthetic speech only, no audio played."""
import json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-quality41-photo-fixture.mjs'))]))
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if 'studio-voice' in p.path:
  if p.path.endswith('manifest.json'):return r.fulfill(json={})
  raise RuntimeError('Stale narration attempted: '+p.path)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  for f in FIXTURE:
   p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('Math.random=()=>'+str(f['seed'])+'/4294967296;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};window.spoken=[];Object.defineProperty(window,"speechSynthesis",{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),400)},100)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};')
   p.set_default_timeout(40000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Играть',exact=True).click();p.locator('[data-mood="'+('memes' if f['mood']=='stream' else f['mood'])+'"]').click();p.get_by_role('button',name='Ведущий',exact=True).click();p.get_by_role('button',name='Открыть табло').click()
   saved=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'));assert saved['edition']=='party-inline-v29' and saved['seed']==f['seed']
   p.locator('.game-values button').nth(f['cell']).click();expect(p.get_by_text(f['prompt'],exact=True)).to_be_visible()
   img=p.locator('.mm16-photo img');expect(img).to_be_visible();p.wait_for_function('()=>document.querySelector(".mm16-photo img").naturalWidth>0')
   assert f['credit'] not in p.locator('.game-question').inner_text();assert not p.locator('a[href="'+f['source']+'"]').count();assert f['answer'].casefold() not in (img.get_attribute('alt') or '').casefold();assert f['answer'].casefold() not in f['prompt'].casefold()
   p.wait_for_function('(q)=>window.spoken.includes(q)',arg=f['prompt'])
   ready=p.get_by_role('button',name='Готов отвечать',exact=True)
   if ready.count() and ready.is_visible():ready.click()
   start=p.get_by_role('button',name='Начать отсчёт',exact=True)
   if start.count() and start.is_visible():start.click()
   p.get_by_role('button',name=f['answer'],exact=True).click();expect(p.locator('.game-explanation')).to_contain_text('Верно');expect(p.locator('.game-explanation')).to_contain_text(f['credit'])
   assert p.locator('a[href="'+f['source']+'"]').count()>0
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
   print(w,f['theme'],'actual photo decoded, no answer/credit leak, correct result/source reveal PASS',flush=True);p.close()
 b.close()
