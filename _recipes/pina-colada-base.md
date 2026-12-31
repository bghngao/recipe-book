---
layout: default
added: "2026-05-12"
title: Pina Colada Base
title_en: Pina Colada Base
title_ja: ピニャコラーダベース
genre: drink
order: 2
ingredients:
  - id: pineapple-juice
    name_en: Pineapple juice
    name_ja: パイナップルジュース
    quantity: 180
    unit: mL
  - id: coconut-cream
    name_en: Coconut cream
    name_ja: ココナッツクリーム
    quantity: 90
    unit: mL
  - id: light-rum
    name_en: Light rum
    name_ja: ライトラム
    quantity: 45
    unit: mL
  - id: crushed-ice
    name_en: Crushed ice
    name_ja: クラッシュアイス
    quantity: 240
    extra: 480
    amount_en: '{qty}–{extra}mL'
    amount_ja: '{qty}〜{extra}mL'
steps:
  - step_id: blend
    ingredients: [pineapple-juice, coconut-cream, light-rum, crushed-ice]
    en: "In a blender, blend until smooth."
    ja: "ブレンダーに入れ、なめらかになるまでブレンドする。"
  - step_id: garnish
    en: "Garnish with pineapple slice and cherry."
    ja: "パイナップルスライスとチェリーを飾る。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍍 Pina Colada Base</h1>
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
  <h1 class="title-recipe">🍍 ピニャコラーダベース</h1>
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
