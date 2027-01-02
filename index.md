---
layout: default
title: Home
---

{% assign languages = "en,ja" | split: "," %}
{% for lang in languages %}
{% assign title_key = "title_" | append: lang %}
<div class="lang" data-lang="{{ lang }}">
  <h1 class="title-recipe visually-hidden">{% if lang == "ja" %}料理本{% else %}Recipe Book{% endif %}</h1>

  {% for entry in site.data.genres %}
    {% assign genre = entry[0] %}
    {% assign recipes = site.recipes | where: "genre", genre | sort: "order" %}
    {% if recipes.size > 0 %}
      <details class="container" data-genre="{{ genre }}">
        <summary class="title-ingredient">
          <span class="category-icon">{% include icon.html name=genre %}</span>
          <span>{{ entry[1][lang] | escape }}</span>
          <span class="category-count">{{ recipes.size }}</span>
          {% include icon.html name="next" %}
        </summary>

        <ul>
          {% for recipe in recipes %}
            <li>
              <a href="{{ recipe.url | relative_url }}">
                {{ recipe[title_key] | default: recipe.title | escape }}
                {% if recipe.recommended %}
                  <span class="recipe-star" role="img" aria-label="{% if lang == 'ja' %}おすすめ{% else %}Recommended{% endif %}">★</span>
                {% endif %}
              </a>
            </li>
          {% endfor %}
        </ul>
      </details>
    {% endif %}
  {% endfor %}
</div>
{% endfor %}
