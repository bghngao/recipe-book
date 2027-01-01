---
layout: default
added: "2026-01-10"
title: Roll Cake Sponge
title_en: Roll Cake Sponge
title_ja: ロールケーキ生地
genre: dessert
order: 5
ingredients:
  - id: eggs
    name_en: Eggs
    name_ja: 卵
    quantity: 3
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: sugar
    name_en: Sugar
    name_ja: 砂糖
    quantity: 60
    unit: g
  - id: cake-flour
    name_en: Cake flour
    name_ja: 薄力粉
    quantity: 60
    unit: g
  - id: unsalted-butter
    name_en: Unsalted butter
    name_ja: 無塩バター
    quantity: 20
    unit: g
  - id: milk
    name_en: Milk
    name_ja: 牛乳
    quantity: 1
    unit: ' tbsp'
yield:
  count: 1
steps:
  - step_id: prepare-eggs
    ingredients: [eggs, cake-flour]
    en: "Bring eggs to room temperature. Sift the cake flour. Line a baking tray with parchment paper and preheat the oven to 180°C."
    ja: "卵は常温に戻す。薄力粉はふるう。天板にクッキングシートを敷く。オーブンを180°Cに予熱する。"
  - step_id: beat-eggs
    ingredients: [eggs, sugar]
    en: "Crack eggs into a bowl and start mixing. Add 1/3 of the sugar and whip with a hand mixer until fluffy. Gradually add the remaining sugar in two parts and continue whipping until the batter forms ribbons that sit on the surface."
    ja: "ボールに卵を割り入れてが切れるまで混ぜる。砂糖を1/3量加えふんわりとするまでハンドミキサーで泡立てる。残りの砂糖を1/2量加え泡が細かくなるまで泡立てる。残り砂糖を加え。生地がリボン状になって表面に止まるくらいまで泡立てる。"
  - step_id: sift-flour
    ingredients: [cake-flour]
    en: "Sift the flour again into the bowl and gently fold with a spatula using a lift-and-cut motion from the bottom."
    ja: "薄力粉を再度ふるいながら加え。手早くそこから持ち上げて切るように混ぜる。"
  - step_id: mix
    ingredients: [unsalted-butter, milk]
    en: "In a separate bowl, melt butter and milk over a hot water bath. Pour into the batter and fold quickly in the same lift-and-cut motion."
    ja: "ボールにバター、牛乳を入れ、湯煎で溶かす。3に回し入れ。手早くそこから持ち上げて切るように混ぜる。"
  - step_id: fill-pan
    en: "Pour the batter into the lined tray and smooth the surface. Drop the tray from a 5cm height 3 times to release air bubbles. Bake at 180°C for 10–15 minutes."
    ja: "クッキングシートを敷いた天板に生地を流しいれ、平らにならす。5cmの高さから3度落として空気を抜き、180°Cに予熱したオーブンで10~15分焼く。"
  - step_id: cool
    en: "Remove from oven and drop from a 10cm height once. Transfer to a cooling rack. Once cooled, peel off the parchment paper and wrap the sponge in plastic wrap to keep moist."
    ja: "オーブンから取り出して、10cm高さから1度落とす。天板から外し、ケーキクーラーの上などで冷ます。粗熱が取れたらクッキングシートをはがす。ラップで包んで冷ます。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍰 Roll Cake Sponge</h1>
  {% include recipe-photos.html lang="en" %}

  <!-- Yield -->
  <div class="container">
    <p><strong>Yield:</strong> Makes {% include quantity.html value=page.yield.count %} <span data-singular="roll cake" data-plural="roll cakes">roll cake</span> (27cm square tray per cake)</p>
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
  <h1 class="title-recipe">🍰 ロールケーキ生地</h1>
  {% include recipe-photos.html lang="ja" %}

  <!-- 仕上がり量 -->
  <div class="container">
    <p><strong>仕上がり量：</strong> 27cm角ロールケーキ天板{% include quantity.html value=page.yield.count %}台分</p>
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
