/**
 * "Selling an inherited house in Washington? A licensed broker, a wholesaler, or a
 * house flipper?" (Dec 16, 2026; first drafted with "REALTOR®", replaced at David's
 * request because that is a trade association mark, not a license). Written by the featured broker in his own first-person
 * voice and kept that way at his request: a bylined opinion piece is the second
 * exception to the no-"I" site-voice rule (the first is the calculators' "Why I
 * built this" notes). His name comes from the featured-professional record, never
 * a literal, so the page follows the record if the featured broker changes.
 *
 * Legal points checked against the sources linked in the text (Dec 16, 2026):
 * RCW 18.86.030 (present written offers in a timely manner), RCW 18.86.040
 * (seller's agent loyalty, disclose conflicts), SSB 6091 / ch. 57, Laws of 2026
 * (public marketing of residential property, health-or-safety exception, no access
 * required; effective June 11, 2026), RCW 18.85.011 (brokerage services are
 * services "for another"), chapter 61.34 RCW (distressed property conveyances).
 */
import Header from "@/components/Header";
import HeroBandTitle from "@/components/HeroBandTitle";
import Footer from "@/components/Footer";
import DisclaimerSection from "@/components/DisclaimerSection";
import SEOHead from "@/components/SEOHead";
import { articleSchema } from "@/lib/schema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import NextStepBlock from "@/components/NextStepBlock";
import { Link } from "react-router-dom";
import AuthorByline from "@/components/AuthorByline";
import ProbateStartHere from "@/components/ProbateStartHere";
import { FEATURED_BROKER } from "@/data/featuredProfessionals";
import cover900 from "@/assets/estate/broker-wholesaler-flipper-900.webp";
import cover1600 from "@/assets/estate/broker-wholesaler-flipper-1600.webp";

const PATH = "/guides/sell-inherited-house-broker-wholesaler-flipper";
const TITLE = "Selling an Inherited House in Washington? A Licensed Broker, a Wholesaler, or a House Flipper?";
const DESCRIPTION =
  "A Washington broker compares listing an inherited or estate house, selling to a wholesaler, and selling to a flipper, and how to compare what the estate actually keeps.";

const jsonLd = articleSchema({
  headline: TITLE,
  description: DESCRIPTION,
  url: PATH,
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  about: ["Inherited house sale", "Real estate wholesaler", "Assignment of contract", "House flipper", "Estate property sale", "Washington State"],
});

/* One size for every paragraph: index.css makes the first paragraph after a heading
   17px (h2 + p) and squeezes line height on all of them, so the article scopes its own. */
const PAGE_CSS = `main article.rpp-op p { font-size: 18px !important; line-height: 1.75 !important; }
main article.rpp-op p.rpp-op-src { font-size: 16px !important; }
main article.rpp-op p.rpp-op-by { font-size: 17px !important; }
main figure.rpp-op-cover { max-width: 1024px !important; width: 100% !important; margin: 0 0 40px !important; }`;
const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-muted-foreground leading-relaxed mb-6">{children}</p>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-serif text-3xl text-foreground font-semibold mb-4 mt-12">{children}</h2>
);
const Src = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-gold underline underline-offset-4">{children}</a>
);

const BrokerWholesalerOrFlipper = () => (
  <div className="min-h-screen bg-background">
    <SEOHead title={`${TITLE} | Real Property Planning`} description={DESCRIPTION} jsonLd={jsonLd} />
    <BreadcrumbSchema items={[
      { name: "Guides & Resources", url: "/guides-and-resources" },
      { name: "Broker, Wholesaler or Flipper?", url: PATH },
    ]} />
    <Header />
    <main id="main-content">
      <ProbateStartHere />

      <HeroBandTitle as="h1">{TITLE}</HeroBandTitle>

      <section className="py-10 md:py-14 bg-background">
        <div className="container px-6 lg:px-8">
          <style>{PAGE_CSS}</style>
          <figure className="rpp-op-cover" style={{ aspectRatio: "1600 / 533", maxWidth: 1024, margin: "0 0 40px" }}>
            <img
              src={cover1600}
              srcSet={`${cover900} 900w, ${cover1600} 1600w`}
              sizes="(min-width: 1100px) 1024px, 100vw"
              width={1600}
              height={533}
              alt="An older single-story house with three yard signs: List with a licensed broker (open market, competing buyers), Sell to a wholesaler (fast offer, often assigned to someone else), and Sell to a flipper (as-is sale, they profit on the repairs). A chalkboard sign reads: Inherited a house? Know your options."
              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 12, display: "block" }}
              fetchPriority="high"
            />
          </figure>
          <article className="rpp-op max-w-3xl mx-auto">
            <p className="rpp-op-by text-foreground font-semibold mb-8">
              By {FEATURED_BROKER.name}, Washington real estate broker with {FEATURED_BROKER.brokerage} and founder of Real Property Planning
            </p>

            <P>
              You’ve just inherited a house, or you’ve been put in charge of selling one for an estate. There’s a lifetime of belongings inside, the yard needs attention, and family members are asking what happens next. Then someone calls and says, “We’ll buy it as-is, pay cash, and close in two weeks.”
            </P>
            <P>
              I understand why that sounds good. I’d ask two questions before signing. Who is actually going to buy the house, and what will the estate walk away with?
            </P>

            <H2>Listing with a licensed real estate broker who represents the estate</H2>
            <P>
              If I were helping you sell, I’d start with what the house could sell for in its current condition. You can list a home as-is and let investors and other buyers compete for it. You can also compare that approach with doing a few targeted repairs or accepting a direct offer. There’s no reason to spend estate money fixing up the house until you’ve looked at what that work is likely to return.
            </P>
            <P>
              In Washington, a seller’s agent owes the seller loyalty and must disclose conflicts of interest. Brokers must also present written offers in a timely manner. When a broker markets a residential property to a limited group, Washington law generally requires the broker to market it at the same time to the public and all other brokers. The law has a health or safety exception and does not require the owner to allow access to the home. An MLS listing is one way to get broad exposure.
            </P>
            <p className="rpp-op-src text-muted-foreground mb-6">
              <Src href="https://app.leg.wa.gov/RCW/default.aspx?cite=18.86.030">Washington broker duties</Src>
              {" · "}
              <Src href="https://app.leg.wa.gov/RCW/default.aspx?cite=18.86.040">Seller’s agent duties</Src>
              {" · "}
              <Src href="https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bill%20Reports/Senate/6091-S%20SBR%20FBR%2026.pdf">Residential marketing law</Src>
            </p>

            <H2>Selling to a wholesaler</H2>
            <P>
              In a typical assignment deal, the wholesaler signs a purchase agreement as the buyer. If the agreement permits assignment, the wholesaler can transfer their rights under that agreement to an investor for a fee. The investor then closes on the house. A wholesaler acting as a buyer for their own account generally has no obligation to list the property for the estate or solicit competing offers. Washington’s brokerage licensing rules can still apply if someone is actually providing brokerage services for another person.{" "}
              <Src href="https://app.leg.wa.gov/RCW/default.aspx?cite=18.85.011">Washington brokerage licensing law</Src>
            </P>
            <P>
              Say the wholesaler gets the house under contract for $350,000. An investor agrees to pay that purchase price and a $25,000 assignment fee. The estate’s sale price is still $350,000 before its costs. The investor is prepared to spend $375,000 before their other costs, and the $25,000 goes to the wholesaler. That example shows where the money goes. To know whether the estate is getting a good deal, you still need to see what other buyers would pay for the house as-is.
            </P>
            <P>
              I call the high-pressure operators sharks. They count on a family signing before anyone checks what the house is worth. Watch for an offer that expires today, a buyer who won’t show proof of funds, or a contract that gives the buyer weeks to walk away while you’re tied up. Ask whether the buyer can and will close if they never find an investor. Get the answer in writing.
            </P>

            <H2>Selling directly to a house flipper</H2>
            <P>
              A flipper typically buys the house, takes title, pays for the work, and tries to resell it at a profit. Their offer has to leave room for repairs, financing, taxes, insurance, resale costs, and the risk that the project runs over budget. A direct sale can make sense when carrying costs are piling up or the estate has a real deadline.
            </P>
            <P>
              Ask for proof of funds, check who’s named as the buyer, and read the cancellation and assignment provisions. A buyer who intends to renovate can still ask for the right to assign the contract.
            </P>

            <H2>What this has in common with foreclosure</H2>
            <P>
              The same assignment arrangement can show up when someone is trying to sell before a foreclosure auction. In both situations, a tight timeline can make the first cash offer feel like the only one. If a foreclosure sale is scheduled, have a Washington attorney review the offer and confirm the deadline before relying on a promised closing. Washington has specific rules for certain distressed-home transactions, including arrangements that promise the seller a chance to regain ownership.{" "}
              <Src href="https://app.leg.wa.gov/RCW/default.aspx?cite=61.34">Washington’s distressed-property law</Src>
            </P>

            <H2>Compare what the estate actually keeps</H2>
            <P>
              Ask for a written estimate of net proceeds under each realistic option. Include brokerage fees where applicable, closing costs, buyer credits, any cleanup or repairs you plan to do, and the cost of holding the home until closing. Include loan and lien payoffs when estimating the cash the estate will receive.
            </P>
            <P>
              Compare that number alongside the closing date, earnest money, and the buyer’s right to cancel or assign. If you’re the executor or trustee, confirm your authority and any required approvals with counsel. Keep a record of the offers and why you chose the one you did.
            </P>
            <P>
              If you already have a cash offer, that’s a good time to find out what the house might sell for as-is. Even if you take the cash, you’ll know what you’re giving up for the speed and convenience.
            </P>

            <p className="mt-10" style={{ fontSize: "18px" }}>
              <Link to="/probate-estate-sales" className="text-accent hover:text-gold underline underline-offset-4">Explore Washington probate and estate property sales</Link>
              {" · "}
              <Link to="/contact?reason=estate-property" className="text-accent hover:text-gold underline underline-offset-4">Talk with {FEATURED_BROKER.name}, {FEATURED_BROKER.brokerage}</Link>
            </p>
          </article>
        </div>
      </section>

      <NextStepBlock
        heading="Continue Learning"
        steps={[
          { title: "Should You Sell an Inherited House As-Is or Fix It Up?", description: "When targeted repairs pay for themselves and when they don't.", href: "/guides/sell-inherited-house-as-is-or-fix" },
          { title: "How Do You Price a House in a Trust or Estate?", description: "Setting a price the estate can defend.", href: "/guides/pricing-house-trust-estate" },
          { title: "What Taxes Apply When Selling an Inherited House?", description: "Capital gains, stepped-up basis and other tax questions.", href: "/guides/taxes-selling-inherited-house-washington" },
        ]}
      />

      <AuthorByline context="estate" />
      <DisclaimerSection />
    </main>
    <Footer />
  </div>
);

export default BrokerWholesalerOrFlipper;
