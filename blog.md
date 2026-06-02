---
layout: page
title: Blog
description: Main listing of pages for the blog.
---

## Blog Posts

<ul>
{% for post in site.posts %}
  <li>
    <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
    <span class="post-meta"> — {{ post.date | date: "%B %-d, %Y" }}</span>
  </li>
{% endfor %}
</ul>
