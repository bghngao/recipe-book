---
layout: default
added: "2026-10-09"
title: Korean-Style Scallion, Nori & Tofu Soup
title_en: Korean-Style Scallion, Nori & Tofu Soup
title_ja: 小ねぎとのり、豆腐の韓国風スープ
genre: soup
genre_en: Soup
genre_ja: スープ
order: 1
ingredients:
  - id: silken-tofu
    name_en: Silken tofu
    name_ja: 絹豆腐
    quantity: 1
    unit_en: small block
    plural_en: small blocks
    amount_ja: 小{qty}個
  - id: scallion
    name_en: Scallion
    name_ja: 小ねぎ
    quantity: 1
    unit_en: stalk
    plural_en: stalks
    amount_ja: '{qty}本'
  - id: seasoned-nori
    name_en: Seasoned nori
    name_ja: 味のり
    quantity: 1
    unit_en: packet
    plural_en: packets
    amount_ja: '{qty}袋'
  - id: chicken-stock-powder
    name_en: Chicken stock powder
    name_ja: 鶏がらスープの素
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: soy-sauce
    name_en: Soy sauce
    name_ja: しょうゆ
    quantity: 2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: sesame-oil
    name_en: Sesame oil
    name_ja: ごま油
    amount_en: A little
    amount_ja: 少々
  - id: water
    name_en: Water
    name_ja: 水
    quantity: 400
    unit: mL
yield:
  count: 2
steps:
  - step_id: slice-scallion
    ingredients: [scallion, silken-tofu]
    en: "Thinly slice the scallion into rounds. Cut the tofu into 1cm cubes and place it in a pot."
    ja: "小ねぎを小口切りにする。豆腐を1cm角に切り、鍋に入れる。"
  - step_id: start-broth
    ingredients: [water, chicken-stock-powder, seasoned-nori]
    en: "Add the water and chicken stock powder. Tear the nori into small pieces and add it to the pot, then heat over medium heat."
    ja: "水、鶏がらスープの素、小さくちぎった味のりを加え、中火にかける。"
  - step_id: finish-soup
    ingredients: [scallion, soy-sauce, sesame-oil]
    en: "Once the soup comes to a boil, reduce the heat to low. Add the scallion and soy sauce, then add a little sesame oil."
    ja: "沸騰したら弱火にし、小ねぎとしょうゆを入れ、ごま油を加える。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🥣 Korean-Style Scallion, Nori & Tofu Soup</h1>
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
  <h1 class="title-recipe">🥣 小ねぎとのり、豆腐の韓国風スープ</h1>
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
