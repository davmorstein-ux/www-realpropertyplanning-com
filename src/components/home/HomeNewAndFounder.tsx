import { Link } from "react-router-dom";
import { NEW_GUIDES } from "@/data/guideLibrary";
import RppArrow from "@/components/RppArrow";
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
html body main .hn-wrap h2.hn-title { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 24px !important; font-weight: 700 !important; color: #142c52 !important; line-height: 1.25 !important; margin: 0 0 16px !important; }
.hn-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
a.hn-item.hn-item { display: flex; gap: 14px; align-items: flex-start; border: 1px solid #d6d3d1; border-radius: 12px; background: #fff; padding: 14px; text-decoration: none !important; }
@media (hover: hover) { a.hn-item.hn-item:hover { border-color: #1B3A6B; } }
a.hn-item img { flex-shrink: 0; width: 96px; height: 128px; object-fit: cover; border-radius: 6px; }
html body main a.hn-item span.hn-tag { display: block; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 13px; font-weight: 700 !important; letter-spacing: .05em; text-transform: uppercase; color: #8F1A2B; }
html body main a.hn-item span.hn-name { display: block; margin-top: 4px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 19px; font-weight: 700 !important; line-height: 1.3; color: #142c52; }
html body main a.hn-item span.hn-blurb { display: block; margin-top: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 15.5px; line-height: 1.5; color: #44403c; }
.hn-more { margin-top: 14px; }
html body main .hn-more a { display: inline-flex; align-items: center; gap: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; font-weight: 700 !important; color: #1B3A6B !important; text-decoration: none !important; min-height: 44px; }
.hn-founder { display: flex; gap: 20px; align-items: center; border-top: 1px solid #e7e5e4; border-bottom: 1px solid #e7e5e4; padding: 24px 0; }
.hn-founder img { flex-shrink: 0; width: 104px; height: 104px; border-radius: 50%; object-fit: cover; object-position: center 20%; border: 1px solid #d6d3d1; }
html body main .hn-founder p.hn-ftext { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; line-height: 1.6 !important; color: #1c1917 !important; margin: 0 !important; }
html body main .hn-founder p.hn-fname { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; font-weight: 700 !important; line-height: 1.3 !important; color: #0D3A76 !important; margin: 10px 0 2px !important; }
html body main .hn-founder p.hn-fcred { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 14.5px !important; line-height: 1.45 !important; color: #57534e !important; margin: 0 0 6px !important; }
html body main .hn-founder span.hn-flinks { display: flex; flex-wrap: wrap; align-items: center; column-gap: 28px; row-gap: 0; }
html body main .hn-founder span.hn-fask { display: inline-flex; flex-wrap: wrap; align-items: center; justify-content: inherit; column-gap: 8px; }
html body main .hn-founder span.hn-faskq { font-size: 16.5px !important; font-weight: 500 !important; color: #44403c !important; }
html body main .hn-founder a.hn-flink { display: inline-flex; align-items: center; gap: 6px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16.5px !important; font-weight: 700 !important; color: #1B3A6B !important; text-decoration: none !important; min-height: 44px; }
@media (max-width: 560px) { .hn-founder { flex-direction: column; text-align: center; } html body main .hn-founder span.hn-flinks { flex-direction: column; align-items: center; } html body main .hn-founder span.hn-fask { flex-direction: column; row-gap: 0; margin-top: 6px; } }
`;

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export function HomeNewOnSite() {
  const items = NEW_GUIDES.slice(0, 2);
  if (items.length === 0) return null;
  return (
    <div className="hn-wrap">
      <style>{CSS}</style>
      <h2 className="hn-title">New on the site</h2>
      <div className="hn-grid">
        {items.map((n) => (
          <Link key={n.href} to={n.href} className="hn-item">
            {n.img && <img src={n.thumb ?? n.img} alt="" width={96} height={128} loading="lazy" decoding="async" />}
            <span>
              <span className="hn-tag">New · {fmt(n.date)}</span>
              <span className="hn-name">{n.title}</span>
              <span className="hn-blurb">{n.blurb}</span>
            </span>
          </Link>
        ))}
      </div>
      <div className="hn-more">
        <Link to="/guides-and-resources">See all guides and articles <RppArrow size={26} /></Link>
      </div>
    </div>
  );
}

export function HomeFounder() {
  return (
    <div className="hn-wrap">
      <style>{CSS}</style>
      <div className="hn-founder">
        <img src={BROKER_PHOTO} alt={`${HUB_FOUNDER_NAME}, founder of Real Property Planning`} width={104} height={104} loading="lazy" decoding="async" />
        <div>
          {/* The founder's own words (Dec 26, 2026). Signed, so written as "I". */}
          <p className="hn-ftext">
            In more than 20 years as a Washington real estate broker and appraiser, I&rsquo;ve worked through estate sales and probate cases, seen clients pass away while under contract, and watched older homeowners be taken advantage of. I built Real Property Planning to share what I&rsquo;ve learned, free, with older adults and the families who care for them. If you can&rsquo;t find your answer here, please ask.
          </p>
          <p className="hn-fname">{HUB_FOUNDER_NAME}</p>
          <p className="hn-fcred">Founder · Certified Residential Appraiser, {FEATURED_APPRAISER.firm} · Broker, {FEATURED_BROKER.brokerage}</p>
          <span className="hn-flinks">
            <Link to="/about" className="hn-flink">About the founder <RppArrow size={24} /></Link>
            {/* Dec 27, 2026: the homepage's way in to the testimonial form. */}
            <span className="hn-fask"><span className="hn-faskq">Has this site helped you?</span> <Link to="/share-your-experience" className="hn-flink">Share your experience <RppArrow size={24} /></Link></span>
          </span>
        </div>
      </div>
    </div>
  );
}
