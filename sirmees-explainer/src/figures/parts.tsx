import React from 'react';
import {C} from '../brand';
import {Pt} from '../anim';

export const pts = (...p: Pt[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');

/** A flat-vector limb: one fat round-capped polyline. */
export const Limb: React.FC<{p: Pt[]; w: number; color: string; op?: number}> = ({p, w, color, op = 1}) => (
  <polyline points={pts(...p)} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={op} />
);

/** Radial gradients used by Glow. Included once per <svg> by <Card>. */
export const GlowDefs: React.FC = () => (
  <defs>
    <radialGradient id="glowGrad">
      <stop offset="0%" stopColor={C.glow} stopOpacity="0.95" />
      <stop offset="45%" stopColor={C.glow} stopOpacity="0.45" />
      <stop offset="100%" stopColor={C.glow} stopOpacity="0" />
    </radialGradient>
    <radialGradient id="calmGrad">
      <stop offset="0%" stopColor="#3CC3A8" stopOpacity="0.85" />
      <stop offset="45%" stopColor="#3CC3A8" stopOpacity="0.4" />
      <stop offset="100%" stopColor="#3CC3A8" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** Soft glow on the working joint / muscle. `a` is intensity 0..1. */
export const Glow: React.FC<{cx: number; cy: number; rx: number; ry?: number; rot?: number; a?: number; calm?: boolean}> = ({
  cx, cy, rx, ry, rot = 0, a = 1, calm,
}) => (
  <ellipse
    cx={cx} cy={cy} rx={rx} ry={ry ?? rx} transform={`rotate(${rot} ${cx} ${cy})`}
    fill={calm ? 'url(#calmGrad)' : 'url(#glowGrad)'} opacity={Math.max(0, Math.min(1, a))}
  />
);

/** Expanding ring (t = 0..1) for colour pulses. */
export const PulseRing: React.FC<{cx: number; cy: number; r: number; t: number; color?: string; w?: number}> = ({
  cx, cy, r, t, color = C.glow, w = 4,
}) => <circle cx={cx} cy={cy} r={r * (0.55 + 0.9 * t)} fill="none" stroke={color} strokeWidth={w} opacity={(1 - t) * 0.8} />;

export const Arrow: React.FC<{from: Pt; to: Pt; color?: string; w?: number; head?: number; op?: number; dash?: string}> = ({
  from, to, color = C.accent, w = 8, head = 22, op = 1, dash,
}) => {
  const ang = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const bx = to[0] - Math.cos(ang) * head * 0.6;
  const by = to[1] - Math.sin(ang) * head * 0.6;
  const a1 = ang + Math.PI * 0.82;
  const a2 = ang - Math.PI * 0.82;
  return (
    <g opacity={op}>
      <line x1={from[0]} y1={from[1]} x2={bx} y2={by} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <polygon
        points={pts(to, [to[0] + Math.cos(a1) * head, to[1] + Math.sin(a1) * head], [to[0] + Math.cos(a2) * head, to[1] + Math.sin(a2) * head])}
        fill={color} stroke={color} strokeWidth={2} strokeLinejoin="round"
      />
    </g>
  );
};

/** Resistance band between two hands. slack 0..1 (1 = very slack). */
export const Band: React.FC<{a: Pt; b: Pt; slack: number; w?: number}> = ({a, b, slack, w = 9}) => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2 + slack * 62;
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} Q ${mx} ${my + slack * 20} ${b[0]} ${b[1]}`} fill="none" stroke={C.band} strokeWidth={w - slack * 2} strokeLinecap="round" />
    </g>
  );
};

/** Side-view head, facing right. tilt > 0 tips the face down. */
export const SideHead: React.FC<{cx: number; cy: number; r?: number; tilt?: number; wince?: boolean; ghost?: boolean}> = ({
  cx, cy, r = 40, tilt = 0, wince = false, ghost = false,
}) => {
  if (ghost) {
    return (
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.inkSoft} strokeWidth={3} strokeDasharray="8 8" opacity={0.55} transform={`rotate(${tilt} ${cx} ${cy})`} />
    );
  }
  const a1 = (-58 * Math.PI) / 180;
  const a2 = (112 * Math.PI) / 180;
  const p1: Pt = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
  const p2: Pt = [cx + r * Math.cos(a2), cy + r * Math.sin(a2)];
  return (
    <g transform={`rotate(${tilt} ${cx} ${cy})`}>
      <circle cx={cx} cy={cy} r={r} fill={C.skin} />
      <path d={`M ${p1[0]} ${p1[1]} A ${r} ${r} 0 1 0 ${p2[0]} ${p2[1]} Q ${cx + 4} ${cy - 2} ${p1[0]} ${p1[1]} Z`} fill={C.hair} />
      <ellipse cx={cx - 5} cy={cy + 6} rx={7} ry={11} fill={C.skinShade} />
      <path d={`M ${cx + r - 3} ${cy - 3} q 12 9 1 17 z`} fill={C.skin} />
      {wince ? (
        <path d={`M ${cx + 12} ${cy - 3} q 7 -7 14 0`} fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
      ) : (
        <circle cx={cx + 20} cy={cy - 3} r={3.6} fill={C.ink} />
      )}
      <path d={`M ${cx + 12} ${cy + 20} q ${wince ? 6 : 8} ${wince ? -3 : 4} ${wince ? 13 : 14} ${wince ? 1 : -1}`} fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

/** Front-view head. Rotates about (cx, pivotY). */
export const FrontHead: React.FC<{cx: number; cy: number; r?: number; tilt?: number; pivotY?: number; rear?: boolean; eyesClosed?: boolean}> = ({
  cx, cy, r = 44, tilt = 0, pivotY, rear = false, eyesClosed = false,
}) => {
  const py = pivotY ?? cy + r * 0.8;
  return (
    <g transform={`rotate(${tilt} ${cx} ${py})`}>
      <circle cx={cx - r * 0.97} cy={cy + 6} r={9} fill={C.skinShade} />
      <circle cx={cx + r * 0.97} cy={cy + 6} r={9} fill={C.skinShade} />
      <ellipse cx={cx} cy={cy} rx={r * 0.93} ry={r * 1.05} fill={C.skin} />
      {rear ? (
        <ellipse cx={cx} cy={cy - 2} rx={r * 0.98} ry={r * 1.08} fill={C.hair} />
      ) : (
        <>
          <path
            d={`M ${cx - r * 0.96} ${cy - 2} Q ${cx - r * 1.08} ${cy - r * 1.3} ${cx} ${cy - r * 1.14} Q ${cx + r * 1.08} ${cy - r * 1.3} ${cx + r * 0.96} ${cy - 2} Q ${cx + r * 0.7} ${cy - r * 0.62} ${cx} ${cy - r * 0.66} Q ${cx - r * 0.7} ${cy - r * 0.62} ${cx - r * 0.96} ${cy - 2} Z`}
            fill={C.hair}
          />
          {eyesClosed ? (
            <>
              <path d={`M ${cx - 24} ${cy + 3} q 8 6 16 0`} fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
              <path d={`M ${cx + 8} ${cy + 3} q 8 6 16 0`} fill="none" stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx={cx - 16} cy={cy + 4} r={3.8} fill={C.ink} />
              <circle cx={cx + 16} cy={cy + 4} r={3.8} fill={C.ink} />
            </>
          )}
          <path d={`M ${cx - 11} ${cy + 26} q 11 8 22 0`} fill="none" stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

/** Small down-chevron cue (shoulders heavy / ribs down). */
export const Chevron: React.FC<{x: number; y: number; s?: number; color?: string; op?: number}> = ({x, y, s = 1, color = C.primary, op = 1}) => (
  <polyline points={`${x - 12 * s},${y - 6 * s} ${x},${y + 8 * s} ${x + 12 * s},${y - 6 * s}`} fill="none" stroke={color} strokeWidth={6 * s} strokeLinecap="round" strokeLinejoin="round" opacity={op} />
);
