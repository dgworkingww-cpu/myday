from playwright.sync_api import sync_playwright,expect
base='http://127.0.0.1:4799/myday/next/tusnya.html';api='http://127.0.0.1:4800/functions/v1/tusnya-party'
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4800",supabaseAnonKey:"local-test"};'
def phone(b,actor,n,width=390):
 c=b.new_context(viewport={'width':width,'height':844},locale='ru-RU');c.add_init_script(config+f'window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};');c.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''));c.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''));p=c.new_page();p.set_default_timeout(60000);p.on('pageerror',lambda e:print('PAGE ERROR',actor,str(e)));p.goto(base,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="flag"]').click();p.locator('.tusnya-mode-button[data-mode="online"]').click();return c,p
def raw(p,data):return p.evaluate('''async ({api,data})=>{const r=await fetch(api,{method:'POST',headers:{'Content-Type':'application/json',apikey:'local-test'},body:JSON.stringify({code:'ABC234',game:'flag',initData:window.Telegram?.WebApp?.initData??'',...data})});return {status:r.status,...await r.json()}}''',{'api':api,'data':data})
def btn(p,t):return p.get_by_role('button',name=t,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 ch,h=phone(b,'host',1,320);h.locator('.tusnya-mood-card[data-mood="spicy"]').click();expect(btn(h,'Создать комнату')).to_be_disabled();h.get_by_role('checkbox').check();btn(h,'Создать комнату').click();h.get_by_role('heading',name='Собираем компанию').wait_for()
 for i,actor in enumerate(['alice','bob'],2):
  c,p=phone(b,actor,i);btn(p,'По коду').click();p.get_by_placeholder('XXXXXX').fill('ABC234');btn(p,'Войти').click();p.get_by_role('status').filter(has_text='Подтверди участие').wait_for();p.get_by_role('checkbox').check();btn(p,'Войти').click();p.get_by_role('heading',name='Собираем компанию').wait_for();btn(p,'Я готов').click()
  if i==2:ca,a=c,p
  else:cb,g=c,p
 expect(btn(h,'Начать игру')).to_be_enabled();btn(h,'Начать игру').click()
 prompt='На первом свидании демонстрирует переписки с бывшими как портфолио.'
 for p in (h,a,g):p.get_by_role('heading',name=prompt,exact=True).wait_for();assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
 assert raw(h,{'action':'state','partyBankRevision':15})['room']['bankRevision']==15
 old=raw(a,{'action':'state'});assert old['status']==409 and 'room' not in old
 btn(a,'Красный флаг').click();v=raw(g,{'action':'state','partyBankRevision':15})['room'];assert v['ownVote'] is None and 'result' not in v
 g.on('dialog',lambda d:d.accept());btn(g,'Отозвать согласие 18+').click()
 for p in (h,a,g):p.get_by_role('heading',name='Комната закрыта').wait_for();assert not p.get_by_text(prompt,exact=True).count()
 print('PASS actual V15 Standalone Flag prompt (new edited), 3 phones, individual age+consent, old client safe, private vote and revoke closes all',flush=True)
 b.close()
