window.SITE_CONTENT = {
  site: {
    name: "Oracle AI & Data Solutions",
    owner: "SoftServe",
    title: "Oracle AI & Data Solutions — SoftServe",
    metaDescription: "AI agents that read your contracts, plan your field workforce and answer questions across your ERP. Built on Oracle by SoftServe, measured on your data first.",
    headerLockup: {
      wordmark: window.brandAsset("ssMark", "assets/img/softserve-wordmark-white.svg"),
      wordmarkAlt: "SoftServe",
      divider: window.brandAsset("headerDivider", "assets/img/header-divider-white.svg"),
      productName: "Oracle AI & Data Solutions"
    },
    /* Round 18 (Alex): the Services page is gone; "Services" lands on the home
       page's Packaged services screen, and the header's ask on its contact. */
    nav: [
      { label: "Products", route: "#/products" },
      { label: "Services", route: "#/#how-we-deliver" }
    ],
    navCta: { label: "Talk to us", route: "#/#request-a-demo" },
    primaryCta: { label: "Talk to us", route: "#/#request-a-demo" },
    footer: {
      legalLinks: [
        { label: "Privacy Notice", url: "https://www.softserveinc.com/en-us/privacy" },
        { label: "Terms and Conditions", url: "https://www.softserveinc.com/en-us/terms-and-conditions" }
      ],
      siteLink: { label: "SoftServe website", url: "https://www.softserveinc.com/en-us" },
      /* Round 18 (Alex): links to Oracle's own pages, a second row set like the
         first. The three platforms the practice builds on, in the site's
         canonical order and under their full Oracle names, then Oracle's home
         page, named as the first row names SoftServe's. Checked 2026-09-29:
         each URL is the page Oracle itself calls canonical. */
      oracleLabel: "Oracle",
      oracleLinks: [
        { label: "Oracle Autonomous AI Lakehouse", url: "https://www.oracle.com/autonomous-database/autonomous-ai-lakehouse/" },
        { label: "Oracle AI Data Platform", url: "https://www.oracle.com/ai-data-platform/" },
        { label: "Oracle Cloud Infrastructure", url: "https://www.oracle.com/cloud/" },
        { label: "Oracle website", url: "https://www.oracle.com/" }
      ],
      socialLabel: "SoftServe on social media",
      social: [
        { label: "LinkedIn", url: "https://www.linkedin.com/company/softserve/" },
        { label: "YouTube", url: "https://www.youtube.com/user/SoftServeInc" },
        { label: "Facebook", url: "https://www.facebook.com/SoftServeCompany" },
        { label: "Instagram", url: "https://www.instagram.com/softserve_people/" },
        { label: "TikTok", url: "https://www.tiktok.com/@softserve_people" },
        { label: "X", url: "https://x.com/SoftServeInc" },
        { label: "SoundCloud", url: "https://soundcloud.com/softserve-podcasts" },
        { label: "Bluesky", url: "https://bsky.app/profile/softserveinc.com" }
      ],
      copyright: "© Copyright {year} SoftServe Inc."
    }
  },

  disclaimers: {
    kpiTile: "KPIs measured before/after on proof-of-value data; figures are illustrative, not contractual.",
    kpiTileTargets: "Targets from the proof of value; figures are illustrative, not contractual.",
    lakehousePricing: "Price indicative, confirmed in scoping; Oracle partner funding programs may reduce the net cost.",
    accountInsightsEvaluation: "The engine is a non-deterministic reasoning system, so a dedicated evaluation plan (correctness and confidence calibration) is part of the work.",
    publicPricingFootnote: "Figures are illustrative and confirmed in scoping.",
    modeledResults: "Figures are forecast from simulations against a historical baseline, not measured in production.",
  },

  shared: {
    preFlightGate: {
      title: "Before the clock starts",
      body: "Sponsor named, two to three success metrics signed, source access approved in writing. The gate is what protects the fixed price."
    },
    engageLink: { label: "How we deliver, from proof of value to scale →", route: "#/#how-we-deliver" },
    productTabs: [
      { id: "overview", label: "Overview" },
      { id: "use-cases", label: "Use cases" },
      { id: "technology", label: "Technology" },
      { id: "delivery", label: "Delivery", legacyIds: ["jumpstart", "pov"] },
      { id: "contacts", label: "Contacts", legacyIds: ["demo", "sellers"] }
    ],
    /* Round 22 (Alex, 2026-09-29): the Technology tab's widget names the
       Oracle products in play, "same names and icons … across all products,
       as this should feel like a widget". One registry, so a system is
       spelled and drawn one way everywhere; a product lists the ids it uses
       and gives each its own two-to-four-word role (`technology.oracle`).
       Platforms first, then the Oracle applications a product reads from or
       writes to. */
    oracleProducts: {
      title: "Oracle products",
      groups: { platform: "Platform", connected: "Sources & destinations" },
      items: {
        "oci": { name: "Oracle Cloud Infrastructure", group: "platform", icon: "platform-oci-nvidia" },
        "ai-data-platform": { name: "Oracle AI Data Platform", group: "platform", icon: "platform-oracle-ai-data-platform" },
        "ai-lakehouse": { name: "Oracle Autonomous AI Lakehouse", group: "platform", icon: "platform-oracle-ai-lakehouse" },
        "ai-database": { name: "Oracle Autonomous AI Database", group: "platform", icon: "oracle-database" },
        "fusion-field-service": { name: "Oracle Fusion Field Service", group: "connected", icon: "oracle-field-service" },
        "cx": { name: "Oracle Customer Experience (CX)", group: "connected", icon: "oracle-cx" },
        "fusion-erp": { name: "Oracle Fusion Cloud ERP", group: "connected", icon: "platform-oracle-ai-fusion" },
        "oracle-ai-database": { name: "Oracle AI Database", group: "platform", icon: "oracle-database" },
        "primavera-p6": { name: "Oracle Primavera P6 Enterprise Project Portfolio Management", group: "connected", icon: "industry-construction" },
        "aconex": { name: "Oracle Aconex", group: "connected", icon: "pattern-documents" },
        "primavera-unifier": { name: "Oracle Primavera Unifier", group: "connected", icon: "pattern-documents" },
        /* application-management-agents:BEGIN registry (PROVENANCE §76) — the
           gateway the agents reach the apps through, and the four apps they
           read and change, named as the packaging catalog names them. */
        "integration": { name: "Oracle Integration", group: "platform", icon: "oracle-integration" },
        "b2c-service": { name: "Oracle B2C Service", group: "connected", icon: "oracle-cx" },
        "cpq": { name: "Oracle Configure, Price, Quote (CPQ)", group: "connected", icon: "oracle-cpq" },
        "intelligent-advisor": { name: "Oracle Intelligent Advisor", group: "connected", icon: "oracle-rules" },
        "fusion-customer-data-management": { name: "Oracle Fusion Customer Data Management", group: "connected", icon: "oracle-customer-data" },
        /* application-management-agents:END registry */
        /* ai-data-platform-accelerator:BEGIN (PROVENANCE §74) — the spec's
           "OCI Generative AI" and "OCI Object Storage", spelled out in full
           as every registry name is. */
        "oci-generative-ai": { name: "Oracle Cloud Infrastructure Generative AI", group: "platform", icon: "oracle-generative-ai" },
        "oci-object-storage": { name: "Oracle Cloud Infrastructure Object Storage", group: "platform", icon: "oracle-object-storage" }
        /* ai-data-platform-accelerator:END */
      }
    },
    /* Round 22 (Alex, 2026-09-29): the Delivery tab is the pack one-pager's
       service-packages table with no price rows. The tiers, and Integration's
       and Scaling's durations, are the site's, the same on every product.
       Since 2026-10-13 (Alex) the proof of value has no site-wide length:
       each product states its own in `delivery.povDuration` ("<n> weeks",
       its first engagement's PoC length × 0.8), and the first tier's
       duration here is the span of those lengths, shown only on a product
       without its own. The scope lines and the rows are each product's
       `delivery`. */
    delivery: {
      caption: "Service packages",
      tiers: [
        { id: "pov", name: "Jumpstart proof of value", size: "S", duration: "4–13 weeks" },
        { id: "integration", name: "Integration", size: "M", duration: "3–5 months" },
        { id: "scaling", name: "Scaling", size: "L", duration: "3–12 months" }
      ],
      durationLabel: "Duration",
      marks: { partial: "partial", included: "included", advanced: "advanced", none: "not included" },
      footnote: "Durations are approximate and confirmed at scoping."
    },
    contact: {
      name: "Karsten Tramborg",
      title: "Oracle Partnership Director, SoftServe",
      email: "oracle@softserveinc.com",
      photo: "assets/img/people/karsten-tramborg.jpg",
      blurb: "Your first call for a fit check, a workshop with your team or the scope of a proof of value."
    },
    people: {
      "vlad-butenko": {
        name: "Vlad Butenko",
        title: "AI Product Manager, SoftServe",
        photo: "assets/img/people/vlad-butenko.jpg"
      },
      "dmytro-dudchenko": {
        name: "Dmytro Dudchenko",
        title: "AI Product Manager, SoftServe",
        photo: "assets/img/people/dmytro-dudchenko.jpg"
      },
      "oleksii-orlov": {
        name: "Oleksii Orlov",
        title: "Distinguished Product Advisor, SoftServe",
        photo: "assets/img/people/oleksii-orlov.jpg"
      },
      /* ai-data-platform-accelerator:BEGIN — his directory photo, from
         Outlook's local cache, identified by Teams' cache (ASSETS §3.3). */
      "pawel-domal": {
        name: "Pawel Domal",
        title: "Associate Cloud Architect, SoftServe",
        photo: "assets/img/people/pawel-domal.jpg"
      }
      /* ai-data-platform-accelerator:END */
    },
    heroAsideTitle: "What you get",
    heroAsideFootLabel: "Proof of value",
    videoCaption: "Watch the demo",
    demoCta: "Interactive demo",
    industryLabels: {
      "manufacturing": "Manufacturing",
      "logistics": "Logistics & supply chain",
      "utilities": "Utilities",
      "telecom": "Telecom & cable",
      "healthcare": "Healthcare",
      "financial-services": "Financial services",
      "insurance": "Insurance",
      "retail": "Retail",
      "energy": "Energy",
      "public-sector": "Public sector",
      "automotive": "Automotive",
      "life-sciences": "Pharma & life sciences",
      "professional-services": "Professional services",
      "construction": "Construction & engineering",
      "travel-transport": "Travel & transport",
      "defense-security": "Defense & security",
      "cross-industry": "Every industry"
    },
    tagFamilies: {
      pattern: {
        tooltip: "What it does",
        icons: {
          "knowledge-analytics": "pattern-knowledge-analytics",
          "deep-research": "pattern-deep-research",
          "documents": "pattern-documents",
          "transactions": "pattern-transactions",
          "forecasting-optimization": "pattern-forecasting-optimization",
          "video-image": "pattern-video-image"
        }
      },
      tech: {
        tooltip: "Runs on",
        icons: {
          "oci-nvidia": "platform-oci-nvidia",
          "oracle-ai-data-platform": "platform-oracle-ai-data-platform",
          "oracle-ai-lakehouse": "platform-oracle-ai-lakehouse",
          "oracle-ai-fusion": "platform-oracle-ai-fusion"
        }
      },
      availability: {
        demo: { label: "Interactive demo", tooltip: "Interactive demo — a guided walkthrough you can click through", icon: "cursor-click" },
        marketplace: { label: "Oracle Marketplace", tooltip: "Available on Oracle Marketplace", icon: "storefront" }
      }
    },
    caseStudyStatus: {
      "measured": {
        chip: "Proven",
        tooltip: "Measured during a completed proof of value, on the customer’s own data."
      },
      "modeled": {
        chip: "Forecast",
        tooltip: "Forecast from simulations run on the customer’s own historical data during a completed proof of value."
      },
      "in-preparation": {
        chip: "Estimated",
        tooltip: "Estimated for an engagement now being prepared, against the way the work is done today."
      }
    },
    /* Round 20: the kind chip on each KPI tile of a product's Overview, in the
       case study's own three words. */
    metricKinds: {
      proven: {
        chip: "Proven",
        tooltip: "Measured end to end during a completed proof of value, on the customer's own data."
      },
      forecast: {
        chip: "Forecast",
        tooltip: "Modeled on the customer's own history; not yet measured in production."
      },
      estimated: {
        chip: "Estimated",
        tooltip: "Set against published industry rates or the way the work is done today; the proof of value measures the real change."
      }
    },
    /* ai-data-platform-accelerator:BEGIN (PROVENANCE §74) — a product's kind.
       A product with no `kind` is a solution: a business application with
       its job group, use cases, case study and service packages. An
       accelerator (`kind: "accelerator"`) builds an Oracle platform in the
       customer's own tenancy: no job group, industries, case study or
       priced tiers (Alex, 2026-12-10: "do not force it into the solution
       canvas"). Its chip stands where a solution's job group chip does; its
       tabs drop Use cases; its Technology tab draws the deployment, and its
       Delivery tab says how SoftServe uses it. */
    productKinds: {
      accelerator: {
        chip: "Accelerator",
        tooltip: "Builds a ready Oracle platform in the customer's own tenancy",
        icon: "kind-accelerator",
        tabs: ["overview", "technology", "delivery", "contacts"],
        /* The tooltip says what stands behind an accelerator's figure, since
           no proof of value runs; a forecast is SoftServe's plan, so its
           chip says Planned. */
        metricKinds: {
          estimated: { tooltip: "SoftServe's estimate, set against building the same by hand." },
          forecast: { chip: "Planned", tooltip: "SoftServe's plan, not a measured result." }
        },
        /* The ask's lead on the kind's Contacts tab (app.js talkSub), and the
           line under its contact card (app.js talkBlurb): no workshop, which
           an accelerator has not; its two uses instead. */
        formSub: "Tell us the account or project you have in mind, and when the team needs the platform.",
        contactBlurb: "Your first call for a live demo or the first environment of a project.",
        /* The hint in the ask's message box (forms.js): the site's asks for
           the volume and today's process, which a platform build has not. */
        messageHint: "The region, and whether the customer's OCI tenancy is ready.",
        labels: {
          /* The Overview's figures measure the setup, not a business number. */
          outcomes: "What changes in the setup",
          deployAria: "How the accelerator builds the platform",
          dataIn: "data in",
          optional: "optional",
          required: "Required",
          optionalPick: "Optional",
          featuresTitle: "What it sets up",
          roadmap: "next version",
          ways: "How SoftServe uses it",
          prerequisites: "The customer provides",
          notIncluded: "Stays with the project"
        },
        kitNext: "Have an account in mind? {link} — SoftServe builds a ready platform in the customer’s own tenancy in under an hour, for a live demo planned within a day."
      }
    },
    /* ai-data-platform-accelerator:END */
    sectionLabels: {
      /* `scope` and its two columns rendered inside More detail, which round
         20 removed; they stay for the Jumpstart tab next round. */
      scope: "Scope",
      scopeIn: "In scope",
      scopeOut: "Out of scope",
      howItWorks: "How it works",
      shotOpen: "Open the screen full size",
      shotPan: "Drag to move around the screen.",
      industryCases: "By industry",
      caseProblem: "The problem",
      caseSolution: "The solution",
      /* Round 20, the Overview: the KPI band's one heading, the two plates'
         eyebrows, the owner line under a tile, the tick of a range chart and
         the words a baseline chart gives a screen reader before its end. */
      outcomes: "What changes in your numbers",
      problemEyebrow: "The problem",
      solutionEyebrow: "The solution",
      metricOwner: "Owner",
      metricToday: "Today",
      metricAfter: "After",
      caseStudy: "Case study",
      contacts: "Contacts"
    }
  },

  overview: {
    hero: {
      eyebrow: "SoftServe × Oracle · Built and delivered together",
      headline: {
        lead: "Enterprise AI agents and workflows.",
        accent: "Built on Oracle.",
        proof: "Proven in weeks."
      },
      lead: "SoftServe’s leading AI practice and fast-track method, combined with the full power of Oracle’s data and cloud platforms, accelerate your time to value.",
      ctas: [
        { label: "Explore the products", route: "#/#products", kind: "primary" },
        { label: "How we deliver", route: "#/#how-we-deliver", kind: "secondary" }
      ],
      stack: {
        ariaLabel: "How it fits together, read from the bottom up: Oracle’s four AI platforms, the SoftServe product groups built on them, and the SoftServe services that prove, integrate and scale them",
        services: {
          label: "SoftServe services",
          items: [
            { name: "Jumpstart proof of value", icon: "spark" },
            { name: "Integration", icon: "network" },
            { name: "Scaling", icon: "scale" },
            { name: "Managed services", icon: "managed" }
          ]
        },
        productsLabel: "SoftServe products",
        platformsLabel: "Oracle platforms"
      },
      stats: [
        { prefix: "from", value: "4 weeks", label: "to a fixed-price proof of value on your own data" },
        { value: "1,000+", label: "experts in AI, data and R&D across SoftServe" },
        { value: "30", label: "Fortune 500 clients in the data and analytics practice" }
      ]
    },

    twoWays: {
      eyebrow: "What we offer",
      title: "A head start that scales.",
      panels: [
        {
          id: "products",
          icon: "cube",
          title: "Enterprise AI agents and workflows",
          body: "Ready-made AI agents and human-AI workflows that embody the know-how of their industry, so adoption starts from a working product, not a blank page. Each one is built to draw on the full power of Oracle’s AI platforms.",
          bullets: [
            "Best-practice workflows and AI pipelines",
            "Accelerators that shorten time to value",
            "The best of Oracle’s AI platforms, built in"
          ],
          image: {
            file: "assets/img/heroes/overview.jpg",
            alt: "A tall oval of light standing open in a dark wall, its reflection running out across still water",
            focal: "35% 45%"
          },
          cta: { label: "See the products", route: "#/#products", direction: "down" }
        },
        {
          id: "practice",
          icon: "users",
          title: "Expert services, from proof to scale",
          body: "With a large, dedicated practice of experts in both AI and Oracle, and a delivery method honed with Fortune 500 customers, we take your first use case into production in your tenancy, then across the business.",
          bullets: [
            "A proof of value from 4 weeks, on your own data",
            "Measurable ROI in focus from day one",
            "One team, all the way to your own AI factory"
          ],
          image: {
            file: "assets/img/heroes/services.jpg",
            alt: "An engineer seen from behind at a wall of code on dark monitors in a low-lit workspace",
            focal: "50% 50%"
          },
          cta: { label: "How we deliver", route: "#/#how-we-deliver", direction: "down" }
        }
      ]
    },

    catalog: {
      eyebrow: "Products",
      title: "Ready-to-use solutions to kick off your AI adoption.",
      cta: { label: "See all products", route: "#/products" }
    },

    delivery: {
      eyebrow: "Packaged services",
      title: "Service delivery that accelerates time to value.",
      anchor: "how-we-deliver",
      steps: [
        { title: "Workshop", body: "With your team, we pin down the use case, set the fastest path to proving value on your real data, and try the products hands-on to see how they fit.", factLabel: "Duration", fact: "Time-boxed" },
        { title: "Jumpstart proof of value", body: "A fixed-scope pilot on your own data and a limited rule set, in a separate environment, with zero integration. Success metrics are signed before the clock starts.", factLabel: "Duration", fact: "From 4 weeks" },
        { title: "Integration", body: "We connect it to your systems, embed it in the workflow and take it live at one location or for one document type, with no manual work left in the loop.", factLabel: "Duration", fact: "From 3 months" },
        { title: "Scaling", body: "Extend across locations and document types, with per-region rules where they differ.", factLabel: "Duration", fact: "From 3 months" },
        { title: "Managed services", body: "If you want it, we keep it running and re-tuned, with periodic accuracy and cost reviews. Or your team runs it, trained and certified by us.", factLabel: "Duration", fact: "For as long as you choose" }
      ],
      why: {
        /* Alex, 2026-09-29: the block "misses the heading next to subheading
           … around the 'AI and Oracle expertise' message". The question is
           the eyebrow; the H2 answers it and leaves the proof to the three
           reasons (AI experts: the agentic pillar; know Oracle: the
           platform pillar). */
        eyebrow: "Why SoftServe on Oracle",
        title: "AI experts who know Oracle.",
        /* Round 17 (Alex: the same line count for each, and icons "more
           aligned with" softserveinc.com): the three bodies sit in one length
           band, 105-120 characters, which wraps each to the same number of
           lines at every width from 320 to 1440; the icons are the brand's
           feature-icon style, bold 64 px outlines with no well. */
        pillars: [
          { icon: "why-platform", title: "Platform depth", body: "Architects who own the reference architecture on every Oracle AI platform, from Autonomous AI Lakehouse to OCI." },
          { icon: "why-agentic", title: "Agentic AI expertise", body: "Agents and workflows tested on real enterprise systems, with evaluation and guardrails built into every engagement." },
          { icon: "why-scope", title: "Fixed-scope delivery", body: "Signed success metrics up front, and every Jumpstart ends with an executive readout and a costed expansion plan." }
        ]
      }
    },

    /* Round 18 (Alex): the second way to buy the practice, under the packaged
       track: a standing team built around the customer's roadmap, the "AI
       factory", on a dark band; since 2026-09-29 its picture is parallel
       ribbons in one long wave (Alex: "parallelism and infinity"), and the
       copy is one column on the right. The four points are his four elements,
       in his order: Oracle experts; decades of enterprise AI and data; proven
       governance with scalable pod-based delivery; AI-enabled teams and
       lifecycle. Each is angled off the Why list above it rather than
       restating it, and the speed is the engineering's, since "time to value"
       already sits three times on the page. */
    bespoke: {
      anchor: "bespoke-services",
      eyebrow: "Bespoke services",
      title: "Your AI factory on Oracle.",
      lead: "A standing team that takes your AI use cases from idea to production, one after another, and grows with your roadmap. For programs bigger than one product.",
      points: [
        { title: "Oracle experts", body: "Our Oracle architects design and scope the solution, and the AI engineers beside them build it and run it." },
        { title: "Enterprise AI and data", body: "Decades of data, cloud and AI for large enterprises, so the groundwork under each use case is work we have done before." },
        { title: "Governed pod-based delivery", body: "Pods sized to each project and re-sized as it grows or shrinks, with senior leads who set the standards across them." },
        { title: "AI-enabled teams", body: "Engineers who code, test and document with AI assistants across the software lifecycle, so releases ship sooner." }
      ],
      cta: { label: "Talk to us", route: "#/#request-a-demo" },
      image: {
        wide: "assets/img/bands/bespoke-wide.jpg",
        tall: "assets/img/bands/bespoke-tall.jpg",
        alt: "Parallel chrome ribbons in one long wave, running in from the left edge on a dark grey ground"
      }
    },

    caseStudiesIntro: {
      eyebrow: "Case studies",
      /* Alex, 2026-09-29: the old pair ("Results on customers’ own data",
         "What each engagement moves …") "speaks only to sellers, not to
         customers". This one reads the same from either seat. */
      title: "What changes, in numbers.",
      body: "The work as it ran before, and the result in a metric the business already tracks."
    },

    caseStudies: [
      {
        id: "workforce-proof",
        descriptor: "A global home-appliance manufacturer",
        area: "Field-service operations across three countries",
        industry: "manufacturing",
        status: "modeled",
        metric: { value: "+4.5% productivity", label: "typical gain in jobs per technician a day over the current plan, simulated on the customer’s own history" },
        line: "Dispatchers built each region’s four-week plan by hand and workloads came out uneven; now they approve one that evens them out.",
        product: { slug: "workforce-optimization", name: "Workforce optimization" }
      },
      {
        id: "extraction-proof",
        /* The one customer cleared to be named (2026-10-29): its logo is the
           card's heading and the name is the logo's alt text (PROVENANCE §70). */
        descriptor: "Riyadh Air",
        logo: "assets/img/customers/riyadh-air.svg",
        area: "Ground-handling contract management",
        industry: "travel-transport",
        status: "measured",
        metric: { value: "5–15 min a contract", label: "a contract's rates extracted and cited for review, against 3–5 days of keying by hand" },
        line: "Rates were keyed in page by page, and a wrong one surfaced only at invoice matching; now reviewers catch it before it reaches the system.",
        product: { slug: "large-document-extraction", name: "Large docs processing and review" }
      },
      {
        id: "account-insights-engagement",
        descriptor: "A global logistics and supply-chain operator",
        area: "Account planning across a global enterprise account base",
        industry: "logistics",
        status: "in-preparation",
        metric: { value: "Same-day insight", label: "from a market event to a qualified opportunity a seller can act on, not at the next quarterly review" },
        line: "Sellers sift market news one account at a time and miss the others an event touches without naming them.",
        product: { slug: "account-insights", name: "Account insights" }
      },
      {
        id: "plan-vs-actual-engagement",
        descriptor: "A major construction and engineering contractor",
        area: "Plan versus actual across a live project's work packages",
        industry: "construction",
        status: "in-preparation",
        metric: { value: "Variances traced", label: "every cost and schedule overrun explained, in hours of expert time rather than weeks" },
        line: "When a project finishes over budget or late, nobody can say reliably which work packages caused it, by how much or why.",
        product: { slug: "plan-vs-actual-investigation", name: "Plan vs actual investigation" }
      },
      {
        id: "project-history-engagement",
        descriptor: "A major construction and engineering contractor",
        area: "Draft bids checked against past projects' records",
        industry: "construction",
        status: "in-preparation",
        metric: { value: "Every draft bid", label: "checked against what past projects recorded, with less research time per question" },
        line: "Estimators price each part of a bid on experience, while what similar work really cost sits in other teams' project files, reached by email and calls.",
        product: { slug: "project-history-insights", name: "Project history insights" }
      }
    ],

    about: {
      eyebrow: "About SoftServe",
      title: "A digital engineering company, at the frontier of agentic AI.",
      body: "SoftServe has spent more than thirty years designing and building data, cloud and AI solutions for enterprise industries, and today operates at the frontier of industrial, physical and agentic AI. Its Oracle team draws on the company’s data and analytics practice and on architects and engineers dedicated to the Oracle AI stack.",
      stats: [
        { value: "20K+", label: "customer projects" },
        { value: "10K", label: "employees" },
        { value: "17", label: "countries" },
        { value: "54", label: "offices" }
      ],
      link: { label: "softserveinc.com", url: "https://www.softserveinc.com/en-us/about-us" }
    },

    /* Round 18: the head over the product Contacts tab's own component, which
       here carries the ask alone since 2026-09-29 (no sales kit on the home
       page). No sub: the ask opens with its own (forms.demo.sub), and "talk"
       is already its submit. */
    contact: {
      anchor: "request-a-demo",
      eyebrow: "Contact",
      heading: "Start with one conversation."
    }
  },

  /* The alternative home page at #/alt (Alex, 2026-09-29), shown beside the
     live one until he picks. It keeps every word of `overview` and adds only
     what is new: the hero's H1, lead and photograph, S2's umbrella heading
     over the whole offer (replacing "A head start that scales.", which named
     the packaged path only), the photograph that keeps S2's products panel
     from repeating the hero's, and the portfolio diagram's labels.
     PROVENANCE §47. */
  overviewAlt: {
    hero: {
      /* Alex, 2026-09-29: three lines, one each at every width. The first
         runs on into the second (Enterprise AI agents built on Oracle), so
         it takes no full stop (Alex, the same evening). */
      headline: {
        lead: "Enterprise AI agents",
        accent: "Built on Oracle.",
        proof: "ROI proven in weeks."
      },
      /* His round-16 promise on two lines, every notion kept: SoftServe's
         leading AI practice, its fast-track method, the full power of
         Oracle's data and cloud platforms, and your time to value. Only
         "combined" went, since "with" says it. Set under the H1, above the
         ask. */
      lead: "SoftServe’s leading AI practice and fast-track method, with the full power of Oracle’s data and cloud platforms, accelerate your time to value.",
      image: {
        /* The careers site's AI & ML picture (career.softserveinc.com,
           about-us/focus0.webp, 800 x 452), upscaled four times with
           Real-ESRGAN and saved at 2400 px (PROVENANCE §60). */
        file: "assets/img/heroes/home-team.jpg",
        alt: "A white humanoid robot, one hand at its chin, among people walking past under a warm peach sky"
      }
    },
    offer: {
      title: "Everything to go live with AI on Oracle.",
      /* S2 is the live page's two ways in, with pictures of its own (Alex,
         2026-09-29: "Find smth better resolution while matching the
         content"). The products tile is softserveinc.com's own "SoftServe
         Content Creator Solution" render from its AI services page (Alex's
         pick, over the careers site's Data & Analytics); the services tile is
         the careers site's Research & Development (about-us/focus3.webp).
         Both are 800 x 452 at their source, upscaled four times with
         Real-ESRGAN (PROVENANCE §62). */
      productsImage: {
        file: "assets/img/heroes/offer-products.jpg",
        focal: "50% 50%",
        alt: "Crossing ribbons of ridged glass and chrome, lit silver-blue with a touch of warm light"
      },
      servicesImage: {
        file: "assets/img/heroes/offer-services.jpg",
        focal: "50% 30%",
        alt: "Three engineers in black T-shirts working together over hardware in a clear case, in cool blue light"
      }
    },
    /* The portfolio diagram, on the left of "Why SoftServe on Oracle", in
       Alex's layout (2026-09-29): packaged services over products, bespoke
       services beside both, Oracle's platforms under all three. Each block is
       a name and a line of two to four words; the pictures carry the rest.
       The step count, the groups' fills and the platforms are read from the
       site's own lists (overview.delivery.steps, facets.categories,
       facets.technology), in the platforms' order here (AI Data Platform
       first, Alex). New micro-copy, for Alex's OK: the three lines. */
    diagram: {
      ariaLabel: "SoftServe's offer in one picture: ready-made products, packaged services that take them to production in fixed steps, and bespoke services from dedicated AI, data and enablement pods under one governance, all built on Oracle's data and AI platforms",
      packaged: { name: "Packaged services", line: "Fixed-scope path to production" },
      products: { name: "Products", line: "Ready-made agents and workflows" },
      bespoke: { name: "Bespoke services", line: "Custom scope, dedicated pods" },
      /* Alex's sketch (2026-09-29): governance over five pods of three kinds,
         and the open one. Each pod is drawn by its kind's person glyph
         (overview-alt.js), in this order. */
      team: { governance: "Governance", governanceIcon: "shield", pods: ["ai", "data", "enablement", "ai", "data"] },
      stageIcons: ["workshop", "spark", "network", "scale", "managed"],
      platformOrder: ["oracle-ai-data-platform", "oracle-ai-lakehouse", "oracle-ai-fusion", "oci-nvidia"]
    }
  },

  productsPage: {
    title: "PRODUCTS",
    /* 2026-09-29 (Alex): his words, the home page's Products panel body, as
       the lead of a photographic hero after softserveinc.com's About Us.
       Still the promise, never the conditions (§52): the hosting, the
       Jumpstart and its price live on each product's Jumpstart tab. §54. */
    intro: "Ready-made AI agents and human-AI workflows that embody the know-how of their industry, so adoption starts from a working product, not a blank page. Each one is built to draw on the full power of Oracle’s AI platforms.",
    /* The hero's photograph: softserveinc.com's own About Us photograph
       (Alex, 2026-09-29: download it). It is used as no other background on
       the site; the #/alt hero's oval is not repeated here. Decorative on the
       page (alt=""); `alt` is the record. `focal` places the photograph in a
       frame a quarter wider than the hero (site.css). */
    image: {
      file: "assets/img/heroes/products.jpg",
      alt: "A team at work around a laptop in a dark room, one of them lit orange by a low sun, a window of blue sky at the right",
      focal: "0 30%"
    },
    searchPlaceholder: "Search products or workflows…",
    /* Round 18 (Alex): the catalog's way out is its last tile, "Looking for
       other solution? Let's talk", into the home page's contact, with a product
       tile's anatomy so it does not stand empty beside one. */
    askTile: {
      title: "Looking for another solution?",
      body: "Tell us the workflow you need fixed, and we will say how we would do it.",
      outcomes: [
        "The closest product, if one fits",
        "A new one, scoped to your own data and systems",
        "A workshop with your team as the first step"
      ],
      image: "assets/img/groups/ask.svg",
      cta: { label: "Talk to us", route: "#/#request-a-demo" }
    }
  },

  facets: {
    technologyLabel: "Oracle platform",
    technology: [
      /* Round 9 (Alex): the short label is what the rail, the chips, the tile
         band and the hero stack render; the full Oracle product name is what
         the Services cards and prose carry. The order below is canonical on
         every surface. `catalog: false` keeps a platform out of the rail — no
         product runs "on Fusion", and a filter that returns nothing is not a
         filter — without taking it out of the stack or the Services cards. */
      {
        id: "oracle-ai-lakehouse",
        label: "AI Lakehouse",
        fullLabel: "Oracle Autonomous AI Lakehouse",
        description: "The self-managing governed gold layer, with Iceberg, vector search and Select AI.",
        emptyState: "SoftServe’s Oracle dedicated practice delivers on this platform. Tell us the workflow you have in mind."
      },
      {
        id: "oracle-ai-data-platform",
        label: "AI Data Platform",
        fullLabel: "Oracle AI Data Platform",
        description: "Governed enterprise data for AI — structured, unstructured and real-time, multi-cloud.",
        emptyState: "SoftServe’s Oracle dedicated practice delivers on this platform. Tell us the workflow you have in mind."
      },
      {
        id: "oracle-ai-fusion",
        label: "AI for Fusion Applications",
        fullLabel: "Oracle AI for Fusion Applications",
        description: "Embedded AI agents and AI Agent Studio across ERP, SCM, HCM and CX.",
        emptyState: "SoftServe’s Oracle dedicated practice delivers on this platform. Tell us the workflow you have in mind.",
        catalog: false
      },
      {
        id: "oci-nvidia",
        label: "OCI + NVIDIA NeMo",
        fullLabel: "Oracle Cloud Infrastructure + NVIDIA NeMo",
        description: "GPU cloud plus the NVIDIA agent, extraction and optimization engines — AI-Q, cuOpt, NeMo.",
        emptyState: "SoftServe’s Oracle dedicated practice delivers on this platform. Tell us the workflow you have in mind."
      }
    ],
    categoryLabel: "What it does",
    /* Round 9 (Alex): six groups, one per kind of job, in this order on the
       hero stack, the home tiles and the rail. `chip` equals `full` — the tag
       on a product page is the group's exact name, not a short form of it.
       Round 17 (Alex: tiles "colored / styled like Our offers tiles" on
       softserveinc.com, each with a drawing of the group's own idea): `tone`
       is the home tile's flat fill, four of the brand's fills in the order
       A B C D A B, the one order where no two touching tiles share a fill in
       the 3 x 2, 2 x 3 or one-column grid; `image` is the group's line drawing. */
    categories: [
      {
        id: "knowledge-analytics",
        chip: "Enterprise knowledge & analytics",
        full: "Enterprise knowledge & analytics",
        line: "Managers get the numbers behind a decision in plain words, without a report request, and the figures agree from team to team.",
        image: "assets/img/groups/knowledge-analytics.svg",
        tone: "blue",
        emptyState: "Knowledge and analytics assistants are scoped per engagement. Tell us the questions your teams ask, and which systems hold the answers."
      },
      {
        id: "deep-research",
        chip: "Deep research & investigation",
        full: "Deep research & investigation",
        line: "The research your experts spend weeks assembling, delivered ready for them to judge: an account brief, a case file, a cost overrun explained.",
        image: "assets/img/groups/deep-research.svg",
        tone: "orange",
        emptyState: "Deep research agents are scoped per engagement. Tell us the question your people spend days answering."
      },
      {
        id: "documents",
        chip: "Document processing",
        full: "Document processing",
        line: "Your team checks contracts, policies and reports instead of keying them in, and deals, claims and new suppliers stop waiting days for data entry.",
        image: "assets/img/groups/documents.svg",
        tone: "blue-light",
        emptyState: "Document processing is scoped per engagement. Tell us the document type and the system it feeds."
      },
      {
        id: "transactions",
        chip: "Transaction & process execution",
        full: "Transaction & process execution",
        line: "Routine orders, claims, tickets and invoices closed without manual handoffs, so your people handle the exceptions and approve what moves.",
        image: "assets/img/groups/transactions.svg",
        tone: "neutral",
        emptyState: "Transaction and process agents are scoped per engagement. Tell us the process step your people complete by hand today."
      },
      {
        id: "forecasting-optimization",
        chip: "Forecasting & optimization",
        full: "Forecasting & optimization",
        line: "More work from the people and vehicles you already have, on plans your planners approve instead of building by hand.",
        image: "assets/img/groups/forecasting-optimization.svg",
        tone: "blue",
        emptyState: "Forecasting and optimization is scoped per engagement. Tell us the plan your planners or dispatchers build by hand today."
      },
      {
        id: "video-image",
        chip: "Video & image intelligence",
        full: "Video & image intelligence",
        line: "Defects spotted, incidents flagged and scenes found in your footage and photos, without anyone having to watch every hour of it.",
        image: "assets/img/groups/video-image.svg",
        tone: "orange",
        emptyState: "Video and image work is delivered as an engagement today, on OCI + NVIDIA NeMo. Tell us the footage or the inspection you have in mind."
      }
    ],
    availability: {
      label: "Artifacts",
      options: [
        { id: "demo", label: "Interactive demo" },
        { id: "marketplace", label: "Oracle Marketplace" }
      ]
    },
    /* Round 33 (PROVENANCE §78): the rail's Industry group. `industries` is
       every key of shared.industryLabels a client company can belong to, in
       the alphabetical order of the labels; "cross-industry" is not one, it
       marks a product built for every industry. `productIndustries` is the
       one source of which industries a product is listed under. Each row is
       the industries of the product's own Use cases tabs, plus those the
       practice's solution-by-industry matrix and the Physical AI site's
       matrix name for it, cell by cell in PROVENANCE §78; a row of
       ["cross-industry"] answers every industry.
       docs/INDUSTRIES.md holds the list's rules and how it relates to the
       Physical AI site's list. */
    industryLabel: "Industry",
    industries: [
      "automotive", "construction", "defense-security", "energy",
      "financial-services", "healthcare", "insurance", "logistics",
      "manufacturing", "life-sciences", "professional-services",
      "public-sector", "retail", "telecom", "travel-transport", "utilities"
    ],
    productIndustries: {
      "account-insights": ["defense-security", "financial-services", "logistics", "manufacturing", "life-sciences", "public-sector", "telecom"],
      "case-evidence-collection": ["defense-security", "financial-services", "healthcare", "insurance", "manufacturing", "professional-services", "public-sector", "telecom", "utilities"],
      "plan-vs-actual-investigation": ["construction", "defense-security", "healthcare", "manufacturing", "professional-services", "public-sector", "telecom", "utilities"],
      "large-document-extraction": ["cross-industry"],
      "workforce-optimization": ["construction", "healthcare", "manufacturing", "telecom", "utilities"],
      "cross-system-erp-qa": ["cross-industry"],
      "business-metrics-qa": ["cross-industry"],
      "fleet-route-optimization": ["construction", "energy", "healthcare", "logistics", "manufacturing", "public-sector", "telecom", "utilities"],
      "repair-or-replace-decisions": ["automotive", "construction", "defense-security", "energy", "financial-services", "insurance", "logistics", "manufacturing", "public-sector", "telecom", "travel-transport", "utilities"],
      "project-history-insights": ["construction", "defense-security", "energy", "manufacturing", "life-sciences", "utilities"],
      "application-management-agents": ["financial-services", "insurance", "public-sector", "telecom", "utilities"],
      "ai-data-platform-accelerator": ["cross-industry"],
      "vehicle-exception-review": ["automotive", "energy", "logistics", "retail", "travel-transport"]
    },
    allLabel: "All",
    clearLabel: "Clear filters",
    /* What a screen reader calls a chip of the applied row (round 33): the
       chip shows the filter's name and a cross, and this says what a click
       does. {name} is the filter's name. */
    removeLabel: "Remove filter: {name}",
    noResults: "No product matches these filters. Clear one and try again, or tell us the workflow you need fixed."
  },

  products: [
    {
      slug: "account-insights",
      name: "Account insights",
      contactPerson: "vlad-butenko",
      headline: { accent: "ACCOUNT", rest: "INSIGHTS" },
      category: "deep-research",
      categoryChip: "Deep research & investigation",
      facet: "oci-nvidia",
      oneLiner: "Opportunities your sellers would otherwise miss and risks caught before renewal, for every account a market event touches.",
      tags: ["Deep research & investigation", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/account-insights.jpg",
          alt: "A web of linked signal nodes glowing above an out-of-focus night city, seen past a silhouetted figure",
          focal: "50% 48%"
        }
      },
      tile: {
        outcomes: [
          "One real-world signal — news, filing, disclosure — turned into structured opportunities and risks per affected account",
          "Every item scored for magnitude and confidence, and cited to its evidence",
          "It informs decisions and does not act on them: a reviewer approves or rejects before anything moves"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "The sales manager hears the news after the deal is gone",
            text: "A merger or a plant opening: the sales manager hears once a rival is already quoting, and nobody works out which other customers it touches. That revenue is lost."
          },
          solution: {
            headline: "Win the work the news opens, keep the renewal",
            text: "Each account a news story reaches, suppliers and competitors too, gets a scored, cited brief on what to sell and protect. Sellers call before rivals and win the deal."
          }
        },
        metrics: [
          {
            key: "time-to-move",
            title: "News to a reviewed brief",
            kind: "estimated",
            owner: "Head of sales",
            figure: { prefix: "from", text: "a quarter" },
            visual: {
              form: "compression",
              unit: "elapsed time",
              direction: "down",
              scale: { min: 0, max: 2184 },
              before: { value: 2184, label: "a quarter" },
              after: { value: 24, label: "hours" }
            },
            line: "Reviewed by a seller and ready to act on, the day the news lands."
          },
          {
            key: "week-not-selling",
            title: "A seller's week not spent selling",
            kind: "estimated",
            owner: "Head of key-account management",
            figure: { prefix: "from", text: "72%" },
            visual: {
              form: "baseline",
              unit: "percent of the working week",
              direction: "down",
              scale: { min: 0, max: 100 },
              before: { value: 72, label: "72%" }
            },
            line: "Research and briefing time handed back, customer by customer."
          }
        ],
        features: [
          "Signal ingestion grounded in CRM context, service catalog and public filings",
          "Relevance filter and de-duplication: one story becomes one signal",
          "Account fan-out — one JSON per affected account",
          "Opportunity and risk reasoning, mapped to a real service line",
          "Cross-account ripples across suppliers, customers and competitors",
          "Magnitude and confidence scored 0–10, with a configurable threshold",
          "Reviewer UI with citations, approve or reject with a comment"
        ],
        industriesNote: "Any business that needs to turn market and customer developments into pursuable opportunities across its account base, quickly.",
        steps: [
          {
            n: 1,
            title: "The news comes in",
            text: "Announcements, filings and market news are picked up on a schedule or submitted by hand, and matched against your customer list.",
            shot: {
              full: "assets/img/steps/account-insights-1.jpg",
              alt: "The morning check: stories read, noise dropped, repeats merged, accounts matched."
            },
            features: ["Signal ingestion grounded in CRM context, service catalog and public filings"]
          },
          {
            n: 2,
            title: "One read per account",
            text: "One story becomes one signal, and each account it reaches gets its own read: the company named, its suppliers, its competitors, its customers.",
            shot: {
              full: "assets/img/steps/account-insights-2.jpg",
              alt: "One story reaching four accounts: named, supplier, customer and competitor."
            },
            features: [
              "Relevance filter and de-duplication: one story becomes one signal",
              "Account fan-out — one JSON per affected account"
            ]
          },
          {
            n: 3,
            title: "Scored and cited",
            text: "For each one: what the change means, the service you could sell, how big and how certain, with the source article or filing linked.",
            shot: {
              full: "assets/img/steps/account-insights-3.jpg",
              alt: "A move for Meridian Grocers: both scores and what changes, with citations."
            },
            features: [
              "Opportunity and risk reasoning, mapped to a real service line",
              "Cross-account ripples across suppliers, customers and competitors"
            ]
          },
          {
            n: 4,
            title: "A seller approves",
            text: "The reviewer works the list top down, accepts or rejects with a comment, and only approved items reach the CRM.",
            shot: {
              full: "assets/img/steps/account-insights-4.jpg",
              alt: "The review: moves approved, one rejected with its reason kept."
            },
            features: [
              "Magnitude and confidence scored 0–10, with a configurable threshold",
              "Reviewer UI with citations, approve or reject with a comment"
            ]
          }
        ],
        industryCases: [
          {
            industry: "logistics",
            label: "Logistics & supply chain",
            image: "assets/img/industries/logistics.jpg",
            problem: "A shipper announces a plant expansion or a new market, and the account team hears once a rival is already quoting the logistics. Disruptions move the same way: a strike, a port closure or a supplier fire hits many accounts at once, and the ones nobody calls move that volume to another provider.",
            solution: "One signal is matched to every shipper account it touches, with the move for each: warehousing, forwarding, an inbound lane or a reroute. Each is tied to a service you sell, scored and cited to its filing or article, so the team quotes before a rival does and disrupted volume stays with you."
          },
          {
            industry: "financial-services",
            label: "Financial services",
            image: "assets/img/industries/financial-services.jpg",
            problem: "Coverage teams read the same feeds as everyone else. An event at a counterparty or a portfolio company also matters for several related names, and nobody traces the holdings in time, so another bank wins the deal and the credit risk goes unseen.",
            solution: "An issuer or counterparty event is worked out for each relationship it touches and traced through the cross-holdings to related names. Each item is scored for size and confidence, cited and approved by a banker, so the relationship team reaches the deal first and credit sees the exposure in time."
          },
          {
            industry: "manufacturing",
            label: "Manufacturing",
            image: "assets/img/industries/manufacturing.jpg",
            problem: "A signal at a supplier or an OEM customer reshapes supply chains, production sites and trade lanes at once. Working out which accounts are affected is slow enough that the reallocation is decided before the sales team calls, and that volume goes to a competitor.",
            solution: "Every account on the list is checked against the signal: supply exposure, reallocation openings, knock-on effects on sites and lanes, each tied to a service line you sell. Size and confidence scores rank them, so the team bids before a competitor and the volume stays yours."
          }
        ],
        scope: {
          in: [
            "A signal plus first-party CRM context, the service catalog and the in-scope account list",
            "Filtering for genuine signals, and identifying which in-scope accounts are affected",
            "Reasoning \"so what\" per account: opportunities and material risks mapped to a service line",
            "Descriptive second-order and cross-account ripples, up to two levels",
            "Magnitude and confidence scoring, citations, one JSON per affected account"
          ],
          out: [
            "Acting on opportunities — auto-outreach, CRM tasks, workflow automation; decisioning is downstream",
            "Validating candidates against deals already in flight — a post-proof step",
            "Monetary sizing, and conversational follow-up over the output",
            "CRM write-back, a persistent historical signal store, and the feedback loop",
            "Deep financial modeling — the engine reasons over disclosures, it does not compute them",
            "Native multilingual processing — single-language primary; more languages are a future extension"
          ]
        },
        caseStudy: {
          descriptor: "A global logistics and supply-chain operator",
          area: "Account planning across a global enterprise account base",
          industry: "logistics",
          status: "in-preparation",
          metrics: [
            { value: "Same-day insight", label: "from a market signal to a qualified opportunity a seller can act on" },
            { value: "Every account", label: "a signal affects, not only the one it names" }
          ],
          story: "A first engagement is being prepared on the customer’s own account base — CRM and account framing, the capability catalog and public filings — with NVIDIA AI-Q on Oracle Cloud Infrastructure. It measures the accuracy and the confidence calibration of the generated opportunities against reviewer approve and reject decisions. The figures above are estimates for that engagement, set against the customer’s account-planning cycle today; illustrative, not contractual.",
          scope: [
            { label: "Stage", value: "Proof of value in preparation" },
            { label: "Data footprint", value: "CRM, capability catalog, public filings" },
            { label: "Human gate", value: "A reviewer approves or rejects every item" }
          ],
          ndaLine: "Customer under NDA · results follow at the end of the proof of value",
          downloadLabel: "Download the case summary"
        }
      },
      technology: {
        line: "Runs in your own Oracle tenancy; nothing reaches the CRM until a reviewer approves it.",
        oracle: [
          { id: "oci", role: "Runs app and engine" },
          { id: "cx", role: "Receives the reviewed records" }
        ],
        diagram: {
          source: { name: "Signal feeds", note: "with organization context" },
          destinations: [
            { name: "Oracle Customer Experience (CX)" }
          ],
          toPlatform: "news, filings, disclosures, commercial data feeds",
          fromPlatform: "structured per-account records, routed to the owner",
          platform: { label: "Oracle Cloud Infrastructure", services: "Dedicated AI cluster, OKE, Object Storage, Oracle Autonomous AI Database, API Gateway" },
          app: { name: "Account insights by SoftServe", note: "filter, reason, score, reviewer UI" },
          engine: { name: "NVIDIA AI-Q Blueprint · NVIDIA NeMo Agent Toolkit", note: "agentic orchestration, retrieval, citation checks" }
        }
      },
      delivery: {
        povDuration: "10 weeks",
        scope: [
          "One signal set, one segment, files in and out: prove the reviewer agrees.",
          "Wired into the team's day: licensed feeds in, system of record out.",
          "Live write-back, outcome capture, tested on real outcomes."
        ],
        rows: [
          {
            area: "Grounding & sources",
            cells: [
              { mark: "partial", text: "One set of companies; an agreed extract; a bounded, licensed source set" },
              { mark: "included", text: "Your own licensed feeds; a versioned catalog of moves" },
              { mark: "advanced", text: "Multi-source, multi-market; a licensed relationship graph" }
            ]
          },
          {
            area: "Signal normalization",
            cells: [
              { mark: "partial", text: "Relevance, de-duplication, account resolution; scheduled and on-demand runs" },
              { mark: "included", text: "A standing watch per account, reporting what changed since last time, or that nothing did" },
              { mark: "advanced", text: "Deadline-driven triggers; sources gated by reliability class" }
            ]
          },
          {
            area: "Implication reasoning",
            cells: [
              { mark: "included", text: "Opportunity and risk reasoning; next-move mapping; ripple to two levels; scoring" },
              { mark: "included", text: "Opportunity and risk routed to separate owners; map to offerings, levers or mitigations" },
              { mark: "advanced", text: "Graph-backed ripple, portfolio aggregation, cost-aware ranking" }
            ]
          },
          {
            area: "Review & evidence",
            cells: [
              { mark: "included", text: "Reviewer UI; citations; evaluation harness; feedback capture" },
              { mark: "included", text: "Human triage of raw inbound; a 'nothing found' verdict recorded like any other" },
              { mark: "advanced", text: "Tuning from reviewer feedback, kept as a learning loop; replay of any past day" }
            ]
          },
          {
            area: "Output & delivery",
            cells: [
              { mark: "partial", text: "Records exported as files; reviewer decisions captured, not written back" },
              { mark: "included", text: "Export to the system of record; routing to the owner" },
              { mark: "advanced", text: "Live write-back; outcome capture feeding scoring" }
            ]
          }
        ],
        advanced: "multi-source / advanced"
      }
    },
    {
      slug: "case-evidence-collection",
      name: "Case evidence collection",
      contactPerson: "oleksii-orlov",
      headline: { accent: "CASE", rest: "EVIDENCE COLLECTION" },
      category: "deep-research",
      categoryChip: "Deep research & investigation",
      facet: "oci-nvidia",
      oneLiner: "Investigators spend their hours deciding cases, not gathering evidence: every case file arrives complete and built the same way, whoever works it.",
      statusNote: "In preparation — scoping conversations are open.",
      tags: ["Deep research & investigation", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/case-evidence-collection.jpg",
          alt: "A long row of upright panels standing edge to edge and curving away into the dark, each lit along its leading edge",
          focal: "50% 42%"
        }
      },
      tile: {
        outcomes: [
          "A case summary, a chronological timeline and draft response sections, per case",
          "Every statement cited to the exact source sentence or field",
          "An investigator UI with navigate-to-source, amend, approve or flag, and a full audit log"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "The clock runs out while the evidence is pulled together",
            text: "An investigator rebuilds each complaint from tickets, emails and billing records while the statutory deadline runs, and two people build two versions. Answers go out late and open to challenge."
          },
          solution: {
            headline: "Decide from day one, answer on time",
            text: "A complaint opens with a summary, dated timeline and drafted response, every sentence linked to its record. The investigator amends and approves within the deadline, and the file holds up."
          }
        },
        metrics: [
          {
            key: "file-ready",
            title: "Time until the evidence is assembled",
            kind: "estimated",
            owner: "Head of investigations",
            figure: { prefix: "from", text: "weeks" },
            visual: {
              form: "compression",
              unit: "time to a complete, cited case file",
              direction: "down",
              scale: { min: 0, max: 21 },
              before: { value: 21, label: "weeks" },
              after: { value: 1, label: "day one" }
            },
            line: "Summary, timeline and draft response ready as the clock starts."
          },
          {
            key: "late-answers",
            title: "Complaints answered late",
            kind: "estimated",
            owner: "Head of complaints",
            figure: { prefix: "from", text: "5.6%" },
            visual: {
              form: "baseline",
              unit: "share of complaints",
              direction: "down",
              scale: { min: 0, max: 100 },
              before: { value: 5.6, label: "5.6%" }
            },
            line: "Complaints answered after the regulator's deadline, across the industry."
          }
        ],
        features: [
          "Multi-source evidence assembly across systems, correspondence and documents",
          "Chronological case timeline with timestamps and clickable source references",
          "Sentence- and field-level citation on every statement",
          "Draft response sections the investigator amends and approves",
          "Investigator UI: navigate to source, amend, approve or flag",
          "Full audit log of every review decision",
          "Case categories scoped and configured per engagement"
        ],
        industriesNote: "The pattern is the same wherever an event opens a case and the evidence sits in several systems at once.",
        steps: [
          {
            n: 1,
            title: "A case opens",
            text: "A complaint, an alert or a batch of cases starts the clock, in the category agreed for your team.",
            shot: {
              full: "assets/img/steps/case-evidence-collection-1.jpg",
              alt: "Case list: a complaint on day 3 of 56, four sources connected."
            },
            features: ["Case categories scoped and configured per engagement"]
          },
          {
            n: 2,
            title: "Evidence gathered",
            text: "Tickets, correspondence, operational records and scans are read together, and every item is tied to the file it belongs to.",
            shot: {
              full: "assets/img/steps/case-evidence-collection-2.jpg",
              alt: "The timeline being assembled: twelve dated events from four source systems."
            },
            features: ["Multi-source evidence assembly across systems, correspondence and documents"]
          },
          {
            n: 3,
            title: "The file, built and cited",
            text: "A summary, a dated timeline and draft response sections, each statement pointing to the exact source sentence or field.",
            shot: {
              full: "assets/img/steps/case-evidence-collection-3.jpg",
              alt: "Case file summary with one citation opened to its billing row."
            },
            features: [
              "Chronological case timeline with timestamps and clickable source references",
              "Sentence- and field-level citation on every statement",
              "Draft response sections the investigator amends and approves"
            ]
          },
          {
            n: 4,
            title: "Investigate and decide",
            text: "Amend, approve or flag, with every decision written to the audit log, so the handling stands up later.",
            shot: {
              full: "assets/img/steps/case-evidence-collection-4.jpg",
              alt: "Review screen: amend, approve or flag, and a five-entry audit log."
            },
            features: [
              "Investigator UI: navigate to source, amend, approve or flag",
              "Full audit log of every review decision"
            ]
          }
        ],
        industryCases: [
          {
            industry: "financial-services",
            label: "Financial services",
            image: "assets/img/industries/financial-services.jpg",
            problem: "A flagged transaction or an alert has to be investigated across parties, accounts and linked cases before anything can be filed. The analyst pulls the same records out of the same systems every time and drafts the filing from scratch, so deadlines are missed and the alert backlog grows.",
            solution: "The evidence is assembled across those systems into one file with a chronological timeline, and the regulatory response sections arrive drafted for an analyst to amend and approve. Every statement is bound to its record, so the filing goes out within the deadline and holds up when the regulator retraces it."
          },
          {
            industry: "manufacturing",
            label: "Manufacturing",
            image: "assets/img/industries/manufacturing.jpg",
            problem: "A customer complaint sends a quality manager back through batch records, supplier history and operational logs in systems that were never linked. The root-cause report varies by author and arrives late, while the same defect keeps shipping.",
            solution: "Batch records, supplier history and the correspondence around the complaint are assembled into one cited file with a draft root-cause narrative. The quality manager amends and approves, so the fix reaches the line before the next batch ships."
          },
          {
            industry: "professional-services",
            label: "Professional services",
            image: "assets/img/industries/professional-services.jpg",
            problem: "An employee-relations handler rebuilds each grievance's chronology from tickets, mail threads and policy references, and no two do it alike. If a claim follows, the firm cannot show its handling and pays to settle.",
            solution: "The chronology is built automatically from those sources with timestamps and clickable references, and the response sections are drafted for amendment. The audit log records every review decision, so the firm can show its handling and defend the claim."
          },
          {
            industry: "public-sector",
            label: "Public sector",
            image: "assets/img/industries/public-sector.jpg",
            problem: "A complaints officer works to a statutory clock, with the evidence spread across case management, correspondence and operational records. Gathering the file takes most of that clock, so answers go out late.",
            solution: "Each case arrives as a summary, a timeline and draft response sections, every claim cited to its source sentence. Officers spend the clock on judgement, and the answer goes out within the deadline with its audit log."
          }
        ],
        scope: {
          in: [
            "One agreed case category, on historical non-production records",
            "Evidence assembled across operational systems, correspondence and documents",
            "Case summary, chronological timeline and draft response sections per case",
            "Sentence- and field-level citation on every statement",
            "The investigator UI, with amend, approve or flag and a full audit log"
          ],
          out: [
            "Deciding the outcome — the system assembles and drafts, a person decides",
            "Anonymization and masking of source records — a data-supply precondition",
            "Sending or filing the drafted response",
            "Live source integration and production approval workflow — after the Jumpstart",
            "Additional case categories and source systems — at scale"
          ]
        },
        caseStudy: null
      },
      technology: {
        line: "Source access is read-only, in your own tenancy, and a person decides every outcome.",
        oracle: [
          { id: "oci", role: "Runs the case assembly" }
        ],
        diagram: {
          source: { name: "Source exports", note: "case management, correspondence, operational records" },
          destinations: [
            { name: "Investigators", note: "amend, approve or flag each case" }
          ],
          toPlatform: "read-only exports of the records",
          fromPlatform: "cited case file: summary, timeline, drafts",
          platform: { label: "Oracle Cloud Infrastructure", services: "Dedicated AI cluster, Object Storage" },
          app: { name: "Case evidence collection by SoftServe", note: "evidence assembly, timeline, citations, investigator UI" },
          engine: { name: "NVIDIA AI-Q", note: "multi-document reasoning, draft sections" }
        }
      },
      delivery: {
        povDuration: "12 weeks",
        scope: [
          "One case category, one historical sample, read-only exports: the case file assembled and cited.",
          "Live sources, the production approval workflow and its audit trail, for one case category.",
          "More case categories and source systems, with regional rule and retention sets."
        ],
        rows: [
          {
            area: "Intake & scoping",
            cells: [
              { mark: "partial", text: "One case category, one historical sample; exports from case management, correspondence and operational records" },
              { mark: "included", text: "Live source integration, for one case category" },
              { mark: "advanced", text: "More case categories" }
            ]
          },
          {
            area: "Evidence assembly",
            cells: [
              { mark: "included", text: "Evidence assembled and cited across the agreed sample, at sentence and field level" },
              { mark: "included", text: "Assembled from live sources" },
              { mark: "advanced", text: "More source systems" }
            ]
          },
          {
            area: "Case file",
            cells: [
              { mark: "included", text: "Case summary, chronological timeline and draft response sections per case" },
              { mark: "included", text: "Built for live cases, one category" },
              { mark: "advanced", text: "Regional rule sets applied to the draft" }
            ]
          },
          {
            area: "Investigate & decide",
            cells: [
              { mark: "included", text: "The investigator UI and its audit log; a person decides the outcome" },
              { mark: "included", text: "The production approval workflow and its audit trail" },
              { mark: "advanced", text: "Regional rule sets in the approval workflow" }
            ]
          },
          {
            area: "Deployment",
            cells: [
              { mark: "partial", text: "Your own tenancy; historical, non-production records under read-only access" },
              { mark: "included", text: "Production, live for one case category" },
              { mark: "advanced", text: "Regional retention sets" }
            ]
          }
        ],
        advanced: "multi-category / advanced"
      }
    },
    {
      slug: "plan-vs-actual-investigation",
      name: "Plan vs actual investigation",
      contactPerson: "dmytro-dudchenko",
      headline: { accent: "PLAN", rest: "VS ACTUAL INVESTIGATION" },
      category: "deep-research",
      categoryChip: "Deep research & investigation",
      facet: "oci-nvidia",
      oneLiner: "Stop the next project repeating the last one's overruns: project controllers see each work package's cost and schedule against plan, with the cause and the record behind every gap.",
      statusNote: "In preparation — scoping conversations are open.",
      tags: ["Deep research & investigation", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/plan-vs-actual-investigation.jpg",
          alt: "Robotic arms working an assembly line that recedes down a long, dimly lit factory hall",
          focal: "50% 48%"
        }
      },
      tile: {
        outcomes: [
          "Each work package's cost and schedule against plan, month by month",
          "Every overrun's candidate causes, cited to the record behind them",
          "Own crews compared with subcontractors on the same trade"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Overruns nobody traces are paid for twice",
            text: "Project controllers can't trace what drove a package over budget: schedules, costs and contracts don't link. So the next estimate repeats the same mistakes and loses the money again."
          },
          solution: {
            headline: "Bid on evidence, keep the margin",
            text: "Each variance arrives with its likely causes and the record behind each. Experts confirm them instead of rebuilding them, and every new bid prices those risks up front."
          }
        },
        metrics: [
          {
            key: "expert-hours",
            title: "Expert time to explain an overrun",
            kind: "estimated",
            owner: "Head of project controls",
            figure: { prefix: "from", text: "weeks" },
            visual: {
              form: "compression",
              unit: "expert time per completed project",
              direction: "down",
              scale: { min: 0, max: 480 },
              before: { value: 480, label: "weeks" },
              after: { value: 8, label: "hours" }
            },
            line: "Every variance, with its cause and the document behind it."
          },
          {
            key: "projects-reviewed",
            title: "Teams that review every closed project",
            kind: "estimated",
            owner: "PMO director",
            figure: { prefix: "from", text: "1 in 10" },
            visual: {
              form: "baseline",
              unit: "organizations",
              direction: "up",
              scale: { min: 0, max: 10 },
              before: { value: 1, label: "1 in 10" }
            },
            line: "Every one reviewed against its plan, not the one somebody had time for."
          }
        ],
        features: [
          "Schedule, cost, contract and change exports loaded with their origin",
          "Records mapped to project, area and work package, gaps listed",
          "Cost and schedule against plan, month by month",
          "Variances split by scope, rate, quantity and timing",
          "Candidate causes cited to the record, with confidence and risk owner",
          "Own crews compared with subcontractors on the same trade",
          "Experts confirm or reject each cause in a review app",
          "Recurring patterns, with the sample stated, in an evidence pack"
        ],
        industriesNote: "Wherever finished work (projects, work packages, orders, engagements) has to be explained against the plan it was priced on.",
        steps: [
          {
            n: 1,
            title: "Exports come in",
            text: "Schedule, cost, contract and change exports load as they are, with every record's file and version kept, and each source checked for completeness.",
            shot: {
              full: "assets/img/steps/plan-vs-actual-investigation-1.jpg",
              alt: "The imports screen: four sources loaded and checked for completeness and plan quality."
            },
            features: ["Schedule, cost, contract and change exports loaded with their origin"]
          },
          {
            n: 2,
            title: "Package by package",
            text: "Every record resolves to project, area and work package; cost and dates line up against the plan, and what cannot be resolved is listed with its reason.",
            shot: {
              full: "assets/img/steps/plan-vs-actual-investigation-2.jpg",
              alt: "The packages table under the value band: façade package 38% over cost, nine weeks late."
            },
            features: [
              "Records mapped to project, area and work package, gaps listed",
              "Cost and schedule against plan, month by month",
              "Variances split by scope, rate, quantity and timing"
            ]
          },
          {
            n: 3,
            title: "The record says why",
            text: "Each material variance comes with its candidate causes (a change order, a design delay, a contractor change), each cited to the document behind it.",
            shot: {
              full: "assets/img/steps/plan-vs-actual-investigation-3.jpg",
              alt: "The façade's change order CO-22, cited to clause 14.3 on contract page 31."
            },
            features: [
              "Candidate causes cited to the record, with confidence and risk owner",
              "Own crews compared with subcontractors on the same trade"
            ]
          },
          {
            n: 4,
            title: "Experts confirm",
            text: "Planners confirm or reject each cause, and the causes that recur across packages become the lessons for the next bid.",
            shot: {
              full: "assets/img/steps/plan-vs-actual-investigation-4.jpg",
              alt: "Expert review: causes confirmed, one rejected, and a disputed cause held for the decision owner."
            },
            features: [
              "Experts confirm or reject each cause in a review app",
              "Recurring patterns, with the sample stated, in an evidence pack"
            ]
          }
        ],
        industryCases: [
          {
            industry: "construction",
            label: "Construction & engineering",
            image: "assets/img/industries/construction.jpg",
            problem: "A contractor picks its own crews or a subcontractor for every work package, but after an overrun nobody can say which choice caused it. Schedule updates, monthly cost reports and the variations log link only by package name, so the next bid repeats the losing choice.",
            solution: "Each package's overrun comes back with its likely causes (a variation, a design delay, a contractor change), each cited to the record. Own crews are compared with subcontracted ones, so the next bid prices each package on evidence and keeps its margin."
          },
          {
            industry: "utilities",
            label: "Utilities",
            image: "assets/img/industries/utilities.jpg",
            problem: "A utility's capital programme runs thousands of similar jobs a year (poles, mains, substations), and unit costs drift above estimate. Nobody knows which work types or crews drove it, so the regulator may not allow the overspend.",
            solution: "Jobs are compared with their estimates by work type and region, own crews against contractor crews. Each overrun comes back with its cited cause, so justified costs are recovered and the next capital plan prices the rest."
          },
          {
            industry: "manufacturing",
            label: "Manufacturing",
            image: "assets/img/industries/manufacturing.jpg",
            problem: "An equipment maker quotes every custom order, and when orders finish over their quote, the estimate, the job cost and the engineering changes sit in different systems. Nobody can say why, so the next quote loses the same margin.",
            solution: "Each closed order is compared with its quote, operation by operation. Every overrun comes back with its cause (an engineering change, rework, a late part) and whether outside processing paid off, so the next quote prices both in."
          },
          {
            industry: "professional-services",
            label: "Professional services",
            image: "assets/img/industries/professional-services.jpg",
            problem: "A services firm's engagement ends below its planned margin. The project ledger shows the gap, but why (scope creep, the staffing mix, client delays) sits in change requests and email, so the next bid repeats it.",
            solution: "Each closed engagement's overrun is traced to the change requests, staffing and correspondence behind it. The next bid then prices the scope and the staffing mix on evidence and holds its margin."
          }
        ],
        scope: {
          in: [
            "One project's exports and the work packages they cover",
            "Records resolved to the lowest reliable level, with a gap report",
            "Plan against actual on cost and schedule, month by month",
            "Cited candidate causes, with confidence and who carried the risk",
            "Expert review, and own crews compared with subcontractors"
          ],
          out: [
            "Ranking or selecting subcontractors, or making the packaging decision",
            "Live connections to scheduling, cost or document systems",
            "Rebuilding missing schedule updates",
            "Claims or entitlement analysis",
            "Forecasting a live project's outcome"
          ]
        },
        caseStudy: {
          descriptor: "A major construction and engineering contractor",
          area: "Plan versus actual across a live project's work packages",
          industry: "construction",
          status: "in-preparation",
          metrics: [
            { value: "Variances traced", label: "each to its schedule, cost or change record, in hours of expert time rather than weeks" }
          ],
          story: "A first engagement is being prepared on one live project's work packages, from the customer's own schedule, cost and change exports, with packages its own crews delivered compared with subcontracted ones. The hours-rather-than-weeks figure is an estimate, set against the expert time the same analysis takes today; illustrative, not contractual.",
          scope: [
            { label: "Stage", value: "Proof of value in preparation" },
            { label: "Scope", value: "One use case, one project's work packages" },
            { label: "Data footprint", value: "Schedule, cost, contract and change exports" }
          ],
          ndaLine: "Customer under NDA · results follow at the end of the proof of value",
          downloadLabel: "Download the case summary"
        }
      },
      technology: {
        line: "Every finding is tied to the record it came from; anything unresolved is reported as a coverage gap.",
        oracle: [
          { id: "oci", role: "GPU compute, storage" },
          { id: "oracle-ai-database", role: "Vector search over evidence" },
          { id: "primavera-p6", role: "Schedules and updates" },
          { id: "fusion-erp", role: "Project costs" },
          { id: "aconex", role: "Contracts and correspondence" }
        ],
        diagram: {
          source: { name: "Oracle Primavera P6", note: "with Oracle Fusion Cloud ERP, Oracle Aconex and Oracle Primavera Unifier" },
          destinations: [
            { name: "Report and evidence pack", note: "for experts to confirm" }
          ],
          toPlatform: "baselines, costs, contracts and changes",
          fromPlatform: "confirmed causes and coverage gaps",
          platform: { label: "Oracle Cloud Infrastructure", services: "GPU compute, Kubernetes, Oracle AI Database, OCI Search with OpenSearch" },
          app: { name: "Plan vs actual investigation by SoftServe", note: "each variance traced to its cause" },
          engine: { name: "NVIDIA AI-Q Blueprint · NVIDIA NIM", note: "cited search and reasoning" }
        }
      },
      delivery: {
        povDuration: "11 weeks",
        scope: [
          "One project's exports: each work package against plan, causes cited for expert review.",
          "Live feeds, with lessons written back to planning.",
          "The whole portfolio, compared against completed history."
        ],
        rows: [
          {
            area: "Records in",
            cells: [
              { mark: "partial", text: "File exports from one project: schedules, cost, contracts, changes" },
              { mark: "included", text: "Live feeds from the scheduling, cost and document systems" },
              { mark: "advanced", text: "Every project in the portfolio, refreshed monthly" }
            ]
          },
          {
            area: "Plan and actual lined up",
            cells: [
              { mark: "partial", text: "Mapping and conventions for one project's packages" },
              { mark: "included", text: "Activities matched across re-baselines; unit hierarchy configured" },
              { mark: "advanced", text: "One mapping across business units and regions" }
            ]
          },
          {
            area: "Variances measured",
            cells: [
              { mark: "included", text: "Cost and schedule against plan, drift, split and materiality" },
              { mark: "included", text: "The same, refreshed with every monthly update" },
              { mark: "advanced", text: "Thresholds per region and business unit" }
            ]
          },
          {
            area: "Causes traced",
            cells: [
              { mark: "included", text: "Cited candidate causes; own crews against subcontractors" },
              { mark: "included", text: "The same, refreshed monthly, with the customer's own cause list" },
              { mark: "advanced", text: "Causes compared across projects and contractors" }
            ]
          },
          {
            area: "Expert review",
            cells: [
              { mark: "partial", text: "Confirm or reject in the review app" },
              { mark: "included", text: "Record-level access; review inside the monthly controls routine" },
              { mark: "advanced", text: "Review across business units, with the decision trail" }
            ]
          },
          {
            area: "Lessons forward",
            cells: [
              { mark: "partial", text: "Insight report and evidence pack" },
              { mark: "included", text: "Lessons written back to planning and estimating" },
              { mark: "advanced", text: "Comparison against completed history; groups of small jobs" }
            ]
          }
        ],
        advanced: "portfolio-wide / advanced"
      }
    },
    {
      slug: "large-document-extraction",
      name: "Large docs processing and review",
      contactPerson: "vlad-butenko",
      headline: { accent: "LARGE", rest: "DOCS PROCESSING AND REVIEW" },
      category: "documents",
      categoryChip: "Document processing",
      facet: "oci-nvidia",
      oneLiner: "Contracts reach your systems without days of keying by hand, and a wrong rate is caught at review, not on the invoice.",
      heroCaption: "Contract rates ready in minutes.",
      tags: ["Document processing", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/large-document-extraction.jpg",
          alt: "A deep stack of thin plates seen end-on, receding into darkness with light caught between the layers",
          focal: "50% 50%"
        }
      },
      tile: {
        outcomes: [
          "A contract's rates extracted and cited in 5–15 minutes, ready for review",
          "Every extracted value carries a confidence score and a citation to its source page",
          "Reviewers validate in a split-view UI and export — they review the data, they don’t type it"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Every new supplier waits for a specialist to type its rates",
            text: "Operations staff read 60–100 pages of supplier terms and key rate cards into the cost system. Few can read them, so contracts queue and new partners go live late."
          },
          solution: {
            headline: "Review instead of typing, and new partners go live sooner",
            text: "Values arrive extracted, each beside its page in the agreement. The reviewer confirms each, correcting the flagged ones, so the first invoice is checked against the signed rate."
          }
        },
        metrics: [
          {
            key: "cycle-time",
            title: "Rates ready for review",
            kind: "proven",
            owner: "Head of contract management",
            figure: { text: "5–15 min" },
            visual: {
              form: "compression",
              unit: "minutes per agreement of up to 40 pages",
              direction: "down",
              scale: { min: 0, max: 5760 },
              before: { value: 5760, label: "3–5 days" },
              after: { value: 10, label: "5–15 min" }
            },
            line: "An agreement of up to 40 pages, extracted and cited; the review comes after."
          },
          {
            key: "onboarding",
            title: "Onboarding a new supplier",
            kind: "estimated",
            owner: "Head of procurement operations",
            figure: { prefix: "from", text: "~1 month" },
            visual: {
              form: "baseline",
              unit: "days",
              direction: "down",
              scale: { min: 0, max: 45 },
              before: { value: 30, label: "~1 month" }
            },
            line: "A new partner or site, from signature to first invoice."
          }
        ],
        features: [
          "Document-type gate, then page-level routing to the right extractor",
          "Field schema and business rules defined per document type",
          "Per-row confidence scoring with tuned thresholds and fallback logic",
          "Source-page citation on every extracted value",
          "Structured data model: ranges and tiers expanded, relationships preserved",
          "Business-rule validators that flag what a human must look at",
          "Split-view reviewer UI with bulk actions, auto-save and an audit trail",
          "Export to JSON, CSV or XLSX against a reference template"
        ],
        industriesNote: "Wherever the terms that drive a downstream system are locked inside long, semi-structured documents.",
        steps: [
          {
            n: 1,
            title: "Drop the document in",
            text: "A supplier agreement or lease goes in as a PDF, scanned or native. It is recognized by type and every page is read against the rules for that type.",
            shot: {
              full: "assets/img/steps/large-document-extraction-1.jpg",
              alt: "A 48-page agreement being processed: pages routed, fields being extracted."
            },
            features: ["Document-type gate, then page-level routing to the right extractor"]
          },
          {
            n: 2,
            title: "The rates come out as rows",
            text: "Every rate, tier and term becomes a line in the cost system's own layout, with the page it came from beside it.",
            shot: {
              full: "assets/img/steps/large-document-extraction-2.jpg",
              alt: "Routine cleaning rates as rows, each with its source page cited."
            },
            features: [
              "Field schema and business rules defined per document type",
              "Structured data model: ranges and tiers expanded, relationships preserved"
            ]
          },
          {
            n: 3,
            title: "Doubts are flagged",
            text: "A value that breaks a business rule, or reads poorly, is flagged with the fix suggested and the source shown, so the reviewer looks only where it matters.",
            shot: {
              full: "assets/img/steps/large-document-extraction-3.jpg",
              alt: "A flagged tier: the validator's finding, suggested fix 22, source page 9."
            },
            features: [
              "Per-row confidence scoring with tuned thresholds and fallback logic",
              "Source-page citation on every extracted value",
              "Business-rule validators that flag what a human must look at"
            ]
          },
          {
            n: 4,
            title: "Approve and export",
            text: "The reviewer signs off the rows, and only approved data leaves for the cost or ERP system, in its own import format.",
            shot: {
              full: "assets/img/steps/large-document-extraction-4.jpg",
              alt: "After Approve all: every rate group approved, beside the agreement's rate card."
            },
            features: [
              "Split-view reviewer UI with bulk actions, auto-save and an audit trail",
              "Export to JSON, CSV or XLSX against a reference template"
            ]
          }
        ],
        industryCases: [
          {
            industry: "travel-transport",
            label: "Travel & transport",
            image: "assets/img/industries/travel-transport.jpg",
            problem: "Ground-handling agreements run to 60–100 pages, and their rate cards are keyed into the cost system by hand — 3–5 days per contract, about a month to bring a new station online. A rate keyed wrong surfaces late, at invoice matching, and ground handling carries 7–12% of an airline's direct operating cost.",
            solution: "Each agreement's rate card arrives extracted, every rate beside the page it came from, and an operator confirms it rather than reading the agreement page by page; lease and maintenance agreements take the same path. A new station opens on time and invoices match the signed rates."
          },
          {
            industry: "cross-industry",
            label: "Every industry",
            image: "assets/img/industries/cross-industry.jpg",
            problem: "Rent schedules, escalations, break options and supplier price terms sit inside long leases and agreements, keyed into the lease or procurement system by hand and rarely re-read. A missed break date keeps rent running that could have stopped, and a wrong schedule misstates the lease liability the auditors test.",
            solution: "Each lease and agreement's rents, escalations, options and price terms are extracted and cited to their clause, and the reviewer confirms them. The data loads into the lease or procurement system as the contract reads, so payments and options follow the terms signed."
          },
          {
            industry: "insurance",
            label: "Insurance",
            image: "assets/img/industries/insurance.jpg",
            problem: "Underwriting operations re-key coverage, limits, deductibles and endorsements from policy schedules into the policy system by hand. A missed or mis-keyed endorsement surfaces only at claim time, when the insurer pays outside the cover it priced.",
            solution: "Each schedule's limits, deductibles and endorsements are extracted and cited to their page, and the schedule's own list of forms shows nothing is missing. The reviewer confirms each value, so the policy system holds the cover that was sold."
          },
          {
            industry: "financial-services",
            label: "Financial services",
            image: "assets/img/industries/financial-services.jpg",
            problem: "Credit teams key covenants, margins and repayment schedules from 100-page loan agreements, and spread private borrowers' statements into the bank's template by hand. A covenant keyed wrong is found at the next test date, after lending decisions already rest on it.",
            solution: "Covenant definitions and thresholds, margin grids and repayment terms are extracted with the clause behind each, and the reviewer confirms them. The lending system then tests each loan against what its agreement actually says."
          }
        ],
        scope: {
          in: [
            "Ingestion — accept a document (PDF or DOCX, including scanned)",
            "Classification and extraction of the agreed fields against business rules",
            "Per-value source citations and per-field confidence scoring",
            "Human review and correction in the split-view UI before export",
            "Export to JSON, CSV or XLSX against a reference template"
          ],
          out: [
            "Matching or reconciliation against another system of record",
            "Non-document data sources — reference tables, catalogs or external systems, not document text",
            "Full automation without human validation — a human validates by design",
            "Write-back and system integration — delivered after the Jumpstart",
            "Native multi-language processing — English at proof of value; more is custom work",
            "Production hardening: enterprise scale, security audit, HA/DR, IAM/SSO"
          ]
        },
        caseStudy: {
          descriptor: "Riyadh Air",
          logo: "assets/img/customers/riyadh-air.svg",
          area: "Ground-handling contract management",
          industry: "travel-transport",
          status: "measured",
          metrics: [
            { value: "5–15 min a contract", label: "to extract and cite a contract's rates, ready for review" }
          ],
          story: "At Riyadh Air, ground-handling contract rates were keyed into a cost-management system by hand — 60–100-page agreements read page by page. The extraction app runs on Oracle Cloud Infrastructure with NVIDIA AI-Q: reviewers check AI-extracted rates beside the source PDF, every value cited to its page, and export the checked rates. Measured on the airline’s own agreements of up to 40 pages during the proof of value, the review on top; figures are illustrative, not contractual.",
          scope: [
            { label: "Document footprint", value: "60–100-page agreements" },
            { label: "Onboarding a new station, before", value: "About one month" },
            { label: "Human gate", value: "A reviewer approves every extracted value" }
          ],
          /* Named, so no NDA: the line keeps only its reference-call offer. */
          ndaLine: "Reference call available on request",
          downloadLabel: "Download the case summary"
        }
      },
      technology: {
        line: "Every value is cited to its page, and only the rows your reviewer approves are exported.",
        oracle: [
          { id: "oci", role: "Runs extraction on GPUs" },
          { id: "ai-database", role: "Stores extracted fields" }
        ],
        diagram: {
          source: { name: "Contract repository", note: "PDF or Word, native or scanned" },
          destinations: [
            { name: "Cost / ERP systems", note: "rates & terms" }
          ],
          toPlatform: "agreements, leases and policies",
          fromPlatform: "approved rates and terms, cited",
          platform: { label: "Oracle Cloud Infrastructure", services: "Dedicated AI Cluster (H100), OKE, Oracle Autonomous AI Database, Object Storage" },
          app: { name: "Large docs processing and review by SoftServe", note: "extraction pipeline and review screen" },
          engine: { name: "NVIDIA AI-Q Blueprint", note: "model serving and orchestration" }
        }
      },
      delivery: {
        povDuration: "8 weeks",
        scope: [
          "One document type, manual upload, core fields cited and reviewed.",
          "Live for one type: repository in, target system out.",
          "Several document types, volumes and business units."
        ],
        rows: [
          {
            area: "Documents in",
            cells: [
              { mark: "partial", text: "Manual upload of one document type, native or scanned" },
              { mark: "included", text: "Picked up from the repository" },
              { mark: "advanced", text: "Several document types and languages" }
            ]
          },
          {
            area: "Fields extracted",
            cells: [
              { mark: "partial", text: "Core fields and the most common rules for one type" },
              { mark: "included", text: "Full schema: derived charges, formulas, amendments" },
              { mark: "advanced", text: "A schema per document type" }
            ]
          },
          {
            area: "Exceptions flagged",
            cells: [
              { mark: "partial", text: "Confidence, coverage and core rule checks" },
              { mark: "included", text: "Full rule set, reference lists, required fields" },
              { mark: "advanced", text: "Checks against related documents" }
            ]
          },
          {
            area: "Review",
            cells: [
              { mark: "included", text: "Source beside the rows; approve, edit, reject; edits logged" },
              { mark: "included", text: "Roles, queues, search and filters" },
              { mark: "advanced", text: "Several teams and workflows" }
            ]
          },
          {
            area: "Data handed over",
            cells: [
              { mark: "partial", text: "Spreadsheet or JSON in the target layout" },
              { mark: "included", text: "Loaded into the target system" },
              { mark: "advanced", text: "Several target systems" }
            ]
          },
          {
            area: "Accuracy and operations",
            cells: [
              { mark: "partial", text: "Accuracy against hand-keyed answers; a sandboxed tenancy" },
              { mark: "included", text: "Corrections loop; production tenancy, single sign-on, recovery" },
              { mark: "advanced", text: "Telemetry per document type" }
            ]
          }
        ],
        advanced: "multi-type / advanced"
      }
    },
    {
      slug: "workforce-optimization",
      name: "Workforce optimization",
      contactPerson: "vlad-butenko",
      headline: { accent: "WORKFORCE", rest: "OPTIMIZATION" },
      category: "forecasting-optimization",
      categoryChip: "Forecasting & optimization",
      facet: "oci-nvidia",
      oneLiner: "The same technicians complete more jobs a day, with less driving and waiting, on a four-week plan balanced across every zone.",
      heroCaption: "What if the same team finished more jobs a day?",
      tags: ["Forecasting & optimization", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/workforce-optimization.jpg",
          alt: "An overhead field of interlocking hexagonal plates, with loose ones still settling into the pattern from above",
          focal: "50% 55%"
        }
      },
      tile: {
        outcomes: [
          "A region’s four-week plan optimized and approved in ~30 minutes, down from ~2 days",
          "Dispatchers review the plan instead of building it — then export it straight to Oracle Field Service",
          "Native Oracle Field Service integration: known endpoints, no requirement engineering"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Plans built by hand waste paid technician hours",
            text: "Dispatchers assign technicians to zones and jobs, juggling skills, absences and travel. Uneven workloads leave customers waiting while the same headcount completes fewer jobs a day."
          },
          solution: {
            headline: "Review the month in one sitting, fit in more visits a day",
            text: "The month arrives solved against every rule at once. Dispatchers see what changed and why on the map, adjust and approve, and today's technicians get through more visits a day."
          }
        },
        metrics: [
          {
            key: "planning-time",
            title: "Time to plan a region's four weeks",
            kind: "proven",
            owner: "VP of field service",
            figure: { text: "~30 min" },
            visual: {
              form: "compression",
              unit: "elapsed time",
              direction: "down",
              scale: { min: 0, max: 2880 },
              before: { value: 2880, label: "~2 days" },
              after: { value: 30, label: "~30 min" }
            },
            line: "Optimized and approved by the dispatcher, end to end."
          },
          {
            key: "jobs-per-tech",
            title: "Jobs per technician per day",
            kind: "estimated",
            owner: "VP of field service",
            figure: { text: "+4 to +10%" },
            visual: {
              form: "range",
              unit: "percent",
              direction: "up",
              scale: { min: 0, max: 15 },
              before: { value: 0, label: "current rate" },
              range: { lo: 4, hi: 10, label: "+4 to +10%" }
            },
            line: "Visits completed per working day, on today's headcount."
          }
        ],
        features: [
          "Work-zone and availability rules, with skill-based allocation",
          "Planned-vacation reallocation and same-day sickness handling",
          "Default, neighboring and cross-zone allocation",
          "Forecast-based allocation against a demand forecast you supply",
          "Commitment rules: non-movable appointments and SLA types per appointment *",
          "Multi-objective optimization with hard and soft rule weighting",
          "Dispatcher review UI: map and table views, approve, reject, re-run",
          "KPIs and analytics: productivity, utilization, travel, workload balance"
        ],
        industriesNote: "Any mobile field force planned against skills, availability and geography.",
        /* Round 20: the rules are set in step 1, so the flow is four steps. */
        steps: [
          {
            n: 1,
            title: "Load the month",
            text: "Bookings, technicians, skills, absences and zones come in from the field-service system, with the rules that apply: who may do what, where, and which appointments cannot move.",
            shot: {
              full: "assets/img/steps/workforce-optimization-1.jpg",
              alt: "The Run optimization dialog with the four-week planning file uploaded."
            },
            features: [
              "Work-zone and availability rules, with skill-based allocation",
              "Planned-vacation reallocation and same-day sickness handling",
              "Default, neighboring and cross-zone allocation",
              "Forecast-based allocation against a demand forecast you supply",
              "Commitment rules: non-movable appointments and SLA types per appointment *"
            ]
          },
          {
            n: 2,
            title: "Solve it in minutes",
            text: "Every technician, zone and job is planned against all the rules at once, weighing travel, waiting time and workload balance.",
            shot: {
              full: "assets/img/steps/workforce-optimization-2.jpg",
              alt: "The solver mid-run: input checked, rules loaded, GPU solve running."
            },
            features: ["Multi-objective optimization with hard and soft rule weighting"]
          },
          {
            n: 3,
            title: "See what changed and why",
            text: "Each change carries its reason: a vacation covered, a sick day split, a postcode picked up. The dispatcher keeps or undoes it.",
            shot: {
              full: "assets/img/steps/workforce-optimization-3.jpg",
              alt: "The solver's changes beside the zone map: a vacation covered, a sick day split."
            },
            features: ["Dispatcher review UI: map and table views, approve, reject, re-run"]
          },
          {
            n: 4,
            title: "Approve and measure",
            text: "The dispatcher approves it and sends it to the field. Jobs per technician, capacity used and wait time are read on the same formulas as today's.",
            shot: {
              full: "assets/img/steps/workforce-optimization-4.jpg",
              alt: "Plan v2 against today: jobs per technician +4.5%, capacity +3 pts."
            },
            features: ["KPIs and analytics: productivity, utilization, travel, workload balance"]
          }
        ],
        industryCases: [
          {
            industry: "manufacturing",
            label: "Manufacturing",
            image: "assets/img/industries/manufacturing.jpg",
            problem: "In-home repair of manufactured goods is planned by hand: work zones and technician allocations, region by region, juggling skills, spare parts, travel and absences. Urgent call-outs and no-shows mean re-planning the day, and visits are lost.",
            solution: "The solver plans the whole region against skills, parts, travel and existing bookings at once; the dispatcher reviews and approves, and the same technicians complete more visits a day. Market rules — working time, holidays, service commitments — are configuration, so a new region launches without a planning project."
          },
          {
            industry: "utilities",
            label: "Utilities",
            image: "assets/img/industries/utilities.jpg",
            problem: "Water, gas and electric crews are scheduled across service territories against SLAs, crew certifications and outage spikes. Planned and emergency work compete for the same capacity, and the balance a few senior dispatchers strike by hand decides which SLAs are missed.",
            solution: "Territories, certifications and SLA commitments become weighted constraints, and the plan is re-solved as the day's demand changes. Planned and emergency work are balanced against the objectives you weight, with a dispatcher approving each allocation, so fewer SLAs are missed."
          },
          {
            industry: "telecom",
            label: "Telecom & cable",
            image: "assets/img/industries/telecom.jpg",
            problem: "Install-and-repair technicians have to be routed to tight appointment windows across regions, matched to line skills. Missed windows cost customer satisfaction directly, and a new service zone waits on scarce planners, so its revenue waits too.",
            solution: "Appointment windows and line skills are written as commitment and skill rules, and the solver routes against them while minimizing travel. A new zone launches on a configuration change, so its revenue starts sooner."
          },
          {
            industry: "healthcare",
            label: "Healthcare",
            image: "assets/img/industries/healthcare.jpg",
            problem: "Medical-device and equipment service engineers are allocated to contracted assets by skill, SLA and location. Uptime on high-value machines is contractual, and an allocation worked out by hand falls behind a growing installed base, so contract penalties follow.",
            solution: "Contracted SLAs, engineer certifications and asset locations become the constraint set the solver works against, with uptime-critical commitments weighted as hard rules. The KPI readout compares the current and optimized plans, showing uptime kept and penalties avoided."
          }
        ],
        scope: {
          in: [
            "Foundational allocation with the recurring, most-typical constraints — zones, skills, planned absences",
            "Core KPIs predicted at scheduling and measured against the signed benchmark",
            "The dispatcher review UI, with approve, reject and re-run",
            "Sandboxed deployment on your own tenancy",
            "A before/after KPI readout computed identically on both plans"
          ],
          out: [
            "Oracle Field Service integration — delivered after the Jumpstart",
            "Additional data sources and BI integration — delivered after the Jumpstart",
            "The re-optimization feedback loop — delivered after the Jumpstart",
            "Live-traffic travel rules, within-day reassignment, spare-parts and crew-based assignment — on the roadmap"
          ]
        },
        caseStudy: {
          descriptor: "A global home-appliance manufacturer",
          area: "Field-service operations across three countries",
          industry: "manufacturing",
          status: "modeled",
          metrics: [
            { value: "+4.5% productivity", label: "median gain in jobs per technician per day, optimized against the current plan" },
            { value: "~5x", label: "return within three years on the modeled rollout" }
          ],
          story: "Dispatchers planned a residential appliance-repair field force by hand — postcode-based work zones and technician allocations, region by region. NVIDIA cuOpt on Oracle Cloud Infrastructure was run against the customer’s own historical operations data with dispatcher approval in the loop: 83% of the 12 modeled simulations came out positive, and dispatcher productivity improved 15–20% during the pilot. Figures are forecast from those simulations against the customer’s own historical baseline; illustrative, not contractual.",
          scope: [
            { label: "Duration", value: "Three months" },
            { label: "Data footprint", value: "Historical operations data" },
            { label: "Constraints modeled", value: "Around thirty" }
          ],
          ndaLine: "Customer under NDA · reference call available on request",
          downloadLabel: "Download the case summary"
        }
      },
      technology: {
        line: "Nothing reaches the field until a dispatcher approves the plan; it all runs in your own tenancy.",
        oracle: [
          { id: "oci", role: "Dedicated GPU cluster" },
          { id: "fusion-field-service", role: "Bookings in, allocations out" }
        ],
        diagram: {
          source: { name: "Oracle Fusion Field Service", note: "field workforce & assignments" },
          destinations: [],
          toPlatform: "technician data, default allocations",
          fromPlatform: "optimized allocations: zones, visits",
          platform: { label: "Oracle Cloud Infrastructure", services: "Dedicated AI cluster" },
          app: { name: "Workforce optimization by SoftServe", note: "optimization engine and dispatcher UI" },
          engine: { name: "NVIDIA cuOpt", note: "GPU-accelerated solver" }
        }
      },
      delivery: {
        povDuration: "8 weeks",
        scope: [
          "Limited setup and optimized schedules with manual data import to prove value.",
          "Full setup, data integration and launch at one location.",
          "Solution scaling across heterogeneous markets & regions."
        ],
        rows: [
          {
            area: "Optimization rules & guardrails",
            cells: [
              { mark: "partial", text: "Foundational allocation with the recurring, most-typical constraints: zones, skills, planned absences" },
              { mark: "included", text: "Advanced allocation with all operational complexities: urgent jobs, crews, SLAs, inventory coupling" },
              { mark: "advanced", text: "Multiple region-specific optimization-rule configurations" }
            ]
          },
          {
            area: "Re-optimization & feedback loop",
            cells: [
              { mark: "none" },
              { mark: "included", text: "Feedback-driven re-optimization with alternative allocation options" },
              { mark: "advanced", text: "Multiple region-specific (re-)optimization workflows" }
            ]
          },
          {
            area: "Analytics and efficiency KPIs",
            cells: [
              { mark: "included", text: "Core KPIs (predicted at scheduling per benchmarks)" },
              { mark: "included", text: "KPIs with an execution-data feedback loop and custom analytics" },
              { mark: "advanced", text: "Multiple region-specific KPI sets" }
            ]
          },
          {
            area: "Oracle Fusion Field Service integration",
            cells: [
              { mark: "none" },
              { mark: "included", text: "In: staff, availability, booking data; out: allocations; in: factual durations & times" },
              { mark: "advanced", text: "Multiple region-specific integrations" }
            ]
          },
          {
            area: "Additional data sources & BI integration",
            cells: [
              { mark: "none" },
              {
                mark: "included",
                text: "Up to five typical integrations: booking system, inventory for parts availability, HR/WFM for people availability, demand forecasting, BI"
              },
              { mark: "advanced", text: "Multiple region-specific integration landscapes" }
            ]
          },
          {
            area: "Deployment",
            cells: [
              { mark: "partial", text: "Sandboxed" },
              { mark: "included", text: "Enterprise-integrated (dedicated landing zone, IAM, observability)" },
              { mark: "advanced", text: "Enterprise-integrated, multi-zone" }
            ]
          }
        ],
        advanced: "multi-region / advanced"
      }
    },
    {
      slug: "cross-system-erp-qa",
      name: "Cross-system ERP Q&A",
      contactPerson: "oleksii-orlov",
      headline: { accent: "CROSS-SYSTEM", rest: "ERP Q&A" },
      category: "knowledge-analytics",
      categoryChip: "Enterprise knowledge & analytics",
      facet: ["oracle-ai-lakehouse", "oracle-ai-data-platform"],
      oneLiner: "Managers get answers across the ERP and CRM on their own, while the decision is still open, instead of weeks later in a report.",
      heroLine: "Which late orders hurt our best accounts?",
      badges: ["ERP + CRM + THE SYSTEMS AROUND THEM", "PREBUILT PIPELINES", "ANSWERS IN MINUTES"],
      tags: ["Enterprise knowledge & analytics", "AI Lakehouse", "AI Data Platform"],
      hero: {
        image: {
          file: "assets/img/heroes/cross-system-erp-qa.jpg",
          alt: "Many parallel metal ribs sweeping together into one continuous curved surface",
          focal: "50% 50%"
        }
      },
      tile: {
        outcomes: [
          "Routine answers without report requests",
          "One decision domain shaped into certified views, with sensitive fields masked by role",
          "A governed foundation that persists after the proof: certified views, definitions and security policies you keep"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "The operations lead has to act before the numbers arrive",
            text: "Orders sit in the ERP, customers in the CRM, deliveries with carriers. An operations lead needs all three, files a report request, and decides blind, risking the best accounts."
          },
          solution: {
            headline: "Ask once, get one ranked answer in minutes",
            text: "The question is settled over every system it spans: money at risk per customer, and the action to take. The lead acts in time and keeps the best accounts."
          }
        },
        metrics: [
          {
            key: "queue-time",
            title: "Time an answer waits in the BI queue",
            kind: "estimated",
            owner: "VP of commercial operations",
            figure: { prefix: "from", text: "weeks" },
            visual: {
              form: "compression",
              unit: "elapsed time",
              direction: "down",
              scale: { min: 0, max: 336 },
              before: { value: 336, label: "weeks" },
              after: { value: 0.1, label: "minutes" }
            },
            line: "From asking to a ranked list the team can act on."
          },
          {
            key: "data-prep",
            title: "Data-team time spent preparing data",
            kind: "estimated",
            owner: "Head of data and analytics",
            figure: { prefix: "from", text: "~40%" },
            visual: {
              form: "baseline",
              unit: "percent of a data team's week",
              direction: "down",
              scale: { min: 0, max: 100 },
              before: { value: 40, label: "~40%" }
            },
            line: "Pulling and cleaning extracts before anyone gets an answer."
          }
        ],
        features: [
          "Prebuilt pipelines from Oracle applications — no extract engineering",
          "One or two non-Oracle sources joined in, by link or by pipeline",
          "Certified views for one decision domain, on signed-off definitions",
          "Plain-English question answering over the governed schema",
          "Two to three operational dashboards over the joined data",
          "Sensitive fields masked by role, enforced in the data layer",
          "A governed foundation that persists after the proof"
        ],
        industriesNote: "The same two pains in every industry, regardless of stack — what varies is the system landscape.",
        steps: [
          {
            n: 1,
            title: "Ask the question",
            text: "An operations lead types the question as they would ask a colleague: which orders are at risk this week, and what they are worth.",
            shot: {
              full: "assets/img/steps/cross-system-erp-qa-1.jpg",
              alt: "The question asked in Agent Hub; the order agent reads three ERPs."
            },
            features: ["Plain-English question answering over the governed schema"]
          },
          {
            n: 2,
            title: "Every system is read",
            text: "Order lines, customer tiers, stock, credit holds and carrier scans are read together from the systems that hold them, as they are.",
            shot: {
              full: "assets/img/steps/cross-system-erp-qa-2.jpg",
              alt: "Data Studio's Live Feed: the sources feeding the lakehouse, with freshness."
            },
            features: [
              "Prebuilt pipelines from Oracle applications — no extract engineering",
              "One or two non-Oracle sources joined in, by link or by pipeline"
            ]
          },
          {
            n: 3,
            title: "One answer, with the money",
            text: "Late lines come back as one ranked list with the cause, the revenue at risk and the accounts exposed, on definitions the business signed off.",
            shot: {
              full: "assets/img/steps/cross-system-erp-qa-3.jpg",
              alt: "Recommendations: revenue at risk USD 4.18 M, 9 tier-A accounts exposed."
            },
            features: [
              "Certified views for one decision domain, on signed-off definitions",
              "Two to three operational dashboards over the joined data"
            ]
          },
          {
            n: 4,
            title: "Decide and act",
            text: "Each proposed action becomes a task for its owner; sensitive fields stay hidden by role, and every answer is logged.",
            shot: {
              full: "assets/img/steps/cross-system-erp-qa-4.jpg",
              alt: "Why the lines are late, and four proposed actions, each assigned as a task."
            },
            features: [
              "Sensitive fields masked by role, enforced in the data layer",
              "A governed foundation that persists after the proof"
            ]
          }
        ],
        industryCases: [
          {
            industry: "cross-industry",
            label: "Every industry",
            image: "assets/img/industries/cross-industry.jpg",
            problem: "The same two pains turn up in every sector, whatever the stack. Every answer is a project: the BI backlog runs in weeks, so the business answers itself in a spreadsheet, and the same KPI comes back as two different numbers from two dashboards. Every acquisition and new application adds another island, and decisions are made on numbers nobody trusts.",
            solution: "The join is done once, in the data, and every question reads from it: one governed layer under the applications, filled by feeds that already exist, with plain-English questions on top. What shapes the work is the system landscape, so the same shape fits wherever the applications sit. Answers arrive before the decision, one number per KPI."
          },
          {
            industry: "manufacturing",
            label: "Manufacturing",
            image: "assets/img/industries/manufacturing.jpg",
            problem: "Supplier spend sits in the ERP, supplier performance in a second system and contracts in a third. A procurement lead asking which suppliers are driving the overrun files a report request, and the answer lands after the negotiation, with the overrun locked into the new contract.",
            solution: "The procurement lead asks purchase-order, invoice-status and supplier-spend questions in plain language over ERP data joined with the systems around it, on the certified views the dashboards use. The overrun comes out in the negotiation, before the contract is signed."
          },
          {
            industry: "logistics",
            label: "Logistics & supply chain",
            image: "assets/img/industries/logistics.jpg",
            problem: "The ERP knows orders and invoices, the CRM knows customers, and carriers, e-commerce and spreadsheets know the rest. A question as ordinary as which delayed orders are hurting the best accounts crosses two systems or more, lands in a queue, and comes back after the SLA penalty is already due.",
            solution: "Those sources are joined into one governed layer, and an operations lead slices SLA, backlog and throughput metrics without waiting on a data engineer, with sensitive fields masked by role. Delayed orders for the best accounts are expedited before the penalty falls due."
          }
        ],
        scope: {
          in: [
            "Prebuilt Oracle application pipelines switched on",
            "One or two non-Oracle sources linked or landed alongside",
            "One decision domain shaped into certified views",
            "Plain-English Q&A plus two to three operational dashboards",
            "Masking and row-level access enforced in the data layer"
          ],
          out: [
            "Live production integration — after the Jumpstart",
            "More sources and more decision domains — after the Jumpstart",
            "Production SLAs — after the Jumpstart",
            "Multi-entity rollout and per-region governance — at scale",
            "Write-back to the source applications: the system retrieves, it does not act"
          ]
        },
        caseStudy: null
      },
      technology: {
        line: "A managed service in your own tenancy; governance sits in the data layer, not in the prompt.",
        oracle: [
          { id: "ai-lakehouse", role: "Governed layer, answers questions" },
          { id: "ai-data-platform", role: "Registers the governed layer" },
          { id: "fusion-erp", role: "ERP data, prebuilt pipelines" }
        ],
        diagram: {
          source: { name: "Oracle Fusion Cloud ERP", note: "plus one or two other sources, read-only" },
          destinations: [
            { name: "Business teams", note: "plain-language answers, certified views, dashboards" }
          ],
          toPlatform: "ERP data through prebuilt pipelines",
          fromPlatform: "answers and dashboards over the governed model",
          platform: { label: "Oracle Autonomous AI Lakehouse", services: "governed layer, masking, row-level policies, SQL firewall" },
          app: { name: "Cross-system ERP Q&A by SoftServe", note: "certified views, question set, dashboards" },
          engine: { name: "Oracle Select AI", note: "natural-language querying, Select AI Agent" }
        }
      },
      delivery: {
        povDuration: "4 weeks",
        scope: [
          "One use case, up to three sources; the decision domain answered in plain language.",
          "Live integration, more sources and decision domains, production SLAs.",
          "Multi-entity rollout, with per-region governance and definitions."
        ],
        rows: [
          {
            area: "Connect",
            cells: [
              { mark: "partial", text: "Up to three sources: Oracle application data through prebuilt pipelines; other sources by link or pipeline, read-only" },
              { mark: "included", text: "Live integration; more sources" },
              { mark: "advanced", text: "Every entity's sources connected" }
            ]
          },
          {
            area: "Model",
            cells: [
              { mark: "included", text: "One decision domain: certified views, business definitions signed off with the owner" },
              { mark: "included", text: "More decision domains" },
              { mark: "advanced", text: "Per-region definitions" }
            ]
          },
          {
            area: "Govern",
            cells: [
              { mark: "included", text: "Masking, row-level access and the SQL firewall, enforced in the data layer" },
              { mark: "included", text: "The same policies over every added source and domain" },
              { mark: "advanced", text: "Per-region governance" }
            ]
          },
          {
            area: "Answer",
            cells: [
              { mark: "included", text: "Plain-language Q&A over the agreed question set; two to three operational dashboards" },
              { mark: "included", text: "Answers over each added domain" },
              { mark: "advanced", text: "One assistant across the rollout" }
            ]
          },
          {
            area: "Deployment",
            cells: [
              { mark: "partial", text: "Managed service in your own tenancy: OCI, or Autonomous inside AWS, Azure or Google Cloud" },
              { mark: "included", text: "Production SLAs" },
              { mark: "advanced", text: "Multi-entity rollout" }
            ]
          }
        ],
        advanced: "multi-entity / advanced"
      }
    },
    {
      slug: "business-metrics-qa",
      name: "Business metrics Q&A",
      contactPerson: "oleksii-orlov",
      headline: { accent: "BUSINESS", rest: "METRICS Q&A" },
      category: "knowledge-analytics",
      categoryChip: "Enterprise knowledge & analytics",
      facet: ["oracle-ai-lakehouse", "oracle-ai-data-platform"],
      oneLiner: "Every team asks in plain words and gets the same number for the same metric, wherever the data sits.",
      heroLine: "Answers in seconds, not a week of extracts.",
      badges: ["MULTI-CLOUD", "ON-PREM TOO", "NO MIGRATION"],
      tags: ["Enterprise knowledge & analytics", "AI Lakehouse", "AI Data Platform"],
      hero: {
        image: {
          file: "assets/img/heroes/business-metrics-qa.jpg",
          alt: "Rolling waves of fine blue data points, brighter points picked out along the ridges",
          focal: "50% 52%"
        }
      },
      tile: {
        outcomes: [
          "Cross-cloud answers in seconds, under your access rules",
          "The answer layer moves to your data — your data does not move to it",
          "A governed gold layer that persists after the proof: definitions and security policies you keep"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Finance waits for one group number and gets two back",
            text: "Sales sit in one cloud, stock in another, the ledger on premises. A CFO's revenue-by-product-line question becomes an engineering ticket, each team answers differently, and the board sees two figures."
          },
          solution: {
            headline: "One figure from every cloud, and no data moved to get it",
            text: "Finance types the question and receives the answer on the group's signed-off definition, from the systems it already runs, under their access rules, in time for the board."
          }
        },
        metrics: [
          {
            key: "extracts",
            title: "Extracts built per request",
            kind: "estimated",
            owner: "Head of data engineering",
            figure: { text: "3 → 0" },
            visual: {
              form: "dumbbell",
              unit: "extracts per question",
              direction: "down",
              scale: { min: 0, max: 3 },
              before: { value: 3, label: "3" },
              after: { value: 0, label: "0" }
            },
            line: "A data team's pulls and copies, replaced by one query run in place."
          },
          {
            key: "time-to-answer",
            title: "Time to a group-wide figure",
            kind: "estimated",
            owner: "Chief financial officer",
            figure: { prefix: "from", text: "a week" },
            visual: {
              form: "compression",
              unit: "elapsed time",
              direction: "down",
              scale: { min: 0, max: 168 },
              before: { value: 168, label: "a week" },
              after: { value: 0.1, label: "minutes" }
            },
            line: "Revenue, churn or inventory, all regions, on one agreed definition."
          }
        ],
        features: [
          "Catalog federation: mount the Iceberg catalogs you already run",
          "Database links to the systems not in a catalog, on-prem included",
          "A governed gold layer with definitions the organization signs off",
          "Plain-English question answering via Select AI over that layer",
          "Converged data in one database: relational, JSON, spatial, graph, vector",
          "Role-scoped answers and a full audit trail, enforced in the data layer",
          "Zero data movement — queries run where the data lives"
        ],
        industriesNote: "The same two pains in every industry, regardless of stack — what varies is the data estate.",
        steps: [
          {
            n: 1,
            title: "Ask across every cloud",
            text: "A finance lead asks for revenue by product line, all regions, this month against plan. The catalogs and databases already in place are connected as they are.",
            shot: {
              full: "assets/img/steps/business-metrics-qa-1.jpg",
              alt: "The Ask bar with the revenue question and three connected sources."
            },
            features: [
              "Catalog federation: mount the Iceberg catalogs you already run",
              "Database links to the systems not in a catalog, on-prem included",
              "Zero data movement — queries run where the data lives"
            ]
          },
          {
            n: 2,
            title: "One agreed definition",
            text: "Net revenue means one thing, signed off by group finance, and every result uses it, so two dashboards stop disagreeing.",
            shot: {
              full: "assets/img/steps/business-metrics-qa-2.jpg",
              alt: "The net revenue definition, version 3, signed off by Group FP&A."
            },
            features: [
              "A governed gold layer with definitions the organization signs off",
              "Converged data in one database: relational, JSON, spatial, graph, vector"
            ]
          },
          {
            n: 3,
            title: "The answer, by role",
            text: "The table and chart come back in seconds, showing each person only the regions and fields their role allows.",
            shot: {
              full: "assets/img/steps/business-metrics-qa-3.jpg",
              alt: "The answer as table and chart, two columns masked for this role."
            },
            features: ["Plain-English question answering via Select AI over that layer"]
          },
          {
            n: 4,
            title: "Traced and reused",
            text: "Who asked, what was read and how it was computed are kept, so an auditor can retrace any answer and the next question runs on the same foundation.",
            shot: {
              full: "assets/img/steps/business-metrics-qa-4.jpg",
              alt: "The audit entry: who asked, the sources read, the query, 4 s."
            },
            features: ["Role-scoped answers and a full audit trail, enforced in the data layer"]
          }
        ],
        industryCases: [
          {
            industry: "cross-industry",
            label: "Every industry",
            image: "assets/img/industries/cross-industry.jpg",
            problem: "Two pains recur whatever the sector. A cross-cloud question takes a data engineer, three extracts and a week, so the business answers itself in a spreadsheet and decides on numbers nobody reconciles. Q&A pilots die in security review, because nobody can prove what they can see or show, or tell an auditor who saw what, so the savings never arrive.",
            solution: "One governed answer layer mounts the catalogs in place and links the sources outside them, then answers under the access rules those systems enforce. What shapes the work is the data estate, so the same shape fits wherever the data sits. Security signs off and the extracts stop."
          },
          {
            industry: "retail",
            label: "Retail",
            image: "assets/img/industries/retail.jpg",
            problem: "Sales sit in one platform, stock in another, promotions in a third. A merchandiser comparing sales by SKU, region and promotion waits on an extract per system, so the next promotion runs before the last one's margin is known.",
            solution: "A merchandiser asks the comparison in plain language and gets it back across every connected source, with no data moved, on the definitions the organization signed off. Two dashboards stop disagreeing, and the next promotion is set knowing the last one's margin."
          },
          {
            industry: "manufacturing",
            label: "Manufacturing",
            image: "assets/img/industries/manufacturing.jpg",
            problem: "Revenue, inventory and churn questions span plants, regions and the systems that came with each acquisition. Each platform has its own catalog, its own access rules and its own team, so no single figure covers the group, and inventory is set plant by plant on last month's numbers, tying up cash.",
            solution: "The catalogs are mounted and the remaining sources linked, including on-prem, with the answer layer moving to wherever the data sits. Plant managers ask across all of it in plain language and set inventory on one group figure, freeing cash."
          }
        ],
        scope: {
          in: [
            "Two to three existing catalogs mounted, one on-prem database linked",
            "A small governed model: business definitions, masking, row-level access",
            "An assistant answering an agreed 30-question set across every connected source",
            "Accuracy tuned live with your analysts",
            "Zero data movement — queries run where the data lives"
          ],
          out: [
            "Migrating or copying data into the platform — by design",
            "Live production integration and more catalogs — after the Jumpstart",
            "Additional decision domains and production SLAs — after the Jumpstart",
            "Multi-entity rollout and per-region governance — at scale",
            "Write-back to the source systems: the system retrieves, it does not act"
          ]
        },
        caseStudy: null
      },
      technology: {
        line: "Nothing is migrated or copied: queries run where the data lives, in whichever cloud you prefer.",
        oracle: [
          { id: "ai-lakehouse", role: "Governed gold layer" },
          { id: "ai-data-platform", role: "Registers the gold layer" }
        ],
        diagram: {
          source: { name: "Existing catalogs and databases", note: "Iceberg catalogs mounted, databases linked, read-only" },
          destinations: [
            { name: "Analysts", note: "plain-language answers and charts" }
          ],
          toPlatform: "catalogs mounted, databases linked, queried in place",
          fromPlatform: "one answer across every connected source",
          platform: { label: "Oracle Autonomous AI Lakehouse", services: "governed gold layer, business definitions, masking, SQL firewall" },
          app: { name: "Business metrics Q&A by SoftServe", note: "gold model, definitions, 30-question set, tuning" },
          engine: { name: "Oracle Select AI", note: "natural-language questions over the gold layer" }
        }
      },
      delivery: {
        povDuration: "4 weeks",
        scope: [
          "One use case, up to three sources: an assistant answering an agreed 30-question set.",
          "Live integration, more catalogs, databases and decision domains, production SLAs.",
          "Multi-entity rollout, with per-region governance and definitions."
        ],
        rows: [
          {
            area: "Mount",
            cells: [
              { mark: "partial", text: "Two to three existing catalogs mounted, one on-premises database linked, read-only" },
              { mark: "included", text: "Live integration; more catalogs and databases" },
              { mark: "advanced", text: "Every entity's catalogs and databases" }
            ]
          },
          {
            area: "Model",
            cells: [
              { mark: "included", text: "A governed gold model with its business definitions, tuned with your analysts" },
              { mark: "included", text: "More decision domains" },
              { mark: "advanced", text: "Per-region definitions" }
            ]
          },
          {
            area: "Govern",
            cells: [
              { mark: "included", text: "Masking, row-level access and the SQL firewall, in the data layer" },
              { mark: "included", text: "The same policies over every added catalog and database" },
              { mark: "advanced", text: "Per-region governance" }
            ]
          },
          {
            area: "Answer",
            cells: [
              { mark: "included", text: "An assistant answering an agreed 30-question set across every connected source" },
              { mark: "included", text: "Answers over each added domain" },
              { mark: "advanced", text: "One assistant across the rollout" }
            ]
          },
          {
            area: "Deployment",
            cells: [
              { mark: "partial", text: "Managed service in whichever cloud you prefer; nothing migrated or copied" },
              { mark: "included", text: "Production SLAs" },
              { mark: "advanced", text: "Multi-entity rollout" }
            ]
          }
        ],
        advanced: "multi-entity / advanced"
      }
    },

    {
      slug: "fleet-route-optimization",
      name: "Fleet route optimization",
      contactPerson: "oleksii-orlov",
      headline: { accent: "Fleet route", rest: "optimization" },
      category: "forecasting-optimization",
      categoryChip: "Forecasting & optimization",
      facet: "oci-nvidia",
      oneLiner: "Lowers the cost of every field visit: each van’s day planned around booked slots, engineer skills and electric-van charging.",
      heroCaption: "What if the same fleet did more work for less?",
      tags: ["Forecasting & optimization", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/fleet-route-optimization.jpg",
          alt: "A perforated metal lattice rolling away in long waves, rows of open cells running off toward the horizon",
          focal: "50% 50%"
        }
      },
      tile: {
        outcomes: [
          "Fewer miles, less paid time at chargers, fewer second visits",
          "More booked work from the same fleet, without new hires or vans",
          "The saving measured on your own past days before a live route changes"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Every extra mile, charger wait and missed slot is paid for",
            text: "Planners route hundreds of vans by hand around booked windows, skills and, for electric vans, charging. Every wasted mile, idle hour and repeat trip is money spent."
          },
          solution: {
            headline: "See the saving on your own past days first",
            text: "Your days are replayed and planned again around windows, skills and battery range. Operations and finance see cost per visit, jobs per engineer and missed slots before any route changes."
          }
        },
        metrics: [
          {
            key: "cost-per-visit",
            title: "Cost per completed visit",
            kind: "estimated",
            owner: "Chief operating officer",
            figure: { text: "−5 to −10%" },
            visual: {
              form: "range",
              unit: "percent of cost per visit",
              direction: "down",
              scale: { min: 0, max: 15 },
              before: { value: 0, label: "current cost" },
              range: { lo: 5, hi: 10, label: "−5 to −10%" }
            },
            line: "Driving, charging time and overtime, at your own rates."
          },
          {
            key: "road-time",
            title: "Unproductive driving per engineer",
            kind: "estimated",
            owner: "Director of field operations",
            figure: { text: "up to 1 h a day" },
            visual: {
              form: "baseline",
              unit: "minutes per engineer per day",
              direction: "down",
              scale: { min: 0, max: 90 },
              before: { value: 60, label: "up to 1 h a day" }
            },
            line: "Hours at the wheel that produce no billable work."
          }
        ],
        features: [
          "Real past days replayed from Field Service, telematics and charging records",
          "Replay checked against actual visits, journey times and outcomes",
          "Booked slots, engineer skills and job priorities in one GPU solve",
          "Electric and combustion vans planned together",
          "Charging stops placed where they cost no visit, every route battery-checked",
          "Visits that cannot be served returned with the reason",
          "The day as it ran beside the re-plan, route by route",
          "Approved routes and charging stops sent to Oracle Fusion Field Service *"
        ],
        industriesNote: "Any van fleet that visits customers against booked slots, especially one going electric.",
        steps: [
          {
            n: 1,
            title: "Replay a real day",
            text: "A past day is rebuilt van by van from the field-service, telematics and battery records, and checked against what actually happened.",
            shot: {
              full: "assets/img/steps/fleet-route-optimization-1.jpg",
              alt: "The replayed day checked: 72 of 72 visits matched, journeys within 6%."
            },
            features: [
              "Real past days replayed from Field Service, telematics and charging records",
              "Replay checked against actual visits, journey times and outcomes"
            ]
          },
          {
            n: 2,
            title: "Plan every route",
            text: "It is planned again: every booked slot kept, every job on someone with the right skills, and the charging stop where it costs nothing.",
            shot: {
              full: "assets/img/steps/fleet-route-optimization-2.jpg",
              alt: "The Changes tab: each change with its rule and effect, beside the re-plan rules."
            },
            features: [
              "Booked slots, engineer skills and job priorities in one GPU solve",
              "Electric and combustion vans planned together",
              "Charging stops placed where they cost no visit, every route battery-checked",
              "Visits that cannot be served returned with the reason"
            ]
          },
          {
            n: 3,
            title: "See what it saves",
            text: "The day as it ran sits beside the re-plan: cost per visit, visits per engineer, missed slots, down to each engineer and the reason for each change.",
            shot: {
              full: "assets/img/steps/fleet-route-optimization-3.jpg",
              alt: "Cost per visit €64.41 to €56.96, visits per engineer 5.50 to 5.92."
            },
            features: ["The day as it ran beside the re-plan, route by route"]
          },
          {
            n: 4,
            title: "Send it to dispatch",
            text: "A dispatcher approves the changes, and the routes and charging stops go to the field-service system in its own import format.",
            shot: {
              full: "assets/img/steps/fleet-route-optimization-4.jpg",
              alt: "The Field Service import: 10 approved changes, 71 visits, 3 charging stops."
            },
            features: ["Approved routes and charging stops sent to Oracle Fusion Field Service *"]
          }
        ],
        industryCases: [
          {
            industry: "telecom",
            label: "Telecom & cable",
            image: "assets/img/industries/telecom.jpg",
            problem: "Engineers installing and repairing broadband and TV lose hours between booked slots. A late arrival means a customer who took the day off, and often a second visit.",
            solution: "Each engineer’s day is ordered around booked slots and the skills each job needs, with charging fitted where it costs no visit. Fewer miles and fewer second visits leave room for more booked work per engineer."
          },
          {
            industry: "utilities",
            label: "Utilities",
            image: "assets/img/industries/utilities.jpg",
            problem: "Meter fitters and repair crews work to booked or regulated windows. Gas or electrical work can only go to an engineer holding the right certificate, and a wrong match is a wasted trip.",
            solution: "Jobs go to certified engineers inside their windows. Depot and home charging for electric vans is planned in, so crews spend the day on jobs rather than on the road."
          },
          {
            industry: "construction",
            label: "Construction & engineering",
            image: "assets/img/industries/construction.jpg",
            problem: "Technicians covering lifts, heating and fire systems across many sites juggle contract response times with planned maintenance. A missed response time can cost a penalty under the contract.",
            solution: "Call-outs and planned visits are routed together, weighted by each contract’s response time. Urgent work is reached in time, so no penalty is paid."
          },
          {
            industry: "logistics",
            label: "Logistics & supply chain",
            image: "assets/img/industries/logistics.jpg",
            problem: "Drivers run electric vans against promised delivery windows. A route that misjudges range ends at a charger; its missed drops are driven twice.",
            solution: "Routes carry the delivery windows and a battery check on every leg. Each van finishes its drops with the reserve intact, and fewer drops roll over to the next day."
          }
        ],
        scope: {
          in: [
            "A few real past days of one region, replayed and checked against what happened",
            "Route planning with booked slots, skills and job priorities",
            "One charging stop per shift, with the battery check on every electric route",
            "Cost per visit, visits per engineer and missed appointments, for the day as it ran and the re-plan",
            "Sandboxed deployment on your own tenancy"
          ],
          out: [
            "Write-back to Oracle Fusion Field Service — delivered after the Jumpstart",
            "Live traffic and charger data — delivered after the Jumpstart",
            "Re-planning during the day as jobs overrun — delivered at Scaling",
            "Queueing at shared chargers — on the roadmap"
          ]
        },
        caseStudy: null
      },
      technology: {
        line: "Tested on your own past days, in your tenancy; a dispatcher approves every change before it lands.",
        oracle: [
          { id: "oci", role: "Hosts app and solver" },
          { id: "fusion-field-service", role: "Jobs in, routes out" }
        ],
        diagram: {
          source: { name: "Oracle Fusion Field Service", note: "with fleet telematics, traffic and charger data" },
          destinations: [],
          toPlatform: "jobs, windows, engineers, skills",
          fromPlatform: "re-planned routes, charging stops, unassigned visits",
          platform: { label: "Oracle Cloud Infrastructure", services: "GPU instance and Kubernetes" },
          app: { name: "Fleet route optimization by SoftServe", note: "replay, charging stops, battery check, compare" },
          engine: { name: "NVIDIA cuOpt", note: "GPU route solve, charging stops included" }
        }
      },
      delivery: {
        povDuration: "11 weeks",
        scope: [
          "One region, a handful of real days, files in and out: prove the re-plan beats the real day.",
          "Wired into dispatch: Oracle Fusion Field Service in, recommended routes back for dispatcher approval.",
          "Every region, re-planned during the day, savings in money."
        ],
        rows: [
          {
            area: "Data and replay",
            cells: [
              { mark: "partial", text: "Historic exports for a few days in one region; calibrated replay" },
              { mark: "included", text: "Live read from Oracle Fusion Field Service; live traffic" },
              { mark: "advanced", text: "Every region, every day" }
            ]
          },
          {
            area: "Route planning",
            cells: [
              { mark: "included", text: "Windows, skills, priorities, mixed fleet; unassigned visits with reasons" },
              { mark: "included", text: "Re-plans on the dispatcher's request" },
              { mark: "advanced", text: "Re-planning during the day on disruption" }
            ]
          },
          {
            area: "EV and charging",
            cells: [
              { mark: "partial", text: "One charging stop per shift; battery check on every route" },
              { mark: "included", text: "Several stops per shift; live charger data" },
              { mark: "advanced", text: "Queueing at shared chargers" }
            ]
          },
          {
            area: "Comparison and decision",
            cells: [
              { mark: "included", text: "Actual, replayed and re-planned side by side; decision pack" },
              { mark: "included", text: "The same metrics tracked on live days" },
              { mark: "advanced", text: "Savings in money and carbon" }
            ]
          },
          {
            area: "Dispatch and operations",
            cells: [
              { mark: "none", text: "Reports only; nothing written back" },
              { mark: "included", text: "Dispatcher review, write-back to Oracle Fusion Field Service; sign-in, roles, audit" },
              { mark: "advanced", text: "Per-region dispatch rules and run telemetry" }
            ]
          }
        ],
        advanced: "multi-region / advanced"
      }
},

    {
  "slug": "repair-or-replace-decisions",
  "name": "Repair-or-replace decisions",
  "contactPerson": "oleksii-orlov",
  "headline": { "accent": "Repair-or-replace", "rest": "decisions" },
  "category": "video-image",
  "categoryChip": "Video & image intelligence",
  "facet": "oci-nvidia",
  "oneLiner": "A replacement paid for only when the rules require one, and the right job booked first time: repair-or-replace calls on damaged vehicles, containers and equipment, measured from photos.",
  "heroCaption": "What if a wrong call were caught before it cost anything?",
  "tags": ["Video & image intelligence", "OCI + NVIDIA NeMo"],
  "hero": {
    "image": {
      "file": "assets/img/heroes/repair-or-replace-decisions.jpg",
      "alt": "Fine glassy ribs sweeping over a curved form in the dark, a thin line of light caught along each ridge",
      "focal": "60% 50%"
    }
  },
  "tile": {
    "outcomes": [
      "Needless replacements caught before they are funded, the price gap saved each time",
      "The job done once, with the right part and slot on the first visit",
      "Every call keeps its rule, measurement and reason, so disputes are answered from the record"
    ]
  },
  "overview": {
    "problemSolution": {
      "problem": {
        "headline": "Repair or replace, decided by eye from a photo",
        "text": "Call agents, depot surveyors and claims handlers judge from photos whether a windscreen, a container panel or a body panel is repaired or replaced. Guessing costs money both ways."
      },
      "solution": {
        "headline": "Fewer parts replaced needlessly, fewer jobs done twice",
        "text": "The inspector sees the measured damage, the market's rule and the recommended call, then confirms or overrules it. The payer's replacement bill and the operator's repeat visits both fall."
      }
    },
    "metrics": [
      {
        "key": "needless-replacements",
        "title": "Needless replacements",
        "kind": "estimated",
        "owner": "Head of claims, on the payer's side",
        "figure": { "text": "3.0 → 2.4%" },
        "visual": {
          "form": "dumbbell",
          "unit": "share of remediation decisions",
          "direction": "down",
          "scale": { "min": 0, "max": 4 },
          "before": { "value": 3, "label": "3.0%" },
          "after": { "value": 2.4, "label": "2.4%" }
        },
        "line": "Parts swapped where a repair would have held; the payer funds them."
      },
      {
        "key": "repeat-visits",
        "title": "Repeat visits for the same damage",
        "kind": "estimated",
        "owner": "Network operations director",
        "figure": { "text": "1.5 → 1.2%" },
        "visual": {
          "form": "dumbbell",
          "unit": "share of repairs",
          "direction": "down",
          "scale": { "min": 0, "max": 2 },
          "before": { "value": 1.5, "label": "1.5%" },
          "after": { "value": 1.2, "label": "1.2%" }
        },
        "line": "Repairs that fail and come back, absorbed by the operator."
      },
      {
        "key": "saving-per-call",
        "title": "Saving per needless replacement avoided",
        "kind": "estimated",
        "owner": "Head of claims, on the payer's side",
        "figure": { "text": "about $250" },
        "visual": {
          "form": "compression",
          "unit": "cost of one windscreen call",
          "direction": "down",
          "scale": { "min": 0, "max": 350 },
          "before": { "value": 350, "label": "$350" },
          "after": { "value": 99, "label": "$99" },
          "gap": "Saving"
        },
        "line": "A windscreen replaced where a repair would have met the limit."
      }
    ],
    "features": [
      "Capture requests sent from a booking or claim *",
      "Guided capture with a scale anchor, so size can be measured *",
      "Asset identified from its own markings",
      "Damage located across frames and classified against your taxonomy *",
      "Each damage measured against the limit that governs it *",
      "Repair, replace or refer, with a confidence attached",
      "Rule, frame and measurement cited on every call *",
      "Reviewer workspace with override, a captured reason and a decision record *"
    ],
    "industriesNote": "For the network, depot, branch or maintenance organization that makes the call and carries a wrong one, and for the insurer, lessor or fleet owner that funds the remedy.",
    "steps": [
      {
        "n": 1,
        "title": "Measure the damage",
        "text": "The photos identify the item, locate each damage and measure it against the limit that governs it; unusable pictures are sent back for a retake.",
        "shot": {
          "full": "assets/img/steps/repair-or-replace-decisions-1.jpg",
          "alt": "Case RR-24811: the windscreen photo with the chip measured at 14.2 mm."
        },
        "features": [
          "Capture requests sent from a booking or claim *",
          "Guided capture with a scale anchor, so size can be measured *",
          "Asset identified from its own markings",
          "Damage located across frames and classified against your taxonomy *",
          "Each damage measured against the limit that governs it *"
        ]
      },
      {
        "n": 2,
        "title": "Check it against the rule",
        "text": "The size, the position and the market's limits give the call: repair, replace or refer, with the dependent work a replacement would trigger.",
        "shot": {
          "full": "assets/img/steps/repair-or-replace-decisions-2.jpg",
          "alt": "Brisca case: 11 mm chip in zone A, the rule says replace."
        },
        "features": [
          "Repair, replace or refer, with a confidence attached"
        ]
      },
      {
        "n": 3,
        "title": "Confirm or overrule",
        "text": "The reviewer sees the photo, the measurement and the cited rule beside the recommendation, and confirms it or overrules it with a reason that is kept.",
        "shot": {
          "full": "assets/img/steps/repair-or-replace-decisions-3.jpg",
          "alt": "Flagged case RR-24826: the cited rule and the call, with Overrule or Confirm."
        },
        "features": [
          "Reviewer workspace with override, a captured reason and a decision record *"
        ]
      },
      {
        "n": 4,
        "title": "Book the right job",
        "text": "The approved call goes to booking or claims with its scope resolved: the part, the skill, the slot, and the recalibration if one is needed.",
        "shot": {
          "full": "assets/img/steps/repair-or-replace-decisions-4.jpg",
          "alt": "Booking import, 6 sent and 1 held: rule, measurement, who authorized."
        },
        "features": [
          "Rule, frame and measurement cited on every call *"
        ]
      }
    ],
    "industryCases": [
      {
        "industry": "automotive",
        "label": "Automotive",
        "image": "assets/img/industries/automotive.jpg",
        "problem": "In vehicle glazing, call agents book a repair or a replacement before anyone sees the vehicle. A chip in the driver's viewing area is repairable under one market's rule and prohibited under another's, and a replaced windscreen can add a camera recalibration and days to the job.",
        "solution": "The agent confirms a measured call and books the right job, kit and slot the first time. The service network leads here; the insurer paying for the glass funds fewer needless windscreens."
      },
      {
        "industry": "logistics",
        "label": "Logistics & supply chain",
        "image": "assets/img/industries/logistics.jpg",
        "problem": "Container depot surveyors propose repairs that the owner approves line by line. Damage and remedy come in codified pairs, and the owner pays for a panel where a patch would do.",
        "solution": "The surveyor submits coded damage with only the permissible remedies attached, so each line can be checked against the code. The depot leads; the owner funds fewer panels where a patch would do."
      },
      {
        "industry": "financial-services",
        "label": "Financial services",
        "image": "assets/img/industries/financial-services.jpg",
        "problem": "At a rental or lease handover, branch staff decide what a returning customer is charged for damage. The charge has to tell a scratch within the fair-wear allowance from one added during the hire, and a charge the customer disputes and wins is written off.",
        "solution": "New damage is separated from pre-existing damage, with the evidence attached to the charge so it stands up to a dispute. The lessor leads here, because the output is a bill that gets paid."
      },
      {
        "industry": "insurance",
        "label": "Insurance",
        "image": "assets/img/industries/insurance.jpg",
        "problem": "At first notice of loss, claims handlers decide repair, replace or write-off from photos of the vehicle's body and paint. The write-off test sets repair cost against a locally set share of the vehicle's value; a misjudged scope overpays the claim.",
        "solution": "The handler reviews a costed scope with the write-off threshold already applied. The insurer leads here, as the payer, and overpays fewer claims."
      },
      {
        "industry": "travel-transport",
        "label": "Travel & transport",
        "image": "assets/img/industries/travel-transport.jpg",
        "problem": "Aircraft engineers disposition skin damage against published structural limits. A dent inside allowable limits can be accepted and logged rather than repaired; a needless repair grounds the aircraft.",
        "solution": "The engineer gets the limit, the measurement and the record in one place. The airline or maintenance organization leads here; every accepted dent stays on record, and the aircraft keeps flying."
      }
    ],
    "scope": {
      "in": [
        "Guided capture with a scale anchor, on one capture channel",
        "Detection, classification and measurement on one asset class",
        "The cited decision against one market's rule set, authored and versioned",
        "Review and override, with a decision record and an evidence export",
        "An accuracy evaluation against an agreed holdout set"
      ],
      "out": [
        "Coverage and entitlement checks, resolved upstream",
        "Priced scope and the write-off test, delivered after the Jumpstart",
        "Integrity and tamper detection on submitted media, delivered after the Jumpstart",
        "Write-back into your booking, dispatch or claims system, delivered after the Jumpstart",
        "Rule sets for further markets, delivered after the Jumpstart"
      ]
    },
    "caseStudy": null
  },
  "technology": {
    "line": "A reviewer confirms or overrules every call before it goes out, all inside your own tenancy.",
    "oracle": [
      {
        "id": "oci",
        "role": "Runs the vision models"
      },
      {
        "id": "ai-database",
        "role": "Decision record, rule sets"
      }
    ],
    "diagram": {
      "source": {
        "name": "Capture channel",
        "note": "with asset record: identifier, geometry, prior condition"
      },
      "destinations": [
        {
          "name": "Booking, dispatch or claims system"
        }
      ],
      "toPlatform": "customer or technician media",
      "fromPlatform": "confirmed decision and its resolved scope",
      "platform": {
        "label": "Oracle Cloud Infrastructure",
        "services": "media, audit, rules"
      },
      "app": {
        "name": "Repair-or-replace decisions by SoftServe",
        "note": "guided capture, review, rules, decision record"
      },
      "engine": {
        "name": "NVIDIA AI Enterprise · VSS and AI-Q",
        "note": "vision and reasoning engine"
      }
    }
  },
  "delivery": {
    "povDuration": "10 weeks",
    "scope": [
      "One asset class, one market, files in and out: measured calls on your photos.",
      "Write-back to your system of record; more asset classes, markets and your own rules.",
      "Every market and language, priced scope, the write-off test, rules replayed on past cases."
    ],
    "rows": [
      {
        "area": "Capture & intake",
        "cells": [
          {
            "mark": "partial",
            "text": "One capture channel, one language"
          },
          {
            "mark": "included",
            "text": "Your own channels and branding"
          },
          {
            "mark": "advanced",
            "text": "Every market, every language"
          }
        ]
      },
      {
        "area": "Damage assessment",
        "cells": [
          {
            "mark": "partial",
            "text": "One asset class, one taxonomy"
          },
          {
            "mark": "included",
            "text": "Additional asset classes"
          },
          {
            "mark": "advanced",
            "text": "Per-market taxonomies and retraining"
          }
        ]
      },
      {
        "area": "Decision & estimate",
        "cells": [
          {
            "mark": "partial",
            "text": "One market's rule set"
          },
          {
            "mark": "included",
            "text": "Multiple markets and contracts"
          },
          {
            "mark": "advanced",
            "text": "Priced scope and the write-off test"
          }
        ]
      },
      {
        "area": "Assurance & audit",
        "cells": [
          {
            "mark": "partial",
            "text": "Review, override and a decision record"
          },
          {
            "mark": "included",
            "text": "Integrity checking and machine checks before review"
          },
          {
            "mark": "advanced",
            "text": "Override rate measured and reported"
          }
        ]
      },
      {
        "area": "Operations & administration",
        "cells": [
          {
            "mark": "partial",
            "text": "Rules authored by SoftServe"
          },
          {
            "mark": "included",
            "text": "Rules authored by your team"
          },
          {
            "mark": "advanced",
            "text": "Multi-market administration; rule changes replayed on past cases"
          }
        ]
      }
    ],
    "advanced": "multi-market / advanced"
  }
},
    {
      slug: "project-history-insights",
      name: "Project history insights",
      contactPerson: "dmytro-dudchenko",
      headline: { accent: "Project history", rest: "insights" },
      category: "deep-research",
      categoryChip: "Deep research & investigation",
      facet: "oci-nvidia",
      oneLiner: "Fewer overruns: project teams check every bid and budget against what past projects really took, record by record.",
      tags: ["Deep research & investigation", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/project-history-insights.jpg",
          alt: "Bands of fine metal ribs folding over one another like loose pages, lit from the side in the dark",
          focal: "50% 55%"
        }
      },
      heroCaption: "What did similar work really take?",
      tile: {
        outcomes: [
          "Comparable past work for each draft bid or budget, like for like",
          "How similar work was split, who delivered it, at what cost and time",
          "Every finding linked to its record, with the checks to make before deciding"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Every bid and budget is fixed from memory",
            text: "Estimators and planners set each project's work split, cost and schedule on experience, while past projects' records sit unread. Wrong assumptions return as overruns and lost margin."
          },
          solution: {
            headline: "Each bid and budget checked on evidence",
            text: "Each team asks about its draft and sees how similar work was split, delivered, priced and scheduled, record by record. Commitments rest on past outcomes: overruns fall and margin steadies."
          }
        },
        metrics: [
          {
            key: "research-time",
            title: "Time to research a work package",
            kind: "estimated",
            owner: "Head of tendering and estimating",
            figure: { prefix: "up to", text: "80% less" },
            visual: {
              form: "range",
              unit: "hours of research per question",
              direction: "down",
              scale: { min: 0, max: 100 },
              before: { value: 100, label: "current time" },
              range: { lo: 0, hi: 80, label: "80% less" }
            },
            line: "Hours a team spends per question, against email, calls and manual searches today."
          },
          {
            key: "findings-with-records",
            title: "Findings supported by records",
            kind: "estimated",
            owner: "Head of project controls",
            figure: { text: "0 → 90%+" },
            visual: {
              form: "dumbbell",
              unit: "findings that come with their record",
              direction: "up",
              scale: { min: 0, max: 100 },
              before: { value: 0, label: "0%" },
              after: { value: 90, label: "90%+" }
            },
            line: "Today's answers come by email and phone, without their records."
          }
        ],
        features: [
          "Estimate, cost, schedule and contract exports loaded as they are",
          "Records linked by work package and work type, gaps listed",
          "Draft bid or budget uploaded with the question",
          "Answers shaped for tendering, planning and cost control",
          "Comparable past work found, with what differs from the draft",
          "How similar work was split, who delivered it, at what cost",
          "Findings with source records, confidence, gaps and checks before deciding",
          "Experts rate each finding useful and supported by its records"
        ],
        industriesNote: "Wherever a bid or a budget is set for work that resembles past work on record: also utilities, chemicals, mining and data centres, and proposal pricing in aerospace, defence and shipbuilding.",
        steps: [
          {
            n: 1,
            title: "Past records link up",
            text: "Past estimates, cost records, schedules and contracts load as they are and link into one history by work package, a part of the job priced on its own.",
            shot: {
              full: "assets/img/steps/project-history-insights-1.jpg",
              alt: "The history screen: three past projects' records loaded from four systems and linked by work package, the unlinked ones listed."
            },
            features: [
              "Estimate, cost, schedule and contract exports loaded as they are",
              "Records linked by work package and work type, gaps listed"
            ]
          },
          {
            n: 2,
            title: "Ask with a draft",
            text: "An estimator, a planner or a cost controller uploads a draft bid or budget and asks in their own words: what to check before pricing, how similar work was delivered.",
            shot: {
              full: "assets/img/steps/project-history-insights-2.jpg",
              alt: "A draft bid attached to the estimator's question, and the draft as the app read it, line by line."
            },
            features: [
              "Draft bid or budget uploaded with the question",
              "Answers shaped for tendering, planning and cost control"
            ]
          },
          {
            n: 3,
            title: "Compare past work",
            text: "Past work of the same type is found for the draft's items, with what differs. The answer shows how it was split, who delivered it, at what cost and time.",
            shot: {
              full: "assets/img/steps/project-history-insights-3.jpg",
              alt: "One finding opened: the draft's rate beside two comparable past frames and a third set aside, each with what differs."
            },
            features: [
              "Comparable past work found, with what differs from the draft",
              "How similar work was split, who delivered it, at what cost"
            ]
          },
          {
            n: 4,
            title: "Findings and checks",
            text: "Each finding arrives with its records, a confidence level, the gaps in the data and the checks to make first. Experts rate each one; the decision stays with the team.",
            shot: {
              full: "assets/img/steps/project-history-insights-4.jpg",
              alt: "The review screen: each finding with its amount and the expert's rating, above the checks to make before pricing."
            },
            features: [
              "Findings with source records, confidence, gaps and checks before deciding",
              "Experts rate each finding useful and supported by its records"
            ]
          }
        ],
        industryCases: [
          {
            industry: "construction",
            label: "Construction & engineering",
            image: "assets/img/industries/construction.jpg",
            problem: "A contractor prices every work package of a bid (each part of the job priced on its own) and picks its own crews or a subcontractor for each, going by the estimator's memory of the last similar job. A work package priced too low loses its margin; one priced too high loses the bid.",
            solution: "Estimators upload the draft bill of quantities (the bid's priced work list) and see what similar work packages cost, how long they took and who delivered them, each figure linked to its record. Fewer work packages lose money, and bids are priced to win."
          },
          {
            industry: "energy",
            label: "Energy",
            image: "assets/img/industries/energy.jpg",
            problem: "At a utility or energy company, the capital projects director budgets each line, substation, pipeline or plant unit and splits it into contracts, going by what the last similar contracts were awarded at. What they really ended at, after changes and contractors' claims for extra payment, sits in closed project files, so budgets overrun.",
            solution: "The capital projects team uploads the draft scope and sees what similar contracts were awarded at and ended at, with the changes and claims behind the gap, each linked to its record. Budgets rest on final costs rather than award values, and hold."
          },
          {
            industry: "life-sciences",
            label: "Pharma & life sciences",
            image: "assets/img/industries/life-sciences.jpg",
            problem: "A drug maker puts each new plant out to contractors and judges the prices that come back against its last build, as remembered by whoever ran it. Changes ordered during the build then push the final cost past the approved budget, and the start-up date slips.",
            solution: "The capital projects team sets each returned bid beside what similar work on its past builds was priced at and finally cost, each figure linked to its record. Weak bids are caught before award, and the approved budget and start-up date hold."
          },
          {
            industry: "manufacturing",
            label: "Manufacturing",
            image: "assets/img/industries/manufacturing.jpg",
            problem: "A maker of custom equipment quotes each order within a day or two and decides which operations to run in-house and which to send out. Estimators go by the last similar order they remember; a wrong call loses the order's margin or delivers late.",
            solution: "Before quoting, estimators see what similar assemblies really took in hours, in the cost of steps sent to outside shops and in lead time, against their quotes, each linked to its work order. Quotes keep their margin, and delivery dates hold."
          }
        ],
        scope: {
          in: [
            "Two or three past projects' file exports",
            "The work types confirmed as comparable across those projects",
            "Questions from tendering and estimating, planning and cost control",
            "Comparable work, the work split and delivery comparison, findings with their records",
            "Expert review of the findings"
          ],
          out: [
            "Live connections to cost, scheduling or contract systems",
            "A recommended work split, scored scenarios or automated decisions",
            "Today's subcontractor quotes, supplier capacity and team workload",
            "Explaining a running project's overruns",
            "Generated tender documents"
          ]
        },
        caseStudy: {
          descriptor: "A major construction and engineering contractor",
          area: "Draft bids checked against past projects' records",
          industry: "construction",
          status: "in-preparation",
          metrics: [
            { value: "Every draft bid", label: "checked against what past projects recorded, with less research time per question" }
          ],
          story: "A first engagement is in delivery at a contractor that decides, for each part of a bid, how to split the work and whether its own crews or a specialist subcontractor delivers it. Its tendering, planning and cost-control teams will check each draft bid against what past projects recorded. The research-time saving is an estimate, set against the hours the same research takes today by email, calls and manual searches; illustrative, not contractual.",
          scope: [
            { label: "Stage", value: "Proof of value in delivery" },
            { label: "Data footprint", value: "Estimate, cost, schedule and contract exports" },
            { label: "Review", value: "The contractor's own experts rate each finding" }
          ],
          ndaLine: "Customer under NDA · results follow at the end of the proof of value",
          downloadLabel: "Download the case summary"
        }
      },
      technology: {
        line: "Two kinds of search work together: by meaning, and by work-package code, contract number and activity id.",
        oracle: [
          { id: "oci", role: "Storage, document reading, search" },
          { id: "oracle-ai-database", role: "Linked history, vector search" },
          { id: "primavera-p6", role: "Planned and actual dates" },
          { id: "fusion-erp", role: "Costs per work package" },
          { id: "primavera-unifier", role: "Contracts and change records" }
        ],
        diagram: {
          source: { name: "Oracle Primavera P6", note: "with Oracle Fusion Cloud ERP, Oracle Primavera Unifier and estimating tool" },
          destinations: [
            { name: "Project teams", note: "tendering, planning and cost control, in the app" }
          ],
          toPlatform: "estimates, costs, schedules, contracts and the draft",
          fromPlatform: "comparable work, findings, checks and clarification questions",
          platform: { label: "Oracle Cloud Infrastructure", services: "Object Storage, Document Understanding, Oracle AI Database, OCI Search with OpenSearch" },
          app: { name: "Project history insights by SoftServe", note: "each bid or budget checked against past projects" },
          engine: { name: "NVIDIA AI-Q Blueprint · NVIDIA NIM", note: "cited search and reasoning" }
        }
      },
      delivery: {
        povDuration: "13 weeks",
        scope: [
          "Two or three past projects' exports: each team's questions answered with records.",
          "Live feeds, today's quotes and team capacity beside the history, access by team.",
          "Every project and business unit, with results tracked per unit; a recommended work-package split with scored scenarios."
        ],
        rows: [
          {
            area: "History gathered",
            cells: [
              { mark: "partial", text: "Two or three projects' file exports, linked by work package and work type" },
              { mark: "included", text: "Live feeds; access by project and team" },
              { mark: "advanced", text: "Every project and business unit on one history" }
            ]
          },
          {
            area: "Questions with a draft",
            cells: [
              { mark: "included", text: "Three teams upload drafts and ask in their own words" },
              { mark: "included", text: "Drafts the proof could not read are handled" },
              { mark: "advanced", text: "Every business unit, in its own terms" }
            ]
          },
          {
            area: "Comparable work found",
            cells: [
              { mark: "partial", text: "Like-for-like past work with rates, cost, time and risks" },
              { mark: "included", text: "Past cost adjusted for year and place" },
              { mark: "advanced", text: "Comparables from the whole portfolio" }
            ]
          },
          {
            area: "Work split and delivery compared",
            cells: [
              { mark: "partial", text: "How work was split, who delivered it, outcomes by route" },
              { mark: "included", text: "Today's quotes and team capacity beside the history" },
              { mark: "advanced", text: "Routes compared across business units" }
            ]
          },
          {
            area: "Findings and review",
            cells: [
              { mark: "partial", text: "Findings with records, checks, clarifications, expert rating" },
              { mark: "included", text: "Cited figures checked automatically; experts' disagreements fed back" },
              { mark: "advanced", text: "Review across business units, with results tracked per unit" }
            ]
          },
          {
            area: "Recommendations",
            cells: [
              { mark: "none" },
              { mark: "none" },
              { mark: "included", text: "Recommended work split, scored scenarios, outcomes recorded back" }
            ]
          }
        ],
        advanced: "across business units / advanced"
      }
    },

    /* application-management-agents:BEGIN entry (PROVENANCE §76) — words
       and numbers from the pack spec (Oracle-Packaging-Skills packs/
       application-management-agents/pack-spec.md); `technology.diagram`
       as printed by the plugin's diagram_to_site.py --strip (0.2.46). */
    {
      slug: "application-management-agents",
      name: "Application management agents",
      contactPerson: "vlad-butenko",
      headline: { accent: "Application management", rest: "agents" },
      category: "deep-research",
      categoryChip: "Deep research & investigation",
      facet: "oci-nvidia",
      oneLiner: "Business changes delivered sooner by the team that runs the customer-service and sales apps: agents trace each failure and draft the fix, tests and build tasks for approval.",
      heroLine: "What broke, and what is the fix?",
      badges: ["Customer-service and sales apps", "In the team's own AI tool", "A named approval per change"],
      tags: ["Deep research & investigation", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/application-management-agents.jpg",
          alt: "Thin folded plates standing in a row against a dark ground, light caught along each edge",
          focal: "65% 45%"
        }
      },
      tile: {
        outcomes: [
          "Each failure comes back with its cause and the evidence behind it, source by source",
          "Each request arrives as drafted build tasks and tests for the team to approve",
          "Every change approved by a named person and logged against the ticket"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Failures chased by hand keep business changes waiting",
            text: "Engineers lose days checking each customer-service and sales app by hand for every failure. Vague requests come back as rework after release, and business changes arrive late and cost more."
          },
          solution: {
            headline: "Approve the fix instead of hunting, deliver more changes",
            text: "Agents in the team's own AI tool check every app and draft each fix or build task. Engineers review and approve, so the same team delivers more business changes, sooner."
          }
        },
        metrics: [
          {
            key: "time-to-resolve",
            title: "Time to resolve an incident",
            kind: "estimated",
            owner: "Head of customer applications",
            figure: { prefix: "from", text: "days" },
            visual: {
              form: "baseline",
              unit: "days",
              direction: "down",
              scale: { min: 0, max: 30 },
              before: { value: 3, label: "days" }
            },
            line: "From an incident ticket's opening to its resolution."
          },
          {
            key: "request-to-release",
            title: "Turnaround from request to release",
            kind: "estimated",
            owner: "Apps delivery manager",
            figure: { prefix: "from", text: "weeks" },
            visual: {
              form: "baseline",
              unit: "weeks",
              direction: "down",
              scale: { min: 0, max: 26 },
              before: { value: 4, label: "weeks" }
            },
            line: "From a business request accepted into the backlog to its release."
          }
        ],
        features: [
          "Work board items read and created, on Azure DevOps or Jira",
          "Service records, quotes, rule decisions and customer records read",
          "Failed request traced across the apps, with a source per claim",
          "Similar past cases found, and a problem record when a cause recurs",
          "Failed integration runs grouped by cause and marked safe to retry",
          "Request turned into build tasks with acceptance criteria",
          "Proposed changes, each with its reason and a test case",
          "Named approval for every change, personal data masked, every step logged"
        ],
        industriesNote: "Any company where one team both runs and changes its customer-service and sales apps.",
        steps: [
          {
            n: 1,
            title: "Hand over the work",
            text: "An engineer takes a ticket, a business change request or the overnight report of failed integration runs (transfers between the apps), sets its priority and hands it to the agents.",
            shot: {
              full: "assets/img/steps/application-management-agents-1.jpg",
              alt: "The engineer's queue in the AI tool: a stuck service request selected, above a change request and the night's failed integration runs."
            },
            features: ["Work board items read and created, on Azure DevOps or Jira"]
          },
          {
            n: 2,
            title: "Trace it to the cause",
            text: "The agents read the record and everything linked to it in each app, with personal data masked. They state the cause, a source for each claim and similar past cases.",
            shot: {
              full: "assets/img/steps/application-management-agents-2.jpg",
              alt: "The answer for the stuck request: the cause stated first, then evidence from each app with its source, and two similar past tickets."
            },
            features: [
              "Service records, quotes, rule decisions and customer records read",
              "Failed request traced across the apps, with a source per claim",
              "Similar past cases found, and a problem record when a cause recurs"
            ]
          },
          {
            n: 3,
            title: "Draft the fix and tests",
            text: "The agents draft what fixes the cause or delivers the request: proposed changes with their reasons, build tasks (user stories with acceptance criteria) and a test case for each.",
            shot: {
              full: "assets/img/steps/application-management-agents-3.jpg",
              alt: "Drafted changes, each with its reason and test case, beside the build tasks for the cause: three tasks with acceptance criteria, one waiting for the product owner's answer."
            },
            features: [
              "Failed integration runs grouped by cause and marked safe to retry",
              "Request turned into build tasks with acceptance criteria",
              "Proposed changes, each with its reason and a test case"
            ]
          },
          {
            n: 4,
            title: "Approve, apply and record",
            text: "Each change waits for the named person whose role owns it. Once approved, it is applied on a test site or through the team's release, and every step is logged.",
            shot: {
              full: "assets/img/steps/application-management-agents-4.jpg",
              alt: "One change awaiting approval: what it does, whether it can be undone, the approver's name and its log entry."
            },
            features: ["Named approval for every change, personal data masked, every step logged"]
          }
        ],
        industryCases: [
          {
            industry: "utilities",
            label: "Utilities",
            image: "assets/img/industries/utilities.jpg",
            problem: "At an energy network, an energy supplier or a water company, the apps team chases each stuck customer request through the service, quoting and customer-data apps by hand, while storms and outages flood the queue. Causes get fixed after the complaints arrive.",
            solution: "Agents trace each stuck request to its cause across the apps and draft the fix, while customers who need priority support stay hidden from the AI tool. The data steward (the person who owns customer data) approves each merge of customer records. The team approves the fix and clears the cause before the next outage peak."
          },
          {
            industry: "public-sector",
            label: "Public sector",
            image: "assets/img/industries/public-sector.jpg",
            problem: "A benefits, tax or local-government agency answers citizens from eligibility rules written from legislation. When an answer comes out wrong, its apps team traces it rule by rule through the service and rules apps by hand, and policy changes reach the rules late.",
            solution: "Agents trace each wrong outcome to the rule and the record behind it, and draft the rule change with its tests for the policy owner to approve. Each change is dated to the policy start, so the rules change when the policy does."
          },
          {
            industry: "telecom",
            label: "Telecom & cable",
            image: "assets/img/industries/telecom.jpg",
            problem: "An operator's apps team starts each day sifting the night's failed orders by hand, while customers wait on orders that never reached billing. Frequent price changes come back as rework.",
            solution: "The team starts on failures already sorted by cause, each with the orders waiting on it and a fix to approve. The billing system, outside these apps, is read as evidence and never changed. Every price change arrives with its tests, so less of it comes back as rework."
          },
          {
            industry: "financial-services",
            label: "Financial services",
            image: "assets/img/industries/financial-services.jpg",
            problem: "An insurer's or a bank's apps team must explain why a quote failed or a complaint case stalled, to the customer and to the regulator. It rebuilds the answer app by app while the complaint deadline runs.",
            solution: "Agents explain each failed quote or stalled complaint source by source and draft the fix, with health and financial details masked before the AI tool sees them. Each change waits for the approvers the firm names, never the person who made it, and every step is logged for the regulator's questions."
          }
        ],
        scope: {
          in: [
            "Exported data in a test environment, kept apart from live systems",
            "Personal data masked in records and free text before it reaches the AI tool",
            "Investigation, cause and pattern on the team's own recent cases",
            "Drafted fixes, build tasks and test cases, each for a named person to approve",
            "Failed integration runs marked safe to retry or not, with the reason",
            "A baseline and a measured result on the team's own work"
          ],
          out: [
            "Live connectors to the apps and approved writes, delivered at Integration",
            "Retries of failed integration runs, after a duplicate check, delivered at Integration",
            "Customer-record merges, as requests for the data steward, delivered at Integration",
            "Approval routing by role, delivered at Integration",
            "The quarterly Oracle update check and alert-started investigations, delivered at Scaling",
            "Agents for business users, and the logging and first routing of tickets"
          ]
        },
        caseStudy: null
      },
      technology: {
        line: "Every change waits for a named person's approval; every read and write is logged against that person and the ticket.",
        oracle: [
          { id: "oci", role: "Connectors, access, audit log" },
          { id: "integration", role: "Gateway and failed runs" },
          { id: "b2c-service", role: "Requests read, notes written" },
          { id: "cpq", role: "Quotes and pricing rules" },
          { id: "intelligent-advisor", role: "Eligibility rule decisions" },
          { id: "fusion-customer-data-management", role: "Customer records, merge requests" }
        ],
        diagram: {
          "source": {
            "name": "Azure DevOps or Jira",
            "note": "Oracle B2C Service, Oracle Integration, Oracle CPQ, Oracle Intelligent Advisor and Customer Data Management"
          },
          "destinations": [],
          "toPlatform": "tickets, past cases",
          "fromPlatform": "tasks, notes, retries of failed runs, re-priced quotes, merge requests",
          "platform": {
            "label": "Oracle Cloud Infrastructure",
            "services": "Oracle Integration, Identity and Access Management, Object Storage"
          },
          "app": {
            "name": "Application management agents by SoftServe",
            "note": "traces failures and drafts each change for approval"
          },
          "engine": {
            "name": "Oracle AI Agent Studio for Fusion Applications · Microsoft Copilot · OpenAI Codex",
            "note": "whichever one the company already licenses",
            "outside": true
          }
        }
      },
      delivery: {
        povDuration: "5 weeks",
        scope: [
          "Tested on the team's past tickets, from exported data in a test environment.",
          "Read-only connectors to the apps through Oracle Integration, test sites first; approved changes written one at a time.",
          "More teams and apps; each quarterly Oracle update checked on the test site; investigations started by failure alerts."
        ],
        rows: [
          {
            area: "Connectors to the apps",
            cells: [
              { mark: "partial", text: "Exports from the team's apps and work board (Azure DevOps or Jira), with live systems untouched" },
              { mark: "included", text: "Read-only connectors, test sites then production, through Oracle Integration" },
              { mark: "advanced", text: "More apps on the same connectors" }
            ]
          },
          {
            area: "Investigation",
            cells: [
              { mark: "included", text: "Cause, evidence and past cases on the team's own recent cases" },
              { mark: "included", text: "The same on live reads of the apps" },
              { mark: "advanced", text: "Investigations started by a failure alert" }
            ]
          },
          {
            area: "Change drafting",
            cells: [
              { mark: "partial", text: "Fixes, build tasks and test cases drafted; retries of failed integration runs (transfers between the apps) recommended only" },
              { mark: "included", text: "Custom code and business-rule changes drafted too" },
              { mark: "advanced", text: "The quarterly Oracle update checked on the test site" }
            ]
          },
          {
            area: "Approvals and guardrails",
            cells: [
              { mark: "partial", text: "A named approval per draft, personal data masked, a log of each step" },
              { mark: "included", text: "Approval routed by role; retries checked so no record is sent twice; customer-record merges sent to the customer-data owner (data steward); every step logged" },
              { mark: "advanced", text: "The same approval rules for every team" }
            ]
          },
          {
            area: "Agent setup and adoption",
            cells: [
              { mark: "included", text: "The team's own AI tool (Microsoft Copilot, OpenAI Codex or Oracle AI Agent Studio for Fusion Applications); baseline, training and measurement" },
              { mark: "included", text: "Agent instructions and connectors handed to the team's own AI champion" },
              { mark: "advanced", text: "More teams, each against its own baseline" }
            ]
          }
        ],
        advanced: "advanced"
      }
    },
    /* application-management-agents:END entry */

    /* ai-data-platform-accelerator:BEGIN (PROVENANCE §74) — the site's
       first accelerator (shared.productKinds.accelerator). Words and numbers
       from the pack spec (Oracle-Packaging-Skills packs/
       ai-data-platform-accelerator/pack-spec.md). Kept last in products[]:
       content-case.js addresses the older entries by index. */
    {
      slug: "ai-data-platform-accelerator",
      kind: "accelerator",
      name: "AI Data Platform accelerator",
      contactPerson: "pawel-domal",
      headline: { accent: "AI Data Platform", rest: "accelerator" },
      categoryChip: "Accelerator",
      facet: "oracle-ai-data-platform",
      oneLiner: "A ready Oracle AI Data Platform in the customer's own OCI tenancy in under an hour: one form and one unattended run instead of about a working day of console setup.",
      tags: ["Accelerator", "AI Data Platform"],
      hero: {
        image: {
          file: "assets/img/heroes/ai-data-platform-accelerator.jpg",
          alt: "Thin silver plates stacked edge to edge, rising in a stepped tower against a dark ground",
          focal: "50% 45%"
        }
      },
      heroCaption: "How soon can the team start building?",
      tile: {
        outcomes: [
          "A ready platform in under an hour, from one form and one run",
          "Workbench set up for the team: role, database catalog, notebooks",
          "Secrets in a vault, a budget alert and auto-stop from day one"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "A day of setup before day one",
            text: "An engineer spends about a working day of console setup before the team can start; every demo and project pays it again."
          },
          solution: {
            headline: "One form, one run: ready in under an hour",
            text: "An engineer fills in the form and starts the run; it builds the platform and sets up the Workbench unattended, and the team starts the same day."
          }
        },
        metrics: [
          {
            key: "time-to-platform",
            title: "Time to a ready platform",
            kind: "estimated",
            owner: "Head of data platform",
            figure: { prefix: "under", text: "1 hour" },
            visual: {
              form: "compression",
              unit: "minutes to a ready platform",
              direction: "down",
              scale: { min: 0, max: 480 },
              before: { value: 420, label: "6–8 h" },
              after: { value: 55, label: "1 hour" }
            },
            line: "From the tenancy check to a ready Workbench, against building it by hand."
          },
          {
            key: "hands-on-time",
            title: "Engineer's hands-on time",
            kind: "estimated",
            owner: "SoftServe delivery manager",
            figure: { prefix: "about", text: "15 min" },
            visual: {
              form: "compression",
              unit: "minutes of an engineer's work",
              direction: "down",
              scale: { min: 0, max: 480 },
              before: { value: 420, label: "6–8 h" },
              after: { value: 15, label: "15 min" }
            },
            line: "The check, the form and the start, before the run goes on unattended."
          },
          {
            key: "time-to-demo",
            title: "Time to a live demo",
            kind: "forecast",
            owner: "Oracle or SoftServe seller",
            figure: { text: "1 day" },
            visual: {
              form: "target",
              unit: "working days from request to demo",
              direction: "down",
              scale: { min: 0, max: 5 },
              after: { value: 1, label: "1 day" }
            },
            line: "From the customer's request to a live demo in their own tenancy."
          }
        ],
        features: [
          "Read-only tenancy check answers GO or NO-GO before anything is built",
          "One form in OCI Resource Manager, smallest sizes by default",
          "One run builds and sets up everything; any error fails it",
          "Isolated compartment, team access limited to it, every resource tagged",
          "Workbench ready: team role, database catalog, notebooks that stop when idle",
          "Database password only in OCI Vault; budget alert from day one",
          "Handover from the run's outputs; smoke test run as a team member",
          "Start, stop, inventory and a teardown of everything the run created"
        ],
        steps: [
          {
            n: 1,
            title: "Check the tenancy",
            text: "A read-only check in OCI Cloud Shell, the console's built-in terminal, answers GO or NO-GO: home region, administrator rights, quotas, name clashes. A NO-GO stops before anything is built.",
            shot: {
              full: "assets/img/steps/ai-data-platform-accelerator-1.jpg",
              alt: "OCI Cloud Shell: the read-only tenancy check lists each test with its result and ends in GO."
            }
          },
          {
            n: 2,
            title: "Fill in one form",
            text: "Project name, region, the team and its members, budget and sizes go into one form in OCI Resource Manager, the cloud's service that builds resources from a script.",
            shot: {
              full: "assets/img/steps/ai-data-platform-accelerator-2.jpg",
              alt: "The one form in OCI Resource Manager: project, region, the team and its members, beside what the run will build."
            }
          },
          {
            n: 3,
            title: "One run builds everything",
            text: "The unattended run, about 40 minutes, builds an isolated compartment, team access, a vault, a budget alert, the database, an optional landing bucket and the platform, with AI models.",
            shot: {
              full: "assets/img/steps/ai-data-platform-accelerator-3.jpg",
              alt: "The run in OCI Resource Manager: the compartment, access, vault, database, bucket and platform created in turn."
            }
          },
          {
            n: 4,
            title: "The Workbench is set up",
            text: "Inside the same run, the Workbench, the platform's workspace where the team builds, gets the team's role, the database connected and ready to query, and notebooks that stop when idle.",
            shot: {
              full: "assets/img/steps/ai-data-platform-accelerator-4.jpg",
              alt: "The Workbench after the run: the team's role, the database catalog and a notebook cluster set to stop when idle."
            }
          },
          {
            n: 5,
            title: "Hand over, run and exit",
            text: "Links and next steps arrive as a handover; a test run as a team member proves the team's rights. Scripts stop and start compute; teardown removes all the run created.",
            shot: {
              full: "assets/img/steps/ai-data-platform-accelerator-5.jpg",
              alt: "The day-2 scripts beside the team-member test, passed, and the handover: sign-in, access and data."
            }
          }
        ],
        scope: {
          in: [
            "Isolated compartment, team access limited to it",
            "Oracle AI Data Platform with its workspace and AI features on",
            "Oracle Autonomous AI Lakehouse connected to the Workbench as a catalog",
            "OCI Generative AI models and an optional landing bucket",
            "Vault, budget alert, auto-stop and a scripted teardown",
            "A handover for the team and a smoke test"
          ],
          out: [
            "Loading data and building pipelines, dashboards or agents: the project's work",
            "Connecting source systems such as ERP or HR: project work; files can land in the bucket",
            "Private networking: the next version",
            "Creating the OCI tenancy: the customer's; the run needs one"
          ]
        },
        caseStudy: null
      },
      technology: {
        line: "A Terraform stack, a script that builds cloud resources, runs once in OCI Resource Manager inside the customer's tenancy.",
        oracle: [
          { id: "oci", role: "Tenancy, access, vault, budget", required: true },
          { id: "ai-data-platform", role: "The platform it builds", required: true },
          { id: "ai-lakehouse", role: "Database, connected as catalog", required: true },
          { id: "oci-generative-ai", role: "Chat and embedding models", required: false },
          { id: "oci-object-storage", role: "Landing bucket for files", required: false }
        ],
        /* The pack's deploy_diagram, word for word: Deploy → Built in the
           customer's own OCI tenancy → Use. */
        deploy: {
          deploy: {
            title: "Deploy",
            who: "A SoftServe engineer, about 15 minutes hands-on",
            steps: [
              { name: "Check the tenancy", sub: "read-only GO or NO-GO" },
              { name: "Fill in one form", sub: "project name, region, team, budget" },
              { name: "Start one run", sub: "about 40 minutes, unattended", strong: true }
            ]
          },
          built: {
            title: "Built in the customer's own OCI tenancy",
            sub: "one isolated compartment",
            platform: {
              name: "Oracle AI Data Platform",
              sub: "one workbench for data engineering, analytics and AI",
              ready: "Ready on delivery: team role · database catalog · notebook cluster that stops when idle"
            },
            services: [
              { name: "Oracle Autonomous AI Lakehouse", sub: "business data, vector search, low-code apps" },
              { name: "OCI Generative AI", sub: "chat and embedding models on demand" },
              { name: "OCI Object Storage", sub: "landing bucket for files from outside", optional: true }
            ],
            guardrailsTitle: "Built-in guardrails",
            guardrails: [
              { name: "Team access", sub: "limited to one compartment" },
              { name: "Secrets in a vault", sub: "no passwords in code or logs" },
              { name: "Budget alert", sub: "spend watched from day one" },
              { name: "Auto-stop", sub: "idle notebooks; optional database schedule" },
              { name: "Clean exit", sub: "tagged resources, scripted teardown" }
            ]
          },
          use: {
            title: "Use",
            team: { name: "Project team", sub: "data engineers, analysts, AI developers" },
            outcome: { name: "Starts building on day one", sub: "pipelines, dashboards, AI assistants" },
            outside: { name: "Source systems", sub: "ERP, HR, files: connected by the project", arrow: "data in" }
          }
        },
        /* The feature list by the spec's five capability areas, its own
           lines; one tested-offline line left out as too technical. */
        capabilities: [
          {
            area: "Check and deploy",
            items: [
              "Tenancy checked first, read-only: home region, administrator rights, quotas, name clashes",
              "Check and day-2 scripts run from OCI Cloud Shell, with nothing to install",
              "One form in OCI Resource Manager: 37 inputs, smallest sizes by default",
              "One run builds and sets up everything; any error fails the run"
            ]
          },
          {
            area: "Build the platform",
            items: [
              "One isolated compartment, every resource tagged",
              "Team group, new with its members or existing, with access limited to one compartment",
              "Oracle AI Data Platform with its workspace, AI features on",
              "Oracle Autonomous AI Lakehouse, with Oracle APEX and SQL Developer Web",
              "OCI Generative AI chat and embedding models, nothing to deploy",
              "Landing bucket for files arriving from outside",
              "Public endpoints behind mutual TLS and OCI sign-in, optional IP allow-list",
              { text: "Private networking", state: "roadmap" }
            ]
          },
          {
            area: "Set up the Workbench",
            items: [
              "Team given the Workbench administrator role",
              "Database connected to the Workbench as a catalog",
              "Spark notebook cluster that stops after 15 idle minutes"
            ]
          },
          {
            area: "Guardrails",
            items: [
              "Database password kept only in OCI Vault, never in logs or outputs",
              "Monthly budget with an email alert from day one",
              { text: "Notebook cluster stops when idle; optional database schedule", note: "The platform's own catalog compute stays on, and is billed, until the teardown." },
              "Tags from one input; a re-run changes nothing unless an input does"
            ]
          },
          {
            area: "Hand over, run and exit",
            items: [
              "Links, IDs and next steps as run outputs, and a handover for the team generated from them",
              "Smoke test, run as a team member, proves the team's rights",
              "Start and stop the notebook cluster and the database",
              "Read-only inventory of the environment, secrets masked",
              "Teardown removes everything the run created, including what the platform creates itself"
            ]
          }
        ]
      },
      delivery: {
        ways: [
          {
            name: "A live demo in the customer's tenancy",
            when: "1 day, planned",
            text: "SoftServe builds the platform in the morning, loads sample data and walks the customer through the Workbench in the afternoon."
          },
          {
            name: "The first environment of a project",
            text: "A proof of value or a project starts on an environment that is already isolated, with secrets in a vault and a budget alert from day one, and grows into the project without a rebuild."
          }
        ],
        prerequisites: [
          "An OCI tenancy subscribed to the region where the platform will run",
          "Administrator rights for the engineer who runs it",
          "Quotas for the database and the platform, checked before the run"
        ],
        notIncluded: [
          "Loading data and building pipelines, dashboards or agents: the project's work",
          "Connecting source systems such as ERP or HR: project work; files can land in the bucket"
        ]
      }
    }
    /* ai-data-platform-accelerator:END */

    /* vehicle-exception-review:BEGIN (PROVENANCE §75) — the eleventh
       solution. Words from the pack spec (Oracle-Packaging-Skills packs/
       vehicle-exception-review/pack-spec.md); the two figures from published
       industry rates (§75). Appended after the accelerator so no older index
       moves (content-case.js); the leading comma leaves the accelerator's
       region as it was. */
    , {
      slug: "vehicle-exception-review",
      name: "Vehicle exception review",
      contactPerson: "dmytro-dudchenko",
      headline: { accent: "Vehicle exception", rest: "review" },
      category: "video-image",
      categoryChip: "Video & image intelligence",
      facet: "oci-nvidia",
      oneLiner: "Less revenue written off: staff review only the visits that don't match a payment, card or booking.",
      tags: ["Video & image intelligence", "OCI + NVIDIA NeMo"],
      hero: {
        image: {
          file: "assets/img/heroes/vehicle-exception-review.jpg",
          alt: "A tall oval of light standing open in a dark wall, its reflection running out across still water",
          focal: "50% 45%"
        }
      },
      heroCaption: "What if staff saw only the visits worth a second look?",
      tile: {
        outcomes: [
          "Every vehicle visit checked against its till payment, fleet card, wash plan or dock appointment",
          "Only the exceptions reach staff, with frames and records, and a person decides",
          "Drive-offs, idle fees, damage claims and waiting-time bills settled on evidence"
        ]
      },
      overview: {
        problemSolution: {
          problem: {
            headline: "Unpaid visits found only when the takings don't add up",
            text: "Fuel station, charging hub, car wash and truck yard managers can't check each vehicle visit against its payment, card or booking, so unpaid visits and disputed charges are written off."
          },
          solution: {
            headline: "Review the exceptions, not the cameras",
            text: "Staff review one short list of unmatched visits, each with its frames, and decide before anyone is charged: less revenue written off, disputes closed on evidence."
          }
        },
        metrics: [
          {
            key: "unpaid-fuel",
            title: "Unpaid fuel written off a year",
            kind: "estimated",
            owner: "Head of loss prevention",
            figure: { prefix: "from", text: "£100m+" },
            visual: {
              form: "baseline",
              unit: "pounds of fuel written off a year across UK forecourts",
              direction: "down",
              scale: { min: 0, max: 150 },
              before: { value: 100, label: "£100m+" }
            },
            line: "Drive-offs and fills drivers can't pay for across UK forecourts, about £60 a fill."
          },
          {
            key: "time-to-find",
            title: "Time to find an unpaid visit",
            kind: "estimated",
            owner: "Director of site operations",
            figure: { prefix: "from", text: "a day" },
            visual: {
              form: "compression",
              unit: "time from the visit to staff knowing it went unpaid",
              direction: "down",
              scale: { min: 0, max: 1440 },
              before: { value: 1440, label: "a day" },
              after: { value: 10, label: "minutes" }
            },
            line: "Flagged within minutes of an unpaid visit, not when the day's takings are counted."
          }
        ],
        features: [
          "Each vehicle detected, its plate read and tracked, entry to exit",
          "Watch-listed plates alert staff on arrival",
          "Pump, charger, wash and gate sessions tied to each vehicle",
          "Payments, fleet cards, wash plans and dock appointments matched",
          "Late payments clear their alert; false alerts measured and tuned",
          "Review screen with frames, payment re-check and outcome",
          "Drivers unable to pay kept apart from drive-offs",
          "An evidence pack per case for recovery or a dispute"
        ],
        industriesNote: "For any network of sites where each vehicle visit should be paid, carded or booked; pay-on-exit car parks too, as a check before a charge.",
        steps: [
          {
            n: 1,
            title: "Recognize each vehicle",
            text: "Cameras on site read each vehicle's plate at the entrance and follow it to the pump, charger, wash bay or dock and out. Watch-listed plates alert staff on arrival.",
            shot: {
              full: "assets/img/steps/vehicle-exception-review-1.jpg",
              alt: "The site view: the followed car boxed at the entrance with its plate read, and the cameras along its path."
            },
            features: [
              "Each vehicle detected, its plate read and tracked, entry to exit",
              "Watch-listed plates alert staff on arrival"
            ]
          },
          {
            n: 2,
            title: "Match the visit",
            text: "Each vehicle is tied to the session it used, then checked against the record that session should produce: the till payment, fleet card, wash plan or dock appointment.",
            shot: {
              full: "assets/img/steps/vehicle-exception-review-2.jpg",
              alt: "One visit's record: the shop till's camera at payment, the pump session and litres, and the till payment matched to it."
            },
            features: [
              "Pump, charger, wash and gate sessions tied to each vehicle",
              "Payments, fleet cards, wash plans and dock appointments matched"
            ]
          },
          {
            n: 3,
            title: "Flag the exceptions",
            text: "A visit with no match a few minutes after its session ends becomes an alert with its frames and session, or clears itself when a late payment arrives.",
            shot: {
              full: "assets/img/steps/vehicle-exception-review-3.jpg",
              alt: "The alert queue: unmatched visits by kind, each with its plate, place and amount, the ones that wait for a person marked."
            },
            features: [
              "Late payments clear their alert; false alerts measured and tuned"
            ]
          },
          {
            n: 4,
            title: "Review and decide",
            text: "Staff open the alert, re-check the payment and record the outcome: paid late, unable to pay, drive-off or dismissed. Nobody is charged before a person decides.",
            shot: {
              full: "assets/img/steps/vehicle-exception-review-4.jpg",
              alt: "The review screen: the visit's frames beside the payment re-check, and the outcomes to choose from."
            },
            features: [
              "Review screen with frames, payment re-check and outcome",
              "Drivers unable to pay kept apart from drive-offs",
              "An evidence pack per case for recovery or a dispute"
            ]
          }
        ],
        industryCases: [
          {
            industry: "retail",
            label: "Retail",
            image: "assets/img/industries/retail.jpg",
            problem: "At fuel stations, managers learn of a drive-off only when staff see it happen or the day's takings don't add up, and the fuel is written off. Drivers who can't pay are counted with the drive-offs, and fleet cards are used on cars they don't cover.",
            solution: "Each car is tied to its pump session and its till payment, and only the cars with no matching payment reach staff, with their frames. Drivers unable to pay are kept apart from drive-offs, so fewer litres are written off and each debt is pursued with its evidence."
          },
          {
            industry: "energy",
            label: "Energy",
            image: "assets/img/industries/energy.jpg",
            problem: "Charging-hub operators lose charger time to cars left in the bay after charging and to petrol cars parked at chargers. Idle fees go unbilled without proof, and a charging card can start a session for another car.",
            solution: "Each car is tied to its charging session and to the card or app account that started it. Idle minutes are billed with the frames and blocked bays are flagged to staff, so each charger serves more sessions."
          },
          {
            industry: "automotive",
            label: "Automotive",
            image: "assets/img/industries/automotive.jpg",
            problem: "Car-wash operators sell unlimited-wash plans tied to one plate, and can't see when one plan washes several cars. Damage claims arrive with no frames, so they are settled on the driver's word.",
            solution: "Each plate is checked against its plan at the wash gate, and a second car following through on one session is flagged. Entry and exit frames are kept, so plan sharing stops and damage claims settle on evidence."
          },
          {
            industry: "logistics",
            label: "Logistics & supply chain",
            image: "assets/img/industries/logistics.jpg",
            problem: "Yard managers at distribution centres pay carriers' waiting-time bills and damage claims they can't contest, because gate times and trailer condition live in a clerk's notes. A truck with no appointment or the wrong trailer is found at the dock, not the gate.",
            solution: "Each truck and trailer is read at the gate and checked against its dock appointment in the yard or warehouse software, Oracle's included, with timestamped frames from gate to dock. Waiting-time bills and damage claims are settled on evidence."
          },
          {
            industry: "travel-transport",
            label: "Travel & transport",
            image: "assets/img/industries/travel-transport.jpg",
            problem: "Truck-stop fuel desks approve a fleet card before the pump starts, but can't see whether the truck that fuels is the one the card was issued to. A misused card is caught only if someone sees it happen.",
            solution: "Each truck's plate and trailer number are read together and tied to the fleet card and the diesel dispensed. Card misuse surfaces early, and fleets get a record of each fill for their audit."
          }
        ],
        scope: {
          in: [
            "One site type at one pilot site, in a test environment",
            "Sessions, payments and appointments from file exports",
            "Payment modes, wrong-pump payments and late payments handled",
            "Blocked pumps, chargers and bays flagged for staff",
            "Plate-data retention, redaction and an access log"
          ],
          out: [
            "Live connectors and any write into the site's systems",
            "Alerts pushed to staff devices and the till",
            "The network view, retraining and staged model release",
            "Debt collection, handed to the network's recovery partner",
            "Damage detection; video as a certified fire or spill detector"
          ]
        },
        caseStudy: null
      },
      technology: {
        line: "Video stays on site; only events, chosen frames and outcomes reach OCI, in the customer's data region.",
        oracle: [
          { id: "oci", role: "Review app, model retraining" },
          { id: "ai-lakehouse", role: "Visits, alerts and outcomes" }
        ],
        diagram: {
          source: {
            name: "Site device and cameras",
            note: "with tills, site controllers and booking systems"
          },
          destinations: [
            { name: "Debt-recovery partner or police", note: "evidence pack sent for each case pursued" },
            { name: "Review screen, staff devices and the till" }
          ],
          toPlatform: "vehicle events and selected frames",
          fromPlatform: "alerts with their frames and records",
          platform: {
            label: "Oracle Cloud Infrastructure",
            services: "OCI Compute, OCI GPU Instances, OCI Object Storage, Oracle Autonomous AI Lakehouse, OCI Data Science"
          },
          app: {
            name: "Vehicle exception review by SoftServe",
            note: "checks each visit against its records; flags exceptions"
          },
          engine: {
            name: "NVIDIA AI Enterprise",
            note: "runs on site devices; models trained in OCI"
          }
        }
      },
      delivery: {
        povDuration: "6 weeks",
        scope: [
          "One pilot site on file exports: alerts, the review screen and an evidence pack per case.",
          "One network of sites live in one country: connectors, staff alerts, network view and model upkeep.",
          "Across countries and site types: a plate reader, rules and data region per country; health checks across sites."
        ],
        rows: [
          {
            area: "Seeing the site",
            cells: [
              { mark: "partial", text: "One pilot site; the pilot country's plates; watch-list alerts" },
              { mark: "included", text: "Every site of one network in one country" },
              { mark: "advanced", text: "A plate reader per country" }
            ]
          },
          {
            area: "Visits and records",
            cells: [
              { mark: "partial", text: "Sessions, payments and appointments from file exports" },
              { mark: "included", text: "Live connectors; payments split across cards or billed to an account" },
              { mark: "advanced", text: "Rules per region; new site types" }
            ]
          },
          {
            area: "Exceptions and review",
            cells: [
              { mark: "partial", text: "Alerts, the review screen and outcomes; false alerts tuned" },
              { mark: "included", text: "Alerts pushed to staff and the till; review deadlines" },
              { mark: "advanced", text: "Roles and escalation per region" }
            ]
          },
          {
            area: "Safety alerts",
            cells: [
              { mark: "partial", text: "Blocked pumps, chargers and bays" },
              { mark: "included", text: "Spills and smoke, once a model is trained for the site" },
              { mark: "advanced", text: "Response steps per region" }
            ]
          },
          {
            area: "Evidence and recovery",
            cells: [
              { mark: "partial", text: "An evidence pack per case" },
              { mark: "included", text: "Hand-off to the debt-recovery partner" },
              { mark: "advanced", text: "Recovery routes per country" }
            ]
          },
          {
            area: "Network view and model upkeep",
            cells: [
              { mark: "partial", text: "One store for the pilot site; one retraining run" },
              { mark: "included", text: "The network view; retraining, versions, rollout site by site" },
              { mark: "advanced", text: "Health checks across countries: model accuracy, devices and cameras" }
            ]
          }
        ],
        advanced: "across countries"
      }
    }
    /* vehicle-exception-review:END */

  ],

  forms: {
    /* Alex's order and names (2026-09-29). None is picked until the email
       has a domain, which then picks one (config.js formDomains). The legend
       is the noun "Role", as its siblings are nouns: "I am a…" read "I am a…
       An Oracle seller". */
    roles: [
      { value: "oracle-seller", label: "Oracle seller" },
      { value: "softserve", label: "SoftServe seller" },
      { value: "oracle-partner", label: "Oracle partner" },
      { value: "customer", label: "Customer" },
      { value: "other", label: "Other" }
    ],
    consent: {
      label: "I agree to SoftServe processing this inquiry. See the privacy policy.",
      linkLabel: "privacy policy",
      linkUrl: "https://www.softserveinc.com/en-us/privacy-policy"
    },
    productPlaceholder: "Not sure yet",
    labels: {
      name: "Full name",
      email: "Work email",
      company: "Company",
      role: "Role",
      product: "Product of interest",
      /* Alex, 2026-09-29: "not so good of a question". "Fix" presumed a fault
         and spoke to a customer only; a seller brings an account. This one
         reads the same for both, and the placeholder asks for the four facts
         a reply needs. */
      message: "What should we know first?",
      messagePlaceholder: "Who it’s for, what they do today, the volume, and what should change.",
      submitDemo: "Talk to us",
      sending: "Sending…",
      required: "Required",
      invalidEmail: "Enter a valid work email address."
    },
    demo: {
      anchor: "request-a-demo",
      heading: "Talk to us",
      sub: "Tell us the account or workflow you have in mind. We start with a workshop with your team, then scope a Jumpstart proof of value on your own data.",
      submitLabel: "Talk to us"
    },
    confirmations: {
      posted: {
        title: "Thanks, your request is in",
        body: "Someone from SoftServe’s Oracle dedicated practice will reply within two working days."
      }
    },
    offline: "This preview can’t send forms. Email {mailbox} and SoftServe’s Oracle dedicated practice will reply within two working days.",
    errors: {
      send: "That didn’t send. Please try again, or email {mailbox}.",
      limited: "Not sent: the site has had too many requests in the last hour. Please try again later, or email {mailbox}."
    }
  },

  salesKit: {
    page: {
      eyebrow: "For sellers",
      title: "Get the sales kit",
      body: "Enter your SoftServe or Oracle work email and we’ll email you the sales kit — what an account team needs to position SoftServe’s AI agents on Oracle and open the first customer conversation.",
      again: "Request another kit",
      routeLink: { label: "Talk to us", route: "#/#talk" },
      povTitle: "See the fit in an account?",
      povBody: "Let’s discuss a Proof of Value on the customer’s own data — 4–13 weeks, ending in measurable KPIs.",
      povLink: "Talk to us"
    },
    tab: {
      title: "Get the sales kit",
      body: "Enter your SoftServe or Oracle work email and we’ll email you the {product} sales kit — what an account team needs to position it and open the first customer conversation.",
      routeLabel: "Talk to us",
      nextDemo: "Have an account in mind? {link} — after a workshop, a Jumpstart proof of value on the customer’s own data runs {povDuration} and ends in measurable KPIs.",
      nextDemoLink: "Talk to us"
    },
    form: {
      emailLabel: "Work email",
      emailPlaceholder: "you@oracle.com",
      productLabel: "Kit for",
      productPlaceholder: "Choose a product",
      submit: "Send me the kit",
      submitting: "Sending…",
      eligibility: "For @softserveinc.com and @oracle.com addresses only.",
      otherRoute: "Customer or partner? {routeLink}, or ask your SoftServe or Oracle point of contact.",
      kitName: "{product} sales kit",
      /* The site offers no kit for all offers (2026-09-29). The sender still
         answers such a request made without the page, and names it with this
         (tools/sync-links.js copies it into mail/catalog.json). */
      kitNameAll: "full sales kit",
      errors: {
        product: "Choose the product you’re selling.",
        email: "Enter your work email.",
        domain: "The kit only goes to @softserveinc.com and @oracle.com addresses. Customer or partner? {routeLink} instead.",
        send: "That didn’t send. Please try again, or email {mailbox}.",
        limited: "Not sent: the limit on kit requests has been reached for now. Kits already sent are in your inbox or its spam folder. For anything else, email {mailbox}."
      },
      offline: "This preview can’t send the kit. Email {mailbox} to ask for it.",
      confirmations: {
        sent: { title: "Check your inbox", body: "We’ve emailed the {kitName} to {email}. Not there in a few minutes? Check spam, or write to {mailbox}." },
        queued: { title: "Your request is in", body: "The {kitName} will reach {email} within two working days. Nothing by then? Write to {mailbox}." }
      }
    }
  }
};
