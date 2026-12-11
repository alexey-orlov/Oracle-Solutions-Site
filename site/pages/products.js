(function () {
  "use strict";

  window.PAGES = window.PAGES || {};

  /* A row of facets.productIndustries that holds this key marks a product
     built for every industry, so it answers each one. */
  var EVERY = "cross-industry";

  /* A fresh object each time: `ind` is a list, and one shared list would
     carry a tick from one visit of the page into the next. */
  function emptyState() {
    return { tech: "", cat: "", ind: [], demo: false, mp: false, q: "" };
  }

  var state = emptyState();

  /* Where the rail stacks over the grid (up to 720 px) the Industry group
     folds under its own name and opens when asked: sixteen rows above the
     first product are a screen of scrolling nobody asked for. */
  var foldOpen = false;

  function isCompact() {
    return !!(window.matchMedia && window.matchMedia("(max-width: 720px)").matches);
  }

  function industryIds() {
    return window.SITE_CONTENT.facets.industries || [];
  }

  /* The industries a product is listed under. facets.productIndustries is
     the one source (PROVENANCE §78). */
  function productIndustries(product) {
    return (window.SITE_CONTENT.facets.productIndustries || {})[product.slug] || [];
  }

  function inIndustry(product, id) {
    var list = productIndustries(product);
    return list.indexOf(EVERY) >= 0 || list.indexOf(id) >= 0;
  }

  /* `ind` names one industry or several, comma-separated, in the address
     and as a list here, always in the rail's own order; an id the site does
     not know is dropped. */
  function readState(query) {
    var q = query || {};
    var asked = typeof q.ind === "string" ? q.ind.split(",") : [];
    var techIds = window.SITE_CONTENT.facets.technology.map(function (f) { return f.id; });
    var catIds = window.SITE_CONTENT.facets.categories.map(function (c) { return c.id; });
    state = {
      tech: techIds.indexOf(q.tech) >= 0 ? q.tech : "",
      cat: catIds.indexOf(q.cat) >= 0 ? q.cat : "",
      ind: industryIds().filter(function (id) { return asked.indexOf(id) >= 0; }),
      demo: q.demo === "1",
      mp: q.mp === "1",
      q: typeof q.q === "string" ? q.q : ""
    };
  }

  function hashForState() {
    var parts = [];
    if (state.tech) parts.push("tech=" + encodeURIComponent(state.tech));
    if (state.cat) parts.push("cat=" + encodeURIComponent(state.cat));
    if (state.ind.length) parts.push("ind=" + state.ind.map(encodeURIComponent).join(","));
    if (state.demo) parts.push("demo=1");
    if (state.mp) parts.push("mp=1");
    if (state.q) parts.push("q=" + encodeURIComponent(state.q));
    return "#/products" + (parts.length ? "?" + parts.join("&") : "");
  }

  /* Both artifact facets read exactly what the badges read, so a filter and a
     badge can never disagree about whether the thing exists. Round 9: the
     interactive demo is a walkthrough (links.json `interactiveDemo` since round
     12), not the `video` flag — that one only decides whether the product page
     carries a video frame. */
  function hasFlag(product, option) {
    if (option === "demo") return window.UI.hasDemo(product.slug);
    return window.UI.hasListing(product.slug);
  }

  /* Both availability checkboxes always render, with the faceted count beside
     them, and both query flags are honored. The group is part of the rail's
     shape, not a function of today's config: hiding a box when its count is
     zero moved the rail under the reader between visits and hid the one filter
     a seller reaches for first. */
  function availabilityOptions() {
    return window.SITE_CONTENT.facets.availability.options || [];
  }

  function haystack(product) {
    var UI = window.UI;
    return [
      product.name,
      product.oneLiner,
      product.subLine || "",
      product.statusNote || "",
      product.categoryChip,
      UI.productFacets(product).map(function (id) {
        return UI.facetLabel(id).label + " " + UI.facetLabel(id).fullLabel;
      }).join(" "),
      product.tags.join(" "),
      product.tile.outcomes.join(" "),
      /* The one-liner sells the business value and names no engine (2026-09-29),
         so a seller who searches "cuOpt" or "AI-Q" finds it in the Technology
         tab's words: the strip's boxes, its line and the Oracle products. */
      techWords(product),
      /* Typing an industry's name returns what ticking its box returns. */
      industryWords(product)
    ].join(" ").toLowerCase();
  }

  function industryWords(product) {
    var UI = window.UI;
    var list = productIndustries(product);
    return (list.indexOf(EVERY) >= 0 ? industryIds().concat(EVERY) : list)
      .map(function (id) { return UI.industryLabel(id); }).join(" ");
  }

  function techWords(product) {
    var tech = product.technology || {};
    var d = tech.diagram || {};
    var items = ((window.SITE_CONTENT.shared || {}).oracleProducts || {}).items || {};
    var boxes = [d.source, d.app, d.engine, d.platform].concat(d.destinations || []);
    return [tech.line || ""].concat(boxes.map(function (box) {
      return box ? [box.name, box.note, box.label, box.services].join(" ") : "";
    }), (tech.oracle || []).map(function (pick) {
      return (items[pick.id] || {}).name || "";
    })).join(" ");
  }

  function matches(product, filters) {
    /* A product on two platforms answers both filters. */
    if (filters.tech && window.UI.productFacets(product).indexOf(filters.tech) === -1) return false;
    if (filters.cat && product.category !== filters.cat) return false;
    /* Ticked industries add up: a product answers if it is listed under any
       one of them. */
    if (filters.ind && filters.ind.length &&
        !filters.ind.some(function (id) { return inIndustry(product, id); })) return false;
    if (filters.demo && !hasFlag(product, "demo")) return false;
    if (filters.mp && !hasFlag(product, "marketplace")) return false;
    if (filters.q) {
      var needle = filters.q.trim().toLowerCase();
      if (needle && haystack(product).indexOf(needle) < 0) return false;
    }
    return true;
  }

  function filtered(overrides) {
    var filters = Object.assign({}, state, overrides || {});
    return window.UI.orderedProducts().filter(function (product) {
      return matches(product, filters);
    });
  }

  /* With an industry ticked, the products whose own Use cases tab tells that
     industry's case come first; each part keeps the catalog's order. */
  function byFit(list) {
    if (!state.ind.length) return list;
    function told(product) {
      return ((product.overview || {}).industryCases || []).some(function (item) {
        return state.ind.indexOf(item.industry) >= 0;
      });
    }
    return list.filter(told).concat(list.filter(function (product) { return !told(product); }));
  }

  /* Round 18 (Alex): the way out of the catalog is its last tile, not a band
     under it — "Looking for other solution? Let's talk", into the home page's
     contact. It closes every result, the empty ones included, so whatever a
     filter returns, the next step sits where the reader's eye already is.
     It is a product tile's peer in anatomy, not only in size (Alex, the same
     day: the first cut, a title and two lines stretched to its neighbour's
     height, "looks too empty"): where a product carries its photograph, a
     band of flat brand fill with the family's line drawing (tools/draw-
     groups.js, "ask"), so it reads as the site's own tile; then the body every
     tile has — the title, one line, three outcomes, the link at the foot. */
  function askTile() {
    var UI = window.UI;
    var ask = window.SITE_CONTENT.productsPage.askTile;
    if (!ask) return "";
    var outcomes = (ask.outcomes || []).map(function (line) {
      return "<li>" + UI.icon("check") + "<span>" + UI.esc(line) + "</span></li>";
    }).join("");
    return '<article class="ptile ptile--ask reveal">' +
      '<div class="ptile-band ptile-band--draw">' +
        '<img class="ptile-draw" src="' + UI.esc(ask.image) + '" alt="" loading="lazy" decoding="async">' +
      "</div>" +
      '<div class="ptile-body">' +
        '<h3 class="ptile-title"><a href="' + UI.esc(ask.cta.route) + '">' + UI.esc(ask.title) + "</a></h3>" +
        '<p class="ptile-desc">' + UI.esc(ask.body) + "</p>" +
        (outcomes ? '<ul class="outcome-list ptile-outcomes">' + outcomes + "</ul>" : "") +
        '<p class="ptile-cta">' + UI.linkArrow({ label: ask.cta.label, href: ask.cta.route }) + "</p>" +
      "</div>" +
      "</article>";
  }

  function matchesHtml() {
    var UI = window.UI;
    var C = window.SITE_CONTENT;
    var list = byFit(filtered());
    if (list.length) {
      return list.map(function (product, index) {
        return UI.productTile(product, { eager: index < 2 });
      }).join("");
    }
    if (state.tech && !state.cat && !state.ind.length && !state.demo && !state.mp && !state.q) {
      return UI.empty(UI.facetLabel(state.tech).emptyState);
    }
    /* Round 9: a group tile on the home page links straight here, so a group
       whose products are all still engagements has to answer for itself —
       the same branch the platform facets take, in the group's own words. */
    if (state.cat && !state.tech && !state.ind.length && !state.demo && !state.mp && !state.q) {
      var category = C.facets.categories.filter(function (item) {
        return item.id === state.cat;
      })[0];
      if (category && category.emptyState) return UI.empty(category.emptyState);
    }
    return UI.empty(C.facets.noResults);
  }

  function resultsHtml() {
    return matchesHtml() + askTile();
  }

  /* A facet that can only ever return an empty result is a dead end on a page
     someone demos live, so a zero-count option renders unclickable. The count
     is optional: it is what a click on that option returns, so the option that
     clears the group carries none. */
  function railOption(options) {
    var UI = window.UI;
    /* A count says what a click would return. Zero says what is not here, so
       it renders no number — the one option that can reach zero is the active
       one a saved link selected, and the grid's empty state speaks for it. */
    var counted = typeof options.count === "number" && options.count > 0;
    var empty = options.count === 0 && !options.on;
    return '<button class="rail-option' + (empty ? " is-empty" : "") +
      '" type="button" role="radio" tabindex="' + (options.on ? "0" : "-1") + '"' +
      (empty ? ' disabled aria-disabled="true"' : "") +
      ' data-group="' + UI.esc(options.group) +
      '" data-value="' + UI.esc(options.value) + '" aria-checked="' + (options.on ? "true" : "false") + '"' +
      (options.title ? ' title="' + UI.esc(options.title) + '"' : "") + ">" +
      '<span class="rail-option-label">' + UI.esc(options.label) + "</span>" +
      (counted ? '<span class="rail-option-count nums">' + UI.esc(options.count) + "</span>" : "") +
      "</button>";
  }

  /* One checkbox per availability flag, faceted the way the radio groups are:
     the count is what the result would be if this box alone were ticked, and a
     box that can only ever return nothing is disabled rather than a dead end. */
  function availabilityCheck(option) {
    var UI = window.UI;
    var key = option.id === "marketplace" ? "mp" : option.id;
    var on = !!state[key];
    var override = {};
    override[key] = true;
    var count = filtered(override).length;
    var dead = count === 0 && !on;
    return '<label class="checkline' + (dead ? " is-empty" : "") + '">' +
      '<input type="checkbox" data-avail="' + UI.esc(key) + '"' +
        (on ? " checked" : "") + (dead ? " disabled" : "") + ">" +
      '<span class="rail-option-label">' + UI.esc(option.label) + "</span>" +
      '<span class="rail-option-count nums">' + UI.esc(count) + "</span>" +
      "</label>";
  }

  /* Round 33 (PROVENANCE §78): one checkbox per industry, counted the way the
     Artifacts boxes are. The number is what this box alone would return with
     the other groups as they stand; zero prints no number, and a box that can
     only return nothing is disabled unless a saved link ticked it. */
  function industryCheck(id) {
    var UI = window.UI;
    var on = state.ind.indexOf(id) >= 0;
    var count = filtered({ ind: [id] }).length;
    var dead = count === 0 && !on;
    return '<label class="checkline' + (dead ? " is-empty" : "") + '">' +
      '<input type="checkbox" data-ind="' + UI.esc(id) + '"' +
        (on ? " checked" : "") + (dead ? " disabled" : "") + ">" +
      '<span class="rail-option-label">' + UI.esc(UI.industryLabel(id)) + "</span>" +
      (count ? '<span class="rail-option-count nums">' + UI.esc(count) + "</span>" : "") +
      "</label>";
  }

  /* The Industry group, third in the rail: after the two groups a link from
     the home page can arrive on, and last of the three because it is the
     longest. Beside the grid its name is a plain label over the list. Where
     the rail stacks, the name is the button that opens the list, and while
     the list is shut the button names the ticked industries, the way a
     closed select shows its value. */
  function industryGroup() {
    var UI = window.UI;
    var F = window.SITE_CONTENT.facets;
    var compact = isCompact();
    var picked = !foldOpen && state.ind.length
      ? ' <span class="rail-fold-picked">' +
          UI.esc(state.ind.map(function (id) { return UI.industryLabel(id); }).join(", ")) + "</span>"
      : "";
    var head = compact
      ? '<button class="rail-fold" type="button" id="facet-ind-fold" aria-controls="facet-ind-list"' +
          ' aria-expanded="' + (foldOpen ? "true" : "false") + '">' +
          '<span class="rail-label" id="facet-ind-label">' + UI.esc(F.industryLabel) + "</span>" +
          picked + UI.icon("chevron") + "</button>"
      : '<p class="rail-label" id="facet-ind-label">' + UI.esc(F.industryLabel) + "</p>";
    return '<div class="rail-group">' + head +
        '<div class="rail-checks rail-checks--list" id="facet-ind-list" role="group" aria-labelledby="facet-ind-label"' +
          (compact && !foldOpen ? " hidden" : "") + ">" +
          industryIds().map(industryCheck).join("") +
        "</div>" +
      "</div>";
  }

  function railHtml() {
    var UI = window.UI;
    var C = window.SITE_CONTENT;
    var avail = availabilityOptions();

    /* Round 9 (Alex): both radio groups are FIXED lists — every platform a
       product can run on, every group, always in canonical order, so the rail
       has one shape whatever the catalog holds today. A count is what a click
       returns; zero prints no number and its option is unclickable, unless it is
       the one a deep link arrived on, which renders selected above its own empty
       state. "Oracle AI for Fusion Applications" carries `catalog: false` and is
       not offered at all: no product runs on it, and it is on the page as a
       platform the practice delivers on, not as a filter. */
    var tech = [railOption({
      group: "tech", value: "", label: C.facets.allLabel, on: !state.tech
    })].concat(C.facets.technology.filter(function (facet) {
      return facet.catalog !== false || state.tech === facet.id;
    }).map(function (facet) {
      return railOption({
        group: "tech", value: facet.id, label: facet.label, title: facet.fullLabel,
        on: state.tech === facet.id, count: filtered({ tech: facet.id }).length
      });
    })).join("");

    var cats = [railOption({
      group: "cat", value: "", label: C.facets.allLabel, on: !state.cat
    })].concat(C.facets.categories.map(function (category) {
      return railOption({
        group: "cat", value: category.id, label: category.chip, title: category.full,
        on: state.cat === category.id, count: filtered({ cat: category.id }).length
      });
    })).join("");

    return '<div class="rail-group">' +
        '<p class="rail-label" id="facet-tech-label">' + UI.esc(C.facets.technologyLabel) + "</p>" +
        '<div class="rail-options" role="radiogroup" aria-labelledby="facet-tech-label">' + tech + "</div>" +
      "</div>" +
      '<div class="rail-group">' +
        '<p class="rail-label" id="facet-cat-label">' + UI.esc(C.facets.categoryLabel) + "</p>" +
        '<div class="rail-options" role="radiogroup" aria-labelledby="facet-cat-label">' + cats + "</div>" +
      "</div>" +
      industryGroup() +
      '<div class="rail-group">' +
        '<p class="rail-label" id="facet-avail-label">' + UI.esc(C.facets.availability.label) + "</p>" +
        '<div class="rail-checks" role="group" aria-labelledby="facet-avail-label">' +
          avail.map(availabilityCheck).join("") +
        "</div>" +
      "</div>" +
      '<div class="rail-group">' +
        '<button class="btn btn--quiet btn--sm rail-clear" type="button" id="facet-clear">' +
          UI.icon("close") + "<span>" + UI.esc(C.facets.clearLabel) + "</span></button>" +
      "</div>";
  }

  /* Round 33 (PROVENANCE §78): what is applied, in a row under the search
     box. The rail is taller than most windows now, so a filter a link arrived
     on can sit below its fold; every filter that is on shows here as the
     site's selected filter chip, in the rail's order, and a click takes it
     off. The chip is a plain button, not a toggle: it does not come back
     unpressed, it goes, so its name for a screen reader is facets.removeLabel
     with the filter's name in it. The search text is not repeated: it is in
     the box over the row. */
  function appliedHtml() {
    var UI = window.UI;
    var C = window.SITE_CONTENT;
    var chips = [];
    function add(group, value, label) {
      var name = String(C.facets.removeLabel || "{name}").replace("{name}", function () { return label; });
      chips.push('<button class="chip chip--filter" type="button" aria-label="' + UI.esc(name) +
        '" data-drop="' + UI.esc(group) + '" data-value="' + UI.esc(value) + '"><span>' +
        UI.esc(label) + "</span>" + UI.icon("close") + "</button>");
    }
    if (state.tech) add("tech", state.tech, UI.facetLabel(state.tech).label);
    if (state.cat) {
      C.facets.categories.forEach(function (category) {
        if (category.id === state.cat) add("cat", category.id, category.chip);
      });
    }
    state.ind.forEach(function (id) { add("ind", id, UI.industryLabel(id)); });
    availabilityOptions().forEach(function (option) {
      var key = option.id === "marketplace" ? "mp" : option.id;
      if (state[key]) add(key, "1", option.label);
    });
    return chips.join("");
  }

  function isFiltered() {
    return !!(state.tech || state.cat || state.ind.length || state.demo || state.mp || state.q.trim());
  }

  /* The line reports what a filter returned, not how big the catalog is, so
     with nothing filtered it says nothing. The element itself stays in the
     DOM either way: it is the live region that announces the next change. */
  /* A count is what a filter returned, never the size of the catalog — so no
     denominator, nothing when no filter is on, and nothing at zero: the grid's
     own empty state says that better than a nought would. */
  function countLine() {
    if (!isFiltered()) return "";
    var shown = filtered().length;
    if (!shown) return "";
    return String(shown) + (shown === 1 ? " product" : " products");
  }

  /* The catalog's head is a photographic hero after softserveinc.com's About
     Us (Alex, 2026-09-29): the page's name and the lead in white on a dark
     photograph, and the brand's crossing drawn over it — one hairline from
     the left edge, under the H1, into the spark and out to the right edge,
     and one line on the spark's long axis from the top edge to the bottom
     edge. The hero carries the claim and nothing else, so the search box
     sits over the results it filters. PROVENANCE §54. */
  function hero(C) {
    var UI = window.UI;
    var page = C.productsPage;
    var image = page.image || {};
    var spark = window.brandAsset("ssSparkWhite", "assets/img/softserve-star-white.svg");
    return '<section class="catalog-hero">' +
      '<div class="catalog-hero-media" aria-hidden="true">' +
        (image.file
          ? '<img class="catalog-hero-img" src="' + UI.esc(image.file) + '" alt="" decoding="async" fetchpriority="high"' +
            (image.focal ? ' style="--focal:' + UI.esc(image.focal) + '"' : "") + ">"
          : "") +
        '<span class="catalog-hero-scrim"></span>' +
        '<span class="catalog-hero-line catalog-hero-line--left"></span>' +
        '<span class="catalog-hero-line catalog-hero-line--right"></span>' +
        '<span class="catalog-hero-line catalog-hero-line--up"></span>' +
        '<span class="catalog-hero-line catalog-hero-line--down"></span>' +
        '<img class="catalog-hero-spark" src="' + UI.esc(spark) + '" alt="" width="135" height="154" decoding="async">' +
      "</div>" +
      '<div class="wrap catalog-hero-inner">' +
        '<h1 class="h1 catalog-hero-title">' + UI.esc(page.title) + "</h1>" +
        /* "human-AI" and "know-how" stay whole: a line that ends on
           "human-" reads as a typo. */
        '<p class="lead catalog-hero-lead">' + UI.keepCompounds(page.intro) + "</p>" +
      "</div>" +
      "</section>";
  }

  function products(params) {
    var UI = window.UI;
    var C = window.SITE_CONTENT;
    var page = C.productsPage;
    readState(params && params.query);

    return hero(C) +
      '<section class="section catalog-body">' +
        '<div class="wrap">' +
          '<div class="rail-layout">' +
            '<aside class="rail" id="facet-rail" aria-label="' + UI.esc(C.facets.technologyLabel) + '">' +
              railHtml() +
            "</aside>" +
            '<div class="rail-content">' +
              '<div class="results-bar">' +
                '<div class="search-field products-search">' + UI.icon("search") +
                  '<label class="sr-only" for="product-search">' + UI.esc(page.searchPlaceholder) + "</label>" +
                  '<input class="input" type="search" id="product-search" placeholder="' +
                    UI.esc(page.searchPlaceholder) + '" value="' + UI.esc(state.q) + '">' +
                "</div>" +
                '<p class="results-count" id="results-count" role="status" aria-live="polite">' +
                  UI.esc(countLine()) + "</p>" +
                '<div class="chip-row results-applied" id="results-applied">' + appliedHtml() + "</div>" +
              "</div>" +
              '<div class="ptile-grid" id="product-results">' + resultsHtml() + "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>";
  }

  function revealNow(container) {
    var nodes = container.querySelectorAll(".reveal");
    window.setTimeout(function () {
      Array.prototype.forEach.call(nodes, function (node) { node.classList.add("is-in"); });
    }, 0);
  }

  /* Beside the grid the rail stays in view and is no taller than the window
     (site.css), so with sixteen industries it scrolls inside itself. The fade
     at its foot is drawn only while more of it lies below, and the one at its
     head only while part of it lies above, as on the product page's row of
     industry tabs. Where the window crosses 720 px the Industry
     group changes between a list and a fold, so the rail is drawn again. One
     resize listener for the page's lifetime. */
  var railEl = null;
  var railCompact = false;

  function measureRail() {
    if (!railEl || !railEl.isConnected) return;
    railEl.classList.toggle("has-more",
      railEl.scrollHeight - railEl.scrollTop - railEl.clientHeight > 1);
    railEl.classList.toggle("has-less", railEl.scrollTop > 1);
  }

  /* The rail is drawn again whole on every change, so the control that had
     the keyboard is found again by what it is: the fold and Clear by their
     ids, a box by its industry or flag, an option by its group and value. */
  function railKey(node) {
    if (!railEl || !node || !node.getAttribute || !railEl.contains(node)) return "";
    if (node.id) return "#" + node.id;
    if (node.getAttribute("data-ind")) return '[data-ind="' + node.getAttribute("data-ind") + '"]';
    if (node.getAttribute("data-avail")) return '[data-avail="' + node.getAttribute("data-avail") + '"]';
    if (node.getAttribute("data-group")) {
      return '[data-group="' + node.getAttribute("data-group") + '"][data-value="' +
        (node.getAttribute("data-value") || "") + '"]';
    }
    return "";
  }

  /* Focus goes back to that control. A box unticked while it returned nothing
     comes back disabled, and one inside the folded list is hidden: the nearest
     box of its group that can take focus stands in, or the fold's button, and
     Clear when nothing else can, so the keyboard never drops to the top of
     the page. */
  function refocusRail(key) {
    if (!key || !railEl) return;
    function free(node) { return !!node && !node.disabled && !node.closest("[hidden]"); }
    var node = railEl.querySelector(key);
    if (!node && key === "#facet-ind-fold") node = railEl.querySelector("[data-ind]:not(:disabled)");
    if (node && node.closest("[hidden]")) node = railEl.querySelector("#facet-ind-fold");
    if (node && node.disabled) {
      var group = node.closest(".rail-checks, .rail-options");
      var peers = group ? Array.prototype.slice.call(group.querySelectorAll("input, button")) : [];
      var at = peers.indexOf(node);
      node = null;
      for (var hop = 1; hop < peers.length && !node; hop += 1) {
        node = [peers[at + hop], peers[at - hop]].filter(free)[0] || null;
      }
    }
    if (!free(node)) node = railEl.querySelector("#facet-clear");
    if (node) node.focus();
  }

  window.addEventListener("resize", function () {
    if (!railEl || !railEl.isConnected) return;
    if (railCompact !== isCompact()) {
      railCompact = isCompact();
      var held = railKey(document.activeElement);
      railEl.innerHTML = railHtml();
      refocusRail(held);
    }
    measureRail();
  });

  products.mount = function (params, root) {
    var rail = root.querySelector("#facet-rail");
    var results = root.querySelector("#product-results");
    var count = root.querySelector("#results-count");
    var search = root.querySelector("#product-search");
    var applied = root.querySelector("#results-applied");
    if (!rail || !results) return;

    railEl = rail;
    railCompact = isCompact();
    rail.addEventListener("scroll", measureRail, { passive: true });
    measureRail();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureRail);

    function sync(keepFocus) {
      var held = keepFocus ? railKey(document.activeElement) : "";
      rail.innerHTML = railHtml();
      results.innerHTML = resultsHtml();
      count.textContent = countLine();
      if (applied) applied.innerHTML = appliedHtml();
      refocusRail(held);
      if (window.history && window.history.replaceState) {
        try { window.history.replaceState(null, "", hashForState()); } catch (error) { }
      }
      revealNow(results);
      measureRail();
    }

    rail.addEventListener("click", function (event) {
      var option = event.target.closest(".rail-option");
      if (option) {
        var group = option.getAttribute("data-group");
        state[group] = option.getAttribute("data-value");
        sync(true);
        return;
      }
      if (event.target.closest("#facet-ind-fold")) {
        foldOpen = !foldOpen;
        rail.innerHTML = railHtml();
        var fold = rail.querySelector("#facet-ind-fold");
        if (fold) fold.focus();
        return;
      }
      if (event.target.closest("#facet-clear")) {
        state = emptyState();
        if (search) search.value = "";
        sync(false);
      }
    });

    rail.addEventListener("change", function (event) {
      var ind = event.target.getAttribute && event.target.getAttribute("data-ind");
      if (ind) {
        /* The list stays in the rail's order whatever order the boxes were
           ticked in, so one selection has one address. Exactly one ticked
           industry is the form a visitor's own industry would take
           (docs/INDUSTRY-CUSTOMIZATION.md); nothing reads that yet. */
        var ticked = event.target.checked;
        state.ind = industryIds().filter(function (id) {
          return id === ind ? ticked : state.ind.indexOf(id) >= 0;
        });
        sync(false);
        refocusRail('[data-ind="' + ind + '"]');
        return;
      }
      var key = event.target.getAttribute && event.target.getAttribute("data-avail");
      if (!key) return;
      state[key] = event.target.checked;
      sync(false);
      refocusRail('[data-avail="' + key + '"]');
    });

    if (applied) {
      applied.addEventListener("click", function (event) {
        var chip = event.target.closest("[data-drop]");
        if (!chip) return;
        var group = chip.getAttribute("data-drop");
        var value = chip.getAttribute("data-value");
        var at = Array.prototype.indexOf.call(applied.querySelectorAll("[data-drop]"), chip);
        if (group === "ind") state.ind = state.ind.filter(function (id) { return id !== value; });
        else if (group === "tech" || group === "cat") state[group] = "";
        else state[group] = false;
        sync(false);
        /* The chip that moved into the removed one's place takes the focus,
           the last chip when it was the last, the search box when none is
           left: Enter pressed again removes the next filter in the row. */
        var left = applied.querySelectorAll("[data-drop]");
        var next = left[Math.min(at, left.length - 1)] || search;
        if (next) next.focus();
      });
    }

    rail.addEventListener("keydown", function (event) {
      var option = event.target.closest(".rail-option");
      if (!option) return;
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      var group = option.parentNode.querySelectorAll(".rail-option");
      var index = Array.prototype.indexOf.call(group, option);
      var step = event.key === "ArrowDown" ? 1 : group.length - 1;
      var next = null;
      for (var hop = 1; hop < group.length; hop += 1) {
        var candidate = group[(index + step * hop) % group.length];
        if (candidate && !candidate.disabled) { next = candidate; break; }
      }
      if (!next) return;
      next.focus();
      next.click();
    });

    if (search) {
      search.addEventListener("input", function () {
        state.q = search.value;
        results.innerHTML = resultsHtml();
        count.textContent = countLine();
        rail.innerHTML = railHtml();
        if (window.history && window.history.replaceState) {
          try { window.history.replaceState(null, "", hashForState()); } catch (error) { }
        }
        revealNow(results);
      });
      search.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && search.value) {
          search.value = "";
          state.q = "";
          sync(false);
        }
      });
    }
  };

  products.title = function () {
    return window.SITE_CONTENT.productsPage.title.charAt(0) +
      window.SITE_CONTENT.productsPage.title.slice(1).toLowerCase() +
      " — " + window.SITE_CONTENT.site.title;
  };

  window.PAGES.products = products;
})();
