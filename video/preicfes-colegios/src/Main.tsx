// Línea de tiempo única (SHOTS es la fuente de verdad: los cortes y el sonido se derivan de aquí).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from 'remotion';
import { S1Gancho, S1_DURATION } from './shots/S1Gancho';
import { S2Componentes, CAROUSEL_3D_DURATION } from './shots/S2Componentes';
import { S3Explica, SPOTLIGHT_HERO_CARD_DURATION } from './shots/S3Explica';
import { S4Practica, S4_DURATION } from './shots/S4Practica';
import { S5Examen, S5_DURATION } from './shots/S5Examen';
import { S6Simulacro, S6_DURATION } from './shots/S6Simulacro';
import { S7Portal, S7_DURATION } from './shots/S7Portal';
import { S8Docentes, S8_DURATION } from './shots/S8Docentes';
import { S9Cierre, OUTRO_GROUP_PHOTO_LAUNCH_DURATION } from './shots/S9Cierre';

export type Shot = { id: string; C: React.FC; dur: number };
export const SHOTS: Shot[] = [
  { id: 'gancho', C: S1Gancho, dur: S1_DURATION },
  { id: 'componentes', C: S2Componentes, dur: CAROUSEL_3D_DURATION },
  { id: 'explica', C: S3Explica, dur: SPOTLIGHT_HERO_CARD_DURATION },
  { id: 'practica', C: S4Practica, dur: S4_DURATION },
  { id: 'examen', C: S5Examen, dur: S5_DURATION },
  { id: 'simulacro', C: S6Simulacro, dur: S6_DURATION },
  { id: 'portal', C: S7Portal, dur: S7_DURATION },
  { id: 'docentes', C: S8Docentes, dur: S8_DURATION },
  { id: 'cierre', C: S9Cierre, dur: OUTRO_GROUP_PHOTO_LAUNCH_DURATION },
];
export const FROM: Record<string, number> = {};
let acc = 0;
for (const s of SHOTS) { FROM[s.id] = acc; acc += s.dur; }
export const TOTAL = acc;

// Música: «House Vibez» (Lily J, Mixkit, licencia libre sin atribución obligatoria); entra en 0.8 s y sale en los últimos 1.6 s.
export const Main: React.FC<{ bgm?: boolean }> = ({ bgm = true }) => (
  <AbsoluteFill style={{ background: '#f4f6fb' }}>
    {bgm && <Audio src={staticFile('audio/bgm.mp3')} volume={(f) => 0.55 * interpolate(f, [0, 24, TOTAL - 48, TOTAL - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />}
    {SHOTS.map((s) => (
      <Sequence key={s.id} from={FROM[s.id]} durationInFrames={s.dur}>
        <s.C />
      </Sequence>
    ))}
  </AbsoluteFill>
);
