---
layout: default
added: "2026-10-09"
title: Tofu with Mushroom Ankake
title_en: Tofu with Mushroom Ankake
title_ja: 豆腐のきのこあんかけ
genre: main
genre_en: Main Dish
genre_ja: 主菜
order: 4
ingredients:
  - id: tofu
    name_en: Tofu
    name_ja: 豆腐
    quantity: 150
    unit: g
  - id: shimeji-mushrooms
    name_en: Shimeji mushrooms
    name_ja: しめじ
    quantity: 1/2
    unit_en: pack
    plural_en: packs
    amount_ja: '{qty}パック'
  - id: straight
    name_en: Straight (ready-to-use) mentsuyu
    name_ja: 麺つゆ（ストレート）
    quantity: 80
    unit: mL
  - id: sesame-oil
    name_en: Sesame oil
    name_ja: ごま油
    amount_en: As needed
    amount_ja: 適量
  - id: potato-starch
    name_en: Potato starch
    name_ja: 片栗粉
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: water
    name_en: Water (for the starch slurry)
    name_ja: 水（水溶き片栗粉用）
    quantity: 2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: ginger-paste
    name_en: Ginger paste (from a tube)
    name_ja: しょうがチューブ
    amount_en: A little
    amount_ja: 少し
yield:
  count: 1
  max_count: 2
steps:
  - step_id: fry-mushrooms
    ingredients: [shimeji-mushrooms, sesame-oil]
    en: "Stir-fry the shimeji mushrooms in sesame oil."
    ja: "ごま油でしめじを炒める。"
  - step_id: add-mentsuyu
    ingredients: [straight, ginger-paste]
    en: "Add the mentsuyu and ginger paste, then stir to combine."
    ja: "麺つゆとしょうがチューブを入れ、混ぜる。"
  - step_id: thicken
    ingredients: [potato-starch, water]
    en: "Mix the potato starch with the water to make a slurry. Reduce the heat to low before adding it, stir until the sauce thickens, then turn off the heat."
    ja: "片栗粉を水で溶く。弱火にしてから水溶き片栗粉を入れ、混ぜてとろみがついたら火を消す。"
  - step_id: cover-tofu
    ingredients: [tofu]
    en: "Cover the tofu with plastic wrap and microwave at 600W for 1 minute. Pour the mushroom sauce over the tofu and serve."
    ja: "豆腐にラップをして600Wの電子レンジで1分加熱する。きのこあんをかけて完成。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍄 Tofu with Mushroom Ankake</h1>
  {% include recipe-photos.html lang="en" %}
  <div class="container">
    <p><strong>Yield:</strong> Serves {% include quantity.html value=page.yield.count %}–{% include quantity.html value=page.yield.max_count %}</p>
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
  <h1 class="title-recipe">🍄 豆腐のきのこあんかけ</h1>
  {% include recipe-photos.html lang="ja" %}
  <div class="container">
    <p><strong>分量：</strong>{% include quantity.html value=page.yield.count %}〜{% include quantity.html value=page.yield.max_count %}人分</p>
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
