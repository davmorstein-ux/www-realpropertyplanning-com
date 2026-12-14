/**
 * The family checklist PDF's address, on its own so the newsletter box (shown on
 * every page) can link it without pulling all of src/data/myPlan.ts (~20 KB) into
 * the first download (Oct 28, 2026, code splitting). myPlan.ts re-exports it.
 */
export const CHECKLIST_PDF = "/family-home-planning-checklist.pdf";

/**
 * The probate checklist (Dec 14, 2026): "Probate and the Family House", a
 * 4-page PDF for executors and heirs to take to the estate's attorney. Source:
 * docs/checklists/probate-house-checklist.html, rendered with
 * scripts/render-checklist-pdf.py. Offered in place of the family checklist on
 * probate and inherited-property pages (isProbatePath), so the signup rate of
 * a topic checklist can be compared with the general one in MailerLite
 * (source tags start "probate:" or "footer-probate:").
 */
export const PROBATE_CHECKLIST_PDF = "/probate-house-checklist.pdf";

/** Pages whose readers are dealing with a death and an estate. */
export const isProbatePath = (pathname: string): boolean =>
  !pathname.startsWith("/afh-club") &&
  !pathname.startsWith("/for-") &&
  !pathname.startsWith("/facing-foreclosure") &&
  /probate|executor|inherit|heir|trustee|date-of-death|contest-will|^\/wills$/.test(pathname);
