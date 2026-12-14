import React from 'react';
import {C} from '../brand';
import {ik, Pt} from '../anim';
import {Limb, SideHead} from './parts';

export const SIDE_VIEW = 'translate(-92 -230) scale(1.4)';
export const HIP: Pt = [310, 490];

type Props = {
  /** shoulder joint */
  S?: Pt;
  head: Pt;
  tilt?: number;
  bulge?: number; // thoracic rounding (px the mid-back is pushed back)
  nearHand: Pt;
  farHand: Pt;
  straightArms?: boolean;
  nearBend?: 1 | -1;
  farBend?: 1 | -1;
  deskX?: number;
  laptop?: boolean;
  wince?: boolean;
  /** drawn in rig coordinates, on top of the figure */
  overlay?: React.ReactNode;
  /** drawn in rig coordinates, behind the figure */
  underlay?: React.ReactNode;
};

/** Seated side-view figure at a low laptop (facing right). Rig coordinates ~ 205..820 × 228..625. */
export const SideRig: React.FC<Props> = ({
  S = [326, 350], head, tilt = 0, bulge = 10, nearHand, farHand, straightArms, nearBend = 1, farBend = 1,
  deskX = 410, laptop = true, wince, overlay, underlay,
}) => {
  const C0 = [S[0] + 2, S[1] + 10] as Pt;
  const mid: Pt = [(HIP[0] + C0[0]) / 2 - bulge, (HIP[1] + C0[1]) / 2 - 8];
  const N: Pt = [S[0] + 8, S[1] - 18];
  const neckEnd: Pt = [head[0] - 14, head[1] + 30];
  const sFar: Pt = [S[0] - 6, S[1] + 3];
  const elbowN = straightArms ? ([(S[0] + nearHand[0]) / 2, (S[1] + nearHand[1]) / 2] as Pt) : ik(S, nearHand, 100, 92, nearBend);
  const elbowF = straightArms ? ([(sFar[0] + farHand[0]) / 2, (sFar[1] + farHand[1]) / 2] as Pt) : ik(sFar, farHand, 100, 92, farBend);
  const lx = deskX + 30;
  return (
    <g transform={SIDE_VIEW}>
      {/* floor */}
      <rect x={-200} y={622} width={1400} height={120} fill={C.floor} />
      <ellipse cx={330} cy={622} rx={170} ry={9} fill="#000" opacity={0.08} />
      {underlay}
      {/* chair */}
      <rect x={250} y={338} width={26} height={172} rx={13} fill={C.chair} />
      <rect x={297} y={520} width={16} height={74} fill={C.chairLight} />
      <Limb p={[[238, 602], [374, 602]]} w={13} color={C.chair} />
      <circle cx={242} cy={613} r={10} fill={C.ink} />
      <circle cx={370} cy={613} r={10} fill={C.ink} />
      <rect x={222} y={498} width={180} height={24} rx={12} fill={C.chair} />
      {/* far leg + near leg */}
      <Limb p={[[HIP[0] + 6, HIP[1] + 2], [484, 490], [494, 598]]} w={46} color={C.pantsShade} />
      <Limb p={[[500, 604], [548, 606]]} w={22} color={C.shoe} op={0.9} />
      {/* far arm */}
      <Limb p={[sFar, elbowF]} w={32} color={C.topShade} />
      <Limb p={[elbowF, farHand]} w={26} color={C.skinShade} />
      <circle cx={farHand[0]} cy={farHand[1]} r={14} fill={C.skinShade} />
      {/* desk + laptop */}
      <rect x={deskX} y={440} width={620} height={16} rx={6} fill={C.wood} />
      <rect x={deskX + 10} y={456} width={600} height={8} fill={C.woodDark} />
      <rect x={deskX + 584} y={464} width={16} height={160} fill={C.woodDark} />
      {laptop && (
        <g>
          <rect x={lx} y={426} width={200} height={14} rx={5} fill={C.laptop} />
          <Limb p={[[lx + 198, 432], [lx + 230, 324]]} w={13} color={C.laptopDark} />
          <Limb p={[[lx + 193, 428], [lx + 223, 330]]} w={5} color="#E4ECF8" />
          <rect x={deskX + 360} y={410} width={26} height={30} rx={6} fill={C.accent} opacity={0.9} />
        </g>
      )}
      {/* legs (near) */}
      <Limb p={[HIP, [472, 488], [482, 598]]} w={54} color={C.pants} />
      <Limb p={[[488, 604], [538, 606]]} w={24} color={C.shoe} />
      {/* neck + torso + head */}
      <Limb p={[N, neckEnd]} w={38} color={C.skin} />
      <path d={`M ${HIP[0]} ${HIP[1]} Q ${mid[0]} ${mid[1]} ${C0[0]} ${C0[1]}`} fill="none" stroke={C.top} strokeWidth={86} strokeLinecap="round" />
      <SideHead cx={head[0]} cy={head[1]} tilt={tilt} wince={wince} />
      {/* near arm */}
      <Limb p={[S, elbowN]} w={36} color={C.top} />
      <Limb p={[elbowN, nearHand]} w={29} color={C.skin} />
      <circle cx={nearHand[0]} cy={nearHand[1]} r={15} fill={C.skin} />
      {overlay}
    </g>
  );
};
