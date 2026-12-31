---
layout: default
added: "2026-10-18"
title: Best Classic Italian Tiramisu
title_en: Best Classic Italian Tiramisu
title_ja: 本格イタリアンティラミス
genre: dessert
genre_en: Dessert
genre_ja: デザート
order: 11
ingredients:
  - id: mascarpone-cheese
    name_en: Mascarpone cheese, cold from the fridge
    name_ja: マスカルポーネチーズ（冷蔵庫から出した冷たいもの）
    quantity: 400
    unit: ' g'
  - id: egg-yolks
    name_en: Egg yolks
    name_ja: 卵黄
    quantity: 4
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    quantity: 100
    extra: 110
    amount_en: '{qty}–{extra} g'
    amount_ja: '{qty}〜{extra} g'
  - id: vanilla
    name_en: Vanilla
    name_ja: バニラ
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: ¼
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: heavy-cream
    name_en: Heavy cream
    name_ja: 生クリーム
    quantity: 300
    unit: ' g'
  - id: ladyfingers
    name_en: Ladyfingers
    name_ja: レディフィンガー
    quantity: 30
    extra: 36
    amount_en: '{qty}–{extra}'
    amount_ja: '{qty}〜{extra}本'
  - id: strong-black-coffee
    name_en: Strong black coffee, room temperature
    name_ja: 濃いブラックコーヒー（常温）
    quantity: 200
    unit: ' g'
  - id: cocoa-powder
    name_en: Cocoa powder
    name_ja: ココアパウダー
    quantity: 2
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
yield:
  count: 8
  max_count: 10
steps:
  - step_id: beat-mascarpone
    ingredients: [mascarpone-cheese]
    en: "Beat the cold mascarpone at medium speed for 30–60 seconds."
    ja: "冷たいマスカルポーネを中速で30〜60秒混ぜる。"
  - step_id: prepare-yolks
    ingredients: [egg-yolks, granulated-sugar]
    en: "In a separate bowl, beat the egg yolks and granulated sugar at medium-high speed for about 2 minutes, until pale and fluffy. Do not overmix."
    ja: "別のボウルに卵黄とグラニュー糖を入れ、中高速で2分ほど混ぜる。白っぽくふわふわになったら止め、混ぜすぎないこと。"
  - step_id: combine-yolks
    ingredients: [vanilla, salt]
    en: "Add the egg yolk mixture to the mascarpone, then add the salt and vanilla. Mix at medium speed just until combined, then use a rubber spatula to mix from the bottom of the bowl."
    ja: "卵黄の生地をマスカルポーネに加え、塩とバニラを入れる。中速で混ざるまで混ぜ、ボウルの底からゴムベラで混ぜる。"
  - step_id: whip-cream
    ingredients: [heavy-cream]
    en: "In another bowl, whip the heavy cream until stiff peaks form. If it is underwhipped, the tiramisu will not hold its shape."
    ja: "別のボウルで生クリームを角が立つまで泡立てる。泡立てが足りないとティラミスが形を保てないので注意する。"
  - step_id: fold-cream
    en: "Gently fold the whipped cream into the mascarpone mixture with a rubber spatula, taking care not to deflate it."
    ja: "泡立てた生クリームをマスカルポーネの生地に加え、泡をつぶさないようにゴムベラで優しく混ぜる。"
  - step_id: dip
    ingredients: [ladyfingers, strong-black-coffee]
    en: "Quickly dip both sides of the ladyfingers into the room-temperature coffee and arrange a layer in a serving dish."
    ja: "レディフィンガーの両面を常温のコーヒーにさっと浸し、器に並べる。"
  - step_id: first-layer
    en: "Spread half of the cream mixture over the ladyfingers."
    ja: "クリームの半量を広げる。"
  - step_id: second-layer
    ingredients: [ladyfingers, strong-black-coffee]
    en: "Add another layer of ladyfingers quickly dipped in coffee on both sides."
    ja: "レディフィンガーの両面をコーヒーにさっと浸し、もう一段並べる。"
  - step_id: spread-cream
    en: "Spread the remaining cream mixture on top."
    ja: "残りのクリームをのせて広げる。"
  - step_id: refrigerate
    en: "Refrigerate overnight."
    ja: "冷蔵庫で一晩冷やす。"
  - step_id: dust-cocoa
    ingredients: [cocoa-powder]
    en: "Dust with cocoa powder just before serving."
    ja: "食べる直前にココアパウダーをかける。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">Best Classic Italian Tiramisu</h1>
  {% include recipe-photos.html lang="en" %}

  <div class="container">
    <p>{% include quantity.html value=page.yield.count %}–{% include quantity.html value=page.yield.max_count %} servings</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>

    {% include ingredients.html lang="en" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    {% include steps.html lang="en" group="main" %}
  </div>
</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">本格イタリアンティラミス</h1>
  {% include recipe-photos.html lang="ja" %}

  <div class="container">
    <p>{% include quantity.html value=page.yield.count %}〜{% include quantity.html value=page.yield.max_count %}人分</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">材料</h2>

    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
