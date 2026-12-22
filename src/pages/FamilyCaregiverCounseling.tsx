import Header from "@/components/Header";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import DisclaimerSection from "@/components/DisclaimerSection";
import BackToProfessionalsButton from "@/components/BackToProfessionalsButton";
import HeroBandTitle from "@/components/HeroBandTitle";
import ProviderContact from "@/components/ProviderContact";
import ProviderHoverPanel from "@/components/ProviderHoverPanel";
import CTASection from "@/components/CTASection";
import RppArrow from "@/components/RppArrow";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import mercedesPhoto from "@/assets/providers/mercedes-cuevas-lmhc-lemon-tree-counseling.webp";
import lemonTreeLogo from "@/assets/providers/lemon-tree-counseling-logo.webp";
import { FAMILY_COUNSELING_FAQS, FAMILY_COUNSELING_INTRO, DOH_LICENSE_SEARCH } from "@/data/familyCounseling";

/**
 * Family & Caregiver Counseling (owner, Dec 21, 2026): a directory category for
 * licensed therapists who help adult children and their aging parents with the
 * emotional side of care decisions. Words the prerender also needs live in
 * src/data/familyCounseling.ts. The page explains the role; it gives no clinical
 * advice, and the 988 line stays near the top.
 */
interface Provider {
  name: string;
  title: string;
  company: string;
  photo?: string;
  logo?: string;
  bio?: string;
  href: string;
  specialty: string;
  phone?: string;
  email?: string;
}

const providers: Provider[] = [
  {
    name: "Mercedes Cuevas, MA, LMHC",
    title: "Licensed Mental Health Counselor",
    company: "Lemon Tree Counseling and Therapy · Seattle",
    photo: mercedesPhoto,
    logo: lemonTreeLogo,
    /* Draft from her website's About page (Dec 21, 2026), sent to her for review. */
    bio: "Mercedes Cuevas, MA, LMHC, is the founder of Lemon Tree Counseling and Therapy in Seattle. She works with children, youth and adults, including individuals and families at every stage of life, and with aging parents and their adult children facing care decisions.\n\nShe is trained in Dialectical Behavior Therapy (DBT), cognitive behavioral therapy, including trauma-focused CBT, and person-centered therapy, and also draws on motivational interviewing, emotion-focused family therapy and acceptance and commitment therapy. Her work includes anxiety, trauma, behavioral change and relationship counseling, as well as parenting coaching.\n\nShe sees clients in person and online, accepts several insurance plans, and offers a sliding scale.",
    href: "https://www.lemontreecounselingwa.net/",
    phone: "(425) 610-7406",
    email: "Mercedesc@lemontreecounselingwa.com",
    specialty:
      "Works with aging parents and their adult children. Individual, couples and family therapy, including grief and life transitions. In person and online; accepts several insurance plans, with a sliding scale.",
  },
];

const FamilyCaregiverCounseling = () => (
  <>
    <SEOHead
      title="Family & Caregiver Counseling in Washington State | Real Property Planning"
      description="Independent licensed therapists in Washington who help adult children and aging parents with the guilt, grief, cost worries and family conflict that come with care decisions. How counseling can help and how to check a license."
      canonical="https://realpropertyplanning.com/family-caregiver-counseling"
    />
    <BreadcrumbSchema
      items={[
        { name: "Home", url: "https://realpropertyplanning.com" },
        { name: "Featured Professionals", url: "https://realpropertyplanning.com/featured-professionals" },
        { name: "Family & Caregiver Counseling", url: "https://realpropertyplanning.com/family-caregiver-counseling" },
      ]}
    />
    <Header />
    <main id="main-content">
      <HeroBandTitle as="h1">Family &amp; Caregiver Counseling</HeroBandTitle>
      <section className="py-10 md:py-12 bg-background">
        <div className="container px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-foreground text-lg leading-relaxed mb-4">{FAMILY_COUNSELING_INTRO}</p>
            <p
              className="text-foreground text-base leading-relaxed"
              style={{ background: "#f7f4ef", border: "1px solid #e6dfd3", borderRadius: 10, padding: "12px 16px" }}
            >
              <strong>If you or someone you love is in crisis,</strong> call or text <a href="tel:988" className="underline font-semibold">988</a>{" "}
              (Suicide &amp; Crisis Lifeline), any time. For an emergency, call 911.
            </p>
          </div>
        </div>
      </section>

      <section className="pt-6 md:pt-8 pb-12 md:pb-16 bg-secondary">
        <div className="container px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
              {providers.map((p) => (
                <div key={p.name} className="interior-tile tile-white group block h-full focus-within:ring-2 focus-within:ring-gold focus-within:ring-offset-2 relative">
                  {/* Whole card is one link via this overlay; ProviderContact sits above it (see MedicareProviders). */}
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name}, ${p.title} at ${p.company} — Learn more`}
                    className="absolute inset-0 z-0 rounded-[inherit] focus-visible:outline-none"
                  />
                  <div className="tile-white__inner h-full">
                    <div className="tile-white__face h-full">
                      <div className="flex h-full flex-col items-center text-center p-6">
                        <ProviderHoverPanel
                          name={p.name}
                          title={p.title}
                          company={p.company}
                          photo={p.photo}
                          photoAlt={`Photo of ${p.name}`}
                          logo={p.logo}
                          logoAlt="Lemon Tree Counseling logo"
                          bio={p.bio}
                          specialty={p.specialty}
                          style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
                        >
                          {p.photo ? (
                            <img src={p.photo} alt={`Photo of ${p.name}`} className="w-28 h-28 rounded-full object-cover border-2 border-border shadow-sm mb-4" loading="lazy" decoding="async" />
                          ) : (
                            <div aria-hidden="true" className="w-28 h-28 rounded-full border-2 border-border mb-4" style={{ background: "#e7e5e4" }} />
                          )}
                          <h2 className="font-serif text-xl text-navy font-semibold leading-snug mb-1">{p.name}</h2>
                          <p className="text-foreground text-sm mb-1">{p.title}</p>
                          <p className="text-foreground text-sm font-semibold mb-3">{p.company}</p>
                        </ProviderHoverPanel>
                        <ProviderContact phone={p.phone} email={p.email} providerName={p.name} providerCompany={p.company} />
                        {p.logo && (
                          <img src={p.logo} alt="Lemon Tree Counseling logo" className="h-auto max-h-36 w-auto max-w-full object-contain mb-4" loading="lazy" decoding="async" />
                        )}
                        <p className="text-muted-foreground text-sm italic mb-5">{p.specialty}</p>
                        <span className="gold-cta mt-auto">
                          Learn More
                          <RppArrow />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-foreground text-sm text-center mt-6 max-w-3xl mx-auto">
              Listed professionals are independent. Visitors contact and hire them directly; Real Property Planning receives
              nothing. Check any counselor's Washington license with the{" "}
              <a href={DOH_LICENSE_SEARCH} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 font-semibold">
                Department of Health provider credential search
              </a>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-6">Why the emotional side matters</h2>
            <p className="text-foreground text-lg leading-relaxed mb-6">
              Decisions about a parent's care, money and home are rarely only practical. Guilt about a move, worry over what
              assisted living costs, grief that starts before a loss, and disagreements between siblings can keep a family from
              deciding anything at all. A licensed therapist gives the people involved a place to sort through those feelings,
              separately or together, so the practical decisions can move forward.
            </p>
            <p className="text-foreground text-lg leading-relaxed">
              For the practical side, see{" "}
              <Link to="/helping-an-aging-parent" className="underline underline-offset-2 font-semibold">Helping an Aging Parent</Link>{" "}
              and{" "}
              <Link to="/aging-life-care-managers" className="underline underline-offset-2 font-semibold">Aging Life Care Managers</Link>,
              who coordinate care and can help a family plan.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background">
        <div className="container px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-3">
              {FAMILY_COUNSELING_FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-lg px-6 bg-secondary">
                  <AccordionTrigger className="text-left font-serif text-foreground hover:text-gold hover:no-underline px-6 py-5" style={{ fontSize: "20px", fontWeight: "700" }}>
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent forceMount className="text-foreground text-base leading-relaxed pb-5 data-[state=closed]:hidden">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CTASection />
      <BackToProfessionalsButton />
      <DisclaimerSection />
    </main>
    <Footer />
  </>
);

export default FamilyCaregiverCounseling;
