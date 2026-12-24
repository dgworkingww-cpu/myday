"""Actual TUSNYA evening-locked Svoyak cannot reach private pack or prior standalone game.
Run only against final compiled V30-safe + catalog38 + private pack candidate."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['TUSNYA_DIST']).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
COMPANY='tusnya:company:v1:user:123';PACKS='tusnya:company-svoyak-packs:v1:user:123';SAVED='tusnya:myday-svoyak-s01-v1'
names=['Участник 1','Участник 2']
pack={'version':1,'revision':1,'packs':[{'id':'p1','name':'ЛОКАЛЬНЫЙ-QA-НАБОР','revision':1,'topics':[{'id':'t1','title':'QA-тема','questions':[{'id':'q1','prompt':'QA-Приватный вопрос','answer':'QA-Приватный ответ','aliases':[]}]}]}]}
saved={'mode':'solo','teams':[{'name':'Ты','score':0}],'phase':'board','active':0,'found':0,'attempted':0,'seen':[],'turn':None,'finalIndex':0,'finalLog':[],'seed':123,'timer':False,'answerSeconds':30,'edition':'party-inline-v25','themes24':[],'mood':'party'}
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def force_rename(field):
 field.evaluate("""el=>{Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'Новый участник X');el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}""")
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':390,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce')
 p.set_default_timeout(40000);p.route('**/*',route)
 data={COMPANY:json.dumps(names,ensure_ascii=False,separators=(',',':')),PACKS:json.dumps(pack,ensure_ascii=False,separators=(',',':')),SAVED:json.dumps(saved,ensure_ascii=False,separators=(',',':'))}
 p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};Math.random=()=>4.5/2147483647;for(const [k,v] of Object.entries('+json.dumps(data,ensure_ascii=False)+'))if(!localStorage.getItem(k))localStorage.setItem(k,v);')
 errs=[];req=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('request',lambda r:req.append((r.method,r.url,r.post_data or '')))
 btn=lambda s:p.get_by_role('button',name=s,exact=True)
 p.goto(URL,wait_until='domcontentloaded');btn('Собрать вечер').click();p.locator('.ev-root [data-mood="spicy"]').click()
 p.locator('.ev-root label').filter(has_text='Все игроки 18+').locator('input').check()
 ramp=p.locator('.ev-root label').filter(has_text='Разгон').locator('input');ramp.uncheck();btn('Движ').click();btn('Собрать вечер').click()
 first=p.locator('.ev-next h2').first if p.locator('.ev-next h2').count() else p.locator('.ev-card h2').first
 if first.inner_text()!='Свояк' and btn('Выбрать Свояк').count():btn('Выбрать Свояк').click()
 expect(first).to_have_text('Свояк');btn('Начать игру').click()
 for label in ['Свои наборы','Свой медиараунд','Визуальный раунд','Онлайн с друзьями','Продолжить','Новая партия']:
  assert btn(label).count()==0,label
 assert p.get_by_text('Свояк про своих',exact=True).count()==0
 assert p.locator('.company-svoyak').count()==0
 assert 'QA-Приватный ответ' not in p.locator('.ev-root').inner_html()
 assert p.evaluate('(k)=>localStorage.getItem(k)',SAVED)==data[SAVED]
 btn('Играть').click();p.locator('.company-teams summary').click()
 fields=p.locator('.ev-root input[aria-label^="Имя игрока"],.ev-root input[aria-label^="Игрок "]')
 expect(fields).to_have_count(2);assert fields.evaluate_all('(xs)=>xs.every(x=>x.readOnly)')
 expect(btn('3')).to_be_disabled();expect(btn('4')).to_be_disabled()
 assert p.locator('.game-teams>label input').evaluate_all('(xs)=>xs.every(x=>x.readOnly)')
 force_rename(fields.first);force_rename(p.locator('.game-teams>label input').first);btn('Открыть табло').click()
 expect(p.locator('.game-values button').first).to_be_visible()
 assert 'Новый участник X' not in p.locator('.ev-root').inner_text()
 assert p.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',COMPANY)==names
 assert p.evaluate('(k)=>localStorage.getItem(k)',SAVED)==data[SAVED]
 assert p.evaluate('(k)=>localStorage.getItem(k)',PACKS)==data[PACKS]
 btn('Вернуться к вечеру').click();btn('Не играли / пропустили').click();btn('В каталог').click()
 p.locator('.tusnya-game-tile[data-game="svoyak"]').click();expect(btn('Продолжить')).to_be_visible();expect(btn('Свои наборы')).to_be_visible();btn('Свои наборы').click()
 expect(p.get_by_role('heading',name=pack['packs'][0]['name'],exact=True)).to_be_visible()
 assert 'QA-Приватный ответ' not in p.locator('.company-svoyak').inner_html()
 btn('Играть').click();p.get_by_label('Игрок 1',exact=True).fill('Другой локальный игрок')
 assert p.get_by_label('Игрок 1',exact=True).input_value()=='Другой локальный игрок'
 assert p.evaluate('(k)=>localStorage.getItem(k)',SAVED)==data[SAVED]
 assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errs,errs
 assert all('QA-Приватный' not in u+body for _,u,body in req)
 print('390 locked adult Evening Svoyak: private/saved standalone routes absent, locked roster unchanged, local pack/saved match bytes untouched; normal standalone resume and private editor accessible after exit; no errors or private network',flush=True)
 b.close()
