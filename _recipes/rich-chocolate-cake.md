---
layout: default
added: "2026-10-09"
title: Rich Chocolate Cake (Nama Chocolate Style)
title_en: Rich Chocolate Cake (Nama Chocolate Style)
title_ja: 生チョコ風 濃厚チョコケーキ
genre: dessert
order: 6
ingredients:
  - id: bittersweet-chocolate
    name_en: Bittersweet chocolate
    name_ja: 板チョコ（ビター）
    quantity: 200
    unit: g
  - id: butter
    name_en: Butter
    name_ja: バター
    quantity: 60
    unit: g
  - id: sugar
    name_en: Sugar
    name_ja: 砂糖
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: heavy-cream
    name_en: Heavy cream
    name_ja: 生クリーム
    quantity: 2
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: wheat-flour
    name_en: Wheat flour
    name_ja: 小麦粉
    quantity: 3
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: eggs
    name_en: Eggs
    name_ja: 卵
    quantity: 2
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: powdered-sugar
    name_en: Powdered sugar (optional topping)
    name_ja: 粉砂糖（お好みで）
    amount_en: As desired
    amount_ja: 適量
steps:
  - step_id: break-chocolate
    ingredients: [bittersweet-chocolate, butter, sugar]
    en: "Break the chocolate into pieces. Melt it with the butter and sugar in a bowl over a hot-water bath."
    ja: "板チョコを砕いて、バターと砂糖と一緒に湯せんしながら溶かす。"
  - step_id: add-cream
    ingredients: [heavy-cream, wheat-flour, eggs]
    en: "Add the heavy cream, flour, and eggs in that order, mixing after each addition."
    ja: "生クリーム、小麦粉、卵の順で加えて混ぜる。"
  - step_id: fill-pan
    ingredients: [powdered-sugar]
    en: "Pour into a loaf pan and tap gently to release air bubbles. Bake at 180°C for 30 minutes. The cake is ready when a toothpick inserted into it comes out without batter sticking to it. If desired, cool the cake and dust with powdered sugar."
    ja: "空気を抜くようにパウンドケーキ型に入れ、180℃で30分焼く。楊枝に生地がつかなければOK。お好みで、冷やしてから粉砂糖をかける。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍫 Rich Chocolate Cake (Nama Chocolate Style)</h1>
  {% include recipe-photos.html lang="en" %}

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
  <h1 class="title-recipe">🍫 生チョコ風 濃厚チョコケーキ</h1>
  {% include recipe-photos.html lang="ja" %}

  <div class="container">
    <h2 class="title-ingredient">材料</h2>
    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
