import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { markHelmetManaged } from "@/lib/markHelmetManaged";

/* Dec 18, 2026: the build's SEO tags must carry data-rh so react-helmet-async replaces
   them. Without it every page had two canonicals, and after clicking to another page
   the previous page's canonical and description stayed in the head. */
const head = `<html><head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>T</title>
<meta name="robots" content="index,follow" />
<link rel="canonical" href="https://realpropertyplanning.com/my-plan" />
<meta name="description" content="D" />
<meta property="og:url" content="https://realpropertyplanning.com/my-plan" />
<meta property="og:image:width" content="1200" />
<meta name="twitter:title" content="T" />
</head><body><meta name="description" content="in body, untouched" /></body></html>`;

describe("markHelmetManaged", () => {
  const out = markHelmetManaged(head);
  it("marks the tags SEOHead also renders", () => {
    for (const sel of ['name="robots"', 'rel="canonical"', 'name="description" content="D"', 'property="og:url"', 'name="twitter:title"']) {
      const tag = out.split("\n").find((l) => l.includes(sel));
      expect(tag, sel).toMatch(/data-rh="true"/);
    }
  });
  it("leaves tags SEOHead does not render, and anything outside <head>, alone", () => {
    expect(out).toContain('<meta property="og:image:width" content="1200" />');
    expect(out).toContain('<meta name="viewport" content="width=device-width, initial-scale=1.0" />');
    expect(out).toContain('<meta name="description" content="in body, untouched" />');
  });
  it("is safe to run twice", () => {
    expect(markHelmetManaged(out)).toBe(out);
  });
  it("keeps the build's robots wording the same as SEOHead's", () => {
    const seo = readFileSync("src/components/SEOHead.tsx", "utf8");
    const cfg = readFileSync("vite.config.ts", "utf8");
    for (const s of ["index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1", "noindex,follow,max-image-preview:large"]) {
      expect(seo).toContain(s);
      expect(cfg).toContain(s);
    }
  });
});
