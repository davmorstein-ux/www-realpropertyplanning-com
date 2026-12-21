/**
 * EVERY REDIRECT ON THE SITE, in one list (Sept 27, 2026).
 *
 * Until now each redirect was a <Navigate> route in src/App.tsx, which only
 * works once the page's JavaScript runs: the server answered "200 OK" for an
 * old address and the browser then moved. Search engines treat that as a soft
 * redirect at best. Now:
 *   - the build writes this list to dist/_redirects, which the host serves as
 *     real permanent (301) redirects before any page loads;
 *   - App.tsx renders the same list as <Navigate> routes, for in-app links.
 * Change a redirect here and both follow. src/test/redirects.test.ts checks
 * that no redirect points at another redirect, and that no address is both a
 * page and a redirect.
 *
 * Plain literals on purpose: scripts/check-sitemap.mjs reads this file with a
 * regular expression, and a person should be able to read it at a glance.
 * Paths with ":name" parts are pattern redirects; both Netlify and Cloudflare
 * support that syntax in _redirects.
 *
 * No React, relative imports only: vite.config.ts imports this in Node.
 */

export interface SiteRedirect {
  from: string;
  to: string;
}

export const REDIRECTS: SiteRedirect[] = [
  /* One "Find a Professional" page (Nov 1, 2026, David). Three older pages
     each called themselves Find a Professional or Professionals & Services;
     the header, phone menu and homepage now agree on /featured-professionals,
     with /building-your-professional-team as its "who do I need?" guide. */
  { from: "/resources", to: "/featured-professionals" },
  { from: "/professionals", to: "/featured-professionals" },
  { from: "/professionals-services", to: "/featured-professionals" },
  /* Two leftover tile pages from the old site (Nov 1, 2026), reachable only
     from the site map and still in the old wording. */
  { from: "/roles", to: "/executors" },
  { from: "/planning", to: "/planning-before-a-crisis" },
  /* Family-facing adult family home guides moved out of AFH Club (which is
     for home operators) into the senior living section, Oct 4, 2026. */
  { from: "/afh-club/what-is-an-adult-family-home", to: "/senior-living/what-is-an-adult-family-home" },
  { from: "/afh-club/choosing-an-adult-family-home", to: "/senior-living/choosing-an-adult-family-home" },
  /* AFH Management Companies page retired Oct 9, 2026 (owner's decision): it
     featured one company, whose owner is now listed in the Find a Professional
     grid under AFH Management. */
  { from: "/afh-club/management-companies", to: "/afh-club/find-a-professional" },
  /* Plan Ahead page renamed Oct 23, 2026 (owner's decision): the site never
     speaks as "we", and that now includes its addresses. */
  { from: "/planning-before-a-crisis/how-we-can-help", to: "/planning-before-a-crisis/how-this-site-helps" },
  /* RoomAndCare.com page removed Sept 30, 2026 (owner's decision): it was only ever a
     "coming soon" placeholder that search engines could index. */
  { from: "/long-term-care/finding-care-roomandcare", to: "/long-term-care" },
  /* Translated pages retired Sept 30, 2026 (owner's decision: 241 views in 90 days,
     nearly all 0-second visits). Each old address goes to its English page. */
  { from: "/es", to: "/" },
  { from: "/es/afh-club", to: "/afh-club" },
  { from: "/es/contact", to: "/contact" },
  { from: "/es/cost-of-care-calculator", to: "/cost-of-care-calculator" },
  { from: "/es/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/es/senior-transitions", to: "/senior-transitions" },
  { from: "/es/cost-of-care-calculator/:careSlug", to: "/cost-of-care-calculator/:careSlug" },
  { from: "/ro", to: "/" },
  { from: "/ro/afh-club", to: "/afh-club" },
  { from: "/ro/contact", to: "/contact" },
  { from: "/ro/cost-of-care-calculator", to: "/cost-of-care-calculator" },
  { from: "/ro/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/ro/senior-transitions", to: "/senior-transitions" },
  { from: "/ro/cost-of-care-calculator/:careSlug", to: "/cost-of-care-calculator/:careSlug" },
  { from: "/ti", to: "/" },
  { from: "/ti/afh-club", to: "/afh-club" },
  { from: "/ti/contact", to: "/contact" },
  { from: "/ti/cost-of-care-calculator", to: "/cost-of-care-calculator" },
  { from: "/ti/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/ti/senior-transitions", to: "/senior-transitions" },
  { from: "/ti/cost-of-care-calculator/:careSlug", to: "/cost-of-care-calculator/:careSlug" },
  { from: "/tl", to: "/" },
  { from: "/tl/afh-club", to: "/afh-club" },
  { from: "/tl/contact", to: "/contact" },
  { from: "/tl/cost-of-care-calculator", to: "/cost-of-care-calculator" },
  { from: "/tl/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/tl/senior-transitions", to: "/senior-transitions" },
  { from: "/tl/cost-of-care-calculator/:careSlug", to: "/cost-of-care-calculator/:careSlug" },
  { from: "/vi", to: "/" },
  { from: "/vi/afh-club", to: "/afh-club" },
  { from: "/vi/contact", to: "/contact" },
  { from: "/vi/cost-of-care-calculator", to: "/cost-of-care-calculator" },
  { from: "/vi/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/vi/senior-transitions", to: "/senior-transitions" },
  { from: "/vi/cost-of-care-calculator/:careSlug", to: "/cost-of-care-calculator/:careSlug" },
  { from: "/zh-cn", to: "/" },
  { from: "/zh-cn/afh-club", to: "/afh-club" },
  { from: "/zh-cn/contact", to: "/contact" },
  { from: "/zh-cn/cost-of-care-calculator", to: "/cost-of-care-calculator" },
  { from: "/zh-cn/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/zh-cn/senior-transitions", to: "/senior-transitions" },
  { from: "/zh-cn/cost-of-care-calculator/:careSlug", to: "/cost-of-care-calculator/:careSlug" },
  { from: "/zh-tw", to: "/" },
  { from: "/zh-tw/afh-club", to: "/afh-club" },
  { from: "/zh-tw/contact", to: "/contact" },
  { from: "/zh-tw/cost-of-care-calculator", to: "/cost-of-care-calculator" },
  { from: "/zh-tw/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/zh-tw/senior-transitions", to: "/senior-transitions" },
  { from: "/zh-tw/cost-of-care-calculator/:careSlug", to: "/cost-of-care-calculator/:careSlug" },
  { from: "/client-stories", to: "/testimonials" },
  { from: "/helping-aging-parents", to: "/helping-an-aging-parent" },
  { from: "/out-of-state-families", to: "/guides/out-of-state-families" },
  { from: "/senior-placement", to: "/senior-living-advisors" },
  { from: "/executors/power-of-attorney-guide", to: "/power-of-attorney" },
  { from: "/executors/trustees-guide", to: "/trustees" },
  { from: "/attorneys/for-divorce-attorneys", to: "/for-divorce-attorneys" },
  { from: "/for-attorneys/probate-attorneys", to: "/for-probate-attorneys" },
  { from: "/for-attorneys/estate-planning-attorneys", to: "/for-estate-planning-attorneys" },
  { from: "/for-attorneys/elder-law-attorneys", to: "/for-elder-law-attorneys" },
  { from: "/for-attorneys/family-law-attorneys", to: "/for-family-law-attorneys" },
  { from: "/for-attorneys/divorce-attorneys", to: "/for-divorce-attorneys" },
  { from: "/for-attorneys/real-estate-attorneys", to: "/real-estate-attorneys" },
  { from: "/professionals/cpas", to: "/for-cpas" },
  { from: "/guides", to: "/guides-and-resources" },
  { from: "/resources/senior-move-managers", to: "/senior-move-managers" },
  { from: "/about-david-stein", to: "/about" },
  { from: "/about-platform", to: "/about" },
  { from: "/kirkland-probate-estate-real-estate", to: "/king-county" },
  { from: "/redmond-probate-estate-real-estate", to: "/king-county" },
  { from: "/renton-probate-estate-real-estate", to: "/king-county" },
  { from: "/kent-probate-estate-real-estate", to: "/king-county" },
  { from: "/federal-way-probate-estate-real-estate", to: "/king-county" },
  { from: "/auburn-probate-estate-real-estate", to: "/king-county" },
  { from: "/marysville-probate-estate-real-estate", to: "/snohomish-county" },
  { from: "/yakima-probate-estate-real-estate", to: "/yakima-county" },
  { from: "/kennewick-probate-estate-real-estate", to: "/benton-county" },
  { from: "/richland-probate-estate-real-estate", to: "/benton-county" },
  { from: "/pasco-probate-estate-real-estate", to: "/franklin-county" },
  { from: "/cities-we-serve", to: "/counties" },
  /* Old addresses Google Search Console reported as "Soft 404" (Nov 2, 2026):
     they used to load the app's not-found screen with status 200. */
  { from: "/afh-club/afh-resources", to: "/afh-club/resources" },
  { from: "/professionals/estate-planning-attorneys", to: "/for-estate-planning-attorneys" },
  { from: "/guides/executor-sell-before-probate", to: "/guides/executor-sell-house-before-probate-washington" },
  { from: "/guides/who-has-authority-sell-probate-property", to: "/guides/who-has-authority-sell-probate-property-washington" },
  { from: "/guides/heirs-disagree-selling", to: "/guides/heirs-disagree-selling-house" },
  { from: "/guides/how-to-move-elderly-parents", to: "/guides/senior-transition-differences" },
  { from: "/senior-housing-transitions", to: "/senior-transitions" },
  { from: "/where-to-start", to: "/my-plan" },
  { from: "/clallam-county", to: "/counties" },
  /* Old /cities/<city> addresses go to that city's own page when one exists
     (Nov 2, 2026 audit: /cities/seattle landed on the county list). Exact
     entries are written before the patterns below, so they win. */
  { from: "/cities/seattle", to: "/seattle-probate-estate-real-estate" },
  { from: "/cities/seattle/:serviceSlug", to: "/seattle-probate-estate-real-estate" },
  { from: "/cities/bellevue", to: "/bellevue-probate-estate-real-estate" },
  { from: "/cities/bellevue/:serviceSlug", to: "/bellevue-probate-estate-real-estate" },
  { from: "/cities/tacoma", to: "/tacoma-probate-estate-real-estate" },
  { from: "/cities/tacoma/:serviceSlug", to: "/tacoma-probate-estate-real-estate" },
  { from: "/cities/everett", to: "/everett-probate-estate-real-estate" },
  { from: "/cities/everett/:serviceSlug", to: "/everett-probate-estate-real-estate" },
  { from: "/cities/olympia", to: "/olympia-probate-estate-real-estate" },
  { from: "/cities/olympia/:serviceSlug", to: "/olympia-probate-estate-real-estate" },
  { from: "/cities/bellingham", to: "/bellingham-probate-estate-real-estate" },
  { from: "/cities/bellingham/:serviceSlug", to: "/bellingham-probate-estate-real-estate" },
  { from: "/cities/spokane", to: "/spokane-probate-estate-real-estate" },
  { from: "/cities/spokane/:serviceSlug", to: "/spokane-probate-estate-real-estate" },
  { from: "/cities/vancouver", to: "/vancouver-wa-probate-estate-real-estate" },
  { from: "/cities/vancouver/:serviceSlug", to: "/vancouver-wa-probate-estate-real-estate" },
  { from: "/cities/vancouver-wa", to: "/vancouver-wa-probate-estate-real-estate" },
  { from: "/cities/vancouver-wa/:serviceSlug", to: "/vancouver-wa-probate-estate-real-estate" },
  { from: "/cities/:citySlug", to: "/counties" },
  { from: "/cities/:citySlug/:serviceSlug", to: "/counties" },
  { from: "/probate-sales", to: "/probate-estate-sales" },
  { from: "/services", to: "/probate-estate-sales" },
  { from: "/services/probate-estate-sales", to: "/probate-estate-sales" },
  { from: "/services/senior-transitions", to: "/senior-transitions" },
  { from: "/services/downsizing-services", to: "/senior-transitions" },
  { from: "/services/executor-support", to: "/executors" },
  { from: "/services/attorney-fiduciary-support", to: "/for-attorneys" },
  { from: "/services/valuation-guidance", to: "/why-valuation-matters" },
  { from: "/services/preparing-home-for-sale", to: "/probate-estate-sales" },
  { from: "/services/divorce-related-home-sales", to: "/for-divorce-attorneys" },
  { from: "/services/trust-estate-property-sales", to: "/trustees" },
  { from: "/insights", to: "/guides-and-resources" },
  { from: "/insights/first-steps-inherited-house-washington", to: "/guides/executor-first-steps-house" },
  { from: "/insights/out-of-state-inherited-house-help", to: "/guides/out-of-state-families" },
  { from: "/insights/out-of-state-executor-case-study", to: "/guides/out-of-state-families" },
  { from: "/insights/estate-property-sale-timeline", to: "/guides/how-long-sell-probate-property" },
  { from: "/insights/estate-property-cleanout-before-sale", to: "/guides/repairs-before-selling-probate-home-washington" },
  { from: "/insights/empty-house-before-selling", to: "/guides/repairs-before-selling-probate-home-washington" },
  { from: "/insights/pricing-inherited-property-differences", to: "/guides/pricing-house-trust-estate" },
  { from: "/insights/sell-inherited-house-without-repairs", to: "/guides/sell-inherited-house-as-is-or-fix" },
  { from: "/insights/family-disagreement-selling-house", to: "/guides/heirs-disagree-selling-house" },
  { from: "/insights/sell-or-keep-inherited-property", to: "/guides/sell-inherited-house-as-is-or-fix" },
  { from: "/insights/estate-property-mistakes", to: "/guides/what-executors-should-do" },
  { from: "/insights-guidance/how-does-probate-real-estate-work-in-washington", to: "/guides/how-probate-real-estate-works" },
  { from: "/insights-guidance/how-to-move-elderly-parents-safely-and-respectfully", to: "/guides/senior-transition-differences" },
  { from: "/how-to-move-elderly-parents", to: "/guides/senior-transition-differences" },
  { from: "/executors/learn-more", to: "/executors" },
  { from: "/trustees/learn-more", to: "/trustees" },
  { from: "/for-attorneys/learn-more", to: "/for-attorneys" },
  { from: "/for-cpas/learn-more", to: "/for-cpas" },
  { from: "/for-financial-planners/learn-more", to: "/for-financial-planners" },
  { from: "/realtor/learn-more", to: "/realtor" },
  { from: "/real-estate-appraiser/learn-more", to: "/real-estate-appraiser" },
  { from: "/senior-move-managers/learn-more", to: "/senior-transitions" },
  { from: "/professional-referral-resource", to: "/join-the-network" },
  { from: "/professional-network", to: "/building-your-professional-team" },
  { from: "/building-your-trusted-professional-team", to: "/building-your-professional-team" },
  { from: "/attorney-referral", to: "/for-attorneys" },
  { from: "/for-referral-partners", to: "/join-the-network" },
  { from: "/for-professionals", to: "/featured-professionals" },
  { from: "/for-senior-living-professionals", to: "/professionals/senior-housing-advisors" },
  { from: "/senior-estate-services", to: "/senior-transitions" },
  { from: "/transition-resources", to: "/senior-transitions" },
  { from: "/how-we-work", to: "/how-the-process-works" },
  { from: "/cpas", to: "/for-cpas" },
  { from: "/financial-planning", to: "/for-financial-planners" },
  { from: "/senior-living", to: "/senior-living-and-relocation" },
  { from: "/lenders-financing", to: "/lenders-and-financing-specialists" },
  { from: "/afh-club/afh-cost-calculator", to: "/afh-club/calculators" },
  { from: "/afh-club/cost-by-location", to: "/adult-family-home-costs" },
  { from: "/afh-club/homes/kirkland-ne-140th-street", to: "/afh-club/homes/kirkland" },
  { from: "/afh-marketplace", to: "/afh-club/listings" },

  /* Counties: one page per county, at /<county>-county (the address the Service
     Areas page links to). /counties/<county> served the same page at a second
     address until Sept 27, 2026, which search engines saw as duplicates. */
  { from: "/counties/king", to: "/king-county" },
  { from: "/counties/king-county", to: "/king-county" },
  { from: "/service-areas/king-county", to: "/king-county" },
  { from: "/king-county-probate-estate-real-estate", to: "/king-county" },
  { from: "/counties/snohomish", to: "/snohomish-county" },
  { from: "/counties/snohomish-county", to: "/snohomish-county" },
  { from: "/service-areas/snohomish-county", to: "/snohomish-county" },
  { from: "/snohomish-county-probate-estate-real-estate", to: "/snohomish-county" },
  { from: "/counties/pierce", to: "/pierce-county" },
  { from: "/counties/pierce-county", to: "/pierce-county" },
  { from: "/service-areas/pierce-county", to: "/pierce-county" },
  { from: "/pierce-county-probate-estate-real-estate", to: "/pierce-county" },
  { from: "/counties/kitsap", to: "/kitsap-county" },
  { from: "/counties/kitsap-county", to: "/kitsap-county" },
  { from: "/service-areas/kitsap-county", to: "/kitsap-county" },
  { from: "/kitsap-county-probate-estate-real-estate", to: "/kitsap-county" },
  { from: "/counties/skagit", to: "/skagit-county" },
  { from: "/counties/skagit-county", to: "/skagit-county" },
  { from: "/service-areas/skagit-county", to: "/skagit-county" },
  { from: "/skagit-county-probate-estate-real-estate", to: "/skagit-county" },
  { from: "/counties/thurston", to: "/thurston-county" },
  { from: "/counties/thurston-county", to: "/thurston-county" },
  { from: "/service-areas/thurston-county", to: "/thurston-county" },
  { from: "/thurston-county-probate-estate-real-estate", to: "/thurston-county" },
  { from: "/counties/whatcom", to: "/whatcom-county" },
  { from: "/counties/whatcom-county", to: "/whatcom-county" },
  { from: "/service-areas/whatcom-county", to: "/whatcom-county" },
  { from: "/whatcom-county-probate-estate-real-estate", to: "/whatcom-county" },
  { from: "/counties/clark", to: "/clark-county" },
  { from: "/counties/clark-county", to: "/clark-county" },
  { from: "/service-areas/clark-county", to: "/clark-county" },
  { from: "/clark-county-probate-estate-real-estate", to: "/clark-county" },
  { from: "/counties/spokane", to: "/spokane-county" },
  { from: "/counties/spokane-county", to: "/spokane-county" },
  { from: "/service-areas/spokane-county", to: "/spokane-county" },
  { from: "/spokane-county-probate-estate-real-estate", to: "/spokane-county" },
  { from: "/counties/benton", to: "/benton-county" },
  { from: "/counties/benton-county", to: "/benton-county" },
  { from: "/service-areas/benton-county", to: "/benton-county" },
  { from: "/benton-county-probate-estate-real-estate", to: "/benton-county" },
  { from: "/counties/yakima", to: "/yakima-county" },
  { from: "/counties/yakima-county", to: "/yakima-county" },
  { from: "/service-areas/yakima-county", to: "/yakima-county" },
  { from: "/yakima-county-probate-estate-real-estate", to: "/yakima-county" },
  { from: "/counties/franklin", to: "/franklin-county" },
  { from: "/counties/franklin-county", to: "/franklin-county" },
  { from: "/service-areas/franklin-county", to: "/franklin-county" },
  { from: "/franklin-county-probate-estate-real-estate", to: "/franklin-county" },
  { from: "/counties/cowlitz", to: "/cowlitz-county" },
  { from: "/counties/cowlitz-county", to: "/cowlitz-county" },
  { from: "/service-areas/cowlitz-county", to: "/cowlitz-county" },
  { from: "/cowlitz-county-probate-estate-real-estate", to: "/cowlitz-county" },
  { from: "/counties/grays-harbor", to: "/grays-harbor-county" },
  { from: "/counties/grays-harbor-county", to: "/grays-harbor-county" },
  { from: "/service-areas/grays-harbor-county", to: "/grays-harbor-county" },
  { from: "/grays-harbor-county-probate-estate-real-estate", to: "/grays-harbor-county" },
  { from: "/counties/island", to: "/island-county" },
  { from: "/counties/island-county", to: "/island-county" },
  { from: "/service-areas/island-county", to: "/island-county" },
  { from: "/island-county-probate-estate-real-estate", to: "/island-county" },
  { from: "/counties/jefferson", to: "/jefferson-county" },
  { from: "/counties/jefferson-county", to: "/jefferson-county" },
  { from: "/service-areas/jefferson-county", to: "/jefferson-county" },
  { from: "/jefferson-county-probate-estate-real-estate", to: "/jefferson-county" },
  { from: "/counties/lewis", to: "/lewis-county" },
  { from: "/counties/lewis-county", to: "/lewis-county" },
  { from: "/service-areas/lewis-county", to: "/lewis-county" },
  { from: "/lewis-county-probate-estate-real-estate", to: "/lewis-county" },
  { from: "/counties/mason", to: "/mason-county" },
  { from: "/counties/mason-county", to: "/mason-county" },
  { from: "/service-areas/mason-county", to: "/mason-county" },
  { from: "/mason-county-probate-estate-real-estate", to: "/mason-county" },
  { from: "/counties/pacific", to: "/pacific-county" },
  { from: "/counties/pacific-county", to: "/pacific-county" },
  { from: "/service-areas/pacific-county", to: "/pacific-county" },
  { from: "/pacific-county-probate-estate-real-estate", to: "/pacific-county" },
  { from: "/counties/san-juan", to: "/san-juan-county" },
  { from: "/counties/san-juan-county", to: "/san-juan-county" },
  { from: "/service-areas/san-juan-county", to: "/san-juan-county" },
  { from: "/san-juan-county-probate-estate-real-estate", to: "/san-juan-county" },
  { from: "/counties/skamania", to: "/skamania-county" },
  { from: "/counties/skamania-county", to: "/skamania-county" },
  { from: "/service-areas/skamania-county", to: "/skamania-county" },
  { from: "/skamania-county-probate-estate-real-estate", to: "/skamania-county" },
  { from: "/counties/wahkiakum", to: "/wahkiakum-county" },
  { from: "/counties/wahkiakum-county", to: "/wahkiakum-county" },
  { from: "/service-areas/wahkiakum-county", to: "/wahkiakum-county" },
  { from: "/wahkiakum-county-probate-estate-real-estate", to: "/wahkiakum-county" },
  /* AFH listings that expired or were cancelled (Oct 3, 2026). NWMLS IDX rules do not
     allow expired or withdrawn listings to be displayed, so their pages were removed. */
  /* edmonds-nwmls-2496559 was here; the listing came back on the market Oct 4, 2026 and was re-added Oct 18. */
  { from: "/afh-club/listings/auburn-nwmls-2541949", to: "/afh-club/listings" },
  { from: "/afh-club/listings/bellevue-nwmls-2482928", to: "/afh-club/listings" },
  { from: "/afh-club/listings/federal-way-nwmls-2551807", to: "/afh-club/listings" },
  { from: "/afh-club/listings/kennewick-nwmls-2552319", to: "/afh-club/listings" },
  { from: "/afh-club/listings/edmonds-nwmls-2471335", to: "/afh-club/listings" },
  { from: "/afh-club/listings/puyallup-nwmls-2497783", to: "/afh-club/listings" },
  { from: "/afh-club/listings/milton-nwmls-2536730", to: "/afh-club/listings" },
  /* Expired Oct 8, 2026; removed Oct 18 (owner: a 3-bedroom house, not an AFH listing). */
  { from: "/afh-club/listings/edmonds-nwmls-2566847", to: "/afh-club/listings" },
  /* /terminology retired Oct 4, 2026: its terms were merged into the Washington probate
     glossary, with statute citations. */
  { from: "/terminology", to: "/probate-glossary" },
  /* /grey-divorce merged into /gray-divorce Oct 4, 2026 (near-duplicate pages; Question Map step 8). */
  { from: "/grey-divorce", to: "/gray-divorce" },
  /* /senior-living/power-of-attorneys merged into /power-of-attorney Oct 4, 2026 (two pages answering the same questions; its FAQ moved over; Question Map step 8). */
  { from: "/senior-living/power-of-attorneys", to: "/power-of-attorney" },
  /* /guides/probate-house-sale-timeline-washington merged into /guides/how-long-sell-probate-property Oct 4, 2026 (same question; Question Map step 8). */
  { from: "/guides/probate-house-sale-timeline-washington", to: "/guides/how-long-sell-probate-property" },
  /* /guides/estate-property-repairs-before-sale merged into /guides/repairs-before-selling-probate-home-washington Oct 4, 2026 (two what-to-fix pages; Question Map step 8). */
  { from: "/guides/estate-property-repairs-before-sale", to: "/guides/repairs-before-selling-probate-home-washington" },
  /* /senior-living/assisted-living-communities merged into /senior-living/assisted-living Oct 4, 2026 (the care-type page set keeps one assisted living page; its cost calculator moved over; Question Map step 8). */
  { from: "/senior-living/assisted-living-communities", to: "/senior-living/assisted-living" },
  /* "What Should We Do First?" retired Oct 20, 2026 (David's go on the
     visitor-journey review): a second copy of the homepage tiles with ten
     options, two of them duplicates, and none for planning ahead, reached
     only from the Plan Ahead hub's "Not sure where to start?". My Real
     Property Plan answers that question; the hub now links there. */
  { from: "/what-should-we-do-first", to: "/my-plan" },
  // Oct 21, 2026: renamed the same day it was added (David: no "hoarding").
  { from: "/hoarding-biohazard-cleanup", to: "/afh-club/water-mold-fire-cleanup" },
  // Nov 22, 2026 (David): these two belong to AFH Club only.
  { from: "/bookkeeping-services", to: "/afh-club/bookkeeping-services" },
  { from: "/water-mold-fire-cleanup", to: "/afh-club/water-mold-fire-cleanup" },
  /* AFH listings that expired or were cancelled (2026-12-01). Removed under NWMLS IDX rules. */
  { from: "/afh-club/listings/lynnwood-nwmls-2510101", to: "/afh-club/listings" },
  { from: "/afh-club/listings/mukilteo-nwmls-2503566", to: "/afh-club/listings" },
  { from: "/afh-club/listings/puyallup-nwmls-2533607", to: "/afh-club/listings" },
  { from: "/afh-club/listings/auburn-nwmls-2510524", to: "/afh-club/listings" },
  { from: "/afh-club/listings/lakewood-nwmls-2532876", to: "/afh-club/listings" },
  { from: "/afh-club/listings/tacoma-nwmls-2557892", to: "/afh-club/listings" },
  { from: "/afh-club/listings/marysville-nwmls-2525884", to: "/afh-club/listings" },
  { from: "/afh-club/listings/marysville-nwmls-2504821", to: "/afh-club/listings" },
  { from: "/afh-club/listings/ferndale-nwmls-2521076", to: "/afh-club/listings" },
  { from: "/afh-club/listings/tacoma-nwmls-2569461", to: "/afh-club/listings" },
  { from: "/afh-club/listings/des-moines-nwmls-2590294", to: "/afh-club/listings" },
  { from: "/afh-club/listings/edmonds-nwmls-2496559", to: "/afh-club/listings" },
  /* AFH listings that expired or were cancelled (2026-12-21). Removed under NWMLS IDX rules. */
  { from: "/afh-club/listings/bonney-lake-nwmls-2539328", to: "/afh-club/listings" },
];

/** Where a path finally lands after redirects. Link to this, never to a retired
 *  address: a link that redirects wastes a crawl hop (Oct 8, 2026 audit). */
export const currentPath = (p: string): string => {
  let out = p;
  for (let i = 0; i < 5; i++) {
    const hit = REDIRECTS.find((r) => r.from === out);
    if (!hit) break;
    out = hit.to;
  }
  return out;
};
