---
layout: default
title: Contenidos
permalink: /contenidos/
---

<div class="content">
  <h1 class="title">Contenidos</h1>
  <p>Aquí encontrarás todos nuestros artículos y publicaciones.</p>

  <div class="box">
    <ul>
      {% for post in site.posts %}
      <li>
        <a href="{{ post.url | relative_url }}" class="has-text-link has-text-weight-semibold">{{ post.title }}</a>
        <span class="is-size-7 has-text-grey">- {{ post.date | date: "%b %-d, %Y" }}</span>
      </li>
      {% endfor %}
    </ul>
  </div>
</div>
