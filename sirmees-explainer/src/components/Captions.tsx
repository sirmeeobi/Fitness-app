import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {BRAND, C} from '../brand';
import {LAYOUT, sec} from '../timing';
import {CAPTIONS, CaptionLine} from '../script';

/** Burned-in spoken captions, one phrase at a time, inside the safe area. */
export const CaptionTrack: React.FC<{lines?: CaptionLine[]}> = ({lines = CAPTIONS}) => {
  const f = useCurrentFrame();
  const line = lines.find((c) => c.burn && f >= sec(c.start) && f < sec(c.end));
  if (!line) return null;
  const a = interpolate(f, [sec(line.start), sec(line.start) + 5, sec(line.end) - 5, sec(line.end)], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute', left: LAYOUT.textLeft, top: LAYOUT.captionTop, width: LAYOUT.textW, height: LAYOUT.captionH,
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: a,
        transform: `translateY(${(1 - a) * 10}px)`,
      }}
    >
      <div
        data-safe
        data-fit
        style={{
          maxWidth: LAYOUT.textW, padding: '13px 30px', borderRadius: 30, background: 'rgba(20,33,61,0.94)', color: '#fff',
          fontFamily: BRAND.fonts.body, fontWeight: 700, fontSize: 42, lineHeight: 1.2, textAlign: 'center',
          textWrap: 'balance' as never, boxShadow: `0 10px 26px ${C.ink}33`,
        }}
      >
        {line.text}
      </div>
    </div>
  );
};
