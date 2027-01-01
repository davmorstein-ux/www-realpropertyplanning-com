import { useEffect, useRef } from "react";
import { along, HIGH, spot, TOP, WIDE } from "@/components/home/ringPath";

/**
 * Draws the ring of topic photos on one canvas (Jan 1, 2027): a single curved strip with the
 * photos as pieces of it, which separate page elements cannot do without bending each photo on
 * its own. The canvas is a picture only; the topic list, the links over it and the live text
 * carry everything for keyboards and screen readers.
 */
export interface RingPhoto { key: string; img?: string; srcSet?: string; focus: [number, number] }
interface Props {
  photos: RingPhoto[];
  at: number; // the place in front, counted without wrapping
  ms: () => number; // how long a turn to a new place takes
  lit: number | null; // a photo to show at full strength (under the mouse)
  ring: boolean; // outline the front photo
}

const SLICES = 36;
const CORNER = 0.07;
/* The turn's pace, cubic-bezier(.42,0,.2,1): a gentle start and a soft stop. */
const pace = (x: number) => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let lo = 0, hi = 1, t = x;
  for (let k = 0; k < 24; k++) {
    const v = 3 * (1 - t) * (1 - t) * t * 0.42 + 3 * (1 - t) * t * t * 0.2 + t * t * t;
    if (v < x) lo = t; else hi = t;
    t = (lo + hi) / 2;
  }
  return 3 * (1 - t) * t * t + t * t * t;
};
const ramp = (v: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/* Full strength in front, softer at the sides, faint behind. */
const strength = (place: number) => { const d = Math.abs(place - 10 * Math.round(place / 10)); return 1 - 0.34 * ramp(d, 0, 1) - 0.3 * ramp(d, 2, 3); };

export default function TopicRing({ photos, at, ms, lit, ring }: Props) {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const want = useRef({ at, lit, ring });
  const kick = useRef<() => void>(() => {});
  const turn = useRef({ from: at, to: at, t0: 0, ms: 1 });

  useEffect(() => {
    const cv = canvas.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const pics: (HTMLImageElement | null)[] = photos.map(() => null);
    const sheets: (HTMLCanvasElement | null)[] = photos.map(() => null);
    const shown = photos.map(() => 0); // each photo fades in once loaded
    const bright = photos.map((_, k) => strength(k - want.current.at));
    let line = want.current.ring ? 1 : 0;
    let u = 0, w = 0, h = 0, dpr = 1, raf = 0, last = 0;

    /* A photo trimmed to its piece of the strip, keeping the people in (focus). */
    const sheet = (k: number) => {
      const p = pics[k];
      if (!p || !u) return;
      const c = document.createElement("canvas");
      c.width = Math.round(WIDE * u * dpr);
      c.height = Math.round(HIGH * u * dpr);
      const s = Math.max(c.width / p.naturalWidth, c.height / p.naturalHeight);
      const sw = c.width / s, sh = c.height / s;
      const x = c.getContext("2d");
      if (!x) return;
      x.imageSmoothingQuality = "high";
      x.drawImage(p, (p.naturalWidth - sw) * photos[k].focus[0], (p.naturalHeight - sh) * photos[k].focus[1], sw, sh, 0, 0, c.width, c.height);
      sheets[k] = c;
    };

    const where = (now: number) => { const t = turn.current; return t.from + (t.to - t.from) * pace((now - t.t0) / t.ms); };

    const draw = (now: number) => {
      raf = 0;
      const dt = Math.min(64, last ? now - last : 16);
      last = now;
      const pos = where(now);
      let busy = now - turn.current.t0 < turn.current.ms;
      const toward = (v: number, to: number, time: number) => { const n = calm ? to : v + Math.max(-dt / time, Math.min(dt / time, to - v)); if (n !== to) busy = true; return n; };
      line = toward(line, want.current.ring && !busy ? 1 : 0, 350);
      if (!busy && want.current.ring && line < 1) busy = true;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      const cx = w / 2, cy = (TOP + HIGH / 2) * u;
      const px = (x: number) => (cx + x * u) * dpr;
      const py = (y: number) => (cy - y * u) * dpr;

      interface Part { k: number; a: number; b: number; depth: number; front: boolean }
      const parts: Part[] = [];
      photos.forEach((_, k) => {
        const mid = along(k - pos) - WIDE / 2;
        /* A photo passing an end of the oval is part front, part back: draw the two apart. */
        let a = 0, f = spot(mid).front;
        for (let n = 1; n <= SLICES; n++) {
          const nf = spot(mid + (n / SLICES) * WIDE).front;
          if (nf !== f || n === SLICES) {
            parts.push({ k, a, b: n / SLICES, depth: spot(mid + ((a + n / SLICES) / 2) * WIDE).depth, front: f });
            a = n / SLICES; f = nf;
          }
        }
        const goal = k === want.current.lit ? 1 : strength(k - pos);
        bright[k] = now - turn.current.t0 < turn.current.ms ? goal : toward(bright[k], goal, 450);
        if (sheets[k]) shown[k] = toward(shown[k], 1, 500);
      });
      parts.sort((p, q) => q.depth - p.depth);

      for (const { k, a, b, depth, front } of parts) {
        const pic = sheets[k];
        if (b - a < 0.004) continue;
        const mid = along(k - pos) - WIDE / 2;
        /* The outline: along the top curve and back along the bottom one, corners rounded. */
        const ts = [a, b];
        for (let n = 0; n <= SLICES; n++) ts.push(n / SLICES);
        for (let n = 1; n < 8; n++) { const c = (CORNER / WIDE) * (1 - Math.cos((n / 8) * (Math.PI / 2))); ts.push(c, 1 - c); }
        const line1 = ts.filter((t) => t >= a && t <= b).sort((p, q) => p - q).map((t) => {
          const p = spot(mid + t * WIDE);
          const e = Math.min(t, 1 - t) * WIDE;
          const cut = e < CORNER ? CORNER - Math.sqrt(Math.max(0, CORNER * CORNER - (CORNER - e) * (CORNER - e))) : 0;
          const hh = (HIGH / 2 - cut) * p.size;
          return [px(p.x), py(p.y + hh), py(p.y - hh)];
        });
        const outline = () => {
          g.beginPath();
          line1.forEach((q, n) => (n ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])));
          for (let n = line1.length - 1; n >= 0; n--) g.lineTo(line1[n][0], line1[n][2]);
          g.closePath();
        };
        const x0 = line1[0][0], x1 = line1[line1.length - 1][0];
        const m = spot(mid + ((a + b) / 2) * WIDE);
        /* A soft shadow on the ground under it. */
        if (Math.abs(x1 - x0) > 6) {
          const r = Math.abs(x1 - x0) * 0.56, sy = py(m.y - (HIGH / 2 + 0.03) * m.size);
          g.save();
          g.translate((x0 + x1) / 2, sy);
          g.scale(1, (0.1 * u * dpr * m.size) / r);
          const sh = g.createRadialGradient(0, 0, 0, 0, 0, r);
          const dark = (front && depth < 1.1 ? 0.3 : 0.12) * (pic ? shown[k] : 0.5);
          sh.addColorStop(0, `rgba(28,25,23,${dark})`); sh.addColorStop(0.55, `rgba(28,25,23,${dark * 0.55})`); sh.addColorStop(1, "rgba(28,25,23,0)");
          g.fillStyle = sh;
          g.fillRect(-r, -r, 2 * r, 2 * r);
          g.restore();
        }
        g.save();
        outline();
        g.clip();
        g.fillStyle = "#eeebe5";
        g.fillRect(0, 0, cv.width, cv.height);
        if (pic && shown[k] > 0) {
          g.globalAlpha = shown[k];
          const count = Math.max(1, Math.round((b - a) * SLICES));
          for (let n = 0; n < count; n++) {
            const t0 = a + ((b - a) * n) / count, t1 = a + ((b - a) * (n + 1)) / count;
            const p = spot(mid + t0 * WIDE), q = spot(mid + t1 * WIDE);
            const sx = t0 * pic.width, sw = (t1 - t0) * pic.width;
            const ax = (px(q.x) - px(p.x)) / sw;
            if (Math.abs(ax) < 0.002) continue;
            const size = (p.size + q.size) / 2;
            const top = py(p.y + (HIGH / 2) * p.size), top1 = py(q.y + (HIGH / 2) * q.size);
            const extra = Math.min(pic.width - sx - sw, 1.2 / Math.abs(ax)); // overlap, so no seam shows
            g.setTransform(ax, (top1 - top) / sw, 0, (HIGH * u * dpr * size) / pic.height, px(p.x), top - 0.5);
            g.drawImage(pic, sx, 0, sw + extra, pic.height, 0, 0, sw + extra, pic.height + 1);
          }
          g.setTransform(1, 0, 0, 1, 0, 0);
          g.globalAlpha = 1;
        }
        /* Softer away from the front, and a little shade where the strip turns away. */
        g.fillStyle = `rgba(251,250,247,${1 - bright[k]})`;
        g.fillRect(0, 0, cv.width, cv.height);
        const shade = g.createLinearGradient(x0, 0, x1 === x0 ? x0 + 1 : x1, 0);
        for (let n = 0; n <= 4; n++) shade.addColorStop(n / 4, `rgba(28,25,23,${(0.2 * spot(mid + (a + ((b - a) * n) / 4) * WIDE).turned).toFixed(3)})`);
        g.fillStyle = shade;
        g.fillRect(0, 0, cv.width, cv.height);
        g.restore();
        if (line > 0 && front && Math.abs(k - pos - 10 * Math.round((k - pos) / 10)) < 0.01) {
          outline();
          g.globalAlpha = line;
          g.lineWidth = 2.5 * dpr; g.strokeStyle = "#0D3A76"; g.lineJoin = "round";
          g.stroke();
          g.globalAlpha = 1;
        }
      }
      if (busy) raf = requestAnimationFrame(draw); else last = 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(draw); };
    kick.current = go;

    const size = () => {
      const r = cv.getBoundingClientRect();
      const unit = parseFloat(getComputedStyle(cv).getPropertyValue("width")) ? cv.clientWidth : r.width;
      const front = cv.parentElement?.querySelector<HTMLElement>(".fc-item");
      if (!unit || !front) return;
      w = cv.clientWidth; h = cv.clientHeight; u = front.offsetWidth / WIDE;
      dpr = Math.min(2.5, Math.max(1, window.devicePixelRatio || 1));
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      photos.forEach((_, k) => sheet(k));
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      draw(performance.now());
    };
    const ro = "ResizeObserver" in window ? new ResizeObserver(size) : null;
    ro?.observe(cv);
    size();

    /* The photos load as the ring comes near the screen. */
    let gone = false;
    const load = () => photos.forEach((p, k) => {
      if (!p.img) return;
      const im = new Image();
      im.decoding = "async";
      im.onload = () => { if (gone) return; pics[k] = im; sheet(k); go(); };
      /* The smallest copy that is sharp enough, chosen here because a canvas measures pictures
         picked through srcset differently from one browser to the next. */
      const need = WIDE * u * dpr * 1.1;
      const copies = (p.srcSet ?? "").split(",").map((c) => c.trim().split(/\s+/)).filter((c) => c.length === 2).map(([src, wide]) => ({ src, wide: parseInt(wide, 10) })).sort((m, n) => m.wide - n.wide);
      im.src = (copies.find((c) => c.wide >= need) ?? copies[copies.length - 1])?.src ?? p.img;
    });
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io?.disconnect(); load(); } }, { rootMargin: "700px" }) : null;
    if (io) io.observe(cv); else load();
    return () => { gone = true; if (raf) cancelAnimationFrame(raf); ro?.disconnect(); io?.disconnect(); };
  }, [photos]);

  useEffect(() => {
    want.current = { at, lit, ring };
    const t = turn.current;
    if (t.to !== at) {
      const now = performance.now();
      const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      turn.current = { from: t.from + (t.to - t.from) * pace((now - t.t0) / t.ms), to: at, t0: now, ms: calm ? 1 : ms() };
    }
    kick.current();
  }, [at, lit, ring, ms]);

  return <canvas ref={canvas} className="fc-canvas" aria-hidden="true" />;
}
