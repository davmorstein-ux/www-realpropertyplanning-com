import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import NewsletterSignup from "@/components/NewsletterSignup";
import HelpedPrompt from "@/components/HelpedPrompt";
import { isProbatePath } from "@/data/checklistPdf";

import alcaLogo from "@/assets/senior-advocates-alca-partner-washington.webp";
/* Oct 27, 2026 (performance): a 212px copy; the badge shows at about 100px. */
import naosaBadge from "@/assets/perf/senior-advocates-naosa-badge-212.webp";
import naepcLogo from "@/assets/estate-planners-naepc-badge-washington.webp";
import kccLogo from "@/assets/king-county-collaborative-law-logo.webp";

/* HOMEPAGE FOOTER (Dec 10, 2026, David's B2 homepage): the same footer and the
   same links on white, and on phones the four link groups fold up behind their
   titles. Sitewide since Dec 10, 2026 (David); AFH Club pages keep the Club's green. */
const HOME_FOOTER_CSS = `
footer.rpp-ftr-home.rpp-ftr-home { background-color: #ffffff !important; padding-top: 2rem !important; }
:is(footer.rpp-ftr-home, main#main-content.hb) .rpp-footer-news .rpp-news.rpp-news { --rpp-news-accent: #0D3A76 !important; --rpp-news-accent-hover: #082A57 !important; background: #ffffff; border: 1px solid #d6d3d1; border-radius: 26px; padding: 40px 44px; }
:is(footer.rpp-ftr-home, main#main-content.hb) .rpp-footer-news .rpp-news-heading.rpp-news-heading.rpp-news-heading { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; font-size: 32px !important; font-weight: 700 !important; line-height: 1.12 !important; letter-spacing: -0.03em !important; color: #1c1917 !important; text-wrap: balance; }
:is(footer.rpp-ftr-home, main#main-content.hb) .rpp-news-body.rpp-news-body { font-size: 19px !important; line-height: 1.5 !important; color: #44403c !important; }
:is(footer.rpp-ftr-home, main#main-content.hb) .rpp-news-input.rpp-news-input { min-height: 54px; border: 1.5px solid #78716c !important; border-radius: 999px !important; padding: 12px 22px !important; font-size: 18px !important; }
:is(footer.rpp-ftr-home, main#main-content.hb) .rpp-news-submit.rpp-news-submit { min-height: 54px; border-radius: 999px !important; padding: 12px 26px !important; font-size: 18px !important; font-weight: 600 !important; }
:is(footer.rpp-ftr-home, main#main-content.hb) .rpp-news-fine.rpp-news-fine { font-size: 16px !important; }
footer.rpp-ftr-home p.rpp-footer-news-other.rpp-footer-news-other { color: #1c1917 !important; font-size: 17px; }
/* Dec 27, 2026 (homepage audit: the box was tall on laptops): on the homepage at laptop
   width the box is wider and split in two. Words on the left; the row of pages, the email
   box and the button on the right. Phones and the footer version are unchanged. */
@media (min-width: 1000px) {
  main#main-content.hb .rpp-footer-news, main#main-content.hb .rpp-footer-news .rpp-news.rpp-news { max-width: 1080px !important; }
  main#main-content.hb .rpp-footer-news .rpp-news.rpp-news { padding: 40px 48px 36px; }
  main#main-content.hb .rpp-footer-news .rpp-news form { display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr); column-gap: 52px; align-items: start; }
  main#main-content.hb .rpp-footer-news .rpp-news-intro { display: contents; }
  main#main-content.hb .rpp-footer-news .rpp-news-intro > p.rpp-news-eyebrow { grid-column: 1; grid-row: 1; margin: 0 0 14px !important; }
  main#main-content.hb .rpp-footer-news .rpp-news-intro > div:not(.rpp-news-strip) { grid-column: 1; grid-row: 2 / 7; }
  main#main-content.hb .rpp-footer-news .rpp-news-strip { grid-column: 2; grid-row: 1 / 3; --rpp-np-w: 92px; margin: 0 0 26px; }
  main#main-content.hb .rpp-footer-news .rpp-news form > :not(.rpp-news-intro) { grid-column: 2; }
  main#main-content.hb .rpp-footer-news .rpp-news-row { flex-wrap: wrap; gap: 10px; }
  main#main-content.hb .rpp-footer-news .rpp-news-row > * { flex: 1 1 100% !important; width: 100% !important; max-width: none !important; }
  main#main-content.hb .rpp-footer-news .rpp-news-row button { justify-content: center; }
}
footer.rpp-ftr-home p.rpp-footer-news-other.rpp-footer-news-other a { color: #0a5648 !important; }
footer.rpp-ftr-home .rpp-footer-col-heading.rpp-footer-col-heading { color: #1c1917 !important; font-size: 17px !important; letter-spacing: 0 !important; text-transform: none !important; border-bottom: 0 !important; }
footer.rpp-ftr-home .rpp-footer-link.rpp-footer-link, footer.rpp-ftr-home .rpp-footer-nap.rpp-footer-nap, footer.rpp-ftr-home .rpp-footer-tagline.rpp-footer-tagline { color: #44403c !important; }
footer.rpp-ftr-home .rpp-footer-disclaimer.rpp-footer-disclaimer { color: #44403c !important; font-size: 16px !important; }
footer.rpp-ftr-home .rpp-footer-disclaimer.rpp-footer-disclaimer a { color: #1c1917 !important; }
@media (hover: hover) { footer.rpp-ftr-home a.rpp-footer-link.rpp-footer-link:hover, footer.rpp-ftr-home a.rpp-footer-nap.rpp-footer-nap:hover { color: #8F1A2B !important; } }
footer.rpp-ftr-home.rpp-ftr-afh .rpp-footer-news .rpp-news.rpp-news { --rpp-news-accent: #0a5648 !important; --rpp-news-accent-hover: #073f35 !important; }
footer.rpp-ftr-home .rpp-ftr-rule { border-top: 1px solid #e7e5e4 !important; }
footer.rpp-ftr-home button.rpp-ftr-fold { display: flex !important; width: 100%; align-items: center; justify-content: space-between; min-height: 56px; margin: 0 !important; padding: 0 2px !important; background: none !important; border: 0 !important; color: #1c1917 !important; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; font-size: 18px !important; font-weight: 600 !important; text-align: left; cursor: pointer; }
footer.rpp-ftr-home button.rpp-ftr-fold:focus-visible { outline: 3px solid #8F1A2B !important; outline-offset: 2px; }
footer.rpp-ftr-home button.rpp-ftr-fold svg { width: 20px; height: 20px; flex: none; }
@media (max-width: 760px) {
  :is(footer.rpp-ftr-home, main#main-content.hb) .rpp-footer-news .rpp-news.rpp-news { padding: 32px 22px; }
  :is(footer.rpp-ftr-home, main#main-content.hb) .rpp-footer-news .rpp-news-heading.rpp-news-heading.rpp-news-heading { font-size: 30px !important; }
  :is(footer.rpp-ftr-home, main#main-content.hb) .rpp-news-submit.rpp-news-submit { width: 100%; }
  footer.rpp-ftr-home .rpp-footer-grid { grid-template-columns: minmax(0, 1fr) !important; gap: 0 !important; margin-bottom: 0 !important; }
  footer.rpp-ftr-home .rpp-ftr-col:last-child { border-bottom: 0; }
  footer.rpp-ftr-home .rpp-ftr-col { border-bottom: 1px solid #e7e5e4; }
  footer.rpp-ftr-home .rpp-ftr-links { padding: 0 2px 18px; }
  footer.rpp-ftr-home .rpp-ftr-links a.rpp-footer-link.rpp-footer-link, footer.rpp-ftr-home .rpp-ftr-links a.rpp-footer-nap.rpp-footer-nap { font-size: 18px !important; padding: 10px 0 !important; }
}
`;

/** The homepage's checklist signup (Dec 17, 2026, David: "AFH Club should be below
 *  the newsletter"). On the homepage the box sits inside <main>, just above the AFH
 *  Club band, instead of in the footer, so the order reads checklist, then AFH Club.
 *  Same list, same PDF, same source tag as when it lived in the footer. The
 *  "See the AFH Club newsletter" line is left off here: the AFH Club band right
 *  below it does that job. Its styles are HOME_FOOTER_CSS, which the footer injects
 *  on every page, scoped to main#main-content.hb as well. */
export const HomeChecklistSignup = () => (
  <div className="rpp-footer-news">
    {/* Dec 22, 2026 (owner, from reader feedback): nothing handed over before an address is
        given. The PDF arrives in a personal welcome email (MailerLite automation on the
        Family group); the box lists three reasons to sign up. */}
    <NewsletterSignup
      variant="footer"
      list="family"
      source="footer:/"
      emailOnly
      checklist={false}
      doneMessage={
        <>
          <p style={{ margin: "0 0 10px", fontWeight: 700, fontSize: 20 }}>Thank you. Your checklist is on its way.</p>
          <p style={{ margin: 0 }}>
            Look for an email from Real Property Planning in the next few minutes, with a link to the checklist. If it
            isn&apos;t there, check your spam or promotions folder.
          </p>
        </>
      }
      copy={{
        /* Dec 28, 2026 (owner): newsletter first, the checklist as a free bonus, so someone
           who only wants the newsletter sees this box is for them too. */
        eyebrow: "Free newsletter · plus a free checklist",
        // No big heading (owner, Dec 28, 2026): the small heading and the line below say it.
        heading: "",
        body: "What you'll receive: helpful articles on caring for an aging parent, inheriting a home and settling an estate.",
        benefits: [
          "New guides and calculators as they are published, and what care costs in Washington",
          "The free 7-step Family Home Checklist, sent to your inbox right away",
          "A fill-in summary page to keep with your important papers",
        ],
        cta: "Sign me up",
      }}
    />
  </div>
);

/** One footer group. With `fold` (homepage on phones) its title opens and closes it;
 *  the links stay in the HTML either way. */
const FooterGroup = ({ title, fold, heading, children }: { title: string; fold: boolean; heading?: ReactNode; children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const id = `ftr-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <div className="rpp-ftr-col">
      {fold ? (
        <button type="button" className="rpp-ftr-fold" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          {title}
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d={open ? "M4 10h12" : "M4 10h12M10 4v12"} /></svg>
        </button>
      ) : (
        heading ?? <span className="rpp-footer-col-heading">{title}</span>
      )}
      <div id={id} className="rpp-ftr-links" hidden={fold && !open}>{children}</div>
    </div>
  );
};

const Footer = () => {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(max-width: 760px)");
    if (!mq) return;
    const set = () => setPhone(mq.matches);
    set();
    mq.addEventListener?.("change", set);
    return () => mq.removeEventListener?.("change", set);
  }, []);
  const fold = phone;
  /* Newsletter signup on every page (Oct 16, 2026). Before this the general
     signup appeared on one page out of 170+, so nobody found it. AFH Club pages
     get the AFH list; everything else the family list. Not shown on
     /newsletter itself, which carries both forms. */
  const isAFH = pathname.startsWith("/afh-club");
  /* Hidden where the page has its own signup offering the same checklist
     (Oct 25, 2026), so a visitor never sees the offer twice. */
  const showNews = !["/newsletter", "/my-plan", "/family-home-planning", "/afh-club/newsletter", "/afh-club"] /* /afh-club: its green newsletter band already asks (Dec 23, 2026) */.includes(pathname.replace(/\/$/, ""));
  return (
    <>
    {/* "Did this help?" testimonial ask on family-side guides and calculators only (Dec 20, 2026). */}
    <HelpedPrompt />
    <footer className={`rpp-ftr-home${isAFH ? " rpp-ftr-afh" : ""}`} data-nosnippet="true" style={{ backgroundColor: "#23211f", padding: "2.5rem 0 1.5rem" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .rpp-footer-news { margin: 0 auto 2.75rem; max-width: 760px; }
        .rpp-footer-news .rpp-news.rpp-news { margin: 0 auto; max-width: 760px; }
        .rpp-footer-news p.rpp-footer-news-other {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: 16px; line-height: 1.5; color: rgba(255,255,255,0.85);
          text-align: center; margin: 14px 0 0;
        }
        .rpp-footer-news p.rpp-footer-news-other a { color: #fff; text-decoration: underline; text-underline-offset: 3px; }
        .rpp-footer-link {
          color: rgba(255,255,255,0.72) !important;
          text-decoration: none !important;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
          font-size: 16px !important;
          line-height: 1.4 !important;
          transition: color 0.15s ease !important;
          display: block !important;
          padding: 2px 0 !important;
        }
        .rpp-footer-link:hover { color: #e0737d !important; }

        /* HEADING COLOUR CHANGED — was #5757ff, which measures about 3.0:1
           against the #23211f footer background. AA needs 4.5:1 for text
           this size (15px bold does not qualify as "large text", which
           starts at 18.66px bold). #9a9aff keeps the periwinkle character
           at roughly 5.9:1. Applied to all four headings so the columns and
           the contact block stay identical. */
        .rpp-footer-col-heading {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
          font-size: 15px !important;
          font-weight: 700 !important;
          letter-spacing: 0.14em !important;
          text-transform: uppercase !important;
          color: #9a9aff !important;
          margin: 0 0 0.6rem 0 !important;
          padding-bottom: 0.4rem !important;
          border-bottom: 1px solid rgba(255,255,255,0.1) !important;
          display: block !important;
          text-decoration: none !important;
        }
        a.rpp-footer-col-heading:hover { color: #b8b8ff !important; }

        .rpp-footer-grid {
          display: grid !important;
          grid-template-columns: 1.75fr 1.3fr 1.5fr 1.35fr !important; /* Dec 18, 2026: wider About column, so its links stay on one line */
          gap: 2rem !important;
          margin-bottom: 2rem !important;
        }
        @media (max-width: 900px) {
          .rpp-footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 520px) {
          .rpp-footer-grid { grid-template-columns: 1fr !important; }
        }

        /* NAP items now carry the same typography as .rpp-footer-link.
           WAS: 16px at 0.65 opacity, display:flex with an 8px gap left over
           from an icon treatment that is no longer used — the flex layout
           was also why these sat on a different vertical rhythm to the
           link columns. */
        .rpp-footer-nap {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
          font-size: 16px !important;
          line-height: 1.4 !important;
          color: rgba(255,255,255,0.72) !important;
          display: block !important;
          padding: 2px 0 !important;
          text-decoration: none !important;
          transition: color 0.15s ease !important;
        }
        a.rpp-footer-nap:hover { color: #e0737d !important; }

        /* Tagline. WAS 13px at 0.55 opacity in a separate treatment — the
           smallest and faintest text in the block. Now matches the links,
           held slightly back by opacity rather than by size. */
        .rpp-footer-tagline {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
          font-size: 16px !important;
          line-height: 1.4 !important;
          color: rgba(255,255,255,0.72) !important;
          margin: 0 0 0.75rem 0 !important;
          max-width: 260px !important;
        }

        /* WAS 11px at 0.38 opacity — roughly 2.6:1, well under AA, and below
           any reasonable minimum size. 13px at 0.62 reaches about 4.6:1 and
           still reads as fine print. */
        .rpp-footer-disclaimer {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
          font-size: 13px !important;
          color: rgba(255,255,255,0.82) !important;
          line-height: 1.6 !important;
          text-align: center !important;
          max-width: 820px !important;
          margin: 0 auto 0.5rem auto !important;
        }
        .rpp-footer-disclaimer a {
          color: rgba(255,255,255,0.9) !important;
          text-decoration: underline !important;
        }
      ` }} />
      <style dangerouslySetInnerHTML={{ __html: HOME_FOOTER_CSS }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem" }}>
        {showNews && !isHome && (
          <div className="rpp-footer-news">
            <NewsletterSignup
              /* Probate and inherited-property pages offer the probate checklist (Dec 14, 2026). */
              variant={isAFH ? "afhFooter" : isProbatePath(pathname) ? "probate" : "footer"}
              list={isAFH ? "afh" : "family"}
              source={isProbatePath(pathname) && !isAFH ? `footer-probate:${pathname}` : `footer:${pathname}`}
            />
            <p className="rpp-footer-news-other">
              {isAFH ? (
                <>Looking for help with a parent's care or an inherited home? <Link to="/newsletter">See the family newsletter</Link>.</>
              ) : (
                <>Buy, own or invest in an adult family home? <Link to="/newsletter#afh">See the AFH Club newsletter</Link>.</>
              )}
            </p>
          </div>
        )}
        {/* Main columns */}
        <div className="rpp-footer-grid">
          {/* Brand & NAP — same heading class and link typography as the
              three columns to its right, so the four read as one system. */}
          <FooterGroup title={fold ? "Contact" : "Real Property Planning"} fold={fold} heading={<Link to="/" className="rpp-footer-col-heading">Real Property Planning</Link>}>
            <p className="rpp-footer-tagline">
              Independent education and professional resources for Washington families.
            </p>
            <a href="tel:2069003015" className="rpp-footer-nap">
              (206) 900-3015
            </a>
            <a href="mailto:info@realpropertyplanning.com" className="rpp-footer-nap">
              info@realpropertyplanning.com
            </a>
            <div className="rpp-footer-nap">PO Box 1462, Woodinville, WA 98072</div>
          </FooterGroup>

          {/* Guided Journeys */}
          <FooterGroup title="Guided Journeys" fold={fold}>
            <Link to="/helping-an-aging-parent" className="rpp-footer-link">
              Helping an Aging Parent
            </Link>
            <Link to="/estate-probate-inherited-property" className="rpp-footer-link">
              Estate &amp; Probate
            </Link>
            <Link to="/what-to-do-with-the-house" className="rpp-footer-link">
              What To Do With the House
            </Link>
            <Link to="/understanding-housing-care-options" className="rpp-footer-link">
              Housing &amp; Care Options
            </Link>
            <Link to="/executor-responsibilities-first-steps" className="rpp-footer-link">
              Executor First Steps
            </Link>
            <Link to="/estate-planning-powers-of-attorney" className="rpp-footer-link">
              Estate Planning &amp; POA
            </Link>
          </FooterGroup>

          {/* Topics & Resources (was "Services" until Sept 27, 2026: the hub provides none) */}
          <FooterGroup title="Topics &amp; Resources" fold={fold}>
            <Link to="/probate-estate-sales" className="rpp-footer-link">
              Probate &amp; Estate Sales
            </Link>
            <Link to="/senior-transitions" className="rpp-footer-link">
              Senior Transitions
            </Link>
            <Link to="/why-valuation-matters" className="rpp-footer-link">
              Valuation &amp; Pricing
            </Link>
            <Link to="/for-attorneys" className="rpp-footer-link">
              For Attorneys
            </Link>
            <Link to="/guides-and-resources" className="rpp-footer-link">
              Guides &amp; Articles
            </Link>
            <Link to="/questions" className="rpp-footer-link">
              Questions &amp; Answers
            </Link>
            <Link to="/calculators" className="rpp-footer-link">
              Calculators
            </Link>
            <Link to="/afh-club/homes" className="rpp-footer-link">
              Adult Family Home Directory
            </Link>
            <Link to="/adult-family-home-costs" className="rpp-footer-link">
              AFH Cost by City &amp; County
            </Link>
            {/* The primary nav reaches this page as "Find a Professional".
                Named "Featured Professionals" here to match the page's own H1
                and title, so someone scanning the footer for the directory they
                remember seeing finds the words they remember. */}
            <Link to="/featured-professionals" className="rpp-footer-link">
              Featured Professionals
            </Link>
          </FooterGroup>

          {/* About */}
          <FooterGroup title="About" fold={fold}>
            <Link to="/about" className="rpp-footer-link">
              About
            </Link>
            <Link to="/how-the-process-works" className="rpp-footer-link">
              How the Process Works
            </Link>
            <Link to="/contact" className="rpp-footer-link">
              Contact
            </Link>
            <Link to="/newsletter" className="rpp-footer-link">
              Newsletter
            </Link>
            <Link to="/counties" className="rpp-footer-link">
              Service Areas
            </Link>
            {/* Added because /share-your-experience had exactly one inbound
                link on the entire site — a button at the bottom of
                /testimonials, below every existing testimonial. A visitor had
                to already be on that page and scroll past all of it to find
                the form, which is not a discovery path.

                Placed above Testimonials rather than below it: someone who
                came to read testimonials is not the person with one to give.
                Sits in About with the other whole-site links, so it appears on
                every page without adding a nav item. */}
            <Link to="/share-your-experience" className="rpp-footer-link">
              Share Your Experience
            </Link>
            <Link to="/testimonials" className="rpp-footer-link">
              Testimonials
            </Link>
            <Link to="/faq" className="rpp-footer-link">
              FAQs
            </Link>
            <Link to="/privacy" className="rpp-footer-link">
              Privacy
            </Link>
            <Link to="/disclaimer" className="rpp-footer-link">
              Disclaimer
            </Link>
            <Link to="/editorial-standards" className="rpp-footer-link">
              Editorial Standards
            </Link>
            <Link to="/compensation-disclosure" className="rpp-footer-link">
              Compensation Disclosure
            </Link>
            <Link to="/sitemap" className="rpp-footer-link">
              Site Map
            </Link>
            <Link to="/afh-club/site-map" className="rpp-footer-link">
              AFH Club Site Map
            </Link>
          </FooterGroup>
        </div>

        {/* Affiliations */}
        <div
          className="rpp-ftr-rule"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "1.5rem",
            marginBottom: "1.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "2.5rem",
            flexWrap: "wrap",
          }}
        >
          <a href="https://www.aginglifecare.org" target="_blank" rel="noopener noreferrer">
            <img
              src={alcaLogo}
              alt="Aging Life Care Association Corporate Partner"
              style={{ maxHeight: 52, width: "auto", objectFit: "contain" }}
              loading="lazy"
              decoding="async"
              width={1185}
              height={819}
            />
            <span className="sr-only"> (opens in a new window)</span>
          </a>
          <a href="https://www.naepc.org" target="_blank" rel="noopener noreferrer">
            <img
              src={naepcLogo}
              alt="National Association of Estate Planners & Councils"
              style={{ maxHeight: 52, width: "auto", objectFit: "contain" }}
              loading="lazy"
              decoding="async"
              width={864}
              height={265}
            />
            <span className="sr-only"> (opens in a new window)</span>
          </a>
          <a href="https://www.naosa.org" target="_blank" rel="noopener noreferrer">
            <img
              src={naosaBadge}
              alt="National Association of Senior Advocates"
              style={{ maxHeight: 64, width: "auto", objectFit: "contain" }}
              loading="lazy"
              decoding="async"
              width={212}
              height={256}
            />
            <span className="sr-only"> (opens in a new window)</span>
          </a>
          <a href="https://www.kingcountycollaborativelaw.org" target="_blank" rel="noopener noreferrer">
            <img
              src={kccLogo}
              alt="Friends of King County Collaborative Law"
              style={{ maxHeight: 52, width: "auto", objectFit: "contain" }}
              loading="lazy"
              decoding="async"
              width={496}
              height={101}
            />
            <span className="sr-only"> (opens in a new window)</span>
          </a>
        </div>

        {/* Disclaimer — compact */}
        <div className="rpp-ftr-rule" style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "1rem" }}>
          {/* CONDENSED to match the body DisclaimerSection. The full text is
              one click away at /disclaimer, and the body version — which has
              no data-nosnippet — is the one search engines and AI answer
              engines can extract.

              Kept here rather than removed because this footer is the only
              disclosure that appears on EVERY page. DisclaimerSection is
              added per page and can be missed; the footer cannot. */}
          <p className="rpp-footer-disclaimer">
            Real Property Planning is an independent educational hub. It does not provide legal, financial, tax, real
            estate brokerage, medical, or other professional services. Professionals referenced on this site are
            independently licensed and operate through their own separate businesses.{" "}
            <Link to="/disclaimer">Full disclaimer</Link>.
          </p>
          <p className="rpp-footer-disclaimer">
            Accessibility: <a href="mailto:info@realpropertyplanning.com">info@realpropertyplanning.com</a>
          </p>
          {/* Dec 18, 2026: the copyright gets its own line so it never breaks between the symbol and the year. */}
          <p className="rpp-footer-disclaimer">© {new Date().getFullYear()} Real Property Planning</p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
