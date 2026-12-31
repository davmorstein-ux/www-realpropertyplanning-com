import Header from "@/components/Header";
import HeroBandTitle from "@/components/HeroBandTitle";
import Footer from "@/components/Footer";
import DisclaimerSection from "@/components/DisclaimerSection";
import SEOHead from "@/components/SEOHead";
import { articleSchema } from "@/lib/schema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import RelatedServices from "@/components/RelatedServices";
import NextStepBlock from "@/components/NextStepBlock";
import PageFAQ from "@/components/PageFAQ";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AuthorByline from "@/components/AuthorByline";
import ProbateStartHere from "@/components/ProbateStartHere";
import MiniMarkdown from "@/components/MiniMarkdown";
import RemodelWorthCallout from "@/components/RemodelWorthCallout";
import { HUB_FOUNDER_NAME } from "@/data/featuredProfessionals";
import {
  AS_IS_GUIDE, AS_IS_OPENING, AS_IS_SECTIONS, AS_IS_FAQS, AS_IS_FINAL, AS_IS_DISCLAIMER,
  AS_IS_EXAMPLE, AS_IS_EXAMPLE_ROWS, asIsDollars,
} from "@/data/sellInheritedHouseAsIsOrFix";

const { PATH, TITLE, SUBTITLE, DESCRIPTION, PUBLISHED, REVIEWED } = AS_IS_GUIDE;

const jsonLd = articleSchema({
  headline: TITLE,
  description: DESCRIPTION,
  url: PATH,
  datePublished: PUBLISHED,
  dateModified: REVIEWED,
  about: ["Inherited property repairs", "Sell house as-is", "Estate property preparation", "Property condition assessment", "Inherited house sale"],
});

const CSS = `
.fix-guide .fix-body { max-width: 800px; margin: 0 auto; padding: 0 20px; }
.fix-guide .fix-intro { padding: 32px 0 26px; }
.fix-guide .fix-band { padding: 34px 0; }
.fix-guide .fix-band-alt { background: #f7f4ef; }
.fix-guide .fix-body p, .fix-guide .fix-body li { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; color: #1c1917 !important; font-size: 18px !important; line-height: 1.7 !important; }
.fix-guide .fix-body p { margin: 0 0 16px !important; }
.fix-guide .fix-body p:last-child { margin-bottom: 0 !important; }
.fix-guide .fix-body .fix-subtitle { font-size: 20px !important; font-style: italic; }
.fix-guide .fix-body .fix-byline { font-size: 16px !important; font-weight: 600; margin-bottom: 28px !important; padding-bottom: 22px; border-bottom: 1px solid #ded9d2; }
.fix-guide .fix-body .fix-lead { font-size: 21px !important; line-height: 1.6 !important; font-weight: 600 !important; color: #14283a !important; }
.fix-guide .fix-body h2 { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; color: #14283a !important; font-size: clamp(24px, 3.2vw, 30px) !important; line-height: 1.25 !important; margin: 0 0 20px !important; font-weight: 700 !important; }
.fix-guide .fix-body h3 { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; color: #14283a !important; font-size: 22px !important; line-height: 1.3 !important; margin: 24px 0 12px !important; font-weight: 700 !important; }
.fix-guide .fix-body ul, .fix-guide .fix-body ol { margin: 0 0 20px !important; padding-left: 26px !important; }
.fix-guide .fix-body ul { list-style: disc !important; }
.fix-guide .fix-body ol { list-style: decimal !important; }
.fix-guide .fix-body li { display: list-item !important; margin: 0 0 8px !important; padding-left: 3px; }
.fix-guide .fix-body li::marker { color: #1B3A6B; font-weight: 700; }
.fix-guide .fix-body a.fix-link { color: #1B3A6B !important; text-decoration: underline !important; text-underline-offset: 3px; font-size: inherit !important; }
.fix-guide .fix-quote { background: #fff; border: 1px solid #d3dfe8; border-left: 5px solid #1B3A6B; border-radius: 10px; padding: 18px 20px; margin: 20px 0; }
.fix-guide .fix-body table.fix-table { width: 100% !important; table-layout: fixed !important; border-collapse: collapse; background: #fff; margin: 0 0 20px !important; }
.fix-guide .fix-body table.fix-table th, .fix-guide .fix-body table.fix-table td { padding: 12px 10px !important; border: 1px solid #d3dfe8 !important; font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; color: #1c1917 !important; font-size: 17px !important; line-height: 1.45 !important; vertical-align: top !important; text-align: left !important; overflow-wrap: break-word !important; }
.fix-guide .fix-body table.fix-table:not(.fix-numbers) th:first-child { width: 25%; }
.fix-guide .fix-body table.fix-table thead th { color: #14283a !important; background: #f0ede6 !important; font-weight: 700 !important; }
.fix-guide .fix-body table.fix-numbers th:first-child { width: 28%; }
.fix-guide .fix-body table.fix-numbers td { text-align: right !important; font-variant-numeric: tabular-nums; }
.fix-guide .fix-body table.fix-numbers tr:last-child > * { font-weight: 700 !important; background: #e7f0eb !important; }
.fix-guide .fix-compare-mobile { display: none; }
.fix-guide .fix-result { background: #fff; border: 1px solid #cbd3d4; border-radius: 10px; padding: 14px 16px; margin: 0 0 12px; }
.fix-guide .fix-result h3 { margin: 0 0 12px !important; }
.fix-guide .fix-result dl { margin: 0; }
.fix-guide .fix-result dl > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; padding: 10px 0; border-top: 1px solid #d8dede; }
.fix-guide .fix-result dt, .fix-guide .fix-result dd { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; font-size: 17px !important; line-height: 1.45 !important; color: #1c1917 !important; margin: 0 !important; }
.fix-guide .fix-result dd { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.fix-guide .fix-result dl > div:last-child { font-weight: 700; background: #e7f0eb; padding: 10px; margin: 0 -10px; border-radius: 6px; }
.fix-guide .fix-disclaimer { padding: 18px 20px; background: #fff; border: 1px solid #d3dfe8; border-radius: 10px; margin-top: 24px; }
.fix-guide .fix-disclaimer p { font-size: 16px !important; font-style: italic; }
@media (max-width: 720px) {
  .fix-guide .fix-body { padding: 0 16px; }
  .fix-guide .fix-band { padding: 28px 0; }
  .fix-guide .fix-compare-desktop { display: none !important; }
  .fix-guide .fix-compare-mobile { display: block !important; }
  .fix-guide .fix-body table.fix-table th, .fix-guide .fix-body table.fix-table td { font-size: 16px !important; padding: 9px 8px !important; }
}
`;

const markdownClasses = { a: "fix-link", table: "fix-table" };

function NetComparison() {
  return (
    <>
      <div className="fix-compare-desktop">
        <table className="fix-table fix-numbers" aria-label="Hypothetical net proceeds comparison">
          <thead><tr><th scope="col">Financial comparison</th>{AS_IS_EXAMPLE.map(s => <th scope="col" key={s.name}>{s.name}</th>)}</tr></thead>
          <tbody>
            {AS_IS_EXAMPLE_ROWS.map(row => (
              <tr key={row.key}>
                <th scope="row">{row.label}</th>
                {AS_IS_EXAMPLE.map(s => <td key={s.name}>{asIsDollars(s[row.key])}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="fix-compare-mobile" aria-label="Hypothetical net proceeds comparison">
        {AS_IS_EXAMPLE.map(s => (
          <div className="fix-result" key={s.name}>
            <h3>{s.name}</h3>
            <dl>
              {AS_IS_EXAMPLE_ROWS.map(row => <div key={row.key}><dt>{row.label}</dt><dd>{asIsDollars(s[row.key])}</dd></div>)}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
}

function ArticleBlock({ text }: { text: string }) {
  if (text === "{{NET_PROCEEDS}}") return <NetComparison />;
  if (text.startsWith("### ")) return <h3>{text.slice(4)}</h3>;
  if (text.startsWith("**Your house is not the stock market.")) {
    return <aside className="fix-quote"><MiniMarkdown md={text} classes={markdownClasses} /></aside>;
  }
  return <MiniMarkdown md={text} classes={markdownClasses} />;
}

const SellInheritedHouseAsIsOrFix = () => (
  <div className="fix-guide min-h-screen bg-background">
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <SEOHead title={`${TITLE} | Real Property Planning`} description={DESCRIPTION} jsonLd={jsonLd} />
    <BreadcrumbSchema items={[
      { name: "Guides & Resources", url: "/guides-and-resources" },
      { name: TITLE, url: PATH },
    ]} />
    <Header />
    <main id="main-content">
      <ProbateStartHere />
      <HeroBandTitle as="h1">{TITLE}</HeroBandTitle>
      <div className="fix-intro">
        <div className="fix-body">
          <p className="fix-subtitle">{SUBTITLE}</p>
          <p className="fix-byline">By {HUB_FOUNDER_NAME}, REALTOR®, Washington State Certified Residential Appraiser and Founder of Real Property Planning</p>
          {AS_IS_OPENING.map((text, i) => i < 2 ? <p className="fix-lead" key={i}>{text}</p> : <ArticleBlock key={i} text={text} />)}
        </div>
      </div>
      {AS_IS_SECTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 === 0 ? "fix-band fix-band-alt" : "fix-band"}>
          <div className="fix-body">
            <h2>{s.heading}</h2>
            {s.blocks.map((text, j) => <ArticleBlock key={j} text={text} />)}
            {s.heading === "Use the remodeling calculator before spending money" && <RemodelWorthCallout wording="selling" style={{ margin: "24px 0 0" }} />}
          </div>
        </section>
      ))}
      <PageFAQ faqs={AS_IS_FAQS} heading="Frequently asked questions" eyebrow="Selling an inherited house" id="inherited-house-as-is" />
      <section className="fix-band fix-band-alt" id="final-thoughts">
        <div className="fix-body">
          <h2>Final thoughts</h2>
          {AS_IS_FINAL.map((text, i) => <ArticleBlock key={i} text={text} />)}
          <div className="fix-disclaimer"><p>{AS_IS_DISCLAIMER}</p></div>
        </div>
      </section>
    {/* Related Resources */}
    <section className="py-12 bg-background">
      <div className="container px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-muted-foreground mb-3">Related Resources</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/executors" className="text-accent hover:text-gold transition-colors underline underline-offset-4 text-sm">For Executors</Link>
            <span className="text-muted-foreground/40">·</span>
            <Link to="/probate-estate-sales" className="text-accent hover:text-gold transition-colors underline underline-offset-4 text-sm">Probate & Estate Sales</Link>
            <span className="text-muted-foreground/40">·</span>
            <Link to="/why-valuation-matters" className="text-accent hover:text-gold transition-colors underline underline-offset-4 text-sm">Why Valuation Matters</Link>
            <span className="text-muted-foreground/40">·</span>
            <Link to="/guides/repairs-before-selling-probate-home-washington" className="text-accent hover:text-gold transition-colors underline underline-offset-4 text-sm">Estate Property Repairs Guide</Link>
            <span className="text-muted-foreground/40">·</span>
            <Link to="/guides/pricing-house-trust-estate" className="text-accent hover:text-gold transition-colors underline underline-offset-4 text-sm">Pricing a House in Trust or Estate</Link>
            <span className="text-muted-foreground/40">·</span>
            <Link to="/guides/sell-inherited-house-broker-wholesaler-flipper" className="text-accent hover:text-gold transition-colors underline underline-offset-4 text-sm">Broker, Wholesaler or Flipper?</Link>
          </div>
        </div>
      </div>
    </section>

    <NextStepBlock
      heading="Continue Learning"
      steps={[
        { title: "What Should an Executor Do First With a House?", description: "The first decisions an executor needs to make about estate property.", href: "/guides/executor-first-steps-house" },
        { title: "What Taxes Apply When Selling an Inherited House?", description: "Understanding capital gains, stepped-up basis, and other tax considerations.", href: "/guides/taxes-selling-inherited-house-washington" },
        { title: "How Long Does It Take to Sell a Probate Property?", description: "Realistic timelines and what affects them.", href: "/guides/how-long-sell-probate-property" },
      ]}
    />

    <RelatedServices currentPath="/guides/sell-inherited-house-as-is-or-fix" />

    <section className="py-20 lg:py-28 bg-primary">
      <div className="container px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground font-semibold mb-6">A Clear Next Step</h2>
          <p className="text-primary-foreground/70 text-lg leading-relaxed mb-4">To talk through the numbers for a specific house, you can schedule a short conversation.</p>
          <Link to="/contact?reason=estate-property"><Button variant="gold" size="lg">Schedule a Consultation</Button></Link>
        </div>
      </div>
    </section>


    <AuthorByline context="estate" />
    <DisclaimerSection />
    </main>
    <Footer />
  </div>
);

export default SellInheritedHouseAsIsOrFix;
