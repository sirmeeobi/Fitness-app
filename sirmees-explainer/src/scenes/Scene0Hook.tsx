import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from '../brand';
import {ONSCREEN} from '../script';
import {FPS} from '../timing';
import {pulse, prog, Pt} from '../anim';
import {Card} from '../components/Card';
import {Headline} from '../components/Headline';
import {SideRig} from '../figures/SideRig';
import {Glow, PulseRing} from '../figures/parts';

/** 0 · Hook (0–4 s): forward head at a low laptop, rubbing the neck. */
export const Scene0Hook: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const creep = prog(f, 0.4, 3.4) * 9; // the head slowly sags further forward
  const head: Pt = [396 + creep, 284 + creep * 0.3];
  const neckEnd: Pt = [head[0] - 14, head[1] + 30];
  const N: Pt = [334, 332];
  const dir: Pt = [(neckEnd[0] - N[0]) / 60, (neckEnd[1] - N[1]) / 60];
  const len = Math.hypot(dir[0], dir[1]);
  const u: Pt = [dir[0] / len, dir[1] / len];
  const mid: Pt = [(N[0] + neckEnd[0]) / 2, (N[1] + neckEnd[1]) / 2];
  const nape: Pt = [mid[0] + u[1] * 19, mid[1] - u[0] * 19];
  const rub = Math.sin(t * 7.5) * 8;
  const hand: Pt = [nape[0] + u[0] * rub, nape[1] + u[1] * rub];
  const gl = 0.65 + 0.35 * pulse(f, 0.9);
  const rt = (t % 1.1) / 1.1;
  return (
    <>
      <Headline title={<>{ONSCREEN.hook.title[0]}<br />{ONSCREEN.hook.title[1]}</>} body={ONSCREEN.hook.body} titleSize={88} bodySize={44} />
      <Card>
        <SideRig
          head={head}
          tilt={14}
          bulge={26}
          nearHand={hand}
          nearBend={-1}
          farHand={[500, 428]}
          wince
          overlay={
            <>
              <Glow cx={nape[0]} cy={nape[1]} rx={64} ry={58} a={gl} />
              <PulseRing cx={nape[0]} cy={nape[1]} r={46} t={rt} />
              <PulseRing cx={nape[0]} cy={nape[1]} r={46} t={(rt + 0.5) % 1} />
              <Glow cx={338} cy={344} rx={50} ry={34} a={gl * 0.7} />
            </>
          }
        />
      </Card>
    </>
  );
};
