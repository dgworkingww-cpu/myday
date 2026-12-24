import json,os,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
js="""import {LOCAL_TOPIC_V16 as c} from './frontend-next/src/games/local-topic-v16.ts';
import {NEVER_TOPIC_V15 as n} from './frontend-next/src/games/never-topic-v15.ts';
import {TOPICS} from './frontend-next/src/games/topics-v15/party-topic-engine.ts';
let result={};for(const game of ['truth','dare','who','charades','five','alias','never']){
let a=[...c,...n].filter(x=>x.game===game),b=a.filter(x=>!x.adult&&x.intensity<=3),topics=[...new Set(b.flatMap(x=>x.topics))];
topics.sort((x,y)=>b.filter(z=>z.topics.includes(y)).length-b.filter(z=>z.topics.includes(x)).length);
let id=topics[0];result[game]={label:TOPICS[id].label,group:TOPICS[id].group,count:new Set(a.flatMap(x=>x.topics)).size,cards:b.filter(x=>x.topics.includes(id))};}
console.log(JSON.stringify(result));"""
d=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',js],cwd=root))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'), args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [320,390]:
  for game in ["never","truth","dare","who","charades","five","alias"]:
   p=b.new_page(viewport={'width':width,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.add_init_script('window.Telegram={WebApp:{initData:"", initDataUnsafe:{user:{id:345}},ready(){},expand(){}}}')
   p.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''))
   p.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''))
   errs=[];p.on('pageerror', lambda e:errs.append(str(e)))
   p.goto(os.environ.get('TUSNYA_TEST_URL','http://127.0.0.1:4919/myday/next/tusnya.html'))
   p.locator('.tusnya-game-tile[data-game='+('truth' if game=='dare' else game)+']').click(timeout=30000)
   if game=='who':p.get_by_text('На одном телефоне',exact=True).click()
   p.get_by_role('button',name='Конструктор тем · пилот').click()
   if game=='dare':p.get_by_role('button',name='Действие',exact=True).click()
   entry=d[game]; p.locator('.tc-ready').wait_for(state='visible'); assert p.locator('.tc-topic').count()==entry['count'],(game,p.locator('.tc-topic').count(),entry['count'])
   p.locator('.tc-topics summary').filter(has_text=entry['group']).click()
   p.get_by_role('button',name='Добавить '+entry['label'],exact=True).click()
   p.locator('.tc-ready select').select_option('3' if game=='five' else '1')
   assert p.get_by_role('button',name='Начать с моими темами').is_enabled(),game
   p.get_by_role('button',name='Начать с моими темами').click()
   if game=='truth':assert p.get_by_role('button',name='Действие',exact=True).is_disabled();p.get_by_role('button',name='Правда',exact=True).click()
   if game=='dare':assert p.get_by_role('button',name='Правда',exact=True).is_disabled();p.get_by_role('button',name='Действие',exact=True).click()
   if game=='charades':p.get_by_role('button',name='Начать показ').click()
   if game=='five':p.get_by_role('button',name='Старт',exact=True).click()
   if game=='alias':p.get_by_role('button',name='Начать',exact=True).click()
   shown=p.locator('.pg-stage h2').inner_text(); matches=[c for c in entry['cards'] if c['prompt'] in shown];assert len(matches)==1,(game,shown)
   if game=='alias':
    for taboo in matches[0]['forbidden']:assert p.get_by_text(taboo,exact=True).is_visible(),taboo
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   assert not errs,errs
   seen=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:topics:v1:'+g+':history:user:345')||'[]')",game)
   assert matches[0]['id'] in seen,(game,seen)
   print(width,game,'PASS',entry['label'],matches[0]['id'],flush=True)
   p.close()
 b.close()
