"""Actual compiled Mini App local licensed real video question; synthetic speech only, no audio played."""
import json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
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
  p.add_init_script('''Math.random=()=>17/4294967296;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};window.spoken=[];Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),400)},100)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};''')
  p.set_default_timeout(40000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Играть',exact=True).click();p.locator('[data-mood="party"]').click();p.get_by_role('button',name='Ведущий',exact=True).click();p.get_by_role('button',name='Открыть табло').click()
  saved=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'));assert saved['edition']=='party-inline-v22' and saved['seed']==17
  p.locator('.game-values button').nth(24).click()
  prompt='Что сообщает падение шара на этой башне?'
  expect(p.get_by_text(prompt,exact=True)).to_be_visible()
  vid=p.locator('.mm16-clue video');expect(vid).to_be_visible()
  p.wait_for_function('()=>document.querySelector(".mm16-clue video").readyState>=2')
  assert '.mp4' in vid.get_attribute('src') and 'm-eaae981195aa98.mp4' in vid.get_attribute('src')
  expect(p.get_by_role('button',name='Точное время',exact=True)).to_be_disabled()
  p.get_by_role('button',name='Воспроизвести',exact=True).click()
  expect(p.locator('.mm16-clue')).to_have_attribute('data-gate','true',timeout=20000)
  p.get_by_role('button',name='Начать отсчёт',exact=True).click()
  p.get_by_role('button',name='Точное время',exact=True).click()
  expect(p.locator('.game-explanation')).to_contain_text('Верно')
  expect(p.get_by_role('link',name='Источник',exact=True)).to_have_attribute('href','https://commons.wikimedia.org/wiki/File:Time_ball_drop_10x_speed.webm')
  expect(p.get_by_role('link',name='Лицензия',exact=True)).to_have_attribute('href','https://creativecommons.org/licenses/by-sa/4.0')
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,'actual local edition22/real silent licensed video completed before timer/answer/source/license PASS',flush=True);p.close()
 b.close()
