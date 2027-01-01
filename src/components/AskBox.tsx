import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Page, Term } from "@/lib/mcp/data";
import { ask, buildCards, type AnswerCard, type AskResult } from "@/lib/askSearch";
import { trackAsk } from "@/lib/siteTracking";

import RppArrow from "@/components/RppArrow";
import { revealInView } from "@/lib/revealScroll";
/**
 * "Ask a question" (Oct 8, 2026; owner's idea after a buyer's call: visitors
 * should get a quick answer and the page to read next).
 *
 * Answers are ONLY words already on the site (short answers, FAQs, glossary
 * terms) found by src/lib/askSearch.ts. Nothing is generated. The matched
 * question is always shown, labeled "Closest answer on our site", so a near
 * miss is visible as one. When nothing covers the question it says so and
 * offers the contact form.
 *
 * Each question is sent to Google Analytics as `ask_question` (text trimmed to
 * 100 characters with emails and phone numbers removed) so the owner can see
 * what people ask and what the site cannot answer yet. See siteTracking.ts and
 * the privacy page.
 *
 * The site data (/ai/pages.json and /ai/glossary.json, built with the site) is
 * fetched the first time someone focuses the box, not on page load.
 */

type Loaded = { pages: Page[]; cards: AnswerCard[] };
let dataPromise: Promise<Loaded> | null = null;
const loadData = () => {
  if (!dataPromise) {
    dataPromise = Promise.all([
      fetch("/ai/pages.json").then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))),
      fetch("/ai/glossary.json").then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))),
    ])
      .then(([p, g]) => {
        const pages = (p.data ?? []) as Page[];
        return { pages, cards: buildCards(pages, (g.data ?? []) as Term[]) };
      })
      .catch((e) => {
        dataPromise = null; // let the next try fetch again
        throw e;
      });
  }
  return dataPromise;
};

const EXAMPLES = [
  /* Nov 21, 2026: briefly swapped for two short prompts, then restored the same
     day (David: the original questions typing out were more effective). */
  "Can I sell my mother's house with power of attorney if she has dementia?",
  /* Family-side examples only (Oct 18, 2026): AFH Club passes its own. The AFH
     licence-fee example that sat here belonged to AFH Club, not the family homepage. */
  "Should I fix up an inherited house before selling it?",
  /* Two examples, not three (Nov 13, 2026, David, after the first-time-visitor
     audit: the box was too tall on phones). The third, "How long does probate
     take in Washington?", repeated the text shown inside the empty box. */
];

interface Props {
  /** Heading text. */
  title?: string;
  /** Accent colour: navy on the family side, AFH Club green on AFH pages. */
  accent?: string;
  /** Topic code for the contact form when there is no answer. */
  contactReason?: string;
  /** Example questions under the box. */
  examples?: string[];
  /** Text shown inside the empty box. AFH Club passes an AFH example (Oct 25, 2026). */
  placeholder?: string;
  /** Render without the outer card (when a page supplies its own). */
  bare?: boolean;
  /** Compact homepage version (Nov 21, 2026, David): heading and privacy line on
   *  one row, no example pills; the placeholder itself types the placeholder and
   *  then each example in turn, erasing each, and ends blank. */
  demo?: boolean;
  /** Mark after the heading in demo mode (the homepage uses a full stop). */
  titleEnd?: string;
  /** One line under the heading saying what the box is for (homepage, Dec 29, 2026). */
  sub?: string;
}

export default function AskBox({ title = "Ask a question", accent = "#1B3A6B", contactReason = "site-question", examples = EXAMPLES, placeholder = "How long does probate take?", bare = false, demo = false, titleEnd = ":", sub }: Props) {
  const id = useId();
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [res, setRes] = useState<AskResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  /* Example questions "type themselves" one after another the first time the list scrolls
     into view (Oct 27, 2026, David). null = show them whole: before the page's code runs,
     or with reduced motion. */
  const examplesRef = useRef<HTMLDivElement>(null);
  // Nov 13, 2026: the button is no longer greyed out while the box is empty (on a
  // phone it read as broken). Pressing it with nothing typed moves the cursor into the box.
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const [typed, setTyped] = useState<number | null>(null);
  const PAUSE = 10; // characters' worth of pause between questions
  const offsets = examples.reduce<number[]>((acc, x, i) => { acc.push(i === 0 ? 0 : acc[i - 1] + examples[i - 1].length + PAUSE); return acc; }, []);
  const totalChars = examples.length ? offsets[offsets.length - 1] + examples[examples.length - 1].length : 0;
  useEffect(() => {
    const el = examplesRef.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    /* Nov 21, 2026 (David didn't see the typing): it used to skip the animation
       when the examples were already on screen at load, which is what happens
       after a refresh partway down the page (the browser restores the scroll)
       or on a tall screen. Now it always types once, when they are in view. */
    setTyped(0);
    let timer: number | undefined;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      let n = 0;
      timer = window.setInterval(() => {
        n += 1;
        setTyped(n);
        if (n >= totalChars) { window.clearInterval(timer); setTyped(null); }
      }, 65);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); if (timer) window.clearInterval(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Demo mode: example questions type out inside the empty box, one after another.
     Dec 27, 2026 (owner: on his iPhone the box did not type): the typing is now drawn
     in a layer over the box instead of through the box's placeholder, which iPhones do
     not always repaint while it changes. It repeats for as long as the box is on screen
     and stops for good once the visitor taps into the box or types. Typing text is not
     movement, so it also runs with Reduce Motion on. No JS: the static placeholder. */
  const formRef = useRef<HTMLFormElement>(null);
  const [demoPh, setDemoPh] = useState<string | null>(null);
  const [ghostBox, setGhostBox] = useState<React.CSSProperties | null>(null);
  const demoStop = useRef(false);
  const [rested, setRested] = useState(false); // the one round is over: show the plain placeholder
  useEffect(() => {
    if (!demo) return;
    const el = formRef.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const seq = [placeholder, ...examples];
    let timers: number[] = [];
    let visible = false;
    let running = false;
    let done = false;
    let begun = false; // the one round starts when the box is first seen
    const clear = () => { timers.forEach((x) => window.clearTimeout(x)); timers = []; };
    const later = (fn: () => void, ms: number) => { timers.push(window.setTimeout(() => { if (!demoStop.current) fn(); }, ms)); };
    /* Dec 27, 2026 (owner: "too quick"): medium speed. Each of the three questions types
       out at about 12 letters a second, stays up for 2.8 seconds, then clears quickly. */
    const TYPE_MS = 85, HOLD_MS = 2800, ERASE_MS = 28, GAP_MS = 600, ROUND_PAUSE_MS = 1500;
    const cycle = () => {
      if (demoStop.current || !visible) { running = false; return; }
      running = true;
      let t = 0;
      setDemoPh("");
      seq.forEach((text) => {
        for (let i = 1; i <= text.length; i++) { const n = i; later(() => setDemoPh(text.slice(0, n)), t); t += TYPE_MS; }
        t += HOLD_MS;
        for (let i = text.length - 1; i >= 0; i--) { const n = i; later(() => setDemoPh(text.slice(0, n)), t); t += ERASE_MS; }
        t += GAP_MS;
      });
      t += ROUND_PAUSE_MS;
      /* Jan 1, 2027 (owner: too much on the page moves at once): the examples type once, then
         the plain placeholder stays. */
      later(() => { done = true; running = false; setDemoPh(null); setRested(true); }, t);
    };
    /* Dec 27, 2026 (owner: "I see a question already typed in"): the typing runs all the
       time from page load, not only once the box scrolls into view, so whenever someone
       reaches the box a question is being typed letter by letter. It pauses only while the
       browser tab is hidden. */
    visible = true;
    const onVis = () => {
      if (document.hidden) { clear(); running = false; }
      else if (begun && !done && !running) { clear(); setDemoPh(""); later(cycle, 300); }
    };
    document.addEventListener("visibilitychange", onVis);
    /* Dec 27, 2026 (owner: typing took too long to start after "Ask a question"): whenever
       the box comes into view, or the "Ask a question" link above jumps to it, the typing
       starts over from the first question straight away. */
    const restart = () => { if (demoStop.current) return; begun = true; done = false; setRested(false); clear(); setDemoPh(""); later(cycle, 0); };
    let wasIn = false;
    const io = new IntersectionObserver((entries) => {
      const isIn = entries.some((e) => e.isIntersecting);
      if (isIn && !wasIn && !done && !running) restart();
      wasIn = isIn;
    }, { threshold: 0.4 });
    io.observe(el);
    window.addEventListener("rpp-ask-restart", restart);
    setDemoPh("");
    return () => { document.removeEventListener("visibilitychange", onVis); window.removeEventListener("rpp-ask-restart", restart); io.disconnect(); clear(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo]);

  /* Line the typing layer up exactly over the text area of the box. */
  useEffect(() => {
    if (!demo) return;
    const place = () => {
      const ta = inputRef.current;
      const form = formRef.current;
      if (!ta || !form) return;
      const cs = getComputedStyle(ta);
      // A one-line box (the laptop layout): keep the typing on one line and let the
      // start slide out of view, the way text does in a real one-line box.
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.3;
      const inner = ta.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const oneLine = inner < lh * 1.8;
      setGhostBox({
        whiteSpace: oneLine ? "nowrap" : "pre-wrap",
        left: ta.offsetLeft, top: ta.offsetTop, width: ta.offsetWidth, height: ta.offsetHeight,
        paddingTop: cs.paddingTop, paddingRight: cs.paddingRight, paddingBottom: cs.paddingBottom, paddingLeft: cs.paddingLeft,
        fontSize: cs.fontSize, lineHeight: cs.lineHeight, borderWidth: cs.borderTopWidth,
      });
    };
    place();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(place) : null;
    if (inputRef.current) ro?.observe(inputRef.current);
    if (formRef.current) ro?.observe(formRef.current);
    document.fonts?.ready.then(place).catch(() => undefined);
    return () => ro?.disconnect();
  }, [demo]);
  const ghostOn = demo && demoPh !== null && ghostBox !== null && q === "" && !demoStop.current;
  const ghostRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ghostRef.current) ghostRef.current.scrollLeft = ghostRef.current.scrollWidth;
  }, [demoPh]);

  const run = async (text: string) => {
    const question = text.trim();
    if (question.length < 3) return;
    setBusy(true);
    setFailed(false);
    try {
      const d = await loadData();
      const r = ask(question, d.pages, d.cards);
      setRes(r);
      setAsked(question);
      trackAsk(question, r.answer ? r.answer.path : null);
    } catch {
      setFailed(true);
      setRes(null);
    } finally {
      setBusy(false);
    }
  };

  // Nov 1, 2026: the answer appears below the box and examples — on a phone it
  // is often off-screen, so bring it into view (only if it isn't already) and
  // move focus to it. Shared helper: src/lib/revealScroll.ts.
  useEffect(() => {
    if ((res || failed) && resultRef.current) revealInView(resultRef.current, { focus: true });
  }, [res, failed]);

  const answerHref = res?.answer?.path ?? "";

  return (
    <div className={`rpp-ask${bare ? " rpp-ask-bare" : ""}`} style={{ ["--ask" as string]: accent }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {demo ? (
        <div className="rpp-ask-headrow">
          <h2 className="rpp-ask-h" id={`${id}-h`}>{title}{titleEnd}</h2>
          {sub ? <p className="rpp-ask-lede">{sub}</p> : null}
        </div>
      ) : (
        <>
          <h2 className="rpp-ask-h" id={`${id}-h`}>{title}</h2>

        </>
      )}
      <form
        className={`rpp-ask-form${demo ? " rpp-ask-demo" : ""}`}
        ref={formRef}
        role="search"
        aria-labelledby={`${id}-h`}
        onSubmit={(e) => {
          e.preventDefault();
          if (q.trim().length < 3) { inputRef.current?.focus(); return; }
          run(q);
        }}
      >
        {/* Demo mode: a two-line box (Nov 21, 2026, David), so the longer example
            questions wrap instead of running off the edge. Enter still submits. */}
        {demo ? (
        <textarea
            className="rpp-ask-input"
            ref={inputRef}
            rows={2}
            enterKeyHint="search"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); formRef.current?.requestSubmit(); } }}
            maxLength={200}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => {
              loadData().catch(() => {});
              if (demo) { demoStop.current = true; setDemoPh(null); }
            }}
            placeholder={demo && !rested ? "" : placeholder}
            aria-label="Your question"
          />
        ) : (
        <input
            className="rpp-ask-input"
            ref={inputRef}
            type="text"
            enterKeyHint="search"
            maxLength={200}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => {
              loadData().catch(() => {});
              if (demo) { demoStop.current = true; setDemoPh(""); }
            }}
            placeholder={demo && demoPh !== null ? demoPh : placeholder}
            aria-label="Your question"
          />
        )}
        {ghostOn && ghostBox && (
          <span ref={ghostRef} className="rpp-ask-ghost" aria-hidden="true" style={ghostBox}>
            {demoPh}<span className="rpp-ask-ghost-caret" />
          </span>
        )}
        <button className="rpp-ask-send" type="submit" disabled={busy}>
          {busy ? "Looking…" : "Get an answer"}
        </button>
      </form>
      {/* Dec 18, 2026: the privacy request moved from under the heading to one small line
          under the box, where people look as they type. Questions are recorded in
          analytics; emails and phone numbers are scrubbed, but names and addresses can't
          be caught reliably, so the line asks for those to be left out. */}
      <p className="rpp-ask-privacy">Please leave out names, addresses and other personal information.</p>
      {!demo && !res && !failed && examples.length > 0 && (
        <div className="rpp-ask-examples" ref={examplesRef}>
          <span className="rpp-ask-try">Try:</span>
          {examples.map((x, i) => {
            const shown = typed === null ? x.length : Math.max(0, Math.min(x.length, typed - offsets[i]));
            // The box being typed in (it stays lit through the pause after it, then the
            // highlight moves on with the next question).
            const active = typed ? offsets.reduce((a, o, j) => (typed > o ? j : a), -1) : -1;
            const typing = i === active;
            return (
              <button key={x} type="button" className={typing ? "rpp-ask-example rpp-ask-ex-active" : "rpp-ask-example"} aria-label={x} onClick={() => { setQ(x); run(x); }}>
                {/* Typing effect (Oct 27, 2026, David): the full text holds the pill's size and
                    is what crawlers, screen readers and no-JS visitors get; the typed copy sits
                    over it. */}
                <span className="rpp-ask-ex-wrap" aria-hidden="true">
                  <span className={typed === null ? "rpp-ask-ex-full" : "rpp-ask-ex-full rpp-ask-ex-ghost"}>{x}</span>
                  {typed !== null && (
                    <span className="rpp-ask-ex-typed">
                      {x.slice(0, shown)}
                      {typing && <span className="rpp-ask-ex-caret" />}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="rpp-ask-result" aria-live="polite" tabIndex={-1} ref={resultRef}>
        {failed && <p className="rpp-ask-none">Sorry, the answers could not be loaded just now. Please try again in a moment.</p>}
        {res && (
          <>
            {res.answer ? (
              <div className="rpp-ask-answer">
                <div className="rpp-ask-label">Closest answer on the site</div>
                <div className="rpp-ask-q">{res.answer.q}</div>
                <p className="rpp-ask-a">{res.answer.a}</p>
                <p className="rpp-ask-read">
                  <Link className="rpp-ask-link" to={answerHref}>Read the full guide: {res.answer.pageTitle} <RppArrow /></Link>
                </p>
              </div>
            ) : (
              <div className="rpp-ask-answer">
                <div className="rpp-ask-label">No direct answer yet</div>
                <p className="rpp-ask-a">
                  There is no short answer to “{asked}” on the site yet.
                  {res.more.length > 0 ? " These pages are the closest:" : ""}
                </p>
              </div>
            )}
            {res.more.filter((m) => m.path !== answerHref.replace(/#.*$/, "")).length > 0 && (
              <div className="rpp-ask-more">
                <div className="rpp-ask-label">{res.answer ? "More on this" : "Closest pages"}</div>
                <ul>
                  {res.more
                    .filter((m) => m.path !== answerHref.replace(/#.*$/, ""))
                    .map((m) => (
                      <li key={m.path}>
                        <Link className="rpp-ask-link" to={m.path}>{m.title}</Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}
            <p className="rpp-ask-foot">
              Not what you needed?{" "}
              <Link className="rpp-ask-link" to={`/contact?reason=${encodeURIComponent(contactReason)}`}>Ask directly</Link>.
              {" "}General information, not legal, tax or financial advice.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

/* index.css forces sizes on links (16px), labels (14px), uppercase/letter-spaced
   text (14px), p margins and any class containing "btn" or "cta" (maroon). These
   classes avoid all of that; doubled classes beat the global rules. */
const CSS = `
.rpp-ask p.rpp-ask-privacy.rpp-ask-privacy { font-size: 15px !important; line-height: 1.4 !important; color: #444444 !important; margin: 10px 4px 0 !important; }
.rpp-ask h2.rpp-ask-h.rpp-ask-h + form.rpp-ask-form { margin-top: 14px; }
.rpp-ask.rpp-ask { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; background: #ffffff; border: 1.5px solid #d9d3c8; border-left: 5px solid var(--ask); border-radius: 14px; padding: 24px 24px 22px; max-width: 860px; margin: 0 auto; box-sizing: border-box; text-align: left; }
.rpp-ask.rpp-ask-bare { border: 0; padding: 0; background: transparent; }
.rpp-ask h2.rpp-ask-h.rpp-ask-h { font-size: clamp(24px, 3vw, 30px) !important; font-weight: 700 !important; line-height: 1.2 !important; color: #14283a !important; margin: 0 0 6px !important; text-align: left; }
.rpp-ask p.rpp-ask-sub.rpp-ask-sub { font-size: 20px !important; line-height: 1.5 !important; color: #2b2825 !important; margin: 0 0 14px !important; }
.rpp-ask textarea.rpp-ask-input.rpp-ask-input.rpp-ask-input { display: block; resize: none; font-family: inherit; line-height: 1.4; height: auto; min-height: 0; }
.rpp-ask .rpp-ask-form:has(textarea) button.rpp-ask-send { align-self: stretch; }
@media (max-width: 520px) { .rpp-ask textarea.rpp-ask-input.rpp-ask-input.rpp-ask-input { font-size: 16px; line-height: 1.35; padding: 9px 12px; height: calc(4.05em + 22px) !important; } }
.rpp-ask .rpp-ask-headrow { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 12px; row-gap: 2px; margin: 0 0 14px; }
.rpp-ask .rpp-ask-headrow h2.rpp-ask-h.rpp-ask-h, .rpp-ask .rpp-ask-headrow p.rpp-ask-sub.rpp-ask-sub { margin: 0 !important; }
.rpp-ask .rpp-ask-headrow p.rpp-ask-sub.rpp-ask-sub { font-size: 18px !important; color: #57534e !important; }
.rpp-ask .rpp-ask-form { display: flex; gap: 10px; flex-wrap: wrap; }
.rpp-ask .rpp-ask-form.rpp-ask-demo { position: relative; }
.rpp-ask span.rpp-ask-ghost { position: absolute; z-index: 1; display: block; box-sizing: border-box; border: 0 solid transparent; overflow: hidden; pointer-events: none; overflow-wrap: break-word; text-align: left; font-family: inherit !important; font-weight: 400 !important; color: #444444 !important; }
.rpp-ask span.rpp-ask-ghost-caret { display: inline-block; width: 2px; height: 1.05em; margin-left: 1px; vertical-align: -0.15em; background: var(--ask); animation: rpp-ask-blink 1s steps(1) infinite; }
@keyframes rpp-ask-blink { 50% { opacity: 0; } }
.rpp-ask input.rpp-ask-input, .rpp-ask textarea.rpp-ask-input.rpp-ask-input { flex: 1 1 320px; min-width: 0; min-height: 52px; font-size: 18px; padding: 10px 16px; border: 2px solid #b9b2a6; border-radius: 10px; color: #1c1917; background: #fff; box-sizing: border-box; }
.rpp-ask input.rpp-ask-input:focus, .rpp-ask textarea.rpp-ask-input:focus { outline: 3px solid color-mix(in srgb, var(--ask) 35%, transparent); border-color: var(--ask); }
.rpp-ask button.rpp-ask-send { min-height: 52px; padding: 10px 24px; font-size: 18px; font-weight: 700; color: #fff; background: var(--ask); border: 0; border-radius: 10px; cursor: pointer; }
.rpp-ask button.rpp-ask-send:disabled { opacity: 0.55; cursor: default; }
@media (max-width: 520px) { .rpp-ask button.rpp-ask-send { width: 100%; } .rpp-ask.rpp-ask { padding: 18px 16px; } }
/* "Try:" sits in its own column and the example pills stack in the next one,
   so every pill starts at the same left edge (owner, Oct 8, 2026). */
.rpp-ask .rpp-ask-examples { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 10px; row-gap: 8px; align-items: center; margin-top: 12px; }
.rpp-ask .rpp-ask-try { grid-column: 1; grid-row: 1; font-size: 16px; font-weight: 700; color: #2b2825; }
.rpp-ask button.rpp-ask-example { grid-column: 2; justify-self: start; max-width: 100%; }
@media (max-width: 520px) { .rpp-ask button.rpp-ask-example.rpp-ask-example { border-radius: 16px; padding: 10px 14px; } .rpp-ask .rpp-ask-examples { grid-template-columns: minmax(0, 1fr); } .rpp-ask .rpp-ask-try, .rpp-ask button.rpp-ask-example { grid-column: 1; grid-row: auto; } }
.rpp-ask button.rpp-ask-example { font-size: 15px; line-height: 1.3; text-align: left; padding: 8px 12px; border: 1px solid #d6d3d1; border-radius: 999px; background: #ffffff; color: #1c1917; cursor: pointer; min-height: 40px; }
@media (hover: hover) { .rpp-ask button.rpp-ask-example:hover { border-color: var(--ask); } }
.rpp-ask .rpp-ask-result:focus { outline: none; }
.rpp-ask .rpp-ask-ex-wrap { position: relative; display: block; }
.rpp-ask .rpp-ask-ex-ghost { visibility: hidden; }
.rpp-ask .rpp-ask-ex-typed { position: absolute; inset: 0; }
.rpp-ask button.rpp-ask-example { transition: border-color 0.35s ease, box-shadow 0.35s ease, background-color 0.35s ease; }
.rpp-ask button.rpp-ask-example.rpp-ask-ex-active { border-color: var(--ask, #1B3A6B); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ask, #1B3A6B) 14%, transparent); background: #ffffff; }
@media (prefers-reduced-motion: reduce) { .rpp-ask button.rpp-ask-example { transition: none; } }
.rpp-ask .rpp-ask-ex-caret { display: inline-block; width: 2.5px; height: 1.1em; margin-left: 2px; vertical-align: -0.18em; border-radius: 1px; background: var(--ask, #1B3A6B); animation: rpp-ask-caret 0.8s steps(1) infinite; }
@keyframes rpp-ask-caret { 50% { opacity: 0; } }
.rpp-ask .rpp-ask-answer { margin-top: 18px; background: #f7f5f0; border-radius: 10px; padding: 16px 18px; }
.rpp-ask .rpp-ask-label { font-size: 15px; font-weight: 700; color: var(--ask); margin-bottom: 4px; }
.rpp-ask .rpp-ask-q { font-size: 19px; font-weight: 700; line-height: 1.35; color: #14283a; margin-bottom: 6px; }
.rpp-ask p.rpp-ask-a.rpp-ask-a { font-size: 18px !important; line-height: 1.6 !important; color: #1c1917 !important; margin: 0 0 8px !important; }
.rpp-ask p.rpp-ask-read.rpp-ask-read { margin: 4px 0 0 !important; }
.rpp-ask a.rpp-ask-link.rpp-ask-link { font-size: 18px !important; font-weight: 600; color: #1B3A6B !important; text-decoration: underline !important; text-underline-offset: 3px; }
.rpp-ask .rpp-ask-more { margin-top: 14px; }
.rpp-ask .rpp-ask-more ul { list-style: disc !important; margin: 0 0 0 22px !important; padding: 0 !important; }
.rpp-ask .rpp-ask-more li { display: list-item !important; list-style: disc !important; margin-bottom: 6px; font-size: 18px; }
.rpp-ask p.rpp-ask-foot.rpp-ask-foot { font-size: 16px !important; line-height: 1.5 !important; color: #2b2825 !important; margin: 14px 0 0 !important; }
.rpp-ask p.rpp-ask-foot a.rpp-ask-link.rpp-ask-link { font-size: 16px !important; }
.rpp-ask p.rpp-ask-none { font-size: 17px; color: #7a2e0e; margin-top: 14px; }
`;
