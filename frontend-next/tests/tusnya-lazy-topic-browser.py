"""Cold catalogue JS bytes, strict startup and lazy failure/in-memory offline return on 320/390.
Real compiled files served by Playwright route fixture (no live server/auth)."""
import gzip,json,os,subprocess
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[2]
DIST=Path(os.environ.get('TUSNYA_DIST',str(ROOT/'frontend-next/dist'))).resolve()
BASE=Path(os.environ['TUSNYA_BASELINE_DIST']).resolve()
data=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',"""import {NEVER_TOPIC_V21 as n} from './frontend-next/src/games/never-topic-v21.ts';import {TOPICS} from './frontend-next/src/games/topics-v15/party-topic-engine.ts';let safe=n.filter(c=>!c.adult&&c.intensity<=3),topic=safe[0].topics[0],cards=safe.filter(c=>c.topics.includes(topic));if(cards.length<2)throw Error('fixture needs >=2');console.log(JSON.stringify({topic,label:TOPICS[topic].label,group:TOPICS[topic].group,cards,history:[cards[0].id]}));"""],cwd=ROOT))
URL='https://tusnya.test/myday/next/tusnya.html'

def make(b,width,root,fail=False):
 c=b.new_context(viewport={'width':width,'height':845},device_scale_factor=1,has_touch=True,is_mobile=True,reduced_motion='reduce')
 p=c.new_page();p.set_default_timeout(30000);calls=[];errors=[];blocked={'lazy':fail}
 def route(r):
  u=urlparse(r.request.url)
  if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
  if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
  if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
   f=(root/u.path.removeprefix('/myday/next/')).resolve()
   if f.is_file() and root in f.parents:
    if f.suffix=='.js':
     calls.append(f.name)
     if blocked['lazy'] and ('never-topic-v21-' in f.name or 'local-topic-v21-' in f.name):return r.abort('failed')
    return r.fulfill(path=f)
  return r.abort()
 p.route('**/*',route);p.on('pageerror',lambda e:errors.append(str(e)))
 p.add_init_script('window.Telegram={WebApp:{initData:"mock",initDataUnsafe:{user:{id:345}},ready(){},expand(){}}};localStorage.setItem("tusnya:topics:v1:never:history:user:345",'+json.dumps(json.dumps(data['history']))+');localStorage.setItem("tusnya:topics:v1:never:presets:user:345",'+json.dumps(json.dumps([{'title':'Сохранённые темы','draft':{'topics':[data['topic']],'exclude':[],'weights':{},'match':'any','mode':'selected','intensity':3,'exactIntensity':False,'audience':'safe','count':1}}]))+');')
 p.goto(URL,wait_until='networkidle');expect(p.locator('.tusnya-game-tile[data-game="never"]')).to_be_visible()
 return c,p,calls,errors,blocked

def report(root,calls):
 files=[root/'assets'/f for f in set(calls) if (root/'assets'/f).is_file()]
 return {'scripts':len(files),'raw':sum(f.stat().st_size for f in files),'gzip_estimate':sum(len(gzip.compress(f.read_bytes(),compresslevel=9,mtime=0)) for f in files)}

def btn(p,text):return p.get_by_role('button',name=text,exact=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [320,390]:
  c,p,calls,errors,_=make(b,w,BASE);old=report(BASE,calls);assert not errors,errors;c.close()
  c,p,calls,errors,blocked=make(b,w,DIST);new=report(DIST,calls);assert not any(('topic-v1' in x or 'topic-v21' in x) for x in calls),calls
  # V21 keeps V20 lazy architecture; more game/quiz code is expected, new local banks must not enter cold startup.
  assert new['raw']<=old['raw']+250000 and new['gzip_estimate']<=old['gzip_estimate']+70000,(old,new)
  print(w,'cold JS',json.dumps({'baseline':old,'lazy':new}),flush=True)
  p.locator('.tusnya-game-tile[data-game="never"]').click();btn(p,'Конструктор тем · пилот').click();expect(btn(p,'Начать с моими темами')).to_be_visible()
  assert sum('never-topic-v21-' in x for x in calls)==1 and not any('local-topic-v21-' in x for x in calls),calls
  expect(btn(p,'Сохранённые темы')).to_be_visible();btn(p,'Сохранённые темы').click();expect(p.locator('.tc-ready p[role=status]')).to_contain_text(f'{len(data["cards"])-1} доступно');expect(p.locator('.tc-ready p[role=status]')).to_contain_text('1 уже видели')
  btn(p,'Вернуться к обычной колоде').click();c.set_offline(True);blocked['lazy']=True
  btn(p,'Конструктор тем · пилот').click();expect(btn(p,'Сохранённые темы')).to_be_visible();btn(p,'Сохранённые темы').click();expect(p.locator('.tc-ready p[role=status]')).to_contain_text('1 уже видели');expect(btn(p,'Начать с моими темами')).to_be_enabled();btn(p,'Начать с моими темами').click()
  shown=p.locator('.pg-stage h2').inner_text();assert any(x['prompt'] in shown for x in data['cards'][1:]),shown;assert data['cards'][0]['prompt'] not in shown
  assert sum('never-topic-v21-' in x for x in calls)==1;assert not errors,errors;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');print(w,'strict saved preset/history, cached offline launch PASS',flush=True);c.close()
  c,p,calls,errors,blocked=make(b,w,DIST,True);p.locator('.tusnya-game-tile[data-game="never"]').click();btn(p,'Конструктор тем · пилот').click();expect(p.get_by_role('alert')).to_contain_text('Не удалось загрузить колоду');expect(btn(p,'Начать с моими темами')).to_have_count(0);expect(btn(p,'Повторить загрузку')).to_be_visible();expect(btn(p,'Перезагрузить приложение')).to_be_visible();btn(p,'Вернуться к обычной колоде').click();btn(p,'Начать').click();expect(p.locator('.pg-stage h2')).to_contain_text('Я никогда не');assert not errors,errors;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');print(w,'cold lazy network failure shows error, no fallback in strict, normal deck explicitly starts PASS',flush=True);c.close()
  c,p,calls,errors,_=make(b,w,DIST);p.locator('.tusnya-game-tile[data-game="auction"]').click();btn(p,'Конструктор тем · пилот').click();expect(btn(p,'Начать с моими темами')).to_be_visible();assert sum('local-topic-v21-' in x for x in calls)==1 and not any('never-topic-v21-' in x for x in calls),calls;btn(p,'Начать с моими темами').click();expect(p.locator('.np-card h2')).to_be_visible();assert not errors,errors;assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1');print(w,'general bank requested only by local constructor, actual auction startup PASS',flush=True);c.close()
 b.close()
