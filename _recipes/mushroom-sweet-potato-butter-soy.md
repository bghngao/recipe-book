---
layout: default
added: "2026-10-10"
title: Pan-Seared Mushrooms and Sweet Potato with Butter and Soy Sauce
title_en: Pan-Seared Mushrooms and Sweet Potato with Butter and Soy Sauce
title_ja: 焼ききのことさつま芋のバター醤油
genre: starters
genre_en: Starters
genre_ja: 前菜
order: 4
ingredients:
  - id: sweet-potato
    name_en: Sweet potato
    name_ja: さつま芋
    quantity: 1
    extra: 160
    amount_en: '{qty} ({extra}g)'
    amount_ja: '{qty}本（{extra}g）'
  - id: shimeji-mushrooms
    name_en: Shimeji mushrooms
    name_ja: しめじ
    quantity: 1
    unit_en: pack
    plural_en: packs
    amount_ja: '{qty}袋'
  - id: maitake-mushrooms
    name_en: Maitake mushrooms
    name_ja: 舞茸
    quantity: 1
    unit_en: pack
    plural_en: packs
    amount_ja: '{qty}袋'
  - id: vegetable-oil
    name_en: Vegetable oil
    name_ja: サラダ油
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: salt
    name_en: Salt
    name_ja: 塩
    amount_en: A pinch
    amount_ja: ひとつまみ
  - id: butter
    name_en: Butter
    name_ja: バター
    quantity: 10
    unit: g
  - id: mirin
    name_en: Mirin
    name_ja: みりん
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: sake
    name_en: Sake
    name_ja: 酒
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: soy-sauce
    name_en: Soy sauce
    name_ja: しょうゆ
    quantity: 1
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
  - id: water
    name_en: Water (for microwaving)
    name_ja: 水（電子レンジ加熱用）
    quantity: 2
    amount_en: '{qty} tbsp'
    amount_ja: 大さじ{qty}
yield:
  count: 2
steps:
  - step_id: wash-potato
    ingredients: [sweet-potato, water]
    en: "Wash the sweet potato well and cut into irregular chunks (rangiri). Soak in water to remove the astringency, then place in a microwave-safe container with [[water.quantity]] tbsp water. Cover loosely with plastic wrap and microwave at 600W for 3 minutes."
    ja: "さつま芋はよく洗い、乱切りにして水にさらしてアクを抜く。耐熱容器に水大さじ[[water.quantity]]と一緒に入れ、ラップをふんわりかけて600Wの電子レンジで3分加熱する。"
  - step_id: trim-mushrooms
    ingredients: [shimeji-mushrooms, maitake-mushrooms]
    en: "Trim the base from the shimeji mushrooms and separate into small clusters. Separate the maitake mushrooms into pieces as well."
    ja: "しめじは石づきを取り、小房に分ける。舞茸も分ける。"
  - step_id: fry
    ingredients: [vegetable-oil, sweet-potato, shimeji-mushrooms, maitake-mushrooms, salt, butter, mirin, sake, soy-sauce, water]
    en: "Heat the vegetable oil in a frying pan over medium heat. Add the shimeji and maitake mushrooms, sprinkle with the salt, and cook, allowing them to brown. Once the mushrooms soften, add the sweet potato, mirin, sake, soy sauce, and butter, then briefly stir-fry everything together."
    ja: "フライパンにサラダ油をひき、中火で熱する。しめじ、舞茸を入れて塩をふり、焼き付けるようにして火を通す。しんなりしてきたら、さつま芋、みりん、酒、しょうゆ、バターを加え、さっと炒め合わせる。"
---

<div class="lang" data-lang="en">
  <h1 class="title-recipe">🍄 Pan-Seared Mushrooms and Sweet Potato with Butter and Soy Sauce</h1>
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
  <h1 class="title-recipe">🍄 焼ききのことさつま芋のバター醤油</h1>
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
