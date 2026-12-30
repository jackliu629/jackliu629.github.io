---
layout: page
title: news
permalink: /news/
description: Papers, awards, and other updates.
nav: true
nav_order: 3
---

<ul class="news-list">
  {% assign news = site.news | sort: "date" | reverse %}
  {% for item in news %}
    <li>
      <time datetime="{{ item.date | date: '%Y-%m' }}">{{ item.date | date: '%B %Y' }}</time>
      {{ item.content | remove: '<p>' | remove: '</p>' }}
    </li>
  {% endfor %}
</ul>
