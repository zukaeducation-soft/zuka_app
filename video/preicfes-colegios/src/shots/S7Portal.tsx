// S7 · portal del colegio — radial-ripple-phone-chips (demos/effects/radial-ripple-phone-chips/RadialRipplePhoneChips.tsx)
// adaptado a vertical, tema claro y al portal de la institución (captura real del portal de ejemplo, datos inventados). Cuatro anillos concéntricos respiran desfasados (1.7 rad entre capas), el celular sube
// 90px y se asienta con su sombra, el feed real (cuatro curiosidades capturadas de la app) avanza a velocidad constante
// —es reproducción automática, sin curva— y dos fichas salen con resorte (damping 13) desde los bordes del celular, 30f una de
// otra, y solo después empiezan a flotar ±8px. Cierre con el rótulo en la parte baja.
import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { EASE, FONT, ramp } from '../fx/Polish';
import { LOOKS, Stage, TextReveal, alpha, springAt, type } from '../fx/Look';
import layout from '../../public/tex/layout.json';

export const S7_DURATION = 180;
const L = LOOKS.zukaLight;
const DUR = S7_DURATION;
const ACCENT = L.accent2;
const SANS = FONT.sans;
const RINGS = [
  { size: 2400, color: '#f4f6fb' },
  { size: 1900, color: '#edf1f9' },
  { size: 1420, color: '#e5ebf7' },
  { size: 960, color: '#dde5f5' },
].map((r, i) => ({ ...r, phase: i * 1.7 }));
const SW = 470, SH = SW * 844 / 390; // pantalla
const FRAME = 12, BLACK = 9;
const PW = SW + 2 * (FRAME + BLACK), PH = SH + 2 * (FRAME + BLACK);
const PX = (1080 - PW) / 2, PY = 960 - PH / 2;
const K = SW / 390; // px de pantalla por px CSS del portal
const PAGE_H = layout['portal-gestor'].h * K;

const ChipIcon: React.FC<{ kind: 'heart' | 'chart' }> = ({ kind }) => (
  <div style={{ width: 64, height: 64, borderRadius: 32, flex: 'none', background: kind === 'heart' ? ACCENT : L.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `inset 0 1px 0 ${alpha('#ffffff', 0.3)}` }}>
    <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      {kind === 'heart' ? <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
        : <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>}
    </svg>
  </div>
);

export const S7Portal: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / (DUR - 1);
  const rise = ramp(f, 0, 26, EASE.snappy);
  const phoneY = (1 - rise) * 90;
  const phoneOp = Math.min(1, rise * 2.2);
  const scrollP = Math.min(1, Math.max(0, (t - 0.08) / 0.9));
  const scrollY = -(PAGE_H * 0.72 - SH) * EASE.smooth(Math.min(1, Math.max(0, (t - 0.18) / 0.74)));
  const chip = (t0: number, ph: number, side: -1 | 1): React.CSSProperties => {
    const s = springAt(f, t0, { damping: 13, stiffness: 190 });
    const slide = ramp(f, t0, 20, EASE.snappy);
    const floatIn = ramp(f, t0 + 18, 24, EASE.smooth);
    const fl = Math.sin(t * Math.PI * 2 * 2 + ph) * 8 * floatIn;
    return {
      opacity: Math.min(1, Math.max(0, (f - t0) / 5)),
      transform: `translateX(${(side * (1 - slide) * -28).toFixed(2)}px) translateY(${fl.toFixed(2)}px) scale(${(0.8 + 0.2 * s).toFixed(4)})`,
      transformOrigin: side < 0 ? 'right center' : 'left center',
    };
  };
  const chipBase: React.CSSProperties = {
    position: 'absolute', display: 'flex', alignItems: 'center', gap: 20, padding: '14px 36px 14px 14px', borderRadius: 999,
    background: 'linear-gradient(180deg, #ffffff 0%, #f4f6fb 100%)', color: L.ink, whiteSpace: 'nowrap', ...type(44, 650), letterSpacing: '-0.01em',
    boxShadow: `inset 0 1px 0 #ffffff, 0 0 0 1.5px ${L.line}, 0 3px 6px ${alpha(L.shadow, 0.12)}, 0 30px 60px -16px ${alpha(L.shadow, 0.35)}`,
  };
  const wordmark = 96;
  return (
    <div style={{ width: 1080, height: 1920, position: 'relative', overflow: 'hidden' }}>
      <Stage look={L} keyLight={{ x: 0.4, y: 0.0 }} fill={null} vignette={0.45}>
        {RINGS.map(({ size, color, phase }, i) => (
          <div key={i} style={{ position: 'absolute', left: 540 - size / 2, top: 1010 - size / 2, width: size, height: size, borderRadius: '50%',
            background: `linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 40%), ${color}`,
            boxShadow: `inset 0 2px 0 #ffffff, 0 0 0 1.5px ${alpha(L.accent, 0.08)}, 0 10px 40px ${alpha(L.shadow, 0.05 + i * 0.02)}`,
            transform: `scale(${(1 + 0.06 * Math.sin(t * Math.PI * 2 * 1.5 + phase)).toFixed(5)})` }} />
        ))}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 40% 34% at 50% 52%, rgba(11,94,215,0.14) 0%, rgba(11,94,215,0) 100%)' }} />
      </Stage>
      {/* titular */}
      <div style={{ position: 'absolute', left: 90, top: 110, fontFamily: SANS, color: L.ink, opacity: ramp(f, 0, 12, EASE.out) }}>
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: '0.14em', color: L.accent2 }}>PORTAL DEL COLEGIO</div>
        <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.0 }}>Todo a la vista</div>
      </div>
      {/* celular */}
      <div style={{ position: 'absolute', left: PX, top: PY, width: PW, height: PH, transform: `translateY(${phoneY.toFixed(2)}px)`, opacity: phoneOp }}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: 86, boxShadow: `0 4px 10px ${alpha(L.shadow, 0.18)}, 0 ${40 + (1 - rise) * 30}px ${80 + (1 - rise) * 40}px -20px ${alpha(L.shadow, 0.4)}, 0 90px 140px -40px ${alpha(L.shadow, 0.25)}` }} />
        {[{ side: -1, y: 240, h: 80 }, { side: -1, y: 340, h: 80 }, { side: 1, y: 290, h: 130 }].map((b, i) => (
          <div key={i} style={{ position: 'absolute', top: b.y, width: 6, height: b.h, borderRadius: 3, left: b.side < 0 ? -4 : PW - 2, background: 'linear-gradient(90deg, #3a4170, #8a93c8, #3a4170)' }} />
        ))}
        <div style={{ position: 'absolute', inset: 0, borderRadius: 86, padding: FRAME, background: 'linear-gradient(145deg, #a9b2e6 0%, #4c5590 30%, #8d97d0 55%, #343b6a 80%, #7f89c4 100%)',
          boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,0.35), inset 0 0 0 3px rgba(10,12,30,0.35)' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 72, background: '#05060c', padding: BLACK, boxSizing: 'border-box' }}>
            <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 62, background: '#f4f6fb', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, width: SW, transform: `translateY(${scrollY.toFixed(2)}px)` }}>
                <Img src={staticFile('tex/portal-gestor.png')} style={{ display: 'block', width: SW, height: PAGE_H }} />
              </div>
              <div style={{ position: 'absolute', left: '50%', top: 16, width: 140, height: 40, marginLeft: -70, borderRadius: 20, background: '#05060c' }} />
              <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(118deg, rgba(255,255,255,0) 32%, rgba(255,255,255,0.08) 44%, rgba(255,255,255,0) 56%)' }} />
            </div>
          </div>
        </div>
      </div>
      {/* fichas */}
      <div style={{ ...chipBase, top: PY - 104, left: 90, ...chip(37, 0, -1) }}><ChipIcon kind="chart" />Avance de cada estudiante</div>
      <div style={{ ...chipBase, top: PY + PH + 26, right: 90, ...chip(67, 1.8, 1) }}><ChipIcon kind="heart" />Metas e informes</div>
      {/* rótulo de cierre */}
      <div style={{ position: 'absolute', left: 90, right: 90, top: PY + PH + 150, color: L.ink, fontFamily: SANS, fontSize: 58, fontWeight: 500, lineHeight: 1.1 }}>
        <div><TextReveal text="El gestor ve el avance" by="word" variant="rise" start={wordmark} each={18} gap={3} /></div>
        <div><TextReveal text="sin esperar el informe." by="word" variant="rise" start={wordmark + 8} each={18} gap={3} /></div>
      </div>
    </div>
  );
};
