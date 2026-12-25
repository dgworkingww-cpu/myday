"""Actual local Caption/Court held HTTP image timeout, attempt retry and stale completion regression; static authorized photos only."""
import os,re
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
  for game in ['caption','court']:
   c,p,err=open_game(b,w,game);btn=lambda n:p.get_by_role('button',name=n,exact=True);pending=[]
   if game=='caption':
    p.locator('[data-caption-mood=mix]').click();btn('Играть').click();p.route('**/svoyak/media/v16/*.webp*',lambda r:pending.append(r));p.clock.install();btn('Телефон у меня').click();expect(p.get_by_text('Загружаем реальный кадр…',exact=True)).to_be_visible();p.get_by_label('Твоя подпись').fill('До загрузки нельзя отправить');expect(btn('Скрыть и передать')).to_be_disabled()
   else:
    p.get_by_role('button',name=re.compile('Фото-улики')).click();btn('1').click();btn('Играть').click();p.route('**/assets/*.webp*',lambda r:pending.append(r));p.clock.install();btn('Показать улику').click();expect(p.get_by_text('Загружаем улику. Таймер ещё не идёт.',exact=True)).to_be_visible();expect(btn('Начать защиту')).to_be_disabled();assert p.locator('.np-tally').count()==0
   p.wait_for_timeout(150);assert len(pending)==1,(game,len(pending));p.clock.fast_forward(11000);assert btn('Повторить загрузку').count()==0;p.clock.fast_forward(1500);expect(btn('Повторить загрузку')).to_be_visible();shot(p,w,game,'timeout')
   if game=='caption':expect(btn('Скрыть и передать')).to_be_disabled()
   else:expect(btn('Начать защиту')).to_be_disabled();assert p.locator('.np-tally').count()==0
   btn('Повторить загрузку').click();p.wait_for_timeout(150);assert len(pending)==2,(game,len(pending));assert 'retry=' in pending[1].request.url
   # Old request was invalidated; even if transport can deliver it late, it
   # must not satisfy new attempted image readiness.
   try:route(pending[0])
   except Exception:pass
   p.wait_for_timeout(150)
   if game=='caption':expect(btn('Скрыть и передать')).to_be_disabled()
   else:expect(btn('Начать защиту')).to_be_disabled();assert p.locator('.np-tally').count()==0
   route(pending[1])
   if game=='caption':
    expect(btn('Скрыть и передать')).to_be_enabled();assert p.locator('.caption-photo').evaluate('e=>e.naturalWidth>0');shot(p,w,game,'retry-success');btn('Скрыть и передать').click();btn('Телефон у меня').click();p.get_by_label('Твоя подпись').fill('Вторая подпись до кадра');p.wait_for_timeout(150);
    if len(pending)>=3:expect(btn('Скрыть и передать')).to_be_disabled();route(pending[-1]);expect(btn('Скрыть и передать')).to_be_enabled()
    else:assert p.locator('.caption-photo').evaluate('e=>e.complete&&e.naturalWidth>0');expect(btn('Скрыть и передать')).to_be_enabled()
    btn('Пропустить раунд').click();expect(p.get_by_text('Раунд пропущен без штрафа.',exact=True)).to_be_visible()
   else:
    expect(btn('Начать защиту')).to_be_enabled();assert p.locator('.np-tally').count()==0;assert p.locator('.np-evidence-img').evaluate('e=>e.naturalWidth>0');shot(p,w,game,'retry-success');btn('Начать защиту').click();expect(p.locator('.np-tally')).to_contain_text('30 с');btn('Пропустить раунд').click();btn('Да, пропустить').click();expect(p.get_by_text('Раунд пропущен без штрафа.',exact=True)).to_be_visible()
   assert p.locator('.np-score b').all_text_contents()==['0','0','0'];assert not err,err;print(w,game,'PASS no retry before12s, retry after stuck transport, stale old request cannot open gate, current attempt ready, neutral skip/score',flush=True)
   for r in pending:
    try:r.abort()
    except Exception:pass
   c.close()
 b.close()
