# Snohomish County Probate Activity: monthly steps

Added Dec 21, 2026. Page: /washington-probate-guide/snohomish-county-probate-activity.
Every figure lives in `src/data/probateActivity.ts`; the page and the prerender read it.

**Counts only.** Never put names, case numbers or addresses on the site, in the data
file or in the email. Court rule GR 31(g)(4) bars using court records obtained in
bulk to solicit the people named in them. Working files with case numbers stay out
of the repository.

1. **Monthly court figures.** About five weeks after a month ends, the Washington
   Courts Superior Court monthly report is published
   (courts.wa.gov/caseload, Superior Court, Monthly, tab "Probate, Guardianship,
   Mental Illness, & Alcohol", "Cases Filed by Type of Case"). Add a row to
   `PROBATE_MONTHS` with Snohomish's Probate and Guardianship columns and the
   statewide Probate total. Older months are in the archive PDFs
   (`/caseload/content/archive/superior/Monthly/<year>/<Mon><year>Mon.pdf`; the probate
   table is about halfway through). Fill any `null` month that could not be read.
   Keep 12 to 14 months; drop the oldest.
2. **30-day breakdown.** The clerk's page
   (snohomishcountywa.gov/5516/Daily-New-Case-and-Judgment-Audit-Reports) keeps only
   the latest ~20 daily reports. Count the case-number lines whose second part is
   `4` (Probate category), once per case number, by case type, and update
   `DAILY_WINDOW` (dates, report count, group counts, and the number of 26-4 case
   numbers in the range that the reports do not show).
   Groups: EST = estates; WLL = wills filed; GDN, EGC, GDP = guardianship and
   conservatorship; TDR, NNC, MSC4, MST4 and anything else = other.
3. Set `PROBATE_ACTIVITY_UPDATED`, bump the sitemap lastmod, run the tests and build.
4. **Email** (the owner's step): MailerLite group "Probate Activity – Professionals"
   (sign-ups from the page arrive there with source `pros|probate-activity`). Send
   the summary paragraph (`activitySummary()`) and a link to the page.
