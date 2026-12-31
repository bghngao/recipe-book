---
layout: default
added: "2026-09-23"
title: Pound Cake (Sara Lee Copycat)
title_en: Pound Cake (Sara Lee Copycat)
title_ja: パウンドケーキ（サラ・リー風）
genre: dessert
order: 3
ingredients:
  - id: salted-butter
    name_en: Salted butter
    name_ja: 有塩バター
    quantity: 140
    unit: g
  - id: neutral-vegetable-oil
    name_en: Neutral vegetable oil
    name_ja: クセのない植物油
    quantity: 10
    unit: g
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    quantity: 120
    unit: g
  - id: brown-sugar
    name_en: Brown sugar
    name_ja: ブラウンシュガー
    quantity: 50
    unit: g
  - id: eggs
    name_en: Eggs
    name_ja: 卵
    quantity: 150
    unit: g
    extra: 3
    amount_en: '{qty}g (about {extra} large)'
    amount_ja: '{qty}g（大約{extra}個）'
  - id: cake-flour
    name_en: Cake flour
    name_ja: 薄力粉
    quantity: 150
    unit: g
  - id: potato-starch
    name_en: Potato starch
    name_ja: 片栗粉
    quantity: 15
    unit: g
  - id: baking-powder
    name_en: Baking powder
    name_ja: ベーキングパウダー
    quantity: 2
    unit: g
  - id: whole-milk
    name_en: Whole milk
    name_ja: 牛乳
    quantity: 50
    unit: mL
  - id: vanilla-extract
    name_en: Vanilla extract
    name_ja: バニラエッセンス
    quantity: 1.5
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
steps:
  - step_id: room-temperature
    en: "Bring all ingredients to room temperature. The butter should be soft, but not melted or greasy."
    ja: "すべての材料を室温に戻す。バターは溶けたり油が浮いたりしない程度に、やわらかくしておく。"
  - step_id: preheat-oven
    en: "Preheat the oven to 160°C. Line a loaf pan with parchment paper."
    ja: "オーブンを160℃に予熱する。パウンド型にクッキングシートを敷く。"
  - step_id: sift
    ingredients: [cake-flour, potato-starch, baking-powder]
    en: "Combine and sift the cake flour, potato starch, and baking powder."
    ja: "薄力粉、片栗粉、ベーキングパウダーを合わせてふるう。"
  - step_id: cream-butter
    ingredients: [salted-butter]
    en: "Cream the butter for 1 minute."
    ja: "バターを1分間クリーム状になるまで混ぜる。"
  - step_id: add-sugar
    ingredients: [granulated-sugar, brown-sugar]
    en: "Gradually add the granulated sugar and brown sugar while beating for 4–5 minutes. The mixture should become lighter and fluffier and increase in volume."
    ja: "グラニュー糖とブラウンシュガーを少しずつ加えながら、4〜5分泡立てる。色が明るくなり、ふんわりとして、かさが増すまで混ぜる。"
  - step_id: mix
    ingredients: [neutral-vegetable-oil]
    en: "Slowly mix in the vegetable oil."
    ja: "植物油を少しずつ加えて混ぜる。"
  - step_id: crack-eggs
    ingredients: [eggs]
    en: "Crack the eggs into a separate bowl and beat lightly. They should weigh about [[eggs.quantity]]g. Gradually add the eggs to the butter mixture in 5–6 additions."
    ja: "別のボウルに卵を割り入れ、軽く溶きほぐす。重さは約[[eggs.quantity]]gを目安にする。卵を5〜6回に分けてバター生地に少しずつ加える。"
  - step_id: add-milk
    ingredients: [whole-milk, vanilla-extract]
    en: "Mix in the milk and vanilla extract."
    ja: "牛乳とバニラエッセンスを加えて混ぜる。"
  - step_id: fold-dry
    en: "Add the sifted dry ingredients and mix just until combined. Do not overmix."
    ja: "ふるった粉類を加え、粉気がなくなるまで混ぜる。混ぜすぎないようにする。"
  - step_id: fill-pan
    en: "Pour the batter into the lined loaf pan and smooth the top with a spatula. Tap the pan on the counter 2–3 times to remove air pockets."
    ja: "生地をパウンド型に流し入れ、へらで表面を平らにならす。型を台に2〜3回軽く打ちつけて空気を抜く。"
  - step_id: bake
    en: "Bake at 160°C for 55–65 minutes."
    ja: "160℃で55〜65分焼く。"
  - step_id: remove-from-oven
    en: "Remove from the oven and cool for 15 minutes."
    ja: "オーブンから取り出し、15分冷ます。"
  - step_id: finish
    en: "While the cake is still slightly warm, wrap it tightly in plastic wrap. This traps moisture and gives the pound cake a dense, moist texture."
    ja: "ケーキがまだ少し温かいうちにラップでぴったりと包む。水分を閉じ込めることで、パウンドケーキらしい密度のあるしっとりした食感になる。"
  - step_id: rest
    en: "Rest overnight before serving. For an even better texture, freeze it overnight."
    ja: "一晩寝かせてから食べる。さらにおいしく仕上げるには、一晩冷凍する。"
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍰 Pound Cake (Sara Lee Copycat)</h1>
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
  <h1 class="title-recipe">🍰 パウンドケーキ（サラ・リー風）</h1>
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
