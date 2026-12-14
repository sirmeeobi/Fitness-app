import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {BRAND} from './brand';
import {TRANSITION_FRAMES, sec} from './timing';
import {REEL_CAPTIONS, REEL_SCENES} from './reel';
import {Background} from './components/Background';
import {BrandTag} from './components/BrandTag';
import {CaptionTrack} from './components/Captions';
import {SceneShell} from './components/SceneShell';
import {Audit} from './components/Audit';
import {Scene0Hook} from './scenes/Scene0Hook';
import {Scene2ChinNod} from './scenes/Scene2ChinNod';
import {ReelCta} from './scenes/ReelCta';

const COMPONENTS: Record<string, React.FC> = {hook: Scene0Hook, chinNod: Scene2ChinNod, cta: ReelCta};

export const ReelSample: React.FC<{audit?: boolean}> = ({audit}) => (
  <AbsoluteFill style={{fontFamily: BRAND.fonts.body}}>
    <Background />
    {BRAND.voiceoverSrc ? <Audio src={staticFile(BRAND.voiceoverSrc)} /> : null}
    {REEL_SCENES.map((s, i) => {
      const last = i === REEL_SCENES.length - 1;
      const dur = sec(s.end - s.start) + (last ? 0 : TRANSITION_FRAMES);
      const Comp = COMPONENTS[s.id];
      return (
        <Sequence key={s.id} from={sec(s.start)} durationInFrames={dur}>
          <SceneShell first={i === 0} last={last} durationInFrames={dur}><Comp /></SceneShell>
        </Sequence>
      );
    })}
    <BrandTag />
    <CaptionTrack lines={REEL_CAPTIONS} />
    {audit ? <Audit /> : null}
  </AbsoluteFill>
);
