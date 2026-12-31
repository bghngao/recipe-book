---
layout: default
added: "2026-01-15"
title: Baked Pork Tenderloin
title_en: Baked Pork Tenderloin
title_ja: オーブン焼き豚ヒレ
genre: main
order: 2
ingredients:
  - id: pork-tenderloin
    name_en: Pork tenderloin
    name_ja: 豚ヒレ肉
    quantity: 450
    unit: g
  - id: olive-oil
    name_en: Olive oil
    name_ja: オリーブオイル
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: sea-salt
    name_en: Sea salt
    name_ja: 海塩
    quantity: 1/2
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: black-pepper
    name_en: Black pepper
    name_ja: 黒こしょう
    quantity: 1/4
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: butter
    name_en: Butter
    name_ja: バター
    quantity: 2
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: garlic-powder
    name_en: Garlic powder
    name_ja: ガーリックパウダー
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: dried-basil
    name_en: Dried basil
    name_ja: 乾燥バジル
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: dried-oregano
    name_en: Dried oregano
    name_ja: 乾燥オレガノ
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: dried-thyme
    name_en: Dried thyme
    name_ja: 乾燥タイム
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: dried-parsley
    name_en: Dried parsley
    name_ja: 乾燥パセリ
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: dried-sage
    name_en: Dried sage
    name_ja: 乾燥セージ
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
steps:
  - step_id: marinate
    ingredients: [pork-tenderloin, sea-salt, black-pepper]
    en: "Marinate pork with salt and pepper for 12-24 hours."
    ja: "豚肉に塩とこしょうをまぶし、12〜24時間マリネする。"
  - step_id: preheat-oven
    en: "Preheat oven to 200°C."
    ja: "オーブンを200°Cに予熱する。"
  - step_id: line-sheet
    en: "Line baking sheet with aluminium foil."
    ja: "天板にアルミホイルを敷く。"
  - step_id: mix-herbs
    ingredients: [garlic-powder, dried-basil, dried-oregano, dried-thyme, dried-parsley, dried-sage]
    en: "In a bowl, combine garlic, basil, oregano, thyme, parsley, and sage. Set aside."
    ja: "ボウルにガーリック、バジル、オレガノ、タイム、パセリ、セージを合わせておく。"
  - step_id: sear
    ingredients: [olive-oil]
    en: "In a large frying pan, quickly sear all sides of pork."
    ja: "大きめのフライパンで豚肉の全面を強火で素早く焼き付ける。"
  - step_id: transfer
    en: "Transfer to aluminium foil."
    ja: "アルミホイルの上に移す。"
  - step_id: coat-herbs
    ingredients: [butter]
    en: "Coat with herb mix. Add butter on top."
    ja: "ハーブミックスをまぶし、上にバターをのせる。"
  - step_id: bake
    en: "Wrap in foil and bake for 20 minutes."
    ja: "アルミホイルで包み、20分焼く。"
  - step_id: rest
    en: "Remove from oven and rest for 5 minutes."
    ja: "オーブンから取り出し、5分休ませる。"
  - step_id: slice
    en: "Slice against grain and serve."
    ja: "繊維に逆らって切り分け、盛り付ける。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🐖 Baked Pork Tenderloin</h1>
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
  <h1 class="title-recipe">🐖 豚ヒレ肉のオーブン焼き</h1>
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
