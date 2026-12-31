---
layout: default
added: "2026-10-09"
title: Octopus Rice
title_en: Octopus Rice
title_ja: たこ炊き込み飯
genre: main
genre_en: Main Dish
genre_ja: 主菜
order: 6
ingredients:
  - id: japanese-short-grain-rice
    name_en: Japanese short-grain rice
    name_ja: 米
    quantity: 2
    extra: 360
    amount_en: '{qty} gō ({extra}mL uncooked)'
    amount_ja: '{qty}合'
  - id: water
    name_en: Water
    name_ja: 水
    quantity: 2
    amount_en: To the rice cooker’s {qty}-gō line, after adding seasonings
    amount_ja: 調味料を入れてから炊飯器の{qty}合の目盛りまで
  - id: boiled-octopus
    name_en: Boiled octopus
    name_ja: ゆでたこ
    quantity: 150
    unit: g
  - id: edamame
    name_en: Cooked, shelled edamame
    name_ja: ゆで枝豆（さやから出したもの）
    quantity: 50
    unit: g
  - id: ginger
    name_en: Ginger
    name_ja: しょうが
    amount_en: Amount not specified
    amount_ja: 分量の記載なし
  - id: soy-sauce
    name_en: Soy sauce
    name_ja: しょうゆ
    quantity: 2
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: sake
    name_en: Sake
    name_ja: 酒
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: hondashi
    name_en: Hondashi (dashi granules)
    name_ja: ほんだし
    quantity: 2
    amount_en: '{qty} heaped tsp'
    amount_ja: 小さじ山盛り{qty}
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
yield:
  count: 4
steps:
  - step_id: wash-rice
    ingredients: [japanese-short-grain-rice]
    en: "Wash the rice and soak for at least 30 minutes (soaking time is excluded from the cooking time). Drain in a sieve."
    ja: "米は洗って30分以上浸水し（浸水時間は調理時間外）、ざるに上げて水気を切る。"
  - step_id: cut-octopus
    ingredients: [boiled-octopus, ginger]
    en: "Cut the octopus into 1.5cm pieces. Julienne the ginger."
    ja: "たこは1.5cm幅に切る。しょうがは千切りにする。"
  - step_id: cook-rice
    ingredients: [japanese-short-grain-rice, soy-sauce, sake, hondashi, salt, water, boiled-octopus, edamame]
    en: "Put the drained rice, soy sauce, sake, Hondashi, and salt into the rice cooker. Add water to the [[japanese-short-grain-rice.quantity]]-gō line. Top with the octopus and edamame, then cook."
    ja: "炊飯器に①の米、しょうゆ、酒、ほんだし、塩を入れ、[[japanese-short-grain-rice.quantity]]合の目盛りまで水を注ぐ。②のたこと枝豆をのせて炊く。"
  - step_id: finish
    ingredients: [ginger]
    en: "Once cooked, add the ginger and mix gently."
    ja: "炊き上がったら、②のしょうがを加えて軽く混ぜる。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🐙 Octopus Rice</h1>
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
  <h1 class="title-recipe">🐙 たこ炊き込み飯</h1>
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
