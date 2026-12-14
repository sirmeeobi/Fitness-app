import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../brand';
import {ONSCREEN} from '../script';
import {FPS} from '../timing';
import {Arrow, Glow, SideHead} from '../figures/parts';
import {lerpPt, prog, rep, Pt} from '../anim';
import {Card} from '../components/Card';
import {Headline} from '../components/Headline';
import {SideRig} from '../figures/SideRig';

const FWD: Pt = [398, 282];
const NEUTRAL: Pt = [332, 268];

/** Move 1 · Chin nod (14–22 s): side view, head glides straight back over the shoulders. */
export const Scene2ChinNod: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = rep(t, 0.9, 3.3, 0.42, 0.2); // 0 = forward, 1 = retracted
  const head = lerpPt(FWD, NEUTRAL, k);
  const aligned = k > 0.92;
  const show = prog(f, 0.4, 0.6);
  return (
    <>
      <Headline num={ONSCREEN.chinNod.num} title={ONSCREEN.chinNod.title} body={ONSCREEN.chinNod.body} />
      <Card>
        <SideRig
          head={head}
          tilt={0}
          bulge={10 + (1 - k) * 8}
          nearHand={[500, 428]}
          farHand={[520, 428]}
          underlay={
            <g opacity={show}>
              {/* plumb line through the shoulder */}
              <line x1={326} y1={196} x2={326} y2={420} stroke={C.primary} strokeWidth={3} strokeDasharray="9 9" opacity={0.7} />
              {/* level eyeline: chin stays level, never tips down */}
              <line x1={300} y1={head[1] - 3} x2={470} y2={head[1] - 3} stroke={C.inkSoft} strokeWidth={2.5} strokeDasharray="4 8" opacity={0.5} />
            </g>
          }
          overlay={
            <g>
              <g opacity={show * (1 - k * 0.8)}>
                <SideHead cx={FWD[0]} cy={FWD[1]} ghost />
              </g>
              {/* glow on the back of the neck */}
              <Glow cx={head[0] - 22} cy={head[1] + 46} rx={46} ry={54} rot={-18} a={0.35 + 0.65 * k} />
              <Glow cx={head[0] - 10} cy={head[1] + 20} rx={30} a={0.2 + 0.5 * k} />
              <g opacity={show * (1 - k)}>
                <Arrow from={[head[0] + 62, head[1] - 62]} to={[head[0] - 4, head[1] - 62]} color={C.accent} w={9} head={24} />
              </g>
              {/* ear-over-shoulder marker */}
              <circle cx={head[0] - 5} cy={head[1] + 6} r={aligned ? 13 : 8} fill="none" stroke={aligned ? '#2DBE9C' : C.accent} strokeWidth={4} />
            </g>
          }
        />
      </Card>
    </>
  );
};
