import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../brand';

export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 140);
  const b = Math.cos(f / 170);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)`}}>
      <div
        style={{
          position: 'absolute', width: 900, height: 900, borderRadius: 450, left: -300 + a * 40, top: 120 + b * 30,
          background: `radial-gradient(circle, ${C.primary}22 0%, ${C.primary}00 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute', width: 1000, height: 1000, borderRadius: 500, right: -380 + b * 40, top: 1000 + a * 40,
          background: `radial-gradient(circle, ${C.accent}22 0%, ${C.accent}00 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};
