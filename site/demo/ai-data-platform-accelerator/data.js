/* AI Data Platform accelerator · walkthrough data.
   Synthetic tenancy, names, links and IDs. Every resource name, plan line,
   output and handover line is computed from the form's inputs (cfg), so a
   change in the form carries through every later screen. Figures come only
   from the pack spec and the accelerator author's architecture pictures. */
(function () {
  "use strict";

  var D = window.DEMO = window.DEMO || {};

  /* ---- the synthetic tenancy ---- */
  D.tenancy = {
    name: "example-tenancy",
    home: "eu-amsterdam-1",
    user: "engineer@example.com",
    regions: ["eu-frankfurt-1", "eu-amsterdam-1", "uk-london-1"],
    parents: ["root (tenancy)", "projects"],
    groups: ["data-team", "analytics-devs"],
    /* names already taken in this tenancy: a clash makes the preflight NO-GO */
    taken: ["sandbox", "sandbox-devs", "data-team", "analytics-devs"]
  };

  D.defaults = {
    prefix: "demo",
    parent: "root (tenancy)",
    env: "test",
    region: "eu-frankfurt-1",
    groupMode: "new",
    existingGroup: "data-team",
    members: "data.engineer@example.com, analyst@example.com, ai.developer@example.com",
    budget: 500,
    threshold: 80,
    owner: "owner@example.com",
    dbSize: "2 ECPU · 1 TB (smallest)",
    allowList: false,
    allowRange: "203.0.113.0/24",
    schedule: false,
    bucket: true
  };

  D.copy = function (o) { var r = {}, k; for (k in o) { if (o.hasOwnProperty(k)) { r[k] = o[k]; } } return r; };

  D.validPrefix = function (p) { return /^[a-z][a-z0-9-]{1,19}$/.test(p || ""); };

  /* the team's members, from the form (new group only) */
  D.memberList = function (cfg) {
    return String(cfg.members || "").split(/[,\s]+/).filter(function (m) { return m; });
  };
  D.validMembers = function (cfg) {
    var l = D.memberList(cfg);
    return cfg.groupMode !== "new" || (l.length > 0 && l.every(function (m) { return /^[^@\s]+@example\.com$/.test(m); }));
  };

  /* ---- the value band: one scale, full bar = 8 hours ---- */
  D.SCALE_MIN = 480;
  D.metrics = [
    { id: "time", label: "Time to a ready platform", kindWord: "estimate + measured",
      before: "6–8 hours by hand", beforeTag: "SoftServe estimate", beforeLo: 360, beforeHi: 480,
      after: "under 1 hour", afterSegs: [{ kind: "hands", from: 0, to: 15 }, { kind: "run", from: 15, to: 55 }],
      afterTag: "about 15 minutes hands-on (estimate), then an unattended run of about 40 minutes (measured, SoftServe test deployments, December 2026)",
      recapTag: "about 15 minutes hands-on (estimate), then a run of about 40 minutes (measured)" },
    { id: "hands", label: "Engineer's hands-on time", kindWord: "estimate",
      before: "about a working day", beforeTag: "SoftServe estimate", beforeLo: 360, beforeHi: 480,
      after: "about 15 min", afterSegs: [{ kind: "hands", from: 0, to: 15 }], afterTag: "SoftServe estimate; all of it before the run starts",
      recapTag: "SoftServe estimate, before the run" },
    { id: "manual", label: "Manual console steps after the run starts", kindWord: "",
      before: "every step, by hand", beforeTag: "in the OCI console and the Workbench",
      after: "0", afterTag: "access, database and notebooks set up by the run",
      recapTag: "access, database and notebooks set up by the run" },
    { id: "demo", label: "From request to a live demo in the customer's tenancy", kindWord: "planned",
      before: "", beforeTag: "",
      after: "1 day", afterTag: "deploy in the morning, load sample data, walk the customer through it in the afternoon",
      recapTag: "planned" }
  ];

  /* What each number is made of (the drill-downs). */
  D.byHand = [
    { step: "Compartment", stage: "home" },
    { step: "Team group", stage: "home" },
    { step: "Access policies", stage: "home" },
    { step: "Budget and its alert", stage: "home" },
    { step: "Vault and the database password", stage: "deploy" },
    { step: "Database", stage: "deploy" },
    { step: "Platform", stage: "deploy" },
    { step: "Workspace", stage: "deploy" },
    { step: "Workbench role for the team", stage: "workbench" },
    { step: "Database catalog", stage: "workbench" },
    { step: "Notebook cluster", stage: "workbench" }
  ];
  D.handsOn = [
    { step: "Check the tenancy", sub: "preflight.sh in OCI Cloud Shell, read-only" },
    { step: "Fill in one form", sub: "OCI Resource Manager; smallest sizes by default" },
    { step: "Start the run", sub: "Apply; the rest runs unattended" }
  ];
  D.inRun = [
    { step: "Team gets the Workbench administrator role", sub: "AI_DATA_PLATFORM_ADMIN" },
    { step: "Database connected as a catalog", sub: "over mutual TLS, password read from OCI Vault" },
    { step: "Spark notebook cluster", sub: "stops after 15 idle minutes" }
  ];
  D.demoDay = [
    { step: "Morning", sub: "deploy the environment in the customer's tenancy" },
    { step: "Then", sub: "load sample data" },
    { step: "Afternoon", sub: "walk the customer through the Workbench" }
  ];

  D.stageNames = {
    home: "Home region: access and budget",
    wait: "Wait for the access policies",
    deploy: "Deployment region: data and platform",
    workbench: "Workbench setup, inside the same run",
    outputs: "Outputs"
  };

  /* ---- names, from the form ---- */
  D.names = function (cfg) {
    var p = cfg.prefix;
    return {
      compartment: p,
      group: cfg.groupMode === "new" ? p + "-devs" : cfg.existingGroup,
      policyPlatform: p + "-platform-service",
      policyTeam: p + "-devs",
      budget: p + "-budget",
      vault: p + "-vault",
      secret: p + "-db-admin",
      db: p + "-adb",
      bucket: p + "-lake",
      platform: p + "-dataplatform",
      workspace: "main",
      catalog: p.replace(/-/g, "_") + "_adb",
      cluster: "dev_spark",
      tags: "project=" + p + " · env=" + (cfg.env || "test")
    };
  };

  /* ---- the plan: what the one run builds, stage by stage ---- */
  D.plan = function (cfg) {
    var n = D.names(cfg), t = D.tenancy;
    var dbDetail = "2 ECPU · 1 TB · mutual TLS" +
      (cfg.allowList ? " · IP allow-list " + cfg.allowRange : "") +
      (cfg.schedule ? " · stop and start schedule (UTC)" : "") +
      " · Oracle APEX and SQL Developer Web";
    var stages = [
      { id: "home", where: t.home, items: [
        { key: "compartment", kind: "Compartment", name: n.compartment, detail: "under " + cfg.parent + " · everything below lives here", log: "compartment " + n.compartment + ": created" },
        cfg.groupMode === "new"
          ? { key: "group", kind: "Group", name: n.group, detail: "new team group with its members: " + D.memberList(cfg).join(", "), log: "group " + n.group + ": created with members " + D.memberList(cfg).join(", ") }
          : { key: "group", kind: "Group", name: n.group, detail: "existing group, used as is; its members keep their access", log: "group " + n.group + ": existing, used as is; its members keep their access", existing: true },
        { key: "policyPlatform", kind: "Policy", name: n.policyPlatform, detail: "the rights the platform itself needs", log: "policy " + n.policyPlatform + ": created" },
        { key: "policyTeam", kind: "Policy", name: n.policyTeam, detail: "the team may create, change and delete, only in this compartment", log: "policy " + n.policyTeam + ": created" },
        { key: "budget", kind: "Budget", name: n.budget, detail: "USD " + cfg.budget + " a month · alert at " + cfg.threshold + "% to " + cfg.owner, log: "budget " + n.budget + " (USD " + cfg.budget + " a month) and its alert: created" }
      ] },
      { id: "wait", where: t.home, items: [
        { key: "wait", kind: "Wait", name: "90 seconds", detail: "so the platform sees its access policies", log: "waiting 90 s for the access policies to reach the platform" }
      ] },
      { id: "deploy", where: cfg.region, items: [
        { key: "vault", kind: "Vault", name: n.vault, detail: "OCI Vault, AES-256 master key", log: "vault " + n.vault + ": created" },
        { key: "secret", kind: "Secret", name: n.secret, detail: "database password, only in the vault: never in logs or outputs", log: "secret " + n.secret + ": stored in the vault (value not shown)" },
        { key: "db", kind: "Oracle Autonomous AI Lakehouse", name: n.db, detail: dbDetail, log: "Autonomous AI Lakehouse " + n.db + ": available" }
      ].concat(cfg.bucket ? [
        { key: "bucket", kind: "OCI Object Storage bucket", name: n.bucket, detail: "landing bucket for files from outside", log: "bucket " + n.bucket + ": created" }
      ] : []).concat([
        { key: "platform", kind: "Oracle AI Data Platform", name: n.platform, detail: "workspace \"main\" · AI features on", log: "AI Data Platform " + n.platform + ", workspace main: active" },
        { key: "genai", kind: "OCI Generative AI", name: "chat and embedding models", detail: "reached through the platform's policy · nothing to deploy", log: "Generative AI access through the platform's policy: granted" }
      ]) },
      { id: "workbench", where: cfg.region, items: [
        { key: "role", kind: "Workbench role", name: "AI_DATA_PLATFORM_ADMIN", detail: "given to " + n.group, log: "setup/workbench-setup.py: " + n.group + " → AI_DATA_PLATFORM_ADMIN" },
        { key: "catalog", kind: "Catalog", name: n.catalog, detail: "the database, connected over mutual TLS; password read from the vault", log: "setup/workbench-setup.py: catalog " + n.catalog + " → " + n.db },
        { key: "cluster", kind: "Notebook cluster", name: n.cluster, detail: "Spark 3.5.0 · driver 2 OCPU / 16 GB + 1 worker · stops after 15 idle minutes", log: "setup/workbench-setup.py: cluster " + n.cluster + " ready" }
      ] },
      { id: "outputs", where: cfg.region, items: [
        { key: "outputs", kind: "Outputs", name: "links, IDs and next steps", detail: "kept with the stack in OCI Resource Manager", log: "outputs written: links, IDs, next steps" }
      ] }
    ];
    return stages;
  };

  D.planLines = function (cfg) {
    var out = [];
    D.plan(cfg).forEach(function (st) { st.items.forEach(function (it) { out.push({ stage: st.id, where: st.where, text: it.log, key: it.key }); }); });
    return out;
  };

  /* A re-plan against what the last run built: what would change. */
  D.diff = function (applied, cfg) {
    function idx(c) {
      var m = {};
      D.plan(c).forEach(function (st) { st.items.forEach(function (it) { if (it.key !== "wait" && it.key !== "outputs") { m[it.key] = it.kind + " " + it.name + " · " + it.detail; } }); });
      return m;
    }
    var a = idx(applied), b = idx(cfg), out = [], k;
    for (k in b) { if (b.hasOwnProperty(k)) {
      if (!a.hasOwnProperty(k)) { out.push({ op: "add", text: b[k] }); }
      else if (a[k] !== b[k]) { out.push({ op: "change", text: b[k] }); }
    } }
    for (k in a) { if (a.hasOwnProperty(k) && !b.hasOwnProperty(k)) { out.push({ op: "remove", text: a[k] }); } }
    if (applied.env !== cfg.env || applied.prefix !== cfg.prefix) { out.push({ op: "change", text: "Tags on every resource · " + D.names(cfg).tags }); }
    return out;
  };

  /* ---- the read-only preflight ---- */
  D.preflight = function (cfg) {
    var t = D.tenancy, n = D.names(cfg);
    var clash = [];
    if (t.taken.indexOf(n.compartment) !== -1) { clash.push("compartment " + n.compartment); }
    if (cfg.groupMode === "new" && t.taken.indexOf(n.group) !== -1) { clash.push("group " + n.group); }
    var checks = [
      { ok: true, text: "Home region is " + t.home + ": access and budget go there" },
      { ok: true, text: "Deployment region " + cfg.region + " is subscribed" },
      { ok: true, text: t.user + " has administrator rights" },
      { ok: true, text: "Database quota: room for 2 ECPU in " + cfg.region },
      { ok: true, text: "AI Data Platform quota in " + cfg.region },
      clash.length
        ? { ok: false, text: "Name clash: " + clash.join(" and ") + " already exists" }
        : { ok: true, text: "No name clashes for " + n.compartment + (cfg.groupMode === "new" ? " or " + n.group : "") }
    ];
    var go = checks.every(function (c) { return c.ok; });
    return { checks: checks, go: go };
  };

  /* ---- outputs and the compartment's resources ---- */
  var MASK = "••••••";
  D.ocid = function (kind) { return "ocid1." + kind + ".oc1.." + MASK; };

  D.outputs = function (cfg) {
    var n = D.names(cfg);
    var rows = [
      { key: "workbench_url", value: "https://" + MASK + ".example.com/workbench/main", link: "workbench" },
      { key: "apex_url", value: "https://" + MASK + ".example.com/ords/apex" },
      { key: "sql_developer_web_url", value: "https://" + MASK + ".example.com/ords/sql-developer" },
      { key: "compartment_id", value: D.ocid("compartment") },
      { key: "platform_id", value: D.ocid("dataplatform") },
      { key: "database_id", value: D.ocid("autonomousdatabase") },
      { key: "team_group", value: n.group },
      { key: "catalog", value: n.catalog },
      { key: "notebook_cluster", value: n.cluster },
      { key: "db_admin_password", value: "kept in OCI Vault secret " + n.secret + ", not printed", muted: true }
    ];
    if (cfg.bucket) { rows.splice(7, 0, { key: "landing_bucket", value: n.bucket }); }
    rows.push({ key: "next_steps", value: "1. Run handover.py · 2. Run smoke-test.sh as a team member" });
    return rows;
  };

  D.resources = function (cfg) {
    var rows = [];
    D.plan(cfg).forEach(function (st) {
      st.items.forEach(function (it) {
        if (it.key === "wait" || it.key === "outputs" || it.key === "genai") { return; }
        rows.push({ name: it.name, kind: it.kind, where: st.where, existing: !!it.existing });
      });
    });
    return rows;
  };

  /* ---- day 2: the scripts in OCI Cloud Shell ---- */
  D.scripts = [
    { id: "handover", file: "handover.py", what: "writes the team's handover from the stack outputs" },
    { id: "smoke", file: "smoke-test.sh", what: "runs as a team member and proves create, read, update and delete rights" },
    { id: "cluster", file: "cluster.sh", what: "notebook cluster status, start and stop" },
    { id: "db", file: "db-stop-start.sh", what: "stops or starts the database now" },
    { id: "discover", file: "discover.sh", what: "read-only inventory, secrets masked" },
    { id: "teardown", file: "teardown.sh", what: "removes everything the run created, including what the platform creates itself, in two steps around the stack's Destroy job" }
  ];

  D.handover = function (cfg) {
    var n = D.names(cfg);
    return {
      title: "AI Data Platform environment " + n.compartment + ": handover for the team",
      parts: [
        { h: "Sign in", lines: ["Workbench: https://" + MASK + ".example.com/workbench/main, workspace main", cfg.groupMode === "new" ? "Members of " + n.group + ", added by the run: " + D.memberList(cfg).join(", ") : "Members of " + n.group + " keep their access and sign in with their OCI accounts"] },
        { h: "Your access", lines: ["Group " + n.group + " holds AI_DATA_PLATFORM_ADMIN in the Workbench", "and may create, change and delete everything in compartment " + n.compartment] },
        { h: "Data", lines: ["Catalog " + n.catalog + ": the Autonomous AI Lakehouse " + n.db, "Oracle APEX and SQL Developer Web: links in the stack outputs"].concat(cfg.bucket ? ["Landing bucket " + n.bucket + " for files from outside"] : []) },
        { h: "Compute and AI", lines: ["Notebook cluster dev_spark stops after 15 idle minutes", "Chat and embedding models through OCI Generative AI"] },
        { h: "Costs", lines: ["Budget USD " + cfg.budget + " a month; an alert goes to " + cfg.owner + " at " + cfg.threshold + "%"] }
      ]
    };
  };

  D.scriptRun = function (id, cfg, st) {
    var n = D.names(cfg), lines = [];
    var cmd = "./scripts/";
    if (id === "handover") {
      return { cmd: "python3 " + cmd + "handover.py", lines: [
        "reading the stack outputs of " + n.compartment,
        "database password: not read, it stays in the vault",
        "wrote handover-" + n.compartment + ".md",
        "DONE"
      ] };
    }
    if (id === "smoke") {
      return { cmd: cmd + "smoke-test.sh --as-team-member", lines: [
        "signed in as a test member of " + n.group,
        "create a test object in " + n.compartment + " · ok",
        "read it · ok",
        "update it · ok",
        "delete it · ok",
        "PASS: the team's rights work"
      ] };
    }
    if (id === "cluster") {
      var to = st.cluster === "ACTIVE" ? "STOPPED" : "ACTIVE";
      return { cmd: cmd + "cluster.sh " + (to === "STOPPED" ? "stop" : "start"), lines: [
        n.cluster + ": " + st.cluster,
        n.cluster + ": " + (to === "STOPPED" ? "stopping" : "starting"),
        n.cluster + ": " + to
      ], set: { cluster: to } };
    }
    if (id === "db") {
      var dto = st.db === "AVAILABLE" ? "STOPPED" : "AVAILABLE";
      return { cmd: cmd + "db-stop-start.sh " + (dto === "STOPPED" ? "stop" : "start"), lines: [
        n.db + ": " + st.db,
        n.db + ": " + (dto === "STOPPED" ? "stopping" : "starting"),
        n.db + ": " + dto
      ], set: { db: dto } };
    }
    if (id === "discover") {
      lines = ["read-only: nothing is changed"];
      D.resources(cfg).forEach(function (r) { lines.push(r.kind + " · " + r.name + " · " + r.where); });
      lines.push("notebook cluster " + n.cluster + " · " + st.cluster);
      lines.push("database " + n.db + " · " + st.db);
      lines.push("database password · •••••••• (in OCI Vault)");
      return { cmd: cmd + "discover.sh", lines: lines };
    }
    if (id === "teardown") {
      return { cmd: cmd + "teardown.sh pre", lines: [
        cfg.bucket ? "emptying bucket " + n.bucket : "no landing bucket: nothing to empty",
        "pre-step done",
        "> OCI Resource Manager: Destroy job",
        "destroying the stack's resources in " + n.compartment,
        "Destroy job: succeeded",
        "$ " + cmd + "teardown.sh post",
        "removing the storage buckets and log groups the platform created itself",
        "post-step done: everything the run created is removed, including what the platform created itself"
      ], set: { torn: true } };
    }
    return { cmd: "", lines: [] };
  };
})();
