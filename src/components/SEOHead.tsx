import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { withAuthor } from "@/lib/authorSchema";

interface SEOHeadProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  /** Set to true to add noindex,follow — keeps links crawlable but page out of index */
  noIndex?: boolean;
  schemaJson?: object | object[];
  /** OpenGraph type — defaults to "website". Use "article" for blog/article routes. */
  ogType?: string;
  /** @deprecated Use schemaJson instead */
  jsonLd?: object;
  /** @deprecated Use noIndex instead */
  noindex?: boolean;
}

const SITE_URL = "https://realpropertyplanning.com";
/* Nov 19, 2026: og-share-v3.jpg, the current v30 header logo (garnet
   PLANNING under a gray line) on the same marble. New name again so
   Facebook refetches. Oct 29, 2026: og-share-v2.jpg, the v27 logo on the faint header marble
   (new file name so Facebook and others fetch it fresh rather than serving
   their cached copy of the old card). Oct 24, 2026: 1200x630 share card.
   Before this, every page pointed at /logo.webp, which did not exist, so
   shared links had no preview picture. /logo.webp now exists too and is the
   plain transparent logo used by the Organization schema in schema.ts. */
const DEFAULT_OG_IMAGE = "https://realpropertyplanning.com/og-share-v3.jpg";

const SEOHead = ({
  title,
  description,
  canonical,
  ogImage,
  noIndex,
  schemaJson,
  ogType = "website",
  jsonLd,
  noindex,
}: SEOHeadProps) => {
  const location = useLocation();
  const stripTrailingSlash = (url: string) => {
    // Preserve root "/" and root of origin; strip trailing slash otherwise
    if (!url) return url;
    if (url === "/" || /^https?:\/\/[^/]+\/?$/.test(url)) return url;
    return url.replace(/\/+$/, "");
  };
  const rawCanonical =
    canonical || `${SITE_URL}${location.pathname === "/" ? "" : location.pathname}`;
  const canonicalUrl = stripTrailingSlash(rawCanonical);
  const image = ogImage || DEFAULT_OG_IMAGE;
  const shouldNoIndex = noIndex ?? noindex ?? false;
  // Guides and articles always carry the credentialed author (src/lib/authorSchema.ts).
  const schema = withAuthor(schemaJson ?? jsonLd, { path: location.pathname, title, description, url: canonicalUrl });

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta
        name="robots"
        content={
          shouldNoIndex
            ? "noindex,follow,max-image-preview:large"
            : "index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1"
        }
      />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      {/* Alt text for the share picture; Facebook flags it when missing. */}
      <meta property="og:image:alt" content={image === DEFAULT_OG_IMAGE ? "Real Property Planning" : title} />
      <meta property="og:site_name" content="Real Property Planning" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD */}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
};

export default SEOHead;
