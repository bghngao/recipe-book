---
layout: default
title: Creamy Biscoff Honey Ice Cream
title_en: Creamy Biscoff Honey Ice Cream
title_ja: クリーミーなビスコフはちみつアイスクリーム
genre: dessert
genre_en: Desserts
genre_ja: デザート
order: 7
ingredients:
  - id: mascarpone-cheese
    name_en: Mascarpone cheese
    name_ja: マスカルポーネ
    quantity: 100
    unit: g
  - id: heavy-whipping-cream
    name_en: Heavy whipping cream (40–45% fat)
    name_ja: 生クリーム（乳脂肪分40〜45%）
    quantity: 200
    unit: mL
  - id: white-cloudy-honey
    name_en: White/cloudy honey
    name_ja: 白濁はちみつ
    quantity: 20
    unit: g
  - id: biscoff-cookies
    name_en: Biscoff cookies
    name_ja: ビスコフクッキー
    quantity: 8
    extra: 60
    amount_en: '{qty} cookies (about {extra}g)'
    amount_ja: '{qty}枚（約{extra}g）'
  - id: vanilla-extract
    name_en: Vanilla extract (optional)
    name_ja: バニラエクストラクト（お好みで）
    quantity: 1/2
    amount_en: '{qty} tsp'
    amount_ja: 小さじ{qty}
  - id: salt
    name_en: Salt
    name_ja: 塩
    amount_en: A small pinch
    amount_ja: 少々
yield:
  servings: 3
  max_servings: 4
  volume_ml: 450
  max_volume_ml: 500
cookies_crushed: 3
cookies_broken: 5
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍨 Creamy Biscoff Honey Ice Cream</h1>
  {% include recipe-photos.html lang="en" %}
  <div class="container">
    <p><strong>Yield:</strong> Serves {% include quantity.html value=page.yield.servings %}–{% include quantity.html value=page.yield.max_servings %}<br><strong>Prep:</strong> 15 minutes<br><strong>Freezing:</strong> 6–8 hours<br><strong>Estimated volume:</strong> Approximately {% include quantity.html value=page.yield.volume_ml %}–{% include quantity.html value=page.yield.max_volume_ml %}mL, depending on whipping volume.</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">Ingredients</h2>
    {% include ingredients.html lang="en" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">Instructions</h2>
    <ol>
      <li>Finely crush {% include quantity.html value=page.cookies_crushed %} cookies into powder. Break the remaining {% include quantity.html value=page.cookies_broken %} cookies into small chunks.</li>
      <li>Mix {% include quantity.html id="mascarpone-cheese" field="quantity" %}g mascarpone, {% include quantity.html id="white-cloudy-honey" field="quantity" %}g honey, the optional vanilla, salt, and the {% include quantity.html value=page.cookies_crushed %} finely crushed cookies in a bowl until smooth. If the honey is crystallized, gently warm it first and allow it to cool.</li>
      <li>In a separate cold bowl, whip {% include quantity.html id="heavy-whipping-cream" field="quantity" %}mL heavy cream until soft-to-medium peaks form. The cream should hold its shape but remain smooth, not stiff or grainy.</li>
      <li>Fold one-third of the whipped cream into the mascarpone mixture to lighten it. Gently fold in the remaining cream, followed by the {% include quantity.html value=page.cookies_broken %} cookies broken into chunks. Avoid vigorous mixing to preserve the air.</li>
      <li>Transfer to a shallow, freezer-safe airtight container. Press food-safe wrap against the surface, cover, and freeze for 6–8 hours or until firm.</li>
      <li>Remove from the freezer and let soften for approximately 10–15 minutes before scooping.</li>
    </ol>
  </div>

</div>

<div class="lang" data-lang="ja">
  <h1 class="title-recipe">🍨 クリーミーなビスコフはちみつアイスクリーム</h1>
  {% include recipe-photos.html lang="ja" %}
  <div class="container">
    <p><strong>分量：</strong>{% include quantity.html value=page.yield.servings %}〜{% include quantity.html value=page.yield.max_servings %}人分<br><strong>準備時間：</strong>15分<br><strong>冷凍時間：</strong>6〜8時間<br><strong>出来上がり量の目安：</strong>約{% include quantity.html value=page.yield.volume_ml %}〜{% include quantity.html value=page.yield.max_volume_ml %}mL（泡立て具合によって変わります）。</p>
  </div>

  <div class="container">
    <h2 class="title-ingredient">材料</h2>
    {% include ingredients.html lang="ja" %}
  </div>

  <div class="container">
    <h2 class="title-instruction">作り方</h2>
    <ol>
      <li>クッキー{% include quantity.html value=page.cookies_crushed %}枚を細かく砕いて粉状にする。残りの{% include quantity.html value=page.cookies_broken %}枚は小さなかけらに割る。</li>
      <li>ボウルにマスカルポーネ{% include quantity.html id="mascarpone-cheese" field="quantity" %}g、はちみつ{% include quantity.html id="white-cloudy-honey" field="quantity" %}g、お好みでバニラ、塩、粉状にしたクッキー{% include quantity.html value=page.cookies_crushed %}枚分を入れ、なめらかになるまで混ぜる。はちみつが結晶化している場合は、軽く温めてから冷まして使う。</li>
      <li>別の冷たいボウルで生クリーム{% include quantity.html id="heavy-whipping-cream" field="quantity" %}mLを、柔らかい〜ややしっかりした角が立つまで泡立てる。形を保ちながらもなめらかな状態にし、固くなったり粒状になったりするまで泡立てない。</li>
      <li>泡立てた生クリームの1/3をマスカルポーネの生地に加え、折り込むように混ぜて軽くする。残りの生クリームを優しく混ぜ、続いて小さく割ったクッキー{% include quantity.html value=page.cookies_broken %}枚分を加える。空気をつぶさないよう、強く混ぜすぎない。</li>
      <li>浅い冷凍用の密閉容器に移す。食品用ラップを表面に密着させてふたをし、6〜8時間、または固まるまで冷凍する。</li>
      <li>冷凍庫から出して約10〜15分置き、少し柔らかくしてからすくう。</li>
    </ol>
  </div>

</div>
