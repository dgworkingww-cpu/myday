"""Actual compiled Mini App local typed visual clue; synthetic speech only, no audio played."""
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
  p.add_init_script('''Math.random=()=>22/4294967296;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};window.spoken=[];Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),400)},100)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};''')
  p.set_default_timeout(40000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Играть',exact=True).click();p.locator('[data-mood="party"]').click();p.get_by_role('button',name='Ведущий',exact=True).click();p.get_by_role('button',name='Открыть табло').click()
  saved=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'));assert saved['edition']=='party-inline-v21' and saved['seed']==22
  p.locator('.game-values button').nth(8).click()
  expect(p.get_by_text('На чём героиня сказки добралась бы до доставки за пять минут? Соедини слова слитно.',exact=True)).to_be_visible()
  expect(p.locator('.mm16-photo img')).to_be_visible();p.wait_for_function('()=>document.querySelector(".mm16-photo img").naturalWidth>0')
  assert p.get_by_role('group',name='Варианты ответа').count()==0
  assert p.get_by_text('Скутерем',exact=True).count()==0
  expect(p.get_by_role('textbox',name='Напиши ответ')).to_be_disabled()
  p.get_by_role('button',name='Готов отвечать').click()
  p.get_by_role('button',name='Начать отсчёт',exact=True).click()
  p.get_by_role('textbox',name='Напиши ответ').fill('Скутер ем')
  p.get_by_role('button',name='Отправить ответ').click()
  expect(p.locator('.game-explanation')).to_contain_text('Верно')
  expect(p.get_by_text('Скутерем',exact=True)).to_be_visible()
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
  print(w,'actual local edition21/typed visual gate/no options/alias independently accepted PASS',flush=True);p.close()
 b.close()
