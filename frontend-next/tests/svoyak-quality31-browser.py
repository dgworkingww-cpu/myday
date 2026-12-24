"""Actual compiled Telegram Mini App entry; no real user, audio produced nowhere.
Synthetic device speech API records the exact question, never plays existing audio."""
import json,os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve()
data=json.loads((Path(__file__).resolve().parents[2]/'docs/tusnya-quality31-review.json').read_text())
T='Факты, от которых неудобно даже ведущему'
rows=data['new'][T]
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if 'studio-voice' in p.path:
  if p.path.endswith('manifest.json'):return r.fulfill(json={'Он написал «уже еду», а геопозиция всё ещё дома. Как называется приём?':'q-0123456789abcdef.mp3'})
  raise RuntimeError('Stale narration attempted: '+p.path)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
 for w in [320,390]:
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('''window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};window.spoken=[];Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),400)},100)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};''')
  p.set_default_timeout(40000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Играть',exact=True).click()
  p.locator('[data-mood="spicy"]').click();p.locator('.arena-topics > summary').click()
  grp=p.get_by_role('group',name='Выбери конкретные темы')
  assert grp.get_by_role('button',name='Свидание: социальная смерть',exact=False).count()==0
  target=grp.get_by_role('button',name=T,exact=False);expect(target).to_be_visible()
  buttons=grp.get_by_role('button').all();assert len(buttons)==11
  # all at first; remove five non-target themes to select a 6-category board.
  non=[x for x in buttons if T not in x.inner_text()]
  for x in non[:5]:x.click()
  expect(p.get_by_role('button',name='Открыть табло')).to_be_disabled()
  p.get_by_text('Все игроки 18+ и согласны. Можно пропускать.').click()
  p.get_by_role('button',name='Ведущий',exact=True).click();p.get_by_role('button',name='Открыть табло').click()
  saved=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'));assert saved['edition']=='party-inline-v19';assert T in saved['themes24'] and len(saved['themes24'])==6
  # inspect visible actual board headings and choose a non-special question in new topic
  titles=p.locator('.game-values').count();print(w,'actual new entry/consent/topics saved',saved['edition'],titles,flush=True)
  # Use actual persisted seed to select no-modifier cell; fixture helper resolves same engine.
  import subprocess
  cmd=['node','--experimental-strip-types','--input-type=module','-e',f'''import {{localDeck}} from './src/games/local-youth.ts';import {{eventAt}} from './src/games/svoyak.ts';const g={json.dumps(saved,ensure_ascii=False)};const b=localDeck(g);const i=b.groups.findIndex(x=>x.title==={json.dumps(T,ensure_ascii=False)});const j=b.groups[i].clues.findIndex((q,j)=>!eventAt(i*5+j,g.seed));console.log(JSON.stringify({{cell:i*5+j,q:b.groups[i].clues[j]}}));''']
  cell=json.loads(subprocess.check_output(cmd,cwd=Path(__file__).resolve().parents[1]));q=cell['q']
  p.locator('.game-values button').nth(cell['cell']).click()
  p.wait_for_function('(q)=>window.spoken.includes(q)',arg=q['prompt'])
  p.wait_for_function('()=>JSON.parse(localStorage.getItem("tusnya:myday-svoyak-s01-v1")).turn.deadline>0')
  assert p.get_by_role('link',name='Проверка факта',exact=True).count()==0
  p.get_by_role('button',name=q['choices'][q['answer']],exact=True).click()
  expect(p.locator('.game-explanation')).to_contain_text('Верно')
  expect(p.get_by_role('link',name='Проверка факта',exact=True)).to_have_attribute('href',q['reference'])
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  assert not errs,errs
  p.screenshot(path=f'/workspace/shared/tusnya-v16-foundations/validation/quality31-{w}.png')
  p.close();print(w,'actual quality question, exact new narration fallback, auto timer, answer/source PASS',flush=True)
 b.close()
