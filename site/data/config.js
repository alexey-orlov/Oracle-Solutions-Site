window.SITE_CONFIG = {
  contactEmail: "oracle@softserveinc.com",
  formEndpoint: "",
  sellerGate: {
    allowedDomains: ["softserveinc.com", "oracle.com"],
    kitAutoSend: true,
    /* The site keeps nothing in the visitor's browser (2026-10-27); it only
       clears the keys earlier versions left (assets/forms.js mountKit). */
    retiredStorageKeys: [
      "oracle-ai-solutions:kit-email",
      "oracle-ai-solutions:seller-unlocked",
      "oracle-ai-solutions:review-ticks"
    ]
  },
  /* Talk to us reads the work email's domain (Alex, 2026-09-29): "I am a…"
     stays unpicked until the email has one. A domain below, or a subdomain of
     it, picks its role and fills Company with its name; any other picks
     `otherRole` and fills Company from the domain itself (acme.co.uk →
     Acme), except a personal mailbox, which fills none. What the visitor
     picks or types is never overwritten (assets/forms.js). */
  formDomains: {
    known: [
      { domain: "oracle.com", role: "oracle-seller", company: "Oracle" },
      { domain: "softserveinc.com", role: "softserve", company: "SoftServe" }
    ],
    otherRole: "customer",
    personal: [
      "gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "live.com",
      "msn.com", "yahoo.com", "icloud.com", "me.com", "mac.com", "aol.com",
      "proton.me", "protonmail.com", "gmx.com", "gmx.de", "mail.com",
      "zoho.com", "yandex.com", "yandex.ru", "mail.ru", "ukr.net", "i.ua"
    ]
  },
  productOrder: [
    "large-document-extraction",
    "account-insights",
    "workforce-optimization",
    "plan-vs-actual-investigation",
    "project-history-insights",
    "case-evidence-collection",
    "cross-system-erp-qa",
    "business-metrics-qa",
    "fleet-route-optimization",
    "repair-or-replace-decisions",
    "vehicle-exception-review",
    /* application-management-agents (PROVENANCE §76) */ "application-management-agents",
    /* The accelerator closes the list: it builds a platform, the solutions above run on one (PROVENANCE §74). */
    "ai-data-platform-accelerator"
  ],
  /* Links to the walkthrough, the video and the kit documents are not here:
     they live in links.json at the repo root (round 12, docs/CONFIG.md).
     Round 18 (Alex: "no fake and placeholder links"): the hero's frame
     renders only when links.json holds what it opens, so the `video` switch
     is retired, and `marketplace` may be true only with its listing URL.
     `videoPoster` is that frame's still, the product's own screen: it shows
     over the recording and, with no recording, over the walkthrough
     (2026-09-29, PROVENANCE §55). */
  products: {
    "account-insights": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/account-insights.jpg",
      successStoryUrl: ""
    },
    "case-evidence-collection": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "",
      successStoryUrl: ""
    },
    "plan-vs-actual-investigation": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/plan-vs-actual-investigation.jpg",
      successStoryUrl: ""
    },
    "project-history-insights": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/project-history-insights.jpg",
      successStoryUrl: ""
    },
    "large-document-extraction": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/large-document-extraction.jpg",
      successStoryUrl: ""
    },
    "workforce-optimization": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/workforce-optimization.jpg",
      successStoryUrl: ""
    },
    "cross-system-erp-qa": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/cross-system-erp-qa.jpg",
      successStoryUrl: ""
    },
    "business-metrics-qa": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "",
      successStoryUrl: ""
    },
    "fleet-route-optimization": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/fleet-route-optimization.jpg",
      successStoryUrl: ""
    },
    "repair-or-replace-decisions": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/repair-or-replace-decisions.jpg",
      successStoryUrl: ""
    },
    "vehicle-exception-review": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/vehicle-exception-review.jpg",
      successStoryUrl: ""
    },
    /* application-management-agents:BEGIN — the poster is the walkthrough's
       before → after screen (docs/ASSETS.md 1.6; PROVENANCE §76). */
    "application-management-agents": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/application-management-agents.jpg",
      successStoryUrl: ""
    },
    /* application-management-agents:END */
    /* ai-data-platform-accelerator:BEGIN — the poster is the walkthrough's
       Before and after screen with the time tile opened (docs/ASSETS.md 1.6). */
    "ai-data-platform-accelerator": {
      marketplace: false,
      marketplaceUrl: "",
      videoPoster: "assets/img/posters/ai-data-platform-accelerator.jpg",
      successStoryUrl: ""
    }
    /* ai-data-platform-accelerator:END */
  }
};
