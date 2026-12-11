# Industries: one list for the Oracle site and the Physical AI site

Read this before you add, rename or remove an industry on either site, file a product under an industry, or build anything that depends on a visitor's industry. Rewrite it to current truth when a list changes; never append a dated update.

Current as of 2026-12-11 (PROVENANCE §78).

## 1. The rule

An **industry** names the kind of company the client is. It is never a use case, a department or a technology.

SoftServe R&D runs two seller sites, and they sell to different companies, so each shows its own part of one list:

| Site | Its clients | How it groups them | Where its part is stored |
|---|---|---|---|
| **Oracle site** (this repository) | Any company that runs on Oracle | By **sector**: the market the client works in, the way sellers group their accounts. Sixteen sectors. | `site/data/content.js › shared.industryLabels` |
| **Physical AI site** (`~/Documents/GitHub/Physical-AI-Site`, a local folder) | Companies that make physical products, and construction contractors | By **product made**: seven kinds of maker, and construction. | its `site/data/site.js › industries` |

**How the two parts join:**

- **Every maker industry of the Physical AI site is the Oracle site's *Manufacturing*, seen closer.** A product the Physical AI site shows for any of the seven is filed under *Manufacturing* here.
- **Construction is the one industry both sites list, and it has one name** (§3).
- **No other pair is the same industry, even where the words are close.** *Medical & lab equipment* is the companies that make the scanner; *Healthcare* is the hospital that uses it. *Energy & building equipment* makes the inverter; *Energy* and *Utilities* run the plant and the grid. *Vehicles & aerospace* builds the car or the aircraft; *Automotive* and *Travel & transport* are the businesses that sell, repair and operate them.
- **A client can be both a maker and a member of a sector** (a carmaker; a medical-equipment maker whose engineers work in hospitals). On the Oracle site the Industry filter takes several ticks for that reason: tick both.

## 2. The list

### 2.1 Sectors (the Oracle site)

The id is the key in `shared.industryLabels`, in a product's Use cases tabs (`overview.industryCases[].industry`), in a case study and in the catalog's filter table (`facets.productIndustries`). The last column says which companies the site's own use cases mean by the name.

| id | Name | Who it means here |
|---|---|---|
| `automotive` | Automotive | Businesses that service vehicles in use: glazing networks and car washes today. A company that makes vehicles is also *Manufacturing*. |
| `construction` | Construction & engineering | Contractors that build and maintain buildings, roads and plants, and the firms that service what is in them (lifts, heating, fire systems). |
| `defense-security` | Defense & security | Defence and security organizations, and the contractors that build for them (ships, aircraft, vehicles). |
| `energy` | Energy | Companies that produce energy or run its large assets: power plants, pipelines, charging hubs. |
| `financial-services` | Financial services | Banks, lenders and investment firms, and rental and leasing companies. |
| `healthcare` | Healthcare | Hospitals and care providers, and the service organizations that keep their equipment running. |
| `insurance` | Insurance | Insurers: underwriting and claims. |
| `logistics` | Logistics & supply chain | Carriers, freight forwarders, delivery fleets, container depots and distribution centres. |
| `manufacturing` | Manufacturing | Companies that make physical products, from custom equipment to consumer goods. The Physical AI site splits it by product (§2.2). |
| `life-sciences` | Pharma & life sciences | Drug makers and medical-technology companies. |
| `professional-services` | Professional services | Firms that sell their people's time: consulting, engineering, legal and HR services. |
| `public-sector` | Public sector | Government agencies, local government and publicly owned bodies. |
| `retail` | Retail | Retailers and consumer chains, fuel stations included. |
| `telecom` | Telecom & cable | Operators of fixed, mobile and pay-TV networks. |
| `travel-transport` | Travel & transport | Airlines, airports and ground handlers, truck stops, passenger and freight operators. |
| `utilities` | Utilities | The companies that supply homes and businesses with electricity, gas or water, and the networks that carry them. |
| `cross-industry` | Every industry | Not a sector. It marks a product built for every industry, and is never offered as a filter option. |

Two lines people ask about:

- **Energy or Utilities?** A company that supplies homes and businesses, or runs the network that reaches them, is *Utilities*. One that produces energy or runs its large assets is *Energy*. An integrated company is both.
- **Healthcare or Pharma & life sciences?** *Healthcare* treats patients. *Pharma & life sciences* makes the medicines and the medical technology.

Every id has an icon, `industry-<id>` in `site/assets/app.js`, and every id but `defense-security` has a photograph, `site/assets/img/industries/<id>.jpg`. No Use cases tab or case study uses `defense-security` yet; the first one to use it needs the photograph first (`docs/ASSETS.md` §2 says how the others were made).

### 2.2 Makers (the Physical AI site)

| id | Name (the site's own) | On the Oracle site |
|---|---|---|
| `medical-lab` | Medical & lab equipment | Manufacturing |
| `robots-drones` | Robots & drones | Manufacturing |
| `industrial-machinery` | Industrial machinery | Manufacturing |
| `vehicles-aerospace` | Vehicles & aerospace | Manufacturing |
| `energy-building` | Energy & building equipment | Manufacturing |
| `business-electronics` | Business electronics & chips | Manufacturing |
| `consumer-electronics` | Consumer electronics & appliances | Manufacturing |
| `construction-engineering` | Construction & engineering services | Construction & engineering |

The Physical AI site shows an industry only when a solution has a real example for it, so the sixteen sectors are not offered there, and nothing in this file asks for that. A sector joins the Physical AI site's list on the day that site has an example for it, under the name it has here.

## 3. Names

- **One name per industry on both sites.** Where both list the same industry, the Physical AI site's name is the name; the Oracle site shortens it only where it is too long for a tab or a filter row. Today that is one case: *Construction & engineering services* there, *Construction & engineering* here (Alex, 2026-12-11). The checker holds the Oracle site's name.
- **A source that groups industries differently is mapped onto these names, never added beside them.** The practice's solution-by-industry matrix (the first tab, *Packaged solutions on OCI*, of a page Inna Abolikhina shared with Alex on 2026-12-11) has six columns. Each cell is read by its own words where a column covers two sectors:

| The matrix's column | Sectors here |
|---|---|
| Healthcare & research | Healthcare · Pharma & life sciences |
| Government & public services | Public sector |
| Energy & utilities | Energy · Utilities |
| Defense & security | Defense & security (added for it, under its name) |
| FSI | Financial services · Insurance |
| Telco | Telecom & cable |

## 4. Which product answers which industry

`site/data/content.js › facets.productIndustries` is the one table, a row per product slug, and the catalog's Industry filter reads nothing else. Nothing is inferred from a page's words when the site runs.

A row lists every sector a client can be in for the product to apply, in the filter's order. It is built from four sources, each cell traced in PROVENANCE §78:

1. the product's own Use cases tabs (always in the row; the checker fails a row that leaves one out);
2. the practice's matrix, both of its marks (*named in the solution pack* and *also applies*);
3. the Physical AI site's examples (`matrix/<solution>.json` there): a maker industry files the product under *Manufacturing*, construction under *Construction & engineering*;
4. the page's own words, where a tab or the note over the tabs names another sector.

`["cross-industry"]` files a product under every industry and stands alone. A solution takes it only when its page carries an *Every industry* tab; an accelerator always does, since its page lists no industries.

With an industry ticked, the catalog lists first the products whose own Use cases tab covers it: a visitor who opens one finds their industry on the page.

## 5. Changing the list

**Add a sector to the Oracle site**, in one change:

1. `shared.industryLabels` in `site/data/content.js`: the id and the name.
2. `INDUSTRIES` in `tools/check-grammar.js`.
3. Its icon, `industry-<id>`, in `site/assets/app.js` (`VISUAL-GRAMMAR.md` §5 and §6).
4. `facets.industries`, at its place in the alphabetical order of the names, and at least one product's row in `facets.productIndustries`: the checker fails an industry with no product filed under it by name.
5. Its photograph, `site/assets/img/industries/<id>.jpg`, before a tab or a case study uses it.
6. This file, §2.1.

**Rename one:** change the name in `shared.industryLabels` and in every tab that prints it (`industryCases[].label`), then here. Ids never change: they are in saved links (`?ind=`), in the packs' listings and in this table.

**Add or rename an industry on the Physical AI site:** read §1 first. If the Oracle site lists the same industry, use one name (§3). If it is a new kind of maker, it is *Manufacturing* here and nothing changes on this site. Then update §2.2.

**Before building anything that follows a visitor's industry** (a remembered choice, pages or files made for one industry), read `docs/INDUSTRY-CUSTOMIZATION.md`.
