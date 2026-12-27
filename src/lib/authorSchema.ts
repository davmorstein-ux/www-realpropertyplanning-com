import { articleAuthor, articlePublisher } from "@/lib/schema";

/**
 * Dec 27, 2026 (homepage audit, "connect the founder's credentials to article
 * authorship"): every guide and article names the same credentialed author in its
 * structured data, so search engines and AI tools can tie the writing to a
 * licensed broker and certified appraiser.
 *
 * Two jobs, applied by SEOHead to every page:
 * 1. An Article/BlogPosting/HowTo that has no author, or only a bare name, gets
 *    the full author (credentials, @id link to the Person) and the publisher.
 * 2. An editorial page (by address, below) with no Article at all gets a simple
 *    Article built from its title, description and address.
 * Hubs, directories, calculators, listings and county/city pages are left alone.
 */

const ARTICLE_TYPES = new Set(["Article", "BlogPosting", "TechArticle", "NewsArticle", "HowTo"]);

/** Sections whose pages below the hub are written guides. */
const EDITORIAL_SECTIONS = [
  "/guides/",
  "/insights/",
  "/insights-guidance/",
  "/articles/",
  "/long-term-care/",
  "/senior-living/",
  "/helping-an-aging-parent/",
  "/planning-before-a-crisis/",
  "/estate-probate-inherited-property/",
  "/executor-responsibilities-first-steps/",
  "/executors/",
];
/** Single AFH Club pages that are written guides. */
const EDITORIAL_PAGES = new Set([
  "/afh-club/what-is-an-adult-family-home",
  "/afh-club/choosing-an-adult-family-home",
  "/afh-club/management-companies",
  "/afh-club/cost-by-location",
]);
/** About-the-site pages inside those sections. */
const NOT_EDITORIAL = new Set([
  "/planning-before-a-crisis/how-this-site-helps",
  "/planning-before-a-crisis/how-we-can-help",
  "/executors/learn-more",
]);

export const isEditorialPath = (path: string): boolean => {
  const p = path.replace(/\/+$/, "");
  if (NOT_EDITORIAL.has(p)) return false;
  if (EDITORIAL_PAGES.has(p)) return true;
  return EDITORIAL_SECTIONS.some((s) => p.startsWith(s) && p.length > s.length);
};

type Obj = Record<string, unknown>;

const isArticle = (o: unknown): boolean => {
  if (!o || typeof o !== "object") return false;
  const t = (o as Obj)["@type"];
  return typeof t === "string" ? ARTICLE_TYPES.has(t) : Array.isArray(t) && t.some((x) => ARTICLE_TYPES.has(String(x)));
};

const needsAuthor = (a: unknown): boolean => {
  if (!a) return true;
  const one = Array.isArray(a) ? a[0] : a;
  if (!one || typeof one !== "object") return true;
  const o = one as Obj;
  // A Person with credentials already (from schema.ts) is kept as it is.
  return o["@type"] === "Person" && !o.jobTitle && !o.hasCredential;
};

const fixArticle = (o: Obj): Obj =>
  needsAuthor(o.author) || !o.publisher
    ? { ...o, author: needsAuthor(o.author) ? articleAuthor : o.author, publisher: o.publisher ?? articlePublisher }
    : o;

/** Walk a schema value (object, array or @graph) and fix every article in it. */
const fixAll = (v: unknown): { value: unknown; found: boolean } => {
  if (Array.isArray(v)) {
    let found = false;
    const value = v.map((x) => {
      const r = fixAll(x);
      found = found || r.found;
      return r.value;
    });
    return { value, found };
  }
  if (v && typeof v === "object") {
    const o = v as Obj;
    if (isArticle(o)) return { value: fixArticle(o), found: true };
    if (Array.isArray(o["@graph"])) {
      const r = fixAll(o["@graph"]);
      return { value: { ...o, "@graph": r.value }, found: r.found };
    }
  }
  return { value: v, found: false };
};

const cleanTitle = (t: string) => t.replace(/\s*[|–—-]\s*(Real Property Planning|AFH Club)\s*$/i, "").trim();

export function withAuthor(
  schema: object | object[] | undefined,
  page: { path: string; title: string; description: string; url: string },
): object | object[] | undefined {
  const { value, found } = schema ? fixAll(schema) : { value: undefined, found: false };
  if (found || !isEditorialPath(page.path)) return value as object | object[] | undefined;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cleanTitle(page.title),
    description: page.description,
    url: page.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": page.url },
    author: articleAuthor,
    publisher: articlePublisher,
    inLanguage: "en-US",
    isAccessibleForFree: true,
  };
  if (!value) return article;
  return Array.isArray(value) ? [...(value as object[]), article] : [value as object, article];
}
