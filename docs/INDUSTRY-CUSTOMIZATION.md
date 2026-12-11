# Customization by industry: the business case, and the design so far

**When Alex says "the customization by industry that we designed", he means this page.** It holds his business case as he gave it on 2026-12-11, what the site already has for it, an independent view of how to build it, and the questions still open. Only §2 (what the site already has) and §5 (rules of Alex's that any build inherits) are settled: §1 is Alex's idea in his own terms ("not written in stone"), and §3, §4 and §6 are a proposal and its open questions, which he has not yet reviewed.

Rewrite this page to current truth as decisions are made; never append a dated update. The industry list itself is in `docs/INDUSTRIES.md`.

## In short

- **The goal:** a seller or a customer says once which industry they are in, and the site then speaks to that industry: its pages, the files it sends, and later its interactive demos.
- **Built so far (2026-12-11; recorded in the site's decision log, `docs/PROVENANCE.md` §78):** one industry list, every product mapped to the industries it applies to, and the catalog's Industry filter, whose ticks sit in the page address (`?ind=energy`).
- **Not built, on purpose:** any remembered choice, any control in the header, any page or file that changes with the industry.
- **The proposal, not yet reviewed by Alex, in order:** carry the industry in the page link instead of storing it, and add an *Industries* menu to the header; then add an Industry field to the sales kit form, so SoftServe's Oracle practice sees which industries ask for which product; only then make pages and files per industry, and only where a product has a real use case for that industry.

## 1. The business case (Alex, 2026-12-11)

1. **A visitor picks the industry they care about** in the site's header. Alex is unsure about also asking with a pop-up before they explore ("maybe not").
2. **The site holds that choice** as its state while the visitor browses.
3. **The catalog's Industry filter can change it:** ticking exactly one industry replaces the choice. Ticking several changes nothing, because it is then unclear which one is the visitor's own.
4. **A product's page is customized** to the chosen industry.
5. **The sales kit form** (the form that requests a product's materials) **gets an Industry field,** filled in with the chosen industry; the visitor can change it at the moment of the request.
6. **The files come in a version made for that industry:** the deck and the one-pager, and probably the interactive demo and the video where a product has them.

Alex's brief for this round: build only the catalog filter now, with this in mind and without building any of it early.

## 2. What the site already has

A product here is a solution or an accelerator of the catalog: twelve solutions and one accelerator today.

| Part | What it is | Where |
|---|---|---|
| One industry list | Sixteen sectors with stable ids; the Physical AI site's eight industries map onto them | `docs/INDUSTRIES.md`; `content.js › shared.industryLabels` |
| The product × industry table | Which product answers which industry, one explicit row per product | `content.js › facets.productIndustries` |
| The Industry filter | Checkboxes in the catalog's filter column; several can be ticked | `site/pages/products.js` |
| The industry in the address | `#/products?ind=energy` opens the catalog for one industry; `?ind=energy,utilities` for two | the same file (`readState`, `hashForState`) |
| Best fit first | With an industry ticked, products whose own Use cases tab covers it come first | the same file (`byFit`) |
| Use cases per industry | 44 industry tabs across the twelve solution pages, each with its own problem and solution text (three more tabs read *Every industry*) | `content.js › products[].overview.industryCases` |

**When exactly one industry is ticked, a later build can treat it as the visitor's industry.** Nothing reads it yet: a product tile's link does not carry it, and no page changes with it.

## 3. An independent view (Claude, 2026-12-11; for Alex to accept, change or drop)

| Alex's idea | Suggested | Why |
|---|---|---|
| The site keeps the chosen industry as a state | **Keep it in the page address** (`?ind=<id>` on every page) and in memory while the visitor browses; never in browser storage | Customers receive the site as a link (`docs/START-HERE.md` §1), so a seller can send one that is already tailored. That needs the site on a host of its own: while it is previewed as a claude.ai page, a link from outside opens the home page (`docs/START-HERE.md` §9, *a public host*), and the industry is carried only once the visitor is inside. The site's rule that nothing stays in a visitor's browser (`docs/START-HERE.md` §4) holds, so no consent banner is needed. The Physical AI site already carries its industry in the address. |
| A picker in the header | **An *Industries* menu in the header whose items are links** to the catalog for that industry (`#/products?ind=<id>`), the way the home page's six tiles for product groups link into the catalog | A setting that changes nothing on the page in view is easy to miss. A menu item that opens "the products for Energy" shows what the choice does, and every industry gets a link of its own. |
| A pop-up that asks first | **No pop-up** | Sellers open the site live on a call (`docs/START-HERE.md` §1), and a question in the customer's way costs the first minute. With no storage it would also ask again on every visit. The tailored link and the header menu cover the need. |
| One tick in the catalog replaces the choice; several do not | **Keep exactly this rule.** Add: taking the last tick off shows the whole catalog and leaves the visitor's industry as it was | It is the one rule that keeps "what I am filtering by" and "who I am" from fighting. |
| The product page is customized | **First, open the page on what it already has:** the Use cases tab opens on the visitor's industry, and the Overview leads with that industry's problem and solution. **Only for a product that has a tab for the industry.** Elsewhere the page stays general | 44 product × industry texts exist and were reviewed. A general page with an industry's name put on it reads as nonsense to that industry, as Alex's review of the Physical AI site found on 2026-12-10. |
| The sales kit form gets a pre-filled Industry field | **Build this before any tailored file exists,** and name the industry in the copy of each request that reaches the practice | It costs little, and it tells the practice which industries ask for which product. That ranking decides which tailored files are worth making. |
| The deck and one-pager per industry | **Make them with the packaging plugin** (the tool in the `Oracle-Packaging-Skills` repository that builds each product's deck and one-pager from its spec) **from a data file per industry,** never by hand, and only for the product × industry pairs the requests rank first. A request for any other pair gets the general file, and the email says so | 13 products × 16 industries is 208 pairs. 129 are filed today: 65 by name (37 from the tabs of the nine solutions filed by name, 28 from the other sources in `docs/INDUSTRIES.md` §4) and 64 through the four products built for every industry (the accelerator and three solutions, whose seven named tabs fall inside the 64). Each tailored pair is a deck and a one-pager to keep current, and a file made by hand goes stale with the first change to the product's spec. |
| The interactive demo and the video per industry | **Last, and only for a pair with a named opportunity behind it** | An interactive demo runs on one invented data set and its screenshots; another industry is a new data set, new pictures and a new recording. It is the most expensive file in the kit. |

## 4. A suggested order of work

Each step ships on its own and is useful without the next.

| Step | What ships | What it needs | What it tells us |
|---|---|---|---|
| 0. Done | The list, the product × industry table, the catalog filter | — | — |
| 1. Carry the industry | A product tile's link keeps `?ind=`; the product page opens its Use cases on that industry's tab; the header shows the industry and offers the *Industries* menu | No new text: a change to the code that opens each page, and to the header. While the site is previewed as a claude.ai page this works for a visitor moving inside the site, but a link sent from outside opens the home page, because that page drops the address inside the site (`docs/START-HERE.md` §9, *a public host*). A tailored link works once the site has a host of its own | Whether sellers send tailored links |
| 2. Ask for it | The sales kit form and the *Talk to us* form carry an Industry field, filled in from the address; the practice's copy of each request names it | One field and one key (`industry`) in the message a form posts, with its rule added to `mail/README.md`, the spec of the service that sends the site's emails | Which industries ask for which product |
| 3. Pages in the industry's words | For a product with a tab for the industry, the Overview leads with that industry's problem and solution | A content pass per pair, and a reviewer briefed as a practitioner of that industry | Whether tailored pages are opened and requested more |
| 4. Files per industry | Deck and one-pager for the pairs step 2 ranks first; `links.json`, the one file that stores each product's file links, holds them per industry and falls back to the general file | A per-industry input to the packaging plugin (work in the `Oracle-Packaging-Skills` repository) | The cost of one tailored pair |
| 5. Interactive demos and videos | An interactive demo's data set per industry, for a named opportunity | The demo's data separated from its screens | — |

## 5. Rules any build keeps

- **No browser storage** (`localStorage`, cookies and the like): the site's rule since 2026-10-27 (`docs/START-HERE.md` §4), which the site's checker, `tools/check-grammar.js`, enforces: a visitor's industry can be carried only in the address or in memory.
- **One set of industries.** Every industry anywhere on the site is an id from `docs/INDUSTRIES.md`, under its name there (Alex, 2026-12-11: no two overlapping taxonomies).
- **Nothing tailored without content behind it.** A page or a file for an industry exists only where the product has a real use case for it; otherwise the visitor gets the general version, named as such (Alex's rule for the Physical AI site, 2026-12-10).
- **One mechanism per tailored file:** a builder and a data file per industry, with the general version as the fallback (Alex's rule for tailored deliverables, 2026-11-24).
- **Every new rule becomes a checker assertion,** as on the rest of the site.

## 6. Open questions for Alex

1. **Does the header menu open the catalog for the industry** (the proposal), or does the site get a page per industry, as the Physical AI site has?
2. **Does the catalog open with the visitor's industry already ticked** when they arrive from another page? The proposal: yes, shown above the product list as a label with a cross that takes it off.
3. **Is the Industry field in the sales kit form required?** The proposal: optional, a drop-down of the industries the product is filed under plus *Other*.
4. **Who reviews a page written for one industry** before it ships: the product's lead, or a practitioner of that industry?
5. **Which products and industries first**, if step 2's numbers are not waited for?
