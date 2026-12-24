"""Actual compiled local Wrong Answer card mechanics: new prompts are playable without choices."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
EXPECTED={'Чем снимают видосы для пруфов, если у тебя не Vertu?':'Телефоном, камерой','Тупая фрукта дозрела. Какого цвета спелый банан?':'Жёлтый','Крид не сдержал слёз. Что потекло из глаз?':'Слёзы'}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [320,390]:
  p=b.new_page(viewport={'width':width,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
  p.set_default_timeout(30000);p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};Math.random=()=>.99999;')
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  btn=lambda text:p.get_by_role('button',name=text,exact=True)
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="wrong"]').click();p.locator('.tusnya-mood-card[data-mood="memes"]').click();btn('Продолжить').click();
  if btn('Играть').is_visible():btn('Играть').click()
  print(width,'setup',p.locator('body').inner_text()[:750],flush=True);btn('30 с').click();btn('Начать блиц').click();btn('Старт').click()
  found=set()
  for i in range(35):
   title=p.locator('.tg-stage h2').inner_text()
   if title in EXPECTED:
    answer=p.locator('.tg-judge details p');assert not answer.is_visible(),title
    p.get_by_text('Верный ответ для судьи',exact=True).click();expect(answer).to_have_text(EXPECTED[title]);found.add(title)
    p.get_by_text('Верный ответ для судьи',exact=True).click()
    assert not p.get_by_role('button',name=EXPECTED[title],exact=True).is_visible()
   if len(found)==len(EXPECTED):break
   if not btn('Пропустить вопрос').is_visible():
    if btn('Передать ход').is_visible():btn('Передать ход').click();btn('Старт').click()
    else:break
   else:
    p.wait_for_timeout(325);btn('Пропустить вопрос').click()
  assert found==set(EXPECTED),(width,found)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors
  print(width,'three V32 real meme questions, judge answer hidden, open-answer mechanic PASS',flush=True);p.close()
 b.close()
