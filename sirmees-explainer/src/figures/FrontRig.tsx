import React from 'react';
import {C} from '../brand';
import {ikOut, Pt} from '../anim';
import {FrontHead, Limb} from './parts';

/**
 * Front-view torso (local coords, origin = base of neck, y down).
 * Shoulder joints ≈ (±100, 26). Head centre (0,-78).
 */
export const FRONT_SL: Pt = [-100, 26];
export const FRONT_SR: Pt = [100, 26];

type Props = {
  tilt?: number;
  dropL?: number; // shoulder depression
  dropR?: number;
  handL: Pt;
  handR: Pt;
  chair?: boolean;
  lowerBody?: boolean;
  eyesClosed?: boolean;
  band?: React.ReactNode; // drawn above arms
  underlay?: React.ReactNode;
  overlay?: React.ReactNode; // above everything (local coords)
};

export const FrontRig: React.FC<Props> = ({
  tilt = 0, dropL = 0, dropR = 0, handL, handR, chair = true, lowerBody = false,
  eyesClosed, band, underlay, overlay,
}) => {
  const sl: Pt = [FRONT_SL[0], FRONT_SL[1] + dropL];
  const sr: Pt = [FRONT_SR[0], FRONT_SR[1] + dropR];
  const eL = ikOut(sl, handL, 100, 92, [-1, 0.5]);
  const eR = ikOut(sr, handR, 100, 92, [1, 0.5]);
  // Shoulder slope follows the drop so the trap line visibly lengthens/softens.
  const torso = `M -19 -6 Q -70 ${2 + dropL * 0.4} -108 ${18 + dropL} Q -126 ${30 + dropL} -119 62 L -91 204 Q 0 218 91 204 L 119 62 Q 126 ${30 + dropR} 108 ${18 + dropR} Q 70 ${2 + dropR * 0.4} 19 -6 Z`;
  const neckTop: Pt = [Math.sin((tilt * Math.PI) / 180) * 18, -36];
  return (
    <g>
      {underlay}
      {chair && (
        <g>
          <rect x={-116} y={-6} width={232} height={236} rx={40} fill={C.chair} />
          <rect x={-8} y={236} width={16} height={150} fill={C.chairLight} />
          <Limb p={[[-96, 392], [96, 392]]} w={14} color={C.chair} />
          <circle cx={-98} cy={406} r={11} fill={C.ink} />
          <circle cx={98} cy={406} r={11} fill={C.ink} />
          <rect x={-140} y={214} width={280} height={30} rx={15} fill={C.chair} />
        </g>
      )}
      {lowerBody && (
        <g>
          <Limb p={[[-58, 226], [-58, 232]]} w={74} color={C.pants} />
          <Limb p={[[58, 226], [58, 232]]} w={74} color={C.pants} />
          <Limb p={[[-58, 250], [-60, 396]]} w={48} color={C.pants} />
          <Limb p={[[58, 250], [60, 396]]} w={48} color={C.pants} />
          <ellipse cx={-62} cy={410} rx={34} ry={14} fill={C.shoe} />
          <ellipse cx={62} cy={410} rx={34} ry={14} fill={C.shoe} />
        </g>
      )}
      {/* arms behind torso? no: upper arms sit beside torso, drawn before for clean shoulders */}
      <Limb p={[sl, eL]} w={36} color={C.top} />
      <Limb p={[eL, handL]} w={29} color={C.skin} />
      <Limb p={[sr, eR]} w={36} color={C.top} />
      <Limb p={[eR, handR]} w={29} color={C.skin} />
      <Limb p={[[0, 10], neckTop]} w={38} color={C.skin} />
      <path d={torso} fill={C.top} />
      <path d="M -19 -6 Q 0 14 19 -6" fill="none" stroke={C.topShade} strokeWidth={4} strokeLinecap="round" />
      <Limb p={[sl, eL]} w={36} color={C.top} />
      <Limb p={[sr, eR]} w={36} color={C.top} />
      <FrontHead cx={neckTop[0]} cy={-78} r={44} tilt={tilt} pivotY={-34} eyesClosed={eyesClosed} />
      <circle cx={handL[0]} cy={handL[1]} r={15} fill={C.skin} />
      <circle cx={handR[0]} cy={handR[1]} r={15} fill={C.skin} />
      {band}
      {overlay}
    </g>
  );
};
