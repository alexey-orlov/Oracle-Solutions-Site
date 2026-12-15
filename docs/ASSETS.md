# ASSETS.md — step frames, industry images, group tiles, headshot, customer logos

What the E2 stepper, the E2 industry tabs and the home page's case cards, the home
page's product-group tiles and its two photographic panels, the E5 contact card and
the named success stories render, where each file came from, what was done to it, and
what the licensing position is.

This file is **not served** — the site root is `site/`. It is the operator record
that `site/assets/img/manifest-edits.json` deliberately does not carry, under the
same ship gate as `heroes.json` (PROVENANCE §8 / §11.1): nothing served from the
public root may name an internal deck, a customer, or an internal path.

Manifest: `site/assets/img/manifest-edits.json`
Build scripts (scratch, rerunnable): `industries.py`, `manifest.py`, `grade.py`
in the assets working folder. The step frames are no longer made by
`steps_shots.py` / `steps_illus.py` (the SVG illustrations were retired in
round 20): their recipe is §1 below, and the mock sources and the capture tool
are committed in `tools/step-mocks/`.

---

## 1. Step frames — `assets/img/steps/`

**Round 20** (Alex: *"screenshots are too small cuts as for their current size (ideally, screenshots be fullscreen; they should not look like skeletons and should not be overloaded with details / too hard to read … stay close to the interactive walkthrough as much as possible"*) made every frame the product's whole screen. **Round 21** (Alex, 2026-09-29: *"I don't like these blue highlights and callouts. Just have screenshots without those callouts. Maybe make sure the layout element is selected or highlighted natively (only if needed, not all screens need that), so that user can easily navigate the screenshot. This applies universally."*) took the ring and the zoom inset off, on every product and at every width. Every product ships **four** steps, and every step **one file**:

| File | What it is | Where it shows |
|---|---|---|
| `<slug>-<n>.jpg` | **The whole screen**, 1744 × 1090 (16:10), JPEG q82, nothing drawn on it | the How it works frame, 800 × 500 at 1440 in the main column; a phone card at the column's width; the full-size view on click |

`overview.steps[n-1].shot` in `content.js` names the file (`full`) and carries the `alt` (what the screen shows, about 12 words). How the page draws them is `VISUAL-GRAMMAR.md` §2.2. Ten products, 40 frames. The zooms (`<slug>-<n>-zoom.jpg`) and the `region` and `anchor` that placed them were deleted in round 21, as were the crops and the 16 SVG illustrations of rounds 1–19 (1.7).

### 1.1 Leading the eye, natively and only where needed

Nothing is drawn over a frame: no ring, no inset, no arrow, no dimming or blur. **Where the step's element would be hard to find at 800 px, the screen itself singles it out, as the product would**: the row selected (the walkthrough's own selected style), its panel or drawer open, its tab active, its card in the product's focus style, or the part scrolled into the middle of the screen. Most screens need nothing, because they are a modal in front, a processing screen or a screen wholly about the step; round 21's review kept 30 of the 36 frames as they were. A frame never repeats another step's screen: without their rings, Workforce's steps 3 and 4 had become one picture, and step 3 was recaptured. Detail is read in the full-size view the frame opens, not in the frame.

### 1.2 The capture recipe

1. **Open the screen** at **1280 × 800 CSS px, DPR 2**, headless: a walkthrough at `site/demo/<slug>/index.html?tour=off&ui=clean&state=<state>` (1.3), or a mock page (1.4). **Where a walkthrough clips or overlaps at 1280, capture it at 1440 × 900, DPR 2**: Large docs, whose review PDF overlaps the page footer at 1280. No toast, no tour bubble, no cursor, no scrollbar, and nothing half-loaded — unless the step *is* a processing state, and then it shows its stages clearly mid-way, some ticked and one running.
2. **Reach the state, then lead the eye natively where it is needed** (1.1): click the real control, add the walkthrough's own selected or focus class through an `eval` step, or scroll the element into view. Never draw anything.
3. **Shoot the full viewport** and write it: resampled to 1744 px wide, then JPEG q82 → `assets/img/steps/<slug>-<n>.jpg`. On this Mac: `sips --resampleWidth 1744`, then `sips -s format jpeg -s formatOptions 82`, one call each.
4. **Record the step** in `content.js`: `shot.full` and `shot.alt`, what the screen now shows.
5. **Check before shipping**, reading every final JPG: one complete, settled screen that looks like a real product, not a wireframe; the step's element easy to find at 800 px wide; no two steps on one screen; **no uncleared figure and no real name** (1.5).

The capture tool is `tools/step-mocks/cap.mjs` (Node 22, no dependencies; its header lists the step types). **`tools/step-captures/<slug>.json`** holds the steps of every frame round 21 recaptured, one file per product (Large docs, Workforce optimization, Cross-system ERP Q&A, Fleet route optimization, Repair-or-replace decisions), and since §72 Project history insights' four frames and its poster, since §74.1 the AI Data Platform accelerator's five and since §75 Vehicle exception review's four and its poster and since §76 Application management agents' four and its poster, each opening on an absolute `goto`; change the port in its URLs to the server's. The frames round 21 kept were made with the round-20 step files (`tools/capture-*-frames.json`, `tools/step-mocks/<slug>/cap-*.json`), whose zoom and region steps are now unused.

### 1.3 The walkthrough products — which state each step shows

Eleven products have a walkthrough, and their frames are its own screens on its synthetic data (1.6); nine are in the table, Plan vs actual investigation's four are described in PROVENANCE §65 and the AI Data Platform accelerator's five in §74.1. The state is the screen the walkthrough is in (its `state=` name where it has one); the last column says where the eye lands and, where a step needed it, what the screen itself shows selected. **Recaptured in round 21** marks the six frames that changed.

| Product | Step | State | Where the eye lands |
|---|---|---|---|
| Large docs processing and review (**1440 × 900**) | 1 | upload, frozen mid-extract: two stages ticked, one running, two pending | the processing card in front |
| | 2 | `review`, *Routine cleaning* open | the one open group, its rows with their p.7 cite chips (the viewer stays on the cover: opening p.7 would add step 3's highlight) |
| | 3 | `review`, *Volume discounts*, the flagged row | the row's details open: the validator, its suggested fix and the page-9 highlight |
| | 4 | `review` after *Approve all*, the viewer moved back to page 7, the rate card (**recaptured in round 21**: step 3's page-9 highlight had stayed on the old screen and was its strongest mark) | every group's green *Approved* chip, the document *Approved* |
| Workforce optimization | 1 | the Run modal, the planning file chosen | the modal in front |
| | 2 | the solver, frozen as the GPU-solve stage starts | the solver dialog in front |
| | 3 | `final` with `focus=vacation`, zone details closed, scrolled to the map row (**recaptured in round 21**: without their rings, steps 3 and 4 were one screen) | *What the solver changed* beside the zone map, the vacation card in the product's focus style |
| | 4 | `final` (plan v2) | the *What improved · plan v2 vs today* band under the toolbar |
| Cross-system ERP Q&A | 1 | Ask Oracle, 0.9 s into the run | the question and the order agent's block in its running fill |
| | 2 | `analysed`, Data Studio's Live Feed | the Live Feed nav item active; the page is the sources |
| | 3 | `analysed`, Decisions › Recommendations | the Recommendations tab: the six tiles and the ranked actions |
| | 4 | `final` with `q=1`, the answer pane scrolled to the causes (**recaptured in round 21**: the old screen showed step 3's tiles again, one action at its foot) | *Why the lines are late* and all four proposed actions, each *Assigned as a task* |
| Fleet route optimization | 1 | `replayed` | the replay log and its *Replay checked* tiles |
| | 2 | `changes`, scrolled so the tabs sit under the header (**recaptured in round 21**) | the *Changes* tab active: five change cards, each with its rule and effect |
| | 3 | `solved`, the map | the before → after tiles over the re-planned map |
| | 4 | `final`, same scroll (**recaptured in round 21**) | the *Send to Field Service* tab active: the import table, its charging stops tinted by the app |
| Repair-or-replace decisions | 1 | `reviewed`, scrolled to the case panel | RR-24811 selected in both lists; its photograph with the measured chip |
| | 2 | `ran`, one case opened | RR-24814 selected; its panel: the reading, the market's rule, the call |
| | 3 | `flagged`, RR-24826 open, scrolled to its review block (**recaptured in round 21**: the old frame showed the repeat-visits tile, not the confirm-or-overrule step, and its £ and $ unit costs) | RR-24826 selected (*Needs review*); its cited rule, the call, two amber flags, and *Overrule: replace* · *Confirm the call*. Its photograph is cut at the top: the panel is 990 px tall |
| | 4 | `handoff` | the Handoff tab: the booking import, sent and held |
| Account insights | 1 | `running`: the morning check frozen with three stages ticked and *Match to your accounts* running | the running check |
| | 2 | `ran`, scrolled to the first story | the story fanning out to its four reads |
| | 3 | `brief`, Meridian Grocers' move open | the Meridian Grocers row selected, its move panel open |
| | 4 | `decided`, scrolled to the first story | Alder Foods selected; *Approved*, and one read *Rejected* with its reason |
| Project history insights | 1 | `history-confirmed` | the three past projects with their linked bars, the records that link to nothing, and the confirmation in the pinned bar |
| | 2 | `plan`, the draft's lines opened | the estimator's question over the draft as the app read it, line by line |
| | 3 | `evidence`: the formwork finding open | the finding's two rates over *Comparable work*: two past frames counted, a third set aside |
| | 4 | `review`, three findings and two checks rated, scrolled so three whole checks sit above the pinned bar | the rating beside each finding, the checks before pricing under them |
| Vehicle exception review | 1 | `overview`: one ordinary visit followed from the entrance to the exit, its arrival at the entrance selected | the followed car boxed at the entrance with its plate read, and the cameras along its path |
| | 2 | `matched` | the visit's record: the shop till's camera at payment, the pump session and its litres, the till payment matched to it |
| | 3 | `queue`, scrolled to the list | the week's exceptions after the run, by kind, each with its plate, place and amount, the ones that wait for a person marked |
| | 4 | `review`: the held plate, its exit frame selected | the visit's frames beside the payment re-check, and the outcomes to choose from |
| Application management agents | 1 | `queue`, the numbers band folded (`band=min`), as in all four | the morning's queue with the stuck request selected and its question in the box, beside the connected apps and who approves what |
| | 2 | `answer` | the cause stated first with a source tag on each claim, the evidence by source and two similar past tickets |
| | 3 | `drafts`: the build tasks' change open | the drafted changes, each with its reason and test case, beside the build tasks for the cause, one waiting for the product owner's answer |
| | 4 | `approval`: the merge before it approved, in the seat of the engineer who decides retries | the retry awaiting that engineer: what it does, whether it can be undone, its approver and its log entry |

- **Workforce's settings screen is not a step.** Its only frame shows plan v1's uncleared *+4.8%* behind the drawer, so *Set the rules* is folded into step 1's text. Step 4's band prints *+4.5%* jobs per technician, the figure PROVENANCE §41.11 lists for clearance (START-HERE §9).
- **Repair-or-replace's two-market rules screen is not a step.** It is 1,210 px wide, too wide to read at the frame's size, so step 2 shows one case judged against its market's rule.

### 1.4 The HTML mocks — the two products with no walkthrough

Case evidence collection and Business metrics Q&A have no walkthrough under `site/demo/`, so their frames are captured from **one static HTML page per step**, 1280 × 800, self-contained, system fonts, no external request. The sources are committed at **`tools/step-mocks/`**, outside `site/`, so nothing there ships; its `README.md` says how to regenerate a frame. Two shells, in the walkthroughs' own two visual languages:

- **Shell A** (`shell-a.css`, the Large docs and Workforce look): a dark sidebar with the product's mark, three nav rows and a user at its foot, a white top bar with a breadcrumb and a *Synthetic data* chip, a light ground, white cards with a hairline, pill chips in blue, green, amber, red and grey, a blue primary button. **Case evidence collection** (and, until their walkthroughs replaced their mocks, Plan vs actual investigation, §65, and Project history insights, §72); the Account insights walkthrough is built in the same shell.
- **Shell B** (`shell-b.css`, the Cross-system ERP Q&A look): a dark workspace bar with the workspace name and platform tabs, an *Ask* bar card, results on a light grey ground, Shell A's cards and chips; its red is an identity mark only, never a button. **Business metrics Q&A.**

**Synthetic names only.** Two invented users per shell — Robin Hale and Nadia Brandt in Shell A (named in its header comment), Elena Marsh and Tomas Reyes in Shell B, so the two can never be confused — and invented companies; no customer, real company or person, ever. Each step's screen:

| Product | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Case evidence collection | the case list: a complaint on day 3 of its 56-day clock, four sources connected | the timeline being assembled: twelve dated events from four systems | the case file: a cited summary, one citation opened to its billing row, the draft response | the review: amend, approve or flag, and a five-entry audit log |
| Business metrics Q&A | the Ask bar with a revenue question and three connected sources, no data moved | the net revenue definition, version 3, signed off by group FP&A | the answer as a table and a chart, two columns masked for this role | the audit entry: who asked, the sources read, the query, 4 s |

The figures in a mock are the mock's own synthetic records, never an Overview metric. **When a product gets its own walkthrough, its frames are re-captured from the walkthrough and its folder in `tools/step-mocks/` is deleted**, as Account insights' was on 2026-09-29 (§49) and Project history insights' on 2026-12-09 (§72).

### 1.5 Never in a frame

- An uncleared figure: Large docs' Documents screen (*96.4% benchmark accuracy*); Workforce's settings drawer and its `v1-dashboard` (*+4.8%*); a £ unit cost beside a glazing example, which narrows the anonymized label to one company (PROVENANCE §41.2). Repair-or-replace's step 3 showed its walkthrough's £ and $ unit costs and its *Modelled on industry figures* line until round 21 recaptured it on the review screen, where neither is in frame.
- A screen that is not settled or cannot be read at the frame's size: Fleet mid-solve, which looks half-loaded; Workforce's compare view, whose map labels come out at about 6 px.
- Large docs' export table, clipped in its pane at any capture width.
- A real customer, company or person name, in a walkthrough or a mock.

### 1.6 The walkthroughs' synthetic data, and their posters

A walkthrough frame shows the whole screen, so everything on it must be synthetic.

**The posters** are the stills in the product hero's frame (`videoPoster`, VISUAL-GRAMMAR §1): since §55 they show over the recording where `links.json` holds one (Large docs, Workforce) and over the walkthrough where it does not (Account insights, Cross-system ERP Q&A, Fleet, Repair-or-replace, Plan vs actual investigation, Project history insights, the AI Data Platform accelerator, Vehicle exception review, Application management agents), and the checker requires one for every product whose frame renders. Each is a 1600 × 900 JPEG under 300 KB, captured from the walkthrough on its synthetic data and distinct from the product's step frames. None is taken from a recording: the recordings run on the delivered product, and Workforce's shows the customer's own zones and technician IDs.

**Large docs processing and review.** The walkthrough (`site/demo/large-document-extraction/`, 2026-09-15, generalised on 2026-09-16 to two document types, schema-specific columns per group and four validator kinds, PROVENANCE §16.4) keeps the product's layout and data model — upload → documents → split-view review with a citation on every value, confidence and business-rule validators → rate-card export — on a **synthetic** supplier agreement (`MSA-2026-014`, "Meridian Facility Services Ltd", invented sites NGC / RDC, invented rates and clauses), so its frames carry no customer, no real counterparty and no real figure. That is the standard any future product screenshot has to meet before it ships.

**Poster.** `assets/img/posters/large-document-extraction.jpg`, 1600 × 900, captured with `tools/capture-demo-frames.mjs` (`MODE=frames DPR=2`, `?tour=off&ui=clean`): the full review screen with the first group open and no details panel, set as `videoPoster`. It is a distinct capture from every step frame, as VISUAL-GRAMMAR §1 requires, and shows over the recording since §55.

**Workforce optimization.** The walkthrough (`site/demo/workforce-optimization/`, 2026-09-16, PROVENANCE §19) keeps the product's flow and information model — run optimization (region · period · XLSX) → schematic map with zone and technician details → current-vs-optimized compare → weekly schedule in zone and technician view with before/after KPIs → accept / reject / comment → re-optimize with feedback → export in the field-service import format — on a **fictional metro** ("Harborview": twelve invented districts HV-01…HV-12 with invented postcodes, eighteen synthetic technician ids T-1041…T-1058, no names), so its frames carry no customer geography, no real zone-naming convention, no real resource id and no figure outside the band the site already carries (4.54 → 4.75 jobs per technician per day, *+4.5%*, on plan v2). That closes the rejection recorded below. `tools/capture-wfo-tour.json` drives its whole guided tour by real clicks and is the tour's regression test (it reports console exceptions).

**Poster.** `assets/img/posters/workforce-optimization.jpg`: a 1600 × 900 crop of the 1600 × 1000 `state=final` dashboard (`tools/capture-demo-frames.mjs` in `MODE=script` with `tools/capture-wfo-frames.json`, `DPR=2`), taken from y = 66 rather than from the very top: dropping the topbar buys the whole schedule header, so the poster carries the KPI band, the map with every zone, the "What the solver changed" list and the Weekly schedule header, with no details panel and the toast hidden. JPEG q82 (q86 put it at 314 KB, over the 300 KB ceiling).

**What was rejected.**

- **The four workforce-optimization PoC captures.** They were shipped once and
  have been withdrawn. Between them they printed the engagement's real
  geography (ten Dutch municipalities and an airport, on a labelled service-zone
  map), the customer's zone-naming convention (`NL_north_west_…`), the zone
  count, and ten ten-digit technician resource ids — while the page beside them
  calls the engagement "a global home-appliance manufacturer" and `PROVENANCE`
  §4 records the deliberate decision to withhold the country names because the
  geography narrows that label to roughly one company. Two of them additionally
  printed per-technician uplift ("77% → 87% capacity", "4.98 → 6.47 jobs/day",
  "60% → 100%", "4.2 → 7.6") six to eighteen times the median figure the product
  is cleared to claim, under a disclaimer calling the results modeled
  simulations. Blurring is not enough: the map, the ids and the figures are the
  content. The product shipped four designed illustrations instead until the
  captures could be regenerated against synthetic data — a fictional metro,
  invented zone names, synthetic ids, and deltas inside the cleared band.
  **Done 2026-09-16:** the four frames are captures of the walkthrough on
  exactly that data (block above); the illustrations are gone from disk.
- **The Account Insights reviewer console.** Every frame of it fans real
  published news to named real companies — the account, the news source, the
  cross-account effects and the opportunity chips are all real company names,
  several of them SoftServe customers. Blurring them leaves an empty page.
- **The Intelligent Document Extraction service-packages deck** contains no
  product UI — its 40 images are slide exports, and those carry a customer name
  in the case study.

**Cross-system ERP Q&A.** The walkthrough (`site/demo/cross-system-erp-qa/`, 2026-09-16, rebuilt twice on 2026-09-17, PROVENANCE §22) has no delivered product behind it, so the "real product" its screens are faithful to is the **platform** — Oracle Autonomous AI Lakehouse (Data Studio) and Oracle AI Data Platform (Agent Hub), replicated from Oracle's own product videos and doc figures, plus a small Redwood app for the decisions. The world is synthetic throughout: a fictional multi-entity group, invented customer names (Halden Tooling Group, Kestrel Components, Bramley Logistics …), invented ids on each system's real key shapes (JDE `F4211 · SDDOCO 6421007`, Fusion `DOO_FULFILL_LINES_ALL · FULFILL_LINE_ID 300000048210650`, NetSuite `transactionLine`), invented values, and a band that carries **no** time-to-answer, cost, saving or delivery-time figure — every money figure on screen is the AI's own estimate on invented order lines, labelled as such. No customer mark, no Oracle logo file, no currency symbol beyond the USD prefix the product itself prints. `tools/capture-erpqa-tour.json` drives its whole guided tour by real clicks and is the tour's regression test (`LOGS: none` is the gate); the walkthrough's own capture history is PROVENANCE §22.

**Poster.** `assets/img/posters/cross-system-erp-qa.jpg`, 1600 × 900: a 1180 × 664 CSS-px crop at `DPR=2` (offset (233, 341), resampled from 2360 × 1328, q86, 244 KB) of the analysis view at `state=final` in Dana's own role, from a 1440 × 1100 run of `tools/capture-demo-frames.mjs` with `tools/capture-erpqa-frames.json` — the six tiles after her override (134 lines, USD 3.77 M, eight tier-A accounts), the "Why the lines are late" chart with its four causes, and the four recommended actions with their owners, values and the line that says each one is a task and nothing is written back to an ERP. The window is chosen so both boxes of `.an-cols` are whole. It is wired as `videoPoster` and shows over the walkthrough since §55.

**Fleet route optimization** and **Repair-or-replace decisions.** Their walkthroughs (`site/demo/fleet-route-optimization/`, PROVENANCE §39; `site/demo/repair-or-replace-decisions/`) were built by their own sessions on synthetic data: Fleet's replayed days, vans and engineers; Repair-or-replace's cases (RR-24811 …) and example rule sets. Fleet's poster, `assets/img/posters/fleet-route-optimization.jpg`, was captured from its walkthrough at 2.5× and cropped to 1600 × 900 (§39). Repair-or-replace's, `assets/img/posters/repair-or-replace-decisions.jpg` (§55): its walkthrough at `?tour=off&ui=clean&state=reviewed`, a 1280 × 720 window at 2× in headless Chrome (`--screenshot`), resized to 1600 × 900 with Lanczos, JPEG q84, 172 KB: the four connected systems, *This week's queue* with the six reading steps done, the *Before → after, same cases* band (needless replacements 3.0 % → 2.4 %, repeat visits, avoidable recalibrations) and the first calls behind it.

**Account insights.** The walkthrough (`site/demo/account-insights/`, 2026-09-29, §49) keeps the delivered prototype's flow and information model — the account list, the stories kept after noise and duplicates, the agent run, a review screen per move with scores, cited sources and approve / reject — and replaces its content wholesale. The world is an unnamed logistics and supply-chain services provider with a book of 24 invented accounts (Alder Foods, Baltic Packaging, Meridian Grocers …, ids `ACC-003`…`ACC-046`), two invented account managers (Robin Hale, Nadia Brandt), 12 generic service lines, five invented stories (`SIG-0929-014` …) and invented places (Lindmark, North Quay, Port Selden), so its frames carry none of the prototype's real account names, real news items, the customer's service lines or its data sources (the rejected reviewer console, below). Every figure on screen is computed from those records. **Poster** (§55): `assets/img/posters/account-insights.jpg`, the walkthrough at `?tour=off&ui=clean&state=decided`, a 1280 × 720 window at 2× in headless Chrome (`--screenshot`), resized to 1600 × 900 with Lanczos, JPEG q84, 166 KB: *This morning* with its five sources and the *This morning by hand → with Account insights* band (6 → 12 next moves, 31 days → 2 h 20 min to a reviewed brief, 10 h → 36 min researching), over the first story and its brief.

**Project history insights.** The walkthrough (`site/demo/project-history-insights/`, 2026-12-09, §72) has no delivered interface behind it: its flow is the engagement's kickoff plan and its look the engine's own, NVIDIA's AI-Q research assistant as its published screenshots show it, near-black with NVIDIA green, the only dark walkthrough on the site. The world is an unnamed contractor's estimator pricing the concrete frame of the invented *Alder Wharf* (a draft bid of 18 lines, in euros) against three invented past projects (*Cedar Quay, Building B*, *Harlow Yard*, *Linden Park offices*), an invented subcontractor (*Northgate Structures*) and Shell A's two invented users (Robin Hale, Nadia Brandt). Every figure on screen is computed from those records. **Poster** (§72): `assets/img/posters/project-history-insights.jpg`, the walkthrough at `?tour=off&ui=clean&state=answer`, 1280 × 720 at DPR 2, resampled to 1600 × 900, JPEG q84, 195 KB: the question and its lookups at the left; at the right the band (the draft value the records put in question, time to research a work package, checks rated useful, findings supported by records) over the amber notes and the first finding with its two source records. The steps are in `tools/step-captures/project-history-insights.json`.

**Vehicle exception review.** The walkthrough (`site/demo/vehicle-exception-review/`, 2026-12-10, PROVENANCE §75.1) keeps the flow, words and information model of the operator console it is built from (the site view with its cameras, each visit's events, the alert queue, the review screen with the frames, the payment re-check and the outcomes, History, Settings) and replaces its content wholesale: none of the console's provider logo, plates or currency is in it. Its station photographs, cleared by Dmytro Dudchenko on 2026-12-14, show in the car cases at the pumps, made anonymous: plates redrawn by the page, faces blurred, the source country's marks taken out (PROVENANCE §80, built by `tools/vehicle-photos/build.py`). The world is an invented site, *Fernholt services* (Site 02), with eight cameras over fuel pumps, truck lanes, chargers and a car wash, the truck, charger, wash and motorbike cases drawn; its pilot week 3 of 3,214 visits; thirteen invented exceptions (`VX-0409` … `VX-0421`) on plates of an invented `ABC 123` pattern, the amounts in euros. Every figure on screen is computed from those records. **Poster** (§75.1, recaptured in §80): `assets/img/posters/vehicle-exception-review.jpg`, the walkthrough at `?tour=off&ui=clean&state=decided`, 1280 × 720 at DPR 2, resampled to 1600 × 900, JPEG q84, 256 KB: the *Pilot week 3: same visits, two ways* band once the held plate is decided (revenue written off €537.10 → €42.50, charges lost in disputes, staff time per incident, unpaid visits caught first, and the technical checks), over the top of *Exceptions to review*. The steps are in `tools/step-captures/vehicle-exception-review.json`.

**Application management agents.** The walkthrough (`site/demo/application-management-agents/`, 2026-12-10, PROVENANCE §76.1) keeps the one screen of the concept app it is built from (the connected apps and the guardrails at the left, the conversation with the run's steps, the answer and its evidence, a panel for a change's details and the audit log) and replaces its content wholesale. The world is an invented car-subscription company's apps team (*Brindle Drive*) with four invented people (Robin Hale, Nadia Brandt, Elena Marsh, Tomas Reyes), three invented tickets (#2391, #2398, #2400) and invented requests, runs and customer records, so its frames carry none of the source customer's names, scenarios or systems. Every figure on screen is computed from those records. **Poster** (§76.1): `assets/img/posters/application-management-agents.jpg`, the walkthrough at `?tour=off&ui=clean&state=done`, 1280 × 720 at DPR 2, resampled to 1600 × 900, JPEG q78 (q80 came to just over 300 KB), 296 KB: the band after the owners' decisions (time to resolve an incident 72 h → 19 h, subscriptions waiting to be billed $1,567 → $649 a month, turnaround from request to release 28 days → ≈ 19 days) over the decided changes. The steps are in `tools/step-captures/application-management-agents.json`.

### 1.7 Superseded in round 20

- **Every step frame of rounds 1–19.** Large docs and Workforce optimization shipped 640 × 400 CSS-px crops of 1600 × 1000 captures (Workforce's step 4 from a 1184 px window), Cross-system ERP Q&A five crops each sized to its own viewport (896, 676, 868 and 880 px), and Fleet 1600 × 1000 crops at 2.5×. The round-20 captures replace every one at the same file names.
- **The zooms, their ring and their inset (round 21).** Round 20 gave every frame a `<slug>-<n>-zoom.jpg` of the step's region, set in a blue-outlined inset over a blue ring, with `shot.region` and `shot.anchor` to place them and a legibility rule (the inset at ≥ 0.92 of the capture's scale) to size them. Alex took them off (*"I don't like these blue highlights and callouts"*): the 36 zoom files, the two fields, `tools/step-frames.mjs` (which made and placed them) and the two `frames-preview` pages (which previewed the inset) are deleted, and the checker fails the fields by name.
- **The 16 designed SVG illustrations** of Account insights, Case evidence collection, Plan vs actual investigation and Business metrics Q&A (drawn to a 1600 viewBox, 44–56 px labels, one blue eyebrow a frame) are deleted from disk; the HTML mocks (1.4) replace them. They were wireframes with placeholder words (*OPPORTUNITY*), the kind of frame Alex's *"they should not look like skeletons"* retired.
- **Cropping with `sips`.** No step frame is cropped. For a poster re-crop, the corrected note stands: `--cropOffset` takes **Y then X** and is the crop's **top-left origin** (verified 2026-09-17: `sips -c 800 1280 --cropOffset 300 472 frame-1.png` yields the window whose top-left is (472, 300)).

---

## 2. Industry images — `assets/img/industries/`

One file per industry key that a Use cases tab or a case study uses (VISUAL-GRAMMAR
§5), sixteen today, 1200 × 750 JPEG, q86, ≤ 180 KB. `defense-security`, which only
the catalog's Industry filter uses, has none yet; the first tab or case study to
use it needs one. Each renders on the product pages' Use cases tab and, since
round 11, as the 16:9 photo band of the home page's case cards: the card derives the
file from its `industry` — `manufacturing`, `travel-transport`, `logistics` and
`construction` today — under a bottom-up veil that carries the descriptor and area in
white, and the checker checks each of those four files on disk.

| Key | Source | Register |
|---|---|---|
| `manufacturing` | IP Customer Stories deck, `image83.jpeg` (tight crop, different framing from the `plan-vs-actual-investigation` hero) | photo |
| `logistics` | IP Customer Stories, `image91.jpeg` | photo |
| `utilities` | IP Customer Stories, `image89.jpeg` | photo |
| `healthcare` | IP Customer Stories, `image96.png` (cropped below the head) | photo |
| `travel-transport` | IP Customer Stories, `image90.jpeg` | photo |
| `public-sector` | IP Customer Stories, `image87.jpeg` | photo |
| `professional-services` | IP Customer Stories, `image84.jpeg` | photo |
| `retail` | AIDP Factory V2, `image83.png` | photo |
| `life-sciences` | AIDP Factory V2, `image88.png` | photo |
| `financial-services` | IP Customer Stories, `image25.png` | abstract render |
| `insurance` | IP Customer Stories, `image56.png` | abstract render |
| `telecom` | IP Customer Stories, `image37.png` | abstract render |
| `energy` | IP Customer Stories, `image46.png` | abstract render |
| `automotive` | IP Customer Stories, `image65.png` | abstract render |
| `construction` | IP Customer Stories, `image63.png` | abstract render |
| `cross-industry` | AIDP Factory V2, `image2.png` | abstract render |

**Treatment.** The hero recipe (`heroes-work/process3.py`), unchanged in
substance: focal crop to 8:5 → Lanczos with unsharp when upscaling > 1.2× →
shadow-targeted denoise on the photographs → a solved levels curve landing the
median in the 45–63 band with p99 ≥ 204 → off-teal chroma collapsed onto luma →
teal cast → desaturate → fine grain. Per-image `teal`, `sat` and chroma-pull
knobs trim the spread; the values are in `industries.py`.

**Why six keys are abstract.** The harvest holds no photograph of an insurance,
banking, telecom, energy, automotive or construction scene — the only genuinely
photographic pool in the whole corpus is eleven frames in one deck. Rather than
mix photographs with synthetic line art, the six fall back to metallic renders
from the same decks, graded identically, so the strip reads as one system.

**People.** No face is identifiable in any shipped industry image: every person
is a silhouette, seen from behind, blurred, or cropped below the head. No logo,
no shopfront name and no legible screen text survives in any crop.

### The home page's two ways in: the careers site's pictures (§62)

Since 2026-09-29 the home page draws S2's two tiles from files of their own,
set in `overviewAlt.offer` (Alex: *"Find smth better resolution while matching the
content as much as possible here: https://career.softserveinc.com/en-us/about-us"*):

| Tile | File | Source | Focal |
|---|---|---|---|
| Products | `heroes/offer-products.jpg` | softserveinc.com's *SoftServe Content Creator Solution* card on its AI services page (`/en-us/services/artificial-intelligence`), from the site's asset store (`softserve-content-creator-solution.jpg`, the JPEG variant): crossing ribbons of ridged glass and chrome, silver-blue with a touch of warm light. Alex's pick, replacing the careers page's *Data & Analytics* tile the same evening (*"don't like agents photo"*) | `50% 50%` |
| Services | `heroes/offer-services.jpg` | the careers page's *Research & Development* focus tile, `app-images/about-us/focus3.webp`: three engineers working together over hardware in a clear case, in cool blue light | `50% 30%` (the faces clear of the fade) |

Both originals are 800 × 452, the largest their sites serve. Each was upscaled 4× with
Real-ESRGAN (`realesrgan-x4plus`, the build §60 used), which keeps the render's fine
ridges crisp where a Lanczos resize blurred and stair-stepped them. Saved as JPEG q80–84
progressive: the products render at **2000 × 1130** (443 KB; its ridges weigh more than
a photograph), the services photograph at **2400 × 1356** (240 KB). A tile draws its
picture at 2 : 1 and at most 612 CSS px wide on a desktop, so a 2× screen gets 3.3 and
3.9 file pixels per screen pixel; the heading starts at 88–93 % of the picture's height,
where the fade is near black (the brightest pixel under the products heading is 0.23
grey, about 11 : 1 to the white heading). The hero shows the careers page's *AI & ML*
tile (`focus0`), so no picture repeats on the page; **the products render shares its
chrome-ribbon look with the Bespoke band's**, a different softserveinc.com render further
down the page (START-HERE §9). Licence: SoftServe's own web imagery, likely stock, as
§60's.

### Two hero photographs behind the two ways in, before §62 (round 11)

The archive theme still draws these; the home page replaces both at render. No new file: S2's two panels reuse two graded hero photographs from
`assets/img/heroes/` (SoftServe deck imagery; grade and sources in PROVENANCE §11.1),
each under its own focal point in `overview.twoWays.panels[].image` — the hero entry
in `heroes.json` keeps its own.

| Panel | File | Focal on the panel | Focal in `heroes.json` |
|---|---|---|---|
| Products | `heroes/overview.jpg` — the home hero's photograph until round 5 and again in §47–§59 (the home hero is `heroes/home-team.jpg` since §60: the careers site's `about-us/focus0.webp`, 800 × 452, upscaled 4× with Real-ESRGAN x4plus and saved at 2400 × 1352), unreferenced from then until this round | **`35% 45%`** — keeps the bright oval at the panel's right edge, out from under the body copy at every two-column width (lowest body contrast 4.88:1) | `50% 45%` |
| Practice | `heroes/services.jpg` — the Services hero until that page left the site in round 18; this panel is its one use now | `50% 50%` | `50% 50%` |

Both render decoratively (`alt=""`); `image.alt` carries the `heroes.json` wording
for the record.

---

## 2b. Product-group tiles — `assets/img/groups/` (round 17, 2026-09-25)

One line drawing per product group, for the six tiles on the home page's S3
(`facets.categories[].image`; `VISUAL-GRAMMAR.md` §9). Each shows **the group's own
job as its typical flow**, on the tile's flat brand fill, in the style of
softserveinc.com's Our Offers tiles: one thin black line, oversized and cropped by the
tile's top and left edges, that gathers into one filled spark at the moment of value.
They replace round 9's screenshots and placeholders, which round 16 had set as a
window on a chrome photograph (Alex, round 17: *"I don't like current mix of
screenshots with backgrounds"*; PROVENANCE §37).

| File | Fill | What it draws | Bytes |
|---|---|---|---|
| `knowledge-analytics.svg` | blue 75 | two rings, the governed estate; the question runs in along the outer one, the answer sparks, and its trace lands on the inner one (the source) | 587 |
| `deep-research.svg` | orange 75 | three systems as verticals; one reading line threads them, goes past the last to the outside, turns, and brings the answer back to spark between the first two | 948 |
| `documents.svg` | blue 50 | a long page read pass by pass (a serpentine inside its edges); the values leave through the page's edge, where the line sparks | 623 |
| `transactions.svg` | neutral 400 | a step carried up through the system in three stages to the system's edge, where it sparks and leaves: the approval gate | 719 |
| `forecasting-optimization.svg` | blue 75 | three constraints come in at once from the left and resolve at the spark into one plan line, which rises off the top | 799 |
| `video-image.svg` | orange 75 | a camera's field of view from the top-left corner; the spark on its upper edge flags the one object in view | 727 |

Rows are in `facets.categories` order.

**The family, which the checker enforces** (`checkGroupDrawing`): `viewBox="0 0 400
220"` (the tile's drawing box, 55 % of the tile's width), no width or height, one ink
`#1a1a1a`, every line `stroke-width="1.75"` with `vector-effect="non-scaling-stroke"`
(so the line is 1.75 px at every tile width, 288 to 404 px), round caps and joins,
exactly one `data-spark` path, filled and never stroked, and no text, picture, gradient,
filter, opacity, dash or marker; under 8 KB. By the design spec, not the checker: at
most five elements, strokes at least 14 units apart except at the spark, nothing past
x 376 or y 200 (the right and bottom edges are air), mass in the left three quarters.

**The spark** is Fable's construction (round 17 design answer, D3): a hub and three
tips — the back and forward tips 60 units from the hub, and the thorn, 60 to 90 — with
each side a cubic from tip to tip whose controls sit **0.68** of the way from their tips
to the hub. Fable's canonical weight was 0.82; measured beside the reference at tile
scale, its thorn read lighter than the brand's, and 0.68 matches it. A tip that lies on
the line sits on a straight run (or on the circle itself, at chord 60), so the arms never
peel off the line; in deep research the forward tip is free, because the line ends at the
hub. Five drawings use the Y form, the arms 120° apart; the video drawing uses the T, a
straight run through the hub with its back-side controls pushed 4 units off the line.

**How they were made.** The reference graphic is `offer-card-placeholder.svg`, the
same placeholder on every Offers tile across 16 softserveinc.com service pages checked
on 2026-09-25: the brand has no per-offer drawings, so these six are its line and spark
applied to a subject. Fable wrote the six compositions in canvas coordinates; three
Opus drawers produced first versions of four of them and then stalled, and the session
finished all six as one program, so the family shares one spark construction, one
weight and one crop. **That program is `tools/draw-groups.js`**, and it is the way to
change a drawing: edit its composition there and run `node tools/draw-groups.js`, which
rewrites all six (`--sheet` also writes the 3 × 2 grid on the real fills at 400, 343 and
300 px to `.work/group-sheets/`, square, for `qlmanage -t -s <side>`). Hand-editing one
SVG drifts it from the family. Each was checked on its fill at those three widths.

**A seventh drawing, `ask.svg` (round 18), is not a group's.** It sits in the band of
the catalog's last tile, *Looking for another solution?* (`productsPage.askTile.image`),
where a product tile carries its photograph, on the same Lviv blue 75 as the first group
tile. It was added after Alex found the tile's first cut, a title and two lines on a flat
fill, *"too empty"* beside a product tile. Three lanes, the products, run in from the edge
and stop short; a fourth line, the reader's own workflow, runs under them, rises past
their ends on its own route and sparks. The same program draws it (`D["ask"]`), the
checker holds it to the family's rules, and since the tile shows the box cropped to a
product band's 16:7, everything sits above y 170.

## 2c. The Bespoke band's picture — `assets/img/bands/` (round 18; replaced 2026-09-29)

Two crops of one render for the home page's *Bespoke services* band
(`overview.bespoke.image`): **parallel chrome ribbons in one long wave on a dark grey
ground, softserveinc.com's own *Agentic AI* home-page banner.** Alex asked for a
picture of *"parallelism and infinity"*, like the *Moore’s Law of LLMs* tile on
softserveinc.com's AI services page (PROVENANCE §57). That tile's file is 800 × 412 at
most; this banner is the same family of renders at band size. Downloaded on
2026-09-29 from SoftServe's CDN, which serves it as WebP; each crop had the 32 px
carrying the source's corner cuts taken off its left edge, was mirrored so the wave
runs in from the band's left, and was saved as JPEG quality 82 with `sips`:

| File | Source | Size |
|---|---|---|
| `bespoke-wide.jpg` | `assets.softserveinc.com/images/assets/agentic-ai-banner-home-image.jpg/…` (3400 × 900) | 3368 × 900, 279 KB — from 1025 px, a box on the band's left half at full height, `object-position: 55% 50%`, fading out before the copy |
| `bespoke-tall.jpg` | the same banner's tablet crop, `agentic-ai-banner-tablet.jpg` (1376 × 1412) | 1344 × 1412, 150 KB — up to 1024 px, its own row between the head and the points (12 : 5, 16 : 10 from 768 down), `50% 100%`, the wave along its foot |

It keeps the full 900 px of height, since the band is 691–709 px tall on a laptop:
a 2× screen still upscales it about 1.6×, which smooth metal on a gradient holds.
SoftServe's render on a SoftServe property, like the photograph it replaced (the
*Confidence earned* banner, three people at a laptop by tall windows) and the fonts;
it has not been through the heroes' grade. The band's ground is the render's own
dark (`#131516` to `#23272a`, sampled from it), so the image guard dropping either
file leaves the same colour. Swap both files together, keeping the wave on the left,
if Alex would rather the band not repeat the corporate site's picture.

## 2d. The catalog's hero — `assets/img/heroes/products.jpg` (2026-09-29, §54)

The photograph behind *Products* and its lead (`productsPage.image`), the page's head
styled after softserveinc.com's About Us hero, on that hero's own photograph: a team
at a laptop in a dark room, one of them lit orange by a low sun. Alex asked for
*"sufficient resolution and brightness"* and for no background the `#/alt` hero
shares, then approved the download (PROVENANCE §54, where the first cut on the oval
of light is recorded).

| File | Source | Size |
|---|---|---|
| `products.jpg` | `assets.softserveinc.com/images/assets/about-us-hero-image.png` (3840 × 1268), resized with `sips` | 2880 × 951, JPEG quality 72, 141 KB |

SoftServe's photograph on a SoftServe property, like the Bespoke band's; it has not
been through the heroes' grade. The hero draws it in a frame a quarter wider and 50 px
taller than itself, so it shows the dark side, the man in the cap, the lit wall and
the laptop, and never the man in white or the woman at the window
(`VISUAL-GRAMMAR.md` §1.4). The checker wants it on disk, at least 2400 px wide, and
no other picture on the site by path or bytes.

---

## 3. Headshots — `assets/img/people/`

Five ship: Karsten's since 2026-09-14 (§3.1), since round 13 the three product
leads named on the product Contacts cards (§3.2), and since 2026-12-10 the AI Data
Platform accelerator's lead (§3.3).

### 3.1 `karsten-tramborg.jpg`

Ships. 480 × 480 JPEG, progressive, q85, 33 KB. `shared.contact.photo` points at
`assets/img/people/karsten-tramborg.jpg` and the contact card renders the
portrait instead of the "KT" initials avatar.

**Source.** **SoftServe AIDP Factory V2** (presentation templates),
`ppt/media/image76.jpeg`, 460 × 460. It was located by **position, not by face**:
on the "Oracle AI DP Team at a Glance" slide each person's picture sits at a
fixed offset to the left of their name box (pic `x` = name `x` − ≈ 567 000 EMU,
one row down), and the picture carrying that offset from the text run "Karsten
Tramborg" is `rId7` → `image76.jpeg`. That heuristic alone was **not** enough to
ship — the site prints the name, the title and a working mailto beside the
picture on every Contacts tab, so a neighbouring tile would publish a colleague's
face under Karsten's name. **Alex confirmed the identity on 2026-09-14**; that
confirmation, not the offset, is what clears it.

**Treatment.** `-auto-orient` → Lanczos to 480 × 480 with a centre `^`/extent
square crop → light unsharp (`0x0.8+0.6+0.02`) → +4 contrast → strip → progressive
JPEG q85. Deliberately **not** teal-graded: a portrait in a contact card should
read as a portrait, not as part of the hero system.

**Title.** The pack one-pagers print his contact block as

> Karsten Tramborg · Alliances & Partnerships Director, SoftServe

in both the Workforce Optimization sales one-pager and the Intelligent Document
Extraction sales one-pager, and the AIDP Factory deck labels the same person
"NVIDIA Partner Director". **The site prints neither: since 2026-09-23 it prints
"Oracle Partnership Director, SoftServe"** (Alex, round 10), which is the title
`shared.contact.title` carries. The one-pagers keep *Alliances & Partnerships
Director* — they are the pack's own contact block and are not reissued for this —
so the two surfaces differ on purpose; the site still must not print two titles for
one person. Neither one-pager contains a picture element, so the headshot had to
come from the team slide.

The email on the site is the shared alias `oracle@softserveinc.com` as
instructed. The one-pagers print his personal address; it must not ship.

### 3.2 `vlad-butenko.jpg`, `dmytro-dudchenko.jpg`, `oleksii-orlov.jpg` (round 13)

Ship. 240 × 240 JPEG, progressive, q85, 9–12 KB each: the card draws them in a
72 px circle, so 240 covers 3× density, and the sources are only 300 px.

**Source.** Alex, 2026-09-23: *"You can find photos for all of us in my Outlook
locally."* Outlook for Mac keeps the company-directory photos it has shown in
`~/Library/Group Containers/UBF8T346G9.Office/Outlook/Outlook 15 Profiles/Main
Profile/Files/S0/3/Photos/`, about 400 PNGs, mostly 300 × 300. The files are named
by an internal object id, and nothing on disk maps an id to a person. **Identity
came from Teams' web cache**, which stores the same directory photos under URLs
carrying the person's display name
(`…/profilepicturev2/8:orgid:<id>?displayname=Vladyslav%20Butenko&size=HR196x196`).
Each Teams copy (196 px) was then matched to its larger Outlook copy by normalized
cross-correlation on a 24 px grey thumbnail: **0.9997–0.9998 for all three**, with
the runner-up ≤ 0.84. Every "Oleksii Orlov" match was checked against the signed-in
account's own id, because the directory holds namesakes. Outlook files, by person:
`{…242C-0F0000000000}…` (Vlad), `{…1E2C-0F0000000000}…` (Dmytro),
`{…2C2C-0F0000000000}…` (Alex). The Teams display name for Vlad is *Vladyslav
Butenko*; the site prints *Vlad Butenko*, Alex's words.

**Treatment.** Karsten's (§3.1) apart from size: `-auto-orient` → crop → Lanczos to
240 × 240 → unsharp `0x0.8+0.6+0.02` → `-brightness-contrast 0x4` → strip →
progressive JPEG q85. The crops bring each head to about the size of Karsten's in
the circle: Dmytro's full frame; Vlad's 260 px from `+20+8`; Alex's 200 px from
`+50+13`, because his source is a head-and-shoulders shot at a third of the frame
and would otherwise sit at half the size of the others.

**Identity.** Matched by the directory's own name key, not by position or by face,
which is a stronger footing than §3.1's team-slide offset. Alex still sees all three
faces on the Contacts tabs; if one is wrong, blank that person's `photo` and the
card falls back to initials.

### 3.3 `pawel-domal.jpg` (2026-12-10)

Ships. 240 × 240 JPEG, progressive, q85, 12 KB, on Pawel Domal's card on the AI
Data Platform accelerator's Contacts tab (`people["pawel-domal"].photo`,
PROVENANCE §74.2).

**Source.** Alex, 2026-12-10, asked whether it could come from Outlook. It came by
§3.2's route: Teams' web cache holds his directory photo under
`displayname=Pawel%20Domal` (one directory id across all 16 entries), and its
196 px copy matched the Outlook file `{…2D2C-0F0000000000}…` (300 × 300) at 0.9998
among the 651 photos there, with the runner-up at 0.77. The Microsoft 365 connector
returns no profile photos, so the two caches are the route.

**Treatment.** §3.2's, with the PNG flattened on white first
(`-background white -alpha remove`) and a 224 px crop from `+26+2`, which brings his
head to about the size of Karsten's beside it on the card.

**Identity.** By the directory's name key, as §3.2. If the face is wrong, blank
`photo` and the card shows *PD*.

---

## 4. Customer logos — cleared in `site/assets/img/customers/`, the rest in `docs/asset-candidates/logos/`

| Folder | Holds | Ships |
|---|---|---|
| `site/assets/img/customers/` | the logos of customers cleared to be named: Riyadh Air's since 2026-10-29 | yes, and nothing else may sit there (the checker fails any other file) |
| `docs/asset-candidates/logos/` | the uncleared marks: Bosch's | never: outside `site/`, so no publish or deploy can carry it |

> **Riyadh Air, cleared on 2026-10-29.** Alex, in a session: *"We can name now that that
> customer is RiyahdAir - use their real image logo so that it nicely loooks and fits +
> name them there."* Its basis is in AO-Personal-OS's call notes: the 2026-09-29
> launch call kept the site free of customer names *except Riyadh Air*, and on the
> 2026-10-29 call with Oracle's Construction & Engineering team Karsten said Riyadh
> Air had given the green light for a public case study. No written permission from
> the airline is filed in this repo. The checker's `CLEARED_CUSTOMERS` (name, logo
> file, product) is the one list of cleared customers, and it confines the name to
> Large docs' case study and its home card (`PROVENANCE.md` §70).
>

> ⛔ **2026-09-17: the candidates folder moved out of the deployable root.** Until then it sat
> at `site/assets/img/logos/`. Nothing referenced it, but whole-tree publishes had
> carried the three files onto the link-shared preview artifact, where anyone could
> download them by path. Version 36 removed them from the artifact (`PROVENANCE.md`
> §25). Outside `site/`, neither a publish nor a deploy can carry them. They stay
> in the repo for the reasons below. `check-grammar.js` fails if
> `site/assets/img/logos/` exists again.
>
> ⛔ **Round 4, 2026-09-16 — nothing in the candidates folder is referenced, and
> no uncleared customer is named anywhere on the site.** Alex withdrew the 2026-09-14
> clearance that named two customers: no uncleared name, logo, alt text, caption,
> data file or shipped doc. Every unnamed case study identifies its customer by an
> **anonymized descriptor** (industry and scale) and an **industry medallion** — a
> circle carrying the industry line icon — where a logo would sit
> (`VISUAL-GRAMMAR.md` §2a.2).
>
> **Bosch's file stays on disk, unreferenced, pending customer approval.** It is
> not deleted, because the approval that would bring it back is a conversation
> with an account team, not a re-derivation: the recolouring recipe below is the
> part that would be expensive to redo. `check-grammar.js` fails the build if any
> path under `assets/img/logos/` reappears in `data/content.js`, and it fails on
> each uncleared customer name as a string, so a mark cannot come back by
> accident — only through a `CLEARED_CUSTOMERS` entry, which is the record that a
> permission arrived.

The files, with their sources and treatment:

| File | Size | What it is | Source |
|---|---|---|---|
| `bosch.png` | 720 × 161, 21 KB | Bosch supergraphic + wordmark, **all-white**, transparent | `WF_draft.pptx` (Monthly AI product overviews / AI Solutions review – Sep), `ppt/media/image7.png` — 960 × 216 transparent PNG of the official brand lockup |
| `site/assets/img/customers/riyadh-air.svg` | 11.3 KB, 1134 × 389 | Riyadh Air roundel + Latin/Arabic wordmark, **all-white**, vector, with `<title>Riyadh Air</title>` | the candidate `riyadh-air.svg` (14.8 KB), from `NEW_09.06 Riyadh Air – Oracle – SoftServe PoC Demo.pptx` (Projects/Oracle/Customers/RiyahdAir), `ppt/media/image15.svg` — the deck's own vector logo, single-fill `#250852`, the airline's purple. Cleaned on 2026-10-29: the `<style>` block, the class, stroke and opacity attributes dropped, one `fill="#ffffff"` on the root, `width`/`height` set so an `<img>` keeps its proportions; geometry untouched. The candidate and its 720 × 247 raster fallback left `docs/asset-candidates/logos/` that day, so this is the one copy |

**Treatment.** Both are reduced to a **single white ink** so they sit on dark
surfaces the way the SoftServe and Oracle marks do, and so no brand colour competes
with the site's accents. Riyadh Air's sits on two dark grounds, the case study's
`#1a1a1a` plate and the home card's veiled photograph; a white ground would need
the brand's purple, `#250852`, as its one fill.

- Bosch: `-trim` → alpha preserved, RGB set to 100 % (white) → Lanczos to 720 px
  wide → PNG32. The source's red wordmark and black supergraphic both become
  white; the anchor symbol's interior counters stay transparent, so the mark reads
  correctly. Black-on-dark would have been invisible, which is why the original
  full-colour file is not what ships.
- Riyadh Air: the single fill class `#250852` (and the stray `#1A1A1A` presentation
  attributes under it) rewritten to `#FFFFFF`, the Office-specific class name and
  `id="AW"` dropped. Geometry untouched — this is the airline's own vector
  artwork, not a trace.

**No Wikimedia fallback was needed.** Both marks came out of SoftServe's own
customer decks, so nothing was fetched from the open web and there is no external
source URL to record.

**Licensing position.** These are third-party registered trademarks reproduced to
identify the customer in a reference story. Riyadh Air's ships on Alex's clearance
of 2026-10-29; Bosch's would ship only on its own. The permission lives with the
account teams, not in this repo. Recolouring to a single white ink is the standard reversed-logo
treatment both brands publish for dark grounds, but it is still a modification —
if either account team supplies an official reversed asset, replace the file
rather than re-deriving it.

**Naming a customer is a four-part change**, as Riyadh Air's was on 2026-10-29: its
`CLEARED_CUSTOMERS` entry in `check-grammar.js`, its logo in
`site/assets/img/customers/`, the `descriptor` and `logo` on its case study and
home card, and the clearance recorded here with a date. On 2026-09-16 the same
parts moved the other way: the names came out of `data/content.js` with the logos,
because the logo was never the only place the customer was identified — the
descriptor, the industry string and the story all named them too.

---

## 5. Licensing and provenance caveats

- Every raster used is from **SoftServe's own decks**; nothing carries a
  watermark or a third-party stock mark.
- The photographic picks are **AI-generated art commissioned inside a SoftServe
  deck**, not licensed stock — garbled micro-glyphs survive on a couple of them.
  Worth one line of confirmation with whoever owns that deck before the site goes
  public. There is no visible external origin to flag.
- The two step screenshots are **SoftServe product UI** — the document-extraction
  reviewer, built by SoftServe on OCI. Both run on a synthetic contract with
  invented station names, not on a customer's records. This was **not** true of
  the four workforce captures that shipped alongside them: those printed the
  engagement's real geography, its zone-naming convention, technician resource
  ids and uncleared uplift figures, and they have been withdrawn (see §1). Check
  a capture frame by frame before trusting a sentence like this one about it.
- **The headshot ships on a human confirmation, not on the offset heuristic that
  found it** (see §3). If that confirmation is ever retracted, pull the file and
  blank `shared.contact.photo` in the same change — the card falls back to its
  initials avatar on its own.
- **The two customer logos are third-party trademarks** (see §4). They were the
  only assets on the site whose right to ship rested on a customer's permission
  rather than on SoftServe owning the file — which is exactly why they are the
  two that came off the site on 2026-09-16. They remain on disk and
  **unreferenced**; nothing renders them, and the build fails if anything starts
  to. Everything else in `assets/img/` is SoftServe's own material.
- Nothing on OneDrive was modified; every extraction was a read-only
  `unzip`/`unzip -p` or `pdftotext`/`pdfimages` against a copy.

## The SS26 brand marks and fonts (2026-09-18)

`site/assets/img/brand/` holds the marks for the current SoftServe brand. All
were derived, not drawn.

| File | How it was made |
|---|---|
| `softserve-wordmark-ink.svg`, `-white.svg` | the wordmark served on softserveinc.com (`assets.softserveinc.com/logos/softserve-logo.svg`, `viewBox 0 0 1010 173`, nine glyph paths, no `fill` attributes so it inherits `currentColor`), re-emitted twice with an explicit `#1A1A1A` and `#FFFFFF` fill because an `<img>` cannot inherit colour. 3,196 bytes each |
| `softserve-logo-white.svg` | **the About tile's logo** since 2026-09-29 (PROVENANCE §53): the brand kit's lockup of spark and wordmark, `assets/img/softserve-logo-white.svg` (`BRAND/logos/`, PROVENANCE §5, `viewBox 0 0 324.12 96.2`), re-emitted with its ten paths and their `#FFFFFF` fill untouched, its viewBox cut to the marks' own box (`20.33 19.75 283.46 56.7`) so the image's edges are the logo's, and the Office export's `<style>` block, classes and ids dropped. 4,445 bytes. Drawn 32 px tall on the black tile; print inverts it |
| `oracle-wordmark-ink.svg` | `assets/img/oracle-wordmark-white.svg` with its single `#FFFFFF` fill (in the file's own `<style>` block) recoloured to `#1A1A1A` |
| `nvidia-wordmark-ink.svg` | `assets/img/nvidia-wordmark.svg` with the `#D9D9D9` masked rect recoloured to `#1A1A1A`; the mark is a masked raster pattern, so only that one fill exists to change |
| `header-divider-ink.svg` | the white divider's path with the stroke set to the brand separator `#BDCBD7` |
| `favicon.svg` | **softserveinc.com's own site icon** since round 18 (Alex: *"same site icon as softserveinc.com"*): its `favicon-web-32x32.svg` from `assets.softserveinc.com/favicon/`, the white SoftServe spark on a black square, read 2026-09-29 and stripped of a no-op clip path. Inlined as a data URI in `index.html`, and the checker holds the two equal. It replaced the white S on a Lviv-blue octagon |

The Oracle and NVIDIA ink marks now appear only in the home hero's stack. The
product pages' Technology tab carried them on its stack rows until round 22 (the
strip names the systems in words), the `#about` band until round 18 (Alex
removed them), and the footer carries none since round 14; its Oracle row, since
round 18, is text links.

**The footer's spark (round 14).** `assets/img/softserve-star-white.svg` (135×154,
from SoftServe's brand kit, `BRAND/logos/`, PROVENANCE §5) is drawn 24 px wide at
the right of the copyright row, where softserveinc.com's own footer puts the same
mark: its `hero-icon.svg` (`viewBox 0 0 104 119`) is the same path at 0.77×,
compared point by point on 2026-09-24. It is a white file on the black block, and
print inverts it. The eight social glyphs are not files: their paths are inlined in
`assets/app.js` (`SOCIAL_GLYPHS`), read from `assets.softserveinc.com/icons/*.svg`.

`site/assets/fonts/` holds the five licensed faces, taken from SoftServe's own
`/_next/static/media/` and renamed: `Azurio-Regular.woff`,
`Azurio-Semibold.woff`, `ReplicaLLWeb-Light.woff2`, `ReplicaLL-Regular.ttf`,
`ReplicaLL-Bold.ttf` (740 KB total). They send no CORS headers at source, so they
cannot be hotlinked — self-hosting is the only route. Alex confirmed on
2026-09-18 that a SoftServe employee building a SoftServe property may use them;
do not copy them into a non-SoftServe project.
