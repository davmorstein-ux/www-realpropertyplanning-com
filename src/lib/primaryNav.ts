/**
 * The header's primary navigation: five buttons, four of which open a menu.
 *
 * SINGLE SOURCE OF TRUTH. PrimaryNav.tsx reads it for the laptop dropdowns and
 * WaterfallNav.jsx for the phone menu, so the two cannot drift.
 *
 * `lines` are the button label split into explicit lines. Nothing here should
 * ever be more than two: the labels wrapped to three when the browser chose
 * the break points, which is why they are listed rather than left to wrap.
 *
 * `href` is where the button itself goes. It is also repeated as the first
 * item in each menu ("Overview"), because a button that only opens a menu
 * makes its own landing page unreachable.
 *
 * `color` is the category accent — used for the menu heading and the hover
 * marker on each item, mirroring the WaterfallNav drawer. All four clear
 * 4.5:1 on white, so the heading is legible text rather than decoration.
 *
 * About has no `items` and so renders as a plain link. A menu holding one
 * entry is worse than no menu.
 *
 * The phone menu (WaterfallNav.jsx) reads this same list since Nov 1, 2026,
 * so a change here changes the menu on every screen size.
 */
export interface PrimaryNavItem {
  name: string;
  href: string;
}

export interface PrimaryNavEntry {
  lines: string[];
  href: string;
  color?: string;
  items?: PrimaryNavItem[];
  /** Full topic list for the section tabs and site map, when the menu itself
   *  is a shorter list (Nov 1, 2026: menus trimmed to about ten entries). */
  strip?: PrimaryNavItem[];
}

/* Find a Professional: the six attorney pages share one menu entry. */
const ATTORNEY_PAGES: PrimaryNavItem[] = [
  { name: "Estate Planning Attorneys", href: "/for-estate-planning-attorneys" },
  { name: "Probate & Estate Attorneys", href: "/for-probate-attorneys" },
  { name: "Elder Law Attorneys", href: "/for-elder-law-attorneys" },
  { name: "Real Estate Attorneys", href: "/real-estate-attorneys" },
  { name: "Family Law Attorneys", href: "/for-family-law-attorneys" },
  { name: "Divorce Attorneys", href: "/for-divorce-attorneys" },
];
const PRO_AFTER_ATTORNEYS: PrimaryNavItem[] = [
  { name: "Legal Plans & ID Protection", href: "/legal-plans-identity-protection" },
  { name: "Certified Appraisers", href: "/real-estate-appraiser" },
  { name: "Real Estate Brokers", href: "/realtor" },
  { name: "CPAs & Accountants", href: "/for-cpas" },
  { name: "Financial Planners", href: "/professionals/financial-planners" },
  { name: "Mortgage Lenders", href: "/mortgage-lenders" },
  { name: "Estate Liquidators", href: "/estate-liquidators" },
];
/* Guides & Tools: single articles stay as section tabs, not menu entries. */
const FEATURED_ARTICLES: PrimaryNavItem[] = [
  { name: "Senior Housing Guide", href: "/articles/senior-housing-guide" },
  { name: "Independent Living Costs", href: "/articles/independent-living-costs" },
  { name: "Memory Care Costs", href: "/articles/memory-care-costs" },
  { name: "Aging in Place", href: "/articles/aging-in-place" },
  { name: "Wills, Trusts & Other Options", href: "/articles/wills-trusts-other-options" },
];

export const PRIMARY_NAV: PrimaryNavEntry[] = [
  {
    lines: ["Estate &", "Probate"],
    href: "/probate-estate-sales",
    color: "#25597e",
    items: [
      { name: "Probate & Estate Sales", href: "/probate-estate-sales" },
      /* One front door for "handling an estate" (Nov 1, 2026): the same page
         as the homepage tile and the phone menu's Start Here. The probate
         guide is the in-depth guide, no longer also labelled Start Here. */
      { name: "Handling an Estate: Start Here", href: "/estate-probate-inherited-property" },
      { name: "Washington State Probate Guide", href: "/washington-probate-guide" },
      /* Nov 1, 2026: the free planner, opened on its estate questions. */
      { name: "Get a Free Step-by-Step Plan", href: "/my-plan#estate:" },
      { name: "For Executors", href: "/executors" },
      { name: "For Trustees", href: "/trustees" },
      { name: "Selling an Inherited Home", href: "/selling-an-inherited-home" },
      { name: "Date-of-Death Valuations", href: "/date-of-death-valuation-property-appraisals" },
      { name: "Estate Liquidation", href: "/estate-liquidation" },
      { name: "How the Process Works", href: "/how-the-process-works" },
    ],
  },
  {
    lines: ["Senior", "Transitions"],
    href: "/senior-transitions",
    color: "#1d7239",
    items: [
      { name: "Senior Transitions", href: "/senior-transitions" },
      /* Nov 1, 2026: the homepage's two family doorways and the planner were
         missing from the header, so visitors landing on an inner page from
         a search could not find them. */
      { name: "Helping an Aging Parent", href: "/helping-an-aging-parent" },
      { name: "Planning Ahead, Before a Crisis", href: "/planning-before-a-crisis" },
      { name: "Get a Free Step-by-Step Plan", href: "/my-plan#parent:" },
      { name: "Understanding Housing & Care Options", href: "/understanding-housing-care-options" },
      { name: "Adult Family Home Directory", href: "/afh-club/homes" },
      { name: "Cost of Care Calculators", href: "/cost-of-care-calculator" },
      { name: "Aging in Place", href: "/aging-in-place-staying-home-safely" },
      { name: "Downsizing & Preparing to Move", href: "/downsizing-preparing-for-transition" },
      /* Nov 6, 2026 (owner): one click to the shared-housing page from any page. */
      { name: "Affordable Rooms for Seniors", href: "/senior-living/shared-housing" },
      /* Nov 6, 2026 (owner): the Facing Foreclosure section lives in this menu. */
      { name: "Facing Foreclosure", href: "/facing-foreclosure" },
      { name: "Long-Term Care", href: "/long-term-care" },
    ],
    /* Senior Living Advisors and Senior Move Managers left the menu (Nov 1,
       2026; they are on the Senior Transitions page and its tabs). */
    strip: [
      { name: "Senior Transitions", href: "/senior-transitions" },
      // Dec 26, 2026 (David): Planning Before a Crisis is a homepage topic pill, so it gets
      // the section band and tabs like Senior Housing and Probate.
      { name: "Planning Ahead, Before a Crisis", href: "/planning-before-a-crisis" },
      { name: "Understanding Housing & Care Options", href: "/understanding-housing-care-options" },
      { name: "Adult Family Home Directory", href: "/afh-club/homes" },
      { name: "Cost of Care Calculators", href: "/cost-of-care-calculator" },
      { name: "Senior Living Advisors", href: "/senior-living-advisors" },
      { name: "Senior Move Managers", href: "/senior-move-managers" },
      { name: "Aging in Place", href: "/aging-in-place-staying-home-safely" },
      { name: "Downsizing & Preparing to Move", href: "/downsizing-preparing-for-transition" },
      { name: "Long-Term Care", href: "/long-term-care" },
    ],
  },
  {
    lines: ["Find a", "Professional"],
    href: "/featured-professionals",
    color: "#9c5000",
    items: [
      { name: "Find a Professional", href: "/featured-professionals" },
      /* Nov 1, 2026: the homepage's "I Need a Professional" guide. */
      { name: "Not Sure Who You Need? Start Here", href: "/building-your-professional-team" },
      /* One entry for all six attorney pages (Nov 1, 2026); each still has
         its own tab on the Find a Professional pages. */
      { name: "Attorneys (All Types)", href: "/professionals/attorneys" },
      ...PRO_AFTER_ATTORNEYS,
    ],
    strip: [
      { name: "Find a Professional", href: "/featured-professionals" },
      ...ATTORNEY_PAGES,
      ...PRO_AFTER_ATTORNEYS,
    ],
  },
  {
    /* AFH Club is the site's second audience (owners, buyers, operators) and
       had no top-level entry; visitors reached it only through the tiles or
       a footer link. Sept 2026. */
    lines: ["AFH Club"],
    href: "/afh-club",
    color: "#1B3A6B",
    items: [
      { name: "AFH Club Home", href: "/afh-club" },
      { name: "Washington AFH Guide (Start Here)", href: "/afh-club/washington-adult-family-home-guide" },
      { name: "AFH Resources & Articles", href: "/afh-club/resources" },
      { name: "Adult Family Home Directory", href: "/afh-club/homes" },
      { name: "Homes & Businesses for Sale", href: "/afh-club/listings" },
      { name: "Buying & Selling an AFH", href: "/afh-club/buying-selling" },
      { name: "How to Finance an AFH", href: "/afh-club/how-to-finance-an-afh" },
      { name: "AFH Calculators", href: "/afh-club/calculators" },
      { name: "Licensing & Certification", href: "/afh-club/licensing-certification" },
      { name: "Find a Professional", href: "/afh-club/find-a-professional" },
      { name: "Caregiver Job Board", href: "/afh-club/caregivers" },
    ],
  },
  {
    lines: ["Guides &", "Tools"],
    href: "/guides-and-resources",
    color: "#6b30a6",
    items: [
      { name: "All Guides & Articles", href: "/guides-and-resources" },
      { name: "Articles Library", href: "/articles" },
      { name: "Questions & Answers", href: "/questions" },
      { name: "All Calculators", href: "/calculators" },
      { name: "What's My Home Worth After Remodeling?", href: "/whats-my-remodel-worth" },
      { name: "Probate Glossary", href: "/probate-glossary" },
      { name: "Newsletter", href: "/newsletter" },
    ],
    strip: [
      { name: "All Guides & Articles", href: "/guides-and-resources" },
      { name: "All Calculators", href: "/calculators" },
      { name: "Newsletter", href: "/newsletter" },
      { name: "What's My Home Worth After Remodeling?", href: "/whats-my-remodel-worth" },
      { name: "Articles Library", href: "/articles" },
      ...FEATURED_ARTICLES,
      { name: "Probate Glossary", href: "/probate-glossary" },
    ],
  },
  {
    /* About gained a menu. It was the only one of the five top-level entries
       without items, so it rendered as a plain link with an invisible caret
       placeholder holding its alignment.

       The prompt for this was /share-your-experience: that page had exactly
       ONE inbound link on the whole site — a button at the bottom of
       /testimonials, below every existing testimonial. A client with something
       to say had to already be reading other people's praise to find the form.
       /testimonials was barely better off. Both now sit here, one click from
       any page.

       Order is deliberate. "Share Your Experience" comes before
       "Testimonials" because the person with a story to tell is not the
       person browsing for reassurance, and a client who has just closed a hard
       sale should not have to scroll past a wall of other people's words to
       reach the form.

       Still send the direct link when you ask someone in person. This menu is
       for the client who thinks of it three months later. */
    lines: ["About"],
    href: "/about",
    color: "#1B3A6B",
    items: [
      { name: "About Real Property Planning", href: "/about" },
      { name: "How the Process Works", href: "/how-the-process-works" },
      { name: "Share Your Experience", href: "/share-your-experience" },
      { name: "Testimonials", href: "/testimonials" },
      { name: "Service Areas", href: "/counties" },
      { name: "FAQs", href: "/faq" },
      { name: "Contact", href: "/contact" },
    ],
  },

];
