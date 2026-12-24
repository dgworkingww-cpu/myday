import asyncio,os
from pathlib import Path
from urllib.parse import urlparse
from playwright.async_api import async_playwright,expect
D=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html';OUT=Path(os.environ.get('SCREEN_DIR','/tmp/tusnya-v32-lazy-screens'));OUT.mkdir(parents=True,exist_ok=True)
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
  for w in [320,390]:
   for fail in ["back"]:
    p=await b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce' if w==320 else 'no-preference'); p.set_default_timeout(60000)
    async def route(r):
     u=urlparse(r.request.url)
     if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
      f=(D/u.path.removeprefix('/myday/next/')).resolve()
      if f.is_file() and D in f.parents:
       if f.name.startswith('PartyGames-') and f.suffix=='.js':
        await asyncio.sleep(8)
        if fail is True:return await r.abort()
       return await r.fulfill(path=f)
     return await r.abort()
    await p.route('**/*',route);await p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));await p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'));await p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
    await p.goto(URL,wait_until='domcontentloaded');await p.locator('.tusnya-game-tile[data-game="who"]').click();await p.get_by_text('На одном телефоне',exact=True).click();await expect(p.get_by_text('Открываем игру…',exact=True)).to_be_visible();
    if fail=="back":
     await p.locator(".tusnya-route-loading button").click();await asyncio.sleep(9);await expect(p.locator('.tusnya-game-tile[data-game="who"]')).to_be_visible()
    elif fail:
     await expect(p.get_by_text('Не удалось открыть игру',exact=True)).to_be_visible();await expect(p.get_by_role('button',name='Перезагрузить приложение')).to_be_visible();await p.get_by_role('button',name='Все игры',exact=True).click();await expect(p.locator('.tusnya-game-tile[data-game="who"]')).to_be_visible()
    else:
     await expect(p.get_by_role('textbox',name='Имя игрока 1')).to_be_visible();await p.get_by_role('button',name='Первый вопрос').click();await expect(p.locator('.pg-stage')).to_be_visible()
    assert await p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');print(w,'cancel before chunk resolves', 'PASS',flush=True);await p.close()
  await b.close()
asyncio.run(main())
