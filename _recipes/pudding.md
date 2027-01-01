---
layout: default
added: "2026-05-12"
title: Pudding
title_en: Pudding
title_ja: プリン
genre: dessert
order: 4
ingredients:
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    group: caramel
    quantity: 50
    unit: g
  - id: water
    name_en: Water
    name_ja: 水
    group: caramel
    quantity: 15
    unit: mL
  - id: hot-water
    name_en: Hot water
    name_ja: お湯
    group: caramel
    quantity: 15
    extra: 30
    amount_en: '{qty}-{extra}mL'
    amount_ja: '{qty}-{extra}mL'
  - id: eggs
    name_en: Eggs
    name_ja: 卵
    group: pudding
    quantity: 2
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: milk
    name_en: Milk
    name_ja: 牛乳
    group: pudding
    quantity: 250
    unit: mL
  - id: granulated-sugar-filling
    name_en: Granulated sugar
    name_ja: グラニュー糖
    group: pudding
    quantity: 60
    unit: g
steps:
  - step_id: heat-sugar
    ingredients: [granulated-sugar, water]
    group: caramel
    en: "Add sugar and water to a pan, then heat over medium heat."
    ja: "鍋に砂糖と水を入れ、中火にかける。"
  - step_id: swirl
    group: caramel
    en: "Swirl the pan to mix."
    ja: "鍋をゆすって混ぜる。"
  - step_id: caramelize
    group: caramel
    en: "Caramelize the sugar until it turns brownish and the amount of bubbles usually reduces."
    ja: "砂糖が茶色くなり、泡の量が少なくなるまでカラメル化する。"
  - step_id: add-hot-water
    ingredients: [hot-water]
    group: caramel
    en: "Add hot water in 2-3 additions while swirling the pan."
    ja: "お湯を2〜3回に分けて加え、その都度鍋をゆする。"
  - step_id: pour-caramel
    group: caramel
    en: "Pour the caramel evenly into custard cups."
    ja: "カスタードカップにカラメルを均等に注ぐ。"
  - step_id: beat-eggs
    ingredients: [eggs]
    en: "Beat the eggs together while keeping the whisk at the bottom of the bowl. Avoid creating too many bubbles."
    ja: "泡立て器をボウルの底につけたまま卵を溶きほぐす。泡立てすぎないようにする。"
  - step_id: heat-milk
    ingredients: [milk, granulated-sugar-filling]
    en: "Heat the milk and sugar in a pot until the sugar is fully dissolved. Do not boil."
    ja: "鍋で牛乳と砂糖を温め、砂糖を完全に溶かす。沸騰させない。"
  - step_id: combine
    en: "Slowly add the milk mixture to the egg mixture while whisking."
    ja: "温めた牛乳を卵液に少しずつ加えながら混ぜる。"
  - step_id: strain
    en: "Strain the egg mixture through a fine mesh strainer into the custard cups."
    ja: "プリン液を細かいざるでこしながらカスタードカップに注ぐ。"
  - step_id: cover
    en: "Cover each custard cup with aluminum foil."
    ja: "カスタードカップにアルミホイルをかぶせる。"
  - step_id: steam
    en: "Steam at very low heat for 20 minutes."
    ja: "ごく弱火で20分蒸す。"
  - step_id: cool
    en: "Remove from heat, let cool, then transfer to the refrigerator."
    ja: "火から下ろして冷まし、冷蔵庫に移す。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍮 Pudding</h1>
  {% include recipe-photos.html lang="en" %}

  <!-- Ingredients -->
  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>

    <h3>Caramel</h3>
    {% include ingredients.html lang="en" group="caramel" %}

    <h3>Pudding mixture</h3>
    {% include ingredients.html lang="en" group="pudding" %}
  </div>

  <!-- Instructions -->
  <div class="container">
    <h2 class="title-instruction">Instructions</h2>

    <h3>Caramel</h3>
    {% include steps.html lang="en" group="caramel" %}

    <h3>Pudding mixture</h3>
    {% include steps.html lang="en" group="main" %}
  </div>
</div>

<!-- ===================== -->
<!-- Japanese -->
<!-- ===================== -->
<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🍮 プリン</h1>
  {% include recipe-photos.html lang="ja" %}

  <!-- 材料 -->
  <div class="container">
    <h2 class="title-ingredient">材料</h2>

    <h3>カラメル</h3>
    {% include ingredients.html lang="ja" group="caramel" %}

    <h3>プリン液</h3>
    {% include ingredients.html lang="ja" group="pudding" %}
  </div>

  <!-- 作り方 -->
  <div class="container">
    <h2 class="title-instruction">作り方</h2>

    <h3>カラメル</h3>
    {% include steps.html lang="ja" group="caramel" %}

    <h3>プリン液</h3>
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
