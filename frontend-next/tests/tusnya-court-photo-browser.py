"""Actual compiled Court: six unique real objects, private votes and readiness; no live endpoints."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ.get('TUSNYA_DIST',str(ROOT/'frontend-next/dist'))).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
OUT=Path(os.environ.get('QA_OUT','/tmp'));OUT.mkdir(parents=True,exist_ok=True)
import json
source_rows=json.load(open(os.environ.get('COURT_CANDIDATE',str(ROOT/'frontend-next/src/games/court-photo-media/credits.json'))))
ids={x['file'][:-5] for x in (source_rows['rows'] if isinstance(source_rows,dict) else source_rows)}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,fault in ((320,False),(390,False),(390,True)):
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(30000)
  requests=[]; failures=[False];errs=[]
  def route(r):
   u=urlparse(r.request.url)
   if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
    key=next((x for x in ids if x in u.path),None)
    if key:
     requests.append(key)
     if failures[0]:return r.abort()
    f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
    if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
   return r.abort()
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
  p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=court]').click()
  print(w,'opened court',flush=True)
  def btn(s):return p.get_by_role('button',name=s,exact=True)
  def no_image():assert p.locator('.np-evidence-img').count()==0 and p.locator('.np-evidence-credit').count()==0
  def fit():assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  btn('Фото-улики · '+str(len(ids))+' реальных фото').click();assert p.get_by_text('В финальной речи обыграй хотя бы одну видимую деталь улики.',exact=True).is_visible()
  assert p.locator('.np-deck-count').inner_text()=='Новые фото-улики: '+str(len(ids));assert len(requests)==0
  btn("1" if fault else str(len(ids))).click()
  def storage():return p.evaluate('Object.fromEntries([...Object.keys(localStorage),...Object.keys(sessionStorage)].filter(k=>!/company|catalog/i.test(k)).map(k=>[k,localStorage.getItem(k)||sessionStorage.getItem(k)]))')
  before=storage();btn('Играть').click();no_image();assert len(requests)==0
  seen=set();count=1 if fault else len(ids)
  for i in range(count):
   no_image();assert p.locator('.np-tally').count()==0
   assert p.get_by_text('Вымышленное обвинение игрока.',exact=False).count()>0
   if fault and i==0:failures[0]=True
   btn('Показать улику').click()
   if fault and i==0:
    p.get_by_text('Фото не загрузилось.',exact=False).wait_for();assert btn('Начать защиту').is_disabled();assert p.locator('.np-tally').count()==0
    assert p.locator('.np-evidence-credit').count()==0
    failures[0]=False;btn('Повторить загрузку').click()
   img=p.locator('.np-evidence-img');img.wait_for(state='visible')
   assert img.evaluate('x=>x.complete&&x.naturalWidth>0');url=img.get_attribute('src');key=next(k for k in ids if k in url);assert key not in seen;seen.add(key)
   assert p.locator('.np-evidence-credit a').count()==2
   assert p.locator('.np-evidence-credit a').first.get_attribute('href').startswith('https://commons.wikimedia.org/wiki/File:')
   assert p.locator('.np-tally').count()==0;fit()
   if i==0 and not fault:p.screenshot(path=str(OUT/f'court-{w}-evidence.png'),full_page=True)
   btn('Начать защиту').click();assert p.locator('.np-tally').inner_text() in ('30 с','29 с');assert img.is_visible()
   btn('Защита окончена').click();no_image()
   for j in range(2):
    btn('Телефон у меня').click();no_image();assert not p.get_by_text('Оправдать:',exact=False).count();btn('Оправдать').evaluate('(x)=>{x.click();x.click()}')
   assert p.get_by_text('Оправдан! +1 балл.',exact=True).is_visible();assert p.locator('.np-score b').all_inner_texts()[i%3] == str(1+i//3);fit()
   print(w,'round',i+1,key,'decoded, credits, no early leak/timer, private votes',flush=True)
   btn('Финал' if i==count-1 else 'Следующий раунд').click()
  assert len(seen)==count;assert before==storage(),(before,storage());assert not errs,errs
  if not fault:
   assert seen==ids
   assert p.locator('.np-score b').all_inner_texts()==[str((len(ids)+2)//3),str((len(ids)+1)//3),str(len(ids)//3)]
   btn('Разрешить повтор фото-улик').click();assert p.get_by_text('Новые фото-улики: '+str(len(ids))).is_visible()
   btn('Вернуться к текстовым делам').click();btn('Играть').click();assert btn('Начать защиту').is_visible();no_image()
  else:
   btn('Ещё фото-улики').click();btn('1').click();btn('Играть').click();failures[0]=True;btn('Показать улику').click();p.get_by_text('Фото не загрузилось.',exact=False).wait_for();btn('Пропустить раунд').click();btn('Да, пропустить').click();assert p.get_by_text('Раунд пропущен без штрафа.',exact=True).is_visible();assert p.locator('.np-score b').all_inner_texts()==['0','0','0'];assert p.locator('.np-evidence-credit').count()==0
   btn('Финал').click();btn('Настройки').click();btn('Вернуться к текстовым делам').click();btn('Играть').click();assert btn('Начать защиту').is_visible();no_image()
  ordinary_requests=len(requests)
  for legacy_round in range(3):
   btn('Начать защиту').click();assert p.locator('.np-tally').is_visible();no_image();btn('Защита окончена').click()
   for _ in range(2):btn('Телефон у меня').click();btn('Оправдать').click()
   assert p.get_by_text('Оправдан! +1 балл.',exact=True).is_visible();no_image();btn('Финал' if legacy_round==2 else 'Следующий раунд').click()
  assert len(requests)==ordinary_requests
  print(w,'fault path' if fault else 'full photo Court',count,'unique, private jury, decode timer, source credits, no overflow/private storage, legacy/retry/skip PASS',flush=True)
  p.close()
 b.close()
