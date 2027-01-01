---
layout: default
title: Home
---

{% assign languages = "en,ja" | split: "," %}
{% for lang in languages %}
{% assign title_key = "title_" | append: lang %}
<div class="lang" data-lang="{{ lang }}">
  <h1 class="title-recipe visually-hidden">{% if lang == "ja" %}料理本{% else %}Recipe Book{% endif %}</h1>
  <div class="submission-actions">
    <button type="button" data-submit-recipe="new-recipe" aria-haspopup="dialog" hidden>{% include icon.html name="add" %} {% if lang == "ja" %}レシピを追加{% else %}Add recipe{% endif %}</button>
  </div>

  <div class="library" hidden></div>

  {% for entry in site.data.genres %}
    {% assign genre = entry[0] %}
    {% assign recipes = site.recipes | where: "genre", genre | sort: "order" %}
    {% if recipes.size > 0 %}
      <details class="container" data-genre="{{ genre }}">
        <summary class="title-ingredient">
          {% include icon.html name=genre %} {{ entry[1][lang] | escape }}
        </summary>

        <ul>
          {% for recipe in recipes %}
            <li>
              <a href="{{ recipe.url | relative_url }}">
                {{ recipe[title_key] | default: recipe.title }}
              </a>
            </li>
          {% endfor %}
        </ul>
      </details>
    {% endif %}
  {% endfor %}
</div>
{% endfor %}
