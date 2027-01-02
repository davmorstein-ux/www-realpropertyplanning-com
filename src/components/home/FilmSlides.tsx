import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FLOAT_GROW } from "@/components/home/filmLook";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

/**
 * The film strip's picture show (Jan 1, 2027, the owner's idea, agreed step by step):
 * choosing a topic turns the strip, the middle frame enlarges, its photo fades, and a short
 * summary appears on it, one slide per press of Next (nothing is timed). On the last slide
 * Next becomes a button named for its page, which opens the topic's page, as the photo does at any time.
 *
 * Wording below was approved by the owner (Jan 1, 2027), keyed by the frame's `key` in
 * FilmCarousel. Every statement must already be on the page it opens, or a page under it.
 * The topic's name is always on screen, so the
 * first slide must never repeat it: it opens with one fact worth knowing (owner, Jan 1, 2027:
 * avoid redundancy "at all costs").
 *
 * Class names start fs- and avoid the index.css substrings (card, tile, section, btn, cta).
 */
export interface Slide { title: string; text?: string; points?: [string, string][] } // a point is a bold name and a few plain words

// eslint-disable-next-line react-refresh/only-export-components
export const FILM_SLIDES: Record<string, Slide[]> = {
  helpingParent: [
    { title: "Many parents can stay home longer", text: "Small safety changes often cost just a few hundred dollars." },
    { title: "Safety at home", points: [["Clear the floors", "Remove loose rugs and clutter from hallways."], ["Add support", "Install grab bars and stair handrails."], ["Improve the lighting", "Brighten stairs, halls and entries."]] },
    { title: "Talk before a crisis", points: [["Their wishes", "Ask what your parent wants."], ["Their papers", "Find the will, power of attorney and insurance papers."], ["The cost", "Look at what care costs."]] },
  ],
  handlingEstate: [
    { title: "Not every estate goes through probate", text: "It depends on how the property was titled, whether there’s a living trust and the size of the estate." },
    { title: "Start with these", points: [["Secure the house", "Lock it up and tell the insurance company."], ["Find the will", "Look for the signed original."], ["Order death certificates", "Get several certified copies."]] },
    { title: "Before the house is sold", points: [["Legal authority", "Confirm who has authority to sell."], ["Home value", "Learn what it was worth on the date of death."], ["Carrying costs", "Add up what it costs to keep the house."]] },
  ],
  planAhead: [
    { title: "Planning early takes the pressure off", text: "Decisions can be made calmly, with everyone’s input." },
    { title: "Papers to ask an attorney about", points: [["Will or trust", "Who should receive the home and savings."], ["Power of attorney", "Who can act if you can’t."], ["Healthcare directive", "What care you would want."]] },
    { title: "Why it matters", points: [["Timing", "A power of attorney must be signed while the person still has legal capacity."], ["Court", "Without one, a court process may be needed."], ["Family", "Written wishes can reduce conflict."]] },
  ],
  needProfessional: [
    { title: "Nobody pays to be listed here", text: "The site’s founder has met every listed professional in person." },
    { title: "Legal, tax and value", points: [["Attorney", "Wills, probate and legal authority."], ["CPA", "Taxes on inherited property."], ["Appraiser", "An independent home value."]] },
    { title: "Care and the home", points: [["Senior living advisor", "Care and housing options."], ["Real estate broker", "Selling the home."], ["Your choice", "You contact each one directly."]] },
  ],
  inherited: [
    { title: "Selling soon may mean little or no capital gains tax", text: "The home’s tax value is generally reset to its worth on the date of death." },
    { title: "Your main choices", points: [["Sell", "Divide the proceeds among the heirs."], ["Keep", "Live in it or rent it out."], ["Buy out", "One heir buys the others’ shares."]] },
    { title: "Before you decide", points: [["Legal authority", "Confirm who can make decisions."], ["Carrying costs", "Add up taxes, insurance and utilities."], ["Taxes", "Ask a CPA before selling."]] },
  ],
  moreCare: [
    { title: "How much help does your parent need?", text: "Care options range from a few hours of support at home to around-the-clock care." },
    { title: "Maintaining independence", points: [["In-home care", "Personal support while remaining at home."], ["Independent living", "Less home maintenance and more social connection."]] },
    { title: "When more daily support is needed", points: [["Assisted living", "Meals, medication assistance and personal support."], ["Adult family homes", "Care in a smaller, home-like setting."], ["Memory care", "Specialized support for people living with dementia."]] },
  ],
  payForCare: [
    { title: "Medicaid isn’t only for the very poor", text: "Many middle-class families rely on it after paying for care uses up their savings." },
    { title: "Medicare and Medicaid", points: [["Medicare", "Covers only short-term skilled care."], ["Medicaid", "Can cover long-term care for those who qualify."], ["Who qualifies", "Both medical need and finances count."]] },
    { title: "Before you apply", points: [["Past gifts", "Gifts made in the past five years can delay coverage."], ["A spouse at home", "Special rules protect them."], ["Legal advice", "Talk with an elder law attorney early."]] },
  ],
  sellParentsHome: [
    { title: "Assisted living runs about $7,550 a month", text: "That’s the 2025 Washington State median (CareScout survey). Prices vary widely." },
    { title: "Work out the numbers", points: [["Home value", "What the home is worth."], ["Net proceeds", "What’s left after the mortgage and selling costs."], ["Months of care", "How long that could pay for care."]] },
    { title: "Before you list it", points: [["Timing", "Decide whether to sell before or after the move."], ["Medicaid", "Ask how a sale affects coverage."], ["Taxes", "Ask about capital gains tax."]] },
  ],
  mortgage: [
    { title: "The law gives you time to act", text: "Most owner-occupied homes get at least 120 days’ notice before a foreclosure sale." },
    { title: "Do these first", points: [["Call a housing counselor", "Free: 1-877-894-HOME (4663)."], ["Answer the lender", "Don’t leave letters unopened."], ["Watch the dates", "Keep every notice."]] },
    { title: "Possible options", points: [["Catch up", "Ask for a repayment plan."], ["Change the loan", "Ask the lender about new terms."], ["Sell", "Do it before the foreclosure sale."]] },
  ],
  lotRent: [
    { title: "You own the home but rent the land", text: "Moving the home can cost tens of thousands of dollars, so most stay where they are." },
    { title: "The rules", points: [["Yearly limit", "Most communities can’t raise rent more than 5% in 12 months."], ["Exemptions", "Some apply, so check yours."], ["Notice", "It must be in writing, at least three months ahead."]] },
    { title: "If you plan to sell", points: [["Sale price", "Higher lot rent can lower what a buyer will pay."], ["After a sale", "Rent may go up once."], ["The buyer’s rent", "Ask the community what it will be."]] },
  ],
};

/* The last slide's button says where it goes. */
const GO: Record<string, string> = {
  helpingParent: "See the next steps",
  handlingEstate: "Explore the estate steps",
  planAhead: "Start planning",
  needProfessional: "Find a professional",
  inherited: "Explore your choices",
  moreCare: "Explore care options",
  payForCare: "Learn about Medicaid",
  sellParentsHome: "Plan the sale",
  mortgage: "See your options",
  lotRent: "Read the guide",
};

/* Keep hyphenated words and the hotline number on one line. */
const noBreak = (t: string) =>
  t.split(/(\S+-\S+)/).map((part, k) => (k % 2 ? <span key={k} className="fs-nb">{part}</span> : part));

export const OPEN_MS = 1700;
export const CLOSE_MS = 900;
export const EASE_OPEN = "cubic-bezier(.45,.02,.3,1)";

const CSS = `
.fs-stage { position: relative; min-height: var(--fs-h, 0px); }
.fs-stage > .fc-view { transition: opacity 1s ease; }
.fs-stage.fs-open > .fc-view { opacity: .28; pointer-events: none; }
/* The front photo itself enlarges (owner, Dec 31, 2026). The big frame starts at the small
   photo's exact size, place AND crop, then grows. Jan 1, 2027 (owner's iPhone recording: the
   growth shook): every moving part below is a transform with the same length and curve, because
   phones draw those together on the graphics chip. To trim the tall phone frame to the small
   photo's shape, the window (.fs-win) slides up by --cy while what is in it (.fs-in) slides
   down by the same amount; the picture (--i*) goes from the small photo's crop to the big one's. */
.fs-panel { position: absolute; z-index: 12; top: 0; left: 50%; width: min(940px, 100%, max(640px, calc((100vh - 255px) / .56))); box-sizing: border-box; border-radius: 18px; pointer-events: none;
  transform-origin: 50% 0; transform: translateX(-50%) translateY(var(--y, 0px)) scale(var(--k, .3)); opacity: 0; visibility: hidden; will-change: transform;
  transition: transform ${CLOSE_MS}ms ${EASE_OPEN}, opacity 250ms ease ${CLOSE_MS - 250}ms, visibility 0s ${CLOSE_MS}ms; }
.fs-open .fs-panel { transform: translateX(-50%) translateY(0px) scale(1); opacity: 1; visibility: visible; pointer-events: auto; transition: transform ${OPEN_MS}ms ${EASE_OPEN}, opacity 350ms ease; }
.fs-panel::before { content: ""; position: absolute; inset: 0; border-radius: 18px; box-shadow: 0 22px 50px -20px rgba(28,25,23,.5), 0 4px 14px -6px rgba(28,25,23,.25); opacity: 0; transition: opacity .2s ease; }
.fs-open .fs-panel::before { opacity: 1; transition: opacity .8s ease ${OPEN_MS - 200}ms; }
.fs-win { position: relative; overflow: hidden; border-radius: 18px; transform: translateY(calc(var(--cy, 0px) * -1)); transition: transform ${CLOSE_MS}ms ${EASE_OPEN}; will-change: transform; }
.fs-in { position: relative; display: flex; flex-direction: column; aspect-ratio: 1 / .56; box-sizing: border-box; border-radius: 18px; overflow: hidden; transform: translateY(var(--cy, 0px)); transition: transform ${CLOSE_MS}ms ${EASE_OPEN}; will-change: transform; }
.fs-open .fs-win, .fs-open .fs-in { transform: translateY(0px); transition-duration: ${OPEN_MS}ms; }
/* The photo fills the frame and is the link; the words sit over it and let clicks through. */
a.fs-photo { position: absolute; inset: 0; display: block; }
a.fs-photo img { position: absolute; left: 50%; top: 50%; width: var(--iw, 100%) !important; height: var(--ih, 100%) !important; max-width: none !important; margin: calc(var(--ih, 100%) / -2) 0 0 calc(var(--iw, 100%) / -2) !important; object-fit: cover; display: block; transform: translate(var(--ix, 0px), var(--iy, 0px)) scale(var(--is, 1)); transition: transform ${CLOSE_MS}ms ${EASE_OPEN} !important; will-change: transform; }
.fs-open a.fs-photo img { transform: translate(var(--ox, 0px), var(--oy, 0px)) scale(1); transition-duration: ${OPEN_MS}ms !important; }
a.fs-photo::after { content: ""; position: absolute; inset: 0; background: #ffffff; opacity: 0; transition: opacity .3s ease; }
.fs-open a.fs-photo::after { opacity: .8; transition: opacity 1.1s ease ${OPEN_MS - 100}ms; }
a.fs-photo:focus-visible { outline: 4px solid #8F1A2B; outline-offset: -4px; }
.fs-side { position: relative; z-index: 1; display: flex; flex: 1; flex-direction: column; padding: 34px 48px 28px; pointer-events: none; opacity: 0; transition: opacity .3s ease; }
.fs-open .fs-side { opacity: 1; transition: opacity 1.1s ease ${OPEN_MS + 250}ms; }
.fs-side a, .fs-side button { pointer-events: auto; }
/* The topic's name stays at the top of every slide (owner, Jan 1, 2027), in place of the
   pill under the strip, which steps aside while the show is open. */
.fs-panel p.fs-topic { align-self: flex-start; margin: 0 56px 0 0 !important; padding: 0 0 8px !important; border-bottom: 3px solid #8F1A2B; font-size: 24px !important; font-weight: 800 !important; line-height: 1.25 !important; letter-spacing: -0.01em !important; color: #8F1A2B !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-deck { display: grid; flex: 1; align-items: center; }
.fs-slide { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
.fs-slide.fs-on { opacity: 1; visibility: visible; transition: opacity 1s ease .45s, visibility 0s .45s; }
.fs-panel .fs-slide h3.fs-h { margin: 0 40px 18px 0 !important; font-size: 40px !important; font-weight: 900 !important; line-height: 1.15 !important; letter-spacing: -0.015em !important; color: #0a2f61 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; outline: none; text-align: left !important; }
.fs-panel .fs-slide p.fs-p { margin: 0 !important; max-width: 640px; text-wrap: balance !important; font-size: 25px !important; font-weight: 800 !important; line-height: 1.45 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.fs-panel ul.fs-ul li { position: relative; margin: 0 0 14px !important; padding: 0 0 0 28px !important; list-style: none !important; font-size: 24px !important; font-weight: 800 !important; line-height: 1.35 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul li::before { content: "" !important; position: absolute; left: 0; top: .36em; width: 9px; height: 15px; border-radius: 2px; background: #8F1A2B; }
.fs-panel .fs-slide span.fs-nb { white-space: nowrap !important; font: inherit !important; letter-spacing: inherit !important; color: inherit !important; }
.fs-foot { display: grid; justify-content: end; }
.fs-foot > * { grid-area: 1 / 1; min-width: 190px !important; min-height: 54px !important; box-sizing: border-box; }
.fs-panel button.fs-step { display: inline-flex !important; align-items: center; justify-content: center; gap: 9px; min-width: 124px; min-height: 50px; padding: 0 22px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; background: #ffffff !important; color: #0D3A76 !important; font-size: 18px !important; font-weight: 700 !important; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step { transition: opacity .6s ease, visibility 0s, background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step.fs-off { opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
/* Learn More starts as a quiet white pill and turns solid navy once the last slide's words
   are up (owner, Jan 1, 2027). The navy is a layer that fades in, since gradients cannot. */
.fs-panel a.fs-full { position: relative; isolation: isolate; box-sizing: border-box; display: flex !important; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; text-decoration: none !important; font-size: 19px !important; font-weight: 700 !important; color: #0D3A76 !important; background: #ffffff !important; transition: color .8s ease, box-shadow .8s ease; }
.fs-panel a.fs-full::before { content: "" !important; position: absolute; z-index: -1; inset: -2px; border-radius: 999px; background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%); opacity: 0; transition: opacity .8s ease; }
/* It takes Next's place only after Next has gone, so a quick second press cannot land on it. */
.fs-panel a.fs-full { opacity: 0; visibility: hidden; }
.fs-panel a.fs-full.fs-ready { opacity: 1; visibility: visible; color: #ffffff !important; box-shadow: 0 3px 0 #061f45, 0 8px 14px -6px rgba(6,31,69,.45); transition: opacity .6s ease .6s, visibility 0s .6s, color 1.6s ease 1.9s, box-shadow 1.6s ease 1.9s; }
.fs-panel a.fs-full.fs-ready::before { opacity: 1; transition: opacity 1.6s ease 1.9s; }
.fs-panel button.fs-x { position: absolute; z-index: 3; top: 14px; right: 14px; display: flex !important; align-items: center; justify-content: center; width: 48px; height: 48px; padding: 0 !important; border: 2px solid #0D3A76 !important; border-radius: 50%; background: #ffffff !important; color: #0D3A76 !important; cursor: pointer; opacity: 0; transition: opacity .3s ease, background-color .3s ease, color .3s ease; }
.fs-open .fs-panel button.fs-x { opacity: 1; transition: opacity 1.1s ease ${OPEN_MS + 250}ms, background-color .3s ease, color .3s ease; }
.fs-panel button.fs-x svg { width: 24px; height: 24px; }
@media (hover: hover) { .fs-panel button.fs-step:hover, .fs-panel button.fs-x:hover { background: #0D3A76 !important; color: #ffffff !important; } .fs-panel a.fs-full:hover { color: #ffffff !important; transition: color .3s ease; } .fs-panel a.fs-full:hover::before { opacity: 1; transition: opacity .3s ease; } }
.fs-panel button:focus-visible, .fs-panel a.fs-full:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
.fc-root .fc-ctl, .fc-root .fc-arrow { transition: opacity .6s ease; }
.fc-root .fc-capwrap { transition: opacity .35s ease; }
.fc-root.fc-soon .fc-capwrap { opacity: 0; }
.fc-root.fs-has .fc-capwrap { opacity: 0; visibility: hidden; pointer-events: none; }
.fc-root.fs-has .fc-under .fc-capwrap { max-height: 0 !important; min-height: 0 !important; margin-top: 0 !important; margin-bottom: 0 !important; padding: 0 !important; overflow: hidden; }
.fc-root.fs-has .fc-ctl, .fc-root.fs-has .fc-arrow { opacity: 0; pointer-events: none; visibility: hidden; }
@media (min-width: 700px) and (max-width: 940px) { .fs-side { padding: 24px 28px 20px; } .fs-panel .fs-slide h3.fs-h { font-size: 30px !important; margin-bottom: 12px !important; } .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 19px !important; } .fs-panel ul.fs-ul li { margin-bottom: 9px !important; } .fs-in { aspect-ratio: auto; min-height: 380px; } }
@media (max-width: 699px) {
  .fs-stage { order: 1; }
  .fc-root .fc-capwrap { max-height: 130px; }
  .fs-panel p.fs-topic { margin-right: 50px !important; font-size: 18px !important; letter-spacing: -0.02em !important; padding-bottom: 6px !important; }
  .fs-panel { width: 100%; }
  .fs-in { aspect-ratio: auto; min-height: 490px; }
  .fs-side { padding: 20px 18px 18px; }
  .fs-panel .fs-slide h3.fs-h { margin: 0 54px 14px 0 !important; font-size: 28px !important; }
  .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 20px !important; }
  .fs-foot { justify-content: stretch; }
}
/* Jan 1, 2027 (owner's sketch): the words sit on white at the left and the photo shows through
   at the right; serif headlines; a bold name and a plain line for each point; dots and Back. */
@font-face { font-family: "Lora RPP"; font-style: normal; font-weight: 600; font-display: swap; src: url("/fonts/lora-latin-600-normal.woff2") format("woff2"); }
@font-face { font-family: "Lora RPP"; font-style: normal; font-weight: 500; font-display: swap; src: url("/fonts/lora-latin-500-normal.woff2") format("woff2"); }
.fs-panel a.fs-photo::after { background: linear-gradient(90deg, rgba(255,255,255,.97) 0%, rgba(255,255,255,.94) 38%, rgba(255,255,255,.8) 52%, rgba(255,255,255,.4) 66%, rgba(255,255,255,.12) 82%, rgba(255,255,255,.08) 100%); }
.fs-open .fs-panel a.fs-photo::after { opacity: 1; }
.fs-panel p.fs-topic.fs-topic { position: relative; border: 0; padding: 0 !important; font-size: 22px !important; text-shadow: none !important; }
.fs-panel .fs-deck { align-items: start; padding: 28px 0 14px; }
main#main-content .fs-panel .fs-slide h3.fs-h.fs-h { max-width: 540px; margin: 0 0 20px !important; font-family: "Lora RPP", Georgia, "Times New Roman", serif !important; font-size: 40px !important; font-weight: 500 !important; line-height: 1.2 !important; letter-spacing: -0.005em !important; color: #0D3A76 !important; text-shadow: none !important; text-wrap: balance; }
.fs-panel .fs-slide p.fs-p.fs-p { max-width: 500px; font-size: 22px !important; font-weight: 500 !important; line-height: 1.5 !important; color: #1c1917 !important; text-shadow: none !important; text-wrap: pretty !important; }
.fs-panel .fs-slide ul.fs-ul li { max-width: 490px; margin: 0 0 14px !important; padding: 0 0 0 24px !important; line-height: 1.35 !important; text-shadow: none !important; }
.fs-panel .fs-slide ul.fs-ul li::before { top: .5em; width: 8px; height: 8px; border-radius: 50%; }
.fs-panel .fs-slide ul.fs-ul strong { display: block; font-size: 20px !important; font-weight: 700 !important; color: #0D3A76 !important; }
.fs-panel .fs-slide ul.fs-ul span.fs-d { display: block; font-size: 18.5px !important; font-weight: 500 !important; line-height: 1.4 !important; color: #1c1917 !important; }
.fs-panel .fs-foot { grid-template-columns: 1fr auto 1fr; align-items: center; justify-content: stretch; gap: 12px; }
.fs-panel .fs-foot > * { grid-area: auto; min-width: 0 !important; min-height: 0 !important; }
.fs-main { display: grid; justify-self: end; justify-items: end; align-items: center; }
.fs-main > * { grid-area: 1 / 1; }
.fs-panel .fs-main button.fs-step, .fs-panel .fs-main a.fs-full { gap: 12px; min-height: 52px; white-space: nowrap; }
.fs-panel .fs-main button.fs-step { min-width: 150px; }
.fs-panel .fs-foot svg { width: 20px; height: 20px; flex: none; }
.fs-dots { display: inline-flex; gap: 12px; }
i.fs-dot { display: block; width: 12px; height: 12px; box-sizing: border-box; border: 1.5px solid #57534e; border-radius: 50%; background: #ffffff; transition: background-color .5s ease, border-color .5s ease; }
i.fs-dot.fs-here { background: #8F1A2B; border-color: #8F1A2B; }
.fs-panel button.fs-back { justify-self: start; display: inline-flex !important; align-items: center; gap: 9px; min-height: 48px !important; padding: 0 12px 0 0 !important; border: 0 !important; background: none !important; color: #0D3A76 !important; font-size: 19px !important; font-weight: 600 !important; cursor: pointer; transition: opacity .6s ease, color .2s ease; }
.fs-panel button.fs-back.fs-off { opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
@media (hover: hover) { .fs-panel button.fs-back:hover { color: #8F1A2B !important; } }
@media (min-width: 700px) and (max-width: 940px) { .fs-panel .fs-in { width: 100%; aspect-ratio: auto; min-height: 480px; } .fs-panel .fs-foot { grid-template-columns: auto 1fr auto; } .fs-dots { justify-self: center; } .fs-panel .fs-slide ul.fs-ul li, .fs-panel .fs-slide p.fs-p.fs-p { max-width: 400px; } main#main-content .fs-panel .fs-slide h3.fs-h.fs-h { max-width: 400px; font-size: 32px !important; } .fs-panel .fs-deck { padding-top: 18px; } }
@media (min-width: 941px) and (max-height: 750px) {
  .fs-panel .fs-in { width: 100%; aspect-ratio: auto; min-height: 480px; }
  .fs-panel .fs-side { padding: 24px 40px 20px; }
  .fs-panel .fs-deck { padding-top: 18px; }
  main#main-content .fs-panel .fs-slide h3.fs-h.fs-h { font-size: 34px !important; margin-bottom: 14px !important; }
  .fs-panel .fs-slide ul.fs-ul li { margin-bottom: 9px !important; }
}
@media (max-width: 699px) {
  .fs-panel a.fs-photo::after { background: linear-gradient(180deg, rgba(255,255,255,.9) 0%, rgba(255,255,255,.9) 55%, rgba(255,255,255,.55) 100%); }
  .fs-panel p.fs-topic.fs-topic { font-size: 18px !important; }
  .fs-panel .fs-deck { padding-top: 22px; }
  main#main-content .fs-panel .fs-slide h3.fs-h.fs-h { margin: 0 0 14px !important; font-size: 28px !important; }
  .fs-panel .fs-slide p.fs-p.fs-p { font-size: 19px !important; font-weight: 600 !important; }
  .fs-panel .fs-slide ul.fs-ul li { margin-bottom: 11px !important; padding-left: 20px !important; }
  .fs-panel .fs-slide ul.fs-ul strong { font-size: 18.5px !important; }
  .fs-panel .fs-slide ul.fs-ul span.fs-d { font-size: 17px !important; font-weight: 600 !important; }
  .fs-panel .fs-foot { row-gap: 8px; }
  .fs-panel .fs-main { grid-column: 1 / -1; justify-self: stretch; justify-items: stretch; }
  .fs-panel .fs-in { min-height: 540px; }
}
/* Jan 1, 2027 (owner): the words never run over the darker part of the photo. From tablets up they
   keep to the left 47% of the slide, which stays white; the photo clears right after them. */
@media (min-width: 700px) {
  .fs-panel a.fs-photo::after { background: linear-gradient(90deg, rgba(255,255,255,.98) 0%, rgba(255,255,255,.96) 40%, rgba(255,255,255,.88) 47%, rgba(255,255,255,.5) 56%, rgba(255,255,255,.16) 68%, rgba(255,255,255,.06) 82%, rgba(255,255,255,.04) 100%); }
  .fs-panel .fs-deck { grid-template-columns: minmax(0, 46.5%); }
  main#main-content .fs-panel .fs-slide h3.fs-h.fs-h { max-width: none; font-size: 36px !important; margin-bottom: 16px !important; }
  .fs-panel .fs-slide p.fs-p.fs-p, .fs-panel .fs-slide ul.fs-ul li { max-width: none; }
  .fs-panel .fs-slide p.fs-p.fs-p { font-size: 21px !important; }
  .fs-panel .fs-slide ul.fs-ul li { margin-bottom: 11px !important; }
  .fs-panel .fs-slide ul.fs-ul span.fs-d { text-wrap: pretty; line-height: 1.35 !important; }
}
@media (min-width: 941px) and (max-height: 750px) { .fs-panel { width: min(900px, 100%); } main#main-content .fs-panel .fs-slide h3.fs-h.fs-h { font-size: 32px !important; margin-bottom: 12px !important; } }
@media (min-width: 700px) and (max-width: 940px) { main#main-content .fs-panel .fs-slide h3.fs-h.fs-h { font-size: 29px !important; margin-bottom: 12px !important; } .fs-panel .fs-slide p.fs-p.fs-p { font-size: 19px !important; } .fs-panel .fs-slide ul.fs-ul strong { font-size: 18.5px !important; } .fs-panel .fs-slide ul.fs-ul span.fs-d { font-size: 17px !important; } }
@media (prefers-reduced-motion: reduce) { .fs-stage > .fc-view, .fs-panel, .fs-panel::before, .fs-panel *, .fs-panel a.fs-photo img, .fs-panel a.fs-photo::after, .fs-panel a.fs-full::before { transition: none !important; } }
`;

interface Props {
  open: boolean;
  slides: Slide[];
  title: string;
  href: string;
  img?: string;
  srcSet?: string;
  alt: string;
  wide: [number, number]; // the wide slide's enlargement, and where it is trimmed across
  focus: [number, number]; // what to keep when the photo is trimmed: across and down, 0 to 1
  onClose: (e?: React.MouseEvent) => void;
  onGo: () => void;
  children: React.ReactNode; // the strip itself
}

export default function FilmSlides({ open, slides, title, href, img, srcSet, alt, focus, wide, onClose, onGo, children }: Props) {
  const [n, setN] = useState(0);
  const stage = useRef<HTMLDivElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
  const more = useRef<HTMLAnchorElement | null>(null);
  const [h, setH] = useState(0);
  const last = slides.length - 1;
  const go = GO[Object.keys(FILM_SLIDES).find((k) => FILM_SLIDES[k] === slides) ?? ""] ?? "Learn More";
  const [fx, fy] = focus;
  const [zoom, wx] = wide;

  /* Measure the middle frame's place inside the panel, and the panel's height. */
  useLayoutEffect(() => {
    const p = panel.current;
    const s = stage.current;
    if (!p || !s) return;
    const set = () => {
      const view = s.querySelector<HTMLElement>(".fc-view");
      const frame = s.querySelector<HTMLElement>(".fc-item.fc-on");
      if (view && frame) {
        const g = FLOAT_GROW;
        const w = frame.offsetWidth * g;
        const hh = frame.offsetHeight * g;
        const k = w / p.offsetWidth;
        const W = p.offsetWidth;
        const Ht = p.offsetHeight;
        const h0 = Math.min(Ht, hh / k); // the small photo's height, in the big frame's own units
        /* The whole picture's size at each end: just large enough to cover. */
        const pic = p.querySelector<HTMLImageElement>("a.fs-photo img");
        const ar = pic?.naturalWidth ? pic.naturalWidth / pic.naturalHeight : 1.5;
        const tall = W < 600; // phones: a tall frame, trimmed at the sides already
        const big = Math.max(tall ? W : W * zoom, Ht * ar);
        const small = Math.max(W, h0 * ar);
        const put = (n: string, v: string) => p.style.setProperty(n, v);
        put("--k", k.toFixed(5));
        put("--y", `${(frame.offsetTop - (frame.offsetHeight * (g - 1)) / 2).toFixed(2)}px`);
        put("--cy", `${(Ht - h0).toFixed(2)}px`);
        put("--iw", `${big.toFixed(2)}px`);
        put("--ih", `${(big / ar).toFixed(2)}px`);
        put("--is", (small / big).toFixed(5));
        /* Where the picture's middle sits at each end, so the trimming keeps the people in. */
        const mid = (win: number, size: number, f: number) => size / 2 - (size - win) * f;
        put("--ox", `${(mid(W, big, tall ? fx : wx) - W / 2).toFixed(2)}px`);
        put("--oy", `${(mid(Ht, big / ar, fy) - Ht / 2).toFixed(2)}px`);
        put("--ix", `${(mid(W, small, fx) - W / 2).toFixed(2)}px`);
        put("--iy", `${(mid(h0, small / ar, fy) - Ht / 2).toFixed(2)}px`);
      }
      setH(p.offsetHeight);
    };
    set();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(set);
    ro.observe(p);
    const pic = p.querySelector("a.fs-photo img");
    pic?.addEventListener("load", set);
    return () => { ro.disconnect(); pic?.removeEventListener("load", set); };
  }, [slides, fx, fy, zoom, wx]);

  useEffect(() => {
    if (!open) return;
    setN(0);
    /* Bring the whole overview into view, then put the reading position on it. */
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>(".fs-on .fs-h")?.focus({ preventScroll: true }), 700);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", key); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={stage} className={`fs-stage${open ? " fs-open" : " fs-shut"}`} style={{ "--fs-h": open ? `${h + 14}px` : "0px" } as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {children}
      {slides.length > 0 && (
        <div ref={panel} className="fs-panel" role="region" aria-label={`Overview: ${title}`} aria-hidden={open ? undefined : true} data-no-pulse>
          <div className="fs-win">
          <div className="fs-in">
            <Link to={href} className="fs-photo" onClick={onGo} tabIndex={-1} aria-hidden="true">
              {img ? <img src={img} srcSet={srcSet} sizes="(max-width: 699px) 170vw, 940px" alt={alt} decoding="async" /> : null}
            </Link>
            <div className="fs-side">
              <p className="fs-topic">{title}</p>
              <div className="fs-deck" aria-live="polite">
                {slides.map((s, k) => (
                  <div key={s.title} className={`fs-slide${k === n ? " fs-on" : ""}`} aria-hidden={k === n ? undefined : true}>
                    <h3 className="fs-h" tabIndex={-1}>{s.title}</h3>
                    {s.text ? <p className="fs-p">{noBreak(s.text)}</p> : null}
                    {s.points ? <ul className="fs-ul">{s.points.map(([a, b]) => <li key={a}><strong>{a}</strong><span className="fs-d">{noBreak(b)}</span></li>)}</ul> : null}
                  </div>
                ))}
              </div>
              <div className="fs-foot">
                <button type="button" className={`fs-back${n === 0 ? " fs-off" : ""}`} onClick={() => setN((v) => Math.max(0, v - 1))}><ArrowLeft aria-hidden="true" />Back</button>
                <span className="fs-dots" role="img" aria-label={`Slide ${n + 1} of ${slides.length}`}>{slides.map((s, k) => <i key={s.title} className={k === n ? "fs-dot fs-here" : "fs-dot"} />)}</span>
                {/* One main button: Next until the last slide, then the page's own button in its place. */}
                <span className="fs-main">
                  <button type="button" className={`fs-step${n >= last ? " fs-off" : ""}`} onClick={() => { if (n + 1 >= last) window.setTimeout(() => more.current?.focus({ preventScroll: true }), 750); setN((v) => Math.min(last, v + 1)); }}>Next<ArrowRight aria-hidden="true" /></button>
                  <Link ref={more} to={href} className={`fs-full${n >= last ? " fs-ready" : ""}`} onClick={onGo}>{go}<ArrowRight aria-hidden="true" /></Link>
                </span>
              </div>
            </div>
            <button type="button" className="fs-x" onClick={onClose} aria-label="Close the overview"><X aria-hidden="true" /></button>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
