"""Actual packaged setup/board on 320/390. Before/after mode; mocked Telegram only."""
import os,json,subprocess,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True);MODE=os.environ.get('MODE','after');URL='https://tusnya.test/myday/next/tusnya.html'
KEY='tusnya:myday-svoyak-s01-v1';RATING='tusnya:quick-rating:v1:svoyak:user:123';HISTORY='tusnya:quick-seen:v1:svoyak:user:123';OTHER_R='tusnya:quick-rating:v1:truth:user:123';OTHER_H='tusnya:quick-seen:v1:truth:user:123';OTHER_USER='tusnya:quick-rating:v1:svoyak:user:456'
DATA=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',r'''
import {newGame} from './src/games/svoyak.ts';import {localDeck} from './src/games/local-youth.ts';import {quickCardId} from './src/games/quick-deck-history.ts';import {localSeenId} from './src/games/svoyak-local-feedback.ts';const game=newGame('solo',[],true,7,30,'party-inline-v22','holiday',[]),board=localDeck(game),prompt=board.groups[0].clues[0].prompt;console.log(JSON.stringify({game,rating:{[quickCardId(prompt)]:'repeat'},history:[localSeenId(prompt)],titles:board.groups.map(g=>g.title)}));
'''],cwd=ROOT))
def route(r):
 p=urlparse(r.request.url)
 if 'studio-voice' in p.path:return r.fulfill(json={}) if p.path.endswith('manifest.json') else r.abort()
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(DIST/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000)
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  seed={KEY:DATA['game'],RATING:DATA['rating'],HISTORY:DATA['history'],OTHER_R:DATA['rating'],OTHER_H:['test-other'],OTHER_USER:DATA['rating']}
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};const seed='+json.dumps(seed,ensure_ascii=False)+';for(const [k,v] of Object.entries(seed)){if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify(v))}');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  def btn(s):return p.get_by_role('button',name=s,exact=True)
  def stored(k):return p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',k)
  def snapshot(scene):p.screenshot(path=str(OUT/f'{MODE}-{w}-{scene}.png'),full_page=True);assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();btn('Новая партия').click();p.locator('[data-mood="party"]').click();d=p.locator('.arena-topics');d.locator('summary').first.click();list=p.get_by_role('group',name='Выбери конкретные темы');all_count=list.locator('button').count();assert all_count>6
  heights=list.locator('button').evaluate_all('xs=>xs.map(x=>Math.round(x.getBoundingClientRect().height*10)/10)');print(w,'theme count',all_count,'min height',min(heights),'sub44',sum(h<43.9 for h in heights),flush=True);snapshot('themes')
  if MODE=='before':
   assert list.locator('[aria-pressed=true]').count()==all_count;list.locator('button').first.click();assert list.locator('[aria-pressed=true]').count()==all_count-1;print(w,'default first tap excludes; to select six requires',all_count-6,'deselections',flush=True);assert min(heights)<44
  else:
   assert min(heights)>=44;btn('Начать новый набор').click();list.locator('button').first.click();assert list.locator('[aria-pressed=true]').count()==1;expect(btn('Открыть табло')).to_be_disabled();d.locator('summary').first.click();expect(d.locator('summary').first).to_contain_text('нужно минимум 6');snapshot('shortage');d.locator('summary').first.click()
   for i in range(1,6):list.locator('button').nth(i).click()
   assert list.locator('[aria-pressed=true]').count()==6;expect(btn('Открыть табло')).to_be_enabled();snapshot('six-selected')
  # Archive opt-in is the existing one-click way to get a shortage. Collapsed detail must explain it.
  p.locator('[data-mood="memes"]').click();
  if not d.evaluate('x=>x.open'):d.locator('summary').first.click()
  d.get_by_text('Архив · только вручную',exact=True).click();archive=p.get_by_role('group',name='Архивные темы');archive.locator('button').first.click();expect(btn('Открыть табло')).to_be_disabled();opacity=float(btn('Открыть табло').evaluate('x=>getComputedStyle(x).opacity'));print(w,MODE,'disabled launch opacity',opacity,flush=True);assert (opacity==1 if MODE=='before' else opacity<.8);d.locator('summary').first.click();snapshot('archive-shortage')
  if MODE=='before':assert 'нужно минимум' not in d.locator('summary').first.inner_text();assert p.get_by_text('Локальные предпочтения',exact=False).count()==0;print(w,'collapsed shortage has no minimum; no prefs reset',flush=True)
  else:
   expect(d.locator('summary').first).to_contain_text('нужно минимум 6');pref=p.locator('.sv-local-preferences');pref.locator('summary').click();expect(pref).to_contain_text('1 оценка');btn('Сбросить оценки и историю').click();btn('Отмена').click();assert stored(RATING)==DATA['rating'] and stored(HISTORY)==DATA['history'];btn('Сбросить оценки и историю').click();snapshot('reset-confirm');btn('Да, сбросить').click();expect(pref.get_by_role('status')).to_contain_text('Текущая партия не изменена');assert not stored(RATING) and not stored(HISTORY);assert stored(KEY)==DATA['game'] and stored(OTHER_R)==DATA['rating'] and stored(OTHER_H)==['test-other'] and stored(OTHER_USER)==DATA['rating'];snapshot('reset-done')
  # Existing save is still the authoritative board after returning without launch.
  btn('К «Свояку»').click();btn('Продолжить').click();assert stored(KEY)==DATA['game'];assert [x.get_attribute('aria-label') for x in p.locator('.game-values').all()]==DATA['titles'];snapshot('old-board');assert not errors,errors;print(w,MODE,'PASS',flush=True);p.close()
 b.close()
