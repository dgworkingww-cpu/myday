"""Actual local selectors and legacy quick-history preservation for all seven V39 ordinary cards."""
import os,json,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ.get('QA_OUT','/tmp'));OUT.mkdir(parents=True,exist_ok=True)
js=r"""import {ordinaryChangesV43} from './src/games/editorial-ordinary-v43.ts';import {moodPrompts} from './src/games/party-data.ts';import {newPartyDeck} from './src/games/new-party-data.ts';import {freshDeck,flagGroups} from './src/games/fresh-data.ts';import {trendingDeck,imposterGroups} from './src/games/trending-data.ts';import {quickPairKey} from './src/games/quick-pair-key.ts';const normalize=s=>s.normalize('NFKC').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim().slice(0,480);const deck=x=>x.game==='ranking'?newPartyDeck('ranking',x.mood):x.game==='flag'?freshDeck(flagGroups,x.mood,()=>.999999):x.game==='imposter'?trendingDeck(imposterGroups,x.mood,()=>.999999):moodPrompts(x.game,x.mood);const key=(x,c)=>normalize(x.game==='imposter'?quickPairKey(c):c);console.log(JSON.stringify(ordinaryChangesV43.filter(x=>["charades","five","lie","who"].includes(x.game)).map(x=>({...x,oldKey:key(x,x.beforePayload),newKey:key(x,x.afterPayload),history:[...deck(x).filter(c=>JSON.stringify(c)!==JSON.stringify(x.afterPayload)),x.beforePayload].map(c=>key(x,c))}))));"""
rows=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',js],cwd=ROOT/'frontend-next'))
url='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'), args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [320,390]:
  for row in rows:
   game=row['game'];p=b.new_page(viewport={'width':width,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(30000);p.route('**/*',route);key='tusnya:quick-seen:v1:'+game+':user:345'
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};Math.random=()=>.99999;localStorage.setItem('+json.dumps(key)+','+json.dumps(json.dumps(row['history'],ensure_ascii=False))+');')
   if game=='imposter':p.add_init_script('localStorage.setItem("tusnya:company:v1:user:345",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));')
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   localmode=p.locator('.tusnya-mode-button[data-mode="local"]')
   if localmode.count():localmode.click()
   p.locator('.tusnya-mood-card[data-mood="'+row['mood']+'"]').click()
   if game=='imposter':p.get_by_role('button',name='Продолжить',exact=True).click()
   p.get_by_role('button',name='Первый вопрос' if game=='who' else 'Играть',exact=True).click()
   if game=='charades':p.get_by_role('button',name='Начать показ',exact=True).click()
   elif game=='five':p.get_by_role('button',name='Старт',exact=True).click()
   elif game=='ranking':p.get_by_role('button',name='Телефон у меня',exact=True).click()
   elif game=='lie':
    p.get_by_role('button',name='Готов писать',exact=True).click();p.get_by_role('button',name='💡 Подкинь идею',exact=True).click()
   if game=='imposter':
    words=[]
    for j in range(3):
     p.get_by_role('button',name='Мне можно смотреть',exact=True).click();word=p.locator('.tg-stage h2').inner_text();words.append(word);assert word in row['afterPayload'];assert not any(p.get_by_text(v,exact=True).count() for v in row['afterPayload'] if v!=word);p.get_by_role('button',name='Запомнил — скрыть',exact=True).click()
    assert set(words)==set(row['afterPayload']);assert not any(p.get_by_text(v,exact=True).count() for v in row['afterPayload'])
   else:
    expect(p.get_by_text(row['afterPayload'],exact=True)).to_be_visible()
    assert not p.get_by_text(row['beforePayload'],exact=True).count()
   p.wait_for_function('(x)=>JSON.parse(localStorage.getItem(x.key)||"[]").includes(x.target)',arg={'key':key,'target':row['newKey']})
   saved=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key);assert row['oldKey'] in saved and row['newKey'] in saved
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors;p.screenshot(path=str(OUT/f'{game}-{row["mood"]}-{width}.png'),full_page=True)
   print(width,game,row['mood'],'exact revised visible, old absent, old history retained and new recorded PASS',flush=True);p.close()
 b.close()
