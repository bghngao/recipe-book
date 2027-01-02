# Family Recipe Book

A bilingual static recipe blog built with Jekyll Markdown collections and ready for GitHub Pages.

## Features

- Recipes live in the `_recipes` collection.
- Recipe pages are generated as static pages at `/recipes/<recipe-name>/`.
- English/Japanese language toggle is stored in `localStorage`.
- Search by title, ingredients or aliases. Combine English and Japanese words with spaces or commas. Every term must match. Filters cover category, published recommendations, photos and known prep times. Choose Unspecified to find recipes without prep times. Sort by relevance, name or date added.
- On a recipe, tap the magnifier for search. Choose **Cook** to see one step at a time. Swipe horizontally or use Back and Next. Ingredient amounts are scaled recipe totals, even when an ingredient is divided between steps. Mark done updates the recipe checklist. Closing saves the current step on this device for up to 24 hours. Finish clears the position. Recipes without instructions omit this mode.
- Open **Recipe tools** above the ingredients to adjust quantities, keep the screen awake or reset the checklist. The collapsed row shows the current multiplier and a sun when the wake option is selected.
- Type a multiplier or use − and + to adjust quantities in 0.5× steps starting at 0.5×. Press Enter or leave the field to apply a typed value. Quick presets offer ½×, 1×, 2× and 3×. The selection is remembered per recipe for 24 hours. Changing it preserves checklist progress after confirmation.

## Phone controls

The bottom bar opens search and display settings on the home page. On a recipe it jumps to ingredients or instructions. **Display** opens the appearance and cooking preferences. Tap **Aa** during cooking to change the same settings without losing your place.

- Appearance follows your system unless you choose light or dark. Four text sizes are available in cooking mode. These choices are stored in this browser.
- **Mark done** moves forward one step by default. Undo stays on the current step. The last step stays visible until you choose **Finish**. Turn off automatic advancement in **Display** to use manual navigation.
- **Display** shows offline availability. The bottom bar signals disconnection or a waiting update. A new version waits until all tabs of the book close so an update cannot interrupt cooking.
- Open a substitution under the ingredient list or in cooking mode for an alternative. It does not change the original recipe or its scaling.

## Your device
To recommend a recipe across the site, set `recommended: true` in its YAML front matter and publish. Remove the field to withdraw it. **My picks** (おすすめ) and its search filter appear only when at least one recipe is recommended. Recommendations are shared across devices. The book no longer tracks recently viewed recipes or uses per-browser favorites.

After one successful online installation, the service worker stores the book's text, shared index and controls. Viewed photos are cached separately on demand. Unseen photos, external fonts and GitHub submission may need connectivity. Private browsing and storage limits may prevent caching. Use Add to Home Screen or Install in a supporting browser. Close all tabs of the book and reopen online to activate a pending release.

Progress and scale expire after 24 hours of cooking inactivity. Checkmarks from the previous position-based format reset once because row positions cannot identify ingredients safely. Keep ingredient IDs and step IDs stable across edits. For incompatible changes, increment the recipe's optional integer `revision` (default 1) to invalidate saved checkmarks.

## Submit from a phone

Choose **+ Add recipe** in the sticky homepage header and enter the family passphrase. The same prompt protects the website control for adding photos. Closing the dialog locks it again. Reading and cooking require no passphrase.

This prompt discourages casual use. GitHub Pages serves public files, so the browser check can be bypassed and the verifier in `_config.yml` is public. Use a unique passphrase. The site never includes it in the issue or saves it with drafts. Drafts in session storage remain unencrypted. Public GitHub Issues can still be opened directly. Treat all submissions as untrusted, verify the contributor independently and keep publication subject to maintainer approval.

Paste a whole recipe in English or Japanese. The first line supplies the title unless you enter one. Category is optional. Existing recipes have **Add photos** below the instructions. Choose **Review draft** to preview and copy it. To submit publicly, choose **Open GitHub**. Sign in if prompted, check the issue description, attach photos and submit on GitHub. Photos do not upload through the recipe website.

Issues are public immediately upon submission. Anyone with a photo link may be able to access the file as soon as it uploads. Use photos you can share and remove private information and location metadata first. Short drafts travel in a GitHub URL and can appear in browser history. Long drafts use a copy-and-paste step. Replace the issue description with the full copied draft before submitting. If clipboard access is blocked, select and copy the displayed text manually. If the new tab fails to open or the text is missing after sign-in, the review screen retains the full draft and a retry link.

Drafts are saved separately for each recipe and action in the current tab’s session storage. Reopen the same form in that tab to resume after a reload. If storage is blocked or full, keep the page open and copy the draft before leaving. Use **Back to editing** and **Clear draft** after submission to remove the local copy. The website cannot detect when you submit on GitHub.

The homepage, submission form, breadcrumbs and search use the category keys, icons and translations in `_data/genres.json`.

### Process a submission with Codex

A maintainer reviews the issue and explicitly requests the repository skill in Codex. For example, use `$recipe-management Process issue #123 and prepare a pull request` with the actual issue number. You can also provide a recipe and photos directly in Codex. The skill lives in `.agents/skills/recipe-management/SKILL.md`. Open a new Codex session in this repository after merging if it is not yet listed.

Creating an issue does not run Codex, grant write access or publish anything. The maintainer checks the bilingual PR and test results before merging. GitHub Pages publishes after merge. The Markdown templates are available from GitHub's issue chooser once merged into the default branch.

## Add a recipe

Create a Markdown file in `_recipes/` with front matter like:

```yaml
---
layout: default
title: Example Recipe
title_en: Example Recipe
title_ja: 例のレシピ
genre: main
added: "2026-01-10"
order: 1
ingredients:
  - id: butter
    name_en: Butter
    name_ja: バター
    quantity: 80
    unit: g
  - id: eggs
    name_en: Eggs
    name_ja: 卵
    quantity: 2
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: salt
    name_en: Salt
    name_ja: 塩
    amount_en: To taste
    amount_ja: 適量
steps:
  - step_id: melt-butter
    ingredients: [butter]
    en: "Melt [[butter.quantity]]g of butter."
    ja: "バター[[butter.quantity]]gを溶かす。"
---
```

Start with an existing bilingual recipe body. Use `{% include recipe-sections.html lang="en" %}` and its Japanese counterpart inside the respective language sections. This renders both headings, ingredients, substitutions and instructions. For custom groups, use the individual `ingredients.html` and `steps.html` includes as in pudding.
Jekyll generates the rows and search index from the same list. Use optional top-level
`aliases_en` and `aliases_ja` lists for additional search terms.

- Set `added` to the first publication date as a quoted YYYY-MM-DD string. Keep it unchanged for edits. In each step, list the IDs of ingredients used there under `ingredients`. Omit the list for steps like preheating. The verifier rejects broken references and flags possible translation, scaling, duplication and ingredient coverage issues for review.
- Optional `swap_en` and `swap_ja` fields on an ingredient provide paired substitution advice. Use relative amounts so the advice still applies when scaled.
- Give each row a unique, stable ID. For separate groups, add a `group` to each row and pass the matching `group="crust"` etc. to the include in both languages. Keep the groups in source order for the checklist.
- Use integers, decimals, fractions such as `"1/2"`, or common eighth-fraction glyphs. A shared `unit` is appended verbatim, including any leading space.
- For English count nouns, set `unit_en` and `plural_en` (for example, `can` and `cans`) with `amount_ja`. For localized amounts, use `{qty}` for `quantity` and `{extra}` for a second value such as a range endpoint or equivalent weight. See banana bread and tiramisu. Leave qualitative amounts as plain text.
- For custom layouts use `{% include steps.html lang="en" group="main" %}` under the instructions heading and the equivalent with `lang="ja"`. Each step has one permanent `step_id`, two plain text translations, and an optional group (see pudding). Use `steps: []` only when the original lacks instructions. Add `ingredients_only: true` once you have confirmed the omission is intentional. Keep notes separate.
- Reference scalable values in steps using `[[butter.quantity]]`, `[[bananas.extra]]` or `[[page.yield.count]]`. Keep temperature, time, equipment sizes and proportions fixed. Inside HTML outside the steps, use `{% include quantity.html value=page.yield.count %}`.
- Use numeric `timing.prep_minutes` and `timing.cook_minutes` when the source provides them. Reference fixed values with Liquid, as in the ice cream recipe. Optional equipment can be listed as paired English and Japanese names under `equipment`. Omit unknown durations and difficulty.
- Run `npm test`, `bundle exec jekyll build`, `bundle exec ruby tests/verify-site.rb` and `bundle exec ruby scripts/verify-site.rb` before publishing.

## Add recipe photos

For a trusted photo, run `scripts/prepare-photo.sh /path/to/source.jpg banana-bread finished` with ImageMagick installed. Use a new name to avoid replacing existing variants. The script rotates before stripping metadata and writes WebPs at up to 360, 900 and 1800 pixels with 60, 200 and 500 KiB limits. Keep new originals outside the repository. The gallery is optional.
For example, use `assets/images/recipes/banana-bread/` for the banana bread recipe.
Use the last part of the published URL, including hyphens. In the recipe front
matter, add a top-level list in display order.

```yaml
photos:
  - file: finished-full.webp
    display: finished-display.webp
    thumb: finished-thumb.webp
    alt_en: Golden banana loaf topped with a sliced banana
    alt_ja: スライスしたバナナをのせて焼いたバナナブレッド
  - file: sliced.webp
    alt_en: A slice showing the moist crumb
    alt_ja: しっとりした生地が見えるバナナブレッドの断面
```

Use letters A–Z, digits, hyphens and underscores in filenames, starting with
a letter or digit. WebP, JPEG, PNG and AVIF are supported. A compressed
1200 × 900 WebP suits the 4:3 preview. Fullscreen shows the uncropped image.
Keep the `recipe-photos.html` include below each translated title in new recipes.

The first photo appears immediately. Additional photos load on selection.
Tap a photo to enlarge, use the arrows or swipe to browse, and press Escape
or the close button to return. A single photo needs no navigation. Omit
`photos` or use `photos: []` to keep the section hidden.

### Browser regression tests

After installing the Ruby dependencies, run the following in a Python virtual
environment. The tests create temporary recipe copies and images outside the
published site. Build the production site first.

```sh
npm ci --ignore-scripts
python -m pip install playwright==1.55.0 pillow==11.3.0
python -m playwright install --with-deps chromium webkit
python tests/gallery.py
python tests/browser.py
python tests/browser.py --webkit
```

Review differences in `test-results/`. Only regenerate approved visual baselines with `python tests/browser.py --update` on Linux with DejaVu and Noto CJK fonts installed. Set `CHROMIUM_PATH` to use a local Chromium executable instead of downloading one.

## Run locally

Use Ruby 3.3 and Bundler (the version in `Gemfile.lock`):

```bash
bundle install
bundle exec jekyll serve
```

Then open the local URL printed by Jekyll.

## Deploy to GitHub Pages

In **Settings → Pages**, select **Deploy from a branch**, then `main` and
`/ (root)`. GitHub Pages builds and deploys the source after merge; this CI
workflow only validates it. The bundle uses `github-pages` 232, the published
Pages dependency set, including Jekyll 3.10.0, Liquid 4.0.4, Kramdown 2.4.0,
and jekyll-sass-converter 1.5.2. Do not add a separate Jekyll or Sass converter
pin: the Pages gem owns those versions.

The Pages gem also applies the Pages plugin whitelist, safe mode, and Markdown
defaults. Both the build and verifier load it. Ruby 3.3 with Bundler 2.6.7 is
compatible with this bundle and is used by CI; the managed Pages service controls
its own Ruby runtime and deployment settings. Branch deployments use GitHub's
managed dependencies rather than installing this repository's lockfile. When
GitHub updates its published set, update the Pages gem pin and lockfile together,
then rerun CI. See [GitHub Pages dependencies](https://pages.github.com/versions/).

For project Pages URLs under `/recipe-book`, configure the appropriate `baseurl`
in `_config.yml` before deployment; custom domains or user/organization sites
may use an empty base URL. CI respects the configured URL prefix. Publishing and
repository Pages settings are separate from this PR.

## Continuous integration

`.github/workflows/ci.yml` runs on every pull request targeting `main` and every
push to `main`, without path filters. The jobs use GitHub-hosted Ubuntu runners
with only `contents: read` permission and no deployment credentials.

- **Tests** uses Node.js 24 and runs `npm test`. The unit tests use Node built-ins. The browser job installs axe-core from the npm lockfile.
- **Jekyll Build** uses Ruby 3.3 and `ruby/setup-ruby` to install and cache the
  GitHub Pages dependencies in `Gemfile.lock` using Bundler 2.6.7 with frozen
  resolution. It reports the selected Pages versions and runs a
  complete production `bundle exec jekyll build --trace`, then
  `bundle exec ruby scripts/verify-site.rb`. Verification checks the homepage,
  every recipe's generated page, rendered layout, and nonempty English/Japanese
  sections inside the recipe body. Each JSON search-index entry must match its
  source recipe's URL, English/Japanese titles, genre, and ingredient arrays,
  including field presence and types. It also checks nonempty, unchanged CSS,
  JavaScript, image and robots assets. The build job runs `tests/verify-site.rb`
  to prove that missing/empty language content, missing/corrupted/mismatched
  search fields, malformed indexes, duplicate entries, and commented-out markup
  fail validation. The separate browser matrix covers mobile Chromium and WebKit, gallery gestures, offline access, WCAG checks and bilingual screenshot comparisons. External fonts are blocked during screenshots.

To reproduce locally after `bundle install`:

```bash
npm test
JEKYLL_ENV=production bundle exec jekyll build --trace
bundle exec ruby tests/verify-site.rb
bundle exec ruby scripts/verify-site.rb
```

Commit both `Gemfile` and `Gemfile.lock` when updating gems. Update the
`github-pages` pin to the published Pages version and run
`bundle update github-pages`, repeat the checks above, and review the lockfile
diff.
Jekyll's generated output and local Bundler files are ignored; development and CI
files are excluded from the published site via `_config.yml`.

### Make checks mandatory in Protect Main

After this workflow has run on a pull request, open the repository's **Settings →
Rules → Rulesets → Protect Main** (create a branch ruleset with that name if it
does not exist). Set enforcement to **Active** and target `main`. Enable
**Require a pull request before merging** and **Require status checks to pass**.
Add the exact checks **Tests** and **Jekyll Build**, selecting GitHub Actions as
their source when offered. Enable **Require branches to be up to date before
merging** if desired, review bypass permissions, and save the ruleset. These job
names are stable required-check contexts; keep them unchanged or update the
ruleset together with any rename. Ruleset configuration requires repository admin
access and is separate from adding this workflow. If enabling a merge queue,
add a `merge_group` workflow trigger before making these checks required there.
