---
layout: default
added: "2026-10-09"
title: Shrimp and Edamame Ankake
title_en: Shrimp and Edamame Ankake
title_ja: えびと枝豆のあんかけ
genre: main
genre_en: Main Dish
genre_ja: 主菜
order: 8
ingredients:
  - id: shrimp
    name_en: Shrimp
    name_ja: えび
    quantity: 100
    unit: g
  - id: edamame
    name_en: Edamame
    name_ja: 枝豆
    quantity: 30
    unit: g
  - id: garlic
    name_en: Garlic
    name_ja: にんにく
    amount_en: As needed
    amount_ja: 適量
  - id: soy-sauce
    name_en: Soy sauce
    name_ja: しょうゆ
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: potato-starch
    name_en: Potato starch
    name_ja: 片栗粉
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: chicken-stock-powder
    name_en: Chicken stock powder
    name_ja: 鶏がらスープの素
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: water
    name_en: Water
    name_ja: 水
    quantity: 50
    unit: mL
yield:
  count: 1
steps:
  - step_id: fry-shrimp
    ingredients: [shrimp, garlic, edamame]
    en: "Stir-fry the shrimp, garlic, and edamame."
    ja: "えび、にんにく、枝豆を炒める。"
  - step_id: mix-sauce
    ingredients: [soy-sauce, potato-starch, chicken-stock-powder, water]
    en: "Mix the soy sauce, potato starch, chicken stock powder, and water together. Once the shrimp changes color, add the mixture and stir until the sauce thickens."
    ja: "しょうゆ、片栗粉、鶏がらスープの素、水を混ぜておく。えびの色が変わったら加え、とろみがつくまで混ぜる。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🦐 Shrimp and Edamame Ankake</h1>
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
    <p>You can also serve this over rice.</p>
  </div>
</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🦐 えびと枝豆のあんかけ</h1>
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
    <p>ごはんにかけても◎。</p>
  </div>
</div>
