---
layout: default
added: "2026-01-10"
title: Kalua Pig
title_en: Kalua Pig (Hawaiian Pulled Pork)
title_ja: カルアポーク
genre: main
order: 1
ingredients:
  - id: pork-butt
    name_en: Pork butt
    name_ja: 豚肩ロース（ブロック）
    quantity: 450
    unit: g
  - id: sea-salt
    name_en: Sea salt
    name_ja: 岩塩
    quantity: 9.25
    unit: g
  - id: liquid-smoke
    name_en: Liquid smoke
    name_ja: スモークリキッド
    quantity: 3.75
    unit: mL
steps:
  - step_id: preheat-oven
    en: "Preheat the oven to 165°C."
    ja: "オーブンを165℃に予熱する。"
  - step_id: rub-pork
    ingredients: [pork-butt, sea-salt, liquid-smoke]
    en: "Rub the pork with liquid smoke and sea salt."
    ja: "豚肉にリキッドスモークと岩塩をすり込む。"
  - step_id: wrap-pork
    en: "Wrap pork in foil and seal tightly."
    ja: "豚肉をアルミホイルで包み、しっかり密閉する。"
  - step_id: roast
    en: "Place foil packet in baking pan (to prevent drippings from getting on your oven) and bake at 165°C for 5 hours."
    ja: "アルミホイルで包んだ豚肉を天板にのせ、165℃のオーブンで5時間焼く。"
  - step_id: shred
    en: "Shred the pork and serve."
    ja: "豚肉をほぐして盛り付ける。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🐖 Kalua Pig</h1>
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
  <h1 class="title-recipe">🐖 カルアポーク</h1>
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
