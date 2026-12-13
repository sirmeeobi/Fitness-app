import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {TRANSITION_FRAMES as T} from '../timing';
import {easeInOut} from '../anim';

/**
 * 0.4 s cross-transition. The sequence is planned length + T, so scene N+1 starts exactly on its boundary
 * and the two scenes share the T-frame window.
 * Outgoing fades during the first 72 % of the window, incoming during the last 72 % → they only
 * overlap for ~44 % at low opacity, so headlines never double-expose into unreadable text. A small slide adds polish.
 */
export const SceneShell: React.FC<{first: boolean; last: boolean; durationInFrames: number; children: React.ReactNode}> = ({
  first, last, durationInFrames, children,
}) => {
  const f = useCurrentFrame();
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut} as const;
  const fin = first ? 1 : interpolate(f, [T * 0.28, T], [0, 1], clamp);
  const fout = last ? 1 : interpolate(f, [durationInFrames - T, durationInFrames - T * 0.28], [1, 0], clamp);
  const dy = (first ? 0 : (1 - fin) * 20) - (last ? 0 : (1 - fout) * 14);
  return <AbsoluteFill style={{opacity: Math.min(fin, fout), transform: `translateY(${dy}px)`}}>{children}</AbsoluteFill>;
};
