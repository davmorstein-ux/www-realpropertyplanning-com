/**
 * THE GUIDES & ARTICLES LIBRARY: every family-side guide and article, grouped.
 *
 * WHY THIS FILE EXISTS (Sept 2026). The homepage says the site has "90+ guides &
 * articles". The only index a visitor could find, /guides-and-resources, listed
 * 26 of them. This file is now the single list that page renders, that the
 * build writes into the static HTML for crawlers, and that a test counts, so
 * the homepage figure can be checked by a visitor and cannot silently go false.
 *
 * WHAT COUNTS. A page whose job is to explain something to a family, executor,
 * or trustee. NOT counted, on purpose:
 *   - anything under /afh-club, and /senior-living/adult-family-homes: by
 *     standing rule, adult family home content belongs to AFH Club only;
 *   - /resources/* and the other "find a professional" pages: the library page
 *     itself tells readers those are directories, not guides;
 *   - section landing pages: each is the "start here" link on its group;
 *   - redirects, city and county landing pages, and pages about the site.
 *
 * THE COUNT HAS NO SLACK. It is exactly HOMEPAGE_GUIDE_CLAIM today. Remove a
 * piece without adding one and src/test/guideLibrary.test.ts fails, which is
 * the point: change the homepage figure rather than let it overstate.
 *
 * Titles are each page's own heading. Grouping was drafted by address and
 * keyword and is David's to correct: move an entry between groups freely.
 *
 * No React and relative imports only: vite.config.ts loads this in Node.
 */

export interface GuidePiece {
  title: string;
  href: string;
}

export interface GuideGroup {
  id: string;
  label: string;
  /** The section's own landing page, offered as a "start here" link. */
  landing?: { href: string; label: string };
  pieces: GuidePiece[];
}

export const GUIDE_LIBRARY: GuideGroup[] = [
  {
    id: "probate-inherited",
    label: "Probate & inherited property",
    landing: { href: "/washington-probate-guide", label: "Start here: the Washington Probate & Estate Property Guide" },
    pieces: [
      { title: "Estate, Probate & Inherited Property", href: "/estate-probate-inherited-property" },
      { title: "Building Your Professional Team", href: "/estate-probate-inherited-property/professional-team" },
      { title: "Can You Sell a House During Probate in Washington?", href: "/guides/sell-house-during-probate-washington" },
      { title: "Deciding What to Do With the Property", href: "/estate-probate-inherited-property/what-to-do-with-the-property" },
      { title: "First Steps After a Death", href: "/estate-probate-inherited-property/first-steps" },
      { title: "How Long Does It Take to Sell a Probate Property?", href: "/guides/how-long-sell-probate-property" },
      { title: "How Probate Real Estate Works in Washington", href: "/guides/how-probate-real-estate-works" },
      { title: "Preparing the Property for Sale", href: "/estate-probate-inherited-property/preparing-the-property" },
      { title: "Probate Real Estate Sales in Washington State", href: "/probate-estate-sales" },
      { title: "Probate vs Trust Sale in Washington: What's the Difference?", href: "/guides/probate-vs-trust-sale-washington" },
      { title: "Selling an Inherited Home", href: "/selling-an-inherited-home" },
      { title: "Understanding Probate & Legal Authority", href: "/estate-probate-inherited-property/probate-and-legal-authority" },
      { title: "Washington State Probate & Estate Glossary", href: "/probate-glossary" },
      { title: "Washington State Probate Deadlines & Key Rules", href: "/washington-probate-guide/deadlines-and-key-rules" },
      { title: "Probate Flow Chart: The House Is in a Living Trust", href: "/washington-probate-guide/house-in-a-trust" },
      { title: "Probate Flow Chart: The House Passed Without Probate", href: "/washington-probate-guide/no-probate-needed" },
      { title: "Probate Flow Chart: You Are the Executor", href: "/washington-probate-guide/executor" },
      { title: "Probate Flow Chart: You Inherited a House", href: "/washington-probate-guide/heir" },
      { title: "Probate Flow Chart: Selling the House", href: "/washington-probate-guide/selling-the-house" },
      { title: "Understanding the Property's Value", href: "/estate-probate-inherited-property/property-value" },
      { title: "What Happens If Heirs Disagree About Selling?", href: "/guides/heirs-disagree-selling-house" },
      { title: "Property Taxes After a Death in Washington", href: "/guides/property-taxes-after-death-washington" },
      { title: "What Happens to the Mortgage When Someone Dies in Washington State", href: "/guides/mortgage-after-death-washington" },
      { title: "Can an Executor or Trustee Buy the House, or Sell It to Family?", href: "/guides/executor-buy-or-sell-estate-house-to-family-washington" },
      { title: "What Taxes Apply When Selling an Inherited House in Washington?", href: "/guides/taxes-selling-inherited-house-washington" },
      { title: "What to Do With an Inherited House in Washington", href: "/guides/inherited-house-washington" },
      { title: "What To Do With the House", href: "/what-to-do-with-the-house" },
      { title: "Who Has Authority to Sell Probate Property in Washington?", href: "/guides/who-has-authority-sell-probate-property-washington" },
      { title: "What Does Probate Cost in Washington State?", href: "/guides/probate-costs-washington" },
      { title: "Who Pays a Parent's Debts After They Die in Washington State?", href: "/guides/debts-after-death-washington" },
      { title: "Scams That Target Families After a Death", href: "/articles/scams-after-a-death" },
      { title: "How to Obtain a Death Certificate in Washington State", href: "/articles/death-certificate-washington" },
      { title: "Can a Will Be Challenged in Washington State?", href: "/guides/contest-will-washington" },
    ],
  },
  {
    id: "executors-trustees",
    label: "Executors & trustees",
    landing: { href: "/executor-responsibilities-first-steps", label: "Start here: an executor's first steps" },
    pieces: [
      { title: "Can an Executor Sell Before Probate in Washington?", href: "/guides/executor-sell-house-before-probate-washington" },
      { title: "Common Executor Mistakes and How to Avoid Them", href: "/executor-responsibilities-first-steps/common-mistakes" },
      { title: "Executor's Guide", href: "/executors/executors-guide" },
      { title: "Understanding Your Legal Duties as Executor", href: "/executor-responsibilities-first-steps/legal-duties" },
      { title: "What Executors Should Do Before Selling a Home", href: "/guides/what-executors-should-do" },
      { title: "What Should an Executor Do First With a House?", href: "/guides/executor-first-steps-house" },
      { title: "What to Do With Real Estate in the Estate", href: "/executor-responsibilities-first-steps/property-decisions" },
      { title: "When You Need Extra Help", href: "/executor-responsibilities-first-steps/when-you-need-extra-help" },
      { title: "Working With Professionals", href: "/executor-responsibilities-first-steps/working-with-professionals" },
      { title: "Your First 30 Days as Executor", href: "/executor-responsibilities-first-steps/first-30-days" },
    ],
  },
  {
    id: "pricing-appraisal",
    label: "Pricing, appraisal & preparing to sell",
    pieces: [
      { title: "Appraisal vs. CMA for Estate Property", href: "/guides/appraisal-vs-cma" },
      { title: "Date-of-Death Valuation & Estate Property Appraisals", href: "/date-of-death-valuation-property-appraisals" },
      { title: "Do You Need an Appraisal Before Selling Inherited Property?", href: "/guides/appraisal-before-selling-inherited-property" },
      { title: "How Do You Price a House in a Trust or Estate?", href: "/guides/pricing-house-trust-estate" },
      { title: "Preparing a Home for Sale During a Transition", href: "/preparing-home-for-sale-during-transition" },
      { title: "Selling an Inherited House: A Licensed Broker, a Wholesaler, or a Flipper?", href: "/guides/sell-inherited-house-broker-wholesaler-flipper" },
      { title: "Should You Sell an Inherited House As-Is or Fix It First?", href: "/guides/sell-inherited-house-as-is-or-fix" },
      { title: "What Repairs Should Be Made Before Selling a Probate Home?", href: "/guides/repairs-before-selling-probate-home-washington" },
      { title: "Why Valuation Matters for Probate and Inherited Property", href: "/why-valuation-matters" },
    ],
  },
  {
    id: "planning-ahead",
    label: "Wills, powers of attorney & planning ahead",
    landing: { href: "/planning-before-a-crisis", label: "Start here: planning before a crisis" },
    pieces: [
      { title: "Do You Have a Will? What Families in Washington State Should Know", href: "/articles/do-you-have-a-will" },
      { title: "Estate Planning & Powers of Attorney", href: "/estate-planning-powers-of-attorney" },
      { title: "Family Member or Trust Company? Choosing a Trustee in Washington State", href: "/guides/choosing-a-trustee-washington" },
      { title: "How to Pass Real Estate to Your Children", href: "/articles/wills-trusts-other-options" },
      { title: "Power of Attorney and Real Estate in Washington State", href: "/power-of-attorney" },
      { title: "The Conversations Worth Having Now", href: "/planning-before-a-crisis/conversations-to-have" },
      { title: "The Legal Documents That Matter Most", href: "/planning-before-a-crisis/legal-documents" },
      { title: "The Property Questions to Think Through", href: "/planning-before-a-crisis/property-questions" },
      { title: "When a Move Seems Like It's Coming", href: "/planning-before-a-crisis/when-a-move-is-coming" },
      { title: "Why Planning Early Makes Such a Difference", href: "/planning-before-a-crisis/why-planning-early" },
      { title: "Wills and Real Estate in Washington State", href: "/wills" },
    ],
  },
  {
    id: "senior-transitions",
    label: "Helping a parent & senior transitions",
    pieces: [
      { title: "Aging in Place & Staying at Home Safely", href: "/aging-in-place-staying-home-safely" },
      { title: "Downsizing & Preparing for a Transition", href: "/downsizing-preparing-for-transition" },
      { title: "Downsizing a Senior's Home: Where to Start", href: "/senior-transitions" },
      { title: "Helping an Aging Parent", href: "/helping-an-aging-parent" },
      { title: "How Out-of-State Families Can Handle a Washington Property Sale", href: "/guides/out-of-state-families" },
      { title: "How Senior Transition Sales Differ From Ordinary Home Sales", href: "/guides/senior-transition-differences" },
      { title: "How to Sell a Parent's House to Pay for Senior Living", href: "/sell-house-fund-senior-living" },
      { title: "Can You Sell a Parent's House If They Have Dementia?", href: "/guides/sell-parents-house-dementia-washington" },
      { title: "Understanding Senior Transitions", href: "/understanding-senior-transitions" },
    ],
  },
  {
    id: "senior-housing",
    label: "Senior housing options",
    pieces: [
      { title: "Aging in Place", href: "/senior-living/aging-in-place" },
      { title: "Aging in Place With Support", href: "/articles/aging-in-place" },
      { title: "Can a Parent Afford to Stay at Home? (Worksheet)", href: "/senior-transitions/can-parent-afford-to-stay-home" },
      { title: "55+ Communities in Washington State: What Families Should Know", href: "/senior-transitions/55-plus-communities-washington" },
      { title: "Assisted Living", href: "/senior-living/assisted-living" },
      { title: "Hospice Care in Washington State", href: "/articles/hospice-care-washington" },
      { title: "How to Choose Senior Housing", href: "/articles/how-to-choose-senior-housing" },
      { title: "Independent Living", href: "/senior-living/independent-living" },
      { title: "Memory Care", href: "/senior-living/memory-care" },
      { title: "Nursing & Skilled Care", href: "/senior-living/nursing-and-skilled-care" },
      { title: "Owning a Manufactured Home on Rented Land", href: "/articles/manufactured-home-on-rented-land" },
      { title: "Priced Out of Retirement: Manufactured Homes and Rising Space Rent", href: "/articles/priced-out-of-retirement" },
      { title: "Renting a Room in a Shared Home", href: "/senior-living/shared-housing" },
      { title: "Senior Housing Options", href: "/articles/senior-housing-options" },
      { title: "Senior Housing Options Explained", href: "/senior-living-and-relocation" },
      { title: "Skilled Nursing Care", href: "/senior-living/skilled-nursing" },
      { title: "The Senior Housing Guide", href: "/articles/senior-housing-guide" },
      { title: "The Silver Tsunami Is Here", href: "/articles/silver-tsunami" },
      { title: "Understanding Housing & Care Options", href: "/understanding-housing-care-options" },
    ],
  },
  {
    id: "care-costs",
    label: "What care costs",
    landing: { href: "/cost-of-care-calculator", label: "Run the numbers: cost of care calculators" },
    pieces: [
      { title: "Affordable Senior Housing", href: "/articles/affordable-senior-housing" },
      { title: "Continuing Care Retirement Community Costs", href: "/articles/ccrc-costs" },
      { title: "Independent Living Costs", href: "/articles/independent-living-costs" },
      { title: "Memory Care Costs", href: "/articles/memory-care-costs" },
      { title: "Senior Housing Costs", href: "/articles/senior-housing-costs" },
    ],
  },
  {
    id: "facing-foreclosure",
    label: "Behind on the mortgage",
    landing: { href: "/facing-foreclosure", label: "Start here: Facing Foreclosure" },
    pieces: [
      { title: "Free Help and the Deadlines That Matter", href: "/facing-foreclosure/free-help-and-deadlines" },
      { title: "Ways to Keep the Home", href: "/facing-foreclosure/keeping-the-home" },
      { title: "Selling Before the Sale", href: "/facing-foreclosure/selling-before-the-sale" },
      { title: "Avoiding Foreclosure Scams", href: "/facing-foreclosure/avoiding-scams" },
      { title: "How Long Does Foreclosure Take in Washington State?", href: "/facing-foreclosure/how-long-does-foreclosure-take-washington" },
      { title: "How long after a Notice of Trustee's Sale is the sale in Washington?", href: "/facing-foreclosure/can-i-stop-a-trustees-sale-washington" },
      { title: "When is it too late to catch up on missed payments in Washington?", href: "/facing-foreclosure/what-is-a-notice-of-default-washington" },
      { title: "Can I Stop a Trustee's Sale in Washington State?", href: "/facing-foreclosure/reverse-mortgage-foreclosure-property-taxes" },
      { title: "What is the last day to stop a foreclosure sale by catching up in Washington?", href: "/facing-foreclosure/sell-house-during-foreclosure-washington" },
    ],
  },
  {
    id: "long-term-care",
    label: "Long-term care",
    landing: { href: "/long-term-care", label: "Start here: understanding long-term care" },
    pieces: [
      { title: "How to Choose Between Care Settings: A Guide for Washington State Families", href: "/long-term-care/how-to-choose-care-settings" },
      { title: "Medicaid & Long-Term Care in Washington State: What Families Need to Know", href: "/long-term-care/medicaid-and-long-term-care" },
      { title: "Medicaid and the Family Home in Washington State", href: "/long-term-care/medicaid-and-the-family-home" },
      { title: "Medicare vs. Medicaid in Washington State", href: "/medicare-vs-medicaid" },
      { title: "How to Choose Someone to Help You With Medicare", href: "/choosing-a-medicare-agent" },
      { title: "Nursing Homes in Washington State: What Families Need to Know", href: "/long-term-care/nursing-homes" },
      { title: "Planning Your Hospital Discharge: A Guide for Washington State Families", href: "/long-term-care/hospital-discharge-planning" },
      { title: "Short-Term Nursing Home Stays in Washington State: What Families Need to Know", href: "/long-term-care/short-term-nursing-home-stays" },
      { title: "The Nurse Delegation Program in Washington State: What Families Need to Know", href: "/long-term-care/nurse-delegation" },
      { title: "WA Cares Fund: How WA Cares Fits Into Long-Term Care Planning and Housing Decisions", href: "/long-term-care/wa-cares" },
    ],
  },
  {
    id: "reference",
    label: "Getting oriented & reference",
    pieces: [
      { title: "Building Your Professional Team", href: "/building-your-professional-team" },
      { title: "Frequently Asked Questions About Probate Real Estate", href: "/faq" },
      { title: "Gray Divorce and Your Home: What Washington State Couples Need to Know", href: "/gray-divorce" },
      { title: "How the Process Works", href: "/how-the-process-works" },
    ],
  },
];

/**
 * "New on the site" (Dec 24, 2026): the newest pieces, shown first on the library
 * page so a new article is visible the day it goes live. Newest first; keep three
 * or four. Each must also be in a group above.
 */
/* thumb: a small 192x256 copy of img for the homepage list (Dec 27, 2026: the full covers
   were about 150 KB each for a 96px picture). Make one for each new entry. */
export interface NewGuide { title: string; href: string; date: string; blurb: string; img?: string; thumb?: string }
export const NEW_GUIDES: NewGuide[] = [
  {
    title: "Do You Have a Will?",
    href: "/articles/do-you-have-a-will",
    date: "2026-12-28",
    blurb: "What a will does and can't do in Washington State, what happens without one, and what it costs.",
    img: "/do-you-have-a-will-cover.webp",
    thumb: "/do-you-have-a-will-cover-thumb.webp",
  },
  {
    title: "How to Obtain a Death Certificate in Washington State",
    href: "/articles/death-certificate-washington",
    date: "2026-12-28",
    blurb: "Where to order, long form or short form, what it costs and how many copies to get.",
    img: "/death-certificate-washington-cover.webp",
    thumb: "/death-certificate-washington-cover-thumb.webp",
  },
  {
    title: "Scams That Target Families After a Death",
    href: "/articles/scams-after-a-death",
    date: "2026-12-28",
    blurb: "How scammers find grieving families, the warning signs, and what to do before anyone pays.",
    img: "/scams-after-a-death-cover.webp",
    thumb: "/scams-after-a-death-cover-thumb.webp",
  },
  {
    title: "Priced Out of Retirement",
    href: "/articles/priced-out-of-retirement",
    date: "2026-12-23",
    blurb: "When owning your home is no longer enough: rising space rent and seniors in manufactured home communities.",
    img: "/priced-out-of-retirement-cover.webp",
    thumb: "/priced-out-of-retirement-cover-thumb.webp",
  },
  {
    title: "Owning a Manufactured Home on Rented Land",
    href: "/articles/manufactured-home-on-rented-land",
    date: "2026-12-23",
    blurb: "Lot rent rules, selling, inheriting, living trusts and the 55+ rule in Washington State.",
    img: "/manufactured-home-on-rented-land-cover.webp",
    thumb: "/manufactured-home-on-rented-land-cover-thumb.webp",
  },
];

/** "What's going on?" buttons on the library page: each shows only its groups. */
export const LIBRARY_SITUATIONS: { label: string; groups: string[] }[] = [
  { label: "Someone died", groups: ["probate-inherited", "executors-trustees", "pricing-appraisal"] },
  { label: "Mom or Dad needs care", groups: ["senior-transitions", "senior-housing", "care-costs", "long-term-care"] },
  { label: "Inherited a house", groups: ["probate-inherited", "pricing-appraisal"] },
  { label: "Planning ahead", groups: ["planning-ahead", "senior-housing"] },
  { label: "Behind on the mortgage", groups: ["facing-foreclosure"] },
];

export const GUIDE_COUNT = GUIDE_LIBRARY.reduce((n, g) => n + g.pieces.length, 0);

/** The homepage claim ("110+" with 114 guides): the count rounded down to the nearest 10,
 *  so it grows on its own as guides are added (Dec 18, 2026; it had been fixed at 90). */
export const HOMEPAGE_GUIDE_CLAIM = Math.floor(GUIDE_COUNT / 10) * 10;

/** The same library as static HTML, for the build-time prerender that crawlers read. */
export function guideLibraryHtml(esc: (s: string) => string): string {
  return GUIDE_LIBRARY.map(
    (g) =>
      `<h2 style="font-size:1.3rem;margin-top:24px;margin-bottom:8px">${esc(g.label)}</h2>` +
      (g.landing ? `<p style="margin:0 0 8px"><a href="${g.landing.href}" style="color:#1a365d">${esc(g.landing.label)}</a></p>` : "") +
      `<ul style="margin:0 0 12px;padding-left:20px;line-height:1.8">${g.pieces.map((p) => `<li><a href="${p.href}" style="color:#1a365d">${esc(p.title)}</a></li>`).join("")}</ul>`
  ).join("");
}
