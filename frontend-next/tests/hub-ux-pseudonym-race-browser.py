import os,re,json
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
OUT=Path(os.environ['SCREEN_DIR']);OUT.mkdir(parents=True,exist_ok=True)
STATIC=os.environ.get('HUB_UX_STATIC_PORT','4456');API=os.environ.get('HUB_UX_PORT','4457');URL=f'http://127.0.0.1:{STATIC}/myday/next/hub.html'
def phone(b,actor,n,w,code=None):
 c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce',locale='ru-RU')
 c.add_init_script(f"""window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};window.MYDAY_CONFIG={{supabaseUrl:"http://127.0.0.1:{API}",supabaseAnonKey:"local-test"}};""")
 c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''))
 p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(URL+('?hub=hub_player_'+code if code else ''),wait_until='domcontentloaded');return c,p,err
def shot(p,w,s):assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.screenshot(path=str(OUT/f'{w}-{s}.png'))
def pos(p,loc):return round(loc.bounding_box()['y']+p.evaluate('scrollY'))
def metrics(p,w,stage):
 print(w,stage,'scroll',p.evaluate('scrollY'),'ready',pos(p,p.get_by_role('button',name=re.compile('Я готов!|Снять готовность'))),'poll',pos(p,p.get_by_role('button',name='Начать голосование')) if p.get_by_role('button',name='Начать голосование').count() else None,'roster',pos(p,p.get_by_role('heading',name='Общий зачёт')),flush=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320]:
  ch,h,he=phone(b,'host',1,w);h.get_by_role('button',name='Создать комнату').click();h.get_by_text('Компания собирается').wait_for();code=h.locator('.hub-room-bar button b').inner_text()
  ca,a,ae=phone(b,'alice',2,w,code);a.get_by_role('button',name='Войти',exact=True).click();a.get_by_text('Компания собирается').wait_for();held=[]
  def intercept(route):
   if route.request.method=='POST' and route.request.post_data_json.get('action')=='rename':held.append(route);return
   route.continue_()
  a.route('**/functions/v1/tusnya-hub',intercept);a.get_by_label('Псевдоним').fill('Алиса');a.get_by_role('button',name='Сменить имя').click();a.wait_for_timeout(200);assert len(held)==1
  a.get_by_label('Псевдоним').fill('Новый черновик');held[0].continue_();expect(a.locator('.hub-player')).to_contain_text(['host','Алиса']);expect(a.get_by_label('Псевдоним')).to_have_value('Новый черновик');expect(a.get_by_label('Псевдоним')).to_be_focused();a.unroute('**/functions/v1/tusnya-hub',intercept)
  a.reload(wait_until='domcontentloaded');a.get_by_role('button',name='Вернуться в прошлую комнату').click();a.get_by_text('Компания собирается').wait_for();expect(a.get_by_label('Псевдоним')).to_have_value('Алиса');expect(a.get_by_role('button',name='Сменить имя')).to_be_disabled();print('Pending successful rename preserves newer focused draft; reconnect restores actual Алиса, disabled rename PASS',flush=True);a.get_by_label('Псевдоним').scroll_into_view_if_needed();shot(a,w,'reconnect-pseudonym');ca.close();ch.close()
 b.close()
