import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../brand';
import {ONSCREEN} from '../script';
import {FPS} from '../timing';
import {Arrow, Glow} from '../figures/parts';
import {lerpPt, prog, Pt} from '../anim';
import {Card} from '../components/Card';
import {Headline} from '../components/Headline';
import {FrontRig} from '../figures/FrontRig';

const GRIP_L: Pt = [-126, 212];
const GRIP_R: Pt = [126, 212];
const LAP_L: Pt = [-84, 206];
const LAP_R: Pt = [84, 206];

/** Move 5 · Upper-trap side-bend stretch (48–58 s): hand holds the chair seat, ear tips to the opposite shoulder. */
export const Scene6UpperTrap: React.FC = () => {
  const f = useCurrentFrame();
  // Side A (hand on viewer-left of seat, head tips right) then side B (mirror)
  const inA = prog(f, 0.6, 1.2) - prog(f, 4.4, 0.8);
  const inB = prog(f, 5.3, 1.2) - prog(f, 9.1, 0.8);
  const tilt = 26 * inA - 26 * inB;
  const gripA = prog(f, 0.3, 0.5) - prog(f, 4.7, 0.5);
  const gripB = prog(f, 5.0, 0.5) - prog(f, 9.3, 0.5);
  const handL = lerpPt(LAP_L, GRIP_L, gripA);
  const handR = lerpPt(LAP_R, GRIP_R, gripB);
  // glow rises, then softens to calm teal
  const riseA = prog(f, 1.0, 1.6), softA = prog(f, 3.0, 1.4);
  const riseB = prog(f, 5.7, 1.6), softB = prog(f, 7.7, 1.4);
  const trap = (s: 1 | -1, rise: number, soft: number, vis: number) => (
    <g opacity={vis}>
      <Glow cx={s * 62} cy={6 + 8 * vis} rx={58} ry={24} rot={s * 12} a={rise * (1 - soft)} />
      <Glow cx={s * 62} cy={6 + 8 * vis} rx={58} ry={24} rot={s * 12} a={rise * soft * 0.9} calm />
    </g>
  );
  const ringA = prog(f, 1.0, 3.4, (x) => x);
  const ringB = prog(f, 5.7, 3.4, (x) => x);
  const circ = 2 * Math.PI * 22;
  return (
    <>
      <Headline num={ONSCREEN.upperTrap.num} title={ONSCREEN.upperTrap.title} body={ONSCREEN.upperTrap.body} />
      <Card>
        <rect x={0} y={650} width={960} height={60} fill={C.floor} />
        <g transform="translate(480 188) scale(1.15)">
          <FrontRig
            tilt={tilt}
            dropL={10 * inA}
            dropR={10 * inB}
            handL={handL}
            handR={handR}
            chair
            lowerBody
            eyesClosed={inA + inB > 0.6}
            overlay={
              <>
                {trap(-1, riseA, softA, inA)}
                {trap(1, riseB, softB, inB)}
                {/* ear toward shoulder: the shoulder does not lift to meet it */}
                <g opacity={inA}>
                  <Arrow from={[22, -138]} to={[86, -108]} color={C.primary} w={7} head={18} />
                </g>
                <g opacity={inB}>
                  <Arrow from={[-22, -138]} to={[-86, -108]} color={C.primary} w={7} head={18} />
                </g>
              </>
            }
          />
        </g>
        {/* slow-breath timer rings (no numbers) */}
        <g transform="translate(868 76)" opacity={inA + inB > 0.05 ? 1 : 0}>
          <circle r={22} fill="none" stroke={C.primary} strokeWidth={6} opacity={0.18} />
          <circle r={22} fill="none" stroke={C.primary} strokeWidth={6} strokeLinecap="round" transform="rotate(-90)"
            strokeDasharray={`${circ * (inA > inB ? ringA : ringB)} ${circ}`} />
        </g>
      </Card>
    </>
  );
};
