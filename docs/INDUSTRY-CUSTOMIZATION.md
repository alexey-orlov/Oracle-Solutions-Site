# Customization by industry: the business case, and the design so far

**When Alex says "the customization by industry that we designed", he means this page.** It holds his business case as he gave it on 2026-12-11, what the site already has for it, an independent view of how to build it, and the questions still open. Nothing here is decided beyond §2: §1 is Alex's idea in his own terms ("not written in stone"), and §3 and §4 are a proposal he has not yet reviewed.

Rewrite this page to current truth as decisions are made; never append a dated update. The industry list itself is in `docs/INDUSTRIES.md`.

## In short

- **The goal:** a seller or a customer says once which industry they are in, and the site then speaks to that industry: its pages, the files it sends, and later its demos.
- **Built so far (2026-12-11, PROVENANCE §78):** one industry list, every product filed under its industries, and the catalog's Industry filter, whose ticks sit in the page address (`?ind=energy`).
- **Not built, on purpose:** any remembered choice, any control in the header, any page or file that changes with the industry.
- **The proposal:** carry the industry in the link instead of storing it, ask for it in the request form first (so the practice sees which industries ask for which product), and make per-industry pages and files only where a product has a real use case for that industry.

## 1. The business case (Alex, 2026-12-11)

1. **A visitor picks the industry they care about** in the site's top menu. Alex is unsure about also asking with a pop-up before they explore ("maybe not").
2. **The site holds that choice** as its state while the visitor browses.
3. **The catalog's Industry filter can change it:** ticking exactly one industry replaces the choice. Ticking several changes nothing, because it is then unclear which one is the visitor's own.
4. **A solution's page is customized** to the chosen industry.
5. **The form that requests materials gets an Industry field,** filled in with the chosen industry; the visitor can change it at the moment of the request.
6. **The files come in a version made for that industry:** the presentation and the one-pager, and probably the interactive demo and the video where a product has them.

Alex's brief for this round: build only the catalog filter now, with this in mind and without building any of it early.

## 2. What the site already has

| Part | What it is | Where |
|---|---|---|
| One industry list | Sixteen sectors with stable ids, shared with the Physical AI site | `docs/INDUSTRIES.md`; `content.js › shared.industryLabels` |
| Product × industry table | Which product answers which industry, one explicit row per product | `content.js › facets.productIndustries` |
| The Industry filter | Checkboxes in the catalog's rail; several can be ticked | `site/pages/products.js` |
| The industry in the address | `#/products?ind=energy` opens the catalog for one industry; `?ind=energy,utilities` for two | the same file (`readState`, `hashForState`) |
| Best fit first | With an industry ticked, products whose own Use cases tab covers it come first | the same file (`byFit`) |
| Use cases per industry | 44 industry tabs across the twelve solution pages, each with its own problem and solution text (three more tabs read *Every industry*) | `content.js › products[].overview.industryCases` |

**Exactly one ticked industry is the form the visitor's industry will take.** Nothing reads it yet: a product tile's link does not carry it, and no page changes with it.

## 3. An independent view (Claude, 2026-12-11; for Alex to accept, change or drop)

| Alex's idea | Suggested | Why |
|---|---|---|
| The site keeps the chosen industry as a state | **Keep it in the page address** (`?ind=<id>` on every page) and in memory while the visitor browses; never in browser storage | A seller can then send a customer a link that is already tailored, which is how this site is used. The site's rule that nothing stays in a visitor's browser (START-HERE §4) holds, so no consent banner is needed. The Physical AI site already works this way. |
| A picker in the top menu | **An *Industries* menu in the header whose items are links** to the catalog for that industry (`#/products?ind=<id>`), the way the home page's six group tiles link into the catalog | A setting that changes nothing on the page in view is easy to miss. A menu item that opens "the products for Energy" shows what the choice does, and gives every industry an address. |
| A pop-up that asks first | **No pop-up** | Sellers open the site live on a call, and a question in the customer's way costs the first minute. With no storage it would also ask again on every visit. The tailored link and the header menu cover the need. |
| One tick in the catalog replaces the choice; several do not | **Keep exactly this rule.** Add: taking the last tick off shows the whole catalog and leaves the visitor's industry as it was | It is the one rule that keeps "what I am filtering by" and "who I am" from fighting. |
| The solution page is customized | **First, open the page on what it already has:** the Use cases tab opens on the visitor's industry, and the Overview leads with that industry's problem and solution. **Only for a product that has a tab for the industry.** Elsewhere the page stays general | 44 product × industry texts exist and were reviewed. A general page with an industry's name put on it reads as nonsense to that industry (the Physical AI site's lesson, 2026-12-10). |
| The request form gets a pre-filled Industry field | **Build this first, before any tailored file exists,** and pass the industry to the practice's copy of the email | It costs little, and it tells the practice which industries ask for which product. That ranking decides which tailored files are worth making. |
| The deck and one-pager per industry | **Make them with the packaging plugin from a per-industry data file,** never by hand, and only for the product × industry pairs the requests rank first. A request for any other pair gets the general file, and the email says so | 13 products × 16 industries is 208 pairs, 129 of them filed today (65 by name, the rest through the four products built for every industry), and each tailored pair is a deck and a one-pager to keep current. A file per pair made by hand goes stale with the first change to the pack. |
| The demo and the video per industry | **Last, and only for a pair with a named opportunity behind it** | A walkthrough runs on one invented data set and its screenshots; another industry is a new data set, new pictures and a new recording. It is the most expensive file in the kit. |

## 4. A suggested order of work

Each step ships on its own and is useful without the next.

| Step | What ships | What it needs | What it tells us |
|---|---|---|---|
| 0. Done | The list, the table, the catalog filter | — | — |
| 1. Carry the industry | A tile's link keeps `?ind=`; the product page opens its Use cases on that industry's tab; the header shows the industry and offers the *Industries* menu | No new copy. A rule in the router and the header | Whether sellers send tailored links |
| 2. Ask for it | The kit and contact forms carry an Industry field, filled in from the address; the practice's copy of each email names it | One field, one key in the form's message (`industry`), the sender's contract in `mail/README.md` | Which industries ask for which product |
| 3. Pages in the industry's words | For a product with a tab for the industry, the Overview leads with that industry's problem and solution | A content pass per pair, and a reviewer briefed as a practitioner of that industry | Whether tailored pages are opened and requested more |
| 4. Files per industry | Deck and one-pager for the pairs step 2 ranks first; `links.json` holds them per industry and falls back to the general file | A per-industry input to the packaging plugin (work in Oracle-Packaging-Skills) | The cost of one tailored pair |
| 5. Demos and videos | A walkthrough data set per industry, for a named opportunity | The walkthrough's data separated from its screens | — |

## 5. Rules any build must keep

- **No browser storage** (`localStorage`, cookies and the like): the checker fails it. The industry travels in the address.
- **One industry list.** An industry comes from `docs/INDUSTRIES.md` by its id; nothing introduces a second list or a second name.
- **Nothing tailored without content behind it.** A page, a file or a menu item for an industry exists only where the product has a real use case for it; otherwise the visitor gets the general version, named as such.
- **One mechanism per tailored file:** a builder and a per-industry data file, with the general version as the fallback.
- **Every new rule becomes a checker assertion,** as on the rest of the site.

## 6. Open questions for Alex

1. **Does the header menu open the catalog for the industry** (the proposal), or does the site get a page per industry, as the Physical AI site has?
2. **Does the catalog open with the visitor's industry already ticked** when they arrive from another page? The proposal: yes, with the chip over the grid that takes it off.
3. **Is the Industry field in the request form required?** The proposal: optional, with the industries the product is filed under and *Other*.
4. **Who reviews a page written for one industry** before it ships: the product's lead, or a practitioner of that industry?
5. **Which products and industries first**, if step 2's numbers are not waited for?
