import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BRAND} from './brand';
import {FPS, LAYOUT, sec} from './timing';
import {easeInOut, easeOut, lerp, prog, pulse, Pt} from './anim';
import {BrandTag} from './components/BrandTag';
import {Audit} from './components/Audit';
import {LogoMark} from './components/Logo';

const R = BRAND.reel;
export const REEL2_SECONDS = 14;

/** Beats (seconds). One idea each. */
const BEATS = [
  {id: 'hook', start: 0, end: 2.3},
  {id: 'fix', start: 2.3, end: 4.7},
  {id: 'share', start: 4.7, end: 7.4},
  {id: 'nod', start: 7.4, end: 10.4},
  {id: 'cta', start: 10.4, end: 14},
] as const;

export const REEL2_CAPTIONS = [
  {start: 0.2, end: 2.2, text: 'Neck pain at your desk?'},
  {start: 2.4, end: 4.5, text: "Stretching isn't the whole fix."},
  {start: 4.8, end: 7.2, text: "Your neck is doing a job your shoulder blades should share."},
  {start: 7.5, end: 10.2, text: "Try the chin nod. Glide your head straight back. Don't tilt your chin down."},
  {start: 10.5, end: 13.9, text: 'Save this. Comment BACK for the free back-pain audit.'},
];

/** Word-by-word slam-in headline. Lines separated by "\n". `hi` = words to colour. */
const Kinetic: React.FC<{text: string; size: number; top?: number; hi?: string[]; hiColor?: string; color?: string; height?: number; stagger?: number}> = ({
  text, size, top = LAYOUT.headTop + 12, hi = [], hiColor = R.coral, color = R.text, height = 330, stagger = 0.08,
}) => {
  const f = useCurrentFrame();
  let n = 0;
  return (
    <div
      data-safe data-fit
      style={{position: 'absolute', left: LAYOUT.textLeft, top, width: LAYOUT.textW, height, fontFamily: BRAND.fonts.heading, fontWeight: 900, fontSize: size, lineHeight: 1.02, letterSpacing: -2.5, color}}
    >
      {text.split('\n').map((line, li) => (
        <div key={li} style={{display: 'flex', flexWrap: 'wrap', gap: `0 ${size * 0.22}px`}}>
          {line.split(' ').map((w, wi) => {
            const a = prog(f, 0.05 + n++ * stagger, 0.32);
            const on = hi.includes(w.replace(/[^\w']/g, ''));
            return (
              <span key={wi} style={{display: 'inline-block', opacity: a, transform: `translateY(${(1 - a) * 46}px) scale(${0.88 + 0.12 * a})`, color: on ? hiColor : color}}>
                {w}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Sub: React.FC<{children: React.ReactNode; top: number; delay?: number; size?: number; color?: string; weight?: number}> = ({children, top, delay = 0.5, size = 46, color = R.textSoft, weight = 600}) => {
  const f = useCurrentFrame();
  const a = prog(f, delay, 0.5);
  return (
    <div data-safe data-fit style={{position: 'absolute', left: LAYOUT.textLeft, top, width: LAYOUT.textW, height: size * 2.6, fontFamily: BRAND.fonts.body, fontWeight: weight, fontSize: size, lineHeight: 1.2, color, opacity: a, transform: `translateY(${(1 - a) * 18}px)`, textWrap: 'balance' as never}}>
      {children}
    </div>
  );
};

/** Spine diagram. fwd: 1 = forward head, 0 = stacked. All coordinates in a 960×640 box. */
const Diagram: React.FC<{t: number; fwd: number; neckLoad: number; blades: number; plumb: number; labels: number; opacity: number}> = ({t, fwd, neckLoad, blades, plumb, labels, opacity}) => {
  const head: Pt = [lerp(350, 462, fwd), lerp(176, 212, fwd)];
  const c7: Pt = [338, 340];
  const hb: Pt = [head[0] - 14, head[1] + 58];
  const cerv = Array.from({length: 7}, (_, i) => {
    const u = i / 6;
    const x = lerp(hb[0], c7[0], u) - Math.sin(Math.PI * u) * 16 * fwd;
    const y = lerp(hb[1], c7[1], u);
    const ang = (Math.atan2(c7[1] - hb[1], c7[0] - hb[0]) * 180) / Math.PI - 90;
    return {x, y, ang, w: 28 + u * 8};
  });
  const thor = Array.from({length: 11}, (_, i) => {
    const u = i / 10;
    const p0: Pt = [292, 566], p1: Pt = [214 - fwd * 8, 456], p2 = c7;
    const x = (1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * p1[0] + u * u * p2[0];
    const y = (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * p1[1] + u * u * p2[1];
    const dx = 2 * (1 - u) * (p1[0] - p0[0]) + 2 * u * (p2[0] - p1[0]);
    const dy = 2 * (1 - u) * (p1[1] - p0[1]) + 2 * u * (p2[1] - p1[1]);
    return {x, y, ang: (Math.atan2(dy, dx) * 180) / Math.PI - 90, w: 42 - (1 - u) * 0};
  });
  const g = 0.65 + 0.35 * pulse(t * FPS, 0.9);
  const neckCol = fwd > 0.5 ? R.coral : R.teal;
  const v = (p: {x: number; y: number; ang: number; w: number}, i: number, col: string) => (
    <rect key={i} x={p.x - p.w / 2} y={p.y - 11} width={p.w} height={22} rx={8} transform={`rotate(${p.ang} ${p.x} ${p.y})`} fill={`${col}22`} stroke={col} strokeWidth={3.5} />
  );
  return (
    <svg data-safe width={960} height={700} viewBox="110 40 740 540" style={{position: 'absolute', left: 60, top: 650, opacity, overflow: 'visible'}}>
      <defs>
        <radialGradient id="rcoral"><stop offset="0%" stopColor={R.coral} stopOpacity="0.9" /><stop offset="100%" stopColor={R.coral} stopOpacity="0" /></radialGradient>
        <radialGradient id="rteal"><stop offset="0%" stopColor={R.teal} stopOpacity="0.85" /><stop offset="100%" stopColor={R.teal} stopOpacity="0" /></radialGradient>
      </defs>
      {/* desk + low laptop */}
      <line x1={560} y1={560} x2={960} y2={560} stroke="#2A3A5C" strokeWidth={6} strokeLinecap="round" />
      <line x1={600} y1={548} x2={760} y2={548} stroke="#4A5E8A" strokeWidth={8} strokeLinecap="round" />
      <line x1={760} y1={548} x2={786} y2={440} stroke="#4A5E8A" strokeWidth={8} strokeLinecap="round" />
      {/* plumb line: ear over shoulder */}
      <line x1={338} y1={40} x2={338} y2={566} stroke={R.teal} strokeWidth={3} strokeDasharray="10 10" opacity={plumb * 0.8} />
      {/* shoulder blade */}
      <g transform="translate(252 452) rotate(-14)" opacity={0.35 + 0.65 * blades}>
        <ellipse rx={78} ry={92} fill="url(#rteal)" opacity={blades * g} />
        <path d="M -4 -62 Q 40 -40 46 6 Q 40 58 10 70 Q -34 58 -46 6 Q -48 -40 -4 -62 Z" fill={`${R.teal}30`} stroke={R.teal} strokeWidth={4} />
        <line x1={-30} y1={-12} x2={34} y2={0} stroke={R.teal} strokeWidth={4} strokeLinecap="round" />
      </g>
      {/* neck load glow */}
      <ellipse cx={lerp(cerv[3].x, cerv[3].x, 1) - 8} cy={cerv[3].y} rx={92} ry={110} fill="url(#rcoral)" opacity={neckLoad * g} />
      <ellipse cx={cerv[3].x - 8} cy={cerv[3].y} rx={80} ry={100} fill="url(#rteal)" opacity={(1 - fwd) * blades * 0.8} />
      {thor.map((p, i) => v(p, i, '#8FA3CF'))}
      {cerv.map((p, i) => v(p, i + 20, neckCol))}
      {/* head */}
      <g>
        <circle cx={head[0]} cy={head[1]} r={68} fill="#0A1222" stroke="#FFFFFF" strokeWidth={5} />
        <path d={`M ${head[0] + 66} ${head[1] - 6} q 22 18 2 34`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />
        <circle cx={head[0] - 10} cy={head[1] + 6} r={9} fill="none" stroke="#FFFFFF" strokeWidth={4} />
        <circle cx={head[0] + 30} cy={head[1] - 12} r={5} fill="#FFFFFF" />
      </g>
      {/* labels */}
      <g opacity={labels}>
        <rect x={540} y={176} width={290} height={58} rx={29} fill={R.coral} />
        <text x={685} y={216} textAnchor="middle" fontFamily={BRAND.fonts.heading} fontWeight={800} fontSize={30} fill="#fff">neck: overloaded</text>
        <line x1={372} y1={466} x2={318} y2={452} stroke={R.teal} strokeWidth={3} />
        <rect x={372} y={436} width={250} height={58} rx={29} fill="#1B2B4D" stroke={R.teal} strokeWidth={3} />
        <text x={497} y={476} textAnchor="middle" fontFamily={BRAND.fonts.heading} fontWeight={800} fontSize={28} fill={R.teal}>blades: asleep</text>
      </g>
    </svg>
  );
};

const Beat: React.FC<{start: number; end: number; children: React.ReactNode}> = ({start, end, children}) => {
  const f = useCurrentFrame();
  const dur = sec(end - start);
  const out = interpolate(f, [dur - 6, dur], [1, 0], {extrapolateLeft: 'clamp', easing: easeInOut});
  return <AbsoluteFill style={{opacity: out, transform: `translateY(${(1 - out) * -22}px)`}}>{children}</AbsoluteFill>;
};

export const ReelV2: React.FC<{audit?: boolean}> = ({audit}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  // diagram state across beats
  const retract = interpolate(f, [sec(7.7), sec(9.2)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut});
  const fwd = 1 - retract;
  const sag = t < 7.4 ? 0.04 * Math.sin(t * 3) : 0;
  const diagOpacity = interpolate(f, [sec(10.2), sec(10.6)], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const labels = prog(f, 5.0, 0.4) * (1 - prog(f, 7.3, 0.3));
  const neckLoad = (t < 7.4 ? 1 : 1 - retract) * (t > 0.3 ? 1 : 0);
  const blades = Math.max(prog(f, 7.9, 1.2), 0) * 1;
  const plumb = prog(f, 7.6, 0.5);
  const ctaA = prog(f, 11.4 - 0, 0.6);
  return (
    <AbsoluteFill style={{fontFamily: BRAND.fonts.body, background: `linear-gradient(180deg, ${R.bg} 0%, ${R.bg2} 100%)`}}>
      {BRAND.voiceoverSrc ? <Audio src={staticFile(BRAND.voiceoverSrc)} /> : null}
      <Diagram t={t} fwd={Math.min(1, fwd + sag)} neckLoad={neckLoad} blades={blades} plumb={plumb} labels={labels} opacity={diagOpacity} />
      {BEATS.map((b) => (
        <Sequence key={b.id} from={sec(b.start)} durationInFrames={sec(b.end - b.start)}>
          <Beat start={b.start} end={b.end}>
            {b.id === 'hook' && <Kinetic text={'Neck pain\nat your desk?'} size={112} hi={['pain']} height={300} />}
            {b.id === 'fix' && <Kinetic text={"Stretching isn't\nthe whole fix."} size={92} hi={['whole', 'fix.']} height={260} />}
            {b.id === 'share' && (
              <>
                <Kinetic text={"Your neck is\ndoing the job\nyour shoulder\nblades should\nshare."} size={62} hi={['neck', 'shoulder', 'blades', 'share.']} hiColor={R.teal} height={410} top={LAYOUT.headTop + 12} stagger={0.06} />
              </>
            )}
            {b.id === 'nod' && (
              <>
                <Kinetic text={'The fix:\nchin nod.'} size={112} hi={['chin', 'nod.']} hiColor={R.teal} height={300} />
                <Sub top={1376} delay={0.6} size={44} color={R.text}>Head back over your shoulders. 10 slow reps. Don't tilt your chin down.</Sub>
              </>
            )}
            {b.id === 'cta' && <CtaBeat />}
          </Beat>
        </Sequence>
      ))}
      <BrandTag />
      {audit ? <Audit /> : null}
    </AbsoluteFill>
  );
};

const CtaBeat: React.FC = () => {
  const f = useCurrentFrame();
  const a = prog(f, 0.7, 0.6);
  const b = prog(f, 1.3, 0.8);
  const s = prog(f, 0.4, 0.8);
  return (
    <>
      <Kinetic text={'Save this\nfor your next\ndesk break.'} size={100} hi={['Save']} hiColor={R.teal} height={380} />
      <div
        data-safe data-fit
        style={{position: 'absolute', left: 100, top: 790, width: 880, height: 170, borderRadius: 44, background: R.coral, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 48px', boxSizing: 'border-box', fontFamily: BRAND.fonts.heading, fontWeight: 900, fontSize: 56, lineHeight: 1.12, textWrap: 'balance' as never, boxShadow: `0 18px 50px ${R.coral}66`, opacity: a, transform: `translateY(${(1 - a) * 30}px) scale(${0.95 + 0.05 * a})`}}
      >
        Comment BACK for the free back-pain audit.
      </div>
      <div data-safe style={{position: 'absolute', left: 100, top: 1020, width: 880, height: 240, borderRadius: 44, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28, opacity: b, transform: `scale(${0.94 + 0.06 * b})`}}>
        <LogoMark size={110} />
        <div style={{fontFamily: BRAND.fonts.heading, fontWeight: 900, fontSize: 62, color: BRAND.colors.ink, letterSpacing: -1, whiteSpace: 'nowrap'}}>{BRAND.name}</div>
      </div>
      <div data-safe data-fit style={{position: 'absolute', left: LAYOUT.textLeft, top: LAYOUT.noteTop, width: LAYOUT.textW, height: LAYOUT.noteH, textAlign: 'center', fontFamily: BRAND.fonts.body, fontWeight: 600, fontSize: 29, lineHeight: '32px', color: R.textSoft, opacity: s, whiteSpace: 'nowrap'}}>
        Stop if you feel sharp, radiating or tingling pain.
      </div>
    </>
  );
};
