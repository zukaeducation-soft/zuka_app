// Las ocho tomas del video de venta de Zuka Preicfes para colegios (1920 × 1080, 30 fps).
import React from 'react';
import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { C, GRAD, Toma, Rotulo, Titulo, Texto, Ficha, Visto, Celular, Navegador, Ideas, Logo, entra, mezcla, Partida } from './kit';
import juegos from '../public/tex/juegos.json';

const J = juegos as unknown as Record<string, Partida>;

// ── 1 · gancho ──────────────────────────────────────────────────────────────────────────────────────────────────────────
export const D_GANCHO = 140;
export const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const r = entra(f, 30, 26);
  return (
    <Toma dur={D_GANCHO}>
      <Logo alto={64} style={{ position: 'absolute', left: 120, top: 96, opacity: entra(f, 0, 14) }} />
      <div style={{ position: 'absolute', left: 120, top: 300, width: 1150 }}>
        <Rotulo f={f} a={6}>PREICFES SABER 11 · PARA SU COLEGIO</Rotulo>
        <Titulo f={f} a={14} tam={104} paso={9} lineas={['¿Y si prepararse', 'para el examen', 'fuera como *jugar*?']} style={{ marginTop: 30 }} />
        <Texto f={f} a={62} tam={38} style={{ marginTop: 40 }}>Sus estudiantes aprenden haciendo. Usted ve el avance en vivo.</Texto>
      </div>
      <Img src={staticFile('tex/hola.webp')} style={{ position: 'absolute', right: 110, bottom: 120, width: 520, opacity: r, transform: `translateY(${(1 - r) * 60 + Math.sin(f / 14) * 8}px) rotate(${Math.sin(f / 20) * 1.5}deg)`, filter: `drop-shadow(0 40px 60px rgba(0,0,0,.5)) drop-shadow(0 0 60px ${C.cian}55)` }} />
    </Toma>
  );
};

// ── 2 · el estudiante juega: tres partidas grabadas en la app ──────────────────────────────────────────────────────────
const PARTIDAS = [
  { k: 'vela', paso: 3, lado: 'der', tema: 'Funciones lineales', titulo: ['Aprenden', '*haciendo*'], texto: 'Baja la llama con el dedo y la gráfica se dibuja sola.', fichas: ['Sin memorizar fórmulas', 'La cuenta la escribe la app'] },
  { k: 'pitagoras', paso: 2, lado: 'izq', tema: 'Geometría', titulo: ['Tocan, arrastran', 'y *descubren*'], texto: 'Estira los catetos y ve crecer el cuadrado de la hipotenusa.', fichas: ['Cientos de juegos distintos', 'Una pista en cada ejercicio'] },
  { k: 'arco', paso: 2, lado: 'der', tema: 'Funciones cuadráticas', titulo: ['Y entienden', 'el *porqué*'], texto: 'Cada respuesta se explica. Si falla, la app le muestra por qué.', fichas: ['El error enseña', 'Avanza a su ritmo'] },
];
const durPartida = (p: (typeof PARTIDAS)[number]) => J[p.k].cuadros.length * p.paso + 16;
export const D_JUEGA = PARTIDAS.reduce((a, p) => a + durPartida(p), 0);
const UnaPartida: React.FC<{ p: (typeof PARTIDAS)[number]; n: number }> = ({ p, n }) => {
  const f = useCurrentFrame(), dur = durPartida(p), der = p.lado === 'der';
  const t = entra(f, 0, 24), ancho = 390 * 1.18 + 28;
  const x = der ? 1920 - 170 - ancho : 170;
  return (
    <Toma dur={dur}>
      <div style={{ position: 'absolute', left: der ? 130 : 800, top: 250, width: 960 }}>
        <Rotulo f={f} a={2}>EL ESTUDIANTE · {n} DE 3</Rotulo>
        <Titulo f={f} a={8} tam={104} lineas={p.titulo} style={{ marginTop: 26 }} />
        <Texto f={f} a={26} tam={36} style={{ marginTop: 30, maxWidth: 820 }}>{p.texto}</Texto>
        <div style={{ display: 'flex', gap: 16, marginTop: 40, flexWrap: 'wrap' }}>
          {p.fichas.map((s, i) => <Ficha key={s} f={f} a={44 + i * 8} viva={i === 0}>{s}</Ficha>)}
        </div>
      </div>
      <div style={{ position: 'absolute', left: x, top: 52, transform: `translateY(${(1 - t) * 90}px) rotate(${(1 - t) * (der ? 3 : -3)}deg)`, opacity: t }}>
        <Celular partida={J[p.k]} f={f - 14} paso={p.paso} style={{ left: 0, top: 0 }} />
        <div style={{ position: 'absolute', ...(der ? { right: ancho + 18 } : { left: ancho + 18 }), top: 44, padding: '12px 22px', borderRadius: 16, background: C.panel, border: `2px solid ${C.borde}`, fontSize: 22, fontWeight: 700, color: C.lima, whiteSpace: 'nowrap', opacity: entra(f, 30, 14), boxShadow: '0 20px 40px rgba(0,0,0,.4)' }}>{p.tema}</div>
      </div>
    </Toma>
  );
};
export const Juega: React.FC = () => {
  let a = 0;
  return (
    <AbsoluteFill>
      {PARTIDAS.map((p, i) => { const d = durPartida(p), el = <Sequence key={p.k} from={a} durationInFrames={d}><UnaPartida p={p} n={i + 1} /></Sequence>; a += d; return el; })}
    </AbsoluteFill>
  );
};

// ── 3 · las cinco pruebas ──────────────────────────────────────────────────────────────────────────────────────────────
export const D_AREAS = 165;
const AREAS: [string, number, string][] = [['Matemáticas', 56, C.cian], ['Lectura Crítica', 27, C.turq], ['Sociales y Ciudadanas', 33, C.lima], ['Ciencias Naturales', 44, C.cian], ['Inglés', 30, C.turq]];
const CIFRAS: [number, string][] = [[190, 'lecciones'], [12, 'laboratorios virtuales'], [3, 'simulacros completos'], [5, 'libros digitales']];
export const Areas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Toma dur={D_AREAS}>
      <div style={{ position: 'absolute', left: 120, top: 120, right: 120 }}>
        <Rotulo f={f} a={2}>TODO EL EXAMEN</Rotulo>
        <Titulo f={f} a={8} tam={88} lineas={['Las *5 pruebas* del Saber 11, completas']} style={{ marginTop: 22 }} />
      </div>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 400, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24 }}>
        {AREAS.map(([n, l, col], i) => {
          const t = entra(f, 26 + i * 7, 20), num = Math.round(l * entra(f, 30 + i * 7, 30));
          return (
            <div key={n} style={{ height: 290, borderRadius: 28, background: C.panel, border: `2px solid ${C.borde}`, padding: 30, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: t, transform: `translateY(${(1 - t) * 50}px)`, boxShadow: '0 30px 60px rgba(0,0,0,.3)' }}>
              <div style={{ width: 62, height: 8, borderRadius: 4, background: col }} />
              <div>
                <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1, color: col, fontVariantNumeric: 'tabular-nums' }}>{num}</div>
                <div style={{ fontSize: 22, fontWeight: 600, color: C.suave, marginTop: 4 }}>lecciones</div>
              </div>
              <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.15 }}>{n}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 760, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
        {CIFRAS.map(([n, s], i) => {
          const t = entra(f, 78 + i * 7, 18);
          return (
            <div key={s} style={{ display: 'flex', alignItems: 'baseline', gap: 16, opacity: t, transform: `translateY(${(1 - t) * 24}px)` }}>
              <span style={{ fontSize: 84, fontWeight: 800, background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{n}</span>
              <span style={{ fontSize: 28, fontWeight: 600, color: C.tinta, lineHeight: 1.15 }}>{s}</span>
            </div>
          );
        })}
      </div>
    </Toma>
  );
};

// ── 4 · mide como el examen ────────────────────────────────────────────────────────────────────────────────────────────
export const D_MIDE = 165;
export const Mide: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [24, 96], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => 1 - Math.pow(1 - t, 3) });
  const antes = 248, ahora = 342, v = Math.round(mezcla(antes, ahora, p)), R = 250, L = Math.PI * R;
  const arco = (frac: number, col: string, ancho: number, op = 1) => <path d={`M 50 300 A ${R} ${R} 0 0 1 550 300`} fill="none" stroke={col} strokeWidth={ancho} strokeLinecap="round" strokeDasharray={`${L * frac} ${L}`} opacity={op} />;
  return (
    <Toma dur={D_MIDE}>
      <div style={{ position: 'absolute', left: 120, top: 210, width: 880 }}>
        <Rotulo f={f} a={2}>DIAGNÓSTICO Y SIMULACROS</Rotulo>
        <Titulo f={f} a={8} tam={96} lineas={['Se mide', '*como el examen*']} style={{ marginTop: 26 }} />
        <Texto f={f} a={28} tam={34} style={{ marginTop: 28, maxWidth: 780 }}>Cada estudiante sabe en qué nivel está y qué le falta para subir.</Texto>
        <Ideas f={f} style={{ marginTop: 40, width: 760 }} items={[
          { a: 40, t: 'Diagnóstico de entrada', s: 'Nivel por prueba y plan semanal para cada uno' },
          { a: 66, t: '3 simulacros con reloj', s: '5 pruebas y 120 preguntas en formato real' },
          { a: 92, t: 'Puntaje global de 0 a 500', s: 'Con la revisión explicada de cada pregunta' },
        ]} />
      </div>
      <div style={{ position: 'absolute', right: 150, top: 250, width: 600, opacity: entra(f, 14, 20) }}>
        <svg width="600" height="340" viewBox="0 0 600 340">
          <defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={C.azul} /><stop offset="0.5" stopColor={C.cian} /><stop offset="1" stopColor={C.lima} /></linearGradient></defs>
          {arco(1, C.borde, 34)}
          {arco(antes / 500, C.suave, 34, 0.35)}
          {arco(v / 500, 'url(#mg)', 34)}
        </svg>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 130, textAlign: 'center' }}>
          <div style={{ fontSize: 170, fontWeight: 800, lineHeight: 1, letterSpacing: -4, fontVariantNumeric: 'tabular-nums' }}>{v}</div>
          <div style={{ fontSize: 28, fontWeight: 600, color: C.suave, marginTop: 6 }}>puntaje global · sobre 500</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 24, fontWeight: 700, color: C.suave, padding: '0 28px' }}><span>0</span><span>500</span></div>
        <div style={{ textAlign: 'center', marginTop: 44 }}>
          <Ficha f={f} a={100} viva>De {antes} a {ahora}: el avance se ve</Ficha>
          <div style={{ fontSize: 18, color: C.suave, marginTop: 14, opacity: entra(f, 108, 14) * 0.8 }}>Cifras de ejemplo</div>
        </div>
      </div>
    </Toma>
  );
};

// ── 5 · el docente ─────────────────────────────────────────────────────────────────────────────────────────────────────
export const D_DOCENTE = 300;
export const Docente: React.FC = () => {
  const f = useCurrentFrame(), t = entra(f, 4, 26);
  return (
    <Toma dur={D_DOCENTE}>
      <div style={{ position: 'absolute', left: 80, top: 140, width: 540 }}>
        <Rotulo f={f} a={2}>EL DOCENTE</Rotulo>
        <Titulo f={f} a={8} tam={70} lineas={['Sabe *quién*', 'necesita apoyo,', '*hoy*']} style={{ marginTop: 22 }} />
        <Ideas f={f} style={{ marginTop: 36 }} items={[
          { a: 30, t: 'Avance del grupo en vivo', s: 'Minutos, lecciones y aciertos' },
          { a: 96, t: 'Alertas tempranas', s: 'Quién se quedó atrás o dejó de entrar' },
          { a: 168, t: 'Su salón de un vistazo', s: 'Cada punto es un estudiante' },
          { a: 236, t: 'Grupos por nivel', s: 'Con el diagnóstico de entrada' },
        ]} />
      </div>
      <div style={{ position: 'absolute', left: 660, top: 122, opacity: t, transform: `translateX(${(1 - t) * 80}px)` }}>
        <Navegador img="docente.jpg" anchoCss={1430} f={f} url="zuka · portal del docente" claro style={{ left: 0, top: 0 }} w={1190} h={790}
          claves={[[0, 715, 480, 1], [78, 715, 480, 1], [104, 1015, 640, 1.8], [156, 1015, 660, 1.8], [182, 820, 2180, 1.2], [228, 820, 2200, 1.2], [252, 820, 2600, 1.2], [300, 820, 2630, 1.2]]} />
      </div>
    </Toma>
  );
};

// ── 6 · el gestor del colegio ──────────────────────────────────────────────────────────────────────────────────────────
export const D_GESTOR = 300;
export const Gestor: React.FC = () => {
  const f = useCurrentFrame(), t = entra(f, 4, 26);
  return (
    <Toma dur={D_GESTOR}>
      <div style={{ position: 'absolute', left: 70, top: 122, opacity: t, transform: `translateX(${(1 - t) * -80}px)` }}>
        <Navegador img="gestor.jpg" anchoCss={1430} f={f} url="zuka · panel de gestión del colegio" style={{ left: 0, top: 0 }} w={1190} h={790}
          claves={[[0, 715, 480, 1], [72, 715, 480, 1], [98, 820, 300, 1.35], [146, 840, 300, 1.35], [172, 660, 730, 1.7], [222, 980, 730, 1.7], [248, 700, 1540, 1.45], [300, 760, 1600, 1.45]]} />
      </div>
      <div style={{ position: 'absolute', left: 1310, top: 140, width: 540 }}>
        <Rotulo f={f} a={2}>EL COLEGIO</Rotulo>
        <Titulo f={f} a={8} tam={70} lineas={['Todo el grado', 'en *un solo*', '*panel*']} style={{ marginTop: 22 }} />
        <Ideas f={f} style={{ marginTop: 36 }} items={[
          { a: 30, t: 'Indicadores del colegio', s: 'Activos, avance y estudiantes en riesgo' },
          { a: 92, t: 'Sus servicios, claros', s: 'Cupos, vigencia y equipo docente' },
          { a: 166, t: 'Evolución en simulacros', s: 'Frente al promedio nacional' },
          { a: 242, t: 'Ranking e informe', s: 'Listo para exportar' },
        ]} />
      </div>
    </Toma>
  );
};

// ── 7 · beneficios ─────────────────────────────────────────────────────────────────────────────────────────────────────
export const D_BENEF = 200;
const BENEF: [string, string][] = [
  ['Aprenden haciendo', 'Juegos y simulaciones en vez de guías para memorizar'],
  ['Las 5 pruebas, completas', '190 lecciones desde cero, con libros digitales'],
  ['Medición real', 'Diagnóstico y simulacros con puntaje de 0 a 500'],
  ['Seguimiento por estudiante', 'El docente ve avance, alertas y niveles'],
  ['Panel para directivos', 'Resultados del grado e informes para exportar'],
  ['Acompañamiento de Zuka', 'Capacitación al colegio y apoyo durante el proceso'],
];
export const Beneficios: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Toma dur={D_BENEF}>
      <div style={{ position: 'absolute', left: 120, top: 110, right: 120 }}>
        <Rotulo f={f} a={2}>POR QUÉ ZUKA</Rotulo>
        <Titulo f={f} a={8} tam={88} lineas={['Lo que gana *su colegio*']} style={{ marginTop: 22 }} />
      </div>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 340, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 26 }}>
        {BENEF.map(([a, b], i) => {
          const t = entra(f, 24 + i * 9, 20);
          return (
            <div key={a} style={{ height: 230, borderRadius: 28, background: C.panel, border: `2px solid ${C.borde}`, padding: 32, opacity: t, transform: `translateY(${(1 - t) * 44}px) scale(${mezcla(0.96, 1, t)})`, boxShadow: '0 30px 60px rgba(0,0,0,.3)' }}>
              <Visto tam={46} />
              <div style={{ fontSize: 36, fontWeight: 800, marginTop: 18, lineHeight: 1.12 }}>{a}</div>
              <div style={{ fontSize: 24, fontWeight: 500, color: C.suave, marginTop: 10, lineHeight: 1.3 }}>{b}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 120, right: 120, top: 890, display: 'flex', gap: 16, justifyContent: 'center' }}>
        <Ficha f={f} a={96} viva>En celular, tablet o computador</Ficha>
        <Ficha f={f} a={104}>Entran con un código, sin instalar nada</Ficha>
      </div>
    </Toma>
  );
};

// ── 8 · cierre ─────────────────────────────────────────────────────────────────────────────────────────────────────────
export const D_CIERRE = 185;
export const Cierre: React.FC = () => {
  const f = useCurrentFrame(), r = entra(f, 16, 26), raya = entra(f, 40, 30);
  return (
    <AbsoluteFill style={{ opacity: entra(f, 0, 12), fontFamily: 'Jakarta, Arial, sans-serif', color: C.tinta }}>
      <div style={{ position: 'absolute', left: 150, top: 230, width: 1050 }}>
        <Logo alto={150} style={{ opacity: entra(f, 4, 18), transform: `scale(${mezcla(0.9, 1, entra(f, 4, 26))})`, transformOrigin: '0 50%' }} />
        <Titulo f={f} a={20} tam={84} lineas={['Preicfes Saber 11', '*para su colegio*']} style={{ marginTop: 44 }} />
        <div style={{ width: 520 * raya, height: 6, borderRadius: 3, background: GRAD, marginTop: 34 }} />
        <Texto f={f} a={50} tam={40} style={{ marginTop: 30, color: C.tinta, fontWeight: 600 }}>Te acercamos a tus sueños</Texto>
        <div style={{ display: 'flex', gap: 18, marginTop: 44 }}>
          <Ficha f={f} a={70} viva style={{ fontSize: 34, padding: '20px 36px' }}>Pida su propuesta</Ficha>
          <Ficha f={f} a={80} style={{ fontSize: 34, padding: '20px 36px' }}>WhatsApp 324 354 6355</Ficha>
        </div>
      </div>
      <Img src={staticFile('tex/gana.webp')} style={{ position: 'absolute', right: 130, bottom: 150, width: 560, opacity: r, transform: `translateY(${(1 - r) * 70 + Math.sin(f / 15) * 8}px)`, filter: `drop-shadow(0 40px 60px rgba(0,0,0,.5)) drop-shadow(0 0 70px ${C.lima}44)` }} />
    </AbsoluteFill>
  );
};
