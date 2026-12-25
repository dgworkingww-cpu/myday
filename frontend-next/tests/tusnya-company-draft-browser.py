"""Actual V38 catalog + local roster draft regression, 320/390. Mock Telegram and static asset routes only; no external network or real users. Run with TUSNYA_DIST and SCREEN_DIR."""
import os,json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
D=Path(os.environ['TUSNYA_DIST']).resolve();O=Path(os.environ['SCREEN_DIR']);O.mkdir(parents=True,exist_ok=True);url='https://tusnya.test/myday/next/tusnya.html';key='tusnya:company:v1:user:345'
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(D/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and D in f.parents:return r.fulfill(path=f)
 return r.abort()
def shot(p,w,s):
 assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');p.screenshot(path=str(O/f'{w}-{s}.png'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  c=b.new_context(viewport={'width':w,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');p=c.new_page();p.route('**/*',route);p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};');err=[];p.on('pageerror',lambda e:err.append(str(e)));p.goto(url,wait_until='domcontentloaded');tile=p.locator('.tusnya-game-tile');expect(tile).to_have_count(20);assert len(set(tile.evaluate_all('xs=>xs.map(e=>e.dataset.game)')))==20;shot(p,w,'home');p.get_by_role('button',name='Выбрать игру',exact=False).click();expect(p.get_by_role('heading',name='Выбирай игру')).to_be_in_viewport();shot(p,w,'catalog');print(w,'catalog filter height',p.locator('.tusnya-filters').bounding_box()['height'],'first tile y',tile.first.bounding_box()['y'],flush=True);p.get_by_role('searchbox',name='Найти игру').fill('никогда');expect(tile).to_have_count(1);p.get_by_role('button',name='Очистить поиск').click();expect(tile).to_have_count(20)
  company=p.get_by_role('region',name='Моя компания');company.get_by_role('button',name='Моя компания',exact=False).click();for_names=['Аня','Дима','Яна'];
  for i,n in enumerate(for_names):company.get_by_label(f'Имя игрока {i+1}').fill(n)
  company.get_by_role('button',name='Сохранить компанию').click();expect(company).to_contain_text('Аня · Дима · Яна');assert json.loads(p.evaluate('(k)=>localStorage.getItem(k)',key))==for_names
  company.get_by_role('button',name='Моя компания',exact=False).click();shot(p,w,'roster-before');company.get_by_role('button',name='Новая компания').click();shot(p,w,'roster-new');company.get_by_role('button',name='Моя компания',exact=False).click();shot(p,w,'roster-close');print(w,'roster after New→close',p.evaluate('(k)=>localStorage.getItem(k)',key),flush=True)
  assert json.loads(p.evaluate('(k)=>localStorage.getItem(k)',key))==for_names
  expect(company).to_contain_text('Аня · Дима · Яна')
  # Explicit cancel discards renamed draft, including a new-company draft.
  company.get_by_role('button',name='Моя компания',exact=False).click();company.get_by_label('Имя игрока 1').fill('Новый черновик');company.get_by_role('button',name='Отмена',exact=True).click();expect(company).to_contain_text('Аня · Дима · Яна')
  company.get_by_role('button',name='Моя компания',exact=False).click();company.get_by_role('button',name='Удалить сохранённый состав').click();shot(p,w,'forget-confirm');company.get_by_role('button',name='Не удалять').click();assert json.loads(p.evaluate('(k)=>localStorage.getItem(k)',key))==for_names
  company.get_by_role('button',name='Отмена',exact=True).click()
  p.locator('.tusnya-game-tile[data-game=never]').click();expect(p.get_by_label('Имя игрока 1')).to_have_value('Аня');p.get_by_role('button',name='Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc).to_be_visible();tc.locator('[data-profile=company]').click();shot(p,w,'quick-profile');print(w,'preset distance from profiles',round(tc.get_by_label('Название пресета').bounding_box()['y']-tc.locator('.tc-quick-profiles').bounding_box()['y']),flush=True);tc.locator('[data-profile=adult]').click();expect(tc.locator('.tc-quick-start')).to_have_count(0);consent=tc.get_by_role('checkbox',name='Все совершеннолетние и согласны на 18+');print(w,'adult consent distance from profile',round(consent.bounding_box()['y']-tc.locator('[data-profile=adult]').bounding_box()['y']),flush=True);consent.scroll_into_view_if_needed();shot(p,w,'adult-consent');tc.locator('[data-profile=company]').click();tc.get_by_label('Название пресета').fill('QA Сборник');tc.get_by_role('button',name='Сохранить',exact=True).click();expect(tc.get_by_role('button',name='QA Сборник',exact=True)).to_be_visible();tc.locator('[data-profile=memes]').click();tc.get_by_role('button',name='QA Сборник',exact=True).click();expect(tc.locator('[data-profile=company]')).to_have_attribute('aria-pressed','true');print(w,'saved preset return',flush=True);tc.locator('.tc-quick-start').click();shot(p,w,'never-round');expect(p.locator('.pg-step')).to_contain_text('1 / 3');p.get_by_role('button',name='Пропустить вопрос').click();expect(p.locator('.pg-step')).to_contain_text('2 / 3');p.get_by_role('button',name='Итоги партии').click();expect(p.get_by_role('heading',name='Вот это история!')).to_be_visible();shot(p,w,'never-result');p.get_by_role('button',name='Назад',exact=True).click();expect(tile).to_have_count(20)
  company=p.get_by_role('region',name='Моя компания');expect(company).to_contain_text('Аня · Дима · Яна')
  p.locator('.tusnya-game-tile[data-game=never]').click();p.get_by_role('button',name='Конструктор тем · пилот').click();tc=p.locator('.tc');expect(tc.get_by_role('button',name='QA Сборник',exact=True)).to_be_visible();p.get_by_role('button',name='Назад',exact=True).click();expect(tile).to_have_count(20)
  company=p.get_by_role('region',name='Моя компания');company.get_by_role('button',name='Моя компания',exact=False).click();company.get_by_role('button',name='Новая компания').click();expect(company.get_by_label('Имя игрока 1')).to_have_value('Игрок 1');assert json.loads(p.evaluate('(k)=>localStorage.getItem(k)',key))==for_names
  new_names=['Лена','Вася','Миша']
  for i,n in enumerate(new_names):company.get_by_label(f'Имя игрока {i+1}').fill(n)
  company.get_by_role('button',name='Сохранить компанию').click();expect(company).to_contain_text('Лена · Вася · Миша');assert json.loads(p.evaluate('(k)=>localStorage.getItem(k)',key))==new_names
  p.evaluate("localStorage.setItem('tusnya-test-saved-match','keep')");company.get_by_role('button',name='Моя компания',exact=False).click();company.get_by_role('button',name='Удалить сохранённый состав').click();assert json.loads(p.evaluate('(k)=>localStorage.getItem(k)',key))==new_names;company.get_by_role('button',name='Да, удалить имена').click();assert p.evaluate('(k)=>localStorage.getItem(k)',key) is None;assert p.evaluate("localStorage.getItem('tusnya-test-saved-match')")=='keep';expect(company).to_contain_text('Добавь игроков один раз');shot(p,w,'deleted')
  print(w,'PASS actual catalog20/search/profile/preset save+load return/skip/end/back, draft and delete confirm, no prior names lost on cancel',flush=True)
  assert not err,err;print(w,'page errors',err,flush=True);c.close()
 b.close()
