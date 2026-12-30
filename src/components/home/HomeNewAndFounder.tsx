import { Link } from "react-router-dom";
import { NEW_GUIDES } from "@/data/guideLibrary";
import { BROKER_PHOTO } from "@/data/featuredProfessionalAssets";
import { HUB_FOUNDER_NAME, FEATURED_BROKER, FEATURED_APPRAISER } from "@/data/featuredProfessionals";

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
.hn-founder { display: flex; gap: 20px; align-items: center; border-top: 1px solid #e7e5e4; border-bottom: 1px solid #e7e5e4; padding: 24px 0; }
.hn-founder img { flex-shrink: 0; width: 104px; height: 104px; border-radius: 50%; object-fit: cover; object-position: center 20%; border: 1px solid #d6d3d1; }
html body main .hn-founder p.hn-ftext { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; line-height: 1.6 !important; color: #1c1917 !important; margin: 0 !important; }
html body main .hn-founder p.hn-fname { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; font-weight: 700 !important; line-height: 1.3 !important; color: #0D3A76 !important; margin: 10px 0 2px !important; }
html body main .hn-founder p.hn-fcred { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 14.5px !important; line-height: 1.45 !important; color: #57534e !important; margin: 0 0 6px !important; }
html body main .hn-founder a.hn-flink { display: inline-flex; align-items: center; gap: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; font-weight: 700 !important; color: #1B3A6B !important; text-decoration: none !important; min-height: 44px; }
@media (max-width: 560px) { .hn-founder { flex-direction: column; text-align: center; } }
.hn-founder.hn-founder2 { align-items: flex-start; gap: 24px; }
.hn-founder2 img.hn-portrait { flex-shrink: 0; width: 140px; height: 183px; border-radius: 8px; border: 0; object-fit: cover; object-position: center; box-shadow: none; }
html body main .hn-founder2 p.hn-ftext { color: #252525 !important; }
html body main .hn-founder2 p.hn-ftext2 { margin-top: 14px !important; }
html body main .hn-founder2 p.hn-fname { font-size: 19px !important; margin-top: 16px !important; }
html body main .hn-founder2 p.hn-fcred { color: #444444 !important; font-size: 15px !important; }
html body main .hn-founder2 a.hn-flink:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; border-radius: 6px; }
@media (max-width: 560px) { .hn-founder.hn-founder2 { flex-direction: column; align-items: flex-start; text-align: left; gap: 18px; } .hn-founder2 img.hn-portrait { width: 132px; height: 172px; } }
`;

/* Dec 30, 2026 (owner): article dates show the month and year only. */
const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" });

export function HomeNewOnSite() {
  const items = NEW_GUIDES.slice(0, 2);
  if (items.length === 0) return null;
  return (
    <div className="hn-wrap">
      <style>{CSS}</style>
      <h2 className="hn-title">Latest articles</h2>
      <div className="hn-grid">
        {items.map((n) => (
          <Link key={n.href} to={n.href} className="hn-item">
            {n.img && <img src={n.thumb ?? n.img} alt="" width={96} height={128} loading="lazy" decoding="async" />}
            <span>
              <span className="hn-tag">{fmt(n.date)}</span>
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

/* Dec 29, 2026 (Section 5 review): the founder's original portrait (3:4, no crop to a circle),
   like an author's photo in a publication, and his statement in two paragraphs. */
const FOUNDER_PORTRAIT = "/founder-portrait.webp";
const FOUNDER_PORTRAIT_3X = "/founder-portrait-3x.webp";

export function HomeFounder() {
  return (
    <div className="hn-wrap">
      <style>{CSS}</style>
      <div className="hn-founder hn-founder2">
        <img className="hn-portrait" src={FOUNDER_PORTRAIT} srcSet={`${FOUNDER_PORTRAIT} 2x, ${FOUNDER_PORTRAIT_3X} 3x`} alt={`Portrait of ${HUB_FOUNDER_NAME}, founder of Real Property Planning`} width={140} height={183} loading="lazy" decoding="async" />
        <div>
          {/* The founder's own words (statement updated Dec 29, 2026). Signed, so written as "I". */}
          <p className="hn-ftext">
            In more than 20 years as a Washington real estate broker and appraiser, I&rsquo;ve helped families navigate estate sales, inherited homes and the difficult decisions that come with aging. I&rsquo;ve seen firsthand how overwhelming these situations can become and how important it is to have reliable information before making decisions.
          </p>
          <p className="hn-ftext hn-ftext2">
            I built Real Property Planning to share what I&rsquo;ve learned and help others move forward with greater clarity and confidence. If you can&rsquo;t find your answer here, please ask.
          </p>
          <p className="hn-fname">{HUB_FOUNDER_NAME}</p>
          <p className="hn-fcred">Founder · Certified Residential Appraiser, {FEATURED_APPRAISER.firm} · Broker, {FEATURED_BROKER.brokerage}</p>
          <Link to="/about#founder" className="hn-flink">About the founder <svg className="rpp-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></Link>
        </div>
      </div>
    </div>
  );
}
