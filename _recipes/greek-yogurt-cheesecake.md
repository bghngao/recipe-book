---
layout: default
title: Greek Yogurt Cheesecake
title_en: Greek Yogurt Cheesecake
title_ja: ギリシャヨーグルトチーズケーキ
genre: dessert
order: 2
ingredients:
  - id: graham-cracker-crumbs
    name_en: Graham cracker crumbs
    name_ja: グラハムクラッカーの粉
    group: crust
    quantity: 32
    unit: g
  - id: unsalted-butter
    name_en: Unsalted butter, melted
    name_ja: 無塩バター（溶かす）
    group: crust
    quantity: 18
    unit: g
  - id: granulated-sugar
    name_en: Granulated sugar
    name_ja: グラニュー糖
    group: crust
    quantity: 3
    unit: g
  - id: greek-yogurt
    name_en: Greek yogurt
    name_ja: ギリシャヨーグルト
    group: filling
    quantity: 200
    unit: g
  - id: cream-cheese
    name_en: Cream cheese
    name_ja: クリームチーズ
    group: filling
    quantity: 225
    unit: g
  - id: granulated-sugar-filling
    name_en: Granulated sugar
    name_ja: グラニュー糖
    group: filling
    quantity: 34
    unit: g
  - id: medium-large-egg
    name_en: Medium-large egg
    name_ja: 卵（中〜大）
    group: filling
    quantity: 1
    amount_en: '{qty}'
    amount_ja: '{qty}個'
  - id: vanilla-extract
    name_en: Vanilla extract
    name_ja: バニラエッセンス
    group: filling
    quantity: 1.25
    unit: mL
  - id: lime-or-lemon-juice
    name_en: Lime or lemon juice
    name_ja: ライム果汁またはレモン果汁
    group: filling
    quantity: 2.5
    unit: mL
aliases_en:
  - Lime juice
yield:
  count: 4
---

<!-- ===================== -->
<!-- English -->
<!-- ===================== -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍰 Greek Yogurt Cheesecake</h1>
  {% include recipe-photos.html lang="en" %}

  <!-- Ingredients -->
  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>
    <h3>Crust</h3>
    {% include ingredients.html lang="en" group="crust" %}

    <h3>Cheesecake Filling</h3>
    {% include ingredients.html lang="en" group="filling" %}
  </div>

  <!-- Instructions -->
  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    <ol>
      <li>Bring all ingredients to room temperature.</li>
      <li>Preheat the oven to 180°C.</li>
      <li>Combine graham cracker crumbs, melted butter, and sugar.</li>
      <li>Press evenly into cheesecake molds.</li>
      <li>Bake for 10 minutes and remove from oven.</li>
      <li>Reduce the oven temperature to 160°C.</li>
      <li>Cream the cream cheese with a hand mixer until smooth, about 2 minutes.</li>
      <li>Add sugar, Greek yogurt, vanilla, and lime or lemon juice. Mix until smooth.</li>
      <li>Add the egg slowly on low speed. Do not overmix.</li>
      <li>Pour the mixture into the baked graham cracker crusts.</li>
      <li>Place the molds into a baking pan with 2cm of hot water.</li>
      <li>Bake for 45-55 minutes or until the middle has set.</li>
      <li>Turn off the oven, crack the door, and allow to cool for 1 hour.</li>
      <li>Transfer to the refrigerator and chill for 8 hours.</li>
      <li>Optional: Add desired toppings such as berry compote.</li>
    </ol>
  </div>
</div>

<!-- ===================== -->
<!-- Japanese -->
<!-- ===================== -->
<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🍰 ギリシャヨーグルトチーズケーキ</h1>
  {% include recipe-photos.html lang="ja" %}

  <!-- 材料 -->
  <div class="container">
    <h2 class="title-ingredient">材料</h2>
    <p>{% include quantity.html value=page.yield.count %}個分</p>

    <h3>クラスト</h3>
    {% include ingredients.html lang="ja" group="crust" %}

    <h3>チーズケーキフィリング</h3>
    {% include ingredients.html lang="ja" group="filling" %}
  </div>

  <!-- 作り方 -->
  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    <ol>
      <li>すべての材料を室温に戻しておく。</li>
      <li>オーブンを180℃に予熱する。</li>
      <li>グラハムクラッカーの粉、溶かしバター、グラニュー糖を混ぜる。</li>
      <li>チーズケーキ型に均等に押し固める。</li>
      <li>10分焼き、オーブンから取り出す。</li>
      <li>オーブンの温度を160℃に下げる。</li>
      <li>クリームチーズをハンドミキサーでなめらかになるまで約2分混ぜる。</li>
      <li>グラニュー糖、ギリシャヨーグルト、バニラ、ライム果汁またはレモン果汁を加え、なめらかになるまで混ぜる。</li>
      <li>卵を低速で少しずつ加える。混ぜすぎない。</li>
      <li>焼いたクラストに生地を流し入れる。</li>
      <li>型を天板に置き、2cmほどの熱湯を注ぐ。</li>
      <li>中心が固まるまで45〜55分焼く。</li>
      <li>オーブンの電源を切り、扉を少し開けたまま1時間冷ます。</li>
      <li>冷蔵庫に移し、8時間冷やす。</li>
      <li>お好みでベリーコンポートなどを添える。</li>
    </ol>
  </div>
</div>
