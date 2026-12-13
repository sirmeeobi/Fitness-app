import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND, C} from '../brand';
import {ONSCREEN} from '../script';
import {LAYOUT} from '../timing';
import {Arrow, Limb, Glow} from '../figures/parts';
import {easeOut, prog, pulse} from '../anim';
import {Headline} from '../components/Headline';
import {LogoLockup, LogoMark} from '../components/Logo';

const ICONS: {name: string; draw: (c: string) => React.ReactNode}[] = [
  {
    name: 'Chin nod',
    draw: (c) => (
      <g>
        <Limb p={[[8, 40], [14, 14]]} w={18} color={C.skin} />
        <circle cx={14} cy={-8} r={22} fill={C.skin} />
        <path d="M -8 -10 A 22 22 0 0 1 30 -22 Q 10 -12 -8 -10 Z" fill={C.hair} />
        <Arrow from={[42, -8]} to={[-2, -8]} color={c} w={6} head={15} />
      </g>
    ),
  },
  {
    name: 'Neck press',
    draw: (c) => (
      <g>
        <circle cx={6} cy={-2} r={24} fill={C.skin} />
        <path d="M -18 -6 Q -20 -30 6 -28 Q 30 -30 30 -6 Q 14 -20 -18 -6 Z" fill={C.hair} />
        <rect x={-44} y={-22} width={14} height={34} rx={7} fill={C.skinShade} />
        <Arrow from={[-62, -4]} to={[-34, -4]} color={c} w={6} head={15} />
      </g>
    ),
  },
  {
    name: 'Pull-apart',
    draw: (c) => (
      <g>
        <circle cx={-44} cy={0} r={11} fill={C.skin} />
        <circle cx={44} cy={0} r={11} fill={C.skin} />
        <path d="M -44 0 Q 0 -18 44 0" fill="none" stroke={C.band} strokeWidth={6} strokeLinecap="round" />
        <Arrow from={[-52, 24]} to={[-66, 24]} color={c} w={5} head={12} />
        <Arrow from={[52, 24]} to={[66, 24]} color={c} w={5} head={12} />
      </g>
    ),
  },
  {
    name: 'Desk push',
    draw: (c) => (
      <g>
        <rect x={-6} y={14} width={70} height={10} rx={4} fill={C.wood} />
        <Limb p={[[-52, -26], [10, 12]]} w={14} color={C.top} />
        <circle cx={12} cy={12} r={8} fill={C.skin} />
        <Arrow from={[26, -14]} to={[58, 0]} color={c} w={5} head={13} />
      </g>
    ),
  },
  {
    name: 'Side-bend',
    draw: (c) => (
      <g>
        <path d="M -40 44 Q -40 22 -16 18 L 16 18 Q 40 22 40 44 Z" fill={C.top} />
        <g transform="rotate(22 0 14)">
          <Limb p={[[0, 18], [0, 0]]} w={16} color={C.skin} />
          <circle cx={0} cy={-18} r={20} fill={C.skin} />
          <path d="M -20 -20 Q -22 -42 0 -40 Q 22 -42 20 -20 Q 8 -32 -20 -20 Z" fill={C.hair} />
        </g>
        <path d="M 6 -60 Q 38 -56 46 -26" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />
        <polygon points="46,-18 38,-32 54,-30" fill={c} />
      </g>
    ),
  },
];

/** 7 · Close (58–70 s): five icons, CTA, logo end card, safety line. */
export const Scene7Close: React.FC = () => {
  const f = useCurrentFrame();
  const TILE = 160, GAP = 20;
  const cta = prog(f, 3.6, 0.7);
  const logo = prog(f, 6.2, 0.9);
  const safety = prog(f, 0.5, 0.8);
  return (
    <>
      <Headline title={<>5 moves.<br />Under 10 minutes.</>} body={ONSCREEN.close.body} titleSize={70} bodySize={50} delay={0.1} />
      {/* five icons in a row */}
      <div data-safe style={{position: 'absolute', left: 100, top: 640, width: 880, height: 214, display: 'flex', gap: GAP}}>
        {ICONS.map((ic, i) => {
          const a = prog(f, 0.9 + i * 0.22, 0.6);
          const hot = pulse(f, 2.4, -i * 0.18);
          return (
            <div key={ic.name} style={{width: TILE, opacity: a, transform: `translateY(${(1 - a) * 24}px) scale(${0.9 + 0.1 * a})`}}>
              <div style={{position: 'relative', width: TILE, height: TILE, borderRadius: 36, background: '#fff', boxShadow: '0 12px 30px rgba(20,33,61,0.12)'}}>
                <svg width={TILE} height={TILE} viewBox="-80 -80 160 160" style={{position: 'absolute', left: 0, top: 0}}>
                  <defs>
                    <radialGradient id={`ig${i}`}>
                      <stop offset="0%" stopColor={C.glow} stopOpacity="0.55" />
                      <stop offset="100%" stopColor={C.glow} stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle r={70} fill={`url(#ig${i})`} opacity={0.25 + 0.55 * hot} />
                  <g transform="translate(0 2)">{ic.draw(C.accent)}</g>
                </svg>
                <div style={{position: 'absolute', left: 10, top: 10, width: 34, height: 34, borderRadius: 17, background: C.accent, color: '#fff', fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: BRAND.fonts.heading}}>
                  {i + 1}
                </div>
              </div>
              <div style={{marginTop: 14, textAlign: 'center', fontFamily: BRAND.fonts.heading, fontWeight: 800, fontSize: 25, color: C.ink, whiteSpace: 'nowrap'}}>
                {ic.name}
              </div>
            </div>
          );
        })}
      </div>
      {/* CTA */}
      <div
        data-safe data-fit
        style={{
          position: 'absolute', left: 100, top: 900, width: 880, height: 132, borderRadius: 36, background: C.accent, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 40px', boxSizing: 'border-box',
          fontFamily: BRAND.fonts.heading, fontWeight: 800, fontSize: 46, lineHeight: 1.15, textWrap: 'balance' as never,
          boxShadow: `0 16px 40px ${C.accent}66`, opacity: cta, transform: `translateY(${(1 - cta) * 24}px) scale(${0.96 + 0.04 * cta})`,
        }}
      >
        {ONSCREEN.close.cta}
      </div>
      {/* logo end card */}
      <div
        data-safe
        style={{
          position: 'absolute', left: 100, top: 1116, width: 880, height: 224, borderRadius: 44, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 50px rgba(20,33,61,0.14)',
          opacity: logo, transform: `scale(${0.94 + 0.06 * logo})`,
        }}
      >
        <LogoLockup size={104} />
      </div>
      {/* safety line */}
      <div
        data-safe data-fit
        style={{
          position: 'absolute', left: LAYOUT.textLeft, top: LAYOUT.noteTop, width: LAYOUT.textW, height: LAYOUT.noteH,
          textAlign: 'center', fontFamily: BRAND.fonts.body, fontWeight: 600, fontSize: 29, lineHeight: '32px', color: C.inkSoft,
          opacity: safety, whiteSpace: 'nowrap',
        }}
      >
        {ONSCREEN.close.safety}
      </div>
    </>
  );
};
