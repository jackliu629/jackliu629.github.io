---
layout: page
permalink: /publications/
title: publications
description: Peer-reviewed papers, newest first. † marks co-first authors.
nav: true
nav_order: 2
---

<style>
.publications ol.bibliography li .author > em {
  font-weight: 700;
}
</style>

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="pub-filter" role="group" aria-label="Filter publications" hidden>
  <button type="button" data-filter="all" aria-pressed="true">All</button>
  <button type="button" data-filter="first" aria-pressed="false">First author</button>
</div>

<div class="publications">

{% bibliography %}

</div>

<script defer src="{{ '/assets/js/publications.js' | relative_url | bust_file_cache }}"></script>
