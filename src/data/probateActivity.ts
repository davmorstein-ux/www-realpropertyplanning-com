/**
 * Snohomish County Probate Activity (Dec 21, 2026, David's idea after a ChatGPT
 * research pilot). A monthly count of new probate filings, for families and for
 * the professionals who work with estates.
 *
 * COUNTS ONLY. No names, no case numbers, no addresses ever go on the site or in
 * this file. Washington court rule GR 31(g)(4) bars using court records obtained
 * in bulk to solicit the people named in them; this page is market information,
 * not a contact list, and must stay that way.
 *
 * Two sources:
 *  1. MONTHLY: Washington Courts (AOC) Caseloads of the Courts, Superior Court
 *     monthly report, table "Probate, Guardianship, Mental Illness, and Alcohol
 *     Cases Filed by Type of Case", Probate and Guardianship columns. Published
 *     about five weeks after the month ends. King County is not in the HTML/PDF
 *     reports (its own case system), so it has no statewide comparison here.
 *  2. DAILY DETAIL: Snohomish County Superior Court Clerk's Daily New Case
 *     Reports (free PDFs, the county keeps only the latest ~20 online), case
 *     category "Probate", counted by case type. Report dates are the clerk's entry
 *     dates, which can differ from the filing date by a day or two.
 *
 * Monthly steps: docs/probate-activity.md.
 */

export const PROBATE_ACTIVITY_PATH = "/washington-probate-guide/snohomish-county-probate-activity";
export const PROBATE_ACTIVITY_UPDATED = "2026-12-21";

export interface ProbateMonth {
  /** YYYY-MM */
  month: string;
  /** AOC "Probate" column for Snohomish County. null = report could not be read yet. */
  snohomish: number | null;
  /** AOC adult "Guardianship" column for Snohomish (includes EGC and OPR since 2023). */
  snohomishGuardianship: number | null;
  /** AOC statewide "Probate" total (all counties except King). */
  statewide: number | null;
}

/** AOC monthly reports, read Dec 21, 2026. August 2026's report would not load; filled next update. */
export const PROBATE_MONTHS: ProbateMonth[] = [
  { month: "2025-09", snohomish: 167, snohomishGuardianship: 21, statewide: 1373 },
  { month: "2025-10", snohomish: 195, snohomishGuardianship: 22, statewide: 1531 },
  { month: "2025-11", snohomish: 162, snohomishGuardianship: 32, statewide: 1299 },
  { month: "2025-12", snohomish: 180, snohomishGuardianship: 28, statewide: 1463 },
  { month: "2026-01", snohomish: 158, snohomishGuardianship: 28, statewide: 1486 },
  { month: "2026-02", snohomish: 212, snohomishGuardianship: 29, statewide: 1624 },
  { month: "2026-03", snohomish: 190, snohomishGuardianship: 25, statewide: 1612 },
  { month: "2026-04", snohomish: 175, snohomishGuardianship: 25, statewide: 1606 },
  { month: "2026-05", snohomish: 165, snohomishGuardianship: 30, statewide: 1467 },
  { month: "2026-06", snohomish: 190, snohomishGuardianship: 21, statewide: 1530 },
  { month: "2026-07", snohomish: 213, snohomishGuardianship: 26, statewide: 1576 },
  { month: "2026-08", snohomish: null, snohomishGuardianship: null, statewide: null },
  { month: "2026-09", snohomish: 155, snohomishGuardianship: 31, statewide: 1476 },
  { month: "2026-10", snohomish: 175, snohomishGuardianship: 28, statewide: 1495 },
];

/** The latest 30 days of the clerk's daily reports, counted by case type. */
export const DAILY_WINDOW = {
  from: "2026-11-19",
  to: "2026-12-18",
  reports: 20,
  /** Case types as the clerk codes them, grouped for readers. */
  groups: [
    { key: "estates", label: "Estates opened (probate of an estate, with or without a will)", codes: ["EST"], count: 111 },
    { key: "wills", label: "Wills filed with the clerk without opening probate", codes: ["WLL"], count: 37 },
    { key: "guardianship", label: "Guardianships and conservatorships (including emergency)", codes: ["GDN", "EGC", "GDP"], count: 18 },
    { key: "other", label: "Other estate and trust matters (trust disputes, nonprobate creditor notices, other)", codes: ["TDR", "NNC", "MSC4", "MST4"], count: 16 },
  ],
  /** Probate-category case numbers issued in the window that the public reports do not show (usually confidential case types). */
  notShown: 15,
};

export const SOURCES = [
  {
    label: "Washington Courts, Caseloads of the Courts: Superior Court monthly reports (Probate, Guardianship, Mental Illness, and Alcohol cases filed by type of case)",
    href: "https://www.courts.wa.gov/caseload/?fa=caseload.showIndex&level=s&freq=m&tab=probate",
  },
  {
    label: "Snohomish County Superior Court Clerk: Daily New Case and Judgment Audit Reports",
    href: "https://www.snohomishcountywa.gov/5516/Daily-New-Case-and-Judgment-Audit-Reports",
  },
];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const monthName = (ym: string, short = false) => {
  const [y, m] = ym.split("-").map(Number);
  const n = MONTHS[m - 1];
  return short ? `${n.slice(0, 3)} ${String(y).slice(2)}` : `${n} ${y}`;
};
export const longDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};

const known = PROBATE_MONTHS.filter((m) => m.snohomish != null) as (ProbateMonth & { snohomish: number; statewide: number })[];
export const LATEST_MONTH = known[known.length - 1];
/** Same month a year earlier, if we have it. */
export const YEAR_AGO = (() => {
  const [y, m] = LATEST_MONTH.month.split("-");
  return known.find((k) => k.month === `${Number(y) - 1}-${m}`) ?? null;
})();
export const MONTHLY_AVERAGE = Math.round(known.reduce((a, k) => a + k.snohomish, 0) / known.length);
export const MONTHLY_LOW = Math.min(...known.map((k) => k.snohomish));
export const MONTHLY_HIGH = Math.max(...known.map((k) => k.snohomish));
export const SHARE_OF_STATE = Math.round((known.reduce((a, k) => a + k.snohomish, 0) / known.reduce((a, k) => a + k.statewide, 0)) * 100);
export const ESTATES_30 = DAILY_WINDOW.groups.find((g) => g.key === "estates")!.count;
export const SHOWN_30 = DAILY_WINDOW.groups.reduce((a, g) => a + g.count, 0);
/** Estates per business day in the window (one report per business day). */
export const ESTATES_PER_DAY = Math.round((ESTATES_30 / DAILY_WINDOW.reports) * 10) / 10;
export const yoyPct = YEAR_AGO ? Math.round(((LATEST_MONTH.snohomish - YEAR_AGO.snohomish) / YEAR_AGO.snohomish) * 100) : null;

/** One-paragraph summary: page top, prerender and the monthly email. */
export function activitySummary(): string {
  const yoy =
    YEAR_AGO && yoyPct != null
      ? ` That is ${Math.abs(yoyPct)}% ${yoyPct < 0 ? "fewer" : "more"} than in ${monthName(YEAR_AGO.month)} (${YEAR_AGO.snohomish}).`
      : "";
  return (
    `Snohomish County Superior Court opened ${LATEST_MONTH.snohomish} new probate cases in ${monthName(LATEST_MONTH.month)}, the latest month in the Washington courts' official count.${yoy} ` +
    `Over the past ${known.length} reported months it averaged about ${MONTHLY_AVERAGE} a month, roughly ${SHARE_OF_STATE}% of the state's probate filings outside King County. ` +
    `In the clerk's daily reports from ${longDate(DAILY_WINDOW.from)} to ${longDate(DAILY_WINDOW.to)}, ${ESTATES_30} estates were opened, about ${ESTATES_PER_DAY} each business day.`
  );
}

export const ACTIVITY_TITLE = "Snohomish County Probate Activity: New Cases by Month";
export const ACTIVITY_DESCRIPTION =
  "How many probate cases Snohomish County Superior Court (WA) opens each month, from the Washington courts' official count and the county clerk's daily reports: monthly trend, the latest 30 days by type of case, and what the numbers mean. Counts only, updated monthly.";

/** Every answer repeats a figure or rule stated above or on the deadlines page. */
export const ACTIVITY_FAQS = [
  {
    question: "How many probate cases are filed in Snohomish County each month?",
    answer: `About ${MONTHLY_AVERAGE} a month over the past ${known.length} reported months, between ${MONTHLY_LOW} and ${MONTHLY_HIGH}. ${monthName(LATEST_MONTH.month)} had ${LATEST_MONTH.snohomish}, according to the Washington courts' superior court caseload report.`,
  },
  {
    question: "Where do these numbers come from?",
    answer:
      "Monthly figures are the Probate column of the Washington courts' Superior Court monthly caseload report for Snohomish County. The 30-day breakdown by type of case is counted from the Snohomish County Clerk's free daily new-case reports.",
  },
  {
    question: "Does every death in Snohomish County lead to a probate case?",
    answer:
      "No. Property in a living trust, held in joint tenancy with right of survivorship, passed by a transfer on death deed, or paid to a named beneficiary passes outside probate. A probate case is usually opened when the person owned property in their name alone, such as a house.",
  },
  {
    question: "Why are wills filed when no probate is opened?",
    answer:
      "Washington law (RCW 11.20.010) requires whoever holds an original will to deliver it to the superior court clerk within 30 days of learning of the death, whether or not anyone opens a probate.",
  },
  {
    question: "Does this page list the estates or the people involved?",
    answer:
      "No. It publishes counts only, never names, case numbers or addresses, and it is not a contact list. The court files themselves are public at the Snohomish County Clerk's office.",
  },
];
