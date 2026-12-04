// Piezas comunes del video de venta: colores de la identidad, fondo, textos, celular con la partida grabada y navegador con cámara.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { loadFont } from '@remotion/fonts';

loadFont({ family: 'Jakarta', url: staticFile('fonts/PlusJakartaSans.woff2'), weight: '200 800', format: 'woff2' });

export const C = { fondo: '#06162E', panel: '#0C2749', borde: '#1B3D6B', tinta: '#F3F7FC', suave: '#B7C7DE', azul: '#0066FF', cian: '#00C9EF', turq: '#00C990', lima: '#78E600', profundo: '#082344' };
export const GRAD = `linear-gradient(100deg, ${C.cian}, ${C.turq} 55%, ${C.lima})`;
export const FONT = 'Jakarta, Arial, sans-serif';
export const W = 1920, H = 1080;

const sale = Easing.bezier(0.16, 1, 0.3, 1);
// 0 → 1 desde el cuadro a, en d cuadros, con llegada suave
export const entra = (f: number, a: number, d = 18) => interpolate(f, [a, a + d], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: sale });
export const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;

// Fondo: azul profundo con dos luces de la gama que se mueven muy despacio y una retícula de puntos.
export const Fondo: React.FC<{ f: number }> = ({ f }) => {
  const a = f / 30;
  return (
    <AbsoluteFill style={{ background: C.fondo, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 1300, height: 1300, left: -420 + Math.sin(a * 0.21) * 90, top: -560 + Math.cos(a * 0.17) * 60, borderRadius: '50%', background: `radial-gradient(circle, ${C.azul}55, transparent 62%)` }} />
      <div style={{ position: 'absolute', width: 1200, height: 1200, right: -420 + Math.cos(a * 0.19) * 80, bottom: -620 + Math.sin(a * 0.23) * 70, borderRadius: '50%', background: `radial-gradient(circle, ${C.turq}3d, transparent 62%)` }} />
      <div style={{ position: 'absolute', inset: 0, opacity: 0.5, backgroundImage: `radial-gradient(${C.borde} 1.5px, transparent 1.6px)`, backgroundSize: '44px 44px', maskImage: 'radial-gradient(ellipse at center, transparent 30%, black 100%)', WebkitMaskImage: 'radial-gradient(ellipse at center, transparent 30%, black 100%)' }} />
    </AbsoluteFill>
  );
};

// Una toma entra y sale con un fundido corto y un leve acercamiento.
export const Toma: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const o = Math.min(entra(f, 0, 10), 1 - entra(f, dur - 8, 8));
  const s = mezcla(1.025, 1, entra(f, 0, 22));
  return <AbsoluteFill style={{ opacity: o, transform: `scale(${s})`, fontFamily: FONT, color: C.tinta }}>{children}</AbsoluteFill>;
};

export const Rotulo: React.FC<{ f: number; a?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ f, a = 0, children, style }) => {
  const t = entra(f, a, 16);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, fontWeight: 700, letterSpacing: 3.5, color: C.cian, opacity: t, transform: `translateY(${(1 - t) * 14}px)`, ...style }}>
      <span style={{ width: 44, height: 5, borderRadius: 3, background: GRAD }} />{children}
    </div>
  );
};

// Título que sube renglón por renglón; lo que va entre *asteriscos* toma el degradado de la marca.
export const Titulo: React.FC<{ f: number; a?: number; lineas: string[]; tam?: number; paso?: number; style?: React.CSSProperties }> = ({ f, a = 0, lineas, tam = 84, paso = 6, style }) => (
  <div style={{ fontSize: tam, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5, ...style }}>
    {lineas.map((l, i) => {
      const t = entra(f, a + i * paso, 20);
      return (
        <div key={i} style={{ overflow: 'hidden', paddingBottom: tam * 0.14, marginBottom: -tam * 0.14 }}>
          <div style={{ transform: `translateY(${(1 - t) * 105}%)`, opacity: t }}>
            {l.split('*').map((p, k) => (k % 2 ? <span key={k} style={{ background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{p}</span> : <span key={k}>{p}</span>))}
          </div>
        </div>
      );
    })}
  </div>
);

export const Texto: React.FC<{ f: number; a?: number; children: React.ReactNode; tam?: number; style?: React.CSSProperties }> = ({ f, a = 0, children, tam = 34, style }) => {
  const t = entra(f, a, 18);
  return <div style={{ fontSize: tam, lineHeight: 1.35, fontWeight: 500, color: C.suave, opacity: t, transform: `translateY(${(1 - t) * 18}px)`, ...style }}>{children}</div>;
};

export const Ficha: React.FC<{ f: number; a?: number; children: React.ReactNode; viva?: boolean; style?: React.CSSProperties }> = ({ f, a = 0, children, viva, style }) => {
  const t = entra(f, a, 16);
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, padding: '14px 24px', borderRadius: 999, fontSize: 26, fontWeight: 700, background: viva ? GRAD : C.panel, color: viva ? C.fondo : C.tinta, border: viva ? 'none' : `2px solid ${C.borde}`, opacity: t, transform: `translateY(${(1 - t) * 16}px) scale(${mezcla(0.94, 1, t)})`, ...style }}>{children}</div>
  );
};

export const Visto: React.FC<{ tam?: number }> = ({ tam = 34 }) => (
  <svg width={tam} height={tam} viewBox="0 0 34 34"><defs><linearGradient id="vg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={C.cian} /><stop offset="1" stopColor={C.lima} /></linearGradient></defs><circle cx="17" cy="17" r="17" fill="url(#vg)" /><path d="M9.5 17.5l5 5 10-11" fill="none" stroke={C.fondo} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// ── celular con una partida grabada cuadro a cuadro ─────────────────────────────────────────────────────────────────────
export type Cuadro = { f: string; x: number; y: number; baja: number };
export type Partida = { w: number; h: number; cuadros: Cuadro[] };
export const Celular: React.FC<{ partida: Partida; f: number; paso: number; esc?: number; style?: React.CSSProperties }> = ({ partida, f, paso, esc = 1.18, style }) => {
  const n = partida.cuadros.length, pos = Math.max(0, Math.min(n - 1, f / paso)), i = Math.floor(pos), k = pos - i;
  const c = partida.cuadros[i], d = partida.cuadros[Math.min(n - 1, i + 1)];
  const x = mezcla(c.x, d.x, k) * esc, y = mezcla(c.y, d.y, k) * esc;
  const fin = f > (n - 14) * paso; // ya comprobó: el dedo se retira
  const w = partida.w * esc, h = partida.h * esc;
  return (
    <div style={{ position: 'absolute', width: w + 28, height: h + 28, borderRadius: 62, background: '#020912', border: `2px solid ${C.borde}`, boxShadow: `0 50px 120px rgba(0,0,0,.55), 0 0 0 10px rgba(255,255,255,.03), 0 0 90px ${C.cian}33`, ...style }}>
      <div style={{ position: 'absolute', left: 14, top: 14, width: w, height: h, borderRadius: 48, overflow: 'hidden', background: C.fondo }}>
        <Img src={staticFile('tex/' + c.f)} style={{ width: w, height: h, display: 'block' }} />
        <div style={{ position: 'absolute', left: x - 30, top: y - 30, width: 60, height: 60, borderRadius: '50%', background: 'rgba(255,255,255,.28)', border: '3px solid rgba(255,255,255,.9)', boxShadow: '0 6px 20px rgba(0,0,0,.45)', transform: `scale(${c.baja ? 0.8 : 1})`, opacity: fin ? 0 : 0.95 }} />
        {c.baja ? <div style={{ position: 'absolute', left: x - 46, top: y - 46, width: 92, height: 92, borderRadius: '50%', border: `3px solid ${C.cian}`, opacity: 0.55 }} /> : null}
      </div>
    </div>
  );
};

// ── navegador con una página alta y una cámara que se mueve por ella ────────────────────────────────────────────────────
// claves: [cuadro, centroX, centroY (px CSS de la página), zoom]
export type Clave = [number, number, number, number];
export const Navegador: React.FC<{ img: string; anchoCss: number; f: number; claves: Clave[]; w?: number; h?: number; url: string; claro?: boolean; style?: React.CSSProperties }> = ({ img, anchoCss, f, claves, w = 1180, h = 740, url, claro, style }) => {
  const ts = claves.map((c) => c[0]);
  const lee = (j: number) => (claves.length === 1 ? claves[0][j] : interpolate(f, ts, claves.map((c) => c[j]), { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1) }));
  const cx = lee(1), cy = lee(2), z = lee(3), k = (w / anchoCss) * z; // px de video por px CSS
  const tx = Math.min(0, Math.max(w - anchoCss * k, w / 2 - cx * k)), ty = Math.min(0, h / 2 - cy * k);
  return (
    <div style={{ position: 'absolute', width: w, height: h + 46, borderRadius: 22, overflow: 'hidden', background: claro ? '#eef2f8' : '#020912', border: `2px solid ${C.borde}`, boxShadow: `0 50px 120px rgba(0,0,0,.55), 0 0 90px ${C.azul}33`, ...style }}>
      <div style={{ height: 46, display: 'flex', alignItems: 'center', gap: 9, padding: '0 18px', background: '#0a1c36', borderBottom: `1px solid ${C.borde}` }}>
        {['#ff5f57', '#febc2e', '#28c840'].map((c) => <span key={c} style={{ width: 13, height: 13, borderRadius: '50%', background: c, opacity: 0.85 }} />)}
        <span style={{ marginLeft: 16, flex: 1, height: 28, borderRadius: 14, background: '#06162E', color: C.suave, fontSize: 16, fontWeight: 500, display: 'flex', alignItems: 'center', padding: '0 16px' }}>{url}</span>
      </div>
      <div style={{ position: 'relative', width: w, height: h, overflow: 'hidden' }}>
        <Img src={staticFile('tex/' + img)} style={{ position: 'absolute', left: 0, top: 0, width: anchoCss * k, transform: `translate(${tx}px, ${ty}px)`, transformOrigin: '0 0' }} />
      </div>
    </div>
  );
};

// Lista de ideas que se encienden una tras otra (la activa va con borde en degradado).
export const Ideas: React.FC<{ f: number; items: { a: number; t: string; s?: string }[]; style?: React.CSSProperties }> = ({ f, items, style }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 18, ...style }}>
    {items.map((it, i) => {
      const t = entra(f, it.a, 16), sig = items[i + 1], viva = f >= it.a && (!sig || f < sig.a);
      return (
        <div key={i} style={{ opacity: t * (viva ? 1 : 0.55), transform: `translateX(${(1 - t) * -26}px)`, padding: 2, borderRadius: 22, background: viva ? GRAD : C.borde }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '18px 22px', borderRadius: 20, background: C.panel }}>
            <Visto tam={38} />
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.2 }}>{it.t}</div>
              {it.s ? <div style={{ fontSize: 21, fontWeight: 500, color: C.suave, marginTop: 4 }}>{it.s}</div> : null}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

export const Logo: React.FC<{ alto?: number; style?: React.CSSProperties }> = ({ alto = 56, style }) => <Img src={staticFile('tex/logo-dark.svg')} style={{ height: alto, ...style }} />;
