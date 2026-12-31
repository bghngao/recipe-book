---
layout: default
added: "2026-03-02"
title: Fresh Vietnamese Fish Sauce
title_en: Vietnamese Fish Sauce (Nước Chấm)
title_ja: ベトナム風ヌクチャム
genre: sauce
order: 2
ingredients:
  - id: fish-sauce
    name_en: Fish sauce
    name_ja: ナンプラー（魚醤）
    quantity: 30
    unit: mL
  - id: hot-water
    name_en: Hot water
    name_ja: お湯
    quantity: 120
    unit: mL
  - id: lime-or-lemon-juice
    name_en: Lime or lemon juice
    name_ja: ライムまたはレモン汁
    quantity: 15
    unit: mL
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: garlic
    name_en: Garlic, minced
    name_ja: にんにく（みじん切り）
    quantity: 1
    unit_en: clove
    plural_en: cloves
    amount_ja: '{qty}かけ'
  - id: bird-s-eye-chili
    name_en: Bird's eye chili (Thai chili), minced, seeds removed
    name_ja: 鷹の爪（みじん切り・種を除く）
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}本'
yield:
  volume_ml: 180
  servings: 2
  max_servings: 4
steps:
  - step_id: combine
    ingredients: [hot-water, granulated-sugar]
    en: "In a bowl, combine the hot water and sugar. Stir until the sugar dissolves completely."
    ja: "ボウルにお湯と砂糖を入れ、砂糖が完全に溶けるまでよく混ぜる。"
  - step_id: add-garlic
    ingredients: [garlic, bird-s-eye-chili, fish-sauce, lime-or-lemon-juice]
    en: "Add the garlic and chili, then stir in the fish sauce and lime or lemon juice."
    ja: "にんにくと鷹の爪を加え、続けてナンプラーとライム（またはレモン）汁を加えて混ぜる。"
  - step_id: adjust
    ingredients: [fish-sauce, granulated-sugar, lime-or-lemon-juice]
    en: "Taste and adjust — add more fish sauce for saltiness, sugar for sweetness, or lime juice for acidity."
    ja: "味見をして調整する。塩気はナンプラー、甘みは砂糖、酸味はライム汁を足してお好みに合わせる。"
  - step_id: serve
    en: "Serve immediately as a dipping sauce, or store in a sealed jar in the refrigerator for up to 5 days."
    ja: "すぐにつけダレとして提供する。または密閉容器に入れて冷蔵庫で5日以内保存できる。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🐟 Vietnamese Fish Sauce (Nước Chấm)</h1>
  {% include recipe-photos.html lang="en" %}

  <!-- Yield -->
  <div class="container">
    <p><strong>Yield:</strong> Makes about {% include quantity.html value=page.yield.volume_ml %}mL &nbsp;|&nbsp; Serves {% include quantity.html value=page.yield.servings %}–{% include quantity.html value=page.yield.max_servings %} as a dipping sauce</p>
  </div>

  <!-- Ingredients -->
  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>
    {% include ingredients.html lang="en" %}
  </div>

  <!-- Instructions -->
  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    {% include steps.html lang="en" group="main" %}
  </div>
</div>

<!-- ===================== -->
<!-- Japanese -->
<!-- ===================== -->
<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🐟 ベトナム風ヌクチャム</h1>
  {% include recipe-photos.html lang="ja" %}

  <!-- 仕上がり量 -->
  <div class="container">
    <p><strong>仕上がり量：</strong> 約{% include quantity.html value=page.yield.volume_ml %}mL &nbsp;|&nbsp; つけダレとして{% include quantity.html value=page.yield.servings %}〜{% include quantity.html value=page.yield.max_servings %}人分</p>
  </div>

  <!-- 材料 -->
  <div class="container">
    <h2 class="title-ingredient">材料</h2>
    {% include ingredients.html lang="ja" %}
  </div>

  <!-- 作り方 -->
  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
