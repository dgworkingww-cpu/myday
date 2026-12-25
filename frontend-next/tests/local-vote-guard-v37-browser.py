"""Actual local game duplicate-action race, two widths, mocked Telegram only."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
DIST=Path(os.environ['TUSNYA_DIST']).resolve();OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
MODE=os.environ.get('MODE','before'); URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
def double(locator):
 locator.evaluate('(el)=>{el.click();el.click()}')
def stage(p,selector):return p.locator(selector).inner_text()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for game in ['who','never','ranking']:
   p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(12000);p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
   errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
   p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
   def btn(s):return p.get_by_role('button',name=s,exact=True)
   if game=='who':
    p.get_by_role('button',name='На одном телефоне',exact=False).click()
    p.get_by_role('button',name='Первый вопрос',exact=False).click();p.get_by_role('button',name='Голосование',exact=False).click()
    btn('Мне можно смотреть').click();choose=p.locator('.pg-votes button').nth(0);assert choose.is_enabled() # deliberate self-vote local
    double(choose);p.wait_for_timeout(80);text=stage(p,'.pg-stage');print(MODE,w,game,'after first double',repr(text),flush=True)
    if MODE=='before':assert 'ГОЛОС 3 / 3' in text or 'ГОЛОС 3/3' in text
    else:
     assert 'ГОЛОС 2 / 3' in text or 'ГОЛОС 2/3' in text
     btn('Мне можно смотреть').click();p.locator('.pg-votes button').nth(1).click();btn('Мне можно смотреть').click();double(p.locator('.pg-votes button').nth(2));p.wait_for_timeout(80);text=stage(p,'.pg-stage');assert 'Игрок 1' in text and 'Игрок 2' in text and 'Игрок 3' in text
     assert p.locator('.pg-scene-table[aria-label=Голоса] b').all_inner_texts()==['1','1','1']
     print(MODE,w,game,'tie result',repr(text),flush=True)
     # Exactly one next question, not two.
     double(p.get_by_role('button',name='Следующий вопрос',exact=False));expect(p.locator('.pg-step')).to_contain_text('ВОПРОС 2 /')
     p.get_by_role('button',name='Голосование',exact=False).click()
     for _ in range(3):btn('Мне можно смотреть').click();double(btn('Воздержаться'))
     expect(p.locator('.pg-stage h2')).to_have_text('Без победителя');assert p.locator('.pg-scene-table[aria-label=Голоса] b').all_inner_texts()==['0','0','0']
     btn('Посмотреть итоги').click();assert p.locator('.pg-scene-table[aria-label=Очки] b').all_inner_texts()==['1','1','1']
     # Existing fast voting mode remains open/ordered, with cooldown unchanged.
     btn('Изменить игроков').click();p.get_by_role('button',name='Быстро',exact=False).click();p.get_by_role('button',name='Первый вопрос',exact=False).click();p.get_by_role('button',name='Голосование',exact=False).click()
     for i in range(3):
      expect(p.locator('.pg-step')).to_contain_text(str(i+1)+'/3');choose=p.locator('.pg-votes button').nth(i);expect(choose).to_be_enabled();double(choose)
     assert p.locator('.pg-scene-table[aria-label=Голоса] b').all_inner_texts()==['1','1','1']
   elif game=='never':
    btn('Начать').click();btn('Тайное голосование').click();btn('Мне можно смотреть').click();double(btn('Да, бывало'));p.wait_for_timeout(80);text=stage(p,'.pg-stage');print(MODE,w,game,'after first double',repr(text),flush=True)
    if MODE=='before':assert 'ГОЛОС 3/3' in text
    else:
     assert 'ГОЛОС 2/3' in text;btn('Мне можно смотреть').click();btn('Нет, никогда').click();btn('Мне можно смотреть').click();double(btn('Да, бывало'));p.wait_for_timeout(80)
     expect(p.locator('.pg-stage h2')).to_have_text('2 из 3 ответивших')
     double(p.get_by_role('button',name='Следующая карточка',exact=False));expect(p.locator('.pg-step')).to_contain_text('КАРТОЧКА 2 /');btn('Итоги партии').click();expect(p.locator('.pg-stage')).to_contain_text('Обсудили 1 карточек. Всего ответов «Было»: 2.')
   else:
    btn('Играть').click();btn('Телефон у меня').click();btn('7').click();btn('Скрыть и передать').click()
    btn('Телефон у меня').click();btn('7').click();(double(btn('Скрыть и передать')) if MODE=='after' else btn('Скрыть и передать').click())
    btn('Телефон у меня').click();btn('6').click();double(btn('Скрыть и передать'));p.wait_for_timeout(80)
    text=stage(p,'.np-card');scores=p.locator('.np-score[aria-label="Счёт"] b').all_inner_texts();print(MODE,w,game,'last double',scores,repr(text),flush=True)
    if MODE=='before':assert scores==['0','4','2'],scores
    else:
     assert scores==['0','2','1'],scores
     double(btn('Следующий раунд'));expect(p.locator('.np-root header')).to_contain_text('2/3')
   p.screenshot(path=str(OUT/f'{MODE}-{w}-{game}.png'),full_page=True)
   assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors
   print(MODE,w,game,'PASS',flush=True);p.close()
 b.close()
