"""Actual packaged video error resilience, no media playback/network."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);MODE=os.environ.get('MODE','after');URL='https://tusnya.test/myday/next/tusnya.html';KEY='tusnya:myday-svoyak-s01-v1'
DATA=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',r'''
import {newGame,eventAt} from './src/games/svoyak.ts';import {localDeck} from './src/games/local-youth.ts';const game=newGame('solo',[],true,0,30,'party-inline-v22','party',[]),d=localDeck(game);let id=d.groups.flatMap((c,i)=>c.clues.map((q,j)=>({q,id:i*5+j}))).find(({q,id})=>q.media?.kind==='video'&&!eventAt(id,game.seed)).id;console.log(JSON.stringify({game,id}));
'''],cwd=ROOT))
def route(r):
 p=urlparse(r.request.url)
 if 'studio-voice' in p.path:return r.fulfill(json={}) if p.path.endswith('manifest.json') else r.abort()
 if p.path.endswith(('.mp4','.mp3','.m4a','.ogg','.wav','.webm')):return r.abort()
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(DIST/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000)
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem('+json.dumps(KEY)+',JSON.stringify('+json.dumps(DATA['game'],ensure_ascii=False)+'));');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Продолжить',exact=True).click();p.locator('.game-values button').nth(DATA['id']).click();expect(p.locator('.mm16-error')).to_be_visible(timeout=16000);assert p.locator('.qcf').count()==0;assert p.locator('.game-choices button').evaluate_all('xs=>xs.length===4&&xs.every(x=>x.disabled)');g=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',KEY);assert g['turn']['deadline']==0;assert g['teams'][0]['score']==0;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(OUT/f'{MODE}-{w}-video-error.png'),full_page=True);p.locator('.mm16-error').get_by_role('button',name='Пропустить',exact=True).click();expect(p.locator('.game-explanation')).to_contain_text('Вопрос пропущен');g=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',KEY);assert g['turn']['outcome']=='skip' and g['teams'][0]['score']==0 and g['turn']['deadline']==0;assert not errors,errors;print(w,MODE,'unavailable video gate, no timer or answer, explicit skip without score PASS',flush=True);p.close()
 b.close()
