---
layout: default
title: Home
---

{% assign picks = site.recipes | where: "recommended", true %}
{% assign languages = "en,ja" | split: "," %}
{% for lang in languages %}
{% assign title_key = "title_" | append: lang %}
<div class="lang" data-lang="{{ lang }}">
  <h1 class="title-recipe visually-hidden">{% if lang == "ja" %}料理本{% else %}Recipe Book{% endif %}</h1>
  {% if picks.size > 0 %}
    {% if lang == "ja" %}{% assign label = "おすすめ" %}{% else %}{% assign label = "My picks" %}{% endif %}
    {% include recipe-group.html genre="picks" icon="star" label=label recipes=picks title_key=title_key %}
  {% endif %}

  {% for entry in site.data.genres %}
    {% assign genre = entry[0] %}
    {% assign recipes = site.recipes | where: "genre", genre | sort: "order" %}
    {% if recipes.size > 0 %}
      {% assign label = entry[1][lang] %}
      {% include recipe-group.html genre=genre icon=genre label=label recipes=recipes title_key=title_key %}
    {% endif %}
  {% endfor %}
</div>
{% endfor %}
