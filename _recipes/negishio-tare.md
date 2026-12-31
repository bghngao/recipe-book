---
layout: default
added: "2026-09-23"
title: Negishio Tare
title_en: Negishio Tare
title_ja: ねぎ塩だれ
genre: sauce
order: 3
ingredients:
  - id: green-onion-or-leek
    name_en: Green onion or leek
    name_ja: 長ねぎまたはリーキ
    quantity: 30
    unit: g
  - id: lemon-juice
    name_en: Lemon juice
    name_ja: レモン汁
    quantity: 2
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: grated-garlic
    name_en: Grated garlic
    name_ja: すりおろしにんにく
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: chicken-bouillon-powder
    name_en: Chicken bouillon powder
    name_ja: 鶏がらスープの素
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: black-pepper
    name_en: Black pepper
    name_ja: 黒こしょう
    amount_en: To taste
    amount_ja: 適量
  - id: sesame-oil
    name_en: Sesame oil
    name_ja: ごま油
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
steps:
  - step_id: chop-onion
    ingredients: [green-onion-or-leek]
    en: "Finely chop the green onion or leek."
    ja: "長ねぎまたはリーキを細かく刻む。"
  - step_id: combine
    ingredients: [green-onion-or-leek, lemon-juice, grated-garlic, chicken-bouillon-powder, salt, black-pepper, sesame-oil]
    en: "Combine all ingredients in a bowl and mix well."
    ja: "すべての材料をボウルに入れ、よく混ぜ合わせる。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🥣 Negishio Tare</h1>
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
  <h1 class="title-recipe">🥣 ねぎ塩だれ</h1>
  {% include recipe-photos.html lang="ja" %}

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
