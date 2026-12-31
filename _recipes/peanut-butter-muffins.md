---
layout: default
added: "2026-10-18"
title: Peanut Butter Muffins
title_en: Peanut Butter Muffins
title_ja: ピーナッツバターマフィン
genre: dessert
genre_en: Dessert
genre_ja: デザート
order: 9
ingredients:
  - id: peanut-butter
    name_en: Peanut butter
    name_ja: ピーナッツバター
    quantity: 80
    unit: ' g'
  - id: egg
    name_en: Egg (large)
    name_ja: 卵（Lサイズ）
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: milk
    name_en: Milk
    name_ja: 牛乳
    quantity: 120
    unit: ' mL'
  - id: vanilla
    name_en: Vanilla
    name_ja: バニラ
    quantity: ½
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: baking-powder
    name_en: Baking powder
    name_ja: ベーキングパウダー
    quantity: ¾
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: flour
    name_en: Flour
    name_ja: 小麦粉
    quantity: 96
    unit: ' g'
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: ¼
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: sugar
    name_en: Sugar
    name_ja: 砂糖
    quantity: 70
    unit: ' g'
yield:
  count: 6
  max_count: 8
steps:
  - step_id: preheat-oven
    en: "Preheat the oven to 180°C and prepare [[page.yield.count]]–[[page.yield.max_count]] muffin cups."
    ja: "オーブンを180℃に予熱し、マフィン型を[[page.yield.count]]〜[[page.yield.max_count]]個用意する。"
  - step_id: mix-wet
    ingredients: [peanut-butter, egg, milk, vanilla, sugar]
    en: "Mix the peanut butter, egg, milk, vanilla, and sugar together."
    ja: "ピーナッツバター、卵、牛乳、バニラ、砂糖を混ぜ合わせる。"
  - step_id: mix-dry
    ingredients: [flour, baking-powder, salt]
    en: "Combine the flour, baking powder, and salt, then mix into the wet ingredients just until combined."
    ja: "小麦粉、ベーキングパウダー、塩を合わせ、液体の材料に加えて粉気がなくなるまで混ぜる。"
  - step_id: bake
    en: "Divide the batter among the muffin cups. Bake at 180°C for 20–30 minutes."
    ja: "生地を型に分け入れ、180℃で20〜30分焼く。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">Peanut Butter Muffins</h1>
  {% include recipe-photos.html lang="en" %}

  <div class="container">
    <p><strong>Yield:</strong> {% include quantity.html value=page.yield.count %}–{% include quantity.html value=page.yield.max_count %} muffins</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>

    {% include ingredients.html lang="en" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    {% include steps.html lang="en" group="main" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Notes</h2>
    <ol>
      <li>Omit the salt if the peanut butter is already salted.</li>
      <li>If using unsweetened peanut butter, you can increase the sugar.</li>
    </ol>
  </div>
</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">ピーナッツバターマフィン</h1>
  {% include recipe-photos.html lang="ja" %}

  <div class="container">
    <p><strong>分量：</strong> {% include quantity.html value=page.yield.count %}〜{% include quantity.html value=page.yield.max_count %}個</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">材料</h2>

    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">メモ</h2>
    <ol>
      <li>塩入りのピーナッツバターを使う場合、塩は不要。</li>
      <li>無糖のピーナッツバターを使う場合、砂糖を増やしてもよい。</li>
    </ol>
  </div>
</div>
