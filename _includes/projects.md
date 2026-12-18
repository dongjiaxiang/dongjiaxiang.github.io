{% assign ui = site.data.ui[page.lang] %}
<section id="publications" aria-labelledby="papers-title">
  <div class="toolbar">
    <h2 id="papers-title"><svg aria-hidden="true"><use href="#book"/></svg>{{ ui.publications }}</h2>
    <div class="filters" hidden>
      <label>
        <svg aria-hidden="true"><use href="#search"/></svg>
        <input type="search" id="query" placeholder="{{ ui.search }}" aria-label="{{ ui.search_hint }}">
      </label>
      <label>
        <select id="year" aria-label="{{ ui.year }}">
          <option value="">{{ ui.all_years }}</option>
          {% assign year_options = site.data.publications | map: "papers" | map: "year" | uniq | sort | reverse %}
          {% for year in year_options %}<option>{{ year }}</option>{% endfor %}
        </select>
        <svg aria-hidden="true"><use href="#chevron"/></svg>
      </label>
    </div>
  </div>
  <p role="status" class="sr-only" id="status"></p>
  <div id="empty" hidden>{{ ui.empty }} <button id="reset">{{ ui.reset }}</button></div>
  {% for group in site.data.publications %}
  <div class="group">
    <h3 id="{{ group.heading | slugify }}">{% if page.lang == "zh" %}{{ group.heading_zh }}{% else %}{{ group.heading }}{% endif %}</h3>
    {% for paper in group.papers %}
    {% assign title = paper.title %}
    {% if page.lang == "zh" and paper.title_zh %}{% assign title = paper.title_zh %}{% endif %}
    <article data-year="{{ paper.year }}"{% if paper.title_zh %} data-alt="{{ paper.title | escape }} {{ paper.title_zh | escape }} {{ paper.venue | escape }} {{ paper.venue_zh | escape }}"{% endif %}>
      <div class="preview">
        <a class="figure" href="/assets/img/{{ paper.image }}.png" target="_blank" rel="noopener" aria-label="{{ ui.figure }} {{ title | escape }}">
          <img src="/assets/img/web/{{ paper.image }}.webp" alt="" loading="lazy">
        </a>
        <div class="venue"><a href="{{ paper.venue_url | escape }}">{{ paper.short_venue | default: paper.venue }} {{ paper.year }}</a></div>
      </div>
      <div>
        <h4{% unless page.lang == "zh" and paper.title_zh %} lang="en"{% endunless %}><a href="{{ paper.links.PDF | escape }}" target="_blank" rel="noopener">{{ title | escape }}</a></h4>
        <p class="authors">{{ paper.authors | escape | replace: "Jiaxiang Dong", "<strong>Jiaxiang Dong</strong>" | replace: "*", "<sup>*</sup>" | replace: "#", "<sup>#</sup>" }}</p>
        <p class="journal">{% if page.lang == "zh" and paper.venue_zh %}{{ paper.venue_zh }}{% elsif paper.detail == "In Chinese" %}{{ paper.venue }} ({{ ui.in_chinese }}){% else %}{{ paper.detail }}{% endif %}{% if paper.distinction %} · <strong>{{ paper.distinction }}</strong>{% endif %}</p>
        <div class="links">
          {% for link in paper.links %}
          {% assign label = link[0] %}
          {% assign icon = label | downcase | replace: "code", "github" %}
          <a href="{{ link[1] | escape }}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#{{ icon }}"/></svg>{{ ui.links[label] | default: label }}</a>
          {% endfor %}
        </div>
      </div>
    </article>
    {% endfor %}
  </div>
  {% endfor %}
  <p class="legend"><sup>*</sup> {{ ui.equal }} &nbsp; &nbsp; <sup>#</sup> {{ ui.corresponding }}</p>
</section>
