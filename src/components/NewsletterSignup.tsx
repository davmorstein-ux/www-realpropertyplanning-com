
import { useId, useState, useEffect, useRef } from "react";
import { trackSignup } from "@/lib/siteTracking";
import { useLocation } from "react-router-dom";
import { CHECKLIST_PDF, PROBATE_CHECKLIST_PDF } from "@/data/checklistPdf";
/* First page of the checklist PDF, shown beside the family signup so people
   see the actual thing they get (Oct 31, 2026). Regenerate if the PDF changes. */
import checklistPage from "@/assets/perf/checklist-page1-300.webp";
import probateChecklistPage from "@/assets/perf/probate-checklist-page1-300.webp";
import newsletterPage1 from "@/assets/perf/newsletter-page1-300.webp";
import newsletterPage2 from "@/assets/perf/newsletter-page2-300.webp";
import newsletterPage3 from "@/assets/perf/newsletter-page3-300.webp";
import newsletterPage4 from "@/assets/perf/newsletter-page4-300.webp";
import newsletterPage5 from "@/assets/perf/newsletter-page5-300.webp";
import newsletterPage6 from "@/assets/perf/newsletter-page6-300.webp";

/**
 * Newsletter signup.
 *
 * Posts to the newsletter-subscribe edge function, which holds the MailerLite
 * key server-side and pins the group. Nothing secret reaches the browser.
 *
 * DELIBERATELY NOT A VENDOR EMBED. MailerLite's snippet ships its own fonts
 * and palette, ignores the cream/burgundy system, and does not meet the 44px
 * tap target and real-<label> standards held everywhere else on this site.
 *
 * WHAT THIS DOES NOT DO, ON PURPOSE:
 *   - It does not send. Sending, unsubscribe links, suppression lists and the
 *     CAN-SPAM postal footer are MailerLite's job.
 *   - No popup, slide-in, or timed overlay variant exists, and none should be
 *     added. An unbidden overlay needs a focus trap, an Escape handler and a
 *     generous close target to be usable by readers with tremor or screen
 *     readers; done imperfectly it traps someone mid-research on a page about
 *     their parent's care.
 *   - It never reports whether an address is already subscribed. The edge
 *     function returns the same response either way; surfacing the difference
 *     would turn this into an email enumeration oracle.
 */

const TURNSTILE_SITE_KEY = "0x4AAAAAAD8Pv43WG0GFRJob";

// Window.turnstile is declared once in src/types/turnstile.d.ts.

/* ------------------------------------------------------------------ *
 * COPY — every variant lives here, not in the pages.
 *
 * Page-side copy is how the hero bands drifted: eighty-five hand-rolled
 * versions of one thing. A page picks a variant; it does not write one.
 *
 * Frequency language stays vague on the LOW side ("occasional") on purpose.
 * "Monthly" is a promise, and a missed month reads as abandonment.
 * ------------------------------------------------------------------ */
type Variant = "general" | "probate" | "senior" | "footer" | "afh" | "afhFooter";

/** Which MailerLite list a signup joins (Oct 16, 2026). The edge function maps this to a group from a fixed whitelist. */
export type NewsletterList = "family" | "afh" | "pros";

/* Oct 25, 2026 (October audit, item 1): every family-side box now leads with
   the free 7-step checklist, a concrete reason to sign up today, and the AFH
   boxes lead with what actually arrives (listings, sold prices, DSHS changes).
   A family-list signup with variant copy hands over the checklist link on
   success (CHECKLIST_DONE below), so the promise in the heading is kept. */
const CHECKLIST_LINE = "the 7-step checklist for Washington families: who can sign, how the home is owned, and when to sell";


/* Each half of the label stays on one line, so a narrow box breaks it at the dot
   ("The family home ·" / "Free 7-step checklist") and never mid-phrase. */
const eyebrowText = (label: string) =>
  !label.includes(" · ") ? label : label.split(" · ").map((part) => part.replace(/ /g, "\u00a0").replace(/-/g, "\u2011")).join(" · ");

/* The pages that slide out from behind the checklist (Dec 17, 2026, David: "all pages
   should be the same size and look like this image", one colour, "Free PDF" on the
   first page only). Each is the same first-page picture; only the slight tilt varies. */
const PAGE_TILTS = ["2deg", "-1.5deg", "2.5deg", "-2deg", "1.5deg", "-1deg"];
/* Dec 17, 2026 (David: "change the titles on each page so they do not all read the same"):
   the same first page with a different title on each, drawn from the checklist PDF in
   its own font. Titles are topics the family newsletter covers. The probate box keeps
   copies of its own cover. */
const NEWSLETTER_PAGES = [newsletterPage1, newsletterPage2, newsletterPage3, newsletterPage4, newsletterPage5, newsletterPage6];

/* Dec 28, 2026 (owner): the family newsletter box, the same words as on the homepage.
   On guide pages the checklist download appears as soon as the reader signs up. */
/* Dec 29, 2026 (owner): a stronger, plain invitation in place of the small capitals label. */
/* Dec 29, 2026: the homepage box's revised wording (Section 3 review), used by every
   newsletter box. Here the checklist is handed over on the page right after subscribing. */
const NEWS_EYEBROW = "Stay informed. Plan with confidence.";
const NEWS_SUBHEAD = "Free newsletter & 7-step Family Home Checklist";
const NEWS_BODY = "Practical guidance on housing, finances, care and the important decisions that come with life\u2019s transitions.";
const NEWS_BENEFITS = [
  "New guides, articles and planning tools",
  "The free 7-step Family Home Checklist, yours as soon as you subscribe",
  "A fill-in planning summary to keep with your important documents",
];

const COPY: Record<Variant, { heading: string; body: string; cta: string; eyebrow?: string; subhead?: string; benefits?: string[] }> = {
  general: {
    eyebrow: NEWS_EYEBROW,
    subhead: NEWS_SUBHEAD,
    heading: "",
    body: NEWS_BODY,
    benefits: NEWS_BENEFITS,
    cta: "Subscribe for free",
  },
  /* Probate pages hand over the probate checklist, not the family one (Dec 14, 2026). */
  probate: {
    heading: "Handling an estate with a house? Start with the checklist",
    body: "Get the free probate checklist for Washington executors and heirs: protecting the house, how it was owned, the deadlines, and a page to fill in for the attorney. You'll also receive the free newsletter: helpful articles on probate, inherited homes and the decisions families face as parents age. Unsubscribe any time.",
    cta: "Send me the checklist",
  },
  senior: {
    heading: "Helping a parent move? Start with the checklist",
    body: `Get ${CHECKLIST_LINE}. You'll also get occasional notes on downsizing, senior living decisions and preparing a longtime home for sale. Unsubscribe any time.`,
    cta: "Send me the checklist",
  },
  /* Dec 28, 2026 (owner): the box at the end of every guide matches the homepage box:
     newsletter first, the checklist as a free bonus, and no "No sales pressure" (to a
     reader, mentioning sales pressure suggests someone is about to sell them something). */
  footer: {
    eyebrow: NEWS_EYEBROW,
    subhead: NEWS_SUBHEAD,
    heading: "",
    body: NEWS_BODY,
    benefits: NEWS_BENEFITS,
    cta: "Subscribe for free",
  },
  afh: {
    heading: "New AFH listings and DSHS changes, by email",
    body: "Adult family homes and AFH businesses as they come up for sale in Washington, recent sold prices, and DSHS rate and rule changes that affect owners and buyers. Occasional, never daily. Unsubscribe any time.",
    cta: "Subscribe to AFH Club",
  },
  afhFooter: {
    heading: "New AFH listings and DSHS changes, by email",
    body: "Adult family homes for sale, recent sold prices, and DSHS rate and rule changes. Occasional. Unsubscribe any time.",
    cta: "Subscribe",
  },
};

interface NewsletterSignupProps {
  variant?: Variant;
  /* Overrides the auto-generated source tag. Use when two forms share a page
     and you need to tell them apart in MailerLite. */
  source?: string;
  /* Overrides the variant copy for a specific use, e.g. a city listing alert.
     The signup still lands in the same MailerLite group; the source tag is
     what tells the alerts apart. */
  copy?: { heading: string; body: string; cta: string; eyebrow?: string; subhead?: string; benefits?: string[] };
  /* Dec 22, 2026 (homepage): show the checklist picture but send the PDF by email only;
     the picture is not a link, so nothing is handed over before an address is given. */
  emailOnly?: boolean;
  /* Which list. Defaults to "afh" on any /afh-club page and "family" elsewhere,
     so the AFH city alerts and Market Report join the AFH list on their own. */
  list?: NewsletterList;
  /* Replaces the "please check your email" confirmation, e.g. to hand over a
     download the signup was for (/family-home-planning). Keep the
     confirm-your-address sentence in whatever replaces it. */
  doneMessage?: React.ReactNode;
  /* Hand over the checklist PDF on success. Defaults to on for family-list
     boxes using the built-in copy; pass true when custom copy promises it. */
  checklist?: boolean;
}

/* The edge function holds the MailerLite key and pins the group; this only
   ever sends an address, a source tag, and the anti-bot signals. */
async function subscribeRequest(payload: {
  email: string;
  source: string;
  list: NewsletterList;
  company_website: string;
  form_loaded_at: number;
  turnstile_token: string;
}): Promise<void> {
  /* Loaded on submit, not with the page (Oct 28, 2026, code splitting): the Supabase
     library was ~210 KB of every page's first download, for a box most visitors never use. */
  const { supabase } = await import("@/integrations/supabase/client");
  const { error } = await supabase.functions.invoke("newsletter-subscribe", { body: payload });
  if (error) throw error;
}

const NewsletterSignup = ({ variant = "general", source, copy: copyOverride, list: listProp, doneMessage, checklist, emailOnly }: NewsletterSignupProps) => {
  const { pathname } = useLocation();
  const list: NewsletterList = listProp ?? (pathname.startsWith("/afh-club") ? "afh" : "family");
  /* Accent by list: navy for the family side, AFH Club hunter green. The old
     burgundy belonged to a retired colour scheme and is not used on the site. */
  const accent = list === "afh" ? "#0a5648" : "#1B3A6B";
  const accentHover = list === "afh" ? "#073f35" : "#132b50";
  const [email, setEmail] = useState("");
  /* Honeypot. Real visitors never see this; bots that fill every input trip
     it. Sent to the function under the key company_website; the DOM field
     name is deliberately meaningless so browser autofill cannot match it. */
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  /* Turnstile loads ON FIRST INTERACTION, not on mount. This component sits in
     the footer of roughly 300 pages; loading Cloudflare's script eagerly would
     mean a third-party request on every pageview for a form most visitors
     never touch. Contact.tsx loads it eagerly because it lives on one page —
     the difference is deliberate, not an inconsistency. */
  const [wantsTurnstile, setWantsTurnstile] = useState(false);

  /* Dec 17, 2026 (David asked for an animation on the checklist picture): the first
     time the box scrolls into view, a second page fans out behind the checklist, a
     navy check mark draws itself on the corner, and the "Free PDF" tag pops in.
     Runs once. Without IntersectionObserver, or with reduced motion, nothing is
     hidden and nothing moves: the finished state is the default. */
  const coverRef = useRef<HTMLDivElement>(null);
  const [coverAnim, setCoverAnim] = useState("");
  useEffect(() => {
    const el = coverRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    /* Plays even when the box is already on screen as the page loads: Safari puts a
       reloaded page back where the reader was, and skipping it then meant David never
       saw it (Dec 17, 2026). Two frames between arming and playing so the browser
       paints the starting positions before the slide begins. */
    setCoverAnim(" rpp-news-armed");
    let raf = 0, timer = 0;
    const play = () => { raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => setCoverAnim(" rpp-news-armed rpp-news-go")); }); };
    /* On the homepage the "What you'll find here" row animates just above this box.
       If it is still going, wait until half a second after it ends (Dec 17, 2026,
       David: "too much motion happening all at once"). */
    const w = window as unknown as { __rppOffers?: string; __rppOffersAt?: number };
    const onDone = () => { clearTimeout(timer); timer = window.setTimeout(play, 500); };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        /* If that row is still playing, wait for it (never more than 9s, so the pages
           can't stay hidden). Both can come into view at the same moment, so a row that
           hasn't started gets a third of a second to start. A row scrolled past without
           playing doesn't hold this up. */
        const decide = (again: boolean) => {
          if (w.__rppOffers === "running") {
            window.addEventListener("rpp-offers-done", onDone, { once: true });
            timer = window.setTimeout(() => { window.removeEventListener("rpp-offers-done", onDone); play(); }, 9000);
          } else if (w.__rppOffers === "done") timer = window.setTimeout(play, Math.max(0, (w.__rppOffersAt ?? 0) + 500 - performance.now()));
          else if (again && document.querySelector("main .hb-nums")) timer = window.setTimeout(() => decide(false), 350);
          else play();
        };
        decide(true);
      }
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer); window.removeEventListener("rpp-offers-done", onDone); };
  }, [status]);

  const formLoadedAt = useRef<number>(Date.now());
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  /* useId, not a hand-rolled counter: the footer and article forms co-exist on
     the same page, and duplicate ids would point both labels at whichever
     input mounted first, silently breaking the second for screen reader and
     click-the-label users. */
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const hpId = `${inputId}-hp`;
  const copy = copyOverride ?? COPY[variant];
  /* Family-list boxes using the built-in copy promise the checklist, so they
     hand it over. Pages with their own copy decide for themselves (checklist prop). */
  const checklistDone = checklist ?? (list === "family" && !copyOverride);
  const tag = source || `${variant}:${pathname}`;
  /* Which PDF this box hands over: the probate one for the probate variant. */
  const isProbatePdf = variant === "probate";
  const pdfHref = isProbatePdf ? PROBATE_CHECKLIST_PDF : CHECKLIST_PDF;
  const pdfCover = isProbatePdf ? probateChecklistPage : checklistPage;
  const pdfName = isProbatePdf ? "probate checklist" : "7-step checklist";

  useEffect(() => {
    if (!wantsTurnstile) return;
    let cancelled = false;

    const renderWidget = () => {
      if (cancelled) return;
      if (!window.turnstile || !turnstileContainerRef.current || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    if (!document.querySelector('script[src*="turnstile"]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    /* Polling rather than the script's load event. That event fires exactly
       once ever, so if the script already exists from an earlier page in the
       same session, a freshly attached listener never fires and the widget
       silently never renders. Same reasoning as Contact.tsx. */
    const poll = setInterval(() => {
      if (window.turnstile) {
        clearInterval(poll);
        renderWidget();
      }
    }, 200);
    const giveUp = setTimeout(() => clearInterval(poll), 15000);

    return () => {
      cancelled = true;
      clearInterval(poll);
      clearTimeout(giveUp);
    };
  }, [wantsTurnstile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    /* Deliberately permissive. Aggressive client-side email regexes reject
       valid addresses (long TLDs, plus-addressing, apostrophes) and the person
       rejected has no way to argue. MailerLite validates properly, and double
       opt-in catches anything that gets through. */
    if (!trimmed || !trimmed.includes("@") || trimmed.length < 5) {
      setError("Please enter an email address to receive it.");
      setStatus("error");
      return;
    }

    if (!turnstileToken) {
      setError("Please wait a moment for the security check to finish, then try again.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      await subscribeRequest({
        email: trimmed,
        source: tag,
        list,
        company_website: companyWebsite,
        form_loaded_at: formLoadedAt.current,
        turnstile_token: turnstileToken,
      });
      setStatus("done");
      setEmail("");
      trackSignup(tag);
    } catch {
      /* Never surface the raw error — meaningless to the reader, and it can
         leak provider detail. */
      setError("Something went wrong. Please try again in a moment.");
      setStatus("error");
    }
  };

  return (
    <div className="rpp-news" style={{ ["--rpp-news-accent" as string]: accent, ["--rpp-news-accent-hover" as string]: accentHover } as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: `
        /* Doubled class selectors. index.css sets font-size, color and display
           on bare p / input / button / label with !important; a single class
           loses every one of those fights. */
        .rpp-news.rpp-news {
          background: #f7f4ef;
          border: 1px solid #ddd6cc;
          border-left: 4px solid var(--rpp-news-accent);
          border-radius: 8px;
          padding: 28px 24px;
          margin: 40px auto;
          max-width: 640px;
        }
        /* Checklist preview (Oct 31, 2026), widened Dec 17, 2026 (David: "newsletter
           pages spreading all the way across to the right", titles legible, mixed
           colours). A strip across the top of the box: the checklist's first page on
           the left, then sample newsletter covers spread to the right edge. The covers
           are drawn in HTML, so their titles stay sharp at any size. Decorative only:
           the strip is hidden from screen readers apart from the checklist link. */
        .rpp-news-intro { display: flex; flex-direction: column; gap: 22px; }
        html body .rpp-news-intro > p.rpp-news-eyebrow.rpp-news-eyebrow { margin-bottom: -10px !important; }
        .rpp-news-strip { position: relative; height: calc(var(--rpp-np-w) * 1.294 + 16px); --rpp-np-w: 96px; --rpp-np-n: 7; isolation: isolate; margin-top: 6px; }
        .rpp-news-cover.rpp-news-cover { position: absolute; left: 0; top: 4px; z-index: 10; display: block; width: var(--rpp-np-w); transform: rotate(-3deg); text-decoration: none !important; }
        .rpp-news-cover img { display: block; width: 100% !important; height: auto !important; border-radius: 3px; box-shadow: 0 1px 2px rgba(0,0,0,0.12), 0 8px 18px rgba(0,0,0,0.20); background: #fff; }
        .rpp-news-cover-tag.rpp-news-cover-tag { position: absolute; left: -6px; bottom: 10px; background: #B0274F; color: #fff !important; font-family: 'DM Sans','DM Sans Fallback',system-ui,sans-serif !important; font-size: 13px !important; font-weight: 700 !important; letter-spacing: 0.04em; padding: 3px 8px; border-radius: 3px; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }
        @media (hover: hover) { .rpp-news-cover.rpp-news-cover:hover { transform: rotate(-1deg) translateY(-2px); transition: transform 0.2s ease; } }
        /* A sample newsletter cover. --i is its place in the row (1 = next to the checklist). */
        .rpp-news-np { position: absolute; top: 4px; z-index: calc(10 - var(--i)); width: var(--rpp-np-w); aspect-ratio: 300 / 388; left: calc(var(--i) * (100% - var(--rpp-np-w)) / (var(--rpp-np-n) - 1)); background: #fff; border-radius: 3px; overflow: hidden; box-shadow: 0 1px 2px rgba(0,0,0,0.12), 0 8px 18px rgba(0,0,0,0.18); transform: rotate(var(--r)); display: flex; flex-direction: column; }
        .rpp-news-np img { display: block; width: 100% !important; height: auto !important; }
        .rpp-news-tick { position: absolute; top: -12px; right: -12px; width: 30px; height: 30px; filter: drop-shadow(0 2px 3px rgba(0,0,0,0.25)); }
        .rpp-news-tick circle { fill: #0D3A76; stroke: #fff; stroke-width: 2; }
        .rpp-news-tick path { fill: none; stroke: #fff; stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 22; stroke-dashoffset: 0; }
        /* Waiting below the fold: the checklist page, its check mark and its tag are already
           in place (Dec 17, 2026, David); only the other pages are tucked behind it. */
        .rpp-news-armed .rpp-news-np { transition: left 0.85s cubic-bezier(.3,.7,.3,1), transform 0.85s ease, opacity 0.25s linear; transition-delay: calc(0.2s + var(--i) * 0.45s); }
        .rpp-news-armed:not(.rpp-news-go) .rpp-news-np { left: calc((var(--i) - 1) * (100% - var(--rpp-np-w)) / (var(--rpp-np-n) - 1)); opacity: 0; transform: none; transition: none; }
        /* Each page starts tucked behind the one before it and slides out to its own place, one after another (Dec 17, 2026). A transition, not keyframes, so Safari plays it too. */
        /* Phones (Dec 17, 2026, David: all six or seven pages, straight across, titles
           need not be fully readable): the same row as on a laptop, overlapped more.
           The checklist stays on top; each cover peeks out from behind the one before. */
        @media (max-width: 520px) {
          .rpp-news-strip { --rpp-np-w: 84px; }
          .rpp-news-np { transform: rotate(calc(var(--r) * 0.5)); }
        }
        html body p.rpp-news-eyebrow.rpp-news-eyebrow {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
          font-size: 14px !important;
          font-weight: 700 !important;
          line-height: 1.3 !important;
          letter-spacing: 0.08em !important;
          text-transform: uppercase !important;
          color: var(--rpp-news-accent) !important;
          margin: 0 0 8px !important;
        }
        html body p.rpp-news-eyebrow.rpp-news-eyebrow.rpp-news-lead {
          font-size: 23px !important;
          font-weight: 700 !important;
          font-style: normal !important; /* Dec 29, 2026 (Section 3 review): no italics */
          line-height: 1.25 !important;
          letter-spacing: -0.005em !important;
          text-transform: none !important;
          color: #8F1A2B !important;
          text-wrap: balance;
          text-align: center !important;
          margin: 0 auto 12px !important;
        }
        .rpp-news-heading.rpp-news-heading {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
          font-size: 24px !important;
          font-weight: 600 !important;
          line-height: 1.25 !important;
          color: #272421 !important;
          margin: 0 0 10px !important;
        }
        .rpp-news-body.rpp-news-body {
          font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important;
          font-size: 17px !important;
          line-height: 1.55 !important;
          color: #1c1917 !important;
          margin: 0 0 18px !important;
        }
        /* A real, visible label. Placeholder-as-label disappears the moment
           someone types, which is exactly when a person who reads slowly needs
           it most, and several screen readers do not announce it at all. */
        .rpp-news-label.rpp-news-label {
          display: block !important;
          font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important;
          font-size: 15px !important;
          font-weight: 700 !important;
          color: #272421 !important;
          margin: 0 0 6px !important;
        }
        .rpp-news-row { display: flex; flex-wrap: wrap; gap: 10px; }
        .rpp-news-input.rpp-news-input {
          flex: 1 1 260px;
          min-height: 48px;
          padding: 12px 14px !important;
          font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important;
          font-size: 17px !important;
          color: #272421 !important;
          background: #ffffff !important;
          border: 1px solid #c9beb4 !important;
          border-radius: 6px !important;
        }
        .rpp-news-input.rpp-news-input:focus-visible {
          outline: 3px solid var(--rpp-news-accent) !important;
          outline-offset: 2px !important;
        }
        /* Named "submit", NOT "btn". index.css carries 45 rules keyed on
           main button[class*="btn"] and [class*="cta"] — including one that
           injects an ::after arrow and widens it from 13px to 23px on hover,
           and another that runs an animated marching-ants border.

           Together those made this button flicker: hover widened the element
           by 10px, its right edge moved out from under the cursor, hover
           dropped, the button shrank back, hover returned — a loop running as
           fast as the pointer could keep up.

           Any class containing "btn" or "cta" inside <main> inherits that
           behaviour. Do not rename this back. */
        .rpp-news-submit.rpp-news-submit {
          min-height: 48px;
          padding: 12px 22px !important;
          font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important;
          font-size: 16px !important;
          font-weight: 700 !important;
          color: #ffffff !important;
          background: var(--rpp-news-accent) !important;
          border: none !important;
          border-radius: 6px !important;
          cursor: pointer !important;
          transition: background 200ms ease;
        }
        .rpp-news-submit.rpp-news-submit:hover { background: var(--rpp-news-accent-hover) !important; }
        .rpp-news-submit.rpp-news-submit:focus-visible {
          outline: 3px solid #272421 !important;
          outline-offset: 3px !important;
        }
        .rpp-news-submit.rpp-news-submit:disabled { opacity: 0.65; cursor: default !important; }
        .rpp-news-fine.rpp-news-fine {
          font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important;
          font-size: 14px !important;
          color: #1c1917 !important;
          margin: 12px 0 0 !important;
        }
        /* Underlined, not colour alone (Nov 23, 2026): PageSpeed flagged this
           link under "Links rely on color to be distinguishable". */
        .rpp-news-fine.rpp-news-fine a { color: var(--rpp-news-accent) !important; text-decoration: underline !important; text-underline-offset: 3px; }
        /* Error text is not carried by colour alone — it is announced via
           role=alert and tied to the input with aria-describedby, so it
           survives both colour blindness and screen readers. */
        .rpp-news-error.rpp-news-error {
          font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important;
          font-size: 15px !important;
          font-weight: 700 !important;
          color: #8a1f1f !important;
          margin: 10px 0 0 !important;
        }
        .rpp-news-done.rpp-news-done {
          font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important;
          font-size: 17px !important;
          line-height: 1.55 !important;
          color: #272421 !important;
          margin: 0 !important;
        }
        /* Off-screen rather than display:none — a bot reading the DOM sees a
           normal field, while aria-hidden and tabIndex -1 keep it away from
           sighted, keyboard and screen-reader users. */
        .rpp-news-hp {
          position: absolute !important;
          left: -9999px !important;
          width: 1px !important;
          height: 1px !important;
          overflow: hidden !important;
        }
        .rpp-news-turnstile { margin-top: 14px; }
        /* Dec 22, 2026 (homepage checklist): three reasons to sign up, with check marks,
           and a larger navy button with the site's ring arrow. */
        ul.rpp-news-perks { list-style: none !important; margin: 0 0 20px !important; padding: 0 !important; display: grid; gap: 10px; }
        ul.rpp-news-perks li { display: flex !important; align-items: flex-start; gap: 10px; margin: 0 !important; padding: 0 !important; font-family: "DM Sans", "DM Sans Fallback", system-ui, sans-serif !important; font-size: 17px !important; font-weight: 600 !important; line-height: 1.4 !important; color: #1c1917 !important; }
        ul.rpp-news-perks li::before { content: none !important; }
        ul.rpp-news-perks svg { flex: none; width: 24px; height: 24px; margin-top: 0; }
        ul.rpp-news-perks svg circle { fill: #0D3A76; }
        ul.rpp-news-perks svg path { fill: none; stroke: #fff; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
        .rpp-news-submit.rpp-news-submit.rpp-news-big { display: inline-flex !important; align-items: center; justify-content: center; gap: 10px; min-height: 56px; padding: 12px 26px !important; font-size: 18px !important; border-radius: 999px !important; background: #0D3A76 !important; box-shadow: 0 6px 16px -6px rgba(13,58,118,.55); transition: transform .18s ease, box-shadow .18s ease, background .2s ease; }
        .rpp-news-big svg.rpp-news-go { width: 26px; height: 26px; transition: transform .18s ease; }
        .rpp-news-big svg.rpp-news-go circle { fill: none; stroke: #fff; stroke-width: 1.6; }
        .rpp-news-big svg.rpp-news-go path { fill: none; stroke: #fff; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
        @media (hover: hover) { .rpp-news-submit.rpp-news-submit.rpp-news-big:hover { background: #0a2f60 !important; transform: translateY(-1px); box-shadow: 0 10px 20px -8px rgba(13,58,118,.6); } .rpp-news-big:hover svg.rpp-news-go { transform: translateX(3px); } }
        @media (max-width: 560px) { .rpp-news-submit.rpp-news-submit.rpp-news-big { width: 100%; } }
        /* Dec 29, 2026 (Section 3 review): a charcoal second line under the garnet headline;
           no blue check mark on the checklist; the "Free PDF" tag sits straight; softer
           shadows; a solid navy button with a light shadow and no arrow; a darker placeholder. */
        html body p.rpp-news-sub.rpp-news-sub { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; font-size: 18px !important; font-weight: 600 !important; line-height: 1.35 !important; color: #252525 !important; text-align: center !important; text-wrap: balance; margin: -19px auto 0 !important; } /* gap to the headline cut about 45% (Dec 29, 2026) */
        .rpp-news-tick { display: none !important; }
        .rpp-news-cover-tag.rpp-news-cover-tag { transform: rotate(3deg); }
        .rpp-news-cover img { box-shadow: 0 1px 2px rgba(0,0,0,0.10), 0 4px 10px rgba(0,0,0,0.12) !important; }
        .rpp-news-np { box-shadow: 0 1px 2px rgba(0,0,0,0.10), 0 4px 10px rgba(0,0,0,0.11) !important; }
        .rpp-news-submit.rpp-news-submit.rpp-news-big { background: #0D3A76 !important; background-image: none !important; border: 0 !important; box-shadow: 0 2px 6px -2px rgba(13,58,118,.35) !important; }
        @media (hover: hover) { .rpp-news-submit.rpp-news-submit.rpp-news-big:hover { background: #0a2f60 !important; transform: none; box-shadow: 0 3px 8px -3px rgba(13,58,118,.45) !important; } }
        .rpp-news-big svg.rpp-news-go { display: none !important; }
        .rpp-news-submit.rpp-news-submit.rpp-news-big::after, .rpp-news-submit.rpp-news-submit.rpp-news-big::before { content: none !important; display: none !important; }
        .rpp-news-input.rpp-news-input { border-color: #8a857f !important; }
        .rpp-news-input.rpp-news-input::placeholder { color: #595959 !important; opacity: 1; }
        @media (prefers-reduced-motion: reduce) {
          .rpp-news-submit.rpp-news-submit { transition: none !important; }
        }
      ` }} />

      {status === "done" && (doneMessage || checklistDone) ? (
        <div className="rpp-news-done" role="status">
          {doneMessage ?? (
            <>
              <p style={{ margin: "0 0 12px", fontWeight: 700 }}>Your checklist is ready.</p>
              <p style={{ margin: "0 0 12px" }}>
                <a href={pdfHref} target="_blank" rel="noopener" style={{ fontWeight: 700, color: accent, textDecoration: "underline" }}>
                  Download the {pdfName} (PDF)
                </a>
              </p>
              <p style={{ margin: 0 }}>
                <strong>You're also on the newsletter list.</strong> Every issue has an unsubscribe link at the bottom.
              </p>
            </>
          )}
        </div>
      ) : status === "done" ? (
        /* role="status" announces without stealing focus. Single opt-in since
           Nov 19, 2026: the address is on the list as soon as it is sent. */
        <p className="rpp-news-done" role="status">
          <strong>You're subscribed.</strong> The next newsletter will arrive at the address you
          entered. Every issue has an unsubscribe link at the bottom.
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {checklistDone || emailOnly ? (
            <div className="rpp-news-intro">
              {copy.eyebrow && <p className={`rpp-news-eyebrow${copy.eyebrow.includes(" · ") ? "" : " rpp-news-lead"}`}>{eyebrowText(copy.eyebrow)}</p>}
              {"subhead" in copy && copy.subhead ? <p className="rpp-news-sub">{copy.subhead}</p> : null}
              <div ref={coverRef} className={`rpp-news-strip${coverAnim}`}>
              {(() => { const inner = (<>
                <img src={pdfCover} alt="" width={300} height={388} loading="lazy" decoding="async" />
                <svg className="rpp-news-tick" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                  <circle cx="16" cy="16" r="15" />
                  <path d="M9.5 16.5l4.5 4.5 8.5-9" />
                </svg>
                <span className="rpp-news-cover-tag" aria-hidden="true">Free PDF</span>
              </>);
              return emailOnly ? <span className="rpp-news-cover" aria-hidden="true">{inner}</span> : (
                <a className="rpp-news-cover" href={pdfHref} target="_blank" rel="noopener" aria-label={`Preview the free ${pdfName} (PDF)`}>{inner}</a>
              ); })()}
              {PAGE_TILTS.map((tilt, i) => (
                <span key={i} className="rpp-news-np" aria-hidden="true" style={{ ["--i" as string]: i + 1, ["--r" as string]: tilt } as React.CSSProperties}>
                  <img src={isProbatePdf ? pdfCover : NEWSLETTER_PAGES[i]} alt="" width={300} height={388} loading="lazy" decoding="async" />
                </span>
              ))}
              </div>
              <div>
                {copy.heading && <p className="rpp-news-heading">{copy.heading}</p>}
                <p className="rpp-news-body">{copy.body}</p>
                {copy.benefits && copy.benefits.length > 0 && (
                  <ul className="rpp-news-perks">
                    {copy.benefits.map((b) => (
                      <li key={b}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" /><path d="M7 12.5l3.2 3.2L17 9" /></svg>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <>
              {copy.eyebrow && <p className={`rpp-news-eyebrow${copy.eyebrow.includes(" · ") ? "" : " rpp-news-lead"}`}>{eyebrowText(copy.eyebrow)}</p>}
              {"subhead" in copy && copy.subhead ? <p className="rpp-news-sub">{copy.subhead}</p> : null}
              {copy.heading && <p className="rpp-news-heading">{copy.heading}</p>}
              <p className="rpp-news-body">{copy.body}</p>
            </>
          )}

          <label className="rpp-news-label" htmlFor={inputId}>
            Email address
          </label>
          <div className="rpp-news-row">
            <input
              id={inputId}
              className="rpp-news-input"
              type="email"
              name="email"
              value={email}
              autoComplete="email"
              /* Not a substitute for the label above — a format hint only. */
              placeholder="you@example.com"
              aria-describedby={status === "error" ? errorId : undefined}
              aria-invalid={status === "error" || undefined}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setWantsTurnstile(true)}
              disabled={status === "sending"}
            />
            <button className={`rpp-news-submit${copy.benefits ? " rpp-news-big" : ""}`} type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : copy.cta}
              {copy.benefits && status !== "sending" && (
                <svg className="rpp-news-go" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10.5" /><path d="M10.5 7.5 15 12l-4.5 4.5" /></svg>
              )}
            </button>
          </div>

          {/* Honeypot. aria-hidden and tabIndex -1 keep it away from screen
              readers and keyboard users; only a script filling every field
              will touch it.

              The name is deliberately meaningless. It was "company_website"
              with a "Company website" label, on the reasoning that the name had
              to look plausible enough for a bot to fill. It did — and it looked
              equally plausible to Chrome, which matches autofill on field-name
              heuristics, treats "company" as a known field type, and ignores
              autocomplete="off" for autofill. On the contact form that same
              naming caused twelve days of real submissions to be discarded as
              spam before anyone noticed.

              Bots fill every field regardless of what it is called, so the trap
              still works. Humans now have nothing for autofill to match. Do not
              rename it to anything containing company, website, url, address,
              phone, name or email. */}
          <div className="rpp-news-hp" aria-hidden="true">
            <label htmlFor={hpId}>Leave this field blank</label>
            <input
              id={hpId}
              type="text"
              name="rpp_hp_field"
              tabIndex={-1}
              autoComplete="off"
              data-1p-ignore="true"
              data-lpignore="true"
              data-form-type="other"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>

          {wantsTurnstile && <div className="rpp-news-turnstile" ref={turnstileContainerRef} />}

          {status === "error" && (
            <p className="rpp-news-error" id={errorId} role="alert">
              {error}
            </p>
          )}

          {/* This claim is only true because /privacy exists and says so. */}
          <p className="rpp-news-fine">
            Your information is never sold. Unsubscribe at any time.{" "}
            <a href="/privacy" style={{ whiteSpace: "nowrap" }}>Privacy policy</a>
          </p>
        </form>
      )}
    </div>
  );
};

export default NewsletterSignup;
