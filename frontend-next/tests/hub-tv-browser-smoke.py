from playwright.sync_api import sync_playwright
base="http://127.0.0.1:4199/myday/next/hub.html"
config='window.MYDAY_CONFIG={supabaseUrl:"http://127.0.0.1:4200",supabaseAnonKey:"local-test"};'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path="/tmp/chromium",headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
    phone=browser.new_context(viewport={"width":390,"height":844},locale="ru-RU")
    phone.add_init_script(config+'window.Telegram={WebApp:{initData:"hub-test-host",initDataUnsafe:{user:{id:1,first_name:"host"}},ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},onEvent(){},offEvent(){}}};')
    phone.route("**/telegram-web-app.js",lambda r:r.fulfill(status=200,body=""));phone.route("**/backend-config.js",lambda r:r.fulfill(status=200,body=""))
    h=phone.new_page();h.goto(base,wait_until="domcontentloaded");h.get_by_role("button",name="Создать комнату",exact=True).click();h.get_by_text("Компания собирается").wait_for();h.get_by_role("button",name="Создать ссылку для ТВ",exact=True).click();field=h.get_by_role("textbox",name="Секретная ссылка ТВ");field.wait_for();secret=field.input_value()
    assert "hub-tv.html#tv=ABC234." in secret and "?" not in secret
    tv=browser.new_context(viewport={"width":1024,"height":768},locale="ru-RU");tv.add_init_script(config);tv.route("**/backend-config.js",lambda r:r.fulfill(status=200,body=""))
    t=tv.new_page();requests=[];t.on("request",lambda r:requests.append(r.url));t.goto(secret,wait_until="domcontentloaded");t.get_by_role("heading",name="Компания собирается",exact=True).wait_for(timeout=15000)
    assert "#" not in t.url and "?" not in t.url
    assert t.evaluate("typeof window.Telegram") == "undefined"
    assert not any("telegram.org" in url or secret.split("#")[1] in url for url in requests)
    assert t.get_by_role("button",name="Я готов!").count()==0
    assert t.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    t.screenshot(path="/tmp/tusnya-hub-anonymous-tv.png",full_page=True)
    t.reload(wait_until="domcontentloaded");t.get_by_role("heading",name="Компания собирается",exact=True).wait_for(timeout=15000)
    h.get_by_role("button",name="Отключить ТВ",exact=True).click();t.get_by_text("Ссылка истекла или ведущий отключил ТВ.",exact=True).wait_for(timeout=15000)
    assert t.get_by_role("heading",name="Подключение без Telegram",exact=True).is_visible()
    print("PASS anonymous ordinary browser (no Telegram): fragment removed, no token in network URL, read-only view, refresh, revoke, no overflow")
    browser.close()
