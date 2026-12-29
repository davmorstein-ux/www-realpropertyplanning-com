/* Dec 29, 2026, site rule (owner): "If the element already looks like a button, it doesn't
   need an icon to tell someone it's a button. Retain icons where they communicate direction,
   navigation or a change in state."

   The site's ring-and-chevron arrow is drawn two ways: the RppArrow component (svg.rpp-arrow)
   and a CSS mask on ::after for btn/cta classes. Rather than editing every button by hand, this
   looks at each link or button that carries one and, if it is drawn as a button (a filled or
   outlined pill or box, a single line or two of words, not a card with a heading or picture),
   tags it so index.css hides the arrow. Kept: cards and tiles, plain text links, "Next"/"Back"
   steps, icon-only controls (film strip arrows) and anything marked data-keep-arrow. New pages
   follow the rule without any wiring. */

const NEAR_WHITE = /^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/;

function isSolidBackground(c: CSSStyleDeclaration): boolean {
  if (c.backgroundImage && c.backgroundImage !== "none") return true;
  const m = NEAR_WHITE.exec(c.backgroundColor || "");
  if (!m) return false;
  const a = m[4] === undefined ? 1 : parseFloat(m[4]);
  if (a < 0.5) return false;
  const [r, g, b] = [+m[1], +m[2], +m[3]];
  return !(r > 240 && g > 240 && b > 240);
}

function looksLikeButton(el: HTMLElement): boolean {
  if (el.closest("[data-keep-arrow]")) return false;
  const rect = el.getBoundingClientRect();
  if (rect.height === 0 || rect.height > 110) return false;
  if (el.querySelector("h1,h2,h3,h4,h5,p,img,picture")) return false;
  const text = (el.innerText || "").trim();
  if (!text) return false; // icon-only control: the icon is the label
  if (text.includes("\n")) return false; // a title with a line under it is a card, which keeps its chevron
  if (/^(next|back|previous|prev)\b/i.test(text)) return false; // direction
  const c = getComputedStyle(el);
  const radius = parseFloat(c.borderTopLeftRadius) || 0;
  const border = c.borderTopStyle !== "none" ? parseFloat(c.borderTopWidth) || 0 : 0;
  const outlined = border >= 1 && radius >= 6;
  return isSolidBackground(c) || outlined;
}

function hasMaskArrow(el: Element): boolean {
  const a = getComputedStyle(el, "::after");
  if (!a.content || a.content === "none") return false;
  const mask = (a as unknown as { webkitMaskImage?: string }).webkitMaskImage || a.maskImage || "";
  return mask.includes("svg");
}

function sweep(root: ParentNode = document) {
  root.querySelectorAll<SVGElement>("svg.rpp-arrow").forEach((svg) => {
    if (svg.closest(".rpp-arrow-left, [data-direction='left']")) return;
    const host = svg.closest<HTMLElement>("a, button");
    if (host && !host.classList.contains("rpp-noicon-svg") && looksLikeButton(host)) host.classList.add("rpp-noicon-svg");
  });
  /* Decorative pictures on buttons (a compass, an arrow) go too; state icons such as a
     dropdown's down-chevron, the phone and the "Get answer" send icon stay. */
  root.querySelectorAll<SVGElement>("main svg.lucide-arrow-right, main svg.lucide-chevron-right, main svg.lucide-compass, main svg.lucide-move-right, main svg.afhnb-arrow").forEach((svg) => {
    const host = svg.closest<HTMLElement>("a, button");
    if (host && !svg.classList.contains("rpp-noicon-hide") && looksLikeButton(host)) svg.classList.add("rpp-noicon-hide");
  });
  root.querySelectorAll<HTMLElement>("main a, main button, footer a, footer button").forEach((el) => {
    if (el.classList.contains("rpp-noicon-after")) return;
    if (hasMaskArrow(el) && looksLikeButton(el)) el.classList.add("rpp-noicon-after");
  });
}

export function initButtonIcons() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  let t = 0;
  const run = () => { window.clearTimeout(t); t = window.setTimeout(() => sweep(), 60); };
  const start = () => {
    sweep();
    [400, 1500, 4000].forEach((ms) => window.setTimeout(() => sweep(), ms)); // late or animated sections
    new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", run, { passive: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
}
