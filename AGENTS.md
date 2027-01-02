# Working on this repository: read this first

For any AI assistant or developer. Keep it current and short; detailed rules live in
`src/AGENTS.md` (site overview, CSS overrides, mobile), `src/pages/AGENTS.md` (adding a
page checklist) and `src/data/AGENTS.md` (single sources of truth, content rules, verified
facts). Read the one for the area you touch.

## What this is
`realpropertyplanning.com`: a neutral educational hub (probate, inherited property, estate
sales, senior housing) plus AFH Club for Washington adult family homes. React + TS + Vite +
Tailwind. `main` deploys straight to the live site, no staging (Cloudflare since Nov 1, 2026: every push to main is built and published by `.github/workflows/deploy-cloudflare.yml` in about 4 minutes; Lovable's Publish button no longer affects the live site; see `docs/cloudflare-move.md`). A build step in
`vite.config.ts` prerenders static HTML per route; crawlers read that, so SEO changes must
exist in the prerendered output. The repository is public.

## Ground rules (several assistants have write access)
1. `main` is production; build and test before pushing.
2. One writer at a time: read `git log -15` and recent diffs first; never revert or "tidy" a recent change you do not understand.
3. Unless the owner asked in this session to push to `main`, use a branch and PR. Never force-push.
4. Do not rewrite for style; odd lines are often deliberate workarounds (see `src/AGENTS.md`).
5. Verify facts against primary sources before publishing; an AI summary is not a source.
6. When ambiguous, ask the owner. He prefers direct assessments and complete replacement files.

## Commands
```sh
npm run build                     # vite build + prerender (~4 min); must pass before any push
npm test                          # vitest; must pass
node scripts/check-sitemap.mjs    # every live route in public/sitemap.xml, alphabetical
npx tsc --noEmit -p tsconfig.app.json
```
- If `npm ci` 403s (private registry), use `npm install --no-package-lock --registry https://registry.npmjs.org`; do not commit lockfile changes.
- The build regenerates `supabase/functions/mcp/index.ts` from `src/lib/mcp`. If you did not touch `src/lib/mcp` or `src/data/featuredProfessionals.ts`, discard that change; if you did, commit it and run `npx lovable-mcp-extract-manifest`.
- Two things keep that generated file passing the platform's `deno check`: the root `deno.json` (it turns `noImplicitAny` off, because the bundler strips every annotation) and the `asResult` pass-through in `src/lib/mcp/data.ts` (without it the emitted tool results say `type: string` where the SDK needs the literal `"text"`). Both fail the same way — the whole function stops building — so never drop either one.
- The MCP server is public with no sign-in, on purpose: every tool is read-only and returns only what is already on the public site, and outside AI assistants must be able to call it. A sign-in requirement added as a "security fix" on Oct 5, 2026 locked them all out and was reverted the same day at the owner's call. Do not add `auth` unless a tool ever exposes something private.
- The Tailwind `Unexpected "section"` build warning is harmless.
- Every indexable route needs a prerendered page (an entry in `ROUTE_METADATA` in `vite.config.ts`, or a generated route list). A route without one is served the **homepage HTML** to crawlers — homepage title and canonical — so Google files it as a copy of the homepage. The Oct 8, 2026 audit found eleven such pages (privacy, bookkeeping, legal plans, both AFH financing pages, six cost-of-care calculators). The build now prints `all N static routes have a prerendered page` or a ⚠ list; dynamic routes (`:slug`, `/*`) are not covered by that check, so add their entries by hand.
- Link to a page's current address, never one in `src/data/redirects.ts` (use `currentPath()` from that file for computed links), and never to a directory filter page with zero homes (those are not prerendered).

## AFH listing push alerts ("Real Plan" home-screen app, Oct 18, 2026)
- Feed: `src/data/afhAlerts.ts` → `dist/afh-alert-feed.json` at build. It must never carry a listing's address, price, photo or beds (NWMLS; same rule as `src/lib/aiData.ts`); `src/test/afhAlerts.test.ts` fails if it does.
- Sending: `supabase/functions/push-check` (pg_cron every 15 min, diffs the LIVE feed, so alerts follow the deploy). Sign-ups: `supabase/functions/push-subscribe`; box: `src/components/AFHPushAlerts.tsx`; browser side `src/lib/pushAlerts.ts`; `public/sw.js` has no fetch handler on purpose (never cache pages).
- Web Push is hand-written on Web Crypto (`_shared/webpush.ts`); the npm `web-push` package needs Node ECDH that Deno lacks. Tests decrypt its output independently.
- Keys: public key in `src/lib/pushAlerts.ts` and `supabase/functions/_shared/vapid.ts` (must match); private key only in the Supabase secret `VAPID_PRIVATE_KEY`. Replacing the pair cancels every subscription.
- More than 12 changes in one publish are saved without sending (treated as a data update). Adding a past sale for the sold page sends nothing.

## Double-pulse click effect (Oct 20, 2026)

- What pulses is decided by `pulseHost()` in `src/lib/pulseTargets.ts`: `data-pulse`, a short class list, and a shape rule (any other link or button in <main> at least 100x32 with its own fill, border, shadow or picture, not a text link in a sentence, not a form/menu/accordion/toggle control). Add `data-pulse` to force one in and it gives two gentle heartbeats when clicked; internal links navigate after the pulse. The shared `<Button>` adds `data-pulse` itself for full-size variants. One listener in `src/components/PulseNavigator.tsx` does it sitewide; never copy animation code into a component. `data-no-pulse` opts an element out; header and footer never pulse.
- Timing and scale are set ONLY in `src/index.css` (`--rpp-pulse-duration` 900ms, `--rpp-pulse-scale` 1.03, `--rpp-pulse-easing`). The script reads the duration from there.
- Not for text links, form fields, dropdowns, checkboxes or small controls. Reduced-motion visitors get no animation and no delay. Approved by David on the homepage tiles and rolled out sitewide Oct 20, 2026. The keyframes animate the `scale` property, not `transform`, because several tiles set transform with !important.
- The site never speaks as "we" or "I" (David, Oct 20, 2026); see the wording rules before writing copy.

## Page endings and professionals (Oct 20, 2026)

- "People who help with this": `src/data/topicProfessionals.ts` is the one map (page path → 1-3 categories). The three homepage paths place the box in their own layouts; every other guide gets it from `GuideProfessionals`, placed once in `DisclaimerSection` and `ExecutorSubPageLayout`, so listing a path is enough. Rules (tests enforce): no attorneys on estate/probate pages until a probate attorney is listed; real estate & appraisal only on property topics; a page that lists an attorney must not say "does not refer clients to attorneys" (use "The site doesn't make referrals. The people listed below are ones the site's founder has met in person.").
- `/ai/pages.json` text for the guided paths comes from the page as rendered at build (`sectionsFromRenderedHtml` in `src/lib/aiData.ts`), because their text lives in components, not ROUTE_METADATA. Hubs and choice pages stay without sections on purpose.
- GA4 `next_step_click`: mark a related-reading or professionals block with `data-track-block="<name>"` and its link clicks are counted (siteTracking.ts; keep the privacy page in step).

## My Real Property Plan (/my-plan, Oct 18, 2026)
- Questions, rules, wording and every link: `src/data/myPlan.ts` only; `src/pages/MyPlan.tsx` just renders. `src/test/myPlan.test.ts` builds every answer combination and fails on any link that isn't a live route or that redirects.
- No AI, never gated (owner's decisions). Answers live in the URL fragment only; never send them to analytics, MailerLite or anywhere (care and Medicaid answers). Family side only; AFH buyers go to AFH Club.
- Newsletter offers after results: `src/components/ResultSignup.tsx` (care-cost and remodel pages). Keep source tags generic (no care type).

## Buttons: flat navy (Oct 21, 2026)

One look for every button: solid #1B3A6B, white text, gently rounded, no
gradient, shine or shadow. Hover #142c52. Secondary buttons: white with a
navy outline and navy text (`variant="outline3d"`, `.article-resource-btn`).
On a dark band, a button is white with navy text, never navy on navy.
`variant="gold"` and `"navy3d"` in src/components/ui/button.tsx are the flat
navy style (names kept for the call sites). The global
`main a[class*="btn"]` / `[class*="cta"]` rule in index.css is navy too, so a
class name holding "btn" on a dark band needs its own white override.
Maroon (#6b1b22 / #7f1d1d) is retired; do not bring it back for buttons.
Dec 15, 2026 (David): pills are filled navy #0D3A76 (hover #082A57) with white words and an arrow, like the header Get Connected pill (send arrow there and on Send; a plain right arrow elsewhere). The garnet outlined `.gold-cta` / `.article-resource-btn` pills and the homepage pills became navy. Garnet #8F1A2B stays for line icons, small links and the homepage "Life"; do not use it for buttons.

## Hero images: homepage, plus one photo band per topic section (Oct 28, 2026)

Only the homepage has a full hero image. The one exception, chosen by the owner
on Oct 28, 2026: pages that a topic dropdown (Estate & Probate, Senior
Transitions, Find a Professional, Guides & Tools) links to show that section's
long, narrow photo band (150px computers, 130px phones) with the page title on
it, then the section tabs. It replaces the dark title band there. Four photos,
one per section, in `src/assets/section-bands/`; rules and page lists in
`src/lib/sectionStrip.ts`; drawn by `HeroBandTitle` (or the header, for the eight
custom-header pages). AFH Club's photo hero is its own landing page and stays.
Do not add any other hero image to a layout or page.

## Tile hover: no marching ants (Oct 21, 2026)

The marching-ants hover is retired sitewide (index.css "CALM HOVER" block
switches off every ant ::before). Clickable tiles lift 2px on hover, computers
only, and a bordered tile's border turns navy with a soft shadow. The double
pulse is the click feedback. Do not add dashed or animated borders to tiles.

## Colour: maroon fully retired (Oct 21, 2026)

The retired maroon family (#6b1b22, #7f1d1d, #7f2028, #721d24, #481216 and
relatives) was switched to navy #1B3A6B (deep #142c52) in text, borders and
accents across ~100 files, and the `--gold` theme variable (which held the
maroon despite its name) is now navy, so `text-gold` / `border-gold` render
navy. Light accent text on dark bands is pale blue #c9d6ea. Kept on purpose:
the brick-red door colour #B0352A (brand), the category colours (#8A4214,
#246044, #25597e, #662D56, #883f20), the calculators' own accents, and the
deep reds that mean "sold", "no" or a warning.

## Global spacing (Oct 21, 2026)

index.css sets h1-h4 `margin-bottom: 0.5em !important` (was 0.4rem) and p
`margin-bottom: 1rem !important` (was 0.6rem). These still override inline and
Tailwind margins on headings and paragraphs, so a component that needs tight
rows must opt out with its own class (see `li.rpp-dir-row` on the AFH
directory). Body text in main keeps line-height 1.7.

## Readable text (Oct 22, 2026, David: "Nowhere on the site should small light grey text be the case")

Reading text in main is at least 16px and near-black (#1c1917). index.css
"READABLE TEXT FLOOR" raises inline 10-15.5px sizes, small Tailwind sizes,
fine-print class patterns (*-small, *-fine, *-meta) and listed component
classes; dark-grey text colours in the source were changed to #1c1917. Do not
add grey body text or text under 16px. Short uppercase eyebrow labels (14px,
bold, navy) are the one exception. The card rule that shrinks headings inside
"card"/"tile" classes now skips headings that set their own size.

## Helping an Aging Parent: simplified layout (Oct 22, 2026)
- Wording and images approved by the site owner: `src/lib/aging-parent-simple.ts` (plain title, short answer, three steps per topic page; plain label and photo per hub choice; the sixth hub button "Not sure where to start?" goes to /my-plan).
- Images: `src/assets/aging-parent/` — no people, faces, hands or lettering in any of them. Step images 480px WebP, hub images 800x600 WebP.
- `ChoiceFlowPage.tsx` renders photo buttons (two per row) and topic pages as: short answer, "What to do now" steps, one Next button + "Or talk to someone", the professionals box, then "More on this" with the full original text in `<details>` (kept in the HTML for search engines and AI tools). The 1-2-3 stepper is gone.
- Styles: "AGING PARENT SIMPLE LAYOUT" at the end of index.css. Class names start `apf-` and must not contain card/cta/btn/tile/section.
- After editing either flow file, run `node scripts/build-aging-parent-routes.mjs` (h1 = plain title, description = short answer).
- Same pattern is planned next for the Estate, Plan Ahead and Professional paths.

## Navigation: one menu, one front door, "you are here" (Nov 1, 2026)
- `src/lib/primaryNav.ts` is the only menu list: laptop dropdowns AND the phone drawer (WaterfallNav) read it. `items` is the menu (about ten each); optional `strip` is the fuller topic list for the section tabs and site map. Doorway pages with their own layout are in `STRIP_SKIP` (src/lib/sectionStrip.ts).
- One front door each: estate = `/estate-probate-inherited-property`, find a professional = `/featured-professionals` (its "who do I need?" guide is `/building-your-professional-team`). `/resources`, `/professionals`, `/professionals-services`, `/roles`, `/planning` are redirects now; never link to them.
- Breadcrumb line under the header: `src/components/Breadcrumbs.tsx`, trail from the site maps (`src/lib/breadcrumbs.ts`). Not shown on the homepage, on pages with section tabs, or on the two flow-chart guides (they have their own).
- City probate pages: `src/data/cityProbatePages.ts`; county pages link them.

## Google Analytics: production host only (Nov 2, 2026)
GA4 `G-0X2GPKCW65` is set up in the `ga-gate` block of `index.html` and starts only when the host is exactly `realpropertyplanning.com` and the browser does not declare automation (`navigator.webdriver`, HeadlessChrome, Lighthouse, PageSpeed). Previews and copies (Lovable, pages.dev, workers.dev, localhost) send nothing. `gtag()` is always defined so custom events never throw. `src/test/gaGate.test.ts` runs the real script; keep the marker comments. Audit and background: the "GA4 Audit: realpropertyplanning.com" doc (Nov 2, 2026). Never add a second tag or ID.

## Audit fixes (Nov 2, 2026)
- FAQ markup must match visible text. Questions for a page without its own FAQ section live in `src/data/routeFaqs.ts`; `<RouteFAQ />` shows them (placed before DisclaimerSection) and vite.config.ts builds the FAQPage markup from the same list. When a route's `faq` in ROUTE_METADATA reworded a question the page already shows, use the page's exact wording.
- AFH Medicaid wording lives ONLY in `src/data/afh/medicaidWording.ts` (owner-approved): a home with the base contract "holds a DSHS Medicaid contract, so it can accept Medicaid payment. Ask the home whether it has a Medicaid opening." Never write "accepts Medicaid" as a promise of a bed.
- Old /cities/<city> addresses go to the matching city page (src/data/redirects.ts); everything else under /cities/ still goes to /counties.
- No "Last updated" dates from git: history before Aug 23, 2026 is one import commit, and sitewide edits touch page files. Dates come only from articleRecords.ts after a real review.
- Unknown addresses return a real 404 (wrangler.jsonc `not_found_handling: "404-page"`, dist/404.html written in vite.config.ts). Every route must therefore have its own built file; a route that only works client-side would now answer 404. Retired addresses get a redirect in src/data/redirects.ts.

## Lovable-hosted files (`*.asset.json`) — do not use (Nov 19, 2026)

Files uploaded through Lovable's editor arrive as `name.ext.asset.json` pointers to `/__l5e/assets-v1/...`, which only Lovable's host served. Since the Nov 1 move to Cloudflare those addresses return nothing (headshots, logos and 20 article narrations were silently missing until Nov 19). All 50 were recovered as real files beside their `.asset.json` and every import now points at the real file. Import images and audio as normal files from `src/assets/` (or `public/`); if a new `.asset.json` appears, download the file it points to and import that instead.

## Homepage "B2" (Dec 10, 2026; on branch preview/home-b2 until David says to merge)
- Live file is `src/pages/RPPHomeV4.tsx`. `RPPHomeV3.tsx` is the previous homepage, kept so App.tsx can be switched back; notes elsewhere about V3's tiles, bands and hero describe that older page.
- White page, no tinted boxes, one garnet button colour (#8F1A2B), AFH Club green. Phones first (over 80% of visitors). The "four tiles on the first phone screen" goal was dropped because it made the page look congested.
- The homepage-only header and footer looks are `HOME_HEADER_CSS` (Header.tsx) and `HOME_FOOTER_CSS` (Footer.tsx). Other pages are unchanged.
- When a tile photo changes, change its description in `en.json` (`funnel.tiles.*.imgAlt`) too: three had gone stale.
- Hero (Dec 15, 2026, branch preview/home-field-hero until David says to merge): licensed iStock photo (daughter between her parents in a field) replaces the door. The sky is whitened in the image files (`src/assets/hero/hero-field-*.webp`, master edited from his download), so re-edit any replacement photo the same way. "Life," is Kaushan Script (self-hosted, declared in index.html); the rest is DM Sans. Element names (`rpp-door-hero`, `data-door`, `#rpp-hero-image` inside `<picture>`) are kept because HomeTileIntro and the preload code in vite.config.ts look for them.

## Form mail runs on the site's Cloudflare Worker (Jan 2, 2027)
- Contact, Share Your Experience and the AFH Caregiver Board send through `src/lib/sendForm.ts` to `/api/send-message` (`worker/formMail.js`, tests in `src/test/formMail.test.ts`). It deploys with the site. Secrets live only in Cloudflare (Worker `realpropertyplanning`, Settings, Variables and Secrets): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`.
- Without the secrets it answers 503 and the page falls back to the old Supabase function (`send-contact-email`, in Lovable's Supabase account). Remove the fallback once the Worker has been sending for a while.
- Never drop a message silently (August 2026: autofill tripped the hidden field for twelve days). Doubtful messages are delivered, marked "[possible spam]".
- Senders get a fixed thank-you email with none of their own text in it. Share Your Experience goes to info@ and the brokerage inbox.
- Adding a secret in Cloudflare's dashboard builds on the newest uploaded version, which can be a preview. Do it right after a deploy of main, with no preview pushed in between.
- Still on that Supabase account: newsletter-subscribe, push-subscribe, push-check, mcp.
