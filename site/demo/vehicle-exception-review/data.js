/* data.js — Vehicle exception review walkthrough.
 *
 * ALL DATA IN THIS FILE IS SYNTHETIC. The service area, its cameras, every
 * plate, session, payment, card, account, case id, amount, time and figure is
 * invented for the demo. Plates use a made-up "ABC 123" pattern on purpose.
 * No customer, no customer geography and no customer figure appears here.
 *
 * Data model (the packaging plugin's demo-data-model reference):
 *  - current state: the pilot week's 13 exceptions as the site handles them
 *    today (`today` on each case). It never mutates.
 *  - named changes: each case's outcome. VER.recommended() is the system's
 *    call on every case once the week is checked; a person can change any.
 *    `decisions` maps case id -> outcome id; a case missing from it is
 *    handled as today.
 *  - VER.kpis(decisions): every number on screen. VER.kpis({}) is today.
 *  - VER.flagsFor(decisions, chosenBy): what still needs a person, and the
 *    cost of a wrong call. decision:true blocks "Confirm the rest".
 *
 * Reconciliation, by construction (checked in VER.kpis):
 *  - the seven unpaid or unmatched visits, 537.10 in all:
 *    written off + pursued + debts + prevented or billed = 537.10,
 *    today and under every set of decisions;
 *  - the three disputed charges, 354.00 in all: kept + lost = 354.00.
 *
 * Scope (the pack's proof of value): one pilot site; sessions and payments
 * arrive as file exports; alerts show on the review screen; evidence packs
 * and outcomes go out as files. Nothing here pushes alerts to staff phones
 * or the till, hands cases to a recovery partner, or writes into the site's
 * systems: those belong to later packages and are not shown.
 */
window.VER = (function () {
  "use strict";

  var site = {
    name: "Fernholt services",
    code: "Site 02",
    kind: "Service area: fuel pumps, truck lanes, EV chargers and a car wash",
    week: "Pilot week 3",
    currency: "€",
    paymentWindowMin: 10,
    idleGraceMin: 10,
    idleFeePerMin: 0.5
  };

  /* Eight cameras. The overview shows the four on the followed visit's path. */
  var cameras = [
    { id: "CAM 01", place: "Entrance", scene: "entrance" },
    { id: "CAM 02", place: "Pumps 1–4", scene: "pump" },
    { id: "CAM 03", place: "Pumps 5–8", scene: "pump" },
    { id: "CAM 04", place: "Truck lanes 1–3", scene: "truckLane" },
    { id: "CAM 05", place: "Chargers 1–6", scene: "charger" },
    { id: "CAM 06", place: "Car wash gate", scene: "washGate" },
    { id: "CAM 07", place: "Shop till", scene: "till" },
    { id: "CAM 08", place: "Exit", scene: "exit" }
  ];

  /* An ordinary visit, followed end to end on the overview. */
  var followed = {
    id: "V-58213",
    vehicle: { type: "car", colour: "Blue hatchback", plate: "DKP 263", read: 0.99 },
    place: "Pump 4",
    session: { id: "S-41842", what: "Diesel · 42.0\u00a0L", amount: 73.04 },
    payment: { id: "TX-90317", how: "Card at the shop till", amount: 73.04, status: "Matched" },
    events: [
      { t: "Mon 14:32:07", tag: "Camera", title: "Arrived at the entrance", detail: "Plate DKP 263 read · followed from here", cam: "CAM 01", scene: "entrance", box: "neutral" },
      { t: "Mon 14:32:41", tag: "Pump", title: "Fuelling started at pump 4", detail: "Session S-41842 tied to DKP 263", cam: "CAM 02", scene: "pump", box: "neutral" },
      { t: "Mon 14:34:58", tag: "Pump", title: "Fuelling complete at pump 4", detail: "42.0 litres · {eur:73.04} · start and finish frames saved", cam: "CAM 02", scene: "pump", box: "neutral" },
      { t: "Mon 14:35:40", tag: "Till", title: "Payment received", detail: "TX-90317 · {eur:73.04} · card at the shop till", cam: "CAM 07", scene: "till", box: "matched" },
      { t: "Mon 14:35:41", tag: "Rules", title: "Payment matched", detail: "Same pump, same amount, within 10 minutes of the pump stopping", cam: "CAM 07", scene: "till", box: "matched" },
      { t: "Mon 14:36:58", tag: "Camera", title: "Left through the exit", detail: "Visit closed: vehicle, fuel, payment and frames kept", cam: "CAM 08", scene: "exit", box: "matched" }
    ]
  };

  /* The week's check. Counts add up: 3,201 matched + 13 exceptions = 3,214. */
  var week = { visits: 3214, matched: 3201, exceptions: 13, clearedItself: 1, toReview: 12 };
  var stages = [
    { id: "read", label: "Reading plates at the entrance", detail: "3,214 vehicle visits across eight cameras", ms: 900 },
    { id: "tie", label: "Tying each vehicle to its session", detail: "Pumps, truck lanes, chargers and the wash gate", ms: 900 },
    { id: "match", label: "Checking each visit against its record", detail: "Till payments, fleet cards, charging accounts, wash plans · 3,201 match", ms: 1100 },
    { id: "window", label: "Waiting out the payment window", detail: "One late payment clears its own alert", ms: 800 },
    { id: "rank", label: "Sorting what doesn't add up", detail: "12 visits to review, largest amount first", ms: 900 }
  ];

  /* The kinds of exception, as the queue groups them. */
  var kinds = {
    unpaid: { label: "Unpaid departure", tone: "alert" },
    unable: { label: "Unable to pay", tone: "alert" },
    watch: { label: "Watch list", tone: "alert" },
    card: { label: "Card on another vehicle", tone: "alert" },
    plan: { label: "Plan on another plate", tone: "warn" },
    idle: { label: "Idle fee", tone: "warn" },
    claim: { label: "Damage claim", tone: "warn" },
    blocked: { label: "Bay blocked", tone: "info" },
    late: { label: "Late payment", tone: "ok" }
  };

  /* Outcomes a person records. `money` says what happens to the case's value:
     lost (written off), pursued, debt, kept (prevented or billed),
     disputeKept, disputeLost, none. */
  var outcomes = {
    pursue: { label: "Drive-off: pursue", money: "pursued", line: "Evidence pack saved for the recovery partner or the police" },
    writeOff: { label: "Drive-off: write off", money: "lost", line: "Written off; frames kept" },
    unable: { label: "Unable to pay", money: "debt", line: "Kept as a debt, with the driver's details and frames" },
    paidLate: { label: "Paid late", money: "none", line: "Payment arrived after the alert" },
    dismiss: { label: "Dismiss", money: "none", line: "Alert dismissed" },
    askFirst: { label: "Asked to pay first", money: "kept", line: "Paid at the till before the pump started" },
    otherPay: { label: "Paid another way", money: "kept", line: "The desk took the driver's own card before the truck left" },
    billPlan: { label: "Bill the plan holder", money: "kept", line: "Single wash billed to the plan holder, with the frames" },
    keepFee: { label: "Bill the idle fee", money: "disputeKept", line: "Fee billed with the bay frames; the dispute closed" },
    waiveFee: { label: "Waive the fee", money: "disputeLost", line: "Fee waived" },
    decline: { label: "Decline the claim", money: "disputeKept", line: "Declined, with the entry frame as evidence" },
    payClaim: { label: "Pay the claim", money: "disputeLost", line: "Claim paid" },
    moved: { label: "Asked to move", money: "none", line: "Bay freed for charging" },
    cleared: { label: "Cleared itself", money: "none", line: "Late payment matched inside the window" }
  };

  /* The pilot week's 13 exceptions.
     money: "revenue" (one of the seven unpaid or unmatched visits),
            "dispute" (one of the three disputed charges) or "none".
     paidInFact: the visit was paid, so pursuing it would be an error.
     flaggedFirst: the system flagged it before any staff report.
     today: how the site handles it now (lost = value written off, waived or
            paid out; staffMin = staff minutes from first look to outcome;
            how = one line on what happens today).
     reviewMin: staff minutes on the review screen, with the frames. */
  var cases = [
    {
      id: "p4", ref: "VX-0412", kind: "unpaid", place: "Pump 4", zone: "fuel", day: "Tue", time: "21:47",
      vehicle: { type: "car", colour: "Grey hatchback", plate: "KRT 418", read: 0.98 },
      session: { id: "S-42977", what: "Petrol · 52.3\u00a0L" }, amount: 84.60,
      rule: "Left the site with no till payment for its session",
      why: "Plate read clean on the way in and out, and no payment for pump 4.",
      money: "revenue", flaggedFirst: true,
      today: { lost: 84.60, staffMin: 35, how: "Found at the end-of-day count; no plate on record" },
      options: ["pursue", "writeOff", "unable", "paidLate", "dismiss"], recommended: "pursue", reviewMin: 4,
      recheck: "No payment for pump 4 since 21:45",
      events: [
        { t: "Tue 21:44:02", tag: "Camera", title: "Arrived at the entrance", detail: "Plate KRT 418 read", cam: "CAM 01", scene: "entrance", box: "neutral" },
        { t: "Tue 21:44:30", tag: "Pump", title: "Fuelling started at pump 4", detail: "Session S-42977 tied to KRT 418", cam: "CAM 02", scene: "pump", box: "neutral" },
        { t: "Tue 21:46:51", tag: "Pump", title: "Fuelling complete at pump 4", detail: "52.3 litres · {eur:84.60} · nozzle back at 21:46:55", cam: "CAM 02", scene: "pump", box: "neutral" },
        { t: "Tue 21:47:20", tag: "Camera", title: "Left without stopping at the shop", detail: "Rear plate KRT 418 at the exit", cam: "CAM 08", scene: "exit", box: "alert" },
        { t: "Tue 21:47:36", tag: "Rules", title: "No matching payment found", detail: "On the review screen 16 s after the exit", cam: "CAM 08", scene: "exit", box: "alert" }
      ]
    },
    {
      id: "p8", ref: "VX-0414", kind: "unpaid", place: "Pump 8", zone: "fuel", day: "Wed", time: "23:12",
      vehicle: { type: "car", colour: "Dark hatchback", plate: "LMD 2?7", read: 0.61, reads: ["LMD 287", "LMD 207"] },
      session: { id: "S-43310", what: "Petrol · 41.6\u00a0L" }, amount: 67.30,
      rule: "Left the site with no till payment for its session",
      why: "The entrance read, in glare, and the exit read disagree, so the system proposes a write-off.",
      needsPerson: "The entrance read LMD 287, the exit read LMD 207. Check both frames before deciding.",
      money: "revenue", flaggedFirst: true,
      today: { lost: 67.30, staffMin: 30, how: "Found at the end-of-day count; the plate was unreadable on the recorder" },
      options: ["pursue", "writeOff", "unable", "paidLate", "dismiss"], recommended: "writeOff", reviewMin: 6,
      recheck: "No payment for pump 8 since 23:10",
      plateCheck: { event: 3, plate: "LMD 207", note: "The exit camera saw the rear plate clean" },
      events: [
        { t: "Wed 23:08:47", tag: "Camera", title: "Arrived at the entrance", detail: "Plate read LMD 287 · glare", cam: "CAM 01", scene: "entrance", box: "uncertain", read: "LMD 287" },
        { t: "Wed 23:09:15", tag: "Pump", title: "Fuelling started at pump 8", detail: "Session S-43310", cam: "CAM 03", scene: "pump", box: "uncertain" },
        { t: "Wed 23:11:40", tag: "Pump", title: "Fuelling complete at pump 8", detail: "41.6 litres · {eur:67.30}", cam: "CAM 03", scene: "pump", box: "uncertain" },
        { t: "Wed 23:12:05", tag: "Camera", title: "Left without paying", detail: "Rear plate read LMD 207", cam: "CAM 08", scene: "exit", box: "alert", read: "LMD 207" },
        { t: "Wed 23:12:21", tag: "Rules", title: "No matching payment found", detail: "Plate reads disagree: held for a person", cam: "CAM 08", scene: "exit", box: "alert", read: "LMD 207" }
      ]
    },
    {
      id: "p2", ref: "VX-0409", kind: "unable", place: "Pump 2", zone: "fuel", day: "Mon", time: "08:25",
      vehicle: { type: "car", colour: "White hatchback", plate: "BNR 552", read: 0.99 },
      session: { id: "S-41203", what: "Diesel · 35.2\u00a0L" }, amount: 61.20,
      rule: "No payment for the session; the driver stayed at the till",
      why: "The driver told the till they could not pay; staff took their details first.",
      money: "revenue", flaggedFirst: false,
      today: { lost: 61.20, staffMin: 20, how: "Paper form at the till; the driver could not be reached later" },
      options: ["unable", "paidLate", "pursue", "writeOff"], recommended: "unable", reviewMin: 3,
      recheck: "No payment for pump 2 since 08:18",
      events: [
        { t: "Mon 08:15:10", tag: "Camera", title: "Arrived at the entrance", detail: "Plate BNR 552 read", cam: "CAM 01", scene: "entrance", box: "neutral" },
        { t: "Mon 08:18:33", tag: "Pump", title: "Fuelling complete at pump 2", detail: "35.2 litres · {eur:61.20}", cam: "CAM 02", scene: "pump", box: "neutral" },
        { t: "Mon 08:19:02", tag: "Till", title: "Driver at the till, no payment", detail: "Six minutes at the counter", cam: "CAM 07", scene: "till", box: "alert" },
        { t: "Mon 08:25:40", tag: "Operator", title: "Staff took the driver's details", detail: "Before the payment window closed", cam: "CAM 07", scene: "till", box: "alert" },
        { t: "Mon 08:28:33", tag: "Rules", title: "No matching payment found", detail: "Payment window closed · kept apart from drive-offs", cam: "CAM 07", scene: "till", box: "alert" }
      ]
    },
    {
      id: "p5", ref: "VX-0410", kind: "watch", place: "Pump 5", zone: "fuel", day: "Mon", time: "14:33",
      vehicle: { type: "car", colour: "Dark grey hatchback", plate: "TDK 930", read: 0.99 },
      session: { id: "S-41851", what: "Petrol · 44.9\u00a0L" }, amount: 73.10,
      rule: "Plate on the watch list the network supplies",
      why: "Shown on arrival, so staff asked for payment before the pump started.",
      money: "revenue", flaggedFirst: true,
      today: { lost: 73.10, staffMin: 25, how: "Drove off; found at the end-of-day count" },
      options: ["askFirst"], recommended: "askFirst", reviewMin: 1,
      recheck: "Paid at the till before the pump started: TX-90322",
      events: [
        { t: "Mon 14:33:15", tag: "Camera", title: "Watch-listed plate at the entrance", detail: "Shown on the review screen on arrival", cam: "CAM 01", scene: "entrance", box: "alert" },
        { t: "Mon 14:34:02", tag: "Operator", title: "Asked for payment first", detail: "Prepaid {eur:73.10} at the till", cam: "CAM 07", scene: "till", box: "matched" },
        { t: "Mon 14:37:48", tag: "Pump", title: "Fuelling complete at pump 5", detail: "44.9 litres · matched to the prepayment", cam: "CAM 03", scene: "pump", box: "matched" }
      ]
    },
    {
      id: "p3", ref: "VX-0415", kind: "unpaid", place: "Pump 3", zone: "fuel", day: "Thu", time: "02:16",
      vehicle: { type: "motorbike", colour: "Black motorbike", plate: "", read: 0 },
      session: { id: "S-43902", what: "Petrol · 26.1\u00a0L" }, amount: 42.50,
      rule: "Left the site with no till payment; no plate seen",
      why: "No plate front or rear, so there is no one to pursue; frames go to the police.",
      money: "revenue", flaggedFirst: true,
      today: { lost: 42.50, staffMin: 30, how: "Found at the end-of-day count" },
      options: ["writeOff"], recommended: "writeOff", reviewMin: 2,
      recheck: "No payment for pump 3 since 02:14",
      events: [
        { t: "Thu 02:12:44", tag: "Camera", title: "Arrived at the entrance", detail: "No plate seen front or rear", cam: "CAM 01", scene: "entrance", box: "uncertain" },
        { t: "Thu 02:15:58", tag: "Pump", title: "Fuelling complete at pump 3", detail: "26.1 litres · {eur:42.50}", cam: "CAM 02", scene: "pump", box: "uncertain" },
        { t: "Thu 02:16:20", tag: "Camera", title: "Left without paying", detail: "Frames kept for the police", cam: "CAM 08", scene: "exit", box: "alert" }
      ]
    },
    {
      id: "t2", ref: "VX-0416", kind: "card", place: "Truck lane 2", zone: "truck", day: "Thu", time: "05:43",
      vehicle: { type: "truck", colour: "White tractor and trailer", plate: "HGL 118", trailer: "T-5521", read: 0.98 },
      session: { id: "S-44018", what: "Diesel · 120.0\u00a0L" }, amount: 194.40,
      rule: "Fleet card ••4471 is issued to truck WRB 640, not HGL 118",
      why: "The card and the truck don't match, so the desk asked for the driver's own card.",
      money: "revenue", flaggedFirst: true,
      today: { lost: 194.40, staffMin: 45, how: "Found three weeks later, when the fleet refused the charge" },
      options: ["otherPay"], recommended: "otherPay", reviewMin: 4,
      recheck: "Driver's own fleet card taken at the desk: TX-91044",
      events: [
        { t: "Thu 05:41:10", tag: "Camera", title: "Truck and trailer read at the entrance", detail: "HGL 118 · trailer T-5521", cam: "CAM 01", scene: "entrance", box: "neutral" },
        { t: "Thu 05:43:30", tag: "Card", title: "Fleet card ••4471 used at lane 2", detail: "Card issued to truck WRB 640", cam: "CAM 04", scene: "truckLane", box: "alert" },
        { t: "Thu 05:43:44", tag: "Rules", title: "Alert: card on another vehicle", detail: "On the review screen at the fuel desk", cam: "CAM 04", scene: "truckLane", box: "alert" },
        { t: "Thu 05:52:40", tag: "Operator", title: "Desk asked for another card", detail: "{eur:194.40} paid with the driver's own fleet card", cam: "CAM 07", scene: "till", box: "matched" }
      ]
    },
    {
      id: "w1", ref: "VX-0418", kind: "plan", place: "Wash gate", zone: "wash", day: "Sat", time: "10:22",
      vehicle: { type: "car", colour: "Black SUV", plate: "ZRF 664", read: 0.99 },
      session: { id: "S-45102", what: "Unlimited-plan wash" }, amount: 14.00,
      rule: "The wash plan used belongs to MKT 951; this plate has no plan",
      why: "One plan, two cars: the gate checks the plan code, not the plate.",
      needsPerson: "Billing a plan holder: check the gate frames first.",
      money: "revenue", flaggedFirst: true,
      today: { lost: 14.00, staffMin: 0, how: "Not seen: the gate checks the plan code only" },
      options: ["billPlan", "dismiss"], recommended: "billPlan", reviewMin: 2,
      recheck: "Plan code entered at the gate: holder MKT 951",
      events: [
        { t: "Sat 10:20:31", tag: "Camera", title: "At the wash gate", detail: "Plate ZRF 664 read", cam: "CAM 06", scene: "washGate", box: "alert" },
        { t: "Sat 10:20:35", tag: "Wash", title: "Plan code accepted", detail: "Plan belongs to MKT 951", cam: "CAM 06", scene: "washGate", box: "alert" },
        { t: "Sat 10:22:10", tag: "Rules", title: "Alert: plan on another plate", detail: "Entry and exit frames kept", cam: "CAM 06", scene: "washGate", box: "alert" }
      ]
    },
    {
      id: "p1", ref: "VX-0413", kind: "unpaid", place: "Pump 1", zone: "fuel", day: "Wed", time: "09:17",
      vehicle: { type: "car", colour: "Green hatchback", plate: "OBK 802", read: 0.99 },
      session: { id: "S-42981", what: "Diesel · 33.4\u00a0L" }, amount: 58.40,
      rule: "No till payment for pump 1's session",
      why: "{eur:58.40} was paid at the till for pump 2 while this car was at pump 1: likely keyed to the wrong pump.",
      needsPerson: "The till payment names pump 2. Check the pump and till frames before deciding.",
      money: "none", paidInFact: true, flaggedFirst: true,
      today: { lost: 0, staffMin: 0, how: "Paid; nothing to find" },
      options: ["dismiss", "pursue"], recommended: "dismiss", reviewMin: 3,
      recheck: "{eur:58.40} paid for pump 2 at 09:16 (TX-90711); no pump 2 session for that amount",
      events: [
        { t: "Wed 09:11:02", tag: "Camera", title: "Arrived at the entrance", detail: "Plate OBK 802 read", cam: "CAM 01", scene: "entrance", box: "neutral" },
        { t: "Wed 09:11:40", tag: "Pump", title: "Fuelling started at pump 1", detail: "Session S-42981 tied to OBK 802", cam: "CAM 02", scene: "pump", box: "neutral" },
        { t: "Wed 09:14:12", tag: "Pump", title: "Fuelling complete at pump 1", detail: "33.4 litres · {eur:58.40}", cam: "CAM 02", scene: "pump", box: "neutral" },
        { t: "Wed 09:16:05", tag: "Till", title: "Payment received", detail: "TX-90711 · {eur:58.40} · keyed to pump 2", cam: "CAM 07", scene: "till", box: "uncertain" },
        { t: "Wed 09:17:30", tag: "Rules", title: "No matching payment found", detail: "Same amount paid for pump 2: held for a person", cam: "CAM 08", scene: "exit", box: "alert" }
      ]
    },
    {
      id: "c3", ref: "VX-0417", kind: "idle", place: "Charger 3", zone: "ev", day: "Fri", time: "18:40",
      vehicle: { type: "car", colour: "White electric saloon", plate: "RSH 774", read: 0.99 },
      session: { id: "S-44620", what: "Charge · 38.5\u00a0kWh, ended 17:52" }, amount: 19.00,
      rule: "Left in the bay 48 minutes after charging; {eur:0.50} a minute from minute 10",
      why: "The driver disputed the fee; the bay frames show the car there until 18:40.",
      needsPerson: "A disputed fee: check the bay frames first.",
      money: "dispute", flaggedFirst: true,
      today: { lost: 19.00, staffMin: 15, how: "Waived when the driver disputed it; no proof" },
      options: ["keepFee", "waiveFee"], recommended: "keepFee", reviewMin: 2,
      recheck: "Charging account AC-30318 · 38 billable minutes, {eur:19.00}",
      events: [
        { t: "Fri 17:09:44", tag: "Charger", title: "Charge started at charger 3", detail: "Account AC-30318", cam: "CAM 05", scene: "charger", box: "neutral" },
        { t: "Fri 17:52:10", tag: "Charger", title: "Charge ended · 38.5 kWh", detail: "Idle clock starts", cam: "CAM 05", scene: "charger", box: "neutral" },
        { t: "Fri 18:40:02", tag: "Camera", title: "Left the bay after 48 idle minutes", detail: "38 billable minutes", cam: "CAM 05", scene: "charger", box: "alert" }
      ]
    },
    {
      id: "c5", ref: "VX-0419", kind: "blocked", place: "Charger 5", zone: "ev", day: "Sat", time: "11:50",
      vehicle: { type: "car", colour: "Silver hatchback", plate: "GTM 129", read: 0.99 },
      session: { id: "—", what: "No charging session" }, amount: 0,
      rule: "A car with no charging session in a charger bay for 20 minutes",
      why: "Drivers waiting to charge were being turned away.",
      money: "none", flaggedFirst: true,
      today: { lost: 0, staffMin: 0, how: "Not noticed" },
      options: ["moved", "dismiss"], recommended: "moved", reviewMin: 1,
      recheck: "No session on charger 5 since 11:30",
      events: [
        { t: "Sat 11:30:12", tag: "Camera", title: "Parked in charger bay 5", detail: "No session started", cam: "CAM 05", scene: "charger", box: "uncertain" },
        { t: "Sat 11:50:12", tag: "Rules", title: "Alert: bay blocked 20 minutes", detail: "On the review screen", cam: "CAM 05", scene: "charger", box: "alert" },
        { t: "Sat 11:56:30", tag: "Operator", title: "Driver asked to move", detail: "Bay free at 11:58", cam: "CAM 05", scene: "charger", box: "matched" }
      ]
    },
    {
      id: "w2", ref: "VX-0420", kind: "claim", place: "Wash gate", zone: "wash", day: "Sun", time: "15:48",
      vehicle: { type: "car", colour: "Blue saloon", plate: "NEH 385", read: 0.99 },
      session: { id: "S-45730", what: "Single wash" }, amount: 240.00,
      rule: "Claim for a broken wing mirror after the wash",
      why: "Entry and exit frames are on record: a person checks the mirror in the entry frame.",
      needsPerson: "A damage claim: check the entry frame against the claim before deciding.",
      money: "dispute", flaggedFirst: true,
      today: { lost: 240.00, staffMin: 40, how: "Paid as goodwill; no frames to check" },
      options: ["decline", "payClaim"], recommended: "decline", reviewMin: 5,
      recheck: "Wash paid: TX-92118 · {eur:14.00}",
      events: [
        { t: "Sun 15:31:02", tag: "Camera", title: "At the wash gate", detail: "Entry frame kept", cam: "CAM 06", scene: "washGate", box: "neutral" },
        { t: "Sun 15:38:40", tag: "Camera", title: "Left the wash", detail: "Exit frame kept", cam: "CAM 06", scene: "washGate", box: "neutral" },
        { t: "Sun 15:48:12", tag: "Operator", title: "Damage claim made at the till", detail: "{eur:240.00} for a wing mirror", cam: "CAM 07", scene: "till", box: "alert" }
      ]
    },
    {
      id: "w3", ref: "VX-0421", kind: "claim", place: "Wash gate", zone: "wash", day: "Sun", time: "17:20",
      vehicle: { type: "car", colour: "Grey saloon", plate: "HVC 508", read: 0.99 },
      session: { id: "S-45811", what: "Single wash" }, amount: 95.00,
      rule: "Claim for a scratched rear bumper after the wash",
      why: "No camera at the gate sees the rear bumper, so the frames can't settle it.",
      needsPerson: "A damage claim: no frame shows the rear bumper. A person decides.",
      money: "dispute", flaggedFirst: true,
      today: { lost: 95.00, staffMin: 35, how: "Paid; no frames to check" },
      options: ["payClaim", "decline"], recommended: "payClaim", reviewMin: 3,
      recheck: "Wash paid: TX-92164 · {eur:14.00}",
      events: [
        { t: "Sun 17:02:15", tag: "Camera", title: "At the wash gate", detail: "Rear bumper out of view", cam: "CAM 06", scene: "washGate", box: "uncertain" },
        { t: "Sun 17:20:05", tag: "Operator", title: "Damage claim made at the till", detail: "{eur:95.00} for a scratched bumper", cam: "CAM 07", scene: "till", box: "alert" }
      ]
    },
    {
      id: "p7", ref: "VX-0411", kind: "late", place: "Pump 7", zone: "fuel", day: "Tue", time: "11:09",
      vehicle: { type: "car", colour: "Red hatchback", plate: "PVL 615", read: 0.99 },
      session: { id: "S-42405", what: "Petrol · 34.4\u00a0L" }, amount: 55.90,
      rule: "Payment matched 4 minutes after the car left the pump",
      why: "Paid inside the payment window, so the alert closed without anyone.",
      money: "none", paidInFact: true, auto: true, flaggedFirst: false,
      today: { lost: 0, staffMin: 0, how: "Paid; nothing to find" },
      options: ["cleared"], recommended: "cleared", reviewMin: 0,
      recheck: "TX-90508 · {eur:55.90} · matched at 11:09",
      events: [
        { t: "Tue 11:05:12", tag: "Pump", title: "Fuelling complete at pump 7", detail: "34.4 litres · {eur:55.90}", cam: "CAM 03", scene: "pump", box: "neutral" },
        { t: "Tue 11:09:30", tag: "Till", title: "Payment received", detail: "TX-90508 · {eur:55.90}", cam: "CAM 07", scene: "till", box: "matched" },
        { t: "Tue 11:09:31", tag: "Rules", title: "Payment matched", detail: "Inside the payment window: the alert cleared itself", cam: "CAM 07", scene: "till", box: "matched" }
      ]
    }
  ];

  /* The proof's acceptance checks, on a labelled set of the pilot site's own
     visits. False alerts are computed from the decisions. */
  var proofChecks = {
    labelledSet: 500,
    platesRight: 491,
    visitsRight: 497,
    alertSecondsMedian: 16
  };

  var settings = {
    rules: [
      { name: "Payment window", value: "10 minutes after the pump stops", scope: "Pumps and truck lanes" },
      { name: "Idle fee", value: "{eur:0.50} a minute, from 10 minutes after the charge ends", scope: "Chargers" },
      { name: "Bay blocked", value: "Alert after 20 minutes with no session", scope: "Chargers and pumps" },
      { name: "Watch list", value: "12 plates · shown on arrival", scope: "Whole site" },
      { name: "Plate data", value: "Kept 30 days unless a case is open; faces blurred in evidence packs", scope: "Whole site" }
    ],
    paymentModes: [
      { place: "Pumps 1–8", mode: "Pay at the till or at the pump, after fuelling" },
      { place: "Truck lanes 1–3", mode: "Fleet card at the lane" },
      { place: "Chargers 1–6", mode: "Billed to the card or app account that started the session" },
      { place: "Car wash", mode: "Plan code at the gate, or pay at the till" }
    ],
    models: [
      { name: "Vehicle detector", line: "Ready-made model; camera zones set for this site" },
      { name: "Plate reader", line: "Retrained once on a labelled set of this country's plates" }
    ],
    sources: [
      { name: "Pump and lane controllers", data: "Sessions: pump, litres, amount", how: "File export, read every 10 seconds" },
      { name: "Shop till and pump terminals", data: "Payments", how: "File export, read every 10 seconds" },
      { name: "Fleet-card list", data: "The truck each card is issued to", how: "Daily file" },
      { name: "Charger network", data: "Charging sessions and accounts", how: "File export, read every minute" },
      { name: "Wash controller", data: "Wash plans and sessions", how: "File export, read every minute" },
      { name: "Watch list", data: "Plates flagged by the network", how: "Daily file" }
    ],
    onSite: "Video stays on the site device; only events and chosen frames leave the site."
  };

  /* Amounts inside sentences are written {eur:84.60} and formatted here, once,
     with the site's currency, so every amount on screen comes from one rule. */
  function eurText(n) { return site.currency + Number(n).toFixed(2); }
  function fillAmounts(x) {
    if (typeof x === "string") return x.replace(/\{eur:(\d+(?:\.\d+)?)\}/g, function (_, n) { return eurText(n); });
    if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) x[i] = fillAmounts(x[i]); return x; }
    if (x && typeof x === "object") {
      for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k)) x[k] = fillAmounts(x[k]);
    }
    return x;
  }
  fillAmounts(followed); fillAmounts(cases); fillAmounts(outcomes); fillAmounts(settings);

  function byId(id) {
    for (var i = 0; i < cases.length; i++) if (cases[i].id === id) return cases[i];
    return null;
  }

  function round2(x) { return Math.round(x * 100) / 100; }

  function median(xs) {
    if (!xs.length) return 0;
    var s = xs.slice().sort(function (a, b) { return a - b; });
    var m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }

  /* The system's call on every case: the state once the week is checked. */
  function recommended() {
    var d = {};
    cases.forEach(function (c) { d[c.id] = c.recommended; });
    return d;
  }

  /* Every number on screen. decisions: { caseId: outcomeId }. */
  function kpis(decisions) {
    decisions = decisions || {};
    var k = {
      revenueTotal: 0, revenueCount: 0,
      writtenOff: 0, pursued: 0, debts: 0, prevented: 0, pursuedInError: 0,
      disputedTotal: 0, disputedCount: 0, disputesLost: 0, disputesKept: 0,
      caughtFirst: 0, staffMinutes: [], dismissed: 0, decided: 0
    };
    cases.forEach(function (c) {
      var d = decisions[c.id];
      var o = d ? outcomes[d] : null;
      if (c.money === "revenue") { k.revenueTotal += c.amount; k.revenueCount += 1; }
      if (c.money === "dispute") { k.disputedTotal += c.amount; k.disputedCount += 1; }
      if (!o) {
        /* As today. */
        if (c.money === "revenue") k.writtenOff += c.today.lost;
        if (c.money === "dispute") { k.disputesLost += c.today.lost; k.disputesKept += c.amount - c.today.lost; }
        if (c.today.staffMin > 0) k.staffMinutes.push(c.today.staffMin);
        return;
      }
      k.decided += 1;
      if (c.reviewMin > 0) k.staffMinutes.push(c.reviewMin);
      if (d === "dismiss") k.dismissed += 1;
      if (c.money === "revenue") {
        if (c.flaggedFirst) k.caughtFirst += 1;
        if (o.money === "pursued") k.pursued += c.amount;
        else if (o.money === "debt") k.debts += c.amount;
        else if (o.money === "kept") k.prevented += c.amount;
        else k.writtenOff += c.amount; /* written off, or dismissed / "paid late" with no payment found */
      } else if (c.money === "dispute") {
        if (o.money === "disputeKept") k.disputesKept += c.amount;
        else k.disputesLost += c.amount;
      } else if (c.paidInFact && (o.money === "pursued" || o.money === "debt")) {
        k.pursuedInError += c.amount;
      }
    });
    ["revenueTotal", "writtenOff", "pursued", "debts", "prevented", "pursuedInError",
      "disputedTotal", "disputesLost", "disputesKept"].forEach(function (key) { k[key] = round2(k[key]); });
    k.disputesLostShare = k.disputedTotal ? k.disputesLost / k.disputedTotal : 0;
    k.disputesLostPct = Math.round(k.disputesLostShare * 100);
    k.staffMedian = median(k.staffMinutes);
    k.falsePer1000 = Math.round(k.dismissed / week.visits * 1000 * 10) / 10;
    k.platesRightPct = Math.round(proofChecks.platesRight / proofChecks.labelledSet * 1000) / 10;
    k.visitsRightPct = Math.round(proofChecks.visitsRight / proofChecks.labelledSet * 1000) / 10;
    k.alertSeconds = proofChecks.alertSecondsMedian;
    k.visits = week.visits;
    /* The invariants the page relies on. */
    k.reconciles =
      round2(k.writtenOff + k.pursued + k.debts + k.prevented) === k.revenueTotal &&
      round2(k.disputesLost + k.disputesKept) === k.disputedTotal;
    return k;
  }

  /* The KPI a case moves, and the sentence for its effect, computed from its
     amount: the drill-down's "rule and effect behind each number". */
  function effectOf(caseId, outcomeId) {
    var c = byId(caseId), o = outcomes[outcomeId];
    if (!c || !o) return null;
    var eur = eurText(c.amount);
    if (c.money === "revenue") {
      var to = o.money === "pursued" ? "pursued with evidence" :
        o.money === "debt" ? "kept as a debt" :
        o.money === "kept" ? (outcomeId === "billPlan" ? "billed" : "paid") : "written off";
      return { kpi: "writtenOff", line: to === "written off" ? eur + " written off" : eur + " " + to + ", not written off" };
    }
    if (c.money === "dispute") {
      return { kpi: "disputesLost", line: o.money === "disputeKept" ? eur + " kept on the evidence" : eur + " lost" };
    }
    if (c.paidInFact && o.money === "pursued") return { kpi: "falseAlerts", line: eur + " chased in error" };
    if (outcomeId === "dismiss") return { kpi: "falseAlerts", line: "Alert dismissed, counted as a false alert" };
    return { kpi: null, line: o.line };
  }

  /* What still needs a person, and the cost of a wrong call.
     chosenBy: { caseId: "person" } marks decisions a person made;
     seen: { caseId: true } marks cases whose clean-read frame a person opened. */
  function flagsFor(decisions, chosenBy, seen) {
    decisions = decisions || {};
    chosenBy = chosenBy || {};
    seen = seen || {};
    var flags = [];
    cases.forEach(function (c) {
      var d = decisions[c.id];
      if (!d) return;
      var o = outcomes[d];
      if (c.needsPerson && chosenBy[c.id] !== "person") {
        flags.push({ caseId: c.id, decision: true, text: c.needsPerson });
      }
      if (c.paidInFact && (o.money === "pursued" || o.money === "debt")) {
        flags.push({ caseId: c.id, decision: true, cost: true, text: "This driver paid: " + eurText(c.amount) + " would be chased in error." });
      }
      if (c.money === "revenue" && (d === "dismiss" || d === "paidLate")) {
        flags.push({ caseId: c.id, decision: false, cost: true, text: "No payment found: " + eurText(c.amount) + " is written off." });
      }
      if (c.plateCheck && o.money === "pursued" && !seen[c.id]) {
        var at = c.events[c.plateCheck.event].cam, where = "";
        cameras.forEach(function (k) { if (k.id === at) where = k.place.toLowerCase(); });
        flags.push({ caseId: c.id, decision: false, text: "Plate not confirmed: open the " + where + " frame first." });
      }
      if (c.id === "w3" && d === "decline") {
        flags.push({ caseId: c.id, decision: false, text: "No frame shows the rear bumper: declined without evidence." });
      }
    });
    return flags;
  }

  return {
    site: site, cameras: cameras, followed: followed, week: week, stages: stages,
    kinds: kinds, outcomes: outcomes, cases: cases, proofChecks: proofChecks, settings: settings,
    byId: byId, recommended: recommended, kpis: kpis, effectOf: effectOf, flagsFor: flagsFor
  };
})();

/* Camera views. A case whose every frame the operator console photographed (a
 * car at the entrance, the pumps, the shop and the exit) shows those photos:
 * cleaned, with the car repainted to the case's colour, and in infrared-style
 * grey at night (photos.js, built by tools/vehicle-photos/build.py). Every
 * other case (the truck, the motorbike, the chargers and the car wash) keeps a
 * flat schematic: one small function per scene returns the scene's background
 * and where the vehicle stands. VER.frame() adds the vehicle (drawings only),
 * the plate, the bounding box (coloured by the event's box state), the plate
 * chip, the camera chip and the timestamp. The photographed cases' cars are
 * hatchbacks, as in the photos. */
(function (V) {
  "use strict";
  var uid = 0;
  var PH = window.VER_PHOTOS || null;
  var PHOTO_SCENE = { entrance: 1, pump: 1, till: 1, exit: 1 };
  var FONT = ' font-family="system-ui, -apple-system, Segoe UI, sans-serif"';
  var PAINT = [["blue", "#3F6FB5"], ["grey", "#7B8592"], ["dark", "#3B424D"], ["white", "#D5DAE2"],
    ["silver", "#AEB6C1"], ["black", "#262A31"], ["green", "#4E7F5C"], ["red", "#B5483E"]];
  var BOX = { neutral: "#C3CBD6", matched: "#32D583", alert: "#F04438", uncertain: "#FDB022" };
  var BOX_INK = { neutral: "#0B1220", matched: "#052E1A", alert: "#FFFFFF", uncertain: "#2B1700" };

  function f(x) { return Math.round(x * 10) / 10; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }
  function paint(colour) {
    var s = (colour || "").toLowerCase();
    for (var i = 0; i < PAINT.length; i++) if (s.indexOf(PAINT[i][0]) !== -1) return PAINT[i][1];
    return "#5E7088";
  }
  function R(x, y, w, h, fill, extra) {
    return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '"' + (extra || "") + "/>";
  }
  function P(pts, fill, extra) {
    return '<polygon points="' + pts.map(function (p) { return f(p[0]) + "," + f(p[1]); }).join(" ") + '" fill="' + fill + '"' + (extra || "") + "/>";
  }
  function C(cx, cy, r, fill, extra) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '"' + (extra || "") + "/>"; }
  function T(x, y, size, fill, text, extra) {
    return '<text x="' + f(x) + '" y="' + f(y) + '" font-size="' + f(size) + '" fill="' + fill + '"' + FONT + (extra || "") + ">" + esc(text) + "</text>";
  }

  /* ---- subjects ---- */
  function plate(x, y, s, text, glare) {
    var out = R(x - 32 * s, y, 64 * s, 15 * s, "#EEF1F5", ' rx="2"');
    if (text) out += T(x, y + 11 * s, 9.5 * s, "#111827", text, ' text-anchor="middle" font-weight="700" letter-spacing=".5"');
    if (glare) out += '<ellipse cx="' + f(x + 6 * s) + '" cy="' + f(y + 6 * s) + '" rx="' + f(44 * s) + '" ry="' + f(17 * s) + '" fill="#FFFFFF" opacity=".78"/>';
    return out;
  }
  function car(x, y, s, fill, o) {
    var w = 190 * s, lamp = o.rear ? "#E5484D" : "#F4F1D0", out = "";
    out += R(x - w * 0.44, y - 22 * s, 30 * s, 22 * s, "#0B0E13", ' rx="4"') + R(x + w * 0.44 - 30 * s, y - 22 * s, 30 * s, 22 * s, "#0B0E13", ' rx="4"');
    out += R(x - w / 2, y - 64 * s, w, 48 * s, fill, ' rx="' + f(12 * s) + '"');
    out += P([[x - w * 0.38, y - 62 * s], [x - w * 0.27, y - 106 * s], [x + w * 0.27, y - 106 * s], [x + w * 0.38, y - 62 * s]], fill);
    out += P([[x - w * 0.32, y - 64 * s], [x - w * 0.235, y - 100 * s], [x + w * 0.235, y - 100 * s], [x + w * 0.32, y - 64 * s]], "#0E1621", ' opacity=".88"');
    out += R(x - w * 0.46, y - 56 * s, 32 * s, 10 * s, lamp, ' rx="3"') + R(x + w * 0.46 - 32 * s, y - 56 * s, 32 * s, 10 * s, lamp, ' rx="3"');
    out += R(x - w * 0.34, y - 26 * s, w * 0.68, 6 * s, "#0B0E13", ' opacity=".45" rx="2"');
    if (o.platePrint !== null) out += plate(x, y - 46 * s, s, o.platePrint, o.glare);
    return { svg: out, b: [x - w / 2 - 8, y - 106 * s - 8, x + w / 2 + 8, y + 6] };
  }
  function motorbike(x, y, s, fill) {
    var out = "";
    out += R(x - 9 * s, y - 46 * s, 18 * s, 46 * s, "#0B0E13", ' rx="' + f(8 * s) + '"');
    out += P([[x - 30 * s, y - 88 * s], [x - 20 * s, y - 142 * s], [x + 20 * s, y - 142 * s], [x + 30 * s, y - 88 * s]], "#2B3340");
    out += R(x - 24 * s, y - 84 * s, 48 * s, 42 * s, fill, ' rx="' + f(10 * s) + '"');
    out += C(x, y - 64 * s, 8 * s, "#F4F1D0");
    out += R(x - 48 * s, y - 94 * s, 96 * s, 6 * s, "#11161D", ' rx="3"');
    out += C(x, y - 158 * s, 18 * s, "#3A4352") + R(x - 12 * s, y - 164 * s, 24 * s, 8 * s, "#0E1621", ' rx="3"');
    return { svg: out, b: [x - 56 * s, y - 178 * s, x + 56 * s, y + 6] };
  }
  function truck(x, y, s, fill, o) {
    var out = "";
    out += R(x - 116 * s, y - 214 * s, 232 * s, 110 * s, "#8E98A5", ' rx="4"');
    out += R(x - 116 * s, y - 214 * s, 232 * s, 8 * s, "#A9B2BD");
    if (o.trailer) {
      out += R(x + 52 * s, y - 202 * s, 56 * s, 16 * s, "#EEF1F5", ' rx="2"');
      out += T(x + 80 * s, y - 190 * s, 9.5 * s, "#111827", o.trailer, ' text-anchor="middle" font-weight="700"');
    }
    out += R(x - 70 * s, y - 24 * s, 34 * s, 24 * s, "#0B0E13", ' rx="4"') + R(x + 36 * s, y - 24 * s, 34 * s, 24 * s, "#0B0E13", ' rx="4"');
    out += R(x - 84 * s, y - 172 * s, 168 * s, 150 * s, fill, ' rx="' + f(10 * s) + '"');
    out += R(x - 72 * s, y - 162 * s, 144 * s, 52 * s, "#0E1621", ' opacity=".9" rx="4"');
    out += R(x - 52 * s, y - 98 * s, 104 * s, 40 * s, "#2A313B", ' rx="3"');
    for (var i = 0; i < 4; i++) out += R(x - 46 * s, y - 92 * s + i * 9 * s, 92 * s, 3 * s, "#3E4754");
    out += R(x - 80 * s, y - 92 * s, 22 * s, 10 * s, "#F4F1D0", ' rx="2"') + R(x + 58 * s, y - 92 * s, 22 * s, 10 * s, "#F4F1D0", ' rx="2"');
    out += R(x - 88 * s, y - 44 * s, 176 * s, 18 * s, "#1A1F27", ' rx="3"');
    if (o.platePrint !== null) out += plate(x, y - 42 * s, s, o.platePrint, false);
    return { svg: out, b: [x - 120 * s, y - 218 * s, x + 120 * s, y + 6] };
  }
  function person(x, y, s) {
    var out = "";
    out += P([[x - 44 * s, y], [x - 38 * s, y - 92 * s], [x + 38 * s, y - 92 * s], [x + 44 * s, y]], "#46546A");
    out += R(x - 9 * s, y - 108 * s, 18 * s, 18 * s, "#B89478");
    out += C(x, y - 124 * s, 19 * s, "#C9A88A") + P([[x - 20 * s, y - 128 * s], [x, y - 148 * s], [x + 20 * s, y - 128 * s]], "#2A2F37");
    return { svg: out, b: [x - 52 * s, y - 152 * s, x + 52 * s, y + 4] };
  }

  /* ---- the seven scenes: background + where the subject stands ---- */
  var scenes = {
    entrance: function () {
      var bg = R(0, 0, 640, 360, "#1E2631") + R(0, 0, 640, 130, "#252F3C");
      bg += R(0, 36, 170, 104, "#2D3746");
      for (var i = 0; i < 4; i++) bg += R(16 + i * 38, 54, 22, 26, "#3A4657") + R(16 + i * 38, 96, 22, 26, "#3A4657");
      bg += P([[170, 128], [470, 128], [640, 360], [0, 360]], "#2E3641");
      bg += P([[170, 128], [182, 128], [20, 360], [0, 360]], "#4A5361");
      for (var d = 0; d < 5; d++) bg += R(316, 140 + d * 44, 8, 20 + d * 5, "#C9CFD8", ' opacity=".45"');
      bg += R(560, 130, 14, 140, "#3B4350") + R(520, 132, 54, 10, "#E5484D", ' opacity=".8"');
      return { bg: bg, x: 300, y: 336, s: 1 };
    },
    pump: function () {
      var bg = R(0, 0, 640, 360, "#29313C") + R(0, 0, 640, 68, "#141A22") + R(0, 60, 640, 8, "#3B4A5E");
      for (var i = 0; i < 5; i++) bg += R(40 + i * 128, 24, 70, 6, "#E7EDF5", ' opacity=".45" rx="3"');
      bg += R(430, 300, 200, 30, "#454F5D") + R(470, 112, 92, 190, "#4A5566", ' rx="6"');
      bg += R(484, 128, 64, 32, "#0F1A24", ' rx="3"') + R(490, 136, 30, 6, "#32D583", ' opacity=".7"');
      bg += R(492, 176, 48, 70, "#3B4553", ' rx="4"');
      bg += '<path d="M470 200 C 430 210, 420 250, 400 262" stroke="#11161D" stroke-width="6" fill="none"/>';
      bg += R(70, 170, 6, 190, "#C9CFD8", ' opacity=".3"');
      return { bg: bg, x: 250, y: 336, s: 1 };
    },
    till: function () {
      var bg = R(0, 0, 640, 360, "#232B37") + R(0, 250, 640, 110, "#1B222C");
      bg += R(26, 36, 230, 170, "#2F3947", ' rx="4"');
      var tones = ["#5B7FA6", "#A66B5B", "#6FA67F", "#B9A15C", "#7D6FA6"];
      for (var r = 0; r < 4; r++) {
        bg += R(26, 74 + r * 40, 230, 4, "#3E4A5A");
        for (var k = 0; k < 7; k++) bg += R(36 + k * 31, 50 + r * 40, 22, 22, tones[(r + k) % 5], ' opacity=".55" rx="2"');
      }
      bg += R(470, 28, 150, 190, "#2B3542", ' rx="4"') + R(480, 38, 62, 170, "#3A5068", ' opacity=".55"') + R(548, 38, 62, 170, "#3A5068", ' opacity=".55"');
      return { bg: bg, x: 330, y: 300, s: 1, person: true,
        fg: R(130, 244, 380, 12, "#525D6E", ' rx="3"') + R(140, 254, 360, 106, "#3E4756") +
          R(416, 200, 64, 44, "#1B222C", ' rx="4"') + R(422, 205, 52, 28, "#22384C", ' rx="2"') };
    },
    exit: function () {
      var bg = R(0, 0, 640, 360, "#1E2631") + R(0, 0, 640, 130, "#26303D");
      bg += R(470, 40, 170, 100, "#2D3746");
      for (var i = 0; i < 4; i++) bg += C(30 + i * 40, 122, 22, "#2F4A3A");
      bg += P([[200, 128], [440, 128], [620, 360], [20, 360]], "#2E3641");
      bg += P([[428, 128], [440, 128], [640, 330], [620, 360]], "#4A5361");
      bg += P([[300, 190], [320, 160], [340, 190], [328, 190], [328, 220], [312, 220], [312, 190]], "#C9CFD8", ' opacity=".4"');
      return { bg: bg, x: 330, y: 340, s: 0.95, rear: true };
    },
    truckLane: function () {
      var bg = R(0, 0, 640, 360, "#29313C") + R(0, 0, 640, 46, "#141A22") + R(0, 40, 640, 6, "#3B4A5E");
      bg += R(28, 96, 74, 230, "#4A5566", ' rx="6"') + R(538, 96, 74, 230, "#4A5566", ' rx="6"');
      bg += R(40, 112, 50, 26, "#0F1A24", ' rx="3"') + R(550, 112, 50, 26, "#0F1A24", ' rx="3"');
      bg += R(130, 60, 6, 300, "#E5C04A", ' opacity=".35"') + R(504, 60, 6, 300, "#E5C04A", ' opacity=".35"');
      return { bg: bg, x: 320, y: 344, s: 0.98 };
    },
    charger: function () {
      var bg = R(0, 0, 640, 360, "#29313C") + R(0, 0, 640, 110, "#222A34");
      [60, 470].forEach(function (x) {
        bg += R(x, 110, 44, 150, "#3F4A58", ' rx="6"') + R(x + 10, 124, 24, 8, "#32D583", ' opacity=".85" rx="2"');
        bg += R(x + 8, 146, 28, 40, "#2B3440", ' rx="3"');
      });
      bg += '<path d="M104 200 C 140 220, 150 260, 170 280" stroke="#11161D" stroke-width="5" fill="none"/>';
      bg += R(124, 240, 6, 120, "#C9CFD8", ' opacity=".35"') + R(440, 240, 6, 120, "#C9CFD8", ' opacity=".35"');
      bg += P([[0, 330], [640, 330], [640, 336], [0, 336]], "#3FA36A", ' opacity=".35"');
      return { bg: bg, x: 285, y: 338, s: 0.95 };
    },
    washGate: function () {
      var bg = R(0, 0, 640, 360, "#26303B") + R(0, 0, 640, 90, "#1F2731");
      bg += R(110, 36, 30, 324, "#3D4B5E") + R(500, 36, 30, 324, "#3D4B5E") + R(110, 36, 420, 34, "#3D4B5E");
      bg += R(150, 82, 38, 236, "#2F6FB0", ' opacity=".55" rx="19"') + R(452, 82, 38, 236, "#2F6FB0", ' opacity=".55" rx="19"');
      for (var i = 0; i < 6; i++) bg += R(150, 100 + i * 36, 38, 3, "#9CC3E8", ' opacity=".4"') + R(452, 100 + i * 36, 38, 3, "#9CC3E8", ' opacity=".4"');
      bg += R(160, 44, 320, 14, "#32D583", ' opacity=".25" rx="3"');
      return { bg: bg, x: 320, y: 342, s: 0.9 };
    }
  };

  function chip(x, y, text, fill, ink, size) {
    var w = text.length * size * 0.6 + 16;
    return R(x, y, w, size + 10, fill, ' rx="5"') + T(x + 8, y + size + 2.5, size, ink, text, ' font-weight="700"');
  }
  /* The camera chip (top left) and the timestamp (top right). */
  function camLabels(o) {
    var out = "", cam = (o.cam || "") + (o.place ? " · " + o.place : "");
    out += R(14, 14, cam.length * 7.6 + 40, 28, "#080C12", ' opacity=".74" rx="6"');
    out += R(24, 22, 15, 11, "none", ' stroke="#E6EBF2" stroke-width="1.6" rx="2"') + C(31.5, 27.5, 3, "#E6EBF2");
    out += T(46, 33, 13, "#E6EBF2", cam, ' font-weight="600"');
    if (o.t) {
      var tw = o.t.length * 7.6 + 20;
      out += R(626 - tw, 14, tw, 28, "#080C12", ' opacity=".74" rx="6"') + T(636 - tw, 33, 13, "#E6EBF2", o.t, ' font-weight="600"');
    }
    return out;
  }

  /* ---- photos ---- */
  function paintOf(colour) {
    var m = /\b(blue|white|green|red)\b/i.exec(colour || "");
    return m ? m[1].toLowerCase() : "as"; /* grey, silver, dark: the car as photographed */
  }
  function isNight(t) {
    var m = /(\d{1,2}):\d{2}/.exec(t || ""), h = m ? +m[1] : 12;
    return h >= 20 || h < 6;
  }
  function photoKey(subject, i) {
    var ev = subject.events[i], next = subject.events[i + 1], scene = ev.scene;
    if (!PHOTO_SCENE[scene]) return null;
    if (scene === "pump") {
      scene = /^Fuelling started/.test(ev.title) ? "pumpFuel" : next && next.scene === "till" ? "pumpWalk" : "pumpDone";
    }
    return { scene: scene, key: scene + "-" + (scene === "till" ? "as" : isNight(ev.t) ? "night" : paintOf(subject.vehicle && subject.vehicle.colour)) };
  }
  /* The photo for event i of a visit or case, or null for the drawing. A case
     is shown in photos only when every one of its frames has one, so no case
     mixes photos and drawings. */
  function photoFor(subject, i) {
    if (!PH || !subject || !subject.events) return null;
    var v = subject.vehicle || {};
    if (v.type && v.type !== "car") return null;
    for (var k = 0; k < subject.events.length; k++) {
      var pk = photoKey(subject, k);
      if (!pk || PH.keys.indexOf(pk.key) === -1) return null;
    }
    var p = photoKey(subject, i);
    return { key: p.key, geo: PH.geo[p.scene] || {} };
  }
  /* The case's plate printed on the photo's plate: drawn 64 x 15 and mapped
     onto the plate's corners (top left, top right, bottom right, bottom left). */
  function platePhoto(q, text, glare, gid) {
    var a = (q[1][0] - q[0][0]) / 64, b = (q[1][1] - q[0][1]) / 64, c = (q[3][0] - q[0][0]) / 15, d = (q[3][1] - q[0][1]) / 15;
    var m = [a, b, c, d, q[0][0], q[0][1]].map(function (n) { return Math.round(n * 1000) / 1000; }).join(" ");
    var out = '<g transform="matrix(' + m + ')">' + R(0, 0, 64, 15, "#E9ECF0", ' rx="1.5" stroke="#2A2F36" stroke-width=".9"');
    if (text) out += T(32, 11.3, 10.5, "#111827", text, ' text-anchor="middle" font-weight="700" letter-spacing=".4"');
    out += "</g>";
    if (glare) {
      var cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, w = Math.abs(q[1][0] - q[0][0]);
      out += '<ellipse cx="' + f(cx + w * 0.06) + '" cy="' + f(cy) + '" rx="' + f(w * 0.84) + '" ry="' + f(w * 0.4) + '" fill="url(#' + gid + ')"/>';
    }
    return out;
  }
  function photoFrame(p, o) {
    var g = p.geo, v = o.vehicle || {}, id = "vg" + (++uid), b = g.box;
    var state = BOX[o.box] ? o.box : "neutral", col = BOX[state];
    var out = '<svg class="ph ph-' + p.key + '" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid ' + (o.mini ? "slice" : "meet") +
      '" role="img" aria-label="Photo from the ' + esc((o.place || "").toLowerCase()) + ' camera">';
    out += '<defs><radialGradient id="' + id + '" cx="50%" cy="50%" r="72%"><stop offset="62%" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset="100%" stop-color="#000" stop-opacity=".38"/></radialGradient>' +
      '<radialGradient id="' + id + 'g"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".98"/><stop offset=".55" stop-color="#FFFFFF" stop-opacity=".9"/>' +
      '<stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient></defs>';
    if (g.plate) out += platePhoto(g.plate, o.platePrint !== undefined ? o.platePrint : (v.plate || ""), o.glare, id + "g");
    /* The shop photo has no vehicle: no bounding box, no plate chip. */
    if (b) {
      out += '<rect x="' + f(b[0]) + '" y="' + f(b[1]) + '" width="' + f(b[2] - b[0]) + '" height="' + f(b[3] - b[1]) +
        '" fill="' + col + '" fill-opacity=".06" stroke="' + col + '" stroke-width="' + (o.mini ? 5 : 2.5) + '" rx="4"/>';
    }
    out += R(0, 0, 640, 360, "url(#" + id + ")");
    if (!o.mini) {
      var label = b ? (o.plateText || "") : "";
      if (label) out += chip(b[0], b[1] - 30 < 50 ? b[1] + 6 : b[1] - 30, label, col, BOX_INK[state], 13);
      out += camLabels(o);
    }
    return out + "</svg>";
  }

  /* o: { vehicle, box, cam, place, t, plateText, platePrint, glare, mini, photo } */
  function frame(sceneName, o) {
    o = o || {};
    if (o.photo) return photoFrame(o.photo, o);
    var sc = (scenes[sceneName] || scenes.entrance)();
    var v = o.vehicle || {}, id = "vg" + (++uid);
    var out = '<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid ' + (o.mini ? "slice" : "meet") + '" role="img" aria-label="Drawing of the ' +
      esc((o.place || "").toLowerCase()) + ' camera view">';
    out += '<defs><radialGradient id="' + id + '" cx="50%" cy="50%" r="70%"><stop offset="60%" stop-color="#000" stop-opacity="0"/>' +
      '<stop offset="100%" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>';
    out += sc.bg;
    var opts = { rear: !!sc.rear, platePrint: o.platePrint !== undefined ? o.platePrint : (v.plate || null), glare: !!o.glare, trailer: v.trailer };
    var sub = sc.person ? person(sc.x, sc.y, sc.s) :
      v.type === "motorbike" ? motorbike(sc.x, sc.y, sc.s, paint(v.colour)) :
      v.type === "truck" ? truck(sc.x, sc.y, sc.s, paint(v.colour), opts) :
      car(sc.x, sc.y, sc.s, paint(v.colour), opts);
    out += sub.svg + (sc.fg || "");
    var state = BOX[o.box] ? o.box : "neutral", col = BOX[state], b = sub.b;
    /* A person at the till is not a vehicle: no bounding box, no plate chip. */
    if (!sc.person) {
      out += '<rect x="' + f(b[0]) + '" y="' + f(b[1]) + '" width="' + f(b[2] - b[0]) + '" height="' + f(b[3] - b[1]) +
        '" fill="' + col + '" fill-opacity=".07" stroke="' + col + '" stroke-width="' + (o.mini ? 5 : 2.5) + '" rx="4"/>';
    }
    out += R(0, 0, 640, 360, "url(#" + id + ")");
    if (!o.mini) {
      var label = sc.person ? "" : (o.plateText || "");
      if (label) {
        var cy = b[1] - 30 < 50 ? b[1] + 6 : b[1] - 30;
        out += chip(b[0], cy, label, col, BOX_INK[state], 13);
      }
      out += camLabels(o);
    }
    return out + "</svg>";
  }

  V.scenes = scenes;
  V.frame = frame;
  V.photoFor = photoFor;
})(window.VER);
