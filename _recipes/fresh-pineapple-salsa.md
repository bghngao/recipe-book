---
layout: default
added: "2026-01-10"
title: Fresh Pineapple Salsa
title_en: Fresh Pineapple Salsa
title_ja: パイナップルサルサ
genre: sauce
order: 1
ingredients:
  - id: fresh-pineapple
    name_en: Fresh pineapple
    name_ja: パイナップル
    quantity: 1
    amount_en: '{qty} medium'
    amount_ja: '{qty}個（中）'
  - id: red-bell-pepper
    name_en: Red bell pepper
    name_ja: 赤パプリカ
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: red-onion
    name_en: Red onion
    name_ja: 赤たまねぎ
    quantity: 1/2
    amount_en: '{qty} small, chopped'
    amount_ja: '{qty}個（小）'
  - id: lime-juice
    name_en: Lime juice
    name_ja: ライム果汁
    quantity: 3
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: sea-salt
    name_en: Sea salt
    name_ja: シーソルト
    quantity: 1/4
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: optional-fresh-cilantro
    name_en: (Optional) Fresh cilantro
    name_ja: （適量）パクチー
    quantity: 1/4
    extra: 60
    amount_en: '{qty} cup, chopped'
    amount_ja: '{extra}mL'
  - id: optional-jalapeno
    name_en: (Optional) Jalapeño
    name_ja: （適量）ハラペーニョ
    quantity: 1
    amount_en: '{qty} medium'
    amount_ja: '{qty}個（中）'
steps:
  - step_id: grill
    ingredients: [fresh-pineapple, red-bell-pepper, optional-jalapeno]
    en: "Grill pineapple, pepper, and jalapeño. Remove from grill."
    ja: "パイナップル、パプリカ、ハラペーニョをグリルで焼き、取り出す。"
  - step_id: chop-pineapple
    ingredients: [fresh-pineapple]
    en: "Chop pineapple into medium pieces and place in a medium bowl."
    ja: "パイナップルを5mmくらいの大きさに切り、ボウルに入れる。"
  - step_id: remove-skins
    ingredients: [red-bell-pepper, optional-jalapeno]
    en: "Remove skin and seeds from the pepper. Chop pepper medium, jalapeño finely, and add to bowl."
    ja: "パプリカの皮と種を取り除き、3mmくらいに刻む。ハラペーニョは細かく刻み、ボウルに加える。"
  - step_id: add-onion
    ingredients: [red-onion, optional-fresh-cilantro, lime-juice]
    en: "Add onion, cilantro, and lime juice. Mix well."
    ja: "玉ねぎ、パクチー、ライム果汁を加え、よく混ぜる。"
  - step_id: season
    ingredients: [sea-salt]
    en: "Season with salt to taste."
    ja: "塩で味を調える。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍍 Fresh Pineapple Salsa</h1>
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
  <h1 class="title-recipe">🍍 パイナップルサルサ</h1>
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
