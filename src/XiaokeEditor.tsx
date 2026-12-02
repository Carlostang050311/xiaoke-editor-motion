import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C} from './theme';
import {SketchDefs} from './ui/Sketch';
import {useFonts} from './fonts';
import {interpolate, useCurrentFrame} from 'remotion';
import {Intro} from './scenes/Intro';
import {Editor} from './scenes/Editor';
import {Outro} from './scenes/Outro';

const Paper: React.FC = () => (
  <>
    <AbsoluteFill style={{background: C.paper}} />
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(120% 90% at 50% 40%, rgba(255,252,244,0.55) 0%, rgba(214,196,175,0.42) 100%)',
      }}
    />
    {/* paper grain */}
    <AbsoluteFill style={{opacity: 0.09, mixBlendMode: 'multiply', filter: 'url(#paperGrain)'}} />
    <AbsoluteFill
      style={{
        background:
          'repeating-linear-gradient(90deg, rgba(120,100,80,0.035) 0 1px, transparent 1px 4px)',
        opacity: 0.5,
      }}
    />
    {/* soft vignette */}
    <AbsoluteFill
      style={{
        background: 'radial-gradient(100% 80% at 50% 45%, transparent 55%, rgba(120,96,72,0.16) 100%)',
      }}
    />
  </>
);

const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 20, 40], [0, 0.62, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: `rgba(255,250,240,${o})`, pointerEvents: 'none'}} />;
};

export const XiaokeEditor: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill>
      <SketchDefs />
      <Paper />
      <Sequence from={0} durationInFrames={62} name="terminal">
        <Intro />
      </Sequence>
      <Sequence from={58} durationInFrames={740} name="editor">
        <Editor />
      </Sequence>
      <Sequence from={788} durationInFrames={112} name="outro">
        <Outro />
      </Sequence>
      <Sequence from={768} durationInFrames={48} name="flash">
        <Flash />
      </Sequence>
    </AbsoluteFill>
  );
};
