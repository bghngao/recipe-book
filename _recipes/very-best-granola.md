---
layout: default
added: "2026-10-18"
title: The Very Best Granola
title_en: The Very Best Granola
title_ja: とびきりおいしいグラノーラ
genre: dessert
genre_en: Dessert
genre_ja: デザート
order: 10
ingredients:
  - id: old-fashioned-rolled-oats
    name_en: Old-fashioned rolled oats
    name_ja: ロールドオーツ
    quantity: 300
    unit: ' g'
  - id: raw-nuts-and-or-seeds
    name_en: Raw nuts and/or seeds
    name_ja: 生のナッツ・種子
    quantity: 225
    unit: ' g'
  - id: fine-grain-sea-salt
    name_en: Fine-grain sea salt
    name_ja: 粒の細かい海塩
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: ground-cinnamon
    name_en: Ground cinnamon
    name_ja: シナモンパウダー
    quantity: ½
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: coconut-oil-or-olive-oil
    swap_en: "Use the same amount of neutral canola oil for a milder flavor."
    swap_ja: "同量の菜種油に替えると、あっさりした風味になります。"
    name_en: Coconut oil or olive oil
    name_ja: ココナッツオイルまたはオリーブオイル
    quantity: 60
    unit: ' ml'
  - id: maple-syrup-or-honey
    swap_en: "Use the same amount of agave syrup. Check early for browning."
    swap_ja: "同量のアガベシロップでも代用できます。焼き色を早めに確認してください。"
    name_en: Maple syrup or honey
    name_ja: メープルシロップまたははちみつ
    quantity: 120
    unit: ' ml'
  - id: vanilla-extract
    name_en: Vanilla extract
    name_ja: バニラエクストラクト
    quantity: 1
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: dried-fruit
    name_en: Dried fruit (optional)
    name_ja: ドライフルーツ（お好みで）
    amount_en: To taste
    amount_ja: 適量
  - id: chocolate-chips
    name_en: Chocolate chips (optional)
    name_ja: チョコチップ（お好みで）
    amount_en: To taste
    amount_ja: 適量
  - id: coconut-flakes
    name_en: Coconut flakes (optional)
    name_ja: ココナッツフレーク（お好みで）
    amount_en: To taste
    amount_ja: 適量
yield:
  count: 16
steps:
  - step_id: preheat-oven
    en: "Preheat the oven to 170°C."
    ja: "オーブンを170℃に予熱する。"
  - step_id: mix
    ingredients: [old-fashioned-rolled-oats, raw-nuts-and-or-seeds, fine-grain-sea-salt, ground-cinnamon, coconut-oil-or-olive-oil, maple-syrup-or-honey, vanilla-extract]
    en: "In a bowl, mix the oats, nuts and/or seeds, salt, and cinnamon. Add the oil, maple syrup or honey, and vanilla extract, then mix well."
    ja: "ボウルにオーツ、ナッツ・種子、塩、シナモンを入れる。オイル、メープルシロップまたははちみつ、バニラエクストラクトを加え、よく混ぜる。"
  - step_id: bake
    en: "Spread the mixture on a baking sheet and bake at 170°C for 21–24 minutes."
    ja: "天板に広げ、170℃のオーブンで21〜24分焼く。"
  - step_id: cool
    ingredients: [dried-fruit, chocolate-chips, coconut-flakes]
    en: "Let cool for at least 45 minutes. Add any optional dried fruit, chocolate chips, or coconut flakes as desired."
    ja: "45分以上冷ます。お好みでドライフルーツ、チョコチップ、ココナッツフレークを加える。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">The Very Best Granola</h1>
  {% include recipe-photos.html lang="en" %}

  <div class="container">
    <p>{% include quantity.html value=page.yield.count %} servings</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>

    {% include ingredients.html lang="en" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    {% include steps.html lang="en" group="main" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Notes</h2>
    <p>Store at room temperature for 1–2 weeks or freeze for up to 3 months.</p>
  </div>
</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">とびきりおいしいグラノーラ</h1>
  {% include recipe-photos.html lang="ja" %}

  <div class="container">
    <p>{% include quantity.html value=page.yield.count %}人分</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">材料</h2>

    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    {% include steps.html lang="ja" group="main" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">メモ</h2>
    <p>常温で1〜2週間、冷凍で3か月保存できる。</p>
  </div>
</div>
