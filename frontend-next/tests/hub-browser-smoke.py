from playwright.sync_api import sync_playwright
base="http://127.0.0.1:4199/myday/next/hub.html"
def phone(browser,actor,n,width=390,height=844,payload=None):
 c=browser.new_context(viewport={"width":width,"height":height},device_scale_factor=1,locale="ru-RU")
 c.add_init_script(f"""
 window.Telegram={{WebApp:{{initData:"hub-test-{actor}",initDataUnsafe:{{user:{{id:{n},first_name:"{actor}"}}}},ready(){{}},expand(){{}},setHeaderColor(){{}},setBackgroundColor(){{}},onEvent(){{}},offEvent(){{}}}}}};
 window.MYDAY_CONFIG={{supabaseUrl:"http://127.0.0.1:4200",supabaseAnonKey:"local-test"}};
 """)
 c.route("**/telegram-web-app.js",lambda r:r.fulfill(status=200,body=""))
 c.route("**/backend-config.js",lambda r:r.fulfill(status=200,body=""))
 p=c.new_page();p.on("pageerror",lambda e: print("PAGE ERROR",actor,e))
 p.goto(base+("?hub="+payload if payload else ""),wait_until="domcontentloaded")
 return c,p
def assert_no_overflow(p):
 assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),p.evaluate("document.documentElement.scrollWidth")
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path="/tmp/chromium",headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
 ch,h=phone(b,"host",1,320);h.goto(base.replace("hub.html","tusnya.html"),wait_until="domcontentloaded");h.get_by_role("button",name="Собрать вечер",exact=True).wait_for();h.get_by_role("button",name="Собрать компанию",exact=True).click();h.get_by_role("button",name="Создать комнату",exact=True).click();h.get_by_text("Компания собирается").wait_for();h.locator(".hub-invites summary").first.click();h.get_by_role("img",name="QR для игрока ABC234").wait_for();assert_no_overflow(h)
 ca,a=phone(b,"alice",2,390,payload="hub_player_ABC234");a.get_by_role("button",name="Войти",exact=True).click();a.get_by_text("Компания собирается").wait_for()
 cb,g=phone(b,"bob",3,390,payload="hub_player_ABC234");g.get_by_role("button",name="Войти",exact=True).click();g.get_by_text("Компания собирается").wait_for()
 ct,t=phone(b,"tv",4,1024,768,payload="hub_observer_ABC234");t.get_by_role("button",name="Войти",exact=True).click();t.get_by_text("Только просмотр").wait_for();t.get_by_role("button",name="ТВ",exact=True).click();t.get_by_role("heading",name="ТУСНЯ · ТВ").wait_for();assert_no_overflow(t)
 assert t.get_by_role("button",name="Я готов!").count()==0
 for p in (h,a,g):p.get_by_role("button",name="Я готов!",exact=True).click()
 h.get_by_role("button",name="Начать голосование",exact=True).click()
 for p in (h,a,g):
  p.get_by_role("heading",name="Во что играем?").wait_for()
  p.get_by_role("button",name="На одной волне",exact=True).click()
 h.get_by_role("button",name="Показать выбор",exact=True).click()
 h.get_by_role("heading",name="На одной волне",exact=True).wait_for();h.get_by_role("button",name="Играть всей компанией",exact=True).click()
 for i in range(1,4):
  for p in (h,a,g,t):p.get_by_text(f"На одной волне · {i}/3 · Новый год",exact=True).wait_for()
  # TV is read-only and no personal vote; questions are visible but disabled.
  assert all(t.locator(".hub-choice-list button").nth(x).is_disabled() for x in range(t.locator(".hub-choice-list button").count()))
  for p in (h,a,g):p.locator(".hub-choice-list button").first.click()
  for p in (h,a,g):p.get_by_text("Голос принят",exact=True).wait_for()
  h.get_by_role("button",name="Открыть результаты",exact=True).click()
  if i<3:h.get_by_role("button",name="Следующий раунд",exact=True).click()
  else:h.get_by_role("button",name="В лобби · сохранить очки",exact=True).click()
 h.get_by_text("Компания собирается").wait_for();a.get_by_text("Компания собирается").wait_for();t.get_by_text("Компания собирается").wait_for()
 assert h.evaluate("JSON.parse(localStorage.getItem('tusnya:catalog:v1:user:1')).recent[0]")=="sync"
 assert h.locator(".hub-player strong").all_text_contents()==["6","6","6"],h.locator(".hub-player strong").all_text_contents()
 # Reload real phone and restore membership via cached code without duplicate seat.
 a.reload(wait_until="domcontentloaded");a.get_by_role("button",name="Вернуться в прошлую комнату",exact=True).click();a.get_by_text("Компания собирается").wait_for()
 assert a.locator(".hub-player").count()==3
 assert_no_overflow(h);assert_no_overflow(a);assert_no_overflow(g);assert_no_overflow(t)
 print("PASS 3 phones + TV: real handler + real Sync adapter, QR, readiness / voting / launch, 3 rounds, score 6 each, reconnect and no horizontal overflow")
 h.screenshot(path="/tmp/tusnya-hub-host.png",full_page=True);t.screenshot(path="/tmp/tusnya-hub-tv.png",full_page=True)
 # Reuse the exact same room and switch to the sixth real adapter.
 for p in (h,a,g):p.get_by_role("button",name="Я готов!",exact=True).click()
 h.get_by_role("button",name="Свояк",exact=True).click()
 h.get_by_role("button",name="Начать голосование",exact=True).click()
 for p in (h,a,g):
  p.get_by_role("heading",name="Во что играем?").wait_for()
  p.get_by_role("button",name="Свояк",exact=True).click()
 h.get_by_role("button",name="Показать выбор",exact=True).click()
 h.locator(".hub-card select").first.select_option("mix")
 h.get_by_role("button",name="Играть всей компанией",exact=True).click()
 for p in (h,a,g):p.get_by_role("heading",name="Выбор вопроса").wait_for(timeout=15000)
 t.get_by_text("СВОЯК · РАУНД 1",exact=True).wait_for()
 assert h.evaluate("JSON.parse(localStorage.getItem('tusnya:catalog:v1:user:1')).recent[0]")=="svoyak"
 assert h.locator(".game-values button").count()==15
 assert a.locator(".game-values button:enabled").count()==0
 assert t.locator(".game-values button").count()==0
 h.locator(".game-values button").first.click()
 h.locator(".game-question,.game-finale").first.wait_for(timeout=10000)
 a.locator(".game-question,.game-finale").first.wait_for(timeout=10000)
 assert_no_overflow(h);assert_no_overflow(a);assert_no_overflow(g);assert_no_overflow(t)
 h.screenshot(path="/tmp/tusnya-hub-svoyak-phone.png",full_page=True);t.screenshot(path="/tmp/tusnya-hub-svoyak-tv.png",full_page=True)
 print("PASS same phones and TV switched from Sync to real Svoyak; real board, unauthorized picking disabled, question displayed, no overflow")

 for c in (ch,ca,cb,ct):c.close()
 b.close()
