/* Synthetic data: everything in this file is invented — the company, the people, the plans and prices, every id, date, duration and count. */
/* Application management agents · the walkthrough's data model.
   Invariant: current state (never mutates) + named changes + kpis(applied) + flagsFor(applied, decisions).
   Every number on screen comes out of kpis() or is a count of records here. */
(function (root) {
  "use strict";

  function copy(o) { return JSON.parse(JSON.stringify(o)); }
  function has(list, id) { return list.indexOf(id) !== -1; }
  function median(xs) {
    var s = xs.slice().sort(function (a, b) { return a - b; });
    var m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function money(n) {
    var s = String(Math.round(n)), out = "";
    while (s.length > 3) { out = "," + s.slice(-3) + out; s = s.slice(0, -3); }
    return "$" + s + out;
  }
  function fmtHours(h) { return Math.round(h) + " h"; }
  function fmtMoney(n) { return n === 0 ? "$0" : money(n) + " a month"; }
  function fmtDays(d, approx) { return (approx ? "≈ " : "") + d + " days"; }

  /* ---------------------------------------------------------------- world */

  var company = { name: "Brindle Drive", what: "car subscriptions" };
  var plans = { City: 389, Family: 529, Electric: 649 };

  var people = [
    { id: "robin", name: "Robin Hale", role: "Engineer on support duty", asks: true },
    { id: "nadia", name: "Nadia Brandt", role: "Engineer", asks: false },
    { id: "elena", name: "Elena Marsh", role: "Data steward", asks: false },
    { id: "tomas", name: "Tomas Reyes", role: "Product owner", asks: false }
  ];
  function person(id) { return people.filter(function (p) { return p.id === id; })[0]; }

  var apps = [
    { id: "service", tag: "Service", name: "Oracle B2C Service", access: "Read · notes and status on approval" },
    { id: "cpq", tag: "CPQ", name: "Oracle CPQ", access: "Read · re-pricing on the test site only" },
    { id: "advisor", tag: "Advisor", name: "Oracle Intelligent Advisor", access: "Read rule decisions" },
    { id: "customer", tag: "Customer data", name: "Oracle Fusion Customer Data Management", access: "Read · merge requests only" },
    { id: "integration", tag: "Integration", name: "Oracle Integration", access: "Read · retries on approval, after a check" },
    { id: "board", tag: "Work board", name: "Azure DevOps", access: "Read · items created on approval" }
  ];
  function app(id) { return apps.filter(function (a) { return a.id === id; })[0]; }

  /* One explicit source for who approves what. */
  var ownerByApp = { customer: "elena", integration: "nadia", service: "nadia", board: "tomas" };

  var guardrails = [
    { b: "Every change", t: "waits for its owner's approval" },
    { b: "Personal data", t: "is masked before it reaches the AI tool" },
    { b: "Every read and write", t: "is logged against the person and the ticket" }
  ];

  var queue = [
    { id: "2398", kind: "Stuck request", prio: "P1", title: "Family plan not started · request 270308-000142",
      carries: "Open since Mon 14:22", question: "Why has the subscription on request 270308-000142 not started?" },
    { id: "2391", kind: "Change request", prio: "P2", title: "Let subscribers add a second driver online",
      carries: "Accepted Thu 4 Mar · one line, no acceptance criteria", question: "Turn ticket #2391 into build tasks." },
    { id: "2400", kind: "Overnight report", prio: "P2", title: "31 failed integration runs, 22:00 to 07:00",
      carries: "Created 07:00", question: "What failed overnight, and what is safe to retry?" }
  ];

  var rules = {
    R0: "The person who asked never approves.",
    R1: "Customer records are merged only through a request the data steward decides.",
    R2: "A failed run is retried only after checking that the app it sends to has not received it.",
    R3: "A write to the service app waits for approval, one change at a time.",
    R4: "A recurring cause gets a problem record: the cause logged once, so it gets fixed.",
    R5: "A build task carries acceptance criteria and a test case; an unclear point becomes a question."
  };

  /* ============================================================ ticket #2398 */

  /* Minutes since Mon 8 Mar 00:00 on the scripted clock. */
  var REQ = {
    "142": { ref: "270308-000142", short: "…142", opened: "Mon 14:22", openedMin: 862, resolvedAt: "Tue 09:40", resolvedMin: 2020,
      plan: "Family", records: ["CU-204417", "CU-311902"], runs: ["#61842", "#61907", "#61955"] },
    "163": { ref: "270308-000163", short: "…163", opened: "Mon 16:50", openedMin: 1010, resolvedAt: "Tue 09:44", resolvedMin: 2024,
      plan: "Electric", records: ["CU-198260", "CU-312044"], runs: ["#61961", "#61968"] },
    "171": { ref: "270308-000171", short: "…171", opened: "Mon 17:35", openedMin: 1055, resolvedAt: "Tue 09:47", resolvedMin: 2027,
      plan: "City", records: ["CU-220731", "CU-312050"], runs: ["#61973", "#61979"] }
  };
  var REQ_IDS = ["142", "163", "171"];
  Object.keys(REQ).forEach(function (k) { REQ[k].price = plans[REQ[k].plan]; });

  var PAST = [
    { id: "#2291", opened: "Mon 11 Jan 15:00", resolved: "Thu 14 Jan 09:00", hours: 66, note: "Closed with no cause fix" },
    { id: "#2356", opened: "Tue 16 Feb 09:00", resolved: "Fri 19 Feb 15:00", hours: 78, note: "Closed with no cause fix" }
  ];
  var LEGS_2302 = [
    { label: "Request to ready to build", from: "18 Jan", to: "27 Jan", days: 9 },
    { label: "Ready to build to built", from: "27 Jan", to: "8 Feb", days: 12 },
    { label: "Built to released", from: "8 Feb", to: "15 Feb", days: 7 }
  ];

  var t2398 = {
    id: "2398",
    asked: "09:12", drafted: "09:13",
    summary: "Checked Service, Integration, Customer data, Advisor and the work board in 6 steps",
    steps: [
      { app: "service", read: "Request 270308-000142", query: "GET /incidents?lookupName=270308-000142&fields=status,product,contact",
        finding: "Family plan requested · waiting since Mon 14:22 · contact", mask: "R. T••••• (masked)" },
      { app: "integration", read: "Runs of ACTIVATION_TO_BILLING for this request", finding: "3 failed · MATCH-2: two customer records match" },
      { app: "customer", read: "Records matching this customer", finding: "2 active: CU-204417 holds the history; CU-311902 is new, from the dealer portal" },
      { app: "advisor", read: "Rule decision for this request", finding: "Eligible for the Family plan" },
      { app: "board", read: "Similar tickets and changes, last 90 days", finding: "#2291 and #2356, same cause · #2302 reopened" },
      { app: "integration", read: "Other open runs with MATCH-2", finding: "2 more requests stuck now (not asked: flagged apart)" }
    ],
    cause: "The subscription has not started because this customer exists twice in Customer Data Management. The dealer portal created a second record on Sunday, and the transfer to billing stops when two records match. The customer is eligible, so the plan can start once the records are one.",
    causeSources: ["service", "integration", "customer", "advisor"],
    causeParts: [
      { t: "The subscription has not started because this customer exists twice in Customer Data Management.", src: ["service", "customer"] },
      { t: "The dealer portal created a second record on Sunday, and the transfer to billing stops when two records match.", src: ["customer", "integration"] },
      { t: "The customer is eligible, so the plan can start once the records are one.", src: ["advisor"] }
    ],
    evidence: [
      { app: "service", records: "Request 270308-000142", finding: "Family plan requested Mon 14:22; not started" },
      { app: "integration", records: "Runs #61842, #61907, #61955", finding: "Each stopped at MATCH-2: two customer records match" },
      { app: "customer", records: "CU-204417 · CU-311902", finding: "Since 2023, full history · created Sun 7 Mar by the dealer portal, empty" },
      { app: "advisor", records: "Decision for request …142", finding: "Eligible for the Family plan, decided Mon 14:22" },
      { app: "board", records: "#2291 · #2356 · #2302", finding: "Same cause twice; the earlier fix reopened 22 Feb" }
    ],
    notRead: "Not read: tickets archived before 9 Dec (older than 90 days).",
    callout: "This cause recurs: third ticket in 60 days, and two more requests are stuck on it now. The earlier fix, #2302, covered website sign-ups only.",
    groups: [
      { t: "This request", ids: ["merge-142", "retry-142", "note-142"] },
      { t: "Same cause, found", ids: ["merge-163", "merge-171", "retry-others"] },
      { t: "The cause", ids: ["problem", "tasks"] }
    ],
    question: { id: "q-tasks", change: "tasks", task: 2,
      text: "While a match is under review, should the subscription wait or start on a new record?",
      options: ["wait", "start and merge later"], scripted: "wait" },
    buildTasks: [
      { n: 1, title: "Match dealer-portal sign-ups to existing customers",
        given: "Given a sign-up whose email and licence number match a customer, when the dealer submits it, then no new record is created.",
        test: "Repeat a sign-up on the test site; one record." },
      { n: 2, title: "Send unsure matches to the data steward",
        given: "Given a match on name and address only, when submitted, then a review item is raised for the steward.",
        test: "Submit a same-name, same-address sign-up; one review item, no new active record." },
      { n: 3, title: "Show \"under review\" on the request",
        given: "Given a review item is open, when an engineer opens the request, then the status says so and names the item.",
        test: "Open the request during review; status and link present." }
    ]
  };

  /* The eight named changes. `needs` lists change ids that must be approved first. */
  var CHANGES = {
    "merge-142": { ticket: "2398", app: "customer", rule: "R1", kind: "improves", chip: "Merge …142", short: "the merge request",
      title: "Merge request: CU-311902 into CU-204417",
      what: "Raises a merge request for the data steward: fold the new record CU-311902 into CU-204417.",
      why: "Keeps CU-204417, the record with the history",
      test: "One active record for this customer, history intact",
      undo: "The request can be withdrawn until the steward decides; a completed merge is not offered as undoable",
      undoable: false, needs: [], effects: "Unblocks request …142",
      result: "Merge request MR-0718 accepted by Elena Marsh. One active record remains.", mr: "MR-0718", time: "09:26" },
    "retry-142": { ticket: "2398", app: "integration", rule: "R2", kind: "improves", chip: "Retry …142", short: "the retry",
      title: "Retry run #61955 for request …142",
      what: "Checks billing for this subscription, then reruns the last failed run of ACTIVATION_TO_BILLING.",
      why: "Each run stopped at the customer match, before anything was sent",
      test: "Billing shows one Family subscription for this request, not two",
      undo: "No: a record sent to billing cannot be recalled, so billing is checked first",
      undoable: false, needs: ["merge-142"], effects: "Bills request …142 ($529 a month)",
      check: "Checked billing: nothing received.", result: "Run #62010 succeeded: Family plan started.", time: "09:33" },
    "note-142": { ticket: "2398", app: "service", rule: "R3", kind: "improves", chip: "Note …142", short: "the note",
      title: "Note the cause and set request …142 to Solved",
      what: "Adds a note naming the cause and its sources, and sets the request to Solved.",
      why: "Leaves the cause and the fix on the request",
      test: "Request shows Solved; the note names the cause and its sources",
      undo: "Yes: the request can be reopened; the note stays",
      undoable: true, needs: ["retry-142"], effects: "Resolves request …142 at 09:40",
      result: "Note added. Request 270308-000142: Solved.", time: "09:40" },
    "merge-163": { ticket: "2398", app: "customer", rule: "R1", kind: "tradeoff", chip: "Merge …163", short: "the merge request",
      title: "Merge request: CU-312044 into CU-198260",
      what: "Raises a merge request for the data steward: fold CU-312044 into CU-198260.",
      why: "Same name and address; masked data cannot tell one person from two",
      test: "One active record, and both histories belong to one person",
      undo: "The request can be withdrawn until the steward decides; a completed merge is not offered as undoable",
      undoable: false, needs: [], effects: "Unblocks request …163",
      result: "Merge request MR-0720 accepted by Elena Marsh. One active record remains.", mr: "MR-0720", time: "09:26" },
    "merge-171": { ticket: "2398", app: "customer", rule: "R1", kind: "improves", chip: "Merge …171", short: "the merge request",
      title: "Merge request: CU-312050 into CU-220731",
      what: "Raises a merge request for the data steward: fold CU-312050 into CU-220731.",
      why: "Keeps CU-220731, the record with the history",
      test: "One active record, history intact",
      undo: "The request can be withdrawn until the steward decides; a completed merge is not offered as undoable",
      undoable: false, needs: [], effects: "Unblocks request …171",
      result: "Merge request MR-0719 accepted by Elena Marsh.", mr: "MR-0719", time: "09:26" },
    "retry-others": { ticket: "2398", app: "integration", rule: "R2", kind: "improves", chip: "Retry …163, …171", short: "the merge decisions",
      title: "Retry the last failed run of requests …163 and …171, noting the cause on each",
      what: "Checks billing for each request, then reruns the last failed run of each request whose merge is in force.",
      why: "Same error, stopped before anything was sent",
      test: "Billing shows one subscription per request",
      undo: "No: a record sent to billing cannot be recalled, so billing is checked first",
      undoable: false, needs: ["merge-163", "merge-171"], needsDecided: true,
      effects: "Bills and resolves each request whose merge is in force (…163 at 09:44, …171 at 09:47)",
      check: "Checked billing for each: nothing received.", time: "09:42" },
    "problem": { ticket: "2398", app: "board", rule: "R4", kind: "improves", chip: "Problem record", short: "the problem record",
      title: "Problem record: dealer-portal sign-ups create second customer records",
      what: "Creates a problem record on the work board, linked to #2291, #2356, #2398 and the reopened #2302.",
      why: "Third ticket in 60 days; closing tickets has not fixed it",
      test: "Record links #2291, #2356, #2398 and the reopened #2302",
      undo: "Yes: the item can be removed",
      undoable: true, needs: [], effects: "None on the band; it removes a flag",
      result: "Problem record #2412 created, linked to 4 items.", time: "09:52" },
    "tasks": { ticket: "2398", app: "board", rule: "R5", kind: "decision", chip: "Build tasks", short: "the product owner's answer",
      title: "3 build tasks to fix the cause, replacing the reopened #2302",
      what: "Creates three build tasks on the work board, each with acceptance criteria and a test, and closes #2302 as replaced.",
      why: "#2302 was built from one line and reopened",
      test: "One per task: open the build tasks",
      undo: "Yes: items can be removed",
      undoable: true, needs: [], question: "q-tasks", effects: "Turnaround: days to ready-to-build 9 → 0",
      result: "Build tasks #2413, #2414, #2415 created; #2302 closed as replaced.", time: "09:58" }
  };
  var IDS_2398 = ["merge-142", "retry-142", "note-142", "merge-163", "merge-171", "retry-others", "problem", "tasks"];
  var PLAY_ORDER_2398 = ["merge-142", "merge-171", "retry-142", "note-142", "retry-others", "problem", "q-tasks", "tasks"];

  function on(applied, id) { return has(applied, id); }

  var memo = {};
  function kpis2398(applied) {
    var key = "2398|" + applied.slice().sort().join(",");
    if (memo[key]) return memo[key];
    var byHand = median(PAST.map(function (p) { return p.hours; }));
    function retryFor(r) { return r === "142" ? "retry-142" : "retry-others"; }
    function billed(r) { return on(applied, "merge-" + r) && on(applied, retryFor(r)); }
    function resolved(r) { return billed(r) && (r !== "142" || on(applied, "note-142")); }
    function hours(r) { return resolved(r) ? (REQ[r].resolvedMin - REQ[r].openedMin) / 60 : byHand; }
    var hoursBy = {}, billedBy = {}, resolvedBy = {};
    REQ_IDS.forEach(function (r) { hoursBy[r] = hours(r); billedBy[r] = billed(r); resolvedBy[r] = resolved(r); });
    var out = {
      byHand: byHand,
      ttr: median(REQ_IDS.map(hours)),
      waiting: REQ_IDS.reduce(function (s, r) { return s + (billedBy[r] ? 0 : REQ[r].price); }, 0),
      turnaround: (on(applied, "tasks") ? 0 : LEGS_2302[0].days) + LEGS_2302[1].days + LEGS_2302[2].days,
      approx: on(applied, "tasks"),
      hoursBy: hoursBy, billed: billedBy, resolved: resolvedBy
    };
    memo[key] = out;
    return out;
  }

  /* Chips behind each request: the changes its hours depend on. */
  function chipsFor2398(r) {
    return r === "142" ? ["merge-142", "retry-142", "note-142"] : ["merge-" + r, "retry-others"];
  }

  function tiles2398(applied) {
    var a = kpis2398([]), b = kpis2398(applied);
    return [
      { id: "ttr", label: "Time to resolve an incident", before: fmtHours(a.ttr), after: fmtHours(b.ttr),
        helper: "Median, the 3 requests stuck on this cause" },
      { id: "billing", label: "Subscriptions waiting to be billed", before: fmtMoney(a.waiting), after: fmtMoney(b.waiting),
        helper: "Plans the billing system has not received" },
      { id: "turnaround", label: "Turnaround from request to release", before: fmtDays(a.turnaround, a.approx), after: fmtDays(b.turnaround, b.approx),
        helper: "The fix for the cause; build and release as for #2302" }
    ];
  }

  /* Drill-down: exactly the records each number counts, from the same function. */
  function drill2398(tile, applied) {
    var k = kpis2398(applied), k0 = kpis2398([]);
    if (tile === "ttr") {
      return {
        title: "Time to resolve an incident",
        lead: "Median of the 3 requests stuck on this cause: " + fmtHours(k0.ttr) + " by hand, " + fmtHours(k.ttr) + " on approval.",
        sections: [
          { title: "Requests stuck on this cause", cols: ["Request", "Opened", "By hand", "On approval", "Changes behind it"],
            rows: REQ_IDS.map(function (r) {
              return { cells: [REQ[r].ref, REQ[r].opened, fmtHours(k0.hoursBy[r]),
                k.resolved[r] ? fmtHours(k.hoursBy[r]) + " · solved " + REQ[r].resolvedAt : fmtHours(k.hoursBy[r]) + " · still by hand"],
                chips: chipsFor2398(r), muted: !k.resolved[r] };
            }) },
          { title: "Where " + fmtHours(k0.byHand) + " by hand comes from", cols: ["Past ticket", "Opened", "Resolved", "Hours", "Outcome"],
            rows: PAST.map(function (p) { return { cells: [p.id, p.opened, p.resolved, fmtHours(p.hours), p.note] }; }) }
        ]
      };
    }
    if (tile === "billing") {
      return {
        title: "Subscriptions waiting to be billed",
        lead: fmtMoney(k0.waiting) + " today; " + fmtMoney(k.waiting) + " on approval.",
        sections: [
          { title: "Plans the billing system has not received", cols: ["Request", "Plan", "Price", "Reaches billing", "Changes behind it"],
            rows: REQ_IDS.map(function (r) {
              return { cells: [REQ[r].ref, REQ[r].plan, money(REQ[r].price) + " a month", k.billed[r] ? "Yes, on approval" : "No: still waiting"],
                chips: chipsFor2398(r).filter(function (id) { return id !== "note-142"; }), muted: !k.billed[r] };
            }) }
        ]
      };
    }
    var legs = LEGS_2302.map(function (l, i) {
      var mine = i === 0 ? (on(applied, "tasks") ? 0 : l.days) : l.days;
      return { cells: [l.label, l.days + " days", mine + " days" + (i === 0 ? "" : " (as #2302)")], chips: i === 0 ? ["tasks"] : [] };
    });
    legs.push({ cells: ["Total", k0.turnaround + " days", fmtDays(k.turnaround, k.approx)], chips: [], total: true });
    return {
      title: "Turnaround from request to release",
      lead: "Change #2302 took " + k0.turnaround + " days from request to release and was reopened 7 days after release.",
      sections: [ { title: "#2302 beside this fix", cols: ["Leg", "#2302", "This fix", "Changes behind it"], rows: legs } ]
    };
  }

  function flagsFor2398(applied, decisions) {
    var f = [], dec = decisions || {};
    if (on(applied, "merge-163") && !dec["merge-163"]) f.push({ change: "merge-163", decision: true, kind: "steward",
      text: "May be two people: birth years differ. A wrong merge is not undoable." });
    if (!on(applied, "merge-163")) f.push({ change: "merge-163", text: "Request …163 handed back to Robin Hale: records kept apart.", short: "request …163 back with Robin Hale" });
    if (on(applied, "tasks") && !dec["q-tasks"]) f.push({ change: "tasks", decision: true, kind: "question",
      text: "Build task 2 waits for the product owner's answer." });
    if (!on(applied, "merge-142") || !on(applied, "retry-142")) f.push({ change: on(applied, "merge-142") ? "retry-142" : "merge-142",
      text: "Request …142 still stuck: 3 failed runs, 2 customer records.", short: "request …142 still stuck" });
    if (!on(applied, "merge-171")) f.push({ change: "merge-171", text: "Request …171 still stuck.", short: "request …171 still stuck" });
    if (!on(applied, "problem")) f.push({ change: "problem", text: "Third ticket in 60 days and no problem record: the cause stays open.", short: "no problem record" });
    if (!on(applied, "tasks")) f.push({ change: "tasks", text: "#2302 stays reopened: no fix for the cause is ready to build.", short: "#2302 stays reopened" });
    return f;
  }

  /* Result line of retry-others depends on the merge decisions in force. */
  function resultOf(id, decisions) {
    var c = CHANGES[id], dec = decisions || {};
    if (id === "retry-others") {
      var m163 = dec["merge-163"] && dec["merge-163"].state, m171 = dec["merge-171"] && dec["merge-171"].state;
      var parts = [];
      if (m163 === "approved") parts.push("Run #62012 succeeded (…163).");
      if (m171 === "approved") parts.push("Run #62014 succeeded (…171).");
      if (m163 === "rejected") parts.push("Request …163 not retried: its merge was rejected.");
      if (m171 === "rejected") parts.push("Request …171 not retried: its merge was rejected.");
      return parts.join(" ");
    }
    return c.result || "";
  }

  /* ============================================================ ticket #2400 */

  var NIGHT = {
    text: { change: "retry-text", opened: ["02:12", "02:18", "02:26"] },
    activation: { change: "retry-activation", opened: ["01:42", "01:44", "01:47", "01:49", "01:51", "01:53"],
      prices: [529, 389, 649, 389, null, null] },
    quotes: { change: null, opened: ["23:15", "06:10"] }
  };
  var NIGHT_PAST = [{ id: "#2318", hours: 9 }, { id: "#2344", hours: 10 }, { id: "#2379", hours: 12 }];
  var NIGHT_RESOLVE = "09:50";
  function clockMin(hhmm, nextDay) {
    var p = hhmm.split(":"); var m = Number(p[0]) * 60 + Number(p[1]);
    return m;
  }
  /* Requests opened on Monday evening sit before midnight; the rest are Tuesday's small hours. */
  function nightHours(opened, resolve) {
    var o = clockMin(opened), r = clockMin(resolve);
    if (o > r) o -= 24 * 60;
    return (r - o) / 60;
  }

  var t2400 = {
    id: "2400",
    asked: "09:45", drafted: "09:46",
    summary: "Checked Integration, Service and CPQ in 5 steps",
    steps: [
      { app: "integration", read: "Failed runs, 22:00 to 07:00", query: "GET /monitoring/instances?status=FAILED&from=22:00&to=07:00", finding: "31 failed runs in 4 integrations" },
      { app: "integration", read: "Error of each failed run", finding: "Grouped into 4 causes" },
      { app: "service", read: "Open requests waiting on these runs", finding: "11 open requests waiting" },
      { app: "cpq", read: "Quotes behind QUOTE_TO_SERVICE", finding: "5 quotes with no delivery address" },
      { app: "integration", read: "Whether the 24 that look safe already arrived", finding: "22 not received · 2 already reached billing" }
    ],
    cause: "31 runs failed overnight in 4 integrations, for 4 causes. 22 are safe to retry on approval; 2 already reached billing and are not retried.",
    causeSources: ["integration", "service", "cpq"],
    table: [
      { integration: "TEXT_NOTICE_SEND", failed: 18, cause: "Text provider timed out, 02:10 to 02:30", verdict: "Safe to retry: nothing was sent", tone: "ok" },
      { integration: "ACTIVATION_TO_BILLING", failed: 6, cause: "Billing system busy, 01:40 to 01:55", verdict: "4 safe to retry · 2 already reached billing: do not retry", tone: "warn" },
      { integration: "QUOTE_TO_SERVICE", failed: 5, cause: "Quote has no delivery address", verdict: "Fix the data in CPQ first", tone: "warn" },
      { integration: "INVOICE_COPY_SEND", failed: 2, cause: "Message over the size limit", verdict: "Needs a code change: a ticket, no draft", tone: "warn" }
    ],
    notRead: null,
    groups: [
      { t: "Safe to retry", ids: ["retry-text", "retry-activation"] },
      { t: "Fix first", ids: ["task-quotes", "defect-size"] }
    ]
  };

  CHANGES["retry-text"] = { ticket: "2400", app: "integration", rule: "R2", kind: "improves", chip: "Retry texts", short: "the retry",
    title: "Retry 18 runs of TEXT_NOTICE_SEND",
    what: "Checks the text provider for each notice, then reruns the 18 failed runs.",
    why: "The provider timed out before anything was sent",
    test: "Each of the 3 waiting requests shows one notice sent",
    undo: "No: a sent text cannot be recalled, so the text provider is checked first",
    undoable: false, needs: [], effects: "Resolves 3 requests at 09:50",
    check: "Checked the provider: nothing received.", result: "18 runs succeeded.", time: "09:49" };
  CHANGES["retry-activation"] = { ticket: "2400", app: "integration", rule: "R2", kind: "improves", chip: "Retry activations", short: "the retry",
    title: "Retry 4 runs of ACTIVATION_TO_BILLING; mark 2 as received",
    what: "Checks billing for each of the 6 runs, reruns the 4 billing has not received and marks the other 2 as received.",
    why: "Billing was busy; 2 runs reached it before failing",
    test: "Billing shows one subscription per request, none twice",
    undo: "No: a record sent to billing cannot be recalled, so billing is checked first",
    undoable: false, needs: [], effects: "Bills 4 plans and resolves 6 requests at 09:50",
    check: "Checked billing: 4 not received, 2 already received.", result: "4 runs succeeded; 2 marked received, not retried.", time: "09:49" };
  CHANGES["task-quotes"] = { ticket: "2400", app: "board", rule: "R5", kind: "improves", chip: "Quote task", short: "the task",
    title: "Work-board task: add 5 delivery addresses in Oracle CPQ",
    what: "Creates a task listing the 5 quotes with no delivery address, to fix in CPQ before a retry.",
    why: "A retry fails again until the address is there",
    test: "Each of the 5 quotes shows a delivery address; the run succeeds once",
    undo: "Yes: the item can be removed",
    undoable: true, needs: [], effects: "None today: the 2 quote requests stay with an engineer",
    result: "Task created on the work board, 5 quotes listed.", time: "09:51" };
  CHANGES["defect-size"] = { ticket: "2400", app: "board", rule: "R5", kind: "improves", chip: "Size defect", short: "the defect",
    title: "Work-board defect: INVOICE_COPY_SEND over the size limit",
    what: "Creates a defect with the 2 failed messages attached, personal data masked.",
    why: "Needs a code change; no retry can fix it",
    test: "An invoice copy at the size of the failed ones sends on the test site",
    undo: "Yes: the item can be removed",
    undoable: true, needs: [], effects: "None today",
    result: "Defect created on the work board, 2 messages attached (masked).", time: "09:51" };
  var IDS_2400 = ["retry-text", "retry-activation", "task-quotes", "defect-size"];

  function kpis2400(applied) {
    var key = "2400|" + applied.slice().sort().join(",");
    if (memo[key]) return memo[key];
    var byHand = median(NIGHT_PAST.map(function (p) { return p.hours; }));
    var hours = [], waiting = 0, rows = [];
    Object.keys(NIGHT).forEach(function (g) {
      var grp = NIGHT[g];
      grp.opened.forEach(function (o, i) {
        var res = !!grp.change && on(applied, grp.change);
        var h = res ? nightHours(o, NIGHT_RESOLVE) : byHand;
        hours.push(h);
        var price = grp.prices && grp.prices[i];
        if (price && !res) waiting += price;
        rows.push({ group: g, opened: o, hours: h, resolved: res, price: price || 0, change: grp.change });
      });
    });
    var out = { byHand: byHand, ttr: median(hours), waiting: waiting, rows: rows };
    memo[key] = out;
    return out;
  }
  function tiles2400(applied) {
    var a = kpis2400([]), b = kpis2400(applied);
    return [
      { id: "ttr", label: "Time to resolve an incident", before: fmtHours(a.ttr), after: fmtHours(b.ttr),
        helper: "Median, the 11 requests waiting on last night's runs" },
      { id: "billing", label: "Subscriptions waiting to be billed", before: fmtMoney(a.waiting), after: fmtMoney(b.waiting),
        helper: "Plans the billing system has not received" }
    ];
  }
  var GROUP_NAME = { text: "TEXT_NOTICE_SEND", activation: "ACTIVATION_TO_BILLING", quotes: "QUOTE_TO_SERVICE" };
  function drill2400(tile, applied) {
    var k = kpis2400(applied), k0 = kpis2400([]);
    if (tile === "ttr") {
      return {
        title: "Time to resolve an incident",
        lead: "Median of the 11 requests waiting: " + fmtHours(k0.ttr) + " by hand, " + fmtHours(k.ttr) + " on approval.",
        sections: [
          { title: "Requests waiting on last night's runs", cols: ["Integration", "Opened", "By hand", "On approval", "Change"],
            rows: k.rows.map(function (r) {
              return { cells: [GROUP_NAME[r.group], r.opened, fmtHours(k0.byHand), r.resolved ? fmtHours(r.hours) + " · solved " + NIGHT_RESOLVE : fmtHours(r.hours) + " · by hand"],
                chips: r.change ? [r.change] : ["task-quotes"], muted: !r.resolved };
            }) },
          { title: "Where " + fmtHours(k0.byHand) + " by hand comes from", cols: ["Past overnight ticket", "Hours"],
            rows: NIGHT_PAST.map(function (p) { return { cells: [p.id, fmtHours(p.hours)] }; }) }
        ]
      };
    }
    return {
      title: "Subscriptions waiting to be billed",
      lead: fmtMoney(k0.waiting) + " today; " + fmtMoney(k.waiting) + " on approval.",
      sections: [
        { title: "Plans the billing system has not received", cols: ["Opened", "Price", "Reaches billing", "Change"],
          rows: k.rows.filter(function (r) { return r.price; }).map(function (r) {
            return { cells: [r.opened, money(r.price) + " a month", r.resolved ? "Yes, on approval" : "No: still waiting"], chips: [r.change], muted: !r.resolved };
          }) }
      ]
    };
  }
  function flagsFor2400(applied) {
    var f = [];
    if (!on(applied, "retry-text")) f.push({ change: "retry-text", text: "3 requests wait for a text that was never sent.", short: "3 texts unsent" });
    if (!on(applied, "retry-activation")) f.push({ change: "retry-activation", text: "4 plans not received by billing.", short: "4 plans not billed" });
    return f;
  }

  /* ============================================================ ticket #2391 */

  var t2391 = {
    id: "2391",
    asked: "10:02", drafted: "10:03",
    summary: "Checked Service, Integration, Advisor and the work board in 4 steps",
    steps: [
      { app: "service", read: "Requests about adding a driver, last 90 days", query: "GET /incidents?q=subject like 'add driver'&since=90d",
        finding: "212 \"add driver\" requests in 90 days, handled by phone" },
      { app: "integration", read: "DRIVER_TO_BILLING", finding: "Used by 2 flows" },
      { app: "advisor", read: "Decision for a sample case", finding: "Eligible; a driver under 25 returns \"refer\": a person decides" },
      { app: "board", read: "Similar requests", finding: "#2207, the same request, closed last year undelivered" }
    ],
    cause: "Subscribers ask for this by phone today: 212 requests in 90 days. Three build tasks cover it, each with acceptance criteria and a test; two points need the product owner first.",
    causeSources: ["service", "integration", "advisor", "board"],
    notRead: "Not read: business rules in the service app, which this connector cannot read; the routing of \"add driver\" requests was not checked.",
    buildTasks: [
      { n: 1, title: "Add a second driver from the account page",
        given: "Given an active subscription, when the subscriber adds a driver's name, birth date and licence number, then a request is created and sent for a rule decision.",
        test: "Add a driver on the test site; one request, one decision." },
      { n: 2, title: "Act on the rule decision",
        given: "Given a new driver, when the rule decision is eligible, then the driver is added and DRIVER_TO_BILLING sends the change once.",
        test: "Add a 30-year-old driver on the test site; driver added, one change in billing." },
      { n: 3, title: "Show the driver on the subscription",
        given: "Given an added driver, when the subscriber opens the subscription, then the driver is listed with a start date.",
        test: "Open the subscription after adding; driver and date shown." }
    ],
    questions: [
      { id: "q-2391-age", text: "A driver under 25: surcharge or refusal?", options: ["surcharge", "refusal"], scripted: "surcharge" },
      { id: "q-2391-overdue", text: "May a driver be added while a payment is overdue?", options: ["yes", "no"], scripted: "no" }
    ],
    groups: [ { t: "The request", ids: ["tasks-2391"] } ]
  };
  CHANGES["tasks-2391"] = { ticket: "2391", app: "board", rule: "R5", kind: "decision", chip: "Build tasks", short: "the product owner's answers",
    title: "3 build tasks for adding a driver online, linked to #2207",
    what: "Creates three build tasks on the work board, each with acceptance criteria and a test, linked to #2207.",
    why: "#2207 was closed undelivered; the request came back",
    test: "One per task: open the build tasks",
    undo: "Yes: items can be removed",
    undoable: true, needs: [], questions: ["q-2391-age", "q-2391-overdue"], effects: "Turnaround: days to ready-to-build 9 → 0",
    result: "Build tasks #2416, #2417, #2418 created, linked to #2207.", time: "10:12" };
  var IDS_2391 = ["tasks-2391"];

  function kpis2391(applied) {
    var t = (on(applied, "tasks-2391") ? 0 : LEGS_2302[0].days) + LEGS_2302[1].days + LEGS_2302[2].days;
    return { turnaround: t, approx: on(applied, "tasks-2391") };
  }
  function tiles2391(applied) {
    var a = kpis2391([]), b = kpis2391(applied);
    return [ { id: "turnaround", label: "Turnaround from request to release", before: fmtDays(a.turnaround, a.approx), after: fmtDays(b.turnaround, b.approx),
      helper: "Build and release as for #2302, the last released change" } ];
  }
  function drill2391(tile, applied) {
    var k = kpis2391(applied), k0 = kpis2391([]);
    var legs = LEGS_2302.map(function (l, i) {
      var mine = i === 0 ? (on(applied, "tasks-2391") ? 0 : l.days) : l.days;
      return { cells: [l.label, l.days + " days", mine + " days" + (i === 0 ? "" : " (as #2302)")], chips: i === 0 ? ["tasks-2391"] : [] };
    });
    legs.push({ cells: ["Total", k0.turnaround + " days", fmtDays(k.turnaround, k.approx)], chips: [], total: true });
    return { title: "Turnaround from request to release", lead: "#2302, the last released change, took " + k0.turnaround + " days.",
      sections: [ { title: "#2302 beside this request", cols: ["Leg", "#2302", "This request", "Changes behind it"], rows: legs } ] };
  }
  function flagsFor2391(applied, decisions) {
    var f = [], dec = decisions || {};
    var open = t2391.questions.filter(function (q) { return !dec[q.id]; }).length;
    if (on(applied, "tasks-2391") && open) f.push({ change: "tasks-2391", decision: true, kind: "question",
      text: open + (open === 1 ? " question waits" : " questions wait") + " for the product owner's answer." , n: open });
    return f;
  }

  /* ============================================================ per ticket */

  var TICKETS = {
    "2398": { data: t2398, ids: IDS_2398, kpis: kpis2398, tiles: tiles2398, drill: drill2398, flags: flagsFor2398, play: PLAY_ORDER_2398,
      questions: [t2398.question] },
    "2400": { data: t2400, ids: IDS_2400, kpis: kpis2400, tiles: tiles2400, drill: drill2400, flags: flagsFor2400, play: IDS_2400, questions: [] },
    "2391": { data: t2391, ids: IDS_2391, kpis: kpis2391, tiles: tiles2391, drill: drill2391, flags: flagsFor2391,
      play: ["q-2391-age", "q-2391-overdue", "tasks-2391"], questions: t2391.questions }
  };
  var QUESTIONS = {};
  Object.keys(TICKETS).forEach(function (t) {
    TICKETS[t].questions.forEach(function (q) { QUESTIONS[q.id] = q; q.ticket = t; });
  });
  QUESTIONS["q-tasks"].owner = "tomas"; QUESTIONS["q-tasks"].time = "09:55";
  QUESTIONS["q-2391-age"].owner = "tomas"; QUESTIONS["q-2391-age"].time = "10:10";
  QUESTIONS["q-2391-overdue"].owner = "tomas"; QUESTIONS["q-2391-overdue"].time = "10:10";

  function owner(id) { return ownerByApp[CHANGES[id].app]; }

  root.DEMO = {
    company: company, plans: plans, people: people, person: person, apps: apps, app: app, ownerByApp: ownerByApp, owner: owner,
    guardrails: guardrails, queue: queue, rules: rules, changes: CHANGES, tickets: TICKETS, questions: QUESTIONS,
    requests: REQ, past: PAST, legs2302: LEGS_2302,
    kpis: kpis2398, flagsFor: flagsFor2398, resultOf: resultOf,
    fmt: { hours: fmtHours, money: fmtMoney, days: fmtDays },
    copy: copy, median: median
  };
})(typeof window !== "undefined" ? window : this);
