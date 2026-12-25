"""Actual built local Spy photo mode: private roles, media error, full rounds, no public leak."""
import os,re,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['TUSNYA_SCREENSHOTS']);OUT.mkdir(exist_ok=True,parents=True)
DATA=Path(__file__).resolve().parents[1]/'src/games/spy-photo-deck.ts'
data=json.loads(DATA.read_text().split('export const SPY_PHOTOS:readonly SpyPhotoScene[]=',1)[1].split(';\nexport function',1)[0]);by_file={s['file']:s for s in data}
URL='https://tusnya.test/myday/next/tusnya.html';NAMES=['Аня','Боря','Вика']
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def hidden(p):
 assert p.locator('.spy-photo-location,.spy-photo-cue').count()==0
 dom=p.locator('.pg-root').inner_html()
 assert '/spy-locations/' not in dom and 'commons.wikimedia.org' not in dom and 'creativecommons.org' not in dom
 for s in data:
  assert s['label'] not in dom and s['alt'] not in dom and s['file'] not in dom
def snap(p,w,k):overflow(p);p.screenshot(path=str(OUT/f'{w}-{k}.png'),full_page=False)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1','--mute-audio'])
 for w in (320,390):
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000);expect.set_options(timeout=30000)
  requests=[];errors=[];blocked={'value':False};p.on('pageerror',lambda e:errors.append(str(e)))
  def route(r):
   u=urlparse(r.request.url)
   if u.netloc=='telegram.org':return r.fulfill(body='')
   if u.path.endswith('backend-config.js'):return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
   if '/spy-locations/' in u.path:
    fn=u.path.rsplit('/',1)[1];assert fn in by_file;requests.append(fn)
    if blocked['value']:return r.abort()
   if re.search(r'\.(mp3|wav|m4a|ogg|aac|mp4|webm)$',u.path):return r.abort()
   if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
    f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
    if f.is_file() and ROOT in f.parents:return r.fulfill(path=f,headers={'Cache-Control':'no-store'})
   return r.abort()
  p.route('**/*',route);p.add_init_script('Math.random=()=>.45;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Аня","Боря","Вика"]));localStorage.setItem("tusnya:quick-seen:v1:spy:user:123",JSON.stringify(["standalone-sentinel"]));')
  B=lambda t:p.get_by_role('button',name=t,exact=True)
  def enter():
   p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=spy]').click();p.locator('[data-mode=local]').click();expect(B('Обычные локации')).to_be_visible()
  enter();assert not requests;assert p.locator('[data-mood]').count()>0
  B('Фотолокации · 5 реальных фото').click();assert p.locator('[data-mood]').count()==0;assert p.get_by_text('Конструктор тем · пилот',exact=True).count()==0;assert not requests;expect(p.get_by_text('Осталось новых фотолокаций: 5 из 5.',exact=False)).to_be_visible();p.get_by_role('button',name='Раздать фотороли').scroll_into_view_if_needed();snap(p,w,'setup')
  # Failed preflight must not expose role(s) or original cue; retry is explicit.
  blocked['value']=True;p.get_by_role('button',name='Раздать фотороли').click();expect(p.get_by_role('heading',name='Не удалось открыть фото')).to_be_visible();hidden(p);snap(p,w,'preflight-error');blocked['value']=False;B('Повторить загрузку').click();expect(B('Показать мою роль')).to_be_visible();hidden(p)
  seen=[]
  def run_round(r):
   photo=None;spy=None;roles=[]
   for seat in range(3):
    expect(B('Показать мою роль')).to_be_visible();hidden(p);B('Показать мою роль').click()
    if p.get_by_role('heading',name='Ты шпион',exact=True).is_visible():
     spy=seat;hidden(p);snap(p,w,f'spy-{r}')
    else:
     expect(p.get_by_role('heading',name='Запомни место')).to_be_visible()
     img=p.locator('.spy-photo-location img');expect(img).to_be_visible();expect(p.locator('.spy-photo-cue')).to_be_visible();assert img.evaluate('(m)=>m.complete&&m.naturalWidth>0')
     filename=urlparse(img.get_attribute('src')).path.rsplit('/',1)[1];s=by_file[filename];assert img.get_attribute('alt')==s['alt'];assert p.get_by_role('link',name='Источник',exact=True).get_attribute('href')==s['source'];assert p.locator('.spy-photo-location figcaption').inner_text().find(s['author'])>=0;assert s['label'] not in p.locator('.pg-secret h2').inner_text()
     role=p.locator('.pg-secret>p').first.inner_text();assert role not in roles;roles.append(role)
     assert photo is None or photo==filename;photo=filename
     if r==0 and seat==0:snap(p,w,'civilian')
    button=p.get_by_role('button',name='Скрыть карточку и начать' if seat==2 else 'Скрыть карточку и передать',exact=True);expect(button).to_be_enabled();button.click();hidden(p)
   assert spy is not None and photo and len(roles)==2
   expect(p.get_by_role('heading',name='Кто здесь шпион?')).to_be_visible();hidden(p)
   if r==0:snap(p,w,'discussion')
   p.get_by_role('button',name='Переходим к голосованию').click()
   for seat in range(3):
    hidden(p);B('Голосовать').click();hidden(p)
    if seat==spy:B('Воздержаться').click()
    else:p.locator('.pg-votes button').nth(spy).click()
   expect(p.get_by_role('heading',name='Шпион раскрыт!')).to_be_visible();img=p.locator('.spy-photo-location img');expect(img).to_be_visible();assert urlparse(img.get_attribute('src')).path.rsplit('/',1)[1]==photo;assert by_file[photo]['label'] in p.locator('.pg-spy-unsealed').inner_text()
   if r==0:snap(p,w,'reveal')
   assert photo not in seen;seen.append(photo);assert 'standalone-sentinel' in p.evaluate('localStorage.getItem("tusnya:quick-seen:v1:spy:user:123")');assert all(s['file'] not in p.evaluate('JSON.stringify(localStorage)') for s in data)
  # All five distinct locations in one session, no silent repeats.
  for r in range(5 if w==320 else 1):
   if r:B('Новый фотораунд').click()
   run_round(r)
  if w==320:assert len(set(seen))==5;expect(B('Повторить колоду фото')).to_be_visible();snap(p,w,'exhausted')
  # Return to normal category: previous mood controls and standard role round remain.
  B('Изменить игроков').click();B('Обычные локации').click();assert p.locator('[data-mood]').count()>0;before=len(requests);p.locator('[data-mood=party]').click();B('Раздать роли').click();expect(B('Показать мою роль')).to_be_visible();B('Показать мою роль').click();assert p.locator('.spy-photo-location').count()==0;assert len(requests)==before
  assert not errors,errors;overflow(p);print('PASS',w,'full photo rounds',len(seen),'distinct',len(set(seen)),'media req',len(requests),'ordinary preserved, hidden',flush=True);p.close()
 b.close()
