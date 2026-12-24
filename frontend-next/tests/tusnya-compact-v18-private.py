"""Private selected-file exit confirmation. No file generation, processing, transmission or playback."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':390,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
 p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
 p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};');p.set_default_timeout(30000)
 p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=svoyak]').click();p.get_by_text('Свои файлы · локальная игра',exact=True).click();p.get_by_role('button',name='Свой медиараунд').click()
 files=sorted((ROOT/'svoyak/media/v16').glob('*.mp3'))[:2];assert len(files)==2
 p.locator('input[type=file]').set_input_files([str(f) for f in files]);back=p.get_by_role('button',name='К «Свояку»',exact=True);back.click()
 dialog=p.get_by_role('dialog',name='Выйти из медиараунда?');expect(dialog).to_be_visible();dialog.get_by_role('button',name='Продолжить').click();expect(dialog).not_to_be_visible();assert back.evaluate('x=>document.activeElement===x')
 # Opt in is still absent/needed; cancel did not drop selection.
 assert p.get_by_role('button',name='Начать раунд').is_disabled();p.get_by_role('checkbox',name='Разрешаю использовать и обработать выбранные локальные файлы для этой игры.').check();expect(p.get_by_role('button',name='Начать раунд')).to_be_enabled()
 back.click();dialog.get_by_role('button',name='Выйти',exact=True).click();expect(p.get_by_role('button',name='Все игры',exact=True)).to_be_visible();print('390 private file selection cancel retains files/focus and explicit consent; confirmed exit PASS')
 p.close();b.close()
