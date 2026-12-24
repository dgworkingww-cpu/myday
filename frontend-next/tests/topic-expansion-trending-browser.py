import os,json,subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[2]
js="""import {LOCAL_TOPIC_V16 as c} from './frontend-next/src/games/local-topic-v16.ts';
import {TOPICS} from './frontend-next/src/games/topics-v15/party-topic-engine.ts';
let result={};for(const game of ['imposter','phone','wrong']){
let a=c.filter(x=>x.game===game&&(game!=='imposter'||x.pair)&&(game!=='wrong'||x.answer)),b=a.filter(x=>!x.adult&&x.intensity<=3),topics=[...new Set(b.flatMap(x=>x.topics))];
topics.sort((x,y)=>b.filter(z=>z.topics.includes(y)).length-b.filter(z=>z.topics.includes(x)).length);
let id=topics[0];result[game]={label:TOPICS[id].label,group:TOPICS[id].group,count:new Set(a.flatMap(x=>x.topics)).size,cards:game==='wrong'?b:b.filter(x=>x.topics.includes(id))};}
console.log(JSON.stringify(result));"""
d=json.loads(subprocess.check_output(['node','--experimental-strip-types','--input-type=module','-e',js],cwd=root))
url=os.environ.get('TUSNYA_TEST_URL','http://127.0.0.1:4922/myday/next/tusnya.html')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'), args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [int(x) for x in os.environ.get("TEST_WIDTHS","320,390").split(",")]:
  for game in os.environ.get("TEST_GAMES","phone,imposter,wrong").split(","):
   p=b.new_page(viewport={'width':width,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True,reduced_motion='reduce')
   p.add_init_script('window.Telegram={WebApp:{initData:"", initDataUnsafe:{user:{id:345}},ready(){},expand(){}}}')
   p.route('**/telegram-web-app.js',lambda r:r.fulfill(status=200,body=''))
   p.route('**/backend-config.js',lambda r:r.fulfill(status=200,body=''))
   errs=[];p.on('pageerror', lambda e:errs.append(str(e)))
   p.goto(url)
   p.locator('.tusnya-game-tile[data-game='+game+']').click(timeout=30000)
   if game=='imposter':p.get_by_text('На одном телефоне',exact=True).click()
   p.get_by_role('button',name='Продолжить',exact=True).click()
   p.get_by_role('button',name='Конструктор тем · пилот',exact=True).click()
   p.get_by_role("button",name="Только 18+",exact=True).click();assert p.get_by_role("button",name="Начать с моими темами").is_disabled()
   p.get_by_role("button",name="Обычная",exact=True).click()
   entry=d[game]; p.locator('.tc-ready').wait_for(state='visible'); assert p.locator('.tc-topic').count()==entry['count']
   if game!='wrong':
    p.locator('.tc-topics summary').filter(has_text=entry['group']).click()
    p.get_by_role('button',name='Добавить '+entry['label'],exact=True).click()
   n=p.locator('.tg-name input').count()
   p.locator('.tc-ready select').select_option(str(n) if game=='wrong' else '1')
   p.get_by_role('button',name='Начать с моими темами').click()
   if game=='wrong':
    p.get_by_role('button',name='Начать блиц').click()
    matches=[]
    for seat in range(n):
     p.get_by_role('button',name='Старт',exact=True).click()
     shown=p.locator('.tg-stage h2').inner_text(); m=[c for c in entry['cards'] if c['prompt']==shown];assert len(m)==1,(game,shown)
     matches.append(m[0])
     p.get_by_text('Верный ответ для судьи',exact=True).click()
     assert p.get_by_text(m[0]['answer'],exact=True).is_visible()
     p.get_by_role('button',name='Неправильно! +1').click()
     expect(p.get_by_text('ХОД ЗАВЕРШЁН',exact=True)).to_be_visible()
     p.get_by_role('button',name='Финальные результаты' if seat==n-1 else 'Передать ход').click()
    assert len({c['id'] for c in matches})==n
    p.get_by_role('button',name='Реванш').click()
   else:
    p.get_by_role('button',name='Мне можно смотреть').click()
    shown=p.locator('.tg-stage h2').inner_text()
    matches=[c for c in entry['cards'] if (shown in c['pair'] if game=='imposter' else c['prompt']==shown)]
    assert matches,(game,shown)
   assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
   assert not errs,errs
   seen=p.evaluate("(g)=>JSON.parse(localStorage.getItem('tusnya:topics:v1:'+g+':history:user:345')||'[]')",game)
   assert any(c['id'] in seen for c in matches),(game,seen)
   if game=='wrong':
    button=p.get_by_role('button',name='Начать с моими темами');assert len(seen)==n and button.is_visible()
    if len(entry['cards'])-n<n:assert button.is_disabled()
   print(width,game,'PASS',entry['label'],seen,flush=True)
   p.close()
 b.close()
