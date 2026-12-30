---
layout: default
title: Best Banana Bread
title_en: Best Banana Bread
title_ja: バナナブレッド
genre: dessert
genre_en: Dessert
genre_ja: デザート
order: 8
ingredients:
  - id: bananas
    name_en: Bananas
    name_ja: バナナ
    quantity: 3
    extra: 1
    amount_en: '{qty} small–medium, plus {extra} for topping'
    amount_ja: 小〜中{qty}本＋トッピング用{extra}本
  - id: unsalted-butter
    name_en: Unsalted butter
    name_ja: 無塩バター
    quantity: 80
    unit: ' g'
  - id: brown-sugar
    name_en: Brown sugar
    name_ja: ブラウンシュガー
    quantity: 80
    unit: ' g'
  - id: egg
    name_en: Egg (large)
    name_ja: 卵（Lサイズ）
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: cake-flour
    name_en: Cake flour
    name_ja: 薄力粉
    quantity: 200
    unit: ' g'
  - id: baking-soda
    name_en: Baking soda
    name_ja: 重曹
    quantity: 4
    unit: ' g'
  - id: salt
    name_en: Salt
    name_ja: 塩
    quantity: 2
    unit: ' g'
  - id: walnuts
    name_en: Walnuts
    name_ja: くるみ
    amount_en: To taste
    amount_ja: 適量
  - id: vanilla
    name_en: Vanilla
    name_ja: バニラ
    amount_en: To taste
    amount_ja: 適量
  - id: cinnamon
    name_en: Cinnamon
    name_ja: シナモン
    amount_en: To taste
    amount_ja: 適量
  - id: chocolate-chips
    name_en: Chocolate chips (optional)
    name_ja: チョコチップ（お好みで）
    amount_en: To taste
    amount_ja: 適量
yield:
  count: 1
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">Best Banana Bread</h1>
  {% include recipe-photos.html lang="en" %}

  <div class="container">
    <p><strong>Yield:</strong> {% include quantity.html value=page.yield.count %} <span data-singular="loaf" data-plural="loaves">loaf</span>, plus extra batter</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>

    {% include ingredients.html lang="en" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    <ol>
      <li>Preheat the oven to 180°C.</li>
      <li>Melt the butter in a bowl set over warm water. Mash the {% include quantity.html id="bananas" field="quantity" %} small–medium bananas and reserve the extra fruit for topping.</li>
      <li>Mix all ingredients together, adding chocolate chips if desired.</li>
      <li>Pour into a loaf pan, filling it about 70% full. Bake any extra batter separately. Add the reserved fruit on top.</li>
      <li>Bake at 180°C for about 50 minutes. Make a slit along the top partway through baking.</li>
    </ol>
  </div>

</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">バナナブレッド</h1>
  {% include recipe-photos.html lang="ja" %}

  <div class="container">
    <p><strong>分量：</strong> パウンド型{% include quantity.html value=page.yield.count %}本分＋余り</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">材料</h2>

    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    <ol>
      <li>オーブンを180℃に予熱する。</li>
      <li>バターを湯せんで溶かす。小〜中サイズのバナナ{% include quantity.html id="bananas" field="quantity" %}本をつぶし、残り{% include quantity.html id="bananas" field="extra" %}本はトッピング用に取っておく。</li>
      <li>すべての材料を混ぜ合わせる。チョコチップはお好みで加える。</li>
      <li>パウンド型の7分目まで生地を入れ、バナナをトッピングする。余った生地は別の容器で焼く。</li>
      <li>180℃で約50分焼く。焼いている途中で表面に切れ目を入れる。</li>
    </ol>
  </div>

</div>
