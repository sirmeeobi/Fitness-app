import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND, C} from '../brand';
import {ONSCREEN} from '../script';
import {FPS} from '../timing';
import {Arrow, Band, Chevron} from '../figures/parts';
import {lerp, prog, rep, Pt} from '../anim';
import {Card} from '../components/Card';
import {Headline} from '../components/Headline';
import {FrontRig} from '../figures/FrontRig';
import {RearRig} from '../figures/RearRig';
import {Desk} from './Scene3NeckPress';

const TOGETHER_L: Pt = [-24, 92];
const TOGETHER_R: Pt = [24, 92];
const APART_L: Pt = [-226, 56];
const APART_R: Pt = [226, 56];
const SWITCH = 5.0; // seconds: front → 3/4 rear

/** Move 3 · Seated band pull-apart (30–40 s): front view, then 3/4 rear with the blades highlighted. */
export const Scene4BandPullApart: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const toRear = prog(f, SWITCH - 0.2, 0.4, (x) => x);
  const kF = rep(t, 0.7, 2.5, 0.42, 0.18);
  const kR = rep(t, SWITCH + 0.5, 2.5, 0.42, 0.18);
  const handL: Pt = [lerp(TOGETHER_L[0], APART_L[0], kF), lerp(TOGETHER_L[1], APART_L[1], kF)];
  const handR: Pt = [lerp(TOGETHER_R[0], APART_R[0], kF), lerp(TOGETHER_R[1], APART_R[1], kF)];
  const label = prog(f, SWITCH + 0.2, 0.5);
  const pr = 0.6 + 0.4 * Math.sin(t * 5);
  return (
    <>
      <Headline num={ONSCREEN.bandPullApart.num} title={ONSCREEN.bandPullApart.title} body={ONSCREEN.bandPullApart.body} />
      <Card>
        <g opacity={1 - toRear}>
          <g transform="translate(480 270) scale(1.7)">
            <FrontRig
              handL={handL}
              handR={handR}
              band={<Band a={handL} b={handR} slack={1 - kF} />}
              overlay={
                <>
                  <g opacity={kF * 0.9}>
                    <Arrow from={[-120, 104]} to={[-196, 104]} color={C.accent} w={8} head={20} />
                    <Arrow from={[120, 104]} to={[196, 104]} color={C.accent} w={8} head={20} />
                  </g>
                  {/* ribs down, not flared */}
                  {[-1, 1].map((s) => (
                    <Chevron key={s} x={s * 46} y={150 + Math.sin(t * 3) * 3} s={1} op={0.55} />
                  ))}
                  {/* shoulders stay down: shrug guard */}
                  <line x1={-170} y1={-6} x2={170} y2={-6} stroke={C.primary} strokeWidth={3} strokeDasharray="6 9" opacity={0.55} />
                </>
              }
            />
          </g>
          <Desk />
        </g>
        <g opacity={toRear}>
          <rect x={0} y={656} width={960} height={40} fill={C.floor} />
          <g transform="translate(480 204) scale(1.3)">
            <RearRig p={kR} squeeze={kR} glow={0.3 + 0.7 * kR} overlay={
              <g opacity={0.9}>
                <Arrow from={[-96, 70]} to={[-60, 104]} color={C.primary} w={7} head={18} op={kR} />
                <Arrow from={[84, 70]} to={[50, 104]} color={C.primary} w={7} head={18} op={kR} />
              </g>
            } />
          </g>
          <g opacity={label}>
            <rect x={40} y={52} width={346} height={64} rx={32} fill={C.primary} />
            <text x={213} y={95} textAnchor="middle" fontFamily={BRAND.fonts.heading} fontWeight={800} fontSize={32} fill="#fff">
              Shoulder blades
            </text>
          </g>
        </g>
      </Card>
    </>
  );
};
