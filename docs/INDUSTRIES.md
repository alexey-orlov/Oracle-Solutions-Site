# Industries: one list for the Oracle site and the Physical AI site

Read this before you add, rename or remove an industry on either site, file a product (a solution or an accelerator of the catalog) under an industry, or build anything that depends on a visitor's industry. Rewrite it to current truth when a list changes; never append a dated update.

Current as of 2026-12-14. The decisions behind it, and the source of every filing, are in the site's decision log, `docs/PROVENANCE.md` §78.

## 1. The rule

An **industry** names the kind of company the client is. It is never a use case, a department or a technology.

Two SoftServe mini-sites use this list. They sell to different companies, so each shows its own part of it:

| Site | Its clients | How it groups them | Where its part is stored |
|---|---|---|---|
| **Oracle site** (this repository) | Any company that runs on Oracle | By **sector**: the market the client works in, the way sellers group their accounts. Sixteen sectors. | `site/data/content.js › shared.industryLabels` |
| **Physical AI site** (`~/Documents/GitHub/Physical-AI-Site`, a local folder) | Companies that make physical products, and construction contractors | By **product made**: seven kinds of maker, and construction. | its `site/data/site.js › industries` |

**How the two parts join:**

- **Every maker industry of the Physical AI site is the Oracle site's *Manufacturing*, seen closer.** A product the Physical AI site shows for any of the seven is filed under *Manufacturing* here.
- **Construction is the one industry both sites list,** under one name that the Oracle site shortens (§3) and under each site's own id (§2).
- **No other pair is the same industry, even where the words are close.** *Medical & lab equipment* is the companies that make the scanner; *Healthcare* is the hospital that uses it. *Energy & building equipment* makes the inverter; *Energy* and *Utilities* run the plant and the grid. *Vehicles & aerospace* builds the car or the aircraft; the use cases filed here under *Automotive* and *Travel & transport* are for the businesses that service and operate them.
- **A client can sit in a sector and be a maker too:** a carmaker is in *Automotive*, a maker of medical equipment in *Pharma & life sciences*, and both are *Manufacturing*. For such a client, tick both: the Oracle site's Industry filter accepts several ticks.

## 2. The list

### 2.1 Sectors (the Oracle site)

The id is the key in `shared.industryLabels`, in a product's Use cases tabs (`products[].overview.industryCases[].industry`), in the home page's case cards (`overview.caseStudies[].industry`) and in the product × industry table (`facets.productIndustries`, §4). The last column says which companies the site's own use cases mean by the name.

| id | Name | Who it means here |
|---|---|---|
| `automotive` | Automotive | The automotive market. Today's use cases are for businesses that service vehicles in use (glazing networks, car washes); a company that makes vehicles is also *Manufacturing*. |
| `construction` | Construction & engineering | Contractors that build and maintain buildings, roads and plants, and the firms that service what is in them (lifts, heating, fire systems). |
| `defense-security` | Defense & security | Defense and security organizations, and the contractors that build for them. A contractor that builds ships, aircraft or vehicles is also *Manufacturing*. |
| `energy` | Energy | Companies that produce energy or run its large assets: power plants, pipelines, charging hubs. |
| `financial-services` | Financial services | Banks, lenders and investment firms, and rental and leasing companies. |
| `healthcare` | Healthcare | Hospitals and care providers, and the service organizations that keep their equipment running. |
| `insurance` | Insurance | Insurers: underwriting and claims. |
| `logistics` | Logistics & supply chain | Carriers, freight forwarders, delivery fleets, container depots and distribution centers. |
| `manufacturing` | Manufacturing | Companies that make physical products, from custom equipment to consumer goods. The Physical AI site splits it by product (§2.2). |
| `life-sciences` | Pharma & life sciences | Drug makers and medical-technology companies. A company that makes medical equipment is also *Manufacturing*. |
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

Every id has an icon, `industry-<id>` in `site/assets/app.js`, and every id but `defense-security` has a photograph, `site/assets/img/industries/<id>.jpg`. No Use cases tab or case card uses `defense-security` yet; the first one to use it needs the photograph first (`docs/ASSETS.md` §2 says how the others were made).

### 2.2 Makers (the Physical AI site)

| id | Name (the site's own) | A product shown for it is filed here under |
|---|---|---|
| `medical-lab` | Medical & lab equipment | Manufacturing |
| `robots-drones` | Robots & drones | Manufacturing |
| `industrial-machinery` | Industrial machinery | Manufacturing |
| `vehicles-aerospace` | Vehicles & aerospace | Manufacturing |
| `energy-building` | Energy & building equipment | Manufacturing |
| `business-electronics` | Business electronics & chips | Manufacturing |
| `consumer-electronics` | Consumer electronics & appliances | Manufacturing |
| `construction-engineering` | Construction & building services | Construction & engineering |

Of the Oracle site's sixteen sectors, the Physical AI site offers only Construction, because it shows an industry only when a solution has a real example for it; nothing here requires it to offer more. A sector joins its list on the day that site has an example for it, and the two sites then name it by the rule in §3.

## 3. Names

- **An industry both sites list has one name: the Physical AI site's, which the Oracle site shortens only where it does not fit a tab or a filter row** (Alex, 2026-12-11). Today that is one case, and it is mid-rename. The Physical AI site calls the industry *Construction & building services* since 2026-12-14, at Alex's word of that day, so that the name covers the firms that service what is in buildings as well as contractors (until then: *Construction & engineering services*). By this rule the Oracle site's short form becomes *Construction & building*. The Oracle site still prints *Construction & engineering*, and its checker, `tools/check-grammar.js`, still fails any other name: the rename here (`shared.industryLabels`, the three tabs that print the label, the checker's expected name, §2.1 and §2.2's last column, this paragraph) is one change by §5, for a session opened in this repository.
- **A source that groups industries differently is mapped onto these names; a sector is added only for a column none of them covers, under that column's name.** The one such source so far is the solution-by-industry matrix: a mapping of SoftServe's packaged Oracle solutions to six industries by Inna Abolikhina (SoftServe presales and program management), on the first tab (*Packaged solutions on OCI*, Oracle's cloud) of a page she shared with Alex on 2026-12-11. Its link is in SoftServe SharePoint and is not stored in this repository. Where a column covers two sectors, each cell is filed under whichever of the two its text names, or both:

| The matrix's column | Sectors here |
|---|---|
| Healthcare & research | Healthcare · Pharma & life sciences |
| Government & public services | Public sector |
| Energy & utilities | Energy · Utilities |
| Defense & security | Defense & security (a sector added for this column, under the column's name) |
| FSI | Financial services · Insurance |
| Telco | Telecom & cable |

## 4. Which product answers which industry

`site/data/content.js › facets.productIndustries` is the product × industry table: a row per product slug, and the only thing the catalog's Industry filter reads. Nothing is inferred from a page's words when the site runs.

A row lists every sector in which the product applies, in the same order as the filter. It is built from four sources, and `docs/PROVENANCE.md` §78 traces each cell to its source:

1. the product's own Use cases tabs (the row always covers them; the checker fails a row that leaves one out);
2. the matrix (§3): an industry counts when its cell carries either mark, *named in the solution pack* (the product's own sales materials name it) or *also applies* (the same solution fits an adjacent use case there);
3. the Physical AI site's examples (`matrix/<solution>.json` there): a maker industry files the product under *Manufacturing*, construction under *Construction & engineering*;
4. the page's own words, where a tab or the line under the tabs (`overview.industriesNote`) names another sector.

`["cross-industry"]` files a product under every industry, the industries of its own tabs included, and stands alone. A solution is filed under it exactly when its page has an *Every industry* tab; an accelerator is always filed under it, since its page names no industries.

With an industry ticked, the catalog lists first the products whose own Use cases tab covers it: a visitor who opens one finds their industry on the page.

## 5. Changing the list

**Add a sector to the Oracle site**, in one change to every place that holds the list (the checker fails a change that misses any of the first four):

1. `shared.industryLabels` in `site/data/content.js`: the id and the name.
2. `INDUSTRIES` in `tools/check-grammar.js`: the id.
3. Its icon, `industry-<id>`, in `site/assets/app.js` (`docs/VISUAL-GRAMMAR.md` §5 lists the industry icons, §6 says how one is added).
4. `facets.industries`, the order the filter shows the industries in: the id at its place in the alphabetical order of the names. And at least one product's row in the product × industry table: the checker fails an industry with no product filed under it by name.
5. Its photograph, `site/assets/img/industries/<id>.jpg`, before a tab or a case card uses it.
6. This file, §2.1.

**Rename one:** change the name in `shared.industryLabels` and in every tab that prints it (`industryCases[].label`), then here. Ids never change: saved links (`?ind=`), the product × industry table and the packaging plugin's own list of industries all hold them (the plugin, in the `Oracle-Packaging-Skills` repository, is the tool that writes a product's page from its spec).

**Add or rename an industry on the Physical AI site:** read §1 first. If the Oracle site lists the same industry, name it by §3. If it is a new kind of maker, it is *Manufacturing* here and nothing changes on this site. Then update §2.2.

**Before building anything that follows a visitor's industry** (a remembered choice, pages or files made for one industry), read `docs/INDUSTRY-CUSTOMIZATION.md`.
