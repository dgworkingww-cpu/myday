"""Actual built 4 timed games. Ratings only after a turn; next-party exclusion.
Tests use published holiday card IDs and mocked Telegram startup."""
import os,json,subprocess,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
DIST=Path(os.environ.get('TUSNYA_DIST',str(ROOT/'dist'))).resolve()
OUT=Path(os.environ.get('SCREEN_DIR',str(ROOT/'round-rating-screens')));OUT.mkdir(parents=True,exist_ok=True)
DATA=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',r'''
import {moodPrompts} from './src/games/party-data.ts';
import {wrongGroups,trendingDeck} from './src/games/trending-data.ts';
import {quickCardId} from './src/games/quick-deck-history.ts';
const raw={charades:moodPrompts('charades','holiday'),alias:moodPrompts('alias','holiday').map(c=>c.word),five:moodPrompts('five','holiday'),wrong:trendingDeck(wrongGroups,'holiday',()=>.5).map(c=>c[0])};
console.log(JSON.stringify(Object.fromEntries(Object.entries(raw).map(([g,ps])=>{const list=[...new Map(ps.map(p=>[quickCardId(p),{id:quickCardId(p),prompt:p}])).values()];const n=g==='wrong'?6:g==='five'?5:3;return[g,{list,seed:Object.fromEntries(list.slice(1).map((v,i)=>[v.id,i<n-1?'boring':'repeat'])),all:Object.fromEntries(list.map(v=>[v.id,'repeat']))}]}))));
'''],cwd=ROOT))
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def key(g):return f'tusnya:quick-rating:v1:{g}:user:123'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [int(x) for x in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for g in os.environ.get('TEST_GAMES','charades,alias,five,wrong').split(','):
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(12000)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};const seed='+json.dumps({key(g):DATA[g]['seed']},ensure_ascii=False)+';for(const [k,v] of Object.entries(seed)){if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify(v));}')
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   def btn(s):return p.get_by_role('button',name=s,exact=True)
   def setup():
    p.goto('https://tusnya.test/myday/next/tusnya.html',wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{g}"]').click()
    if g=='wrong':btn('Продолжить').click()
    expect(p.locator('.qcf-deck-note').first).to_be_visible()
   def play():
    btn('Играть').click()
    if g=='five':btn('Старт').click()
    elif g=='wrong':btn('Начать блиц').click();btn('Старт').click()
    elif g=='charades':btn('Начать показ').click()
    else:btn('Начать').click()
    expect(p.locator('.qcf-review')).to_have_count(0)
    return p.locator('.tg-stage h2' if g=='wrong' else '.pg-stage h2').inner_text()
   setup();first=play();assert first==DATA[g]['list'][0]['prompt'],(g,first)
   p.screenshot(path=str(OUT/f'{w}-{g}-live.png'))
   if g=='five':btn('Все три названы').click()
   elif g=='wrong':
    btn('Неправильно! +1').click();p.wait_for_timeout(350);expect(p.locator('.qcf-review')).to_have_count(0);btn('Пропустить вопрос').click();p.wait_for_timeout(350);btn('Пропустить вопрос').click()
   else:
    btn('Угадали').click();expect(p.locator('.qcf-review')).to_have_count(0);btn('Закончить ход').click();btn('Закончить ход').click()
   d=p.locator('.qcf-review');expect(d).to_be_visible();expect(d.locator('.qcf')).not_to_be_visible();d.locator('summary').click();expect(d.locator('.qcf')).to_be_visible();expect(d.locator('.qcf-review-prompt')).to_have_text(first)
   if g in ('charades','alias','wrong'):expect(d.locator('select')).to_be_visible();assert d.locator('option').count()>=2
   d.get_by_role('button',name='Уже было',exact=True).click();expect(d.get_by_role('button',name='Уже было',exact=True)).to_have_attribute('aria-pressed','true');expect(d.locator('.qcf-review-prompt')).to_have_text(first)
   print('button geometry',d.locator('button').evaluate_all('(xs)=>xs.map(x=>[x.innerText,x.getBoundingClientRect().height,x.clientWidth,x.scrollWidth])'),flush=True);d.scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-{g}-review.png'));assert d.locator('button').evaluate_all('(xs)=>xs.every(x=>x.getBoundingClientRect().height>=44&&x.scrollWidth<=x.clientWidth+1)');assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   stored=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key(g));assert stored[DATA[g]['list'][0]['id']]=='repeat';assert all(re.fullmatch(r'q1-[0-9a-f]{16}-[0-9]+',k) and v in ('great','boring','repeat') for k,v in stored.items());assert first not in json.dumps(stored,ensure_ascii=False)
   d.scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-{g}-review.png'))
   setup();second=play();assert second!=first,(g,second)
   # Explicitly exhaust the finite deck and restore without changing themes.
   p.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[key(g),DATA[g]['all']]);setup();expect(btn('Играть')).to_be_disabled();btn('Вернуть отмеченные').click();expect(btn('Играть')).to_be_enabled();assert not errors,errors
   print(w,g,'timer controls, public review, next exclusion, exhaustion & restore PASS',flush=True);p.close()
 b.close()
