"""Actual catalogue → normal local games, no constructor fixture; deterministic first stock prompt."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve()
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
  for game in ['wrong','ranking']:
   p=b.new_page(viewport={'width':width,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(30000);p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};Math.random=()=>.99999;')
   errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.goto(url,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   if game=='wrong':
    p.locator('.tusnya-mood-card[data-mood="party"]').click()
    p.get_by_role('button',name='Продолжить',exact=True).click()
    p.get_by_role('button',name='Начать блиц',exact=True).click();p.get_by_role('button',name='Старт',exact=True).click()
    expect(p.locator('.tg-stage h2')).to_have_text('Что курьер привёз в коробке для пиццы?')
    p.get_by_text('Верный ответ для судьи',exact=True).click();expect(p.get_by_text('Пиццу',exact=True)).to_be_visible()
   else:
    p.locator('.tusnya-mood-card[data-mood="smart"]').click();p.get_by_role('button',name='Играть',exact=True).click()
    p.get_by_role('button',name='Телефон у меня',exact=True).click()
    expect(p.locator('.np-card h2')).to_have_text('Насколько ты доверишь ИИ выбор фильма?')
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors
   print(width,game,'NORMAL STOCK PASS',flush=True);p.close()
 b.close()
