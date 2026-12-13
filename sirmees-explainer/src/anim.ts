import {Easing, interpolate} from 'remotion';
import {FPS} from './timing';

export type Pt = [number, number];

export const easeOut = Easing.bezier(0.22, 1, 0.36, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

/** 0→1 progress between startS and startS+durS (seconds of *local* time). */
export const prog = (frame: number, startS: number, durS: number, easing = easeOut) =>
  interpolate(frame, [startS * FPS, (startS + durS) * FPS], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const sstep = (x: number) => {
  const c = clamp01(x);
  return c * c * (3 - 2 * c);
};

/**
 * Repeating rep curve (0→1→hold→0). t in seconds. Starts at t0, one rep per `period`.
 * `up` and `hold` are fractions of the period.
 */
export const rep = (t: number, t0: number, period: number, up = 0.4, hold = 0.2) => {
  if (t < t0) return 0;
  const u = ((t - t0) % period) / period;
  if (u < up) return sstep(u / up);
  if (u < up + hold) return 1;
  return 1 - sstep((u - up - hold) / (1 - up - hold));
};

/** Two-bone IK. Returns the elbow for shoulder a → hand b. sign flips the bend side. */
export const ik = (a: Pt, b: Pt, l1: number, l2: number, sign: 1 | -1 = 1): Pt => {
  let dx = b[0] - a[0];
  let dy = b[1] - a[1];
  let d = Math.hypot(dx, dy) || 0.001;
  const maxD = l1 + l2 - 0.5;
  if (d > maxD) {
    dx *= maxD / d;
    dy *= maxD / d;
    d = maxD;
  }
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const ux = dx / d;
  const uy = dy / d;
  return [a[0] + ux * x - uy * h * sign, a[1] + uy * x + ux * h * sign];
};

export const pulse = (frame: number, periodS: number, phase = 0) =>
  0.5 - 0.5 * Math.cos(2 * Math.PI * ((frame / FPS + phase) / periodS));

/** IK that picks the elbow candidate pointing most along `prefer` (e.g. outward & down). */
export const ikOut = (a: Pt, b: Pt, l1: number, l2: number, prefer: Pt): Pt => {
  const e1 = ik(a, b, l1, l2, 1);
  const e2 = ik(a, b, l1, l2, -1);
  const dot = (e: Pt) => (e[0] - a[0]) * prefer[0] + (e[1] - a[1]) * prefer[1];
  return dot(e1) >= dot(e2) ? e1 : e2;
};
