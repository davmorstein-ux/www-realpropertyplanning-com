/**
 * "People who help with this": the featured professionals for one topic page,
 * shown at the end of the three homepage paths (Oct 20, 2026). Which categories
 * go where: src/data/topicProfessionals.ts. The people: familyProfessionals.ts.
 *
 * Deliberately quiet: names, firms and a link to each category page, no phone
 * numbers and no "contact us". The estate pages removed their CTA bands
 * because readers arrive in distress; this lists who exists, it doesn't pitch.
 * Wording matches the directory: met in person, hired directly, nobody pays.
 *
 * Dec 10, 2026 (David: the box looked "very messy and not well laid out"):
 * redrawn to match the site's new look. No navy bar or heavy frame; each person
 * is one tappable row (photo, bold name, plain role, garnet arrow) with thin
 * dividers, the service type leads (larger and bolder than the names, in the logo's
 * blue #00295E, sampled from rpp-logo-v30; David), and the founder note sits on
 * David's own row instead of as a loose sentence at the end.
 *
 * A page-scoped style block and "tpx-" classes: index.css restyles classes containing
 * "card", "cta", "btn", "tile" or "section" and floors h and p sizes.
 */
import { Link } from "react-router-dom";
import { professionalGroup, type CategoryGroup } from "@/data/familyProfessionals";
import { professionalsForTopic } from "@/data/topicProfessionals";
import { FEATURED_BROKER, FEATURED_BROKER_IS_FOUNDER } from "@/data/featuredProfessionals";

import RppArrow from "@/components/RppArrow";

const CSS = `
aside.topic-pros.topic-pros { background: #ffffff; border: 1px solid #e7e5e4; border-radius: 20px; padding: 26px 24px 18px; text-align: left; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; color: #1c1917; }
aside.topic-pros .tpx-h.tpx-h { font-size: 24px !important; font-weight: 700 !important; line-height: 1.2 !important; letter-spacing: -0.02em; color: #1c1917 !important; margin: 0 0 8px !important; }
aside.topic-pros .tpx-sub.tpx-sub { font-size: 17px !important; line-height: 1.5 !important; color: #44403c !important; margin: 0 0 18px !important; }
aside.topic-pros .tpx-cat.tpx-cat { font-size: 21px !important; font-weight: 800 !important; line-height: 1.25 !important; letter-spacing: -0.015em; color: #00295E !important; margin: 26px 0 4px !important; }
aside.topic-pros ul.tpx-list { list-style: none; padding: 0; margin: 0; }
aside.topic-pros ul.tpx-list > li { margin: 0; padding: 0; list-style: none; border-bottom: 1px solid #f0eeec; }
aside.topic-pros ul.tpx-list > li:last-child { border-bottom: 0; }
aside.topic-pros a.tpx-row.tpx-row { display: flex !important; align-items: flex-start; gap: 14px; padding: 12px 2px !important; min-height: 72px; text-decoration: none !important; color: inherit !important; }
aside.topic-pros a.tpx-row img.tpx-photo, aside.topic-pros a.tpx-row span.tpx-photo { width: 52px !important; height: 52px !important; flex: 0 0 52px; border-radius: 50%; object-fit: cover; background: #f0eeec; display: block; margin: 0 !important; }
aside.topic-pros span.tpx-text { flex: 1 1 auto; min-width: 0; display: block; }
aside.topic-pros span.tpx-name.tpx-name { display: block; font-size: 17px !important; font-weight: 600 !important; line-height: 1.3 !important; color: #1c1917 !important; }
aside.topic-pros span.tpx-role.tpx-role { display: block; font-size: 16px !important; font-weight: 400 !important; line-height: 1.4 !important; color: #44403c !important; margin-top: 2px; }
aside.topic-pros span.tpx-go { flex: none; margin-top: 13px; width: 26px; height: 26px; color: #8F1A2B; line-height: 0; }
aside.topic-pros span.tpx-go svg { width: 26px !important; height: 26px !important; vertical-align: 0 !important; }
aside.topic-pros a.tpx-all.tpx-all { display: inline-flex !important; align-items: center; gap: 8px; min-height: 44px; margin-top: 10px; font-size: 17px !important; font-weight: 600 !important; color: #8F1A2B !important; text-decoration: none !important; }
aside.topic-pros a.tpx-row:focus-visible, aside.topic-pros a.tpx-all:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; border-radius: 10px; }
@media (hover: hover) { aside.topic-pros a.tpx-row:hover span.tpx-name.tpx-name { color: #8F1A2B !important; } }
@media (max-width: 520px) { aside.topic-pros.topic-pros { padding: 22px 18px 14px; border-radius: 18px; } }
`;

export default function TopicProfessionals({ path, style }: { path: string; style?: React.CSSProperties }) {
  const groups = professionalsForTopic(path)
    .map(professionalGroup)
    .filter((g): g is CategoryGroup => !!g && g.professionals.length > 0);
  if (groups.length === 0) return null;

  return (
    <aside data-track-block="people_who_help" className="topic-pros" aria-label="People who help with this" style={style}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div role="heading" aria-level={2} className="tpx-h">People who help with this</div>
      <p className="tpx-sub">
        Independent professionals the site's founder has met in person. You contact and hire them directly; nobody pays to be listed.
      </p>
      {groups.map((g) => (
        <div key={g.key}>
          <div role="heading" aria-level={3} className="tpx-cat">{g.category}</div>
          <ul className="tpx-list">
            {g.professionals.map((p) => {
              const isFounder = FEATURED_BROKER_IS_FOUNDER && g.key === "realEstate" && p.name === FEATURED_BROKER.name;
              const roles = [p.role2 ? `${p.role} & ${p.role2}, ${p.company}` : `${p.role}, ${p.company}`, ...(p.credentials ?? []).map((c) => `${c.role}, ${c.company}`)];
              return (
                <li key={`${p.name}-${p.href}`}>
                  <Link to={p.href} className="tpx-row">
                    {p.photo ? (
                      <img className="tpx-photo" src={p.photo} alt="" width={52} height={52} loading="lazy" decoding="async" />
                    ) : (
                      <span className="tpx-photo" aria-hidden="true" />
                    )}
                    <span className="tpx-text">
                      <span className="tpx-name">{p.name}{p.name2 ? ` & ${p.name2}` : ""}</span>
                      {roles.map((r) => <span key={r} className="tpx-role">{r}</span>)}
                      {isFounder && <span className="tpx-role">Founder of Real Property Planning</span>}
                    </span>
                    <span className="tpx-go" aria-hidden="true"><RppArrow size={26} /></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <Link to="/featured-professionals" className="tpx-all">See every featured professional <RppArrow /></Link>
    </aside>
  );
}
