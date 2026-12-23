import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

/**
 * AFH Club newsletter band on the AFH Club home page (Dec 23, 2026, owner: "create
 * an AFH Club CTA where this tile is… make it look like something exciting").
 * Sits just above the "Get the Real Plan app" note.
 *
 * Left: the offer and a gold button to /afh-club/newsletter (the signup form lives
 * there). Right: a small inbox picture whose three messages slide in one after
 * another the first time the band scrolls into view. The subject lines are the
 * kinds of email subscribers get, not real messages, so they name no homes,
 * cities or prices. With reduced motion, or without IntersectionObserver, the
 * finished picture shows and nothing moves.
 *
 * Class prefix "afhnb-" keeps clear of the index.css substring traps
 * (card, tile, section, btn, cta). Dark band: rpp-dark-surface.
 */

const DARK = "#192A19";
const GREEN = "#0a5648";
const CREAM = "#F3F0EA";
const GOLD = "#E3A35B";
const FONT = "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif";

const MESSAGES = [
  { tag: "New listing", subject: "An adult family home just listed in your area" },
  { tag: "Market report", subject: "The monthly AFH Market Report: what sold, and for how much" },
  { tag: "Rule change", subject: "DSHS and Medicaid rate changes, and what they mean for owners" },
];

const CSS = `
.afhnb { background: radial-gradient(120% 140% at 0% 0%, ${GREEN} 0%, ${DARK} 62%); color: ${CREAM}; font-family: ${FONT}; padding: 44px 20px; overflow: hidden; }
.afhnb .afhnb-in { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 44px; align-items: center; }
@media (max-width: 860px) { .afhnb { padding: 34px 18px; } .afhnb .afhnb-in { grid-template-columns: 1fr; gap: 28px; } }
.afhnb p.afhnb-eyebrow { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 12px !important; padding: 5px 12px; border-radius: 999px; background: rgba(227,163,91,.16); font-size: 13px !important; font-weight: 700 !important; letter-spacing: .14em; text-transform: uppercase; line-height: 1.3 !important; color: ${GOLD} !important; }
.afhnb p.afhnb-eyebrow svg { width: 16px; height: 16px; }
.afhnb h2.afhnb-h { margin: 0 0 12px !important; font-size: clamp(28px, 3.6vw, 40px) !important; line-height: 1.15 !important; font-weight: 700 !important; letter-spacing: -.01em; color: ${CREAM} !important; }
.afhnb h2.afhnb-h em { font-style: normal; color: ${GOLD}; }
.afhnb p.afhnb-p { margin: 0 0 22px !important; max-width: 540px; font-size: 18px !important; line-height: 1.55 !important; color: #e3efeb !important; }
.afhnb a.afhnb-go { display: inline-flex; align-items: center; gap: 10px; min-height: 56px; padding: 0 26px; border-radius: 999px; background: ${GOLD}; color: ${DARK} !important; font-size: 19px !important; font-weight: 800 !important; text-decoration: none !important; box-shadow: 0 10px 24px -10px rgba(227,163,91,.9); transition: transform .18s ease, box-shadow .18s ease, background .18s ease; }
.afhnb a.afhnb-go svg.afhnb-arrow { width: 22px; height: 22px; transition: transform .18s ease; }
@media (hover: hover) { .afhnb a.afhnb-go:hover { transform: translateY(-2px); background: #ecb571; box-shadow: 0 14px 28px -10px rgba(227,163,91,1); } .afhnb a.afhnb-go:hover svg.afhnb-arrow { transform: translateX(3px); } }
.afhnb a.afhnb-go:focus-visible { outline: 3px solid ${CREAM}; outline-offset: 3px; }
.afhnb p.afhnb-note { margin: 12px 0 0 !important; font-size: 15px !important; line-height: 1.4 !important; color: #c9d8d2 !important; }

/* The inbox picture */
.afhnb .afhnb-inbox { position: relative; background: ${CREAM}; border-radius: 18px; padding: 16px; box-shadow: 0 24px 50px -20px rgba(0,0,0,.6); }
.afhnb .afhnb-bar { display: flex; align-items: center; gap: 8px; padding: 2px 4px 12px; border-bottom: 1px solid #e2ddd3; margin-bottom: 10px; font-size: 15px; font-weight: 700; color: ${DARK} !important; }
.afhnb .afhnb-bar svg { width: 18px; height: 18px; color: ${GREEN}; }
.afhnb .afhnb-count { margin-left: auto; min-width: 26px; height: 26px; padding: 0 8px; border-radius: 999px; background: #8F1A2B; color: #fff !important; font-size: 14px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; }
.afhnb .afhnb-msg { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 12px; align-items: center; padding: 12px; border-radius: 12px; background: #fff; box-shadow: 0 1px 0 #e7e2d8; }
.afhnb .afhnb-msg + .afhnb-msg { margin-top: 10px; }
.afhnb .afhnb-av { width: 40px; height: 40px; border-radius: 50%; background: ${GREEN}; color: ${CREAM}; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 800; letter-spacing: .02em; color: ${CREAM} !important; }
.afhnb .afhnb-from { display: flex; align-items: center; gap: 8px; margin-bottom: 2px; font-size: 14px; font-weight: 700; color: ${DARK} !important; }
.afhnb .afhnb-tag { padding: 2px 8px; border-radius: 999px; background: rgba(10,86,72,.1); color: ${GREEN}; font-size: 12px; font-weight: 700; letter-spacing: .02em; color: ${GREEN} !important; }
.afhnb .afhnb-sub { font-size: 15.5px; line-height: 1.35; color: #1c1917 !important; }
/* Arrival animation: armed hides the messages, go brings them in one by one. */
.afhnb .afhnb-armed .afhnb-msg { opacity: 0; transform: translateY(14px) scale(.98); }
.afhnb .afhnb-armed .afhnb-count { opacity: 0; transform: scale(.4); }
.afhnb .afhnb-go-anim .afhnb-msg { opacity: 1; transform: none; transition: opacity .45s ease, transform .55s cubic-bezier(.2,.9,.3,1.2); }
.afhnb .afhnb-go-anim .afhnb-m0 { transition-delay: .15s; }
.afhnb .afhnb-go-anim .afhnb-m1 { transition-delay: .75s; }
.afhnb .afhnb-go-anim .afhnb-m2 { transition-delay: 1.35s; }
.afhnb .afhnb-go-anim .afhnb-count { opacity: 1; transform: none; transition: opacity .3s ease 1.8s, transform .45s cubic-bezier(.2,.9,.3,1.6) 1.8s; }
@media (prefers-reduced-motion: reduce) { .afhnb .afhnb-msg, .afhnb .afhnb-count { opacity: 1 !important; transform: none !important; transition: none !important; } }
`;

const Arrow = () => (
  <svg className="afhnb-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function AFHNewsletterBand() {
  const ref = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState("");
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    setAnim(" afhnb-armed");
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => setAnim(" afhnb-armed afhnb-go-anim")); });
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="afhnb rpp-dark-surface" aria-labelledby="afhnb-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="afhnb-in">
        <div>
          <p className="afhnb-eyebrow"><Mail aria-hidden="true" /> AFH Club Newsletter · Free</p>
          <h2 className="afhnb-h" id="afhnb-title">Be first to know when an <em>adult family home</em> hits the market.</h2>
          <p className="afhnb-p">New listings, the monthly AFH Market Report, and the DSHS and Medicaid rate changes that affect what a home is worth, straight to your inbox.</p>
          <Link to="/afh-club/newsletter" className="afhnb-go">Get the newsletter <Arrow /></Link>
          <p className="afhnb-note">Free. Only when there's something worth knowing. Unsubscribe any time.</p>
        </div>
        <div ref={ref} className={`afhnb-inbox${anim}`} aria-hidden="true">
          <div className="afhnb-bar"><Mail /> Inbox <span className="afhnb-count">3</span></div>
          {MESSAGES.map((m, n) => (
            <div key={m.tag} className={`afhnb-msg afhnb-m${n}`}>
              <span className="afhnb-av">AFH</span>
              <div>
                <div className="afhnb-from">AFH Club <span className="afhnb-tag">{m.tag}</span></div>
                <div className="afhnb-sub">{m.subject}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
