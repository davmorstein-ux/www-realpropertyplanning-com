/**
 * Article records: first published, last reviewed, what changed, and sources
 * (Sept 28, 2026; editorial-standards work). Rendered under the author byline
 * by src/components/ArticleRecord.tsx, keyed by the page's path.
 *
 * RULES (see /editorial-standards):
 * - A page gets a record only after it has actually been read against its
 *   sources. "reviewed" is that date, never the date of an unrelated sitewide
 *   edit. Pages without a record simply show no record; do not invent one.
 * - "published" is the first day the page went live. The repo's history before
 *   Aug 23, 2026 was imported in one commit, so older pages cannot be dated
 *   from git; leave `published` out rather than guess.
 * - "changes" lists substantive changes only (a fact, figure, requirement or
 *   conclusion a reader might act on), newest first. Wording and layout edits
 *   are not listed.
 * - Sources are primary: statute, rule, agency page or document, or the
 *   published agreement. Never another website's summary.
 */

export interface ArticleSource {
  label: string;
  href?: string;
}

export interface ArticleRecordEntry {
  published?: string; // ISO date
  reviewed: string; // ISO date
  changes: { date: string; text: string }[];
  sources: ArticleSource[];
}

const WAC = (cite: string) => `https://app.leg.wa.gov/WAC/default.aspx?cite=${cite}`;
const WSR_26_17_004 = "https://lawfilesext.leg.wa.gov/law/wsr/2026/17/26-17-004.htm";
const DSHS_RATES = "https://www.dshs.wa.gov/sites/default/files/ALTSA/msd/documents/All_HCS_Rates.pdf";
const AFH_CBA = "https://ofm.wa.gov/wp-content/uploads/sites/default/files/public/labor/agreements/25-27/nse_afhc.pdf";

const DSHS_RCS_DOOR_ANSWER: ArticleSource = {
  label: "Written answer from DSHS Residential Care Services licensing staff on the 27-inch door rule at a change of ownership (September 28, 2026)",
};

const DSHS_FEE_ANSWER: ArticleSource = {
  label: "Written answer from DSHS on the annual license fee: $450 per bed since July 2025, set in the biennial budget, billed 60 days before the license anniversary month (September 29, 2026)",
};

const DSHS_CHOW_ANSWERS: ArticleSource = {
  label: "Written answers from DSHS contracting and residential policy staff to AFH Club's change-of-ownership questions (September 2026)",
};

export const ARTICLE_RECORDS: Record<string, ArticleRecordEntry> = {
  /* What's My Remodel Worth? (Oct 13, 2026): src/lib/remodelValue.ts. Model fitted on the downloads below. */
  "/whats-my-remodel-worth": {
    published: "2026-10-13",
    reviewed: "2026-10-15",
    changes: [
      { date: "2026-10-15", text: "Added Pierce County: about 193,000 single-family homes for address lookup, priced by a separate model fitted on 14,662 Pierce County sales (October 2024 to September 2026); half its test estimates were within 6% of the price. Pierce County publishes no parcel ZIP codes, so each house is filed under the nearest ZIP code (and its neighbor near a boundary)." },
      { date: "2026-10-15", text: "Added a mortgage rate field. Values move about 3% per percentage point from the rate the underlying sales went under contract at (about 6.6% in King County, 6.3% in Snohomish County; Freddie Mac weekly averages). It starts at Freddie Mac's 7.40% of October 15, 2026." },
      { date: "2026-10-15", text: "Added spending categories for gutters and downspouts and for home theater, and split siding and exterior paint into two; roof no longer includes gutters." },
      { date: "2026-10-15", text: "Added Snohomish County: about 190,000 single-family homes for address lookup, priced by a separate model fitted on 14,385 Snohomish County sales (January 2024 to May 2026); half its test estimates were within 7% of the price." },
      { date: "2026-10-15", text: "Complete-job costs now scale with the house's own value, so the same dollars count for less in an expensive house, and value builds more steadily with spending instead of crediting the first dollars at several times their cost." },
      { date: "2026-10-15", text: "The most a full renovation adds now depends on the neighborhood's price level, from about 26% (broker) / 17% (appraiser) in the least expensive King County neighborhoods to about 36% / 24% in the most expensive, following the renovation premium measured in sales in each price tier." },
      { date: "2026-10-15", text: "The remodel is now entered as dollars spent per category (sliders) instead of quality levels, with a table of which spending paid off. Category shares and complete-job costs are the author's working estimates." },
      { date: "2026-10-15", text: "A full remodel now adds at most 30% over the same house unrenovated in the broker's view and 20% in the appraiser's view. Quality grade, condition and the renovation premium had been added on top of one another, which overstated full remodels by roughly half. Checked against King County repeat sales and a pair of 98034 split-entry sales." },
      { date: "2026-10-14", text: "A remodeled house is no longer priced above the same house built new: the broker's view stops at the new-construction value and the appraiser's view at 95% of it. Remodeled King County houses over 30 years old sold for a median 0.995 times that value." },
      { date: "2026-10-14", text: "Added a likely range under each value (6 in 10 tested sales fell inside it) and an \"Already remodeled\" mode that prices past work in today's market." },
      { date: "2026-10-14", text: "Estimates are now set at the level of the latest three months of King County sales (July to September 2026), which reflect current mortgage rates, instead of a two-year trend line. Typical estimates came down about 2%." },
    ],
    sources: [
      { label: "King County Assessor data download: Real Property Sales (downloaded October 13, 2026; sales through September 30, 2026)", href: "https://info.kingcounty.gov/assessor/DataDownload/default.aspx" },
      { label: "King County Assessor data download: Residential Building (downloaded October 13, 2026)", href: "https://info.kingcounty.gov/assessor/DataDownload/default.aspx" },
      { label: "King County Assessor data download: Parcel (downloaded October 13, 2026)", href: "https://info.kingcounty.gov/assessor/DataDownload/default.aspx" },
      { label: "Freddie Mac Primary Mortgage Market Survey, weekly 30-year fixed averages (read October 15, 2026)", href: "https://www.freddiemac.com/pmms/archive" },
      { label: "Snohomish County Assessor open data: Recent Property Sales (downloaded October 15, 2026; sales January 2024 to May 2026)", href: "https://snohomishcountywa.gov/6206/GIS-Open-Data" },
      { label: "Snohomish County Assessor open data: Improvement Records (downloaded October 15, 2026)", href: "https://snohomish-county-open-data-portal-snoco-gis.hub.arcgis.com/documents/3c5edc985cec4fba8b3938d16ed1d3c3" },
      { label: "Snohomish County Assessor open data: Assessor Roll, CSV version (downloaded October 15, 2026)", href: "https://snohomishcountywa.gov/6206/GIS-Open-Data" },
      { label: "Pierce County Assessor-Treasurer data mart: sale, improvement, improvement built-as, appraisal account and tax account files (downloaded October 15, 2026)", href: "https://www.piercecountywa.gov/736/Data-Downloads" },
    ],
  },
  /* Statute-based probate guides (Oct 11, 2026): src/data/statuteGuides.ts. Sources as verified by an independent reviewer. */
  "/guides/choosing-a-trustee-washington": {
    published: "2026-10-12",
    reviewed: "2026-10-12",
    changes: [],
    sources: [
      { label: "RCW 11.97.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.97.010" },
      { label: "RCW 11.98.078", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.078" },
      { label: "RCW 11.100.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.100.020" },
      { label: "RCW 11.100.047", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.100.047" },
      { label: "RCW 11.98.072", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.072" },
      { label: "RCW 11.98.002", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.002" },
      { label: "RCW 11.106.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.106.020" },
      { label: "RCW 11.106.100", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.106.100" },
      { label: "RCW 11.36.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.36.010" },
      { label: "RCW 30B.04.030", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=30B.04.030" },
      { label: "RCW 30B.04.040", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=30B.04.040" },
      { label: "Chapter 11.98 RCW: Trusts", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98" },
      { label: "RCW 30B.04.050", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=30B.04.050" },
      { label: "RCW 30B.04.005", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=30B.04.005" },
      { label: "RCW 30B.38.005", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=30B.38.005" },
      { label: "Washington DFI: trust companies it regulates", href: "https://dfi.wa.gov/banks/who-we-regulate/trusts" },
      { label: "RCW 11.98.070", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.070" },
      { label: "RCW 11.98.071", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.071" },
      { label: "RCW 11.98.039", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.039" },
      { label: "RCW 11.96A.220", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.96A.220" },
      { label: "RCW 11.98.060", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.060" },
      { label: "RCW 11.98.017", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.017" },
      { label: "RCW 11.98.029", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.029" },
      { label: "RCW 11.98.041", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.041" },
      { label: "RCW 11.98.065", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.065" },
      { label: "RCW 11.98.016", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.016" },
      { label: "RCW 11.98B.050", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98B.050" },
      { label: "RCW 11.98B.080", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98B.080" },
      { label: "RCW 11.98B.110", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98B.110" },
      { label: "RCW 11.100.140", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.100.140" },
      { label: "IRS Publication 551 (Rev. December 2025)", href: "https://www.irs.gov/publications/p551" },
      { label: "26 U.S.C. \u00a7 1014(b)(2): basis of property acquired from a decedent", href: "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title26-section1014" },
    ],
  },
  "/guides/probate-costs-washington": {
    published: "2026-10-11",
    reviewed: "2026-10-11",
    changes: [],
    sources: [
      { label: "RCW 11.48.210", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.48.210" },
      { label: "RCW 11.68.100", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.100" },
      { label: "RCW 11.68.110", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.110" },
      { label: "RCW 11.68.070", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.070" },
      { label: "RCW 11.96A.150", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.96A.150" },
      { label: "RCW 36.18.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=36.18.020" },
      { label: "King County Superior Court Clerk: fee schedule (effective October 1, 2026)", href: "https://kingcounty.gov/en/dept/dja/courts-jails-legal-system/courts-financial/fees-payments" },
      { label: "RCW 36.18.016", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=36.18.016" },
      { label: "RCW 11.28.185", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.28.185" },
      { label: "RCW 11.28.120", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.28.120" },
      { label: "Washington HB 2445 (2026): bill page", href: "https://app.leg.wa.gov/billsummary?BillNumber=2445&Year=2025&Initiative=false" },
      { label: "RCW 11.36.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.36.010" },
      { label: "RCW 11.48.050", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.48.050" },
      { label: "RCW 11.76.110", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.76.110" },
      { label: "RCW 11.40.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.40.020" },
      { label: "RCW 11.44.015", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.44.015" },
      { label: "IRS Publication 559: Survivors, Executors, and Administrators", href: "https://www.irs.gov/publications/p559" },
    ],
  },
  "/guides/debts-after-death-washington": {
    published: "2026-10-11",
    reviewed: "2026-10-11",
    changes: [],
    sources: [
      { label: "RCW 11.76.110", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.76.110" },
      { label: "RCW 11.54.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.54.010" },
      { label: "RCW 11.76.120", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.76.120" },
      { label: "RCW 11.76.150", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.76.150" },
      { label: "RCW 11.40.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.40.010" },
      { label: "RCW 11.40.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.40.020" },
      { label: "RCW 11.40.051", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.40.051" },
      { label: "RCW 11.40.070", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.40.070" },
      { label: "RCW 11.18.200", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.18.200" },
      { label: "RCW 48.18.410", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=48.18.410" },
      { label: "RCW 11.10.030", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.10.030" },
      { label: "RCW 26.16.205", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=26.16.205" },
      { label: "RCW 11.68.011", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.011" },
      { label: "RCW 11.10.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.10.010" },
      { label: "Federal Trade Commission: Debts and Deceased Relatives", href: "https://consumer.ftc.gov/articles/debts-deceased-relatives" },
      { label: "Consumer Financial Protection Bureau: Can a debt collector contact me about a deceased relative's debts?", href: "https://consumerfinance.gov/ask-cfpb/can-a-debt-collector-contact-me-about-a-deceased-relatives-debts-en-1469" },
      { label: "U.S. Department of Education: Federal Student Aid Handbook 2024\u201325, discharge on death", href: "https://fsapartners.ed.gov/sites/default/files/2024-2025/2024-2025_Federal_Student_Aid_Handbook/_knowledge-center_fsa-handbook_2024-2025_appendices_appx-b-required-actions-when-student-dies.pdf" },
      { label: "34 CFR 685.212(a): discharge of a loan on the borrower's death", href: "https://www.ecfr.gov/current/title-34/subtitle-B/chapter-VI/part-685/subpart-B/section-685.212" },
      { label: "RCW 43.20B.080", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=43.20B.080" },
    ],
  },
  "/guides/contest-will-washington": {
    published: "2026-10-11",
    reviewed: "2026-10-11",
    changes: [],
    sources: [
      { label: "RCW 11.24.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.24.010" },
      { label: "RCW 11.24.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.24.020" },
      { label: "RCW 11.24.030", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.24.030" },
      { label: "RCW 11.24.040", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.24.040" },
      { label: "RCW 11.24.050", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.24.050" },
      { label: "RCW 11.20.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.20.020" },
      { label: "RCW 11.28.237", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.28.237" },
      { label: "RCW 11.12.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.010" },
      { label: "RCW 11.12.020", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.020" },
      { label: "RCW 11.12.040", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.040" },
      { label: "RCW 11.12.080", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.080" },
      { label: "RCW 11.12.091", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.091" },
      { label: "RCW 11.12.095", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.095" },
      { label: "RCW 11.02.070", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.02.070" },
      { label: "RCW 11.12.110", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.110" },
      { label: "RCW 11.12.120", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.12.120" },
      { label: "RCW 11.114.050", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.114.050" },
      { label: "RCW 11.114.060", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.114.060" },
      { label: "RCW 11.114.200", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.114.200" },
      { label: "RCW 11.130.575", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.130.575" },
      { label: "RCW 11.130.360", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.130.360" },
      { label: "RCW 11.96A.150", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.96A.150" },
      { label: "RCW 11.96A.010", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.96A.010" },
      { label: "RCW 11.96A.220", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.96A.220" },
      { label: "RCW 11.96A.300", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.96A.300" },
    ],
  },
  "/afh-club/dos-and-donts-operating-adult-family-home": {
    published: "2026-09-27",
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "DSHS confirmed the 27-inch interior door rule does not apply to the buyer of a continuously licensed home (the home keeps the rules it was first licensed under), but does apply to a former adult family home that is no longer licensed." },],
    sources: [
      DSHS_RCS_DOOR_ANSWER,
      { label: "Chapter 388-76 WAC: Adult Family Home Minimum Licensing Requirements", href: WAC("388-76") },
      { label: "WSR 26-17-004: amendments effective September 20, 2026 (evacuation drills, resident records, interior door widths)", href: WSR_26_17_004 },
      { label: "WAC 388-76-10506: Medicaid residency agreements", href: WAC("388-76-10506") },
      { label: "DSHS: What You Need to Know Before Becoming a Licensed AFH Provider", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/rcs/documents/afh/information/AFH%20Information%20Sheet%20-%20What%20You%20Need%20to%20Understand.pdf" },
    ],
  },
  /* AFH Club articles (Oct 12, 2026): src/data/afhArticles.ts. Sources as verified by an independent reviewer. */
  "/afh-club/do-adult-family-homes-pay-taxes": {
    published: "2026-10-13",
    reviewed: "2026-10-13",
    changes: [],
    sources: [
      { label: "RCW 82.04.327", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=82.04.327" },
      { label: "WAC 458-20-168", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=458-20-168" },
      { label: "Washington DOR: Apply for a business license", href: "https://dor.wa.gov/open-business/apply-business-license" },
      { label: "Washington DOR: Tax returns (My DOR help)", href: "https://dor.wa.gov/manage-business/my-dor-help/tax-returns" },
      { label: "Washington DOR: Filing frequencies and due dates", href: "https://dor.wa.gov/file-pay-taxes/filing-frequencies-due-dates" },
      { label: "26 U.S.C. \u00a7 131: Foster care payments (difficulty of care)", href: "https://www.law.cornell.edu/uscode/text/26/131" },
      { label: "IRS Notice 2014-7 (2014-4 I.R.B. 445)", href: "https://www.irs.gov/pub/irs-drop/n-14-07.pdf" },
      { label: "IRS: Certain Medicaid waiver payments may be excludable from income (updated April 29, 2026)", href: "https://www.irs.gov/individuals/certain-medicaid-waiver-payments-may-be-excludable-from-income" },
      { label: "DSHS Long-Term Care Manual, Chapter 7b: Community First Choice (rev. 04/2026)", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/hcs/documents/LTCManual/Chapter%207b.pdf" },
      { label: "DSHS Long-Term Care Manual, Chapter 7d: COPES (rev. 8/2025)", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/hcs/documents/LTCManual/Chapter7d_COPES_June2025_Final.docx" },
      { label: "DSHS Long-Term Care Manual, Chapter 8: Residential Services (rev. 5/2026)", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/hcs/documents/LTCManual/Chapter%208.pdf" },
      { label: "WAC 182-515-1509", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=182-515-1509" },
    ],
  },
  "/afh-club/leasing-a-house-to-an-afh-operator": {
    published: "2026-10-12",
    reviewed: "2026-10-12",
    changes: [],
    sources: [
      { label: "WAC 388-76-10095", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10095" },
      { label: "DSHS: Adult Family Home License Web Application guide (v1.7, April 2025)", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/rcs/documents/BAAU/AFHWebApp.pdf" },
      { label: "WAC 388-76-10000", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10000" },
      { label: "WAC 388-76-10161", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10161" },
      { label: "WAC 388-76-10010", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10010" },
      { label: "WAC 388-76-10110", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10110" },
      { label: "WAC 388-76-10105", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10105" },
      { label: "WAC 388-76-10106", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10106" },
      { label: "WAC 388-76-10107", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10107" },
      { label: "WAC 388-76-10050", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10050" },
      { label: "RCW 70.128.160", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=70.128.160" },
      { label: "WAC 388-76-10980", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10980" },
      { label: "WAC 388-76-10616", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10616" },
      { label: "WAC 388-76-10615", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10615" },
      { label: "RCW 70.129.110", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=70.129.110" },
      { label: "WAC 388-76-10210", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10210" },
      { label: "RCW 59.18.030", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=59.18.030" },
      { label: "RCW 59.18.040", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=59.18.040" },
      { label: "RCW 59.18.150", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=59.18.150" },
      { label: "RCW 70.129.010", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=70.129.010" },
      { label: "RCW 70.129.090", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=70.129.090" },
      { label: "RCW 43.190.080", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=43.190.080" },
      { label: "WAC 388-76-10935", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10935" },
      { label: "RCW 70.128.070", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=70.128.070" },
      { label: "RCW 70.128.090", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=70.128.090" },
      { label: "WAC 388-76-10003", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10003" },
      { label: "WAC 388-76-10915", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10915" },
      { label: "RCW 70.128.140", href: "https://app.leg.wa.gov/rcw/default.aspx?cite=70.128.140" },
      { label: "WAC 388-76-10710", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10710" },
      { label: "WAC 388-76-10715", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10715" },
      { label: "WAC 388-76-10191", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10191" },
      { label: "WAC 388-76-10192", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10192" },
      { label: "WAC 388-76-10201", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10201" },
    ],
  },
  "/afh-club/getting-paid-providerone-billing": {
    published: "2026-10-12",
    reviewed: "2026-10-12",
    changes: [
      { date: "2026-10-12", text: "Added DSHS Resource Development's written answer on how to start an ECS or SBS contract: contact Resource Development or the home's HCS residential case manager." },
    ],
    sources: [
      { label: "HCA: FAQ, ProviderOne Setup and Payment Information for New Social Service Providers (updated July 2026)", href: "https://hca.wa.gov/assets/billers-and-providers/faq-providerone-setup-payment-info-new-social-service-providers.pdf" },
      { label: "HCA: ProviderOne for Social Services, Getting Started and Billing Essentials (updated June 2025)", href: "https://www.hca.wa.gov/assets/billers-and-providers/p1-social-services-getting-started-billing-essentials.pdf" },
      { label: "HCA: Submitting and Adjusting Social Service Claims (updated January 2026)", href: "https://www.hca.wa.gov/assets/billers-and-providers/p1-social-services-submitting-adjusting-social-service-medical-claims.pdf" },
      { label: "DSHS: How to apply for an Adult Family Home Medicaid Contract", href: "https://www.dshs.wa.gov/node/29074" },
      { label: "DSHS: AFH Licensing Frequently Asked Questions (specialty designations, Medicaid contracts)", href: "https://www.dshs.wa.gov/altsa/afh-licensing-faq" },
      { label: "Written answer from DSHS Resource Development on how an AFH starts the ECS or SBS contract process (October 12, 2026)" },
      { label: "DSHS: Sample AFH Client Service Contract (form dated December 2021)", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/rcs/documents/afh/Sample%20AFH%20Contract.pdf" },
      { label: "DSHS: Residential Long-Term Care Facilities Specialty Contracts (ECS and SBS)", href: "https://www.dshs.wa.gov/residential-long-term-care-facilities-specialty-contracts" },
      { label: "DSHS Long-Term Care Manual, Chapter 7f: Residential Support Waiver", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/hcs/documents/LTCManual/Chapter%207f.pdf" },
      { label: "DSHS Long-Term Care Manual, Chapter 8: Residential Services", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/hcs/documents/LTCManual/Chapter%208.docx" },
      { label: "DSHS: Non-Payment Frequently Asked Questions (residential providers)", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/rcs/documents/afh/non%20payment%20flyer.pdf" },
      { label: "WAC 182-515-1509: post-eligibility treatment of income, waiver residents", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=182-515-1509" },
      { label: "WAC 182-513-1100 and 182-513-1105: definitions, personal needs allowance and room and board", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=182-513-1105" },
      { label: "WAC 182-513-1215: Community First Choice", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=182-513-1215" },
      { label: "WAC 388-105-0050: payment in full and supplemental payments", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-105-0050" },
      { label: "WAC 388-76-10205 and 388-76-10522: Medicaid contract terms and the home's Medicaid policy", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10522" },
      { label: "WAC 388-76-10615 and 388-76-10617: discharge, and notice for Medicaid residents (amended April 30, 2026)", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10617" },
      { label: "RCW 70.129.110: 30-day notice before discharge", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.129.110" },
      { label: "WAC 388-76-10495, 10500 and 10505: specialty designations", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-76-10500" },
      { label: "WAC 388-112A-0490 and RCW 70.128.230: specialty training and the 120-day window", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-112A-0490" },
      { label: "WAC 388-106-0336 and 388-106-0338: SBS, ECS and the Residential Support Waiver", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=388-106-0336" },
    ],
  },
  "/afh-club/afh-payment-field-guide": {
    published: "2026-09-18",
    reviewed: "2026-10-12",
    changes: [
      { date: "2026-10-12", text: "Clarified that the CBHS-before-SBS rule applies to care plans from assessments on or after July 1, 2025, with existing SBS residents moving over at their next assessment through June 30, 2026 (WAC 388-106-0336; DSHS LTC Manual Ch. 7f). Noted that DSHS bills ECS under a code it calls an add-on, though the payment does not stack on the base rate." },
      { date: "2026-09-25", text: "Added what happens to each income stream at a change of ownership, from DSHS's written answers: no new assessments, authorizations reissued under the new owner's ProviderOne number, and ECS/SBS contracts needing DSHS program approval." },
      { date: "2026-09-19", text: "Removed Meaningful Day as a current specialty contract (its funding ended July 1, 2025). Added ECS and SBS payment amounts from the 2025-27 collective bargaining agreement." },
    ],
    sources: [
      { label: "WAC 388-106-0115: CARE residential classification groups", href: WAC("388-106-0115") },
      { label: "WAC 182-561-0500: CBHS supportive supervision tiers", href: WAC("182-561-0500") },
      { label: "WAC 388-106-0336: specialty payment rules", href: WAC("388-106-0336") },
      { label: "2025-27 Adult Family Home Council collective bargaining agreement", href: AFH_CBA },
      DSHS_CHOW_ANSWERS,
    ],
  },
  "/afh-club/care-classifications-a-through-e": {
    published: "2026-09-18",
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Added DSHS licensing staff's answer that they cannot estimate how long a change-of-ownership license takes, and that a complete application is the best way to avoid delays." },
      { date: "2026-09-28", text: "Added how DSHS delivers a new license after a change of ownership (emailed within a day of approval) and DSHS's posted licensing queue: applications received in May 2026 were being processed in late September, with up to 60 days once an application is complete." },
      { date: "2026-09-25", text: "Added \"When the home is sold\": the contract starts the day the new license is assigned, residents keep their assessments, authorizations are reissued, and exceptions to rule follow the resident." },
    ],
    sources: [
      { label: "WAC 388-106-0115: CARE residential classification groups", href: WAC("388-106-0115") },
      { label: "DSHS Home and Community Services rate tables (adult family home daily rates)", href: DSHS_RATES },
      { label: "DSHS: BAAU Application Processing Timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
      DSHS_CHOW_ANSWERS,
    ],
  },
  "/afh-club/cbhs-tiers": {
    published: "2026-09-18",
    reviewed: "2026-09-19",
    changes: [
      { date: "2026-09-19", text: "Added per-tier daily rates from Article 7.13 of the 2025-27 collective bargaining agreement, which managed care plans are required to pay." },
    ],
    sources: [
      { label: "Chapter 182-561 WAC: Community behavioral health support services", href: WAC("182-561") },
      { label: "2025-27 Adult Family Home Council collective bargaining agreement, Article 7.13", href: AFH_CBA },
      { label: "WAC 388-106-0336: CBHS is applied before SBS", href: WAC("388-106-0336") },
    ],
  },
  "/afh-club/washington-adult-family-home-guide": {
    published: "2026-09-29",
    reviewed: "2026-09-29",
    changes: [],
    sources: [
      { label: "RCW 70.128.010: definition of an adult family home", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.010" },
      { label: "RCW 70.128.070: inspection frequency", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.070" },
      { label: "RCW 70.128.140: zoning", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.140" },
      { label: "RCW 70.128.160: enforcement", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.160" },
      { label: "WAC 388-76-10031, 10040, 10105, 10106, 10130 and 10700: capacity, residence, change of ownership, notice, qualifications, building inspection", href: WAC("388-76") },
      { label: "WAC 388-106-0115: CARE classifications", href: WAC("388-106-0115") },
      { label: "DSHS: BAAU application processing timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
      DSHS_FEE_ANSWER,
      DSHS_RCS_DOOR_ANSWER,
      { label: "DSHS Adult Family Home Locator (counts retrieved September 13-14, 2026)", href: "https://fortress.wa.gov/dshs/adsaapps/lookup/AFHAdvLookup.aspx" },
    ],
  },  "/afh-club/washington-adult-family-home-guide/rules-and-key-figures": {
    published: "2026-09-29",
    reviewed: "2026-09-29",
    changes: [],
    sources: [
      { label: "RCW 70.128.010: definition of an adult family home", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.010" },
      { label: "RCW 70.128.070: inspection frequency", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.070" },
      { label: "RCW 70.128.140: zoning", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.140" },
      { label: "RCW 70.128.160: enforcement", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.160" },
      { label: "WAC 388-76-10031, 10040, 10105, 10106, 10130 and 10700: capacity, residence, change of ownership, notice, qualifications, building inspection", href: WAC("388-76") },
      { label: "WAC 388-106-0115: CARE classifications", href: WAC("388-106-0115") },
      { label: "DSHS: BAAU application processing timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
      DSHS_FEE_ANSWER,
      DSHS_RCS_DOOR_ANSWER,
      { label: "DSHS Adult Family Home Locator (counts retrieved September 13-14, 2026)", href: "https://fortress.wa.gov/dshs/adsaapps/lookup/AFHAdvLookup.aspx" },
    ],
  },
  "/afh-club/washington-afh-rule-changes": {
    published: "2026-09-29",
    reviewed: "2026-09-29",
    changes: [],
    sources: [
      { label: "WSR 26-17-004: amendments effective September 20, 2026", href: WSR_26_17_004 },
      { label: "WSR 23-12-075, 25-04-035, 25-04-069, 25-16-099, 25-18-037, 26-05-046: chapter 388-76 WAC amendments 2023-2026", href: WAC("388-76") },
      { label: "WSR 24-06-073 and 23-24-010: administrator training and repeal of the orientation class", href: WAC("388-112A-0800") },
      { label: "WAC 246-980-040 (WSR 26-12-065): Home Care Aide certification timelines", href: WAC("246-980-040") },
      { label: "WAC 388-106-0336 (WSR 25-15-100) and chapter 182-561 WAC: SBS and CBHS", href: WAC("388-106-0336") },
      { label: "DSHS notice AFH #2025-024: Meaningful Day add-on eliminated", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/rcs/documents/afh/025-024.pdf" },
      { label: "Bolina v. AssureCare Adult Home LLC, Washington Supreme Court (July 9, 2026)", href: "https://statecourtreport.org/sites/default/files/2026-07/supreme_court_of_washington-opinion_0.pdf" },
      { label: "WSR 26-13-037 and 25-11-052: pending preproposals", href: "https://lawfilesext.leg.wa.gov/law/wsr/2026/13/26-13-037.htm" },
      DSHS_FEE_ANSWER,
      DSHS_RCS_DOOR_ANSWER,
    ],
  },
  "/guides/sell-parents-house-dementia-washington": {
    published: "2026-10-08",
    reviewed: "2026-10-08",
    changes: [],
    sources: [
      { label: "RCW 11.125.040: a power of attorney ends at incapacity unless it says otherwise", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.125.040" },
      { label: "RCW 11.125.270: an agent's authority over real property", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.125.270" },
      { label: "RCW 11.125.240: acts that need express authority, including gifts", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.125.240" },
      { label: "RCW 11.125.140: an agent's duties", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.125.140" },
      { label: "RCW 11.125.200: accepting a notarized power of attorney", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.125.200" },
      { label: "RCW 11.130.435: court authorization to sell the primary dwelling in a conservatorship", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.130.435" },
      { label: "RCW 26.16.030: both spouses join to sell community real property", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=26.16.030" },
      { label: "26 U.S.C. § 121: exclusion of gain from sale of a principal residence, including (d)(7)", href: "https://www.law.cornell.edu/uscode/text/26/121" },
      { label: "26 U.S.C. § 1014: basis of property acquired from a decedent", href: "https://www.law.cornell.edu/uscode/text/26/1014" },
    ],
  },
  "/long-term-care/medicaid-and-the-family-home": {
    published: "2026-10-04",
    reviewed: "2026-10-04",
    changes: [],
    sources: [
      { label: "WAC 182-513-1350: resources for long-term care, including the home and the equity limit", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=182-513-1350" },
      { label: "WAC 182-513-1363: asset transfers, the 60-month look-back and home transfers without a penalty", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=182-513-1363" },
      { label: "DSHS 14-454: Estate Recovery (rev. 03/2026)", href: "https://www.dshs.wa.gov/sites/default/files/forms/pdf/14-454lp.pdf" },
      { label: "RCW 43.20B.080: recovery from estates", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=43.20B.080" },
      { label: "RCW 11.40.020: notice to creditors, including DSHS", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.40.020" },
    ],
  },
  "/guides/executor-buy-or-sell-estate-house-to-family-washington": {
    published: "2026-10-04",
    reviewed: "2026-10-04",
    changes: [],
    sources: [
      { label: "RCW 11.68.090: nonintervention powers, a trustee's powers, and the duty of good faith", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.090" },
      { label: "RCW 11.68.070: petitions against a personal representative with nonintervention powers", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.070" },
      { label: "RCW 11.56.090: private sales in court-supervised estates", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.56.090" },
      { label: "RCW 11.96A.220: binding written agreements", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.96A.220" },
      { label: "RCW 11.98.078: trustee duty of loyalty and conflicted transactions", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.98.078" },
      { label: "WAC 458-61A-202: inheritance and the real estate excise tax", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=458-61A-202" },
    ],
  },
  "/senior-transitions/55-plus-communities-washington": {
    published: "2026-10-04",
    reviewed: "2026-10-04",
    changes: [],
    sources: [
      { label: "42 U.S.C. 3607(b): housing for older persons", href: "https://www.law.cornell.edu/uscode/text/42/3607" },
      { label: "24 CFR 100.300–100.308: HUD rules on 55+ and 62+ housing", href: "https://www.ecfr.gov/current/title-24/subtitle-B/chapter-I/subchapter-A/part-100/subpart-E" },
      { label: "Washington State Human Rights Commission: familial status", href: "https://hum.wa.gov/fair-housing/familial-status" },
      { label: "RCW 59.20.073: transfer of rental agreements", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=59.20.073" },
      { label: "RCW 59.20.090: notice of rent increases", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=59.20.090" },
      { label: "Attorney General: Manufactured/Mobile Home Landlord-Tenant Act (rent increase limits)", href: "https://www.atg.wa.gov/manufactured-mobile-home-landlord-tenant-act" },
      { label: "RCW 59.20.325: notice of opportunity to compete to purchase", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=59.20.325" },
      { label: "RCW 59.30.050: registration of manufactured-home communities", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=59.30.050" },
    ],
  },
  "/senior-transitions/can-parent-afford-to-stay-home": {
    published: "2026-10-04",
    reviewed: "2026-10-04",
    changes: [],
    sources: [
      { label: "CareScout Cost of Care Survey, 2025 data (Washington medians)", href: "https://www.businesswire.com/news/home/20260302776244/en/CareScout-Releases-2025-Cost-of-Care-Data-for-Washington" },
      { label: "Washington Department of Revenue: property tax exemption for senior citizens and people with disabilities", href: "https://www.dor.wa.gov/sites/default/files/2022-02/PTExemption_Senior.pdf" },
      { label: "RCW 84.36.381 and chapter 84.38 RCW: senior exemption and deferral", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=84.36.381" },
    ],
  },
  "/guides/mortgage-after-death-washington": {
    published: "2026-10-04",
    reviewed: "2026-10-04",
    changes: [],
    sources: [
      { label: "12 U.S.C. 1701j-3(d) (Garn-St Germain Act): limits on enforcing due-on-sale clauses", href: "https://www.law.cornell.edu/uscode/text/12/1701j-3" },
      { label: "12 CFR 591.5: due-on-sale limitations, including the occupancy condition", href: "https://www.ecfr.gov/current/title-12/chapter-V/part-591/section-591.5" },
      { label: "12 CFR 1024.38(b)(1)(vi): servicer duties to potential and confirmed successors in interest", href: "https://www.consumerfinance.gov/rules-policy/regulations/1024/38/" },
      { label: "CFPB: can my heirs keep or sell my home after I die with a reverse mortgage?", href: "https://www.consumerfinance.gov/ask-cfpb/with-a-reverse-mortgage-loan-can-my-heirs-keep-or-sell-my-home-after-i-die-en-242/" },
      { label: "HUD: inheriting a home secured by an FHA-insured HECM", href: "https://www.hud.gov/sites/dfiles/SFH/documents/inheriting_hecm_09-23-19.pdf" },
      { label: "RCW 11.68.090: powers of a personal representative with nonintervention powers", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11.68.090" },
    ],
  },
  "/guides/property-taxes-after-death-washington": {
    published: "2026-10-01",
    reviewed: "2026-10-01",
    changes: [],
    sources: [
      { label: "RCW 84.56.020: due dates, tax statements, interest and penalties", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=84.56.020" },
      { label: "RCW 84.60.010 and 84.60.020: the tax lien and its priority", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=84.60.020" },
      { label: "RCW 84.64.050: certificate of delinquency after three years", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=84.64.050" },
      { label: "RCW 84.36.381 and WAC 458-16A-150: senior and disabled exemption, and what happens at death", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=458-16A-150" },
      { label: "Chapter 84.38 RCW: property tax deferral (RCW 84.38.100, 84.38.130, 84.38.150)", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=84.38" },
      { label: "RCW 84.40.020 and 84.41.030: January 1 valuation and annual revaluation", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=84.41.030" },
      { label: "Washington Department of Revenue: property tax calendar", href: "https://dor.wa.gov/sites/default/files/2023-10/PropertyTaxCalendarDueDates.pdf" },
    ],
  },
  "/washington-probate-guide": {
    published: "2026-09-30",
    reviewed: "2026-09-30",
    changes: [],
    sources: [
      { label: "Title 11 RCW: RCW 11.20.010, 11.24.010, 11.28.120, 11.28.237, 11.28.240, 11.36.010, 11.40.020, 11.40.051, 11.44.015, 11.62.010, 11.68.011, 11.68.090, 11.68.110, 11.96A.050, 11.98.075; chapter 11.56", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11" },
      { label: "RCW 64.80.060: transfer on death deeds", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=64.80.060" },
      { label: "RCW 26.16.120: community property agreements", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=26.16.120" },
      { label: "RCW 43.20B.080 and 74.39A.170: estate recovery", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=43.20B.080" },
      { label: "RCW 82.87.050: capital gains tax excludes real estate", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=82.87.050" },
      { label: "WAC 458-61A-202: real estate excise tax and inheritance", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=458-61A-202" },
      { label: "Washington Department of Revenue: estate tax tables", href: "https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables" },
      { label: "IRS: What's new, estate and gift tax (2026 basic exclusion)", href: "https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax" },
      { label: "26 U.S.C. § 1014: basis of inherited property", href: "https://www.law.cornell.edu/uscode/text/26/1014" },
    ],
  },  "/washington-probate-guide/deadlines-and-key-rules": {
    published: "2026-09-30",
    reviewed: "2026-10-01",
    changes: [],
    sources: [
      { label: "Title 11 RCW: RCW 11.20.010, 11.24.010, 11.28.120, 11.28.237, 11.28.240, 11.36.010, 11.40.020, 11.40.051, 11.44.015, 11.62.010, 11.68.011, 11.68.090, 11.68.110, 11.96A.050, 11.98.075; chapter 11.56", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11" },
      { label: "RCW 64.80.060: transfer on death deeds", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=64.80.060" },
      { label: "RCW 26.16.120: community property agreements", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=26.16.120" },
      { label: "RCW 43.20B.080 and 74.39A.170: estate recovery", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=43.20B.080" },
      { label: "RCW 82.87.050: capital gains tax excludes real estate", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=82.87.050" },
      { label: "WAC 458-61A-202: real estate excise tax and inheritance", href: "https://app.leg.wa.gov/WAC/default.aspx?cite=458-61A-202" },
      { label: "Washington Department of Revenue: estate tax tables", href: "https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables" },
      { label: "IRS: What's new, estate and gift tax (2026 basic exclusion)", href: "https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax" },
      { label: "26 U.S.C. § 1014: basis of inherited property", href: "https://www.law.cornell.edu/uscode/text/26/1014" },
    ],
  },
  "/probate-glossary": {
    published: "2026-09-30",
    reviewed: "2026-10-04",
    changes: [
      { date: "2026-10-04", text: "Added 22 terms from the retired /terminology page, with Washington citations: a new Title and ownership group (title, marketable title, preliminary title report, deed, statutory warranty and quitclaim deeds, tenancy in common, life estate, encumbrance, lien, real and personal property, quiet title, homestead, heirs' property), plus testator, testamentary capacity, undue influence, bequest and devise, residuary estate, distribution, fiduciary and court confirmation of sale." },
    ],
    sources: [
      { label: "Title 11 RCW: Probate and trust law", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=11" },
      { label: "Chapter 26.16 RCW: community and separate property", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=26.16" },
      { label: "RCW 64.28.010, 64.80.060, 64.06.010, 7.52.010: joint tenancy, transfer on death deeds, seller disclosure, partition", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=64.80.060" },
      { label: "RCW 43.20B.080 and 74.39A.170: estate recovery", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=43.20B.080" },
      { label: "Washington Department of Revenue: estate tax tables", href: "https://dor.wa.gov/taxes-rates/other-taxes/estate-tax-tables" },
      { label: "IRS: What's new, estate and gift tax", href: "https://www.irs.gov/businesses/small-businesses-self-employed/whats-new-estate-and-gift-tax" },
    ],
  },
  "/afh-club/glossary": {
    published: "2026-09-29",
    reviewed: "2026-09-29",
    changes: [],
    sources: [
      { label: "Chapter 70.128 RCW: Adult family homes", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128" },
      { label: "Chapter 388-76 WAC: Adult family home minimum licensing requirements", href: WAC("388-76") },
      { label: "Chapter 388-112A WAC: Residential long-term care services training", href: WAC("388-112A") },
      { label: "Chapter 182-561 WAC: Community behavioral health support services", href: WAC("182-561") },
      { label: "WSR 26-17-004: amendments effective September 20, 2026", href: WSR_26_17_004 },
      { label: "2025-27 Adult Family Home Council collective bargaining agreement", href: AFH_CBA },
      { label: "Adult Family Home Local Building Inspection Checklist (DSHS form 15-604)", href: "https://www.dshs.wa.gov/sites/default/files/forms/pdf/15-604.pdf" },
      DSHS_CHOW_ANSWERS,
    ],
  },
  "/afh-club/washington-afh-data": {
    published: "2026-09-28",
    reviewed: "2026-12-21",
    changes: [
      { date: "2026-12-21", text: "All figures refreshed from a new DSHS download of all 39 counties (December 21, 2026): 6,344 licensed homes and 36,903 beds, up from 6,069 homes and 35,306 beds in September." },
    ],
    sources: [
      { label: "DSHS Adult Family Home Locator (all 39 counties, retrieved December 21, 2026)", href: "https://fortress.wa.gov/dshs/adsaapps/lookup/AFHAdvLookup.aspx" },
      { label: "WAC 388-76-10031: seven- and eight-bed capacity requires 24 months of licensed operation", href: WAC("388-76-10031") },
      { label: "Research and Data Methodology (how the records are cleaned and counted)", href: "https://realpropertyplanning.com/research-methodology" },
    ],
  },
  "/afh-club/wabo-inspection-guide": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "DSHS confirmed the 27-inch interior door rule does not apply to the buyer of a continuously licensed home (the home keeps the rules it was first licensed under), but does apply to a former adult family home that is no longer licensed." },
      { date: "2026-09-28", text: "Added that DSHS licensing rules also have physical requirements the building checklist does not show, such as 27-inch interior doors in homes licensed after September 20, 2026." },
    ],
    sources: [
      DSHS_RCS_DOOR_ANSWER,
      { label: "Adult Family Home Local Building Inspection Checklist (DSHS form 15-604, revised April 2025)", href: "https://www.dshs.wa.gov/sites/default/files/forms/pdf/15-604.pdf" },
      { label: "WAC 388-76-10715: doors, as amended by WSR 26-17-004", href: WAC("388-76-10715") },
      { label: "WSR 26-17-004: amendments effective September 20, 2026", href: WSR_26_17_004 },
    ],
  },
  "/afh-club/wabo-technical-guide": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "DSHS confirmed the 27-inch interior door rule does not apply to the buyer of a continuously licensed home (the home keeps the rules it was first licensed under), but does apply to a former adult family home that is no longer licensed." },
      { date: "2026-09-28", text: "Added the DSHS 27-inch interior door requirement for homes licensed after September 20, 2026, and that the building checklist sets widths only for exit doors." },
    ],
    sources: [
      DSHS_RCS_DOOR_ANSWER,
      { label: "Adult Family Home Local Building Inspection Checklist (DSHS form 15-604, revised April 2025)", href: "https://www.dshs.wa.gov/sites/default/files/forms/pdf/15-604.pdf" },
      { label: "Washington State Residential Code, Section R330 (adult family homes), WAC 51-51-0330", href: WAC("51-51-0330") },
      { label: "WAC 388-76-10715: doors, as amended by WSR 26-17-004", href: WAC("388-76-10715") },
    ],
  },
  "/afh-club/regulations-compliance": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Replaced the most-cited violations list with DSHS's own most recent published list (October–December 2024), with citation counts. The earlier list cited the wrong rule for the license fee and included items not on DSHS's list." },
      { date: "2026-09-28", text: "Corrected civil fine amounts to match the statute: at least $100 per day per violation and up to $3,000 per incident (the page had said $100 to $3,000 per day)." },
      { date: "2026-09-28", text: "Stated inspection frequency as the statute does: at least every 18 months, a 15-month statewide average, up to two years for homes with three clean inspections." },
    ],
    sources: [
      { label: "RCW 70.128.070: inspection frequency", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.070" },
      { label: "RCW 70.128.160: enforcement remedies and civil penalties", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.160" },
      { label: "DSHS Top AFH Citations, October–December 2024", href: "https://www.dshs.wa.gov/sites/default/files/ALTSA/rcs/documents/2024%20Q4%20--%20Top%20AFH%20Citations.pdf" },
      { label: "Chapter 388-76 WAC, including the September 20, 2026 amendments (WSR 26-17-004)", href: WAC("388-76") },
    ],
  },
  "/afh-club/licensing-certification": {
    reviewed: "2026-09-29",
    changes: [
      { date: "2026-09-29", text: "Restored the annual license fee, $450 per licensed bed since July 2025, now sourced to a written answer from DSHS, with how DSHS bills it." },
      { date: "2026-09-28", text: "Removed the $450-per-bed fee figure, which no current primary source confirms (the fee is set in the state operating budget); corrected the Home Care Aide exemption list and removed a citation to a rule that does not exist; corrected background-check rules (household members over 11, two-year state check, fingerprint check); added DSHS's posted processing queue, the inspection limits, and DSHS's September 2026 answer on change-of-ownership building rules." },
    ],
    sources: [
      DSHS_FEE_ANSWER,
      { label: "WAC 388-112A-0050: AFH training and certification requirements", href: WAC("388-112A-0050") },
      { label: "WAC 388-112A-0090: training exemptions", href: WAC("388-112A-0090") },
      { label: "WAC 246-980-025: Home Care Aide certification exemptions", href: WAC("246-980-025") },
      { label: "WAC 388-76-10130: provider qualifications", href: WAC("388-76-10130") },
      { label: "WAC 388-76-10161 and 10165: background checks", href: WAC("388-76-10161") },
      { label: "WAC 388-76-10025 and RCW 70.128.060: annual license fee", href: WAC("388-76-10025") },
      { label: "DSHS: Information for AFH prospective providers", href: "https://www.dshs.wa.gov/altsa/residential-care-services/information-afh-prospective-providers" },
      { label: "DSHS: BAAU application processing timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
      DSHS_RCS_DOOR_ANSWER,
    ],
  },
  "/afh-club/training-education": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Corrected rule citations for CPR, first aid, and food safety; stated Administrator Training hours (48-hour minimum in rule, 54-hour course) and that providers who completed it do not repeat it; corrected the North Seattle College phone number; renamed the nurse delegation trainings; specified 12 continuing-education hours by each birthday; replaced an unverified University of Washington certification description with the statute." },
    ],
    sources: [
      { label: "WAC 388-112A-0050: AFH training and certification requirements", href: WAC("388-112A-0050") },
      { label: "WAC 388-112A-0800 and 0820: administrator training", href: WAC("388-112A-0800") },
      { label: "WAC 388-76-10064: administrator training for applicants", href: WAC("388-76-10064") },
      { label: "WAC 388-112A-0490: specialty training", href: WAC("388-112A-0490") },
      { label: "WAC 388-112A-0550: nurse delegation training", href: WAC("388-112A-0550") },
      { label: "WAC 388-112A-0610: continuing education", href: WAC("388-112A-0610") },
      { label: "WAC 388-112A-0720: CPR and first aid", href: WAC("388-112A-0720") },
      { label: "RCW 70.128.250: food safety training", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.250" },
      { label: "DSHS: Adult Family Home Administrator Training", href: "https://www.dshs.wa.gov/altsa/training/adult-family-home-administrator-training" },
    ],
  },
  "/afh-club/getting-started": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Corrected the 1,000-hour experience rule (only physicians, physician assistants, RNs, ARNPs and LPNs are exempt; the page had listed CNAs and home health aides), added the age-21 and financial-solvency requirements, corrected the background-check, food-safety and live-in rules, replaced unsourced 3-6 month and $20,000-$50,000 estimates with DSHS's posted processing timeline, and corrected capacity (2-6; 7-8 only under WAC 388-76-10031), zoning, and the law's 1989 origin." },
    ],
    sources: [
      { label: "RCW 70.128.010, 70.128.120, 70.128.140: definitions, qualifications, zoning", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128" },
      { label: "RCW 18.88B.041: Home Care Aide certification exemptions", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=18.88B.041" },
      { label: "WAC 388-76-10130: qualifications", href: WAC("388-76-10130") },
      { label: "WAC 388-76-10040: qualified person must live in the home", href: WAC("388-76-10040") },
      { label: "WAC 388-76-10031: seven or eight beds", href: WAC("388-76-10031") },
      { label: "WAC 388-76-10161: background checks", href: WAC("388-76-10161") },
      { label: "DSHS: BAAU application processing timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
      { label: "DSHS: AFH food safety and food worker card", href: "https://www.dshs.wa.gov/altsa/residential-care-services/adult-family-homes-food-safety-food-worker-card" },
    ],
  },
  "/senior-living/what-is-an-adult-family-home": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Washington section: counts now come from DSHS locator data (6,069 homes and 35,306 beds in 35 of 39 counties) instead of \"more than 6,000 across 39 counties\"; capacity (2-6, with 7-8 under WAC 388-76-10031) and the live-in rule (WAC 388-76-10040) corrected. The other states in the comparison table were not re-reviewed on this date." },
    ],
    sources: [
      { label: "RCW 70.128.010: definition of an adult family home", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.010" },
      { label: "WAC 388-76-10031: seven or eight beds", href: WAC("388-76-10031") },
      { label: "WAC 388-76-10040: qualified person must live in the home", href: WAC("388-76-10040") },
      { label: "DSHS Adult Family Home Locator", href: "https://fortress.wa.gov/dshs/adsaapps/lookup/AFHAdvLookup.aspx" },
    ],
  },
  "/afh-club/buying-selling": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Added the 60-day written notice to DSHS and residents (WAC 388-76-10106), priority processing (10107), the new owner's duty to correct existing deficiencies (10105), the seven- and eight-bed change-of-ownership rule (10032), DSHS's processing queue and inspection limits, and DSHS's answer on the 27-inch door rule. Corrected that the license \"expires\" (AFH licenses do not) and that the license can change hands; noted the Medicaid contract does not transfer and HCS Meaningful Day funding ended July 1, 2025; softened pricing claims and an unsupported seller-disclosure duty." },
    ],
    sources: [
      { label: "WAC 388-76-10010: license valid and not transferable", href: WAC("388-76-10010") },
      { label: "WAC 388-76-10032: seven or eight beds at a change of ownership", href: WAC("388-76-10032") },
      { label: "WAC 388-76-10105, 10106, 10107: change of ownership application, notice, priority processing", href: WAC("388-76-10106") },
      { label: "DSHS: Buying an AFH through a change of ownership", href: "https://www.dshs.wa.gov/node/35985" },
      { label: "DSHS: BAAU application processing timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
      DSHS_CHOW_ANSWERS,
      DSHS_RCS_DOOR_ANSWER,
    ],
  },
  "/afh-club/before-you-buy-an-adult-family-home": {
    published: "2026-10-03",
    reviewed: "2026-10-03",
    changes: [],
    sources: [
      { label: "WAC 388-76-10130: 1,000 hours of direct care", href: WAC("388-76-10130") },
      { label: "WAC 388-76-10105: a new owner needs its own license", href: WAC("388-76-10105") },
      { label: "WAC 388-76-10715: building rules, including 27-inch interior doors", href: WAC("388-76-10715") },
      DSHS_RCS_DOOR_ANSWER,
      DSHS_FEE_ANSWER,
      { label: "DSHS: BAAU application processing timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
    ],
  },
  "/afh-club/selling-your-business-at-retirement": {
    reviewed: "2026-10-05",
    changes: [
      { date: "2026-10-05", text: "Added what happens if the provider dies or can no longer run the home: the required succession plan, the provisional license, 30 days' notice for residents, and why keeping the home licensed through a sale matters, from written answers by DSHS licensing staff." },
      { date: "2026-10-03", text: "Added exit options beyond selling everything together: selling the business and leasing the house to the buyer, leasing to another operator (and how DSHS treats building rules at a change of ownership versus a lapsed license), a resident manager while the owner stays licensee, and a gradual handover." },
      { date: "2026-09-28", text: "Replaced general statements about resident notice with the rule: 60 days' written notice to DSHS and each resident and what it must say (WAC 388-76-10106), and the priority-processing waiver (10107). Added the seven- and eight-bed buyer rule (10032) and DSHS's processing queue. Corrected that licensing is \"already in place\" for a buyer, replaced \"home study\" with the DSHS inspection and \"Medicaid certification\" with the Medicaid/private-pay mix, and softened \"most owners\" and \"often nets more\"." },
    ],
    sources: [
      { label: "WAC 388-76-10010: license not transferable", href: WAC("388-76-10010") },
      { label: "WAC 388-76-10032: seven or eight beds at a change of ownership", href: WAC("388-76-10032") },
      { label: "WAC 388-76-10106: change of ownership notice", href: WAC("388-76-10106") },
      { label: "WAC 388-76-10107: priority processing", href: WAC("388-76-10107") },
      { label: "WAC 388-76-10130: 1,000 hours of direct care (provider, entity representative, resident manager)", href: WAC("388-76-10130") },
      DSHS_RCS_DOOR_ANSWER,
      { label: "WAC 388-76-10201: succession plan and provisional license", href: WAC("388-76-10201") },
      { label: "WAC 388-76-10616: notice before transfer or discharge", href: WAC("388-76-10616") },
      { label: "Written answer from DSHS Residential Care Services licensing staff on a provider's death or incapacity (October 5, 2026)" },
      { label: "DSHS: BAAU application processing timeline", href: "https://www.dshs.wa.gov/altsa/baau-application-processing-timeline" },
      { label: "IRS Publication 544: sale of a business and Form 8594 allocation", href: "https://www.irs.gov/publications/p544" },
    ],
  },
  "/afh-club/costs-fees": {
    reviewed: "2026-09-29",
    changes: [
      { date: "2026-09-29", text: "Restored the annual license fee, $450 per licensed bed since July 2025, now sourced to a written answer from DSHS, with how DSHS bills it." },
      { date: "2026-09-28", text: "Removed the $450-per-bed annual license fee, which no current primary source confirms; the page now explains the fee is set in the state budget and due each year in the month the home was first licensed." },
      { date: "2026-09-28", text: "Corrected Home Care Aide certification to the $100 DOH application fee, business registration to the $50 DOR processing fee and $180 LLC filing fee, and added the required insurance limits ($500,000 per occurrence, $1,000,000 aggregate)." },
      { date: "2026-09-28", text: "Removed unsourced tuition, permit, building-modification, total startup and private-pay dollar ranges; corrected background-check and CPR rule citations; replaced the 3-6 month timeline with DSHS's processing queue." },
    ],
    sources: [
      DSHS_FEE_ANSWER,
      { label: "RCW 70.128.060 and WAC 388-76-10025: license fees", href: WAC("388-76-10025") },
      { label: "WAC 388-76-10070 and 10073: application and processing fees", href: WAC("388-76-10073") },
      { label: "WAC 388-76-10191 and 10192: liability insurance", href: WAC("388-76-10192") },
      { label: "WAC 246-980-990: Home Care Aide fees", href: WAC("246-980-990") },
      { label: "Washington Insurance Commissioner: AFH liability insurance study (July 2025)", href: "https://www.insurance.wa.gov/about-us/news/2025/study-liability-insurance-adult-family-homes-finds-market-reasonable-shape" },
      { label: "Department of Revenue: business license processing fees", href: "https://dor.wa.gov/open-business/apply-business-license/variable-business-license-processing-fees" },
      { label: "Secretary of State: forming an LLC", href: "https://www.sos.wa.gov/corporations-charities/business-entities/online-filing-instructions/start-domestic-wa-limited-liability-company-llc-online" },
      { label: "DSHS Home and Community Services rate tables", href: DSHS_RATES },
      { label: "RCW 70.128.066: seven or eight beds", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128.066" },
    ],
  },
  "/afh-club/ownership-structure": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Added the licensing rules that depend on structure: the entity representative, background checks for affiliated owners, when forming an LLC or transferring shares is a change of ownership, and naming a separate property owner; removed an unsupported privacy claim; tax questions now referred to a CPA." },
    ],
    sources: [
      { label: "WAC 388-76-10010: license not transferable", href: WAC("388-76-10010") },
      { label: "WAC 388-76-10090: entity applicants", href: WAC("388-76-10090") },
      { label: "WAC 388-76-10095: property owner", href: WAC("388-76-10095") },
      { label: "WAC 388-76-10105: change of ownership", href: WAC("388-76-10105") },
      { label: "WAC 388-76-10161: background checks", href: WAC("388-76-10161") },
    ],
  },
  "/afh-club/violation-history-lookup": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Corrected the record-window claim: DSHS says the Locator shows limits and enforcement from the previous three years, and the advanced search covers enforcement letters from 2011. Added the home's duty to keep three years of inspection reports (RCW 70.128.080) and inspection frequency (RCW 70.128.070); updated correction documents to the September 20, 2026 plan-of-correction rule (attestation of correction within 10 days); matched enforcement remedies to RCW 70.128.160; added the complaint TTY line and DSHS public records contacts." },
    ],
    sources: [
      { label: "DSHS Adult Family Home Locator (advanced search)", href: "https://fortress.wa.gov/dshs/adsaapps/lookup/AFHAdvLookup.aspx" },
      { label: "RCW 70.128.070, 70.128.080, 70.128.160: inspections, reports, remedies", href: "https://app.leg.wa.gov/RCW/default.aspx?cite=70.128" },
      { label: "WAC 388-76-10930: plan of correction (amended September 20, 2026)", href: WAC("388-76-10930") },
      { label: "DSHS: Report abuse and neglect", href: "https://www.dshs.wa.gov/report-abuse-and-neglect" },
      { label: "DSHS: How to request public records", href: "https://www.dshs.wa.gov/office-of-the-secretary/how-request-public-records" },
    ],
  },
  "/afh-club/building-inspection": {
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "Updated to DSHS form 15-604 (revised April 2025) and current Section R330. Corrected ramps (not required by code; a code ramp can change a Type S bedroom to NS1). Removed unverified claims about sprinklers, bathroom turning radius, build costs and permit timelines. Added the 27-inch interior door rule and DSHS's change-of-ownership answer, noted DSHS window rulemaking (opened, not adopted), and cited WAC 388-76-10700 for approval before licensing." },
    ],
    sources: [
      { label: "Adult Family Home Local Building Inspection Checklist (DSHS form 15-604)", href: "https://www.dshs.wa.gov/sites/default/files/forms/pdf/15-604.pdf" },
      { label: "WAC 51-51-0330: Section R330, adult family homes", href: WAC("51-51-0330") },
      { label: "WAC 388-76-10700: building official inspection and approval", href: WAC("388-76-10700") },
      { label: "WAC 388-76-10715: doors", href: WAC("388-76-10715") },
      { label: "WAC 388-76-10795: windows", href: WAC("388-76-10795") },
      { label: "WAC 388-76-10755: sewage and liquid wastes", href: WAC("388-76-10755") },
      { label: "DSHS rulemaking: AFH discharge notice, background checks and windows", href: "https://www.dshs.wa.gov/altsa/residential-care-services/afh-discharge-notice-background-checks-and-windows" },
      DSHS_RCS_DOOR_ANSWER,
    ],
  },
  "/afh-club/afh-property-classifications": {
    published: "2026-09-13",
    reviewed: "2026-09-28",
    changes: [
      { date: "2026-09-28", text: "DSHS confirmed the 27-inch interior door rule does not apply to the buyer of a continuously licensed home (the home keeps the rules it was first licensed under), but does apply to a former adult family home that is no longer licensed. The Former AFH label now says so." },
      { date: "2026-09-20", text: "Added the 27-inch interior door requirement for homes licensed after September 20, 2026 (WAC 388-76-10715, as amended by WSR 26-17-004)." },
    ],
    sources: [
      DSHS_RCS_DOOR_ANSWER,
      { label: "Adult Family Home Local Building Inspection Checklist (DSHS form 15-604)", href: "https://www.dshs.wa.gov/sites/default/files/forms/pdf/15-604.pdf" },
      { label: "Chapter 388-76 WAC: Adult Family Home Minimum Licensing Requirements", href: WAC("388-76") },
      { label: "WAC 388-76-10715: resident bedrooms and doors", href: WAC("388-76-10715") },
      { label: "WSR 26-17-004: amendments effective September 20, 2026", href: WSR_26_17_004 },
    ],
  },
};

export const articleRecordFor = (path: string): ArticleRecordEntry | undefined =>
  ARTICLE_RECORDS[path.replace(/\/$/, "")];
