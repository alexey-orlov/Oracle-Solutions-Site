/* demo.js — Vehicle exception review walkthrough.
 * Built on tour-engine.js. Every number on screen comes from VER.kpis(decisions),
 * VER.flagsFor(decisions, chosenBy, seen), VER.effectOf() or the data itself.
 * The site's current state (each case's `today`) never mutates: `decisions`
 * holds the outcome per case, `chosenBy` says whether a person recorded it.
 */
(function () {
  "use strict";

  var V = window.VER;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[ch];
    });
  }
  var FAST = TourEngine.params().get("fast") === "1";
  var CUR = V.site.currency;
  var MINUS = "−";

  function eur(n) { return CUR + n.toFixed(2); }
  function num(n) { return n.toLocaleString("en-US"); }
  function mins(n) { return (Math.round(n * 10) / 10) + " min"; }
  function signedEur(d) { return d === 0 ? "No change" : (d < 0 ? MINUS : "+") + CUR + Math.abs(d).toFixed(2); }
  function relPct(a, b) { if (!b) return ""; var r = Math.round((a - b) / b * 100); return (r < 0 ? MINUS : "+") + Math.abs(r) + "%"; }
  function camPlace(id) { var c = V.cameras.filter(function (x) { return x.id === id; })[0]; return c ? c.place : ""; }
  function timeOf(t) { return String(t).split(" ").pop(); }

  /* ---- state ---- */
  var S = {
    screen: "overview", ran: false, busy: false,
    decisions: {}, chosenBy: {},
    ev: 0, wide: false,
    kpi: null, zone: "all", open: null, frame: {}, checked: {}, seen: {},
    escalated: {}, notes: {}, noteOpen: {}, actions: {}, exported: {}, record: null
  };
  var lastStrip = null;

  function kpisNow() { return V.kpis(S.decisions); }
  function flagsNow() { return V.flagsFor(S.decisions, S.chosenBy, S.seen); }
  function reviewCases() { return V.cases.filter(function (c) { return !c.auto; }); }
  /* Cases a person still has to look at: not recorded by one, or held. */
  function toReview() {
    if (!S.ran) return 0;
    var held = heldIds();
    return reviewCases().filter(function (c) { return S.chosenBy[c.id] !== "person" || held.indexOf(c.id) !== -1; }).length;
  }
  function phone() { return innerWidth < 900; }
  function weekLower() { return V.site.week.charAt(0).toLowerCase() + V.site.week.slice(1); }

  /* ---- drawn camera frames ---- */
  function plateText(v) {
    if (!v.plate) return "No plate";
    var t = v.plate + " · " + Math.round(v.read * 100) + "%";
    return v.trailer ? t + " · trailer " + v.trailer : t;
  }
  /* subject: the followed visit or a case; i: the event index */
  function frameFor(subject, i, mini) {
    var ev = subject.events[i], v = subject.vehicle;
    var o = { vehicle: v, box: ev.box, cam: ev.cam, place: camPlace(ev.cam), t: ev.t, mini: !!mini };
    o.plateText = ev.scene === "till" ? (v.plate || "No plate") : plateText(v);
    if (v.plate && v.plate.indexOf("?") !== -1) o.glare = ev.scene === "entrance";
    var pc = subject.plateCheck;
    if (pc) {
      /* The car carries one real plate: every frame prints it, under the glare
         at the entrance. Each frame's chip shows what that camera read. */
      o.platePrint = pc.plate;
      if (isCheckCam(subject, i)) {
        o.glare = false;
        o.plateText = pc.plate + " · read clean";
      } else if (ev.read) {
        o.plateText = ev.read + (o.glare ? " · glare" : "");
      }
    }
    o.photo = V.photoFor(subject, i);
    return V.frame(ev.scene, o);
  }
  /* A frame from the camera that read the plate clean (the check frame and
     any other event on the same camera). */
  function isCheckCam(c, i) {
    return !!c.plateCheck && c.events[i].cam === c.events[c.plateCheck.event].cam;
  }

  var CAR_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" class="vicon"><path d="M4 15v-3l2-5h12l2 5v3"/><path d="M3 15h18v3H3z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>';

  /* ---- site overview ---- */
  function renderOverview() {
    var F = V.followed, ev = F.events[S.ev], k = kpisNow();
    $("#operator-site").textContent = V.site.code;
    $("#week-title").textContent = V.site.week;
    $("#week-helper").textContent = S.ran
      ? num(k.visits) + " visits checked · " + num(V.week.matched) + " matched · " + V.week.toReview + " to review · " + V.week.clearedItself + " cleared itself"
      : num(V.week.visits) + " visits at " + V.site.code + ", ready to check";
    var btn = $("#btn-run");
    btn.disabled = S.ran || S.busy;
    btn.textContent = S.ran ? "Week checked" : S.busy ? "Checking…" : "Check " + weekLower();

    $("#ov-grid").classList.toggle("is-wide", S.wide);
    var ex = $("#btn-expand");
    ex.setAttribute("aria-label", S.wide ? "Close camera view" : "Expand the camera view");
    ex.title = S.wide ? "Close camera view" : "Expand the camera view";
    ex.classList.toggle("is-on", S.wide);
    ex.innerHTML = S.wide
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10h-6V4M4 14h6v6M14 10l7-7M10 14l-7 7"/></svg><span>Close camera view</span>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>';
    $("#ex-empty-helper").textContent = "Check " + weekLower() + " on the site overview to see what doesn't add up.";
    $("#cam-main").innerHTML = frameFor(F, S.ev, false);
    var cams = [];
    F.events.forEach(function (e, n) { if (cams.map(function (c) { return c.cam; }).indexOf(e.cam) === -1) cams.push({ cam: e.cam, i: n }); });
    $("#cam-strip").innerHTML = cams.map(function (c) {
      var at = ev.cam === c.cam ? S.ev : c.i;
      return '<button type="button" class="thumb' + (ev.cam === c.cam ? " is-on" : "") + '" data-cam="' + esc(c.cam) + '" data-ev="' + c.i + '">' +
        frameFor(F, at, true) + "<span><b>" + esc(c.cam) + "</b>" + esc(camPlace(c.cam)) + "</span></button>";
    }).join("");
    $("#cam-caption").textContent = ev.title + " · " + ev.detail;

    var till = F.events.filter(function (e) { return e.tag === "Till"; })[0];
    var last = F.events[F.events.length - 1];
    var matchedSel = ev.tag === "Rules" && ev.box === "matched";
    var payHl = ev.tag === "Till" || matchedSel;
    var fuel = F.session.what.split(" · ").pop();
    var h = [];
    h.push('<div class="vhead">' + CAR_ICON + "<b>" + esc(F.vehicle.colour) + '</b><span class="plate">' + esc(F.vehicle.plate) +
      " <small>" + Math.round(F.vehicle.read * 100) + '%</small></span><span class="done">✓ Visit complete</span></div>');
    h.push('<div class="tiles">' +
      '<div class="tile"><span>Pump</span><b>' + esc(F.place.replace(/^Pump /, "")) + "</b></div>" +
      '<div class="tile"><span>Session</span><b>' + esc(F.session.id) + "</b></div>" +
      '<div class="tile"><span>Fuel dispensed</span><b>' + esc(fuel) + "</b></div>" +
      '<div class="tile is-paid' + (payHl ? " is-hl" : "") + '"><span>Payment</span><b>' + eur(F.payment.amount) + "</b></div></div>");
    if (matchedSel) {
      h.push('<div class="matchline">' + esc(F.payment.id) + " matched to " + esc(F.session.id) + " · " + eur(F.payment.amount) + "</div>");
    }
    h.push('<div><p class="sub-label">Saved evidence</p><div class="evid">' + cams.map(function (c) {
      return '<button type="button" class="thumb' + (ev.cam === c.cam ? " is-on" : "") + '" data-cam="' + esc(c.cam) + '" data-ev="' + c.i + '">' +
        frameFor(F, c.i, true) + "<span>" + esc(camPlace(c.cam)) + "</span></button>";
    }).join("") + "</div></div>");
    h.push('<dl class="rows">' +
      "<div><dt>Transaction</dt><dd>" + esc(F.payment.id) + " · " + esc(F.payment.status) + "</dd></div>" +
      "<div><dt>Paid at</dt><dd>" + esc(till ? timeOf(till.t) : "—") + "</dd></div>" +
      "<div><dt>Vehicle exited</dt><dd>" + esc(timeOf(last.t)) + "</dd></div></dl>");
    $("#details-body").innerHTML = h.join("");

    $("#ov-frames").textContent = F.events.length + " saved frames";
    $("#ov-events").innerHTML = F.events.map(function (e, n) { return evRow(e, n, S.ev === n, "data-ev"); }).join("");
  }

  function evRow(e, n, on, attr) {
    return '<li><button type="button" class="ev' + (on ? " is-on" : "") + '" ' + attr + '="' + n + '">' +
      "<time>" + esc(e.t) + '</time><span class="chip tag t-' + esc(e.tag) + '">' + esc(e.tag) + "</span>" +
      '<span class="t-title">' + esc(e.title) + '<span class="t-detail">' + esc(e.detail) + "</span></span></button></li>";
  }

  /* ---- the value band ---- */
  function stackOf(k) {
    var T = k.revenueTotal || 1;
    var segs = [["s-lost", k.writtenOff, "Written off"], ["s-pursued", k.pursued, "Pursued"],
      ["s-debt", k.debts, "Kept as debts"], ["s-kept", k.prevented, "Paid or billed"]];
    return '<span class="stack" aria-hidden="true">' + segs.map(function (s) {
      return s[1] > 0 ? '<span class="' + s[0] + '" style="width:' + (s[1] / T * 100).toFixed(2) + '%"></span>' : "";
    }).join("") + '</span><span class="stack-key">' + segs.filter(function (s) { return s[1] > 0; }).map(function (s) {
      return '<span class="' + s[0] + '">' + s[2] + " " + eur(s[1]) + "</span>";
    }).join("") + "</span>";
  }

  function tilesOf(b, a) {
    var dShare = Math.round((a.disputesLostShare - b.disputesLostShare) * 100);
    var dStaff = a.staffMedian - b.staffMedian;
    return [
      { id: "writtenOff", label: "Revenue written off", before: eur(b.writtenOff), after: eur(a.writtenOff),
        delta: a.writtenOff === b.writtenOff ? "No change" : signedEur(a.writtenOff - b.writtenOff) + " · " + relPct(a.writtenOff, b.writtenOff),
        worse: a.writtenOff > b.writtenOff,
        help: "Of " + eur(a.revenueTotal) + " unpaid or unmatched, across " + a.revenueCount + " visits", extra: stackOf(a) },
      { id: "disputes", label: "Charges lost in disputes", before: b.disputesLostPct + "%", after: a.disputesLostPct + "%",
        delta: dShare === 0 ? "No change" : (dShare < 0 ? MINUS : "+") + Math.abs(dShare) + " pts", worse: dShare > 0,
        help: eur(a.disputesLost) + " of " + eur(a.disputedTotal) + " disputed" },
      { id: "staff", label: "Staff time per incident", before: mins(b.staffMedian), after: mins(a.staffMedian),
        delta: dStaff === 0 ? "No change" : (dStaff < 0 ? MINUS : "+") + mins(Math.abs(dStaff)), worse: dStaff > 0,
        help: "Median per exception, from first look to recorded outcome" },
      { id: "caught", label: "Unpaid visits caught before staff report them", small: true,
        before: String(b.caughtFirst), after: String(a.caughtFirst),
        delta: a.caughtFirst === b.caughtFirst ? "No change" : (a.caughtFirst > b.caughtFirst ? "+" : MINUS) + Math.abs(a.caughtFirst - b.caughtFirst),
        worse: a.caughtFirst < b.caughtFirst, help: "Flagged by the system before any staff report, across the " + a.revenueCount + " unpaid or unmatched visits" }
    ];
  }

  function tileHtml(t) {
    return '<button type="button" class="kpi' + (t.small ? " small" : "") + (S.kpi === t.id ? " is-selected" : "") + '" id="kpi-' + t.id + '" data-kpi="' + t.id + '">' +
      '<span class="k-label">' + esc(t.label) + "</span>" +
      '<span class="k-vals"><span class="k-before">' + esc(t.before) + '</span><span class="k-arrow">→</span><span class="k-after">' + esc(t.after) + "</span></span>" +
      '<em class="k-delta' + (t.worse ? " is-worse" : "") + '">' + esc(t.delta) + "</em>" +
      '<span class="k-help">' + esc(t.help) + "</span>" + (t.extra || "") + "</button>";
  }

  function renderBand() {
    var band = $("#band");
    band.hidden = !S.ran || !!S.open;
    if (band.hidden) return;
    var b = V.kpis({}), a = kpisNow(), tiles = tilesOf(b, a);
    var recorded = reviewCases().filter(function (c) { return S.chosenBy[c.id] === "person"; }).length;
    var waiting = heldIds().length;
    var byHand = " <em>(" + num(V.proofChecks.labelledSet) + " visits checked by hand)</em>";
    band.innerHTML =
      '<div class="band-head"><div><b>' + esc(V.site.week) + ': same visits, two ways</b>' +
      '<span class="helper band-count" id="band-count">' + recorded + (recorded === 1 ? " outcome" : " outcomes") + " recorded · " +
      waiting + (waiting === 1 ? " waits" : " wait") + " for a person</span></div>" +
      '<span class="band-legend"><span class="lg-today">As handled today</span>→<b>With the checks</b></span></div>' +
      '<div class="kpis">' + tiles.slice(0, 3).map(tileHtml).join("") + "</div>" +
      '<div class="band-foot">' + tileHtml(tiles[3]) +
      '<div class="proof" id="proof"><b>Technical checks the pilot must pass</b><ul>' +
      "<li>Plates read right <strong>" + a.platesRightPct + "%</strong>" + byHand + "</li>" +
      "<li>Visits matched right <strong>" + a.visitsRightPct + "%</strong>" + byHand + "</li>" +
      "<li>False alerts <strong>" + a.falsePer1000 + "</strong> per 1,000 visits</li>" +
      "<li>Alert on screen <strong>" + a.alertSeconds + " s</strong> after exit (median)</li></ul></div></div>";
  }

  /* ---- case status, computed from decisions and flags ---- */
  function heldIds() {
    var ids = [];
    flagsNow().forEach(function (f) { if (f.decision && ids.indexOf(f.caseId) === -1) ids.push(f.caseId); });
    return ids;
  }
  function statusOf(c) {
    if (!S.ran) return { cls: "auto", label: "Not checked" };
    if (c.auto) return { cls: "auto", label: V.outcomes.cleared.label };
    if (heldIds().indexOf(c.id) !== -1) return { cls: "needs", label: "Needs review" };
    if (S.chosenBy[c.id] === "person") return { cls: "recorded", label: "Outcome recorded" };
    return { cls: "proposed", label: "Proposed" };
  }
  function statusChips(c) {
    var st = statusOf(c);
    return '<span class="chip ' + st.cls + '">' + st.label + "</span>" +
      (S.escalated[c.id] ? ' <span class="chip esc">Escalated to manager</span>' : "");
  }
  function outcomeLabel(c) { var d = S.decisions[c.id]; return d ? V.outcomes[d].label : "As handled today"; }
  function plateChip(v) {
    if (!v.plate) return '<span class="plate">No plate</span>';
    return '<span class="plate' + (v.read < 0.9 ? " is-low" : "") + '">' + esc(v.plate) + " <small>" + Math.round(v.read * 100) + "%</small></span>";
  }
  /* Once a person has checked the clean frame, the case carries that read. */
  function plateChipOf(c) {
    if (c.plateCheck && S.seen[c.id]) return '<span class="plate">' + esc(c.plateCheck.plate) + " <small>read clean</small></span>";
    return plateChip(c.vehicle);
  }
  /* A case still held for a person shows what confirming would do. */
  function isHeld(c) { return S.ran && heldIds().indexOf(c.id) !== -1; }
  function effectText(c) {
    var d = S.decisions[c.id];
    if (!d) return "";
    var line = V.effectOf(c.id, d).line;
    return isHeld(c) ? "If confirmed: " + line.charAt(0).toLowerCase() + line.slice(1) : line;
  }
  function effectGood(c, d) {
    if (!d) return false;
    var m = V.outcomes[d].money;
    if (c.money === "revenue") return m === "pursued" || m === "debt" || m === "kept";
    if (c.money === "dispute") return m === "disputeKept";
    return !(c.paidInFact && (m === "pursued" || m === "debt"));
  }
  function caseFlags(c) { return flagsNow().filter(function (f) { return f.caseId === c.id; }); }

  /* ---- drill-down: the visits behind each number ---- */
  var DRILL = {
    writtenOff: { title: "Behind revenue written off", help: "Each visit's rule, the outcome and what it changed",
      rows: function () { return V.cases.filter(function (c) { return c.money === "revenue"; }); } },
    disputes: { title: "Behind charges lost in disputes", help: "Each disputed charge, the outcome and what it changed",
      rows: function () { return V.cases.filter(function (c) { return c.money === "dispute"; }); } },
    staff: { title: "Behind staff time per incident", help: "Minutes today against minutes on the review screen",
      rows: function () { return reviewCases(); } },
    caught: { title: "Behind unpaid visits caught first", help: "Which unpaid visits the system flagged before any staff report",
      rows: function () { return V.cases.filter(function (c) { return c.money === "revenue"; }); } }
  };
  function drillRow(c) {
    var d = S.decisions[c.id], eff, cls = "";
    if (S.kpi === "staff") {
      eff = (c.today.staffMin ? mins(c.today.staffMin) + " today" : "Not handled today") + " → " + mins(c.reviewMin) + " on the review screen";
      cls = c.reviewMin < c.today.staffMin ? "is-good" : "";
    } else if (S.kpi === "caught") {
      eff = c.flaggedFirst ? "Flagged before any staff report" : "Staff reported it first";
      cls = c.flaggedFirst ? "is-good" : "";
    } else {
      eff = d ? effectText(c) : "As today: " + c.today.how;
      cls = effectGood(c, d) ? "is-good" : "is-bad";
    }
    var fl = caseFlags(c).map(function (f) { return '<span class="d-flag">' + esc(f.text) + "</span>"; }).join("");
    return '<li><button type="button" class="d-row" data-open="' + c.id + '">' +
      '<span class="d-id"><b>' + esc(c.ref) + '</b><span class="sub">' + esc(c.place) + " · " + esc(c.day + " " + c.time) + "</span></span>" +
      "<span>" + plateChipOf(c) + '<span class="sub">' + esc(c.rule) + "</span></span>" +
      '<span class="d-out"><span>' + esc(outcomeLabel(c)) + " " + statusChips(c) + '</span><span class="d-eff ' + cls + '">' + esc(eff) + "</span></span>" +
      fl + "</button></li>";
  }
  function renderDrill() {
    var p = $("#drill");
    p.hidden = !S.ran || !!S.open || !S.kpi;
    if (p.hidden) { p.innerHTML = ""; return; }
    var D = DRILL[S.kpi];
    p.innerHTML = '<div class="panel-head"><div><h2>' + esc(D.title) + '</h2><span class="helper">' + esc(D.help) + "</span></div>" +
      '<button type="button" class="small" data-act="close-drill">Close</button></div>' +
      '<ul class="drill-list">' + D.rows().map(drillRow).join("") + "</ul>";
  }

  /* ---- the queue ---- */
  var ZONES = [["all", "All"], ["fuel", "Fuel"], ["truck", "Truck lanes"], ["ev", "Chargers"], ["wash", "Wash"]];
  function queueCases() {
    var held = heldIds();
    return reviewCases().filter(function (c) { return S.zone === "all" || c.zone === S.zone; }).sort(function (a, b) {
      var ha = held.indexOf(a.id) !== -1 ? 0 : 1, hb = held.indexOf(b.id) !== -1 ? 0 : 1;
      return ha - hb || b.amount - a.amount;
    });
  }
  function renderQueue() {
    var p = $("#queue-panel");
    p.hidden = !S.ran || !!S.open;
    if (p.hidden) { p.innerHTML = ""; return; }
    var held = heldIds();
    var proposed = reviewCases().filter(function (c) { return S.chosenBy[c.id] === "system" && held.indexOf(c.id) === -1; }).length;
    var rows = queueCases().map(function (c) {
      var by = S.chosenBy[c.id] === "person" ? "Site operator" : "System's call";
      var alert = c.kind === "unpaid" ? "No matching payment found · " + c.place : c.rule;
      return '<tr class="clickable' + (held.indexOf(c.id) !== -1 ? " is-needs" : "") + '" data-case="' + c.id + '">' +
        '<td><b>' + esc(c.ref) + '</b><span class="q-sub">' + esc(c.place) + " · " + esc(c.day + " " + c.time) + "</span></td>" +
        "<td>" + plateChipOf(c) + '<span class="q-sub">' + esc(c.vehicle.colour) + "</span></td>" +
        "<td>" + esc(V.kinds[c.kind].label) + '<span class="q-sub">' + esc(alert) + "</span></td>" +
        '<td class="amt">' + (c.amount ? eur(c.amount) : "—") + "</td>" +
        "<td>" + esc(outcomeLabel(c)) + '<span class="q-sub">' + by + "</span></td>" +
        "<td>" + statusChips(c) + "</td></tr>";
    }).join("");
    var auto = V.cases.filter(function (c) { return c.auto; }).map(function (c) {
      var l = V.outcomes.cleared.line;
      return c.ref + " cleared itself: " + l.charAt(0).toLowerCase() + l.slice(1) + ".";
    }).join(" ");
    p.innerHTML = '<div class="panel-head"><h2>Exceptions to review</h2>' +
      '<div class="zones" role="tablist" aria-label="Zones">' + ZONES.map(function (z) {
        return '<button type="button" role="tab" data-zone="' + z[0] + '" aria-selected="' + (S.zone === z[0]) + '">' + z[1] + "</button>";
      }).join("") + "</div>" +
      '<div class="q-actions"><span class="helper">' + proposed + " proposed · " + held.length + " need review</span>" +
      '<button type="button" class="primary" id="btn-bulk"' + (proposed ? "" : " disabled") + ">Confirm the rest</button></div></div>" +
      '<div class="table-wrap"><table class="queue"><thead><tr><th>Case</th><th>Vehicle</th><th>Exception</th><th class="amt">Amount</th><th>Outcome</th><th>Status</th></tr></thead><tbody>' +
      (rows || '<tr><td colspan="6" class="helper">No exceptions in this zone.</td></tr>') + "</tbody></table></div>" +
      '<p class="q-note">' + esc(auto) + "</p>";
  }

  /* ---- one case: the review screen, and the read-only record in History ---- */
  function defaultFrame(c) {
    /* A plate-check case opens on the entrance frame, so the person opens
       the clean read themselves. */
    if (c.plateCheck) return 0;
    var idx = 0;
    c.events.forEach(function (e, n) { if (e.tag === "Rules") idx = n; });
    return idx;
  }
  function frameIdx(c) { return S.frame[c.id] != null ? S.frame[c.id] : defaultFrame(c); }
  function stripHtml() {
    var b = V.kpis({}), a = kpisNow();
    var cells = [
      ["Revenue written off", eur(b.writtenOff), eur(a.writtenOff), a.writtenOff],
      ["Charges lost in disputes", b.disputesLostPct + "%", a.disputesLostPct + "%", a.disputesLostPct],
      ["Staff time per incident", mins(b.staffMedian), mins(a.staffMedian), a.staffMedian]
    ];
    var html = '<div class="rv-strip" id="rv-strip">' + cells.map(function (x, n) {
      var flash = lastStrip && lastStrip[n] !== x[3];
      return '<div class="' + (flash ? "is-flash" : "") + '"><span>' + x[0] + "</span><s>" + esc(x[1]) + "</s><b>" + esc(x[2]) + "</b></div>";
    }).join("") + "</div>";
    lastStrip = cells.map(function (x) { return x[3]; });
    return html;
  }
  function caseView(c, ro) {
    var fi = frameIdx(c), ev = c.events[fi], d = S.decisions[c.id], st = statusOf(c), h = [];
    h.push('<div class="rv-head"><button type="button" class="ghost" data-act="' + (ro ? "back-history" : "back") + '">← Back to ' + (ro ? "history" : "exceptions") + "</button>" +
      '<div class="grow"><h2>' + (ro ? "Exception record" : "Exception review") + " · " + esc(c.ref) + '</h2><span class="helper">' +
      esc(V.kinds[c.kind].label) + " · " + esc(c.place) + " · " + esc(c.day + " " + c.time) + "</span></div>" + statusChips(c) +
      (ro ? '<button type="button" data-act="reopen">Reopen the case</button>' : "") + "</div>");
    if (!ro) h.push(stripHtml());

    var left = '<div class="rv-col"><div class="panel" id="rv-evidence"><div class="panel-head"><h2>Saved evidence</h2><span class="helper">' + c.events.length + " saved frames</span></div>" +
      '<div class="cam-main" id="rv-main-frame">' + frameFor(c, fi, false) + "</div>" +
      '<div class="rv-thumbs">' + c.events.map(function (e, n) {
        return '<button type="button" class="thumb' + (n === fi ? " is-on" : "") + '" data-frame="' + n + '">' + frameFor(c, n, true) +
          "<span>" + esc(camPlace(e.cam)) + "</span></button>";
      }).join("") + "</div>" +
      '<p class="cam-caption">' + esc(ev.title + " · " + ev.detail) + "</p></div>" +
      '<div class="panel"><div class="panel-head"><h2>Event timeline</h2></div><ol class="events">' +
      c.events.map(function (e, n) { return evRow(e, n, n === fi, "data-frame"); }).join("") + "</ol></div></div>";

    var v = c.vehicle, dl = [];
    dl.push("<dt>Vehicle</dt><dd>" + plateChipOf(c) + " " + esc(v.colour) + "</dd>");
    if (v.reads) {
      dl.push('<dt>Plate reads</dt><dd><span class="reads">' + v.reads.map(function (r) { return '<span class="plate is-low">' + esc(r) + "</span>"; }).join("") + "</span>" +
        (S.seen[c.id] && c.plateCheck ? '<span class="clean-read">' + esc(camPlace(c.events[c.plateCheck.event].cam)) + " frame: " + esc(c.plateCheck.plate) + ", read clean</span>" : "") + "</dd>");
    }
    if (v.trailer) dl.push("<dt>Trailer</dt><dd>" + esc(v.trailer) + "</dd>");
    dl.push("<dt>Session</dt><dd>" + esc(c.place) + " · " + esc(c.session.id) + " · " + esc(c.session.what) + "</dd>");
    dl.push("<dt>Amount</dt><dd><b>" + (c.amount ? eur(c.amount) : "—") + "</b></dd>");
    dl.push("<dt>Rule</dt><dd>" + esc(c.rule) + "</dd>");
    dl.push("<dt>Why</dt><dd>" + esc(c.why) + "</dd>");
    var details = '<div class="panel"><div class="panel-head"><h2>Vehicle and visit details</h2></div><dl class="rv-dl">' + dl.join("") + "</dl></div>";

    var r = [];
    if (c.kind === "blocked" || c.kind === "claim") {
      r.push('<div class="check-row"><span class="check-state">Payment update</span><span class="helper">Not required for this incident</span></div>');
    } else {
      r.push('<div class="check-row"><span class="check-state' + (S.checked[c.id] ? " is-done" : "") + '">' +
        (S.checked[c.id] ? "Payment update checked" : "Not checked since the alert") + "</span>" +
        (ro ? "" : '<button type="button" id="btn-recheck">Check payment updates</button>') + "</div>");
      if (S.checked[c.id]) r.push('<div class="check-line">' + esc(c.recheck) + "</div>");
    }
    var fl = caseFlags(c);
    if (fl.length) r.push('<ul class="flags">' + fl.map(function (f) { return '<li class="' + (f.decision ? "decision" : "") + '">' + esc(f.text) + "</li>"; }).join("") + "</ul>");
    var state;
    if (c.auto) state = V.outcomes.cleared.label + ": " + V.outcomes.cleared.line + ".";
    else if (S.chosenBy[c.id] === "person") state = "Outcome recorded by the site operator: " + outcomeLabel(c) + (ro ? "." : ". Pick another to change it.");
    else if (st.cls === "needs") state = "System's call, held for a person: " + outcomeLabel(c) + ".";
    else state = "System's call: " + outcomeLabel(c) + (ro ? ", waiting for a person to confirm it." : ". Confirm it or pick another.");
    r.push('<p class="out-state">' + esc(state) + "</p>");
    if (!ro && !c.auto) {
      r.push('<div class="out-btns">' + c.options.map(function (o) {
        var cls = d === o ? (S.chosenBy[c.id] === "person" ? " is-recorded" : " is-current") : "";
        return '<button type="button" class="' + cls + '" data-outcome="' + o + '">' + esc(V.outcomes[o].label) +
          (o === c.recommended ? "<small>System's call</small>" : "") + "</button>";
      }).join("") + "</div>");
    }
    if (c.kind === "blocked") {
      var a = S.actions[c.id] || {};
      r.push('<div><p class="sub-label">Response actions</p><ul class="actions-list">' +
        '<li><label><input type="checkbox" data-check="moved"' + (a.moved ? " checked" : "") + (ro ? " disabled" : "") + "> Driver asked to move</label></li>" +
        '<li><label><input type="checkbox" data-check="free"' + (a.free ? " checked" : "") + (ro ? " disabled" : "") + "> Bay checked free</label></li></ul></div>");
    }
    if (!ro) {
      r.push('<div class="rv-tools">' +
        (S.escalated[c.id] ? '<span class="chip esc">Escalated to manager</span>' : '<button type="button" data-act="escalate">Escalate to manager</button>') +
        (S.noteOpen[c.id] || S.notes[c.id] ? "" : '<button type="button" data-act="note">Add a note</button>') +
        '<button type="button" class="primary" id="btn-export">Export evidence pack</button></div>');
      if (S.noteOpen[c.id] || S.notes[c.id]) {
        r.push('<label class="note-field">Note, kept with the record<textarea id="rv-note" rows="2">' + esc(S.notes[c.id] || "") + "</textarea></label>");
      }
    } else if (S.notes[c.id]) {
      r.push('<p class="out-state">Note: ' + esc(S.notes[c.id]) + "</p>");
    }
    if (S.exported[c.id]) {
      r.push('<div class="pack" id="rv-pack"><span class="pack-file"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>evidence-pack-' + esc(c.ref) + ".zip</span><ul>" +
        "<li>" + c.events.length + " frames, faces blurred, plates kept</li>" +
        "<li>Event timeline and session " + esc(c.session.id) + "</li>" +
        "<li>" + esc(c.kind === "blocked" || c.kind === "claim" ? "Payment update not required for this incident" :
          S.checked[c.id] ? "Payment check: " + c.recheck : "Payment update not checked") + "</li>" +
        "<li>Outcome: " + esc(outcomeLabel(c)) + (S.chosenBy[c.id] === "person" ? ", recorded by the site operator" : ", waiting for a person to confirm it") + "</li></ul>" +
        '<span class="helper">Saved as a file for the recovery partner or the police</span></div>');
    }
    var pay = '<div class="panel" id="rv-outcome"><div class="panel-head"><h2>Payment and evidence review</h2></div><div class="check">' + r.join("") + "</div></div>";

    h.push('<div class="rv-grid">' + left + '<div class="rv-col">' + details + pay + "</div></div>");
    return h.join("");
  }
  function renderReview() {
    var box = $("#review"), c = S.open && V.byId(S.open);
    box.hidden = !c || S.screen !== "exceptions";
    if (box.hidden) { box.innerHTML = ""; lastStrip = null; return; }
    var note = $("#rv-note"), focused = note && document.activeElement === note;
    box.innerHTML = caseView(c, false);
    if (focused && $("#rv-note")) $("#rv-note").focus();
  }

  function renderExceptions() {
    $("#ex-empty").hidden = S.ran;
    renderBand();
    renderDrill();
    renderQueue();
    renderReview();
  }

  /* ---- history ---- */
  function renderHistory() {
    var v = $("#view-history");
    if (S.record) { v.innerHTML = caseView(V.byId(S.record), true); return; }
    if (!S.ran) {
      v.innerHTML = '<div class="panel empty-state"><b>Every outcome is kept here</b><span class="helper">Records appear once ' + esc(weekLower()) + " is checked.</span></div>";
      return;
    }
    var rows = V.cases.slice().sort(function (a, b) { return a.ref < b.ref ? -1 : a.ref > b.ref ? 1 : 0; }).map(function (c) {
      var by = c.auto ? "Cleared itself" : isHeld(c) ? "Waits for a person" : S.chosenBy[c.id] === "person" ? "Site operator" : "System's call, to be confirmed";
      return '<tr class="clickable" data-record="' + c.id + '"><td><b>' + esc(c.ref) + '</b><span class="q-sub">' + esc(c.day + " " + c.time) + "</span></td>" +
        "<td>" + plateChipOf(c) + "</td><td>" + esc(V.kinds[c.kind].label) + '<span class="q-sub">' + esc(c.place) + "</span></td>" +
        "<td>" + esc(outcomeLabel(c)) + "</td><td>" + esc(by) + "</td><td>" + esc(effectText(c)) + "</td></tr>";
    }).join("");
    v.innerHTML = '<div class="panel"><div class="panel-head"><h2>Exception records</h2><span class="helper">' + V.cases.length + " records · " + esc(V.site.week.toLowerCase()) + "</span></div>" +
      '<div class="table-wrap"><table class="plain queue-h"><thead><tr><th>Case</th><th>Vehicle</th><th>Exception</th><th>Outcome</th><th>Decided by</th><th>Effect</th></tr></thead><tbody>' +
      rows + "</tbody></table></div></div>";
  }

  /* ---- settings ---- */
  function table(head, rows) {
    return '<table class="plain"><thead><tr>' + head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  function renderSettings() {
    var s = V.settings;
    $("#view-settings").innerHTML =
      '<div class="panel"><div class="panel-head"><h2>Rules</h2><span class="helper">What raises an exception at this site</span></div>' +
      table(["Rule", "Setting", "Where"], s.rules.map(function (r) { return [r.name, r.value, r.scope]; })) + "</div>" +
      '<div class="set-grid"><div class="panel"><div class="panel-head"><h2>Payment modes</h2></div>' +
      table(["Place", "How drivers pay"], s.paymentModes.map(function (r) { return [r.place, r.mode]; })) + "</div>" +
      '<div class="panel"><div class="panel-head"><h2>Models</h2></div>' +
      table(["Model", "Set up"], s.models.map(function (r) { return [r.name, r.line]; })) + "</div></div>" +
      '<div class="panel"><div class="panel-head"><h2>Data sources</h2><span class="helper">Sessions and payments arrive as file exports</span></div>' +
      table(["Source", "Data", "How it arrives"], s.sources.map(function (r) { return [r.name, r.data, r.how]; })) + "</div>" +
      '<p class="onsite">' + esc(s.onSite) + "</p>";
  }

  /* ---- shell ---- */
  var TITLES = { overview: "Site overview", exceptions: "Exceptions", history: "History", settings: "Settings" };
  function render() {
    ["overview", "exceptions", "history", "settings"].forEach(function (s) { $("#view-" + s).hidden = S.screen !== s; });
    $$(".nav-item").forEach(function (b) { b.classList.toggle("is-on", b.dataset.nav === S.screen); });
    $("#page-title").textContent = TITLES[S.screen];
    var n = toReview();
    var pill = $("#status-pill");
    pill.textContent = n ? n + " to review" : "Site clear";
    pill.classList.toggle("is-alert", !!n);
    $("#nav-badge").hidden = !n;
    $("#nav-badge").textContent = n;
    renderOverview();
    renderExceptions();
    if (S.screen === "history") renderHistory();
    if (S.screen === "settings") renderSettings();
    if (tour) tour.reposition();
  }

  function showScreen(s) {
    S.screen = s;
    if (s !== "exceptions") S.open = null;
    if (s !== "history") S.record = null;
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ---- actions ---- */
  var toastTimer = null, undoSnap = null;
  function toast(text, undoable) {
    var t = $("#toast");
    $("#toast-text").textContent = text;
    $("#toast-undo").hidden = !undoable;
    if (!undoable) undoSnap = null;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; undoSnap = null; }, undoable ? 6000 : 3200);
  }
  function rectsMeet(x, y) {
    if (!x || !y) return false;
    var a = x.getBoundingClientRect(), b = y.getBoundingClientRect();
    return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
  }
  function toastGiveWay() {
    var t = $("#toast");
    if (t.hidden || !tour.active || tour.el.hidden) return;
    if (rectsMeet(t, tour.el) || rectsMeet(t, tour.target)) t.hidden = true;
  }
  function snapshot() { undoSnap = { decisions: JSON.parse(JSON.stringify(S.decisions)), chosenBy: JSON.parse(JSON.stringify(S.chosenBy)) }; }
  function undo() {
    if (!undoSnap) return;
    S.decisions = undoSnap.decisions; S.chosenBy = undoSnap.chosenBy; undoSnap = null;
    $("#toast").hidden = true;
    render();
  }

  function selectEvent(i) { S.ev = i; render(); }

  function selectKpi(id) {
    S.kpi = S.kpi === id && !tour.active ? null : id;
    S.open = null;
    S.screen = "exceptions";
    render();
    if (S.kpi && !tour.active) { try { $("#drill").scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} }
  }
  function openCase(id) {
    S.open = id;
    S.screen = "exceptions";
    S.record = null;
    lastStrip = null;
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function closeCase() {
    S.open = null;
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function recheck(id) {
    var c = V.byId(id);
    S.checked[id] = true;
    render();
    toast(c.recheck);
  }
  function decide(id, outcome) {
    snapshot();
    S.decisions[id] = outcome;
    S.chosenBy[id] = "person";
    render();
    toast(V.effectOf(id, outcome).line, true);
  }
  function bulk() {
    var held = heldIds(), n = 0;
    snapshot();
    reviewCases().forEach(function (c) {
      if (S.chosenBy[c.id] === "system" && held.indexOf(c.id) === -1) { S.chosenBy[c.id] = "person"; n++; }
    });
    render();
    toast(n + " confirmed · " + held.length + (held.length === 1 ? " needs" : " need") + " a person", true);
  }
  function selectFrame(i) {
    var id = S.open || S.record, c = V.byId(id);
    if (!c) return;
    S.frame[id] = i;
    var isCheck = isCheckCam(c, i);
    if (isCheck) S.seen[id] = true;
    render();
    if (isCheck) toast(camPlace(c.events[i].cam) + " frame: plate " + c.plateCheck.plate + ", read clean.");
  }
  function escalate(id) {
    S.escalated[id] = true;
    render();
    toast("Escalated to manager");
  }
  function exportPack(id) {
    var c = V.byId(id);
    S.exported[id] = true;
    render();
    toast("Evidence pack saved for " + c.ref);
  }

  function run() {
    if (S.ran || S.busy) return;
    S.busy = true;
    render();
    var box = $("#stages");
    box.hidden = false;
    box.innerHTML = "";
    var i = 0;
    (function step() {
      var prev = box.children[i - 1];
      if (prev) { prev.classList.remove("is-live"); prev.classList.add("is-done"); }
      if (i >= V.stages.length) return finishRun();
      var st = V.stages[i++];
      var li = document.createElement("li");
      li.className = "is-live";
      li.innerHTML = "<b>" + esc(st.label) + "</b><span>" + esc(st.detail) + "</span>";
      box.appendChild(li);
      setTimeout(step, FAST ? 60 : st.ms);
    })();
  }
  function applyRecommended() {
    S.decisions = V.recommended();
    S.chosenBy = {};
    V.cases.forEach(function (c) { S.chosenBy[c.id] = c.auto ? "auto" : "system"; });
  }
  function finishRun() {
    S.ran = true;
    S.busy = false;
    applyRecommended();
    showScreen("exceptions");
    if (tour.active && tour.stepId() === "run") tour.next();
  }
  function stagesDone() {
    $("#stages").hidden = false;
    $("#stages").innerHTML = V.stages.map(function (st) { return '<li class="is-done"><b>' + esc(st.label) + "</b><span>" + esc(st.detail) + "</span></li>"; }).join("");
  }

  /* ---- the tour ---- */
  var STEPS = [
    { id: "event", major: 1, dock: "right", scroll: "center",
      title: "Every visit, entrance to exit",
      body: "A device on site reads the cameras, follows each vehicle from the entrance to the exit and saves a frame at every event. Select the payment to see this visit matched to its pump session.",
      target: function () { return $('#ov-events [data-ev="4"]'); },
      /* On a phone the timeline is taller than the screen: keep the card off
         the payment row and the rows before it, below the row. */
      avoid: function () { return phone() ? $('#ov-events [data-ev="4"]') : $("#ov-timeline"); },
      narrowSide: "bottom",
      auto: function () { selectEvent(4); tour.next(); } },
    { id: "run", major: 1, side: "bottom", waits: true, scroll: "center",
      title: "Check the whole pilot week",
      body: "The same check runs on every visit of the week, across pumps, truck lanes, chargers and the wash. Run the week to see what doesn't add up.",
      target: function () { return $("#btn-run"); },
      auto: function () { run(); tour.after("run"); } },
    { id: "band", major: 2, side: "bottom", passive: true,
      title: "Less written off, fewer disputes lost",
      body: "Before and after on the same week's visits: revenue written off, charges lost in disputes and staff minutes per incident. Pursued cases count apart: pursued money is still owed.",
      target: function () { return $("#band"); },
      /* Wide, the card sits below the whole band; narrower, the band fills the
         screen, so the card keeps clear of the three headline numbers (on a
         phone, of the first). */
      avoid: function () { return innerWidth >= 1200 ? $("#band") : phone() ? $("#kpi-writtenOff") : $("#band .kpis"); },
      auto: function () { tour.next(); } },
    { id: "drill", major: 3, side: "bottom",
      title: "See what moved the number",
      body: "Open revenue written off to see the visits behind it, each with the rule that flagged it, what was decided and what that changed.",
      target: function () { return $("#kpi-writtenOff"); },
      avoid: function () { return $("#kpi-writtenOff"); },
      auto: function () { selectKpi("writtenOff"); tour.next(); } },
    { id: "open-p4", major: 4, dock: "right", scroll: "center",
      title: "Start with a clear drive-off",
      body: "A car left pump 4 without paying, and its plate was read clean at the entrance and the exit. Open it.",
      target: function () { return $('#drill [data-open="p4"]'); },
      avoid: function () { return $('#drill [data-open="p4"]'); },
      auto: function () { openCase("p4"); tour.next(); } },
    { id: "recheck", major: 4, dock: "right", scroll: "center",
      title: "Nobody is charged on a guess",
      body: "Payments can land late. Check for payment updates before deciding; the frames and the timeline stay beside the record.",
      target: function () { return $("#btn-recheck"); },
      avoid: function () { return $("#rv-evidence"); },
      auto: function () { recheck("p4"); tour.next(); } },
    { id: "pursue", major: 4, dock: "right", scroll: "center",
      title: "Pursue it, with the evidence",
      body: "No payment arrived. Record the drive-off as pursued: the frames, timeline and records become its evidence pack.",
      target: function () { return $('#rv-outcome [data-outcome="pursue"]'); },
      avoid: function () { return $("#rv-evidence"); },
      auto: function () { decide("p4", "pursue"); tour.next(); } },
    { id: "bulk", major: 5, dock: "right", scroll: "center",
      title: "Confirm the clear calls together",
      body: "The system's calls on the clear cases can be confirmed in one go; the cases it held stay for a person.",
      before: function () { S.kpi = null; closeCase(); },
      target: function () { return $("#btn-bulk"); },
      avoid: function () { return $("#btn-bulk"); },
      auto: function () { bulk(); tour.next(); } },
    { id: "open-p8", major: 5, dock: "right", scroll: "center",
      title: "Two plate reads disagree",
      body: "The entrance and exit cameras read the plate differently, so the system proposes a write-off and holds the case for a person. Open it.",
      target: function () { return $('#queue-panel tr[data-case="p8"]'); },
      avoid: function () { return $('#queue-panel tr[data-case="p8"]'); },
      auto: function () { openCase("p8"); tour.next(); } },
    { id: "frame", major: 5, dock: "right", scroll: "center",
      title: "The exit camera saw it",
      body: "The case opens on the entrance frame, read in glare. Open the frame from the exit: the rear plate is clean there.",
      target: function () { return $('#rv-evidence .rv-thumbs [data-frame="' + V.byId("p8").plateCheck.event + '"]'); },
      /* Undocked, the card goes below the whole evidence panel so it covers
         neither the frame nor the thumbnails. */
      avoid: function () { return innerWidth < 1200 ? $("#rv-evidence") : $("#rv-main-frame"); },
      narrowSide: "bottom",
      auto: function () { selectFrame(V.byId("p8").plateCheck.event); tour.next(); } },
    { id: "override", major: 5, dock: "right", scroll: "center",
      title: "A person makes the call",
      body: "With the plate confirmed, pursue the drive-off instead of writing it off. Watch revenue written off move.",
      target: function () { return $('#rv-outcome [data-outcome="pursue"]'); },
      avoid: function () { return $("#rv-strip"); },
      auto: function () { decide("p8", "pursue"); tour.next(); } },
    { id: "export", major: 6, dock: "right", scroll: "center",
      title: "One evidence pack per case",
      body: "Export the frames, timeline and records as one file for the recovery partner or the police. Faces are blurred; plates are kept.",
      target: function () { return $("#btn-export"); },
      avoid: function () { return $("#rv-evidence"); },
      auto: function () { exportPack("p8"); tour.next(); } },
    { id: "history", major: 6, side: "right",
      title: "Every outcome on record",
      body: "Each decision is kept with its frames and who made it, so the site can answer any dispute later.",
      /* On a phone the nav sits at the top of the page, not in a sticky sidebar. */
      before: function () { if (phone()) { try { window.scrollTo(0, 0); } catch (e) {} } },
      target: function () { return $("#nav-history"); },
      auto: function () { showScreen("history"); tour.next(); } }
  ];

  var tour = null;
  tour = TourEngine.create({
    steps: STEPS,
    majors: 6,
    busy: function () { return S.busy; },
    /* On narrow screens the toast and the card can meet: once the card has
       settled, a toast that covers it or the target gives way. */
    onStep: function () { setTimeout(toastGiveWay, 760); },
    clickableSelector: TourEngine.DEFAULT_CLICKABLE + ", .kpi, .thumb, .ev, .d-row",
    labels: { exit: "Exit guide", restart: "Restart walkthrough" },
    end: {
      title: "That's the pilot week",
      body: "Every visit checked, only the exceptions reviewed, and nobody charged or pursued before a person decides.",
      doors: [
        { id: "pump", label: "Settle the pump change", hint: "", go: function () { openCase("p1"); } },
        { id: "change", label: "Change an outcome", hint: "", go: function () { S.kpi = null; showScreen("exceptions"); } }
      ],
      replayLabel: "Replay the walkthrough",
      exploreLabel: "Keep exploring",
      note: "Demo data only. Figures are modelled, not a customer result."
    }
  });

  /* Docked steps live in the right gutter the page reserves from 1200px up.
     Narrower, the gutter is gone: undock them and let the engine place the
     card clear of each step's avoid element. */
  STEPS.forEach(function (s) { if (s.dock) { s._dock = s.dock; s._side = s.side; } });
  function fitDocks() {
    var wide = innerWidth >= 1200;
    STEPS.forEach(function (s) {
      if (!s._dock) return;
      if (wide) { s.dock = s._dock; s.side = s._side; }
      else { delete s.dock; s.side = s.narrowSide || "top"; }
    });
    if (tour.active && tour.step()) {
      document.body.classList.toggle("tour-gutter", !!tour.step().dock);
      tour.reposition();
    }
  }
  fitDocks();
  window.addEventListener("resize", fitDocks);

  /* ---- page handlers: state first, then after() ---- */
  document.addEventListener("click", function (e) {
    var t;
    if ((t = e.target.closest("#toast-undo"))) { undo(); return; }
    if ((t = e.target.closest("[data-nav]"))) { showScreen(t.dataset.nav); tour.after(t.dataset.nav); return; }
    if ((t = e.target.closest("#btn-run"))) { run(); tour.after("run"); return; }
    if ((t = e.target.closest("#btn-expand"))) { S.wide = !S.wide; render(); return; }
    if ((t = e.target.closest("#view-overview [data-ev]"))) { selectEvent(+t.dataset.ev); if (+t.dataset.ev === 4) tour.after("event"); return; }
    if ((t = e.target.closest(".kpi[data-kpi]"))) { selectKpi(t.dataset.kpi); if (t.dataset.kpi === "writtenOff") tour.after("drill"); return; }
    if ((t = e.target.closest("[data-act=close-drill]"))) { S.kpi = null; render(); return; }
    if ((t = e.target.closest("[data-open]"))) { openCase(t.dataset.open); tour.after("open-" + t.dataset.open); return; }
    if ((t = e.target.closest("[data-zone]"))) { S.zone = t.dataset.zone; render(); return; }
    if ((t = e.target.closest("#btn-bulk"))) { bulk(); tour.after("bulk"); return; }
    if ((t = e.target.closest("#queue-panel tr[data-case]"))) { openCase(t.dataset.case); tour.after("open-" + t.dataset.case); return; }
    if ((t = e.target.closest("[data-act=back]"))) { closeCase(); return; }
    if ((t = e.target.closest("#btn-recheck"))) { recheck(S.open); tour.after("recheck"); return; }
    if ((t = e.target.closest("[data-outcome]"))) {
      var id = S.open;
      decide(id, t.dataset.outcome);
      if (id === "p4" && t.dataset.outcome === "pursue") tour.after("pursue");
      if (id === "p8" && t.dataset.outcome === "pursue") tour.after("override");
      return;
    }
    if ((t = e.target.closest("[data-frame]"))) {
      var fi = +t.dataset.frame, c = V.byId(S.open || S.record);
      selectFrame(fi);
      if (c && isCheckCam(c, fi)) tour.after("frame");
      return;
    }
    if ((t = e.target.closest("[data-act=escalate]"))) { escalate(S.open); return; }
    if ((t = e.target.closest("[data-act=note]"))) { S.noteOpen[S.open] = true; render(); if ($("#rv-note")) $("#rv-note").focus(); return; }
    if ((t = e.target.closest("#btn-export"))) { exportPack(S.open); tour.after("export"); return; }
    if ((t = e.target.closest("tr[data-record]"))) { S.record = t.dataset.record; render(); try { window.scrollTo(0, 0); } catch (x) {} return; }
    if ((t = e.target.closest("[data-act=back-history]"))) { S.record = null; render(); return; }
    if ((t = e.target.closest("[data-act=reopen]"))) { openCase(S.record); return; }
  });
  document.addEventListener("input", function (e) {
    if (e.target.id === "rv-note" && S.open) S.notes[S.open] = e.target.value;
  });
  document.addEventListener("change", function (e) {
    var k = e.target.dataset && e.target.dataset.check;
    if (k && S.open) { S.actions[S.open] = S.actions[S.open] || {}; S.actions[S.open][k] = e.target.checked; }
  });

  /* ---- primed states for ?tour=off&state=… ---- */
  function reset() {
    S.screen = "overview"; S.ran = false; S.busy = false; S.decisions = {}; S.chosenBy = {};
    S.ev = 0; S.wide = false; S.kpi = null; S.zone = "all"; S.open = null; S.frame = {}; S.checked = {}; S.seen = {};
    S.escalated = {}; S.notes = {}; S.noteOpen = {}; S.actions = {}; S.exported = {}; S.record = null;
    /* A blocked bay's response actions were taken on site: ticked from the start. */
    V.cases.forEach(function (c) { if (c.kind === "blocked") S.actions[c.id] = { moved: true, free: true }; });
    lastStrip = null;
    $("#stages").hidden = true;
    $("#stages").innerHTML = "";
  }
  /* The state the guided tour ends in, reached through the same rules. */
  function tourEnd() {
    S.ran = true; applyRecommended(); stagesDone();
    S.checked.p4 = true; S.decisions.p4 = "pursue"; S.chosenBy.p4 = "person";
    var held = heldIds();
    reviewCases().forEach(function (c) { if (S.chosenBy[c.id] === "system" && held.indexOf(c.id) === -1) S.chosenBy[c.id] = "person"; });
    S.checked.p8 = true; S.seen.p8 = true; S.frame.p8 = V.byId("p8").plateCheck.event;
    S.decisions.p8 = "pursue"; S.chosenBy.p8 = "person";
  }
  function prime(state) {
    reset();
    if (state === "matched") S.ev = 4;
    if (state === "queue" || state === "review") {
      S.ran = true; applyRecommended(); stagesDone(); S.screen = "exceptions";
    }
    if (state === "review") {
      S.open = "p8"; S.checked.p8 = true; S.seen.p8 = true; S.frame.p8 = V.byId("p8").plateCheck.event;
    }
    if (state === "decided" || state === "export" || state === "history") { tourEnd(); S.screen = "exceptions"; }
    if (state === "export") { S.open = "p8"; S.exported.p8 = true; }
    if (state === "history") S.screen = "history";
    if (state === "settings") S.screen = "settings";
    render();
    try {
      window.scrollTo(0, 0);
      if (state === "matched") $("#ov-grid").scrollIntoView({ block: "start" });
      /* The queue frame opens on the list itself, so it differs from the poster's band. */
      if (state === "queue") $("#queue-panel").scrollIntoView({ block: "start" });
      if (state === "decided") $("#band").scrollIntoView({ block: "start" });
      if (state === "review" || state === "export") $("#review").scrollIntoView({ block: "start" });
    } catch (e) {}
  }

  prime("start");
  TourEngine.boot({
    tour: tour,
    prime: prime,
    clean: function () { document.body.classList.add("ui-clean"); },
    defaultState: "queue",
    freeState: "start"
  });

  window.DEMO = {
    state: S, tour: tour, prime: prime, run: run,
    /* QA hook: the step's target sits wholly in the viewport and the card
       does not overlap it. Measured with rects. */
    cardClear: function () {
      if (!tour.active || !tour.target || tour.el.hidden) return true;
      var t = tour.target.getBoundingClientRect(), a = tour.el.getBoundingClientRect();
      var inView = t.top >= 0 && t.left >= 0 && t.bottom <= innerHeight && t.right <= innerWidth;
      var st = tour.steps[tour.i];
      var overlap = !st.passive && !(a.right <= t.left || a.left >= t.right || a.bottom <= t.top || a.top >= t.bottom);
      return (inView || st.passive) && !overlap;
    },
    /* QA hook: a visible toast overlaps neither the card nor the target. */
    toastClear: function () {
      var t = $("#toast");
      if (t.hidden || !tour.active || tour.el.hidden) return true;
      var a = t.getBoundingClientRect();
      function hit(el) {
        if (!el) return false;
        var b = el.getBoundingClientRect();
        return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
      }
      return !hit(tour.el) && !hit(tour.target);
    },
    kpis: function (d) { return V.kpis(d || S.decisions); },
    flagsFor: function (d, by, seen) { return V.flagsFor(d || S.decisions, by || S.chosenBy, seen || S.seen); }
  };
})();
