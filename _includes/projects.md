<section id="publications" aria-labelledby="papers-title">
  <div class="toolbar">
    <h2 id="papers-title"><svg aria-hidden="true"><use href="#book"/></svg>Publications</h2>
    <div class="filters" hidden>
      <label>
        <svg aria-hidden="true"><use href="#search"/></svg>
        <input type="search" id="query" placeholder="Search papers" aria-label="Search titles, authors and venues">
      </label>
      <label>
        <select id="year" aria-label="Filter by publication year">
          <option value="">All years</option>
          {% assign year_options = site.data.publications | map: "papers" | map: "year" | uniq | sort | reverse %}
          {% for year in year_options %}<option>{{ year }}</option>{% endfor %}
        </select>
        <svg aria-hidden="true"><use href="#chevron"/></svg>
      </label>
    </div>
  </div>
  <p role="status" class="sr-only" id="status"></p>
  <div id="empty" hidden>No matching publications. <button id="reset">Clear filters</button></div>
  {% for group in site.data.publications %}
  <div class="group">
    <h3 id="{{ group.heading | slugify }}">{{ group.heading }}</h3>
    {% for paper in group.papers %}
    <article data-year="{{ paper.year }}">
      <div class="preview">
        <a class="figure" href="./assets/img/{{ paper.image }}.png" target="_blank" rel="noopener" aria-label="View full figure for {{ paper.title | escape }}">
          <img src="./assets/img/web/{{ paper.image }}.webp" alt="" loading="lazy">
        </a>
        <div class="venue"><a href="{{ paper.venue_url | escape }}">{{ paper.short_venue | default: paper.venue }} {{ paper.year }}</a></div>
      </div>
      <div>
        <h4><a href="{{ paper.links.PDF | escape }}" target="_blank" rel="noopener">{{ paper.title | escape }}</a></h4>
        <p class="authors">{{ paper.authors | escape | replace: "Jiaxiang Dong", "<strong>Jiaxiang Dong</strong>" | replace: "*", "<sup>*</sup>" | replace: "#", "<sup>#</sup>" }}</p>
        <p class="journal">{% if paper.detail == "In Chinese" %}{{ paper.venue }} (In Chinese){% else %}{{ paper.detail }}{% endif %}{% if paper.distinction %} · <strong>{{ paper.distinction }}</strong>{% endif %}</p>
        <div class="links">
          {% for link in paper.links %}
          {% assign icon = link[0] | downcase | replace: "code", "github" %}
          <a href="{{ link[1] | escape }}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#{{ icon }}"/></svg>{{ link[0] }}</a>
          {% endfor %}
        </div>
      </div>
    </article>
    {% endfor %}
  </div>
  {% endfor %}
  <p class="legend"><sup>*</sup> Equal contribution &nbsp; &nbsp; <sup>#</sup> Corresponding author</p>
</section>
