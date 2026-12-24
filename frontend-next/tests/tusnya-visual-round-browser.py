"""Two complete visual mini-round themes × 320/390, real locally served images and score.
No external asset retrieval or live Telegram rooms. Includes load error/skip and exit protection."""
import json,os,subprocess,re
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2];DIST=Path(os.environ.get('TUSNYA_DIST',str(ROOT/'frontend-next/dist'))).resolve();URL='https://tusnya.test/myday/next/tusnya.html'
data=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"import {VISUAL_THEMES as themes,VISUAL_ASSETS as assets} from './frontend-next/src/games/visual-round-data.ts';console.log(JSON.stringify({themes,assets}));"],cwd=ROOT))
assets=data['assets'];screens=Path(os.environ.get('VISUAL_SCREEN_DIR','/tmp/v20-visual-screens'));screens.mkdir(parents=True,exist_ok=True)

def make(b,w,fail=False,fail_asset='carousel'):
 c=b.new_context(viewport={'width':w,'height':845},device_scale_factor=1,has_touch=True,is_mobile=True,reduced_motion='reduce');p=c.new_page();p.set_default_timeout(30000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)));blocked={'fail':fail}
 def route(r):
  u=urlparse(r.request.url)
  if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
  if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
  if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
   f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
   if f.is_file() and DIST in f.parents:
    if blocked['fail'] and assets[fail_asset]['file'] in u.path:return r.abort('failed')
    return r.fulfill(path=f)
  return r.abort()
 p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Визуальный раунд',exact=True).click();expect(p.get_by_role('heading',name='Визуальный раунд')).to_be_visible();return c,p,errors,blocked

def btn(p,text):return p.get_by_role('button',name=text,exact=True)
def image(p,asset):return p.locator('button.vr-photo').filter(has=p.get_by_alt_text(assets[asset]['alt'],exact=True))
def decoded(p,n):
 expect(p.locator('.vr-grid img')).to_have_count(n);p.wait_for_function("n=>Array.from(document.querySelectorAll('.vr-grid img')).length===n&&Array.from(document.querySelectorAll('.vr-grid img')).every(x=>x.complete&&x.naturalWidth>0)",arg=n);assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [int(v) for v in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for theme in data['themes']:
   if os.environ.get('VISUAL_NEW_ONLY') and theme['id'] not in ('rebus-workshop','eye-test'):continue
   c,p,errors,_=make(b,w);p.locator('.vr-theme').filter(has_text=theme['title']).click();score=0
   for q in theme['rounds']:
    if q['kind']=='memory':
     expect(p.locator('.vr-card')).to_have_attribute('data-phase','study');decoded(p,len(q['study']));p.screenshot(path=str(screens/f'{w}-memory-study.png'));expect(btn(p,'Запомнил')).to_be_enabled();btn(p,'Запомнил').click()
    expect(p.locator('.vr-card')).to_have_attribute('data-phase','answer');
    if q['kind']=='difference':expect(p.locator('.vr-preload')).to_have_count(1);p.wait_for_function("()=>document.querySelector('.vr-preload').naturalWidth>0");expect(p.locator('.vr-sector-button')).to_have_count(4)
    else:decoded(p,len(q['images']))
    assert p.locator('.vr-credits').count()==0
    if q['kind'] in ('match','multi','order','memory','difference','assemble','provenance'):p.screenshot(path=str(screens/f'{w}-{q["kind"]}.png'))
    if q['kind']=='difference':
     expect(p.locator('.vr-sector-button .vr-sector[style*="scaleX"]')).to_have_count(1);assert p.locator('.vr-sector-grid').first.screenshot()!=p.locator('.vr-sector-grid').nth(1).screenshot();x=p.locator('.vr-sector-button').nth(q['region']);expect(x).to_be_enabled();x.press('Space');expect(x).to_have_attribute('aria-pressed','true')
    elif q['kind']=='assemble':
     for word in q['wordAnswer']:btn(p,word).click()
    elif q['kind']=='provenance':
     for aid in q['images']:
      x=p.locator('.vr-provenance').filter(has=p.get_by_alt_text(assets[aid]['alt'],exact=True));x.get_by_role('button',name=re.compile('ИИ$' if aid in q['ai'] else 'Фотография$')).click()
    elif q['kind']=='match':
     for l in q['labels']:
      image(p,l['image']).click();btn(p,l['text']).click()
    else:
     for aid in q['correct']:
      x=image(p,aid);expect(x).to_be_enabled();x.focus();x.press('Space');expect(x).to_have_attribute('aria-pressed','true')
    submit=btn(p,'Подтвердить ответ');expect(submit).to_be_enabled();submit.evaluate('(el)=>{el.click();el.click();}');score+=q['tier']*100
    expect(p.locator('.vr-result')).to_have_attribute('data-outcome','correct');expect(p.locator('.vr-progress strong')).to_contain_text(str(score));expect(p.locator('.vr-result')).to_contain_text(q['explanation'])
    expect(p.locator('.vr-credits li')).to_have_count(len(q['images']));p.locator('.vr-credits summary').click();assert all(x.get_attribute('href').startswith('https://commons.wikimedia.org/') or '/svoyak/' in x.get_attribute('href') for x in p.locator('.vr-credits li a:first-child').all());p.locator('.vr-credits summary').click()
    if q['tier']==3:
     btn(p,'К «Свояку»').click();expect(p.get_by_role('dialog')).to_be_visible();expect(btn(p,'Продолжить')).to_be_focused();btn(p,'Продолжить').click();expect(p.locator('.vr-progress strong')).to_contain_text(str(score))
    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');assert not errors,errors;print(w,theme['id'],q['tier'],q['kind'],'PASS',flush=True)
    btn(p,'Итоги раунда' if q['tier']==5 else 'Следующее задание').click()
   expect(p.locator('.vr-score-end')).to_contain_text('1500 / 1500');expect(p.get_by_text('Верных: 5 из 5')).to_be_visible();btn(p,'К «Свояку»').click();expect(p.get_by_role('button',name='Визуальный раунд',exact=True)).to_be_visible();c.close()
  if os.environ.get('VISUAL_NEW_ONLY'):
   c,p,errors,blocked=make(b,w,True,'hedgehog');p.locator('.vr-theme').filter(has_text='Мемная лаборатория').click();expect(p.get_by_role('alert')).to_contain_text('Не все кадры загрузились');expect(btn(p,'Подтвердить ответ')).to_be_disabled();expect(btn(p,'ёж')).to_be_disabled();blocked['fail']=False;btn(p,'Повторить загрузку').click();decoded(p,1);expect(btn(p,'ёж')).to_be_enabled();btn(p,'жёлудь').click();btn(p,'ёж').click();btn(p,'Подтвердить ответ').click();expect(p.locator('.vr-result')).to_have_attribute('data-outcome','wrong');expect(p.locator('.vr-progress strong')).to_contain_text('0');btn(p,'Следующее задание').click();btn(p,'Пропустить').click();expect(p.locator('.vr-result')).to_have_attribute('data-outcome','skip');expect(p.locator('.vr-progress strong')).to_contain_text('0');assert not errors,errors;print(w,'new media load failure, retry, wrong and skip zero PASS',flush=True);c.close();continue
  c,p,errors,blocked=make(b,w,True);p.locator('.vr-theme').filter(has_text='Мир в объективе').click();expect(p.get_by_role('alert')).to_contain_text('Не все кадры загрузились');expect(btn(p,'Подтвердить ответ')).to_be_disabled();blocked['fail']=False;btn(p,'Повторить загрузку').click();decoded(p,3);expect(image(p,'carousel')).to_be_enabled();image(p,'geode').click();btn(p,'Подтвердить ответ').click();expect(p.locator('.vr-result')).to_have_attribute('data-outcome','wrong');expect(p.locator('.vr-progress strong')).to_contain_text('0');btn(p,'Следующее задание').click();btn(p,'Пропустить').click();expect(p.locator('.vr-result')).to_have_attribute('data-outcome','skip');expect(p.locator('.vr-progress strong')).to_contain_text('0');assert not errors,errors;print(w,'real media load failure, retry, wrong and skip zero PASS',flush=True);c.close()
 b.close()
