---
layout: default
added: "2026-10-18"
title: Chinese Fish Cakes
title_en: Chinese Fish Cakes
title_ja: 中華風フィッシュケーキ
genre: main
genre_en: Main Dish
genre_ja: 主菜
order: 9
ingredients:
  - id: white-fish
    name_en: White fish
    name_ja: 白身魚
    group: fish
    quantity: 340
    unit: ' g'
  - id: raw-shrimp
    name_en: Raw shrimp, peeled
    name_ja: 生えび（殻をむいたもの）
    group: fish
    quantity: 140
    unit: ' g'
  - id: dried-scallops
    name_en: Dried scallops (干し貝柱)
    name_ja: 干し貝柱
    group: fish
    quantity: 28
    unit: ' g'
  - id: cilantro
    name_en: Cilantro (パクチー)
    name_ja: パクチー
    group: fish
    quantity: 14
    unit: ' g'
  - id: green-onions
    name_en: Green onions
    name_ja: 青ねぎ
    group: fish
    quantity: 3
    amount_en: '{qty}'
    amount_ja: '{qty}本'
  - id: egg
    name_en: Egg
    name_ja: 卵
    group: fish
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: sugar
    name_en: Sugar
    name_ja: 砂糖
    group: seasoning
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: salt
    name_en: Salt
    name_ja: 塩
    group: seasoning
    quantity: 2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: chicken-bouillon-powder
    name_en: Chicken bouillon powder
    name_ja: 鶏がらスープの素
    group: seasoning
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: white-pepper
    swap_en: "Finely ground black pepper works too. Start with a pinch and adjust to taste."
    swap_ja: "細びきの黒こしょうでも代用できます。少量からお好みで調整してください。"
    name_en: White pepper
    name_ja: 白こしょう
    group: seasoning
    quantity: ¼
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: cornstarch
    name_en: Cornstarch (コーンスターチ)
    name_ja: コーンスターチ
    group: seasoning
    quantity: 3
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: water
    name_en: Water
    name_ja: 水
    group: seasoning
    quantity: 4
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: sesame-oil
    name_en: Sesame oil
    name_ja: ごま油
    group: seasoning
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
steps:
  - step_id: prepare-scallops
    ingredients: [dried-scallops]
    en: "Prepare scallops: Soak dried scallops in warm water until softened, then finely chop."
    ja: "貝柱の下準備：干し貝柱をぬるま湯に浸してやわらかく戻し、細かく刻む。"
  - step_id: make-paste
    ingredients: [white-fish, raw-shrimp]
    en: "Make seafood paste: Pat fish and shrimp dry, then process separately until sticky."
    ja: "すり身を作る：白身魚とえびの水気を拭き取り、それぞれ別々にフードプロセッサーにかけ、粘りが出るまですりつぶす。"
  - step_id: combine
    ingredients: [dried-scallops, cilantro, green-onions]
    en: "Combine: Mix seafood paste, scallops, chopped cilantro, and green onions."
    ja: "混ぜ合わせる：魚とえびのすり身、貝柱、刻んだパクチーと青ねぎを混ぜる。"
  - step_id: season
    ingredients: [egg, sugar, salt, chicken-bouillon-powder, white-pepper, cornstarch, water, sesame-oil]
    en: "Season: Gradually add all seasonings, water, and beaten egg."
    ja: "味付け：調味料、水、溶き卵を少しずつ加える。"
  - step_id: develop-texture
    en: "Develop texture: Mix vigorously for 3–5 minutes until thick, sticky, and elastic."
    ja: "粘りを出す：生地がもったりとして粘りと弾力が出るまで、3〜5分しっかり混ぜる。"
  - step_id: shape
    en: "Shape: Form into balls using lightly oiled hands."
    ja: "成形：手に薄く油を塗り、生地を丸める。"
  - step_id: heat-oil
    en: "Pan-fry: Heat oil over medium heat. Add balls and flatten into patties."
    ja: "焼く：フライパンに油を入れて中火で熱し、丸めた生地を入れて平たく押さえる。"
  - step_id: fry
    en: "Cook: Fry approximately 5 minutes per side until golden brown and fully cooked (63°C internal temperature)."
    ja: "火を通す：片面約5分ずつ、きつね色になり中心まで火が通るまで焼く（中心温度63℃）。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🐟 Chinese Fish Cakes</h1>
  {% include recipe-photos.html lang="en" %}

  <div class="container">
    <h2 class="title-ingredient">Fish Cake Ingredients</h2>

    {% include ingredients.html lang="en" group="fish" %}
  </div>

  <div class="container">
    <h2 class="title-ingredient">Seasoning</h2>

    {% include ingredients.html lang="en" group="seasoning" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    {% include steps.html lang="en" group="main" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Note</h2>
    <p>Recommended White Fish: Sea bream (真鯛; spring), sea bass (スズキ; summer), flounder (カレイ; autumn), cod (真鱈; winter), or Alaska pollock (スケトウダラ; winter)</p>
  </div>
</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🐟 中華風フィッシュケーキ</h1>
  {% include recipe-photos.html lang="ja" %}

  <div class="container">
    <h2 class="title-ingredient">フィッシュケーキの材料</h2>

    {% include ingredients.html lang="ja" group="fish" %}
  </div>

  <div class="container">
    <h2 class="title-ingredient">調味料</h2>

    {% include ingredients.html lang="ja" group="seasoning" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">メモ</h2>
    <p>おすすめの白身魚：真鯛（春）、スズキ（夏）、カレイ（秋）、真鱈（冬）、スケトウダラ（冬）</p>
  </div>
</div>
