"""Actual narrow UI, exact periods and opt-in archive. No live network."""
from pathlib import Path
from urllib.parse import urlparse
import json,os,subprocess
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',str(Path(__file__).resolve().parents[1]/'dist'))).resolve()
URL='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 p=urlparse(r.request.url)
 if p.netloc=='tusnya.test' and p.path.startswith('/myday/next/'):
  f=(ROOT/p.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  p=b.new_page(viewport={'width':w,'height':845},is_mobile=True,has_touch=True,reduced_motion='reduce')
  p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
  p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:123}},ready(){},expand(){}}};')
  p.set_default_timeout(25000);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
  p.goto(URL,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game="svoyak"]').click();p.get_by_role('button',name='Играть',exact=True).click()
  p.locator('[data-mood="mix"]').click();p.locator('.arena-topics > summary').click();assert p.get_by_text('Архив · только вручную',exact=True).count()==0
  p.locator('[data-mood="memes"]').click();p.get_by_text('Проверенная свежесть мемов',exact=True).click()
  assert p.get_by_role('button',name='Последние 14 дней · 1 вопросов · 0/6 тем · недостаточно',exact=True).is_disabled()
  assert p.get_by_role('button',name='15–30 дней · 3 вопросов · 0/6 тем · недостаточно',exact=True).is_disabled()
  p.get_by_text('Архив · только вручную',exact=True).click()
  archive=p.get_by_role('button',name='Архив 2025 · 8',exact=True);expect(archive).to_have_attribute('aria-pressed','false');archive.click()
  start=p.get_by_role('button',name='Открыть табло',exact=True);assert start.is_disabled()
  names=['Числа, слова и звуки','Нейрозвери','Интернет-вселенные','Реплики на каждый день','Звёзды и экраны']
  for name in names:p.get_by_role('group',name='Выбери конкретные темы').get_by_role('button',name=name,exact=False).click()
  expect(start).to_be_enabled();assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');start.click()
  saved=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'));assert saved['edition']=='party-inline-v14';assert set(saved['themes24'])==set(names+['Архив 2025'])
  actual=[e.get_attribute('aria-label') for e in p.locator('.game-values').all()];assert set(actual)==set(saved['themes24'])
  archiveGroup=p.locator('.game-values[aria-label="Архив 2025"]')
  archiveGroup.locator('button').first.click()
  special=p.get_by_role('button',name='Показать вопрос',exact=True)
  if special.count():special.click()
  stored=json.loads(p.evaluate('localStorage.getItem("tusnya:myday-svoyak-s01-v1")'))
  code="import {localDeck} from './src/games/local-youth.ts';const g="+json.dumps(stored,ensure_ascii=False)+";const d=localDeck(g);const q=d.groups[Math.floor(g.turn.id/5)].clues[g.turn.id%5];console.log(JSON.stringify(q));"
  q=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',code],cwd=Path(__file__).resolve().parents[1]))
  assert p.get_by_role('link',name='Проверка факта',exact=True).count()==0
  p.get_by_role('button',name='Начать отсчёт',exact=True).click();p.get_by_role('button',name=q['choices'][q['answer']],exact=True).click()
  expect(p.get_by_role('link',name='Проверка факта',exact=True)).to_have_attribute('href',q['reference'])
  assert not errs,errs;print(w,'fresh/month shortage disabled, archive opt-in, exact six themes, v14 save and sourced answer PASS',flush=True)
  p.close()
 b.close()
