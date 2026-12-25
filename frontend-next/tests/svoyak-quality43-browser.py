"""Actual compiled Mini App local source-backed memes clue; synthetic speech only, no audio played."""
import json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
HOLIDAY=os.environ.get('Q43_HOLIDAY')=='1';MOOD='holiday' if HOLIDAY else 'party';TITLE='Рождество в кино пошло не так' if HOLIDAY else 'Геймеры 2026: CS, Fortnite и инди'
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-quality43-local-fixture.mjs'))]))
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
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('''Math.random=()=>SEED/4294967296;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};window.spoken=[];Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),400)},100)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};'''.replace('SEED',str(FIXTURE['seed'])))
  p.set_default_timeout(40000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Играть',exact=True).click();p.locator(f'[data-mood="{MOOD}"]').click();d=p.locator('.arena-topics');d.locator('summary').first.click()
  expect(p.get_by_role('group',name='Выбери конкретные темы').get_by_role('button',name=TITLE,exact=False)).to_be_visible();p.get_by_role('button',name='Начать новый набор',exact=True).click();
  for n in FIXTURE['selected']:p.get_by_role('group',name='Выбери конкретные темы').get_by_role('button',name=n+' ·',exact=False).click()
  d.locator('summary').first.click();p.get_by_role('button',name='Ведущий',exact=True).click();p.get_by_role('button',name='Открыть табло').click()
  saved=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'));assert saved['edition']=='party-inline-v31' and saved['seed']==FIXTURE['seed'] and saved['themes24']==FIXTURE['selected']
  p.locator('.game-values button').nth(FIXTURE['cell']).click()
  prompt=FIXTURE['prompt']
  expect(p.get_by_text(prompt,exact=True)).to_be_visible()
  p.wait_for_function('(q)=>window.spoken.includes(q)',arg=prompt)
  p.wait_for_function('()=>JSON.parse(localStorage.getItem("tusnya:myday-svoyak-s01-v1")).turn.deadline>0')
  assert p.get_by_role('link',name='Проверка факта',exact=True).count()==0
  p.get_by_role('button',name=FIXTURE['answer'],exact=True).click()
  expect(p.locator('.game-explanation')).to_contain_text('Верно')
  expect(p.get_by_role('link',name='Проверка факта',exact=True)).to_have_attribute('href',FIXTURE['reference'])
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,'actual local edition31',MOOD,'source-backed current question/voice timer/source reveal PASS',flush=True);p.close()
 b.close()
