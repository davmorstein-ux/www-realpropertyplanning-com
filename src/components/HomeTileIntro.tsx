/**
 * Homepage tile wave (Oct 21, 2026, David's idea, "Go"): when the four
 * "What brings you here today?" tiles first come into view, each gives the
 * same double pulse as a click, one at a time in order (brown, green, blue,
 * purple). The wave plays TWICE with a 2.5 s pause between (Oct 22, 2026,
 * David: once was easy to miss while reading the headline). Then still.
 *
 * Deliberately not a loop: endless motion distracts an older readership,
 * WCAG 2.2.2 asks for a way to stop motion longer than 5 seconds, and it
 * would blur what the pulse means elsewhere ("you clicked this"). Two passes
 * run ~10 s, so it also stops when the tile row scrolls out of view.
 *
 * - Skipped entirely under prefers-reduced-motion.
 * - Plays once per browser session (sessionStorage, wrapped in try/catch).
 * - Stops the moment the visitor clicks, taps or presses a key.
 * - Nov 20, 2026 (David): waits for the hero door to finish opening
 *   (DoorHero sets data-door="open" on .rpp-door-hero), then a short pause,
 *   so the two motions never overlap; and the wave is gentler (1.5%, see
 *   --rpp-intro-pulse-scale in index.css) than the click pulse (3%).
 * - Uses its own class (rpp-intro-pulse), not rpp-pulsing, so it never
 *   interferes with PulseNavigator or the click tracking that checks that class.
 * - Dec 16, 2026 (David): the same wave also runs on the four Popular guides
 *   line-icon cards (data-home-guide), starting only when that row scrolls into
 *   view; it has its own once-per-session key and does not wait for the hero.
 *   A third instance does the same for the two panel icons (data-home-panel).
 *   On the photo tiles and cards only the picture or icon pulses (index.css).
 */
import { useEffect } from "react";

const STAGGER_MS = 900; // one tile finishes before the next starts (matches --rpp-pulse-duration)
const START_DELAY_MS = 400;
const PASSES = 2;
const PAUSE_MS = 2500; // between passes

type Props = { selector?: string; storageKey?: string; afterHero?: boolean };

export default function HomeTileIntro({ selector = "[data-home-tile]", storageKey = "rpp-tile-wave-seen", afterHero = true }: Props = {}) {
  const KEY = storageKey;
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* storage blocked: play anyway */
    }
    const tiles = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (tiles.length === 0 || !("IntersectionObserver" in window)) return;

    const timers: number[] = [];
    const stopObservers: IntersectionObserver[] = [];
    let started = false;
    const stop = () => {
      timers.forEach((t) => window.clearTimeout(t));
      stopObservers.forEach((o) => o.disconnect());
      tiles.forEach((el) => el.classList.remove("rpp-intro-pulse"));
      window.removeEventListener("pointerdown", stop, true);
      window.removeEventListener("keydown", stop, true);
    };

    const play = () => {
      started = true;
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
      const passMs = tiles.length * STAGGER_MS;
      for (let pass = 0; pass < PASSES; pass++) {
        const base = START_DELAY_MS + pass * (passMs + PAUSE_MS);
        tiles.forEach((el, i) => {
          timers.push(
            window.setTimeout(() => {
              el.classList.add("rpp-intro-pulse");
              timers.push(window.setTimeout(() => el.classList.remove("rpp-intro-pulse"), STAGGER_MS + 50));
            }, base + i * STAGGER_MS),
          );
        });
      }
      const total = START_DELAY_MS + PASSES * passMs + (PASSES - 1) * PAUSE_MS;
      timers.push(window.setTimeout(stop, total + 200));
      // Stop if the row leaves the screen: never animate where nobody can see it.
      const seen = new Map<Element, boolean>();
      const away = new IntersectionObserver((entries) => {
        entries.forEach((e) => seen.set(e.target, e.isIntersecting));
        // Only when every watched tile is off screen (a 2x2 grid on phones
        // can have one row visible and the other not).
        if (seen.size === 2 && [...seen.values()].every((v) => !v)) stop();
      });
      away.observe(tiles[0]);
      away.observe(tiles[tiles.length - 1]);
      timers.push(window.setTimeout(() => away.disconnect(), total + 300));
      stopObservers.push(away);
    };

    /** Run fn once the homepage door has finished opening (or at once if
        there is no door, it is already open, or it never reports within 6 s). */
    const AFTER_DOOR_MS = 500;
    const afterDoor = (fn: () => void) => {
      const hero = document.querySelector<HTMLElement>(".rpp-door-hero");
      if (!afterHero || !hero || hero.dataset.door === "open") {
        fn();
        return;
      }
      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        mo.disconnect();
        timers.push(window.setTimeout(fn, AFTER_DOOR_MS));
      };
      const mo = new MutationObserver(() => {
        if (hero.dataset.door === "open") go();
      });
      mo.observe(hero, { attributes: true, attributeFilter: ["data-door"] });
      timers.push(window.setTimeout(go, 6000));
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (started) return;
        // Wait until the whole row (the last tile) is on screen, so the
        // visitor sees the wave from the start.
        if (entries.some((e) => e.target === tiles[tiles.length - 1] && e.intersectionRatio >= 0.6)) {
          io.disconnect();
          afterDoor(play);
        }
      },
      { threshold: [0.6] },
    );
    io.observe(tiles[tiles.length - 1]);
    window.addEventListener("pointerdown", stop, true);
    window.addEventListener("keydown", stop, true);

    return () => {
      io.disconnect();
      stop();
    };
  }, [KEY, selector, afterHero]);

  return null;
}
