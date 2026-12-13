import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../brand';
import {ONSCREEN} from '../script';
import {FPS} from '../timing';
import {Arrow, Chevron, Glow, PulseRing} from '../figures/parts';
import {lerpPt, prog, pulse, Pt} from '../anim';
import {Card} from '../components/Card';
import {Headline} from '../components/Headline';
import {FrontRig} from '../figures/FrontRig';

const REST_L: Pt = [-90, 172];
const REST_R: Pt = [90, 172];
const PRESS_L: Pt = [-56, -74];
const PRESS_R: Pt = [56, -74];

export const Desk: React.FC<{lidTop?: number}> = ({lidTop = 516}) => (
  <g>
    <rect x={0} y={lidTop + 86} width={960} height={140} fill={C.wood} />
    <rect x={0} y={lidTop + 86} width={960} height={10} fill={C.woodDark} />
    <rect x={300} y={lidTop} width={360} height={90} rx={12} fill={C.laptop} />
    <rect x={300} y={lidTop} width={360} height={12} rx={6} fill={C.laptopDark} opacity={0.5} />
    <circle cx={480} cy={lidTop + 46} r={11} fill={C.laptopDark} opacity={0.55} />
  </g>
);

/** Move 2 · Isometric neck press (22–30 s): front view, hand on the side of the head, head stays still. */
export const Scene3NeckPress: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const aL = prog(f, 0.5, 0.6) - prog(f, 3.9, 0.6);
  const aR = prog(f, 4.0, 0.6) - prog(f, 7.4, 0.6);
  const handL = lerpPt(REST_L, PRESS_L, aL);
  const handR = lerpPt(REST_R, PRESS_R, aR);
  const ringA = prog(f, 1.1, 2.8, (x) => x);
  const ringB = prog(f, 4.6, 2.8, (x) => x);
  const pr = 0.6 + 0.4 * pulse(f, 1.6);
  const breath = 0.5 + 0.5 * pulse(f, 3.2);
  const circ = 2 * Math.PI * 60;
  const side = (s: 1 | -1, a: number, ring: number) => (
    <g opacity={a}>
      {/* the muscles that resist: side of the neck */}
      <Glow cx={s * 24} cy={-12} rx={26} ry={44} rot={s * 18} a={pr} />
      <PulseRing cx={s * 24} cy={-12} r={34} t={(t % 1.6) / 1.6} />
      {/* equal and opposite: hand pushes in, head pushes out, nothing moves */}
      <Arrow from={[s * 128, -118]} to={[s * 80, -118]} color={C.accent} w={9} head={22} op={pr} />
      <Arrow from={[s * 30, -30]} to={[s * 78, -30]} color={C.primary} w={9} head={22} op={pr} />
      <circle cx={0} cy={-78} r={60} fill="none" stroke={C.primary} strokeWidth={5} strokeLinecap="round"
        strokeDasharray={`${circ * ring} ${circ}`} transform={`rotate(-90 0 -78)`} opacity={0.9} />
    </g>
  );
  return (
    <>
      <Headline num={ONSCREEN.neckPress.num} title={ONSCREEN.neckPress.title} body={ONSCREEN.neckPress.body} />
      <Card>
        <g transform="translate(480 270) scale(1.7)">
          <FrontRig
            handL={handL}
            handR={handR}
            eyesClosed={false}
            overlay={
              <>
                {side(-1, aL, ringA)}
                {side(1, aR, ringB)}
                {/* shoulders heavy, away from the ears */}
                {[-1, 1].map((s) => (
                  <Chevron key={s} x={s * 118} y={-4 + breath * 8} s={1.1} op={0.35 + 0.4 * breath} />
                ))}
              </>
            }
          />
        </g>
        <Desk />
      </Card>
    </>
  );
};
