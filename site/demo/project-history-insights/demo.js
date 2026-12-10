/* Project history insights — the walkthrough.
   One state object S, one render(), event delegation on document.
   Every number comes from DEMO (data.js); nothing is typed here. */
(function () {
  "use strict";

  var D = window.DEMO;
  var fmt = D.fmt;
  var tour = null;
  var runGen = 0;
  var toastTimer = null;

  function $(sel) { return document.querySelector(sel); }
  function esc(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function money2(v) {
    var parts = v.toFixed(2).split(".");
    return fmt.int(Number(parts[0])) + "." + parts[1];
  }
  function sourceOf(id) {
    var i;
    for (i = 0; i < D.sources.length; i++) { if (D.sources[i].id === id) { return D.sources[i]; } }
    return null;
  }
  function validTeam(t) {
    var i;
    for (i = 0; i < D.teams.length; i++) { if (D.teams[i].id === t) { return t; } }
    return "tendering";
  }
  function lowerFirst(s) { return s ? s.charAt(0).toLowerCase() + s.slice(1) : ""; }
  function ownerLine() { return D.people.owner.name + ", " + lowerFirst(D.people.owner.role); }
  function inList(arr, v) { return arr.indexOf(v) !== -1; }

  var PARAMS = TourEngine.params();
  var URL_TEAM = validTeam(PARAMS.get("team"));

  function fresh(teamId) {
    var s = D.emptyState();
    s.team = teamId || "tendering";
    s.view = "history";
    s.openFinding = null;
    s.openRecord = null;
    s.planShown = false;
    s.running = false;
    s.stageDone = 0;
    s.mappingConfirmed = false;
    s.exported = false;
    s.exportOpen = false;
    s.busy = false;
    s.draftOpen = false;
    s.researchOpen = false;
    s.openStages = {};
    s.followAsked = false;
    return s;
  }

  var S = fresh(URL_TEAM);

  /* ------------------------------------------------------------ toast */

  function toast(msg) {
    var el = $("#toast");
    if (!el) { return; }
    el.textContent = msg;
    el.hidden = false;
    if (toastTimer) { clearTimeout(toastTimer); }
    toastTimer = setTimeout(function () { el.hidden = true; }, 2400);
  }

  /* ----------------------------------------------------------- render */

  var KEEP_SCROLL = ["#app", "#pane-left", "#pane-right"];

  function render() {
    var app = $("#app"), saved = {}, i, el, html;
    if (!app) { return; }
    for (i = 0; i < KEEP_SCROLL.length; i++) {
      el = $(KEEP_SCROLL[i]);
      if (el) { saved[KEEP_SCROLL[i]] = el.scrollTop; }
    }
    var keyBefore = app.getAttribute("data-render-key");

    renderTop();

    if (S.view === "ask") { html = renderAsk(); }
    else if (S.view === "review") { html = renderReview(); }
    else { html = renderHistory(); }

    var key = S.view + "|" + (S.running ? "r" : "-") + "|" + (S.openFinding || "");
    app.innerHTML = html;
    app.setAttribute("data-render-key", key);
    app.setAttribute("data-view", S.view);

    /* Keep each scroll position while the screen stays the same screen. */
    if (keyBefore === key) {
      for (i = 0; i < KEEP_SCROLL.length; i++) {
        el = $(KEEP_SCROLL[i]);
        if (el && saved.hasOwnProperty(KEEP_SCROLL[i])) { el.scrollTop = saved[KEEP_SCROLL[i]]; }
      }
    }

    renderExport();
    if (tour && tour.active) { tour.reposition(); }
  }

  function renderTop() {
    var views = ["history", "ask", "review"], i, b;
    for (i = 0; i < views.length; i++) {
      b = $("#tab-" + views[i]);
      if (b) {
        b.className = "ph-tab" + (S.view === views[i] ? " is-on" : "");
        b.setAttribute("aria-selected", S.view === views[i] ? "true" : "false");
      }
    }
    var u = $("#user-chip");
    if (u) { u.textContent = D.team(S.team).person; }
  }

  /* ------------------------------------------------------ History view */

  function renderHistory() {
    var h = [], i, p, pct, totPk = 0, totRec = 0, totUn = 0;
    h.push('<div class="ph-page" data-view="history">');
    h.push('<div><h1 class="ph-h1">History</h1>');
    h.push('<p class="ph-lede">Past projects’ estimates, costs, schedules and contracts, linked by work package and work type.</p></div>');

    /* source tiles */
    h.push('<div class="ph-sources">');
    for (i = 0; i < D.sources.length; i++) {
      p = D.sources[i];
      h.push('<div class="ph-source"><div class="ph-source-sys">' + esc(p.system) + '</div>' +
        '<div class="ph-source-holds">' + esc(p.holds) + '</div>' +
        '<div class="ph-source-detail">' + esc(p.detail) + '</div>' +
        '<div class="ph-source-ok">✓ Loaded</div></div>');
    }
    h.push('</div>');

    /* projects table */
    h.push('<div class="ph-panel"><div class="ph-tablewrap"><table class="ph-table"><thead><tr>' +
      '<th class="ph-th">Project</th><th class="ph-th ph-num">Work packages</th><th class="ph-th ph-num">Records</th>' +
      '<th class="ph-th">Linked</th><th class="ph-th ph-num">Unlinked</th></tr></thead><tbody>');
    for (i = 0; i < D.projects.length; i++) {
      p = D.projects[i];
      totPk += p.packages; totRec += p.records; totUn += p.unlinked;
      pct = p.records ? (p.records - p.unlinked) / p.records : 0;
      h.push('<tr><td class="ph-td"><div class="ph-proj-name">' + esc(p.name) + '</div>' +
        '<div class="ph-proj-sub">' + esc(p.year) + ' · ' + esc(p.place) + '</div></td>' +
        '<td class="ph-td ph-num">' + fmt.int(p.packages) + '</td>' +
        '<td class="ph-td ph-num">' + fmt.int(p.records) + '</td>' +
        '<td class="ph-td">' + linkBar(pct) + '</td>' +
        '<td class="ph-td ph-num">' + fmt.int(p.unlinked) + '</td></tr>');
    }
    pct = totRec ? (totRec - totUn) / totRec : 0;
    h.push('</tbody><tfoot class="ph-tfoot"><tr><td class="ph-td">All projects</td>' +
      '<td class="ph-td ph-num">' + fmt.int(totPk) + '</td>' +
      '<td class="ph-td ph-num">' + fmt.int(totRec) + '</td>' +
      '<td class="ph-td">' + linkBar(pct) + '</td>' +
      '<td class="ph-td ph-num">' + fmt.int(totUn) + '</td></tr></tfoot></table></div></div>');

    h.push('<div class="ph-two">');
    h.push(renderUnlinked());
    h.push(renderWorkTypes());
    h.push('</div>');

    /* the action, pinned to the foot of the screen */
    h.push('<div class="ph-footbar"><span class="ph-footbar-text">' + fmt.int(D.projects.length) + ' projects · ' +
      fmt.int(totRec) + ' records · ' + fmt.pct(pct) + ' linked</span>');
    if (S.mappingConfirmed) {
      h.push('<span class="ph-done-line"><span class="ph-tick">✓</span>Links confirmed by ' + esc(ownerLine()) + '</span>');
    } else {
      h.push('<button type="button" class="ph-btn-out" id="btn-confirm-links">Confirm the links →</button>');
    }
    h.push('</div>');
    h.push('</div>');
    return h.join("");
  }

  function linkBar(pct) {
    return '<div class="ph-linkbar"><span class="ph-linkbar-track"><span class="ph-linkbar-fill" style="width:' +
      (Math.round(pct * 1000) / 10) + '%"></span></span><span class="ph-linkbar-pct">' + fmt.pct(pct) + '</span></div>';
  }

  function renderUnlinked() {
    var u = D.unlinked, proj = D.project(u.project), h = [], i, tot = 0, g, it;
    for (i = 0; i < u.groups.length; i++) { tot += u.groups[i].n; }
    h.push('<div class="ph-panel"><h2 class="ph-panel-title">Records that link to nothing · ' + esc(proj ? proj.name : "") + '</h2>');
    h.push('<p class="ph-panel-sub">Listed as gaps, never guessed</p>');
    h.push('<div class="ph-stack">');
    for (i = 0; i < u.groups.length; i++) {
      g = u.groups[i];
      h.push('<span class="ph-stack-seg ph-seg-' + (i % 4) + '" style="width:' + (tot ? (g.n / tot * 100) : 0) + '%" title="' + esc(g.label) + '"></span>');
    }
    h.push('</div><div class="ph-legend">');
    for (i = 0; i < u.groups.length; i++) {
      g = u.groups[i];
      h.push('<span><span class="ph-legend-dot ph-stack-seg ph-seg-' + (i % 4) + '"></span>' + esc(g.label) + ' ' + fmt.int(g.n) + '</span>');
    }
    h.push('</div><div class="ph-gaps">');
    for (i = 0; i < u.items.length; i++) {
      it = u.items[i];
      h.push('<div class="ph-gap"><div class="ph-gap-text"><div class="ph-gap-title">' + esc(it.title) + '</div>' +
        '<div class="ph-gap-why">' + esc(it.why) + '</div></div>' +
        '<button type="button" class="ph-btn-ghost ph-btn-small ph-btn-inert" aria-disabled="true" tabindex="-1">' + esc(it.action) + '</button></div>');
    }
    h.push('</div></div>');
    return h.join("");
  }

  function renderWorkTypes() {
    var w = D.workTypes, h = [], i;
    h.push('<div class="ph-panel"><h2 class="ph-panel-title">Work types</h2>');
    h.push('<p class="ph-panel-sub"><b>' + fmt.int(w.shared) + '</b> of ' + fmt.int(w.total) + ' compare across projects</p>');
    h.push('<div class="ph-wt-grid">');
    for (i = 0; i < w.shown.length; i++) {
      h.push('<div class="ph-wt">' + esc(w.shown[i].name) + '<span class="ph-wt-n">' + fmt.int(w.shown[i].projects) +
        (w.shown[i].projects === 1 ? ' project' : ' projects') + '</span></div>');
    }
    h.push('</div></div>');
    return h.join("");
  }

  /* -------------------------------------------- Ask view, before an answer */

  function renderAsk() {
    if (S.running) { return renderAskPanes(); }
    var h = [], i, t, p, on;
    h.push('<div class="ph-col" data-view="ask">');
    h.push('<div class="ph-teams" role="group">');
    for (i = 0; i < D.teams.length; i++) {
      t = D.teams[i];
      h.push('<button type="button" class="ph-team' + (S.team === t.id ? ' is-on' : '') + '" data-team="' + esc(t.id) +
        '" aria-pressed="' + (S.team === t.id ? 'true' : 'false') + '">' + esc(t.name) + '</button>');
    }
    h.push('</div>');
    h.push(msgCard(false));
    if (!S.planShown) {
      h.push('<div class="ph-actions"><button type="button" class="ph-btn-out" id="btn-send">Ask →</button></div>');
    } else {
      h.push('<div class="ph-read"><span class="ph-dot"></span><span class="ph-label">AI-Q has read the draft and ' + D.projects.length + ' past projects</span></div>');
      h.push('<div><div class="ph-label">Plan</div></div>');
      h.push('<div class="ph-plan">');
      for (i = 0; i < D.plan.length; i++) {
        p = D.plan[i];
        on = S.plan[p.id] !== false;
        h.push('<div class="ph-plan-row' + (on ? '' : ' is-off') + '"><span class="ph-plan-bullet"></span>' +
          '<span class="ph-plan-text">' + esc(p.text) + '</span>' +
          '<button type="button" class="ph-switch" data-plan="' + esc(p.id) + '" aria-pressed="' + (on ? 'true' : 'false') +
          '" aria-label="' + esc(p.text) + '"></button></div>');
      }
      h.push('</div>');
      h.push('<p class="ph-sentence">Ready to look this up? You can switch a lookup off first.</p>');
      h.push('<div class="ph-actions"><button type="button" class="ph-btn-out" id="btn-run">Run the plan →</button></div>');
    }
    h.push('</div>');
    return h.join("");
  }

  function msgCard(small) {
    var t = D.team(S.team), h = [];
    h.push('<div class="ph-msg' + (small ? ' is-small' : '') + '">');
    h.push('<div class="ph-msg-team">' + esc(t.name) + '</div>');
    h.push('<div class="ph-file"><span class="ph-file-tag">XLSX</span>' + esc(D.draft.file) + '</div>');
    h.push('<p class="ph-q">' + esc(t.question) + '</p>');
    if (!small) {
      h.push('<button type="button" class="ph-draftrow" data-act="draft" aria-expanded="' + (S.draftOpen ? 'true' : 'false') + '">' +
        '<span class="ph-chev' + (S.draftOpen ? ' is-open' : '') + '">›</span>The draft, as read · ' + D.draft.lines.length + ' lines</button>');
      if (S.draftOpen) { h.push(draftTable()); }
    }
    h.push('</div>');
    return h.join("");
  }

  function draftTable() {
    var h = [], i, l;
    h.push('<div class="ph-tablewrap ph-draft"><table class="ph-table"><thead><tr>' +
      '<th class="ph-th">Section</th><th class="ph-th">Line</th><th class="ph-th ph-num">Quantity</th>' +
      '<th class="ph-th ph-num">Rate €</th><th class="ph-th ph-num">Amount €</th></tr></thead><tbody>');
    for (i = 0; i < D.draft.lines.length; i++) {
      l = D.draft.lines[i];
      h.push('<tr><td class="ph-td ph-muted">' + esc(l.section) + '</td><td class="ph-td">' + esc(l.text) + '</td>' +
        '<td class="ph-td ph-num">' + fmt.int(l.qty) + ' ' + esc(l.unit) + '</td>' +
        '<td class="ph-td ph-num">' + money2(l.rate) + '</td>' +
        '<td class="ph-td ph-num">' + fmt.int(D.amount(l)) + '</td></tr>');
    }
    h.push('</tbody><tfoot class="ph-tfoot"><tr><td class="ph-td" colspan="4">Total</td>' +
      '<td class="ph-td ph-num">' + fmt.int(D.draftTotal()) + '</td></tr></tfoot></table></div>');
    return h.join("");
  }

  /* ==== PART 2 ==== */

  /* ------------------------------------- Ask view, running and answered */

  function renderAskPanes() {
    var h = [], i, st, done, current, open;
    h.push('<div class="ph-panes' + (S.answered ? ' is-answered' : '') + '" data-view="ask">');

    /* left: the conversation */
    h.push('<section class="ph-pane ph-pane-left" id="pane-left">');
    h.push(msgCard(true));
    h.push('<div class="ph-read"><span class="ph-dot"></span><span class="ph-label">AI-Q has reasoned over ' + D.projects.length + ' past projects</span></div>');
    h.push('<div class="ph-stages">');
    for (i = 0; i < D.stages.length; i++) {
      st = D.stages[i];
      done = i < S.stageDone;
      current = !S.answered && i === S.stageDone;
      if (!done && !current) { break; }
      open = S.answered && !!S.openStages[st.id];
      h.push('<div class="ph-stage' + (done ? ' is-done' : ' is-current') + '">');
      h.push('<button type="button" class="ph-stage-head" data-stage="' + esc(st.id) + '"' +
        (S.answered ? ' aria-expanded="' + (open ? 'true' : 'false') + '"' : ' aria-disabled="true"') + '>' +
        (done ? '<span class="ph-stage-tick">✓</span>' : '<span class="ph-spin" aria-hidden="true"></span>') +
        '<span class="ph-label ph-stage-label">' + esc(st.label) + '</span>' +
        '<span class="ph-chev ph-stage-chev' + (open ? ' is-open' : '') + '">›</span></button>');
      if (done) { h.push('<div class="ph-stage-feed">' + esc(D.stageFeed(S, st)) + '</div>'); }
      if (open) { h.push('<div class="ph-stage-detail">' + esc(st.detail) + '</div>'); }
      h.push('</div>');
    }
    h.push('</div>');
    var fu = S.answered ? D.followUpRecord(S) : null, fr = fu ? D.records[fu.record] : null;
    if (S.answered && S.followAsked && fr) {
      h.push('<div class="ph-msg is-small ph-follow-q"><p class="ph-q">' + esc(D.followUp.q) + '</p></div>');
      h.push('<div class="ph-follow-a" id="follow-answer"><p class="ph-follow-text">' + esc(D.followUp.a) + '</p>' +
        '<button type="button" class="ph-src" data-record="' + esc(fu.record) + '" data-of="' + esc(fu.finding) + '">' +
        '<span class="ph-src-n">1</span><span class="ph-src-title">' + esc(fr.title) + '</span>' +
        '<span class="ph-src-where">' + esc(fr.where) + '</span></button></div>');
    }
    h.push('<div class="ph-follow">');
    h.push('<input class="ph-follow-input" type="text" placeholder="Ask a follow-up…" disabled aria-disabled="true">');
    h.push('<div class="ph-follow-chips">' +
      (S.answered && !S.followAsked && fr ? '<button type="button" class="ph-btn-ghost ph-btn-small" data-act="follow">' + esc(D.followUp.q) + '</button>' : '') +
      '<button type="button" class="ph-btn-ghost ph-btn-small" data-ask-team="planning">Ask as the planner</button>' +
      '<button type="button" class="ph-btn-ghost ph-btn-small" data-ask-team="controls">Ask as the cost controller</button></div>');
    h.push('</div>');
    h.push('</section>');

    /* right: the answer */
    h.push('<section class="ph-pane ph-pane-right" id="pane-right">');
    if (!S.answered) {
      h.push('<div class="ph-reasoning"><span class="ph-spin" aria-hidden="true"></span>Reasoning…</div>');
    } else if (S.openFinding && D.findings[S.openFinding]) {
      h.push(renderEvidence());
    } else {
      h.push(renderAnswer());
    }
    h.push('</section>');
    h.push('</div>');
    return h.join("");
  }
  /* ------------------------------------------------- the answer pane */

  function tile(label, before, afterV, sub, extra) {
    return '<div class="ph-tile"><div class="ph-tile-label">' + esc(label) + (extra || '') + '</div>' +
      '<div class="ph-tile-before"><span class="ph-tile-tag">Before</span> ' + esc(before) + '</div>' +
      '<div class="ph-tile-after">' + esc(afterV) + '</div>' +
      '<div class="ph-tile-sub">' + esc(sub) + '</div></div>';
  }

  function renderBand() {
    var k = D.kpis(S), h = [];
    h.push('<div class="ph-band" id="band">');
    h.push(tile("Draft value the records put in question", "not known", fmt.eurK(k.inQuestion),
      fmt.pct(k.share) + " of the " + fmt.eurM(k.draftTotal) + " draft"));
    h.push(tile("Time to research a work package", fmt.hours(k.research.before), fmt.pct(k.research.less) + " less",
      fmt.hours(k.research.after) + ", the review included",
      ' <span class="ph-chip ph-chip-est">Estimated</span>' +
      '<button type="button" class="ph-info" data-act="research" aria-expanded="' + (S.researchOpen ? 'true' : 'false') +
      '" aria-label="The research, task by task">i</button>'));
    h.push(tile("Pre-bid checks rated useful", "none",
      k.checks.rated ? k.checks.useful + " of " + k.checks.rated : k.checks.total + " to rate",
      k.checks.rated ? k.checks.rated + " of " + k.checks.total + " rated in Review" : "each tied to a finding and its record"));
    h.push(tile("Findings supported by records", "none", k.findings.withRecords + " of " + k.findings.total,
      k.findings.reviewed ? "experts confirmed " + k.findings.confirmed + " of " + k.findings.reviewed + " reviewed"
        : "each opens its record · experts rate them in Review"));
    h.push('</div>');
    if (S.researchOpen) { h.push(renderResearch()); }
    return h.join("");
  }

  function renderResearch() {
    var h = [];
    h.push('<div class="ph-research">');
    h.push(taskList("Before", D.research.before));
    h.push(taskList("After", D.research.after));
    h.push('</div>');
    return h.join("");
  }

  function taskList(label, list) {
    var h = [], i, tot = 0;
    h.push('<div class="ph-tasks"><div class="ph-label">' + esc(label) + '</div>');
    for (i = 0; i < list.length; i++) {
      tot += list[i].hours;
      h.push('<div class="ph-task"><span>' + esc(list[i].task) + '</span><span class="ph-task-h">' + fmt.hours(list[i].hours) + '</span></div>');
    }
    h.push('<div class="ph-task ph-task-total"><span></span><span class="ph-task-h">' + fmt.hours(tot) + '</span></div></div>');
    return h.join("");
  }

  function renderFlags() {
    var flags = D.flagsFor(S), h = [], i, fl;
    if (!flags.length) { return ""; }
    h.push('<div class="ph-flags">');
    for (i = 0; i < flags.length; i++) {
      fl = flags[i];
      h.push('<div class="ph-flag"><span class="ph-flag-text">' + esc(fl.text) +
        (fl.detail ? '<span class="ph-flag-detail">' + esc(fl.detail) + '</span>' : '') + '</span>' +
        (fl.decision ? '<span class="ph-chip ph-chip-decision">Your decision</span>' : '') + '</div>');
    }
    h.push('</div>');
    return h.join("");
  }

  function valueFmt(kind, v) {
    if (v === null || v === undefined) { return "—"; }
    if (kind === "rate") { return fmt.rate(v); }
    return fmt.whole(v);
  }

  function findingCard(c, inEvidence) {
    var f = c.f, h = [], i, rid, rec, p, head;
    h.push('<article class="ph-fc' + (inEvidence ? ' is-open' : '') + '" data-finding="' + esc(c.id) + '">');
    head = '<span class="ph-fc-title">' + esc(f.title) + '</span><span class="ph-fc-meta">' +
      (c.inQuestion > 0 ? '<span class="ph-fc-amount">' + fmt.eurK(c.inQuestion) + '</span>' : '') +
      '<span class="ph-fc-conf">' + esc(c.confidence) + '</span></span>';
    if (inEvidence) { h.push('<div class="ph-fc-head">' + head + '</div>'); }
    else { h.push('<button type="button" class="ph-fc-head" data-open="' + esc(c.id) + '">' + head + '</button>'); }

    h.push('<div class="ph-fc-tiles">');
    if (f.kind === "rate" || f.kind === "ratio" || f.kind === "time") {
      h.push('<div class="ph-vt"><div class="ph-vt-big">' + valueFmt(f.kind, c.draftValue) + ' <span class="ph-vt-unit">' + esc(f.draft.unit) + '</span></div>' +
        '<div class="ph-vt-label">' + esc(f.draft.label) + '</div></div>');
      h.push('<div class="ph-vt is-rec"><div class="ph-vt-big">' + valueFmt(f.kind, c.recorded) + ' <span class="ph-vt-unit">' + esc(f.draft.unit) + '</span></div>' +
        '<div class="ph-vt-label">' + esc(f.recordedLabel) + '</div></div>');
    } else if (f.pair) {
      for (i = 0; i < f.pair.length; i++) {
        p = f.pair[i];
        h.push('<div class="ph-vt' + (i === 1 ? ' is-rec' : '') + '"><div class="ph-vt-big">' + esc(D.fill(p.big, f)) + '</div>' +
          '<div class="ph-vt-label">' + esc(D.cite(p.label, c.citations)) + '</div>' +
          '<div class="ph-vt-sub">' + esc(D.fill(p.sub, f)) + '</div></div>');
      }
    }
    h.push('</div>');

    h.push('<p class="ph-fc-text">' + esc(D.findingText(c)) + '</p>');
    h.push('<p class="ph-fc-cannot"><span class="ph-fc-cannot-label">What the records cannot prove:</span> ' + esc(D.fill(f.cannotProve, f)) + '</p>');

    if (c.citations.length) {
      h.push('<div class="ph-fc-src"><div class="ph-fc-src-label">Source records</div><ol class="ph-srclist">');
      for (i = 0; i < c.citations.length; i++) {
        rid = c.citations[i];
        rec = D.records[rid];
        if (!rec) { continue; }
        h.push('<li class="ph-src-item"><button type="button" class="ph-src' + (S.openRecord === rid && inEvidence ? ' is-on' : '') +
          '" data-record="' + esc(rid) + '" data-of="' + esc(c.id) + '" aria-pressed="' + (S.openRecord === rid && inEvidence ? 'true' : 'false') + '">' +
          '<span class="ph-src-n">' + (i + 1) + '</span><span class="ph-src-title">' + esc(rec.title) + '</span>' +
          '<span class="ph-src-where">' + esc(rec.where) + '</span></button></li>');
      }
      h.push('</ol></div>');
    }
    h.push('</article>');
    return h.join("");
  }

  function renderAnswer() {
    var a = D.answer(S), h = [], i, checks = D.checksFor(S), qs = D.questionsFor(S);
    h.push(renderBand());
    h.push(renderFlags());
    h.push('<div class="ph-findings" id="findings">');
    for (i = 0; i < a.length; i++) { h.push(findingCard(a[i], false)); }
    h.push('</div>');
    if (checks.length) {
      h.push('<div class="ph-panel"><h2 class="ph-panel-title">Checks before pricing</h2><ul class="ph-list">');
      for (i = 0; i < checks.length; i++) { h.push('<li class="ph-list-item">' + esc(checks[i].text) + '</li>'); }
      h.push('</ul></div>');
    }
    if (qs.length) {
      h.push('<div class="ph-panel"><h2 class="ph-panel-title">Draft questions</h2><ul class="ph-list">');
      for (i = 0; i < qs.length; i++) {
        h.push('<li class="ph-list-item"><span class="ph-to">' + esc(qs[i].to) + '</span> ' + esc(qs[i].text) + '</li>');
      }
      h.push('</ul></div>');
    }
    h.push('<p class="ph-closed">A recommended work split with scored scenarios comes at a later stage.</p>');
    return h.join("");
  }

  /* ------------------------------------------------------ the evidence */

  function compValue(f, cmp) {
    if (f.kind === "time") { return fmt.whole(cmp.weeks) + " " + f.draft.unit; }
    if (f.kind === "rate") { return fmt.rate(cmp.value) + " " + f.draft.unit; }
    return fmt.whole(cmp.value) + " " + f.draft.unit;
  }

  function renderEvidence() {
    var fid = S.openFinding, f = D.findings[fid], c = D.compute(S, fid), h = [], i, cmp, on, proj, key;
    var k = D.kpis(S), flash = S.flashUntil && Date.now() < S.flashUntil;
    h.push('<div class="ph-evidence" id="evidence">');
    h.push('<div class="ph-strip' + (flash ? ' is-flash' : '') + '" id="strip">' +
      '<button type="button" class="ph-link" id="btn-back">← All findings</button>' +
      '<span class="ph-strip-item"><span class="ph-strip-label">In question</span>' +
      '<b class="ph-strip-val">' + fmt.eurK(k.inQuestion) + '</b><span class="ph-strip-sub">' + fmt.pct(k.share) + ' of the draft</span></span>' +
      '<span class="ph-strip-item"><span class="ph-strip-label">This finding</span>' +
      '<b class="ph-strip-val">' + (c.inQuestion > 0 ? fmt.eurK(c.inQuestion) : '—') + '</b><span class="ph-strip-sub">' + esc(lowerFirst(c.confidence)) + ' confidence</span></span>' +
      '<span class="ph-strip-item"><span class="ph-strip-label">Lines checked</span>' +
      '<b class="ph-strip-val">' + k.lines.checked + ' of ' + k.lines.total + '</b></span></div>');
    h.push(findingCard(c, true));
    h.push('<p class="ph-rule"><span class="ph-rule-label">Why this was raised:</span> ' + esc(f.rule) + '</p>');

    if (f.comparables) {
      h.push('<div class="ph-panel ph-comp-panel" id="comparables"><h2 class="ph-panel-title">Comparable work</h2>');
      h.push('<div class="ph-tablewrap"><table class="ph-table ph-comp"><thead><tr>' +
        '<th class="ph-th">Project and work package</th><th class="ph-th">Year · place</th><th class="ph-th">Delivery route</th>' +
        '<th class="ph-th ph-num">Recorded</th><th class="ph-th">What differs from the draft</th><th class="ph-th">Counted</th></tr></thead><tbody>');
      for (i = 0; i < f.comparables.length; i++) {
        cmp = f.comparables[i];
        on = D.isIncluded(S, fid, cmp);
        proj = D.project(cmp.project);
        key = fid + ":" + cmp.id;
        h.push('<tr class="ph-comp-row' + (on ? '' : ' is-off') + '">' +
          '<td class="ph-td"><div class="ph-proj-name">' + esc(proj ? proj.short : cmp.project) + '</div><div class="ph-proj-sub">' + esc(cmp.pkg) + '</div>' +
          (cmp.setAside && !on ? '<span class="ph-setaside">Set aside</span>' : '') + '</td>' +
          '<td class="ph-td">' + (proj ? esc(proj.year) + ' · ' + esc(proj.place) : '') + '</td>' +
          '<td class="ph-td">' + esc(cmp.route) + '</td>' +
          '<td class="ph-td ph-num ph-comp-val">' + esc(compValue(f, cmp)) + '</td>' +
          '<td class="ph-td ph-comp-diff">' + esc(cmp.differs) + '</td>' +
          '<td class="ph-td"><button type="button" class="ph-switch" data-toggle="' + esc(key) + '" aria-pressed="' + (on ? 'true' : 'false') +
          '" aria-label="Count ' + esc(proj ? proj.short : cmp.project) + '"></button></td></tr>');
      }
      h.push('</tbody></table></div></div>');
    }

    if (S.openRecord && D.records[S.openRecord]) { h.push(renderRecord(S.openRecord)); }
    h.push('</div>');
    return h.join("");
  }

  function renderRecord(rid) {
    var r = D.records[rid], src = sourceOf(r.system), h = [], i, j, row;
    h.push('<div class="ph-record ' + (r.kind === "sheet" ? 'is-sheet' : 'is-page') + '" id="record">');
    h.push('<div class="ph-record-head"><div class="ph-record-titles"><div class="ph-record-title">' + esc(r.title) + '</div>' +
      '<div class="ph-record-where">' + esc(r.where) + '</div></div>' +
      (src ? '<span class="ph-chip ph-record-sys">' + esc(src.system) + '</span>' : '') + '</div>');
    if (r.kind === "sheet") {
      h.push('<div class="ph-tablewrap"><table class="ph-grid"><thead><tr>');
      for (j = 0; j < r.columns.length; j++) { h.push('<th class="ph-grid-th">' + esc(r.columns[j]) + '</th>'); }
      h.push('</tr></thead><tbody>');
      for (i = 0; i < r.rows.length; i++) {
        row = r.rows[i];
        h.push('<tr class="ph-grid-row' + (i === r.hit ? ' is-hit' : '') + '">');
        for (j = 0; j < row.length; j++) { h.push('<td class="ph-grid-td">' + esc(row[j]) + '</td>'); }
        h.push('</tr>');
      }
      h.push('</tbody></table></div>');
    } else {
      h.push('<div class="ph-page-doc">');
      if (r.unit) { h.push('<div class="ph-doc-line ph-doc-unit"><span class="ph-doc-a"></span><span class="ph-doc-b"></span><span class="ph-doc-c">' + esc(r.unit) + '</span></div>'); }
      for (i = 0; i < r.lines.length; i++) {
        row = r.lines[i];
        h.push('<div class="ph-doc-line' + (i === r.hit ? ' is-hit' : '') + '"><span class="ph-doc-a">' + esc(row[0]) + '</span>' +
          '<span class="ph-doc-b">' + esc(row[1]) + '</span><span class="ph-doc-c">' + esc(row[2]) + '</span></div>');
      }
      h.push('</div>');
    }
    h.push('</div>');
    return h.join("");
  }

  /* ------------------------------------------------------- Review view */

  var RATE_OPTS = [
    { v: "both", label: "Useful and supported", useful: true, supported: true },
    { v: "useful", label: "Useful, not supported", useful: true, supported: false },
    { v: "no", label: "Not useful", useful: false, supported: false }
  ];

  function renderReview() {
    var h = [], k, a, i, j, c, r, o, on, checks, cr;
    h.push('<div class="ph-page ph-review" data-view="review">');
    if (!S.answered) {
      h.push('<p class="ph-empty">The review opens once a draft has its answer. Ask about a draft first.</p></div>');
      return h.join("");
    }
    k = D.kpis(S);
    a = D.answer(S);
    checks = D.checksFor(S);
    h.push('<p class="ph-review-as">Review as ' + esc(ownerLine()) + '</p>');
    h.push('<div class="ph-review-tiles">' +
      '<div class="ph-tile"><div class="ph-tile-label">Findings supported by records</div>' +
      '<div class="ph-tile-after">' + (k.findings.reviewed ? k.findings.confirmed + ' of ' + k.findings.reviewed : '—') + '</div>' +
      '<div class="ph-tile-sub">' + k.findings.reviewed + ' of ' + k.findings.total + ' findings reviewed</div>' +
      '<span class="ph-chip ph-chip-est">Estimated target: 90%+</span></div>' +
      '<div class="ph-tile"><div class="ph-tile-label">Pre-bid checks rated useful</div>' +
      '<div class="ph-tile-after">' + (k.checks.rated ? k.checks.useful + ' of ' + k.checks.rated : '—') + '</div>' +
      '<div class="ph-tile-sub">' + k.checks.rated + ' of ' + k.checks.total + ' checks rated</div>' +
      '<span class="ph-chip ph-chip-est">Estimated target: 90%+</span></div></div>');

    h.push('<div class="ph-panel"><h2 class="ph-panel-title">Findings</h2><div class="ph-rate-list">');
    for (i = 0; i < a.length; i++) {
      c = a[i];
      r = S.ratings[c.id];
      h.push('<div class="ph-rate-row"><span class="ph-rate-title">' + esc(c.f.title) + '</span>' +
        '<span class="ph-rate-amount">' + (c.inQuestion > 0 ? fmt.eurK(c.inQuestion) : '') + '</span>' +
        '<span class="ph-seg" role="group">');
      for (j = 0; j < RATE_OPTS.length; j++) {
        o = RATE_OPTS[j];
        on = !!r && r.useful === o.useful && r.supported === o.supported;
        h.push('<button type="button" class="ph-seg-btn' + (on ? ' is-on' : '') + '" data-rate="' + esc(c.id) + ':' + o.v +
          '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(o.label) + '</button>');
      }
      h.push('</span></div>');
    }
    h.push('</div><p class="ph-note">If an expert disagrees, the rating stays on record and the team decides.</p></div>');

    h.push('<div class="ph-panel"><h2 class="ph-panel-title">Checks before pricing</h2><div class="ph-rate-list">');
    for (i = 0; i < checks.length; i++) {
      cr = S.checkRatings[checks[i].id];
      h.push('<div class="ph-rate-row"><span class="ph-rate-title">' + esc(checks[i].text) + '</span><span class="ph-seg" role="group">' +
        '<button type="button" class="ph-seg-btn' + (cr === true ? ' is-on' : '') + '" data-check="' + esc(checks[i].id) + ':yes" aria-pressed="' + (cr === true ? 'true' : 'false') + '">Useful</button>' +
        '<button type="button" class="ph-seg-btn' + (cr === false ? ' is-on' : '') + '" data-check="' + esc(checks[i].id) + ':no" aria-pressed="' + (cr === false ? 'true' : 'false') + '">Not useful</button>' +
        '</span></div>');
    }
    h.push('</div></div>');
    h.push('<div class="ph-footbar"><span class="ph-footbar-text">' + checks.length + ' checks and ' + D.questionsFor(S).length +
      ' draft questions leave as one list</span>' +
      '<button type="button" class="ph-btn-fill" id="btn-export">Export the check list</button></div>');
    h.push('</div>');
    return h.join("");
  }

  /* ------------------------------------------------------ export modal */

  function findingTitle(fid) { return D.findings[fid] ? D.findings[fid].title : ""; }

  function renderExport() {
    var m = $("#export"), h = [], checks, qs, i, j, cits, names, cr;
    if (!m) { return; }
    if (!S.exportOpen || !S.answered) { m.hidden = true; m.innerHTML = ""; return; }
    checks = D.checksFor(S);
    qs = D.questionsFor(S);
    h.push('<div class="ph-modal-card" role="dialog" aria-modal="true" aria-label="Alder Wharf pre-bid checks.xlsx">');
    h.push('<div class="ph-file ph-export-file"><span class="ph-file-tag">XLSX</span>Alder Wharf pre-bid checks.xlsx</div>');
    h.push('<div class="ph-tablewrap"><table class="ph-table ph-export-table"><thead><tr>' +
      '<th class="ph-th">Check</th><th class="ph-th">Finding</th><th class="ph-th">Source records</th><th class="ph-th">Rating</th></tr></thead><tbody>');
    for (i = 0; i < checks.length; i++) {
      cits = D.compute(S, checks[i].finding).citations;
      names = [];
      for (j = 0; j < cits.length; j++) { if (D.records[cits[j]]) { names.push(D.records[cits[j]].title); } }
      cr = S.checkRatings[checks[i].id];
      h.push('<tr><td class="ph-td">' + esc(checks[i].text) + '</td><td class="ph-td">' + esc(findingTitle(checks[i].finding)) + '</td>' +
        '<td class="ph-td ph-muted">' + esc(names.join(" · ")) + '</td>' +
        '<td class="ph-td">' + (cr === true ? 'Useful' : cr === false ? 'Not useful' : '—') + '</td></tr>');
    }
    h.push('</tbody></table></div>');
    if (qs.length) {
      h.push('<h3 class="ph-export-h">Draft questions</h3><ul class="ph-list">');
      for (i = 0; i < qs.length; i++) {
        h.push('<li class="ph-list-item"><span class="ph-to">' + esc(qs[i].to) + '</span> ' + esc(qs[i].text) + '</li>');
      }
      h.push('</ul>');
    }
    h.push('<div class="ph-actions ph-export-actions"><button type="button" class="ph-btn-fill" id="btn-download">Download</button></div>');
    h.push('</div>');
    m.innerHTML = h.join("");
    m.hidden = false;
  }

  /* ========================================================== actions
     Each tour step's auto() calls the very same function the click does:
     state first, then tour.after(id). */

  function after(id) { if (tour) { tour.after(id); } }

  function doConfirmLinks() {
    var first = !S.mappingConfirmed;
    S.mappingConfirmed = true;
    S.view = "ask";
    render();
    if (first) { toast("Links confirmed: " + D.projects.length + " projects ready to ask."); }
    after("links");
  }

  function doSend() {
    S.view = "ask";
    S.planShown = true;
    render();
    after("send");
  }

  function doTab(view) {
    S.view = view;
    render();
    if (view === "review") { after("review"); }
  }

  function doTeam(teamId) {
    S.team = validTeam(teamId);
    render();
  }

  function doPlan(pid) {
    S.plan[pid] = S.plan[pid] === false;
    render();
  }

  /* ---- the plan and the run ---- */

  var STAGE_MS = 650;

  function startRun() {
    runGen++;
    var gen = runGen;
    S.view = "ask";
    S.mappingConfirmed = true;
    S.planShown = true;
    S.running = true;
    S.answered = false;
    S.busy = true;
    S.stageDone = 0;
    S.openStages = {};
    S.openFinding = null;
    S.openRecord = null;
    S.exportOpen = false;
    render();
    setTimeout(function () { tick(gen); }, STAGE_MS);
  }

  function tick(gen) {
    if (gen !== runGen) { return; }
    S.stageDone++;
    if (S.stageDone >= D.stages.length) {
      S.stageDone = D.stages.length;
      S.answered = true;
      S.busy = false;
      render();
      if (tour && tour.active && tour.stepId() === "run") { tour.next(); }
      return;
    }
    render();
    setTimeout(function () { tick(gen); }, STAGE_MS);
  }

  function doRun() {
    startRun();
    after("run");
  }

  /* A follow-up as another team: switch the team, reset the answer's
     exclusions and ratings, and run again. */
  function askAs(teamId) {
    S.team = validTeam(teamId);
    S.excluded = {};
    S.admitted = {};
    S.ratings = {};
    S.checkRatings = {};
    S.exported = false;
    S.followAsked = false;
    startRun();
  }

  function doStage(sid) {
    if (!S.answered) { return; }
    S.openStages[sid] = !S.openStages[sid];
    render();
  }

  /* ---- findings, records, comparables ---- */

  function doOpenFinding(fid) {
    S.view = "ask";
    S.openFinding = fid;
    S.openRecord = null;
    render();
    var rp = $("#pane-right");
    if (rp) { rp.scrollTop = 0; }
    after("open");
  }

  function doOpenRecord(rid, fid) {
    if (fid && S.openFinding !== fid) {
      S.openFinding = fid;
    }
    S.openRecord = rid;
    render();
    var rec = $("#record");
    if (rec && rec.scrollIntoView) {
      try { rec.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (err) {}
    }
    after("record");
  }

  function findComparable(fid, cid) {
    var f = D.findings[fid], i;
    if (!f || !f.comparables) { return null; }
    for (i = 0; i < f.comparables.length; i++) { if (f.comparables[i].id === cid) { return f.comparables[i]; } }
    return null;
  }

  function doToggle(key) {
    var parts = key.split(":"), fid = parts[0], cid = parts[1], c = findComparable(fid, cid), comp;
    if (!c) { return; }
    if (c.setAside) { S.admitted[key] = !S.admitted[key]; }
    else { S.excluded[key] = !S.excluded[key]; }
    if (S.openFinding === fid && S.openRecord) {
      comp = D.compute(S, fid);
      if (!inList(comp.citations, S.openRecord)) { S.openRecord = comp.citations.length ? comp.citations[0] : null; }
    }
    S.flashUntil = Date.now() + 1500;
    render();
    toast("Recomputed from the records still counted.");
    after("exclude");
  }

  function doBack() {
    S.openFinding = null;
    S.openRecord = null;
    render();
  }

  /* ---- review and export ---- */

  function doRate(key) {
    var parts = key.split(":"), fid = parts[0], v = parts[1];
    if (v === "both") { S.ratings[fid] = { useful: true, supported: true }; }
    else if (v === "useful") { S.ratings[fid] = { useful: true, supported: false }; }
    else { S.ratings[fid] = { useful: false, supported: false }; }
    render();
    after("rate");
  }

  function doCheck(key) {
    var parts = key.split(":");
    S.checkRatings[parts[0]] = parts[1] === "yes";
    render();
  }

  function doExport() {
    S.exportOpen = true;
    render();
    after("export");
  }

  function doDownload() {
    S.exportOpen = false;
    S.exported = true;
    render();
    toast("Check list exported. The price stays the team’s decision.");
    after("download");
  }

  /* ==== PART 3 ==== */

  /* ===================================================== event delegation */

  var DELEGATE = "[data-view-tab], [data-team], [data-plan], [data-stage], [data-ask-team], [data-open], " +
    "[data-record], [data-toggle], [data-rate], [data-check], [data-act], " +
    "#btn-confirm-links, #btn-send, #btn-run, #btn-back, #btn-export, #btn-download";

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest(DELEGATE) : null;
    if (!t) { return; }
    if (t.getAttribute("aria-disabled") === "true") { return; }
    var id = t.id, v;
    if (id === "btn-confirm-links") { doConfirmLinks(); return; }
    if (id === "btn-send") { doSend(); return; }
    if (id === "btn-run") { doRun(); return; }
    if (id === "btn-back") { doBack(); return; }
    if (id === "btn-export") { doExport(); return; }
    if (id === "btn-download") { doDownload(); return; }
    v = t.getAttribute("data-view-tab"); if (v) { doTab(v); return; }
    v = t.getAttribute("data-team"); if (v) { doTeam(v); return; }
    v = t.getAttribute("data-plan"); if (v) { doPlan(v); return; }
    v = t.getAttribute("data-stage"); if (v) { doStage(v); return; }
    v = t.getAttribute("data-ask-team"); if (v) { askAs(v); return; }
    v = t.getAttribute("data-open"); if (v) { doOpenFinding(v); return; }
    v = t.getAttribute("data-record"); if (v) { doOpenRecord(v, t.getAttribute("data-of")); return; }
    v = t.getAttribute("data-toggle"); if (v) { doToggle(v); return; }
    v = t.getAttribute("data-rate"); if (v) { doRate(v); return; }
    v = t.getAttribute("data-check"); if (v) { doCheck(v); return; }
    v = t.getAttribute("data-act");
    if (v === "draft") { S.draftOpen = !S.draftOpen; render(); return; }
    if (v === "research") { S.researchOpen = !S.researchOpen; render(); return; }
    if (v === "follow") {
      S.followAsked = true; render();
      var fa = $("#follow-answer");
      if (fa && fa.scrollIntoView) { try { fa.scrollIntoView({ block: "nearest" }); } catch (err2) {} }
      return;
    }
  });

  /* ================================================================ tour */

  function stepTarget(sel) { return function () { return $(sel); }; }

  var STEPS = [
    { id: "links", major: 1, side: "top", scroll: "nearest",
      title: "Three past projects are on record",
      body: "Estimates, costs, schedules and contracts from four systems, linked by work package. Records that link to nothing are listed, never guessed. Confirm the links.",
      before: function () { if (S.view !== "history" || S.mappingConfirmed) { S = fresh(S.team); render(); } },
      target: stepTarget("#btn-confirm-links"),
      auto: doConfirmLinks },
    { id: "send", major: 2, side: "bottom",
      title: "Ask before you price the frame",
      body: "The draft bid is attached and read, line by line. Send the estimator’s question.",
      target: stepTarget("#btn-send"),
      auto: doSend },
    { id: "run", major: 2, side: "top", waits: true,
      title: "First, what it will look up",
      body: "Three lookups across the linked history. You could switch one off; run the plan as it stands.",
      target: stepTarget("#btn-run"),
      auto: doRun },
    { id: "band", major: 3, side: "bottom", passive: true,
      title: "What the history puts in question",
      body: "The first number is money: draft lines priced below what past frames recorded. Beside it, the research this replaced, and the checks and findings your experts will rate.",
      target: stepTarget("#band"),
      auto: function () { if (tour) { tour.next(); } } },
    { id: "open", major: 4, side: "left",
      title: "See what the formwork really cost",
      body: "The top finding: the draft’s slab formwork rate sits below both past frames. Open it.",
      target: stepTarget('[data-finding="F1"] .ph-fc-head'),
      auto: function () { doOpenFinding("F1"); } },
    { id: "record", major: 4, side: "left",
      title: "Every number opens its record",
      body: "Two past frames, what each differs in, and the rate each recorded. Open the first source record.",
      target: stepTarget('#evidence [data-finding="F1"] [data-record="r1"]'),
      avoid: stepTarget("#record"),
      auto: function () { doOpenRecord("r1", "F1"); } },
    { id: "exclude", major: 5, side: "left",
      title: "Set aside the job that differs",
      body: "Cedar Quay’s rate carries crane-lifted table forms an eight-storey frame may not use. Switch it off and watch the numbers follow.",
      target: stepTarget('[data-toggle="F1:cq"]'),
      avoid: stepTarget("#comparables"),
      auto: function () { doToggle("F1:cq"); } },
    { id: "review", major: 6, side: "bottom",
      title: "Rate it and take the checks",
      body: "The formwork finding fell, and so did the total. Your own experts now rate every finding: open the review.",
      target: stepTarget("#tab-review"),
      anchor: stepTarget("#pane-left .ph-msg"),
      avoid: stepTarget("#strip"),
      auto: function () { doTab("review"); } },
    { id: "rate", major: 6, side: "bottom",
      title: "Useful, and supported by records?",
      body: "Rate the formwork finding as the estimating lead would: useful, and supported by its records.",
      target: stepTarget('[data-rate="F1:both"]'),
      auto: function () { doRate("F1:both"); } },
    { id: "export", major: 6, side: "top",
      title: "Take the checks into pricing",
      body: "The checks and the draft questions for the client and suppliers leave as one list. The price stays your decision.",
      target: stepTarget("#btn-export"),
      auto: doExport },
    { id: "download", major: 6, side: "top",
      title: "One list, with its records",
      body: "Each check carries its finding, its source records and the expert’s rating. Download it.",
      target: stepTarget("#btn-download"),
      /* Beside the list where the screen has room; above the button where it has none. */
      avoid: function () { return roomBeside() ? $("#export .ph-modal-card") : null; },
      auto: doDownload }
  ];
  function roomBeside() { return window.innerWidth >= 1100; }
  Object.defineProperty(STEPS[STEPS.length - 1], "dock", { enumerable: true, get: function () { return roomBeside() ? "right" : undefined; } });

  /* ---- the end card ---- */

  function openFirstEvidence() {
    var a;
    S.exportOpen = false;
    if (!S.answered) { primeAnswered(); }
    a = D.answer(S);
    S.view = "ask";
    if (a.length) {
      S.openFinding = a[0].id;
      S.openRecord = a[0].citations.length ? a[0].citations[0] : null;
    }
    render();
  }

  function END_CARD() {
    return {
      title: "The history answered, with its records",
      body: "You saw where the draft sits below past work, opened the record behind a number, and overruled a comparison. Now try another team’s question.",
      doors: [
        { id: "planner", label: "Ask as the planner", hint: "", go: function () { askAs("planning"); } },
        { id: "controls", label: "Ask as the cost controller", hint: "", go: function () { askAs("controls"); } },
        { id: "records", label: "Open the source records", hint: "", go: openFirstEvidence }
      ],
      note: "The data is invented; the flow is the product’s."
    };
  }

  /* ---- URL states ---- */

  function primeAnswered() {
    S.mappingConfirmed = true;
    S.view = "ask";
    S.planShown = true;
    S.running = true;
    S.answered = true;
    S.busy = false;
    S.stageDone = D.stages.length;
  }

  function openFindingFor(pref) {
    var a = D.answer(S), i, pick = null;
    for (i = 0; i < a.length; i++) { if (a[i].id === pref) { pick = a[i]; } }
    if (!pick && a.length) { pick = a[0]; }
    return pick;
  }

  var FREE_STATE = PARAMS.get("state") || "start";

  function prime(name) {
    var pick, comp;
    /* "Keep exploring" on the end card goes through the gate's free button,
       which primes the free state: keep the viewer's state instead. */
    if (tour && tour.i >= STEPS.length && name === FREE_STATE) { render(); return; }
    runGen++;
    S = fresh(URL_TEAM);
    if (name === "history-confirmed") {
      S.mappingConfirmed = true;
    } else if (name === "ask") {
      S.mappingConfirmed = true; S.view = "ask";
    } else if (name === "plan") {
      S.mappingConfirmed = true; S.view = "ask"; S.planShown = true;
    } else if (name === "running") {
      S.mappingConfirmed = true; S.view = "ask"; S.planShown = true;
      S.running = true; S.answered = false; S.busy = false; S.stageDone = 3; /* frozen: s1-s3 done, s4 in progress */
    } else if (name === "answer") {
      primeAnswered();
    } else if (name === "evidence" || name === "excluded") {
      primeAnswered();
      pick = openFindingFor("F1");
      if (pick) {
        S.openFinding = pick.id;
        if (name === "excluded" && pick.id === "F1") { S.excluded["F1:cq"] = true; }
        comp = D.compute(S, pick.id);
        if (name === "evidence" && inList(comp.citations, "r1")) { S.openRecord = "r1"; }
        else if (name === "excluded" && inList(comp.citations, "r2")) { S.openRecord = "r2"; }
        else { S.openRecord = comp.citations.length ? comp.citations[0] : null; }
      }
    } else if (name === "review" || name === "export") {
      primeAnswered();
      pick = openFindingFor("F1");
      if (pick) { S.ratings[pick.id] = { useful: true, supported: true }; }
      S.view = "review";
      if (name === "export") { S.exportOpen = true; }
    }
    render();
  }

  var CLICKABLE = TourEngine.DEFAULT_CLICKABLE + ", [data-view-tab], [data-team], [data-plan], [data-stage], " +
    "[data-ask-team], [data-open], [data-record], [data-toggle], [data-rate], [data-check], [data-act]";

  tour = TourEngine.create({
    steps: STEPS,
    busy: function () { return S.busy; },
    clickableSelector: CLICKABLE,
    alwaysAllowSelector: "#export, #toast",
    labels: { exit: "Exit guide", restart: "Restart walkthrough" },
    onStart: function () {
      runGen++;
      S = fresh(URL_TEAM);
      render();
    },
    end: END_CARD()
  });

  /* ================================================================ boot */

  window.DEMO.tour = tour;
  window.DEMO.state = function () { return S; };
  window.DEMO.render = render;

  render();

  TourEngine.boot({
    tour: tour,
    prime: prime,
    clean: function () {
      var a = $("#tour-toggle"), b = $("#tour-pill");
      if (a) { a.hidden = true; }
      if (b) { b.hidden = true; }
      document.body.classList.add("ph-clean");
    },
    defaultState: "answer",
    freeState: FREE_STATE
  });
})();
