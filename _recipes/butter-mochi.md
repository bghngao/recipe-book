---
layout: default
added: "2026-01-10"
title: Butter Mochi
title_en: Butter Mochi
title_ja: バター餅
genre: dessert
order: 1
ingredients:
  - id: mochiko-flour
    name_en: Mochiko flour
    name_ja: もち粉（モチコ）
    quantity: 450
    unit: g
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    quantity: 300
    unit: g
  - id: baking-powder
    name_en: Baking Powder
    name_ja: ベーキングパウダー
    quantity: 8
    unit: g
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: 3
    unit: g
  - id: eggs
    name_en: Eggs (room temperature)
    name_ja: 卵（常温）
    quantity: 4
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: whole-milk
    name_en: Whole milk (room temperature)
    name_ja: 全乳（常温）
    quantity: 450
    unit: mL
  - id: coconut-milk
    name_en: Coconut milk
    name_ja: ココナッツミルク
    quantity: 400
    unit: mL
  - id: butter
    name_en: Butter
    name_ja: バター
    quantity: 115
    unit: g
  - id: vanilla-extract
    name_en: Vanilla extract
    name_ja: バニラエッセンス
    quantity: 10
    unit: mL
  - id: optional-coconut-shred
    name_en: (Optional) Coconut shred
    name_ja: （お好みで）ココナッツファイン
steps:
  - step_id: preheat-oven
    en: "Preheat oven to 180°C"
    ja: "オーブンを180°Cに予熱する。"
  - step_id: butter-pan
    ingredients: [butter]
    en: "Butter a 9×13-inch (22×33cm) baking pan and line with parchment paper."
    ja: "9×13インチ（22×33cm）のベーキングパンにバターを塗り、クッキングシートを敷く。"
  - step_id: mix-dry
    ingredients: [granulated-sugar, baking-powder, salt, mochiko-flour]
    en: "Mix together sugar, baking powder, and salt. Sift in mochiko flour."
    ja: "砂糖、ベーキングパウダー、塩を混ぜ合わせ、もち粉をふるい入れる。"
  - step_id: add-eggs
    ingredients: [eggs, whole-milk, coconut-milk, butter, vanilla-extract]
    en: "Add in eggs, milk, coconut milk, butter, vanilla extract. Mix until smooth, then pour into pan."
    ja: "卵、牛乳、ココナッツミルク、バター、バニラエッセンスを加え、なめらかになるまで混ぜたらパンに流し込む。"
  - step_id: bake
    ingredients: [optional-coconut-shred]
    en: "If using shredded coconut, sprinkle it on top. Bake 50–60 minutes or until top is golden brown."
    ja: "お好みでココナッツファインを表面に散らす。表面がきつね色になるまで50〜60分焼く。"
  - step_id: cool
    en: "Remove from oven and allow to cool for 15-20 minutes."
    ja: "オーブンから取り出し、15〜20分冷ます。"
  - step_id: cut-squares
    en: "Cut into squares and serve"
    ja: "正方形に切り分けて盛り付ける。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">Butter Mochi</h1>
  {% include recipe-photos.html lang="en" %}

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
  <h1 class="title-recipe">バターモチ</h1>
  {% include recipe-photos.html lang="ja" %}
  <!-- Ingredients -->
  <div class="container">
    <h2 class="title-ingredient">材料</h2>
    {% include ingredients.html lang="ja" %}
  </div>
  <!-- Instructions -->
  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
