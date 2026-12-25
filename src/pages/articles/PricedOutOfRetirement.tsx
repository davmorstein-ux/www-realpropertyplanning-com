import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BackToArticles from "@/components/BackToArticles";
import BackToResources from "@/components/BackToResources";
import DisclaimerSection from "@/components/DisclaimerSection";
import RelatedResourcesSection from "@/components/RelatedResourcesSection";
import HeroBandTitle from "@/components/HeroBandTitle";
import ArticleCover from "@/components/ArticleCover";
import AuthorByline from "@/components/AuthorByline";
import { articleSchema } from "@/lib/schema";
import { Link } from "react-router-dom";
import { QuizProvider, QuizQuestions, QuizAnswers, type QuizQuestion } from "@/components/QuickQuiz";

/**
 * Priced Out of Retirement (Dec 23, 2026). A signed feature in the founder's own
 * first-person voice: the one agreed exception to the site's no-"I" rule.
 * The former clients and their community stay unnamed. The reasons other homes
 * were for sale come from the couple and are attributed to them; rising rent is
 * never presented as the cause of every sale.
 * The waiting-list box is dated and meant to be updated on its own.
 */

const sectionBase = "py-14 md:py-20";
const contentWrap = "container px-6 lg:px-8";
const proseWrap = "max-w-3xl mx-auto";
const h2Class = "font-serif text-2xl md:text-3xl font-semibold text-foreground mt-10 mb-5";
const pClass = "text-muted-foreground text-[17px] md:text-lg leading-[1.8] mb-5 last:mb-0";
const leadClass = "font-serif text-xl md:text-2xl text-foreground/90 leading-[1.6] mb-8 italic";
const hrClass = "my-10 border-t border-border";
const inlineLink = "text-gold font-semibold underline underline-offset-2 hover:text-gold/80 transition-colors";
const ulClass = "list-disc pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2";
const olClass = "list-decimal pl-6 mb-5 text-muted-foreground text-[17px] md:text-lg leading-[1.8] space-y-2";

const TABLE_CSS = `
.rpp-po-table { width: 100%; border-collapse: collapse; margin: 0 0 20px; font-size: 16px; }
.rpp-po-table th, .rpp-po-table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e4e0da; vertical-align: top; }
.rpp-po-table th { color: #1c1917; font-weight: 700; background: #faf8f5; }
.rpp-po-table td { color: #44403c; }
.rpp-po-table td:first-child { white-space: nowrap; }
.rpp-po-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
.rpp-po-box { border: 1px solid #d9dede; border-radius: 12px; background: #fafaf8; padding: 20px 22px; margin: 28px 0; }
.rpp-po-box h3 { font-weight: 700; font-size: 18px; color: #1c1917; margin: 0 0 12px; }
@media (max-width: 640px) { .rpp-po-table { font-size: 15px; } .rpp-po-table th, .rpp-po-table td { padding: 8px 8px; } }
`;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={inlineLink}>{label}</a>
);

const RCW = (cite: string) => `https://app.leg.wa.gov/rcw/default.aspx?cite=${cite}`;

const relatedResources = [
  { title: "Owning a Manufactured Home on Rented Land", href: "/articles/manufactured-home-on-rented-land" },
  { title: "Affordable Senior Housing", href: "/articles/affordable-senior-housing" },
  { title: "Senior Housing Options", href: "/articles/senior-housing-options" },
  { title: "Wills, Trusts, and Other Options", href: "/articles/wills-trusts-other-options" },
  { title: "Aging Life Care Managers", href: "/aging-life-care-managers" },
  { title: "Senior Move Managers", href: "/senior-move-managers" },
];

const quiz: QuizQuestion[] = [
  {
    q: "True or false: Washington State caps manufactured home lot rent increases at 5% a year for most communities.",
    options: ["True", "False"],
    answer: 0,
    explain: "True. Since May 2025, most communities can raise lot rent no more than 5% in any 12-month period (RCW 59.20.370). But a cap controls how fast rent rises, not whether a senior on a fixed income can afford it.",
  },
  {
    q: "When a manufactured home is sold, can the community raise the buyer's rent by more than 5%?",
    options: ["No, never", "Yes, once, at the first renewal, if the buyer was told before the sale", "Yes, any time it wants"],
    answer: 1,
    explain: "The law allows a one-time increase not subject to the 5% cap at the first renewal after the transfer, as long as the buyer was notified before the sale (RCW 59.20.380). A buyer who expects it may pay less for the home.",
  },
  {
    q: "About how long is the estimated wait for the Snohomish County housing authority's senior and disabled housing program?",
    options: ["About 6 months", "1 to 2 years", "7 to 9 years or more"],
    answer: 2,
    explain: "The Housing Authority of Snohomish County estimates 7 to 9 years or more from the date of application. A senior who can no longer afford the rent usually needs a solution in months.",
  },
];

const jsonLd = articleSchema({
  headline: "Priced Out of Retirement: When Owning Your Home Is No Longer Enough",
  description:
    "What rising space rent means for seniors who own manufactured homes on leased land in Washington State: the rent cap, resale value, waiting lists, and where people can go.",
  url: "/articles/priced-out-of-retirement",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  about: ["Manufactured homes", "Space rent", "Lot rent", "Senior housing", "55+ communities", "Washington State"],
});

const PricedOutOfRetirement = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="Priced Out of Retirement: Manufactured Homes, Rising Space Rent and Seniors in Washington State"
        description="Seniors who own manufactured homes on leased land in Washington State face rising space rent. What the 5% rent cap does and doesn't do, resale value, waiting lists and options."
        jsonLd={jsonLd}
        ogImage="https://realpropertyplanning.com/priced-out-of-retirement-cover.webp"
      />
      <style>{TABLE_CSS}</style>
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{"Priced Out of Retirement"}</HeroBandTitle>

        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <QuizProvider questions={quiz}>
            <article className={proseWrap}>
              <ArticleCover src="/priced-out-of-retirement-cover.webp" alt="Cover art: Priced Out of Retirement, a manufactured home porch with two empty chairs in a 55+ community" width={930} height={1240} />
              <p className={leadClass}>
                When owning your home is no longer enough to secure your retirement: what rising space rent means for seniors in Washington State's manufactured home communities.
              </p>
              <p className={pClass + " text-[15px] md:text-base"}>
                A personal account from the founder of Real Property Planning, a Washington State licensed real estate broker and certified residential appraiser.
              </p>

              <hr className={hrClass} />

              <p className={pClass}>
                Not long ago, I visited a retired couple whose home I had helped sell about a year earlier. After the sale, they lived in a temporary apartment for a while, then bought a manufactured home in a 55+ community in south King County. They own the home outright. They rent the land under it, and that rent is now about $1,500 a month, on top of electricity, repairs and everything else that comes with owning a home.
              </p>
              <p className={pClass}>
                They live on a fixed income, and they had questions I could not answer on the spot. What happens to the home if they both pass away? Should they put it in a living trust? And what happens to people in the park who can no longer keep up with the rising rent?
              </p>
              <p className={pClass}>
                They told me something else that stayed with me. Some neighbors who have lived there for years started out paying about $700 a month. Today they pay about $1,500, the same as the couple, and the rent keeps going up every year. At 5% a year, $1,500 becomes about $2,000 in six years. Many of those long-time residents live on fixed incomes that have not kept up, and they are the ones being priced out. The couple knows that if they stay long enough, the same thing could happen to them.
              </p>
              <p className={pClass}>
                As I drove through the community, I counted at least ten homes with "For Sale" signs. The couple told me the reasons varied. Some owners had moved on to assisted living. One or two had passed away. Others could no longer afford to stay after the rent increases.
              </p>
              <p className={pClass}>
                Those who were priced out are the ones I keep thinking about. How many seniors in Washington State bought a manufactured home believing they had secured affordable housing for retirement, and are now wondering whether they can afford to stay?
              </p>
              <p className={pClass}>And if they can't, where are they supposed to go?</p>
              <p className={pClass + " italic text-[15px] md:text-base"}>
                The couple's names and their community are not identified, and some details have been changed to protect their privacy.
              </p>

              <QuizQuestions />

              <hr className={hrClass} />

              <h2 className={h2Class}>Affordable housing is not the same as secure housing</h2>
              <p className={pClass}>
                In most manufactured home communities, residents own their homes but rent the lots they sit on. For many retirees this was a sensible plan: sell a larger house, buy a manufactured home for cash, and enjoy retirement without a mortgage, in a community of people at the same stage of life.
              </p>
              <p className={pClass}>
                Buying affordable housing and keeping it affordable for the rest of your life are two different things. The home is paid for, but the land is a monthly cost the owner does not control, for as long as they live there. And because moving a manufactured home is expensive and often impractical, the home's value depends heavily on the rent that comes with it.
              </p>
              <p className={pClass}>
                That is the contradiction at the heart of this story. A person can own their home outright, have no mortgage, have planned carefully for retirement, and still lose their housing because they can no longer afford the land beneath it.
              </p>
              <p className={pClass + " italic"}>
                For the legal details on ownership, title, rent rules and inheritance, see the companion guide,{" "}
                <Link to="/articles/manufactured-home-on-rented-land" className={inlineLink}>Owning a Manufactured Home on Rented Land</Link>.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>A rent cap is not the same as affordability</h2>
              <p className={pClass}>
                Since May 2025, Washington State has limited lot rent increases to 5% a year for most manufactured home communities ({ext(RCW("59.20.370"), "RCW 59.20.370")}). That is real protection against sudden jumps. But a cap controls how fast rent rises, not whether a household can afford it.
              </p>
              <p className={pClass}>
                <strong>Hypothetical example:</strong> space rent of $1,500 a month, rising at the 5% legal maximum each year, and retirement income of $3,000 a month, rising 2% a year. These are illustrations, not the couple's actual income and not a forecast.
              </p>
              <div className="rpp-po-scroll">
                <table className="rpp-po-table">
                  <thead>
                    <tr><th>Year</th><th>Space rent</th><th>Income</th><th>Left after rent</th><th>Rent share</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Today</td><td>$1,500</td><td>$3,000</td><td>$1,500</td><td>50%</td></tr>
                    <tr><td>Year 3</td><td>$1,736</td><td>$3,184</td><td>$1,447</td><td>55%</td></tr>
                    <tr><td>Year 5</td><td>$1,914</td><td>$3,312</td><td>$1,398</td><td>58%</td></tr>
                    <tr><td>Year 10</td><td>$2,443</td><td>$3,657</td><td>$1,214</td><td>67%</td></tr>
                  </tbody>
                </table>
              </div>
              <p className={pClass}>
                What is left must cover food, utilities, health care, insurance, property tax on the home, repairs and transportation. Even at a gentler 3% a year, rent would reach about $2,016 in ten years, or 55% of the same income.
              </p>
              <p className={pClass}>
                <strong>How does that compare with Social Security?</strong> Over the ten most recent years in the Social Security Administration's table, cost-of-living adjustments averaged about 3.4% a year, ranging from 1.3% to 8.7% ({ext("https://www.ssa.gov/oact/cola/colaseries.html", "SSA")}). Compounded, those ten increases added up to about 40%. Rent rising 5% every year for ten years adds up to about 63%.
              </p>
              <p className={pClass}>
                That comparison has limits. Washington State's rent cap did not exist for most of that period, so it is not a record of actual space rent increases. Not all retirement income gets a yearly adjustment; many pensions and annuities stay flat. And rising Medicare premiums can take part of each Social Security increase.
              </p>
              <p className={pClass}>
                Rent stabilization and housing affordability are not the same thing. A household can be fully protected by the law and still be priced out slowly.
              </p>
              <p className={pClass}>
                <strong>When a spouse dies.</strong> Affordability can also collapse overnight, with no rent increase at all. Take a hypothetical couple with Social Security benefits of $2,000 and $1,500 a month, $3,500 in total. Lot rent of $1,500 takes about 43% of their income. If one spouse dies and the survivor keeps the larger $2,000 benefit, the same rent takes 75% of their income, leaving $500 a month for everything else. Actual survivor benefits vary ({ext("https://www.ssa.gov/survivor/amount", "SSA")}), but losing one income can turn a manageable budget into an impossible one.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Asset trapped: when you can't afford to stay, and can't afford to leave</h2>
              <p className={pClass}>
                The greatest risk is not only a high monthly bill. It is being asset trapped: unable to afford to stay, unable to sell for enough, and unable to afford to move.
              </p>
              <p className={pClass}>
                No single factor causes this. It is the combination that does the damage. Rent keeps rising while retirement income lags behind. Higher rent shrinks the number of buyers who can qualify, and lowers what those buyers can pay. Financing for manufactured homes in communities is often harder to get than for houses, and rates are often higher. Homes can take longer to sell, and the owner keeps paying rent the whole time. Moving the home is rarely an option. And when the sale finally closes, the proceeds may not cover deposits and rent somewhere else, in a market with little affordable senior housing.
              </p>
              <p className={pClass}>
                <strong>How rent affects price.</strong> As an appraiser, this is the part I most want readers to understand. A buyer weighs the home price and the lot rent together. Take a buyer who can afford $2,200 a month in total. If the lot rent is $900, they have $1,300 a month for a loan payment. If the rent is $1,500, they have $700. That $600 difference is roughly $90,000 less they can borrow at 7% over 30 years, or roughly $69,000 at 8.5% over 20 years. (Hypothetical. This assumes the full $600 goes to principal and interest, with other housing costs the same. Manufactured home loan rates, terms, down payments and availability vary widely.)
              </p>
              <p className={pClass}>
                That does not mean every home will lose value, or that rent alone sets a home's price. Condition, age, location and the community itself all matter. But rent is a bigger factor than many owners realize. Many think of their home's value as what they paid, or what a neighbor's home sold for years ago. What counts is what a buyer will pay today, with today's rent attached.
              </p>
              <p className={pClass}><strong>Three numbers every owner should know:</strong></p>
              <ul className={ulClass}>
                <li>What you would actually walk away with: the likely sale price, based on recent sales in the same community, minus any loan balance, repairs, selling costs and the rent you keep paying while it sells.</li>
                <li>What it would cost to move: deposits, moving costs and the first year of housing somewhere else.</li>
                <li>How long savings and income can keep up with rising lot rent here.</li>
              </ul>
              <p className={pClass}>
                If the cost of moving is more than those net proceeds plus savings, the owner may already be close to trapped. Planning earlier gives more choices than planning later.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>The increase after a sale</h2>
              <p className={pClass}>
                One provision of the law deserves more attention than it gets. When a home is sold and the lot rental agreement transfers to the buyer, the community may make a one-time rent increase that is not subject to the 5% cap, at the first renewal after the transfer. To use it, the community must notify the buyer of this option before the final transfer of the rental agreement ({ext(RCW("59.20.380"), "RCW 59.20.380(3)")}).
              </p>
              <p className={pClass}>In other words, the current owner is protected by the 5% cap, but the next owner may not be.</p>
              <p className={pClass}><strong>Hypothetical example</strong></p>
              <div className="rpp-po-scroll">
                <table className="rpp-po-table">
                  <thead>
                    <tr><th></th><th>Current owner</th><th>Buyer, after first renewal</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Monthly space rent</td><td>$1,500</td><td>$2,000</td></tr>
                    <tr><td>Yearly space rent</td><td>$18,000</td><td>$24,000</td></tr>
                    <tr><td>Extra over 5 years</td><td>—</td><td>About $30,000 (before later increases)</td></tr>
                  </tbody>
                </table>
              </div>
              <p className={pClass}>
                A buyer who expects that increase may be willing or able to pay less for the home. So a rule that lets rent reset when a home changes hands may also lower the seller's price, and the seller is often a senior trying to leave.
              </p>
              <p className={pClass}><strong>Open questions, not conclusions</strong></p>
              <ul className={ulClass}>
                <li>How often do Washington State communities use this option?</li>
                <li>How large are the increases when they do?</li>
                <li>Do buyers understand the notice before they commit?</li>
                <li>Does it measurably lower sale prices or lengthen time on the market?</li>
                <li>Does it make it harder for seniors to leave when they need to?</li>
              </ul>
              <p className={pClass}>
                I have not yet found comprehensive public data that answers these questions. Until there is evidence, they should stay questions, not conclusions.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Two owners, one rent</h2>
              <p className={pClass}>
                Manufactured home community owners face financial pressures of their own. They pay property taxes, insurance and utilities, and they maintain roads, water and sewer lines that in many communities are decades old. Like any property owner, they expect a reasonable return on their investment. Some argue that rent limits discourage investment and the building of new communities.
              </p>
              <p className={pClass}>
                What makes manufactured home communities unusual is that two people own two different assets, and the same rent increase can move their values in opposite directions.
              </p>
              <div className="rpp-po-scroll">
                <table className="rpp-po-table">
                  <thead>
                    <tr><th></th><th>Community owner</th><th>Home owner</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Owns</td><td>The land and infrastructure</td><td>The home</td></tr>
                    <tr><td>Higher rent means</td><td>More income</td><td>Higher housing cost</td></tr>
                    <tr><td>Effect on value</td><td>The community may be worth more</td><td>The home may be worth less</td></tr>
                  </tbody>
                </table>
              </div>
              <p className={pClass}>
                That is a structural tension, not an accusation. It exists whether the owner is a family, a large company or anyone else.
              </p>
              <p className={pClass}>
                News coverage shows what increases have looked like in some communities. In March 2025, before the rent cap took effect, OPB reported that one Cascade Park Estates resident's lot rent had gone from $525 to $1,350 over seven years, and a Woodland Park East resident's from $610 in 2017 to $1,300 ({ext("https://www.opb.org/article/2025/03/05/manufactured-home-park-residents-pray-for-relief-as-lawmakers-aim-at-rent/", "OPB")}). In the same story, Clark County Assessor Peter Van Nortwick said that when a new owner buys a park and raises rents, home values tend to drop somewhat as the market adjusts. That is one assessor's observation, not a statewide study, but it matches what an appraiser would expect. A park co-owner in the story pointed to inflation, insurance and property taxes, and said his company tries to limit increases.
              </p>
              <p className={pClass}>
                Whether corporate-owned communities raise rents differently from family-owned, nonprofit or resident-owned communities is a question for the data, and this article does not assume the answer.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Who is looking out for these seniors?</h2>
              <p className={pClass}>
                Community owners, management companies, legislators, housing authorities and senior advocates all have a part in this. The 2025 rent law was the Legislature's answer to one piece of it. Other questions are still open, and I would like to hear the answers directly from community owners and managers:
              </p>
              <ul className={ulClass}>
                <li>Do they track how rent increases affect long-time residents on fixed incomes?</li>
                <li>Do they offer hardship arrangements, payment plans or other help for residents who fall behind?</li>
                <li>Do they watch for rising numbers of homes for sale or residents leaving for financial reasons?</li>
                <li>Do corporate-owned, family-owned, nonprofit and resident-owned communities handle these situations differently?</li>
              </ul>
              <p className={pClass}>
                Some owners may already be doing more than residents know. Community owners and managers are invited to share what they do at{" "}
                <a href="mailto:info@realpropertyplanning.com" className={inlineLink}>info@realpropertyplanning.com</a>, and their responses will be reflected in future updates to this article.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Where are they supposed to go?</h2>
              <p className={pClass}>
                This is the question I keep coming back to. On paper, there are options: another community, an apartment, subsidized senior housing, moving in with family, renting a room, or a care setting. But there is a big difference between a program that exists and a place a senior on a fixed income can actually get into.
              </p>
              <p className={pClass}>
                One of the most sobering things I found in my research came from the Housing Authority of Snohomish County. For its senior and disabled housing program, it estimates the wait at "7 to 9 years, or more, from the date of application," and says its ten properties are always full. The program is for people 62 and older, or with a qualifying disability, with household income at or below half the county median ({ext("https://hasco.org/housing-solutions/hasco-programs/", "HASCO")}).
              </p>
              <p className={pClass}>
                In King County, the housing authority's subsidized housing and Housing Choice Voucher (Section 8) waiting lists were closed to new applicants at the time of writing. The voucher list was last opened by lottery in 2020, and the authority says it is not pulling new applicants from it for 2025 or 2026 ({ext("https://www.kcha.org/housing/subsidized/list-updates", "KCHA")}).
              </p>
              <p className={pClass}>
                Imagine being a senior who can no longer afford the rent on the land under your home, and learning that an affordable alternative may not open up for years. A senior who is falling behind needs a solution in months.
              </p>
              <p className={pClass}>
                A regular apartment may not solve the problem either. HUD's 2027 Fair Market Rents, which estimate what a typical modest rental costs, put a one-bedroom apartment at:
              </p>
              <div className="rpp-po-scroll">
                <table className="rpp-po-table">
                  <thead>
                    <tr><th>Area</th><th>One bedroom, per month</th><th>Share of a $3,000 income</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>King and Snohomish counties</td><td>$2,180</td><td>73%</td></tr>
                    <tr><td>Pierce County (Tacoma area)</td><td>$1,682</td><td>56%</td></tr>
                    <tr><td>Kitsap County</td><td>$1,535</td><td>51%</td></tr>
                  </tbody>
                </table>
              </div>
              <p className={pClass}>
                Source: {ext("https://www.huduser.gov/portal/datasets/fmr/fmr2027/FY2027_FMR_Schedule.pdf", "HUD FY2027 Fair Market Rents")}. These are benchmarks, not actual listings, and they include utilities. A manufactured home owner also pays utilities, insurance, taxes and repairs on top of lot rent, so the comparison is not exact. But it shows why selling the home and renting an apartment can mean giving up ownership and still paying more each month.
              </p>
              <p className={pClass}>
                None of this means every senior in financial trouble will be unable to find housing. There are other programs, providers and circumstances. But it shows why telling someone to "just move somewhere cheaper" is not a real answer.
              </p>
              <p className={pClass}>
                State relocation help has a gap, too. The Department of Commerce offers up to $11,000 for a single-section home and $17,000 for a multi-section home, but only when a community is closing ({ext("https://www.commerce.wa.gov/homeownership/relocation-assistance/", "Commerce")}). A senior who simply can't afford the rent anymore does not qualify for that program.
              </p>
              <p className={pClass}>
                The cost of moving is not only financial. A senior who leaves a community can lose friends and neighbors they have relied on for years, familiar doctors and pharmacies, transportation, and the independence of living on their own terms. An unplanned move late in life is hard on anyone's health.
              </p>

              <aside className="rpp-po-box" aria-label="Housing waiting lists at a glance">
                <h3>Housing waiting lists at a glance (as of December 23, 2026)</h3>
                <div className="rpp-po-scroll">
                  <table className="rpp-po-table">
                    <thead>
                      <tr><th>Housing authority</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>{ext("https://www.kcha.org/housing/subsidized/list-updates", "King County Housing Authority")}</td><td>Subsidized housing and voucher lists closed</td></tr>
                      <tr><td>{ext("https://hasco.org/housing-solutions/hasco-programs/", "Housing Authority of Snohomish County")}</td><td>Senior and disabled program: estimated 7 to 9 years or more</td></tr>
                      <tr><td>{ext("https://www.tacomahousing.org/housing/waitlist/waitlist-details/", "Tacoma Housing Authority")}</td><td>Lists open continuously, including a senior and disabled list; no wait time given</td></tr>
                      <tr><td>{ext("https://housingpc.org/open-waitlist/", "Housing Pierce County")}</td><td>Voucher lottery open through December 28, 2026; Orting Senior Housing list open</td></tr>
                      <tr><td>{ext("https://bremertonhousing.org/waitlists/", "Bremerton Housing Authority")}</td><td>Public housing and voucher lists closed</td></tr>
                      <tr><td>{ext("https://www.housingkitsap.org/madrona-manor", "Housing Kitsap")}</td><td>Madrona Manor (Port Orchard) lists open</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className={pClass + " text-[15px] md:text-base"}>
                  An open waiting list is a place in line, not an available apartment. Check each agency for current status.
                </p>
              </aside>

              <hr className={hrClass} />

              <h2 className={h2Class}>What happens when care becomes necessary?</h2>
              <p className={pClass}>
                Some of the homes I saw for sale belonged to people who had moved on to assisted living. That kind of move brings its own financial strain.
              </p>
              <p className={pClass}>
                When an owner moves into assisted living, an adult family home or memory care, the manufactured home doesn't sell itself. Until it does, the family may be paying for two places at once: the care setting, and the lot rent, utilities, insurance and upkeep on an empty home. If the home takes months to sell because of the rent that comes with it, that double cost can drain savings meant for care.
              </p>
              <p className={pClass}>Questions families should ask early:</p>
              <ul className={ulClass}>
                <li>Will the community allow the home to be rented while it is for sale, or at all?</li>
                <li>Does the community offer any accommodation when a resident moves to care?</li>
                <li>Could an unsold home affect eligibility for Medicaid long-term care? It can, depending on the situation, so talk to an elder law attorney before the move, not after.</li>
              </ul>

              <h2 className={h2Class}>Can the children inherit?</h2>
              <p className={pClass}>
                The couple asked what happens to their home when they're both gone, and whether a living trust makes sense. The short answer is that two different things are involved. Inheriting ownership of the home is one matter. Being allowed to live in it, in a 55+ community, is another, and that depends on the community's rules, which vary. Families should review the home's title, the rental agreement and the community's age policy, and get estate planning advice before a death occurs, not after. The companion guide,{" "}
                <Link to="/articles/manufactured-home-on-rented-land" className={inlineLink}>Owning a Manufactured Home on Rented Land</Link>, explains the details.
              </p>
              <p className={pClass}><strong>Should they put the home in a living trust?</strong></p>
              <p className={pClass}>
                This was one of the most important questions the couple asked. There is no single right answer, but a few points help frame the conversation with an estate planning attorney:
              </p>
              <ul className={ulClass}>
                <li><strong>A manufactured home on rented land is titled like a vehicle,</strong> so it counts as personal property, not real estate. In Washington State, when everything that would go through probate is worth $100,000 or less after liens and encumbrances (not counting a surviving spouse's community property share), an heir can often collect personal property with a sworn statement 40 days after the death, without opening probate, if the law's other conditions are met ({ext(RCW("11.62.010"), "RCW 11.62.010")}). For a modest estate, that can make a trust less necessary than it would be for a house.</li>
                <li><strong>A trust can still help</strong> if the estate is larger, or if the couple wants someone ready to manage or sell the home should they both need care. A durable power of attorney can also cover that.</li>
                <li><strong>Simpler options exist,</strong> such as listing both spouses as joint owners with right of survivorship on the title, or a community property agreement.</li>
                <li><strong>Things to check before deciding:</strong> how the Department of Licensing retitles a home into a trust, whether the community's rental agreement allows a trust as the owner, and that a revocable living trust does not shield the home from Medicaid.</li>
              </ul>

              <hr className={hrClass} />

              <h2 className={h2Class}>Before you buy</h2>
              <p className={pClass}>
                For anyone considering a manufactured home on leased land, the question is not only whether the price and today's rent are affordable. It is whether the arrangement will stay affordable for the rest of retirement, and how you would get out if you needed to. Before buying, ask:
              </p>
              <ul className={ulClass}>
                <li>How much has the rent gone up over the last five to ten years?</li>
                <li>What other fees come with the lot?</li>
                <li>Will your rent go up when you buy, under the increase allowed after a sale?</li>
                <li>What have homes in this community actually sold for, and how long did they take?</li>
                <li>What are the community's age rules, and what would that mean for your heirs?</li>
                <li>What would happen if you needed assisted living?</li>
              </ul>
              <p className={pClass}>
                A purchase like this deserves the same planning as any other major retirement decision: a long-term budget, an exit plan and an estate plan.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What can be done?</h2>
              <p className={pClass}>There is no single fix, but there are approaches worth knowing about, each with limits:</p>
              <ul className={ulClass}>
                <li><strong>Resident-owned communities.</strong> Residents buy the land together and control rent decisions. They still carry property taxes, loan payments and infrastructure costs, so rent doesn't disappear.</li>
                <li><strong>Nonprofit ownership and land trusts.</strong> Mission-driven owners can keep rents stable over the long term. Evergreen Habitat for Humanity, for example, plans to use state funding to buy two communities north of Vancouver ({ext("https://www.opb.org/article/2026/09/02/vancouver-habitat-humanity-mobile-home-parks/", "OPB")}). Funding for purchases like this is limited.</li>
                <li><strong>Hardship arrangements and longer rental agreements.</strong> Some owners may be willing to offer payment plans or rent predictability for long-time residents. These are voluntary.</li>
                <li><strong>Clearer information for buyers.</strong> Rent history and the possible increase after a sale, disclosed up front, would help buyers make informed decisions.</li>
                <li><strong>Earlier planning.</strong> Families who run the numbers years ahead have far more options than those who start in a crisis.</li>
                <li><strong>More affordable senior housing.</strong> Without places for seniors to go, every other solution is harder.</li>
              </ul>

              <hr className={hrClass} />

              <h2 className={h2Class}>What families can do now</h2>
              <ul className={ulClass}>
                <li><strong>Run the numbers early.</strong> Project the rent at 5% a year against expected income for the next ten years.</li>
                <li><strong>Know what the home is really worth today,</strong> based on recent sales in the same community, not the purchase price.</li>
                <li><strong>Check for a senior property tax exemption.</strong> Washington State's exemption for seniors and people with disabilities can apply to a manufactured home on rented land, if income and other rules are met ({ext("https://senior-exemption.kingcounty.gov/intro", "King County")}). It doesn't lower the lot rent, but it can lower other costs.</li>
                <li><strong>Read every rent increase notice carefully.</strong> If an increase looks wrong, the Attorney General's {ext("https://www.atg.wa.gov/manufactured-housing-dispute-resolution-program", "Manufactured Housing Dispute Resolution Program")} can help: 1-866-924-6458.</li>
                <li><strong>Before selling, ask the community in writing</strong> what the buyer's rent will be.</li>
                <li><strong>Don't fall behind on rent without getting advice</strong> from the community, the Attorney General's program or legal aid.</li>
                <li><strong>Get free guidance.</strong> In King County, {ext("https://www.communitylivingconnections.org/", "Community Living Connections")} (1-844-348-5464) helps older adults and families find resources. Statewide, start with {ext("https://wa211.org/", "Washington 211")}.</li>
                <li><strong>Plan for care and inheritance now,</strong> while there is time to choose.</li>
              </ul>

              <hr className={hrClass} />

              <QuizAnswers />

              <h2 className={h2Class}>Share your experience</h2>
              <p className={pClass}>
                This is a subject I intend to keep following, including what is happening to rents, resale values and time on the market in these communities. If you own a manufactured home on leased land, are helping a parent who does, or work with residents or community owners, I would like to hear from you at{" "}
                <a href="mailto:info@realpropertyplanning.com" className={inlineLink}>info@realpropertyplanning.com</a>.
              </p>

              <h2 className={h2Class}>A final thought</h2>
              <p className={pClass}>
                I left that community thinking about more than home values, rental agreements or inheritance law. I was thinking about the people who live there.
              </p>
              <p className={pClass}>
                They worked, saved, raised families and made decisions they believed would carry them through retirement. For many of them, buying a manufactured home was a sensible choice. It offered independence, community and a retirement without a mortgage.
              </p>
              <p className={pClass}>
                But for some, the home they bought to protect their retirement could become a burden they struggle to escape.
              </p>
              <p className={pClass}>
                The conversation about affordable housing has to include not only helping people find a home, but helping them stay in the homes they already own. The question is not only whether community owners have the legal right to raise rents. It is whether this kind of housing can keep providing the security so many seniors depend on.
              </p>
              <p className={pClass}>And it brings me back to the question that started all of this:</p>
              <p className={pClass + " font-serif text-xl md:text-2xl text-foreground"}>Where are these people supposed to go?</p>

              <hr className={hrClass} />

              <p className={pClass + " text-[15px] md:text-base italic"}>
                This article is general information, not legal or financial advice. Laws change; check the current rules or talk to an attorney before acting. Last reviewed December 2026.
              </p>
            </article>
            </QuizProvider>
          </div>
        </section>

        <AuthorByline context="care" />
        <BackToArticles />
        <RelatedResourcesSection resources={relatedResources} />
        <DisclaimerSection />
      </main>
      <BackToResources />
      <Footer />
    </div>
  );
};

export default PricedOutOfRetirement;
