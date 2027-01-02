import Header from "@/components/Header";
import HeroBandTitle from "@/components/HeroBandTitle";
import Footer from "@/components/Footer";
import DisclaimerSection from "@/components/DisclaimerSection";
import SEOHead from "@/components/SEOHead";
import { articleSchema } from "@/lib/schema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ArticleRecord from "@/components/ArticleRecord";
import QuickAnswers from "@/components/QuickAnswers";
import { SubH2, P, UL, Divider } from "@/components/PlanningSubPageLayout";
import { HUB_FOUNDER_NAME } from "@/data/featuredProfessionals";
import { OUT_OF_STATE_GUIDE as GUIDE } from "@/data/outOfStateGuide";

const jsonLd = articleSchema({
  headline: GUIDE.title,
  description: GUIDE.description,
  url: "/guides/out-of-state-families",
  datePublished: GUIDE.published,
  dateModified: GUIDE.reviewed,
  about: ["Out-of-state executor", "Remote property management", "Washington property", "Estate coordination", "Inherited property"],
});

const OutOfStateFamilies = () => (
  <div className="min-h-screen bg-background">
    <SEOHead title={`${GUIDE.title} | Real Property Planning`} description={GUIDE.description}
      canonical="https://realpropertyplanning.com/guides/out-of-state-families" jsonLd={jsonLd} ogType="article" />
    <BreadcrumbSchema items={[
      { name: "Guides & Resources", url: "/guides-and-resources" },
      { name: "Out-of-State Families", url: "/guides/out-of-state-families" },
    ]} />
    <Header />
    <main id="main-content">
      <HeroBandTitle as="h1">{GUIDE.title}</HeroBandTitle>
      <section className="py-10 md:py-14 bg-background">
        <div className="container px-6 lg:px-8">
          <article className="max-w-3xl mx-auto text-foreground" style={{ fontSize: "18px", lineHeight: 1.75 }}>
            <P><em>{GUIDE.subtitle}</em></P>
            <P><strong>By {HUB_FOUNDER_NAME}, Founder of Real Property Planning and Washington State Real Estate Broker</strong></P>
            {GUIDE.opening.map((paragraph) => <P key={paragraph}>{paragraph}</P>)}
            {GUIDE.sections.map((section) => (
              <div key={section.heading}>
                <Divider />
                <SubH2>{section.heading}</SubH2>
                {section.paragraphs.map((paragraph) => <P key={paragraph}>{paragraph}</P>)}
                {section.bullets && <UL>{section.bullets.map((item) => <li key={item}>{item}</li>)}</UL>}
                {section.emphasis && <P><strong>{section.emphasis}</strong></P>}
                {section.closing?.map((paragraph) => <P key={paragraph}>{paragraph}</P>)}
              </div>
            ))}
            <Divider />
            <SubH2>{GUIDE.ctaTitle}</SubH2>
            <P>{GUIDE.ctaBody}</P>
            <Button variant="gold" size="lg" asChild><Link to="/contact?reason=estate-property">Discuss Your Property</Link></Button>
            <Divider />
            <P><em>This article provides general educational guidance and is not a substitute for professional legal or tax advice.</em></P>
            <SubH2>Additional Resources</SubH2>
            <UL>
              <li><Link className="text-navy underline" to="/executor-responsibilities-first-steps/common-mistakes">Common Executor Mistakes — and How to Avoid Them</Link></li>
              <li><Link className="text-navy underline" to="/washington-probate-guide">Washington State Probate &amp; Estate Property Guide</Link></li>
            </UL>
            <ArticleRecord />
          </article>
        </div>
      </section>
      <QuickAnswers />
      <DisclaimerSection />
    </main>
    <Footer />
  </div>
);
export default OutOfStateFamilies;
