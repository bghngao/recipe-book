"""Build isolated photo fixtures and exercise actual Jekyll pages in Chromium."""
import base64
import os
import re
import shutil
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
BASE = "http://localhost/recipe-book/"
# Small 4:3 PNG for testing image decoding, independent of the family's photos.
PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAIAAAA7ljmRAAAAEElEQVR4nGMwTJoIRww4OQAGng2xjRxlDAAAAABJRU5ErkJggg=="
)


def build(site):
    for name in ["_config.yml", "index.md", "robots.txt"]:
        shutil.copy(ROOT / name, site)
    for name in ["_layouts", "_includes", "scripts", "assets"]:
        shutil.copytree(ROOT / name, site / name, ignore=shutil.ignore_patterns("recipes"))
    (site / "_recipes").mkdir()
    for slug, count in [("banana-bread", 3), ("pudding", 1), ("butter-mochi", 0)]:
        path = Path("_recipes") / (slug + ".md")
        source = (ROOT / path).read_text()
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

    page = browser.new_page(viewport={"width": 320, "height": 740}, has_touch=True)
    page.route("**/*", serve)
    # Simulate a supported wake lock without changing the device's power settings.
    page.add_init_script("""Object.defineProperty(navigator, 'wakeLock', {
      value: {request: async () => ({addEventListener() {}, async release() {}})}
    })""")
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(8000)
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
    page.locator("#wake-lock-toggle").check()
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
