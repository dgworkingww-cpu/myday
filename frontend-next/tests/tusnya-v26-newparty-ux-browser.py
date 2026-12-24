"""V25 baseline / V26 candidate mobile UX audit. Actual static packaged entry.
No Telegram network or backend, only mocked startup. Baseline records defects.
"""
import os,json,subprocess,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
DATA=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"import {newPartyDeck} from './src/games/new-party-data.ts';import {quickCardId} from './src/games/quick-deck-history.ts';console.log(JSON.stringify(Object.fromEntries(['auction','court'].map(g=>[g,newPartyDeck(g,'holiday').map(p=>({prompt:p,id:quickCardId(p)}))]))));"],cwd=ROOT))
MODE=os.environ.get('MODE','after'); URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def inspect(p,width,game,scene):
 details=p.locator('.np-root button:visible').evaluate_all('xs=>xs.filter(x=>!x.disabled).map(x=>({text:(x.innerText||x.getAttribute("aria-label")||"").trim(),w:Math.round(x.getBoundingClientRect().width*10)/10,h:Math.round(x.getBoundingClientRect().height*10)/10,overflow:x.scrollWidth>x.clientWidth+1})).filter(x=>x.w<43.9||x.h<43.9||x.overflow)')
 overflow=p.evaluate('document.documentElement.scrollWidth>innerWidth+1');p.screenshot(path=str(OUT/f'{MODE}-{width}-{game}-{scene}.png'),full_page=True);print(json.dumps({'width':width,'game':game,'scene':scene,'small_or_bad':details,'pageOverflow':overflow},ensure_ascii=False),flush=True)
 if MODE=='after':assert not details and not overflow,(game,scene,details)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for game in os.environ.get('TEST_GAMES','ranking,story,auction,court').split(','):
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p.set_default_timeout(12000)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};');errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   def btn(s):return p.get_by_role('button',name=s,exact=True)
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click();p.locator('.np-root').wait_for(state='visible')
   btn('+ Игрок').click();inspect(p,w,game,'setup');buttons=p.locator('.np-name button');print('removeLabels',buttons.evaluate_all('xs=>xs.map(x=>x.getAttribute("aria-label"))'),flush=True)
   if MODE=='after':assert buttons.evaluate_all('xs=>xs.every(x=>!!x.getAttribute("aria-label"))')
   original=p.get_by_role('textbox',name='Игрок 2',exact=True).input_value();p.get_by_role('textbox',name='Игрок 2',exact=True).fill(p.get_by_role('textbox',name='Игрок 1',exact=True).input_value());expect(btn('Играть')).to_be_disabled();inspect(p,w,game,'duplicate');print('invalidMessage',p.locator('.np-roster-error').count(),flush=True)
   if MODE=='after':expect(p.locator('.np-roster-error')).to_contain_text('совпадают')
   else:assert p.locator('.np-roster-error').count()==0
   p.get_by_role('textbox',name='Игрок 2',exact=True).fill(original)
   btn('Играть').click();inspect(p,w,game,'ready');assert p.locator('.qcf-review').count()==0
   if game in ('ranking','story'):
    btn('Телефон у меня').click();inspect(p,w,game,'secret');assert p.locator('.qcf-review').count()==0
    if game=='ranking':btn('10').click()
    else:p.get_by_role('textbox',name='Твой поворот').fill('Личное тестовое признание')
   elif game=='court':btn('Начать защиту').click();inspect(p,w,game,'defense')
   else:btn('Назову 1').click();inspect(p,w,game,'bid')
   # Current one-tap skip destroys in-progress round; after fix confirmation can be cancelled.
   btn('Пропустить раунд').click();inspect(p,w,game,'skip')
   if MODE=='before':assert p.locator('.np-card h2').inner_text()=='Итоги'
   else:
    expect(p.get_by_role('alertdialog',name='Пропустить раунд?')).to_be_visible();btn('Продолжить раунд').click();expect(p.get_by_role('alertdialog')).to_have_count(0)
    if game=='ranking':expect(btn('10')).to_have_attribute('aria-pressed','true')
    if game=='story':expect(p.get_by_role('textbox',name='Твой поворот')).to_have_value('Личное тестовое признание')
    btn('Пропустить раунд').click();btn('Да, пропустить').click();expect(p.locator('.np-card h2')).to_have_text('Итоги')
    # Skipped rounds aren't given a feedback action, so private inputs never surface.
    assert p.locator('.qcf-review').count()==0
    if game in ('auction','court'):
     btn('Следующий раунд').click();prompt=p.locator('.np-card h2').inner_text();assert prompt in [x['prompt'] for x in DATA[game]]
     if game=='auction':
      btn('Назову 1').click()
      for _ in range(3):btn('Пас').click()
      p.get_by_role('textbox',name='Ответы через запятую').fill('Проверочный ответ');btn('Готово').click();btn('Все подходят, ставка выполнена').click()
     else:
      btn('Начать защиту').click();btn('Защита окончена').click()
      for _ in range(3):
       assert p.locator('.qcf-review').count()==0;btn('Телефон у меня').click();assert p.locator('.qcf-review').count()==0;btn('Оправдать').click()
     expect(p.locator('.np-card h2')).to_have_text('Итоги');d=p.locator('.qcf-review');expect(d).to_be_visible();d.locator('summary').click();expect(d.locator('.qcf-review-prompt')).to_have_text(prompt)
     score_before=p.locator('.np-score').inner_text();d.get_by_role('button',name='Уже было',exact=True).click();assert p.locator('.np-score').inner_text()==score_before
     key=f'tusnya:quick-rating:v1:{game}:user:123';stored=p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',key);rated=next(x['id'] for x in DATA[game] if x['prompt']==prompt);assert stored=={rated:'repeat'};assert 'Проверочный ответ' not in json.dumps(stored,ensure_ascii=False)
     inspect(p,w,game,'rated');remaining=next(x for x in DATA[game] if x['id']!=rated);p.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[key,{x['id']:'repeat' for x in DATA[game] if x['id']!=remaining['id']}]);p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click();expect(p.locator('.qcf-deck-note')).to_contain_text('Партия будет короче');btn('Играть').click();expect(p.locator('.np-card h2')).to_have_text(remaining['prompt'])
     p.evaluate('([k,v])=>localStorage.setItem(k,JSON.stringify(v))',[key,{x['id']:'repeat' for x in DATA[game]}]);p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click();expect(btn('Играть')).to_be_disabled();btn('Вернуть отмеченные').click();expect(btn('Играть')).to_be_enabled()
   assert not errors,errors;print(w,game,'PASS',flush=True);p.close()
 b.close()
