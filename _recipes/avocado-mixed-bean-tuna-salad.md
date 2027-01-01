---
layout: default
added: "2026-10-10"
title: Avocado, Mixed Bean and Tuna Salad
title_en: Avocado, Mixed Bean and Tuna Salad
title_ja: アボカドとミックスビーンズのツナ和えサラダ
genre: starters
genre_en: Starters
genre_ja: 前菜
order: 2
ingredients:
  - id: avocado
    name_en: Avocado
    name_ja: アボカド
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: canned-tuna
    name_en: Canned tuna
    name_ja: ツナ缶
    quantity: 1
    unit_en: can
    plural_en: cans
    amount_ja: '{qty}缶'
  - id: canned-mixed-beans
    name_en: Canned mixed beans
    name_ja: ミックスビーンズ缶
    quantity: 50
    unit: g
  - id: wasabi-soy-sauce
    name_en: Wasabi soy sauce
    name_ja: わさびじょうゆ
    amount_en: A small amount
    amount_ja: 少量
  - id: mayonnaise
    name_en: Mayonnaise
    name_ja: マヨネーズ
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: white-pepper
    swap_en: "Finely ground black pepper works too. Start with a pinch and adjust to taste."
    swap_ja: "細びきの黒こしょうでも代用できます。少量からお好みで調整してください。"
    name_en: White pepper
    name_ja: ホワイトペッパー
    amount_en: A little
    amount_ja: 少々
yield:
  count: 2
ingredients_only: true
steps: []
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🥗 Avocado, Mixed Bean and Tuna Salad</h1>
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
  <h1 class="title-recipe">🥗 アボカドとミックスビーンズのツナ和えサラダ</h1>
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
