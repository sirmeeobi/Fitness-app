import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../brand';
import {LAYOUT} from '../timing';
import {prog} from '../anim';
import {GlowDefs} from '../figures/parts';

export const CARD_W = 960;
export const CARD_H = LAYOUT.cardH;

/** The illustration card. All art is drawn in a 960 × 692 viewBox and clipped to the rounded card. */
export const Card: React.FC<{children: React.ReactNode; wall?: boolean}> = ({children, wall = true}) => {
  const f = useCurrentFrame();
  const t = prog(f, 0, 0.7);
  return (
    <div
      data-safe
      style={{
        position: 'absolute', left: 60, top: LAYOUT.cardTop, width: CARD_W, height: CARD_H, borderRadius: 44,
        background: wall ? C.cardWall : C.card, overflow: 'hidden',
        boxShadow: '0 24px 60px rgba(20,33,61,0.16), 0 2px 8px rgba(20,33,61,0.08)',
        opacity: t, transform: `translateY(${(1 - t) * 26}px) scale(${0.98 + 0.02 * t})`,
      }}
    >
      <svg width={CARD_W} height={CARD_H} viewBox={`0 0 ${CARD_W} ${CARD_H}`} style={{display: 'block'}}>
        <GlowDefs />
        {children}
      </svg>
    </div>
  );
};
