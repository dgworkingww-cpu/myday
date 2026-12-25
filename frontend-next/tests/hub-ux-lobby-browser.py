"""Local real-handler room UX smoke; no actual accounts/network. Start tests/hub-ux-local-server runner and Vite preview on isolated localhost ports first."""
import os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
STATIC=os.environ.get('HUB_UX_STATIC_PORT','4456');API=os.environ.get('HUB_UX_PORT','4457');URL=f'http://127.0.0.1:{STATIC}/myday/next/hub.html'
def phone(b,actor,n,w,code=None):
 c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion=os.environ.get('MOTION','reduce'),locale='ru-RU')
 c.add_init_script(f"""window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};window.MYDAY_CONFIG={{supabaseUrl:"http://127.0.0.1:{API}",supabaseAnonKey:"local-test"}};""")
 c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''))
 p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL+('?hub=hub_player_'+code if code else ''),wait_until='domcontentloaded');return c,p,err
def shot(p,w,s):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.screenshot(path=str(OUT/f'{w}-{s}.png'))
def pos(p,loc):return round(loc.bounding_box()['y']+p.evaluate('scrollY'))
def metrics(p,w,stage):
 print(w,stage,'scroll',p.evaluate('scrollY'),'ready',pos(p,p.get_by_role('button',name=re.compile('Я готов!|Снять готовность'))),'poll',pos(p,p.get_by_role('button',name='Начать голосование')) if p.get_by_role('button',name='Начать голосование').count() else None,'roster',pos(p,p.get_by_role('heading',name='Общий зачёт')),flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [int(v) for v in os.environ.get('WIDTHS','320,390,430').split(',')]:
  ch,h,he=phone(b,'host',1,w);h.get_by_role('button',name='Создать комнату').click();h.get_by_text('Компания собирается').wait_for();code=h.locator('.hub-room-bar button b').inner_text();print('code',code,flush=True);expect(h.get_by_role('button',name='Скопировать код комнаты '+code)).to_be_visible()
  metrics(h,w,'host_initial');expect(h.get_by_role('button',name='Я готов!',exact=True)).to_be_in_viewport();expect(h.get_by_role('heading',name='Компания собирается')).to_be_focused();assert pos(h,h.get_by_role('button',name='Я готов!',exact=True))<400;sz=h.locator('.hub-game-options button').evaluate_all('xs=>xs.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height,overflow:e.scrollWidth>e.clientWidth+1}))');assert len(sz)==9 and all(i['w']>=44 and i['h']>=44 and not i['overflow'] for i in sz),sz;shot(h,w,'host_initial');h.locator('.hub-invites summary').first.click();qr=h.get_by_role('img',name=f'QR для игрока {code}');expect(qr).to_be_visible();assert qr.bounding_box()['width']>=180;shot(h,w,'qr');h.locator('.hub-invites summary').first.click()
  ca,a,ae=phone(b,'alice',2,w,code);a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for();metrics(a,w,'guest');expect(a.get_by_role('button',name='Я готов!',exact=True)).to_be_in_viewport();expect(a.get_by_role('heading',name='Компания собирается')).to_be_focused();assert a.locator('.hub-game-options').count()==0;assert a.get_by_role('button',name='Создать ссылку для ТВ',exact=True).count()==0;shot(a,w,'guest');a.get_by_role('button',name='Состав и счёт ↓',exact=True).focus();a.keyboard.press('Enter');score=a.get_by_role('heading',name='Общий зачёт');expect(score).to_be_focused();expect(score).to_be_in_viewport();a.locator('.hub-score').get_by_role('button',name='К лобби ↑').click();expect(a.get_by_role('heading',name='Компания собирается')).to_be_focused();a.get_by_role('button',name='Согласие 18+ ↓',exact=True).click();consent=a.get_by_role('region',name='Согласие 18+');expect(consent.get_by_role('heading')).to_be_focused();expect(consent.get_by_role('button',name='Мне исполнилось 18 лет, я согласен на 18+')).to_have_attribute('aria-pressed','false');consent.get_by_role('button',name='К лобби ↑').click();expect(a.get_by_role('heading',name='Компания собирается')).to_be_focused();a.get_by_label('Псевдоним').focus();a.get_by_label('Псевдоним').fill('черновик');a.wait_for_timeout(2200);expect(a.get_by_label('Псевдоним')).to_be_focused();expect(a.get_by_label('Псевдоним')).to_have_value('черновик');a.get_by_label('Псевдоним').fill(' Алиса ');a.get_by_role('button',name='Сменить имя',exact=True).click();expect(a.get_by_label('Псевдоним')).to_have_value('Алиса');expect(a.get_by_role('button',name='Сменить имя',exact=True)).to_be_disabled();a.get_by_role('button',name='Я готов!',exact=True).click();h.get_by_role('button',name='Я готов!',exact=True).click()
  expect(h.get_by_role('button',name='Начать голосование')).to_be_enabled(timeout=10000);expect(h.get_by_text('Готовы:',exact=False)).to_contain_text('2 из 2');assert pos(h,h.get_by_role('button',name='Начать голосование'))<900;metrics(h,w,'host_ready');shot(h,w,'host_poll');h.get_by_role('button',name='Начать голосование').click()
  for p in (h,a):expect(p.get_by_role('heading',name='Во что играем?')).to_be_focused();expect(p.get_by_role('heading',name='Во что играем?')).to_be_in_viewport();p.get_by_role('button',name='На одной волне',exact=True).click()
  h.get_by_role('button',name='Показать выбор').click();h.get_by_role('button',name='Играть всей компанией').click()
  for i in [1,2,3]:
   for p in (h,a):p.get_by_text(f'На одной волне · {i}/3 · Новый год',exact=True).wait_for();p.locator('.hub-choice-list button').first.click()
   h.get_by_role('button',name='Открыть результаты').click();h.get_by_role('button',name='Следующий раунд' if i<3 else 'В лобби · сохранить очки',exact=True).click()
  for p in (h,a):expect(p.get_by_role('heading',name='Компания собирается')).to_be_focused();assert p.evaluate('scrollY')<=5
  metrics(h,w,'host_return');shot(h,w,'host_return');assert h.locator('.hub-player strong').all_text_contents()==['3','3'];print(w,'guest after return scroll',a.evaluate('scrollY'),'phase heading rect',a.get_by_role('heading',name='Компания собирается').bounding_box(),flush=True)
  a.reload(wait_until='domcontentloaded');a.get_by_role('button',name='Вернуться в прошлую комнату').click();a.get_by_text('Компания собирается').wait_for();assert a.locator('.hub-player').count()==2;expect(a.get_by_role('heading',name='Компания собирается')).to_be_focused();expect(a.get_by_role('button',name='Я готов!')).to_be_in_viewport();expect(a.get_by_label('Псевдоним')).to_have_value('Алиса');expect(a.get_by_role('button',name='Сменить имя',exact=True)).to_be_disabled()
  # Same code, new game, no duplicate members or new rejoin.
  for p in (h,a):p.get_by_role('button',name='Я готов!').click()
  h.get_by_role('button',name='Свояк',exact=True).click();h.get_by_role('button',name='Начать голосование').click()
  for p in (h,a):p.get_by_role('button',name='Свояк',exact=True).click()
  h.get_by_role('button',name='Показать выбор').click();h.get_by_role('button',name='Играть всей компанией').click()
  for p in (h,a):expect(p.get_by_role('heading',name='Выбор вопроса')).to_be_visible(timeout=15000)
  assert h.locator('.game-values button').count()==15;assert a.locator('.game-values button:enabled').count()==0;shot(h,w,'switch-svoyak')
  print(w,'PASS actual invite/readiness/3 Sync rounds/back/rejoin/same-room switch to Svoyak, keyboard and phase focus',he,ae,flush=True);assert not he and not ae;ch.close();ca.close()
 b.close()
