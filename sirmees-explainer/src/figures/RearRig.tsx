import React from 'react';
import {C} from '../brand';
import {ikOut, Pt} from '../anim';
import {FrontHead, Limb} from './parts';

type Props = {
  /** 0 = hands together in front of chest (hidden), 1 = band fully pulled apart */
  p: number;
  /** 0..1 how far the shoulder blades are squeezed back & down */
  squeeze: number;
  /** glow intensity on the blades */
  glow: number;
  overlay?: React.ReactNode;
  band?: boolean;
};

const SPINE_X = -6;

/** 3/4 rear view (camera behind and slightly to the figure's left). Local origin = base of neck. */
export const RearRig: React.FC<Props> = ({p, squeeze, glow, overlay, band = true}) => {
  const sl: Pt = [-108, 26];
  const sr: Pt = [82, 26];
  const handL: Pt = [-30 - p * 222, 76 - p * 22];
  const handR: Pt = [18 + p * 214, 76 - p * 22];
  const eL = ikOut(sl, handL, 100, 92, [-1, 0.5]);
  const eR = ikOut(sr, handR, 100, 92, [1, 0.5]);
  const torso = 'M -19 -6 Q -70 2 -108 18 Q -126 30 -119 62 L -91 204 Q -6 218 80 204 L 98 62 Q 104 30 86 18 Q 56 2 19 -6 Z';
  const scL: Pt = [-64 + squeeze * 28, 78 + squeeze * 14];
  const scR: Pt = [50 - squeeze * 22, 78 + squeeze * 14];
  const scap = 'M -2 -36 Q 22 -22 25 6 Q 22 32 6 40 Q -15 32 -23 6 Q -24 -20 -2 -36 Z';
  return (
    <g>
      {/* chair pole / base visible below the chair back */}
      <rect x={-8} y={296} width={16} height={56} fill={C.chairLight} />
      <Limb p={[[-100, 352], [92, 352]]} w={14} color={C.chair} />
      <circle cx={-100} cy={366} r={11} fill={C.ink} />
      <circle cx={92} cy={366} r={11} fill={C.ink} />
      {/* band sits in front of the chest → hidden behind the torso, visible past the edges */}
      {band && (
        <path d={`M ${handL[0]} ${handL[1]} Q ${(handL[0] + handR[0]) / 2} ${handL[1] + (1 - p) * 46} ${handR[0]} ${handR[1]}`} fill="none" stroke={C.band} strokeWidth={9} strokeLinecap="round" />
      )}
      <Limb p={[sl, eL]} w={36} color={C.top} />
      <Limb p={[eL, handL]} w={29} color={C.skin} />
      <Limb p={[sr, eR]} w={32} color={C.topShade} />
      <Limb p={[eR, handR]} w={26} color={C.skinShade} />
      <circle cx={handL[0]} cy={handL[1]} r={15} fill={C.skin} />
      <circle cx={handR[0]} cy={handR[1]} r={14} fill={C.skinShade} />
      <Limb p={[[-2, 10], [2, -34]]} w={38} color={C.skin} />
      <path d={torso} fill={C.top} />
      <Limb p={[sl, eL]} w={36} color={C.top} />
      <Limb p={[sr, eR]} w={32} color={C.topShade} />
      {/* spine */}
      <Limb p={[[SPINE_X, -2], [SPINE_X, 190]]} w={4} color={C.topShade} op={0.8} />
      {[10, 34, 58, 82, 106, 130, 154].map((y) => (
        <circle key={y} cx={SPINE_X} cy={y} r={3.2} fill={C.topShade} />
      ))}
      {/* shoulder blades */}
      <g transform={`translate(${scL[0]} ${scL[1]}) rotate(-12)`}>
        <path d={scap} fill={C.topShade} stroke="#0E8F8D" strokeWidth={3} />
        <ellipse cx={0} cy={0} rx={50} ry={58} fill="url(#glowGrad)" opacity={glow} />
        <line x1={-20} y1={-8} x2={18} y2={-2} stroke="#0E8F8D" strokeWidth={3} strokeLinecap="round" />
      </g>
      <g transform={`translate(${scR[0]} ${scR[1]}) rotate(12) scale(0.82 1)`}>
        <path d={scap} fill={C.topShade} stroke="#0E8F8D" strokeWidth={3} />
        <ellipse cx={0} cy={0} rx={50} ry={58} fill="url(#glowGrad)" opacity={glow} />
        <line x1={-18} y1={-2} x2={20} y2={-8} stroke="#0E8F8D" strokeWidth={3} strokeLinecap="round" />
      </g>
      {/* head, turned a touch */}
      <g transform="translate(6 0)">
        <FrontHead cx={0} cy={-78} r={44} rear pivotY={-34} />
        <ellipse cx={36} cy={-70} rx={8} ry={12} fill={C.skinShade} />
      </g>
      {/* chair back (in front of lower torso from this camera) */}
      <rect x={-106} y={150} width={212} height={150} rx={34} fill={C.chair} />
      <rect x={-106} y={150} width={212} height={14} rx={7} fill={C.chairLight} opacity={0.5} />
      {overlay}
    </g>
  );
};
