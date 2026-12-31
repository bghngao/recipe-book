---
layout: default
added: "2026-11-13"
title: Rich Black Sesame Panna Cotta
title_en: Rich Black Sesame Panna Cotta
title_ja: 濃厚黒胡麻パンナコッタ
genre: dessert
genre_en: Dessert
genre_ja: デザート
order: 12
photos:
  - file: finished-full.webp
    display: finished-display.webp
    thumb: finished-thumb.webp
    alt_en: Nine cups of black sesame panna cotta on a wooden table beside a spoon and folded napkin
    alt_ja: 木のテーブルに並んだ9個の黒胡麻パンナコッタと、折りたたんだナプキンの上のスプーン
ingredients:
  - id: heavy-cream
    name_en: Heavy cream (35% fat)
    name_ja: 生クリーム（乳脂肪分35%）
    quantity: 200
    unit: mL
  - id: whole-milk
    name_en: Whole milk
    name_ja: 牛乳
    quantity: 80
    unit: mL
  - id: roasted-ground-black-sesame
    name_en: Roasted ground black sesame
    name_ja: 黒すりごま（焙煎）
    quantity: 25
    unit: g
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    quantity: 32
    unit: g
  - id: zelice-powdered-gelatin
    name_en: Zelice powdered gelatin
    name_ja: 粉ゼラチン（ゼライス）
    quantity: 5
    unit: g
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: 0.25
    unit: g
yield:
  cups: 3
  ramekins: 4
steps:
  - step_id: combine-cream
    ingredients: [heavy-cream, whole-milk, granulated-sugar, salt]
    en: "Combine the cream, milk, sugar, and salt in a small saucepan."
    ja: "小鍋に生クリーム、牛乳、グラニュー糖、塩を入れる。"
  - step_id: heat-mixture
    en: "Heat over medium-low heat, stirring gently until the sugar dissolves and the mixture reaches about 80°C. Do not boil."
    ja: "弱めの中火にかけ、やさしく混ぜながらグラニュー糖を溶かし、沸騰させずに約80°Cまで温める。"
  - step_id: remove-from-heat
    ingredients: [zelice-powdered-gelatin]
    en: "Remove from the heat. Gradually sprinkle in the gelatin, stirring until completely dissolved. Zelice needs no blooming."
    ja: "火から下ろし、粉ゼラチンを少しずつ振り入れ、完全に溶けるまで混ぜる。ゼライスは水でふやかす必要はない。"
  - step_id: stir-sesame
    ingredients: [roasted-ground-black-sesame]
    en: "Stir in the ground black sesame gently for 30–60 seconds. Do not blend or strain."
    ja: "黒すりごまを加え、30〜60秒ほどやさしく混ぜる。ミキサーにかけたり、こしたりしない。"
  - step_id: fill-cups
    en: "Let the mixture cool to 35–40°C. Stir briefly, then divide evenly among [[page.yield.cups]] 110mL cups or [[page.yield.ramekins]] smaller ramekins."
    ja: "35〜40°Cまで冷まし、軽く混ぜてから、110mLのカップ[[page.yield.cups]]個または小さめの器[[page.yield.ramekins]]個に均等に注ぐ。"
  - step_id: rest-cups
    en: "Leave the cups undisturbed for 5–10 minutes so the sesame can settle into a dark layer at the bottom."
    ja: "黒ごまが底に沈んで層になるように、カップを動かさずに5〜10分置く。"
  - step_id: chill
    en: "Chill for 4–6 hours or overnight without disturbing the cups. Serve chilled directly from the cups."
    ja: "カップを揺らさないように冷蔵庫に移し、4〜6時間、できれば一晩冷やし固める。冷たいままカップごと食卓に出す。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">Rich Black Sesame Panna Cotta</h1>
  {% include recipe-photos.html lang="en" %}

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
  <h1 class="title-recipe">濃厚黒胡麻パンナコッタ</h1>
  {% include recipe-photos.html lang="ja" %}

  <div class="container">
    <h2 class="title-ingredient">材料</h2>
    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>
</div>
