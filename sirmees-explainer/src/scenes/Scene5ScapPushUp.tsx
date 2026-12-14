import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../brand';
import {ONSCREEN} from '../script';
import {FPS} from '../timing';
import {Arrow, Glow} from '../figures/parts';
import {prog, rep, Pt} from '../anim';
import {Card} from '../components/Card';
import {Headline} from '../components/Headline';
import {SideRig} from '../figures/SideRig';

const HEAD: Pt = [332, 268];
const HAND: Pt = [494, 432];

/** Move 4 · Desk-edge scapular push-up (40–48 s): low side view, straight arms, only the blades move. */
export const Scene5ScapPushUp: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const k = rep(t, 0.8, 2.6, 0.4, 0.2); // 0 = blades together, 1 = pushed away / rounded
  const S: Pt = [322 + 24 * k, 350 - 3 * k];
  const show = prog(f, 0.3, 0.6);
  return (
    <>
      <Headline num={ONSCREEN.scapPushUp.num} title={ONSCREEN.scapPushUp.title} body={ONSCREEN.scapPushUp.body} />
      <Card>
        <SideRig
          S={S}
          head={HEAD}
          bulge={4 + 34 * k}
          nearHand={HAND}
          farHand={[HAND[0] + 6, HAND[1] - 1]}
          straightArms
          deskX={480}
          overlay={
            <g>
              {/* shoulder blade under the skin, sliding around the ribcage */}
              <g transform={`translate(${S[0] - 26 + k * 14} ${S[1] + 26}) rotate(${14 + k * 6})`}>
                <ellipse rx={20 + k * 3} ry={38} fill={C.topShade} stroke="#2DBE9C" strokeWidth={3} opacity={0.95 * show} />
                <ellipse rx={54} ry={62} fill="url(#glowGrad)" opacity={(0.35 + 0.65 * k) * show} />
              </g>
              {/* the movement lives here, not in the elbows */}
              <g opacity={show * (0.35 + 0.65 * k)}>
                <Arrow from={[HAND[0] - 70, HAND[1] - 70]} to={[HAND[0] - 22, HAND[1] - 34]} color={C.accent} w={8} head={20} />
              </g>
              <circle cx={HAND[0]} cy={HAND[1]} r={22} fill="none" stroke={C.primary} strokeWidth={4} opacity={0.5 + 0.4 * k} />
            </g>
          }
        />
      </Card>
    </>
  );
};
