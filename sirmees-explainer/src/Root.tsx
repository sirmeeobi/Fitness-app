import React from 'react';
import {Composition} from 'remotion';
import {Explainer, ExplainerProps} from './Explainer';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './timing';

export const Root: React.FC = () => (
  <Composition
    id="Explainer"
    component={Explainer as React.FC<ExplainerProps>}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={{audit: false}}
  />
);
