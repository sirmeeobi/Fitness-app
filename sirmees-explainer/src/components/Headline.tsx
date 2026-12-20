import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND, C} from '../brand';
import {LAYOUT} from '../timing';
import {prog} from '../anim';

export const Headline: React.FC<{
  num?: number;
  title: React.ReactNode;
  body?: React.ReactNode;
  titleSize?: number;
  bodySize?: number;
  delay?: number;
  titleColor?: string;
}> = ({num, title, body, titleSize = 66, bodySize = 42, delay = 0.1, titleColor = C.ink}) => {
  const f = useCurrentFrame();
  const t = prog(f, delay, 0.6);
  const tb = prog(f, delay + 0.25, 0.6);
  return (
    <div
      data-safe
      data-fit
      style={{
        position: 'absolute',
        left: LAYOUT.textLeft,
        top: LAYOUT.headTop,
        width: LAYOUT.textW,
        height: LAYOUT.headH,
        display: 'flex',
        gap: 26,
        alignItems: 'flex-start',
        fontFamily: BRAND.fonts.heading,
      }}
    >
      {num !== undefined && (
        <div
          style={{
            flex: '0 0 92px', width: 92, height: 92, borderRadius: 46, background: C.accent, color: '#fff',
            fontWeight: 800, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: t, transform: `scale(${0.7 + 0.3 * t})`, boxShadow: `0 8px 20px ${C.accent}55`,
          }}
        >
          {num}
        </div>
      )}
      <div style={{flex: 1, minWidth: 0}}>
        <div
          style={{
            fontWeight: 800, fontSize: titleSize, lineHeight: 1.06, letterSpacing: -1.2, color: titleColor,
            opacity: t, transform: `translateY(${(1 - t) * 18}px)`, textWrap: 'balance' as never,
          }}
        >
          {title}
        </div>
        {body && (
          <div
            style={{
              marginTop: 14, fontWeight: 500, fontSize: bodySize, lineHeight: 1.22, color: C.inkSoft,
              opacity: tb, transform: `translateY(${(1 - tb) * 14}px)`, textWrap: 'balance' as never,
            }}
          >
            {body}
          </div>
        )}
      </div>
    </div>
  );
};
