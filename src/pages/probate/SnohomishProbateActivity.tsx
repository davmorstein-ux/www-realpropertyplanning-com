import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import DisclaimerSection from "@/components/DisclaimerSection";
import AuthorByline from "@/components/AuthorByline";
import PageFAQ from "@/components/PageFAQ";
import NewsletterSignup from "@/components/NewsletterSignup";
import BackLink from "@/components/BackLink";
import RppArrow from "@/components/RppArrow";
import { articleAuthor, articlePublisher } from "@/lib/schema";
import { PROBATE_CSS, PROBATE_CSS_EXTRA, A } from "@/components/probate/probateStyles";
import { FLOW_BASE, DEADLINES_PATH } from "@/data/probateFlow";
import {
  PROBATE_ACTIVITY_PATH, PROBATE_ACTIVITY_UPDATED, PROBATE_MONTHS, DAILY_WINDOW, SOURCES, LATEST_MONTH, YEAR_AGO,
  MONTHLY_AVERAGE, MONTHLY_LOW, MONTHLY_HIGH, SHARE_OF_STATE, ESTATES_30, SHOWN_30, ESTATES_PER_DAY, yoyPct,
  activitySummary, monthName, longDate, ACTIVITY_FAQS, ACTIVITY_TITLE, ACTIVITY_DESCRIPTION,
} from "@/data/probateActivity";

/**
 * Snohomish County Probate Activity (Dec 21, 2026). Counts only: see the header
 * of src/data/probateActivity.ts for why no names or case numbers ever appear.
 * Figures come from that file; nothing is typed into this page by hand.
 */
const SITE = "https://realpropertyplanning.com";
const CANONICAL = `${SITE}${PROBATE_ACTIVITY_PATH}`;

const PAGE_CSS = `
.prp .pa-chart { display: flex; align-items: flex-end; gap: 6px; height: 220px; padding: 12px 8px 0; border-bottom: 2px solid #c9d6e0; }
.prp .pa-col { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 100%; }
.prp .pa-bar { width: 100%; max-width: 44px; background: ${A}; border-radius: 5px 5px 0 0; }
.prp .pa-bar.pa-latest { background: #14283a; }
.prp .pa-gap { width: 100%; max-width: 44px; height: 100%; border: 1px dashed #b7cbd9; border-bottom: 0; border-radius: 5px 5px 0 0; }
.prp .pa-val { font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 13px; font-weight: 700; color: #14283a; margin-bottom: 4px; font-variant-numeric: tabular-nums; }
.prp .pa-labels { display: flex; gap: 6px; padding: 6px 8px 0; }
.prp .pa-labels span { flex: 1 1 0; min-width: 0; text-align: center; font-family: 'DM Sans', 'DM Sans Fallback', sans-serif; font-size: 12px; color: #2b2825; line-height: 1.2; }
@media (max-width: 640px) {
  .prp .pa-chart { gap: 3px; height: 180px; padding: 10px 2px 0; }
  .prp .pa-labels { gap: 3px; padding: 6px 2px 0; }
  .prp .pa-val { font-size: 10px; }
  .prp .pa-labels span { font-size: 10px; }
}
.prp .pa-meter { height: 12px; border-radius: 6px; background: #eef2f5; overflow: hidden; margin-top: 6px; }
.prp .pa-meter > div { height: 100%; background: ${A}; }
`;

const schema = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: ACTIVITY_TITLE,
  description: ACTIVITY_DESCRIPTION,
  url: CANONICAL,
  dateModified: PROBATE_ACTIVITY_UPDATED,
  spatialCoverage: "Snohomish County, Washington",
  creator: articlePublisher,
  author: articleAuthor,
  isBasedOn: SOURCES.map((s) => s.href),
};

const Section = ({ bg, id, children }: { bg: string; id?: string; children: React.ReactNode }) => (
  <section id={id} style={{ background: bg, padding: "40px 16px" }}>
    <div className="prp-wrap">{children}</div>
  </section>
);

const Cite = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a className="prp-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function SnohomishProbateActivity() {
  const max = Math.max(...PROBATE_MONTHS.map((m) => m.snohomish ?? 0));
  const missing = PROBATE_MONTHS.filter((m) => m.snohomish == null);
  return (
    <div className="prp">
      <style dangerouslySetInnerHTML={{ __html: PROBATE_CSS + PROBATE_CSS_EXTRA + PAGE_CSS }} />
      <SEOHead title={`${ACTIVITY_TITLE} | Real Property Planning`} description={ACTIVITY_DESCRIPTION} canonical={CANONICAL} schemaJson={schema} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE },
          { name: "Washington State Probate Guide", url: `${SITE}${FLOW_BASE}` },
          { name: "Snohomish County Probate Activity", url: CANONICAL },
        ]}
      />
      <Header />
      <main id="main-content">
        <section style={{ background: "#f5f2ec", padding: "32px 16px 28px", borderBottom: "1px solid #e6dfd3" }}>
          <div className="prp-wrap" style={{ paddingTop: 24 }}>
            <div className="prp-trail" role="navigation" aria-label="Where you are">
              <Link to={FLOW_BASE}>Probate flow chart</Link>
              <span><span className="prp-sep" aria-hidden="true">›</span> <strong>Snohomish County probate activity</strong></span>
            </div>
            <p className="prp-eyebrow">Updated monthly · {longDate(PROBATE_ACTIVITY_UPDATED)}</p>
            <h1 className="prp-h1">{ACTIVITY_TITLE}</h1>
            <div className="prp-answer prp-narrow">
              <p className="prp-answer-label">This month</p>
              <p>{activitySummary()}</p>
            </div>
            <div className="prp-figs">
              <div className="prp-fig">
                <div className="prp-fig-n">{LATEST_MONTH.snohomish}</div>
                <div className="prp-fig-l">new probate cases, {monthName(LATEST_MONTH.month)}</div>
              </div>
              <div className="prp-fig">
                <div className="prp-fig-n">{yoyPct == null ? "n/a" : `${yoyPct > 0 ? "+" : ""}${yoyPct}%`}</div>
                <div className="prp-fig-l">{YEAR_AGO ? `vs. ${monthName(YEAR_AGO.month)} (${YEAR_AGO.snohomish})` : "vs. a year earlier"}</div>
              </div>
              <div className="prp-fig">
                <div className="prp-fig-n">~{MONTHLY_AVERAGE}</div>
                <div className="prp-fig-l">a month on average ({MONTHLY_LOW} to {MONTHLY_HIGH})</div>
              </div>
              <div className="prp-fig">
                <div className="prp-fig-n">{ESTATES_30}</div>
                <div className="prp-fig-l">estates opened in the latest 30 days of clerk reports</div>
              </div>
            </div>
          </div>
        </section>

        <Section bg="#ffffff" id="by-month">
          <h2 className="prp-h2">New probate cases by month</h2>
          <p className="prp-narrow">
            Snohomish County Superior Court, from the Washington courts' official monthly count. Each bar is one month; the
            darkest is the latest.
          </p>
          <div role="img" aria-label={`Bar chart of monthly probate filings in Snohomish County: ${PROBATE_MONTHS.map((m) => `${monthName(m.month)} ${m.snohomish ?? "not available"}`).join(", ")}.`}>
            <div className="pa-chart" aria-hidden="true">
              {PROBATE_MONTHS.map((m) => (
                <div key={m.month} className="pa-col">
                  {m.snohomish == null ? (
                    <>
                      <div className="pa-val">–</div>
                      <div className="pa-gap" style={{ height: "40%" }} />
                    </>
                  ) : (
                    <>
                      <div className="pa-val">{m.snohomish}</div>
                      <div className={`pa-bar${m.month === LATEST_MONTH.month ? " pa-latest" : ""}`} style={{ height: `${Math.round((m.snohomish / max) * 82)}%` }} />
                    </>
                  )}
                </div>
              ))}
            </div>
            <div className="pa-labels" aria-hidden="true">
              {PROBATE_MONTHS.map((m) => <span key={m.month}>{monthName(m.month, true)}</span>)}
            </div>
          </div>
          {missing.length > 0 && (
            <p className="prp-small" style={{ marginTop: 12 }}>
              {missing.map((m) => monthName(m.month)).join(" and ")}: the state's report could not be read when this page was
              updated; it will be filled in at the next update.
            </p>
          )}
          <p className="prp-narrow" style={{ marginTop: 18 }}>
            Snohomish County accounts for about {SHARE_OF_STATE}% of the probate cases filed in Washington outside King County,
            whose court reports through its own system and is not in the state's monthly tables.
          </p>
        </Section>

        <Section bg="#f7f4ef" id="last-30-days">
          <h2 className="prp-h2">What was filed in the latest 30 days</h2>
          <p className="prp-narrow">
            From the Snohomish County Clerk's daily new-case reports, {longDate(DAILY_WINDOW.from)} to {longDate(DAILY_WINDOW.to)}{" "}
            ({DAILY_WINDOW.reports} business days), counted by the type of case the clerk recorded. About {ESTATES_PER_DAY} estates
            were opened each business day.
          </p>
          <div className="prp-tablewrap">
            <table>
              <caption className="sr-only">Probate cases in the Snohomish County Clerk's daily reports, by type</caption>
              <thead><tr><th scope="col">Type of case</th><th scope="col">Cases</th><th scope="col">Share</th></tr></thead>
              <tbody>
                {DAILY_WINDOW.groups.map((g) => (
                  <tr key={g.key}>
                    <td className="prp-topic">{g.label}</td>
                    <td style={{ fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{g.count}</td>
                    <td>
                      {Math.round((g.count / SHOWN_30) * 100)}%
                      <div className="pa-meter" aria-hidden="true"><div style={{ width: `${(g.count / SHOWN_30) * 100}%` }} /></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="prp-small" style={{ marginTop: 10 }}>
            {DAILY_WINDOW.notShown} more probate-category cases were opened in the same days but do not appear in the public
            reports, usually because the case type is confidential. The clerk's report date is the day a case was entered, which
            can be a day or two after it was filed.
          </p>
        </Section>

        <Section bg="#ffffff" id="what-it-means">
          <div className="prp-narrow">
            <h2 className="prp-h2">What these numbers mean, and what they don't</h2>
            <ul className="prp-list">
              <li>
                <strong>A probate case is opened for many estates, not all.</strong> A house in a living trust, held in joint
                tenancy or passed by a transfer on death deed usually goes to its new owner without probate, so it is not counted
                here. See <Link className="prp-link" to={FLOW_BASE}>the probate flow chart</Link>.
              </li>
              <li>
                <strong>Not every estate has a house.</strong> The court count does not say what an estate owns, and many estates
                are settled without a sale.
              </li>
              <li>
                <strong>A filed will is not a probate.</strong> Washington law requires whoever holds an original will to deliver it
                to the court clerk within 30 days of learning of the death, even when no probate is opened. Those filings appear
                above as "wills filed".
              </li>
              <li>
                <strong>Monthly numbers move.</strong> A change of 10 or 20 cases from one month to the next is ordinary; look at
                several months together before reading a trend.
              </li>
            </ul>
            <p style={{ marginTop: 14 }}>
              The rules that follow a filing, such as notice to heirs within 20 days and the four-month creditor period, are on{" "}
              <Link className="prp-link" to={DEADLINES_PATH}>Washington probate deadlines and key rules</Link>.
            </p>
          </div>
        </Section>

        <section style={{ background: "#f7f4ef", padding: "8px 0" }}>
          <NewsletterSignup
            list="pros"
            source="probate-activity"
            copy={{
              heading: "Get these numbers each month",
              body: "For fiduciaries, estate sale companies, move managers, attorneys and anyone who works with estates: a short email when this page is updated. Counts only, never names.",
              cta: "Send Me the Monthly Numbers",
            }}
          />
        </section>

        <Section bg="#ffffff" id="sources">
          <div className="prp-narrow">
            <h2 className="prp-h2">Sources and method</h2>
            <ul className="prp-list">
              {SOURCES.map((s) => <li key={s.href}><Cite href={s.href}>{s.label}</Cite></li>)}
            </ul>
            <p>
              Monthly figures are the "Probate" column of the state's superior court caseload report for Snohomish County, which
              counts probate cases and leaves guardianships out. The 30-day breakdown is
              counted from the clerk's daily reports. This page publishes counts only: it never lists names, case numbers or
              addresses, and it is not a contact list.
            </p>
            <div className="prp-note">
              <p style={{ marginBottom: 0 }}>
                General information, not legal advice. Real Property Planning does not refer anyone to attorneys; confirm any
                lawyer's license with the Washington State Bar Association (wsba.org).
              </p>
            </div>
            <div className="prp-nextrow" style={{ marginTop: 22 }}>
              <BackLink to={FLOW_BASE} label="the flow chart" />
              <Link className="prp-next" to={DEADLINES_PATH}>Deadlines &amp; key rules <RppArrow /></Link>
            </div>
          </div>
        </Section>

        <PageFAQ faqs={ACTIVITY_FAQS} heading="Snohomish County Probate: Common Questions" eyebrow="Frequently Asked Questions" id="probate-activity" />
      </main>
      <AuthorByline context="estate" />
      <DisclaimerSection />
      <Footer />
    </div>
  );
}
