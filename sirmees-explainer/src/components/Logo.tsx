import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND, C} from '../brand';

/** Built-in vector mark: an "S" made of vertebrae. Replace via BRAND.logo.src. */
export const LogoMark: React.FC<{size: number; onDark?: boolean}> = ({size, onDark}) => {
  if (BRAND.logo.src) {
    return <Img src={staticFile(BRAND.logo.src)} style={{width: size, height: size, objectFit: 'contain'}} />;
  }
  const dots = Array.from({length: 9}, (_, i) => {
    const t = i / 8;
    const x = 50 - 21 * Math.sin(t * Math.PI * 2);
    const y = 14 + t * 72;
    const r = 6.2 + 2.2 * Math.sin(t * Math.PI);
    return {x, y, r};
  });
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" rx="28" fill={onDark ? '#FFFFFF' : C.primary} />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={onDark ? C.primary : '#FFFFFF'} opacity={0.55 + 0.45 * Math.sin((i / 8) * Math.PI)} />
      ))}
    </svg>
  );
};

export const LogoLockup: React.FC<{size: number; color?: string}> = ({size, color = C.ink}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.28}}>
    <LogoMark size={size} />
    <div
      style={{
        fontFamily: BRAND.fonts.heading,
        fontWeight: 800,
        fontSize: size * 0.56,
        letterSpacing: -0.5,
        color,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      {BRAND.name}
    </div>
  </div>
);
