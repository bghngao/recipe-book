---
layout: default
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
    <ol>
      <li>Add sugar and water to a pan, then heat over medium heat.</li>
      <li>Swirl the pan to mix.</li>
      <li>Caramelize the sugar until it turns brownish and the amount of bubbles usually reduces.</li>
      <li>Add hot water in 2-3 additions while swirling the pan.</li>
      <li>Pour the caramel evenly into custard cups.</li>
    </ol>

    <h3>Pudding mixture</h3>
    <ol>
      <li>Beat the eggs together while keeping the whisk at the bottom of the bowl. Avoid creating too many bubbles.</li>
      <li>Heat the milk and sugar in a pot until the sugar is fully dissolved. Do not boil.</li>
      <li>Slowly add the milk mixture to the egg mixture while whisking.</li>
      <li>Strain the egg mixture through a fine mesh strainer into the custard cups.</li>
      <li>Cover each custard cup with aluminum foil.</li>
      <li>Steam at very low heat for 20 minutes.</li>
      <li>Remove from heat, let cool, then transfer to the refrigerator.</li>
    </ol>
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
    <ol>
      <li>鍋に砂糖と水を入れ、中火にかける。</li>
      <li>鍋をゆすって混ぜる。</li>
      <li>砂糖が茶色くなり、泡の量が少なくなるまでカラメル化する。</li>
      <li>お湯を2〜3回に分けて加え、その都度鍋をゆする。</li>
      <li>カスタードカップにカラメルを均等に注ぐ。</li>
    </ol>

    <h3>プリン液</h3>
    <ol>
      <li>泡立て器をボウルの底につけたまま卵を溶きほぐす。泡立てすぎないようにする。</li>
      <li>鍋で牛乳と砂糖を温め、砂糖を完全に溶かす。沸騰させない。</li>
      <li>温めた牛乳を卵液に少しずつ加えながら混ぜる。</li>
      <li>プリン液を細かいざるでこしながらカスタードカップに注ぐ。</li>
      <li>カスタードカップにアルミホイルをかぶせる。</li>
      <li>ごく弱火で20分蒸す。</li>
      <li>火から下ろして冷まし、冷蔵庫に移す。</li>
    </ol>
  </div>
</div>
