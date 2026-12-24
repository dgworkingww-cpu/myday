"""Actual compiled Mini App local source-backed memes clue; synthetic speech only, no audio played."""
import json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
HOLIDAY=os.environ.get('Q41_HOLIDAY')=='1';MOOD='holiday' if HOLIDAY else 'memes';TITLE='Хочу на Тайного Санту: декабрьские странности' if HOLIDAY else 'Декабрь: мемы из игр и не только'
FIXTURE=json.loads(subprocess.check_output(['node','--experimental-strip-types',str(Path(__file__).with_name('svoyak-quality41-local-fixture.mjs'))]))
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
  if not HOLIDAY:
   d.get_by_text('Проверенная свежесть мемов',exact=True).click();fresh=p.get_by_role('group',name='Строгий период').get_by_role('button',name='Последние 14 дней · 10 вопросов · 2/6 тем · недостаточно',exact=True);expect(fresh).to_be_disabled()
  expect(p.get_by_role('group',name='Выбери конкретные темы').get_by_role('button',name=TITLE+(' · 5' if HOLIDAY else ' · 5 · медиа'),exact=True)).to_be_visible();d.locator('summary').first.click();p.get_by_role('button',name='Ведущий',exact=True).click();p.get_by_role('button',name='Открыть табло').click()
  saved=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'));assert saved['edition']=='party-inline-v29' and saved['seed']==FIXTURE['seed']
  p.locator('.game-values button').nth(FIXTURE['cell']).click()
  prompt=FIXTURE['prompt']
  expect(p.get_by_text(prompt,exact=True)).to_be_visible()
  p.wait_for_function('(q)=>window.spoken.includes(q)',arg=prompt)
  p.wait_for_function('()=>JSON.parse(localStorage.getItem("tusnya:myday-svoyak-s01-v1")).turn.deadline>0')
  assert p.get_by_role('link',name='Проверка факта',exact=True).count()==0
  assert p.get_by_role('button',name=FIXTURE['answer'],exact=True).count()==0
  p.locator('.arena-written input').fill(FIXTURE['answer']);p.locator('.arena-written button').click()
  expect(p.locator('.game-explanation')).to_contain_text('Верно')
  expect(p.get_by_role('link',name='Проверка факта',exact=True)).to_have_attribute('href',FIXTURE['reference'])
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,'actual local edition29/memes dated real meme question/voice timer/source reveal PASS',flush=True);p.close()
 b.close()
