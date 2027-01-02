import Header from "@/components/Header";
import HeroBandTitle from "@/components/HeroBandTitle";
import Footer from "@/components/Footer";
import DisclaimerSection from "@/components/DisclaimerSection";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import AffiliationBadgeGrid from "@/components/AffiliationBadgeGrid";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import fundSeniorLivingIcon from "@/assets/icons/line/fund-senior-living-icon-washington.svg";
import { FEATURED_BROKER, FEATURED_APPRAISER, SAME_PERSON } from "@/data/featuredProfessionals";
import NextQuestions from "@/components/NextQuestions";
import QuickAnswers from "@/components/QuickAnswers";
import MoveOrSellFirst from "@/components/guides/MoveOrSellFirst";

const steps = [
  {
    title: "Understand what the home is actually worth",
    body: `${SAME_PERSON ? `${FEATURED_BROKER.Role}'s dual credential as a Licensed Broker and Certified Residential Appraiser means the valuation draws on appraisal methods, not a listing pitch.` : `${FEATURED_APPRAISER.Role} can provide a professional valuation, not a listing pitch.`} That number is the starting point for the financial decisions that follow.`,
  },
  {
    title: "Figure out the timeline",
    body: `Three options: sell before the move, sell while the senior is in care, or use bridge financing. Each has tradeoffs. ${FEATURED_BROKER.Role} can help families weigh them for their situation.`,
  },
  {
    title: "Prepare the home for sale",
    body: `Cleanout, minor repairs, paint, landscaping and staging, each judged by whether it is likely to pay for itself in the sale price. ${FEATURED_BROKER.Role} can coordinate vendors so out-of-state families usually do not need to fly in to supervise.`,
  },
  {
    title: "Price it correctly for its condition",
    body: `Overpricing causes the home to sit and carrying costs to pile up. Underpricing leaves money on the table that could have funded months of additional care. ${SAME_PERSON ? `${FEATURED_BROKER.Role}'s appraisal background means` : "A certified appraiser's valuation means"} the price is based on methodology, not optimism.`,
  },
  {
    title: "Close and fund the care plan",
    body: "Proceeds are distributed after paying off any remaining mortgage, closing costs, and fees. A financial planner or elder law attorney can help structure how those proceeds are held, particularly if Medicaid eligibility is a consideration.",
  },
];

const faqs = [
  {
    q: "Can we sell the house if my parent still lives there?",
    a: `Yes, with careful coordination. ${FEATURED_BROKER.Role} has listed homes where the senior still lives and schedules showings to keep disruption to a minimum.`,
  },
  {
    q: "Does selling the house affect Medicaid eligibility?",
    a: "Often, yes. While your parent intends to return home, or a spouse or dependent relative lives there, the home is usually an exempt asset for Apple Health (Washington Medicaid) long-term care, within a home equity limit ($1,172,000 in 2027). Once the house is sold, the cash proceeds generally count toward the asset limit ($2,000 for a single person, WAC 182-513-1350), subject to applicable exclusions, so they may be needed for care before Medicaid will pay. Giving proceeds away, or selling to family for less than fair value, within five years (60 months) before applying can cause a penalty period without coverage (WAC 182-513-1363). Consult an elder law attorney before selling if Medicaid is a current or future consideration.",
  },
  {
    q: "Will my parent owe capital gains tax on the sale?",
    a: "Often not, or not much. Under federal law (IRC section 121), a seller who owned and lived in the home at least two of the five years before the sale can exclude up to $250,000 of gain ($500,000 for a married couple filing jointly). A parent who moved into a licensed care facility because they could no longer care for themselves keeps that exclusion if they owned and lived in the home at least one of those five years (IRC 121(d)(7)). Washington's capital gains tax does not apply to real estate. A CPA can confirm the numbers for your parent's situation.",
  },
  {
    q: "How long does it take to sell a senior's home?",
    a: "It varies widely. Preparation, family decisions, market conditions, and the buyer's financing all affect the timeline; many sales take a few months from the first conversation to closing, and some take longer. Starting early gives the family the most options.",
  },
  {
    q: `Can ${FEATURED_BROKER.role} start before my parent has moved?`,
    a: `Yes. ${FEATURED_BROKER.Role} can assess the home, develop a pricing strategy, and begin coordinating preparation work before the move happens, so the home can be ready to list when the family decides to go ahead.`,
  },
  {
    q: "What if siblings disagree about selling?",
    a: `It happens often. ${FEATURED_BROKER.Role} can provide data-based pricing guidance so every family member is working from the same numbers, which can keep the financial question separate from the emotional ones.`,
  },
];

const relatedResources = [
  {
    title: "Senior Placement in Washington State",
    href: "/senior-living-advisors",
  },
  {
    title: "Senior Home Sale",
    href: "/senior-transitions",
  },
  {
    title: "How the Process Works",
    href: "/how-the-process-works",
  },
];

const SellHouseFundSeniorLiving = () => {
  return (
    <>
      <SEOHead
        title="How to Sell a Parent's House to Pay for Senior Living in Washington State | Real Property Planning"
        description="Learn how Washington State families use home sale proceeds to pay for assisted living, memory care, and adult family home placement. A free Real Property Planning guide."
        canonical="https://realpropertyplanning.com/sell-house-fund-senior-living"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://realpropertyplanning.com/" },
          { name: "Services", url: "https://realpropertyplanning.com/services" },
          {
            name: "Sell a House to Fund Senior Living",
            url: "https://realpropertyplanning.com/sell-house-fund-senior-living",
          },
        ]}
      />
      <Header />
      <main id="main-content">
        {/* Hero */}
        <HeroBandTitle as="h1">How to Sell a Parent's House to Pay for Senior Living</HeroBandTitle>

        {/* Intro — relocated out of the title band. The band carries the
            page title and nothing else, sitewide. */}
        <section className="py-10 md:py-12 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
            <p className="text-muted-foreground leading-relaxed mb-5" style={{ fontSize: "18px" }}>
              In Washington State, a parent's home is often the main asset available to pay for their care.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-5" style={{ fontSize: "18px" }}>
              {FEATURED_BROKER.Role} can coordinate the home sale with the care plan so the timing of the sale and the proceeds line up with the move.
            </p>
            </div>
          </div>
        </section>
        <QuickAnswers />

        {/* Section 1 */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-6">
                Why the Home Sale and the Care Decision Are Connected
              </h2>
              <p className="text-foreground text-base md:text-lg leading-relaxed mb-5">
                Senior care in Washington State is expensive. The Washington median for assisted living is about $7,550 a month, and a semi-private nursing home room about $13,155 a month (CareScout 2025 survey); memory care typically costs more than assisted living (an estimate of roughly $9,000–$10,000 or more a month). Actual prices vary widely by area and care level, and Seattle-area prices run higher. When Social Security and savings are not enough, the home is often the main asset available to bridge the gap.
              </p>
              <p className="text-foreground text-base md:text-lg leading-relaxed">
                That means two things have to happen at roughly the same time: your parent moves into care, and the home goes on the market. The timing and the price of the sale directly affect how long the care can be funded and how much financial stress the family carries.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2 — 5-Step Process */}
        <section className="py-16 md:py-20 bg-secondary">
          <div className="container px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-10 text-center">
                The 5-Step Process
              </h2>
              <ol className="space-y-6">
                {steps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="card-3d p-6 md:p-8 bg-card flex flex-col sm:flex-row gap-5 sm:gap-6"
                  >
                    <div className="shrink-0">
                      <div
                        style={{
                          background: 'radial-gradient(circle at 38% 38%, #655a50, #3b0c10 70%)',
                          border: '2px solid #6b84ad',
                          borderRadius: '50%',
                          width: '52px',
                          height: '52px',
                          minWidth: '52px',
                          boxShadow: 'inset 3px 3px 8px rgba(255,255,255,0.2), inset -3px -3px 8px rgba(0,0,0,0.6), 4px 4px 10px rgba(0,0,0,0.5), -1px -1px 4px rgba(255,255,255,0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#6b84ad',
                          fontSize: '20px',
                          fontWeight: 700,
                          textShadow: '1px 1px 2px rgba(0,0,0,0.8)'
                        }}
                      >
                        {idx + 1}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl md:text-2xl text-foreground font-bold mb-2">
                        {step.title}
                      </h3>
                      <p className="text-foreground/85 text-base md:text-lg leading-relaxed">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Section 3 — Example Box */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-8 text-center">
                How Much Can the Home Sale Actually Cover?
              </h2>
              <div className="border-2 border-gold rounded-2xl bg-card p-6 md:p-10 shadow-lg">
                <p className="text-foreground text-base md:text-lg leading-relaxed mb-6">
                  An illustrative example, not a forecast: a Washington State home selling for <span className="font-bold">$600,000</span> with a <span className="font-bold">$100,000</span> remaining mortgage and <span className="font-bold">$40,000</span> in closing and preparation costs leaves approximately <span className="font-bold text-primary">$460,000</span> in net proceeds.
                </p>
                <ul className="space-y-4 mb-6">
                  <li className="border-l-4 border-gold pl-5">
                    <p className="text-foreground text-base md:text-lg leading-relaxed">
                      <span className="font-bold">At about $7,550/month for assisted living</span> (the Washington median, CareScout 2025 survey): approximately 5 years of care funded
                    </p>
                  </li>
                  <li className="border-l-4 border-gold pl-5">
                    <p className="text-foreground text-base md:text-lg leading-relaxed">
                      <span className="font-bold">At about $9,500/month for memory care</span> (an estimate; no survey covers memory care): approximately 4 years of care funded
                    </p>
                  </li>
                </ul>
                <p className="italic text-foreground/85 text-base md:text-lg leading-relaxed">
                  The example leaves out income taxes, rising care costs, and other income such as Social Security and pensions. The sale price and timing have a large effect on how long the proceeds last.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3b — Move or sell first; paying until it sells (Oct 4, 2026) */}
        <MoveOrSellFirst />

        {/* Section 4 — FAQ */}
        <section className="py-16 md:py-20 bg-secondary">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-8">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`}>
                    <AccordionTrigger className="text-left font-serif text-foreground hover:text-gold hover:no-underline px-6 py-5" style={{ fontSize: '20px', fontWeight: '700' }}>
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground/85 text-base md:text-lg leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Section 5 — Affiliations */}
        <section className="py-16 md:py-20 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-10">
                ​
              </h2>
              <AffiliationBadgeGrid />
            </div>
          </div>
        </section>

        {/* Section 6 — Related Resources */}
        <section className="py-16 md:py-20 bg-secondary">
          <div className="container px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-10 text-center">
                Related Resources
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedResources.map((res) => (
                  <Link
                    key={res.href}
                    to={res.href}
                    className="card-3d p-6 md:p-8 bg-card text-center hover:shadow-xl transition-shadow flex items-center justify-center min-h-[120px]"
                  >
                    <h3 className="font-serif text-lg md:text-xl text-foreground font-bold">
                      {res.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground font-semibold mb-5">
                Ready to Talk?
              </h2>
              <p className="text-primary-foreground/90 text-base md:text-lg leading-relaxed mb-8">
                Most families start with a single question. {FEATURED_BROKER.Role} can take it.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={`tel:${FEATURED_BROKER.phoneTel}`}>
                  <Button variant="navy3d" size="lg" className="px-8 py-4 h-auto !border-2 !border-gold w-full sm:w-auto">
                    Call {FEATURED_BROKER.phone}
                  </Button>
                </a>
                <Link to="/contact?reason=aging-parent">
                  <Button variant="navy3d" size="lg" className="px-8 py-4 h-auto !border-2 !border-gold w-full sm:w-auto">
                    Send a Message
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <NextQuestions />
      </main>
      <DisclaimerSection />
      <Footer />
    </>
  );
};

export default SellHouseFundSeniorLiving;
