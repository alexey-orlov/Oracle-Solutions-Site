/* Application management agents · the walkthrough.
   One state object S, one render(), event delegation on document.
   Every number on screen comes from the ticket's kpis() in data.js, or is a count of records. */
(function () {
  "use strict";

  var D = window.DEMO;
  var P = TourEngine.params();
  var SPEED = Math.max(0.1, Number(P.get("speed")) || 1);
  var tour = null;
  var gen = 0;
  var toastTimer = null;
  var pendingScroll = null;

  function $(sel) { return document.querySelector(sel); }
  function esc(s) {
    return String(s === null || s === undefined ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function name(pid) { return D.person(pid).name; }
  function tag(appId) { return D.app(appId).tag; }
  function T(id) { return D.tickets[id]; }

  var OWNS = {
    robin: "Asks · approves nothing in this session",
    nadia: "Retries · service notes and status",
    elena: "Customer-data merge requests",
    tomas: "Work-board items · answers questions"
  };

  function fresh() {
    return {
      seat: "robin", ticket: null, sel: null, composer: "", unknown: null,
      convs: {}, panel: null, bandMin: P.get("band") === "min", log: [], busy: false
    };
  }
  var S = fresh();
  function conv() { return S.ticket ? S.convs[S.ticket] : null; }

  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2800);
  }

  function log(time, app, kind, text, by, ticket, change) {
    S.log.push({ time: time, app: app, kind: kind, text: text, by: by, ticket: ticket, change: change || null });
  }
  /* Times are scripted per change, so a ticket asked later can carry earlier times:
     the log is shown in time order, and an unscripted action (undo, reconsider) takes the latest time logged. */
  function latest(t) { return S.log.reduce(function (m, e) { return e.time > m ? e.time : m; }, t); }
  function inTimeOrder(entries) {
    return entries.map(function (e, i) { return { e: e, i: i }; })
      .sort(function (a, b) { return a.e.time < b.e.time ? -1 : a.e.time > b.e.time ? 1 : a.i - b.i; })
      .map(function (x) { return x.e; });
  }
  var TICK = '<svg class="tick" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8.5l3 3 7-7" stroke="currentColor" stroke-width="2"/></svg>';

  /* ================================================================ the run */

  function ticketFor(text) {
    var t = text.toLowerCase();
    if (/2398|000142|not started|subscription on request/.test(t)) return "2398";
    if (/2391|driver|build tasks/.test(t)) return "2391";
    if (/2400|overnight|failed|retry/.test(t)) return "2400";
    return null;
  }
  function questionOf(id) { return D.queue.filter(function (q) { return q.id === id; })[0].question; }

  function newConv(id, question) {
    var c = { id: id, question: question, phase: "running", shown: 0, stepsOpen: true, applied: [], decisions: {}, selected: null };
    S.convs[id] = c;
    return c;
  }
  function logRead(c, idx) {
    var d = T(c.id).data, st = d.steps[idx];
    log(d.asked, st.app, "READ", st.read, "for Robin Hale", c.id);
  }
  function land(c) {
    var d = T(c.id).data;
    c.phase = "landed";
    c.shown = d.steps.length;
    c.stepsOpen = false;
    c.applied = T(c.id).ids.slice();
    T(c.id).ids.forEach(function (id) {
      log(d.drafted, D.changes[id].app, "DRAFT", "Drafted: " + D.changes[id].title, "for Robin Hale", c.id, id);
    });
  }
  function landInstant(id) {
    var c = newConv(id, questionOf(id));
    S.ticket = id;
    T(id).data.steps.forEach(function (s, i) { logRead(c, i); });
    land(c);
    return c;
  }

  function pick(id) {
    S.sel = id;
    S.unknown = null;
    S.composer = questionOf(id);
    if (S.ticket) { S.ticket = null; S.panel = null; }
    render();
  }

  function send() {
    if (S.busy) return;
    if (S.seat !== "robin") { toast("Robin Hale asks in this session; switch to Robin's seat."); return; }
    var text = (S.composer || "").trim();
    if (!text) return;
    var id = ticketFor(text);
    S.composer = "";
    if (!id) { S.unknown = text; S.ticket = null; S.sel = null; render(); return; }
    S.unknown = null;
    S.sel = null;
    if (S.convs[id]) { S.ticket = id; S.panel = null; render(); return; }
    var c = newConv(id, text);
    S.ticket = id;
    S.panel = null;
    S.busy = true;
    render();
    var my = ++gen, n = T(id).data.steps.length;
    function tick() {
      if (my !== gen) return;
      logRead(c, c.shown);
      c.shown++;
      pendingScroll = "bottom";
      render();
      if (c.shown < n) { setTimeout(tick, 900 / SPEED); return; }
      setTimeout(function () {
        if (my !== gen) return;
        land(c);
        S.busy = false;
        pendingScroll = "top";
        render();
        if (tour && tour.active && tour.stepId() === "send") tour.next();
      }, 800 / SPEED);
    }
    setTimeout(tick, 600 / SPEED);
  }

  /* ================================================================ decisions */

  function dec(c, id) { return c.decisions[id]; }
  function decided(c, id) { var d = dec(c, id); return !!d && (d.state === "approved" || d.state === "rejected"); }
  function unmetNeed(c, id) {
    var ch = D.changes[id];
    for (var i = 0; i < ch.needs.length; i++) {
      var n = ch.needs[i];
      var ok = ch.needsDecided ? decided(c, n) : (dec(c, n) && dec(c, n).state === "approved");
      if (!ok) return n;
    }
    return null;
  }
  function needShort(id, need) { return D.changes[id].needsDecided ? D.changes[id].short : D.changes[need].short; }
  function questionsOf(id) {
    var ch = D.changes[id];
    return ch.question ? [ch.question] : (ch.questions || []);
  }
  function openQuestions(c, id) { return questionsOf(id).filter(function (q) { return !dec(c, q); }); }
  function ready(c, id) { return !dec(c, id) && !unmetNeed(c, id) && !openQuestions(c, id).length; }
  function inForce(c, id) { return c.applied.indexOf(id) !== -1; }
  function setApplied(c, id, onOff) {
    var ids = T(c.id).ids;
    var cur = c.applied.filter(function (x) { return x !== id; });
    if (onOff) cur.push(id);
    c.applied = ids.filter(function (x) { return cur.indexOf(x) !== -1; });
  }

  /* A first decision keeps its scripted time; a decision made again after undo or reconsider comes after everything logged. */
  function when(id) {
    var again = S.log.some(function (e) { return e.change === id && (e.kind === "APPROVAL" || e.kind === "REJECTED" || e.kind === "UNDO"); });
    return again ? latest(D.changes[id].time) : D.changes[id].time;
  }
  function approve(id) {
    var c = conv(), ch = D.changes[id], by = D.owner(id), t = when(id);
    c.decisions[id] = { state: "approved", by: by, time: t };
    setApplied(c, id, true);
    log(t, ch.app, "APPROVAL", "Approved: " + ch.title, name(by), c.id, id);
    if (ch.check) log(t, ch.app, "CHECK", ch.check, "before the write approved by " + name(by), c.id, id);
    log(t, ch.app, "WRITE", D.resultOf(id, c.decisions), "approved by " + name(by), c.id, id);
  }
  function reject(id, quiet) {
    var c = conv(), ch = D.changes[id], by = D.owner(id), t = when(id);
    c.decisions[id] = { state: "rejected", by: by, time: t };
    setApplied(c, id, false);
    log(t, ch.app, "REJECTED", "Rejected: " + ch.title + (id === "merge-163" ? ". Two people; nothing changed." : ". Nothing changed."), name(by), c.id, id);
    if (!quiet) {
      if (id === "merge-163") toast("Rejected by Elena Marsh. Nothing changed; request 270308-000163 goes back to the engineer.");
      else toast("Rejected by " + name(by) + ". Nothing changed.");
    }
  }
  function undo(id) {
    var c = conv(), ch = D.changes[id], by = D.owner(id), t = latest(ch.time);
    c.decisions[id] = { state: "undone", by: by, time: t };
    setApplied(c, id, false);
    log(t, ch.app, "UNDO", "Undone: " + ch.title, name(by), c.id, id);
  }
  function reconsider(id) {
    var c = conv(), ch = D.changes[id], by = D.owner(id);
    delete c.decisions[id];
    setApplied(c, id, true);
    log(latest(ch.time), ch.app, "UNDO", "Reconsidered: " + ch.title + ". Back with its owner.", name(by), c.id, id);
  }
  function answer(qid, opt) {
    var c = conv(), q = D.questions[qid];
    c.decisions[qid] = { answer: opt, by: q.owner, time: q.time };
    log(q.time, "board", "APPROVAL", "Answered: " + q.text + " " + opt.charAt(0).toUpperCase() + opt.slice(1) + ".", name(q.owner), c.id,
      D.changes[q.change || ""] ? q.change : (c.id === "2391" ? "tasks-2391" : "tasks"));
  }

  /* Pending, unflagged changes in order. A change with a decision flag is never played. */
  function nextPlayable(c) {
    var order = T(c.id).play;
    for (var i = 0; i < order.length; i++) {
      var x = order[i];
      if (D.questions[x]) { if (!dec(c, x)) return x; continue; }
      var ch = D.changes[x];
      if (!inForce(c, x) || !ready(c, x)) continue;
      if (ch.kind === "tradeoff") continue;
      return x;
    }
    return null;
  }
  function playOne(c, x) {
    if (D.questions[x]) answer(x, D.questions[x].scripted);
    else approve(x);
  }
  function play() {
    var c = conv();
    if (!c || c.phase !== "landed" || S.busy) return;
    if (!nextPlayable(c)) { toast(allDecided(c) ? "Every change here is decided." : "Nothing left to play: what remains waits for a person."); return; }
    S.busy = true;
    render();
    var my = ++gen;
    function step() {
      if (my !== gen) return;
      var x = nextPlayable(c);
      if (!x) {
        S.busy = false;
        render();
        if (tour && tour.active && tour.stepId() === "play") tour.next();
        return;
      }
      playOne(c, x);
      render();
      setTimeout(step, 850 / SPEED);
    }
    setTimeout(step, 500 / SPEED);
  }
  function playAllNow(c) { var x, guard = 0; while ((x = nextPlayable(c)) && guard++ < 30) playOne(c, x); }

  /* ================================================================ render */

  function renderRail() {
    var apps = $("#apps");
    if (apps && !apps.firstChild) {
      apps.innerHTML = D.apps.map(function (a) {
        return '<li><span class="tag">' + esc(a.tag) + '</span><span class="full">' + esc(a.name) + "<small>" + esc(a.access) +
          '</small></span><span class="dot" title="Connected"></span></li>';
      }).join("");
      $("#guard").innerHTML = D.guardrails.map(function (g) { return "<div><b>" + esc(g.b) + "</b> " + esc(g.t) + "</div>"; }).join("");
    }
    $("#seats").innerHTML = D.people.map(function (p) {
      var onSeat = S.seat === p.id;
      return '<button type="button" class="seat' + (onSeat ? " is-on" : "") + '" data-seat="' + p.id + '"><b>' + esc(p.name) +
        '</b><span class="you">' + (onSeat ? "Your seat" : "") + '</span><span class="r">' + esc(p.role) + '</span><span class="r">' + esc(OWNS[p.id]) + "</span></button>";
    }).join("");
  }

  function needsLine(c) {
    var flags = T(c.id).flags(c.applied, c.decisions), parts = [];
    var steward = flags.filter(function (f) { return f.decision && f.kind === "steward"; }).length;
    var qs = flags.filter(function (f) { return f.decision && f.kind === "question"; })
      .reduce(function (s, f) { return s + (f.n || 1); }, 0);
    if (steward) parts.push(steward + (steward === 1 ? " merge needs" : " merges need") + " the data steward");
    if (qs) parts.push(qs + (qs === 1 ? " question" : " questions") + " for the product owner");
    flags.filter(function (f) { return !f.decision && f.short; }).forEach(function (f) { parts.push(f.short); });
    return parts.join(" · ");
  }
  function allDecided(c) { return T(c.id).ids.every(function (id) { return !!dec(c, id); }); }

  function bandHTML(c) {
    var tiles = T(c.id).tiles(c.applied);
    var title = allDecided(c) ? "This ticket: today → after the owners' decisions" : "This ticket: today → on approval";
    var html = '<div class="band" id="band"><div class="band-head"><span class="t">' + esc(title) +
      '</span><span class="cap">Simulated records · ≈ is a projection</span><span class="spacer"></span>' +
      '<button type="button" class="band-chev" data-act="band-toggle" aria-label="' + (S.bandMin ? "Show the numbers" : "Hide the numbers") + '">' +
      (S.bandMin ? "Show ▾" : "Hide ▴") + "</button></div>";
    if (!S.bandMin) {
      html += '<div class="tiles n' + tiles.length + '">' + tiles.map(function (t) {
        var isOn = S.panel && S.panel.kind === "tile" && S.panel.id === t.id;
        return '<button type="button" class="tile' + (isOn ? " is-on" : "") + '" data-tile="' + t.id + '"><span class="l">' + esc(t.label) +
          '</span><span class="v"><span class="b">' + esc(t.before) + '</span><span class="arr">→</span><span class="a' + (t.before === t.after ? " same" : "") + '">' +
          esc(t.after) + '</span></span><span class="h">' + esc(t.helper) + "</span></button>";
      }).join("") + "</div>";
      var line = needsLine(c);
      if (line) html += '<div class="needs"><b>Needs a person:</b> ' + esc(line) + "</div>";
    }
    return html + "</div>";
  }

  function srcChips(list) {
    return list.map(function (a) { return '<span class="src" title="Source: ' + esc(D.app(a).name) + '">' + esc(tag(a)) + "</span>"; }).join("");
  }
  function table(cols, rows) {
    return '<div class="tablewrap"><table><thead><tr>' + cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") +
      "</tr></thead><tbody>" + rows.join("") + "</tbody></table></div>";
  }

  function runHTML(c) {
    var d = T(c.id).data, running = c.phase === "running";
    var head = running ? "Working across your apps" : d.summary;
    var html = '<div class="run"><button type="button" class="run-sum" data-act="steps-toggle">' +
      (running ? '<span class="spin"></span>' : TICK) + "<span>" + esc(head) + "</span>" +
      (running ? "" : '<span class="chev">' + (c.stepsOpen ? "Hide steps" : "Show steps") + "</span>") + "</button>";
    if (running || c.stepsOpen) {
      html += '<ol class="steps">';
      for (var i = 0; i < c.shown; i++) {
        var s = d.steps[i];
        html += '<li class="step' + (running && i === c.shown - 1 ? " new" : "") + '">' + TICK + '<span class="tag">' + esc(tag(s.app)) +
          '</span><div class="body"><div class="lbl">' + esc(s.read) + '</div><div class="det">' + esc(s.finding) +
          (s.mask ? ' <span class="mask">' + esc(s.mask) + "</span>" : "") + "</div>" + (s.query ? "<code>" + esc(s.query) + "</code>" : "") + "</div></li>";
      }
      if (running && c.shown < d.steps.length) {
        var nx = d.steps[c.shown];
        html += '<li class="step"><span class="spin"></span><span class="tag">' + esc(tag(nx.app)) + '</span><div class="body"><div class="lbl">Reading: ' +
          esc(nx.read) + "</div></div></li>";
      }
      html += "</ol>";
    }
    return html + "</div>";
  }

  function storiesHTML(tasks) {
    return '<div class="stories">' + tasks.map(function (t) {
      return '<div class="story"><span class="k">BUILD TASK ' + t.n + "</span><h5>" + esc(t.title) + '</h5><div class="g">' + esc(t.given) +
        '</div><div class="tst">Test: ' + esc(t.test) + "</div></div>";
    }).join("") + "</div>";
  }

  function answerHTML(c) {
    var d = T(c.id).data, h = '<div class="answer" id="answer">';
    if (c.id === "2398") {
      h += '<p class="cause"><strong>' + d.causeParts.map(function (p) { return esc(p.t) + srcChips(p.src); }).join(" ") + "</strong></p>";
      h += "<h4>Evidence by source</h4>" + table(["Source", "Records", "Finding"], d.evidence.map(function (e) {
        return '<tr><td><span class="tag">' + esc(tag(e.app)) + "</span></td><td>" + esc(e.records) + "</td><td>" + esc(e.finding) + "</td></tr>";
      }));
      h += '<p class="notread">' + esc(d.notRead) + "</p>";
      h += "<h4>Similar past tickets</h4>" + table(["Ticket", "Opened", "Resolved", "Time to resolve", "Outcome"], D.past.map(function (p) {
        return "<tr><td>" + esc(p.id) + "</td><td>" + esc(p.opened) + "</td><td>" + esc(p.resolved) + "</td><td>" + esc(D.fmt.hours(p.hours)) + "</td><td>" + esc(p.note) + "</td></tr>";
      }));
      h += '<div class="callout warn">' + esc(d.callout) + srcChips(["board", "integration"]) + "</div>";
    } else if (c.id === "2400") {
      h += '<p class="cause"><strong>' + esc(d.cause) + "</strong>" + srcChips(d.causeSources) + "</p>";
      h += "<h4>Failed runs by cause</h4>" + table(["Integration", "Failed", "Cause", "Verdict"], d.table.map(function (r) {
        return "<tr><td>" + esc(r.integration) + "</td><td>" + r.failed + "</td><td>" + esc(r.cause) + '</td><td class="v-' + r.tone + '">' + esc(r.verdict) + "</td></tr>";
      }));
    } else {
      h += '<p class="cause"><strong>' + esc(d.cause) + "</strong>" + srcChips(d.causeSources) + "</p>";
      h += "<h4>Build tasks</h4>" + storiesHTML(d.buildTasks);
      h += "<h4>Questions for the product owner</h4>" + '<div class="qbox">' + d.questions.map(function (q) {
        var a = dec(c, q.id);
        return "<div>" + esc(q.text) + (a ? ' <span class="ans">Answered by Tomas Reyes: ' + esc(a.answer) + ".</span>" : "") + "</div>";
      }).join("") + "</div>";
      h += '<p class="notread">' + esc(d.notRead) + "</p>";
    }
    return h + "</div>";
  }

  function resultHTML(c, id) {
    var ch = D.changes[id], d = dec(c, id);
    if (!d) {
      if (id === "retry-others" && dec(c, "merge-163") && dec(c, "merge-163").state === "rejected") {
        return '<div class="res"><span class="no">Withholds request …163: its merge was rejected.</span></div>';
      }
      return "";
    }
    if (d.state === "approved") {
      var r = esc(D.resultOf(id, c.decisions));
      if (ch.mr) r = r.replace(ch.mr, '<button type="button" class="linkish" data-act="mr">' + ch.mr + "</button>");
      return '<div class="res">' + (ch.check ? '<span class="ck">' + esc(ch.check) + "</span> " : "") + '<span class="ok">' + r + "</span></div>";
    }
    if (d.state === "rejected") {
      return '<div class="res"><span class="no">' + (id === "merge-163" ? "Rejected by Elena Marsh: two people. Nothing changed." :
        "Rejected by " + esc(name(d.by)) + ". Nothing changed.") + "</span></div>";
    }
    return '<div class="res"><span class="no">Undone by ' + esc(name(d.by)) + ".</span> <span class=\"by\">" + esc(ch.undo) + "</span></div>";
  }

  function actHTML(c, id) {
    var ch = D.changes[id], d = dec(c, id), own = D.owner(id), mine = S.seat === own;
    var b = function (act, label, cls) {
      return '<button type="button" class="btn ' + cls + '" data-act="' + act + '" data-id="' + id + '">' + esc(label) + "</button>";
    };
    var who = d ? '<span class="state">' + (d.state === "approved" ? "Approved by " : d.state === "rejected" ? "Rejected by " : "Undone by ") +
      esc(name(d.by)) + " · " + esc(d.time) + "</span>" : "";
    if (d && d.state === "approved") {
      if (!ch.undoable) return who + '<span class="state">Cannot be undone</span>';
      return who + (mine ? b("undo", "Undo", "ghost") : '<span class="state">Can be undone</span>');
    }
    if (d) return who + (mine ? b("reconsider", "Reconsider", "ghost") : "");
    var need = unmetNeed(c, id);
    if (need) return b("blocked", "Waits for " + needShort(id, need), "wait");
    if (openQuestions(c, id).length) return b("blocked-q", "Waits for the product owner's answer", "wait");
    if (!mine) return b("waiting", "Waiting for " + name(own), "wait");
    return b("approve", "Approve", "primary") + b("reject", "Reject", "ghost");
  }

  function rowHTML(c, id, flags) {
    var ch = D.changes[id];
    var fl = flags.filter(function (f) { return f.change === id; }).map(function (f) {
      return '<span class="flag' + (f.decision ? "" : " info") + '">' + esc(f.text) + "</span>";
    }).join(" ");
    return '<div class="chg' + (c.selected === id ? " is-sel" : "") + '" data-row="' + id + '"><span class="tag">' + esc(tag(ch.app)) + "</span><div>" +
      '<div class="what">' + esc(ch.title) + '<span class="write">WRITE</span><span class="rule" title="Rule ' + ch.rule + ": " + esc(D.rules[ch.rule]) + '">' + ch.rule + "</span></div>" +
      '<div class="why">' + esc(ch.why) + '</div><div class="tst"><b>Test:</b> ' + esc(ch.test) + "</div>" +
      (fl ? "<div>" + fl + "</div>" : "") + resultHTML(c, id) + '</div><div class="act">' + actHTML(c, id) + "</div></div>";
  }

  function closingText(c) {
    var ids = T(c.id).ids, n = ids.length;
    var made = ids.filter(function (id) { return dec(c, id) && dec(c, id).state === "approved"; }).length;
    var rej = ids.filter(function (id) { return dec(c, id) && dec(c, id).state === "rejected"; }).length;
    var und = ids.filter(function (id) { return dec(c, id) && dec(c, id).state === "undone"; }).length;
    var wait = n - made - rej - und;
    if (!made && !rej && !und) return n + (n === 1 ? " change drafted. It waits" : " changes drafted. Each waits") + " for its owner; the apps change only on approval.";
    var parts = [made + " of " + n + " changes made"];
    if (rej) parts.push(rej + " rejected");
    if (und) parts.push(und + " undone");
    if (wait) parts.push(wait + " waiting");
    return parts.join(" · ") + ". Each is in the audit log with its approver.";
  }

  function changesHTML(c) {
    var d = T(c.id).data, flags = T(c.id).flags(c.applied, c.decisions);
    var n = T(c.id).ids.length;
    var h = '<div class="changes" id="changes"><div class="changes-head"><span class="t">Proposed changes</span><span class="s">' + n +
      " drafted · each with its reason and a test case</span><span class=\"spacer\"></span>" +
      '<button type="button" class="demo-ctl" id="play" data-act="play">Play the other owners\' decisions</button></div>';
    d.groups.forEach(function (g) {
      h += '<div class="grp">' + esc(g.t) + "</div>" + g.ids.map(function (id) { return rowHTML(c, id, flags); }).join("");
    });
    return h + '</div><p class="closing" id="closing">' + esc(closingText(c)) + "</p>";
  }

  function startHTML() {
    var h = '<div class="welcome"><h1>Today\'s queue · Robin Hale on support duty</h1>';
    if (S.unknown) h += '<div class="notice">I can\'t find that record. Pick one of today\'s tickets.</div>';
    h += '<div class="tickets">' + D.queue.map(function (q) {
      return '<button type="button" class="ticket' + (S.sel === q.id ? " is-on" : "") + '" data-ticket="' + q.id + '"><span class="id">#' + q.id +
        '</span><span class="kind">' + esc(q.kind) + ' · <span class="' + (q.prio === "P1" ? "p1" : "") + '">' + q.prio + '</span></span><span class="tt">' +
        esc(q.title) + '</span><span class="c">' + esc(q.carries) + "</span></button>";
    }).join("") + "</div></div>";
    return h;
  }

  function threadHTML() {
    var c = conv();
    if (!c) return startHTML();
    var h = '<div class="msg user"><div class="bubble">' + esc(c.question) + "</div></div>";
    h += '<div class="msg"><div class="who"><span class="mark"></span>Agents · ticket #' + c.id + "</div>" + runHTML(c) + "</div>";
    if (c.phase === "landed") h += answerHTML(c) + changesHTML(c);
    return h;
  }

  function chipsHTML(c, ids) {
    return (ids || []).map(function (id) {
      return '<button type="button" class="chip' + (inForce(c, id) ? "" : " is-off") + '" data-chip="' + id + '">' + esc(D.changes[id].chip) + "</button>";
    }).join("");
  }

  function drillHTML(c, tileId) {
    var dr = T(c.id).drill(tileId, c.applied);
    var h = '<div id="drill"><div class="panel-head"><div><span class="k">Behind the number</span><span class="t">' + esc(dr.title) +
      '</span></div><span class="spacer"></span><button type="button" class="tbtn" data-act="close-panel">Close</button></div><div class="panel-body">';
    h += "<p>" + esc(dr.lead) + "</p>";
    dr.sections.forEach(function (s) {
      var hasChips = s.rows.some(function (r) { return r.chips && r.chips.length; });
      var cols = hasChips ? s.cols : s.cols.filter(function (x) { return x.indexOf("Change") !== 0; });
      h += "<div><h4>" + esc(s.title) + "</h4>" + table(cols, s.rows.map(function (r) {
        return '<tr class="' + (r.muted ? "muted" : "") + (r.total ? " total" : "") + '">' + r.cells.map(function (x) { return "<td>" + esc(x) + "</td>"; }).join("") +
          (hasChips ? "<td>" + chipsHTML(c, r.chips) + "</td>" : "") + "</tr>";
      })) + "</div>";
    });
    return h + "</div></div>";
  }

  function logListHTML(entries) {
    if (!entries.length) return '<p class="empty">Every read and write is listed here as it happens.</p>';
    return '<ul class="log">' + inTimeOrder(entries).reverse().map(function (e) {
      var w = e.kind === "WRITE" || e.kind === "REJECTED" || e.kind === "UNDO" ? " w" : (e.kind === "APPROVAL" || e.kind === "CHECK" ? " a" : "");
      return '<li><span class="time">' + esc(e.time) + '</span><div class="line"><span class="tag">' + esc(tag(e.app)) + '</span><span class="kind' + w + '">' + e.kind +
        "</span><span>" + esc(e.text) + '</span></div><span class="by">' + esc(e.by) + " · ticket #" + esc(e.ticket) + "</span></li>";
    }).join("") + "</ul>";
  }

  function changePanelHTML(c, id) {
    var ch = D.changes[id], own = D.owner(id), p = D.person(own), d = dec(c, id);
    var waits = [];
    var need = unmetNeed(c, id);
    if (need) waits.push(ch.needsDecided ? "The decisions on both merge requests" : D.changes[need].title);
    openQuestions(c, id).forEach(function () { waits.push("The product owner's answer"); });
    var status = d ? (d.state === "approved" ? "Approved by " + name(d.by) + " · " + d.time : d.state === "rejected" ? "Rejected by " + name(d.by) + ". Nothing changed." :
      "Undone by " + name(d.by)) : (S.seat === own ? "Waiting for your decision" : "Waiting for " + p.name);
    var h = '<div id="change-panel"><div class="panel-head"><div><span class="k">' + esc(tag(ch.app)) + " · " + esc(p.name) + " decides</span><span class=\"t\">" + esc(ch.title) +
      '</span></div><span class="spacer"></span><button type="button" class="tbtn" data-act="close-panel">Close</button></div><div class="panel-body">';
    h += '<div class="rule-box"><div><b>Rule ' + ch.rule + ".</b> " + esc(D.rules[ch.rule]) + "</div><div><b>Effect.</b> " + esc(ch.effects) + "</div></div>";
    h += '<dl class="kv"><dt>What it does</dt><dd>' + esc(ch.what) + "</dd><dt>Why</dt><dd>" + esc(ch.why) + "</dd><dt>Test case</dt><dd>" + esc(ch.test) +
      "</dd><dt>Can it be undone</dt><dd>" + esc(ch.undo) + "</dd><dt>Approver</dt><dd>" + esc(p.name) + ", " + esc(p.role.toLowerCase()) +
      "</dd><dt>Waits for</dt><dd>" + (waits.length ? esc(waits.join(" · ")) : "-") + "</dd><dt>Status</dt><dd>" + esc(status) + "</dd></dl>";
    var flags = T(c.id).flags(c.applied, c.decisions).filter(function (f) { return f.change === id; });
    if (flags.length) h += "<div>" + flags.map(function (f) { return '<span class="flag' + (f.decision ? "" : " info") + '">' + esc(f.text) + "</span>"; }).join(" ") + "</div>";
    var res = resultHTML(c, id);
    if (res) h += "<div><h4>Result</h4>" + res + "</div>";
    var bt = id === "tasks" ? T("2398").data.buildTasks : id === "tasks-2391" ? T("2391").data.buildTasks : null;
    if (bt) {
      h += "<div><h4>Build tasks</h4>" + storiesHTML(bt) + "</div>";
      questionsOf(id).forEach(function (qid) {
        var q = D.questions[qid], a = dec(c, qid);
        h += '<div class="qbox"><div><b>Question for the product owner' + (q.task ? " (build task " + q.task + ")" : "") + ":</b> " + esc(q.text) + "</div>";
        if (a) h += '<div class="ans">Answered by ' + esc(name(a.by)) + ": " + esc(a.answer) + ".</div>";
        else if (S.seat === q.owner) {
          h += '<div class="opts">' + q.options.map(function (o) {
            return '<button type="button" class="btn ghost" data-act="answer" data-q="' + qid + '" data-opt="' + esc(o) + '">' + esc(o.charAt(0).toUpperCase() + o.slice(1)) + "</button>";
          }).join("") + "</div>";
        } else h += "<div>Waiting for " + esc(name(q.owner)) + "'s answer.</div>";
        h += "</div>";
      });
    }
    h += "<div><h4>Log</h4>" + logListHTML(S.log.filter(function (e) { return e.change === id; })) + "</div>";
    return h + "</div></div>";
  }

  function panelHTML() {
    var c = conv(), p = S.panel;
    if (!p) return "";
    if (p.kind === "audit") {
      return '<div id="audit"><div class="panel-head"><div><span class="k">Every read and write</span><span class="t">Audit log · ' + S.log.length +
        ' entries</span></div><span class="spacer"></span><button type="button" class="tbtn" data-act="close-panel">Close</button></div><div class="panel-body">' +
        logListHTML(S.log) + "</div></div>";
    }
    if (!c || c.phase !== "landed") return "";
    if (p.kind === "tile") return drillHTML(c, p.id);
    if (p.kind === "change") return changePanelHTML(c, p.id);
    return "";
  }

  function scrollThreadTo(where) {
    var th = $("#thread");
    if (!th) return;
    if (where === "top") { th.scrollTop = 0; return; }
    if (where === "bottom") { th.scrollTop = th.scrollHeight; return; }
    var el = $(where);
    if (!el) return;
    th.scrollTop = el.getBoundingClientRect().top - th.getBoundingClientRect().top + th.scrollTop - 10;
  }

  function render() {
    renderRail();
    var c = conv();
    $("#audit-count").textContent = S.log.length;
    $("#band-slot").innerHTML = c && c.phase === "landed" ? bandHTML(c) : "";
    var th = $("#thread"), st = th.scrollTop;
    $("#thread-inner").innerHTML = threadHTML();
    th.scrollTop = st;
    var panel = $("#panel"), ph = panelHTML(), pst = panel.scrollTop, same = panel.dataset.key === JSON.stringify(S.panel);
    panel.innerHTML = ph;
    panel.hidden = !ph;
    panel.scrollTop = same ? pst : 0;
    panel.dataset.key = JSON.stringify(S.panel);
    var q = $("#q");
    if (q.value !== S.composer) q.value = S.composer;
    var live = S.seat === "robin" && !S.busy;
    q.disabled = !live;
    $("#send").disabled = !live || !S.composer.trim();
    $("#composer-hint").textContent = S.seat === "robin" ? "Asking as Robin Hale. Each read is logged against Robin and the ticket." :
      "Robin Hale asks; you are deciding as " + name(S.seat) + ".";
    if (pendingScroll) { var w = pendingScroll; pendingScroll = null; scrollThreadTo(w); }
    if (tour && tour.active) tour.reposition();
  }

  /* ================================================================ events */

  function after(id) { if (tour) tour.after(id); }

  /* Narrow screens (below 900 px, as in demo.css): the rail folds behind "Apps" and the panel
     overlays the conversation. Every path below does nothing at 900 px or wider. */
  var NARROW = window.matchMedia("(max-width: 899px)");
  function touring() { return !!(tour && tour.active); }
  function railOpen(on) { if (NARROW.matches) document.body.classList.toggle("rail-open", !!on); }
  /* During the tour: open the rail when a step points into it, and tuck the panel away when a
     step points into the conversation it would cover. */
  function syncNarrow(t) {
    if (!NARROW.matches || !t) return;
    railOpen($("#rail").contains(t));
    document.body.classList.toggle("panel-tucked", $("#thread").contains(t));
  }

  document.addEventListener("click", function (e) {
    if (NARROW.matches && !touring() && document.body.classList.contains("rail-open") && !e.target.closest("#rail, #rail-btn")) railOpen(false);
    var el = e.target.closest("[data-act], [data-tile], [data-seat], [data-ticket], [data-chip], [data-row]");
    if (!el) return;
    var c = conv();
    if (el.hasAttribute("data-ticket")) { pick(el.getAttribute("data-ticket")); after("pick"); return; }
    if (el.hasAttribute("data-seat")) { S.seat = el.getAttribute("data-seat"); if (!touring()) railOpen(false); render(); after("seat"); return; }
    if (el.hasAttribute("data-tile")) {
      var tid = el.getAttribute("data-tile");
      S.panel = S.panel && S.panel.kind === "tile" && S.panel.id === tid ? null : { kind: "tile", id: tid };
      render(); after("tile"); return;
    }
    if (el.hasAttribute("data-chip")) { S.panel = { kind: "change", id: el.getAttribute("data-chip") }; if (c) c.selected = el.getAttribute("data-chip"); render(); return; }
    var act = el.getAttribute("data-act"), id = el.getAttribute("data-id");
    if (!act && el.hasAttribute("data-row")) {
      var rid = el.getAttribute("data-row");
      c.selected = rid; S.panel = { kind: "change", id: rid };
      render(); after(rid === "tasks" ? "tasks" : "row"); return;
    }
    switch (act) {
      case "approve":
        if (S.busy) return;
        approve(id); c.selected = id; render(); after(id === "merge-142" ? "approve" : "approve-other"); return;
      case "reject":
        if (S.busy) return;
        reject(id); c.selected = id; render(); after(id === "merge-163" ? "reject" : "reject-other"); return;
      case "undo": undo(id); render(); return;
      case "reconsider": reconsider(id); render(); return;
      case "waiting":
        toast(S.seat === "robin" ? "Robin asked, so this change waits for its owner." : "This change is " + name(D.owner(id)) + "'s to decide.");
        return;
      case "blocked":
        var nd = unmetNeed(c, id);
        if (nd) toast((D.changes[id].app === "integration" ? "This retry waits for " : "This change waits for ") + needShort(id, nd) + ".");
        return;
      case "blocked-q": c.selected = id; S.panel = { kind: "change", id: id }; render(); return;
      case "answer": answer(el.getAttribute("data-q"), el.getAttribute("data-opt")); render(); return;
      case "mr": toast("Opens in the steward's own queue; not part of this walkthrough."); return;
      case "play": play(); after("play"); return;
      case "audit":
        S.panel = S.panel && S.panel.kind === "audit" ? null : { kind: "audit" };
        render(); after("audit"); return;
      case "new-chat": gen++; S.busy = false; S.ticket = null; S.sel = null; S.unknown = null; S.panel = null; S.composer = ""; render(); return;
      case "close-panel": S.panel = null; render(); return;
      case "rail": railOpen(!document.body.classList.contains("rail-open")); return;
      case "band-toggle": S.bandMin = !S.bandMin; render(); return;
      case "steps-toggle": if (c && c.phase === "landed") { c.stepsOpen = !c.stepsOpen; render(); } return;
    }
  });

  $("#composer").addEventListener("submit", function (e) { e.preventDefault(); send(); after("send"); });
  $("#q").addEventListener("input", function (e) { S.composer = e.target.value; $("#send").disabled = !S.composer.trim() || S.busy || S.seat !== "robin"; });
  $("#q").addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#send").click(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !touring()) railOpen(false); });

  /* ================================================================ tour */

  function sel(s) { return function () { return $(s); }; }

  var STEPS = [
    { id: "apps", major: 1, side: "right", passive: true,
      title: "The apps the agents can read",
      body: "The agents read Oracle B2C Service, CPQ, Intelligent Advisor, Customer Data Management, Oracle Integration and the work board. Reading is the default; any change waits for its owner.",
      target: sel("#rail-apps"),
      auto: function () { tour.next(); } },
    { id: "pick", major: 1, side: "bottom",
      title: "A subscription has waited since Monday",
      body: "Robin Hale is on support duty. Pick the ticket, and the agents get the question an engineer would chase across the apps by hand.",
      target: sel('[data-ticket="2398"]'),
      auto: function () { pick("2398"); after("pick"); } },
    { id: "send", major: 1, side: "top", waits: true,
      title: "Ask why it is stuck",
      body: "Send it. Each read shows as it happens: which app, which record, and personal data masked before the agents see it.",
      target: sel("#send"),
      auto: function () { send(); after("send"); } },
    { id: "band", major: 2, side: "bottom", passive: true,
      title: "What approval would change",
      body: "Three stuck requests share one cause. Once the changes are approved, they resolve in hours instead of days, their subscriptions reach billing, and the fix for the cause is ready to build.",
      target: sel("#band"),
      auto: function () { tour.next(); } },
    { id: "tile", major: 3, side: "bottom",
      title: "Open what is behind the number",
      body: "Each number opens the requests it counts and the drafted changes behind them, with the rule each change follows.",
      target: sel('[data-tile="ttr"]'),
      auto: function () { S.panel = { kind: "tile", id: "ttr" }; render(); after("tile"); } },
    { id: "cause", major: 3, side: "left", passive: true, dock: "right", scroll: "start",
      title: "The cause sat in another app",
      body: "The request stalled in the service app; the cause is a second customer record. Each finding names its source, and two past tickets show the cause keeps coming back.",
      target: sel("#answer"),
      auto: function () { tour.next(); } },
    { id: "tasks", major: 4, side: "top", scroll: "center",
      title: "The fix arrives with its tests",
      body: "Every drafted change carries its reason and a test case. Open the build tasks: three, with acceptance criteria, and one question left for the product owner.",
      target: sel('[data-row="tasks"]'),
      auto: function () { var c = conv(); c.selected = "tasks"; S.panel = { kind: "change", id: "tasks" }; render(); after("tasks"); } },
    { id: "seat", major: 5, side: "right",
      title: "The data steward decides merges",
      body: "Robin asked, so Robin cannot approve. Take Elena Marsh's seat: she owns customer data, and merges are hers to decide.",
      target: sel('[data-seat="elena"]'),
      auto: function () { S.seat = "elena"; render(); after("seat"); } },
    { id: "reject", major: 5, side: "bottom", scroll: "center",
      title: "Two people, not one customer",
      body: "The agents flagged this pair: same name and address, different birth years. Reject it and watch the numbers follow. Nothing changes in the apps.",
      before: function () { var c = conv(); c.selected = "merge-163"; S.panel = { kind: "change", id: "merge-163" }; render(); },
      target: sel('[data-act="reject"][data-id="merge-163"]'),
      avoid: sel("#band"),
      auto: function () { reject("merge-163"); conv().selected = "merge-163"; render(); after("reject"); } },
    { id: "approve", major: 5, side: "bottom", scroll: "center",
      title: "Approve the merge that is right",
      body: "This pair is one customer. Approving raises the merge request under Elena's name; the retry then waits for an engineer.",
      target: sel('[data-act="approve"][data-id="merge-142"]'),
      auto: function () { approve("merge-142"); conv().selected = "merge-142"; render(); after("approve"); } },
    { id: "play", major: 5, side: "bottom", waits: true,
      title: "Each owner decides their own",
      body: "Nadia Brandt decides the retries and the note, Tomas Reyes the problem record and the build tasks, one change at a time.",
      target: sel("#play"),
      auto: function () { play(); after("play"); } },
    { id: "results", major: 6, side: "left", passive: true, dock: "right", scroll: "start",
      title: "Approved, checked, then applied",
      body: "Before the retry, the agents checked that billing had not received the subscription. The request is solved, and the rejected pair went back to Robin untouched.",
      before: function () { var c = conv(); c.selected = "retry-142"; S.panel = { kind: "change", id: "retry-142" }; render(); },
      target: sel("#changes"),
      auto: function () { tour.next(); } },
    { id: "audit", major: 6, side: "bottom",
      title: "Every step is on record",
      body: "Each read, draft, approval and rejection is logged against the person and the ticket.",
      target: sel("#audit-btn"),
      auto: function () { S.panel = { kind: "audit" }; render(); after("audit"); } }
  ];

  STEPS.forEach(function (st) {
    var find = st.target;
    st.target = function () { var t = find(); if (touring()) syncNarrow(t); return t; };
  });

  function door(ticket) {
    return function () {
      gen++; S.busy = false; S.seat = "robin"; S.panel = null;
      if (S.convs[ticket]) { S.ticket = ticket; render(); return; }
      S.ticket = null; pick(ticket); send();
    };
  }

  var END = {
    title: "Your turn",
    body: "Ask about any ticket in the queue. Each answer names its sources, and each change waits for its owner. Nothing changes without a named approval.",
    doors: [
      { id: "night", label: "Sort the night's failed runs", hint: "", go: door("2400") },
      { id: "request", label: "Turn a request into build tasks", hint: "", go: door("2391") },
      { id: "overrule", label: "Overrule a change yourself", hint: "", go: function () {
        if (!S.convs["2398"]) landInstant("2398");
        S.ticket = "2398"; S.panel = null; pendingScroll = "#changes"; render();
      } }
    ],
    replayLabel: "Replay the walkthrough",
    exploreLabel: "Keep exploring",
    note: "Simulated data. No real company, customer or system."
  };

  /* ================================================================ URL states */

  function tourDecisions(c) {
    reject("merge-163", true);
    approve("merge-142");
    playAllNow(c);
  }

  function prime(name) {
    gen++;
    S = fresh();
    var c;
    if (name === "queue") { S.sel = "2398"; S.composer = questionOf("2398"); }
    else if (name === "answer") { landInstant("2398"); pendingScroll = "#answer"; }
    else if (name === "proposal") { landInstant("2398"); pendingScroll = "top"; }
    else if (name === "drafts") {
      c = landInstant("2398"); c.selected = "tasks"; S.panel = { kind: "change", id: "tasks" }; pendingScroll = '[data-row="problem"]';
    } else if (name === "approval") {
      c = landInstant("2398"); approve("merge-142"); S.seat = "nadia"; c.selected = "retry-142";
      S.panel = { kind: "change", id: "retry-142" }; pendingScroll = "#changes";
    } else if (name === "done" || name === "log") {
      c = landInstant("2398"); tourDecisions(c); S.seat = "robin"; pendingScroll = "#changes";
      if (name === "log") S.panel = { kind: "audit" };
    } else if (name === "night") { landInstant("2400"); pendingScroll = "top"; }
    else if (name === "request") { landInstant("2391"); pendingScroll = "top"; }
    render();
  }

  var CLICKABLE = TourEngine.DEFAULT_CLICKABLE + ", [data-row], [data-tile], [data-seat], [data-ticket], [data-chip]";

  tour = TourEngine.create({
    steps: STEPS,
    busy: function () { return S.busy; },
    clickableSelector: CLICKABLE,
    alwaysAllowSelector: "#toast",
    labels: { exit: "Exit guide", restart: "Restart walkthrough" },
    onStart: function () { prime("start"); },
    onExit: function () { if (NARROW.matches) { railOpen(false); document.body.classList.remove("panel-tucked"); } },
    end: END
  });

  window.DEMO.tour = tour;
  window.DEMO.state = function () { return S; };
  window.DEMO.render = render;
  window.DEMO.prime = prime;

  render();

  var FREE_STATE = P.get("state") || "start";
  TourEngine.boot({
    tour: tour,
    prime: prime,
    clean: function () { document.body.classList.add("clean"); },
    defaultState: "start",
    freeState: FREE_STATE
  });
})();
