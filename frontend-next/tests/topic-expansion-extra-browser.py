import json,os,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
js="""import {LOCAL_TOPIC_V16 as c} from './frontend-next/src/games/local-topic-v16.ts';
import {TOPICS} from './frontend-next/src/games/topics-v15/party-topic-engine.ts';
let result={};for(const game of ['lie','spy','auction','court','caption','ranking','story']){
let a=c.filter(x=>x.game===game),b=a.filter(x=>!x.adult&&x.intensity<=3),topics=[...new Set(b.flatMap(x=>x.topics))];
topics.sort((x,y)=>b.filter(z=>z.topics.includes(y)).length-b.filter(z=>z.topics.includes(x)).length);
let ids=[topics[0]];if(game==='lie')for(let t of topics.slice(1)){if(b.filter(x=>ids.some(k=>x.topics.includes(k))).length>=3)break;ids.push(t)}
result[game]={topics:ids.map(id=>({label:TOPICS[id].label,group:TOPICS[id].group})),count:new Set(a.flatMap(x=>x.topics)).size,cards:b.filter(x=>ids.some(id=>x.topics.includes(id)))};
}
console.log(JSON.stringify(result));"""
d=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',js],cwd=root))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'), args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [320,390]:
  for game in d:
   p=b.new_page(viewport={'width':width,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.add_init_script('window.Telegram={WebApp:{initData:"", initDataUnsafe:{user:{id:345}},ready(){},expand(){}}}')
   p.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''))
   p.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''))
   errs=[];p.on('pageerror', lambda e:errs.append(str(e)))
   p.goto(os.environ.get('TUSNYA_TEST_URL','http://127.0.0.1:4920/myday/next/tusnya.html'),wait_until='domcontentloaded')
   p.locator('.tusnya-game-tile[data-game='+game+']').click(timeout=30000)
   if game=='spy':p.get_by_text('На одном телефоне',exact=True).click()
   p.get_by_role('button',name='Конструктор тем · пилот').click()
   entry=d[game]; p.locator('.tc-ready').wait_for(state='visible'); assert p.locator('.tc-topic').count()==entry['count'],(game,p.locator('.tc-topic').count(),entry['count'])
   for t in entry['topics']:
    btn=p.get_by_role('button',name='Добавить '+t['label'],exact=True)
    if not btn.is_visible():p.locator('.tc-topics summary').filter(has_text=t['group']).click()
    btn.click()
   p.locator('.tc-ready select').select_option('3' if game=='lie' else '1')
   assert p.get_by_role('button',name='Начать с моими темами').is_enabled(),game
   p.get_by_role('button',name='Начать с моими темами').click()
   if game=='lie':
    p.get_by_role('button',name='Готов писать').click()
    shown=p.locator('.pg-idea').inner_text()
   elif game=='spy':
    p.get_by_role('button',name='Показать мою роль').click()
    if 'Ты шпион' in p.locator('.pg-stage h2').inner_text():
     p.get_by_role('button',name='Скрыть карточку и передать').click();p.get_by_role('button',name='Показать мою роль').click()
    shown=p.locator('.pg-stage h2').inner_text()
   else:
    if game in ('caption','ranking','story'):p.get_by_role('button',name='Телефон у меня').click()
    shown=p.locator('.np-card h2').inner_text()
   matches=[c for c in entry['cards'] if c['prompt'] in shown];assert len(matches)==1,(game,shown)
   if game=='spy':assert any(r in p.locator('.pg-stage').inner_text() for r in matches[0]['roles'])
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(game,width,p.evaluate('document.documentElement.scrollWidth'))
   assert not errs,errs
   seen=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:topics:v1:'+g+':history:user:345')||'[]')",game)
   assert matches[0]['id'] in seen,(game,seen)
   print(width,game,'PASS',matches[0]['id'],flush=True)
   p.close()
 b.close()
