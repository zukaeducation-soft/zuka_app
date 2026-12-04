import React from 'react';
import { Composition } from 'remotion';
import { Main, TOTAL, SHOTS, ConFondo } from './Main';

export const Root: React.FC = () => (
  <>
    <Composition id="PreicfesVenta" component={Main} durationInFrames={TOTAL} fps={30} width={1920} height={1080} defaultProps={{ bgm: true }} />
    {SHOTS.map((s) => (
      <Composition key={s.id} id={'S-' + s.id} component={() => <ConFondo><s.C /></ConFondo>} durationInFrames={s.dur} fps={30} width={1920} height={1080} />
    ))}
  </>
);
