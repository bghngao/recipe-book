---
layout: default
added: "2026-10-10"
title: Tomato and Shio Kombu Salad
title_en: Tomato and Shio Kombu Salad
title_ja: トマトと塩昆布のサラダ
genre: starters
genre_en: Starters
genre_ja: 前菜
order: 3
ingredients:
  - id: tomatoes
    name_en: Tomatoes
    name_ja: トマト
    quantity: 2
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: shio-kombu
    name_en: Shio kombu (salted kelp)
    name_ja: 塩昆布
    quantity: 10
    unit: g
  - id: sesame-oil
    name_en: Sesame oil
    name_ja: ごま油
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
yield:
  count: 2
ingredients_only: true
steps: []
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🥗 Tomato and Shio Kombu Salad</h1>
  {% include recipe-photos.html lang="en" %}
  <div class="container">
    <p><strong>Yield:</strong> Serves {% include quantity.html value=page.yield.count %}</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>

    {% include ingredients.html lang="en" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    <p>Ingredients only. The original recipe has no preparation steps.</p>
  </div>
</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🥗 トマトと塩昆布のサラダ</h1>
  {% include recipe-photos.html lang="ja" %}
  <div class="container">
    <p><strong>分量：</strong>{% include quantity.html value=page.yield.count %}人分</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">材料</h2>

    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    <p>材料のみ。元のレシピには作り方の記載がありません。</p>
  </div>
</div>
