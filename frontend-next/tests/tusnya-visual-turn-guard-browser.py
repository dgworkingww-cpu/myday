"""Actual local visual fairness regression: 320/390, static assets and mock Telegram only, no protected music."""
import os,re,datetime
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def shot(p,w,g,s):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(OUT/f'{w}-{g}-{s}.png'))
def double(b):b.evaluate('e=>{e.click();e.click()}')
def open_game(b,w,g):
 c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game={g}]').click();return c,p,err
def phone(p,mode):
 p.locator('.tusnya-mood-card[data-mood=party]').click();p.get_by_role('button',name='Продолжить',exact=True).click();p.get_by_role('button',name='Играть',exact=True).click();p.get_by_role('button',name=mode,exact=True).click()
def image(p):
 p.locator('.caption-photo').wait_for();p.wait_for_function("document.querySelector('.caption-photo')?.naturalWidth>0")
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  c,p,err=open_game(b,w,'caption');btn=lambda n:p.get_by_role('button',name=n,exact=True);p.locator('[data-caption-mood=mix]').click();btn('Играть').click();blocked={'v':True};p.route('**/svoyak/media/v16/*.webp*',lambda r:r.abort() if blocked['v'] else route(r))
  for round in range(1,4):
   expect(p.locator('.np-root header')).to_contain_text(f'{round}/3')
   for i in range(3):
    double(btn('Телефон у меня'))
    if round==1 and i==0:
     expect(p.get_by_text('Кадр не загрузился',exact=True)).to_be_visible();p.get_by_label('Твоя подпись').fill('Нельзя ответить без кадра');expect(btn('Скрыть и передать')).to_be_disabled();blocked['v']=False;btn('Повторить загрузку').click()
    image(p);p.get_by_label('Твоя подпись').fill('Длинная подпись '+str(i)+' '+('текст '*18));double(btn('Скрыть и передать'));assert p.locator('.caption-photo').count()==0
   for i in range(3):
    double(btn('Телефон у меня'));image(p)
    if i==0:double(p.locator('.np-vote:not(:disabled)').first)
    else:double(btn('Воздержаться'))
   expect(btn('Следующий раунд' if round<3 else 'Финал')).to_be_visible();assert sum(int(x) for x in p.locator('.np-score b').all_text_contents())==round;shot(p,w,'caption',f'result-{round}');double(btn('Следующий раунд' if round<3 else 'Финал'))
  expect(btn('Реванш')).to_be_visible();assert sum(int(x) for x in p.locator('.np-score b').all_text_contents())==3;btn('Реванш').click();expect(p.locator('.np-root header')).to_contain_text('1/3');assert not err,err;print(w,'caption PASS 3 full rounds, long captions, real fail/retry holds answer, duplicate submit/vote/next, exactly one point per round, replay',flush=True);c.close()
  c,p,err=open_game(b,w,'court');p.locator('.tusnya-mood-card[data-mood=party]').click();btn('Играть').click();p.clock.install()
  for round in range(1,4):
   expect(p.locator('.np-root header')).to_contain_text(f'{round}/3');double(btn('Начать защиту'))
   if round==2:p.clock.fast_forward(31000)
   else:double(btn('Защита окончена'))
   for i in range(2):double(btn('Телефон у меня'));double(btn('Оправдать'))
   expect(btn('Следующий раунд' if round<3 else 'Финал')).to_be_visible();assert sum(int(x) for x in p.locator('.np-score b').all_text_contents())==round;shot(p,w,'court',f'result-{round}');double(btn('Следующий раунд' if round<3 else 'Финал'))
  expect(btn('Реванш')).to_be_visible();assert p.locator('.np-score b').all_text_contents()==['1','1','1'];btn('Реванш').click();expect(p.locator('.np-root header')).to_contain_text('1/3');assert not err,err;print(w,'court text PASS all3, manual/timed defense, duplicate final vote and next, exact 1/1/1, replay',flush=True);c.close()
  c,p,err=open_game(b,w,'phone');phone(p,'По памяти');prev=None
  for i in range(4):
   double(btn('Мне можно смотреть'));p.locator('.tg-stage h2').wait_for()
   if prev:expect(p.locator('.tg-stage h2')).to_have_text(prev)
   double(btn('Запомнил — скрыть'));prev=('Длинная передача '+str(i)+' '+('текст '*35)).strip();p.get_by_label('Твоя версия').fill(prev);double(btn('Скрыть и передать'));
   if i<3:assert not p.get_by_text(prev,exact=True).is_visible()
  expect(btn('Ещё фраза')).to_be_visible();expect(p.locator('.tg-chain li')).to_have_count(5);shot(p,w,'phone-text','result');assert p.locator('.tg-chain li').last.locator('p').inner_text()==prev;btn('Ещё фраза').click();expect(p.locator('.tg-stage h2')).to_contain_text('Игрок 1');assert not err,err;print(w,'phone text PASS four handoffs, duplicate submit, exact five chain rows no crash, long text/replay',flush=True);c.close()
  c,p,err=open_game(b,w,'phone');phone(p,'Рисунок и догадка');btn('30 с').click();double(btn('Начать цепочку'));p.clock.install()
  for i in range(4):
   double(btn('Мне можно смотреть'))
   if i%2==0:
    sketch=p.get_by_role('application',name='Поле для рисунка');sketch.scroll_into_view_if_needed();box=sketch.bounding_box();p.mouse.click(box['x']+40,box['y']+40);before=sketch.locator('circle,polyline').count();p.clock.set_system_time(datetime.datetime.fromtimestamp((p.evaluate('Date.now()')+31000)/1000,datetime.timezone.utc));p.mouse.click(box['x']+80,box['y']+80);assert sketch.locator('circle,polyline').count()==before==1;expect(btn('Очистить')).to_be_disabled();shot(p,w,'phone-draw',f'late-{i}')
   else:
    txt=p.get_by_label('Твоя догадка');txt.fill('Догадка '+str(i)+' '+('текст '*35));before=txt.input_value();p.clock.set_system_time(datetime.datetime.fromtimestamp((p.evaluate('Date.now()')+31000)/1000,datetime.timezone.utc));txt.evaluate("""e=>{Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(e,'Поздняя подмена');e.dispatchEvent(new Event('input',{bubbles:true}));}""");expect(txt).to_have_value(before);expect(txt).to_have_attribute('readonly','')
   double(btn('Скрыть и передать'))
  expect(p.locator('.dt-reveal li')).to_have_count(1)
  for reveal in range(1,5):
   double(p.get_by_role('button',name=re.compile('Следующий шаг')));expect(p.locator('.dt-reveal li')).to_have_count(reveal+1)
  shot(p,w,'phone-draw','result');btn('Ещё цепочка').click();expect(btn('Начать цепочку')).to_be_visible();assert not err,err;print(w,'phone draw PASS four real steps, late stroke/text blocked at wall-clock deadline, conscious submit preserved, exact incremental reveal, replay',flush=True);c.close()
 b.close()
