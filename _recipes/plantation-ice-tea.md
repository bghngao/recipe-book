---
layout: default
added: "2026-05-12"
title: Plantation Ice Tea
title_en: Plantation Ice Tea
title_ja: プランテーションアイスティー
genre: drink
order: 1
ingredients:
  - id: black-tea
    name_en: Black tea
    name_ja: 紅茶
    quantity: 3.8
    unit: L
  - id: pineapple-juice
    name_en: Pineapple juice
    name_ja: パイナップルジュース
    quantity: 180
    unit: mL
  - id: simple-syrup
    name_en: Simple syrup
    name_ja: シンプルシロップ
    quantity: 60
    unit: mL
steps:
  - step_id: combine
    ingredients: [black-tea, pineapple-juice, simple-syrup]
    en: "Combine black tea, pineapple juice, and simple syrup."
    ja: "紅茶、パイナップルジュース、シンプルシロップを混ぜ合わせる。"
  - step_id: stir
    en: "Stir well."
    ja: "よくかき混ぜる。"
  - step_id: chill
    en: "Chill until cold and serve over ice."
    ja: "冷蔵庫で冷やし、氷を入れて提供する。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍹 Plantation Ice Tea</h1>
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
  <h1 class="title-recipe">🍹 プランテーションアイスティー</h1>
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
