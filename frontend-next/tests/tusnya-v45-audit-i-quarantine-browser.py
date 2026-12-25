"""Actual old V44 and restored I compiled Mini App: strict formerly singleton Charades and Lie enabled."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
OUT=Path(os.environ['QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--renderer-process-limit=1'])
 for w in [320,390]:
  for label,dist in [('baseline',Path(os.environ['TUSNYA_BASE']).resolve()),('final',Path(os.environ['TUSNYA_DIST']).resolve())]:
   for game,topics,intensity,count,old_n,new_n in [('charades',['afterDark','bawdy'],5,1,1,1),('lie',['adultFlirt','badDate'],4,3,3,3)]:
    expected=old_n if label=='baseline' else new_n
    p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
    p.set_default_timeout(12000)
    def route(r):
     u=urlparse(r.request.url)
     if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
      f=(dist/u.path.removeprefix('/myday/next/')).resolve()
      if f.is_file() and dist in f.parents:return r.fulfill(path=f)
     return r.abort()
    p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
    draft={'topics':topics,'exclude':[],'weights':{},'mode':'selected','match':'all','count':count,'intensity':intensity,'exactIntensity':True,'audience':'adult'}
    preset=[{'title':'Точная проверка','draft':draft}]
    p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};localStorage.setItem("tusnya:company:v1:user:123",JSON.stringify(["Игрок 1","Игрок 2","Игрок 3"]));localStorage.setItem("tusnya:topics:v1:'+game+':presets:user:123",'+json.dumps(json.dumps(preset))+');')
    errors=[];p.on('pageerror',lambda e: errors.append(str(e)));p.goto(URL,wait_until='domcontentloaded');p.locator(f'.tusnya-game-tile[data-game="{game}"]').click()
    p.get_by_role('button',name='Конструктор тем · пилот',exact=True).click();tc=p.locator('.tc');expect(tc).to_be_visible(timeout=20000);tc.get_by_role('button',name='Точная проверка',exact=True).click()
    start=tc.get_by_role('button',name='Начать с моими темами',exact=True);status=tc.locator('.tc-ready [role=status]');expect(start).to_be_disabled();expect(status).to_contain_text('0 доступно')
    tc.get_by_label('Все совершеннолетние и согласны на 18+').check();expect(status).to_contain_text(str(expected)+' доступно')
    if expected<count:
     expect(start).to_be_disabled();expect(tc.locator('.tc-ready .tc-warning')).to_contain_text('Карточек не хватает. Уменьши число, измени темы или уровень.')
    else:expect(start).to_be_enabled()
    assert not p.evaluate('document.documentElement.scrollWidth>innerWidth+1');assert not errors,errors;p.screenshot(path=str(OUT/f'{w}-{label}-{game}.png'),full_page=True)
    print(w,label,game,expected,'enabled' if expected>=count else 'disabled with explicit guidance','PASS',flush=True);p.close()
 b.close()
