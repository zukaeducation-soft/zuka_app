// S8 · acompañamiento docente — plano tipográfico propio (no hay pantalla de la app que lo muestre): el titular entra palabra
// por palabra, cuatro tarjetas suben una tras otra con resorte (damping 18, sin rebote: tono de educación) y en cada una se
// dibuja su marca de verificación; abajo entra la foto real de estudiantes (brand/estudiantes). Quietud final ≥ 30f.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { EASE, FONT, ramp } from '../fx/Polish';
import { LOOKS, Stage, TextReveal, alpha, springAt, type } from '../fx/Look';

export const S8_DURATION = 165;
const L = LOOKS.zukaLight;

const ROWS = [
  { head: 'Diagnóstico y metas', sub: 'para cada estudiante' },
  { head: 'Asesorías presenciales', sub: 'los sábados, cada 15 días' },
  { head: 'Simulacros guiados', sub: 'asignados por el docente' },
  { head: 'Informe mensual', sub: 'del rendimiento, para el colegio' },
];
const ROW0 = 22, ROW_GAP = 10;

const Check: React.FC<{ k: number }> = ({ k }) => (
  <div style={{ width: 72, height: 72, borderRadius: 36, flex: 'none', background: alpha(L.accent, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke={L.accent} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" pathLength={1} strokeDasharray="1 1" strokeDashoffset={(1 - k).toFixed(4)} />
    </svg>
  </div>
);

export const S8Docentes: React.FC = () => {
  const f = useCurrentFrame();
  const photo = ramp(f, 92, 22, EASE.smooth);
  return (
    <AbsoluteFill>
      <Stage look={L} keyLight={{ x: 0.3, y: 0.05 }} fill={{ x: 0.9, y: 0.9 }} intensity={0.7} />
      <div style={{ position: 'absolute', left: 90, top: 170, fontFamily: FONT.sans, fontSize: 44, fontWeight: 700, letterSpacing: '0.14em', color: L.accent2, opacity: ramp(f, 0, 12, EASE.out) }}>
        ACOMPAÑAMIENTO DE ZUKA
      </div>
      <div style={{ position: 'absolute', left: 90, right: 80, top: 236 }}>
        <div style={{ ...type(96, 700), color: L.ink }}><TextReveal text="Dos docentes" by="word" variant="rise" start={4} each={18} gap={3} /></div>
        <div style={{ ...type(96, 700), color: L.ink, marginTop: 8 }}><TextReveal text="con su grupo." by="word" variant="rise" start={16} each={18} gap={3} /></div>
      </div>
      <div style={{ position: 'absolute', left: 90, right: 90, top: 520, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {ROWS.map((r, i) => {
          const t0 = ROW0 + i * ROW_GAP;
          const s = f < t0 ? 0 : springAt(f, t0, { damping: 18, stiffness: 170 });
          const k = ramp(f, t0 + 8, 12, EASE.smooth);
          return (
            <div key={r.head} style={{ display: 'flex', alignItems: 'center', gap: 30, padding: '26px 34px', borderRadius: 30, background: '#ffffff',
              boxShadow: `0 0 0 1.5px ${L.line}, 0 18px 40px -22px ${alpha(L.shadow, 0.35)}`,
              opacity: Math.min(1, s * 1.6), transform: `translateY(${((1 - s) * 44).toFixed(2)}px)` }}>
              <Check k={k} />
              <div>
                <div style={{ ...type(48, 650), color: L.ink }}>{r.head}</div>
                <div style={{ fontFamily: FONT.sans, fontSize: 36, fontWeight: 500, color: L.ink2, marginTop: 6 }}>{r.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 90, top: 1290, width: 900, height: 520, borderRadius: 36, overflow: 'hidden',
        boxShadow: `0 0 0 1.5px ${L.line}, 0 30px 60px -30px ${alpha(L.shadow, 0.45)}`,
        opacity: photo, transform: `translateY(${((1 - photo) * 40).toFixed(2)}px)` }}>
        <Img src={staticFile('tex/estudiantes.png')} style={{ width: 900, height: 520, objectFit: 'cover', objectPosition: '50% 40%',
          transform: `scale(${(1.06 - 0.06 * ramp(f, 92, 73, EASE.smooth)).toFixed(4)})` }} />
      </div>
    </AbsoluteFill>
  );
};
