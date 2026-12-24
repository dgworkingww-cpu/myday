"""Real built ordinary TUSNYA feedback. Restrict exact festive decks via saved
ratings to prove ordering, next-party exclusion, depletion/restore, and privacy.
No server calls; mocked Telegram init only."""
import os,json,subprocess,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
DIST=Path(os.environ.get("TUSNYA_DIST",str(ROOT/"dist"))).resolve()
OUT=Path(os.environ.get("SCREEN_DIR",str(ROOT/"quick-rating-screens")));OUT.mkdir(parents=True,exist_ok=True)
URL="https://tusnya.test/myday/next/tusnya.html"
DATA=json.loads(subprocess.check_output(["node","--experimental-strip-types","--input-type=module","-e",r'''
import {moodPrompts} from './src/games/party-data.ts';
import {flagGroups,syncGroups,identityGroups,freshDeck} from './src/games/fresh-data.ts';
import {quickCardId,neverPromptBody} from './src/games/quick-deck-history.ts';
const mood='holiday',r=()=>.5,raw={truth:moodPrompts('truth',mood),dare:moodPrompts('dare',mood),never:moodPrompts('never',mood),who:moodPrompts('who',mood),flag:freshDeck(flagGroups,mood,r),sync:freshDeck(syncGroups,mood,r).map(c=>c.prompt),identity:freshDeck(identityGroups,mood,r).map(c=>c[0])};
console.log(JSON.stringify(Object.fromEntries(Object.entries(raw).map(([game,prompts])=>{
 let list=[...new Map(prompts.map(p=>[quickCardId(p),{id:quickCardId(p),prompt:p,shown:game==='never'?neverPromptBody(p):p}])).values()];const n=game==='identity'?4:2;if(list.length<n+1)throw Error(game+' insufficient test pool');return [game,{list,seed:Object.fromEntries(list.slice(1).map((v,i)=>[v.id,i<n-1?'boring':'repeat'])),all:Object.fromEntries(list.map(v=>[v.id,'repeat']))}];
}))));
'''],cwd=ROOT))
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def key(game):return f'tusnya:quick-rating:v1:{game}:user:123'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [int(x) for x in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for game in os.environ.get('TEST_GAMES','truth,dare,never,who,flag,sync,identity').split(','):
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(20000)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   seed={key(game):DATA[game]['seed']}
   if game in ('truth','dare'):
    other='truth' if game=='dare' else 'dare';seed[key(other)]=DATA[other]['all']
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};const seed='+json.dumps(seed,ensure_ascii=False)+';for(const [k,v] of Object.entries(seed)){if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify(v));}')
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   def btn(s):return p.get_by_role('button',name=s,exact=True)
   def start_button():return p.get_by_role('button',name=re.compile('^Играть$')) if game in ('flag','sync','identity') else btn('Первый вопрос') if game=='who' else btn('Начать')
   def setup():
    p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="'+('truth' if game=='dare' else game)+'"]').click()
    if game in ('who','flag','sync'):p.get_by_text('На одном телефоне',exact=True).click()
    expect(p.locator('.qcf-deck-note').first).to_be_visible()
   def read_prompt():
    if game in ('truth','dare'):
     expect(btn('Правда' if game=='dare' else 'Действие')).to_be_disabled();btn('Правда' if game=='truth' else 'Действие').click()
    if game=='identity':
     expect(p.locator('.qcf')).to_have_count(0);btn('Остальные готовы посмотреть').click();expect(p.locator('.qcf')).to_have_count(0)
    t=p.locator('.fg-stage h2' if game in ('flag','sync','identity') else '.pg-stage h2').inner_text();return t.split('\n')[-1] if game=='never' else t
   def public_rating():
    if game=='identity':
     btn('Скрыть слово и начать').click();expect(p.locator('.qcf')).to_have_count(0);btn('Сдаюсь / пропустить').click()
    elif game in ('who','never','flag','sync'):
     expect(p.locator('.qcf')).to_be_visible()
     btn('Голосование' if game=='who' else 'Тайное голосование' if game=='never' else 'Голосовать').click()
     for _ in range(3):
      expect(p.locator('.qcf')).to_have_count(0);btn('Мне можно смотреть').click();expect(p.locator('.qcf')).to_have_count(0)
      btn('Воздержаться' if game=='who' else 'Не хочу отвечать' if game=='never' else 'Пропустить голос').click()
    expect(p.locator('.qcf')).to_have_count(1)
   setup();expect(start_button()).to_be_enabled();expect(p.locator('.qcf-deck-note').filter(has_text='Доступно '+str(4 if game=='identity' else 2)+' из')).to_be_visible()
   start_button().click();first=read_prompt();assert first==DATA[game]['list'][0]['shown'],(game,first,DATA[game]['list'][0]['shown'])
   public_rating();q=p.locator('.qcf');expect(q.get_by_role('button',name='Класс')).to_be_enabled();q.get_by_role('button',name='Класс').click();expect(q.get_by_role('button',name='Класс')).to_have_attribute('aria-pressed','true');q.get_by_role('button',name='Скучно').click();expect(q.get_by_role('button',name='Класс')).to_have_attribute('aria-pressed','false');q.get_by_role('button',name='Уже было').click();expect(q.get_by_role('button',name='Уже было')).to_have_attribute('aria-pressed','true');expect(q.get_by_role('status')).to_contain_text('следующей партии')
   # All controls are real targets; stored payload cannot expose responses/names/prompts.
   assert q.locator('button').evaluate_all('(xs)=>xs.every(x=>x.getBoundingClientRect().height>=44)')
   stored=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key(game));assert stored[DATA[game]['list'][0]['id']]=='repeat';assert all(re.fullmatch(r'q1-[0-9a-f]{16}-[0-9]+',k) and v in ('great','boring','repeat') for k,v in stored.items());assert first not in json.dumps(stored,ensure_ascii=False)
   # Rating leaves the currently displayed card/phase intact.
   expect(q.get_by_role('button',name='Уже было')).to_have_attribute('aria-pressed','true');q.scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-{game}-rating.png'))
   setup();expect(start_button()).to_be_enabled();start_button().click();second=read_prompt();allowed=DATA[game]['list'][1:4 if game=='identity' else 2];assert second in [x['shown'] for x in allowed] and second!=first,(game,second)
   public_rating();p.locator('.qcf').get_by_role('button',name='Уже было').click()
   if game=='identity':expect(btn('Следующий игрок')).to_be_visible()
   setup();expect(start_button()).to_be_disabled();expect(p.locator('.qcf-deck-note').filter(has_text='Не хватает карточек').first).to_be_visible();p.locator('.qcf-deck-note').filter(has_text='Доступно '+str(2 if game=='identity' else 0)+' из').first.scroll_into_view_if_needed();p.screenshot(path=str(OUT/f'{w}-{game}-exhausted.png'))
   restore=p.get_by_role('button',name='Вернуть отмеченные · '+('Правда' if game=='truth' else 'Действие'),exact=True) if game in ('truth','dare') else btn('Вернуть отмеченные')
   restore.click();expect(start_button()).to_be_enabled()
   if game in ('truth','dare'):assert all(v=='repeat' for v in p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key(other)).values())
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors
   print(w,game,'real feedback, privacy phases, boring order, next exclusion, exhaustion and restore PASS',flush=True);p.close()
 b.close()
