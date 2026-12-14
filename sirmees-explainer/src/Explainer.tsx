import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {BRAND} from './brand';
import {SCENES, TRANSITION_FRAMES, sec} from './timing';
import {Background} from './components/Background';
import {BrandTag} from './components/BrandTag';
import {CaptionTrack} from './components/Captions';
import {SceneShell} from './components/SceneShell';
import {Audit} from './components/Audit';
import {Scene0Hook} from './scenes/Scene0Hook';
import {Scene1Evidence} from './scenes/Scene1Evidence';
import {Scene2ChinNod} from './scenes/Scene2ChinNod';
import {Scene3NeckPress} from './scenes/Scene3NeckPress';
import {Scene4BandPullApart} from './scenes/Scene4BandPullApart';
import {Scene5ScapPushUp} from './scenes/Scene5ScapPushUp';
import {Scene6UpperTrap} from './scenes/Scene6UpperTrap';
import {Scene7Close} from './scenes/Scene7Close';

const COMPONENTS: Record<string, React.FC> = {
  hook: Scene0Hook,
  evidence: Scene1Evidence,
  chinNod: Scene2ChinNod,
  neckPress: Scene3NeckPress,
  bandPullApart: Scene4BandPullApart,
  scapPushUp: Scene5ScapPushUp,
  upperTrap: Scene6UpperTrap,
  close: Scene7Close,
};

export type ExplainerProps = {audit?: boolean};

export const Explainer: React.FC<ExplainerProps> = ({audit}) => (
  <AbsoluteFill style={{fontFamily: BRAND.fonts.body}}>
    <Background />
    {BRAND.voiceoverSrc ? <Audio src={staticFile(BRAND.voiceoverSrc)} /> : null}
    {SCENES.map((s, i) => {
      const last = i === SCENES.length - 1;
      const dur = sec(s.end - s.start) + (last ? 0 : TRANSITION_FRAMES);
      const Comp = COMPONENTS[s.id];
      return (
        <Sequence key={s.id} from={sec(s.start)} durationInFrames={dur} name={s.label}>
          <SceneShell first={i === 0} last={last} durationInFrames={dur}>
            <Comp />
          </SceneShell>
        </Sequence>
      );
    })}
    <BrandTag />
    <CaptionTrack />
    {audit ? <Audit /> : null}
  </AbsoluteFill>
);
