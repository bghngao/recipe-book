"""Build isolated photo fixtures and exercise actual Jekyll pages in Chromium."""
import base64
import hashlib
import os
import re
import shutil
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
BASE = "http://localhost/recipe-book/"
TEST_PASS = "fixture-passphrase"
# Small 4:3 PNG for testing image decoding, independent of the family's photos.
PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAIAAAA7ljmRAAAAEElEQVR4nGMwTJoIRww4OQAGng2xjRxlDAAAAABJRU5ErkJggg=="
)


def build(site):
    for name in ["_config.yml", "index.md", "robots.txt", "manifest.webmanifest", "sw.js"]:
        shutil.copy(ROOT / name, site)
    # Exercise the real browser check without publishing the family passphrase.
    config = site / "_config.yml"
    salt = "fixture-salt"
    digest = hashlib.pbkdf2_hmac("sha256", TEST_PASS.encode(), salt.encode(), 600000)
    verifier = base64.b64encode(digest).decode()
    settings = re.sub(r"^submission_salt:.*$", f'submission_salt: "{salt}"', config.read_text(), flags=re.M)
    config.write_text(re.sub(r"^submission_verifier:.*$", f'submission_verifier: "{verifier}"', settings, flags=re.M))
    for name in ["_data", "_layouts", "_includes", "scripts", "assets"]:
        shutil.copytree(ROOT / name, site / name, ignore=shutil.ignore_patterns("recipes"))
    (site / "_recipes").mkdir()
    for slug, count in [("banana-bread", 3), ("pudding", 1), ("butter-mochi", 0)]:
        path = Path("_recipes") / (slug + ".md")
        source = (ROOT / path).read_text()
        source = re.sub(r"^recommended:.*\n", "", source, flags=re.M)
        if slug == "pudding":
            source = source.replace("---\n", "---\nrecommended: true\n", 1)
        source = re.sub(r"^photos:.*\n(?:[ \t].*\n)*", "", source, flags=re.M)
        if count:
            folder = site / "assets/images/recipes" / slug
            folder.mkdir(parents=True)
            photos = "photos:\n"
            for i in range(1, count + 1):
                (folder / f"{i}.png").write_bytes(PNG)
                photos += f"  - file: {i}.png\n    alt_en: Photo {i}\n    alt_ja: 写真{i}\n"
            if count == 1:
                photos = photos.replace("Photo 1", 'Pudding & "caramel"')
            source = source.replace("---\n", "---\n" + photos, 1)
        (site / path).write_text(source)
    subprocess.run(["bundle", "exec", "jekyll", "build"], cwd=site, check=True)


def verify(site, error=None):
    result = subprocess.run(["bundle", "exec", "ruby", "scripts/verify-site.rb"],
                            cwd=site, text=True, capture_output=True)
    if error:
        assert result.returncode and error in result.stderr, result.stderr
    else:
        assert not result.returncode, result.stderr


def exercise_submissions(page):
    # Capture the real popup URL without sending recipe data to GitHub.
    page.context.route("https://github.com/**", lambda route: route.fulfill(body="Issue editor"))

    password = page.locator("#submission-passphrase")
    editor = page.locator("#submission-editor")

    def unlock():
        expect(password).to_be_visible()
        expect(password).to_have_value("")
        expect(editor).to_be_hidden()
        expect(page.locator("#submission-link")).not_to_have_attribute("href", re.compile(".+"))
        password.fill(TEST_PASS)
        password.press("Enter")
        expect(editor).to_be_visible()
        expect(password).to_have_value("")

    def open_issue():
        page.locator("#submission-editor button[type=submit]").tap()
        expect(page.locator("#submission-copy")).to_be_visible()
        link = page.locator("#submission-link")
        # A cancelled navigation must leave a usable draft and retry link.
        link.evaluate("a => a.addEventListener('click', e => e.preventDefault(), {once:true})")
        link.tap()
        expect(page.locator("#submission-preview")).to_be_visible()
        with page.context.expect_page() as popup:
            link.tap()
        tab = popup.value
        tab.wait_for_load_state()
        url = urlsplit(tab.url)
        tab.close()
        assert url.netloc == "github.com" and url.path == "/bghngao/recipe-book/issues/new"
        assert TEST_PASS not in url.query
        return parse_qs(url.query)

    page.goto(BASE + "?lang=en")
    add = page.locator("[data-submit-recipe=new-recipe]")
    expect(page.locator("[data-submit-recipe][href]")).to_have_count(0)
    add.tap()
    expect(password).to_be_focused()
    expect(page.locator("#submission input:visible")).to_have_count(1)
    password.press("Enter")
    expect(editor).to_be_hidden()
    password.fill("wrong")
    page.locator("#submission-access button").tap()
    expect(page.locator("#submission-error")).to_contain_text("Incorrect")
    expect(editor).to_be_hidden()
    unlock()
    modal = page.locator("#submission")
    assert modal.evaluate("d => d.scrollWidth <= d.clientWidth && d.clientWidth <= innerWidth")
    page.locator("#submission-editor button[type=submit]").tap()
    expect(page.locator("#submission-text")).to_be_focused()
    page.fill("#submission-text", "Cake\n1 egg\nMix and bake")
    page.locator("#submission-editor button[type=submit]").tap()
    expect(page.locator("#submission-preview-title")).to_have_text("Cake")
    expect(page.locator("#submission-preview-text")).to_contain_text("1 egg")
    page.locator("#submission-back").tap()
    expect(page.locator("#submission-text")).to_have_value("Cake\n1 egg\nMix and bake")
    page.fill("#submission-name", "Peach & cream")
    page.select_option("#submission-category", "dessert")
    notes = page.locator("#submission-text")
    notes.fill("1 peach\nAdd cream.")
    expect(page.locator("#submission .submission-note").first).to_contain_text("public as soon")
    page.reload()
    add.tap()
    unlock()
    expect(page.locator("#submission-name")).to_have_value("Peach & cream")
    expect(page.locator("#submission-category")).to_have_value("dessert")
    expect(notes).to_have_value("1 peach\nAdd cream.")
    assert TEST_PASS not in page.evaluate("JSON.stringify(sessionStorage)")
    query = open_issue()
    assert query["body"] == [page.input_value("#submission-body")]
    assert query["title"] == ["Add recipe — Peach & cream"]
    assert "Category: dessert" in query["body"][0]
    page.keyboard.press("Escape")
    page.locator("#toggle-btn").tap()
    add.tap()
    unlock()
    expect(page.locator("#submission-title")).to_have_text("レシピを追加")
    expect(notes).to_have_value("1 peach\nAdd cream.")
    long_text = "材料と作り方" * 100
    notes.fill(long_text)
    page.locator("#submission-editor button[type=submit]").tap()
    body = page.input_value("#submission-body")
    assert body.startswith("## レシピを追加") and body.endswith(long_text)
    assert "body=" not in page.get_attribute("#submission-link", "href")
    page.evaluate("""Object.defineProperty(navigator, "clipboard", {
        value: {writeText: async text => {window.copied = text}}
    })""")
    page.locator("#submission-copy").tap()
    assert page.evaluate("window.copied") == body
    page.evaluate("() => { navigator.clipboard.writeText = async () => {throw Error()} }")
    page.locator("#submission-copy").tap()
    expect(page.locator("#submission-body")).to_be_focused()
    assert page.locator("#submission-body").evaluate("t => t.selectionEnd === t.value.length")
    page.locator("#submission-back").tap()
    expect(notes).to_have_value(long_text)
    page.once("dialog", lambda d: d.dismiss())
    page.locator("#submission-clear").tap()
    expect(notes).to_have_value(long_text)
    page.once("dialog", lambda d: d.accept())
    page.locator("#submission-clear").tap()
    expect(page.locator("#submission-clear")).to_be_hidden()
    page.reload()
    add.tap()
    unlock()
    expect(notes).to_have_value("")
    expect(page.locator("#submission-name")).to_have_value("")
    expect(page.locator("#submission-category")).to_have_value("")
    page.locator("#submission-close").tap()
    expect(modal).to_be_hidden()

    page.goto(BASE + "recipes/banana-bread/?lang=ja")
    photos = page.locator("[data-submit-recipe=add-photos]")
    expect(photos).to_have_text("写真を追加")
    assert photos.get_attribute("href") is None
    photos.tap()
    expect(password).to_have_accessible_name("パスワード")
    unlock()
    expect(page.locator("#submission-recipe")).to_have_text("バナナブレッド")
    query = open_issue()
    assert query["template"] == ["add-photos.md"]
    assert "レシピ：/recipe-book/recipes/banana-bread/" in query["body"][0]
    assert query["title"] == ["写真を追加 — バナナブレッド"]
    page.locator("#submission-close").tap()
    page.locator("#toggle-btn").tap()
    expect(photos).to_have_text("Add photos")
    expect(page.locator("[data-submit-recipe]")).to_have_count(1)
    photos.tap()
    unlock()
    notes.fill("Banana bread photo")
    page.locator("#submission-close").tap()
    page.goto(BASE + "recipes/pudding/?lang=en")
    page.evaluate("""Object.defineProperty(window, 'sessionStorage', {
        get() { throw new Error('Storage disabled') }
    })""")
    photos.tap()
    unlock()
    expect(notes).to_have_value("")
    notes.fill("Pudding photo")
    expect(page.locator("#submission-storage")).to_contain_text("Keep this page open")
    page.locator("#submission-close").tap()
    photos.tap()
    unlock()
    expect(notes).to_have_value("Pudding photo")
    page.goto(BASE + "recipes/banana-bread/?lang=en")
    photos.tap()
    unlock()
    expect(notes).to_have_value("Banana bread photo")


def exercise(site, browser):
    missed = set()
    errors = []

    def serve(route):
        url = route.request.url.split("?")[0]
        if not url.startswith(BASE):
            return route.abort()
        path = site / "_site" / url[len(BASE):]
        if path.is_dir():
            path /= "index.html"
        if path.name in missed or not path.is_file():
            return route.fulfill(status=404)
        route.fulfill(path=path)

    page = browser.new_page(service_workers="block", viewport={"width": 320, "height": 740}, has_touch=True)
    page.route("**/*", serve)
    # Simulate a supported wake lock without changing the device's power settings.
    page.add_init_script("""Object.defineProperty(navigator, 'wakeLock', {
      value: {request: async () => ({addEventListener() {}, async release() {}})}
    })""")
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(8000)
    # Only the temporary pudding fixture is recommended.
    for lang, title, label in [("en", "Pudding", "Recommended"), ("ja", "プリン", "おすすめ")]:
        page.goto(BASE + "?lang=" + lang)
        expect(page.locator("[data-genre=picks], [name=recommended]")).to_have_count(0)
        page.locator(".lang.active [data-genre=dessert] summary").tap()
        star = page.locator(".lang.active .recipe-star")
        expect(star).to_be_visible()
        expect(star).to_have_accessible_name(label)
        expect(page.locator(".lang.active a:has(.recipe-star)")).to_contain_text(title)
        page.fill("#header-search", title)
        expect(page.locator("#header-search-results .recipe-star")).to_have_accessible_name(label)
        page.fill("#header-search", "banana")
        expect(page.locator("#header-search-results a").first).to_be_visible()
        expect(page.locator("#header-search-results .recipe-star")).to_have_count(0)
    exercise_submissions(page)
    page.goto(BASE + "recipes/butter-mochi/")
    expect(page.locator(".recipe-photos, script[src$='recipe-photos.js']")).to_have_count(0)
    page.goto(BASE + "recipes/pudding/")
    gallery = page.locator(".lang.active .recipe-photos")
    expect(gallery.locator(".photo-nav")).to_have_count(0)
    expect(gallery.locator("img")).to_have_attribute("alt", 'Pudding & "caramel"')
    gallery.locator("img").tap()
    expect(gallery.locator("dialog")).to_be_visible()
    gallery.locator(".photo-close").tap()
    expect(gallery.locator("dialog")).to_be_hidden()

    url = BASE + "recipes/banana-bread/?lang=en"
    page.goto(url)
    image = gallery.locator(".photo-link:visible img")
    expect(image).to_have_attribute("alt", "Photo 1")
    assert image.evaluate("img => img.naturalWidth") == 4
    expect(gallery.locator("img")).to_have_count(1)
    summary = page.locator(".lang.active .recipe-tools summary")
    expect(summary).to_contain_text("Recipe tools")
    expect(page.locator("#scale-value")).to_be_hidden()
    assert summary.bounding_box()["height"] <= 56
    assert summary.evaluate("s => s.closest('.recipe-tools').nextElementSibling.querySelector('.title-ingredient') !== null")
    summary.press("Enter")
    page.fill("#scale-value", "1.5")
    page.press("#scale-value", "Enter")
    expect(summary).to_contain_text("1.5×")
    page.locator("#scale-more").click()
    expect(summary).to_contain_text("2×")
    page.locator("#cook-start").click()
    page.locator("#cook-awake").click()
    expect(page.locator("#cook-awake")).to_have_attribute("aria-pressed", "true")
    page.locator("#cook-close").click()
    expect(page.locator("#wake-lock-toggle")).to_be_checked()
    summary.click()
    expect(summary.locator(".wake-indicator")).to_be_visible()
    expect(page.locator("#reset-progress-btn")).to_be_hidden()
    page.locator(".lang.active .recipe-progress-checkbox").first.check()
    gallery.get_by_role("button", name="Next photo").click()
    expect(image).to_have_attribute("alt", "Photo 2")
    page.locator("#toggle-btn").click()
    expect(image).to_have_attribute("alt", "写真2")
    expect(summary).to_contain_text("レシピツール")
    expect(summary.locator(".wake-indicator")).to_be_visible()
    summary.click()
    page.locator("#wake-lock-toggle").uncheck()
    summary.click()
    expect(summary.locator(".wake-indicator")).to_be_hidden()
    expect(summary).to_contain_text("2×")
    expect(page.locator("#scale-value")).to_be_hidden()
    expect(page.locator(".lang.active .recipe-progress-checkbox").first).to_be_checked()
    expect(page.locator(".lang.active [data-ingredient='bananas']")).to_contain_text("6本")
    assert page.evaluate("document.body.scrollWidth <= innerWidth")
    image.tap()
    dialog = gallery.locator("dialog")
    expect(dialog).to_be_visible()
    page.keyboard.press("ArrowRight")
    expect(image).to_have_attribute("alt", "写真3")
    gallery.get_by_role("button", name="次の写真").click()
    expect(image).to_have_attribute("alt", "写真1")
    page.keyboard.press("Escape")
    expect(gallery.locator(".photo-link:visible")).to_be_focused()
    # A real touch swipe should change slides without opening the modal.
    image.scroll_into_view_if_needed()
    rect = image.bounding_box()
    touch = page.context.new_cdp_session(page)
    for action, x in [("touchStart", 0.8), ("touchMove", 0.5), ("touchMove", 0.2), ("touchEnd", None)]:
        points = [] if x is None else [{"x": rect["x"] + x * rect["width"],
                                        "y": rect["y"] + rect["height"] * 0.4}]
        touch.send("Input.dispatchTouchEvent", {"type": action, "touchPoints": points})
    expect(image).to_have_attribute("alt", "写真2")
    expect(dialog).to_be_hidden()
    page.set_viewport_size({"width": 1280, "height": 800})
    page.locator("#toggle-btn").click()
    gallery.get_by_role("button", name="Previous photo").click()
    expect(image).to_have_attribute("alt", "Photo 1")
    page.reload()
    expect(summary).to_contain_text("2×")
    summary.click()
    expect(page.locator('#recipe-scale [value="2"]')).to_be_checked()
    expect(page.locator(".lang.active .recipe-progress-checkbox").first).to_be_checked()
    page.once("dialog", lambda d: d.accept())
    page.locator("#reset-progress-btn").click()
    expect(page.locator(".recipe-progress-checkbox:checked")).to_have_count(0)
    page.locator("#search-toggle").click()
    page.fill("#header-search", "Bananas")
    expect(page.locator("#header-search-results a").first).to_contain_text("Banana Bread")

    missed.update(["1.png", "2.png"])
    page.goto(url)
    expect(image).to_have_attribute("alt", "Photo 3")
    expect(gallery.locator(".photo-nav")).to_be_hidden()
    missed.add("3.png")
    page.reload()
    expect(gallery).to_be_hidden()
    assert not errors, errors


with TemporaryDirectory() as directory:
    os.environ["BUNDLE_GEMFILE"] = str(ROOT / "Gemfile")
    site = Path(directory)
    build(site)
    verify(site)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"))
        exercise(site, browser)
        browser.close()
    source = site / "_recipes/pudding.md"
    original = source.read_text()
    source.write_text(original.replace("alt_ja: 写真1", "alt_ja: ''"))
    verify(site, "Missing alt_ja")
    source.write_text(original.replace("file: 1.png", "file: ../1.png"))
    verify(site, "Invalid photo filename")
    source.write_text(original)
    (site / "_site/assets/images/recipes/pudding/1.png").unlink()
    verify(site, "Missing or empty output")
    print("Gallery and recipe interaction checks passed.")
