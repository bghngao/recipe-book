---
layout: default
title: Home
---

<!-- ================= ENGLISH ================= -->
<div class="lang" data-lang="en">
  <h1 class="title-recipe visually-hidden">Recipe Book</h1>
  <div class="submission-actions">
    <button type="button" data-submit-recipe="new-recipe" aria-haspopup="dialog" hidden>{% include icon.html name="add" %} Add recipe</button>
  </div>

  <div class="library" hidden></div>

  {% for entry in site.data.genres %}
    {% assign genre = entry[0] %}
    {% assign recipes = site.recipes | where: "genre", genre | sort: "order" %}
    {% if recipes.size > 0 %}
      <details class="container" data-genre="{{ genre }}">
        <summary class="title-ingredient">
          {% include icon.html name=genre %} {{ entry[1].en | escape }}
        </summary>

        <ul>
          {% for recipe in recipes %}
            <li>
              <a href="{{ recipe.url | relative_url }}">
                {{ recipe.title_en | default: recipe.title }}
              </a>
            </li>
          {% endfor %}
        </ul>
      </details>
    {% endif %}
  {% endfor %}
</div>

<!-- ================= JAPANESE ================= -->
<div class="lang" data-lang="ja">
  <h1 class="title-recipe visually-hidden">料理本</h1>
  <div class="submission-actions">
    <button type="button" data-submit-recipe="new-recipe" aria-haspopup="dialog" hidden>{% include icon.html name="add" %} レシピを追加</button>
  </div>

  <div class="library" hidden></div>

  {% for entry in site.data.genres %}
    {% assign genre = entry[0] %}
    {% assign recipes = site.recipes | where: "genre", genre | sort: "order" %}
    {% if recipes.size > 0 %}
      <details class="container" data-genre="{{ genre }}">
        <summary class="title-ingredient">
          {% include icon.html name=genre %} {{ entry[1].ja | escape }}
        </summary>

        <ul>
          {% for recipe in recipes %}
            <li>
              <a href="{{ recipe.url | relative_url }}">
                {{ recipe.title_ja | default: recipe.title }}
              </a>
            </li>
          {% endfor %}
        </ul>
      </details>
    {% endif %}
  {% endfor %}
</div>
