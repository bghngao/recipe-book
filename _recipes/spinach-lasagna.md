---
layout: default
added: "2026-10-18"
title: Spinach Lasagna
title_en: Spinach Lasagna
title_ja: ほうれん草のラザニア
genre: main
genre_en: Main Dish
genre_ja: 主菜
order: 10
ingredients:
  - id: lasagna-noodles
    name_en: Lasagna noodles
    name_ja: ラザニアシート
    quantity: 9
    amount_en: '{qty} sheets'
    amount_ja: '{qty}枚'
  - id: olive-oil
    name_en: Olive oil
    name_ja: オリーブオイル
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: onion
    name_en: Onion (large)
    name_ja: 玉ねぎ（大）
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: garlic
    name_en: Garlic
    name_ja: にんにく
    quantity: 3
    amount_en: '{qty} cloves'
    amount_ja: '{qty}かけ'
  - id: pasta-sauce
    name_en: Pasta sauce
    name_ja: パスタソース
    quantity: 900
    unit: ' g'
  - id: italian-seasoning
    name_en: Italian seasoning
    name_ja: イタリアンシーズニング
    quantity: 2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: egg
    name_en: Egg
    name_ja: 卵
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: ½
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: frozen-spinach
    name_en: Frozen spinach
    name_ja: 冷凍ほうれん草
    quantity: 285
    unit: ' g'
  - id: ricotta-cheese
    name_en: Ricotta cheese
    name_ja: リコッタチーズ
    quantity: 470
    unit: ' g'
  - id: mozzarella
    name_en: Mozzarella
    name_ja: モッツァレラチーズ
    quantity: 900
    unit: ' g'
  - id: parmesan
    name_en: Parmesan
    name_ja: パルメザンチーズ
    quantity: 45
    unit: ' g'
yield:
  count: 8
steps:
  - step_id: preheat-oven
    en: "Preheat the oven to 175°C. Have aluminum foil ready to cover the baking dish."
    ja: "オーブンを175℃に予熱する。焼き型を覆うアルミホイルを用意する。"
  - step_id: soak-noodles
    ingredients: [lasagna-noodles]
    en: "Soak the lasagna noodles in hot water for 15 minutes. Rinse with cold water and drain."
    ja: "ラザニアシートを15分ほど熱湯につけ、冷水で洗って水気を切る。"
  - step_id: heat-oil
    ingredients: [olive-oil, onion, garlic, pasta-sauce, italian-seasoning]
    en: "Heat the olive oil in a frying pan. Finely chop the onion and garlic and sauté for 5 minutes. Add the pasta sauce and Italian seasoning and simmer for 5–10 minutes, until slightly thickened."
    ja: "フライパンにオリーブオイルを熱し、みじん切りにした玉ねぎとにんにくを5分ほど炒める。パスタソースとイタリアンシーズニングを加え、少し煮詰まるまで5〜10分煮る。"
  - step_id: thaw-spinach
    ingredients: [frozen-spinach, ricotta-cheese, mozzarella, parmesan, egg, salt]
    en: "Thaw the spinach and squeeze out the excess water. Mix with the ricotta, mozzarella, Parmesan, egg, and salt."
    ja: "ほうれん草を解凍して水気をしぼり、リコッタ、モッツァレラ、パルメザン、卵、塩と混ぜる。"
  - step_id: spread
    ingredients: [pasta-sauce]
    en: "Spread one-quarter of the sauce in the baking dish."
    ja: "焼き型にソースの¼量を入れる。"
  - step_id: arrange-sheets
    ingredients: [lasagna-noodles]
    en: "Arrange 3 lasagna sheets over the sauce. Spread a layer of the cheese mixture on top, then add another layer of sauce. Repeat with the remaining noodles, cheese mixture, and sauce."
    ja: "ラザニアシートを3枚置き、その上にチーズの混合物、さらにソースを重ねる。残りのラザニアシート、チーズの混合物、ソースも同様に重ねる。"
  - step_id: bake
    en: "Cover with foil and bake for 45 minutes. Remove the foil and bake for another 15–20 minutes, until the cheese and pasta are tender."
    ja: "アルミホイルで覆い、45分焼く。ホイルを外し、チーズとパスタがやわらかくなるまで、さらに15〜20分焼く。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">Spinach Lasagna</h1>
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
  <h1 class="title-recipe">ほうれん草のラザニア</h1>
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
