import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ['DIST']).resolve()
OUT=Path(os.environ.get('SCREEN_DIR','/tmp/tusnya-v30-ux-screens'));OUT.mkdir(parents=True,exist_ok=True);URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def box(e):return e.evaluate('x=>({height:x.getBoundingClientRect().height,width:x.getBoundingClientRect().width})')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w in [320,390,430]:
  p=b.new_page(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce' if w==320 else 'no-preference')
  p.set_default_timeout(25000);p.route('**/*',route);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.add_init_script('Math.random=()=>0.35;window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345,first_name:"Тест"}},ready(){},expand(){}}};')
  def snap(s):
   p.screenshot(path=str(OUT/f'caption-after-{w}-{s}.png'),full_page=False);assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game=caption]').click();p.locator('[data-caption-mood=holiday]').click()
  tags=p.locator('.caption-tags button');tags.first.scroll_into_view_if_needed();snap('chips')
  tag_count=tags.count();assert all(box(x)['height']>=44 and box(x)['width']>=44 for x in tags.all())
  label=p.locator('.caption-consent').first;assert box(label)['height']>=44
  old=label.locator('input').is_checked();label.click(position={'x':min(160,int(box(label)['width'])-10),'y':22});assert label.locator('input').is_checked()!=old
  # Return to normal setting; category choice preserved and photo really loaded.
  label.click(position={'x':min(160,int(box(label)['width'])-10),'y':22});assert label.locator('input').is_checked()==old
  p.get_by_role('button',name='Играть',exact=True).click();p.get_by_role('button',name='Телефон у меня',exact=True).click()
  img=p.locator('img.caption-photo');expect(img).to_be_visible();p.wait_for_function('document.querySelector("img.caption-photo")?.naturalWidth>0')
  summary=p.locator('.caption-photo-info summary');summary.scroll_into_view_if_needed();assert box(summary)['height']>=44
  snap('license-collapsed');summary.click();assert summary.evaluate('x=>x.parentElement.open')
  assert p.locator('.caption-photo-info a').count()>0; snap('license-expanded')
  assert not errs,errs;print(w,'PASS tags',tag_count,'min44 label toggle, real loaded photo, license summary',box(summary),flush=True);p.close()
 b.close()
