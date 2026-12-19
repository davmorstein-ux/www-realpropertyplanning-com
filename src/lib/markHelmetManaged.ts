/**
 * Dec 18, 2026: hand the page's SEO tags over to react-helmet-async.
 * The build writes canonical, description, robots, Open Graph and Twitter tags into
 * each page's HTML so crawlers read them without running any code. SEOHead then
 * adds its own copies once the app starts. Helmet only replaces tags that carry
 * data-rh, so the build's copies used to stay behind: every page had two of each,
 * and after clicking to another page the old page's canonical and description were
 * still there next to the new ones. Marking them data-rh="true" lets Helmet take
 * them over, so the head ends up with exactly one of each. Crawlers still get the
 * full set in the HTML. Tags SEOHead does not render (og:image:width/height) are
 * left unmarked on purpose, so they are never removed.
 */
const HELMET_MANAGED = [
  /<meta\s+name="robots"\s/i,
  /<meta\s+name="description"\s/i,
  /<link\s+rel="canonical"\s/i,
  /<meta\s+property="og:(?:type|url|title|description|image|image:alt)"\s/i,
  /<meta\s+name="twitter:(?:card|title|description|image)"\s/i,
];
export const markHelmetManaged = (html: string): string => {
  const end = html.indexOf("</head>");
  if (end < 0) return html;
  const head = html.slice(0, end).replace(/<(meta|link)\b[^>]*>/gi, (tag) => {
    if (/\sdata-rh=/i.test(tag) || !HELMET_MANAGED.some((r) => r.test(tag))) return tag;
    return tag.replace(/^<(meta|link)\b/i, (m) => `${m} data-rh="true"`);
  });
  return head + html.slice(end);
};

