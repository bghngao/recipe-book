---
layout: default
added: "2026-05-12"
title: Vietnamese Steamed Egg Meatloaf
title_en: Vietnamese Steamed Egg Meatloaf
title_ja: ベトナム風蒸し卵ミートローフ
alternate_name: Chả Trứng Hấp
genre: main
genre_en: Main Dish
genre_ja: 主菜
order: 3
ingredients:
  - id: ground-pork-or-chicken
    name_en: Ground pork or chicken
    name_ja: 豚ひき肉または鶏ひき肉
    quantity: 200
    unit: g
  - id: dried-woodear-mushroom
    name_en: Dried woodear mushroom
    name_ja: 乾燥きくらげ
    quantity: 5
    unit: g
  - id: dried-shiitake-mushroom
    name_en: Dried shiitake mushroom (donggu mushroom)
    name_ja: 干ししいたけ（冬菇）
    quantity: 5
    unit: g
  - id: mung-bean-noodle
    name_en: Mung bean noodle
    name_ja: 緑豆春雨
    quantity: 25
    unit: g
  - id: eggs
    name_en: Eggs
    name_ja: 卵
    quantity: 3
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: egg-yolks
    name_en: Egg yolks, for brushing on top
    name_ja: 卵黄（表面に塗る用）
    quantity: 1
    extra: 2
    amount_en: '{qty}-{extra}'
    amount_ja: '{qty}〜{extra}個分'
  - id: small-onion
    name_en: Small onion, diced
    name_ja: 小玉ねぎ（みじん切り）
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: garlic
    name_en: Garlic, minced
    name_ja: にんにく（みじん切り）
    quantity: 1
    unit_en: clove
    plural_en: cloves
    amount_ja: '{qty}片'
  - id: white-pepper
    swap_en: "Finely ground black pepper works too. Start with a pinch and adjust to taste."
    swap_ja: "細びきの黒こしょうでも代用できます。少量からお好みで調整してください。"
    name_en: White pepper
    name_ja: 白こしょう
    quantity: 2.5
    unit: mL
  - id: fish-sauce
    name_en: Fish sauce
    name_ja: ナンプラー
    quantity: 22.5
    unit: mL
  - id: soy-sauce
    name_en: Soy sauce
    name_ja: 醤油
    quantity: 7.5
    unit: mL
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: 9
    unit: g
  - id: sugar
    name_en: Sugar
    name_ja: 砂糖
    quantity: 6
    unit: g
  - id: cooking-oil
    name_en: Cooking oil
    name_ja: 油
    amount_en: as needed
    amount_ja: 適量
aliases_en:
  - Ground chicken
steps:
  - step_id: rehydrate-mushrooms
    ingredients: [dried-woodear-mushroom, dried-shiitake-mushroom, mung-bean-noodle]
    en: "Rehydrate the dried mushrooms and mung bean noodle."
    ja: "乾燥きのこと緑豆春雨を水で戻す。"
  - step_id: slice-mushrooms
    ingredients: [dried-woodear-mushroom, dried-shiitake-mushroom]
    en: "Thinly slice the woodear mushroom, and mince the shiitake mushroom."
    ja: "きくらげは細切りにし、干ししいたけはみじん切りにする。"
  - step_id: coat-dish
    ingredients: [cooking-oil]
    en: "Coat a steaming dish with cooking oil."
    ja: "蒸し皿に油を薄く塗る。"
  - step_id: dish-depth
    en: "Note: Shallower dishes will cook faster."
    ja: "メモ：浅い皿を使うと火が通りやすい。"
  - step_id: mix
    ingredients: [ground-pork-or-chicken, dried-woodear-mushroom, dried-shiitake-mushroom, mung-bean-noodle, eggs, small-onion, garlic, white-pepper, fish-sauce, soy-sauce, salt, sugar]
    en: "Mix together all ingredients except the egg yolks in a large bowl."
    ja: "卵黄以外の材料を大きなボウルでよく混ぜる。"
  - step_id: fill-dish
    en: "Pour the mixture into the steaming dish."
    ja: "混ぜた具材を蒸し皿に流し入れる。"
  - step_id: steam
    en: "Steam on high heat for 20 minutes."
    ja: "強火で20分蒸す。"
  - step_id: brush-top
    ingredients: [egg-yolks]
    en: "Brush the top with egg yolk and steam for another 5 minutes, or until the yolk is set."
    ja: "表面に卵黄を塗り、卵黄が固まるまでさらに5分蒸す。"
  - step_id: turn-off-heat
    en: "Turn off the heat and allow to cool in the steamer for about 10 minutes."
    ja: "火を止め、蒸し器の中で約10分冷ます。"
  - step_id: serve
    en: "Serve."
    ja: "盛り付けて食べる。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍖 Vietnamese Steamed Egg Meatloaf (Chả Trứng Hấp)</h1>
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
  <h1 class="title-recipe">🍖 ベトナム風蒸し卵ミートローフ（Chả Trứng Hấp）</h1>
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
