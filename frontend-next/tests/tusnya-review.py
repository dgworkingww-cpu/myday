"""Render only local production assets. No Telegram account, private names or calls to real rooms."""
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
from mimetypes import guess_type

root = Path("dist").resolve()
out = Path("review")
out.mkdir(exist_ok=True)
def serve(route):
    parsed = urlparse(route.request.url)
    if parsed.hostname != "tusnya.test" or parsed.path.endswith("backend-config.js"):
        return route.abort()
    path = (root / parsed.path.removeprefix("/myday/next/")).resolve()
    if path.is_file() and root in path.parents:
        return route.fulfill(path=path,content_type=guess_type(str(path))[0] or "application/octet-stream")
    route.abort()

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    errors = []
    for width in [320,390,1280]:
        p = browser.new_page(viewport={"width":width,"height":844}, reduced_motion="reduce")
        p.on("pageerror", lambda e: errors.append(str(e)))
        p.route("**/*", serve)
        p.goto("https://tusnya.test/myday/next/tusnya.html")
        p.locator('[data-game="truth"]').wait_for()
        def shot(name):
            p.evaluate("async () => {await document.fonts.ready; await Promise.all([...document.images].filter(el=>el.getBoundingClientRect().top<innerHeight).map(el=>el.decode().catch(()=>{})))}")
            p.screenshot(path=out / f"{width}-{name}.png")
            if p.evaluate("document.documentElement.scrollWidth > innerWidth + 1"):
                errors.append(f"{width} {name} has overflow")
        shot("home")
        t=p.locator('[data-game="truth"]')
        t.evaluate("e=>e.scrollIntoView({block:'center'})")
        shot("catalog")
        t.click()
        shot("truth")
        p.close()
    browser.close()
    assert not errors, errors
