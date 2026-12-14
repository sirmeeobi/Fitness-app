import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND, C} from '../brand';
import {ONSCREEN} from '../script';
import {LAYOUT} from '../timing';
import {prog} from '../anim';
import {Headline} from '../components/Headline';
import {LogoLockup} from '../components/Logo';

/** Reel end card: save prompt, CTA, logo, safety line. */
export const ReelCta: React.FC = () => {
  const f = useCurrentFrame();
  const cta = prog(f, 1.6, 0.7);
  const logo = prog(f, 2.6, 0.8);
  const safety = prog(f, 0.5, 0.8);
  return (
    <>
      <Headline title={ONSCREEN.close.body} titleSize={80} delay={0.1} />
      <div
        data-safe data-fit
        style={{
          position: 'absolute', left: 100, top: 700, width: 880, height: 150, borderRadius: 40, background: C.accent, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 44px', boxSizing: 'border-box',
          fontFamily: BRAND.fonts.heading, fontWeight: 800, fontSize: 52, lineHeight: 1.15, textWrap: 'balance' as never,
          boxShadow: `0 16px 40px ${C.accent}66`, opacity: cta, transform: `translateY(${(1 - cta) * 24}px) scale(${0.96 + 0.04 * cta})`,
        }}
      >
        {ONSCREEN.close.cta}
      </div>
      <div
        data-safe
        style={{
          position: 'absolute', left: 100, top: 930, width: 880, height: 260, borderRadius: 44, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 50px rgba(20,33,61,0.14)',
          opacity: logo, transform: `scale(${0.94 + 0.06 * logo})`,
        }}
      >
        <LogoLockup size={110} />
      </div>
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
