"""Real server tests, including service workers, WebKit and screenshot baselines."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
import base64
import hashlib
import io
import json
import os
import sys

from PIL import Image, ImageChops, ImageFilter
from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
BASELINES = ROOT / "tests/screenshots"
RESULTS = ROOT / "test-results"
UPDATE = "--update" in sys.argv
errors = []


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def visit(page, path, lang="en"):
    page.goto(base + path + "?lang=" + lang)
    expect(page.locator("html")).to_have_attribute("lang", lang)
    expect(page.locator(".lang.active")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), path


def snapshot(page, name):
    print(name, flush=True)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if not page.evaluate("typeof axe !== 'undefined'"):
        page.add_script_tag(path=str(ROOT / "node_modules/axe-core/axe.min.js"))
    violations = page.evaluate("""async () => (await axe.run(document, {
      runOnly: {type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}
    })).violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>n.target)])""")
    if violations:
        print(violations, flush=True)
        errors.append((name, violations))
    # Use installed Linux fonts to remove third-party font network variability.
    font = page.add_style_tag(content='* { font-family:"DejaVu Sans","Noto Sans CJK JP",sans-serif !important }')
    page.evaluate("document.fonts.ready")
    if name.endswith("-scaled"):
        # Anchor only after the test fonts have determined text wrapping.
        page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
    png = page.screenshot(animations="disabled", caret="hide")
    font.evaluate("el => el.remove()")
    target = BASELINES / (name + ".png")
    if UPDATE:
        BASELINES.mkdir(exist_ok=True)
        target.write_bytes(png)
        return
    actual = Image.open(io.BytesIO(png)).convert("RGB")
    expected = Image.open(target).convert("RGB")
    # Tolerate small subpixel and antialiasing differences between Linux hosts.
    blur = ImageFilter.GaussianBlur(1)
    diff = ImageChops.difference(actual.filter(blur), expected.filter(blur)).convert("L")
    changed = sum(diff.histogram()[38:]) / (diff.width * diff.height)
    if changed > 0.015:
        RESULTS.mkdir(exist_ok=True)
        actual.save(RESULTS / target.name)
        diff.save(RESULTS / (name + "-diff.png"))
        errors.append((name, f"{changed:.2%} pixels changed"))


def visuals(browser):
    for lang in ("en", "ja"):
        page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True,
                                service_workers="block")
        page.route("https://**", lambda route: route.abort())
        visit(page, "", lang)
        snapshot(page, lang + "-home")
        page.emulate_media(color_scheme="dark")
        snapshot(page, lang + "-dark-home")
        page.emulate_media(color_scheme="light")
        page.locator("#filters-toggle").tap()
        snapshot(page, lang + "-filters")
        page.locator("#filters-toggle").tap()
        page.fill("#header-search", "banana" if lang == "en" else "バナナ")
        expect(page.locator("#header-search-results a").first).to_be_visible()
        snapshot(page, lang + "-search")
        page.keyboard.press("Escape")
        page.locator("[data-submit-recipe=new-recipe]").tap()
        snapshot(page, lang + "-locked")
        digest = hashlib.pbkdf2_hmac("sha256", b"fixture", b"salt", 600000)
        page.locator("#submission-access").evaluate("""(el, verifier) => {
            el.dataset.salt = 'salt'; el.dataset.verifier = verifier;
        }""", base64.b64encode(digest).decode())
        page.fill("#submission-passphrase", "fixture")
        page.keyboard.press("Enter")
        expect(page.locator("#submission-name")).to_be_visible()
        snapshot(page, lang + "-submission")
        visit(page, "recipes/black-sesame-panna-cotta/", lang)
        page.locator(".lang.active .photo-link img").evaluate("img => img.decode()")
        snapshot(page, lang + "-photo")
        visit(page, "recipes/banana-bread/", lang)
        snapshot(page, lang + "-recipe")
        page.locator(".recipe-tools summary").tap()
        snapshot(page, lang + "-tools")
        page.locator("#scale-more").tap()
        page.locator(".recipe-tools summary").tap()
        snapshot(page, lang + "-scaled")
        page.locator("#cook-start").tap()
        page.locator("#cook-next").tap()
        snapshot(page, lang + "-cook")
        page.emulate_media(color_scheme="dark")
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        snapshot(page, lang + "-dark-cook")
        page.locator("#cook-size").tap()
        page.locator("#reading").select_option("xl")
        snapshot(page, lang + "-display")
        page.locator("#close-display").tap()
        page.locator("#cook-close").tap()
        snapshot(page, lang + "-dark-recipe")
        page.locator("#search-toggle").tap()
        page.fill("#header-search", "banana" if lang == "en" else "バナナ")
        expect(page.locator("#header-search-results a").first).to_be_visible()
        snapshot(page, lang + "-dark-search")
        page.close()


def discovery(page):
    visit(page, "")
    results = page.locator("#header-search-results a")
    search = page.locator("#header-search")
    page.locator("#jump-favorites").tap()
    expect(results).to_have_count(1)
    expect(results.first).to_contain_text("Banana Bread")
    page.locator("#filters-toggle").tap()
    page.locator("#filters [type=reset]").tap()
    page.locator("#jump-search").tap()
    expect(search).to_be_focused()
    search.fill("bananas バター")
    expect(results.first).to_contain_text("Banana Bread")
    search.fill("banana garlic")
    expect(page.locator(".header-search-no-results")).to_be_visible()
    search.fill("")
    panel = page.locator("#filters")
    toggle = page.locator("#filters-toggle")
    apply = panel.locator("[type=submit]")
    toggle.tap()
    panel.locator("[name=photo]").check()
    panel.locator("[name=genre]").select_option("dessert")
    apply.tap()
    desserts = [r for r in json.loads((ROOT / "_site/assets/recipes.json").read_text()) if r["genre"] == "dessert"]
    expect(results).to_have_count(sum(r["photo"] for r in desserts))
    expect(results.filter(has_text="Panna Cotta").first).to_be_visible()
    toggle.tap()
    panel.locator("[name=photo]").uncheck()
    panel.locator("[name=prep]").select_option("15")
    apply.tap()
    expect(results).to_have_count(sum(r["prep"] is not None and r["prep"] <= 15 for r in desserts))
    expect(results.filter(has_text="Ice Cream").first).to_be_visible()
    toggle.tap()
    panel.locator("[name=prep]").select_option("")
    panel.locator("[name=order]").select_option("new")
    apply.tap()
    expect(results).to_have_count(len(desserts))
    dates = {r["url"]: r["added"] for r in desserts}
    urls = results.evaluate_all("links => links.map(a => a.getAttribute('href'))")
    assert [dates[url] for url in urls] == sorted(dates.values(), reverse=True)
    toggle.tap()
    panel.locator("[name=favorite]").check()
    apply.tap()
    expect(results).to_have_count(1)
    expect(results.first).to_contain_text("Banana Bread")
    toggle.tap()
    panel.locator("[type=reset]").tap()
    expect(page.locator("#header-search-results")).to_be_hidden()


def cooking(page):
    expect(page.locator("#search-row")).to_be_hidden()
    page.locator("#search-toggle").tap()
    expect(page.locator("#header-search")).to_be_visible()
    page.locator("#search-toggle").tap()
    page.locator("#cook-start").tap()
    expect(page.locator("#cook-step")).to_contain_text("180°C")
    page.locator("#cook-next").tap()
    page.locator("#cook-more").tap()
    expect(page.locator("#cook-list")).to_contain_text("120 g")
    expect(page.locator("#cook-step")).to_contain_text("4½")
    page.locator("#cook-language").tap()
    expect(page.locator("#cook-step")).to_contain_text("バナナ")
    expect(page.locator("#cook-count")).to_contain_text("2 / 5")
    page.locator("#cook-all").tap()
    assert page.locator("#cook-list dt").count() > 2
    page.locator("#cook-check").tap()
    expect(page.locator("#cook-count")).to_contain_text("3 / 5")
    page.locator("#cook-size").tap()
    page.locator("#reading").select_option("xl")
    page.locator("#appearance").select_option("dark")
    page.locator("#advance").uncheck()
    page.locator("#close-display").tap()
    assert page.locator("#cook-step").evaluate("el => parseFloat(getComputedStyle(el).fontSize) > 30")
    page.locator("#cook-check").tap()
    expect(page.locator("#cook-count")).to_contain_text("3 / 5")
    page.locator("#cook-check").tap()
    page.locator("#cook-prev").tap()
    page.locator("#cook-close").tap()
    expect(page.locator(".lang.active [data-step=melt-butter] input")).to_be_checked()
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    expect(page.locator("html")).to_have_attribute("data-reading", "xl")
    expect(page.locator("#advance")).not_to_be_checked()
    page.locator("#cook-start").tap()
    expect(page.locator("#cook-count")).to_contain_text("2 / 5")
    expect(page.locator("#cook-check")).to_have_attribute("aria-pressed", "true")
    page.locator("#cook-check").tap()
    page.locator("#cook-prev").tap()
    page.locator("#cook-language").tap()
    page.locator("#cook-close").tap()


def phone_navigation(page, path):
    for lang, label in [("ja", "レシピを追加"), ("en", "Add recipe")]:
        visit(page, path, lang)
        expect(page.locator("[data-submit-recipe]")).to_have_count(1)
        expect(page.locator("[data-submit-recipe=add-photos]")).to_be_visible()
        expect(page.locator(".breadcrumb-home")).to_be_in_viewport()
        page.locator(".breadcrumb-genre").tap()
        group = page.locator(".lang.active details[data-genre=dessert]")
        expect(group).to_have_js_property("open", True)
        expect(page.locator("html")).to_have_attribute("lang", lang)
        expect(group.locator(".category-count")).to_have_text(str(group.locator("li").count()))
        page.evaluate("window.scrollTo(0,document.body.scrollHeight)")
        add = page.get_by_role("button", name=label, exact=True)
        expect(add).to_be_in_viewport(ratio=1)
        assert add.bounding_box()["height"] >= 44
        add.tap()
        expect(page.locator("#submission-passphrase")).to_be_visible()
        expect(page.locator("#submission-editor")).to_be_hidden()
        page.locator("#submission-close").tap()
        visit(page, path, lang)
        page.locator(".breadcrumb-home").tap()
        expect(page.locator("#add-recipe")).to_have_text(label)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


def mobile(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 844}, has_touch=True, is_mobile=True)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.route("https://**", lambda route: route.abort())
    path = "recipes/banana-bread/"
    phone_navigation(page, path)
    visit(page, path)
    page.locator("#jump-steps").tap()
    expect(page.locator(".lang.active .title-instruction").first).to_be_focused()
    page.locator("#jump-ingredients").tap()
    expect(page.locator(".lang.active .title-ingredient").first).to_be_focused()
    page.locator(".lang.active .swap summary").tap()
    expect(page.locator(".lang.active .swap p")).to_contain_text("pecans")
    cooking(page)
    page.locator("#favorite").tap()
    expect(page.locator("#favorite")).to_have_attribute("aria-pressed", "true")
    page.locator(".recipe-tools summary").tap()
    page.fill("#scale-value", "1.5")
    page.keyboard.press("Enter")
    page.locator(".recipe-tools summary").tap()
    page.locator(".lang.active [data-step] input").first.check()
    page.locator("#toggle-btn").tap()
    expect(page.locator(".lang.active [data-step] input").first).to_be_checked()
    expect(page.locator("#tools-factor")).to_have_text("1.5×")
    discovery(page)
    visit(page, "", "ja")
    box = page.locator(".lang.active .library")
    expect(box.locator("details")).to_have_count(2)
    box.locator("summary").first.tap()
    expect(box.locator("a").first).to_have_text("バナナブレッド")
    box.locator("summary").last.tap()
    box.locator("button").tap()
    expect(box.locator("details")).to_have_count(1)
    box.locator("summary").tap()
    box.locator("a").tap()
    expect(page.locator("#favorite")).to_have_attribute("aria-pressed", "true")
    page.locator("#favorite").tap()
    expect(page.locator("#favorite")).to_have_attribute("aria-pressed", "false")
    visit(page, "recipes/black-sesame-panna-cotta/")
    page.locator(".lang.active .photo-link img").tap()
    expect(page.locator(".recipe-photos dialog[open]")).to_be_visible()
    page.locator(".lang.active .photo-close").tap()
    page.locator("[data-submit-recipe=add-photos]").tap()
    page.fill("#submission-passphrase", "invalid")
    page.keyboard.press("Enter")
    expect(page.locator("#submission-error")).to_contain_text("Incorrect")
    page.close()


def verify_photos():
    limits = {"thumb": (360, 60), "display": (900, 200), "full": (1800, 500)}
    for path in (ROOT / "_site/assets/images/recipes").glob("*/*"):
        if not path.is_file():
            continue
        with Image.open(path) as image:
            variant = path.stem.rsplit("-", 1)[-1]
            pixels, kib = limits.get(variant, (2400, 500))
            assert max(image.size) <= pixels and path.stat().st_size <= kib * 1024, path
            assert not image.getexif() and not image.info.get("xmp"), path
            image.verify()


def unsupported_dialog(browser):
    page = browser.new_page(viewport={"width": 320, "height": 600})
    page.add_init_script("HTMLDialogElement.prototype.showModal = undefined")
    visit(page, "")
    expect(page.locator("#add-recipe")).to_be_visible()
    expect(page.locator("#add-recipe")).to_be_disabled()
    expect(page.locator("#add-help")).to_be_visible()
    page.locator("#toggle-btn").click()
    expect(page.locator("#add-help")).to_contain_text("最新のブラウザ")
    page.close()


def pending_update(browser):
    page = browser.new_page(has_touch=True)
    page.add_init_script("""
      const worker = new EventTarget();
      const reg = Object.assign(new EventTarget(), { active: {}, installing: worker });
      const sw = Object.assign(new EventTarget(), {
        controller: {}, register: async () => reg, ready: Promise.resolve(reg)
      });
      Object.defineProperty(navigator, 'serviceWorker', {value: sw});
      window.finishUpdate = () => {
        reg.waiting = worker;
        worker.state = 'installed';
        worker.dispatchEvent(new Event('statechange'));
      };
    """)
    visit(page, "")
    expect(page.locator("#update-hint")).to_be_hidden()
    page.evaluate("finishUpdate()")
    expect(page.locator("#notice")).to_have_text("Update")
    page.locator("#open-display").tap()
    expect(page.locator("#update-hint")).to_be_visible()
    page.close()


def offline(browser):
    page = browser.new_page()
    path = "recipes/black-sesame-panna-cotta/"
    visit(page, path)
    page.wait_for_function("() => navigator.serviceWorker.controller !== null", timeout=30000)
    # The first visit's preview is saved by a separate message after activation.
    page.evaluate("""async () => {
      const url = document.querySelector('.photo-link img').currentSrc;
      for (let i = 0; i < 100; i++) {
        if (await caches.match(url)) return;
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      throw Error('Preview was not cached');
    }""")
    expect(page.locator("#availability")).to_contain_text("saved for offline use")
    page.context.set_offline(True)
    expect(page.locator("#notice")).to_have_text("Offline")
    visit(page, "", "ja")
    page.fill("#header-search", "バナナ")
    expect(page.locator("#header-search-results a").first).to_be_visible()
    visit(page, path, "ja")
    page.locator(".lang.active .photo-link img").evaluate("img => img.decode()")
    page.locator("#cook-start").click()
    expect(page.locator("#cook-step")).to_contain_text("生クリーム")
    page.locator("#cook-close").click()
    page.locator(".recipe-tools summary").click()
    page.locator("#scale-more").click()
    expect(page.locator("#tools-factor")).to_have_text("1.5×")
    page.close()


with TemporaryDirectory() as tmp, sync_playwright() as pw:
    (Path(tmp) / "recipe-book").symlink_to(ROOT / "_site", target_is_directory=True)
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=tmp))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_port}/recipe-book/"
    if "--webkit" in sys.argv:
        browser = pw.webkit.launch()
        for width in (320, 390, 768):
            mobile(browser, width)
    else:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--host-resolver-rules=MAP fonts.* ~NOTFOUND"])
        verify_photos()
        if "--visual-only" not in sys.argv:
            mobile(browser, 360)
            unsupported_dialog(browser)
            pending_update(browser)
            offline(browser)
        visuals(browser)
    browser.close()
    server.shutdown()
    assert not errors, errors
    print("Browser checks passed")
