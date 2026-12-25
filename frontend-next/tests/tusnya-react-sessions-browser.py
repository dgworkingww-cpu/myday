"""Deterministic full sessions using the compiled V55 local app in Chromium.
No alternate game model; controller decisions are test fixtures for human judging.
No real users, network, or protected audio/video. Playwright clock only skips waiting.
"""
import os,json,time,random,re,traceback
from pathlib import Path
from urllib.parse import urlparse
from concurrent.futures import ProcessPoolExecutor,as_completed
from datetime import datetime,timezone
from playwright.sync_api import sync_playwright,expect
ROOT=Path(os.environ.get('TUSNYA_DIST',Path(__file__).resolve().parents[1]/'dist')).resolve()
OUT=Path(os.environ.get('QA_OUT','/tmp/tusnya-react-sessions'));OUT.mkdir(parents=True,exist_ok=True)
URL='https://tusnya.test/myday/next/tusnya.html';GAMES=['five','identity','wrong'];COUNT=int(os.environ.get('SESSIONS','100'));WORKERS=int(os.environ.get('WORKERS','3'));SELECT=os.environ.get('GAMES',','.join(GAMES)).split(',');SEED=os.environ.get('SEED');BASE=0x5E582026
MOODS=['party','memes','smart','spicy','mix','holiday'];LABELS={'party':'Тусовка','memes':'Мемы','smart':'Умное','spicy':'18+','mix':'Всё вперемешку','holiday':'Новый год'}
assert COUNT>0 and WORKERS>0 and set(SELECT)<=set(GAMES) and ROOT.is_dir()
def route(r):
 u=urlparse(r.request.url)
 if 'telegram-web-app.js' in u.path:return r.fulfill(body='')
 if 'backend-config.js' in u.path:return r.fulfill(body='window.MYDAY_CONFIG={supabaseUrl:location.origin,supabaseAnonKey:"mock"};',content_type='text/javascript')
 if u.netloc=='tusnya.test' and u.path.startswith('/myday/next/'):
  f=(ROOT/u.path.removeprefix('/myday/next/')).resolve()
  if f.suffix.lower() in ('.mp3','.mp4','.wav','.ogg','.webm','.m4a'):return r.abort()
  if f.is_file() and ROOT in f.parents:return r.fulfill(path=f)
 return r.abort()
def check_text(loc,txt):expect(loc).to_have_text(txt)
def btn(p,n):return p.get_by_role('button',name=n,exact=True)
def activate(loc):
 if os.environ.get('ACTIVATION','pointer')=='pointer':loc.click()
 else:loc.evaluate('e=>{if(e.disabled||e.closest("[inert]")||!e.getClientRects().length||getComputedStyle(e).visibility==="hidden")throw Error("unavailable UI control");e.click()}')
def click(p,n):activate(btn(p,n))
def double(p,n):btn(p,n).evaluate('e=>{if(e.disabled)throw Error("disabled");e.click();e.click()}')
def unique(seen,txt):
 t=' '.join(txt.strip().casefold().replace('ё','е').split());assert t and t not in seen,(t,seen);seen.add(t)
def points(p,game):
 if game=='five':rows=p.locator('.pg-scene-table > div').evaluate_all('xs=>xs.map(e=>[e.querySelector(".pg-scene-person strong")?.textContent,Number(e.querySelector("b")?.textContent)])')
 else:rows=p.locator('.tg-rank-list > div').evaluate_all('xs=>xs.map(e=>[e.querySelector(".tg-person-copy strong").textContent,Number(e.querySelector(".tg-score-amount").firstChild.textContent)])')
 assert len(rows)==len(set(x[0] for x in rows)),rows
 by_name=dict(rows);return [by_name[f'Игрок {i+1}'] for i in range(len(rows))]
def assert_layout(p):assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
def setup(p,game,i,r):
 p.goto(URL,wait_until='domcontentloaded');activate(p.locator(f'.tusnya-game-tile[data-game={game}]'));mood=MOODS[i%6];card=p.locator(f'.tusnya-mood-card[data-mood={mood}]');activate(card)
 if mood=='spicy':
  expect(p.get_by_role('group',name='Подтверждение режима 18+')).to_be_visible();expect(card).to_have_attribute('aria-pressed','false');click(p,'Да, выбираем 18+')
 expect(card).to_have_attribute('aria-pressed','true')
 if game=='wrong':click(p,'Продолжить')
 inputs=p.locator('.pg-name input' if game=='five' else '.tg-name input');inputs.first.wait_for();n=(2+i%3) if game=='identity' else (3+i%2)
 while inputs.count()>n:
  j=inputs.count();click(p,'Удалить '+inputs.nth(j-1).input_value() if game=='five' else f'Удалить игрока {j}')
 while inputs.count()<n:click(p,'＋ Добавить игрока')
 names=[f'Игрок {j+1}' for j in range(n)]
 for j,name in enumerate(names):
  if inputs.nth(j).input_value()!=name:inputs.nth(j).fill(name)
 assert len(set(names))==n
 if game=='five':
  seconds=[5,10,15][i%3];click(p,f'{seconds} сек');activate(p.locator('.pg-panel .pg-options').last.get_by_role('button',name='2',exact=True));total=n*2
  # Ordinary mood bank can have fewer than requested. Here 3–4 players and
  # two rounds are intentionally inside each valid active stock bank.
 elif game=='identity':
  seconds=[30,45,60][i%3];activate(p.locator('details.tg-rules').filter(has_text='Настройки игры').locator('summary'));click(p,f'{seconds} с');click(p,'1');total=n
 else:seconds=[10,20,30][i%3];total=n
 expect(btn(p,'Играть')).to_be_enabled();click(p,'Играть');p.clock.install(time=datetime(2026,12,25,12,0,tzinfo=timezone.utc));assert_layout(p)
 if game=='wrong':click(p,f'{seconds} с');click(p,'1');expect(btn(p,'Начать блиц')).to_be_enabled();click(p,'Начать блиц')
 return mood,n,seconds,total,names

def five(p,i,r,metrics,n,seconds,total,names):
 expected=[0]*n;seen=set()
 for turn in range(total):
  check_text(p.locator('.pg-truth-player span').last,f'Ход {turn+1} / {total}')
  action=r.randrange(5);metrics['turns']+=1
  if action==0:
   (double if turn%2 else click)(p,'Пропустить ход');metrics['skips']+=1;continue
  (double if turn%3==0 else click)(p,'Старт');expect(btn(p,'Все три названы')).to_be_visible();unique(seen,p.locator('.pg-stage h2').inner_text());metrics['cards']+=1
  if action in (1,2):
   yes=action==1;(double if turn%3==1 else click)(p,'Все три названы' if yes else 'Не получилось');expected[turn%n]+=int(yes)
  else:
   p.clock.fast_forward(seconds*1000+1000);expect(btn(p,'Не успел')).to_be_visible();metrics['timeouts']+=1;yes=action==3;(double if turn%3==2 else click)(p,'Успел' if yes else 'Не успел');expected[turn%n]+=int(yes)
 expect(p.get_by_role('heading',name='Финальное табло')).to_be_visible();assert points(p,'five')==expected,(points(p,'five'),expected)
 return expected

def identity(p,i,r,metrics,n,seconds,total,names):
 expected=[0]*n;seen=set()
 for turn in range(total):
  expect(p.locator('.tg-stage-copy .tg-kicker')).to_have_text(f'ХОД {turn+1}/{total}');expect(p.locator('.tg-stage h2')).to_have_text('Угадывающий, отвернись!');action=r.randrange(4);metrics['turns']+=1
  if action==0:
   click(p,'Пропустить ход');metrics['skips']+=1;unique(seen,p.locator('.tg-stage h2').inner_text())
  else:
   click(p,'Остальные готовы посмотреть');word=p.locator('.tg-stage h2').inner_text();unique(seen,word);metrics['cards']+=1;click(p,'Скрыть слово и начать');expect(p.locator('.tg-stage h2')).to_have_text('Задавай вопросы «да» или «нет»');assert not p.get_by_text(word,exact=True).count(),('secret leak',word)
   if action==1:double(p,'Угадал!');expected[turn%n]+=1
   elif action==2:click(p,'Сдаюсь / пропустить')
   else:p.clock.fast_forward(seconds*1000+1000);expect(btn(p,'Показать карточку')).to_be_visible();click(p,'Показать карточку');metrics['timeouts']+=1
   expect(p.locator('.tg-stage h2')).to_have_text(word)
  assert points(p,'identity')==expected,(points(p,'identity'),expected)
  (double if turn%2 else click)(p,'Финальные итоги' if turn+1==total else 'Следующий игрок')
 expect(p.get_by_role('heading',name='Кто лучший детектив?')).to_be_visible();assert points(p,'identity')==expected
 return expected

def wrong(p,i,r,metrics,n,seconds,total,names):
 expected=[0]*n;seen=set()
 for turn in range(total):
  check_text(p.locator('.tg-stage-copy .tg-kicker'),f'ХОД {turn+1}/{total}');expect(p.locator('.tg-stage h2')).to_have_text(f'Отвечает {names[turn%n]}');click(p,'Старт');expect(btn(p,'Неправильно! +1')).to_be_visible();metrics['turns']+=1
  # Judge either a deliberately incorrect answer, correct answer, or skip.
  # The test controls the judge, not human intelligence or speech recognition.
  prompt=p.locator('.tg-stage h2').inner_text();unique(seen,prompt);metrics['cards']+=1;action=r.randrange(3);jud=['Неправильно! +1','Правильно — 0','Пропустить вопрос'][action];expected[turn%n]+=int(action==0);if_skip=action==2;metrics['skips']+=int(if_skip)
  if turn%2==0:double(p,jud)
  else:click(p,jud)
  if btn(p,'Неправильно! +1').count():
   next_prompt=p.locator('.tg-stage h2').inner_text();unique(seen,next_prompt);metrics['cards']+=1;p.clock.fast_forward(seconds*1000+1000);metrics['timeouts']+=1
  expect(p.locator('.tg-stage h2')).to_have_text(f'+{int(action==0)} за ход');assert points(p,'wrong')==expected,(points(p,'wrong'),expected)
  (double if turn%2 else click)(p,'Финальные результаты' if turn+1==total else 'Передать ход')
 expect(p.get_by_role('heading',name='Кто мастер неправильных ответов?')).to_be_visible();assert points(p,'wrong')==expected
 return expected

RUN={'five':five,'identity':identity,'wrong':wrong}
def worker(game,indices):
 rows=[];start=time.monotonic()
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
  for i in indices:
   seed=BASE+GAMES.index(game)*10000+i;r=random.Random(seed);width=[320,390,430][i%3];metrics={'turns':0,'cards':0,'timeouts':0,'skips':0};errs=[];t=time.monotonic();c=b.new_context(viewport={'width':width,'height':845},has_touch=True,is_mobile=True,reduced_motion='reduce');c.route('**/*',route);c.add_init_script(f"""(()=>{{let s={seed};Math.random=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);window.Telegram={{WebApp:{{initData:'mock',initDataUnsafe:{{user:{{id:345}}}},ready(){{}},expand(){{}}}}}};}})();""");p=c.new_page();p.set_default_timeout(8000);p.on('pageerror',lambda e:errs.append(str(e)))
   row={'game':game,'i':i,'seed':seed,'width':width,'activation':os.environ.get('ACTIVATION','pointer')}
   try:
    mood,n,seconds,total,names=setup(p,game,i,r);row.update(mood=mood,players=n,seconds=seconds,turnsExpected=total);score=RUN[game](p,i,r,metrics,n,seconds,total,names);assert metrics['turns']==total;assert_layout(p);assert not errs,errs;expect(btn(p,'Реванш')).to_be_visible();row.update(pass_=True,score=score,**metrics)
    if i<3:p.screenshot(path=str(OUT/f'{game}-{i}-final.png'))
    # Confirm completion and a usable return from final to catalog. No abort
    # or partial game counted; any game not ending at final is a failure.
    click(p,'Назад');expect(p.locator('.tusnya-game-tile')).to_have_count(20)
   except Exception as e:
    row.update(pass_=False,error=str(e),traceback=traceback.format_exc(limit=5),**metrics);print(game,i,seed,'FAIL',str(e)[:250],flush=True)
    if sum(not x['pass_'] for x in rows)<3:
     try:p.screenshot(path=str(OUT/f'{game}-{i}-failure.png'),full_page=True)
     except Exception:pass
   finally:
    row['elapsedSeconds']=round(time.monotonic()-t,3);rows.append(row);c.close()
    with (OUT/f'{game}-shard-{indices[0]}.ndjson').open('a') as f:f.write(json.dumps(row,ensure_ascii=False)+'\n')
   if (len(rows)%10)==0:print(game,'worker',len(rows),'/',len(indices),'passed',sum(x['pass_'] for x in rows),flush=True)
  b.close()
 return rows

def main():
 start=time.monotonic();jobs=[]
 for game in SELECT:
  idx=[i for i in range(COUNT) if SEED is None or BASE+GAMES.index(game)*10000+i==int(SEED)]
  if idx:jobs.append((game,idx))
 assert jobs,'No selected seed/game'
 # Partition each game's test indices across the pool, without duplicating seeds.
 chunks=[];parts=max(1,WORKERS//len(jobs))
 for game,idx in jobs:
  for j in range(parts):
   sub=idx[j::parts]
   if sub:chunks.append((game,sub))
 rows=[]
 with ProcessPoolExecutor(max_workers=WORKERS) as pool:
  futures=[pool.submit(worker,g,idx) for g,idx in chunks]
  for f in as_completed(futures):rows.extend(f.result())
 rows.sort(key=lambda x:(GAMES.index(x['game']),x['i']));report={}
 for game in SELECT:
  a=[x for x in rows if x['game']==game];good=[x for x in a if x['pass_']];report[game]={'pass':len(good),'failed':len(a)-len(good),'turns':sum(x['turns'] for x in good),'cards':sum(x['cards'] for x in good),'timeouts':sum(x['timeouts'] for x in good),'skips':sum(x['skips'] for x in good),'failedSeeds':[x['seed'] for x in a if not x['pass_']]}
 dest=OUT/'results.json';dest.write_text(json.dumps({'elapsedSeconds':round(time.monotonic()-start,3),'report':report,'runs':rows},ensure_ascii=False,indent=2));print(json.dumps(report,ensure_ascii=False),flush=True);return int(any(x['failed'] for x in report.values()))
if __name__=='__main__':raise SystemExit(main())
