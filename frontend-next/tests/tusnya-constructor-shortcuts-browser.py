"""Actual local constructor shortcuts. No network except mocked static asset routes."""
import os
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
def shot(p,w,mood,stage):
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');p.screenshot(path=str(OUT/f'{w}-{mood}-{stage}.png'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  for motion in ['reduce','no-preference']:
   c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion=motion);p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=never]').click();p.get_by_role('button',name='Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible();tc.locator('[data-profile=company]').click();presets=tc.get_by_role('button',name='Мои пресеты',exact=False);advanced=tc.get_by_role('button',name='Настройки ↓',exact=True)
   for btn in [presets,advanced]:
    size=btn.bounding_box();assert size['width']>=44 and size['height']>=44
   shot(p,w,motion,'top')
   presets.focus();p.keyboard.press('Enter');target=tc.locator('strong').filter(has_text='Мои пресеты');expect(target).to_be_focused();expect(target).to_be_in_viewport()
   tc.get_by_label('Название пресета').fill('QA Сборник');tc.get_by_role('button',name='Сохранить',exact=True).click();tc.get_by_role('button',name='К быстрым подборкам ↑').click();top=tc.locator('.tc-quick-profiles>strong');expect(top).to_be_focused();expect(top).to_be_in_viewport();expect(presets).to_contain_text('1')
   advanced.click();a=tc.locator('strong').filter(has_text='Как смешивать');expect(a).to_be_focused();expect(a).to_be_in_viewport();shot(p,w,motion,'advanced')
   tc.locator('[data-profile=adult]').click();consent=tc.get_by_role('checkbox',name='Все совершеннолетние и согласны на 18+');expect(consent).not_to_be_checked();expect(tc.locator('.tc-quick-start')).to_have_count(0);expect(tc.locator('.tc-ready [role=status]')).to_contain_text('0 доступно')
   jump=tc.get_by_role('button',name='К согласию 18+ ↓',exact=True);jump.focus();p.keyboard.press('Enter');expect(consent).to_be_focused();expect(consent).to_be_in_viewport();expect(consent).not_to_be_checked();shot(p,w,motion,'consent');consent.check();expect(tc.locator('.tc-quick-start')).to_be_enabled();expect(jump).to_have_count(0)
   tc.locator('[data-profile=company]').click();expect(consent).to_have_count(0);presets.click();expect(target).to_be_focused();tc.get_by_role('button',name='QA Сборник',exact=True).click();expect(tc.locator('[data-profile=company]')).to_have_attribute('aria-pressed','true');tc.get_by_role('button',name='К быстрым подборкам ↑').click();expect(top).to_be_focused();tc.locator('.tc-quick-start').click();expect(tc).to_have_count(0);expect(p.get_by_role('button',name='Пропустить вопрос')).to_be_visible();assert not err,err
   print(w,motion,'PASS preset shortcut + return, settings focus, consent shortcut does not confirm, explicit confirm only, actual selected game start',flush=True);c.close()
 b.close()
