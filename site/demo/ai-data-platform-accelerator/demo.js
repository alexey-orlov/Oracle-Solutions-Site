/* AI Data Platform accelerator · the walkthrough.
   One state object S, one render(), event delegation on document.
   Every name, plan line, output and handover line comes from DEMO (data.js),
   computed from the form's inputs, so a change in the form carries through. */
(function () {
  "use strict";

  var D = window.DEMO;
  var tour = null;
  var gen = 0;
  var toastTimer = null;

  function $(sel) { return document.querySelector(sel); }
  function esc(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var SCREENS = [
    { id: "value", t: "Value" },
    { id: "preflight", t: "Check" },
    { id: "form", t: "Form" },
    { id: "run", t: "Run" },
    { id: "outputs", t: "Outputs" },
    { id: "workbench", t: "Workbench" },
    { id: "day2", t: "Day 2" }
  ];

  function fresh() {
    return {
      screen: "value",
      cfg: D.copy(D.defaults),
      drill: null,
      pre: { status: "idle", shown: 0, lines: [], go: null, key: "" },
      run: { status: "idle", shown: 0, lines: [] },
      applied: null,
      replan: null,
      d2: { cluster: "ACTIVE", db: "AVAILABLE", term: [], handover: false, done: {}, torn: false },
      busy: false
    };
  }
  var S = fresh();

  function cfgKey(c) { return [c.prefix, c.region, c.groupMode, c.existingGroup].join("|"); }
  function valid(c) {
    return D.validPrefix(c.prefix) && Number(c.budget) > 0 && Number(c.threshold) > 0 && Number(c.threshold) <= 100 &&
      /^[^@\s]+@example\.com$/.test(c.owner || "") && D.validMembers(c);
  }
  function built() { return S.applied && S.run.status === "done" && !S.d2.torn; }

  function toast(msg) {
    var t = $("#toast");
    if (!t) { return; }
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* A cancellable line-by-line animation. */
  function animate(n, ms, onTick, onDone) {
    var my = gen, i = 0;
    function tick() {
      if (my !== gen) { return; }
      i++;
      onTick(i);
      if (i >= n) { onDone(); return; }
      setTimeout(tick, ms);
    }
    setTimeout(tick, ms);
  }

  /* ================================================================ screens */

  function head(label, title, lede) {
    return '<div><div class="ad-screen-label">' + esc(label) + '</div><h1 class="ad-h1">' + esc(title) + "</h1>" +
      (lede ? '<p class="ad-lede">' + lede + "</p>" : "") + "</div>";
  }

  function seg(cls, from, to) {
    return '<span class="ad-bar-fill ' + cls + '" style="left:' + (from / D.SCALE_MIN * 100).toFixed(2) + "%;width:" +
      ((to - from) / D.SCALE_MIN * 100).toFixed(2) + '%"></span>';
  }
  function barRow(label, segs) {
    return '<span class="ad-bar-row"><span>' + esc(label) + '</span><span class="ad-bar">' + segs.join("") + "</span></span>";
  }

  function tileHTML(m) {
    var open = S.drill === m.id, bars = "";
    if (m.beforeLo) {
      bars = '<span class="ad-bars">' +
        barRow("By hand", [seg("ad-bar-hand", 0, m.beforeLo), seg("ad-bar-range", m.beforeLo, m.beforeHi)]) +
        barRow("Accelerator", (m.afterSegs || []).map(function (s) { return seg(s.kind === "run" ? "ad-bar-run" : "ad-bar-acc", s.from, s.to); })) +
        "</span>";
    } else {
      bars = '<span class="ad-bars" aria-hidden="true"></span>';
    }
    return '<button type="button" class="ad-tile' + (open ? " is-open" : "") + '" data-metric="' + m.id + '" aria-expanded="' + open + '">' +
      '<span class="ad-tile-top"><span class="ad-tile-label">' + esc(m.label) + "</span>" +
      (m.kindWord ? '<span class="ad-chip ad-tile-kind">' + esc(m.kindWord) + "</span>" : "") + "</span>" +
      '<span class="ad-tile-before">' + esc(m.before) + (m.beforeTag ? " · " + esc(m.beforeTag) : "") + "</span>" +
      bars +
      '<span class="ad-tile-after">' + esc(m.after) + "</span>" +
      '<span class="ad-tile-tag">' + esc(m.afterTag) + "</span>" +
      '<span class="ad-tile-open">' + (open ? "Close" : "What produces it") + "</span></button>";
  }

  var STAGE_TAG = { home: "Run · home region", deploy: "Run · deployment region", workbench: "Run · Workbench setup" };

  function drillHTML() {
    var m = S.drill, title, sub, items, note = "";
    if (!m) { return ""; }
    function li(a, b, tag) {
      return '<li class="ad-drill-item"><span class="ad-tick">✓</span><span class="ad-drill-text">' + esc(a) +
        (b ? '<span class="ad-drill-sub">' + esc(b) + "</span>" : "") + "</span>" +
        (tag ? '<span class="ad-stage-tag">' + esc(tag) + "</span>" : "") + "</li>";
    }
    if (m === "time") {
      title = "What the run does instead of the console";
      sub = "By hand, an engineer clicks through each step, each waiting on the last. The run does all of them, unattended.";
      items = D.byHand.map(function (x) {
        var b = x.step === "Team group" && S.cfg.groupMode === "existing" ? "an existing group, used as is" : "";
        return li(x.step, b, STAGE_TAG[x.stage]);
      }).join("");
    } else if (m === "hands") {
      title = "Where the 15 minutes go";
      sub = "All of it before the run starts. The run itself is unattended.";
      items = D.handsOn.map(function (x) { return li(x.step, x.sub, "Hands-on"); }).join("");
    } else if (m === "manual") {
      title = "Set up inside the run, not in the console";
      sub = "The Workbench is the platform's workspace where the team builds. The run sets it up through the platform's own interface.";
      items = D.inRun.map(function (x) { return li(x.step, x.sub, STAGE_TAG.workbench); }).join("");
      note = "Any error fails the run, so a half-built setup never passes as ready.";
    } else {
      title = "The planned one-day demo";
      sub = "Planned: deploy in the morning, demo in the afternoon.";
      items = D.demoDay.map(function (x) { return li(x.step, x.sub, ""); }).join("");
    }
    return '<div class="ad-panel ad-drill" id="drill"><h2 class="ad-panel-title">' + esc(title) + '</h2><p class="ad-panel-sub">' + esc(sub) + "</p>" +
      '<ul class="ad-drill-list' + (m === "time" ? "" : " is-one") + '">' + items + "</ul>" +
      (note ? '<p class="ad-note" style="margin-top:10px">' + esc(note) + "</p>" : "") + "</div>";
  }

  function legendHTML() {
    return '<div class="ad-scale"><span>Full bar = 8 hours</span>' +
      '<span><i class="ad-key ad-bar-hand"></i>By hand</span>' +
      '<span><i class="ad-key ad-bar-range"></i>Up to 8 hours</span>' +
      '<span><i class="ad-key ad-bar-acc"></i>Engineer\'s hands-on</span>' +
      '<span><i class="ad-key ad-bar-run"></i>Unattended run</span></div>';
  }

  function screenValue() {
    return '<div class="ad-page">' +
      head("Before and after", "One AI Data Platform environment: by hand, and with the accelerator",
        "Each number opens what produces it.") +
      '<div class="ad-band" id="band">' + D.metrics.map(tileHTML).join("") + "</div>" +
      legendHTML() +
      drillHTML() +
      '<div class="ad-actions"><button type="button" class="ad-btn-fill" id="btn-start-flow">Watch one environment being built</button></div>' +
      "</div>";
  }

  /* ---- 1 · preflight ---- */
  function preLines(c) {
    var r = D.preflight(c), lines = [];
    lines.push({ cls: "ad-term-cmd", text: "./scripts/preflight.sh --prefix " + c.prefix + " --region " + c.region });
    lines.push({ cls: "ad-term-dim", text: "read-only check of " + D.tenancy.name + ": nothing is created or changed" });
    r.checks.forEach(function (ch) { lines.push({ cls: ch.ok ? "ad-term-ok" : "ad-term-bad", text: (ch.ok ? "✓ " : "✗ ") + ch.text }); });
    lines.push(r.go
      ? { cls: "ad-term-head", text: "GO: safe to start the run" }
      : { cls: "ad-term-bad", text: "NO-GO: stopped before anything was built" });
    return { lines: lines, go: r.go };
  }

  function termHTML(id, title, lines, shown, live) {
    var body = lines.slice(0, shown).map(function (l) {
      return '<div class="ad-term-line ' + (l.cls || "") + '">' + esc(l.text) + "</div>";
    }).join("");
    return '<div class="ad-term" id="' + id + '"><div class="ad-term-bar"><i class="ad-term-dot"></i><i class="ad-term-dot"></i><i class="ad-term-dot"></i><span>' + esc(title) + "</span></div>" +
      '<div class="ad-term-body">' + (body || '<div class="ad-term-prompt">' + esc(D.tenancy.user.split("@")[0]) + "@cloudshell:~/ai-data-platform-accelerator$</div>") +
      (live ? '<span class="ad-cursor"></span>' : "") + "</div></div>";
  }

  function screenPreflight() {
    var p = S.pre, running = p.status === "running", done = p.status === "done";
    var after = "";
    if (done) {
      after = p.go
        ? '<button type="button" class="ad-btn-fill" id="btn-to-form">Next: fill in the form</button>'
        : '<button type="button" class="ad-btn-out" id="btn-to-form">Change the name in the form</button>';
    }
    return '<div class="ad-page">' +
      head("OCI Cloud Shell · preflight check, simplified", "Check the tenancy first",
        "Runs from OCI Cloud Shell, with nothing to install. Read-only: it changes nothing.") +
      '<div class="ad-two-wide">' +
      termHTML("preterm", "OCI Cloud Shell", p.lines, p.shown, running) +
      '<div class="ad-panel"><h2 class="ad-panel-title">What it checks</h2><p class="ad-panel-sub">Answers GO or NO-GO.</p>' +
      '<ul class="ad-checks">' +
      ["Home region and the deployment region", "Administrator rights for the run", "Database (ECPU) and platform quotas", "Name clashes with what already exists"].map(function (t) {
        return '<li class="ad-check"><span class="ad-tick">•</span>' + esc(t) + "</li>";
      }).join("") + "</ul>" +
      '<p class="ad-note" style="margin-top:12px"><b>NO-GO</b> stops before anything is built.</p>' +
      (done ? '<p style="margin:12px 0 0"><span class="ad-verdict ' + (p.go ? "is-go" : "is-nogo") + '">' + (p.go ? "GO" : "NO-GO") + "</span></p>" : "") +
      "</div></div>" +
      '<div class="ad-actions"><button type="button" class="ad-btn-' + (done ? "ghost" : "fill") + '" id="btn-preflight"' + (running ? " disabled" : "") + ">" +
      (done ? "Run it again" : "Run preflight.sh") + "</button>" + after + "</div></div>";
  }

  function doPreflight() {
    if (S.busy) { return; }
    var r = preLines(S.cfg);
    S.pre = { status: "running", shown: 0, lines: r.lines, go: r.go, key: cfgKey(S.cfg) };
    S.busy = true;
    render();
    animate(r.lines.length, 380, function (i) { S.pre.shown = i; render(); }, function () {
      S.pre.status = "done";
      S.busy = false;
      render();
      if (tour && tour.active && tour.stepId() === "preflight") { tour.next(); }
    });
  }

  /* ---- 2 · form ---- */
  function planHTML(c) {
    var stages = D.plan(c);
    return '<h2 class="ad-panel-title">What the run will build</h2><p class="ad-panel-sub">Follows every input in the form.</p>' +
      stages.map(function (st) {
        return '<div class="ad-plan-stage"><div class="ad-plan-head"><span>' + esc(D.stageNames[st.id]) + '</span><span class="ad-plan-where">' + esc(st.where) + "</span></div>" +
          st.items.map(function (it) {
            return '<div class="ad-plan-item' + (it.existing ? " is-existing" : "") + '" data-plan="' + it.key + '"><span class="ad-plan-op">' + (it.existing ? "=" : (it.key === "wait" || it.key === "outputs" ? "·" : "+")) + "</span>" +
              '<span><span class="ad-plan-kind">' + esc(it.kind) + '</span> <span class="ad-plan-name">' + esc(it.name) + "</span></span></div>";
          }).join("") + "</div>";
      }).join("") +
      '<p class="ad-note">Every resource tagged: <span class="ad-mono">' + esc(D.names(c).tags) + "</span></p>";
  }

  function preChip() {
    if (S.pre.status !== "done") { return '<span class="ad-chip ad-chip-amber">Preflight: run it first</span>'; }
    if (S.pre.key !== cfgKey(S.cfg)) { return '<span class="ad-chip ad-chip-amber">Names changed: run the preflight again</span>'; }
    return S.pre.go ? '<span class="ad-chip ad-chip-green">Preflight: GO</span>' : '<span class="ad-chip ad-chip-amber">Preflight: NO-GO</span>';
  }

  function applybarHTML() {
    var ok = valid(S.cfg);
    return '<span class="ad-note">' + (ok ? "Apply starts one run. Nothing is clicked in the console after this." : "Fix the marked input to start the run.") + "</span>" +
      '<button type="button" class="ad-btn-fill" id="btn-apply"' + (ok ? "" : " disabled") + ">Apply</button>";
  }

  function field(label, control, help, wide) {
    return '<div class="ad-field' + (wide ? " is-wide" : "") + '"><span class="ad-field-label">' + esc(label) + "</span>" + control +
      (help ? '<span class="ad-field-help">' + help + "</span>" : "") + "</div>";
  }
  function input(name, val, bad, type) {
    return '<input class="ad-input' + (bad ? " is-bad" : "") + '" data-field="' + name + '" type="' + (type || "text") + '" value="' + esc(val) + '" spellcheck="false" autocomplete="off" aria-label="' + esc(name) + '">';
  }
  function select(name, val, opts) {
    return '<select class="ad-select" data-field="' + name + '">' + opts.map(function (o) {
      return '<option' + (o === val ? " selected" : "") + ">" + esc(o) + "</option>";
    }).join("") + "</select>";
  }
  function sw(name, on, label) {
    return '<span class="ad-toggle-row"><button type="button" class="ad-switch" data-toggle="' + name + '" aria-pressed="' + !!on + '" aria-label="' + esc(label) + '"></button><span>' + esc(on ? "On" : "Off") + "</span></span>";
  }

  function screenForm() {
    var c = S.cfg, n = D.names(c);
    var groups =
      '<div class="ad-group"><h3 class="ad-group-title">Project</h3><div class="ad-fields">' +
        field("Project prefix", input("prefix", c.prefix, !D.validPrefix(c.prefix)), "Names every resource: lowercase letters, digits, hyphens.") +
        field("Parent compartment", select("parent", c.parent, D.tenancy.parents), "") +
        field("Tag: env", input("env", c.env, false), "Tags come from one input; project is set from the prefix.") +
        field("Deployment region", select("region", c.region, D.tenancy.regions), "Access and budget go to the home region, " + esc(D.tenancy.home) + ", on their own.") +
      "</div></div>" +
      '<div class="ad-group"><h3 class="ad-group-title">Team</h3><div class="ad-fields">' +
        field("Team group", '<span class="ad-seg"><button type="button" class="ad-seg-btn' + (c.groupMode === "new" ? " is-on" : "") + '" data-group-mode="new">New group</button><button type="button" class="ad-seg-btn' + (c.groupMode === "existing" ? " is-on" : "") + '" data-group-mode="existing">Existing group</button></span>',
          c.groupMode === "new" ? "Creates <span class=\"ad-mono\">" + esc(n.group) + "</span> with its members." : "Uses the group as is; nothing is created.") +
        (c.groupMode === "existing" ? field("Existing group", select("existingGroup", c.existingGroup, D.tenancy.groups), "") : "") +
        (c.groupMode === "new"
          ? field("Team members", input("members", c.members, !D.validMembers(c)), "Added to the group by the run: no console step afterwards.", true)
          : field("Team members", '<span class="ad-note">Its members keep their access; the run gives the group the Workbench role.</span>', "", true)) +
      "</div></div>" +
      '<div class="ad-group"><h3 class="ad-group-title">Storage and network</h3><div class="ad-fields">' +
        field("Landing bucket", sw("bucket", c.bucket, "Landing bucket"), "OCI Object Storage, for files from outside.") +
        field("Network", '<span class="ad-note">Public endpoints behind mutual TLS and OCI sign-in.</span>', "Private networking: the next version.") +
      "</div></div>" +
      '<div class="ad-group"><h3 class="ad-group-title">Budget</h3><div class="ad-fields">' +
        field("Monthly budget, USD", input("budget", c.budget, !(Number(c.budget) > 0), "number"), "") +
        field("Alert threshold, % of budget", input("threshold", c.threshold, !(Number(c.threshold) > 0 && Number(c.threshold) <= 100), "number"), "") +
        field("Budget owner's e-mail", input("owner", c.owner, !/^[^@\s]+@example\.com$/.test(c.owner || "")), "Gets the alert when spend crosses the threshold.", true) +
      "</div></div>" +
      '<div class="ad-group"><h3 class="ad-group-title">Database</h3><div class="ad-fields">' +
        field("Size", select("dbSize", c.dbSize, [D.defaults.dbSize]), "Smallest by default.") +
        field("Stop and start schedule", sw("schedule", c.schedule, "Database schedule"), "Times in UTC, set in the form.") +
        field("IP allow-list", sw("allowList", c.allowList, "IP allow-list"), "On top of mutual TLS and OCI sign-in.") +
        (c.allowList ? field("Allowed range", input("allowRange", c.allowRange, false), "Example range.") : "") +
      "</div></div>";

    return '<div class="ad-page">' +
      head("OCI Resource Manager · stack form, simplified", "One form",
        "The real form has 37 inputs, smallest sizes by default; the main groups are shown here. Every input carries through to the run, its outputs and the handover.") +
      '<div class="ad-stackbar" id="stackbar"><span>Terraform stack <b class="ad-mono">ai-data-platform-accelerator v1.0</b></span>' +
      '<span class="ad-chip ad-chip-green">Plan tests passed offline, mocked providers</span>' + preChip() + "</div>" +
      '<div class="ad-two-wide"><div class="ad-form">' + groups + "</div>" +
      '<div class="ad-panel ad-plan" id="plan-preview">' + planHTML(c) + "</div></div>" +
      '<div class="ad-applybar" id="applybar">' + applybarHTML() + "</div></div>";
  }

  /* partial update while typing, so the field keeps its focus */
  function liveForm() {
    var p = $("#plan-preview"), a = $("#applybar"), sb = $("#stackbar");
    if (p) { p.innerHTML = planHTML(S.cfg); }
    if (a) { a.innerHTML = applybarHTML(); }
    if (sb) { sb.lastElementChild.outerHTML = preChip(); }
    var pf = document.querySelector('[data-field="prefix"]');
    if (pf) { pf.classList.toggle("is-bad", !D.validPrefix(S.cfg.prefix)); }
    ["budget", "threshold", "owner", "members"].forEach(function (k) {
      var el = document.querySelector('[data-field="' + k + '"]');
      if (!el) { return; }
      var bad = k === "members" ? !D.validMembers(S.cfg) : k === "owner" ? !/^[^@\s]+@example\.com$/.test(S.cfg.owner || "") :
        k === "budget" ? !(Number(S.cfg.budget) > 0) : !(Number(S.cfg.threshold) > 0 && Number(S.cfg.threshold) <= 100);
      el.classList.toggle("is-bad", bad);
    });
  }

  /* ---- 3 · run ---- */
  function runLines(c) {
    var out = [], last = "";
    out.push({ cls: "ad-term-cmd", text: "Apply job started · stack ai-data-platform-accelerator · " + c.prefix });
    D.planLines(c).forEach(function (l) {
      if (l.stage !== last) { out.push({ cls: "ad-term-head", text: D.stageNames[l.stage] + " · " + l.where, stage: l.stage, headOnly: true }); last = l.stage; }
      out.push({ cls: l.stage === "workbench" ? "ad-term-ok" : "", text: l.text, stage: l.stage });
    });
    out.push({ cls: "ad-term-head", text: "Apply job succeeded" });
    return out;
  }

  function screenRun() {
    var r = S.run;
    if (r.status === "idle" || !S.applied) {
      return '<div class="ad-page">' + head("OCI Resource Manager · Apply job, simplified", "One run", "") +
        '<div class="ad-empty"><span>Fill in the form and press Apply to start the run.</span>' +
        '<button type="button" class="ad-btn-out" data-view-tab="form">Open the form</button></div></div>';
    }
    var c = S.applied, total = r.lines.length, frac = total ? r.shown / total : 0;
    var done = r.status === "done";
    var mins = Math.round(frac * 40);
    var stages = D.plan(c).map(function (st) {
      var mine = r.lines.map(function (l, i) { return { l: l, i: i }; }).filter(function (x) { return x.l.stage === st.id && !x.l.headOnly; });
      var seen = mine.filter(function (x) { return x.i < r.shown; }).length;
      var state = seen === 0 ? "wait" : seen < mine.length ? "run" : "ok";
      return '<div class="ad-stage' + (state === "wait" ? " is-wait" : "") + '" data-stage="' + st.id + '"><div class="ad-stage-head">' +
        (state === "run" ? '<span class="ad-spin"></span>' : '<span class="ad-stage-tick">' + (state === "ok" ? "✓" : "○") + "</span>") +
        "<span>" + esc(D.stageNames[st.id]) + '</span><span class="ad-stage-where">' + esc(st.where) + "</span></div>" +
        '<div class="ad-stage-items">' + st.items.map(function (it) {
          return '<div class="ad-stage-item"><b>' + esc(it.name) + "</b> · " + esc(it.detail) + "</div>";
        }).join("") + "</div></div>";
    }).join("");
    return '<div class="ad-page">' +
      head("OCI Resource Manager · Apply job, simplified", "One run",
        "A time-lapse of the Apply job. The engineer's part ended at Apply; the run is unattended.") +
      '<div class="ad-panel ad-job"><span>Job <b class="ad-mono">apply-' + esc(c.prefix) + "</b></span>" +
      '<span class="ad-job-state ' + (done ? "is-ok" : "is-run") + '">' + (done ? "Succeeded" : "In progress") + "</span>" +
      '<div class="ad-clock"><div class="ad-clock-top"><span>Elapsed, time-lapse</span><span class="ad-clock-val" id="clock">' + (done ? "about 40 min" : mins + " min") + "</span></div>" +
      '<div class="ad-clock-track"><div class="ad-clock-fill" style="width:' + (frac * 100).toFixed(1) + '%"></div></div></div></div>' +
      (done ? '<div class="ad-panel ad-summary" id="run-summary"><h2 class="ad-summary-title">Succeeded: the platform is built and the Workbench is set up</h2>' +
        '<p class="ad-note">About 40 minutes, measured in SoftServe test deployments, December 2026. Any error fails the run, so a half-built setup never passes as ready.</p>' +
        '<div class="ad-actions"><button type="button" class="ad-btn-fill" id="btn-see-outputs">See the outputs</button></div></div>' : "") +
      '<div class="ad-two"><div class="ad-stages" id="stages">' + stages + "</div>" +
      termHTML("runlog", "Apply job log", r.lines, r.shown, !done) + "</div></div>";
  }

  function doApply() {
    if (S.busy || !valid(S.cfg)) { return; }
    gen++;
    S.applied = D.copy(S.cfg);
    S.replan = null;
    S.d2 = fresh().d2;
    S.run = { status: "running", shown: 0, lines: runLines(S.applied) };
    S.screen = "run";
    S.busy = true;
    render();
    animate(S.run.lines.length, 330, function (i) { S.run.shown = i; render(); }, function () {
      S.run.status = "done";
      S.busy = false;
      render();
      toast("Run succeeded: the Workbench is ready for the team");
      if (tour && tour.active && tour.stepId() === "apply") { tour.next(); }
    });
  }

  /* ---- 4 · outputs ---- */
  function notBuilt(title, label) {
    var msg = S.d2.torn ? "Torn down: nothing is left in the tenancy. Start a new run from the form." : "Fill in the form and start the run to build the environment.";
    return '<div class="ad-page">' + head(label, title, "") +
      '<div class="ad-empty"><span>' + esc(msg) + '</span><button type="button" class="ad-btn-out" data-view-tab="form">Open the form</button></div></div>';
  }

  function screenOutputs() {
    if (!built()) { return notBuilt("Outputs and resources", "OCI Resource Manager · stack outputs, simplified"); }
    var c = S.applied, n = D.names(c);
    var outs = D.outputs(c).map(function (o) {
      return '<tr><td class="ad-td ad-key-cell">' + esc(o.key) + '</td><td class="ad-td ad-val-cell' + (o.muted || o.key === "next_steps" ? " is-muted" : "") + '">' + esc(o.value) +
        (o.link === "workbench" ? ' <button type="button" class="ad-btn-out ad-btn-small" id="btn-open-wb">Open</button>' : "") + "</td></tr>";
    }).join("");
    var res = D.resources(c).map(function (r) {
      return '<tr><td class="ad-td ad-mono">' + esc(r.name) + '</td><td class="ad-td">' + esc(r.kind) + (r.existing ? ' <span class="ad-muted">(existing)</span>' : "") +
        '</td><td class="ad-td ad-mono ad-muted ad-nowrap">' + esc(r.where) + '</td><td class="ad-td">' + (r.existing ? '<span class="ad-muted">-</span>' : '<span class="ad-tag">' + esc(n.tags) + "</span>") + "</td></tr>";
    }).join("");
    var rp = "";
    if (S.replan) {
      rp = S.replan.length
        ? '<ul class="ad-diff">' + S.replan.map(function (d) {
            return '<li><span class="ad-diff-op ad-diff-' + d.op + '">' + (d.op === "add" ? "to add" : d.op === "remove" ? "to remove" : "to change") + "</span>" + esc(d.text) + "</li>";
          }).join("") + '</ul><div class="ad-actions" style="margin-top:10px"><button type="button" class="ad-btn-fill ad-btn-small" id="btn-apply-diff">Apply these changes</button></div>'
        : '<p class="ad-note" style="margin-top:8px"><b>No changes.</b> The environment matches the inputs.</p>';
    }
    return '<div class="ad-page">' +
      head("OCI Resource Manager · stack outputs, simplified", "Outputs and resources",
        "The run ends with links, IDs and next steps. Links and IDs are masked here; the database password is never printed.") +
      '<div class="ad-stack"><div class="ad-panel" id="outputs-table"><h2 class="ad-panel-title">Stack outputs</h2><p class="ad-panel-sub">Kept with the stack in OCI Resource Manager.</p>' +
      '<div class="ad-tablewrap"><table class="ad-table"><tbody>' + outs + "</tbody></table></div></div>" +
      '<div class="ad-panel"><h2 class="ad-panel-title">In compartment <span class="ad-mono">' + esc(n.compartment) + "</span></h2>" +
      '<p class="ad-panel-sub">Every resource the run created, tagged. Endpoints are public, behind mutual TLS and OCI sign-in' + (c.allowList ? ", with an IP allow-list" : "") + ".</p>" +
      '<div class="ad-tablewrap"><table class="ad-table"><thead><tr><th class="ad-th">Name</th><th class="ad-th">What</th><th class="ad-th">Region</th><th class="ad-th">Tags</th></tr></thead><tbody>' + res + "</tbody></table></div></div></div>" +
      '<div class="ad-panel" id="replan"><h2 class="ad-panel-title">Run the plan again</h2><p class="ad-panel-sub">A re-run changes nothing unless an input does. Change the form, then plan again to see only the difference.</p>' +
      '<button type="button" class="ad-btn-ghost ad-btn-small" id="btn-replan">Plan again</button>' + rp + "</div></div>";
  }

  /* ---- 5 · workbench ---- */
  function screenWorkbench() {
    if (!built()) { return notBuilt("The Workbench, ready for the team", "Oracle AI Data Platform · Workbench, simplified"); }
    var c = S.applied, n = D.names(c), cl = S.d2.cluster === "ACTIVE", db = S.d2.db === "AVAILABLE";
    function card(h, name, lines, extra) {
      return '<div class="ad-wb-card"><span class="ad-wb-card-h">' + esc(h) + '</span><span class="ad-wb-name">' + esc(name) + "</span>" +
        lines.map(function (l) { return '<span class="ad-wb-line">' + l + "</span>"; }).join("") + (extra || "") + "</div>";
    }
    var cards =
      card("Access", n.group + " → AI_DATA_PLATFORM_ADMIN", ["The team can manage everything inside the Workbench."]) +
      card("Catalog", n.catalog, ["The Autonomous AI Lakehouse <span class=\"ad-mono\">" + esc(n.db) + "</span>, connected over mutual TLS.", "Its password is read from OCI Vault."],
        '<span class="ad-wb-status"><i class="ad-dot' + (db ? "" : " is-off") + '"></i>Database ' + (db ? "available" : "stopped") + "</span>") +
      card("Notebook cluster", n.cluster, ["Stops after 15 idle minutes."],
        '<span class="ad-specs"><span class="ad-spec"><span>Runtime</span>Spark 3.5.0</span><span class="ad-spec"><span>Driver</span>2 OCPU · 16 GB</span><span class="ad-spec"><span>Workers</span>1</span></span>' +
        '<span class="ad-wb-status"><i class="ad-dot' + (cl ? "" : " is-off") + '"></i>' + (cl ? "Active" : "Stopped") + "</span>") +
      card("AI models", "Chat and embedding models", ["From OCI Generative AI, reached through the platform's policy. Nothing to deploy."]) +
      (c.bucket ? card("Landing bucket", n.bucket, ["OCI Object Storage, for files from outside, read as external tables or volumes."]) : "");
    return '<div class="ad-page">' +
      head("Oracle AI Data Platform · Workbench, simplified", "The Workbench, ready for the team",
        "The Workbench is the platform's workspace where the team builds: notebooks, catalogs and AI models in one place. All of this was set up inside the run.") +
      '<div class="ad-wb"><div class="ad-wb-side"><div class="ad-wb-ws">Workspace<b>main</b><span class="ad-mono">' + esc(n.platform) + "</span></div>" +
      ["Overview", "Catalogs", "Compute", "Notebooks", "AI models", "Access"].map(function (t, i) {
        return '<span class="ad-wb-nav' + (i === 0 ? " is-on" : "") + '">' + t + "</span>";
      }).join("") + "</div>" +
      '<div class="ad-wb-main" id="wb-main"><div class="ad-wb-grid">' + cards + "</div>" +
      '<p class="ad-note">The team signs in with OCI accounts in <span class="ad-mono">' + esc(n.group) + "</span> and starts building: pipelines, dashboards, AI assistants.</p></div></div>" +
      '<div class="ad-actions"><button type="button" class="ad-btn-fill" id="btn-handover">Hand over to the team</button></div></div>';
  }

  /* ---- 6 · day 2 ---- */
  function screenDay2() {
    if (!S.applied || S.run.status !== "done") { return notBuilt("Hand over, run and exit", "OCI Cloud Shell · day-2 scripts, simplified"); }
    var c = S.applied, d = S.d2, n = D.names(c);
    var rows = D.scripts.map(function (s) {
      var label = "Run";
      if (s.id === "cluster") { label = d.cluster === "ACTIVE" ? "Stop" : "Start"; }
      if (s.id === "db") { label = d.db === "AVAILABLE" ? "Stop" : "Start"; }
      var state = d.done[s.id] ? (s.id === "cluster" ? n.cluster + ": " + d.cluster : s.id === "db" ? n.db + ": " + d.db : "done") : "";
      return '<div class="ad-script" data-row="' + s.id + '"><div><div class="ad-script-file">' + esc(s.file) + '</div><div class="ad-script-what">' + esc(s.what) + "</div>" +
        (state ? '<div class="ad-script-state">' + esc(state) + "</div>" : "") +
        (s.id === "teardown" ? '<div class="ad-script-what" style="margin-top:4px">The platform\'s own catalog compute stays on, and is billed, until the teardown.</div>' : "") +
        '</div><button type="button" class="ad-btn-' + (s.id === "teardown" ? "out" : "ghost") + ' ad-btn-small" data-script="' + s.id + '"' + (S.busy || d.torn ? " disabled" : "") + ">" + label + "</button></div>";
    }).join("");
    var doc = "";
    if (d.handover) {
      var h = D.handover(c);
      doc = '<div class="ad-doc" id="handover-doc"><p class="ad-doc-title">' + esc(h.title) + "</p>" +
        h.parts.map(function (p) {
          return '<div><p class="ad-doc-h">' + esc(p.h) + '</p><ul class="ad-doc-lines">' + p.lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul></div>";
        }).join("") + "</div>";
    }
    var recap = "";
    if (d.torn) {
      recap = '<div class="ad-panel ad-recap" id="recap"><h2 class="ad-panel-title">What one environment took</h2><p class="ad-panel-sub">By hand: 6–8 hours of console work (SoftServe estimate).</p><div class="ad-recap-row">' +
        D.metrics.map(function (m) { return '<div class="ad-recap-item"><b>' + esc(m.after) + "</b>" + esc(m.label) + '<span class="ad-recap-tag">' + esc(m.recapTag) + "</span></div>"; }).join("") +
        "</div></div>";
    }
    return '<div class="ad-page">' +
      head("OCI Cloud Shell · day-2 scripts, simplified", "Hand over, run and exit",
        "Scripts in OCI Cloud Shell hand the environment over, start and stop it, list what exists and remove it.") +
      recap +
      '<div class="ad-two"><div class="ad-scripts" id="scripts">' + rows + "</div>" +
      '<div style="display:grid;gap:12px;min-width:0">' + termHTML("d2term", "OCI Cloud Shell", d.term, d.term.length, S.busy) + doc + "</div></div></div>";
  }

  function scriptLines(id) {
    var r = D.scriptRun(id, S.applied, S.d2);
    var lines = [{ cls: "ad-term-cmd", text: r.cmd }];
    r.lines.forEach(function (t) {
      var cls = /^(PASS|DONE)|done/.test(t) ? "ad-term-ok" : /^\$ /.test(t) ? "ad-term-cmd" : /^> /.test(t) ? "ad-term-head" : "";
      lines.push({ cls: cls, text: t.replace(/^\$ |^> /, "") });
    });
    return { lines: lines, set: r.set || {} };
  }
  function applySet(id, set) {
    var k;
    for (k in set) { if (set.hasOwnProperty(k)) { S.d2[k] = set[k]; } }
    S.d2.done[id] = true;
    if (id === "handover") { S.d2.handover = true; }
  }

  function runScript(id) {
    if (S.busy || S.d2.torn || !S.applied) { return; }
    var r = scriptLines(id), base = S.d2.term.length;
    if (base) { S.d2.term.push({ cls: "ad-term-dim", text: "" }); base++; }
    S.busy = true;
    S.screen = "day2";
    render();
    animate(r.lines.length, id === "teardown" ? 420 : 300, function (i) {
      S.d2.term.push(r.lines[i - 1]);
      render();
    }, function () {
      applySet(id, r.set);
      S.busy = false;
      render();
      if (id === "teardown") { toast("Torn down: nothing left behind"); }
      if (tour && tour.active && tour.stepId() === id) { tour.next(); }
    });
  }

  /* ================================================================ render */

  function render() {
    var tabs = $("#tabs");
    if (tabs) {
      tabs.innerHTML = SCREENS.map(function (s, i) {
        return '<button type="button" class="ad-tab' + (S.screen === s.id ? " is-on" : "") + '" id="tab-' + s.id + '" role="tab" data-view-tab="' + s.id + '" title="' + esc(s.t) + '">' +
          '<span class="ad-tab-n">' + (i + 1) + '</span><span class="ad-tab-t">' + esc(s.t) + "</span></button>";
      }).join("");
    }
    var fn = { value: screenValue, preflight: screenPreflight, form: screenForm, run: screenRun, outputs: screenOutputs, workbench: screenWorkbench, day2: screenDay2 }[S.screen];
    $("#app").innerHTML = fn();
    ["#preterm", "#runlog", "#d2term"].forEach(function (sel) {
      var b = document.querySelector(sel + " .ad-term-body");
      if (b) { b.scrollTop = b.scrollHeight; }
    });
  }

  function goto(id) {
    if (S.screen === id) { return; }
    S.screen = id;
    render();
    var m = $("#app");
    if (m) { m.scrollTop = 0; }
  }

  /* ================================================================ events */

  document.addEventListener("click", function (e) {
    var el = e.target.closest("button");
    if (!el || el.disabled) { return; }
    var v;
    if ((v = el.getAttribute("data-view-tab"))) { goto(v); return; }
    if ((v = el.getAttribute("data-metric"))) {
      S.drill = S.drill === v ? null : v;
      render();
      if (tour) { tour.after("drill"); }
      return;
    }
    if ((v = el.getAttribute("data-toggle"))) {
      S.cfg[v] = !S.cfg[v];
      render();
      if (v === "bucket") { toast(S.cfg.bucket ? "Landing bucket back in the plan" : "Landing bucket removed from the plan"); }
      if (tour && v === "bucket") { tour.after("bucket"); }
      return;
    }
    if ((v = el.getAttribute("data-group-mode"))) { S.cfg.groupMode = v; render(); return; }
    if ((v = el.getAttribute("data-script"))) { runScript(v); if (tour) { tour.after(v); } return; }
    switch (el.id) {
      case "btn-start-flow": goto("preflight"); if (tour) { tour.after("flow"); } break;
      case "btn-preflight": doPreflight(); if (tour) { tour.after("preflight"); } break;
      case "btn-to-form": goto("form"); break;
      case "btn-apply": case "btn-apply-diff": doApply(); if (tour) { tour.after("apply"); } break;
      case "btn-see-outputs": goto("outputs"); if (tour) { tour.after("outputs"); } break;
      case "btn-open-wb": goto("workbench"); if (tour) { tour.after("wb"); } break;
      case "btn-replan": S.replan = D.diff(S.applied, S.cfg); render(); break;
      case "btn-handover": runScript("handover"); if (tour) { tour.after("handover"); } break;
    }
  });

  function onField(e, live) {
    var el = e.target, k = el.getAttribute && el.getAttribute("data-field");
    if (!k) { return; }
    var val = el.value;
    if (k === "prefix") { val = val.trim(); }
    S.cfg[k] = val;
    if (live) { liveForm(); } else { render(); }
  }
  document.addEventListener("input", function (e) { if (e.target.tagName === "INPUT") { onField(e, true); } });
  document.addEventListener("change", function (e) { if (e.target.tagName === "SELECT") { onField(e, false); } });

  /* ================================================================ tour */

  function stepTarget(sel) { return function () { return $(sel); }; }
  function to(id) { return function () { if (S.screen !== id) { S.screen = id; render(); } }; }

  var STEPS = [
    { id: "band", major: 1, side: "bottom", passive: true,
      title: "A working day becomes under an hour",
      body: "By hand, one environment takes 6–8 hours of console work (SoftServe estimate). With the accelerator: about 15 minutes hands-on, then an unattended run of about 40 minutes, under an hour in all.",
      target: stepTarget("#band"),
      auto: function () { if (tour) { tour.next(); } } },
    { id: "drill", major: 1, side: "bottom",
      title: "See what the run replaces",
      body: "Each number opens what produces it. Open the first: the console steps the run does instead.",
      target: stepTarget('[data-metric="time"]'),
      auto: function () { S.drill = "time"; render(); tour.after("drill"); } },
    { id: "flow", major: 1, side: "top",
      title: "Now watch one being built",
      body: "The run does every one of these steps. Follow one environment from the check to the team's first sign-in.",
      target: stepTarget("#btn-start-flow"),
      avoid: stepTarget("#drill"),
      auto: function () { goto("preflight"); tour.after("flow"); } },
    { id: "preflight", major: 2, side: "top", waits: true,
      title: "Check the tenancy first",
      body: "A read-only check in OCI Cloud Shell: home region, administrator rights, quotas, name clashes. A NO-GO stops before anything is built. Run it.",
      before: to("preflight"),
      target: stepTarget("#btn-preflight"),
      auto: function () { doPreflight(); tour.after("preflight"); } },
    { id: "bucket", major: 3, side: "right", scroll: "center",
      title: "Every input carries through",
      body: "Names, team, budget and sizes flow into the run, its outputs and the handover. Switch the landing bucket off and watch it leave the plan.",
      before: to("form"),
      target: stepTarget('[data-toggle="bucket"]'),
      avoid: stepTarget("#plan-preview"),
      auto: function () { S.cfg.bucket = false; render(); tour.after("bucket"); } },
    { id: "apply", major: 3, side: "top", waits: true,
      title: "Start the one run",
      body: "Apply starts the run in OCI Resource Manager. The engineer's hands-on part ends here; the rest is unattended.",
      target: stepTarget("#btn-apply"),
      auto: function () { doApply(); tour.after("apply"); } },
    { id: "rundone", major: 4, side: "bottom", passive: true,
      title: "Built and set up in one run",
      body: "About 40 minutes, measured in SoftServe test deployments. Any error fails the run, so a half-built setup never passes as ready.",
      target: stepTarget("#run-summary"),
      auto: function () { if (tour) { tour.next(); } } },
    { id: "outputs", major: 4, side: "bottom",
      title: "Links, IDs and next steps",
      body: "The run ends with its outputs. Open them.",
      target: stepTarget("#btn-see-outputs"),
      auto: function () { goto("outputs"); tour.after("outputs"); } },
    { id: "wb", major: 5, side: "bottom",
      title: "Open the team's Workbench",
      body: "Links and IDs are masked here. The database password never appears: it stays in OCI Vault. Open the Workbench.",
      target: stepTarget("#btn-open-wb"),
      auto: function () { goto("workbench"); tour.after("wb"); } },
    { id: "wbready", major: 5, side: "top", passive: true,
      title: "Ready for the team",
      body: "The team's role, the database as a catalog, a Spark cluster that stops when idle, and AI models. The team signs in and starts building.",
      target: stepTarget("#wb-main"),
      anchor: stepTarget("#btn-handover"),
      auto: function () { if (tour) { tour.next(); } } },
    { id: "handover", major: 6, side: "top", waits: true,
      title: "Hand over to the team",
      body: "A handover for the team is generated from the run's outputs. Generate it.",
      target: stepTarget("#btn-handover"),
      auto: function () { runScript("handover"); tour.after("handover"); } },
    { id: "smoke", major: 6, side: "right", waits: true,
      title: "Prove the team's rights",
      body: "The smoke test runs as a team member: create, read, update, delete. Run it.",
      before: to("day2"),
      target: stepTarget('[data-script="smoke"]'),
      auto: function () { runScript("smoke"); tour.after("smoke"); } },
    { id: "teardown", major: 6, side: "right", waits: true,
      title: "Exit cleanly",
      body: "Teardown removes everything the run created, including what the platform creates itself, in two steps around the stack's Destroy job. Run it.",
      target: stepTarget('[data-script="teardown"]'),
      auto: function () { runScript("teardown"); tour.after("teardown"); } },
    { id: "recap", major: 6, side: "bottom", passive: true,
      title: "What one environment took",
      body: "About 15 minutes of an engineer's time, then an unattended run of about 40 minutes: a ready platform in under an hour, and nothing left behind after the teardown.",
      target: stepTarget("#recap"),
      auto: function () { if (tour) { tour.next(); } } }
  ];

  function END_CARD() {
    return {
      title: "Try your own setup",
      body: "Change the form and run it again: an existing team group, a name that clashes, the database schedule on. Every screen follows the inputs.",
      doors: [
        { id: "form", label: "Change the form and run again", hint: "", go: function () { gen++; var c = S.cfg; S = fresh(); S.cfg = c; S.screen = "form"; render(); } },
        { id: "clash", label: "Try a name that clashes", hint: "", go: function () { gen++; S = fresh(); S.cfg.prefix = "sandbox"; S.screen = "preflight"; render(); } },
        { id: "value", label: "Open what each number is made of", hint: "", go: function () { S.screen = "value"; S.drill = "hands"; render(); } }
      ],
      note: "The data is synthetic; the flow is the accelerator's."
    };
  }

  /* ================================================================ URL states */

  function fillPre() { var r = preLines(S.cfg); S.pre = { status: "done", shown: r.lines.length, lines: r.lines, go: r.go, key: cfgKey(S.cfg) }; }
  function fillRun(frac) {
    S.applied = D.copy(S.cfg);
    var lines = runLines(S.applied);
    S.run = { status: frac >= 1 ? "done" : "running", shown: Math.round(lines.length * frac), lines: lines };
  }
  function fillScript(id) {
    var r = scriptLines(id);
    if (S.d2.term.length) { S.d2.term.push({ cls: "ad-term-dim", text: "" }); }
    S.d2.term = S.d2.term.concat(r.lines);
    applySet(id, r.set);
  }

  var FREE_STATE = TourEngine.params().get("state") || "value";

  function prime(name) {
    if (tour && tour.i >= STEPS.length && name === FREE_STATE) { render(); return; }
    gen++;
    S = fresh();
    if (name === "drill") { S.drill = "time"; }
    else if (name === "preflight") { S.screen = "preflight"; fillPre(); }
    else if (name === "nogo") { S.screen = "preflight"; S.cfg.prefix = "sandbox"; fillPre(); }
    else if (name === "form") { S.screen = "form"; fillPre(); }
    else if (name === "running") { S.screen = "run"; fillPre(); fillRun(0.55); }
    else if (name === "done") { S.screen = "run"; fillPre(); fillRun(1); }
    else if (name === "outputs") { S.screen = "outputs"; fillPre(); fillRun(1); }
    else if (name === "workbench") { S.screen = "workbench"; fillPre(); fillRun(1); }
    else if (name === "day2") { S.screen = "day2"; fillPre(); fillRun(1); fillScript("handover"); fillScript("smoke"); }
    else if (name === "teardown") { S.screen = "day2"; fillPre(); fillRun(1); fillScript("handover"); fillScript("smoke"); fillScript("teardown"); }
    render();
  }

  var CLICKABLE = TourEngine.DEFAULT_CLICKABLE + ", [data-view-tab], [data-metric], [data-toggle], [data-group-mode], [data-script]";

  tour = TourEngine.create({
    steps: STEPS,
    busy: function () { return S.busy; },
    clickableSelector: CLICKABLE,
    labels: { exit: "Exit guide", restart: "Restart walkthrough" },
    onStart: function () { gen++; S = fresh(); render(); },
    end: END_CARD
  });

  window.DEMO.tour = tour;
  window.DEMO.state = function () { return S; };
  window.DEMO.render = render;
  window.DEMO.prime = prime;

  render();

  TourEngine.boot({
    tour: tour,
    prime: prime,
    clean: function () {
      var a = $("#tour-toggle"), b = $("#tour-pill");
      if (a) { a.hidden = true; }
      if (b) { b.hidden = true; }
      document.body.classList.add("ad-clean");
    },
    defaultState: "value",
    freeState: FREE_STATE
  });
})();
