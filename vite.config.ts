import { createHash } from "node:crypto";

import { markHelmetManaged } from "./src/lib/markHelmetManaged";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

import path from "path";
import { pathToFileURL } from "node:url";
import { mkdir, readFile, writeFile, stat } from "node:fs/promises";
import { componentTagger } from "lovable-tagger";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";
import { buildAfhDirectoryRoutes, loadAllFacilities } from "./src/data/afh/prerender";
import { articleAuthor, articlePublisher } from "./src/lib/schema";
import { listingsPageMeta } from "./src/data/afhListingsMeta";
import { TAXES_INHERITED_HOUSE } from "./src/data/taxesInheritedHouse";
import { renderAfhInventory, buildAfhListingRoutes, inventoryCounts, type AFHInventoryScope } from "./src/data/afhInventoryPrerender";
import { guideLibraryHtml } from "./src/data/guideLibrary";
import { calculatorNoteForRoute, FOUNDER_SIGNATURE, WHY_HEADING } from "./src/data/calculatorNotes";
import { cityRoutes as afhCityRoutes } from "./src/data/afhCityPages";
import { buildAlertFeed } from "./src/data/afhAlerts";
import { REDIRECTS } from "./src/data/redirects";
import { POLICY_PAGES } from "./src/data/policyPages";
import { GLOSSARY_A_TO_Z } from "./src/data/afhGlossary";
import { PROBATE_GLOSSARY_A_TO_Z } from "./src/data/probateGlossary";
import { PROBATE_PILLAR, PROBATE_PILLAR_SECTIONS, PROBATE_FAQS } from "./src/data/probatePillar";
import { PROBATE_START_HERE, PROBATE_START_HERE_ROUTES } from "./src/data/probateStartHere";
import { PROPERTY_TAX_AFTER_DEATH, PTX_PRERENDER_SECTIONS, PTX_FAQS } from "./src/data/propertyTaxAfterDeath";
import { MORTGAGE_AFTER_DEATH, MAD_PRERENDER_SECTIONS, MAD_FAQS } from "./src/data/mortgageAfterDeath";
import AGING_PARENT_ROUTES from "./src/data/agingParentRoutes.json";
import { FAMILY_SALE, FS_PRERENDER_SECTIONS, FS_FAQS } from "./src/data/familySaleEstate";
import { STAY_HOME, SH_PRERENDER_SECTIONS, SH_FAQS } from "./src/data/stayHomeCost";
import { FIFTY_FIVE, FP_PRERENDER_SECTIONS, FP_FAQS } from "./src/data/fiftyFivePlus";
import { CARE_CALCULATORS, careTypeFor } from "./src/lib/careCalculators";
import { SHORT_ANSWERS } from "./src/data/shortAnswers";
import { EMBED_BASE } from "./src/lib/calculatorEmbed";
import { EDITIONS as AFH_EDITIONS, LATEST as AFH_LATEST, LATEST_CHANGES as AFH_CHANGES, editionTitle, editionSummary, editionSections, editionPath, licensingArea, longDate as mktDate } from "./src/data/afhMarketReport";
import { MEDICAID_AND_THE_HOME, MTH_PRERENDER_SECTIONS, MTH_FAQS } from "./src/data/medicaidAndTheHome";
import { MVM_SHORT, MVM_TITLE, MVM_PRERENDER_SECTIONS, MVM_FAQS, MVM_PUBLISHED, MVM_REVIEWED } from "./src/data/medicareVsMedicaid";
import { CMH_SHORT, CMH_TITLE, CMH_PRERENDER_SECTIONS, CMH_FAQS, CMH_PUBLISHED, CMH_REVIEWED } from "./src/data/choosingMedicareHelp";
import { SELL_PARENTS_HOUSE_DEMENTIA, SPHD_PRERENDER_SECTIONS, SPHD_FAQS } from "./src/data/sellParentsHouseDementia";
import { DSCR_LOANS, DSCR_FAQS, dscrPrerenderSections } from "./src/data/afhDscrLoans";
import { AFH_MGMT, AFH_MGMT_FAQS, afhMgmtPrerenderSections } from "./src/data/afhManagementCompanies";
import { STATUTE_GUIDES, statuteGuideMeta } from "./src/data/statuteGuides";
import { AFH_ARTICLES, afhArticleMeta } from "./src/data/afhArticles";
import { REMODEL_PAGE, REMODEL_FAQS } from "./src/data/remodelPage";
import { JOURNEYS, QUESTIONS_PATH, journeyPath, libraryFaq, libraryFor, ALL_LIBRARY_ENTRIES, LIBRARIES, libraryEntriesAll, libraryJourneyPath, libraryFaqOf } from "./src/data/questionLibrary";
import { BEFORE_YOU_BUY, BYB_PRERENDER_SECTIONS, BYB_FAQS } from "./src/data/afhBeforeYouBuy";
import { LANES as AFH_FINANCING_LANES } from "./src/data/afhLenders";
import { countyResourcesPrerender } from "./src/data/countyOfficialResources";
import { FLOW_PAGES, FLOW_CHART_TEXT, DEADLINES_PATH, flowPrerenderSections } from "./src/data/probateFlow";
import { PROBATE_ACTIVITY_PATH, PROBATE_ACTIVITY_UPDATED, PROBATE_MONTHS, DAILY_WINDOW, SOURCES as PROBATE_ACTIVITY_SOURCES, ACTIVITY_TITLE, ACTIVITY_DESCRIPTION, ACTIVITY_FAQS, activitySummary, monthName as paMonth, longDate as paDate } from "./src/data/probateActivity";
import { AFH_FLOW_PAGES, AFH_FLOW_CHART_TEXT, AFH_RULES_PATH, afhFlowPrerenderSections } from "./src/data/afhFlow";
import { AFH_QUICK_LINKS, isAFHClubPath } from "./src/lib/afhQuickLinks";
import { RULE_CHANGES, PENDING_RULES, OUTDATED_ADVICE } from "./src/data/afhRuleChanges";
import { routeFaqForMeta } from "./src/data/routeFaqs";
import { readFileSync as readFileSyncForStats } from "node:fs";
import {
  buildAiPages, sectionsFromRenderedHtml, RENDERED_TEXT_PREFIXES, buildAiGlossary, buildAiRuleChanges, buildAiDirectory, buildAiStats,
  buildAiListingsOverview, buildAiGuideLibrary, buildLlmsTxt, buildLlmsFullTxt, AI_DATA_VERSION, DSHS_RECORDS_URL_PATTERN,
} from "./src/lib/aiData";

/* src/i18n/lite.ts replaces i18next and react-i18next in the browser and prerender
   builds (Oct 28, 2026, code splitting). Remove this to bring the real libraries back. */
const I18N_LITE = {
  "react-i18next": path.resolve(__dirname, "./src/i18n/lite.ts"),
  i18next: path.resolve(__dirname, "./src/i18n/lite.ts"),
};

/* Washington AFH statistics for the data page's prerendered text; generated by
   scripts/build-afh-stats.mjs from the directory data. */

const AFH_STATS = JSON.parse(readFileSyncForStats(path.resolve(__dirname, "src/data/afh/stats.json"), "utf8"));
const afhN = (x: number) => x.toLocaleString("en-US");
const afhTop3 = [...AFH_STATS.counties].sort((a: { homes: number }, b: { homes: number }) => b.homes - a.homes).slice(0, 3);
const afhSix = AFH_STATS.bedSizes.find((b: { beds: number }) => b.beds === 6)?.share ?? 0;

// Skip optimization for images smaller than 10KB
const MIN_OPTIMIZE_BYTES = 10 * 1024;


const SITE_URL = "https://realpropertyplanning.com";

interface RouteMeta {
  title: string;
  description: string;
  h1?: string;
  intro?: string;
  /** AEO quick-answer block — rendered first in SSG content for crawler extraction */
  quickAnswerQ?: string;
  quickAnswerA?: string;
  sections?: string[];
  cities?: string[];
  /** Set to true for pages that shouldn't be indexed (e.g. internal search) */
  noIndex?: boolean;
  /** LCP hero image to preload for this specific route (avoids preloading it on every other page, since all routes share one index.html) */
  heroImage?: string;
  /**
   * Emit static Article JSON-LD (author: David Stein, publisher: the hub) into
   * the prerendered HTML. React Helmet adds the same schema client-side, but
   * crawlers that don't execute JavaScript — most AI engines — never see that.
   * The static copy lives inside #root so hydration replaces it, avoiding a
   * duplicate once React mounts.
   */
  article?: { datePublished: string; dateModified?: string };
  /** Question/answer pairs rendered as visible FAQ plus static FAQPage JSON-LD.
   *  `path` (question library only): the page with the full answer, linked under it.
   *  `alts`: other phrasings, passed to /ai/pages.json for the Ask box; not rendered. */
  faq?: Array<{ q: string; a: string; path?: string; alts?: string[] }>;
  /**
   * Prerender the live AFH for-sale inventory (summary table, listing cards,
   * ItemList JSON-LD) from src/data/afhListings.ts into the static HTML,
   * placed right after the quick answer. See src/data/afhInventoryPrerender.ts.
   */
  afhInventory?: AFHInventoryScope;
  /** Write the full guides and articles library (src/data/guideLibrary.ts) into the static HTML as grouped links. */
  guideLibrary?: boolean;
}

const ROUTE_METADATA: Record<string, RouteMeta> = {
  /* The 25 /helping-an-aging-parent step pages (Oct 4, 2026), from
     src/data/agingParentRoutes.json (scripts/build-aging-parent-routes.mjs).
     Listed first so a hand-written entry below (e.g. the hub) wins. */
  ...Object.fromEntries(
    (AGING_PARENT_ROUTES as { path: string; title: string; h1: string; description: string }[]).map((r) => [
      r.path,
      { title: r.title, description: r.description, h1: r.h1, intro: r.description },
    ]),
  ),
  "/adult-family-home-costs": {
    title: "What It Costs to Live in an Adult Family Home, by City and County | AFH Club",
    description: "What it costs to live in an adult family home in any Washington city or county: the DSHS Medicaid daily and monthly rate for that county, typical private-pay ranges per resident, and how many licensed homes there accept Medicaid.",
    h1: "What It Costs to Live in an Adult Family Home, by City and County",
    intro: "Type a Washington city or county to see the DSHS Medicaid rate range for that county by care level, a typical private-pay range where one has been reviewed, and how many licensed adult family homes there accept Medicaid.",
  },
  /* The six standards pages; words live in src/data/policyPages.ts. */
  ...Object.fromEntries(
    POLICY_PAGES.map((p) => [
      p.path,
      {
        title: p.title,
        description: p.description,
        h1: p.h1,
        intro: `${p.intro} Last reviewed ${p.lastReviewed}.`,
        sections: p.sections.map(
          (s) => `${s.heading} — ${[...s.paragraphs, ...(s.bullets ?? [])].join(" ")}`
        ),
      } satisfies RouteMeta,
    ])
  ),
  "/": {
    title: "Probate, Estate & Senior Transition Guidance in Washington State | Real Property Planning",
    description:
      "A free educational hub for Washington State (WA) families: plain-language guides and calculators for probate, inherited property, adult family homes, and senior moves, plus a path to the right licensed professional. Call (206) 900-3015.",
    /* Dec 10, 2026 (David): matches the homepage h1 (RPPHomeV4: slogan, state, three topics). Dec 15: "guidance on". */
    h1: "Life, continued. Free guidance for families with aging parents, on decisions about property, estates and care. Washington State: Estate planning, Senior housing and Probate",
    /* Must match the image RPPHomeV3 actually renders. This still pointed at
       the retired /hero-v2.webp after the 2026 artwork swap, so every page
       load preloaded 243 KB of an image the homepage no longer displays —
       while the one it does display got no preload at all, which is the
       opposite of the intent. */
    /* Preload disabled. This injects a literal <link rel="preload" href="...">
       into index.html at build time, so it can only point at a fixed path in
       public/. The hero is now a Vite module import with a content-hashed
       filename, which this cannot know — leaving it set would preload a URL
       that 404s, which is what the retired /hero-v2.webp value was already
       doing. The <img> carries fetchPriority="high" regardless. */
    // heroImage: "/rpp-hero-2026.webp",
    intro:
      "Guiding seniors, families, and professionals through real estate and housing transitions across Washington State — downsizing, relocation, probate, inherited property, and senior living decisions — with calm guidance, practical coordination, and clear next steps.",
    sections: [],
    cities: [
      "Seattle", "Bellevue", "Kirkland", "Redmond", "Mercer Island", "Issaquah",
      "Everett", "Edmonds", "Lynnwood", "Mukilteo", "Mill Creek",
      "Tacoma", "University Place", "Gig Harbor", "Puyallup",
      "Bainbridge Island", "Poulsbo", "Silverdale", "Bremerton",
      "Mount Vernon", "Burlington", "Anacortes",
    ],
  },
  "/for-attorneys/how-it-works": {
    title: "How Real Property Planning Works With Attorneys | Referral Process",
    description:
      "A clear, document-style walkthrough of how Washington estate, probate, and family law attorneys use Real Property Planning — the guides to share with clients, how the featured broker and appraiser work independently, and how to make an introduction.",
    h1: "How Real Property Planning Works With Attorneys",
    intro:
      "This page is for Washington State estate and probate attorneys whose clients have real property to deal with. It walks through what Real Property Planning provides (free educational guides and tools), what the featured licensed broker and appraiser provide through their own practices, and how to make an introduction.",
  },
  "/for-attorneys": {
    title: "Probate Real Estate Reference for Attorneys in Washington State | Real Property Planning",
    description:
      "A free real estate reference for attorneys handling probate and estate matters in Washington State — plain-language guides on inherited and court-supervised property sales, plus introductions to a featured licensed broker and certified appraiser.",
    h1: "Real Estate Guidance for Probate & Estate Attorneys",
    quickAnswerQ: "What does Real Property Planning offer attorneys handling estate and probate real estate?",
    quickAnswerA: "Real Property Planning gives attorneys guides and tools to share with clients when real property is part of an estate, probate, or family law matter — and, when brokerage or appraisal work is needed, an introduction to a featured Washington licensed broker or certified appraiser who handles it through their own practice.",
    intro:
      "Real Property Planning is a free reference attorneys can point clients to when real property is involved in probate, trust administration, estate transitions, and senior housing moves throughout Washington State.",
  },
  "/executors": {
    title: "Help for Executors Selling Inherited Property in Washington State | Real Property Planning",
    description:
      "Are you an executor managing a probate property in Washington? Get calm, step-by-step guidance on pricing, preparing, and selling inherited real estate. Serving King, Snohomish & surrounding counties.",
    h1: "Guidance for Executors Managing Inherited Property",
    quickAnswerQ: "What should an executor do when there is real estate in the estate?",
    quickAnswerA: "Secure the property, confirm your legal authority to act, and get a realistic assessment of the home's condition and market value. The guides here walk through each of those steps; when the estate needs a valuation or a sale, you can contact the site's featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
    intro:
      "First time managing an estate property? These guides walk executors and trustees through every step — securing the home, understanding its value, deciding what to repair, pricing it, and selling it — and explain when a licensed professional should be involved.",
  },
  "/probate-estate-sales": {
    title: "Probate & Estate Property Sales in Washington State | Real Property Planning",
    description:
      "How a probate home sale works in Washington — court authority, valuation, preparation, and timelines — explained in plain language for executors and families, with help finding a licensed broker or appraiser when a property decision calls for one.",
    h1: "Probate & Estate Property Sales",
    quickAnswerQ: "How does selling a house through probate work in Washington State?",
    quickAnswerA:
      "In Washington, an estate property typically cannot be sold until the court grants the executor formal legal authority — usually through Letters Testamentary. Once that authority is in place, the process follows familiar real estate steps — evaluation, preparation, listing, negotiation, and closing — but with added requirements: a defensible appraisal, coordination among multiple decision-makers, and pricing that reflects the property's true condition rather than an automated estimate. Real Property Planning explains each stage; when you need a broker or appraiser, you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
    intro:
      "Probate sales involve court timelines, fiduciary duties, deferred maintenance, and family coordination. This page explains what to expect at each stage and where a licensed professional fits in, so executors, heirs, and attorneys know what comes next.",
  },
  "/why-valuation-matters": {
    title: "Why Valuation Matters for Probate & Inherited Property | Real Property Planning",
    description:
      "Learn why accurate valuation matters for probate real estate, inherited homes, estate sales, trust-owned property, pricing strategy, and family decision-making throughout Washington State.",
    h1: "Why Valuation Matters for Probate and Inherited Property",
    quickAnswerQ: "Why does property valuation matter in estate and probate sales?",
    quickAnswerA: "Accurate valuation prevents the two most expensive mistakes in estate property sales: overpricing that leads to months of carrying costs and lost buyer interest, and underpricing that leaves tens of thousands of dollars on the table.",
    intro:
      "Accurate valuation is the foundation of every successful estate property sale. Combined real estate broker and certified appraiser credentials provide a unique perspective on pricing strategy throughout Washington State.",
  },
  "/senior-transitions": {
    title: "Senior Housing Transitions & Downsizing in Washington State | Real Property Planning",
    description:
      "A free guide for seniors and families facing downsizing, relocation, and senior living decisions across Washington State: what to decide first, what each step involves, and how to find independent professionals for each one.",
    h1: "Senior Housing Transitions & Downsizing in Washington State",
    quickAnswerQ: "How does a senior housing transition usually work?",
    quickAnswerA: "Moving from a longtime home — to assisted living, a smaller place, or closer to family — usually runs in steps: choosing the next setting, evaluating the current home, preparing it, pricing it, and selling it. Real Property Planning explains each step in plain language and lists independent professionals, including a featured Washington licensed broker and certified appraiser, who provide the evaluation, pricing, and sale through their own practices.",
    intro:
      "When a parent or loved one needs to sell the family home, the process should feel steady — not rushed. This guide explains preparation, pricing, and the sale at the family's pace, and where to find independent professionals who handle each part throughout Washington State.",
  },
  "/how-the-process-works": {
    title: "How the Process Works — Estate Property Sales | Real Property Planning",
    description:
      "From the first conversation to closing day — how the sale of a probate, inherited, or trust-owned property in Washington State usually runs, and which independent professional handles each step.",
    h1: "How the Process Works",
    quickAnswerQ: "How does the estate and probate property sale process work?",
    quickAnswerA: "A licensed broker's estate sale usually runs in seven steps: a first conversation, property evaluation and condition-based pricing, preparation and vendor coordination, listing and marketing, offer review and negotiation, escrow and closing, and post-sale follow-up. Real Property Planning explains each step; a featured Washington licensed broker performs them through their own practice.",
    intro:
      "From the first conversation to closing day — how the sale of a probate, inherited, or trust-owned property in Washington State usually runs, and which independent professional handles each step.",
    sections: [
      "What process is this? — How a house is sold when the owner has died, the home is held in a trust, or a parent is moving out of the family home: seven steps with a licensed listing broker. Written for executors and personal representatives, trustees, heirs, adult children helping a parent move, and the professionals who refer them.",
      "Before step 1: who can sign — For a probate estate, usually the court-appointed personal representative; for a trust, the trustee; for a living owner, the owner or an agent under a power of attorney. Confirm with an attorney. Not the court side of probate, and not legal or tax advice.",
      "The seven steps — 1 Initial consultation. 2 Property review and pricing discussion. 3 Cleanout, repairs and vendor coordination. 4 Listing preparation and marketing. 5 Offer review, negotiation and contract. 6 Escrow and closing. 7 Post-sale support.",
    ],
  },
  "/for-cpas": {
    title: "Real Estate Guidance for CPAs | Real Property Planning",
    description:
      "Free reference guides on probate real estate, inherited property, trust-owned real estate, and estate sales that CPAs can share with the families they advise in Washington State.",
    h1: "Real Estate Guidance for CPAs and the Families They Advise",
    intro:
      "Real Property Planning gives CPAs plain-language guides on probate real estate, inherited property, trust-owned real estate, and estate sales to share with the families they advise, and lists a featured Washington licensed broker and certified appraiser they and their clients can contact directly when a valuation or sale is needed.",
  },
  "/for-financial-planners": {
    title: "Real Estate Guidance for Financial Planners | Real Property Planning",
    description:
      "Free reference guides on probate real estate, inherited property, trust-owned real estate, and estate sales that financial planners can share with the families they advise in Washington State.",
    h1: "Real Estate Guidance for Financial Planners and the Families They Advise",
    intro:
      "Real Property Planning gives financial planners plain-language guides on probate real estate, inherited property, trust-owned real estate, and estate sales to share with the families they advise, and lists a featured Washington licensed broker and certified appraiser they and their clients can contact directly when a valuation or sale is needed.",
  },
  "/about": {
    title: "About Real Property Planning | Senior Transitions & Estate Hub",
    description:
      "Real Property Planning is a free educational hub for seniors, families, executors, and the professionals who serve them — plain-language guidance on probate, inherited property, and senior housing transitions in Washington State, plus help finding the right professional.",
    h1: "About Real Property Planning",
    intro:
      "Real Property Planning is an independent, no-cost resource for families navigating probate, inherited property, estate sales, and senior housing transitions in Washington State. It was founded by David Stein, a Washington State licensed real estate broker and certified residential appraiser with more than 20 years in real estate (probate and estate sales, inherited property, property valuation and senior housing transitions) and a background in construction and contracting, brokerage, e-commerce and business ownership. He built it to give families clear information first and a path to the right professional second. The hub itself provides no brokerage or appraisal services; when those are needed, it points to featured licensed professionals who work independently through their own practices.",
  },
  "/faq": {
    title: "Probate Real Estate FAQ | Real Property Planning",
    description:
      "Answers to common questions about probate real estate, inherited homes, estate sales, trust-owned property, valuation, executors, and senior transitions in Washington.",
    h1: "Frequently Asked Questions About Probate Real Estate",
    intro:
      "Answers to common questions about probate real estate, inherited homes, estate sales, trust-owned property, valuation, executors, and senior transitions in Washington.",
  },
  "/contact": {
    title: "Contact Real Property Planning | Get Connected With the Right Help in Washington State",
    description:
      "Questions about probate, an inherited home, or a senior housing move? Reach Real Property Planning to be pointed to the right guide, tool, or licensed professional. Call (206) 900-3015.",
    h1: "Get Connected",
    intro:
      "Real Property Planning is a free educational resource for older adults, their families, and the professionals who work with them across Washington State. Whether you are navigating probate, an inherited property, a senior housing transition, or simply looking for independent professionals, use this page to ask a question and be pointed in the right direction.",
  },
  "/counties": {
    title: "Washington State Counties | Probate, Estate & Senior Transition Guides by County",
    description:
      "County-by-county guides to probate real estate, inherited property, estate sales, valuation, and senior transitions across Washington State (WA), with help finding a broker or appraiser who works each market.",
    h1: "Washington State Counties",
    intro:
      "Real Property Planning covers every county in Washington State with plain-language guidance on probate real estate, inherited property, estate sales, and senior transitions. Each county page explains what makes that market different and how to connect with a featured Washington licensed broker or certified appraiser who works there.",
  },
  "/king-county": {
    title: "Probate & Estate Real Estate in King County, WA | Real Property Planning",
    description:
      "Selling an inherited home in Seattle, the Eastside, or South King County. Neighborhood-level pricing for Capitol Hill, Mercer Island, Renton, Bellevue, and beyond.",
    h1: "Selling an Inherited Home in Seattle, the Eastside, or South King County",
    quickAnswerQ: "How does selling estate property work in King County's competitive market?",
    quickAnswerA: "King County's market is active, but condition-impaired or vacant estate properties don't automatically benefit. Start with an honest, condition-adjusted valuation calibrated to the specific neighborhood and buyer pool — not a county-wide average. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
    intro:
      "From Capitol Hill craftsmans to Mercer Island waterfront and Renton ramblers — King County estate properties demand neighborhood-level pricing, not county averages. This page explains what to know before pricing or preparing a King County estate property, and how to find a broker or appraiser who works the neighborhood.",
    sections: countyResourcesPrerender("king-county"),
    cities: [
      "Seattle", "Bellevue", "Kirkland", "Redmond", "Bothell", "Woodinville",
      "Issaquah", "Sammamish", "Mercer Island", "Shoreline", "Renton", "Newcastle",
      "Kenmore", "Lake Forest Park", "Burien", "Federal Way", "Kent",
    ],
  },
  "/snohomish-county": {
    title: "Probate & Estate Real Estate in Snohomish County, WA | Real Property Planning",
    description:
      "Estate property sales from Edmonds to Monroe. Waterfront homes in Mukilteo, family houses in Mill Creek, rural acreage near Arlington — priced for the actual neighborhood.",
    h1: "Estate Property Sales from Edmonds to Monroe — Snohomish County, WA",
    quickAnswerQ: "How do probate and estate property sales work in Snohomish County?",
    quickAnswerA: "Snohomish County stretches from Edmonds and Mukilteo waterfronts to Mill Creek suburbs to rural acreage near Monroe and Arlington — each with its own buyer pool. Pricing and preparation should follow the specific neighborhood the home sits in. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
    intro:
      "Waterfront homes in Mukilteo, longtime family houses in Mill Creek, rural acreage near Arlington — every Snohomish corner has its own buyer pool. This page explains what to know about pricing and preparing an estate property here, and how to find a broker or appraiser who works the area.",
    sections: countyResourcesPrerender("snohomish-county"),
    cities: [
      "Everett", "Edmonds", "Lynnwood", "Mukilteo", "Mill Creek", "Bothell",
      "Snohomish", "Lake Stevens", "Marysville", "Monroe", "Arlington",
    ],
  },
  "/pierce-county": {
    title: "Probate & Estate Real Estate in Pierce County, WA | Real Property Planning",
    description:
      "Inherited homes in Tacoma's North End, Gig Harbor waterfronts, and Puyallup family communities. Honest condition assessment and Pierce-County-specific pricing.",
    h1: "Inherited Homes in Tacoma, Gig Harbor, and Across Pierce County",
    quickAnswerQ: "What should executors know about selling inherited property in Pierce County?",
    quickAnswerA: "Pierce County's housing inventory leans older — many estate properties are pre-1950 craftsmans or mid-century homes carrying years of deferred maintenance. The right strategy depends on the specific neighborhood: a Stadium District craftsman is a different conversation than a Lakewood rambler or a Gig Harbor view lot.",
    intro:
      "Tacoma's North End craftsmans, Gig Harbor waterfronts, and Puyallup family homes each face a different buyer pool. This page covers what to know about condition assessment and Pierce-County-specific pricing, and how to find a broker or appraiser who works the market.",
    sections: countyResourcesPrerender("pierce-county"),
    cities: [
      "Tacoma", "University Place", "Gig Harbor", "Puyallup", "Bonney Lake",
      "Lakewood", "Sumner", "Fircrest", "Milton",
    ],
  },
  "/kitsap-county": {
    title: "Probate & Estate Real Estate in Kitsap County, WA | Real Property Planning",
    description:
      "Estate property guidance for Bainbridge Island, Poulsbo, Bremerton, Silverdale, and Kitsap waterfront communities: how local pricing works and how to find a featured local broker or appraiser.",
    h1: "Estate and Inherited Property Sales in Kitsap County",
    intro:
      "Kitsap County's waterfront properties, military-adjacent communities, and ferry-served islands create distinctive valuation considerations for estate sales — Bainbridge premiums, Bremerton revitalization dynamics, and Poulsbo's small-town buyer pool each behave differently.",
    cities: [
      "Bainbridge Island", "Poulsbo", "Silverdale", "Bremerton",
      "Port Orchard", "Kingston", "Suquamish",
    ],
  },
  "/skagit-county": {
    title: "Skagit County Probate & Estate Real Estate | Real Property Planning",
    description:
      "Estate and inherited property guidance for Mount Vernon, Anacortes, Burlington, and the Skagit Valley. Local pricing for waterfront and farm properties.",
    h1: "Estate and Inherited Property Sales in Skagit County",
    intro:
      "Skagit County estate properties span Anacortes waterfront homes, Mount Vernon and Burlington town houses, and rural farmland in the valley — each with valuation considerations standard market analysis often misses.",
    cities: [
      "Mount Vernon", "Burlington", "Anacortes", "Sedro-Woolley",
      "La Conner", "Concrete", "Bow", "Edison",
    ],
  },
  "/seattle-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Seattle, WA | Real Property Planning",
    description:
      "Selling an inherited Seattle home — from Ballard to Beacon Hill. Neighborhood-specific pricing for Capitol Hill condos, West Seattle craftsmans, and Magnolia view homes.",
    h1: "Selling an Inherited Seattle Home — From Ballard to Beacon Hill",
    intro:
      "A Capitol Hill condo, a West Seattle craftsman, and a Magnolia view home are three completely different sales — different buyer pools, different prep decisions, different price ceilings. Estate properties inside Seattle city limits reward neighborhood-specific pricing far more than they reward broad market averages.",
  },
  "/bellevue-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Bellevue, WA | Real Property Planning",
    description:
      "Bellevue estate and trust property sales for higher-value homes — Bridle Trails, Somerset, West Bellevue, Newport Shores, and Medina. Defensible pricing for fiduciaries.",
    h1: "Bellevue Estate & Trust Property Sales — Built for Higher-Value Homes",
    intro:
      "Bellevue estate sales often involve trust-owned property, multiple beneficiaries, and homes in the $1.5M–$5M range where a 2% pricing error becomes a six-figure mistake. Bridle Trails, Somerset, West Bellevue, and Newport Shores each carry their own buyer expectations — and the prep that makes sense for a Medina view home is rarely the prep that makes sense for a Crossroads condo.",
  },
  "/tacoma-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Tacoma, WA | Real Property Planning",
    description:
      "Inherited Tacoma homes — North End craftsmans, Stadium District character homes, South End ramblers. Targeted prep for the Tacoma buyer pool.",
    h1: "Inherited Tacoma Homes — North End Craftsmans to South End Ramblers",
    intro:
      "Many Tacoma estate homes were built before 1950 and carry decades of deferred maintenance — character-rich houses in the North End and Stadium District, mid-century ramblers in the South End, and post-war homes across Hilltop and Eastside. The right move is rarely \"fix everything\"; it's knowing which targeted repairs the Tacoma buyer pool will actually pay for, and which ones to skip.",
  },
  "/resources/estate-sale-companies": {
    title: "Estate Sale Companies | Resources | Real Property Planning",
    description:
      "Estate sale companies in Washington State that organize, price, and conduct sales of personal property and household contents during probate and estate transitions.",
    h1: "Estate Sale Companies in Washington State",
    intro:
      "Estate sale companies in Washington State that organize, price, and conduct sales of personal property and household contents during probate and estate transitions.",
  },
  "/resources/probate-estate-attorneys": {
    title: "Probate & Estate Attorneys | Resources | Real Property Planning",
    description:
      "Probate and estate attorneys in Washington State who guide families and fiduciaries through the probate process and estate administration.",
    h1: "Probate and Estate Attorneys in Washington State",
    intro:
      "Probate and estate attorneys in Washington State who guide families and fiduciaries through the probate process and estate administration.",
  },
  "/resources/cpas-financial-advisors": {
    title: "CPAs & Financial Advisors | Resources | Real Property Planning",
    description:
      "CPAs and financial advisors in Washington State who help with estate tax, capital gains, and financial planning related to inherited property.",
    h1: "CPAs and Financial Advisors in Washington State",
    intro:
      "CPAs and financial advisors in Washington State who assist with estate tax, capital gains, and financial planning related to inherited property.",
  },
  "/resources/senior-living-communities": {
    title: "Senior Living Communities | Resources | Real Property Planning",
    description:
      "Assisted living, independent living, and memory care communities throughout Washington State for families navigating senior housing transitions.",
    h1: "Senior Living Communities in Washington State",
    intro:
      "Assisted living, independent living, and memory care communities throughout Washington State for families navigating senior housing transitions.",
  },
  "/resources/property-preparation-services": {
    title: "Property Prep Services | Resources | Real Property Planning",
    description:
      "Cleanout, staging, repair, and preparation services for estate and transition properties throughout Washington State.",
    h1: "Property Preparation Services in Washington State",
    intro:
      "Cleanout, staging, repair, and preparation services for estate and transition properties throughout Washington State.",
  },
  "/resources/moving-relocation-services": {
    title: "Moving & Relocation | Resources | Real Property Planning",
    description:
      "Moving companies and relocation specialists experienced with estate and senior transitions throughout Washington State.",
    h1: "Moving and Relocation Services in Washington State",
    intro:
      "Moving companies and relocation specialists experienced with estate and senior transitions throughout Washington State.",
  },
  "/testimonials": {
    title: "Testimonials & Reviews | Real Property Planning",
    description:
      "Read client reviews and testimonials about working with Real Property Planning for probate property sales, estate transitions, and senior moves throughout Washington State.",
    h1: "Client Testimonials and Reviews",
    intro:
      "Read what families and professionals say about the featured broker and appraiser and about Real Property Planning's guidance on probate property sales, estate transitions, and senior moves throughout Washington State.",
  },
  "/share-your-experience": {
    title: "Share Your Experience | Real Property Planning",
    description:
      "Tell us how Real Property Planning helped. Your words may be published on our testimonials page, only with your permission and only as you asked to be credited.",
    h1: "Share Your Experience",
    intro:
      "If a guide, a calculator, or an introduction to the right professional helped you, we'd be glad to hear about it. Nothing is published automatically.",
  },
  "/guides-and-resources": {
    title: "Guides & Articles | Probate, Estate & Senior Transition Guidance | Real Property Planning",
    description:
      "Clear, practical guides and articles for families, executors, trustees, and professionals navigating probate, inherited property, senior transitions, pricing, and real estate decisions in Washington State.",
    h1: "Guides & Articles",
    guideLibrary: true,
    intro:
      "Practical answers to common questions about probate, inherited homes, senior transitions, and pricing — written in plain language for families, executors, trustees, and professionals throughout Washington State.",
  },

  // ─── Counties (remaining 17) — H1 pattern: "{County}, WA" ──────────────
  "/whatcom-county": {
    title: "Probate & Estate Real Estate in Whatcom County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Bellingham, Ferndale, Lynden, and the Whatcom County communities. Local pricing for waterfront, rural, and in-town homes.",
    h1: "Whatcom County, WA",
    intro: "From Bellingham bayfront homes to Lynden farmhouses and Ferndale family neighborhoods, Whatcom County estate properties span very different buyer pools. Pricing and preparation should follow the actual market the home sits in. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/thurston-county": {
    title: "Probate & Estate Real Estate in Thurston County, WA | Real Property Planning",
    description: "Estate and inherited property sales across Olympia, Lacey, Tumwater, and the South Sound. Honest condition assessment and Thurston-County-specific pricing.",
    h1: "Thurston County, WA",
    quickAnswerQ: "How do practical probate and estate sale strategies work in Thurston County?",
    quickAnswerA: "Thurston County's government-employment-driven market creates a steady buyer pool that behaves differently from faster-growing metro areas. This page explains how to set realistic expectations and plan an estate sale around Thurston County's measured market dynamics, and how to connect with a featured Washington licensed broker or certified appraiser who works the county.",
    intro: "Olympia's older established neighborhoods, Lacey's mid-century inventory, and Tumwater's family communities each carry different buyer expectations. Pricing should be condition-based and calibrated to the actual neighborhood. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/clark-county": {
    title: "Probate & Estate Real Estate in Clark County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Vancouver, Camas, Battle Ground, Ridgefield, and the Southwest Washington market. Pricing built for the local Portland-metro buyer pool.",
    h1: "Clark County, WA",
    intro: "Clark County estate sales play to a Portland-influenced buyer pool — Vancouver waterfront condos, Camas family homes, and Battle Ground acreage each behave differently. Pricing should follow the actual sub-market, not the metro average. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/spokane-county": {
    title: "Probate & Estate Real Estate in Spokane County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Spokane, Spokane Valley, Liberty Lake, and the Inland Northwest. Honest condition-based pricing for the Spokane buyer pool.",
    h1: "Spokane County, WA",
    intro: "Spokane's South Hill craftsmans, Spokane Valley ramblers, and Liberty Lake newer construction draw different buyers and tolerate different prep choices. Pricing should be condition-adjusted and built for the Spokane market — not Westside assumptions. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/benton-county": {
    title: "Probate & Estate Real Estate in Benton County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Kennewick, Richland, West Richland, and the Tri-Cities. Local pricing calibrated to the Benton County buyer pool.",
    h1: "Benton County, WA",
    intro: "Tri-Cities estate properties — Kennewick family homes, Richland mid-centurys, West Richland newer construction — reward neighborhood-specific pricing and an honest read on condition. A sale here needs that local discipline from the first pricing conversation. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/yakima-county": {
    title: "Probate & Estate Real Estate in Yakima County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Yakima, Selah, Sunnyside, and the lower Yakima Valley. Honest pricing calibrated to local buyer expectations and decades-held homes.",
    h1: "Yakima County, WA",
    intro: "Yakima Valley buyers expect honest pricing and negotiate hard on condition. Pricing should rest on the property's actual features — not Westside comparables that don't translate. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/franklin-county": {
    title: "Probate & Estate Real Estate in Franklin County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Pasco, West Pasco, and the Tri-Cities side of Franklin County. Pricing built for the local agricultural-and-suburban buyer pool.",
    h1: "Franklin County, WA",
    intro: "Pasco's growing neighborhoods and Franklin County's mix of newer construction and rural acreage call for buyer-pool-specific pricing. Executors, trustees, and families need condition-based valuation before any sale decision. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/cowlitz-county": {
    title: "Probate & Estate Real Estate in Cowlitz County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Longview, Kelso, Castle Rock, and the Lower Columbia. Honest pricing for Cowlitz County's regional buyer pool.",
    h1: "Cowlitz County, WA",
    intro: "Longview's established neighborhoods, Kelso family homes, and Castle Rock acreage each carry their own pricing dynamics. Valuation should be condition-adjusted and built for the Cowlitz County market. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/grays-harbor-county": {
    title: "Probate & Estate Real Estate in Grays Harbor County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Aberdeen, Hoquiam, Montesano, Ocean Shores, and the Washington coast. Local pricing for coastal and inland properties.",
    h1: "Grays Harbor County, WA",
    intro: "Coastal properties in Ocean Shores, working-town homes in Aberdeen and Hoquiam, and rural acreage near Montesano all behave differently. Pricing should follow the buyer pool the home actually competes in. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/island-county": {
    title: "Probate & Estate Real Estate in Island County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Whidbey Island, Camano Island, Oak Harbor, Coupeville, Langley, and Freeland. Local pricing for waterfront and view homes.",
    h1: "Island County, WA",
    intro: "Whidbey and Camano estate properties — waterfront, view lots, and inland family homes — each carry distinct buyer pools shaped by ferry access, the Naval base, and second-home demand. Pricing should follow the actual sub-market. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/jefferson-county": {
    title: "Probate & Estate Real Estate in Jefferson County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Port Townsend, Port Hadlock, Chimacum, and the Olympic Peninsula. Local pricing for historic, waterfront, and rural homes.",
    h1: "Jefferson County, WA",
    intro: "Port Townsend's Victorian-era homes, Port Hadlock waterfront properties, and Chimacum acreage attract different buyers and reward different prep choices. Pricing should be condition-based and calibrated to the local market. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/lewis-county": {
    title: "Probate & Estate Real Estate in Lewis County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Centralia, Chehalis, Napavine, and the I-5 corridor through Lewis County. Honest local pricing for in-town and rural homes.",
    h1: "Lewis County, WA",
    intro: "Lewis County's mix of established Centralia and Chehalis neighborhoods, smaller-town homes, and rural acreage each behave differently. Pricing should follow the actual buyer pool — not regional averages. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/mason-county": {
    title: "Probate & Estate Real Estate in Mason County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Shelton, Belfair, Allyn, Hoodsport, and Mason County's waterfront and rural communities. Local pricing for varied property types.",
    h1: "Mason County, WA",
    intro: "Mason County estate properties span Shelton in-town homes, Belfair and Allyn waterfront, and rural acreage across the peninsula. Pricing should be condition-based and built for each sub-market's specific buyer pool. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/pacific-county": {
    title: "Probate & Estate Real Estate in Pacific County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Long Beach, Ilwaco, Raymond, South Bend, and Pacific County's coastal communities. Honest pricing for coastal and inland properties.",
    h1: "Pacific County, WA",
    intro: "Long Beach Peninsula vacation homes, Ilwaco coastal properties, and Raymond and South Bend in-town houses each face very different buyer pools. Pricing should follow the home's actual market. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/san-juan-county": {
    title: "Probate & Estate Real Estate in San Juan County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for San Juan Island, Orcas Island, Lopez Island, and the San Juans. Local pricing for waterfront, view, and island properties.",
    h1: "San Juan County, WA",
    intro: "San Juan, Orcas, and Lopez Island estate properties draw a specific buyer pool shaped by ferry access, second-home demand, and limited inventory. Pricing should follow the actual island sub-market. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/skamania-county": {
    title: "Probate & Estate Real Estate in Skamania County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Stevenson, Carson, North Bonneville, and the Columbia River Gorge area. Local pricing for rural, view, and waterfront homes.",
    h1: "Skamania County, WA",
    intro: "Skamania County's Columbia Gorge properties — Stevenson in-town homes, Carson rural acreage, and view lots near North Bonneville — each carry their own pricing dynamics. Valuation should be condition-based and tailored to the local market. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },
  "/wahkiakum-county": {
    title: "Probate & Estate Real Estate in Wahkiakum County, WA | Real Property Planning",
    description: "Estate and inherited property guidance for Cathlamet, Skamokawa, and Wahkiakum County's Lower Columbia communities. Local pricing for rural, river, and in-town homes.",
    h1: "Wahkiakum County, WA",
    intro: "Wahkiakum County estate properties — Cathlamet town homes, Skamokawa river properties, and rural acreage — each face a small, specific buyer pool. Executors and families need honest pricing before any sale decision. Real Property Planning explains the process; you can contact its featured Washington licensed broker or certified appraiser directly, or hire anyone you choose.",
  },

  // ─── Single-page service hubs ──────────────────────────────────────────
  "/real-estate-appraiser": {
    title: "Certified Real Estate Appraiser in Washington State | Real Property Planning",
    description: "Licensed and certified real estate appraiser serving all of Washington State. Residential, estate, probate, and senior transition appraisals accepted by courts, lenders, and the IRS.",
    h1: "Certified Residential Real Estate Appraiser in Washington State",
    intro: "Washington State Certified Residential Appraiser providing valuations for probate, estate, trust, divorce, and senior transition matters — accepted by courts, lenders, attorneys, and the IRS.",
  },
  "/realtor": {
    title: "Realtor | Real Property Planning",
    description: "Experienced real estate guidance for seniors, families, executors, and professionals navigating important property decisions in Washington State.",
    h1: "Realtor Serving Seniors, Families, and Estate Transitions",
    intro: "Experienced real estate guidance for seniors, families, executors, trustees, and the professionals who advise them throughout Washington State.",
  },
  "/wills": {
    title: "Wills & Real Estate | What Families Need to Know | Real Property Planning",
    description: "Learn how wills affect real property decisions in Washington State. Understand what executors, heirs, and families should know about selling or transferring a home during estate administration.",
    h1: "Wills and Real Estate in Washington State",
    intro: "How wills affect real property decisions in Washington State — what executors, heirs, and families should know about selling or transferring a home during estate administration.",
  },
  "/power-of-attorney": {
    title: "Power of Attorney & Real Estate in Washington State | Real Property Planning",
    description: "If you hold Power of Attorney for an aging parent or loved one in Washington State, this guide explains the real estate decisions, home sales, and appraisals you may face, and which independent licensed professionals handle each part.",
    h1: "Power of Attorney and Real Estate in Washington State",
    intro: "Practical guidance for agents holding Power of Attorney who must make real estate decisions for an aging parent or loved one — including sales, valuations, and timing.",
  },
  "/estate-liquidation": {
    title: "Estate Liquidation & Estate Sales | Real Property Planning",
    description: "Estate liquidation services in Washington State — from estate sales and cleanouts to donation coordination and preparing the home for market. Guidance for executors, heirs, and families.",
    h1: "Estate Liquidation and Estate Sales in Washington State",
    intro: "Coordinating estate sales, cleanouts, donation logistics, and preparing the home for market — practical estate liquidation guidance for executors, heirs, and families throughout Washington State.",
  },
  "/trustees": {
    title: "Trustees — Real Estate Guidance for Trust-Held Property | Real Property Planning",
    description: "Practical real estate guidance for trustees and successor trustees selling trust-held property throughout Washington State.",
    h1: "Real Estate Guidance for Trustees and Successor Trustees",
    intro: "Practical, fiduciary-aware real estate guidance for trustees and successor trustees managing the sale of trust-held property throughout Washington State.",
  },

  // ─── Educational guides (16) — each with unique H1/title/description ──
  "/guides/how-probate-real-estate-works": {
    title: "How Probate Real Estate Sales Work in Washington State | Real Property Planning",
    description: "A comprehensive guide to how probate property sales work in Washington — including legal authority, timing, pricing, preparation, and what executors and attorneys need to know.",
    h1: "How Probate Real Estate Sales Work in Washington State",
    intro: "A comprehensive walkthrough of how probate property sales work in Washington — legal authority, timing, pricing, preparation, and what executors and attorneys need to know.",
  },
  "/guides/what-executors-should-do": {
    title: "What Executors Should Do Before Selling an Inherited Home | Real Property Planning",
    description: "A practical step-by-step guide for executors and personal representatives — from securing the property and confirming authority to pricing, preparation, and managing the sale.",
    h1: "What Executors Should Do Before Selling an Inherited Home",
    intro: "Step-by-step guidance for executors and personal representatives — securing the property, confirming authority, pricing, preparing, and managing the sale.",
  },
  "/guides/appraisal-vs-cma": {
    quickAnswerQ: SHORT_ANSWERS["/guides/appraisal-vs-cma"].q,
    quickAnswerA: SHORT_ANSWERS["/guides/appraisal-vs-cma"].a,
    title: "Appraisal vs. CMA for Probate & Estate Property | Real Property Planning",
    description: "Understand the difference between a formal appraisal and a CMA — and why it matters when selling probate, estate, or inherited property in Washington State.",
    h1: "Appraisal vs. CMA: What's the Difference for Estate Property?",
    intro: "When does an estate need a formal appraisal versus a Comparative Market Analysis? A clear breakdown of the differences and when each is appropriate.",
  },
  "/guides/out-of-state-families": {
    title: "How Out-of-State Families Can Manage a WA Property Sale | Real Property Planning",
    description: "Practical guidance for remote executors, trustees, heirs, and families managing the sale of inherited or estate property in Washington State (WA) from out of state.",
    h1: "How Out-of-State Families Manage a Washington Property Sale",
    intro: "Practical guidance for remote executors, trustees, heirs, and families managing the sale of inherited or estate property in Washington State (WA) from out of state.",
  },
  "/guides/senior-transition-differences": {
    title: "How Senior Transition Sales Differ From Ordinary Home Sales | Real Property Planning",
    description: "Understanding the emotional, logistical, and practical differences between selling a longtime family home during a senior transition and a conventional real estate transaction.",
    h1: "How Senior Transition Sales Differ From Ordinary Home Sales",
    intro: "Understanding the emotional, logistical, and practical differences between selling a longtime family home during a senior transition and a conventional real estate transaction.",
  },
  "/guides/inherited-house-washington": {
    title: "What to Do With an Inherited House in Washington State | Real Property Planning",
    description: "A practical guide to your options when you inherit a house in Washington — including selling, keeping, renting, valuation, preparation, tax considerations, and family coordination.",
    h1: "What to Do With an Inherited House in Washington State",
    intro: "Your options when you inherit a house in Washington — selling, keeping, renting, valuation, preparation, tax considerations, and family coordination.",
  },
  "/guides/executor-sell-house-before-probate-washington": {
    title: "Can an Executor Sell a House Before Probate in Washington State? | Real Property Planning",
    description: "Understanding when an executor can — and cannot — sell estate property in Washington State (WA). Learn what steps to take while waiting for legal authority.",
    h1: "Can an Executor Sell a House Before Probate in Washington State?",
    intro: "When an executor can — and cannot — sell estate property in Washington State, and what to do while waiting for legal authority.",
  },
  "/guides/appraisal-before-selling-inherited-property": {
    quickAnswerQ: SHORT_ANSWERS["/guides/appraisal-before-selling-inherited-property"].q,
    quickAnswerA: SHORT_ANSWERS["/guides/appraisal-before-selling-inherited-property"].a,
    title: "Do I Need an Appraisal Before Selling Inherited Property? | Real Property Planning",
    description: "When a formal appraisal is needed for inherited property — and when a professional market assessment may be enough. A practical guide for executors and families.",
    h1: "Do I Need an Appraisal Before Selling Inherited Property?",
    intro: "When a formal appraisal is needed for inherited property — and when a professional market assessment is enough.",
  },
  "/guides/heirs-disagree-selling-house": {
    title: "What Happens If Heirs Disagree on Selling a House? | Real Property Planning",
    description: "Practical guidance for families navigating heir disagreements about inherited property — understanding options, reaching agreement, and moving forward.",
    h1: "What Happens If Heirs Disagree on Selling a House?",
    intro: "Practical guidance for families navigating heir disagreements about inherited property — options, reaching agreement, and moving forward.",
  },
  "/guides/pricing-house-trust-estate": {
    title: "How Do You Price a House in a Trust or Estate? | Real Property Planning",
    description: "A practical guide to pricing estate and trust-owned property — why standard approaches fail and what valuation-informed strategy looks like.",
    h1: "How Do You Price a House in a Trust or Estate?",
    intro: "A practical guide to pricing estate and trust-owned property — why standard approaches fall short and what valuation-informed strategy looks like.",
  },
  "/guides/sell-house-during-probate-washington": {
    title: "Can You Sell a House During Probate in Washington State? | Real Property Planning",
    description: "Yes — once the executor has court-issued authority. Learn how the process works, what to expect, and how to avoid common mistakes when selling during probate.",
    h1: "Can You Sell a House During Probate in Washington State?",
    intro: "Yes — once the executor has court-issued authority. How the process works, what to expect, and how to avoid common mistakes.",
  },
  [TAXES_INHERITED_HOUSE.PATH]: {
    title: `${TAXES_INHERITED_HOUSE.SEO_TITLE} | Real Property Planning`,
    description: TAXES_INHERITED_HOUSE.DESCRIPTION,
    h1: TAXES_INHERITED_HOUSE.TITLE,
    quickAnswerQ: "Do you pay tax when you sell an inherited house in Washington?",
    quickAnswerA: TAXES_INHERITED_HOUSE.SHORT_ANSWER,
    intro: TAXES_INHERITED_HOUSE.EXAMPLE.lines.join(" "),
  },
  [STAY_HOME.PATH]: {
    title: `${STAY_HOME.TITLE} | Real Property Planning`,
    description: STAY_HOME.DESCRIPTION,
    h1: STAY_HOME.TITLE,
    quickAnswerQ: "Can my parent afford to stay in their house with in-home care in Washington?",
    quickAnswerA: STAY_HOME.SHORT_ANSWER,
    intro: "A worksheet for Washington families deciding whether a parent can stay at home: the housing costs that continue, the care hours at Washington rates, income and savings, a worked example, and the ways families close the gap. General information, not financial advice.",
    sections: SH_PRERENDER_SECTIONS,
    faq: SH_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: STAY_HOME.PUBLISHED, dateModified: STAY_HOME.REVIEWED },
  },
  [FIFTY_FIVE.PATH]: {
    title: `${FIFTY_FIVE.TITLE} | Real Property Planning`,
    description: FIFTY_FIVE.DESCRIPTION,
    h1: FIFTY_FIVE.TITLE,
    quickAnswerQ: "What is a 55+ community, and what should a family know before a parent buys into one in Washington?",
    quickAnswerA: FIFTY_FIVE.SHORT_ANSWER,
    intro: "A guide for Washington families: what makes a community legally 55+ or 62+, who can live there, how owning a home on a rented lot works, what to get in writing before buying, and what happens to the home when the owner dies. General information, not legal advice.",
    sections: FP_PRERENDER_SECTIONS,
    faq: FP_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: FIFTY_FIVE.PUBLISHED, dateModified: FIFTY_FIVE.REVIEWED },
  },
  [FAMILY_SALE.PATH]: {
    title: `${FAMILY_SALE.TITLE} | Real Property Planning`,
    description: FAMILY_SALE.DESCRIPTION,
    h1: FAMILY_SALE.TITLE,
    quickAnswerQ: "Can an executor buy the house from the estate, or sell it to a family member, in Washington?",
    quickAnswerA: FAMILY_SALE.SHORT_ANSWER,
    intro: "For Washington executors, trustees and heirs: when the person in charge of an estate or trust wants to buy the house or sell it to a relative, how to set a defensible price, the protections that keep the sale from being undone, and taking the house as an inheritance instead. General information, not legal advice.",
    sections: FS_PRERENDER_SECTIONS,
    faq: FS_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: FAMILY_SALE.PUBLISHED, dateModified: FAMILY_SALE.REVIEWED },
  },
  [MORTGAGE_AFTER_DEATH.PATH]: {
    title: `${MORTGAGE_AFTER_DEATH.TITLE} | Real Property Planning`,
    description: MORTGAGE_AFTER_DEATH.DESCRIPTION,
    h1: MORTGAGE_AFTER_DEATH.TITLE,
    quickAnswerQ: "What happens to the mortgage when someone dies in Washington?",
    quickAnswerA: MORTGAGE_AFTER_DEATH.SHORT_ANSWER,
    intro: "For Washington executors, heirs and surviving spouses: who keeps paying the mortgage after a death, how to become a confirmed successor in interest with the servicer, when a family member can keep the existing loan, who is personally responsible for the debt, and what happens to a reverse mortgage. General information, not legal or financial advice.",
    sections: MAD_PRERENDER_SECTIONS,
    faq: MAD_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: MORTGAGE_AFTER_DEATH.PUBLISHED, dateModified: MORTGAGE_AFTER_DEATH.REVIEWED },
  },
  [PROPERTY_TAX_AFTER_DEATH.PATH]: {
    title: `${PROPERTY_TAX_AFTER_DEATH.TITLE} | Real Property Planning`,
    description: PROPERTY_TAX_AFTER_DEATH.DESCRIPTION,
    h1: PROPERTY_TAX_AFTER_DEATH.TITLE,
    quickAnswerQ: "Who pays the property taxes after someone dies in Washington, and when are they due?",
    quickAnswerA: PROPERTY_TAX_AFTER_DEATH.SHORT_ANSWER,
    intro: "For executors and heirs in Washington: the property tax payments that keep coming due after a death, why the October payment is easy to miss, interest, senior exemptions and deferrals, the mortgage escrow, and what happens at the sale. General information, not legal or tax advice.",
    sections: PTX_PRERENDER_SECTIONS,
    faq: PTX_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: PROPERTY_TAX_AFTER_DEATH.PUBLISHED, dateModified: PROPERTY_TAX_AFTER_DEATH.REVIEWED },
  },
  "/guides/how-long-sell-probate-property": {
    title: "How Long Does It Take to Sell a Probate Property? | Real Property Planning",
    description: "Realistic timelines for probate property sales in Washington State — from court authority to closing. Understand what affects the timeline and how to plan.",
    h1: "How Long Does It Take to Sell a Probate Property?",
    intro: "Realistic timelines for probate property sales in Washington State — from court authority to closing — and what affects the timeline.",
  },
  "/guides/executor-first-steps-house": {
    title: "What Should an Executor Do First With a House? | Real Property Planning",
    description: "A practical guide to the first decisions an executor needs to make about estate property — from securing the home to planning for sale.",
    h1: "What Should an Executor Do First With a House?",
    intro: "The first decisions an executor needs to make about estate property — from securing the home to planning for sale.",
  },
  "/guides/sell-inherited-house-broker-wholesaler-flipper": {
    title: "Selling an Inherited House in WA: Broker, Wholesaler or Flipper? | Real Property Planning",
    description: "A Washington State broker compares listing an inherited or estate house, selling to a wholesaler, and selling to a flipper, and how to compare what the estate actually keeps. WA.",
    h1: "Selling an Inherited House in Washington? A Licensed Broker, a Wholesaler, or a House Flipper?",
    intro: "A Washington State broker's view on cash offers for inherited and estate houses: who actually buys the house in a wholesale assignment, what a flipper's offer has to cover, and how to compare the net proceeds of each option.",
    quickAnswerQ: "Should I sell an inherited house to a wholesaler, a flipper, or list it in Washington State?",
    quickAnswerA: "Compare what the estate actually keeps. Ask for a written estimate of net proceeds under each realistic option, including fees, closing costs, repairs, holding costs and lien payoffs, alongside the closing date, earnest money and the buyer's right to cancel or assign. A listing lets investors and other buyers compete for the house as-is; a wholesaler who assigns the contract has no duty to seek competing offers.",
    article: { datePublished: "2026-12-16" },
    faq: [
      { q: "What is a real estate wholesaler?", a: "In a typical assignment deal, the wholesaler signs a purchase agreement as the buyer and, if the agreement permits assignment, transfers that right to an investor for a fee. The investor then closes on the house. A wholesaler buying for their own account generally has no obligation to list the property or solicit competing offers." },
      { q: "What should I check before accepting a cash offer on an inherited house?", a: "Ask for proof of funds, check who is named as the buyer, and read the cancellation and assignment provisions. Ask whether the buyer can and will close if they never find an investor, and get the answer in writing." },
      { q: "Must a Washington broker market a house publicly?", a: "When a broker markets residential property to a limited group, Washington law generally requires marketing it at the same time to the public and all other brokers, with an exception for the owner's or occupant's health or safety. It does not require the owner to allow access to the home." },
    ],
  },
  "/guides/sell-inherited-house-as-is-or-fix": {
    title: "Should You Sell an Inherited House As-Is or Fix It Up? | Real Property Planning",
    description: "A practical guide to deciding whether to sell an inherited property as-is or invest in repairs. Understand the trade-offs and when each approach makes sense.",
    h1: "Should You Sell an Inherited House As-Is or Fix It Up?",
    intro: "Deciding whether to sell an inherited property as-is or invest in repairs — the trade-offs and when each approach makes sense.",
  },

  // ===== Guided Journey Hub pages =====
  "/helping-an-aging-parent": {
    title: "Helping an Aging Parent — A Calm Family Roadmap | Real Property Planning",
    description: "Guidance for adult children and families supporting aging parents — housing, caregiving, downsizing, and major life decisions across Washington State.",
    h1: "Helping an Aging Parent",
    intro: "A guided journey for families helping a parent or loved one through housing, care, and major life transitions — calm, practical, and free of pressure.",
  },
  "/washington-probate-guide": {
    title: `${PROBATE_PILLAR.TITLE} | Real Property Planning`,
    description: PROBATE_PILLAR.DESCRIPTION,
    h1: PROBATE_PILLAR.TITLE,
    ...(PROBATE_PILLAR.COVER ? { heroImage: PROBATE_PILLAR.COVER } : {}),
    quickAnswerQ: "How does probate work in Washington when there is a house?",
    quickAnswerA: PROBATE_PILLAR.SHORT_ANSWER,
    intro: "A flow chart for executors, heirs, trustees and families dealing with a house after a death in Washington: answer one question about how the house was owned, and each box opens a short page with your next steps. General information, not legal advice.",
    sections: FLOW_CHART_TEXT,
    article: { datePublished: "2026-09-30", dateModified: "2026-10-01" },
  },
  ...Object.fromEntries(
    FLOW_PAGES.map((fp) => [
      fp.path,
      {
        title: `${fp.title} | Washington State Probate Guide`,
        description: fp.description,
        h1: fp.title,
        intro: fp.summary[0],
        sections: flowPrerenderSections(fp),
        article: { datePublished: "2026-10-01", dateModified: "2026-10-01" },
      },
    ])
  ),
  [DEADLINES_PATH]: {
    title: "Washington State Probate Deadlines & Key Rules | Real Property Planning",
    description: "Every Washington State (WA) probate deadline and rule that matters for a house, in one table with its statute: notice to heirs, inventory, creditor claims, will contests, small estates, transfer on death deeds, estate tax, and common questions.",
    h1: "Washington State Probate Deadlines & Key Rules",
    quickAnswerQ: "What are the main Washington probate deadlines?",
    quickAnswerA: "After the court appoints the personal representative: notice to heirs and beneficiaries within 20 days (RCW 11.28.237), the inventory within three months (RCW 11.44.015), and creditor claims due four months after the notice to creditors is first published (RCW 11.40.051). A will contest must be filed within four months of the will being admitted (RCW 11.24.010).",
    intro: "The dates and rules that matter when there is a house, each with its statute, from the Washington Probate & Estate Property Guide. General information, not legal advice.",
    sections: PROBATE_PILLAR_SECTIONS.filter((x) => !x.startsWith("Paths")),
    faq: PROBATE_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: "2026-09-30", dateModified: "2026-10-01" },
  },
  [PROBATE_ACTIVITY_PATH]: {
    title: `${ACTIVITY_TITLE} | Real Property Planning`,
    description: ACTIVITY_DESCRIPTION,
    h1: ACTIVITY_TITLE,
    quickAnswerQ: "How many probate cases does Snohomish County open each month?",
    quickAnswerA: activitySummary(),
    intro: "A monthly count of new probate cases in Snohomish County Superior Court, Washington, from the state courts' caseload reports and the county clerk's daily new-case reports. Counts only: no names, case numbers or addresses. General information, not legal advice.",
    sections: [
      `New probate cases by month (Snohomish County): ${PROBATE_MONTHS.map((m) => `${paMonth(m.month)} ${m.snohomish ?? "not yet available"}`).join("; ")}.`,
      `Latest 30 days of clerk reports (${paDate(DAILY_WINDOW.from)} to ${paDate(DAILY_WINDOW.to)}, ${DAILY_WINDOW.reports} business days): ${DAILY_WINDOW.groups.map((g) => `${g.label}: ${g.count}`).join("; ")}. ${DAILY_WINDOW.notShown} more probate-category cases were not shown in the public reports.`,
      "What the numbers mean: property in a living trust, joint tenancy, a transfer on death deed or with a named beneficiary passes outside probate and is not counted; not every estate has a house; a will filed with the clerk is not a probate (RCW 11.20.010 requires delivering an original will within 30 days of learning of the death).",
      `Sources: ${PROBATE_ACTIVITY_SOURCES.map((x) => `${x.label} (${x.href})`).join("; ")}.`,
    ],
    faq: ACTIVITY_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: "2026-12-21", dateModified: PROBATE_ACTIVITY_UPDATED },
  },
  "/probate-glossary": {
    title: "Washington State Probate & Estate Glossary: Terms Explained | Real Property Planning",
    description: `${PROBATE_GLOSSARY_A_TO_Z.length} Washington State (WA) probate and estate property terms in plain English: personal representative, letters testamentary, nonintervention powers, creditor claims, transfer on death deeds, stepped-up basis and estate tax, each with its statute.`,
    h1: "Washington State Probate & Estate Glossary",
    quickAnswerQ: "What are nonintervention powers in Washington probate?",
    quickAnswerA: "Authority the court can grant the personal representative of a solvent estate to settle it without further court orders, including to sell, mortgage or lease real estate without court approval or confirmation (RCW 11.68.090). Most Washington estates are administered this way.",
    intro: `${PROBATE_GLOSSARY_A_TO_Z.length} terms you will meet when settling an estate, inheriting a house or selling one in Washington, in plain English, each linked to the guide that explains it and, where there is one, the statute behind it. General information, not legal advice.`,
    sections: PROBATE_GLOSSARY_A_TO_Z.map((t) => `${t.term}${t.aka ? ` (${t.aka})` : ""} — ${t.definition}${t.source ? ` Source: ${t.source.label}.` : ""}`),
  },
  "/estate-probate-inherited-property": {
    title: "Estate, Probate & Inherited Property — Guided Journey | Real Property Planning",
    description: "A clear roadmap for executors, trustees, heirs, and families managing estate, probate, and inherited property matters in Washington State.",
    h1: "Estate, Probate & Inherited Property — Where to Begin",
    intro: "A guided journey for executors, trustees, and heirs handling probate, estate settlement, and inherited real estate — step by step.",
  },
  "/what-to-do-with-the-house": {
    title: "What To Do With the House — Sell, Keep, or Prepare | Real Property Planning",
    description: "A guided roadmap for families deciding what to do with a family or inherited home — sell, keep, repair, or prepare for transition.",
    h1: "What To Do With the House",
    intro: "Sell, keep, repair, or prepare? A calm, guided journey for families weighing what to do with a family home or inherited property.",
  },
  "/understanding-housing-care-options": {
    title: "Understanding Housing & Care Options | Real Property Planning",
    description: "Plain-language overview of independent living, assisted living, memory care, adult family homes, and in-home support across Washington State.",
    h1: "Understanding Housing & Care Options",
    intro: "Compare independent living, assisted living, memory care, adult family homes, and in-home support — a calm orientation for families.",
  },
  "/understanding-senior-transitions": {
    title: "Understanding Senior Transitions | Real Property Planning",
    description: "A guided overview of senior moves, downsizing, housing changes, and family coordination across Washington State.",
    h1: "Understanding Senior Transitions",
    intro: "A calm guide to senior moves, downsizing, and the housing, care, and family coordination that goes with them.",
  },
  "/date-of-death-valuation-property-appraisals": {
    title: "Date-of-Death Valuation & Estate Property Appraisals | Real Property Planning",
    description: "Certified date-of-death valuations and estate property appraisals for probate, trusts, stepped-up basis, and tax filings in Washington State.",
    h1: "Date-of-Death Valuation & Estate Property Appraisals",
    intro: "A certified date-of-death appraisal supports stepped-up basis, estate filings, and fair distribution among heirs — performed to professional appraisal standards.",
  },
  "/estate-planning-powers-of-attorney": {
    title: "Estate Planning Attorneys in Washington State | Real Property Planning",
    description: "What an estate planning attorney does: drafts wills, trusts, powers of attorney, and health care directives. Choose your own attorney and confirm their license at wsba.org.",
    h1: "Estate Planning Attorney",
    intro: "An estate planning attorney drafts the documents that let the right people act if you cannot. This page explains their role; you choose your own attorney. For the documents themselves, see /planning-before-a-crisis/legal-documents.",
  },
  "/building-your-professional-team": {
    title: "Building Your Professional Team | Real Property Planning",
    description: "Connect with attorneys, CPAs, lenders, care managers, and other independent professionals supporting estate, probate, and senior transition decisions.",
    h1: "Building Your Professional Team",
    intro: "Estates and senior transitions often require a coordinated team. This guided journey helps families find the right independent professionals.",
  },
  "/downsizing-preparing-for-transition": {
    title: "Downsizing & Preparing for a Transition | Real Property Planning",
    description: "A calm, step-by-step guide to downsizing, sorting belongings, and preparing a longtime home for a senior move or major life transition.",
    h1: "Downsizing & Preparing for a Transition",
    intro: "Decades of belongings, a longtime home, and a major move ahead — a calm, step-by-step roadmap for families preparing to downsize.",
  },
  "/executor-responsibilities-first-steps": {
    title: "Executor Responsibilities — First Steps | Real Property Planning",
    description: "A practical roadmap for newly appointed executors and personal representatives in Washington State — duties, timelines, and first 30–60 days.",
    h1: "Executor Responsibilities — First Steps",
    intro: "Just appointed as executor or personal representative? A clear roadmap of your duties, timelines, and the most important first steps.",
  },
  "/preparing-home-for-sale-during-transition": {
    title: "Preparing a Home for Sale During a Major Transition | Real Property Planning",
    description: "Coordinated cleanout, repairs, and staging for estate, probate, and senior transition home sales across Washington State.",
    h1: "Preparing a Home for Sale During a Transition",
    intro: "Cleanout, repairs, staging — coordinated preparation for homes being sold during probate, estate settlement, or a senior move.",
  },
  "/selling-an-inherited-home": {
    title: "Selling an Inherited Home — Calm Roadmap | Real Property Planning",
    description: "A calm, plain-language roadmap for heirs, executors, and families selling an inherited home in Washington State — taxes, basis, timing, and process.",
    h1: "Selling an Inherited Home",
    intro: "A calm roadmap for heirs and executors selling an inherited home — covering taxes, basis, timing, heirs' coordination, and the sale process.",
  },
  "/aging-in-place-staying-home-safely": {
    title: "Aging in Place & Staying Home Safely | Real Property Planning",
    description: "A calm guide to aging in place, evaluating safety, and planning ahead for caregiving and housing decisions in Washington State.",
    h1: "Aging in Place & Staying at Home Safely",
    intro: "What aging in place really means — how families evaluate safety, plan ahead, and weigh in-home support against future housing changes.",
  },

  // ===== Bulk-added SSG coverage (144 previously-uncovered routes) =====
  "/afh-club": {
    title: "AFH Club | Adult Family Home Resource Network | Real Property Planning",
    description: "Washington State's resource network for adult family home owners, buyers, sellers, prospective providers, and the professionals who serve them — a directory of every licensed home, current homes for sale, licensing and WABO guides, cost and ROI calculators, and a directory of independent professionals.",
    h1: "AFH Club — Washington's adult family home resource network",
    quickAnswerQ: "What is AFH Club?",
    quickAnswerA: "AFH Club is Real Property Planning's section for adult family homes in Washington State. It has two audiences: families looking for a licensed home, and operators who want to open, buy, sell, license, or run one. It includes a statewide directory of every licensed adult family home in Washington — more than 6,000 homes in all 39 counties, from DSHS licensing records — current NWMLS listings of adult family homes for sale, plain-language guides to DSHS licensing, WABO building inspections, costs, and compliance, and a network of brokers, appraisers, business brokers, and management companies who work in this niche.",
    intro: "An adult family home is a regular house licensed by Washington State DSHS to care for up to six adults. Buying, selling, or opening one involves a real estate transaction and a DSHS licensing process that have to move together, and most brokers, lenders, and inspectors have never handled one. AFH Club exists to close that gap with reference material written from transaction experience and a directory built from state licensing data.",
    sections: [
      "For families — Find every licensed adult family home in your city, with capacity, specialty designations for dementia, mental health, and developmental disabilities, Medicaid status, and a link to the home's DSHS inspection record. Learn how to read inspection reports and what the enforcement levels mean.",
      "For buyers and prospective providers — Guides to who can open an adult family home, DSHS licensing and Home Care Aide certification, training requirements, the WABO building inspection checklist, startup and annual costs, whether to buy as an individual or through an LLC, and how a Change of Ownership (CHOW) works. Current listings of adult family homes for sale across Western Washington.",
      "For sellers and retiring operators — What transfers and what does not when an adult family home is sold, why the license never transfers, how to value the business separately from the real estate, and how to plan a retirement sale around the DSHS approval timeline.",
      "Five professional categories, independently engaged — Real estate brokerage, independent appraisal, business brokerage for the operation itself, management companies that handle day-to-day work under the owner's license, and investors who back qualified buyers. Each operates through a separate business that visitors contact directly and is responsible for its own services, fees, advice, and client relationships. Appraisal and brokerage are kept on separate transactions.",
    ],
    faq: routeFaqForMeta("/afh-club"),
  },
  "/afh-club/building-inspection": {
    title: "AFH Building & Inspection Requirements | AFH Club | Real Property Planning",
    description: "Complete guide to Washington State AFH building requirements — WABO inspection process, what WABO is, common modifications, new build vs remodel vs existing home, and septic requirements.",
    h1: "AFH Building Requirements & Inspections",
    quickAnswerQ: "What building requirements does an adult family home have to meet in Washington?",
    quickAnswerA: "Before DSHS will license an adult family home, the local building official must inspect and approve the house (WAC 388-76-10700) using the Adult Family Home Local Building Inspection Checklist (DSHS 15-604), developed by WABO with DSHS. The checklist covers bedroom egress and classification, emergency escape windows, smoke and carbon monoxide alarms, ramps with a maximum 1:12 slope and handrails on both sides, and bathroom grab bars. Homes licensed after September 20, 2026 also need interior doors at least 27 inches wide. For a home on septic, DSHS asks for local health authority approval stating how many people, not bedrooms, the system can serve. The checklist asks for a floor plan of every floor.",
    intro: "Most adult family homes start as ordinary single-family houses. Turning one into a licensed home means bringing it up to a code standard written for residents who may use wheelchairs, need help evacuating, or cannot manage stairs. The modifications — ramps, bathroom reconfiguration, window changes, alarm systems — are the largest and least predictable startup cost, and the inspection has to pass before DSHS will finish licensing.",
    sections: [
      "Three ways to get a building — Convert a home you own or buy (the most common path); build new to the checklist from the ground up; or buy an existing licensed home through a Change of Ownership. Buying an operating home means the building was approved when first licensed and, per DSHS, is held to the rules in place then, but the buyer still files a full DSHS license application.",
      "Common modifications — Ramps, so a bedroom whose exit has stairs can be classified for residents who need help evacuating; grab bars at toilets, tubs and showers; escape windows in every resident bedroom; smoke alarms in each resident bedroom and CO alarms on each level; 27-inch interior doors in homes licensed after September 20, 2026; septic approval for occupancy count.",
      "The inspection process — Download the checklist and walk your own property against it first. Contact your local building official early; requirements vary by jurisdiction. If construction is needed, get the permit the work requires first and ask the building department whether it must be finaled before the AFH inspection. The building department completes the inspection section of the checklist, and DSHS will not license the home until the building official has approved it.",
    ],
    faq: routeFaqForMeta("/afh-club/building-inspection"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/afh-club/wabo-inspection-guide": {
    title: "What Is WABO? A Simple Overview | AFH Club | Real Property Planning",
    description: "A simple overview of WABO and the WABO inspection process for Adult Family Homes in Washington State (WA) — what WABO is, who inspects the home, and why it matters before buying.",
    h1: "What Is WABO? A Simple Overview for Washington State Adult Family Homes",
    quickAnswerQ: "What is WABO and what is a WABO inspection for an Adult Family Home?",
    quickAnswerA: "WABO is the Washington Association of Building Officials, a nonprofit professional association — it is not the agency that licenses Adult Family Homes and generally does not inspect the property itself. A 'WABO inspection' is informal shorthand for the local building inspection performed by your city or county building department using the Adult Family Home Local Building Inspection Checklist, which WABO developed in cooperation with DSHS.",
    intro: "Everyone in the adult family home world says 'WABO inspection,' and almost no one means what the words say. This is the short version for buyers and prospective providers who need to know what actually happens and who does it.",
    faq: routeFaqForMeta("/afh-club/wabo-inspection-guide"),
    article: { datePublished: "2026-07-26", dateModified: "2026-09-28" },
  },
  "/afh-club/wabo-technical-guide": {
    title: "WABO Checklist & Technical Requirements | AFH Club | Real Property Planning",
    description: "A technical guide to the WABO Adult Family Home Building Inspection Checklist in Washington State (WA) — what the checklist covers, common delays, and why passing does not mean licensed.",
    h1: "WABO Checklist: The Technical Guide for Washington State Adult Family Homes",
    quickAnswerQ: "What does the WABO Adult Family Home building inspection checklist cover?",
    quickAnswerA: "The checklist addresses resident bedroom exits and classifications, emergency escape windows, smoke and carbon monoxide alarms, doors and hardware, ramps and landings, stairs and handrails, bathroom grab bars, shower dimensions, and fire access and water supply. A passed checklist confirms the building meets AFH code requirements, but it is not the same as a DSHS license — DSHS separately decides whether the provider and home qualify for licensing. DSHS also has physical rules the checklist does not show: homes licensed after September 20, 2026 need interior doors of at least 27 inches wherever residents pass through (WAC 388-76-10715). A continuously licensed home that changes owners is exempt; a lapsed former AFH is not.",
    intro: "The checklist is the code standard an adult family home has to meet. This guide walks the checklist item by item, explains the bedroom classifications that drive most of the cost, and flags the items that most often cause delays.",
    faq: routeFaqForMeta("/afh-club/wabo-technical-guide"),
    article: { datePublished: "2026-07-26", dateModified: "2026-09-28" },
  },
  "/afh-club/washington-afh-data": {
    title: "Washington State Adult Family Homes by the Numbers | AFH Club",
    description: `${afhN(AFH_STATS.state.homes)} licensed adult family homes and ${afhN(AFH_STATS.state.beds)} beds in Washington State (WA): counts by county, home size, Medicaid, specialty designations, and ECS and SBS contracts, from DSHS data. Free CSV download.`,
    h1: "Washington State Adult Family Homes by the Numbers",
    quickAnswerQ: "How many licensed adult family homes are there in Washington?",
    quickAnswerA: `${afhN(AFH_STATS.state.homes)} licensed adult family homes with ${afhN(AFH_STATS.state.beds)} licensed beds in ${AFH_STATS.state.counties} of Washington's 39 counties, according to the DSHS Adult Family Home Locator (retrieved ${AFH_STATS.retrievedFrom} to ${AFH_STATS.retrievedTo}). ${afhSix}% are licensed for six residents, ${AFH_STATS.shares.medicaid}% hold a Medicaid contract, and ${afhTop3.map((c: { county: string; homes: number }) => `${c.county} (${afhN(c.homes)})`).join(", ")} counties have the most homes.`,
    intro: "Every licensed adult family home in Washington, counted from the state's own records: how many there are, where they are, how big they are, and which contracts and specialty designations they hold. Counts only, nothing estimated; county table available as a CSV.",
    sections: [
      `By capacity — ${AFH_STATS.bedSizes.map((b: { beds: number; homes: number; share: number }) => `${b.beds} beds: ${afhN(b.homes)} homes (${b.share}%)`).join("; ")}.`,
      `Specialty designations (training-based, not quality ratings) — dementia ${AFH_STATS.shares.dementia}%, mental health ${AFH_STATS.shares.mentalHealth}%, developmental disabilities ${AFH_STATS.shares.developmentalDisabilities}% of homes.`,
      "Medicaid contract versus Medicaid income — A Medicaid contract is permission, not income. It means DSHS will pay the home if a Medicaid resident lives there. It does not show how many Medicaid residents a home has today, which care classifications they are in, or what the home is actually paid. A buyer confirms those from the home's DSHS payment records and resident census, never from the locator.",
      `Specialty contracts — Expanded Community Services (ECS) ${AFH_STATS.shares.ecs}%, Specialized Behavior Support (SBS) ${AFH_STATS.shares.sbs}% of homes statewide; they belong to the owner and do not transfer in a sale.`,
      `By county — ${[...AFH_STATS.counties].filter((c: { homes: number }) => c.homes > 0).map((c: { county: string; homes: number; beds: number }) => `${c.county} ${afhN(c.homes)} homes, ${afhN(c.beds)} beds`).join("; ")}.`,
      "Method — counts of records in the DSHS Adult Family Home Locator for all 39 counties; see /research-methodology. Download: /data/washington-afh-by-county.csv",
      `Using these figures — you may quote them with a link to this page. Suggested citation: Real Property Planning, "Washington State Adult Family Homes by the Numbers," compiled from the DSHS Adult Family Home Locator (retrieved ${AFH_STATS.retrievedFrom} to ${AFH_STATS.retrievedTo}), https://realpropertyplanning.com/afh-club/washington-afh-data`,
    ],
  },
  "/afh-club/washington-adult-family-home-guide": {
    title: "Washington State Adult Family Homes: The Complete Guide | AFH Club",
    description: "What a Washington State (WA) adult family home is, who licenses it, what the house and the owner need, how homes are paid, and what happens when one is sold, with a path for opening, running, buying, selling or evaluating an AFH.",
    h1: "Washington State Adult Family Homes: The Complete Guide",
    heroImage: "/afh-washington-guide-cover.webp",
    quickAnswerQ: "What is an adult family home in Washington?",
    quickAnswerA: "An adult family home is a regular house licensed by DSHS to care for two to six adults who are not related to the provider, or up to eight with DSHS approval (RCW 70.128.010). The license belongs to the provider, not the house, so it never transfers in a sale: every new owner applies for a new one (WAC 388-76-10105). Most homes are paid mainly by Medicaid, at a daily rate set by each resident's CARE classification and where the home is.",
    intro: "A flow chart for anyone opening, running, buying, selling or investing in an adult family home in Washington: pick what you want to do, and each box opens a short page with your next steps.",
    sections: AFH_FLOW_CHART_TEXT,
    article: { datePublished: "2026-09-29", dateModified: "2026-10-01" },
  },
  ...Object.fromEntries(
    AFH_FLOW_PAGES.map((fp) => [
      fp.path,
      {
        title: `${fp.title} | AFH Club`,
        description: fp.description,
        h1: fp.title,
        intro: fp.summary[0],
        sections: afhFlowPrerenderSections(fp),
        article: { datePublished: "2026-10-01", dateModified: "2026-10-01" },
      },
    ])
  ),
  [AFH_RULES_PATH]: {
    title: "Washington State Adult Family Homes: Rules & Key Figures | AFH Club",
    description: "The rules and figures that matter for a Washington State (WA) adult family home, each with its source: licensing, capacity, zoning, owner experience, training, the building inspection, fees, inspections, payment, and what happens in a sale.",
    h1: "Washington State Adult Family Homes: Rules & Key Figures",
    quickAnswerQ: "What is an adult family home in Washington?",
    quickAnswerA: "An adult family home is a regular house licensed by DSHS to care for two to six adults who are not related to the provider, or up to eight with DSHS approval (RCW 70.128.010). The license belongs to the provider, not the house, so it never transfers in a sale: every new owner applies for a new one (WAC 388-76-10105). Most homes are paid mainly by Medicaid, at a daily rate set by each resident's CARE classification and where the home is.",
    intro: `For anyone opening, running, buying, selling or investing in an adult family home in Washington: the rules that matter, in plain English, with a path to the right guide. Washington has ${afhN(AFH_STATS.state.homes)} licensed adult family homes with ${afhN(AFH_STATS.state.beds)} beds; ${afhSix}% are licensed for six residents and ${AFH_STATS.shares.medicaid}% hold a Medicaid contract (DSHS locator, retrieved ${AFH_STATS.retrievedTo}).`,
    sections: [
      "At a glance — Licensed by DSHS Residential Care Services (chapter 388-76 WAC). Two to six unrelated adults; DSHS may approve seven or eight (RCW 70.128.010, WAC 388-76-10031). The provider, entity representative or a resident manager lives in the home unless it has 24-hour staffing with a decision-maker present (WAC 388-76-10040). A permitted use in every residential or commercial zone (RCW 70.128.140). The provider (for an entity, its entity representative) needs 1,000 hours of direct care in the last 60 months, with physicians, PAs and nurses exempt (WAC 388-76-10130); new applicants also complete AFH Administrator Training. Most caregivers need 75 hours of training and Home Care Aide certification. The local building official passes the house on DSHS form 15-604 (WAC 388-76-10700). Annual license fee $450 per licensed bed since July 2025, per DSHS in writing. Inspections at least every 18 months, 15 on average, and unannounced at any time (RCW 70.128.070).",
      "Does the license transfer when the home is sold? — No. A change of ownership requires a new license application and a new license (WAC 388-76-10105), including forming an LLC or transferring half or more of an entity's shares. The owner gives DSHS and each resident written notice 60 calendar days ahead (WAC 388-76-10106). DSHS confirmed in writing that a continuously licensed home keeps the building rules it was first licensed under, so the 27-inch interior door rule does not apply to it; a lapsed home must meet current rules. ECS and SBS contracts do not transfer.",
      "How long does licensing take? — DSHS does not promise a timeline. Its BAAU posts which month's applications it is working on (the month changes), and it allows up to 60 days once an application is complete. The local building inspection must be passed before the home can be licensed.",
      "How do adult family homes get paid? — Mostly through Medicaid. The CARE assessment places each Medicaid resident in one of 17 classifications from A Low to E High, (WAC 388-106-0115); the classification and the rate region (King, Pierce and Snohomish counties are paid more) set the daily rate. Community Behavioral Health Support (CBHS) pays six tiers on top of the base rate; some homes hold owner-level ECS or SBS contracts. Private-pay rates are set by each home.",
      "What does the house need? — A passed local building inspection on form 15-604: bedroom exits and classifications, escape windows, smoke and CO alarms, doors, ramps, stairs, bathrooms and fire access. WABO helped write the checklist but does not inspect. Homes licensed after September 20, 2026 need 27-inch interior doors where residents pass through (WAC 388-76-10715).",
      "Inspections and the public record — Enforcement ranges from license conditions and civil fines to stop placement, suspension and revocation (RCW 70.128.160). The DSHS Adult Family Home Locator shows each home's license and three years of limits and enforcement.",
    ],
    faq: [
      { q: "Does an adult family home license transfer when the home is sold?", a: "No. A change of ownership requires a new license application and a new license (WAC 388-76-10105). The seller must give DSHS and each resident written notice 60 calendar days before the proposed change (WAC 388-76-10106)." },
      { q: "How long does it take to license an adult family home?", a: "DSHS does not promise a timeline. It posts which month's applications it is working on (the month changes, so check its processing timeline page), and it allows up to 60 days once an application is complete." },
      { q: "How are Washington adult family homes paid?", a: `Mostly through Medicaid: ${AFH_STATS.shares.medicaid}% of licensed homes hold a DSHS Medicaid contract. DSHS pays a daily rate set by each resident's CARE classification (A Low to E High) and the rate region. Some residents also qualify for CBHS, and some homes hold ECS or SBS contracts. Private-pay rates are set by the home.` },
    ],
    article: { datePublished: "2026-09-29", dateModified: "2026-10-01" },
  },
  "/afh-club/washington-afh-rule-changes": {
    title: "Washington State AFH Rules Have Changed: Old Requirements vs. Today's Standards | AFH Club",
    description: "Every Washington State (WA) adult family home rule change since 2023, side by side: the old requirement, today's rule, the effective date, who it affects and the official citation, plus proposals that are not yet law.",
    h1: "Washington State AFH Rules Have Changed: Old Requirements vs. Today's Standards",
    heroImage: "/afh-rule-changes-cover.webp",
    quickAnswerQ: "What Washington adult family home rules changed in 2026?",
    quickAnswerA: "Effective September 20, 2026 (WSR 26-17-004): homes licensed after that date need 27-inch interior doors where residents pass through; partial evacuation drills are required at least every two months; resident records must hold the signed notice-of-rights acknowledgement; a resident may not sleep in a bedroom DSHS has not inspected and approved; and license denial became mandatory for an applicant who operates other homes without meeting the multiple-home provider requirements. Earlier in 2026, Medicaid residency agreements became required (January 1), the rules on posting stop placement orders were made more specific (March 15), and the Washington Supreme Court ended the minimum-wage exemption for AFH live-in caregivers (July 9).",
    intro: "A practical guide to replaced rules, updated building requirements, licensing changes, what older homes keep, and proposals that are not yet law, for owners, buyers, sellers and the professionals who work with them.",
    sections: [
      `Old advice that may no longer be reliable — ${OUTDATED_ADVICE.map((o) => `${o.claim} Now: ${o.now}`).join(" ")}`,
      "Does the new rule apply to existing homes? — Rules that say 'homes licensed after' a date apply to new licenses only (27-inch doors after September 20, 2026; toilet ratio after August 1, 2023). Operating rules apply to every home from the effective date. Payment rules apply by resident or assessment date. DSHS confirmed in writing that a continuously licensed home sold through a change of ownership keeps the building rules it was first licensed under; a lapsed former AFH must meet current rules.",
      ...[...RULE_CHANGES].sort((a, b) => b.effective.localeCompare(a.effective)).map((r) => `${r.topic} (${r.effectiveNote ?? `effective ${r.effective}`}${r.status ? `, ${r.status}` : ""}) — Before: ${r.before} Now: ${r.after} Affects: ${r.affects} Citation: ${r.citation.label}; made by ${r.filing.label}. Last verified ${r.verified}.`),
      ...PENDING_RULES.map((p) => `PROPOSED, not yet law: ${p.topic} (${p.stage}, ${p.filing.label}, filed ${p.filed}) — ${p.proposes.join(" ")}`),
    ],
    faq: [
      { q: "Does a new AFH rule apply to homes that are already licensed?", a: "It depends on the rule's wording. Building rules usually say 'homes licensed after' a date, so they apply to new licenses only; operating rules such as drills, records and residency agreements apply to every home from their effective date." },
      { q: "What is the difference between a proposed and an adopted WAC rule?", a: "A CR-101 says an agency is considering a rule; a CR-102 publishes proposed text; only a CR-103 adopts it, usually effective 31 days after filing." },
    ],
    article: { datePublished: "2026-09-29", dateModified: "2026-09-29" },
  },
  "/afh-club/glossary": {
    title: "WA Adult Family Home Glossary: AFH Terms Explained | AFH Club",
    description: `${GLOSSARY_A_TO_Z.length} Washington State (WA) adult family home terms in plain English: CHOW, CARE and the A–E classifications, CBHS tiers, ECS and SBS, WABO and form 15-604, license fees, inspections and enforcement, each with its WAC or RCW source.`,
    h1: "Washington State Adult Family Home Glossary",
    quickAnswerQ: "What does CHOW mean for an adult family home?",
    quickAnswerA: "CHOW means change of ownership: any change in the provider or in control of the provider, such as selling the business, forming an LLC, or transferring 50 percent or more of an entity's shares. It requires a new license application and a new license (WAC 388-76-10105).",
    intro: `${GLOSSARY_A_TO_Z.length} terms you will meet when opening, running, buying or selling an adult family home in Washington, in plain English, each linked to the AFH Club guide that explains it and the rule or statute behind it.`,
    sections: GLOSSARY_A_TO_Z.map((t) => `${t.term}${t.aka ? ` (${t.aka})` : ""} — ${t.definition}${t.source ? ` Source: ${t.source.label}.` : ""}`),
  },
  "/afh-club/dos-and-donts-operating-adult-family-home": {
    title: "The Dos and Don'ts of Operating a Washington State Adult Family Home | AFH Club",
    description: "The essential dos and don'ts of operating a Washington State (WA) adult family home: admissions, staffing, resident care, documentation, medications, emergencies, inspections, finances, and succession planning.",
    h1: "The Dos and Don'ts of Operating a Washington State Adult Family Home",
    quickAnswerQ: "What matters most when operating a Washington adult family home?",
    quickAnswerA: "Build the operation around the residents you can safely and consistently serve. That means careful admissions, staffing for residents' actual needs rather than bed count (with at least one qualified caregiver present whenever residents are home), a dependable medication and documentation system, a practiced emergency plan with partial evacuation drills at least every two months, protected resident rights, a written succession plan, and conservative finances with an operating reserve. The license is not transferable, so a sale or change of control requires a new license.",
    intro: "An adult family home is three things at once: someone's home, a licensed care setting, and a small business. This guide covers fourteen topics every operator faces, each with a Do and a Don't, and marks each point as a Washington requirement or an operating best practice. Requirements were checked on September 27, 2026, including the rule changes that took effect September 20, 2026.",
    sections: [
      "Understand what you are taking on — DSHS calls AFHs heavily regulated and holds the provider responsible for residents 24 hours a day. Do not enter the business on projected gross revenue alone.",
      "Investigate the property — Verify zoning, the building inspection, bedroom classifications, exits, septic, and renovation costs. Do not rely on 'AFH ready' or the seller's bed count; the license does not transfer.",
      "Admit selectively and staff for need — Admit only residents the home can safely serve. At least one qualified caregiver must be present whenever residents are home, and staffing must meet every resident's needs.",
      "Documentation and medications — Keep records that tell the resident's current story, including the notice of rights acknowledgement now required. Keep a daily medication log and never act on unclear orders.",
      "Resident rights — The AFH is the resident's home. Since January 1, 2026 every Medicaid resident needs a signed written residency agreement covering transfer and discharge rights.",
      "Emergencies — Keep a written emergency and disaster plan, train staff on it, run partial evacuation drills at least every two months and a full drill each calendar year (WAC 388-76-10895 as amended September 20, 2026).",
      "Business, inspections, and succession — Know the finances monthly, keep a reserve, self-audit continuously, report concerns promptly, and keep the required written succession plan.",
    ],
    faq: [
      { q: "How often must a Washington adult family home run evacuation drills?", a: "Partial evacuation drills on random staffing shifts at least every two months, with each resident taking part in at least one each calendar year, and a full evacuation drill at least once each calendar year with all residents together (WAC 388-76-10895, as amended effective September 20, 2026)." },
      { q: "Does an adult family home license transfer when the home is sold?", a: "No. The license belongs to the provider and the address on it. A buyer must apply for and receive a new license through the change-of-ownership process before operating." },
      { q: "Must a caregiver always be in the home?", a: "At least one qualified caregiver must be present whenever one or more residents are home, with a narrow exception for residents individually assessed as safe to be left alone (WAC 388-76-10200)." },
      { q: "What changed for Medicaid residents on January 1, 2026?", a: "Every Medicaid resident must have a signed written residency agreement, completed at admission, covering the transfer and discharge requirements of chapter 70.129 RCW and notice of free legal assistance (WAC 388-76-10506)." },
    ],
    article: { datePublished: "2026-09-27", dateModified: "2026-09-27" },
  },
  "/afh-club/afh-property-classifications": {
    title: "Is It Really an Adult Family Home? How to Read AFH Listings | AFH Club",
    description: "What 'adult family home', 'AFH-ready', 'WABO-approved' and 'potential AFH' actually mean in a Washington State (WA) listing, the five labels AFH Club uses, the building requirements behind them, and the documents to request before you buy.",
    h1: "Is It Really an Adult Family Home? How to Read AFH Listings in Washington State",
    quickAnswerQ: "What makes a house a licensed adult family home in Washington?",
    quickAnswerA: "Two separate approvals. First, the local city or county building official inspects the house against the Adult Family Home Local Building Inspection Checklist developed by the Washington Association of Building Officials (WABO) with DSHS, and signs it as passed. Second, DSHS licenses a qualified provider to operate an adult family home at that address. A house with enough bedrooms, a ramp, or grab bars has neither approval until both have happened, and a passed inspection alone is not a license. The license belongs to the provider and the address; a buyer must obtain their own through the DSHS Change of Ownership process.",
    intro: "Brokers write 'adult family home', 'AFH-ready', 'WABO-approved' and 'potential AFH' into listings for houses that range from a fully licensed, occupied care home to an ordinary four-bedroom with wide hallways. None of those phrases is a legal status. AFH Club labels every listing and closed sale by what the record actually supports rather than by the broker's description.",
    sections: [
      "Operating AFH — Licensed by DSHS and caring for residents today; the address appears in the DSHS locator. The real estate, the business, or both may convey; the buyer still relicenses through Change of Ownership.",
      "Licensed AFH — no residents — Holds a current license but has no census and no income to underwrite. The building has passed inspection; the buyer relicenses and starts from zero.",
      "Former AFH — Operated as a licensed home in the past, no license today. The inspected floor plan may have changed and the checklist has been revised; expect a new inspection before relicensing, and the home must meet current rules (including 27-inch interior doors), unlike a continuously licensed home.",
      "AFH-ready (WABO) — The owner can produce a signed building inspection checklist, but the home has never been licensed. A house built to AFH code, not a care business.",
      "AFH potential — not verified — The listing describes the house as suitable for, or convertible to, an adult family home and nothing in the record supports more. A marketing description; the buyer takes on the entire conversion and licensing.",
      "Key requirements — Resident bedrooms: outside room, 80 sq ft for one resident or 120 for two, smoke alarm, escape window with a sill no higher than 44 inches and a clear opening of at least 5.7 sq ft (24 in high, 20 in wide). Exit door at least 32 in clear width; one-hand hardware. Ramps 1:12 with 3x3 ft landings and handrails both sides. Grab bars both sides of toilets; showers at least 30 by 48 in. Smoke alarms every level and every bedroom, CO alarms each required level. Bedrooms classified Type S, NS1 or NS2 by evacuation route. Homes licensed after September 20, 2026 need interior doors of at least 27 inches wherever residents pass through (WAC 388-76-10715); DSHS confirmed a continuously licensed home that changes owners is exempt, but a lapsed former AFH is not.",
      "Verify it yourself — Search the address in the DSHS Adult Family Home Locator or AFH Club's licensed-home directory; not listed means not licensed. Then request the current DSHS license, the signed building inspection checklist with its floor plan, permits and finals for AFH work, records of changes since inspection, recent DSHS inspection reports, and written confirmation of what is being sold and at what prices.",
    ],
    faq: [
      { q: "Does 'WABO-approved' mean the home is a licensed adult family home?", a: "No. WABO co-wrote the checklist with DSHS; the local building official performs the inspection. A passed checklist confirms the building met code at the time of inspection. Only DSHS issues the license, to a specific provider at a specific address." },
      { q: "If I buy an operating adult family home, does the license come with it?", a: "No. The license belongs to the provider and the address together. A buyer applies through the DSHS Change of Ownership process and must be approved before operating. The seller's license ends at closing." },
      { q: "How can I check a listing's claim myself?", a: "Look the address up in the DSHS Adult Family Home Locator or AFH Club's licensed-home directory. If it is not there, it is not currently licensed. Then ask the listing broker for the signed building inspection checklist and the floor plan that went with it." },
      { q: "Why does AFH Club use five labels instead of the broker's description?", a: "Because the broker's description is marketing. Each listing is labelled by what the record supports: operating, licensed with no residents, formerly licensed, passed the building inspection but never licensed, or marketed as a potential AFH with nothing verified." },
    ],
    article: { datePublished: "2026-09-13", dateModified: "2026-09-13" },
  },
  "/senior-living/choosing-an-adult-family-home": {
    title: "How to Choose an Adult Family Home in WA: Tour Checklist | Real Property Planning",
    description: "A Washington State (WA) family's guide to choosing an adult family home: building a shortlist, reading the DSHS record, what to ask on a tour, and a worksheet for comparing two homes side by side.",
    h1: "How to Choose an Adult Family Home in Washington State",
    quickAnswerQ: "How do I choose an adult family home in Washington?",
    quickAnswerA: "Build a shortlist from the state's licensing records, read each home's DSHS inspection record, then visit your top two or three, ideally at a mealtime. On the tour, ask who is on duty overnight, which specialty designations the home holds, whether it has a Medicaid contract, and exactly what your parent's care would cost. Ask for the home's Disclosure of Services and its last three years of inspection reports, and compare the homes on the same points before you decide.",
    intro: "A guide for Washington families choosing an adult family home for a parent or relative: how to narrow the list by location, care needs and payment, how to read a home's DSHS record, the questions to ask on a tour, and a worksheet for comparing two homes. AFH Club does not rate, rank or recommend individual homes.",
    faq: routeFaqForMeta("/senior-living/choosing-an-adult-family-home"),
    article: { datePublished: "2026-10-04", dateModified: "2026-10-04" },
  },
  "/afh-club/violation-history-lookup": {
    title: "How to Look Up AFH Violations & Inspection Reports | AFH Club | Real Property Planning",
    description: "A practical guide to using the DSHS Adult Family Home Locator to check violation and inspection history in Washington State (WA) — how to search, read reports, spot red flags, and know what the records actually mean.",
    h1: "How to Look Up Washington State Adult Family Home Violations and Inspection Reports",
    quickAnswerQ: "How do I look up violation and inspection history for a Washington Adult Family Home?",
    quickAnswerA: "Go to the DSHS Adult Family Home Locator, search for the home, open the listing, and open the home's reports and inspection letters. There you'll find inspection reports and cited deficiencies, complaint investigation results, and enforcement letters. DSHS says the Locator shows limits and enforcement from the previous three years. If no documents are listed, that only means none are currently displayed, not that the home has a perfect history.",
    intro: "Adult family home inspection reports, complaint investigations, and enforcement actions are public. The DSHS Locator shows limits and enforcement from the previous three years, and each home must keep its last three years of inspection reports available for anyone to review. Knowing where to find them and how to read them is the single most useful thing a family can do before a placement.",
    faq: routeFaqForMeta("/afh-club/violation-history-lookup"),
    article: { datePublished: "2026-07-27", dateModified: "2026-09-28" },
  },
  /* Statute-based probate guides (Oct 11, 2026): src/data/statuteGuides.ts. */
  ...Object.fromEntries(STATUTE_GUIDES.map((g) => [g.path, statuteGuideMeta(g) as RouteMeta])),
  /* AFH Club articles (Oct 12, 2026): src/data/afhArticles.ts. */
  ...Object.fromEntries(AFH_ARTICLES.map((a) => [a.path, afhArticleMeta(a) as RouteMeta])),
  /* Question library (Oct 11, 2026): src/data/questionLibrary.ts. The journey pages carry every
     entry as an FAQ, so the questions and their links are in the static HTML and /ai/pages.json. */
  [QUESTIONS_PATH]: {
    title: "Questions & Answers: Short Answers for WA Families | Real Property Planning",
    description: `${ALL_LIBRARY_ENTRIES.length} short answers to the questions Washington State (WA) families ask about planning ahead, helping an aging parent, handling an estate, and finding the right professional. Each answer links to the guide that covers it in full.`,
    h1: "Questions & Answers",
    intro: "Short answers to the questions families ask most, grouped the same way as the rest of the site. Every answer comes from one of our guides and links to it, so you can read the full explanation and its sources.",
    sections: JOURNEYS.map((j) => `${j.title} (${journeyPath(j.slug)}) — ${libraryFor(j.slug).length} questions. ${j.blurb}`),
  },
  ...Object.fromEntries(
    JOURNEYS.map((j) => [
      journeyPath(j.slug),
      {
        title: `${j.title}: Questions & Answers | Real Property Planning`,
        description: `Short answers to ${libraryFor(j.slug).length} common questions from Washington families. ${j.blurb} Each answer links to the guide that covers it in full.`,
        h1: `${j.title}: Questions & Answers`,
        intro: `Short answers to common questions, each from one of our guides and linked to it. ${j.blurb}`,
        faq: libraryFaq(j.slug),
      } as RouteMeta,
    ]),
  ),
  /* AFH Club question library (Oct 11, 2026): src/data/afhQuestionLibrary.json. */
  [LIBRARIES.afh.basePath]: {
    title: "AFH Club Questions & Answers: Short Answers for Adult Family Home Owners, Buyers and Investors | AFH Club",
    description: `${libraryEntriesAll(LIBRARIES.afh).length} short answers for people who open, buy, sell, run or finance a Washington adult family home. Each answer links to the AFH Club guide that covers it in full.`,
    h1: "AFH Club Questions & Answers",
    intro: LIBRARIES.afh.intro,
    sections: LIBRARIES.afh.journeys.map((j) => `${j.title} (${libraryJourneyPath(LIBRARIES.afh, j.slug)}) — ${LIBRARIES.afh.entries(j.slug).length} questions. ${j.blurb}`),
  },
  ...Object.fromEntries(
    LIBRARIES.afh.journeys.map((j) => [
      libraryJourneyPath(LIBRARIES.afh, j.slug),
      {
        title: `${j.title}: Questions & Answers | AFH Club`,
        description: `Short answers to ${LIBRARIES.afh.entries(j.slug).length} common questions. ${j.blurb} Each answer links to the AFH Club guide that covers it in full.`,
        h1: `${j.title}: Questions & Answers`,
        intro: `Short answers to common questions, each from an AFH Club guide and linked to it. ${j.blurb}`,
        faq: libraryFaqOf(LIBRARIES.afh, j.slug),
      } as RouteMeta,
    ]),
  ),
  "/newsletter": {
    title: "Newsletters: Washington State Families and AFH Club | Real Property Planning",
    description: "Two free, occasional newsletters: one for Washington State (WA) families dealing with inherited homes, probate, senior moves and the cost of care, and one for adult family home buyers, owners and investors.",
    h1: "Newsletters",
    intro: "There are two newsletters, written for different people. The family newsletter covers inherited homes, probate, senior moves and what care costs in Washington. The AFH Club newsletter covers adult family homes for sale and recent sales, DSHS rate and rule changes, and the Washington State AFH Market Report. Both are free and occasional, and can be unsubscribed from at any time.",
  },
  "/family-home-planning": {
    title: "What Will Happen to the Family Home? A Free Planning Checklist | Real Property Planning",
    description: "Three quick questions and a free 7-step checklist for Washington families planning what happens to a parent's home: staying, moving, or passing it on.",
    h1: "What will happen to the family home?",
    quickAnswerQ: "How should a Washington family plan for a parent's home?",
    quickAnswerA: "Start by asking what the parents want: to stay, to move, or how the house should pass on. Then find out how the home is owned (the deed often decides whether it goes through probate), gather the papers in one place, make sure a durable power of attorney covers real estate, understand what the home costs and is worth, learn the trade-offs of a will, a living trust and a transfer on death deed, and write the plan down where the family can find it.",
    intro: "A free planning page for Washington families. Three quick questions point to where to start: a first conversation, staying at home, a move, or passing the house on. The free 7-step checklist covers what to ask, what to find, and when a professional is worth calling, with a one-page summary to fill in together.",
    sections: [
      "The 7 steps — 1. Ask what your parents actually want. 2. Find out how the home is owned. 3. Gather the papers in one place. 4. Make sure someone can act if a parent cannot. 5. Understand the money. 6. Know the ways a house can pass, and their trade-offs. 7. Write it down and share it.",
      "A point many families miss — Avoiding probate is not the same as protecting the house. Washington can recover the cost of Medicaid long-term care received at 55 or older from the estate, including a house passed by a transfer on death deed (RCW 43.20B.080).",
    ],
  },
  "/my-plan": {
    title: "My Real Property Plan: a Free Step-by-Step Plan for WA Families | Real Property Planning",
    description: "Answer a few questions about an inherited house or a parent's housing and get a free, step-by-step plan built from Washington State (WA) guides. No email needed. Print it or save the link.",
    h1: "My Real Property Plan",
    quickAnswerQ: "Where do I start with an inherited house or a parent's housing in Washington?",
    quickAnswerA: "With an inherited house, start with who has authority to act (the deed and any will or trust decide it), then protect the house, keep the mortgage, taxes and insurance paid, and find out what it is worth before deciding to sell, keep or rent. With a parent's housing, check that a durable power of attorney covers real estate, compare what each option costs, learn how Medicaid treats the home if it may be needed, and plan any move and sale together. My Real Property Plan turns your answers into a step-by-step plan with the Washington guide for each step.",
    intro: "A free planning tool for Washington families. Choose a situation (a parent has died and there is a house, or helping a parent with housing or care), answer four to six questions, and get a numbered plan built from the site's own guides. No email is needed; the plan can be printed or saved as a link, and the answers are never sent anywhere.",
    sections: [
      "Inherited house — Authority first (executor, heir, trustee, or no probate needed), then protecting the house, the bills, the value, the decision to sell, keep or rent, updates before a sale, taxes on a sale, probate deadlines and costs, and the professionals to call.",
      "A parent's housing — Where your parent is now, whether someone can sign for them, what each option costs, paying for care (savings and the house, or Medicaid), making the house work for staying or planning the move and sale, and what happens to the house later.",
    ],
  },
  "/calculators": {
    title: "Calculators: Cost of Care and Adult Family Home Tools | Real Property Planning",
    description: "All of Real Property Planning's free calculators in one place. For King, Snohomish and Pierce County homeowners: what a remodel is worth. For Washington families: what care costs by care type, and adult family home costs by city and county. For adult family home buyers, owners and investors: property score, ROI, valuation and financing.",
    h1: "Calculators",
    quickAnswerQ: "What calculators does Real Property Planning offer?",
    quickAnswerA: "Twelve free calculators in three groups. For King, Snohomish and Pierce County homeowners, What's My Home Worth After Remodeling?, which estimates what a remodel adds to a house's value. For families, six cost-of-care calculators, one each for memory care, independent living, in-home care, nursing homes, assisted living, and adult family homes, plus a lookup of adult family home costs by city and county. For people buying, owning or investing in a Washington adult family home, four tools: the AFH Property Score, an ROI calculator, a valuation estimator, and an occupancy and financing calculator. None asks for contact details.",
    intro: "Every calculator on the site, grouped by who it is for. Families choosing care and people buying or running an adult family home have different questions, so the two groups are kept separate, and each links on to its own section.",
  },
  [REMODEL_PAGE.PATH]: {
    title: REMODEL_PAGE.SEO_TITLE,
    description: REMODEL_PAGE.DESCRIPTION,
    h1: REMODEL_PAGE.TITLE,
    quickAnswerQ: "How much value does a remodel add to a King County house?",
    quickAnswerA: REMODEL_PAGE.SHORT_ANSWER,
    intro: "A free calculator for King, Snohomish and Pierce County homeowners. Look up your house by address or enter its details, enter what you would spend (or spent) on each part of the house, and see two values afterward plus which spending paid off: a broker's view of what buyers have paid, and an appraiser's view of what a refinance appraisal is likely to support. Built from King County and Snohomish County Assessor sales and building records.",
    sections: [
      "How it works — The King County Assessor publishes every recorded sale and a building record for every house. The calculator uses ordinary market sales of single-family homes from the last two years, each matched to its house, and learns what each feature added to price in each assessor neighborhood.",
      "Why two values — Buyers pay extra for a freshly remodeled, move-in ready house, up to what the neighborhood's best houses offer. A refinance appraisal credits measurable change only and little for quality past the neighborhood's best houses (conformity).",
    ],
    faq: REMODEL_FAQS.map((f) => ({ q: f.question, a: f.answer, ...(f.alts?.length ? { alts: f.alts } : {}) })),
    article: { datePublished: REMODEL_PAGE.PUBLISHED, dateModified: REMODEL_PAGE.REVIEWED },
  },
  "/calculators/embed": {
    title: "Add the Cost of Care Calculator to Your Website | Real Property Planning",
    description: "Put Real Property Planning's free Washington cost of care calculator on your own website: assisted living, memory care, adult family homes, in-home care, nursing homes and independent living. Copy one piece of code. No sign-up, no ads.",
    h1: "Add the Cost of Care Calculator to Your Website",
    intro: "Placement advisors, elder law and estate planning offices, home care agencies, adult family homes, senior centers and churches can put the free Washington cost of care calculator on their own websites. Choose all six care types or just one, preview it, and copy one piece of code into a page. No sign-up, no ads, and nothing is collected from the people who use it. The adult family home version includes DSHS Medicaid rates and licensed homes by Washington city and county.",
  },
  /* The six cost-of-care calculator pages (one dynamic route, /cost-of-care-calculator/:careSlug).
     Missing until the Oct 8, 2026 audit, so crawlers were served the homepage here.
     Title and description match CostOfCareDetail.tsx. */
  ...Object.fromEntries(CARE_CALCULATORS.map((o) => {
    const care = careTypeFor(o);
    return [`/cost-of-care-calculator/${o.slug}`, {
      title: `${care.label} Cost Calculator — Washington State | Real Property Planning`,
      description: `What ${o.shortLabel.toLowerCase()} costs each month in Washington State, how it compares with the national median, and what it is likely to cost in future years.`,
      h1: care.label,
      intro: `${o.blurb} This calculator shows the typical monthly cost of ${o.shortLabel.toLowerCase()} in Washington State, how it compares with the national median, and what it is likely to cost in future years.`,
    }];
  })),
  /* The framed calculator pages other websites embed (Oct 6, 2026): noindex,
     no header or footer (src/pages/embed/CostOfCareEmbedPage.tsx). */
  [EMBED_BASE]: {
    title: "Cost of Care Calculator (embed) | Real Property Planning",
    description: "The Washington cost of care calculator from Real Property Planning, as embedded on other websites.",
    noIndex: true,
  },
  ...Object.fromEntries(CARE_CALCULATORS.map((o) => [`${EMBED_BASE}/${o.slug}`, {
    title: `${o.shortLabel} Cost Calculator (embed) | Real Property Planning`,
    description: "The Washington cost of care calculator from Real Property Planning, as embedded on other websites.",
    noIndex: true,
  }])),
  "/afh-club/afh-property-score": {
    title: "AFH Property Score: Could This House Work as an Adult Family Home? | AFH Club",
    description: "A free screen for Washington adult family home buyers that takes three to five minutes. Answer questions from the listing and get a 100-point physical suitability score, a feasibility check, the likely conversion projects, and a tape-measure checklist for the showing.",
    h1: "AFH Property Score",
    quickAnswerQ: "What makes a house suitable for an adult family home in Washington?",
    quickAnswerA: "The hardest things to change matter most: enough main-level bedrooms of at least 80 square feet, living that works on one level, a step-free or rampable entry, enough main-level toilets (one for every five people living in the home, counting household members, and half baths count), and more than one way out at ground level. Each resident bedroom needs an escape window with a sill no higher than 44 inches and a clear opening at least 24 by 20 inches. Residents who need help evacuating must have an exit path with no stairs, so basement and upstairs bedrooms suit only residents who can get out on their own. Zoning is rarely the obstacle, because state law makes an adult family home a permitted residential use, and HOA rules that restrict adult family homes are unenforceable under RCW 64.38.060. Septic capacity, unpermitted additions, and fire access are the more common problems.",
    intro: "The AFH Property Score is a free screening tool for people evaluating a house for adult family home use. It asks about twenty questions that can be answered from a listing and its photos, scores the building out of 100 using cost to cure, and keeps feasibility issues separate from the score so a serious problem is never hidden inside a good number. It then lists the conversion projects the house is likely to need and builds a checklist of what to measure at the showing. It scores the real estate only. For a home that is already licensed, it adds an unscored review of what a buyer is actually acquiring, because a license never transfers with a house.",
    faq: [
      { q: "Does a high score mean the home can be licensed as an adult family home?", a: "No. It means the property shows characteristics favorable for further evaluation. The home must still pass the local building official's adult family home inspection and meet DSHS licensing requirements, and the provider must qualify separately." },
      { q: "Can a two-story house or a house with a basement be an adult family home?", a: "Yes, but stairs limit who can live in a room. Residents who need help evacuating must have an exit path with no stairs, and an elevator, chairlift, or platform lift does not count. A bedroom reached by stairs can be used only by residents who can get out on their own." },
      { q: "Are zoning or an HOA a problem for an adult family home in Washington?", a: "Generally not. RCW 70.128.140 says an adult family home must be treated as a residential use and is a permitted use in all areas zoned residential or commercial, including single-family zones. RCW 64.38.060 says HOA governing documents may not limit the operation of a licensed adult family home, and makes conflicting provisions unenforceable; an HOA may still apply reasonable rules that cover every home, such as sign and landscaping standards." },
    ],
  },
  [BEFORE_YOU_BUY.PATH]: {
    title: `${BEFORE_YOU_BUY.TITLE} | AFH Club`,
    description: BEFORE_YOU_BUY.DESCRIPTION,
    h1: BEFORE_YOU_BUY.TITLE,
    quickAnswerQ: "What should I check before buying an adult family home in Washington?",
    quickAnswerA: BEFORE_YOU_BUY.SHORT_ANSWER,
    intro: "For buyers of an operating adult family home in Washington: seven layers to work through before the asking price means anything, and the sales claims to verify. General information, not legal, tax or financial advice.",
    sections: BYB_PRERENDER_SECTIONS,
    faq: BYB_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: BEFORE_YOU_BUY.PUBLISHED, dateModified: BEFORE_YOU_BUY.REVIEWED },
  },
  "/afh-club/afh-payment-field-guide": {
    title: "AFH Tiers, Levels and Classifications Explained | How Washington State Adult Family Homes Get Paid | AFH Club",
    description: "CARE classifications A through E, CBHS Tiers 1 through 6, ECS and SBS specialty contracts, and private-pay care levels are four different systems. A field guide for Washington State (WA) AFH buyers, sellers and owners: who sets each one, who it applies to, and what survives a sale.",
    h1: "Tiers, Levels, and Classifications: A Field Guide to How Washington State AFHs Get Paid",
    quickAnswerQ: "Are Washington adult family homes classified as Tier 1 through Tier 5?",
    quickAnswerA: "No. Homes are not tiered. Four separate systems get called tiers or levels: DSHS CARE classifications (A Low through E High) that set each Medicaid resident's base daily rate; CBHS supportive supervision tiers (1 through 6) for residents with qualifying behavioral health needs; owner-held specialty contracts such as ECS and SBS; and private-pay care levels each home sets for itself.",
    intro: "Owners talk about Tier 3 residents, C High, Level 4 care and the ECS contract as if they were one system. They are four, set by different agencies, attached to different things, and they behave differently when a home is sold.",
    faq: [
      { q: "What is the difference between a CARE classification and a CBHS tier?", a: "A CARE classification is assigned by DSHS to every Medicaid resident and sets the base daily rate. A CBHS tier is a separate Health Care Authority benefit for residents with qualifying behavioral needs, defined by hours of dedicated staff supervision per day." },
      { q: "Which AFH income survives a sale?", a: "CARE classifications and CBHS tiers follow each resident. DSHS contracting staff confirmed in September 2026 that residents do not need new assessments after a change of ownership, though each authorization is reissued under the new owner's ProviderOne number. Specialty contracts such as ECS and SBS belong to the owner and do not transfer; a buyer needs its own, approved by DSHS program staff. Private-pay rates are set by the home and can be changed by the next owner." },
    ],
    article: { datePublished: "2026-09-18", dateModified: "2026-10-12" },
  },
  "/afh-club/care-classifications-a-through-e": {
    title: "CARE Classifications A Through E: How Medicaid Pays WA Adult Family Homes | AFH Club",
    description: "How DSHS's CARE assessment places Medicaid residents into seventeen classifications from A Low to E High, what each group means, current daily rates, why classification mix matters as much as occupancy, and what AFH buyers should verify in due diligence.",
    h1: "A Through E: How CARE Classifications Set an Adult Family Home's Medicaid Income",
    quickAnswerQ: "What are the A through E classifications for Washington adult family homes?",
    quickAnswerA: "They are the five groups in DSHS's CARE assessment, which places every Medicaid long-term care client into one of seventeen residential classifications from A Low to E High. Group E is exceptional care, D is clinical complexity with significant cognitive impairment, C is clinical complexity without it, B is qualifying mood and behavior needs, and A is everyone else. The classification and the county set the daily rate the home is paid.",
    intro: "When a Medicaid client moves into an adult family home, the home does not set the price. An assessment produces a classification, and the classification sets the daily rate, so one bed can be worth very different amounts.",
    faq: [
      { q: "Is A through E a ladder that residents move up over time?", a: "No. The letters describe different combinations of need, not steps. A physically frail resident with no behavioral or medical complexity can be A High, while a physically capable resident with serious behaviors is a B." },
      { q: "Can a resident's classification change?", a: "Yes. A classification reflects current assessed need, residents are reassessed, and the rate can go down as well as up." },
      { q: "Does a resident need a new assessment when an adult family home is sold?", a: "No. DSHS contracting staff confirmed in September 2026 that residents do not need new assessments after a change of ownership. Each resident needs a new authorization under the new owner's ProviderOne number, and the new owner's Medicaid contract starts the day the new license is assigned, the day after the seller's license closes." },
    ],
    article: { datePublished: "2026-09-18", dateModified: "2026-09-25" },
  },
  "/afh-club/cbhs-tiers": {
    title: "CBHS Tiers Explained for Washington State Adult Family Homes | Supportive Supervision Tiers 1-6 | AFH Club",
    description: "Community Behavioral Health Support (CBHS) pays adult family homes for supportive supervision in six tiers defined by staff hours per day. What the tiers are, who qualifies, how they are reviewed and re-tiered, and what AFH buyers and sellers should verify.",
    h1: "CBHS Tiers Explained: The Behavioral Health Add-On Behind Some AFH Income",
    quickAnswerQ: "What are CBHS tiers in a Washington adult family home?",
    quickAnswerA: "Community Behavioral Health Support (CBHS) is a Medicaid benefit administered by the Health Care Authority with DSHS that pays for supportive supervision of residents with qualifying behavioral health needs. There are six tiers, defined by average hours per day of dedicated staff: Tier 1 is 0.5 to 2 hours, Tier 2 is 2.1 to 6, Tier 3 is 6.1 to 10, Tier 4 is 10.1 to 15, Tier 5 is 15.1 to 20, and Tier 6 is 20.1 to 24. Under the 2025-27 collective bargaining agreement the per diems are $36.30, $98.01, $194.81, $303.71, $424.71 and $528.00, and managed care organizations are required to pay them, so the rate does not vary by home.",
    intro: "If an adult family home owner talks about Tier 2 or Tier 4 residents, this is almost certainly the system they mean. It is separate from the A through E classification that sets the base Medicaid rate.",
    faq: [
      { q: "Does every AFH receive CBHS payments?", a: "No. The tier belongs to the individual resident, and only residents who meet the eligibility criteria have one." },
      { q: "Can a resident's CBHS tier change?", a: "Yes. Eligibility is reviewed at least once every 12 months, a home can submit a re-tiering request, and if the resident moves out the payment leaves with them." },
    ],
    article: { datePublished: "2026-09-18", dateModified: "2026-09-18" },
  },
  "/afh-club/buying-selling": {
    title: "Buying or Selling an AFH | AFH Club | Real Property Planning",
    description: "Complete guide to buying or selling an Adult Family Home in Washington State — CHOW process, what transfers, DSHS locator, specialty contracts, and real estate considerations.",
    h1: "Buying or Selling an Adult Family Home",
    quickAnswerQ: "What transfers when an adult family home is sold?",
    quickAnswerA: "The real estate transfers. The DSHS license does not — the buyer must qualify for and obtain a new license through the Change of Ownership (CHOW) process before operating. Specialty contracts (Expanded Community Services, Specialized Behavior Support) and the Medicaid contract do not transfer either; the buyer must qualify for and execute their own. The seller must give DSHS and every resident 60 days' written notice, and each resident decides whether to stay or move.",
    intro: "An adult family home sale is two transactions that have to close in step: a real estate purchase and a DSHS licensing process whose length DSHS will not estimate. A licensed, operating home can sell for more than the same house as a residence when the buyer is also paying for the business: occupancy, staff, referral relationships and the home's inspection record. The license and specialty contracts do not transfer.",
    sections: [
      "What a CHOW is — A Change of Ownership is DSHS's process for licensing a new provider at an existing adult family home. The buyer files a complete new license application through the DSHS BAAU portal (WAC 388-76-10105); the current provider may request priority processing in writing (WAC 388-76-10107) and must meet every current qualification — training, Home Care Aide certification, background check, caregiving hours — regardless of the seller's history.",
      "Buyer due diligence — Use the DSHS Adult Family Home Locator to check licensing status and any limits, enforcement actions, or exemptions in the past three years. Ask the seller directly about ongoing limits and specialty contracts. Review DSHS building checklist 15-604 against the home; DSHS inspects on site as part of licensing. A continuously licensed home is held to the rules in place when it was first licensed, so the 27-inch interior door rule does not apply to the buyer; a lapsed home must meet current rules.",
      "What buyers will ask — Limits on the residents the home can accept or on who can provide care must be posted in the home. DSHS tells buyers to ask the current owner about ongoing limits or exemptions and outstanding enforcement on the current license.",
      "Pricing and timing — Plan for a longer close than a residential sale. The seller must give DSHS and residents written notice 60 calendar days before the change (WAC 388-76-10106). Work with a broker who understands DSHS requirements and how to structure the real estate and business components.",
    ],
    faq: routeFaqForMeta("/afh-club/buying-selling"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/afh-club/calculators": {
    title: "AFH Calculators: Property Score, ROI, Valuation & Financing Tools | Real Property Planning",
    description: "Professional tools built exclusively for Washington State Adult Family Homes: a property score, an ROI calculator, a valuation estimator, and an occupancy and financing calculator.",
    h1: "AFH Calculators",
    intro: "Four tools built for Washington adult family homes: the AFH Property Score, which screens a house for physical suitability from its listing and builds a tape-measure checklist for the showing; an ROI calculator that models revenue by bed count, occupancy, and Medicaid versus private-pay mix against operating costs; a valuation estimator that separates what the real estate is worth from what the operating business adds; and an occupancy and financing calculator that shows whether a buyer can get the loan at a given price and number of residents, and how each empty bed changes the lender's answer.",
  },
  "/afh-club/costs-fees": {
    title: "AFH Costs & Fees | AFH Club | Real Property Planning",
    description: "Breakdown of Washington State Adult Family Home startup costs, annual licensing fees, liability insurance, building permits, and Medicaid rate information.",
    h1: "AFH Costs & Fees in Washington State",
    quickAnswerQ: "How much does it cost to open and run an adult family home in Washington?",
    quickAnswerA: "Startup costs depend mostly on the house: building modifications, training, insurance, and licensing. The DSHS annual license fee is $450 per licensed bed ($2,700 for six beds) since July 2025, set in the state budget and due each year in the month the home was first licensed (WAC 388-76-10025). Liability insurance required by WAC 388-76-10191 averaged $318 per bed in 2019 and $473 per bed in 2024, about $1,900 to $2,840 a year for six beds. Building permits, septic upgrades, business registration, and Home Care Aide training add to the total.",
    intro: "The single biggest variable is the building. Ramps, bathroom reconfiguration, egress windows, and fire safety upgrades are common; septic upgrades can be the largest unexpected cost. Everything else — licensing, insurance, training, registration — is predictable and recurring.",
    sections: [
      "Annual licensing fee — $450 per licensed bed since July 2025 ($2,700 for six beds), set in the state budget every two years. DSHS bills 60 days before the license anniversary month; DSHS imposes remedies if it is unpaid.",
      "Liability insurance — Required by WAC 388-76-10191. The average annual premium was $318 per bed in 2019 and $473 per bed in 2024. Required limits are $500,000 per occurrence and $1,000,000 aggregate. Some insurers require training beyond DSHS minimums. The Washington Office of the Insurance Commissioner's 2025 study found the market in reasonable shape.",
      "Training and certification — 75-hour Home Care Aide training and the AFH Administrator course; tuition varies by provider. The Long-Term Care Foundation's AFH Training Network covers training for employees of Medicaid-contracted homes.",
      "Building and permits — Highly variable. Permit fees depend on jurisdiction; some charge flat AFH fees, others by project cost. Septic systems must be approved for the number of people served.",
      "Revenue — Most homes hold a DSHS Medicaid contract; Medicaid rates are set by the state and vary by the resident's assessed care level. Private-pay rates are set by the provider.",
    ],
    faq: routeFaqForMeta("/afh-club/costs-fees"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/afh-club/newsletter": {
    title: "AFH Club Newsletter: Washington Adult Family Home Updates | Real Property Planning",
    description: "Free email updates for Washington State (WA) adult family home owners, buyers and investors: new AFH listings, the monthly AFH market report, and DSHS licensing, Medicaid rate and financing changes.",
    h1: "The AFH Club Newsletter",
    quickAnswerQ: "What does the AFH Club newsletter send?",
    quickAnswerA: "New adult family homes and AFH businesses for sale in Washington, the monthly AFH Market Report (sales and newly licensed homes), and DSHS licensing, change-of-ownership, Medicaid rate and financing changes that could affect buying, selling or leasing a home. It is free, goes out only when there is something worth knowing, and every email has an unsubscribe link.",
    intro: "A free email newsletter from AFH Club, part of Real Property Planning, for adult family home owners, buyers and investors in Washington State. General information, not legal, tax, lending or appraisal advice.",
  },
  "/afh-club/market-report": {
    title: "Washington State Adult Family Home Market Report | AFH Club",
    description: "A regular report on Washington State (WA) adult family homes: licensed homes and beds from DSHS records, new licenses, ownership changes and closures, and adult family home sales.",
    h1: "Washington State AFH Market Report",
    intro: `A regular look at Washington's adult family homes, built from DSHS licensing records and the adult family home sales reviewed on AFH Club. Latest edition, ${editionTitle(AFH_LATEST)}: ${editionSummary(AFH_LATEST)}`,
    sections: AFH_EDITIONS.map((e) => `${editionTitle(e)} edition — ${editionSummary(e)} Full report: https://realpropertyplanning.com${editionPath(e)}`),
  },
  ...Object.fromEntries(AFH_EDITIONS.map((e) => [editionPath(e), {
    title: `Washington State Adult Family Home Market Report: ${editionTitle(e)} | AFH Club`,
    description: editionSummary(e).slice(0, 300),
    h1: `AFH Market Report: ${editionTitle(e)}`,
    intro: editionSummary(e),
    sections: editionSections(e),
    article: { datePublished: e.published, dateModified: e.published },
  }])),
  "/afh-club/new-licenses": {
    title: "Newly Licensed Adult Family Homes in Washington State | AFH Club",
    description: `Adult family homes newly licensed by DSHS in ${licensingArea(AFH_CHANGES.counties)}, ${mktDate(AFH_CHANGES.from)} to ${mktDate(AFH_CHANGES.to)}, and homes that changed ownership, with links to each home's licensing record.`,
    h1: "Newly Licensed Adult Family Homes",
    intro: `Homes that appeared in DSHS adult family home licensing records in ${licensingArea(AFH_CHANGES.counties)} between ${mktDate(AFH_CHANGES.from)} and ${mktDate(AFH_CHANGES.to)}: ${AFH_CHANGES.newHomes.length} newly licensed homes and ${AFH_CHANGES.ownershipChanges.length} new licenses at an address that had a different license (usually a change of ownership). ${AFH_CHANGES.closed.length} licenses ended. Updated after each DSHS download.`,
  },
  "/afh-club/caregivers": {
    title: "AFH Caregiver Board: Jobs and Caregivers in Washington State | AFH Club",
    description: "A free board for Washington State (WA) adult family homes hiring caregivers, and for caregivers looking for adult family home work. Posts are reviewed, contact details stay private, and every post expires after 30 days.",
    h1: "AFH Caregiver Board",
    intro: "A free place for Washington adult family homes looking for caregivers, resident managers and nurses, and for caregivers looking for adult family home work. Homes include their DSHS license number, which is checked before a post appears. Each post is reviewed and shows for 30 days. Phone numbers and email addresses are never shown; replies go through the site and are forwarded. The board is a connection resource only: it is not the employer, a staffing agency or a recruiter, and does not verify anyone's identity, credentials or background. Homes complete every hiring requirement themselves, including the DSHS background check, and can look up any caregiver credential on the Washington Department of Health provider credential search.",
  },
  "/afh-club/find-a-professional": {
    title: "Find an AFH Professional | AFH Club | Real Property Planning",
    description: "Professionals who work with Washington adult family homes, each one met with personally: a real estate broker, a business broker, a bookkeeper, an insurance broker, house cleaning, water damage restoration, a restoration contractor, and a real estate photographer. No one pays to be listed. Plus what to look for when hiring a broker, appraiser, management company, CPA, attorney, or compliance consultant.",
    h1: "Find an AFH Professional",
    intro: "Adult family home transactions need professionals who have done one before. This page first introduces people who have been met with personally, in ten categories: a real estate broker with eXp Realty; mortgage lending (Seth C. Raddue, TriStar Finance, Inc.); adult family home management (Fengquan Song, Aura Living Care); business brokerage (Rachael Scott, Scott Consulting / Ballpark Realty); bookkeeping (Nicole Guzman Johnson, Books on The Rock, LLC); insurance brokerage (Kaylin Cottingham-Wilson, Griffith Insurance Group); house cleaning (MJ Sharma, Two Maids Cleaning); water damage restoration (Ruslan Bagaveev, Dryout); restoration and rebuilding (Kate Williams, Paul Davis Restoration); and real estate photography (Tim Scholze, ShalePhotoRE). Listings are a courtesy: no one pays to be featured, and Real Property Planning receives nothing if a visitor hires them, with the one exception that the featured AFH broker is compensated when hired as a broker. The page then explains what to look for in each kind of professional, including real estate brokers, appraisers, management companies, CPAs, attorneys, and compliance consultants, and how each fits into a purchase, sale, or licensing process.",
  },
  "/afh-club/getting-started": {
    title: "Getting Started with an Adult Family Home | AFH Club | Real Property Planning",
    description: "Is an Adult Family Home right for you? A comprehensive guide to what AFHs are, who can open one, individual vs entity providers, and what to expect before applying.",
    h1: "Is an Adult Family Home Right for You?",
    quickAnswerQ: "Who can open an adult family home in Washington?",
    quickAnswerA: "An adult, 21 or older, with at least 1,000 hours of direct care experience with vulnerable adults in a licensed or contracted setting in the previous 60 months (physicians, physician assistants, RNs, ARNPs, and LPNs are exempt), who holds Home Care Aide certification or an exemption (such as RN, LPN, CNA, or Medicare-certified home health aide), completes the AFH Administrator course, passes a DSHS background check, can show financial solvency, and can communicate in English. The provider may be an individual or a business entity that designates a qualified Entity Representative. DSHS posts its current application processing timeline; review can take up to 60 days once an application is complete.",
    intro: "An adult family home is a 24-hour business run out of a house. Residents may need help at 2 a.m. as much as 2 p.m., they decline, and some pass away in your home. DSHS inspects without notice and expects continuous documentation. The providers who do well are the ones who went in understanding all of that.",
    sections: [
      "Six questions to ask first — Can you live in the home, hire a resident manager who does, or staff it 24 hours a day with a decision-maker present? Are you prepared for the emotional weight of end-of-life care? Can you sustain meticulous, ongoing documentation? Can you fund building work, training, insurance, and licensing before any revenue, and show financial solvency? Do you have 1,000 hours of hands-on care experience? Can you and your staff communicate in English, including in emergencies?",
      "Individual provider vs. entity provider — An individual holds the license personally and is responsible for every requirement; DSHS licenses each home separately. An entity (LLC, corporation, partnership) holds the license and designates an Entity Representative who meets all individual qualifications; a person may represent only one entity.",
      "Your path forward — Start Home Care Aide training (unless exempt) and enroll in AFH Administrator Training at a Washington community college. Have the home reviewed against the WABO checklist before applying. Use the DSHS locator to gauge how many licensed homes already operate in your ZIP code. Apply through the DSHS BAAU portal; DSHS posts its current processing timeline, and most applicants need more than one licensing inspection.",
    ],
    faq: routeFaqForMeta("/afh-club/getting-started"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/afh-club/licensing-certification": {
    title: "AFH Licensing & Certification | AFH Club | Real Property Planning",
    description: "Complete guide to Washington State AFH licensing — DSHS application process, Home Care Aide certification, background checks, HCA exemptions, and CHOW requirements.",
    h1: "AFH Licensing & Certification in Washington State",
    quickAnswerQ: "How do you get an adult family home license in Washington?",
    quickAnswerA: "Complete 75-hour Home Care Aide training and certification (unless exempt), AFH Administrator Training, and CPR and first aid, and document 1,000 hours of caregiving experience; pass DSHS background checks for yourself, household members over age 11, and staff; have the home pass a local building inspection against the WABO checklist; assemble the Caregiver Experience Attestation (DSHS 10-417), training certificates, liability insurance proof, Disclosure of Services (DSHS 10-508), and a floor plan of each level; then apply through the DSHS BAAU portal. A DSHS licensor inspects the home before the license is issued. After that, an annual license fee of $450 per licensed bed (since July 2025) is due each year in the month the home was first licensed.",
    intro: "DSHS licenses the provider and the home together. The training and background-check pieces can be done while a building is being brought up to code, and applicants who run those tracks in parallel are the ones who open on schedule.",
    sections: [
      "Home Care Aide certification — 75 hours of DSHS-approved training followed by the certification exam and Department of Health credential. Exemptions exist for RNs, LPNs, ARNPs, CNAs, recent Medicare-certified home health aides, and certain long-term care workers employed between January 1, 2011 and January 6, 2012.",
      "Background checks — Required through DSHS for the applicant, household members over age 11, and all staff; the Washington check is renewed every two years. Disqualifying crimes are defined in WAC 388-113.",
      "The application — Apply at baau.dshs.wa.gov. Avoid the characters &, =, +, and # in form fields; they cause submission errors. DSHS posts its current processing queue and allows up to 60 days once an application is complete. A passed local building inspection must be in hand before the DSHS inspection can be completed.",
      "Change of Ownership — Buying an existing home requires a complete new application. The prior license does not transfer. DSHS says a continuously licensed home is held to the building rules in place when it was first licensed.",
    ],
    faq: routeFaqForMeta("/afh-club/licensing-certification"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/afh-club/ownership-structure": {
    title: "AFH Ownership: Individual or LLC? | AFH Club | Real Property Planning",
    description: "Should you buy an Adult Family Home as an individual or through an LLC? A guide to financing, liability, tax, and Washington State licensing considerations for AFH buyers.",
    h1: "Should You Buy an Adult Family Home as an Individual or Through an LLC?",
    quickAnswerQ: "Should I buy an adult family home as an individual or through an LLC?",
    quickAnswerA: "Buying in your own name is simpler and usually easier to finance — lenders are more comfortable underwriting a person than a new entity — but leaves your personal assets exposed. An LLC separates personal assets from the property and business and suits owners planning multiple homes, partners, or succession, at the cost of harder financing, larger down payments, and entity formation and maintenance expense. In Washington, an entity provider must designate an Entity Representative who meets every individual DSHS qualification, and moving a licensed home into an LLC later counts as a change of ownership (WAC 388-76-10105).",
    intro: "Ownership structure decides who lenders lend to, what is exposed if something goes wrong, and how easily the business can grow or change hands. There is no single best answer; the right one depends on which of those you care about most.",
    sections: [
      "Buying as an individual — Straightforward closing, lighter paperwork, conventional financing. The tradeoff is liability: if you own the property personally, your personal assets are more exposed.",
      "Buying through an LLC — A clearer line between personal and business assets and a structure that supports adding partners, more homes, or a succession plan. Financing may require different underwriting, larger down payments, or higher rates, plus formation and maintenance costs.",
      "How to decide — How important is financing simplicity? How important is liability separation? Are you buying one home or building a larger operation? Do you need a structure that supports future partners or planning?",
    ],
    faq: routeFaqForMeta("/afh-club/ownership-structure"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/senior-living/what-is-an-adult-family-home": {
    title: "What Is an Adult Family Home? Definition and What It's Called in Every State | Real Property Planning",
    description: "An adult family home is Washington State's term for a licensed residence caring for up to six adults. The same model is called an adult foster home, personal care home, board and care, or family care home elsewhere. State-by-state table of terms, agencies, and capacities.",
    h1: "What is an adult family home — and what is it called in your state?",
    quickAnswerQ: "What is an adult family home?",
    quickAnswerA: "An adult family home is a regular house licensed by Washington State DSHS to provide housing and personal care for up to six adults (up to eight with approval). The term is Washington's; the same small residential care home is an adult foster home in Oregon and Michigan, a board and care (RCFE) in California, a personal care home in Georgia and Pennsylvania, and a family care home in North Carolina.",
    intro: "Every state licenses some version of the same idea: a small number of adults who need daily help living together in an ordinary house, cared for by a provider who lives there or staffs it around the clock. This page maps Washington's term to what each state's regulator actually calls it, with the licensing agency and typical capacity for each.",
    sections: [
      "Same model, six vocabularies — Adult family home or adult family care (Washington, Wisconsin, Ohio, Florida, New Jersey, West Virginia, New Hampshire, Maine, North Dakota). Adult foster home or adult foster care (Oregon, Michigan, Minnesota, Indiana, Montana, Wyoming, South Dakota, Virginia, Massachusetts). Family care home (North Carolina, Kentucky, Idaho). Personal care home (Georgia, Pennsylvania, Mississippi). Residential care home, facility, or provider (Vermont, Missouri, Oklahoma, Arkansas, South Carolina, New Mexico, Louisiana, California, Hawaii, Tennessee). Assisted living with no separate small-home license (Alaska, Arizona, Utah, Colorado, Texas, Nebraska, Maryland, Illinois, Nevada).",
      "Adult family home vs. assisted living — An adult family home is a private house serving up to six (occasionally eight) residents with a live-in or round-the-clock caregiver. An assisted living facility is a licensed building with shift staff and communal dining. In Washington the two are licensed under different laws: RCW 70.128 for adult family homes, RCW 18.20 for assisted living.",
    ],
    faq: [
      { q: "What is an adult family home?", a: "An adult family home (AFH) is a regular residential house licensed by Washington State DSHS to provide room, board, and personal care to two to six adults who are not related to the provider. DSHS may approve seven or eight for experienced providers who meet added requirements. The provider, entity representative, or a resident manager lives in the home, unless the home has 24-hour staffing with a decision-maker always present." },
      { q: "Is \"adult family home\" a national term?", a: "No. It is Washington's licensing term, defined in RCW 70.128. Wisconsin and Ohio also use it, and Florida, New Jersey, West Virginia, New Hampshire, and Maine use \"adult family care\" or \"adult family-care home.\" Most other states license the same kind of small residential care home under a different name." },
      { q: "What is an adult family home called in Oregon?", a: "An adult foster home, also abbreviated AFH. Oregon adult foster homes are licensed by the Oregon Department of Human Services for up to five residents and are classified by level of care." },
      { q: "What is an adult family home called in California?", a: "A Residential Care Facility for the Elderly (RCFE), commonly called a board and care home. Small RCFEs serving six or fewer residents are the closest equivalent to a Washington adult family home." },
      { q: "Does Medicaid pay for adult family home care?", a: "In Washington, yes, for residents who qualify; most adult family homes hold a DSHS Medicaid contract. Other states have their own Medicaid waiver programs for small residential care, with different eligibility and rates." },
    ],
    article: { datePublished: "2026-09-05", dateModified: "2026-09-05" },
  },
  "/afh-club/real-estate-broker": {
    title: "AFH Real Estate Broker | AFH Club | Real Property Planning",
    description: "Washington State licensed real estate broker specializing in Adult Family Home transactions — CHOW process, AFH valuations, and expert guidance for buyers and sellers.",
    h1: "AFH Real Estate Broker",
    intro: "David Stein is a Washington State licensed real estate broker (eXp Realty, #133972) and certified residential appraiser who works specifically on adult family home transactions — purchases, sales, Change of Ownership coordination, and valuation. Appraisal and brokerage are never performed on the same property.",
  },
  "/afh-club/regulations-compliance": {
    title: "AFH Regulations & Compliance | AFH Club | Real Property Planning",
    description: "A plain-language guide to Washington State DSHS inspections, enforcement levels, top AFH violations, and public lookup tools for Adult Family Homes.",
    h1: "Understanding DSHS Inspections & Compliance",
    quickAnswerQ: "How does DSHS inspect and enforce adult family home rules in Washington?",
    quickAnswerA: "DSHS Residential Care Services inspects every adult family home unannounced at least every 18 months (a 15-month statewide average, or up to two years for homes with three clean inspections), and investigates complaints whenever they are filed. Findings escalate from required corrections, to civil fines (at least $100 per day per violation, up to $3,000 per incident, and up to $10,000 for a provider operating an unlicensed home, under RCW 70.128.160), to stop-placement orders that block new admissions, to license revocation or suspension. Inspection letters, statements of deficiency, and enforcement actions for the past three years are public through the DSHS Adult Family Home Locator.",
    intro: "Most citations are about documentation and process, not direct harm. Reading an inspection record well means distinguishing a single paperwork finding during a staff transition from the same violation recurring across multiple inspections.",
    sections: [
      "Enforcement levels — Required corrections within a set timeframe; civil fines; stop-placement orders; and license revocation or suspension, the most serious action.",
      "Most frequently cited rules — DSHS's most recent published quarterly list (October to December 2024) is led by the medication system (WAC 388-76-10430, 179 citations), the annual license fee (10025, 140), notice of resident rights (10530, 112), medical devices (10650, 106), and background checks (10165, 101), followed by personnel records, evacuation drills (now at least every two months), safety and maintenance, resident record content, and the medication log.",
      "Reading an inspection report — Look for patterns rather than single events; whether the provider can explain what happened and what changed; whether citations involved resident harm or paperwork; and how long the current provider has operated this specific home, since ownership changes can reset the public record. Visit in person; records rarely tell the whole story.",
      "Public tools — The DSHS Adult Family Home Locator for status and three-year history; Residential Care Services annual data tables; the DSHS quarterly top-violations report; and the Complaint Resolution Unit at 1-800-562-6078.",
    ],
    faq: routeFaqForMeta("/afh-club/regulations-compliance"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/afh-club/resources": {
    title: "AFH Resource Library | AFH Club | Real Property Planning",
    description: "Everything you need to know about opening, operating, buying, or selling an Adult Family Home in Washington State — organized by topic.",
    h1: "AFH Resource Library",
    intro: "Every AFH Club guide in one place, organized by what you are trying to do: understand what an adult family home is, decide whether to open one, get licensed, meet building requirements, buy or sell, stay compliant, or plan a retirement sale.",
  },
  "/afh-club/site-map": {
    title: "AFH Club Site Map | Real Property Planning",
    description: "Every AFH Club page by topic: buying and selling an adult family home, homes for sale, licensing and WABO, how AFHs get paid, calculators and professionals.",
    h1: "AFH Club Site Map",
  },
  "/afh-club/training-education": {
    title: "AFH Training & Education | AFH Club | Real Property Planning",
    description: "Complete guide to Washington State AFH training requirements — 75-hour HCA training, AFH Administrator Training, specialty courses, continuing education, and where to enroll.",
    h1: "AFH Training & Education Requirements",
    quickAnswerQ: "What training is required to run an adult family home in Washington?",
    quickAnswerA: "Providers need 75-hour Home Care Aide training at a DSHS-approved program followed by the certification exam (unless exempt), the AFH Administrator Training course offered through community colleges contracted with DSHS (at least 48 hours; currently a 54-hour course), and current CPR and first-aid cards; safe food handling is part of the basic training. Providers must complete DSHS specialty training in dementia, mental health, or developmental disabilities before admitting residents with those needs. Providers and certified caregivers complete 12 hours of continuing education by their birthday each year.",
    intro: "Training runs on its own calendar, separate from the building and the application. Because courses fill and certification exams are scheduled, starting early is the difference between opening when the house is ready and waiting months after.",
    sections: [
      "Core requirements — 75-hour Home Care Aide training covering personal care, resident rights, communication, safety, and infection control; the certification exam and Department of Health credential; AFH Administrator Training; CPR and first aid from an authorized instructor; safe food handling, which is part of the basic training.",
      "Specialty training — The provider, entity representative, and resident manager must complete dementia, mental health, or developmental disabilities specialty training before admitting or serving residents with those needs, or within 120 days if a current resident develops one.",
      "Continuing education — 12 hours by each birthday for providers, entity representatives, resident managers, and certified caregivers.",
    ],
    faq: routeFaqForMeta("/afh-club/training-education"),
    article: { datePublished: "2026-07-24", dateModified: "2026-09-28" },
  },
  "/afh-submit": {
    title: "Sell Your AFH — Talk With David | Real Property Planning",
    description: "Thinking of selling your Adult Family Home in Washington? Start with a conversation with David Stein.",
    h1: "Thinking of Selling Your AFH?",
  },
  "/aging-life-care-managers": {
    title: "Aging Life Care Managers in Washington State | Real Property Planning",
    description: "Find certified aging life care managers and geriatric care professionals serving Washington State — helping families coordinate care, navigate transitions, and support older adults.",
    h1: "Aging Life Care Managers",
  },
  "/articles": {
    title: "Articles & Insights | Senior Housing, Probate & Estate Guidance — WA",
    description: "Plain-English articles on senior housing options, probate timelines, inherited property decisions, and estate transitions across Washington State.",
  },
  "/articles/hospice-care-washington": {
    title: "Hospice Care in WA: Where It Can Come, Who Pays, and How It Fits With an Adult Family Home",
    description: "Hospice is end-of-life care that comes to where a person lives, not a place to live. What Medicare covers, what it doesn't (room and board), what '24-hour hospice' means, and how hospice works inside an adult family home, assisted living, or your own home in Washington State (WA).",
    h1: "Hospice Care in Washington State",
    quickAnswerQ: "Where can my parent receive hospice care in Washington?",
    quickAnswerA: "Almost anywhere they already live: their own home, an adult family home, assisted living, memory care, or a nursing facility, plus short stays in a hospice care center or hospital when symptoms can't be managed at home. Washington's Medicaid rule (WAC 182-551-1000) says hospice care may be in a client's temporary or permanent place of residence. Medicare covers the hospice services for eligible patients at little or no cost (a copayment of up to $5 per prescription and 5% for inpatient respite care); it does not cover room and board, so the home or facility is paid for the way it was before hospice began. \"24-hour hospice\" means a team on call around the clock with scheduled visits, not a worker in the house all day and night.",
    intro: "Hospice is not a place. It is care that comes to you, wherever you live, when the goal has changed from curing an illness to comfort. Families choosing between staying home, an adult family home, assisted living, or memory care need to know that hospice can usually be added to any of those settings, and that it does not replace them: someone still has to be there between hospice visits, and the residence is still paid for separately.",
    sections: [
      "Where hospice can come — Own home (yes; family keeps paying for the home, personal care between visits is family or hired caregivers). Adult family home (yes; the resident, Medicaid, long-term care insurance or VA benefits keep paying the home's rate; the hospice team visits). Assisted living or memory care (yes; community staff continue daily care). Nursing facility (yes; Medicare hospice does not pay nursing-home room and board, which is paid privately, by long-term care insurance, or by Apple Health for eligible residents). Hospice care center or hospital (short-term inpatient and respite stays arranged by the hospice, covered by Medicare).",
      "Who pays for what — Medicare Part A covers the hospice benefit for a beneficiary certified as terminally ill (six months or less) who elects comfort care: the team's visits, symptom-control medications, related equipment and supplies, short-term inpatient and respite care, in two 90-day benefit periods followed by unlimited 60-day periods. Patient cost is limited to up to $5 per prescription and 5% of the approved amount for respite care. Medicare does not cover room and board at home, in a nursing home, or in a hospice inpatient facility. Apple Health (Medicaid) hospice is run by the Health Care Authority under chapter 182-551 WAC: for residents with Medicare, Medicare Part A pays hospice, and Apple Health covers hospice only for people without Medicare. A Medicaid resident of an adult family home keeps their residential coverage.",
      "What 24-hour hospice means — Washington's Medicaid rule (WAC 182-551-1000) describes hospice as a 24-hour-a-day program coordinated by an interdisciplinary team: reachable around the clock, with intermittent scheduled visits. Continuous care is a short-crisis level only. Day-to-day supervision still comes from family, private caregivers, or the staff of the adult family home or facility.",
      "Hospice inside an adult family home — Adult family homes fit hospice well: two to six residents (up to eight with DSHS approval) and caregivers present around the clock. Ask a provider which hospice agencies they work with, whether they have cared for residents through end of life, how they handle hospice-supplied medications, and what changes their rate near the end.",
    ],
    faq: [
      { q: "Is hospice a place you move to?", a: "Usually not. In Washington, hospice is delivered by a licensed in-home services agency to wherever the person already lives. Free-standing hospice care centers exist for short stays when symptoms can't be managed at home." },
      { q: "Does Medicare pay for hospice?", a: "Yes, under Part A for a beneficiary certified as terminally ill who elects comfort care. Out-of-pocket is limited to a copayment of up to $5 per prescription and 5% of the Medicare-approved amount for inpatient respite care." },
      { q: "What does Medicare not pay for under hospice?", a: "Room and board. A resident of an adult family home or assisted living on hospice still pays the home's monthly rate, or continues under Medicaid or other coverage. Hospice pays for the hospice; the residence is separate." },
      { q: "Does '24-hour hospice' mean someone is there around the clock?", a: "No. It means the hospice team is on call around the clock and visits on a schedule. Continuous care exists only for short crises. Daily supervision and personal care still come from family, private caregivers, or the home's staff." },
      { q: "Can an adult family home take a hospice resident?", a: "Many can, and many do. Ask which hospice agencies the provider works with and whether they have cared for residents through end of life before." },
    ],
    article: { datePublished: "2026-09-14", dateModified: "2026-09-30" },
  },
  "/articles/affordable-senior-housing": {
    title: "Affordable Senior Housing for Older Adults: What to Expect",
    description: "Understand affordable senior housing options, income-based rent, waitlists, and what is included. Learn how to compare and apply for low-cost senior housing.",
    h1: "Affordable Senior Housing",
  },
  "/articles/aging-in-place": {
    title: "Aging in Place With Support: What Older Adults Should Expect",
    description: "Learn about aging in place with support, including costs, home care options, safety modifications, and how to compare staying home with senior housing.",
    h1: "Aging in Place With Support",
  },
  "/articles/ccrc-costs": {
    title: "Continuing Care Retirement Communities Costs: What to Expect",
    description: "Understand CCRC costs, entrance fees, monthly fees, contract types, and what is included. Compare continuing care retirement communities before committing.",
    h1: "Continuing Care Retirement Community Costs",
  },
  "/articles/how-to-choose-senior-housing": {
    title: "How to Choose Senior Housing: A Step-by-Step Guide for Families",
    description: "A practical step-by-step guide to help families choose senior housing by assessing needs, budget, options, visits, contracts, and moving.",
    h1: "How to Choose Senior Housing",
  },
  "/articles/independent-living-costs": {
    title: "Independent Living Costs for Older Adults: What to Expect",
    description: "Understand independent living costs for seniors. Learn what is included, extra fees to watch for, and how to compare communities before making a move.",
    h1: "Independent Living Costs",
  },
  "/articles/memory-care-costs": {
    title: "Memory Care Costs for Families: What to Expect",
    description: "Understand memory care costs for families. Learn what is included, extra fees to watch for, and how to compare communities before choosing memory care for a loved one.",
    h1: "Memory Care Costs",
  },
  "/articles/senior-housing-costs": {
    title: "Senior Housing Costs: What Older Adults and Families Should Expect",
    description: "Understand senior housing costs including independent living, assisted living, memory care, CCRCs, affordable housing, and aging in place with support.",
    h1: "Senior Housing Costs",
  },
  "/articles/senior-housing-guide": {
    title: "The Senior Housing Guide for Older Adults and Families: A Complete Resource",
    description: "A comprehensive senior housing guide covering independent living, assisted living, memory care, CCRCs, affordable housing, and aging in place with support.",
    h1: "The Senior Housing Guide",
  },
  "/articles/senior-housing-options": {
    title: "Senior Housing Options for Older Adults: Choosing the Right Next Home",
    description: "Explore senior housing options including independent living, assisted living, memory care, CCRCs, affordable housing, and aging in place with support.",
    h1: "Senior Housing Options",
  },
  "/articles/priced-out-of-retirement": {
    title: "Priced Out of Retirement: Manufactured Homes, Rising Space Rent and Seniors in Washington State",
    description: "Seniors who own manufactured homes on leased land in Washington State face rising space rent. What the 5% rent cap does and doesn't do, resale value, waiting lists and options.",
    h1: "Priced Out of Retirement",
    quickAnswerQ: "Can seniors be priced out of a manufactured home they own in Washington State?",
    quickAnswerA: "Washington State caps manufactured home lot rent increases at 5% a year for most communities, but a cap controls how fast rent rises, not whether a senior on a fixed income can afford it. Rising space rent can also lower what a buyer will pay for the home, and affordable senior housing waiting lists can run for years, which can leave owners unable to afford to stay or to leave.",
  },
  "/articles/manufactured-home-on-rented-land": {
    title: "Owning a Manufactured Home on Rented Land in Washington State: Lot Rent, Selling and Inheriting",
    description: "A guide for seniors and families in Washington State: the 5% lot rent cap and exemptions, selling or inheriting a manufactured home on leased land, the 55+ rule, and your options.",
    h1: "Owning a Manufactured Home on Rented Land",
    quickAnswerQ: "How does owning a manufactured home on rented land work in Washington State?",
    quickAnswerA: "In a manufactured home community, the owner usually owns the home but rents the land. Since May 7, 2025, Washington State limits lot rent increases to 5% in any 12-month period (RCW 59.20.370), with exemptions in RCW 59.20.380, including a one-time increase not subject to the cap after a home is sold. Sellers must give the community 15 days' notice to transfer the rental agreement, and the community can refuse a buyer in writing (RCW 59.20.073).",
  },
  "/articles/death-certificate-washington": {
    title: "How to Get a Death Certificate in Washington State: Cost, Copies, Long vs Short Form",
    description: "Where to get certified death certificates in Washington State, long form vs short form, who can order, what they cost, how many to order and how long they take.",
    h1: "How to Obtain a Death Certificate in Washington State",
    quickAnswerQ: "How do you get a death certificate in Washington State?",
    quickAnswerA: "For a recent death, the funeral home or cremation provider usually arranges the first certified copies. Eligible family members and legal representatives can also order from a local health department (often same day in person) or from the Washington State Department of Health by mail or through VitalChek. The state fee is $25 per certified copy, long form or short form, plus any local or shipping fees. The short form leaves out the cause of death and Social Security number and is often enough for real estate and probate.",
  },
  "/articles/do-you-have-a-will": {
    title: "Do You Have a Will? What Families in Washington State Should Know (WA)",
    description: "What a will does and cannot do in Washington State, what happens without one, what makes it valid, what it typically costs, and how it differs from a trust or living will.",
    h1: "Do You Have a Will?",
    quickAnswerQ: "What happens in Washington State if you die without a will?",
    quickAnswerA: "Washington State law decides who inherits (RCW 11.04.015). A surviving spouse or registered domestic partner receives all of the deceased person's share of community property, but only half of the separate property when there are children, or three-quarters when there are no children but a parent, brother or sister survives. A will lets you choose who inherits and who handles the estate; it must be signed by someone 18 or older and witnessed by two competent witnesses (RCW 11.12.020).",
  },
  "/articles/scams-after-a-death": {
    title: "Scams That Target Families After a Death: Warning Signs and What to Do (WA)",
    description: "How scammers find grieving families, the most common scams after a death, warning signs, what to do if money already went out, and where to report in Washington State.",
    h1: "Scams That Target Families After a Death",
    quickAnswerQ: "How do scammers target families after a death?",
    quickAnswerA: "Scammers read obituaries and probate notices, then call, text or email the family posing as a bank, a debt collector, a government agency or an insurer, pushing for money or a code right away. No one has to pay someone else's debt after they die unless it was shared or state law requires it. Hang up, and call the organization back at a number you look up yourself. In Washington State, report exploitation of an older or vulnerable adult to Adult Protective Services at 1-877-734-6277.",
  },
  "/articles/silver-tsunami": {
    title: "The Silver Tsunami: Aging America's Housing & Care Shift",
    description: "How the Silver Tsunami — millions of Baby Boomers turning 65 — is reshaping housing, retirement, caregiving, and senior support across America.",
    h1: "The Silver Tsunami Is Here",
  },
  "/articles/wills-trusts-other-options": {
    title: "How to Pass Real Estate to Your Children: Wills, Trusts, and Other Options | Real Property Planning",
    description: "A plain-language guide to the most common ways Washington homeowners transfer real estate to the next generation — and the tradeoffs each method carries.",
    h1: "How to Pass Real Estate to Your Children:",
  },
  "/attorneys/for-elder-law-attorneys": {
    title: "Elder Law Attorneys in Washington State | Real Property Planning",
    description: "An elder law attorney helps seniors and families with long-term care planning, Medicaid, guardianship, and incapacity planning in Washington State.",
    h1: "Elder Law Attorney",
  },
  "/attorneys/for-family-law-attorneys": {
    title: "Family Law Attorneys in Washington State | Real Property Planning",
    description: "A family law attorney helps families with custody, parenting plans, guardianship, and spousal support — often intersecting with real estate decisions.",
    h1: "Family Law Attorney",
  },
  "/attorneys/for-real-estate-attorney": {
    title: "Real Estate Attorneys in Washington State | Real Property Planning",
    description: "A real estate attorney handles the legal side of property transactions — contracts, title issues, closings, and ownership transfers in Washington State.",
    h1: "Real Estate Attorney",
  },
  "/bellingham-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Bellingham, WA",
    description: "Guidance for executors and families with inherited or estate property in Bellingham, WA. Out-of-area support and coordinated decisions.",
    h1: "Helping Families Handle Inherited Property in Bellingham",
  },
  "/cost-of-care-calculator": {
    title: "Cost of Care Calculator | Washington State Long-Term Care Costs",
    description: "Compare the cost of in-home care, assisted living, memory care, and nursing homes in Washington State versus national medians (CareScout 2025 survey), with future cost projections.",
    h1: "Cost of Care Calculators",
  },
  "/disclaimer": {
    title: "Disclaimer | Real Property Planning",
    description: "Real Property Planning is an independent educational hub. We do not provide professional services; featured professionals are independent and not affiliates of Real Property Planning.",
    h1: "Disclaimer",
  },
  "/estate-liquidation/learn-more": {
    title: "Estate Liquidation & Estate Sales Explained — Washington State",
    description: "A detailed guide to estate liquidation and estate sales: what they are, when families need them, how the process works, what can be sold, and how liquidators are paid.",
    h1: "Estate Liquidation & Estate Sales Explained",
  },
  "/estate-liquidators": {
    title: "Estate Liquidators | Real Property Planning",
    description: "Featured Washington State estate liquidators helping families with estate sales, residential clear outs, and personal property liquidation.",
    h1: "Estate Liquidators",
  },
  "/estate-probate-inherited-property/first-steps": {
    title: "First Steps After a Death | Real Property Planning",
    description: "The early days after a loved one passes are overwhelming. Here are the calm, practical first steps to take — before any major decisions need to be made.",
    h1: "The First Weeks After a Death",
    intro: "Most things can wait. In the first weeks, secure the house, find the important papers and order death certificates. Don't sell, close or give away anything yet.",
  },
  "/estate-probate-inherited-property/preparing-the-property": {
    title: "Preparing the Property for Sale | Real Property Planning",
    description: "From cleanout to repairs to occupancy concerns — what to handle before an estate home goes to market, and how to make smart decisions about what's worth doing.",
    h1: "Getting the House Ready",
    intro: "The house doesn't need to be perfect. Clear it out, see what it needs, and fix only what pays off: safety items and anything an inspection or a lender will flag.",
  },
  "/estate-probate-inherited-property/professional-team": {
    title: "Your Estate Administration Team: Who You Need and Why | Real Property Planning",
    description: "Estate administration requires the right professionals working together. Here's who you need, what each one does, and how to assemble the right team.",
    h1: "The People Who Can Help",
    intro: "An estate involves legal, money and real estate questions. Bring in the right people in the right order, and keep them talking to each other.",
  },
  "/estate-probate-inherited-property/property-value": {
    title: "Understanding the Property's Value | Real Property Planning",
    description: "Estate property valuation has unique requirements. Here's what a date-of-death appraisal is, why it matters, and how it differs from a standard market estimate.",
    h1: "What the House Is Worth",
    intro: "The estate needs the home's value as of the date of death. It sets the heirs' tax basis and goes into the estate inventory. A certified appraisal holds up better than an online estimate.",
  },
  "/estate-probate-inherited-property/what-to-do-with-the-property": {
    title: "Deciding What to Do With the Property | Real Property Planning",
    description: "Sell, keep, rent, or transfer — there's no single right answer for estate property. Here's how to think through the options carefully.",
    h1: "Sell, Keep or Rent the House",
    intro: "There's no single right answer. Start with the facts: what the house is worth, what it needs, what is owed and what the will says. Selling is the most common choice. Keeping or renting brings real costs and work.",
  },
  "/everett-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Everett, WA",
    description: "Guidance for executors and families handling inherited homes in Everett, WA. Practical preparation help, realistic pricing, clear next steps.",
    h1: "Helping Everett Families Navigate Inherited Homes",
  },
  "/executor-responsibilities-first-steps/common-mistakes": {
    title: "Common Executor Mistakes — and How to Avoid Them | Real Property Planning",
    description: "Most executor mistakes are avoidable. Here are the ones that trip people up most often — and what to do instead.",
    h1: "Common Executor Mistakes — and How to Avoid Them",
    intro: "Most executor mistakes are avoidable. Here are the ones that trip people up most often — and what to do instead.",
  },
  "/executor-responsibilities-first-steps/first-30-days": {
    title: "Your First 30 Days as Executor | Real Property Planning",
    description: "The weeks immediately after a death are overwhelming. Here's a clear, prioritized list of what actually needs to happen first — and what can wait.",
    h1: "Your First 30 Days as Executor",
    intro: "The weeks immediately after a death are overwhelming. Here's a clear, prioritized list of what actually needs to happen first — and what can wait.",
  },
  "/executor-responsibilities-first-steps/legal-duties": {
    title: "Understanding Your Legal Duties as Executor | Real Property Planning",
    description: "What are you actually responsible for as an executor or trustee? A plain-language overview of the legal obligations Washington State executors need to understand.",
    h1: "Understanding Your Legal Duties as Executor",
    intro: "What are you actually responsible for as an executor or trustee? A plain-language overview of the legal obligations Washington State executors need to understand.",
  },
  "/executor-responsibilities-first-steps/property-decisions": {
    title: "What to Do With Real Estate in the Estate | Real Property Planning",
    description: "The family home is often the largest and most complicated asset in an estate. Here's what executors need to know about real property decisions.",
    h1: "What to Do With Real Estate in the Estate",
    intro: "The family home is often the largest and most complicated asset in an estate. Here's what executors need to know about real property decisions.",
  },
  "/executors/executors-guide": {
    title: "Executor's Guide | Real Property Planning",
    description: "A practical guide for Washington State executors and Personal Representatives managing real estate in an estate.",
    h1: "Executor's Guide",
  },
  "/featured-senior-move-managers": {
    title: "Featured Senior Move Managers | Real Property Planning",
    description: "Featured Washington State senior move managers helping families with downsizing, relocation, and senior transitions.",
    h1: "Featured Senior Move Managers",
  },
  "/featured-professionals": {
    title: "Featured Professionals | Real Property Planning",
    description: "Meet the professionals in Real Property Planning's network — real estate, appraisal, aging life care management, senior move management, estate liquidation, senior living advisors, elder law, family law, financial planning, mortgage lending, Medicare guidance, and CPAs serving Washington State families.",
    h1: "Featured Professionals",
  },
  "/for-divorce-attorneys": {
    title: "Divorce Attorneys in Washington State | Real Property Planning",
    description: "A divorce attorney helps individuals and couples navigate the legal process of ending a marriage, including asset division and real property matters.",
    h1: "Divorce Attorney",
  },
  "/for-elder-law-attorneys": {
    title: "Real Estate Guidance for Elder Law Attorneys in Washington State | Real Property Planning",
    description: "Free guides elder law attorneys can share with families on senior home sales, Medicaid planning property decisions, and estate transitions in Washington State, plus introductions to a featured licensed broker and appraiser.",
    h1: "Elder Law Attorneys",
  },
  "/for-estate-planning-attorneys": {
    title: "Real Estate Guidance for Estate Planning Attorneys in Washington State | Real Property Planning",
    description: "Free guides estate planning attorneys can share with families on property valuation, sale timing, and real estate coordination throughout Washington State, plus introductions to a featured licensed broker and appraiser.",
    h1: "Estate Planning Attorneys",
  },
  "/for-family-law-attorneys": {
    title: "Real Estate Guidance for Family Law Attorneys in Washington State | Real Property Planning",
    description: "Neutral, plain-language real estate guidance family law attorneys can share with the people they represent in Washington State, plus introductions to a featured licensed broker and appraiser.",
    h1: "Family Law Attorneys",
  },
  "/for-probate-attorneys": {
    title: "Real Estate Guidance for Probate Attorneys in Washington State | Real Property Planning",
    description: "Free guides on property assessment, valuation, preparation, and sale that probate attorneys can share with executors and families throughout Washington State, plus introductions to a featured licensed broker and certified appraiser.",
    h1: "Probate Attorneys",
  },
  "/gray-divorce": {
    title: "Gray Divorce and the Family Home in Washington State | Real Property Planning",
    description: "Guidance for Washington State (WA) couples over 50 navigating the family home during divorce. How Washington divides the home, the federal home-sale tax exclusion, and which independent professionals handle each part.",
    h1: "Gray Divorce and Your Home — What Washington State Couples Need to Know",
  },
  "/guides/probate-vs-trust-sale-washington": {
    title: "Probate vs Trust Sale in Washington State — What's the Difference? | Real Property Planning",
    description: "Real Property Planning explains the key differences between probate sales and trust sales in Washington State.",
    h1: "Probate vs Trust Sale in Washington State — What's the Difference?",
  },
  "/join-the-network": {
    title: "Join the Network | Real Property Planning Professional Referral Network | Washington State",
    description: "We connect seniors, families, executors, and attorneys with independent local professionals. If you serve this community, join the Real Property Planning referral network.",
    h1: "Join the Real Property Planning Professional Network",
  },
  "/lenders-and-financing-specialists": {
    title: "Lenders & Financing Specialists | Real Property Planning",
    description: "Financing options and long-term planning for Washington seniors and families. Connect with lending professionals who can explain reverse mortgage and retirement strategies.",
    h1: "Lenders and Financing Specialists",
  },
  "/long-term-care": {
    title: "Long-Term Care Options in Washington State | Real Property Planning",
    description: "A hub for understanding long-term care options in Washington State — nursing homes, Medicaid, WA Cares, hospital discharge planning, and how to choose the right care setting.",
    h1: "Understanding Long-Term Care in Washington State",
  },
  "/long-term-care/hospital-discharge-planning": {
    title: "Planning Your Hospital Discharge: A Guide for Washington State Families",
    description: "A comprehensive guide to hospital discharge planning in Washington State (WA) — what questions to ask, understanding your options, and how to avoid readmission after a hospital stay.",
    h1: "Planning Your Hospital Discharge: A Guide for Washington State Families",
  },
  "/long-term-care/how-to-choose-care-settings": {
    title: "How to Choose Between Care Settings: A Guide for Washington State Families",
    description: "A practical guide to choosing between aging in place, adult family homes, assisted living, memory care, and nursing homes in Washington State (WA) — matched to actual care needs and budget.",
    h1: "How to Choose Between Care Settings: A Guide for Washington State Families",
  },
  [SELL_PARENTS_HOUSE_DEMENTIA.PATH]: {
    title: `${SELL_PARENTS_HOUSE_DEMENTIA.TITLE} (WA) | Real Property Planning`,
    description: SELL_PARENTS_HOUSE_DEMENTIA.DESCRIPTION,
    h1: SELL_PARENTS_HOUSE_DEMENTIA.TITLE,
    quickAnswerQ: "Can we sell my parent's house in Washington if they have dementia?",
    quickAnswerA: SELL_PARENTS_HOUSE_DEMENTIA.SHORT_ANSWER,
    intro: "For Washington families whose parent has dementia: who can sign to sell the house, in the order to check — the parent, an agent under a durable power of attorney, a successor trustee, or a court-appointed conservator — plus the spouse's signature, and what a sale means for Medicaid and taxes. General information, not legal or tax advice.",
    sections: SPHD_PRERENDER_SECTIONS,
    faq: SPHD_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: SELL_PARENTS_HOUSE_DEMENTIA.PUBLISHED, dateModified: SELL_PARENTS_HOUSE_DEMENTIA.REVIEWED },
  },
  [MEDICAID_AND_THE_HOME.PATH]: {
    title: `${MEDICAID_AND_THE_HOME.SEO_TITLE} | Real Property Planning`,
    description: MEDICAID_AND_THE_HOME.DESCRIPTION,
    h1: MEDICAID_AND_THE_HOME.TITLE,
    quickAnswerQ: "What happens to my parent's house if they need Medicaid for long-term care in Washington?",
    quickAnswerA: MEDICAID_AND_THE_HOME.SHORT_ANSWER,
    intro: "For Washington families: how Apple Health (Medicaid) long-term care treats a parent's house while they are alive, what changes if it sits empty or is sold, the rules on giving it to family, protections for the spouse at home, and estate recovery after death. General information, not legal advice; figures are for 2026.",
    sections: MTH_PRERENDER_SECTIONS,
    faq: MTH_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: MEDICAID_AND_THE_HOME.PUBLISHED, dateModified: MEDICAID_AND_THE_HOME.REVIEWED },
  },
  "/long-term-care/medicaid-and-long-term-care": {
    title: "Medicaid & Long-Term Care in Washington State: What Families Need to Know",
    description: "A comprehensive guide to Medicaid long-term care coverage in Washington State — eligibility, spend-down, adult family homes, assisted living, WA Cares, and why early planning matters.",
    h1: "Medicaid &amp; Long-Term Care in Washington State: What Families Need to Know",
  },
  "/long-term-care/nurse-delegation": {
    title: "The Nurse Delegation Program in Washington State: What Families Need to Know",
    description: "Learn how Washington State's Nurse Delegation Program allows trained caregivers to perform nursing tasks at home, in adult family homes, and in assisted living — and how Medicaid covers the cost.",
    h1: "The Nurse Delegation Program in Washington State: What Families Need to Know",
  },
  "/long-term-care/nursing-homes": {
    quickAnswerQ: SHORT_ANSWERS["/long-term-care/nursing-homes"].q,
    quickAnswerA: SHORT_ANSWERS["/long-term-care/nursing-homes"].a,
    title: "Nursing Homes in Washington State: What Families Need to Know",
    description: "A comprehensive guide to nursing homes in Washington State — costs, staffing standards, how to research quality, Medicaid, WA Cares, and how to find the right fit for your family.",
    h1: "Nursing Homes in Washington State: What Families Need to Know",
  },
  "/long-term-care/short-term-nursing-home-stays": {
    title: "Short-Term Nursing Home Stays in Washington State: What Families Need to Know",
    description: "Learn how short-term skilled nursing care works in Washington State — Medicare coverage, rehabilitation quality, discharge planning, and how to navigate the transition back home.",
    h1: "Short-Term Nursing Home Stays in Washington State: What Families Need to Know",
  },
  "/long-term-care/wa-cares": {
    title: "WA Cares Fund: How It Fits Into Long-Term Care Planning and Housing Decisions",
    description: "A guide to Washington's WA Cares Fund — how it's funded, what it may pay for, who qualifies, and how it fits alongside home equity, Medicaid, and other long-term care planning strategies.",
    h1: "WA Cares Fund: How WA Cares Fits Into Long-Term Care Planning and Housing Decisions",
  },
  "/choosing-a-medicare-agent": {
    title: "How to Choose a Medicare Agent or Broker in Washington State (WA) | Real Property Planning",
    description: "How to choose a Medicare agent, broker or free SHIBA counselor in Washington State (WA): how agents are paid, what Medicare doesn't allow them to do, 12 questions to ask, warning signs, and how to check a license.",
    h1: CMH_TITLE,
    quickAnswerQ: "How do I choose a Medicare agent in Washington State?",
    quickAnswerA: CMH_SHORT,
    intro: "A neutral guide for people turning 65 and families helping them: the kinds of Medicare help (SHIBA, independent agents, company agents, fee-based advisers) and how each is paid, 12 questions to ask, what Medicare does not allow agents to do, signs to slow down, why the first Medigap decision matters, and where to check a license or report a problem in Washington State.",
    sections: CMH_PRERENDER_SECTIONS,
    faq: CMH_FAQS,
    article: { datePublished: CMH_PUBLISHED, dateModified: CMH_REVIEWED },
  },
  "/medicare-vs-medicaid": {
    title: "Medicare vs. Medicaid in Washington State (WA): Differences, Costs & Senior Living | Real Property Planning",
    description: "Medicare vs. Medicaid (Apple Health) in Washington State (WA): who qualifies, what each pays for, Parts A to D, which pays for assisted living, adult family homes and nursing homes, when and how to apply, taxes, and how stocks count. 2026 figures.",
    h1: MVM_TITLE,
    quickAnswerQ: "What is the difference between Medicare and Medicaid in Washington State?",
    quickAnswerA: MVM_SHORT,
    intro: "A plain-language comparison for Washington families: who qualifies for each program, what each pays for, the parts of Medicare, which program pays for each kind of senior living, when and how to sign up, help with Medicare costs, having both, the 2027 federal changes, taxes, and how stocks and retirement accounts are treated. General information, not legal, tax or financial advice; figures are for 2026, with 2027 Medicare figures where announced.",
    sections: MVM_PRERENDER_SECTIONS,
    faq: MVM_FAQS,
    article: { datePublished: MVM_PUBLISHED, dateModified: MVM_REVIEWED },
  },
  "/medicare-providers": {
    title: "Medicare Providers in Washington State | Real Property Planning",
    description: "Connect with independent Medicare specialists in Washington State. Learn about Medicare Parts A, B, C, and D, enrollment timing, and how Medicare planning fits into senior life transitions.",
    h1: "Medicare Providers in Washington State",
  },
  "/mortgage-lenders": {
    title: "Mortgage Lenders | Real Property Planning",
    description: "Featured Washington State mortgage lenders supporting families with reverse mortgages, retirement financing, and home loans.",
    h1: "Featured Mortgage Lenders",
  },
  "/olympia-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Olympia, WA",
    description: "Guidance for families, executors, and seniors with estate or inherited property in Olympia, WA. Support for transitions, timing, and next steps.",
    h1: "Helping Families Navigate Estate Property in Olympia",
  },
  "/planning-before-a-crisis": {
    title: "Planning Before a Crisis | Real Property Planning",
    description: "Most families wait until a health emergency or a loved one's passing to sort out housing and property. Learn what you can do now — while there's still time to plan calmly.",
    h1: "Planning Before a Crisis",
  },
  "/planning-before-a-crisis/conversations-to-have": {
    title: "The Conversations Worth Having Now | Real Property Planning",
    description: "Most families never ask an aging parent what they actually want. These are the questions worth asking — before circumstances force the answer.",
    h1: "Starting the Conversation",
    intro: "Most families never ask a parent what they actually want. Start with one gentle question, listen, and write down what they say.",
  },
  "/planning-before-a-crisis/how-this-site-helps": {
    title: "How This Site Helps | Real Property Planning",
    description: "Real Property Planning is an educational resource hub for seniors, families, executors, and professionals navigating housing transitions and estate property in Washington State.",
    h1: "How This Site Helps",
    intro: "Real Property Planning is a free guide. It explains your options and lists independent professionals you contact and hire directly. It provides no services itself.",
  },
  "/planning-before-a-crisis/legal-documents": {
    title: "The Legal Documents That Matter Most | Real Property Planning",
    description: "Four documents that protect your family's ability to act when it matters most — explained in plain language for Washington State families.",
    h1: "The Papers That Matter Most",
    intro: "Four documents let family act when a parent can't. They must be signed while your parent can still sign.",
  },
  "/planning-before-a-crisis/property-questions": {
    title: "The Property Questions to Think Through | Real Property Planning",
    description: "What is the home worth? What condition is it in? Who inherits it — and what happens if they disagree? The property questions families wish they'd thought through earlier.",
    h1: "Questions About the House",
    intro: "The house is usually the biggest asset. Know what it's worth, what it needs and what should happen to it, before anyone has to decide in a hurry.",
  },
  "/planning-before-a-crisis/when-a-move-is-coming": {
    title: "When a Move Seems Like It's Coming | Real Property Planning",
    description: "You can see the signs. A parent is struggling at home. A health event has changed things. Here's what to do when the question is no longer 'if' but 'when.'",
    h1: "When a Move Is Coming",
    intro: "If you can see a move ahead, use the time. Visit places now, have the house evaluated, and get legal papers signed before health or memory makes that harder.",
  },
  "/planning-before-a-crisis/why-planning-early": {
    title: "Why Planning Early Makes Such a Difference | Real Property Planning",
    description: "When housing and property decisions are made under pressure, families pay the price — financially and emotionally. Here's what's at stake when planning is left too late.",
    h1: "Why Plan Before a Crisis",
    intro: "Decisions made in a hurry cost families money and peace. Planning while everyone is well keeps choices open, can avoid a court process, and lets your parent decide for themselves.",
  },
  "/professionals/attorneys": {
    title: "Legal Professionals | Attorneys Directory | Real Property Planning",
    description: "Find experienced probate, estate planning, elder law, real estate, family law, and divorce attorneys serving Washington families.",
    h1: "Legal Professionals",
  },
  "/professionals/care-managers": {
    title: "Aging Life Care Managers & Social Workers | Puget Sound | Real Property Planning",
    description: "Find certified aging life care managers and geriatric social workers serving Western Washington — helping families coordinate care, navigate elder care decisions, and support older adults through major life transitions.",
  },
  "/professionals/estate-sale": {
    title: "Estate Sale & Personal Property Specialists | Puget Sound | Real Property Planning",
    description: "Find independent estate sale companies and personal property specialists serving Western Washington — helping families sort, value, and sell belongings from an estate or senior downsizing.",
  },
  "/professionals/financial-planners": {
    title: "Financial Planners for Estate & Senior Transitions | Western Washington | Real Property Planning",
    description: "Find financial advisors and planners in the Puget Sound region who specialize in inherited assets, estate tax planning, and financial decisions during senior transitions.",
    h1: "Financial Planners & Advisors",
  },
  "/professionals/home-preparation": {
    title: "Home Preparation & Staging for Estate Sales | Western Washington | Real Property Planning",
    description: "Find contractors, cleaners, and staging professionals in the Puget Sound area who help prepare inherited homes and longtime family residences for a successful sale.",
  },
  "/professionals/probate-attorneys": {
    title: "Probate Attorneys in Western Washington | Real Property Planning",
    description: "Find experienced probate and estate attorneys serving King, Snohomish, Pierce, Skagit, and Kitsap Counties — helping families navigate estate settlement, inherited property, and probate court.",
  },
  "/professionals/senior-housing-advisors": {
    title: "Senior Housing Advisors in Western Washington | Real Property Planning",
    description: "Find independent senior housing advisors and placement specialists serving the Puget Sound region — helping older adults and families choose assisted living, memory care, and independent living options.",
  },
  "/real-estate-attorneys": {
    title: "Real Estate Guidance for Real Estate Attorneys in Washington State | Real Property Planning",
    description: "Plain-language guidance real estate attorneys can share when a matter needs both legal and real estate expertise, plus introductions to a featured licensed broker and certified appraiser in Washington State.",
    h1: "Real Estate Attorneys",
  },
  "/resources/washington-executors-10-step-checklist": {
    title: "WA Executor's 10-Step Checklist for Handling Real Estate | Real Property Planning",
    description: "A practical free resource for Washington State (WA) executors, trustees, and families handling estate real estate. Learn the 10 key steps to protect the property, understand value, and move forward with confidence.",
    h1: "10 Steps Every Executor Should Know",
  },
  "/retirement-reverse-mortgage": {
    title: "Retirement & Reverse Mortgage Guidance | Real Property Planning",
    description: "Reverse mortgage and retirement financing guidance for Washington State (WA) seniors and families. Independent lending professionals supporting long-term housing and estate planning decisions.",
    h1: "Reverse Mortgages and Retirement in Washington State",
  },
  "/search": {
    title: "Search | Real Property Planning",
    description: "Search Real Property Planning for probate, estate sales, senior transitions, attorneys, CPAs, financial planners, and more.",
    h1: "Search Real Property Planning",
    noIndex: true,
  },
  "/sell-house-fund-senior-living": {
    title: "How to Sell a Parent's House to Pay for Senior Living in Washington State | Real Property Planning",
    description: "Learn how Washington State families use home sale proceeds to pay for assisted living, memory care, and adult family home placement. A free guide covering timing, Medicaid, and the federal home-sale tax exclusion.",
    h1: "How to Sell a Parent's House to Pay for Senior Living",
  },
  "/senior-living-advisors": {
    title: "Senior Living Advisors in Washington State | Real Property Planning",
    description: "Featured Senior Living Advisors helping older adults and families evaluate assisted living, memory care, adult family homes, and in-home care across Washington State.",
    h1: "Senior Living Advisors",
  },
  "/senior-living-and-relocation": {
    title: "Senior Living & Relocation | Real Property Planning",
    description: "Helping families navigate housing transitions — from understanding senior living options to coordinating the sale of a family home.",
    h1: "Senior Living & Relocation",
  },
  "/senior-living/adult-family-homes": {
    title: "Adult Family Homes",
    description: "Adult Family Homes in Washington State — licensed residential homes serving 2–6 residents (up to 8 with DSHS approval) with personal care in a home-like setting.",
  },
  "/senior-living/aging-in-place": {
    title: "Aging in Place",
    description: "Aging in Place in Washington State — remain in your own home with in-home caregivers, safety modifications, meal delivery, and medical alert services.",
  },
  "/senior-living/assisted-living": {
    title: "Assisted Living",
    description: "Assisted Living communities in Washington State — licensed residential care with help for daily activities, medication management, and 24-hour staff.",
  },
  "/senior-living/independent-living": {
    title: "Independent Living",
    description: "Independent Living communities in Washington State for active, self-sufficient seniors who want convenience, social connection, and freedom from home maintenance.",
  },
  "/senior-living/memory-care": {
    title: "Memory Care",
    description: "Memory Care communities in Washington State for seniors with Alzheimer's, dementia, or cognitive decline — secure environments and specially trained staff.",
  },
  "/senior-living/nursing-and-skilled-care": {
    title: "Nursing & Skilled Care | Senior Living | Real Property Planning",
    description: "Learn about nursing and skilled care facilities providing 24-hour medical support for seniors throughout Washington State.",
    h1: "Nursing & Skilled Care",
  },
  "/facing-foreclosure": {
    title: "Facing Foreclosure: Help for Older Homeowners Behind on the Mortgage in Washington State (WA) | Real Property Planning",
    description: "Free help for older homeowners in Washington State (WA) who are behind on the mortgage: the foreclosure deadlines, ways to keep the home, selling before the sale, and avoiding foreclosure scams.",
    h1: "Facing Foreclosure",
    quickAnswerQ: "What should an older homeowner in Washington do when they fall behind on the mortgage?",
    quickAnswerA: "Call a free housing counselor at 1-877-894-HOME (4663) right away. Only a counselor or an attorney can refer a homeowner to Washington State's foreclosure mediation program, and the referral must be made at least 90 days before the sale date. The homeowner can still catch up and stop the sale until the eleventh day before it.",
    intro: "Four plain-language guides for older homeowners and their families in Washington State: free help and the foreclosure deadlines, ways to keep the home, selling before the sale, and avoiding foreclosure scams.",
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/free-help-and-deadlines": {
    title: "Free Help and the Deadlines That Matter: Facing Foreclosure in Washington State (WA) | Real Property Planning",
    description: "Behind on the mortgage in Washington State (WA)? Free housing counselors, the foreclosure mediation program and its 90-day deadline, free legal aid, and the foreclosure timeline step by step.",
    h1: "Free Help and the Deadlines That Matter",
    quickAnswerQ: "Where can a Washington homeowner behind on the mortgage get free help, and what are the deadlines?",
    quickAnswerA: "Call a free housing counselor now at 1-877-894-HOME (4663). Only a housing counselor or an attorney can refer a homeowner to Washington State's foreclosure mediation program, and the referral must be made at least 90 days before the sale date.",
    intro: "Behind on the mortgage in Washington State (WA)? Free housing counselors, the foreclosure mediation program and its 90-day deadline, free legal aid, and the foreclosure timeline step by step.",
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/keeping-the-home": {
    title: "Ways to Keep the Home: Facing Foreclosure in Washington State (WA) | Real Property Planning",
    description: "Options for older homeowners in Washington State (WA) to keep a home after missed mortgage payments: catching up, repayment plans, loan modification, senior property tax relief, and reverse mortgage protections.",
    h1: "Ways to Keep the Home",
    quickAnswerQ: "How can an older homeowner in Washington keep their home after missing mortgage payments?",
    quickAnswerA: "If the income can cover the payments going forward, the usual paths are catching up, a repayment plan, a pause in payments, or a loan modification. Older homeowners should also check two things many miss: the senior property tax programs and, for reverse mortgages, the protections for unpaid taxes and insurance.",
    intro: "Options for older homeowners in Washington State (WA) to keep a home after missed mortgage payments: catching up, repayment plans, loan modification, senior property tax relief, and reverse mortgage protections.",
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/selling-before-the-sale": {
    title: "Selling Before the Sale: Facing Foreclosure in Washington State (WA) | Real Property Planning",
    description: "Selling a home before a foreclosure sale in Washington State (WA): why it usually keeps the owner's equity, how much time it takes, short sales and deeds in lieu, and reverse mortgage cash for keys.",
    h1: "Selling Before the Sale",
    quickAnswerQ: "Should a Washington homeowner facing foreclosure sell before the trustee's sale?",
    quickAnswerA: "When the payments can't be caught up, selling the house before the trustee's sale usually leaves the owner far better off. The lender is paid from the sale, and whatever is left over stays with the owner instead of being lost at auction.",
    intro: "Selling a home before a foreclosure sale in Washington State (WA): why it usually keeps the owner's equity, how much time it takes, short sales and deeds in lieu, and reverse mortgage cash for keys.",
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/avoiding-scams": {
    title: "Avoiding Foreclosure Scams: Facing Foreclosure in Washington State (WA) | Real Property Planning",
    description: "Foreclosure rescue scams target older homeowners in Washington State (WA). The warning signs, the three most common schemes, Washington's law against equity skimming, and how to report a scam.",
    h1: "Avoiding Foreclosure Scams",
    quickAnswerQ: "How can older homeowners in Washington spot a foreclosure rescue scam?",
    quickAnswerA: "A demand for money up front to save the home, advice to stop talking to the lender, or a request to sign over the deed are all warning signs. Real help from a housing counselor is free.",
    intro: "Foreclosure rescue scams target older homeowners in Washington State (WA). The warning signs, the three most common schemes, Washington's law against equity skimming, and how to report a scam.",
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/how-long-does-foreclosure-take-washington": {
    title: "How Long Does Foreclosure Take in Washington State (WA)? | Real Property Planning",
    description: "How long a home foreclosure takes in Washington State (WA): the waiting periods the law requires at each step, from the lender's first letter to the trustee's sale, and how to use the time.",
    h1: "How Long Does Foreclosure Take in Washington State?",
    quickAnswerQ: "How Long Does Foreclosure Take in Washington State?",
    quickAnswerA: "Usually many months. Washington State law sets minimum waiting periods at each step: the lender's required contact, then the Notice of Default, then a Notice of Trustee's Sale at least 90 days before the sale (120 days for most owner-occupied homes). The time is there to use, so call a free housing counselor at 1-877-894-HOME (4663) early.",
    intro: "The steps and the minimum waiting periods; What can add time; Using the time well.",
    faq: [
      { q: "How long after a Notice of Trustee's Sale is the sale in Washington?", a: "At least 90 days, or 120 days when the lender was required to send its pre-foreclosure letter, which applies to most owner-occupied homes." },
      { q: "When is it too late to catch up on missed payments in Washington?", a: "The homeowner can pay the missed amount and allowed costs to stop the sale until the eleventh day before the sale date." },
    ],
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/can-i-stop-a-trustees-sale-washington": {
    title: "Can I Stop a Trustee's Sale (Foreclosure Sale) in Washington State (WA)? | Real Property Planning",
    description: "Ways to stop or avoid a trustee's sale on a home in Washington State (WA): catching up before the eleventh day, foreclosure mediation, a loan modification, selling the house first, or legal help.",
    h1: "Can I Stop a Trustee's Sale in Washington State?",
    quickAnswerQ: "Can I Stop a Trustee's Sale in Washington State?",
    quickAnswerA: "Often, yes, if action starts early enough. A homeowner can stop the sale by catching up on the missed amount until the eleventh day before the sale, by reaching an agreement with the lender, or by selling the house and closing first. Mediation needs a referral no later than 90 days before the sale. Call 1-877-894-HOME (4663) today.",
    intro: "Catching up (reinstatement); An agreement with the lender; Selling the house first; Legal help; What does not stop a sale.",
    faq: [
      { q: "What is the last day to stop a foreclosure sale by catching up in Washington?", a: "The eleventh day before the sale date. After that, catching up no longer stops the sale under the reinstatement rule." },
      { q: "Can I sign up for foreclosure mediation myself?", a: "No. A housing counselor or an attorney makes the referral, no later than 90 days before the sale date. The free hotline, 1-877-894-HOME (4663), connects homeowners with a counselor." },
    ],
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/what-is-a-notice-of-default-washington": {
    title: "What Does a Notice of Default Mean in Washington State (WA)? | Real Property Planning",
    description: "A Notice of Default on a Washington State (WA) home loan explained: what it means, what comes next, how much time is left, and the first three things to do.",
    h1: "What Does a Notice of Default Mean in Washington State?",
    quickAnswerQ: "What Does a Notice of Default Mean in Washington State?",
    quickAnswerA: "A Notice of Default is the formal notice that the home loan is behind and that foreclosure can follow. It is not the sale itself, and there is still time. The next step would be a Notice of Trustee's Sale, at least 90 days before any sale. Call a free housing counselor at 1-877-894-HOME (4663) now.",
    intro: "What the notice says; What comes next; The first three things to do.",
    faq: [
      { q: "Does a Notice of Default mean I will lose my house?", a: "No. It means the loan is behind and foreclosure can follow. Catching up, an agreement with the lender, mediation or selling the house can all still prevent a foreclosure sale." },
      { q: "How long after a Notice of Default is the sale?", a: "The sale cannot happen until at least 90 days after a Notice of Trustee's Sale is given, or 120 days for most owner-occupied homes, and that notice comes after the Notice of Default." },
    ],
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/reverse-mortgage-foreclosure-property-taxes": {
    title: "Reverse Mortgage Foreclosure for Unpaid Property Taxes or Insurance (Washington State, WA) | Real Property Planning",
    description: "Why reverse mortgages go into foreclosure over unpaid property taxes and insurance, the federal HECM protections (repayment plans, At-Risk Extension), and Washington State (WA) senior property tax relief.",
    h1: "Can a Reverse Mortgage Be Foreclosed for Unpaid Property Taxes?",
    quickAnswerQ: "Can a Reverse Mortgage Be Foreclosed for Unpaid Property Taxes?",
    quickAnswerA: "Yes. A reverse mortgage has no monthly payment, but the owner must keep paying property taxes, homeowner's insurance and any association dues. Falling behind on those is the most common reason reverse mortgages are foreclosed. Federal rules for HECM loans allow repayment plans, and Washington State's senior property tax programs can lower or defer the bill.",
    intro: "Why it happens; Federal protections for HECM loans; Lowering the tax bill in Washington State; If the house will be sold.",
    faq: [
      { q: "Can I lose my home with a reverse mortgage?", a: "Yes, if property taxes, homeowner's insurance or association dues go unpaid, or the home stops being the main residence. Unpaid taxes and insurance are the most common reason reverse mortgages go into foreclosure." },
      { q: "What is a HECM At-Risk Extension?", a: "A HECM protection for a borrower over 80 with a critical health condition in the household, which can postpone foreclosure over unpaid taxes or insurance for as long as they live in the home. The servicer decides eligibility." },
    ],
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/facing-foreclosure/sell-house-during-foreclosure-washington": {
    title: "Can I Sell My House During Foreclosure in Washington State (WA)? | Real Property Planning",
    description: "Yes, until the trustee's sale. How selling a house during foreclosure in Washington State (WA) works, why it usually keeps the owner's equity, how much time it takes, and short sales.",
    h1: "Can I Sell My House During Foreclosure in Washington State?",
    quickAnswerQ: "Can I Sell My House During Foreclosure in Washington State?",
    quickAnswerA: "Yes. The owner keeps ownership until the trustee's sale, so the house can be sold and closed before the sale date. The loan and missed payments are paid at closing, and the rest of the money goes to the owner. Start early, because a sale usually takes several weeks to a few months to close.",
    intro: "Why selling usually leaves the owner better off; How the timing works; If the house is worth less than what's owed; Fast cash offers.",
    faq: [
      { q: "Can I sell my house after receiving a Notice of Trustee's Sale in Washington?", a: "Yes, as long as the sale closes before the trustee's sale date. There are at least 90 days between the notice and the sale." },
      { q: "Who gets the money if I sell my house during foreclosure?", a: "At closing, the loan, missed payments and costs are paid off first. Whatever is left goes to the owner." },
    ],
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/senior-living/shared-housing": {
    title: "Affordable Rooms for Rent for Seniors: Shared Housing in Washington State (WA) | Real Property Planning",
    description: "Affordable senior housing near Seattle: rooms for rent in shared homes for independent older adults in Washington State (WA). What rooms cost in King and Snohomish counties, who offers them, and what to check before signing.",
    h1: "Renting a Room in a Shared Home",
    quickAnswerQ: "Is renting a room in a shared home a good option for an older adult in Washington?",
    quickAnswerA: "It can be, for someone who still manages their own care. A private bedroom in a shared house lets an older adult live near shopping, clinics and transit for far less than an apartment, with no house to keep up. Seattle-area rooms ran about $525 to $1,500 a month in November 2026. It is independent living with no services: once help with bathing, dressing or medications is needed, an adult family home or assisted living fits better.",
    intro: "A plain-language guide for independent older adults in King and Snohomish counties who want to leave the upkeep of a house behind and keep costs down: who shared housing suits, what rooms cost, the kinds of shared housing, the companies offering rooms (HomeShare Online, Bungalow, PadSplit), how selling the house changes the math, and a checklist of what to check before signing.",
    article: { datePublished: "2026-11-06", dateModified: "2026-11-06" },
  },
  "/senior-living/skilled-nursing": {
    title: "Skilled Nursing Care",
    description: "Skilled Nursing Care facilities in Washington State providing 24-hour medical care and rehabilitation, often after hospitalization or for long-term clinical needs.",
  },
  "/senior-move-managers": {
    title: "Senior Move Managers in Washington State | Real Property Planning",
    description: "Featured Senior Move Managers helping older adults and families plan, pack, and resettle during life's most significant transitions across Washington State.",
    h1: "Senior Move Managers",
  },
  "/sitemap": {
    title: "Site Map | Real Property Planning",
    description: "Every Real Property Planning page by topic: estate and probate, senior transitions, professionals, guides, calculators and local pages. Adult family home owners have their own AFH Club site map.",
    h1: "Site Map",
  },
  "/spokane-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Spokane, WA",
    description: "Guidance for executors and families with inherited property in Spokane, WA, especially those deciding from out of the area, and how to find a featured local broker or appraiser.",
    h1: "Helping Families Manage Inherited Property in Spokane",
    quickAnswerQ: "How can families manage inherited property in Spokane from out of the area?",
    quickAnswerA: "Many Spokane estate properties are managed by families who live outside the area. This page explains what out-of-area executors and trustees need to have in place — property assessment, preparation, pricing, and a local point of contact — and how to connect with a featured Washington licensed broker or certified appraiser who works the Spokane market.",
  },
  "/title-and-escrow": {
    title: "Title & Escrow Services in Washington State | Real Property Planning",
    description: "Learn how title and escrow services protect buyers, sellers, and families during probate and estate real estate transactions in Washington State.",
    h1: "Title &amp; Escrow Services in Washington State",
  },
  "/vancouver-wa-probate-estate-real-estate": {
    title: "Probate & Estate Real Estate in Vancouver, WA",
    description: "Guidance for families, executors, and trustees with inherited property in Vancouver, WA. Relocation, timing, and coordinated transitions.",
    h1: "Helping Families Navigate Property Transitions in Vancouver",
  },
  "/afh-club/afh-roi-calculator": {
    title: "AFH ROI Calculator | Real Property Planning",
    description: "Estimate return on investment for an Adult Family Home purchase in Washington State — purchase price, financing, revenue, and operating expenses.",
    h1: "AFH ROI Calculator",
  },
  "/afh-club/afh-valuation-estimator": {
    title: "AFH Valuation Estimator | Real Property Planning",
    description: "Estimate the value of an operating Adult Family Home business in Washington State based on income, capacity, occupancy, and licensing status.",
    h1: "AFH Valuation Estimator",
  },
  // Oct 8, 2026 technical audit: these five routes had no entry here, so crawlers were
  // served the homepage (homepage title and canonical) at their URLs. Every <Route> in
  // App.tsx needs a prerendered page; the build now warns when one is missing.
  "/afh-club/how-to-finance-an-afh": {
    title: "How to Finance an Adult Family Home in Washington State | Residential, SBA 7(a), 504 and Commercial | AFH Club",
    description: "How buyers finance a Washington State (WA) adult family home: owner-occupied residential mortgages, SBA 7(a) business acquisition loans, SBA 504, and portfolio lending — what each requires, what the lender checks, current SBA rate ceilings, and lenders that work with AFHs.",
    h1: "How to Finance an Adult Family Home in Washington State",
    quickAnswerQ: "How do you finance an adult family home in Washington?",
    quickAnswerA: "It depends on what you are buying. A house you will live in and run yourself may qualify for an owner-occupied residential mortgage, though only a handful of lenders write them on licensed AFHs. A licensed operating business with its real estate is usually financed with an SBA 7(a) loan, which can include the business, working capital and closing costs. SBA 504 gives a lower fixed rate on the real estate only, and portfolio or commercial loans suit investors who need more flexibility at the cost of a larger down payment.",
    intro: "Residential mortgage, SBA 7(a), SBA 504, or a commercial loan — which one fits depends on one question: are you buying a house, or a business that comes with a house?",
    sections: [
      ...AFH_FINANCING_LANES.map((l) => `${l.title} — ${l.who} ${l.summary} Typical: ${l.typical.join("; ")}. Trade-offs: ${l.tradeoffs.join("; ")}.`),
      "Lenders — the page lists lenders that publish adult family home programs; each listing shows whether its program has been confirmed by phone, and published terms carry an as-of date. Real Property Planning receives no compensation from any lender.",
      "Run the numbers — the Occupancy & Financing Calculator (/afh-club/afh-financing-calculator) tests whether the home's income covers the loan at a given price and occupancy.",
    ],
  },
  [DSCR_LOANS.PATH]: {
    title: DSCR_LOANS.SEO_TITLE,
    description: DSCR_LOANS.DESCRIPTION,
    h1: DSCR_LOANS.TITLE,
    quickAnswerQ: "Can you use a DSCR loan to buy an adult family home?",
    quickAnswerA: DSCR_LOANS.SHORT_ANSWER,
    intro: "How DSCR loans work for a Washington adult family home, and why the income a lender counts matters more than the name of the loan.",
    sections: dscrPrerenderSections(),
    faq: DSCR_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: DSCR_LOANS.PUBLISHED, dateModified: DSCR_LOANS.REVIEWED },
  },
  [AFH_MGMT.PATH]: {
    title: AFH_MGMT.SEO_TITLE,
    description: AFH_MGMT.DESCRIPTION,
    h1: AFH_MGMT.TITLE,
    quickAnswerQ: "Can I hire a management company to run my adult family home in Washington?",
    quickAnswerA: AFH_MGMT.SHORT_ANSWER,
    intro: "What a management company can do for a Washington adult family home, what stays with you as the licensed owner, and the DSHS filing that has to come first.",
    sections: afhMgmtPrerenderSections(),
    faq: AFH_MGMT_FAQS.map((f) => ({ q: f.question, a: f.answer })),
    article: { datePublished: AFH_MGMT.PUBLISHED, dateModified: AFH_MGMT.REVIEWED },
  },
  "/afh-club/afh-financing-calculator": {
    title: "Adult Family Home Occupancy & Financing Calculator | Can a buyer get the loan? | AFH Club",
    description: "See whether a buyer can finance an adult family home at a given price and occupancy. Models net operating income, SBA debt service, and lender coverage (DSCR) by number of residents, with a price-sensitivity chart.",
    h1: "AFH Occupancy & Financing Calculator",
    intro: "Lender coverage by price and occupancy, for an owner-operator or an investor. Enter what each licensed bed earns, the home's expenses, the price and the loan terms; the calculator shows whether the income covers the debt payments at each level of occupancy, and the most a lender would likely finance.",
    sections: [
      "What a lender checks — the debt service coverage ratio (DSCR): net operating income divided by the annual loan payments. Lenders commonly look for at least 1.25, meaning the home earns $1.25 for every $1.00 of debt payments.",
      "How it works — income is entered per licensed bed (blank means empty), so occupancy is tested resident by resident. The property price is the subject of the test; the business (license, contracts, residents) can be financed in cash, in the same loan, or on seller terms with its own rate and term, because any business loan is paid from the same income.",
      "Results — a plain yes or no on lender approval at each occupancy, the highest price a lender would likely finance, and a chart of coverage across a range of prices. Count only beds with a resident today, confirmed from the home's records; a Medicaid contract alone is not income.",
      "Related — How to Finance an Adult Family Home in Washington State (/afh-club/how-to-finance-an-afh), DSCR Loans for Adult Family Homes (/afh-club/dscr-loans-adult-family-homes), the AFH ROI Calculator (/afh-club/afh-roi-calculator) and the AFH Valuation Estimator (/afh-club/afh-valuation-estimator).",
    ],
  },
  "/privacy": {
    title: "Privacy Policy | Real Property Planning",
    description: "How Real Property Planning handles information collected through this website, including contact forms, analytics, and third-party services.",
    h1: "Privacy Policy",
  },
  "/afh-club/bookkeeping-services": {
    title: "Bookkeeping for Adult Family Home Owners in Washington | AFH Club",
    description: "Bookkeeping for Washington adult family home owners: tracking ProviderOne and private-pay income, caregiver payroll and expenses, books for more than one home, and the records buyers and lenders ask for when an AFH is sold.",
    h1: "Bookkeeping for Adult Family Home Owners",
    intro: "An adult family home is a small business with a few large, steady numbers: resident income, caregiver wages and the cost of the house. Bookkeeping keeps those numbers current, so an owner knows where the home stands each month. This page explains what a bookkeeper does for an AFH, when the books matter most (selling the home or business, running more than one home, borrowing or refinancing), and introduces an independent bookkeeper to contact directly.",
    sections: [
      "Resident income — Medicaid payments through ProviderOne, private pay and other sources are recorded separately for each resident.",
      "Caregiver payroll and expenses — Staffing is usually the largest cost in an AFH; wages, payroll taxes, food, supplies, utilities and repairs each get their own account.",
      "Monthly reconciliation — Bank and card statements are matched against the books every month, so errors are caught while small.",
      "Reports — A monthly profit and loss statement shows whether the home makes money at its current occupancy, and gives the CPA a finished starting point at tax time.",
      "Selling an AFH — Buyers and their lenders usually ask for profit and loss statements and tax returns for recent years and compare them.",
    ],
  },
  "/afh-club/water-mold-fire-cleanup": {
    title: "Biohazard, water, mold & fire cleanup in Washington State | AFH Club",
    description: "Biohazard, water, mold and fire cleanup in a Washington adult family home: what the work involves, keeping residents safe while it is done, insurance, and fixing problems before a sale.",
    h1: "Biohazard, water, mold & fire cleanup in Washington State",
    intro: "Biohazard, water, mold and fire cleanup deals with the damage itself and with what caused it, restoring the home to a clean, sanitary and livable condition. In an adult family home the work has to be planned around the residents who live there: the work area is contained, and where residents stay is decided before work starts. It comes up after a burst pipe, sewage backup or fire, when mold or a damp crawl space is found, and before a home is sold or licensed by a new operator.",
    sections: [
      "Biohazard cleanup — Blood, bodily fluids, sewage and other material that can carry disease are removed in protective equipment, disposed of properly, and the area disinfected.",
      "Water damage and cleanup — Standing water is removed and the structure is dried, with moisture readings taken until walls, floors and framing are dry.",
      "Mold removal and remediation — The area is contained, mold is removed and treated, and the moisture that caused it is found.",
      "Sanitizing — Surfaces are cleaned and disinfected after water damage, sewage or illness.",
      "Fire damage cleanup — Soot and smoke residue are cleaned, and smoke odor is treated at its source.",
      "Moisture control — Crawl spaces, attics and basements are corrected for the dampness and poor ventilation that lead to mold and rot.",
    ],
  },
  "/legal-plans-identity-protection": {
    title: "Legal Plans & Identity Protection in Washington State | Real Property Planning",
    description: "How legal service plans cover attorney-prepared wills, will reviews, document review, and identity theft monitoring — where a plan is enough, where a Washington estate planning attorney is needed, and what to ask before enrolling.",
    h1: "Legal Plans & Identity Protection",
  },
  "/afh-club/listings": {
    // Title, description and h1 come from listingsPageMeta (shared with the live page).
    ...listingsPageMeta("all"),
    afhInventory: {},
    quickAnswerQ: "How many adult family homes (AFHs) are for sale in Washington right now?",
    quickAnswerA: "{{live}} at the moment — {{active}} active and {{pending}} pending across {{cities}} Washington cities, plus {{sold}} closed sales with prices. AFH Club maintains an independently researched directory of publicly marketed adult family home properties, businesses, and leases throughout Washington State, gathered from NWMLS, RMLS, BizBuySell, and direct-from-owner sources and regularly checked for status changes. It is organized in three groups: properties for sale (the real estate, whether licensed, formerly licensed, WABO-ready, or marketed for AFH use), operating AFH businesses for sale (the license history, residents, and contracts, sold with or without the building), and homes for lease to operators. Each listing shows its licensing status, whether the business conveys, the listing broker, and its source — NWMLS, RMLS, BizBuySell, or direct from the seller.",
    intro: "The DSHS license never transfers with a sale. Whatever is bought — house, business, or lease — the new operator qualifies for a license of their own through the Change of Ownership process. That is why each listing here carries a licensing-status label: an operating home with residents, a formerly licensed home, and a house that has merely passed the WABO checklist are three different purchases.",
    sections: [
      "Properties for sale — Houses that are operating adult family homes, formerly licensed, built to the WABO checklist, or marketed for AFH use. Price, bedrooms, square footage, licensing status, and whether the business is included.",
      "Businesses for sale — The operation, not the house: an established adult family home with residents in place, sold to a buyer who will relicense. Usually paired with a lease or a separate real estate listing.",
      "For lease — Licensed and AFH-ready houses available to rent to an operator. A way to start without buying, or for an owner to keep the real estate while someone else runs the home.",
    ],
  },
  "/afh-club/listings/properties": {
    ...listingsPageMeta("realEstate"),
    afhInventory: { type: "realEstate" },
    intro: "The real estate: houses that are operating adult family homes, formerly licensed, built to the WABO checklist, or marketed for AFH use across Western Washington and beyond. Every listing shows its licensing status and whether the operating business conveys with the sale. Buyers relicense through DSHS regardless.",
  },
  "/afh-club/listings/businesses": {
    ...listingsPageMeta("business"),
    afhInventory: { type: "business" },
    intro: "The operation, not the house: an established adult family home business with residents in place, sold to a buyer who will qualify for their own DSHS license. Some include the real estate; most are paired with a lease or a separate property listing. Operating homes sold together with their real estate appear under Properties for sale.",
  },
  "/afh-club/listings/for-lease": {
    ...listingsPageMeta("lease"),
    afhInventory: { type: "lease" },
    intro: "Houses available to lease for adult family home operation. Leasing lets an operator open without buying, and lets an owner keep the real estate while someone else runs the home. The lessee still holds their own DSHS license.",
  },

  "/afh-club/sold": {
    title: "Adult Family Home Sales in WA — Sold Prices & Comps | AFH Club",
    description: "Closed adult family home sales across Washington State (WA) with sold price, sold price per bedroom, size, licensing status at sale, and whether the business conveyed. NWMLS records reviewed by David Stein, certified residential appraiser.",
    h1: "Adult Family Home Sales in Washington State",
    afhInventory: { sold: true },
    quickAnswerQ: "What do adult family homes sell for in Washington?",
    quickAnswerA: "This page lists closed adult family home sales in Washington State from NWMLS records, each reviewed to confirm the home was licensed, formerly licensed, or WABO-approved rather than merely marketed as an AFH opportunity. Every sale shows the sold price, last list price, sold price per bedroom, size, licensing status at the time of sale, and whether the operating business conveyed. Summary medians are calculated from the sales shown.",
    intro: "Adult family homes trade differently from ordinary houses. A licensed, occupied home carries an income stream, code-required safety features, and often widened doors, roll-in showers and a caregiver suite, and buyers pay for that whether or not the business is included in the deed. A formerly licensed home or a WABO-approved house that was never licensed is a different purchase, which is why each sale below is labelled by its status at closing. David Stein, a Washington State certified residential appraiser (Stein Appraisal), reviewed each record against the listing remarks and the DSHS licensing locator.",
    faq: [
      { q: "Where do these sales come from?", a: "Closed-sale records from the Northwest Multiple Listing Service, filtered for adult family home references and then reviewed one by one. Sales that only described a house as a possible adult family home were removed." },
      { q: "Does the sold price include the business?", a: "Only when the record says so. Many AFH sales close the real estate and the operating business as two transactions; where the business price was disclosed it is noted on the sale, and the sold price shown is the real estate closing price." },
      { q: "Why show price per bedroom?", a: "Buyers and lenders value adult family homes largely on resident capacity. Price per bedroom is a rough proxy for that; the licensed capacity, where known, appears on each listing's page." },
      { q: "Can David Stein appraise my adult family home?", a: "Yes. David Stein is a Washington State certified residential appraiser (Stein Appraisal, license #1702080) and a licensed real estate broker (eXp Realty). Contact him directly for appraisal or brokerage work." },
    ],
  },

  // ===== AFH city-specific for-sale pages (LLM/AI-search AEO pages) =====
  "/afh-club/for-sale/seattle-wa": {
    title: "Adult Family Homes for Sale in Seattle, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Seattle, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Seattle, WA",
    afhInventory: { city: "Seattle" },
    quickAnswerQ: "What Adult Family Homes are for sale in Seattle, WA?",
    quickAnswerA: "Seattle's Adult Family Home inventory turns over regularly across neighborhoods from West Seattle to Northgate. Current listings — with photos, pricing, and licensing status — are available on this page and update as new properties come to market.",
    intro: "Seattle's Adult Family Home market sits at the intersection of the city's aging population and its persistently tight housing supply, which together keep demand for licensed AFH care steady across nearly every neighborhood. Every AFH sale in Seattle runs on two parallel tracks: the real estate transaction itself, and the DSHS licensing process that determines who can legally operate the home.",
  },
  "/afh-club/for-sale/kirkland-wa": {
    title: "Adult Family Homes for Sale in Kirkland, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Kirkland, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both on the Eastside. Current listings and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Kirkland, WA",
    afhInventory: { city: "Kirkland" },
    quickAnswerQ: "What Adult Family Homes are for sale in Kirkland, WA?",
    quickAnswerA: "Kirkland's Adult Family Home listings update as inventory changes — availability here tends to be limited given the Eastside's high land values, so available properties don't stay listed long. Current listings are shown on this page.",
    intro: "Kirkland sits at a distinctive point in the Eastside AFH market — strong household incomes, an aging homeowner base, and land values that make new construction of care facilities financially difficult all combine to keep demand for existing licensed homes high.",
  },
  "/afh-club/for-sale/renton-wa": {
    title: "Adult Family Homes for Sale in Renton, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Renton, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both in South King County. Current listings and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Renton, WA",
    afhInventory: { city: "Renton" },
    quickAnswerQ: "What Adult Family Homes are for sale in Renton, WA?",
    quickAnswerA: "Renton's current AFH listings are shown on this page. As a South King County hub with a diverse mix of housing stock, Renton tends to offer more accessible entry points into AFH ownership than areas closer to Seattle or the Eastside.",
    intro: "Renton occupies a practical middle ground in the King County AFH market — close enough to Seattle and the Eastside to draw on the same employment base and senior population, while offering more approachable pricing than either.",
  },
  "/afh-club/for-sale/lynnwood-wa": {
    title: "Adult Family Homes for Sale in Lynnwood, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Lynnwood, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Lynnwood, WA",
    afhInventory: { city: "Lynnwood" },
    quickAnswerQ: "What Adult Family Homes are for sale in Lynnwood, WA?",
    quickAnswerA: "Lynnwood consistently has some of the strongest AFH listing activity in Snohomish County, and current listings are shown on this page. As a hub along the I-5 corridor with strong transit access, it draws steady interest from both buyers and operators.",
    intro: "Lynnwood is one of the more active Adult Family Home markets in Snohomish County — its central location along the I-5 corridor, established residential neighborhoods, and proximity to major medical facilities all make it a natural fit for licensed care.",
  },
  "/afh-club/for-sale/edmonds-wa": {
    title: "Adult Family Homes for Sale in Edmonds, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Edmonds, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Edmonds, WA",
    afhInventory: { city: "Edmonds" },
    quickAnswerQ: "What Adult Family Homes are for sale in Edmonds, WA?",
    quickAnswerA: "Edmonds has consistently strong AFH inventory, and current listings are shown on this page. As a well-established Puget Sound community with an older housing stock and a large senior population, Edmonds has long been one of Snohomish County's most active AFH markets.",
    intro: "Edmonds has one of the deepest, most established Adult Family Home markets in Snohomish County. Its housing stock skews older and larger than much of the surrounding area, its senior population is significant, and its proximity to Swedish Edmonds hospital makes it an attractive location for licensed care.",
  },
  "/afh-club/for-sale/puyallup-wa": {
    title: "Adult Family Homes for Sale in Puyallup, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Puyallup, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both in Pierce County. Current listings and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Puyallup, WA",
    afhInventory: { city: "Puyallup" },
    quickAnswerQ: "What Adult Family Homes are for sale in Puyallup, WA?",
    quickAnswerA: "Current Puyallup-area AFH listings are shown on this page. As one of Pierce County's fastest-growing communities, Puyallup has seen steady growth in AFH activity alongside its broader residential expansion.",
    intro: "Puyallup has grown into one of Pierce County's more active residential markets, and its Adult Family Home inventory has grown alongside it — offering a genuinely more accessible entry point into AFH ownership for buyers priced out of King County or the Eastside.",
  },
  "/afh-club/for-sale/marysville-wa": {
    title: "Adult Family Homes for Sale in Marysville, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Marysville, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Marysville, WA",
    afhInventory: { city: "Marysville" },
    quickAnswerQ: "What Adult Family Homes are for sale in Marysville, WA?",
    quickAnswerA: "Marysville has some of the strongest AFH listing activity in Snohomish County, and current listings are shown on this page. As one of the county's fastest-growing cities, Marysville has seen steady expansion in both its residential base and its AFH inventory.",
    intro: "Marysville has grown into one of Snohomish County's most active Adult Family Home markets, driven by the same rapid residential expansion that's reshaped the city over the past two decades.",
  },
  "/afh-club/for-sale/auburn-wa": {
    title: "Adult Family Homes for Sale in Auburn, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Auburn, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Auburn, WA",
    afhInventory: { city: "Auburn" },
    quickAnswerQ: "What Adult Family Homes are for sale in Auburn, WA?",
    quickAnswerA: "Auburn has consistently active AFH listing activity, and current listings are shown on this page. Sitting at the boundary of King and Pierce counties, Auburn draws AFH buyers and operators looking for a central South Sound location.",
    intro: "Auburn's position at the boundary of King and Pierce counties has long made it a practical hub for South Sound real estate, and its Adult Family Home market reflects that same central location.",
  },
  "/afh-club/for-sale/everett-wa": {
    title: "Adult Family Homes for Sale in Everett, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Everett, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Everett, WA",
    afhInventory: { city: "Everett" },
    quickAnswerQ: "What Adult Family Homes are for sale in Everett, WA?",
    quickAnswerA: "Everett's current AFH listings are shown on this page. As the largest city and county seat of Snohomish County, Everett anchors much of the region's senior care infrastructure, including Providence Regional Medical Center Everett.",
    intro: "As the county seat and largest city in Snohomish County, Everett anchors a substantial share of the region's senior care infrastructure — anchored by Providence Regional Medical Center Everett and a dense network of referral sources.",
  },
  "/afh-club/for-sale/bellevue-wa": {
    title: "Adult Family Homes for Sale in Bellevue, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Bellevue, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both on the Eastside. Current listings and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Bellevue, WA",
    afhInventory: { city: "Bellevue" },
    quickAnswerQ: "What Adult Family Homes are for sale in Bellevue, WA?",
    quickAnswerA: "Bellevue's current AFH listings are shown on this page. As one of the Eastside's most established cities, Bellevue has a mature, high-value AFH market shaped by some of the highest household incomes in the state.",
    intro: "Bellevue sits at the center of the Eastside's high-value real estate market — a combination of tech-sector wealth, top-rated schools, and central location that keeps demand for existing licensed AFHs consistently strong.",
  },
  "/afh-club/for-sale/lakewood-wa": {
    title: "Adult Family Homes for Sale in Lakewood, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Lakewood, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both in Pierce County. Current listings and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Lakewood, WA",
    afhInventory: { city: "Lakewood" },
    quickAnswerQ: "What Adult Family Homes are for sale in Lakewood, WA?",
    quickAnswerA: "Lakewood's current AFH listings are shown on this page. As one of Pierce County's larger cities, Lakewood offers a genuinely varied AFH market shaped by its mix of established neighborhoods and proximity to Joint Base Lewis-McChord.",
    intro: "Lakewood is one of Pierce County's larger, more established cities, with a housing stock shaped by decades of steady growth and proximity to Joint Base Lewis-McChord.",
  },
  "/afh-club/for-sale/bonney-lake-wa": {
    title: "Adult Family Homes for Sale in Bonney Lake, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Bonney Lake, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both in Pierce County. Current listings and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Bonney Lake, WA",
    afhInventory: { city: "Bonney Lake" },
    quickAnswerQ: "What Adult Family Homes are for sale in Bonney Lake, WA?",
    quickAnswerA: "Current Bonney Lake AFH listings are shown on this page. As one of Pierce County's fastest-growing communities on the plateau east of Tacoma, Bonney Lake has seen its AFH inventory grow alongside its broader residential expansion.",
    intro: "Bonney Lake has grown quickly on the plateau east of Tacoma, and its Adult Family Home inventory has grown alongside it — favoring newer, single-level construction that converts well to AFH use.",
  },
  "/afh-club/for-sale/mukilteo-wa": {
    title: "Adult Family Homes for Sale in Mukilteo, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Mukilteo, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Mukilteo, WA",
    afhInventory: { city: "Mukilteo" },
    quickAnswerQ: "What Adult Family Homes are for sale in Mukilteo, WA?",
    quickAnswerA: "Mukilteo's current AFH listings are shown on this page. As a smaller, waterfront Snohomish County community with strong ties to Boeing's Everett facility, Mukilteo has a compact but genuine AFH market.",
    intro: "Mukilteo is a smaller, waterfront Snohomish County community shaped by its ferry terminal, Boeing's nearby Everett facility, and a genuine sense of small-town character.",
  },
  "/afh-club/for-sale/tacoma-wa": {
    title: "Adult Family Homes for Sale in Tacoma, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Tacoma, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, recent sales, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Tacoma, WA",
    afhInventory: { city: "Tacoma" },
    quickAnswerQ: "What Adult Family Homes are for sale in Tacoma, WA?",
    quickAnswerA: "Tacoma has the deepest Adult Family Home inventory in Pierce County, and current listings are shown on this page. A large stock of single-level mid-century homes, a big senior population, and proximity to the Tacoma hospitals make it one of the most active AFH markets in Washington.",
    intro: "Tacoma is where much of Pierce County's adult family home activity happens. The city's older neighborhoods are full of one-story ramblers with the room counts operators look for, prices sit well below King County, and the hospitals, home-health agencies, and Medicaid case-management infrastructure that AFH operators depend on are all close.",
    faq: [
      { q: "What Adult Family Homes are for sale in Tacoma, WA?", a: "Tacoma has the deepest Adult Family Home inventory in Pierce County, and current listings are shown on this page. A large stock of single-level mid-century homes, a big senior population, and proximity to the Tacoma hospitals make it one of the most active AFH markets in Washington." },
      { q: "How much does an Adult Family Home cost in Tacoma?", a: "Tacoma AFH real estate typically trades well below King County. Recent closed sales on this page show what licensed, formerly licensed, and WABO-ready homes actually sold for; the business, where it conveys, is usually priced separately." },
      { q: "Which Tacoma neighborhoods have the most adult family homes?", a: "North Tacoma, West Tacoma, Browns Point, and the Parkland and South Tacoma areas all carry meaningful AFH activity. Single-level homes with four or more bedrooms and level entries are the common thread." },
      { q: "Is Tacoma a good place to open an adult family home?", a: "Demand is strong and the supporting infrastructure is in place, but the market is competitive and the city has many established operators. Buying an existing licensed home through Change of Ownership is often faster than converting a house from scratch." },
      { q: "How do I get notified about new AFH listings in Tacoma?", a: "Use the alert form on this page, or contact David Stein directly. He tracks Tacoma and the wider Pierce County AFH market and can notify you when a matching property lists." },
    ],
  },
  "/afh-club/for-sale/kent-wa": {
    title: "Adult Family Homes for Sale in Kent, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Kent, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, recent sales, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Kent, WA",
    afhInventory: { city: "Kent" },
    quickAnswerQ: "What Adult Family Homes are for sale in Kent, WA?",
    quickAnswerA: "Kent has steady Adult Family Home listing activity across its West Hill and East Hill neighborhoods, and current listings are shown on this page. Its position between Seattle and Tacoma, with a large stock of affordable single-level homes, keeps it popular with owner-operators.",
    intro: "Kent sits in the middle of the South King County corridor that produces a large share of the region's adult family home sales. West Hill and East Hill both carry established AFH neighborhoods, the housing stock skews toward the ramblers operators prefer, and prices remain below Seattle and the Eastside.",
    faq: [
      { q: "What Adult Family Homes are for sale in Kent, WA?", a: "Kent has steady Adult Family Home listing activity across its West Hill and East Hill neighborhoods, and current listings are shown on this page." },
      { q: "How much does an Adult Family Home cost in Kent?", a: "Kent AFH real estate usually prices between Tacoma and the Eastside. The closed sales on this page show recent results, and business prices, where disclosed, are noted on each sale." },
      { q: "Are Kent AFH sales usually real estate only, or real estate plus business?", a: "Both are common, and many Kent sales close as two transactions on the same day. The classification label on each listing says whether the operating business conveys, is listed separately, or is not included." },
      { q: "Is Kent a good market for a first adult family home?", a: "Kent is one of the more accessible South King County markets for a first-time operator: prices are moderate, the licensing infrastructure is nearby, and there is a deep pool of experienced caregivers in the area." },
      { q: "How do I get notified about new AFH listings in Kent?", a: "Use the alert form on this page, or contact David Stein directly. He tracks Kent and the South King County AFH market and can notify you when a matching property lists." },
    ],
  },
  "/afh-club/for-sale/federal-way-wa": {
    title: "Adult Family Homes for Sale in Federal Way, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Federal Way, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, recent sales, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Federal Way, WA",
    afhInventory: { city: "Federal Way" },
    quickAnswerQ: "What Adult Family Homes are for sale in Federal Way, WA?",
    quickAnswerA: "Federal Way is one of the most active Adult Family Home markets in South King County, and current listings are shown on this page. Large 1960s and 1970s ramblers, a big senior population, and easy freeway access keep both buyers and operators interested.",
    intro: "Federal Way has quietly become one of the busiest adult family home markets south of Seattle. The city's Dash Point, Twin Lakes, and Steel Lake neighborhoods are full of the single-level homes that convert well, and the closed sales on this page show homes moving from formerly licensed to relicensed within a year.",
    faq: [
      { q: "What Adult Family Homes are for sale in Federal Way, WA?", a: "Federal Way is one of the most active Adult Family Home markets in South King County, and current listings are shown on this page." },
      { q: "How much does an Adult Family Home cost in Federal Way?", a: "Recent Federal Way sales on this page ranged widely depending on whether the home was operating, formerly licensed, or WABO-ready. Sold price per bedroom is shown for each closed sale." },
      { q: "Which Federal Way neighborhoods have adult family homes?", a: "Dash Point, Twin Lakes, Steel Lake, and the Redondo border with Des Moines all have established AFH activity." },
      { q: "Can a formerly licensed Federal Way home be relicensed quickly?", a: "Often, if the inspected floor plan is unchanged and later work was permitted. One Federal Way home on this page went from formerly licensed to relicensed under a new provider within months of closing." },
      { q: "How do I get notified about new AFH listings in Federal Way?", a: "Use the alert form on this page, or contact David Stein directly. He tracks Federal Way and the South King County AFH market and can notify you when a matching property lists." },
    ],
  },
  "/afh-club/for-sale/kennewick-wa": {
    title: "Adult Family Homes for Sale in Kennewick, WA ({{live}} on market) | AFH Club",
    description: "{{live}} adult family homes for sale in Kennewick, WA ({{active}} active, {{pending}} pending) and {{sold}} closed sales with prices — licensed businesses, properties, or both. Current listings, recent sales, pricing guidance, and answers to common AFH buying questions.",
    h1: "Adult Family Homes For Sale in Kennewick, WA",
    afhInventory: { city: "Kennewick" },
    quickAnswerQ: "What Adult Family Homes are for sale in Kennewick, WA?",
    quickAnswerA: "Kennewick and the Tri-Cities have a growing Adult Family Home market with high occupancy and less competition than Puget Sound, and any current listings are shown on this page. Recent closed sales include a licensed home that had operated under the same family since 2008.",
    intro: "Kennewick, with Pasco and Richland, forms a Tri-Cities adult family home market that behaves differently from Western Washington. Occupancy runs high, the retiree population is growing, and there are far fewer homes on the market at any given time, so a licensed home that lists tends to draw regional attention quickly.",
    faq: [
      { q: "What Adult Family Homes are for sale in Kennewick, WA?", a: "Kennewick and the Tri-Cities have a growing Adult Family Home market with high occupancy and less competition than Puget Sound. Any current listings are shown on this page, and recent closed sales appear below them." },
      { q: "How much does an Adult Family Home cost in Kennewick?", a: "The most recent Kennewick sale on this page was a licensed home operating since 2008 that sold in the high $800,000s for the real estate, with the business offered separately. Tri-Cities AFH prices generally sit below Puget Sound for comparable homes." },
      { q: "Is the Tri-Cities a good market for an adult family home?", a: "Operators report high occupancy and strong demand from a growing retiree population, with less competition than the Seattle-Tacoma corridor. The trade-off is thin inventory: opportunities to buy an operating home are infrequent." },
      { q: "Do you cover Pasco and Richland as well?", a: "Yes. Tri-Cities listings and sales are grouped here until Pasco and Richland have enough activity for their own pages." },
      { q: "How do I get notified about new AFH listings in Kennewick?", a: "Use the alert form on this page, or contact David Stein directly. He tracks the Tri-Cities AFH market and can notify you when a matching property lists." },
    ],
  },
  "/afh-club/selling-your-business-at-retirement": {
    title: "Selling Your Adult Family Home Business at Retirement | Real Property Planning",
    description: "Planning to retire from operating your Adult Family Home? Learn how to sell the business and building together, navigate the DSHS Change of Ownership process, and value your AFH accurately.",
    h1: "Selling Your AFH Business at Retirement",
    quickAnswerQ: "I'm planning to retire from running my AFH — should I sell the business and the building together, or separately?",
    quickAnswerA: "Many retiring owners sell both together, because the buyer can step into an operating home with residents and staff. The license never transfers; the buyer needs a new one. A single transaction is usually simpler, though separating them can make sense in specific situations, such as keeping the real estate as an investment.",
    intro: "Running an Adult Family Home for years — sometimes decades — builds something genuinely difficult to walk away from: relationships with residents and families, a trained staff who trust your leadership, and a business with real value beyond the four walls it sits in. Selling an AFH at retirement runs on two tracks that have to work together: the real estate transaction, and the DSHS Change of Ownership process. Washington AFH licenses are not transferable — the buyer must qualify for a new license of their own.",
    sections: [
      "Your options — Selling everything together is not the only exit: sell the business and lease the house to the buyer, lease the house to another licensed operator, keep both with a resident manager while you stay the licensee, or hand over gradually. Any new owner of the business applies for its own license through a change of ownership, after 60 days' written notice to DSHS and every resident (WAC 388-76-10106).",
      "Business and building together — Why many retiring owners sell both as a single transaction, and what buyers are paying for in each piece: the house at its residential value, and the operation for its occupancy, staff, inspection record, and referral relationships. Specialty contracts and the Medicaid contract do not transfer.",
      "The license does not transfer — The buyer must complete training, certification, background checks, and a full DSHS application. Your timeline depends on theirs; a buyer who starts qualifying during the contract period closes faster.",
      "Why it takes longer — AFH sales run longer than a typical home sale: DSHS will not estimate how long a change-of-ownership license takes, and the seller must give DSHS and residents 60 days' written notice (WAC 388-76-10106). Plan retirement around the CHOW, not the closing date on the purchase agreement.",
      "If the provider dies or can no longer run the home — The license does not pass to the family or estate. Every home must keep a written succession plan (WAC 388-76-10201), and DSHS handles each case individually, depending on the home's advance planning and business structure. In an emergency that forces a change of ownership, a person who qualifies to be a provider can apply for a provisional license to keep the home operating. Residents who must move get 30 days' notice unless staying would endanger them (WAC 388-76-10615 to 10617). A change of ownership keeps the building rules the home was first licensed under; a home that closes and reopens must meet current rules. Source: DSHS Residential Care Services licensing staff, October 2026.",
      "Valuing the business — An operating home can sell for more than the same house as a residence; a residential appraisal values only the real estate. Independent appraisal of the real estate and separate valuation of the business keep the two from being confused.",
    ],
    faq: routeFaqForMeta("/afh-club/selling-your-business-at-retirement"),
    article: { datePublished: "2026-07-22", dateModified: "2026-10-05" },
  },

  // ===== Final coverage gap-fill (6 routes missed by the bulk pass) =====
  "/estate-probate-inherited-property/probate-and-legal-authority": {
    title: "Understanding Probate & Legal Authority | Real Property Planning",
    description: "What is probate, and do you need it? Who has legal authority to make decisions about the estate? Plain-language answers for Washington State families.",
    h1: "Probate and Who's in Charge",
    intro: "Probate is the court process that puts someone in charge of the estate. In Washington, a house in the person's name alone usually needs it. Unless the house is in a trust or passes another way, such as to a spouse under a community property agreement, no one can sell it until the court appoints that person. Being named in the will isn't enough.",
  },
  "/executor-responsibilities-first-steps/when-you-need-extra-help": {
    title: "When Executors Need Extra Help | Real Property Planning",
    description: "Guidance for executors who feel overwhelmed managing an estate — when and how to bring in professional support throughout Washington State.",
    h1: "When You Need Extra Help",
  },
  "/executor-responsibilities-first-steps/working-with-professionals": {
    title: "Executors Working With Professionals | Real Property Planning",
    description: "How executors coordinate with attorneys, CPAs, appraisers, and other professionals during estate administration in Washington State.",
    h1: "Working With Professionals",
  },
  "/guides/repairs-before-selling-probate-home-washington": {
    quickAnswerQ: SHORT_ANSWERS["/guides/repairs-before-selling-probate-home-washington"].q,
    quickAnswerA: SHORT_ANSWERS["/guides/repairs-before-selling-probate-home-washington"].a,
    title: "What Repairs Should Be Made Before Selling a Probate Home in WA? | Real Property Planning",
    description: "Real Property Planning explains which repairs are worth making before selling an estate property in Washington State (WA) — and which ones to skip.",
    h1: "What Repairs Should Be Made Before Selling a Probate Home?",
  },
  "/guides/who-has-authority-sell-probate-property-washington": {
    title: "Who Has Authority to Sell Probate Property in Washington State? | Real Property Planning",
    description: "Real Property Planning explains who has legal authority to sell estate property in Washington State — including personal representatives, trustees, and what Letters Testamentary mean for your sale. (206) 900-3015.",
    h1: "Who Has Authority to Sell Probate Property?",
  },
};

/* Live-count tokens. A route with afhInventory may write {{live}}, {{active}},
   {{pending}}, {{cities}} or {{sold}} in its title, description, h1 or quick
   answer; they are filled from src/data/afhListings.ts at build time, so the
   count a searcher sees in the snippet is the count on the page. Search
   Console (Sept 2026) showed the for-sale phrases sitting at positions 8–13
   with 0–2% click-through; a snippet that leads with the number is what the
   competing results do. */
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
for (const meta of Object.values(ROUTE_METADATA)) {
  if (!meta.afhInventory) continue;
  const c = inventoryCounts(meta.afhInventory);
  const fill = (t?: string) =>
    t
      ?.replace(/\{\{live\}\}/g, String(c.live))
      .replace(/\{\{active\}\}/g, String(c.active))
      .replace(/\{\{pending\}\}/g, String(c.pending))
      .replace(/\{\{cities\}\}/g, String(c.cities))
      .replace(/\{\{sold\}\}/g, String(c.sold));
  const cityMatch = meta.description.match(/^\{\{live\}\} adult family homes for sale in ([^(]+?) \(\{\{active\}\} active, \{\{pending\}\} pending\) and \{\{sold\}\} closed sales with prices — (.*)$/s);
  if (cityMatch) {
    // City pages: small numbers, so the sentence is built to read correctly
    // at 0, 1 or many, and never says "0 adult family homes for sale".
    const [, city, tail] = cityMatch;
    const lead = c.live > 0
      ? `${plural(c.live, "adult family home", "adult family homes")} for sale in ${city} right now (${c.active} active, ${c.pending} pending)`
      : `Adult family homes in ${city} — no active listings at the moment`;
    const soldPart = c.sold > 0 ? `, ${plural(c.sold, "closed sale", "closed sales")} with prices` : "";
    meta.description = `${lead}${soldPart} — ${tail}`;
    meta.title = meta.title.replace(/ \(\{\{live\}\} on market\)/, c.live > 0 ? ` (${c.live} on market)` : "");
    continue;
  }
  if (c.live === 0) meta.title = meta.title.replace(/^\{\{live\}\} /, "");
  meta.title = fill(meta.title)!;
  meta.description = fill(meta.description)!;
  if (meta.h1) meta.h1 = fill(meta.h1);
  if (meta.quickAnswerA) meta.quickAnswerA = fill(meta.quickAnswerA);
}

const DEFAULT_SHELL_META: RouteMeta = ROUTE_METADATA["/"] || {
  title: "Real Property Planning | Washington State Real Estate Guidance",
  description:
    "Real Property Planning helps seniors, families, executors, trustees, attorneys, and fiduciaries navigate probate real estate, inherited homes, senior transitions, and housing change across Washington State.",
};

const replaceTag = (html: string, regex: RegExp, replacement: string) =>
  regex.test(html) ? html.replace(regex, replacement) : html;

const escHtml = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const jsonLdTag = (obj: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

/* Static-page navigation (Sept 29, 2026). The prerendered #ssg-content is what
   crawlers read and what a visitor sees if the app's scripts fail to load (for
   example a browser holding an old copy right after a publish). It used to have
   no links at all, leaving that visitor stranded. Now it carries a small site
   header, a "you are here" trail and a back link. React replaces all of it once
   the app loads. */
const SSG_PARENTS: Array<[string, string, string]> = [
  ["/afh-club/", "/afh-club", "AFH Club"],
  ["/articles/", "/articles", "Featured Articles"],
  ["/guides/", "/guides-and-resources", "Guides & Articles"],
  ["/estate-probate-inherited-property/", "/estate-probate-inherited-property", "Estate, Probate & Inherited Property"],
  ["/executor-responsibilities-first-steps/", "/executor-responsibilities-first-steps", "Executor's First Steps"],
  ["/senior-living/", "/senior-transitions", "Senior Transitions"],
];
const ssgParentOf = (route: string): [string, string] => {
  const hit = SSG_PARENTS.find(([prefix, href]) => route.startsWith(prefix) && route !== href);
  return hit ? [hit[1], hit[2]] : ["/", "Home"];
};
const SSG_LINK = "color:#1B3A6B;text-decoration:underline;text-underline-offset:3px";
const ssgNav = (route: string) => {
  if (route === "/") return "";
  const [parentHref, parentLabel] = ssgParentOf(route);
  const top = [
    ["/", "Home"],
    ["/probate-estate-sales", "Estate & Probate"],
    ["/senior-transitions", "Senior Transitions"],
    ["/afh-club", "AFH Club"],
    ["/guides-and-resources", "Guides & Tools"],
    ["/contact", "Contact"],
  ]
    .map(([h, l]) => `<a href="${h}" style="${SSG_LINK};margin-right:14px;white-space:nowrap">${l}</a>`)
    .join("");
  const trail =
    parentHref === "/"
      ? `<a href="/" style="${SSG_LINK}">Home</a>`
      : `<a href="/" style="${SSG_LINK}">Home</a> › <a href="${parentHref}" style="${SSG_LINK}">${escHtml(parentLabel)}</a>`;
  return (
    `<div style="border-bottom:1px solid #e5e1da;padding:0 0 14px;margin:0 0 20px">` +
    `<a href="/" style="display:inline-block;font-weight:700;font-size:1.15rem;color:#1B3A6B;text-decoration:none;margin-bottom:8px">Real Property Planning</a>` +
    `<div role="navigation" aria-label="Site" style="font-size:0.95rem;line-height:2">${top}</div></div>` +
    `<p style="font-size:0.9rem;color:#555;margin:0 0 12px">${trail}</p>`
  );
};
/* AFH Club quick links (owner, Oct 1, 2026): the same seven as
   src/components/AFHClubQuickLinks.tsx, on every AFH Club page's static HTML,
   including the ~4,500 directory pages written below. */
const ssgAfhQuickLinks = () =>
  `<p style="margin:0 0 16px;line-height:2"><strong>AFH Club:</strong> ` +
  AFH_QUICK_LINKS.map((l) => `<a href="${l.href}" style="${SSG_LINK};margin-right:12px;white-space:nowrap">${escHtml(l.label)}</a>`).join("") +
  `<a href="/afh-club/newsletter" style="${SSG_LINK};margin-right:12px;white-space:nowrap">Newsletter</a>` +
  `</p>`;
const ssgBack = (route: string) => {
  if (route === "/") return "";
  const [parentHref, parentLabel] = ssgParentOf(route);
  return `<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #e5e1da"><a href="${parentHref}" style="${SSG_LINK};font-weight:600">‹ Back to ${escHtml(parentLabel)}</a></p>`;
};

const buildSsgContent = (meta: RouteMeta, route = "/") => {
  const { h1, intro, sections, cities, quickAnswerQ, quickAnswerA, faq, article, afhInventory } = meta;
  const inventory = afhInventory ? renderAfhInventory(afhInventory, route, h1 ?? meta.title, meta.description) : null;

  if (!h1 && !intro) return "";

  const ssgParts: string[] = [];
  ssgParts.push(`<div id="ssg-content" style="font-family:system-ui,sans-serif;max-width:800px;margin:0 auto;padding:40px 20px">`);
  ssgParts.push(ssgNav(route));
  if (isAFHClubPath(route)) ssgParts.push(ssgAfhQuickLinks());
  if (PROBATE_START_HERE_ROUTES.includes(route)) {
    const T = PROBATE_START_HERE;
    const l = (h: string, t: string) => `<a href="${h}" style="${SSG_LINK}">${escHtml(t)}</a>`;
    ssgParts.push(
      `<p style="background:#eef3f7;padding:10px 14px;margin:0 0 18px">` +
        `<strong>${escHtml(T.lead)}</strong> Start with the ${l(T.guide.href, T.guide.label)}, or look up terms like ` +
        `${l(T.terms[0].href, T.terms[0].label)} and ${l(T.terms[1].href, T.terms[1].label)} in the ${l(T.glossary.href, T.glossary.label)}.</p>`
    );
  }

  if (h1) ssgParts.push(`<h1 style="font-size:2rem;line-height:1.2;margin-bottom:16px">${h1}</h1>`);

  if (quickAnswerQ && quickAnswerA) {
    ssgParts.push(`<div style="margin-bottom:24px;padding:20px;border:1px solid #e5e5e5;border-radius:12px;background:#fafafa">`);
    ssgParts.push(`<p style="font-size:0.75rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#a8892f;margin:0 0 8px 0">Quick Answer</p>`);
    ssgParts.push(`<h2 style="font-size:1.25rem;line-height:1.3;margin:0 0 8px 0">${quickAnswerQ}</h2>`);
    ssgParts.push(`<p style="font-size:1.05rem;line-height:1.7;color:#444;margin:0">${quickAnswerA}</p>`);
    ssgParts.push(`</div>`);
  }

  if (inventory) ssgParts.push(inventory.html);

  if (intro) ssgParts.push(`<p style="font-size:1.1rem;line-height:1.7;color:#444">${intro}</p>`);

  /* Founder's "Why I built this" note on each calculator (Oct 16, 2026), text from src/data/calculatorNotes.ts. */
  const whyNote = calculatorNoteForRoute(route);
  if (whyNote) {
    ssgParts.push(
      `<section aria-label="${escHtml(WHY_HEADING)}" style="margin:20px 0;padding:18px 20px;border:1px solid #e5e1da;border-left:5px solid #1B3A6B;border-radius:12px;background:#fff">` +
        `<h2 style="font-size:1.15rem;margin:0 0 6px">${escHtml(WHY_HEADING)}</h2>` +
        `<p style="font-size:1.05rem;line-height:1.7;color:#333;margin:0 0 8px">${escHtml(whyNote)}</p>` +
        `<p style="margin:0;font-weight:600;color:#3f3a35">— ${escHtml(FOUNDER_SIGNATURE)}</p></section>`
    );
  }

  if (meta.guideLibrary) ssgParts.push(guideLibraryHtml(escHtml));

  if (sections) {
    sections.forEach((s) => {
      const [heading, ...rest] = s.split(" — ");
      ssgParts.push(`<h2 style="font-size:1.3rem;margin-top:24px;margin-bottom:8px">${heading}</h2>`);
      if (rest.length) ssgParts.push(`<p style="color:#555;line-height:1.6">${rest.join(" — ")}</p>`);
    });
  }

  if (faq && faq.length) {
    ssgParts.push(`<h2 style="font-size:1.3rem;margin-top:24px;margin-bottom:8px">Common questions</h2>`);
    faq.forEach(({ q, a, path: more }) => {
      ssgParts.push(`<h3 style="font-size:1.1rem;margin:16px 0 6px">${escHtml(q)}</h3>`);
      ssgParts.push(`<p style="color:#555;line-height:1.6;margin:0">${escHtml(a)}</p>`);
      if (more) {
        const t = ROUTE_METADATA[more.split("#")[0]];
        const label = t ? (t.h1 || t.title.replace(/\s*\|.*$/, "")) : "Read more";
        ssgParts.push(`<p style="margin:4px 0 0"><a href="${escHtml(more)}" style="color:#1a365d">${escHtml(label)}</a></p>`);
      }
    });
  }

  if (article) {
    ssgParts.push(
      `<p style="margin-top:24px;color:#555;line-height:1.6"><strong>About the author:</strong> David Stein is a Washington State licensed real estate broker (eXp Realty, license #133972) and a Washington State certified residential appraiser (Stein Appraisal, license #1702080). <a href="/about" style="color:#1a365d">More about David</a>.</p>`
    );
  }

  ssgParts.push(`<div style="margin-top:28px;padding:20px;border:1px solid #e5e5e5;border-radius:8px;background:#fafafa">`);
  ssgParts.push(`<h2 style="font-size:1.2rem;margin:0 0 12px 0">Real Property Planning</h2>`);
  ssgParts.push(`<p style="margin:4px 0;color:#444">Independent hub for probate, estate &amp; senior transition real estate in Washington State</p>`);
  ssgParts.push(`<p style="margin:4px 0;color:#444">David Stein — Washington State Licensed Real Estate Broker — David Stein's real estate license is held under eXp Realty</p>`);
  ssgParts.push(`<p style="margin:4px 0;color:#444">Washington State Certified Residential Appraiser — Stein Appraisal</p>`);
  ssgParts.push(`<p style="margin:4px 0;color:#555">Phone: <a href="tel:2069003015" style="color:#1a365d">(206) 900-3015</a></p>`);
  ssgParts.push(`<p style="margin:4px 0;color:#555">Email: <a href="mailto:info@realpropertyplanning.com" style="color:#1a365d">info@realpropertyplanning.com</a></p>`);
  ssgParts.push(`<p style="margin:4px 0;color:#555">Mailing Address: PO Box 1462, Woodinville, WA 98072</p>`);
  // 1455 NW Leary Way is the featured broker's brokerage office, not the hub's (David, Oct 21, 2026).
  ssgParts.push(`<p style="margin:4px 0;color:#555">Featured broker's brokerage office (eXp Realty): 1455 NW Leary Way, Seattle, WA 98107</p>`);
  ssgParts.push(`</div>`);

  ssgParts.push(`<div style="margin-top:28px">`);
  ssgParts.push(`<h2 style="font-size:1.3rem;margin-bottom:12px">Washington State Counties Covered</h2>`);
  if (cities && cities.length > 0) {
    ssgParts.push(`<p style="color:#555;line-height:1.8">${cities.join(" · ")}</p>`);
  }
  ssgParts.push(`<p style="color:#666;margin-top:8px;line-height:1.6">A free educational resource covering all of Washington State.</p>`);
  ssgParts.push(`</div>`);

  const canonical = route === "/" ? SITE_URL : `${SITE_URL}${route}`;
  if (article) {
    ssgParts.push(
      jsonLdTag({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: h1 ?? meta.title,
        description: meta.description,
        url: canonical,
        mainEntityOfPage: canonical,
        datePublished: article.datePublished,
        dateModified: article.dateModified ?? article.datePublished,
        author: articleAuthor,
        publisher: articlePublisher,
        isPartOf: { "@type": "WebSite", name: "Real Property Planning", url: SITE_URL },
      })
    );
  }
  if (inventory) inventory.jsonLd.forEach((obj) => ssgParts.push(jsonLdTag(obj)));
  if (faq && faq.length) {
    ssgParts.push(
      jsonLdTag({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      })
    );
  }

  ssgParts.push(ssgBack(route));
  ssgParts.push(`</div>`);
  return ssgParts.join("");
};

const buildRouteAwareShellScript = () => {
  // Build a compact JSON map of route -> {title, description, h1, intro, quickAnswerQ, quickAnswerA}
  // This is embedded inline so no XHR is needed (Lovable hosting returns root index.html for all paths)
  const routeMap: Record<
    string,
    { t: string; d: string; h1?: string; intro?: string; qQ?: string; qA?: string; ni?: 1 }
  > = {};
  for (const [route, meta] of Object.entries(ROUTE_METADATA)) {
    routeMap[route] = {
      t: meta.title,
      d: meta.description,
      ...(meta.h1 ? { h1: meta.h1 } : {}),
      ...(meta.intro ? { intro: meta.intro } : {}),
      ...(meta.quickAnswerQ ? { qQ: meta.quickAnswerQ } : {}),
      ...(meta.quickAnswerA ? { qA: meta.quickAnswerA } : {}),
      ...(meta.noIndex ? { ni: 1 } : {}),
    };
  }
  const mapJson = JSON.stringify(routeMap);

  /* Oct 27, 2026 (performance): the map was inlined into index.html, where it made up 57 KB
     of the homepage's 86 KB (gzipped) although the homepage never uses it: it only serves
     addresses that have no prerendered page of their own and get index.html as a fallback.
     It now lives in /route-meta.js, which a small inline script loads (synchronously, via
     document.write, so it still runs before the app) only when the address is not "/".
     The root-clearing step stays inline. */
  const external = `(function(){
var R=${mapJson};
var normalizePath=function(p){var n=p||"/";try{n=decodeURIComponent(n);}catch(e){}if(!n.startsWith("/"))n="/"+n;if(n.endsWith("/index.html"))n=n.slice(0,-11)||"/";if(n.length>1&&n.endsWith("/"))n=n.slice(0,-1);return n||"/";};
var route=normalizePath(window.location.pathname);
/* index.html is the homepage, prerendered in full (data-prerendered). The host
   also serves it for routes without their own file; there it must not show the
   homepage, and main.tsx must render fresh rather than hydrate it. */
var m=R[route];
if(!m)return;
if(m.t)document.title=m.t;
var setMeta=function(sel,attr,val){var el=document.querySelector(sel);if(el)el.setAttribute(attr,val);else{el=document.createElement("meta");var parts=sel.match(/\\[([^=]+)="([^"]+)"\\]/);if(parts){el.setAttribute(parts[1],parts[2]);}el.setAttribute(attr,val);document.head.appendChild(el);}};
setMeta('meta[name="description"]',"content",m.d);
setMeta('meta[name="robots"]',"content",m.ni?"noindex,follow":"index,follow");
setMeta('meta[property="og:title"]',"content",m.t);
setMeta('meta[property="og:description"]',"content",m.d);
setMeta('meta[name="twitter:title"]',"content",m.t);
setMeta('meta[name="twitter:description"]',"content",m.d);
var canon=route==="/"?"${SITE_URL}":"${SITE_URL}"+route;
setMeta('meta[property="og:url"]',"content",canon);
var link=document.querySelector('link[rel="canonical"]');if(link)link.setAttribute("href",canon);else{link=document.createElement("link");link.rel="canonical";link.href=canon;document.head.appendChild(link);}
var root=document.getElementById("root");
if(root&&!root.hasAttribute("data-prerendered")&&m.h1&&!document.getElementById("ssg-content")){var html='<div id="ssg-content" style="font-family:system-ui,sans-serif;max-width:800px;margin:0 auto;padding:40px 20px">';
html+='<p style="margin:0 0 18px;padding-bottom:12px;border-bottom:1px solid #e5e1da"><a href="/" style="font-weight:700;color:#1B3A6B;text-decoration:none">Real Property Planning</a> · <a href="/afh-club" style="color:#1B3A6B">AFH Club</a> · <a href="/guides-and-resources" style="color:#1B3A6B">Guides</a> · <a href="/contact" style="color:#1B3A6B">Contact</a></p>';
html+='<h1 style="font-size:2rem;line-height:1.2;margin-bottom:16px">'+m.h1+'</h1>';
if(m.qQ&&m.qA){html+='<div style="margin:20px 0;padding:20px;border:1px solid #e2e2e2;border-radius:12px;background:#fafaf8"><p style="font-weight:700;text-transform:uppercase;letter-spacing:0.1em;font-size:0.7rem;color:#a8892f;margin:0 0 6px 0">Quick Answer</p><h2 style="font-size:1.25rem;line-height:1.3;margin:0 0 8px 0">'+m.qQ+'</h2><p style="font-size:1.05rem;line-height:1.7;color:#444;margin:0">'+m.qA+'</p></div>';}
if(m.intro){html+='<p style="font-size:1.1rem;line-height:1.7;color:#444">'+m.intro+'</p>';}
html+='</div>';root.innerHTML=html;}
})();`;
  const version = createHash("sha1").update(external).digest("hex").slice(0, 10);
  const inline = `<script>(function(){
var p=window.location.pathname||"/";try{p=decodeURIComponent(p);}catch(e){}if(p.endsWith("/index.html"))p=p.slice(0,-11)||"/";if(p.length>1&&p.endsWith("/"))p=p.slice(0,-1);
if(p==="/"||p==="")return;
var root0=document.getElementById("root");
if(root0&&root0.hasAttribute("data-prerendered")){root0.removeAttribute("data-prerendered");root0.innerHTML="";}
document.write('<script src="/route-meta.js?v=${version}"><\\/script>');
})();</script>`;
  return { inline, external };
};

/* Oct 27, 2026 (performance): the homepage hero photo is the phone's "largest contentful
   paint", and the browser only found it once it had read down to the <picture>. These
   preload hints in <head> start it alongside the stylesheet: one for phones (the <source>
   for max-width 900px), one for wider screens (the <img>). Read from the rendered page, so
   the hashed file names always match. */
const preloadHomepageHero = (html: string) => {
  const pic = html.match(/<picture>([\s\S]*?)<\/picture>/);
  if (!pic || !pic[1].includes('id="rpp-hero-image"')) return html;
  const src = pic[1].match(/<source media="([^"]+)" srcSet="([^"]+)" sizes="([^"]+)"/);
  const img = pic[1].match(/<img[^>]*srcSet="([^"]+)"[^>]*sizes="([^"]+)"/);
  if (!src || !img) return html;
  if (html.includes('<link rel="preload" as="image" media=')) return html; // already added
  const narrow = src[1];
  const wide = narrow.replace("max-width", "min-width").replace(/(\d+)px/, (_m, n) => `${Number(n) + 1}px`);
  const links =
    `<link rel="preload" as="image" media="${narrow}" imagesrcset="${src[2]}" imagesizes="${src[3]}" fetchpriority="high" />` +
    `<link rel="preload" as="image" media="${wide}" imagesrcset="${img[1]}" imagesizes="${img[2]}" fetchpriority="high" />`;
  return html.replace("</head>", `${links}</head>`);
};

const injectRouteAwareShell = (html: string) => {
  const { inline } = buildRouteAwareShellScript();
  // Insert script right after </head><body> or before the closing </body>
  // Since SSG content may already be inside #root, match the closing </div> of #root
  return html.replace("</body>", `${inline}</body>`);
};

/* ── Full page content for crawlers (Oct 4, 2026) ───────────────────────────
   Most AI crawlers do not run JavaScript; they read only this static file.
   The metadata summary (buildSsgContent) left many pages at ~120 words of menu
   and footer. After the browser build, the app is bundled for Node
   (src/entry-server.tsx) and each ROUTE_METADATA page is rendered to HTML,
   which replaces the summary inside #root (marked data-prerendered, so
   main.tsx hydrates it). The summary's JSON-LD (Article, FAQPage, …) moves to
   <head>; JSON-LD a page adds itself through Helmet is added when its @type is
   not already present. Any failure — the whole step or one
   page — falls back to the summary, so the build never breaks over it. */
type RenderedPage = { html: string; jsonLd: string[] };

const LD_JSON = /<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/g;
const ldType = (script: string) => script.match(/"@type"\s*:\s*"([^"]+)"/)?.[1] ?? "";
const visibleWords = (html: string) =>
  html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;

/** The rendered page for #root, and the JSON-LD to put in <head> (kept out of
 * #root so the browser can hydrate the page exactly). null = keep the summary. */
/** A preload for the page's high-priority image (the homepage hero),
 * so the browser requests it from <head> instead of waiting to reach the <img>
 * in the body (Oct 7, 2026). Empty when the page has none. */
const heroPreload = (html: string) => {
  const img = html.match(/<img\b[^>]*fetchpriority="high"[^>]*>/i)?.[0];
  if (!img) return "";
  const attr = (n: string) => img.match(new RegExp(`\\s${n}="([^"]*)"`, "i"))?.[1];
  const src = attr("src");
  if (!src) return "";
  const set = attr("srcset");
  const sizes = attr("sizes");
  /* Added by a tiny script rather than a plain <link>, and only on "/": the host
     also serves the homepage file (index.html) for addresses that have no file
     of their own, and those pages should not download the homepage photo. The
     script runs while <head> is read, so the request still starts early. Only
     the homepage has a high-priority image today; if another page gets one,
     widen the path check. */
  const js = (v?: string) => JSON.stringify(v ?? "");
  /* Oct 28, 2026: an image inside a <picture> (the homepage hero) is preloaded by plain
     <link media> tags from preloadHomepageHero instead. Chrome ignored the media limit on
     these script-made links, so every phone also downloaded the 270 KB 3840px desktop
     photo it never shows, competing with the page's own files. */
  {
    const head = html.slice(0, html.indexOf(img));
    const open = head.lastIndexOf("<picture");
    if (open >= 0 && !head.slice(open).includes("</picture>")) return "";
  }
  /* A <picture> <source media> just before the image (Oct 25, 2026: the homepage
     hero's phone crop) gets its own preload limited to that media, and the
     <img> preload gets the opposite, so each screen downloads only its file. */
  const before = html.slice(0, html.indexOf(img));
  const pic = before.lastIndexOf("<picture");
  const seg = pic < 0 ? "" : before.slice(pic);
  const source = seg.includes("</picture>") ? undefined : seg.match(/<source\b[^>]*>/i)?.[0];
  const sAttr = (n: string) => source?.match(new RegExp(`\\s${n}="([^"]*)"`, "i"))?.[1];
  const media = sAttr("media");
  const link = (href: string, s?: string, z?: string, m?: string) =>
    `(function(){var l=document.createElement("link");l.rel="preload";l.as="image";l.href=${js(href)};${s ? `l.setAttribute("imagesrcset",${js(s)});` : ""}${z ? `l.setAttribute("imagesizes",${js(z)});` : ""}${m ? `l.setAttribute("media",${js(m)});` : ""}l.setAttribute("fetchpriority","high");document.head.appendChild(l);})();`;
  const parts = [link(src, set, sizes, media ? `not all and ${media}` : undefined)];
  const sSet = sAttr("srcset");
  if (media && sSet) parts.unshift(link(sSet.split(",")[0].trim().split(/\s+/)[0], sSet, sAttr("sizes"), media));
  return `<script>(function(){var p=location.pathname;if(p!=="/"&&p!=="/index.html")return;${parts.join("")}})();</script>`;
};

const withRenderedPage = (ssgContent: string, page: RenderedPage) => {
  // A page that renders thinner than its summary (a redirect, an empty shell) keeps the summary.
  if (visibleWords(page.html) < visibleWords(ssgContent)) return null;
  const keep: string[] = [...(ssgContent.match(LD_JSON) ?? [])];
  const types = new Set(keep.map(ldType));
  const extra = page.jsonLd.filter((sc) => !types.has(ldType(sc)) && !keep.includes(sc));
  // Tagged so main.tsx can remove them at startup: in the browser, Helmet renders the
  // page's own JSON-LD, and a second copy would duplicate it (e.g. two FAQPage blocks).
  const tagged = [...keep, ...extra].map((sc) => sc.replace("<script", "<script data-prerender-ld"));
  return { body: page.html, jsonLd: tagged.join("\n  "), preload: heroPreload(page.html) };
};

const renderPagesForCrawlers = async (routes: string[]): Promise<Map<string, RenderedPage>> => {
  const pages = new Map<string, RenderedPage>();
  const started = Date.now();
  try {
    const { build } = await import("vite");
    const outDir = path.resolve(__dirname, "node_modules/.cache/rpp-ssr");
    await build({
      configFile: false,
      root: __dirname,
      logLevel: "error",
      publicDir: false,
      plugins: [react()],
      resolve: { alias: { "@": path.resolve(__dirname, "./src"), ...I18N_LITE } },
      build: {
        ssr: "src/entry-server.tsx",
        outDir,
        emptyOutDir: true,
        ssrEmitAssets: false,
        rollupOptions: { output: { format: "esm", inlineDynamicImports: true, entryFileNames: "entry-server.mjs" } },
      },
      ssr: { noExternal: true },
    });
    const mod = await import(`${pathToFileURL(path.join(outDir, "entry-server.mjs")).href}?t=${Date.now()}`);
    // The app logs layout-effect warnings on the server; they are expected (effects run in the browser).
    const error = console.error;
    console.error = () => {};
    const failed: string[] = [];
    try {
      for (let i = 0; i < routes.length; i += 8) {
        await Promise.all(
          routes.slice(i, i + 8).map(async (route) => {
            try {
              pages.set(route, await mod.render(route));
            } catch {
              failed.push(route);
            }
          })
        );
      }
    } finally {
      console.error = error;
    }
    console.log(`full-page-render: ${pages.size} pages rendered in ${Math.round((Date.now() - started) / 1000)}s${failed.length ? `; kept the summary for ${failed.length}: ${failed.join(", ")}` : ""}`);
  } catch (err) {
    console.warn(`full-page-render: skipped, every page keeps its metadata summary (${String((err as Error)?.message ?? err).slice(0, 300)})`);
  }
  return pages;
};

const applyMetadata = (
  html: string,
  route: string,
  meta: RouteMeta,
  options: { injectSsg?: boolean; ssr?: RenderedPage } = {}
) => {
  const { title, description } = meta;
  const { injectSsg = true, ssr } = options;
  const canonical = route === "/" ? SITE_URL : `${SITE_URL}${route}`;
  /* Same wording SEOHead uses, so the page HTML and the running site agree. */
  const robotsContent = meta.noIndex
    ? "noindex,follow,max-image-preview:large"
    : "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1";

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  out = replaceTag(
    out,
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="robots" content="${robotsContent}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${description}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${title}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${description}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${title}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${description}" />`
  );
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i,
    `<link rel="canonical" href="${canonical}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:url" content="${canonical}" />`
  );
  if (meta.heroImage && out.includes("</head>")) {
    out = out.replace(
      "</head>",
      `  <link rel="preload" as="image" href="${meta.heroImage}" fetchpriority="high" />\n  </head>`
    );
  }

  out = markHelmetManaged(out);

  if (injectSsg) {
    const ssgContent = buildSsgContent(meta, route);
    const page = ssr ? withRenderedPage(ssgContent, ssr) : null;
    // Function replacements, so "$" in page text (prices) is never read as a pattern.
    if (page) {
      out = out.replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${page.body}</div>`);
      if (page.jsonLd) out = out.replace("</head>", () => `${page.jsonLd}\n  </head>`);
      // First thing in <head>, ahead of the stylesheet: an inline script placed
      // after a stylesheet waits for it to download before running.
      if (page.preload) out = out.replace('<meta charset="UTF-8" />', (m) => `${m}\n    ${page.preload}`);
    } else if (ssgContent) {
      out = out.replace('<div id="root"></div>', () => `<div id="root">${ssgContent}</div>`);
    }
  }

  return out;
};

/**
 * Write a prerendered route as <route>/index.html. The host serves that file
 * for the clean URL (confirmed on the live site via a variant marker, Sept
 * 2026); a parallel <route>.html copy used to be written as well, which doubled
 * the file count of every build for no benefit.
 */
const writeRouteHtml = async (distDir: string, route: string, routeHtml: string) => {
  const directoryIndexPath = path.join(distDir, route.slice(1), "index.html");
  await mkdir(path.dirname(directoryIndexPath), { recursive: true });
  await writeFile(directoryIndexPath, routeHtml, "utf8");
};


/**
 * Homepage only: inline the CSS the page actually uses, load the rest later
 * (Nov 23, 2026). PageSpeed (mobile) showed a white screen until 2.6 s: the
 * whole ~41 KB stylesheet had to download before anything was painted
 * ("Render-blocking requests", est. 350 ms). Beasties copies into <head> every
 * rule that matches an element in the prerendered page, and turns the
 * stylesheet link into a preload that becomes a stylesheet once it arrives
 * (noscript fallback included), so the finished page looks exactly as before.
 *
 *   - reduceInlineStyles: false. The page's own inline <style> blocks (fonts in
 *     index.html, component CSS) are left exactly as written.
 *   - fonts: false. Fonts are already declared and preloaded in index.html.
 *   - Other pages are untouched: they are written from the unmodified shell.
 *   - If Beasties is missing or fails, the page is written as before and the
 *     build carries on; the warning shows in the build log.
 * To undo, write preloadHomepageHero(rootHtml) without this call.
 */
const inlineHomepageCriticalCss = async (distDir: string, html: string) => {
  try {
    const { default: Beasties } = await import("beasties");
    const beasties = new Beasties({
      path: distDir,
      publicPath: "/",
      preload: "swap",
      noscriptFallback: true,
      pruneSource: false,
      reduceInlineStyles: false,
      fonts: false,
      keyframes: "critical",
      logLevel: "warn",
    });
    const out = await beasties.process(html);
    console.log(`route-metadata-prerender: homepage critical CSS inlined (${html.length} -> ${out.length} bytes of HTML)`);
    return out;
  } catch (err) {
    console.warn("route-metadata-prerender: homepage critical CSS skipped:", err instanceof Error ? err.message : err);
    return html;
  }
};

/** The site's public MCP endpoint (Supabase edge function "mcp"), from supabase/config.toml. */
const MCP_PUBLIC_URL = (() => {
  try {
    const ref = readFileSyncForStats(path.resolve(__dirname, "supabase/config.toml"), "utf8").match(/project_id\s*=\s*"([^"]+)"/)?.[1];
    return ref ? `https://${ref}.supabase.co/functions/v1/mcp` : "";
  } catch {
    return "";
  }
})();

/**
 * AFH Club professionals as JSON. src/data/afhProfessionals.ts imports images
 * and "@/" paths, so Node cannot load it directly: bundle it with esbuild,
 * turning each image import into its file name, then import the bundle.
 */
const loadAfhProfessionalsForAi = async () => {
  const { build } = await import("esbuild");
  const src = path.resolve(__dirname, "src");
  const out = await build({
    entryPoints: [path.join(src, "data/afhProfessionals.ts")],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    logLevel: "silent",
    alias: { "@": src },
    plugins: [
      {
        name: "image-stub",
        setup(b) {
          b.onLoad({ filter: /\.(webp|png|jpe?g|svg|gif)$/ }, (a) => ({ contents: `export default ${JSON.stringify(path.basename(a.path))};`, loader: "js" }));
        },
      },
    ],
  });
  const mod = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString("base64")}`);
  return (mod.ACTIVE_AFH_PROFESSIONAL_GROUPS as Array<{ id: string; label: string; profession: string; people: Array<Record<string, string | undefined>> }>).map((g) => ({
    group: g.label,
    profession: g.profession,
    people: g.people.map((p) => ({
      name: p.name,
      title: p.title,
      company: p.company,
      ...(p.license ? { license: p.license } : {}),
      ...(p.phone ? { phone: p.phone } : {}),
      ...(p.email ? { email: p.email } : {}),
      ...(p.website ? { website: p.website } : {}),
      specialty: p.specialty,
      ...(p.note ? { note: p.note } : {}),
      ...(p.morePath ? { page: SITE_URL + p.morePath } : {}),
    })),
  }));
};

const writeAiData = async (distDir: string, rendered?: Map<string, RenderedPage>) => {
  const dataDir = path.resolve(__dirname, "src/data/afh");
  const dir = path.join(distDir, "ai");
  await mkdir(dir, { recursive: true });
  const generated = new Date().toISOString();
  const wrap = (data: unknown) => JSON.stringify({ version: AI_DATA_VERSION, generated, data });
  const pages = buildAiPages(ROUTE_METADATA);
  /* The guided paths keep their text in components, not in ROUTE_METADATA, so
     their entries carried only a title and description; AI tools, the site's
     MCP server and the Ask box saw nothing of the answers (Oct 20, 2026). Fill
     them from the page as rendered for crawlers above. */
  let filled = 0;
  for (const pg of pages) {
    if (pg.sections?.length || !RENDERED_TEXT_PREFIXES.some((x) => pg.path.startsWith(x))) continue;
    const html = rendered?.get(pg.path)?.html;
    const sections = html ? sectionsFromRenderedHtml(html) : [];
    if (sections.length) {
      pg.sections = sections;
      filled++;
    }
  }
  if (rendered) console.log(`ai-data: page text added from the rendered page for ${filled} guided-path pages`);
  const glossary = buildAiGlossary();
  const stats = buildAiStats(dataDir);
  const listings = buildAiListingsOverview();
  const directory = buildAiDirectory(dataDir);
  let professionals: unknown = [];
  try {
    professionals = {
      page: `${SITE_URL}/afh-club/find-a-professional`,
      standard:
        "Listed because the site owner has met them personally. Not endorsements or referrals. Nobody pays to be listed and Real Property Planning receives nothing if someone hires them, except the featured broker, who is paid a commission if hired.",
      groups: await loadAfhProfessionalsForAi(),
    };
  } catch (err) {
    console.warn("ai-data: professionals.json skipped", err);
  }
  const files: Record<string, string> = {
    "pages.json": wrap(pages),
    "glossary.json": wrap(glossary),
    "afh-rule-changes.json": wrap(buildAiRuleChanges()),
    "afh-stats.json": wrap(stats),
    "afh-directory.json": wrap({
      source: "DSHS Adult Family Home Locator (public record)",
      retrieved: stats.retrievedTo,
      dshsRecordsUrlPattern: DSHS_RECORDS_URL_PATTERN,
      homes: directory,
    }),
    "afh-listings-overview.json": wrap(listings),
    "afh-professionals.json": wrap(professionals),
    "guide-library.json": wrap(buildAiGuideLibrary()),
  };
  for (const [name, body] of Object.entries(files)) await writeFile(path.join(dir, name), body, "utf8");
  const llmsInput = { pages, glossary, stats, listings, mcpUrl: MCP_PUBLIC_URL };
  await writeFile(path.join(distDir, "llms.txt"), buildLlmsTxt(llmsInput), "utf8");
  await writeFile(path.join(distDir, "llms-full.txt"), buildLlmsFullTxt(llmsInput), "utf8");
  console.log(`ai-data: ${Object.keys(files).length} JSON files (${pages.length} pages, ${glossary.length} terms, ${directory.length} homes), llms.txt, llms-full.txt`);
};

const routeMetadataPlugin = {
  name: "route-metadata-prerender",
  apply: "build" as const,
  async closeBundle() {
    const distDir = path.resolve(__dirname, "dist");
    const baseHtmlPath = path.join(distDir, "index.html");
    let baseHtml: string;

    try {
      baseHtml = await readFile(baseHtmlPath, "utf8");
    } catch {
      return;
    }

    /* City directory pages (/afh-club/homes/<city> and its filter pages) are
       rendered in full too (Oct 7, 2026), with the city's data loaded first
       (src/entry-server.tsx), so phones see the whole page at once instead of
       a text summary that React then replaced, which made the page jump
       (layout shift ~0.1). Facility pages (slug ends in the license number)
       and county pages keep the summary. */
    const directoryRoutes = buildAfhDirectoryRoutes(path.resolve(__dirname, "src/data/afh"));
    const cityPageRoutes = directoryRoutes
      .map((r) => r.route)
      .filter((r) => /^\/afh-club\/homes\/[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(r) && !r.startsWith("/afh-club/homes/county/") && !/-\d{6}$/.test(r));
    const rendered = await renderPagesForCrawlers([...Object.keys(ROUTE_METADATA), ...cityPageRoutes]);

    const rootHtml = injectRouteAwareShell(
      applyMetadata(baseHtml, "/", DEFAULT_SHELL_META, { injectSsg: true, ssr: rendered.get("/") })
    );
    await writeFile(baseHtmlPath, await inlineHomepageCriticalCss(distDir, preloadHomepageHero(rootHtml)), "utf8");

    /* 404.html (Nov 2, 2026). Cloudflare serves it, with status 404, for any
       address that has no file (wrangler.jsonc not_found_handling "404-page").
       Before, unknown addresses got the homepage file with status 200, which
       Google reported as "Soft 404". The shell is empty (no data-prerendered),
       so the app renders its own "page not found" screen for that address. */
    await writeFile(
      path.join(distDir, "404.html"),
      applyMetadata(
        baseHtml,
        "/404",
        {
          title: "Page Not Found | Real Property Planning",
          description: "This page doesn't exist on Real Property Planning. Use the menu or search to find what you need.",
          noIndex: true,
        },
        { injectSsg: false }
      ),
      "utf8"
    );
    await writeFile(path.join(distDir, "route-meta.js"), buildRouteAwareShellScript().external, "utf8");

    await Promise.all(
      Object.entries(ROUTE_METADATA)
        .filter(([route]) => route !== "/")
        .map(async ([route, metadata]) => {
          const routeHtml = applyMetadata(baseHtml, route, metadata, { ssr: rendered.get(route) });
          await writeRouteHtml(distDir, route, routeHtml);
        })
    );

    /* Adult family home directory — hub, city, filter, and facility pages.
       These routes come from src/data/afh, not ROUTE_METADATA, so they are
       prerendered from the data (see src/data/afh/prerender.ts). Written in
       batches: ~4,500 routes, and writing them all concurrently exhausts file
       handles on some CI runners. */
    const BATCH = 200;
    for (let i = 0; i < directoryRoutes.length; i += BATCH) {
      await Promise.all(
        directoryRoutes.slice(i, i + BATCH).map(async ({ route, title, description, body }) => {
          const base = applyMetadata(baseHtml, route, { title, description }, { injectSsg: false });
          const ssr = rendered.get(route);
          const page = ssr ? withRenderedPage(body, ssr) : null;
          const routeHtml = page
            ? base
                .replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${page.body}</div>`)
                .replace("</head>", () => `${page.jsonLd}\n  </head>`)
                .replace('<meta charset="UTF-8" />', (m) => (page.preload ? `${m}\n    ${page.preload}` : m))
            : base.replace('<div id="root"></div>', () => `<div id="root"><div style="max-width:800px;margin:0 auto;padding:16px 20px 0;font-family:system-ui,sans-serif">${ssgAfhQuickLinks()}</div>${body}</div>`);
          await writeRouteHtml(distDir, route, routeHtml);
        })
      );
    }
    console.log(`route-metadata-prerender: ${directoryRoutes.length} AFH directory routes written`);

    /* Permanent per-listing pages for the AFH for-sale inventory
       (/afh-club/listings/<city>-<source>-<number>). Generated from
       src/data/afhListings.ts, including sold / expired records so a listing's
       URL keeps resolving after it leaves the market. See
       src/data/afhInventoryPrerender.ts. */
    const cityRoutes = afhCityRoutes();
    for (const [route, meta] of Object.entries(ROUTE_METADATA)) {
      if (meta.afhInventory?.city && !cityRoutes[meta.afhInventory.city.toLowerCase()]) {
        throw new Error(`${route} has afhInventory.city "${meta.afhInventory.city}" but src/data/afhCityPages.ts has no entry for it.`);
      }
    }
    const listingRoutes = buildAfhListingRoutes(cityRoutes, loadAllFacilities(path.resolve(__dirname, "src/data/afh")));
    await Promise.all(
      listingRoutes.map(async ({ route, title, description, body }) => {
        const routeHtml = applyMetadata(baseHtml, route, { title, description }, { injectSsg: false }).replace(
          '<div id="root"></div>',
          `<div id="root"><div style="max-width:800px;margin:0 auto;padding:16px 20px 0;font-family:system-ui,sans-serif">${ssgAfhQuickLinks()}</div>${body}</div>`
        );
        await writeRouteHtml(distDir, route, routeHtml);
      })
    );
    console.log(`route-metadata-prerender: ${listingRoutes.length} AFH listing pages written`);

    /* Add the listing pages to the built sitemap. public/sitemap.xml is the
       hand-maintained source; the generated block lives only in dist so it is
       always in step with the data. */
    const sitemapPath = path.join(distDir, "sitemap.xml");
    try {
      const START = "  <!-- BEGIN afh-listings (generated at build from src/data/afhListings.ts) -->";
      const END = "  <!-- END afh-listings -->";
      let sitemap = await readFile(sitemapPath, "utf8");
      const block = [
        START,
        ...listingRoutes.map(
          ({ route, lastmod }) =>
            `  <url><loc>${SITE_URL}${route}</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>`
        ),
        END,
      ].join("\n");
      // dist/sitemap.xml is a fresh copy of public/sitemap.xml on every build, so the block is never already present.
      sitemap = sitemap.replace("</urlset>", `${block}\n</urlset>`);
      await writeFile(sitemapPath, sitemap, "utf8");
    } catch {
      console.warn("route-metadata-prerender: sitemap.xml not found in dist; listing URLs not added");
    }

    /* Split the built sitemap into three files behind a sitemap index (Sept 27, 2026).
       public/sitemap.xml stays the single hand-maintained source that
       scripts/check-sitemap.mjs and scripts/generate-directory-sitemap.mjs work on;
       only dist/ is split. Google Search Console reports indexing per file, so the
       ~4,500 directory pages no longer bury the signal for the guides.
         sitemap-main.xml          Real Property Planning (family side)
         sitemap-afh-club.xml      AFH Club guides, tools, listings hubs
         sitemap-afh-directory.xml licensed-home directory, individual listings, city for-sale pages
       robots.txt keeps pointing at /sitemap.xml, which becomes the index. */
    try {
      const xml = await readFile(sitemapPath, "utf8");
      const head = xml.slice(0, xml.indexOf(">", xml.indexOf("<urlset")) + 1);
      const entries = [...xml.matchAll(/<url>[\s\S]*?<\/url>/g)].map((m) => m[0]);
      const pathOf = (e: string) => (e.match(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/)?.[1] || "/");
      const LISTING_HUBS = new Set(["properties", "businesses", "for-lease"]);
      const bucket = (p: string) => {
        if (p === "/afh-club/homes" || p.startsWith("/afh-club/homes/") || p.startsWith("/afh-club/for-sale/")) return "afh-directory";
        const listing = p.match(/^\/afh-club\/listings\/([^/]+)$/);
        if (listing && !LISTING_HUBS.has(listing[1])) return "afh-directory";
        if (p === "/afh-club" || p.startsWith("/afh-club/") || p === "/afh-submit") return "afh-club";
        return "main";
      };
      const files: Record<string, string[]> = { main: [], "afh-club": [], "afh-directory": [] };
      for (const e of entries) files[bucket(pathOf(e))].push(e);
      const today = new Date().toISOString().slice(0, 10);
      const index: string[] = [];
      for (const [name, list] of Object.entries(files)) {
        const file = `sitemap-${name}.xml`;
        await writeFile(path.join(distDir, file), `${head}\n${list.join("\n")}\n</urlset>\n`, "utf8");
        const lastmod = list.map((e) => e.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] || "").sort().pop() || today;
        index.push(`  <sitemap><loc>${SITE_URL}/${file}</loc><lastmod>${lastmod}</lastmod></sitemap>`);
        console.log(`route-metadata-prerender: ${file} — ${list.length} URLs`);
      }
      await writeFile(
        sitemapPath,
        `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${index.join("\n")}\n</sitemapindex>\n`,
        "utf8"
      );
    } catch (err) {
      console.warn("route-metadata-prerender: sitemap split skipped; dist/sitemap.xml left whole", err);
    }

    /* Real 301s. The host (Netlify or Cloudflare) reads dist/_redirects and
       answers an old address with a permanent redirect before any JavaScript
       runs. Source of truth: src/data/redirects.ts (Sept 27, 2026). Pattern
       redirects (":name" parts) go last so exact addresses win. */
    {
      const exact = REDIRECTS.filter((r) => !r.from.includes(":"));
      const patterns = REDIRECTS.filter((r) => r.from.includes(":"));
      const body = [
        "# Generated at build from src/data/redirects.ts. Do not edit dist/_redirects by hand.",
        ...[...exact, ...patterns].map((r) => `${r.from} ${r.to} 301`),
      ].join("\n");
      await writeFile(path.join(distDir, "_redirects"), body + "\n", "utf8");
      console.log(`route-metadata-prerender: _redirects — ${REDIRECTS.length} permanent redirects`);

      /* Lovable's host ignores _redirects (httpstatus.io, Sept 29, 2026: all
         three test addresses answered 200 with the homepage's HTML and a
         canonical pointing at the homepage). So each exact old address also
         gets a tiny forwarding page: an instant meta refresh (Google treats a
         0-second refresh as a permanent redirect), a canonical to the new
         address, noindex, and a script fallback. Pattern redirects can't get
         files; the in-app <Navigate> routes still cover those. */
      const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      for (const r of exact) {
        const url = `${SITE_URL}${r.to}`;
        const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Moved | Real Property Planning</title>
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${esc(url)}">
<meta http-equiv="refresh" content="0; url=${esc(url)}">
<script>location.replace(${JSON.stringify(r.to)} + location.search + location.hash);</script>
</head><body><p>This page has moved to <a href="${esc(url)}">${esc(url)}</a>.</p></body></html>
`;
        await writeRouteHtml(distDir, r.from, html);
      }
      console.log(`route-metadata-prerender: ${exact.length} forwarding pages for old addresses`);
    }

    /* AI-readable data (Oct 1, 2026): dist/ai/*.json, dist/llms.txt, dist/llms-full.txt.
       Built from the same data the pages use; the public MCP server fetches the
       JSON from the live site. See src/lib/aiData.ts (and its NWMLS note). */
    await writeAiData(distDir, rendered);

    /* AFH listing push alerts (Oct 18, 2026): the feed the push-check function
       compares every 15 minutes. Written by the build so it only changes when
       the site is published. No listing details in it — see src/data/afhAlerts.ts. */
    {
      const feed = buildAlertFeed();
      await writeFile(path.join(distDir, "afh-alert-feed.json"), JSON.stringify(feed));
      console.log(`afh-alert-feed: ${feed.items.length} listings`);
    }

    /* Prerender coverage (Oct 8, 2026 audit): a <Route> in App.tsx with no page
       written here is served the homepage HTML (homepage title and canonical) to
       crawlers, so Google files it as a copy of the homepage. Warn loudly. */
    {
      const app = await readFile(path.resolve(__dirname, "src/App.tsx"), "utf8");
      const statics = [...app.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]).filter((r) => !/[:*]/.test(r) && r !== "/");
      const missing: string[] = [];
      for (const r of statics) {
        try { await stat(path.join(distDir, r.replace(/^\//, ""), "index.html")); } catch { missing.push(r); }
      }
      if (missing.length) console.warn(`\n⚠ route-metadata-prerender: ${missing.length} route(s) have NO prerendered page and will show crawlers the homepage. Add them to ROUTE_METADATA: ${missing.join(", ")}\n`);
      else console.log(`route-metadata-prerender: all ${statics.length} static routes have a prerendered page`);
    }
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    ViteImageOptimizer({
      test: /\.(jpe?g|png|webp|svg)$/i,
      includePublic: true,
      png: { quality: 78 },
      jpeg: { quality: 78 },
      jpg: { quality: 78 },
      webp: { quality: 78 },
      svg: {
        multipass: true,
        plugins: [
          {
            name: "preset-default",
            params: {
              overrides: {
                removeViewBox: false,
                cleanupNumericValues: { floatPrecision: 2 },
              },
            },
          },
        ],
      },
      // Skip files under 10KB
      cache: false,
      logStats: true,
    }),
    routeMetadataPlugin,
    mcpPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      /* English-only stand-in for i18next (Oct 28, 2026); see src/i18n/lite.ts. */
      ...I18N_LITE,
    },
  },
});
