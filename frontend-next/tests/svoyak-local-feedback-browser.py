"""Actual built Svoyak local typed clue + final reveal. No real audio/network."""
import json,os,subprocess,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True);URL='https://tusnya.test/myday/next/tusnya.html'
KEY='tusnya:myday-svoyak-s01-v1';RATING='tusnya:quick-rating:v1:svoyak:user:123';HISTORY='tusnya:quick-seen:v1:svoyak:user:123'
DATA=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',r'''
import {localDeck} from './src/games/local-youth.ts';import {newGame} from './src/games/svoyak.ts';import {quickCardId} from './src/games/quick-deck-history.ts';import {localSeenId,preferLocalBoardSeed} from './src/games/svoyak-local-feedback.ts';
const base=newGame('solo',[],true,22,30,'party-inline-v22','party',[]),board=localDeck(base),clue=board.groups[0].clues[3],rated={[quickCardId(clue.prompt)]:'repeat'},next=preferLocalBoardSeed(base,localDeck,rated,[localSeenId(clue.prompt)]);const finalGame={...newGame('party',['Тест А','Тест Б'],false,22,30,'party-inline-v22','party',[]),phase:'finalStake',seen:Array.from({length:30},(_,i)=>i)};
console.log(JSON.stringify({base,clue,clueId:quickCardId(clue.prompt),seenId:localSeenId(clue.prompt),nextSeed:next.seed,finalGame,final:localDeck(finalGame).final,finalId:quickCardId(localDeck(finalGame).final.prompt)}));
'''],cwd=ROOT))
def route(r):
 p=urlparse(r.request.url)
 if 'studio-voice' in p.path:
  if p.path.endswith('manifest.json'):return r.fulfill(json={})
  return r.abort()
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(DIST/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000)
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('''Math.random=()=>22/4294967296;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};window.spoken=[];Object.defineProperty(window,'speechSynthesis',{value:{cancel(){},getVoices(){return []},speak(u){window.spoken.push(u.text);setTimeout(()=>{u.onstart?.();setTimeout(()=>u.onend?.(),400)},100)}}});window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};''')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  def btn(s):return p.get_by_role('button',name=s,exact=True)
  def stored(k=KEY):return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',k)
  def lobby():p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click()
  def rating():return p.locator('.qcf')
  def geometry():
   assert rating().locator('button').evaluate_all('xs=>xs.every(x=>x.getBoundingClientRect().height>=44&&x.scrollWidth<=x.clientWidth+1)');assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  lobby();btn('Играть').click();p.locator('[data-mood="party"]').click();btn('Ведущий').click();btn('Открыть табло').click();assert stored()['seed']==22
  p.locator('.game-values button').nth(3).click();
  if btn('Показать вопрос').is_visible():btn('Показать вопрос').click()
  expect(p.get_by_text(DATA['clue']['prompt'],exact=True)).to_be_visible();expect(rating()).to_have_count(0);expect(p.get_by_role('group',name='Варианты ответа')).to_have_count(0);expect(p.get_by_role('textbox',name='Напиши ответ')).to_be_disabled();p.screenshot(path=str(OUT/f'{w}-typed-clue.png'))
  btn('Готов отвечать').click();btn('Начать отсчёт').click();expect(rating()).to_have_count(0);p.get_by_role('textbox',name='Напиши ответ').fill(DATA['clue']['choices'][DATA['clue']['answer']]);btn('Отправить ответ').click();expect(p.locator('.game-explanation')).to_contain_text('Верно');expect(rating()).to_be_visible();before=stored();rating().get_by_role('button',name='Уже было',exact=True).click();expect(rating().get_by_role('status')).to_contain_text('может повториться');assert stored()==before;assert stored(RATING)=={DATA['clueId']:'repeat'};assert stored(HISTORY)==[DATA['seenId']];geometry();rating().scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-revealed-rating.png'))
  # Reload continues the exact existing board/result, no re-ranking or score leak.
  lobby();btn('Продолжить').click();expect(rating().get_by_role('button',name='Уже было',exact=True)).to_have_attribute('aria-pressed','true');assert stored()==before
  btn('К табло').click();assert stored()['seed']==22;btn('К «Свояку»').click();btn('Новая партия').click();p.locator('[data-mood="party"]').click();btn('Открыть табло').click();btn('Да, начать заново').click();next=stored();assert next['seed']==DATA['nextSeed']!=22;assert next['mood']=='party' and next['themes24']==[];expect(rating()).to_have_count(0);p.screenshot(path=str(OUT/f'{w}-new-board.png'))
  # A separately restored 2-player final cannot expose rating before everyone answers.
  p.evaluate('([k,g])=>localStorage.setItem(k,JSON.stringify(g))',[KEY,DATA['finalGame']]);lobby();btn('Продолжить').click();expect(rating()).to_have_count(0)
  for i in range(2):
   btn('Показать вопрос').click();expect(rating()).to_have_count(0);p.get_by_role('button',name=DATA['final']['choices'][DATA['final']['answer']],exact=True).click()
   if i==0:expect(rating()).to_have_count(0);assert stored()['phase']=='finalStake'
  expect(rating()).to_be_visible();end=stored();assert end['phase']=='end';rating().get_by_role('button',name='Класс',exact=True).click();assert stored()==end;assert stored(RATING)=={DATA['clueId']:'repeat',DATA['finalId']:'great'};assert all(re.fullmatch(r'q1 [a-f0-9]{16} [1-9][0-9]{0,2}',v) for v in stored(HISTORY));geometry();rating().scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-final-rating.png'))
  assert not errors,errors;print(w,'typed/reading gate, revealed rating, exact persisted board/score, new seed, all-player final reveal, hashed storage and geometry PASS',flush=True);p.close()
 b.close()
