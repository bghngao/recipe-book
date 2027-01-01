---
layout: default
added: "2026-05-12"
title: Greek Yogurt Cheesecake
title_en: Greek Yogurt Cheesecake
title_ja: ギリシャヨーグルトチーズケーキ
genre: dessert
order: 2
ingredients:
  - id: graham-cracker-crumbs
    name_en: Graham cracker crumbs
    name_ja: グラハムクラッカーの粉
    group: crust
    quantity: 32
    unit: g
  - id: unsalted-butter
    name_en: Unsalted butter, melted
    name_ja: 無塩バター（溶かす）
    group: crust
    quantity: 18
    unit: g
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    group: crust
    quantity: 3
    unit: g
  - id: greek-yogurt
    name_en: Greek yogurt
    name_ja: ギリシャヨーグルト
    group: filling
    quantity: 200
    unit: g
  - id: cream-cheese
    name_en: Cream cheese
    name_ja: クリームチーズ
    group: filling
    quantity: 225
    unit: g
  - id: granulated-sugar-filling
    name_en: Granulated sugar
    name_ja: グラニュー糖
    group: filling
    quantity: 34
    unit: g
  - id: medium-large-egg
    name_en: Medium-large egg
    name_ja: 卵（中〜大）
    group: filling
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: vanilla-extract
    name_en: Vanilla extract
    name_ja: バニラエッセンス
    group: filling
    quantity: 1.25
    unit: mL
  - id: lime-or-lemon-juice
    name_en: Lime or lemon juice
    name_ja: ライム果汁またはレモン果汁
    group: filling
    quantity: 2.5
    unit: mL
aliases_en:
  - Lime juice
yield:
  count: 4
steps:
  - step_id: room-temperature
    en: "Bring all ingredients to room temperature."
    ja: "すべての材料を室温に戻しておく。"
  - step_id: preheat-oven
    en: "Preheat the oven to 180°C."
    ja: "オーブンを180℃に予熱する。"
  - step_id: mix-crumbs
    ingredients: [graham-cracker-crumbs, unsalted-butter, granulated-sugar]
    en: "Combine graham cracker crumbs, melted butter, and sugar."
    ja: "グラハムクラッカーの粉、溶かしバター、グラニュー糖を混ぜる。"
  - step_id: press-crust
    en: "Press evenly into cheesecake molds."
    ja: "チーズケーキ型に均等に押し固める。"
  - step_id: bake-crust
    en: "Bake for 10 minutes and remove from oven."
    ja: "10分焼き、オーブンから取り出す。"
  - step_id: reduce-temperature
    en: "Reduce the oven temperature to 160°C."
    ja: "オーブンの温度を160℃に下げる。"
  - step_id: beat-cheese
    ingredients: [cream-cheese]
    en: "Cream the cream cheese with a hand mixer until smooth, about 2 minutes."
    ja: "クリームチーズをハンドミキサーでなめらかになるまで約2分混ぜる。"
  - step_id: mix-yogurt
    ingredients: [granulated-sugar-filling, greek-yogurt, vanilla-extract, lime-or-lemon-juice]
    en: "Add sugar, Greek yogurt, vanilla, and lime or lemon juice. Mix until smooth."
    ja: "グラニュー糖、ギリシャヨーグルト、バニラ、ライム果汁またはレモン果汁を加え、なめらかになるまで混ぜる。"
  - step_id: add-egg
    ingredients: [medium-large-egg]
    en: "Add the egg slowly on low speed. Do not overmix."
    ja: "卵を低速で少しずつ加える。混ぜすぎない。"
  - step_id: fill-molds
    en: "Pour the mixture into the baked graham cracker crusts."
    ja: "焼いたクラストに生地を流し入れる。"
  - step_id: arrange-molds
    en: "Place the molds into a baking pan with 2cm of hot water."
    ja: "型を天板に置き、2cmほどの熱湯を注ぐ。"
  - step_id: bake-filling
    en: "Bake for 45-55 minutes or until the middle has set."
    ja: "中心が固まるまで45〜55分焼く。"
  - step_id: cool
    en: "Turn off the oven, crack the door, and allow to cool for 1 hour."
    ja: "オーブンの電源を切り、扉を少し開けたまま1時間冷ます。"
  - step_id: chill
    en: "Transfer to the refrigerator and chill for 8 hours."
    ja: "冷蔵庫に移し、8時間冷やす。"
  - step_id: toppings
    en: "Optional: Add desired toppings such as berry compote."
    ja: "お好みでベリーコンポートなどを添える。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍰 Greek Yogurt Cheesecake</h1>
  {% include recipe-photos.html lang="en" %}

  <!-- Ingredients -->
  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>
    <h3>Crust</h3>
    {% include ingredients.html lang="en" group="crust" %}

    <h3>Cheesecake Filling</h3>
    {% include ingredients.html lang="en" group="filling" %}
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
  <h1 class="title-recipe">🍰 ギリシャヨーグルトチーズケーキ</h1>
  {% include recipe-photos.html lang="ja" %}

  <!-- 材料 -->
  <div class="container">
    <h2 class="title-ingredient">材料</h2>
    <p>{% include quantity.html value=page.yield.count %}個分</p>

    <h3>クラスト</h3>
    {% include ingredients.html lang="ja" group="crust" %}

    <h3>チーズケーキフィリング</h3>
    {% include ingredients.html lang="ja" group="filling" %}
  </div>

  <!-- 作り方 -->
  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
