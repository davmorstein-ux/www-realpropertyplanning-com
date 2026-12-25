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

/**
 * Owning a Manufactured Home on Rented Land (Dec 23, 2026). The reference guide
 * that goes with the feature "Priced Out of Retirement". Every legal point links
 * to the statute or an official page; points that depend on a family's facts
 * (back rent after a death, abandonment, Medicaid) send the reader to an
 * attorney rather than stating a rule.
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

const TABLE_CSS = `
.rpp-mh-table { width: 100%; border-collapse: collapse; margin: 0 0 20px; font-size: 16px; }
.rpp-mh-table th, .rpp-mh-table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e4e0da; vertical-align: top; }
.rpp-mh-table th { color: #1c1917; font-weight: 700; background: #faf8f5; }
.rpp-mh-table td { color: #44403c; }
.rpp-mh-table td:first-child { white-space: nowrap; }
.rpp-mh-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
@media (max-width: 640px) { .rpp-mh-table { font-size: 15px; } .rpp-mh-table th, .rpp-mh-table td { padding: 8px 8px; } }
`;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={inlineLink}>{label}</a>
);
const RCW = (cite: string) => `https://app.leg.wa.gov/rcw/default.aspx?cite=${cite}`;

const relatedResources = [
  { title: "Priced Out of Retirement", href: "/articles/priced-out-of-retirement" },
  { title: "Wills, Trusts, and Other Options", href: "/articles/wills-trusts-other-options" },
  { title: "Affordable Senior Housing", href: "/articles/affordable-senior-housing" },
  { title: "Senior Housing Options", href: "/articles/senior-housing-options" },
  { title: "Aging Life Care Managers", href: "/aging-life-care-managers" },
];

const jsonLd = articleSchema({
  headline: "Owning a Manufactured Home on Rented Land: A Guide for Seniors and Families in Washington State",
  description:
    "How manufactured home ownership on leased land works in Washington State: the 5% lot rent cap and its exemptions, selling, inheriting, the 55+ rule, and options when staying no longer works.",
  url: "/articles/manufactured-home-on-rented-land",
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  about: ["Manufactured homes", "Lot rent", "Mobile home parks", "Inherited property", "55+ communities", "Washington State"],
});

const ManufacturedHomeRentedLand = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        ogType="article"
        title="Owning a Manufactured Home on Rented Land in Washington State: Lot Rent, Selling and Inheriting"
        description="A guide for seniors and families in Washington State: the 5% lot rent cap and exemptions, selling or inheriting a manufactured home on leased land, the 55+ rule, and your options."
        jsonLd={jsonLd}
        ogImage="https://realpropertyplanning.com/manufactured-home-on-rented-land-cover.webp"
      />
      <style>{TABLE_CSS}</style>
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{"Owning a Manufactured Home on Rented Land"}</HeroBandTitle>

        <section className={sectionBase + " bg-background"}>
          <div className={contentWrap}>
            <article className={proseWrap}>
              <ArticleCover src="/manufactured-home-on-rented-land-cover.webp" alt="Cover art: Owning a Manufactured Home on Rented Land, a kitchen table with a calculator, key and papers" width={930} height={1240} />
              <p className={leadClass}>
                A guide for seniors and families in Washington State.
              </p>

              <h2 className={h2Class}>The short answer</h2>
              <p className={pClass}>
                In most manufactured home communities, the owner owns the home but rents the land under it. That means two costs move together: the monthly lot rent, and what the home is worth to the next buyer, who will have to pay that rent too. Washington State limits lot rent increases to 5% in any 12-month period for most communities, but there are exemptions, including a one-time increase that can apply after a home is sold. Before buying, selling, inheriting or deciding to stay, families should know these rules and run the numbers on the rent, not just the home.
              </p>
              <p className={pClass}>
                For the human side of this, see{" "}
                <Link to="/articles/priced-out-of-retirement" className={inlineLink}>Priced Out of Retirement</Link>.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>How ownership works</h2>
              <p className={pClass}>A manufactured home in a community is owned one way and the land another way.</p>
              <ul className={ulClass}>
                <li><strong>The home is personal property.</strong> In Washington State it is titled through the Department of Licensing, much like a vehicle, unless it has been made part of land the owner also owns ({ext(RCW("46.12.700"), "RCW 46.12.700")}).</li>
                <li><strong>The land is rented.</strong> The owner signs a lot rental agreement with the community. That relationship is governed by the Manufactured/Mobile Home Landlord-Tenant Act ({ext(RCW("59.20"), "chapter 59.20 RCW")}).</li>
                <li><strong>Moving the home is rarely practical.</strong> Moving costs can run into the tens of thousands of dollars, older homes may not survive a move, and many communities do not accept older homes. In practice, most homes stay where they are and sell in place.</li>
              </ul>
              <p className={pClass}>
                This arrangement can be an affordable way to own a home, and many residents value the community, the space and the independence. The trade-off is that the owner controls the home but not the cost of the land under it.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Why lot rent matters to the home's value</h2>
              <p className={pClass}>
                A buyer looks at the total monthly cost: the loan payment on the home plus the lot rent. The higher the lot rent, the less a buyer can pay for the home itself.
              </p>
              <p className={pClass}><strong>Hypothetical example (not a real property).</strong> Two identical homes sit in two communities. A buyer can afford $2,200 a month for housing.</p>
              <div className="rpp-mh-scroll">
                <table className="rpp-mh-table">
                  <thead><tr><th></th><th>Home A</th><th>Home B</th></tr></thead>
                  <tbody>
                    <tr><td>Monthly lot rent</td><td>$900</td><td>$1,500</td></tr>
                    <tr><td>Left for the home payment</td><td>$1,300</td><td>$700</td></tr>
                  </tbody>
                </table>
              </div>
              <p className={pClass}>
                The buyer of Home B has $600 a month less to put toward the home. At 7% over 30 years, that is about $90,000 less the buyer can borrow; at 8.5% over 20 years, about $69,000. Loan terms for manufactured homes vary. The homes are the same; the rent makes the difference.
              </p>
              <p className={pClass}>
                <strong>The same math works against a long-time owner.</strong> A second hypothetical: lot rent of $1,000 a month rising at the 5% legal maximum every year, and an income of $2,500 a month rising 2% a year.
              </p>
              <div className="rpp-mh-scroll">
                <table className="rpp-mh-table">
                  <thead><tr><th>Year</th><th>Lot rent</th><th>Income</th><th>Rent share</th></tr></thead>
                  <tbody>
                    <tr><td>Today</td><td>$1,000</td><td>$2,500</td><td>40%</td></tr>
                    <tr><td>Year 5</td><td>$1,276</td><td>$2,760</td><td>46%</td></tr>
                    <tr><td>Year 10</td><td>$1,629</td><td>$3,047</td><td>53%</td></tr>
                  </tbody>
                </table>
              </div>
              <p className={pClass}>
                The 5% figure is the most rent could legally rise in a community covered by the cap. It is not a prediction; many communities raise rent by less. But on a fixed income, even increases within the law can add up faster than income does.
              </p>
              <p className={pClass}>
                <strong>Appraiser's note:</strong> when valuing a home in a leased-land community, the most useful comparisons are recent sales in the same community or in communities with similar lot rents. A sale from a community with much lower rent can overstate what a home will bring.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>What Washington State law says about rent increases</h2>
              <p className={pClass}>
                Since May 7, 2025, Washington State has limited lot rent increases for manufactured and mobile home owners ({ext(RCW("59.20.370"), "RCW 59.20.370")}).
              </p>
              <p className={pClass}><strong>The basic rules</strong></p>
              <ul className={ulClass}>
                <li>Lot rent can go up no more than 5% in any 12-month period.</li>
                <li>No increase is allowed in the first 12 months of a tenancy.</li>
                <li>The community must give written notice at least three months before an increase takes effect ({ext(RCW("59.20.090"), "RCW 59.20.090")}). The notice must use the state's required form and give the facts behind any exemption the community claims. A 2026 law (SHB 2452) updated how these notices are served.</li>
                <li>The limit covers rent and other recurring or periodic charges in the rental agreement, not only the base rent.</li>
              </ul>
              <p className={pClass}><strong>Exemptions</strong> ({ext(RCW("59.20.380"), "RCW 59.20.380")})</p>
              <ul className={ulClass}>
                <li><strong>Regulated affordable housing:</strong> lots owned by a public housing authority, public development authority or nonprofit where other programs already limit rents.</li>
                <li><strong>A community bought for preservation:</strong> for 12 months after a qualified sale to an eligible organization committed to long-term affordability, rent can rise above 5% to cover the purchase, but only with the approval of a majority of the home owners.</li>
                <li><strong>After a home is sold:</strong> when a home sells and the rental agreement transfers to the buyer, the community may make a one-time increase that is not subject to the 5% cap, at the first renewal after the transfer. The community must tell the buyer about this before the transfer is final.</li>
              </ul>
              <p className={pClass}>
                The last exemption matters most to families selling a home. A buyer who expects a large rent increase may be willing or able to pay less for the home.
              </p>
              <p className={pClass}><strong>Enforcement</strong></p>
              <p className={pClass}>
                Under RCW 59.20.370, a home owner facing an increase above the limit must first give the landlord a chance to fix it, by sending a written demand to reduce the increase to a lawful amount. The owner may also end the tenancy before the increase takes effect, with at least 30 days' written notice. Complaints can go to the Attorney General's {ext("https://www.atg.wa.gov/manufactured-housing-dispute-resolution-program", "Manufactured Housing Dispute Resolution Program")} (1-866-924-6458). The Attorney General can seek penalties of up to $7,500 per violation, and home owners can sue to recover rent overpaid.
              </p>
              <p className={pClass}><strong>The other side</strong></p>
              <p className={pClass}>
                Community owners point to rising property taxes, insurance, utilities and the cost of aging roads and water and sewer lines, and some argue a cap discourages investment and new communities. The law was debated on both sides and may change. Readers should check the current rules before relying on them.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>The 55+ rule</h2>
              <p className={pClass}>
                A community can call itself 55+ under federal fair housing law if at least 80% of its occupied homes have at least one resident age 55 or older, and it follows its own published age policy ({ext("https://www.ecfr.gov/current/title-24/subtitle-B/chapter-I/subchapter-A/part-100/subpart-E/section-100.305", "24 CFR 100.305")}). Each community sets its own rules for the remaining homes, and many do not open them to younger residents.
              </p>
              <ul className={ulClass}>
                <li><strong>Buyers.</strong> The pool of buyers is limited to people who meet the community's age rules, which can make a home slower to sell.</li>
                <li><strong>Heirs.</strong> An adult child under 55 can inherit and own the home, but whether they can live in it depends on the community's rules. Families should read the community's age policy before planning for a younger relative to move in.</li>
              </ul>

              <hr className={hrClass} />

              <h2 className={h2Class}>Selling</h2>
              <ul className={ulClass}>
                <li>A community cannot deny an owner the right to sell the home or to post a reasonable "for sale" sign ({ext(RCW("59.20.070"), "RCW 59.20.070")}).</li>
                <li>To transfer the lot rental agreement to a buyer, the seller must give the community at least 15 days' written notice. The community can refuse the buyer, in writing and with its reasons, at least 7 days before the transfer ({ext(RCW("59.20.073"), "RCW 59.20.073")}). Sellers should get buyer approval settled early.</li>
                <li>Ask the community, in writing, what the buyer's lot rent will be, including whether it plans to use the one-time increase after a sale. That number shapes the price.</li>
                <li>Price the home against recent sales in the same community, or in communities with similar rent and age rules.</li>
              </ul>

              <hr className={hrClass} />

              <h2 className={h2Class}>Inheriting</h2>
              <ul className={ulClass}>
                <li><strong>Title.</strong> When an owner dies, the Department of Licensing can transfer the home's title through a probate estate, to a surviving joint owner, under a community property agreement, or, when no probate is opened, by an affidavit of inheritance ({ext("https://app.leg.wa.gov/wac/default.aspx?cite=308-56A-335", "WAC 308-56A-335")}).</li>
                <li><strong>Rent keeps coming due.</strong> Lot rent continues while the estate is settled. Families should contact the community early, keep rent current where possible, and decide quickly whether to sell, keep or move the home.</li>
                <li><strong>Who owes the rent.</strong> Who is responsible for rent that goes unpaid after a death depends on the rental agreement, the estate and what the heirs do, such as signing a new agreement. An estate planning or probate attorney can advise on the family's situation before anyone signs anything.</li>
                <li><strong>Living there.</strong> In a 55+ community, an heir's ability to live in the home depends on the community's age rules.</li>
              </ul>

              <p className={pClass}><strong>Should the home go in a living trust?</strong></p>
              <p className={pClass}>
                Families often ask whether a manufactured home should be held in a living trust. There is no single right answer. These points help frame the conversation with an estate planning attorney:
              </p>
              <ul className={ulClass}>
                <li><strong>It is personal property.</strong> A manufactured home on rented land is titled through the Department of Licensing like a vehicle, not deeded like a house.</li>
                <li><strong>Small estates can skip probate.</strong> In Washington State, when everything that would go through probate is worth $100,000 or less after liens and encumbrances (not counting a surviving spouse's community property share), a successor can often collect personal property with a sworn statement 40 days after the death, without opening probate, if the law's other conditions are met ({ext(RCW("11.62.010"), "RCW 11.62.010")}). The Department of Licensing also has its own affidavit of inheritance for titles. For a modest estate, a trust may matter less than it would for a house.</li>
                <li><strong>When a trust can still help:</strong> a larger estate, other assets that would go through probate, or wanting a successor trustee ready to manage or sell the home if both owners need care. A durable power of attorney can also give someone authority to act during the owners' lifetimes.</li>
                <li><strong>Simpler options:</strong> joint ownership with right of survivorship on the title, a community property agreement between spouses, or a will.</li>
                <li><strong>Check before deciding:</strong> how the Department of Licensing retitles a home into a trust; whether the community's rental agreement allows a trust as the owner, or needs to be updated; and that a revocable living trust does not protect the home from being counted for Medicaid long-term care.</li>
              </ul>
              <p className={pClass}>
                See also{" "}
                <Link to="/articles/wills-trusts-other-options" className={inlineLink}>Wills, Trusts, and Other Options</Link>.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>When staying no longer works</h2>
              <p className={pClass}>
                Some owners reach a point where the rent is more than their income can carry and the home will not sell for enough to pay for a move. There is no single program for this situation. Options to look at include:
              </p>
              <ul className={ulClass}>
                <li>Rent and utility assistance, and senior programs through the local Area Agency on Aging.</li>
                <li>Selling at a lower price, sooner, rather than falling behind on rent.</li>
                <li>Moving to subsidized senior housing, shared housing or a family member's home.</li>
                <li>An adult family home or other care setting, if care needs are growing.</li>
                <li>Resident-owned and nonprofit communities, where rents are set by the residents or a mission-driven owner.</li>
              </ul>
              <p className={pClass}>
                <strong>Do not let rent go unpaid without advice.</strong> Unpaid rent can lead to eviction from the lot. Eviction from the land is separate from ownership of the home, but an owner who cannot sell or move the home in time can still lose it, and Washington law defines when a home left behind with rent unpaid is considered abandoned ({ext(RCW("59.20.030"), "RCW 59.20.030")}). Families can lose the home with little or nothing to show for it. Talk to the community, the Attorney General's dispute program or legal aid first.
              </p>
              <p className={pClass}>
                <strong>If a community closes.</strong> When a community closes or is converted to another use, owners may qualify for state relocation assistance through the Department of Commerce, with income limits ({ext("https://www.commerce.wa.gov/homeownership/relocation-assistance/", "Department of Commerce")}, {ext(RCW("59.21"), "chapter 59.21 RCW")}). This program does not cover rent increases.
              </p>

              <hr className={hrClass} />

              <h2 className={h2Class}>Where to get guidance</h2>
              <ul className={ulClass}>
                <li><strong>Washington State Attorney General, Manufactured Housing Dispute Resolution Program:</strong> 1-866-924-6458, MHDR@atg.wa.gov.</li>
                <li><strong>Washington State Department of Commerce:</strong> relocation assistance when a community closes.</li>
                <li><strong>Washington State Department of Licensing:</strong> title transfers after a death.</li>
                <li><strong>Legal aid:</strong> the CLEAR hotline at {ext("https://nwjustice.org/get-legal-help", "Northwest Justice Project")} for people who qualify.</li>
                <li><strong>Local Area Agency on Aging:</strong> senior housing and assistance programs. Statewide, {ext("https://wa211.org/", "Washington 211")} is a good starting point.</li>
                <li><strong>Real Property Planning's</strong>{" "}<Link to="/featured-professionals" className={inlineLink}>directory of professionals</Link>.</li>
              </ul>

              <hr className={hrClass} />

              <p className={pClass + " text-[15px] md:text-base italic"}>
                This page is general information, not legal or financial advice. Laws change; check the current rules or talk to an attorney before acting. Last reviewed December 2026.
              </p>
            </article>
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

export default ManufacturedHomeRentedLand;
