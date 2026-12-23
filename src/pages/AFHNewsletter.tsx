import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import NewsletterSignup from "@/components/NewsletterSignup";
import RppArrow from "@/components/RppArrow";

/**
 * /afh-club/newsletter (Dec 22, 2026): the AFH Club newsletter's own page, so it
 * can be linked from the AFH Club bar on every AFH Club page (the "Newsletter"
 * button) and given out on its own. Before this the AFH signup sat at the foot
 * of AFH pages and in the second half of /newsletter, where few people reached it.
 *
 * Promises stay to what the site already sends: new listings, the monthly market
 * report, and DSHS, Medicaid-rate and financing changes that matter to owners
 * and buyers, only when there is something worth knowing. If the Washington
 * Weekly Brief starts going out every week, update the copy here then, not before.
 *
 * Signs up to the AFH Club MailerLite group (list="afh"). The footer signup is
 * hidden on this page (Footer.tsx) so it does not carry two forms.
 * Class prefix "afhn-" avoids the index.css substring traps (card, tile, btn, cta).
 */

const GREEN = "#0a5648";
const DARK = "#192A19";
const CREAM = "#F3F0EA";
const INK = "#141210";
const FONT = "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif";

const CSS = `
.afhn { font-family: ${FONT}; color: ${INK}; }
.afhn .afhn-top { background: ${DARK}; color: ${CREAM}; }
.afhn .afhn-wrap { max-width: 980px; margin: 0 auto; padding: 0 20px; }
.afhn .afhn-top .afhn-wrap { padding-top: 40px; padding-bottom: 36px; }
.afhn p.afhn-eyebrow { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 10px !important; font-size: 14px !important; font-weight: 700 !important; letter-spacing: .14em; text-transform: uppercase; color: #E3A35B !important; }
.afhn p.afhn-eyebrow svg { width: 18px; height: 18px; }
.afhn h1.afhn-h1 { margin: 0 0 12px !important; font-size: clamp(32px, 4.4vw, 46px) !important; line-height: 1.12 !important; font-weight: 700 !important; color: ${CREAM} !important; }
.afhn p.afhn-lead { max-width: 700px; margin: 0 !important; font-size: 19px !important; line-height: 1.55 !important; color: #e3efeb !important; }
.afhn .afhn-body { padding: 36px 0 48px; }
.afhn .afhn-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); gap: 36px; align-items: start; }
@media (max-width: 860px) { .afhn .afhn-grid { grid-template-columns: 1fr; gap: 24px; } }
.afhn h2.afhn-h2 { margin: 0 0 14px !important; font-size: 24px !important; line-height: 1.25 !important; font-weight: 700 !important; color: ${GREEN} !important; }
.afhn ul.afhn-list { margin: 0 0 22px !important; padding: 0 !important; list-style: none !important; }
.afhn ul.afhn-list li { position: relative; margin: 0 0 14px !important; padding: 0 0 0 30px !important; font-size: 18px !important; line-height: 1.5 !important; }
.afhn ul.afhn-list li::before { content: ""; position: absolute; left: 0; top: 4px; width: 20px; height: 20px; border-radius: 50%; background: ${GREEN} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M5.5 10.5l3 3 6-7' fill='none' stroke='%23fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 20px no-repeat; }
.afhn ul.afhn-list li strong { color: ${INK}; }
.afhn p.afhn-p { margin: 0 0 14px !important; font-size: 17px !important; line-height: 1.6 !important; color: #44403c !important; }
.afhn a.afhn-link { display: inline-flex; align-items: center; gap: 8px; font-size: 17px !important; font-weight: 700 !important; color: ${GREEN} !important; text-decoration: none !important; }
@media (hover: hover) { .afhn a.afhn-link:hover { text-decoration: underline !important; text-underline-offset: 4px; } }
.afhn .afhn-form .rpp-news.rpp-news { margin: 0 !important; max-width: none; }
`;

const AFHNewsletter = () => (
  <>
    <SEOHead
      title="AFH Club Newsletter: Washington Adult Family Home Updates | Real Property Planning"
      description="Free email updates for Washington adult family home owners, buyers and investors: new AFH listings, the monthly AFH market report, and DSHS licensing, Medicaid rate and financing changes. Only when there's something worth knowing."
      canonical="https://realpropertyplanning.com/afh-club/newsletter"
    />
    <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "AFH Club", url: "/afh-club" }, { name: "Newsletter", url: "/afh-club/newsletter" }]} />
    <style dangerouslySetInnerHTML={{ __html: CSS }} />
    <Header />
    <main id="main-content" className="afhn">
      <div className="afhn-top">
        <div className="afhn-wrap">
          <p className="afhn-eyebrow"><Mail aria-hidden="true" /> Free · Washington State</p>
          <h1 className="afhn-h1">The AFH Club Newsletter</h1>
          <p className="afhn-lead">For adult family home owners, buyers and investors in Washington: what's for sale, what's selling, and the rule and rate changes that affect what a home is worth.</p>
        </div>
      </div>
      <div className="afhn-body">
        <div className="afhn-wrap afhn-grid">
          <div>
            <h2 className="afhn-h2">What subscribers get</h2>
            <ul className="afhn-list">
              <li><strong>New listings</strong>: adult family homes and AFH businesses as they come up for sale in Washington.</li>
              <li><strong>The monthly AFH Market Report</strong>: what sold, for how much, and newly licensed homes across the state.</li>
              <li><strong>Changes that matter</strong>: DSHS licensing and change-of-ownership rules, Medicaid rates and financing, with what each could mean for buying, selling or leasing a home.</li>
            </ul>
            <p className="afhn-p">Sent only when there's something worth knowing. No filler, never daily, and every email has an unsubscribe link.</p>
            <Link to="/afh-club/market-report" className="afhn-link">See the latest market report <RppArrow size={24} /></Link>
          </div>
          <div className="afhn-form">
            <NewsletterSignup
              variant="afh"
              list="afh"
              source="afh-newsletter-page"
              copy={{
                eyebrow: "AFH Club · Free by email",
                heading: "Get AFH Club updates by email",
                body: "Join Washington AFH owners, buyers and investors. Unsubscribe any time.",
                cta: "Subscribe free",
              }}
            />
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </>
);

export default AFHNewsletter;
