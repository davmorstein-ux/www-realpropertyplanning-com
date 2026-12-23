// accordion removed — replaced with static card grid
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisclaimerSection from "@/components/DisclaimerSection";
import NextQuestions from "@/components/NextQuestions";
import CareCostCallout from "@/components/CareCostCallout";
import SEOHead from "@/components/SEOHead";
import { articleSchema } from "@/lib/schema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import DirectAnswerBlock from "@/components/DirectAnswerBlock";
import PageFAQ from "@/components/PageFAQ";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { Building2, Gavel, PiggyBank, Ruler, Signpost, Stethoscope, Tag, Truck } from "lucide-react";
import LineArt from "@/components/LineArt";

import HeroBandTitle from "@/components/HeroBandTitle";
import IntentCTA from "@/components/IntentCTA";

import RppArrow from "@/components/RppArrow";
const tileMeta = [
  { key: "moveManagers", Icon: Truck, href: "/senior-move-managers" },
  { key: "livingAdvisors", Icon: Building2, href: "/senior-living-advisors" },
  { key: "estateSale", Icon: Tag, href: "/estate-liquidation" },
  { key: "broker", Icon: Signpost, href: "/realtor" },
  { key: "appraiser", Icon: Ruler, href: "/real-estate-appraiser" },
  { key: "attorneys", Icon: Gavel, href: "/for-attorneys" },
  { key: "medicare", Icon: Stethoscope, href: "/medicare-providers" },
  { key: "financial", Icon: PiggyBank, href: "/for-financial-planners" },
] as const;

const SeniorTransitions = () => {
  const { t, i18n } = useTranslation();
  const jsonLd = articleSchema({
    headline: t("seniorTransitions.seo.jsonLdHeadline"),
    description: t("seniorTransitions.seo.jsonLdDescription"),
    url: "/senior-transitions",
    datePublished: "2025-01-15",
    dateModified: "2026-04-14",
    about: ["Senior transitions", "Downsizing", "Assisted living", "Senior home sales", "Family housing decisions"],
  });
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={t("seniorTransitions.seo.title")}
        description={t("seniorTransitions.seo.description")}
        jsonLd={jsonLd}
      />
      <BreadcrumbSchema items={[{ name: "Senior Transitions", url: "/senior-transitions" }]} />
      <Header />
      <main id="main-content">
        <HeroBandTitle as="h1">{t("seniorTransitions.heroTitle")}</HeroBandTitle>

        <DirectAnswerBlock
          question={t("seniorTransitions.directAnswer.question")}
          answer={t("seniorTransitions.directAnswer.answer")}
          supportBullets={[
            t("seniorTransitions.directAnswer.bullet1"),
            t("seniorTransitions.directAnswer.bullet2"),
            t("seniorTransitions.directAnswer.bullet3"),
          ]}
          ctaLabel={t("seniorTransitions.directAnswer.ctaLabel")}
          ctaHref="/contact?reason=aging-parent"
        />

        {/* What Goes Into a Senior Transition */}
        <section className="py-20 lg:py-28 bg-background border-b border-border">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-6">
                {t("seniorTransitions.whatGoesInto.heading")}
              </h2>
              <p className="text-foreground text-lg leading-[1.7]">
                {t("seniorTransitions.whatGoesInto.body")}
              </p>
            </div>
          </div>
        </section>

        {/* Who Helps With a Senior Transition */}
        <section className="py-20 lg:py-28 bg-secondary">
          <div className="container px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-10 text-center">
                {t("seniorTransitions.whoHelps.heading")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 items-stretch">
                {tileMeta.map((s) => {
                  const title = t(`seniorTransitions.whoHelps.${s.key}.title`);
                  const description = t(`seniorTransitions.whoHelps.${s.key}.description`);
                  const cta = t(`seniorTransitions.whoHelps.${s.key}.cta`);
                  return (
                  <Link
                    key={s.key}
                    to={s.href}
                    aria-label={`${title} — ${description} — ${cta}`}
                    className="interior-tile interior-tile--guide tile-white group block h-full no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
                  >
                    <div className="tile-white__inner h-full relative w-full">
                      <div className="tile-white__face h-full">
                        <div className="overflow-hidden">
                          {/* Garnet line art in place of the AI photos (Dec 23, 2026). */}
                          <LineArt Icon={s.Icon} ratio="1 / 1" radius={10} size={0.5} className="float-left w-[110px] sm:w-[140px] mr-5 mb-3" style={{ width: undefined }} />
                          <h3 className="font-serif text-[20px] md:text-[22px] font-semibold text-navy leading-snug mb-2">
                            {title}
                          </h3>
                          <p className="text-foreground text-[15px] leading-relaxed mb-4">{description}</p>
                          <span className="gold-cta clear-left inline-flex">
                            {cta}
                            <RppArrow />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Cost-of-care calculators (Oct 20, 2026). English text only, so it is
            shown on the English page and not on the translated versions. */}
        {i18n.language?.startsWith("en") && (
          <section className="pt-4 pb-2 bg-background">
            <div className="container px-6 lg:px-8">
              <CareCostCallout />
            </div>
          </section>
        )}

        {/* Not Sure Where to Start */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-6">{t("seniorTransitions.notSure.heading")}</h2>
              <p className="text-foreground text-lg leading-[1.7] mb-8">
                {t("seniorTransitions.notSure.body")}
              </p>
              <Link to="/contact">
                <Button variant="gold" size="lg">
                  {t("seniorTransitions.notSure.button")}
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <PageFAQ
          id="senior-transitions"
          eyebrow={t("seniorTransitions.faq.eyebrow")}
          heading={t("seniorTransitions.faq.heading")}
          faqs={[
            {
              question: t("seniorTransitions.faq.q1.question"),
              answer: t("seniorTransitions.faq.q1.answer"),
            },
            {
              question: t("seniorTransitions.faq.q2.question"),
              answer: t("seniorTransitions.faq.q2.answer"),
            },
            {
              question: t("seniorTransitions.faq.q3.question"),
              answer: t("seniorTransitions.faq.q3.answer"),
            },
            {
              question: t("seniorTransitions.faq.q4.question"),
              answer: t("seniorTransitions.faq.q4.answer"),
            },
            {
              question: t("seniorTransitions.faq.q5.question"),
              answer: t("seniorTransitions.faq.q5.answer"),
            },
          ]}
        />

        <IntentCTA
          heading="Ready to talk through the move?"
          body="Timing, the home's value, and how a sale fits the care plan are the questions families bring most often. Ask them here and be pointed to a relevant guide or professional."
          buttonText="Talk through the housing and property options"
          reason="aging-parent"
          professional="broker"
        />
        {/* "Your next questions" (Oct 21, 2026): entries in src/data/nextQuestions.ts. */}
        <NextQuestions />
        <DisclaimerSection />
      </main>
      <Footer />
    </div>
  );
};

export default SeniorTransitions;
