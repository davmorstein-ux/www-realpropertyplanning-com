import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DisclaimerSection from "@/components/DisclaimerSection";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GoldCheck3D from "@/components/GoldCheck3D";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { Link } from "react-router-dom";


import { aboutProfileSchema } from "@/lib/schema";
import { FEATURED_BROKER, FEATURED_APPRAISER } from "@/data/featuredProfessionals";
import alcaLogo from "@/assets/senior-advocates-alca-partner-washington.webp";
import naosaBadge from "@/assets/perf/senior-advocates-naosa-badge-212.webp";
import naepcLogo from "@/assets/estate-planners-naepc-logo-washington.webp";
import kccLogo from "@/assets/king-county-collaborative-law-logo.webp";

/* Dec 29, 2026: the founder's affiliations, with the kind of each spelled out (membership,
   partnership, affiliation, award), the same logos the site already shows elsewhere. */
const AFFILIATIONS = [
  { name: "National Association of REALTORS\u00ae", kind: "Member", href: "https://www.nar.realtor", src: "/badges/nar-logo.webp", alt: "REALTOR\u00ae logo", blend: false },
  { name: "Aging Life Care Association (ALCA)", kind: "Corporate Partner", href: "https://www.aginglifecare.org", src: alcaLogo, alt: "Aging Life Care Association Corporate Partner logo", blend: true },
  { name: "National Association of Estate Planners & Councils (NAEPC)", kind: "Member", href: "https://www.naepc.org", src: naepcLogo, alt: "National Association of Estate Planners & Councils logo", blend: true },
  { name: "Friends of King County Collaborative Law", kind: "Affiliation", href: "https://www.kingcountycollaborativelaw.org", src: kccLogo, alt: "Friends of King County Collaborative Law logo", blend: true },
  { name: "National Association of Senior Advocates", kind: "Award: Best Real Estate Agent 2026", href: "https://www.naosa.org", src: naosaBadge, alt: "National Association of Senior Advocates Best Real Estate Agent 2026 award badge", blend: true },
];

const ABOUT_FOUNDER_CSS = `
.abf-root p.abf-p { font-size: 18px !important; line-height: 1.65 !important; color: #252525 !important; margin: 0 0 16px !important; }
.abf-root h3.abf-h3 { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 22px !important; font-weight: 700 !important; line-height: 1.3 !important; color: #0D3A76 !important; margin: 34px 0 12px !important; }
.abf-root h3.abf-h3.abf-h3-first { margin-top: 0 !important; }
.abf-intro { display: flex; align-items: flex-start; gap: 28px; margin: 4px 0 8px; }
.abf-intro img.abf-portrait { flex: none; width: 180px; height: 235px; border-radius: 8px; object-fit: cover; border: 0; box-shadow: none; }
.abf-idtext { padding-top: 6px; }
.abf-root p.abf-name { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 28px !important; font-weight: 700 !important; line-height: 1.2 !important; color: #0D3A76 !important; margin: 0 0 6px !important; }
.abf-root p.abf-role { font-size: 18px !important; font-weight: 600 !important; line-height: 1.4 !important; color: #252525 !important; margin: 0 0 14px !important; }
.abf-root p.abf-lic { font-size: 17px !important; line-height: 1.55 !important; color: #444444 !important; margin: 0 !important; }
.abf-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 28px 40px; }
.abf-root ul.abf-list { list-style: none !important; margin: 0 !important; padding: 0 !important; display: grid; gap: 9px; }
.abf-root ul.abf-list li { position: relative; padding-left: 20px !important; margin: 0 !important; font-size: 17px !important; line-height: 1.5 !important; color: #252525 !important; }
.abf-root ul.abf-list li::before { content: ""; position: absolute; left: 2px; top: .62em; width: 7px; height: 7px; border-radius: 50%; background: #8F1A2B; }
.abf-root p.abf-verify { margin-top: 26px !important; font-size: 17px !important; color: #444444 !important; }
.abf-root p a { color: #0D3A76 !important; text-decoration: underline !important; text-underline-offset: 3px; }
.abf-root ul.abf-logos { list-style: none !important; margin: 26px 0 22px !important; padding: 0 !important; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 24px 18px; align-items: start; }
.abf-root ul.abf-logos li { margin: 0 !important; padding: 0 !important; }
.abf-root a.abf-logo-link { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 6px; text-decoration: none !important; min-height: 44px; border-radius: 10px; padding: 4px; }
.abf-root a.abf-logo-link:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; }
.abf-logo-box { display: flex; align-items: center; justify-content: center; height: 96px; width: 100%; }
.abf-logo-box img { max-height: 96px; max-width: 100%; width: auto; height: auto; object-fit: contain; }
.abf-logo-box img.abf-blend { mix-blend-mode: multiply; }
.abf-root span.abf-logo-name { display: block; font-size: 14.5px !important; font-weight: 700 !important; line-height: 1.3 !important; color: #0D3A76 !important; }
.abf-root span.abf-logo-kind { display: block; font-size: 14px !important; font-weight: 500 !important; line-height: 1.3 !important; color: #444444 !important; }
@media (hover: hover) { .abf-root a.abf-logo-link:hover span.abf-logo-name { text-decoration: underline; } }
.abf-root p.abf-note { font-size: 15.5px !important; color: #444444 !important; }
@media (max-width: 899px) { .abf-root ul.abf-logos { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 640px) {
  .abf-cols { grid-template-columns: 1fr; }
  .abf-intro { flex-direction: column; gap: 16px; }
  .abf-intro img.abf-portrait { width: 160px; height: 209px; }
  .abf-root ul.abf-logos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
`;


/* Mirrors the homepage funnel tiles (tileMeta in RPPHomeV3.tsx) minus the
   photography. Colours and destinations are copied from there deliberately —
   if the homepage tiles change, change these to match.

   ACCESSIBILITY: all four clear AAA for white text. Burnt umber #8A4214 is
   7.32:1, green #246044 7.42:1, blue #25597E 7.48:1, plum #662D56 10.12:1.
   The previous orange #D97706 measured 3.19:1 — AA under the large-text
   threshold only — and sat at 0.95 saturation against 0.42-0.55 for its three
   neighbours, which is why it shouted. The previous violet #5D2F74 cleared
   contrast fine but had no anchor anywhere else in the palette. Keep any
   replacement at or above 7:1 and inside the 0.4-0.75 saturation band.

   Labels are hardcoded English; the homepage equivalents run through i18next,
   so these need translation keys before the non-English locales are correct. */
const nextSteps = [
  { label: "I Want to Plan Ahead", href: "/planning-before-a-crisis", bgColor: "#8A4214" },
  { label: "I'm Helping an Aging Parent", href: "/helping-an-aging-parent", bgColor: "#246044" },
  { label: "I'm Handling an Estate", href: "/estate-probate-inherited-property", bgColor: "#25597e" },
  { label: "I Need a Professional", href: "/building-your-professional-team", bgColor: "#662D56" },
];

const About = () => {
  const reducedMotion = useReducedMotion();


  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="About Real Property Planning | Senior Transitions & Estate Hub"
        description="Washington State's resource hub for senior transitions, probate, and estate real estate — with guides and a directory of independent brokers, appraisers, and other professionals."
        schemaJson={aboutProfileSchema}
      />
      <BreadcrumbSchema items={[{ name: "About", url: "/about" }]} />
      <Header />
      <main id="main-content">
        {/* About Real Property Planning — now the first thing on the page.
            The decorative hero image was removed, so this heading is promoted
            from h2 to the page's real h1 (it was previously an sr-only h1
            inside the hero). Every page still needs exactly one h1. */}
        <section className="pt-10 pb-12 bg-cream">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h1 className="font-serif text-3xl md:text-4xl text-foreground font-semibold mb-8 leading-tight">
                About Real Property Planning
              </h1>
              <div className="space-y-6 text-foreground/85 leading-relaxed text-lg">
                <p>
                  An independent educational hub for seniors, families, and the professionals who serve them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why This Site Exists */}
        <section className="py-12 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-6">Why This Site Exists</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                <p>
                  Some of the largest decisions a family makes come at a hard time: after a parent dies, when the family home has to be sold, or when someone can no longer live alone. These transitions involve real estate, legal paperwork, money, and family relationships all at once, and most people are facing them for the first time.
                </p>
                <p>
                  Real Property Planning is an independent educational hub covering probate, estate real estate, inherited property, senior housing transitions, and related topics. It gives seniors, families, executors, and trustees plain-language guidance, including which kinds of professionals can help and when to bring them in.
                </p>
                <p>
                  Real Property Planning does not provide services. It does not represent any professional or company featured on this site. Its purpose is to explain these processes clearly to the people going through them.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Who It's For */}
        <section className="py-12 bg-cream">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-6">Who It's For</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                <p>This resource was built for:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>Seniors thinking ahead about housing, estate planning, and what comes next</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>Adult children and family members helping aging parents through major transitions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>Executors and trustees managing real property as part of an estate</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>Professionals (attorneys, CPAs, financial planners, and care managers) looking for educational material to share with the families they serve</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What You'll Find Here */}
        <section className="py-12 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-6">What You'll Find Here</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>Plain-language education on probate, estate transitions, and senior housing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>Guidance on what types of professionals can help and when to involve them</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>A directory of independent professionals in relevant fields</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <GoldCheck3D size={18} className="mt-1 shrink-0" />
                    <span>Resources to help you know what to ask and what to weigh before you decide</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* About the Founder. Dec 29, 2026 (owner's founder brief): an editorial introduction
            with the original rectangular portrait, the revised biography, his qualifications,
            his affiliations and recognition, and how his own practices relate to the hub.
            Only facts the owner has supplied appear here; nothing is invented. */}
        <style dangerouslySetInnerHTML={{ __html: ABOUT_FOUNDER_CSS }} />
        <section id="founder" className="py-12 bg-cream" aria-labelledby="abf-founder-h" style={{ scrollMarginTop: 96 }}>
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto abf-root">
              <h2 id="abf-founder-h" className="font-serif text-3xl text-foreground font-semibold mb-6">About the Founder</h2>
              <div className="abf-intro">
                <img className="abf-portrait" src="/founder-portrait-3x.webp" alt="Portrait of David Stein, founder of Real Property Planning" width={180} height={235} loading="lazy" decoding="async" />
                <div className="abf-idtext">
                  <p className="abf-name">David Stein</p>
                  <p className="abf-role">Founder, Real Property Planning</p>
                  <p className="abf-lic">Washington State Licensed Real Estate Broker<br />Washington State Certified Residential Appraiser</p>
                </div>
              </div>

              <h3 className="abf-h3">Experience behind the guidance</h3>
              <p className="abf-p">For more than 20 years, David Stein has helped individuals and families navigate important real estate decisions, including probate and estate sales, inherited property, property valuation and senior housing transitions.</p>
              <p className="abf-p">His professional background spans construction and contracting, residential appraisal, real estate brokerage, e-commerce, entrepreneurship and business ownership.</p>
              <p className="abf-p">This combination of experience provides a broad understanding of real property, from its physical condition and financial value to the personal circumstances that influence important housing decisions.</p>

              <h3 className="abf-h3">Why Real Property Planning was created</h3>
              <p className="abf-p">Throughout his career, David encountered a recurring challenge: families facing significant life transitions often had access to professional services but struggled to understand how those services fit together.</p>
              <p className="abf-p">Executors were uncertain where to begin. Adult children struggled to understand the housing and care options available to their parents. Older homeowners faced difficult decisions about their homes, finances and future living arrangements.</p>
              <p className="abf-p">Finding reliable information often meant navigating multiple websites, contacting different professionals and trying to piece everything together during an already stressful time.</p>
              <p className="abf-p">Real Property Planning was created to help fill that gap.</p>

              <h3 className="abf-h3">A resource built around life&rsquo;s transitions</h3>
              <p className="abf-p">Real Property Planning brings together plain-language educational guides, practical planning tools, calculators and connections to professionals to help individuals and families make more informed decisions.</p>
              <p className="abf-p">Its purpose is to make complex subjects easier to understand, help people identify their options and provide a starting point before important decisions need to be made.</p>
              <p className="abf-p">Whether someone is planning ahead, helping an aging parent, managing an inherited property or administering an estate, access to reliable information can make the path forward clearer.</p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background" aria-labelledby="abf-qual-h">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto abf-root">
              <h2 id="abf-qual-h" className="font-serif text-3xl text-foreground font-semibold mb-6">Professional qualifications &amp; experience</h2>
              <div className="abf-cols">
                <div>
                  <h3 className="abf-h3 abf-h3-first">Qualifications</h3>
                  <ul className="abf-list">
                    <li>Washington State Licensed Real Estate Broker (license #{FEATURED_BROKER.licenseNumber})</li>
                    <li>Washington State Certified Residential Appraiser (license #{FEATURED_APPRAISER.licenseNumber})</li>
                    <li>More than 20 years of real estate industry experience</li>
                    <li>Real estate brokerage through {FEATURED_BROKER.brokerage}</li>
                    <li>Residential appraisal through {FEATURED_APPRAISER.firm}</li>
                    <li>Founder of Real Property Planning</li>
                    <li>Previous experience in construction and contracting</li>
                    <li>Entrepreneurship and business ownership</li>
                  </ul>
                </div>
                <div>
                  <h3 className="abf-h3 abf-h3-first">Areas of professional experience</h3>
                  <ul className="abf-list">
                    <li>Probate and estate property sales</li>
                    <li>Inherited and trust-owned real estate</li>
                    <li>Residential property valuation</li>
                    <li>Senior housing transitions and downsizing</li>
                    <li>Real estate representation for buyers and sellers</li>
                    <li>Adult Family Home real estate transactions</li>
                    <li>Working with executors, trustees, personal representatives and families</li>
                    <li>Collaboration with attorneys, fiduciaries and other professionals</li>
                  </ul>
                </div>
              </div>
              <p className="abf-p abf-verify">Both licenses can be checked on the Washington State Department of Licensing&rsquo;s <a href="https://dol.wa.gov/professional-licenses/look-status-business-or-professional-license" target="_blank" rel="noopener noreferrer">license lookup</a>.</p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-cream" aria-labelledby="abf-aff-h">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto abf-root">
              <h2 id="abf-aff-h" className="font-serif text-3xl text-foreground font-semibold mb-6">Professional affiliations &amp; recognition</h2>
              <p className="abf-p">Professional connections across real estate, estate planning, aging life care and collaborative law.</p>
              <ul className="abf-logos" aria-label="Professional affiliations and recognition">
                {AFFILIATIONS.map((a) => (
                  <li key={a.name}>
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="abf-logo-link">
                      <span className="abf-logo-box"><img src={a.src} alt={a.alt} loading="lazy" decoding="async" className={a.blend ? "abf-blend" : undefined} /></span>
                      <span className="abf-logo-name">{a.name}</span>
                      <span className="abf-logo-kind">{a.kind}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="abf-p abf-note">These memberships, partnerships and recognition belong to David Stein, his practices or Real Property Planning. They do not mean that any of these organizations endorses Real Property Planning or its content.</p>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background" aria-labelledby="abf-svc-h">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto abf-root">
              <h2 id="abf-svc-h" className="font-serif text-3xl text-foreground font-semibold mb-6">Professional services</h2>
              <p className="abf-p">David Stein&rsquo;s real estate brokerage and residential appraisal services are offered separately through his professional practices, not through Real Property Planning.</p>
              <p className="abf-p">Real Property Planning serves as an educational and planning resource. Its content is not a substitute for individualized legal, financial, medical or other professional advice.</p>
            </div>
          </div>
        </section>

        {/* Contact — this section exists because Contact was removed from the
            top navigation. It is the only place in the header-level structure
            where contact details now live, so do not delete it without first
            restoring the nav link. The card holds only the two actions; the
            written-out phone and email live on the Contact page (/contact),
            so they are not repeated here. */}
        <section className="py-12 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-6">Contact</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                <p>
                  Questions about the site, corrections, and requests from professionals who would like to be considered for the directory all go to the same place.
                </p>
              </div>

              <div className="mt-8 bg-card border border-border rounded-xl px-7 py-7">

               <style dangerouslySetInnerHTML={{ __html: `
                  .rpp-contact-btn.rpp-contact-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    min-height: 52px;
                    padding: 0.85rem 1.75rem;
                    border-radius: 8px;
                    font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
                    font-size: 18px !important;
                    font-weight: 700;
                    text-decoration: none !important;
                    text-transform: none !important;
                    line-height: 1.2;
                    transition: background-color 0.15s ease, color 0.15s ease;
                  }
                  .rpp-contact-btn--solid.rpp-contact-btn--solid {
                    background: #1B3A6B;
                    color: #ffffff !important;
                    border: 2px solid #1B3A6B;
                  }
                  .rpp-contact-btn--solid.rpp-contact-btn--solid:hover {
                    background: #142d54;
                    border-color: #142d54;
                  }
                  .rpp-contact-btn--outline.rpp-contact-btn--outline {
                    background: #ffffff;
                    color: #1B3A6B !important;
                    border: 2px solid #1B3A6B;
                  }
                  .rpp-contact-btn--outline.rpp-contact-btn--outline:hover {
                    background: #1B3A6B;
                    color: #ffffff !important;
                  }
                  .rpp-contact-btn.rpp-contact-btn:focus-visible {
                    outline: 3px solid #1B3A6B;
                    outline-offset: 3px;
                  }
                ` }} />
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="tel:2069003015" className="rpp-contact-btn rpp-contact-btn rpp-contact-btn--solid rpp-contact-btn--solid bg-transparent w-full sm:w-auto">
                    Call (206) 900-3015
                  </a>
                  <Link to="/contact" className="rpp-contact-btn rpp-contact-btn rpp-contact-btn--outline rpp-contact-btn--outline bg-transparent w-full sm:w-auto">
                    Send a Message
                  </Link>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mt-6">
                Real Property Planning is an educational hub and does not provide brokerage, appraisal, legal, or tax
                services. Messages about those services go to the featured broker or appraiser, who handles them personally
                through their own practice.
              </p>
            </div>
          </div>
        </section>

        {/* A Note on Independence */}
        <section className="py-12 bg-background">
          <div className="container px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-6">A Note on Independence</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                <p>
                  The professionals and companies referenced on this site are entirely independent. They are not employees, partners, members, or affiliates of Real Property Planning. Their inclusion on this site is not an endorsement or guarantee of their services. Always verify the credentials and suitability of any professional before engaging them.
                </p>
                <p>
                  Nothing on this site constitutes legal, financial, real estate, or any other professional advice. Always consult a qualified, licensed professional for guidance specific to your situation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Here Is What You Do Next */}
        <section className="py-12 bg-cream">
          <div className="container px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              {/* index.css carries global !important rules on links (underline)
                  and font sizes that silently defeat Tailwind classes and inline
                  styles. Doubled class selectors raise specificity enough to win.
                  The bg-transparent token in the className below is also load-
                  bearing: it satisfies main a:not([class*="bg-"]), which would
                  otherwise repaint the label text. */}
              <style dangerouslySetInnerHTML={{ __html: `
                .rpp-next-step.rpp-next-step {
                  text-decoration: none !important;
                }
                .rpp-next-step.rpp-next-step span {
                  color: #ffffff !important;
                }
                .rpp-next-step.rpp-next-step .rpp-next-step-label {
                  font-size: 1.25rem !important;
                  line-height: 1.375 !important;
                }
              ` }} />
              <h2 className="font-serif text-3xl text-foreground font-semibold mb-8">
                Here Is What You Do Next
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {nextSteps.map((step) => (
                  <Link
                    key={step.href}
                    to={step.href}
                    className="rpp-next-step bg-transparent group flex items-center justify-between gap-3 rounded-xl px-6 py-6 no-underline transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                    style={{ backgroundColor: step.bgColor }}
                  >
                    <span className="rpp-next-step-label text-white font-bold text-xl leading-snug">
                      {step.label}
                    </span>
                    <span aria-hidden="true" className="text-white text-2xl shrink-0">
                      &#8250;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <DisclaimerSection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
