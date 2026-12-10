/* Project history insights — walkthrough data.
   EVERYTHING HERE IS INVENTED: the projects, companies, people, documents,
   identifiers and amounts (euros). No customer, real project or real figure.

   The shape: a draft bid at rest (it never mutates), the linked history, and
   six findings whose numbers are functions of the state:
     state = { answered, team, plan:{p1,p2,p3}, excluded:{}, admitted:{},
               ratings:{}, checkRatings:{} }
   DEMO.answer(state)  -> the findings of this answer, with computed values
   DEMO.kpis(state)    -> every number the band and the review show
   DEMO.flagsFor(state)-> the exceptions, computed, never stored
   Deltas come from raw values, never from rounded displays. */
(function (root) {
  "use strict";

  var D = {};

  D.meta = {
    product: "Project history insights",
    tagline: "insights for bids and budgets",
    currency: "EUR",
    updated: "2 Dec 2026",
    note: "Invented data: projects, companies, people and amounts."
  };

  D.people = {
    asker: { name: "Robin Hale", role: "Estimator", initials: "RH" },
    owner: { name: "Nadia Brandt", role: "Estimating lead", initials: "NB" }
  };

  /* ---------------------------------------------------------- the history */

  D.sources = [
    { id: "p6", system: "Oracle Primavera P6", holds: "Schedule exports", detail: "3 files · planned and actual dates" },
    { id: "erp", system: "Oracle Fusion Cloud ERP", holds: "Cost reports", detail: "3 files · cost per work package" },
    { id: "unifier", system: "Oracle Primavera Unifier", holds: "Contracts and change records", detail: "41 documents · 12 scanned, read as text" },
    { id: "est", system: "Estimating spreadsheets", holds: "Past estimates", detail: "3 files · rates and quantities" }
  ];

  D.projects = [
    { id: "cq", name: "Cedar Quay, Building B", short: "Cedar Quay", year: 2024, place: "port district", storeys: 14, floorArea: 18900, packages: 9, records: 1284, unlinked: 51 },
    { id: "hy", name: "Harlow Yard", short: "Harlow Yard", year: 2023, place: "north ring", storeys: 6, floorArea: 9600, packages: 7, records: 912, unlinked: 18 },
    { id: "lp", name: "Linden Park offices", short: "Linden Park", year: 2025, place: "city centre", storeys: 9, floorArea: 16400, packages: 11, records: 1730, unlinked: 121 }
  ];

  /* The records that link to nothing: listed as gaps, never guessed. */
  D.unlinked = {
    project: "lp",
    groups: [
      { label: "Invoices", n: 46 },
      { label: "Scans", n: 31 },
      { label: "Change records", n: 29 },
      { label: "Other", n: 15 }
    ],
    items: [
      { id: "INV-2291", title: "Invoice INV-2291", why: "no work-package code", action: "Assign" },
      { id: "CR-58", title: "Change record CR-58", why: "matches both WP-09 and WP-10", action: "Choose" },
      { id: "SD-31", title: "Site diary, week 31 (scan)", why: "work type not recognised", action: "Set type" },
      { id: "SC-114-A3", title: "Subcontract SC-114, appendix 3", why: "no project reference", action: "Assign" }
    ]
  };

  D.workTypes = {
    total: 24,
    shared: 9, /* present in more than one project, so they compare across projects */
    shown: [
      { name: "Concrete frame", projects: 3 },
      { name: "Foundations", projects: 3 },
      { name: "Façade", projects: 3 },
      { name: "Roofing", projects: 3 },
      { name: "Building services", projects: 3 },
      { name: "Internal finishes", projects: 3 },
      { name: "Lifts", projects: 2 },
      { name: "External works", projects: 2 }
    ]
  };

  /* ------------------------------------------------------------ the draft */

  D.draft = {
    name: "Alder Wharf · concrete frame",
    file: "Alder Wharf frame bid draft.xlsx",
    storeys: 8,
    floorArea: 14800,   /* m2 of floor */
    weeks: 24,          /* the draft’s programme for the frame */
    concrete: 5850,     /* m3, the sum of L04 to L06 */
    lines: [
      { id: "L01", section: "Formwork", text: "Formwork to slabs", qty: 14200, unit: "m²", rate: 46.00, history: ["cq", "hy"] },
      { id: "L02", section: "Formwork", text: "Formwork to columns and walls", qty: 6800, unit: "m²", rate: 44.00, history: ["cq", "hy"] },
      { id: "L03", section: "Formwork", text: "Formwork to core walls", qty: 3100, unit: "m²", rate: 52.00, history: ["cq", "hy"] },
      { id: "L04", section: "Concrete", text: "Concrete to slabs, supplied and placed", qty: 3650, unit: "m³", rate: 148.00, history: ["cq", "hy"] },
      { id: "L05", section: "Concrete", text: "Concrete to columns and walls", qty: 1480, unit: "m³", rate: 162.00, history: ["cq", "hy"] },
      { id: "L06", section: "Concrete", text: "Concrete to core walls", qty: 720, unit: "m³", rate: 162.00, history: ["cq", "hy"] },
      { id: "L07", section: "Concrete", text: "Pumping", qty: 5850, unit: "m³", rate: 9.50, history: ["cq", "hy"] },
      { id: "L08", section: "Reinforcement", text: "Reinforcement, supplied, cut and fixed", qty: 614, unit: "t", rate: 1180.00, history: ["cq", "hy"] },
      { id: "L09", section: "Reinforcement", text: "Mesh to slabs", qty: 62, unit: "t", rate: 1240.00, history: ["cq", "hy"] },
      { id: "L10", section: "Specialist", text: "Post-tensioning to the transfer slab", qty: 1, unit: "item", rate: 185000.00, history: [] },
      { id: "L11", section: "Specialist", text: "Movement joints and waterstops", qty: 640, unit: "m", rate: 46.00, history: ["cq", "hy"] },
      { id: "L12", section: "Specialist", text: "Cast-in items and sleeves", qty: 1, unit: "item", rate: 38000.00, history: [] },
      { id: "L13", section: "Specialist", text: "Concrete testing", qty: 1, unit: "item", rate: 24000.00, history: ["cq", "hy"] },
      { id: "L14", section: "Time-related", text: "Tower crane and hoists, frame share", qty: 24, unit: "wk", rate: 9800.00, history: ["cq", "hy"] },
      { id: "L15", section: "Time-related", text: "Supervision and setting-out", qty: 24, unit: "wk", rate: 6400.00, history: ["cq", "hy"] },
      { id: "L16", section: "Concrete", text: "Curing and surface finish", qty: 14200, unit: "m²", rate: 3.20, history: ["cq", "hy"] },
      { id: "L17", section: "Concrete", text: "Low-carbon cement premium, basement concrete", qty: 980, unit: "m³", rate: 14.00, history: [] },
      { id: "L18", section: "Specialist", text: "Precast stairs, supplied and fixed", qty: 32, unit: "nr", rate: 2950.00, history: ["hy"] }
    ]
  };

  /* ------------------------------------------------------ the three teams */

  D.teams = [
    { id: "tendering", name: "Tendering and estimating", person: "Robin Hale · Estimator",
      question: "What should we check before pricing this concrete frame?",
      findings: ["F1", "F2", "F3", "F5", "F4", "F6"] },
    { id: "planning", name: "Planning", person: "Planning engineer",
      question: "How was similar frame work delivered, and how long did it take?",
      findings: ["F3", "F4", "F6", "F5"] },
    { id: "controls", name: "Project controls", person: "Cost controller",
      question: "What changed on past frames, and what explains it?",
      findings: ["F5", "F2", "F4"] }
  ];

  /* The plan the assistant shows before it searches. The asker may switch a
     lookup off; a finding appears only when its lookup ran. */
  D.plan = [
    { id: "p1", text: "Comparable concrete frames in the three past projects, by work type and by package code" },
    { id: "p2", text: "Recorded rates, quantities and durations for the draft’s largest lines" },
    { id: "p3", text: "Recorded overruns on those frames, and the change records behind them" }
  ];

  /* The stages the viewer watches. `feed` is the line shown as it runs. */
  D.stages = [
    { id: "s1", label: "Read the draft", feed: "18 lines read from the draft, in 5 groups", detail: "The draft’s lines are read as they are: quantity, unit and rate. Each is placed in a work type from the shared list." },
    { id: "s2", label: "Find comparable work", feed: "3 past frames found: by meaning, and by the package codes WP-04, WP-07, WP-09", detail: "Two kinds of search: by what the work is, and by work-package code, contract number and activity id." },
    { id: "s3", label: "Check like-for-like", feed: "1 set aside: Linden Park’s frame is post-tensioned flat slabs", detail: "Each comparable shows what differs from the draft: storeys, structure, year, place. Linden Park is set aside and can be admitted by hand." },
    { id: "s4", plan: "p1", label: "Compare split and delivery", feed: "Own crews on Cedar Quay, a subcontractor on Harlow Yard: one job per route", detail: "How each past frame was split into packages, and who delivered it. With one job per route, the comparison is marked inconclusive." },
    { id: "s5", plan: "p2", label: "Trace rates, cost and time", feed: "Formwork, reinforcement and programme sit below what past frames recorded", detail: "Recorded rates, quantities and durations are read from the cost reports, final accounts and schedule exports, each at its row." },
    { id: "s6", plan: "p3", label: "Find the cause", feed: "Cedar Quay’s overrun traced to 2 change records in the contract system", detail: "The cost report shows the overrun. The cause sits in another system: the contract change records." },
    { id: "s7", label: "Write findings and checks", feed: "{findings} findings and {checks} checks, each tied to its record", detail: "Every finding carries its source records, a confidence level and what the records cannot prove." }
  ];

  /* ---------------------------------------------------------- the records */

  D.records = {
    r1: { kind: "sheet", system: "erp", title: "Cedar Quay B cost report, Nov 2024", where: "sheet WP-07 · row 212",
          columns: ["Row", "Cost code", "Description", "Quantity", "Final cost €", "Rate €"],
          rows: [
            ["210", "07.21", "Formwork to columns and walls", "9,150 m²", "448,350", "49.00"],
            ["211", "07.22", "Formwork to core walls", "5,400 m²", "313,200", "58.00"],
            ["212", "07.23", "Formwork to slabs, table forms, hire and labour", "17,300 m²", "1,062,220", "61.40"],
            ["213", "07.31", "Concrete to slabs", "4,640 m³", "700,640", "151.00"],
            ["214", "07.32", "Concrete to columns and walls", "1,930 m³", "318,450", "165.00"]
          ], hit: 2 },
    r2: { kind: "page", system: "unifier", title: "Subcontract SC-207, Northgate Structures", where: "schedule of rates · page 6", unit: "Rate, € per m²",
          lines: [
            ["6.1", "Formwork to slabs, propped, labour and materials", "57.00"],
            ["6.2", "Formwork to columns and walls", "45.50"],
            ["6.3", "Formwork to core walls", "54.00"]
          ], hit: 0 },
    r3: { kind: "sheet", system: "est", title: "Cedar Quay B final account, frame", where: "sheet Quantities · row 48",
          columns: ["Row", "Item", "Concrete m³", "Reinforcement t", "kg per m³"],
          rows: [
            ["46", "Slabs", "4,640", "548", "118"],
            ["47", "Columns, walls and cores", "3,030", "380", "125"],
            ["48", "Frame, total", "7,670", "928", "121"]
          ], hit: 2 },
    r4: { kind: "sheet", system: "est", title: "Harlow Yard final account, frame", where: "sheet Quantities · row 31",
          columns: ["Row", "Item", "Concrete m³", "Reinforcement t", "kg per m³"],
          rows: [
            ["29", "Slabs", "2,310", "254", "110"],
            ["30", "Columns, walls and cores", "1,420", "171", "120"],
            ["31", "Frame, total", "3,730", "425", "114"]
          ], hit: 2 },
    r5: { kind: "sheet", system: "p6", title: "Cedar Quay B schedule export", where: "activity group FR · row 88",
          columns: ["Row", "Activity group", "Planned weeks", "Actual weeks"],
          rows: [
            ["87", "SUB · Substructure concrete", "11", "12"],
            ["88", "FR · Frame, level 1 to roof", "30", "33"],
            ["89", "PT · Post-tensioning, transfer slab", "4", "6"]
          ], hit: 1 },
    r6: { kind: "sheet", system: "p6", title: "Harlow Yard schedule export", where: "activity group FR · row 54",
          columns: ["Row", "Activity group", "Planned weeks", "Actual weeks"],
          rows: [
            ["53", "SUB · Substructure concrete", "8", "8"],
            ["54", "FR · Frame, level 1 to roof", "22", "22"]
          ], hit: 1 },
    r7: { kind: "page", system: "unifier", title: "Change record CR-31, Cedar Quay B", where: "page 1",
          lines: [
            ["Subject", "Transfer slab redesigned after the level 2 pour", ""],
            ["Work package", "WP-07 Frame", ""],
            ["Agreed value, €", "", "172,000"]
          ], hit: 0 },
    r8: { kind: "page", system: "unifier", title: "Change record CR-44, Cedar Quay B", where: "page 1",
          lines: [
            ["Subject", "Reinforcement price adjustment, third quarter 2024", ""],
            ["Work package", "WP-07 Frame", ""],
            ["Agreed value, €", "", "128,000"]
          ], hit: 0 },
    r9: { kind: "sheet", system: "erp", title: "Cedar Quay B cost report, Nov 2024", where: "sheet Summary · row 9",
          columns: ["Row", "Work package", "Estimate €", "Final cost €", "Change"],
          rows: [
            ["8", "WP-06 Substructure concrete", "1,940,000", "1,985,000", "+2.3%"],
            ["9", "WP-07 Frame", "5,180,000", "5,560,000", "+7.3%"],
            ["10", "WP-08 Post-tensioning", "395,000", "410,000", "+3.8%"]
          ], hit: 1 },
    r10: { kind: "sheet", system: "erp", title: "Harlow Yard cost report, Dec 2023", where: "sheet Summary · row 6",
          columns: ["Row", "Work package", "Estimate €", "Final cost €", "Change"],
          rows: [
            ["5", "WP-03 Substructure concrete", "1,120,000", "1,131,000", "+1.0%"],
            ["6", "WP-04 Frame", "2,640,000", "2,693,000", "+2.0%"]
          ], hit: 1 },
    r11: { kind: "page", system: "unifier", title: "Contract register, Cedar Quay B", where: "page 2",
          lines: [
            ["WP-06", "Substructure concrete", "own crews"],
            ["WP-07", "Frame", "own crews"],
            ["WP-08", "Post-tensioning", "specialist subcontract"]
          ], hit: 2 },
    r12: { kind: "sheet", system: "erp", title: "Linden Park cost report, Sep 2025", where: "sheet WP-09 · row 140",
          columns: ["Row", "Cost code", "Description", "Quantity", "Final cost €", "Rate €"],
          rows: [
            ["139", "09.21", "Formwork to columns and walls", "5,900 m²", "318,600", "54.00"],
            ["140", "09.23", "Formwork to post-tensioned flat slabs", "15,200 m²", "1,102,000", "72.50"]
          ], hit: 1 },
    r13: { kind: "sheet", system: "est", title: "Linden Park final account, frame", where: "sheet Quantities · row 37",
          columns: ["Row", "Item", "Concrete m³", "Reinforcement t", "kg per m³"],
          rows: [
            ["36", "Post-tensioned slabs", "4,950", "356", "72"],
            ["37", "Frame, total", "6,700", "576", "86"]
          ], hit: 1 },
    r14: { kind: "sheet", system: "p6", title: "Linden Park schedule export", where: "activity group FR · row 61",
          columns: ["Row", "Activity group", "Planned weeks", "Actual weeks"],
          rows: [
            ["61", "FR · Frame, level 1 to roof", "27", "31"]
          ], hit: 0 }
  };

  /* ---------------------------------------------------------- the findings
     kind: "rate" | "ratio" | "time" (these three put money in question),
           "cause" | "route" | "split" (these carry no amount).
     comparables: what the system found. `setAside` ones are out until a
     person admits them; the others are in until a person excludes them. */

  D.findings = {
    F1: {
      id: "F1", plan: "p2", kind: "rate", lines: ["L01"],
      title: "Check the slab formwork rate",
      rule: "A draft rate below every like-for-like record",
      draft: { value: 46.00, label: "In the draft", unit: "€/m²" },
      recordedLabel: "Recorded, on average",
      text: "The past frames recorded more per square metre of slab formwork than the draft allows {cites}.",
      textOne: "{project} recorded more per square metre of slab formwork than the draft allows {cites}.",
      cannotProve: "The records are 2023 and 2024 rates, not adjusted for year or place.",
      confidenceBase: "Medium",
      comparables: [
        { id: "cq", project: "cq", pkg: "WP-07 Frame", route: "Own crews", value: 61.40, record: "r1",
          differs: "14 storeys; table forms lifted by crane, and the rate carries their hire" },
        { id: "hy", project: "hy", pkg: "WP-04 Frame", route: "Subcontract · Northgate Structures", value: 57.00, record: "r2",
          differs: "6 storeys; 2023 prices" },
        { id: "lp", project: "lp", pkg: "WP-09 Frame", route: "Subcontract", value: 72.50, record: "r12", setAside: true,
          differs: "Post-tensioned flat slabs: a different formwork cycle" }
      ]
    },
    F2: {
      id: "F2", plan: "p2", kind: "ratio", lines: ["L08"],
      title: "Check the reinforcement quantity",
      rule: "A draft quantity ratio below the recorded range",
      draft: { label: "In the draft", unit: "kg per m³" },
      recordedLabel: "Recorded, on average",
      text: "Per cubic metre of concrete, the past frames were built with more reinforcement than the draft measures {cites}.",
      textOne: "Per cubic metre of concrete, {project} was built with more reinforcement than the draft measures {cites}.",
      cannotProve: "The records show what was built, not what this design needs. The engineer’s figure decides.",
      confidenceBase: "Medium",
      comparables: [
        { id: "cq", project: "cq", pkg: "WP-07 Frame", route: "Own crews", value: 121, record: "r3", differs: "14 storeys; heavier cores" },
        { id: "hy", project: "hy", pkg: "WP-04 Frame", route: "Subcontract · Northgate Structures", value: 114, record: "r4", differs: "6 storeys" },
        { id: "lp", project: "lp", pkg: "WP-09 Frame", route: "Subcontract", value: 86, record: "r13", setAside: true,
          differs: "Post-tensioned slabs carry less reinforcement" }
      ]
    },
    F3: {
      id: "F3", plan: "p2", kind: "time", lines: ["L14", "L15"],
      title: "Test the 24-week programme",
      rule: "A draft duration shorter than the records imply at this size",
      draft: { label: "In the draft", unit: "weeks" },
      recordedLabel: "Implied by the records",
      text: "For its floor area, the draft allows fewer weeks than the past frames took {cites}. Crane and supervision are priced by the week.",
      textOne: "For its floor area, the draft allows fewer weeks than {project} took {cites}. Crane and supervision are priced by the week.",
      cannotProve: "Duration does not scale evenly with floor area; the two jobs only bracket this one.",
      confidenceBase: "Low",
      comparables: [
        /* value = actual weeks per 1,000 m2 of floor, from weeks and floorArea below */
        { id: "cq", project: "cq", pkg: "WP-07 Frame", route: "Own crews", weeks: 33, planned: 30, record: "r5", differs: "14 storeys; 3 weeks late" },
        { id: "hy", project: "hy", pkg: "WP-04 Frame", route: "Subcontract · Northgate Structures", weeks: 22, planned: 22, record: "r6", differs: "6 storeys; on time" },
        { id: "lp", project: "lp", pkg: "WP-09 Frame", route: "Subcontract", weeks: 31, planned: 27, record: "r14", setAside: true,
          differs: "Post-tensioned flat slabs: a faster floor cycle" }
      ]
    },
    F4: {
      id: "F4", plan: "p1", kind: "route", lines: [], decision: true,
      title: "Own crews or a subcontractor?",
      rule: "Each delivery route is on record once",
      pair: [
        { big: "+7.3%", label: "Own crews · Cedar Quay {r9}", sub: "33 weeks against 30 planned" },
        { big: "+2.0%", label: "Subcontract · Harlow Yard {r10}", sub: "22 weeks, as planned" }
      ],
      text: "The subcontracted frame ended closer to its estimate and on time. With one job per route, and at different sizes, the comparison is inconclusive.",
      cannotProve: "What the other route would have cost on either job is recorded nowhere.",
      confidenceBase: "Inconclusive",
      citations: ["r9", "r10"]
    },
    F5: {
      id: "F5", plan: "p3", kind: "cause", lines: ["L10"],
      title: "Ask if the transfer slab is final",
      rule: "An overrun on comparable work, traced to its change records",
      /* The overrun and what explains it, as the records hold them (r9, r7, r8). */
      overrun: { estimate: 5180000, final: 5560000, explained: [172000, 128000] },
      pair: [
        { big: "+{over}", label: "Cedar Quay frame, over its estimate {r9}", sub: "{est} estimated, {fin} final" },
        { big: "{explained}", label: "Explained by two change records {r7}{r8}", sub: "a transfer slab redesign and a price adjustment" }
      ],
      text: "The cost report shows the overrun; the contract system holds its cause. The largest part is a transfer slab redesigned after work began {r7}. This draft has a transfer slab too.",
      cannotProve: "{unexplained} of the overrun has no record behind it.",
      confidenceBase: "High",
      citations: ["r9", "r7", "r8"]
    },
    F6: {
      id: "F6", plan: "p1", kind: "split", lines: ["L10"],
      title: "Decide who carries post-tensioning",
      rule: "Past work was split differently from the draft",
      pair: [
        { big: "In the frame", label: "In the draft", sub: "post-tensioning as a lump sum inside the frame’s work package" },
        { big: "Its own", label: "On Cedar Quay {r11}", sub: "a specialist subcontract, work package WP-08" }
      ],
      text: "The one past job with a post-tensioned transfer slab gave it to a specialist under its own package {r11}.",
      cannotProve: "One job on record; its scope differs, so the amounts do not compare.",
      confidenceBase: "Low",
      citations: ["r11"]
    }
  };

  /* Citations are numbered per finding, in the order of its source records.
     {rN} becomes [n]; {cites} becomes every citation of the finding; a record
     that is not cited (its comparable was excluded) leaves no mark. */
  D.cite = function (text, citations) {
    var all = "", i;
    for (i = 0; i < citations.length; i++) { all += "[" + (i + 1) + "]"; }
    return text.replace(/\{cites\}/g, all).replace(/\{(r\d+)\}/g, function (m, id) {
      var k = citations.indexOf(id);
      return k === -1 ? "" : "[" + (k + 1) + "]";
    }).replace(/\s+([.,])/g, "$1").replace(/\s{2,}/g, " ");
  };

  /* The checks to make before pricing, and the draft questions. */
  D.checks = [
    { id: "K1", finding: "F1", text: "Get a current quote for propped slab formwork at this storey height." },
    { id: "K2", finding: "F2", text: "Ask the engineer which reinforcement ratio the tender design assumes." },
    { id: "K3", finding: "F3", text: "Test the 24 weeks against the floor cycle the two past frames achieved." },
    { id: "K4", finding: "F5", text: "Confirm the transfer slab design is final before the price is fixed." },
    { id: "K5", finding: "F4", text: "Ask frame subcontractors for a quote, and check own-crew availability." },
    { id: "K6", finding: "F6", text: "Get a specialist quote for the post-tensioning, and decide who holds it." }
  ];

  D.questions = [
    { id: "Q1", finding: "F5", to: "Client", text: "Is the transfer structure at level 1 final for tender, or still in design development?" },
    { id: "Q2", finding: "F2", to: "Client’s engineer", text: "Which reinforcement ratio per cubic metre does the tender design assume for slabs and walls?" },
    { id: "Q3", finding: "F1", to: "Formwork supplier", text: "What is your current rate for propped slab formwork on an eight-storey frame, hire and labour?" }
  ];

  /* The same research today, without the app: the scenario’s task list.
     The pack’s figure, up to 80% less (estimated), is reproduced exactly. */
  D.research = {
    before: [
      { task: "Find which past jobs had a comparable frame", hours: 1.5 },
      { task: "Get the cost reports from project controls", hours: 2.0 },
      { task: "Pull the subcontract’s rates from contracts", hours: 1.5 },
      { task: "Compare rates and quantities line by line", hours: 3.0 },
      { task: "Check the programme against past schedules", hours: 1.5 },
      { task: "Trace the overrun through the change records", hours: 2.5 }
    ],
    after: [
      { task: "Ask, and read the findings", hours: 0.4 },
      { task: "Open and check the source records", hours: 1.0 },
      { task: "Review and rate the findings", hours: 1.0 }
    ]
  };

  /* ------------------------------------------------------------ functions */

  function sum(a, f) { var s = 0, i; for (i = 0; i < a.length; i++) { s += f(a[i]); } return s; }
  function mean(a) { return a.length ? sum(a, function (x) { return x; }) / a.length : null; }
  function line(id) { var i; for (i = 0; i < D.draft.lines.length; i++) { if (D.draft.lines[i].id === id) { return D.draft.lines[i]; } } return null; }
  function project(id) { var i; for (i = 0; i < D.projects.length; i++) { if (D.projects[i].id === id) { return D.projects[i]; } } return null; }
  function team(id) { var i; for (i = 0; i < D.teams.length; i++) { if (D.teams[i].id === id) { return D.teams[i]; } } return D.teams[0]; }
  function amount(l) { return l.qty * l.rate; }

  D.line = line; D.project = project; D.team = team; D.amount = amount;
  D.draftTotal = function () { return sum(D.draft.lines, amount); };

  D.emptyState = function () {
    return { answered: false, team: "tendering", plan: { p1: true, p2: true, p3: true },
             excluded: {}, admitted: {}, ratings: {}, checkRatings: {} };
  };

  /* Is this comparable counted for this finding, in this state? */
  D.isIncluded = function (state, fid, c) {
    var key = fid + ":" + c.id;
    if (c.setAside) { return !!(state.admitted && state.admitted[key]); }
    return !(state.excluded && state.excluded[key]);
  };

  /* One finding with its numbers computed from the included comparables. */
  D.compute = function (state, fid) {
    var f = D.findings[fid], out = { id: fid, f: f, included: [], inQuestion: 0, recorded: null, draftValue: null, flags: [] };
    var i, c, vals = [], weeklyCost, implied, draftRatio;
    if (!f.comparables) {            /* cause, route, split: no amount */
      out.citations = f.citations.slice();
      out.confidence = f.confidenceBase;
      return out;
    }
    for (i = 0; i < f.comparables.length; i++) {
      c = f.comparables[i];
      if (D.isIncluded(state, fid, c)) { out.included.push(c); }
    }
    out.citations = [];
    for (i = 0; i < out.included.length; i++) { if (out.included[i].record) { out.citations.push(out.included[i].record); } }

    if (f.kind === "rate") {
      out.draftValue = f.draft.value;
      for (i = 0; i < out.included.length; i++) { vals.push(out.included[i].value); }
      out.recorded = mean(vals);
      if (out.recorded !== null) { out.inQuestion = Math.max(0, out.recorded - out.draftValue) * line(f.lines[0]).qty; }
    } else if (f.kind === "ratio") {
      draftRatio = line(f.lines[0]).qty * 1000 / D.draft.concrete;       /* kg per m3 */
      out.draftValue = draftRatio;
      for (i = 0; i < out.included.length; i++) { vals.push(out.included[i].value); }
      out.recorded = mean(vals);
      if (out.recorded !== null) {
        implied = D.draft.concrete * out.recorded / 1000;                /* tonnes */
        out.inQuestion = Math.max(0, implied - line(f.lines[0]).qty) * line(f.lines[0]).rate;
      }
    } else if (f.kind === "time") {
      out.draftValue = D.draft.weeks;
      for (i = 0; i < out.included.length; i++) {
        c = out.included[i];
        vals.push(c.weeks / (project(c.project).floorArea / 1000));       /* weeks per 1,000 m2 */
      }
      if (vals.length) {
        out.recorded = mean(vals) * (D.draft.floorArea / 1000);          /* implied weeks */
        weeklyCost = sum(f.lines, function (id) { return line(id).rate; });
        out.inQuestion = Math.max(0, out.recorded - out.draftValue) * weeklyCost;
      }
    }

    if (out.included.length === 0) {
      out.confidence = "No comparable work";
      out.flags.push({ kind: "none", text: "No comparable work is included: nothing is forced." });
    } else if (out.included.length === 1) {
      out.confidence = "Low";
      out.flags.push({ kind: "one-record", text: "Rests on one record: " + project(out.included[0].project).short + "." });
    } else {
      out.confidence = f.confidenceBase;
    }
    return out;
  };

  /* The finding’s sentence for its state: two or more records, one, or none. */
  D.findingText = function (c) {
    var f = c.f, t = f.text;
    if (f.comparables) {
      if (c.included.length === 0) { return "No comparable work is included for this line, so nothing is compared."; }
      if (c.included.length === 1 && f.textOne) { t = f.textOne.replace("{project}", project(c.included[0].project).short); }
    }
    return D.cite(t, c.citations);
  };

  /* One follow-up in the same conversation: why a job was set aside. */
  D.followUp = {
    project: "lp",
    q: "Why was Linden Park set aside?",
    a: "Its frame is post-tensioned flat slabs, a different structure from this draft’s. Its record stays on file: switch it on under Comparable work to count it."
  };
  /* The record behind that answer: the set-aside job's own record in the
     first finding of this answer that compares jobs. */
  D.followUpRecord = function (state) {
    var a = D.answer(state), i, j, f;
    for (i = 0; i < a.length; i++) {
      f = a[i].f;
      if (!f.comparables) { continue; }
      for (j = 0; j < f.comparables.length; j++) {
        if (f.comparables[j].project === D.followUp.project) { return { finding: f.id, record: f.comparables[j].record }; }
      }
    }
    return null;
  };

  /* Amounts a finding's own lines quote, computed from its figures. */
  D.fill = function (text, f) {
    var o = f && f.overrun, over, expl = 0, i;
    if (!o || !text) { return text; }
    over = o.final - o.estimate;
    for (i = 0; i < o.explained.length; i++) { expl += o.explained[i]; }
    return String(text)
      .replace("{over}", D.fmt.eurK(over)).replace("{explained}", D.fmt.eurK(expl))
      .replace("{unexplained}", D.fmt.eurK(over - expl))
      .replace("{est}", D.fmt.eurM(o.estimate)).replace("{fin}", D.fmt.eurM(o.final));
  };

  D.stageFeed = function (state, stage) {
    var a = D.answer({ answered: true, team: state.team, plan: state.plan, excluded: {}, admitted: {}, ratings: {}, checkRatings: {} });
    var st = { answered: true, team: state.team, plan: state.plan, excluded: {}, admitted: {} };
    var kinds = ["rate", "ratio", "time"], word = { rate: "formwork", ratio: "reinforcement", time: "programme" }, has = {}, names = [], i, line;
    /* A lookup switched off in the plan is not run. */
    if (stage.plan && state.plan && state.plan[stage.plan] === false) { return "Switched off in the plan"; }
    /* The trace names only what this team’s answer raises. */
    if (stage.id === "s5") {
      for (i = 0; i < a.length; i++) { has[a[i].f.kind] = true; }
      for (i = 0; i < kinds.length; i++) { if (has[kinds[i]]) { names.push(word[kinds[i]]); } }
      if (!names.length) { return "No draft rate, quantity or duration sits below the records"; }
      line = names.length === 1 ? names[0] : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
      return line.charAt(0).toUpperCase() + line.slice(1) + (names.length === 1 ? " sits" : " sit") + " below what past frames recorded";
    }
    return stage.feed.replace("{findings}", a.length).replace("{checks}", D.checksFor(st).length).replace("{questions}", D.questionsFor(st).length);
  };

  /* The findings of this answer: the team’s list, less any whose lookup was
     switched off, ranked by the money each puts in question. */
  D.answer = function (state) {
    var t = team(state.team), list = [], i, f;
    if (!state.answered) { return list; }
    for (i = 0; i < t.findings.length; i++) {
      f = D.findings[t.findings[i]];
      if (state.plan && state.plan[f.plan] === false) { continue; }
      list.push(D.compute(state, f.id));
    }
    list.sort(function (a, b) {
      if (b.inQuestion !== a.inQuestion) { return b.inQuestion - a.inQuestion; }
      return t.findings.indexOf(a.id) - t.findings.indexOf(b.id);
    });
    return list;
  };

  /* A draft line is checked when a like-for-like record exists for it and,
     where a finding rests on it, that finding still has an included comparable. */
  D.lineChecked = function (state, l) {
    var fid, f, c;
    if (!state.answered || !l.history.length) { return false; }
    for (fid in D.findings) {
      if (D.findings.hasOwnProperty(fid)) {
        f = D.findings[fid];
        if (f.comparables && f.lines.indexOf(l.id) !== -1) {
          c = D.compute(state, fid);
          if (c.included.length === 0) { return false; }
        }
      }
    }
    return true;
  };

  D.checksFor = function (state) {
    var ids = {}, a = D.answer(state), i, out = [];
    for (i = 0; i < a.length; i++) { ids[a[i].id] = true; }
    for (i = 0; i < D.checks.length; i++) { if (ids[D.checks[i].finding]) { out.push(D.checks[i]); } }
    return out;
  };

  D.questionsFor = function (state) {
    var ids = {}, a = D.answer(state), i, out = [];
    for (i = 0; i < a.length; i++) { ids[a[i].id] = true; }
    for (i = 0; i < D.questions.length; i++) { if (ids[D.questions[i].finding]) { out.push(D.questions[i]); } }
    return out;
  };

  /* Every number the band and the review show. kpis(emptyState()) is "before". */
  D.kpis = function (state) {
    var a = D.answer(state), total = D.draftTotal(), k = {}, i, r, cs = D.checksFor(state);
    var before = sum(D.research.before, function (x) { return x.hours; });
    var after = sum(D.research.after, function (x) { return x.hours; });
    k.answered = !!state.answered;
    k.draftTotal = total;
    k.inQuestion = sum(a, function (x) { return x.inQuestion; });
    k.share = total ? k.inQuestion / total : 0;
    k.lines = { total: D.draft.lines.length, checked: 0 };
    for (i = 0; i < D.draft.lines.length; i++) { if (D.lineChecked(state, D.draft.lines[i])) { k.lines.checked++; } }
    k.findings = { total: a.length, withRecords: 0, reviewed: 0, confirmed: 0, useful: 0 };
    for (i = 0; i < a.length; i++) {
      if (a[i].citations.length) { k.findings.withRecords++; }
      r = state.ratings && state.ratings[a[i].id];
      if (r && (r.supported === true || r.supported === false)) {
        k.findings.reviewed++;
        if (r.supported) { k.findings.confirmed++; }
      }
      if (r && r.useful === true) { k.findings.useful++; }
    }
    k.checks = { total: cs.length, rated: 0, useful: 0 };
    for (i = 0; i < cs.length; i++) {
      r = state.checkRatings && state.checkRatings[cs[i].id];
      if (r === true || r === false) { k.checks.rated++; if (r) { k.checks.useful++; } }
    }
    k.research = { before: before, after: state.answered ? after : before,
                   less: state.answered ? (before - after) / before : 0 };
    return k;
  };

  /* The exceptions, computed from the state. `decision: true` is the human gate. */
  D.flagsFor = function (state) {
    var flags = [], a = D.answer(state), i, j, n = 0, names = [];
    if (!state.answered) { return flags; }
    for (i = 0; i < D.draft.lines.length; i++) {
      if (!D.draft.lines[i].history.length) { n++; names.push(D.draft.lines[i].text); }
    }
    if (n) { flags.push({ id: "no-history", text: n + " draft lines have no like-for-like work on record", detail: names.join(" · ") }); }
    for (i = 0; i < a.length; i++) {
      for (j = 0; j < a[i].flags.length; j++) {
        flags.push({ id: a[i].id + "-" + a[i].flags[j].kind, finding: a[i].id, text: a[i].f.title + ": " + a[i].flags[j].text });
      }
      if (a[i].f.decision) { flags.push({ id: a[i].id + "-decision", finding: a[i].id, decision: true, text: a[i].f.title + " The records cannot decide it." }); }
      if (a[i].id === "F1" && D.isIncluded(state, "F1", D.findings.F1.comparables[0])) {
        flags.push({ id: "F1-differs", finding: "F1", text: "Cedar Quay’s formwork rate carries crane-lifted table forms; check that it compares." });
      }
    }
    return flags;
  };

  /* --------------------------------------------------------------- format */

  D.fmt = {
    eurK: function (v) { return "€" + Math.round(v / 1000) + "K"; },
    eurM: function (v) { return "€" + (v / 1e6).toFixed(2) + "M"; },
    pct: function (v) { return Math.round(v * 100) + "%"; },
    rate: function (v) { return v.toFixed(2); },
    whole: function (v) { return String(Math.round(v)); },
    int: function (v) { return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); },
    hours: function (v) { return (Math.round(v * 10) / 10) + " h"; }
  };

  root.DEMO = D;
  if (typeof module !== "undefined" && module.exports) { module.exports = D; }
}(typeof window !== "undefined" ? window : globalThis));
