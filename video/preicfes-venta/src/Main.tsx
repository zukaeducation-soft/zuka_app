// Línea de tiempo única del video de venta (SHOTS es la fuente de verdad).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { Fondo, Logo, entra } from './kit';
import { Gancho, D_GANCHO, Juega, D_JUEGA, Areas, D_AREAS, Mide, D_MIDE, Docente, D_DOCENTE, Gestor, D_GESTOR, Beneficios, D_BENEF, Cierre, D_CIERRE } from './tomas';

export type Shot = { id: string; C: React.FC; dur: number };
export const SHOTS: Shot[] = [
  { id: 'gancho', C: Gancho, dur: D_GANCHO },
  { id: 'juega', C: Juega, dur: D_JUEGA },
  { id: 'areas', C: Areas, dur: D_AREAS },
  { id: 'mide', C: Mide, dur: D_MIDE },
  { id: 'docente', C: Docente, dur: D_DOCENTE },
  { id: 'gestor', C: Gestor, dur: D_GESTOR },
  { id: 'beneficios', C: Beneficios, dur: D_BENEF },
  { id: 'cierre', C: Cierre, dur: D_CIERRE },
];
export const FROM: Record<string, number> = {};
let acc = 0;
for (const s of SHOTS) { FROM[s.id] = acc; acc += s.dur; }
export const TOTAL = acc;

const Marca: React.FC = () => {
  const f = useCurrentFrame();
  const o = Math.min(entra(f, D_GANCHO + D_JUEGA, 14), 1 - entra(f, TOTAL - D_CIERRE - 8, 8));
  return <Logo alto={44} style={{ position: 'absolute', right: 70, top: 48, opacity: o * 0.9 }} />;
};
export const ConFondo: React.FC<{ children: React.ReactNode; desde?: number }> = ({ children, desde = 0 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill><Fondo f={f + desde} />{children}</AbsoluteFill>;
};
// Música: «House Vibez» (Lily J, Mixkit, licencia libre); la mezcla final la hace tools/render.mjs.
export const Main: React.FC<{ bgm?: boolean }> = ({ bgm = true }) => (
  <ConFondo>
    {bgm && <Audio src={staticFile('audio/bgm.mp3')} volume={(f) => 0.55 * interpolate(f, [0, 24, TOTAL - 48, TOTAL - 1], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />}
    {SHOTS.map((s) => (
      <Sequence key={s.id} from={FROM[s.id]} durationInFrames={s.dur}><s.C /></Sequence>
    ))}
    <Marca />
  </ConFondo>
);
