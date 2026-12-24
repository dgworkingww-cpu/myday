"""Actual newest constructor cards, never fallback to seeded old history. No server."""
import json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2]
DIST=Path(os.environ.get("TUSNYA_DIST",str(ROOT/"frontend-next/dist"))).resolve()
js="""import {LOCAL_TOPIC_V21 as c} from './frontend-next/src/games/local-topic-v21.ts';import {reviewRemainingTopics,remainingTopicRevisions} from './frontend-next/src/games/editorial-local-remaining-topics-v25.ts';import {TOPICS} from './frontend-next/src/games/topics-v15/party-topic-engine.ts';let out={};const all=reviewRemainingTopics(c),isNew=x=>Object.hasOwn(remainingTopicRevisions,x.id);for(const g of new Set(all.filter(isNew).map(x=>x.game))){let a=all.filter(x=>x.game===g),b=a.filter(x=>isNew(x)&&!x.adult&&x.intensity<=3),ids=[...new Set(b.flatMap(x=>x.topics))].sort((x,y)=>b.filter(z=>z.topics.includes(y)).length-b.filter(z=>z.topics.includes(x)).length);let need=g==='wrong'?4:['lie','identity','five'].includes(g)?3:1,picks=[];for(let t of ids){picks.push(t);if(b.filter(x=>picks.some(k=>x.topics.includes(k))).length>=need)break;}out[g]={topics:picks.map(id=>TOPICS[id]),old:a.filter(x=>!isNew(x)||x.adult||x.intensity>3).map(x=>x.id),cards:b.filter(x=>picks.some(id=>x.topics.includes(id))),need,count:new Set(a.flatMap(x=>x.topics)).size}}console.log(JSON.stringify(out));"""
data=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',js],cwd=ROOT))
url='https://tusnya.test/myday/next/tusnya.html'
def route(r):
 u=urlparse(r.request.url)
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(DIST/u.path.removeprefix('/myday/next/')).resolve()
  if f.is_file() and DIST in f.parents:return r.fulfill(path=f)
 return r.abort()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'), args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [int(x) for x in os.environ.get('TEST_WIDTHS','320,390').split(',')]:
  for game in os.environ.get('TEST_GAMES','five,lie,spy,sync,auction,ranking,story').split(','):
   entry=data[game];p=b.new_page(viewport={'width':width,'height':844},has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.set_default_timeout(30000)
   p.route('**/*',route);p.route('https://telegram.org/**',lambda r:r.fulfill(body=''));p.route('**/backend-config.js',lambda r:r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript'))
   p.add_init_script('window.Telegram={WebApp:{initData:"mock", initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};localStorage.setItem('+json.dumps('tusnya:topics:v1:'+game+':history:user:345')+','+json.dumps(json.dumps(entry['old']))+');')
   errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
   p.goto(url,wait_until='domcontentloaded');p.locator('.tusnya-game-tile[data-game='+('truth' if game=='dare' else game)+']').click()
   def btn(name):return p.get_by_role('button',name=name,exact=True)
   if game in ('spy','who','flag','sync','imposter'):p.get_by_text('На одном телефоне',exact=True).click()
   if game in ('imposter','phone','wrong'):btn('Продолжить').click()
   btn('Свои темы' if game in ('identity','flag','sync') else 'Конструктор тем · пилот').click()
   if game=='dare':btn('Действие').click()
   p.locator('.tc-ready').wait_for(state='visible'); assert p.locator('.tc-topic').count()==entry['count']
   for t in entry['topics']:
    add=btn('Добавить '+t['label'])
    if not add.is_visible():p.locator('.tc-topics summary').filter(has_text=t['group']).click()
    add.click()
   p.locator('.tc-ready select').select_option(str(entry['need']))
   expect(btn('Начать с моими темами')).to_be_enabled(timeout=30000);btn('Начать с моими темами').focus();btn('Начать с моими темами').press('Enter')
   if game=='truth':assert btn('Действие').is_disabled();btn('Правда').click()
   if game=='dare':assert btn('Правда').is_disabled();btn('Действие').click()
   if game=='charades':btn('Начать показ').click()
   if game=='five':btn('Старт').click()
   if game=='alias':btn('Начать').click()
   if game=='lie':
    btn('Готов писать').click();shown=p.locator('.pg-idea').inner_text()
   elif game=='spy':
    btn('Показать мою роль').click()
    if 'Ты шпион' in p.locator('.pg-stage h2').inner_text():
     btn('Скрыть карточку и передать').click();btn('Показать мою роль').click()
    shown=p.locator('.pg-stage h2').inner_text()
   elif game=='identity':
    btn('Остальные готовы посмотреть').click();shown=p.locator('.fg-stage h2').inner_text()
   elif game in ('phone','imposter'):
    btn('Мне можно смотреть').click();shown=p.locator('.tg-stage h2').inner_text()
   elif game=='wrong':
    p.get_by_role('button',name='Начать блиц').click();btn('Старт').click();shown=p.locator('.tg-stage h2').inner_text();p.get_by_text('Верный ответ для судьи',exact=True).click()
   elif game in ('flag','sync'):
    shown=p.locator('.fg-stage h2').inner_text()
   elif game in ('caption','ranking','story'):
    assert p.locator('.np-dialog').count()==1 and not p.locator('.np-dialog').is_visible();p.get_by_role('button',name='Назад',exact=True).click();assert p.locator('.np-dialog[open]').is_visible();p.get_by_role('button',name='Продолжить',exact=True).click();assert not p.locator('.np-dialog').is_visible();btn('Телефон у меня').click();shown=p.locator('.np-card h2').inner_text()
   elif game in ('court','auction'):
    shown=p.locator('.np-card h2').inner_text()
   else:
    shown=p.locator('.pg-stage h2').inner_text()
   matches=[c for c in entry['cards'] if (shown in c['pair'] if game=='imposter' else c['prompt'] in shown)];assert len(matches)==1,(game,shown)
   if game=='alias':
    for word in matches[0]['forbidden']:assert p.get_by_text(word,exact=True).is_visible()
   if game=='wrong':assert p.get_by_text(matches[0]['answer'],exact=True).is_visible()
   if game=='spy':assert any(r in p.locator('.pg-stage').inner_text() for r in matches[0]['roles'])
   if game=='identity':
    btn('Скрыть слово и начать').click();assert matches[0]['prompt'] not in p.locator('.fg-stage').inner_text();btn('Угадал!').click();assert matches[0]['prompt'] in p.locator('.fg-stage h2').inner_text()
   if game in ('flag','sync'):
    btn('Голосовать').click()
    for i in range(3):
     btn('Мне можно смотреть').click()
     if game=='sync':assert p.locator('.fg-choice span:last-child').all_inner_texts()==matches[0]['choices']
     if i==1:btn('Пропустить голос').click()
     else:p.locator('.fg-choice').first.click()
    expect(p.get_by_role('region',name='Оценка карточки')).to_be_visible()
    btn('😐 Скучно').click();saved=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:feedback:v1:'+g+':user:345'))",game);assert saved[matches[0]['id']]['rating']=='boring'
    btn('Итоги партии').click()
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   assert not errs,errs
   seen=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:topics:v1:'+g+':history:user:345')||'[]')",game)
   assert matches[0]['id'] in seen,(game,seen)
   print(width,game,'REMAINING EDITORIAL PASS',matches[0]['id'],flush=True)
   p.close()
 b.close()
