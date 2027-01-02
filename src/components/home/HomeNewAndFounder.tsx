import { Link } from "react-router-dom";
import { NEW_GUIDES } from "@/data/guideLibrary";
import { HUB_FOUNDER_NAME, FEATURED_BROKER } from "@/data/featuredProfessionals";

/**
 * Homepage additions (Dec 24, 2026, test version):
 *  - HomeNewOnSite: the newest articles with covers, from NEW_GUIDES in
 *    src/data/guideLibrary.ts (the same list the guides library shows), so a new
 *    article added there appears on both pages.
 *  - HomeFounder: who is behind the site. The homepage is the one place the
 *    founder's headshot and name appear on it (rule: one headshot, one name).
 * Class prefix "hn-" (index.css overrides card/tile/section/btn/cta names).
 */

const CSS = `
.hn-wrap { max-width: 1040px; margin: 0 auto; padding: 0 20px; }
html body main .hn-wrap h2.hn-title { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 28px !important; font-weight: 700 !important; color: #142c52 !important; line-height: 1.25 !important; margin: 0 0 16px !important; } /* Dec 29, 2026 (Section 4): a touch larger */
.hn-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
a.hn-item.hn-item { display: flex; gap: 14px; align-items: flex-start; border: 1px solid #d6d3d1; border-radius: 12px; background: #fff; padding: 14px; text-decoration: none !important; }
@media (hover: hover) { a.hn-item.hn-item:hover { border-color: #1B3A6B; box-shadow: 0 6px 18px rgba(13,58,118,0.10); } }
a.hn-item.hn-item:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; }
html body main .hn-more a:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; border-radius: 6px; }
.hn-more svg.rpp-chev { width: 20px; height: 20px; }
a.hn-item img { flex-shrink: 0; width: 96px; height: 128px; object-fit: cover; border-radius: 6px; }
html body main a.hn-item span.hn-tag { display: block; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 13px; font-weight: 700 !important; letter-spacing: .05em; text-transform: uppercase; color: #8F1A2B; }
html body main a.hn-item span.hn-name { display: block; margin-top: 4px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 19px; font-weight: 700 !important; line-height: 1.3; color: #142c52; }
html body main a.hn-item span.hn-blurb { display: block; margin-top: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15.5px; line-height: 1.5; color: #333333; }
.hn-more { margin-top: 14px; }
html body main .hn-more a { display: inline-flex; align-items: center; gap: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; font-weight: 700 !important; color: #1B3A6B !important; text-decoration: none !important; min-height: 44px; }
html body main .hn-wrap p.hn-mission { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; max-width: 680px !important; margin: 0 auto !important; text-align: center !important; text-wrap: balance; font-size: 19px !important; font-weight: 500 !important; line-height: 1.55 !important; color: #1c1917 !important; }
html body main .hn-wrap span.hn-keep { white-space: nowrap; font: inherit !important; letter-spacing: inherit !important; color: inherit !important; }
html body main .hn-note a.hn-flink { white-space: nowrap; }
.hn-note { display: flex; gap: 24px; align-items: flex-start; max-width: 680px; margin: 30px auto 0; text-align: left; }
.hn-note img.hn-portrait { flex-shrink: 0; width: 104px; height: 136px; border-radius: 8px; border: 0; object-fit: cover; }
html body main .hn-note blockquote.hn-quote { margin: 0 !important; padding: 0 !important; border: 0 !important; background: none !important; }
html body main .hn-note blockquote.hn-quote p { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; margin: 0 !important; font-size: 18px !important; font-style: normal !important; font-weight: 400 !important; line-height: 1.55 !important; color: #252525 !important; }
html body main .hn-note p.hn-fname { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; margin: 14px 0 2px !important; font-size: 18px !important; font-weight: 700 !important; line-height: 1.3 !important; color: #0D3A76 !important; }
html body main .hn-note p.hn-fcred { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; margin: 0 0 4px !important; font-size: 15px !important; line-height: 1.45 !important; color: #444444 !important; }
html body main .hn-note a.hn-flink { display: inline-flex; align-items: center; gap: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; font-weight: 700 !important; color: #1B3A6B !important; text-decoration: none !important; min-height: 44px; }
html body main .hn-note a.hn-flink:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; border-radius: 6px; }
@media (max-width: 560px) { .hn-note { gap: 16px; } .hn-note img.hn-portrait { width: 84px; height: 110px; } html body main .hn-wrap p.hn-mission { font-size: 18px !important; } html body main .hn-note blockquote.hn-quote p { font-size: 17px !important; } }
`;

/* Dec 30, 2026 (owner): article dates show the month and year only. */
const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });

export function HomeNewOnSite() {
  const items = NEW_GUIDES.slice(0, 2);
  if (items.length === 0) return null;
  return (
    <div className="hn-wrap">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2 className="hn-title">Latest articles</h2>
      <div className="hn-grid">
        {items.map((n) => (
          <Link key={n.href} to={n.href} className="hn-item">
            {n.img && <img src={n.thumb ?? n.img} alt="" width={96} height={128} loading="lazy" decoding="async" />}
            <span>
              <span className="hn-tag">{n.updated ? "Updated " : ""}{fmt(n.date)}</span>
              <span className="hn-name">{n.title}</span>
              <span className="hn-blurb">{n.blurb}</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="hn-more">
        <Link to="/guides-and-resources">See all guides and articles <svg className="rpp-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></Link>
      </div>
    </div>
  );
}

/* Jan 1, 2027 (owner): the site's purpose first, then a small photo and a short note, so the
   section is about the site without hiding who runs it. The brokerage stays beside "Broker":
   WAC 308-124B-210 wants the firm's name wherever brokerage services are advertised. Appraisal
   firm and full credentials are on the About page. */
const FOUNDER_PORTRAIT = "/founder-portrait.webp";
const FOUNDER_PORTRAIT_3X = "/founder-portrait-3x.webp";

export function HomeFounder() {
  return (
    <div className="hn-wrap">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <h2 className="hn-title">About <span className="hn-keep">Real Property Planning</span></h2>
      <p className="hn-mission">
        Real Property Planning is an independent educational resource created to help Washington families make informed decisions about aging, housing, inherited property and estate settlement.
      </p>
      <div className="hn-note">
        <img className="hn-portrait" src={FOUNDER_PORTRAIT} srcSet={`${FOUNDER_PORTRAIT} 2x, ${FOUNDER_PORTRAIT_3X} 3x`} alt={`Portrait of ${HUB_FOUNDER_NAME}, founder of Real Property Planning`} width={104} height={136} loading="lazy" decoding="async" />
        <div>
          <blockquote className="hn-quote">
            <p>&ldquo;After more than 20 years of helping Washington families navigate property and life transitions, I recognized the need for a resource where people could find answers before making important decisions.&rdquo;</p>
          </blockquote>
          <p className="hn-fname">{HUB_FOUNDER_NAME}</p>
          <p className="hn-fcred">Founder · Washington Real Estate Broker, <span className="hn-keep">{FEATURED_BROKER.brokerage}</span></p>
          <Link to="/about#founder" className="hn-flink">About the founder <svg className="rpp-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></Link>
        </div>
      </div>
    </div>
  );
}
