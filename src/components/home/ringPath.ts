/* Where the ten topic photos stand, and how they travel (owner, Jan 1, 2027: "the 10 images need
   to be evenly spread out"). On a true circle the side photos bunch up behind one another, so
   each place has its own set position: five in front with equal gaps, five behind at an equal
   pitch. Everything is in photo-place widths (--fw). Places run from the front (0) round to the
   back (5); the left side mirrors the right. */
export const PERSP = 4.2; // the viewer's distance
export const EYE = 0.8; // how far above the photos the viewer looks from; lifts the far row into view
export const PHOTO = 0.92; // a photo's width within its place
export const TALL = 0.6; // its height, as a share of its width
/* The photo's outline: a rectangle bent slightly around the ring, so its top and bottom edges
   bow toward the viewer (owner, Jan 1, 2027). On a 1000 by 600 sheet, the same shape as TALL. */
export const BENT = "M46 4Q500 68 954 4Q1000 0 1000 46V520Q1000 562 954 568Q500 632 46 568Q0 562 0 520V46Q0 0 46 4Z";
const ACROSS = [0, 0.864, 1.447, 1.11, 0.552, 0]; // middle of the photo on screen, from the centre
const SIZE = [1, 0.87, 0.8, 0.58, 0.57, 0.56]; // how large distance draws it
const TURN = [0, 29.5, 32.25, 120.5, 142.25, 180]; // which way it faces; past 90 its back shows
const GROW = [1.08, 0.94, 0.94, 0.94, 0.94, 0.94];

/* A place by whole number, any distance round the loop. TURN keeps counting, so a photo that
   goes past the back never spins the wrong way. */
const at = (j: number) => {
  const lap = Math.round(j / 10);
  const w = j - 10 * lap;
  const a = Math.abs(w), s = Math.sign(w);
  return [s * ACROSS[a], SIZE[a], s * TURN[a] + 360 * lap, GROW[a]];
};
const soft = (a: number, b: number) => (a * b > 0 ? (2 * a * b) / (a + b) : 0); // no overshoot

export interface Pose { x: number; z: number; turn: number; grow: number; size: number; across: number }
export const pose = (u: number): Pose => {
  const j = Math.floor(u), t = u - j;
  const [p, q, r, s] = [at(j - 1), at(j), at(j + 1), at(j + 2)];
  const v = q.map((_, c) => {
    const d0 = q[c] - p[c], d1 = r[c] - q[c], d2 = s[c] - r[c];
    const m0 = c === 0 ? (d0 + d1) / 2 : soft(d0, d1);
    const m1 = c === 0 ? (d1 + d2) / 2 : soft(d1, d2);
    const t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * q[c] + (t3 - 2 * t2 + t) * m0 + (3 * t2 - 2 * t3) * r[c] + (t3 - t2) * m1;
  });
  const [across, size, turn, grow] = v;
  return { across, size, turn, grow, x: across / size, z: PERSP - PERSP / size };
};
export const poseCss = (u: number) => {
  const p = pose(u);
  return `translate3d(calc(var(--fw) * ${p.x.toFixed(4)}), 0px, calc(var(--fw) * ${p.z.toFixed(4)})) rotateY(${p.turn.toFixed(2)}deg) scale(${p.grow.toFixed(4)})`;
};
/* The path from one place to another, as evenly timed steps. */
export const path = (from: number, to: number): Keyframe[] => {
  const n = Math.max(2, Math.ceil(Math.abs(to - from) * 14));
  return Array.from({ length: n + 1 }, (_, k) => ({ transform: poseCss(from + ((to - from) * k) / n) }));
};
/* A resting photo's outline on screen, for the click areas. */
export const edges = (d: number) => {
  const p = pose(d), f = (p.turn * Math.PI) / 180, h = (PHOTO / 2) * p.grow;
  const on = (q: number) => ((p.x + q * Math.cos(f)) * PERSP) / (PERSP - (p.z - q * Math.sin(f)));
  const a = on(-h), b = on(h);
  return { l: Math.min(a, b), w: Math.abs(b - a), up: EYE * (1 - p.size), h: PHOTO * TALL * p.grow * p.size };
};
