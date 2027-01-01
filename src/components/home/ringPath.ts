/* The oval the ten topic photos stand on (owner, Jan 1, 2027: "the curve of the images should be
   continuous as if all images were connected, but they are spaces apart ... as if all laid on an
   ellipse"). Think of one upright strip wrapped round an oval: the photos are pieces of it, so
   their edges all lie on the same two curves. Distances are in ring units; CSS sets a unit's
   size (--u). The viewer stands in front (DIST from the nearest point) and looks from above
   (EYE), which lifts the far side into view. */
const A = 3; // half the oval's width
const B = 1.6; // half its depth
const DIST = 2.6;
const EYE = 0.56; // low enough that only the tops of the far photos show (owner: half the height)
export const WIDE = 1; // a photo's length along the strip
export const HIGH = 0.65; // its height
export const TOP = 0.17; // from the top of the picture area down to the front photo
const FRONT = 1.1; // along the strip from one front photo to the next
const BACK = 1.42; // and from one far photo to the next (farther off, so this looks the same)

/* Angle round the oval (0 = front) for a distance along it. */
const STEPS = 1440;
const run = [0];
for (let k = 1; k <= STEPS; k++) {
  const q = ((k - 0.5) / STEPS) * 2 * Math.PI;
  run.push(run[k - 1] + Math.hypot(A * Math.cos(q), B * Math.sin(q)) * ((2 * Math.PI) / STEPS));
}
const ROUND = run[STEPS];
const angle = (along: number) => {
  const s = ((along % ROUND) + ROUND) % ROUND;
  let lo = 0, hi = STEPS;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (run[m] <= s) lo = m; else hi = m; }
  return ((lo + (s - run[lo]) / (run[hi] - run[lo])) / STEPS) * 2 * Math.PI;
};
/* Where each place sits along the strip. The five in front and the five behind are evenly
   spaced; the turn at each end gets a little more room, so no photo rests folded round it. */
const stop = (j: number) => {
  const lap = Math.floor((j + 2) / 5), r = j - lap * 5; // r -2..2 within a row of five
  return lap * (ROUND / 2) + r * (lap % 2 ? BACK : FRONT);
};
export const along = (place: number) => {
  const j = Math.floor(place), t = place - j;
  const p = [stop(j - 1), stop(j), stop(j + 1), stop(j + 2)];
  const m0 = (p[2] - p[0]) / 2, m1 = (p[3] - p[1]) / 2, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p[1] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * p[2] + (t3 - t2) * m1;
};

export interface Spot { x: number; y: number; size: number; depth: number; front: boolean; turned: number }
/* A point of the strip on screen: x from the centre, y up from the front photo's middle. */
export const spot = (s: number): Spot => {
  const q = angle(s), c = Math.cos(q), n = Math.sin(q);
  const depth = B * (1 - c), size = DIST / (DIST + depth);
  return { x: A * n * size, y: EYE * (1 - size), size, depth, front: c > B / (DIST + B), turned: 1 - Math.abs(c / B) / Math.hypot(n / A, c / B) };
};
/* A resting photo's box on screen, for the click areas. */
export const box = (place: number) => {
  const mid = along(place);
  let l = 9, r = -9, t = -9, b = 9;
  for (let k = 0; k <= 12; k++) {
    const p = spot(mid + (k / 12 - 0.5) * WIDE);
    l = Math.min(l, p.x); r = Math.max(r, p.x); t = Math.max(t, p.y + (HIGH / 2) * p.size); b = Math.min(b, p.y - (HIGH / 2) * p.size);
  }
  return { l, r, t, b };
};
