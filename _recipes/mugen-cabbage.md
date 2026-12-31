---
layout: default
added: "2026-10-09"
title: Yamitsuki Cabbage
title_en: Yamitsuki Cabbage
title_ja: 無限キャベツ
genre: starters
genre_en: Starters
genre_ja: 前菜
order: 1
ingredients:
  - id: cabbage
    name_en: Cabbage
    name_ja: キャベツ
    quantity: 1/4
    amount_en: '{qty} head'
    amount_ja: '{qty}個'
  - id: canned-tuna
    name_en: Canned tuna
    name_ja: ツナ缶
    quantity: 1
    unit_en: can
    plural_en: cans
    amount_ja: '{qty}缶'
  - id: mayonnaise
    name_en: Mayonnaise
    name_ja: マヨネーズ
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: sesame-oil
    name_en: Sesame oil
    name_ja: ごま油
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: chicken-bouillon-powder
    name_en: Chicken bouillon powder
    name_ja: 鶏がらスープの素
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: pepper
    name_en: Pepper
    name_ja: こしょう
    amount_en: A little
    amount_ja: 少々
yield:
  count: 2
steps:
  - step_id: shred-cabbage
    ingredients: [cabbage]
    en: "Finely shred the cabbage."
    ja: "キャベツを千切りにする。"
  - step_id: combine
    ingredients: [cabbage, canned-tuna, mayonnaise, sesame-oil, chicken-bouillon-powder]
    en: "Put all ingredients except the pepper in a microwave-safe bowl and mix."
    ja: "耐熱ボウルにこしょう以外の材料をすべて入れ、混ぜる。"
  - step_id: cover
    en: "Cover loosely with plastic wrap and microwave at 600W for 2 minutes."
    ja: "ふんわりとラップをして、600Wの電子レンジで2分加熱する。"
  - step_id: season
    ingredients: [pepper]
    en: "Stir, sprinkle with pepper, and serve."
    ja: "混ぜて、こしょうをふって完成。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🥬 Yamitsuki Cabbage</h1>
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
    {% include steps.html lang="en" group="main" %}
  </div>
</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🥬 無限キャベツ</h1>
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
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
