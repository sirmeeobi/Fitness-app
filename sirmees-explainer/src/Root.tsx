import React from 'react';
import {Composition} from 'remotion';
import {Explainer, ExplainerProps} from './Explainer';
import {ReelV2, REEL2_SECONDS} from './ReelV2';
import {ReelSample} from './ReelSample';
import {REEL_SECONDS} from './reel';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './timing';

export const Root: React.FC = () => (
  <>
  <Composition
    id="Explainer"
    component={Explainer as React.FC<ExplainerProps>}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={{audit: false}}
  />
  <Composition id="ReelSample" component={ReelSample as React.FC<{audit?: boolean}>} durationInFrames={REEL_SECONDS * FPS} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{audit: false}} />
  <Composition id="ReelV2" component={ReelV2 as React.FC<{audit?: boolean}>} durationInFrames={REEL2_SECONDS * FPS} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{audit: false}} />
  </>
);
