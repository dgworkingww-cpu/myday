"""Actual built local Caption mode: three full rounds, private handoff and results at 320/390."""
import os,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['TUSNYA_SCREENSHOTS']);OUT.mkdir(exist_ok=True,parents=True)
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def overflow(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def loaded(p):
 img=p.locator('.caption-photo');img.wait_for(state='visible');img.evaluate('(el)=>new Promise((resolve,reject)=>{if(el.complete&&el.naturalWidth>0)resolve();else{el.addEventListener("load",resolve,{once:true});el.addEventListener("error",reject,{once:true});}})');assert img.evaluate('el=>el.naturalWidth>0 && el.complete');overflow(p)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-zygote','--renderer-process-limit=1'])
 names=['Аня','Боря','Вика']
 for w in (320,390):
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce');p.set_default_timeout(60000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'));p.add_init_script('Math.random=()=>0.35;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};');errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=caption]').click();p.locator('[data-caption-mood=party]').click();p.get_by_role('button',name='Чей мем?',exact=False).click()
  for i,name in enumerate(names,1):p.get_by_label(f'Игрок {i}').fill(name)
  p.screenshot(path=str(OUT/f'setup-{w}.png'),full_page=True);p.get_by_role('button',name='Играть',exact=True).click();scene_ids=[]
  for rnd in range(3):
   for turn in range(3):
    owner=(rnd+turn)%3;p.get_by_role('button',name='Телефон у меня',exact=True).click();loaded(p);assert p.get_by_label('Твоя подпись').input_value()=='';assert p.get_by_label('Альтернативная подпись').count()==0
    assert p.get_by_role('button',name='Скрыть и передать').is_disabled();p.get_by_label('Твоя подпись').fill(f'ПРИВАТНО-{rnd}-{owner}: когда зашёл за хлебом, а вышел с микроволновкой');p.get_by_role('button',name='Скрыть и передать').click();assert 'ПРИВАТНО-' not in p.locator('.caption-root').inner_text();assert p.locator('textarea').count()==0
   targets=[]
   for voter in range(3):
    owner=(rnd+voter)%3;p.get_by_role('button',name='Телефон у меня',exact=True).click();loaded(p);ifirst=p.locator('[data-caption-id]').get_attribute('data-caption-id')
    if voter==0:scene_ids.append(ifirst)
    else:assert ifirst==scene_ids[-1]
    assert p.get_by_role('heading',name='Кто это написал?').is_visible();q=p.locator('.caption-author-quote').inner_text();target=int(re.search(r'ПРИВАТНО-\d-(\d)',q).group(1));assert target!=owner;targets.append(target);assert p.locator('.caption-author-choices button').count()==2;assert names[owner] not in p.locator('.caption-author-choices').inner_text();assert p.locator('.caption-pair-result').count()==0
    if rnd==0 and voter==0:p.screenshot(path=str(OUT/f'guess-{w}.png'),full_page=True)
    if rnd==0: p.locator('.caption-author-choices').get_by_role('button',name=names[target],exact=True).click()
    elif rnd==1: wrong=next(i for i in range(3) if i not in (owner,target));p.locator('.caption-author-choices').get_by_role('button',name=names[wrong],exact=True).click()
    else:p.get_by_role('button',name='Не знаю').click()
    if voter<2:assert 'ПРИВАТНО-' not in p.locator('.caption-root').inner_text()
   assert sorted(targets)==[0,1,2],targets;assert p.get_by_role('heading',name='Итоги').is_visible();assert p.locator('.caption-pair-result').count()==3;assert p.locator('.caption-pair-result strong').all_text_contents() and sorted(p.locator('.caption-pair-result strong').all_text_contents())==sorted(names);overflow(p)
   counts=[int(x) for x in p.locator('.np-score b').all_text_contents()];assert counts==[1,1,1],counts
   if rnd==0:p.screenshot(path=str(OUT/f'result-{w}.png'),full_page=True)
   p.get_by_role('button',name='Финал' if rnd==2 else 'Следующий раунд').click()
  assert len(set(scene_ids))==3;assert p.get_by_role('heading',name='Финальное табло').is_visible();assert 'ПРИВАТНО-' not in p.evaluate('JSON.stringify(localStorage)');assert not errors,errors;p.get_by_role('button',name='Настройки').click();p.locator('[data-caption-mood=spicy]').click();agree=p.locator('.caption-consent input').first;start=p.get_by_role('button',name='Играть',exact=True);assert start.is_disabled();agree.check();p.get_by_label('Игрок 1').fill('Новый участник X');assert not agree.is_checked() and start.is_disabled();agree.check();p.get_by_role('button',name='+ Игрок').click();assert not agree.is_checked() and start.is_disabled();agree.check();p.get_by_role('button',name='−',exact=True).last.click();assert not agree.is_checked() and start.is_disabled();agree.check();start.click();p.get_by_role('button',name='Телефон у меня',exact=True).click();loaded(p);p.get_by_label('Твоя подпись').fill('Не показывать');p.get_by_role('button',name='Пропустить раунд').click();assert 'Не показывать' not in p.locator('.caption-root').inner_text();assert p.get_by_text('Раунд пропущен без штрафа.').is_visible();p.close();print(f'PASS width={w}: unique real photo/foreign author per player, correct/wrong/abstain scoring, handoff, consent rename/add/remove, skip/private, no storage/overflow/errors',flush=True)
 b.close()
