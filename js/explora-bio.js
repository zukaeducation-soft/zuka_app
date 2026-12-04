// Ilustraciones naturalistas de seres vivos para las explicaciones de biología (pedido del 2026-12-03: «lo más reales posibles»).
//   BIO.<nombre>(opciones)            el dibujo, centrado en (0, 0), mirando a la derecha, en una caja de unos 44 × 34
//   BIO.en(x, y, s, nombre, opciones) el mismo dibujo puesto en (x, y) a escala s
// Son cadenas de SVG hechas por código: anatomía reconocible, colores naturales (los únicos colores escritos son los de este
// archivo), volumen con degradados, luz de arriba a la izquierda, ojo con brillo y sombra de contacto. Cada figura va en un
// <g class="xlab" data-bio> (el boceto a mano y el robot de la gama no la tocan; el motor VIVA la hace entrar entera) y trae sus propios degradados, con ids estables
// `bio-…` que dependen solo del color: si dos figuras repiten uno, es el mismo. Las variantes de color son un parámetro
// (`BIO.pez('rojo')`, `BIO.flor({ v: 'rosada', tallo: 19 })`), nunca una clase. Sin texto. Va después de explora-lab.js.
const BIO = (() => {
  const n = x => Math.round(x * 100) / 100;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hex = c => `#${c.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('')}`;
  const mez = (a, b, t) => { const p = rgb(a), q = rgb(b); return hex(p.map((x, i) => x + (q[i] - x) * t)); };
  const claro = (c, t = 0.35) => mez(c, '#ffffff', t), oscuro = (c, t = 0.35) => mez(c, '#14110f', t);
  const op = o => (typeof o === 'string' ? { v: o } : o || {});
  // Gira los pares «x y» de un trazado escrito con órdenes absolutas (M, L, C, Q): así la luz no gira con la pieza.
  const giro = (d, g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${n(x * c - y * s)} ${n(+x * s + y * c)}`); };

  // ------------------------------------------------------------------------------------------------------ piezas
  const P = (d, fill, o = 1, extra = '') => `<path d="${d}" fill="${fill}"${o < 1 ? ` opacity="${o}"` : ''} ${extra}/>`;
  const L = (d, c, w = 0.6, o = 1, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''} ${extra}/>`;
  // Óvalo como trazado (con giro g en grados): las figuras no usan <circle> ni <ellipse>, solo trazados en su propio sistema.
  const ov = (x, y, rx, ry = rx, g = 0) => { const a = g * Math.PI / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a), r = `A${n(rx)} ${n(ry)} ${g} 1 0 `; return `M${n(x - dx)} ${n(y - dy)}${r}${n(x + dx)} ${n(y + dy)}${r}${n(x - dx)} ${n(y - dy)}Z`; };
  const C = (x, y, r, fill, o = 1) => P(ov(x, y, r), fill, o);
  const EL = (x, y, rx, ry, fill, o = 1, g = 0) => P(ov(x, y, rx, ry, g), fill, o);
  const sombra = (x, y, rx) => P(ov(x, y, rx, Math.max(1.2, rx * 0.13)), '#05070a', 0.22);
  // Ojo: iris (si lo hay), pupila y el brillo arriba a la izquierda.
  const ojo = (x, y, r, iris, aro) => (aro ? C(x, y, r * 1.3, aro) : '')
    + (iris ? P(ov(x, y, r), iris, 1, `stroke="#1a1410" stroke-width="${n(r * 0.2)}"`) + C(x + r * 0.08, y, r * 0.55, '#14110f') : C(x, y, r, '#17130f'))
    + C(x - r * 0.32, y - r * 0.34, r * 0.32, '#ffffff');
  // Hoja puntiaguda de la base a la punta, con media anchura w.
  const hojaD = (x0, y0, x1, y1, w) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), px = -dy / l * w, py = dx / l * w, mx = x0 + dx * 0.45, my = y0 + dy * 0.45;
    return `M${n(x0)} ${n(y0)}Q${n(mx + px)} ${n(my + py)} ${n(x1)} ${n(y1)}Q${n(mx - px)} ${n(my - py)} ${n(x0)} ${n(y0)}Z`;
  };

  // Una figura: `dib(F)` devuelve el SVG; F reparte los degradados que se usen y los declara una sola vez.
  function fig(dib) {
    const defs = {};
    const F = {
      // Volumen: del tono claro (arriba a la izquierda) al oscuro.
      v(c) { const id = `bio-v-${c.slice(1)}`; defs[id] = `<radialGradient id="${id}" cx=".34" cy=".26" r=".82"><stop offset="0" stop-color="${claro(c, 0.42)}"/><stop offset=".48" stop-color="${c}"/><stop offset="1" stop-color="${oscuro(c, 0.4)}"/></radialGradient>`; return `url(#${id})`; },
      // De arriba abajo (lomo y vientre).
      d(a, b) { const id = `bio-d-${a.slice(1)}-${b.slice(1)}`; defs[id] = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${mez(a, b, 0.3)}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; return `url(#${id})`; },
      // Resplandor que se apaga hacia afuera.
      luz(c) { const id = `bio-l-${c.slice(1)}`; defs[id] = `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset=".55" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`; return `url(#${id})`; },
      // Forma con volumen y su borde fino (un tono más oscuro del mismo color).
      S: (d, c, w = 0.7, fill) => `<path d="${d}" fill="${fill || F.v(c)}" stroke="${oscuro(c, 0.58)}" stroke-width="${w}" stroke-linejoin="round"/>`,
      E: (x, y, rx, ry, c, g = 0, w = 0.7) => F.S(ov(x, y, rx, ry, g), c, w),
      // Tubo: un trazo grueso con su borde (cuellos, tallos, culebras).
      T: (d, w, c, extra = '') => L(d, oscuro(c, 0.58), w + 1.3, 1, extra) + L(d, c, w, 1, extra) + L(d, claro(c, 0.45), w * 0.3, 0.55, `transform="translate(${n(-w * 0.12)} ${n(-w * 0.2)})" ${extra}`),
    };
    const s = dib(F), ids = Object.keys(defs);
    return `<g class="xlab" data-bio="">${ids.length ? `<defs>${ids.map(k => defs[k]).join('')}</defs>` : ''}${s}</g>`;
  }
  // Pata corta de un cuadrúpedo, de y0 a y1, con su casco o su pie.
  const pata = (F, x, y0, y1, w, c, pie) => F.S(`M${n(x - w * 1.15)} ${y0}Q${n(x - w * 0.6)} ${n((y0 + y1) / 2)} ${n(x - w * 0.8)} ${n(y1 - 1)}Q${n(x)} ${n(y1 + 0.6)} ${n(x + w * 0.9)} ${n(y1 - 1)}Q${n(x + w * 0.6)} ${n((y0 + y1) / 2)} ${n(x + w * 1.15)} ${y0}Z`, c, 0.6)
    + (pie ? P(`M${n(x - w * 0.75)} ${n(y1 - 2.2)}L${n(x - w * 0.8)} ${n(y1 - 1)}Q${n(x)} ${n(y1 + 0.6)} ${n(x + w * 0.9)} ${n(y1 - 1)}L${n(x + w * 0.85)} ${n(y1 - 2.2)}Z`, pie) : '');

  const PEZ = { azul: '#3f8fd2', gris: '#7f8d99', rojo: '#d9512f', dorado: '#d6a23a', verde: '#5f9e56', plata: '#9fb4c4' };
  const RAPAZ = { gris: '#7c838c', dorado: '#b98a4c', pardo: '#7d5a3c' };
  const FLOR = { roja: '#d42f3c', rosada: '#f191b4', blanca: '#f7f4ec', amarilla: '#f2c12e', morada: '#9463c4' };
  const TOMATE = { rojo: '#d8362b', amarillo: '#f0b72c', verde: '#8fb043' };
  const SALTA = { verde: '#62ab3c', pardo: '#b08a50', grillo: '#7d5c38' };
  const CONCHA = { dorado: '#dba93f', rojizo: '#c9603c', morado: '#916a96', verde: '#93a24c', pardo: '#a57a4e' };
  const LIEBRE = { blanca: '#f2f0ea', parda: '#a8845a' };
  const HOJA = { verde: '#4f9e3c', seca: '#b98d3c' };

  const X = {
    // ---------------------------------------------------------------------------------------------------- plantas y hongos
    pasto: () => fig(F => {
      const V = ['#3f8a34', '#62b041', '#4a9a38', '#77bf4c', '#3f8a34', '#62b041', '#4a9a38'];
      const br = [[-13, -19.5, -8, 2], [-8.5, -11.5, -15, 2.3], [-4, -5, -11, 1.9], [0, 1.2, -18, 2.5], [4.5, 9, -13, 2.1], [9, 15, -10, 2.3], [13, 20.5, -4.5, 1.9]];
      return sombra(0.5, 12.6, 19) + br.map(([x0, x1, y1, w], i) => F.S(`M${n(x0 - w)} 12Q${n(x0 - w * 0.9)} ${n((y1 + 12) * 0.3)} ${x1} ${y1}Q${n(x0 + w * 1.3)} ${n((y1 + 12) * 0.42)} ${n(x0 + w)} 12Z`, V[i], 0.5)).join('')
        + L('M-12.5 11C-13 6 -15 -1 -18 -6M0.3 11C0.8 2 1 -8 1.1 -15M9.6 11C10.5 5 12.5 -3 14.2 -8', '#b9e08a', 0.4, 0.6)
        + P('M-18 12.2Q0 9.8 19.5 12.2Q0 14 -18 12.2Z', '#6b4a2b', 0.9);
    }),
    mata: () => fig(F => {
      const hj = (x0, y0, x1, y1, w, c) => F.S(hojaD(x0, y0, x1, y1, w), c, 0.6) + L(`M${x0} ${y0}L${n(x0 + (x1 - x0) * 0.86)} ${n(y0 + (y1 - y0) * 0.86)}`, claro(c, 0.55), 0.45, 0.8);
      return F.T('M0 14Q-1.2 2 0 -12', 1.5, '#4c8a34') + hj(0, 8, 12.5, 2.5, 3.3, '#4a9638') + hj(0, 5, -16, -6.5, 4.8, '#55a53e') + hj(0, 0, 16, -11.5, 4.8, '#4a9638')
        + hj(0, -8, -8.5, -20.5, 3.8, '#62b446') + hj(0, -11.5, 6.5, -20, 3, '#6dbd4c');
    }),
    alga: () => fig(F => {
      const fr = (d, m, c) => F.S(d, c, 0.55) + L(m, claro(c, 0.5), 0.45, 0.7);
      return fr('M-10.5 13C-16.5 6 -13.5 0 -11.5 -4C-9.5 -8 -11.5 -12 -9 -17C-5.5 -12 -5 -8 -6.5 -4C-8 0 -11 6 -6 13Z', 'M-8.4 12C-12.6 5 -10.4 0 -9 -4C-7.6 -8 -9 -12 -9 -15', '#5f8f3c')
        + fr('M6 13C2 7 6 3 7.5 -1C9 -5 7 -9 8.5 -13.5C12.4 -9 12.8 -5 11.6 -1C10.4 3 7.4 7 10.8 13Z', 'M8.4 12C5.4 7 8.6 3 9.6 -1C10.6 -5 9 -9 8.8 -12', '#7c9a34')
        + fr('M-2.6 13C3 6 -2 0 -1.6 -5C-1.2 -10 -1.2 -14 1 -19C4.2 -14 3.4 -10 2.8 -5C2.2 0 7.4 6 2.6 13Z', 'M0 12C4.6 6 0.4 0 0.6 -5C0.8 -10 0.6 -14 1 -17', '#4f8a48')
        + C(-13.5, -9, 1.1, '#cfe9f6', 0.7) + C(5, -15, 0.8, '#cfe9f6', 0.7) + P('M-12 13.2Q0 11.4 12 13.2Q0 14.6 -12 13.2Z', '#7a6a4a', 0.85);
    }),
    arbol: () => fig(F => sombra(0, 16.3, 12)
      + F.S('M-5.5 16.2C-3.2 11 -2.6 6 -2.6 -1L2.6 -1C2.6 6 3.2 11 5.5 16.2Q0 14.6 -5.5 16.2Z', '#7b5330', 0.6) + L('M-0.8 14L-0.6 3M1.2 12L1 4', '#4d321c', 0.35, 0.6)
      + F.S('M-11 3C-19.5 4 -22.5 -4 -17.5 -8.5C-20.5 -15.5 -13 -21.5 -7 -19.5C-4 -25.5 6 -25.5 9 -19.5C16 -21.5 21.5 -14.5 18 -8.5C22.5 -3 18 4.2 11 3C7 6 -6 6 -11 3Z', '#4b9839', 0.6)
      + C(9.5, -3.5, 5.6, '#2c6a28', 0.4) + C(0.5, 0.2, 4.4, '#2c6a28', 0.38) + C(13.5, -11, 3.4, '#2c6a28', 0.32) + C(-9, -2.5, 3.6, '#2c6a28', 0.25)
      + C(-7.5, -13, 5.2, '#86c95e', 0.5) + C(3, -17.5, 4.2, '#86c95e', 0.45) + C(-13.5, -6.5, 3.2, '#86c95e', 0.4) + C(8.5, -11.5, 3, '#86c95e', 0.3)),
    hoja: o => fig(F => {
      const c = HOJA[op(o).v] || HOJA.verde, nv = claro(c, 0.55);
      return L('M-24.5 0.6L-20 0', oscuro(c, 0.3), 1.5) + F.S('M-21 0C-14 -11.5 6 -14 23.5 -1C8 13.5 -13 11.5 -21 0Z', c)
        + P('M-20 -0.4C-13 -10.5 6 -12.8 22 -1.4C8 -3.6 -8 -2.6 -20 -0.4Z', claro(c, 0.35), 0.4)
        + L('M-21 0Q0 -2.6 23 -1', nv, 0.75) + L('M-13 -0.7L-8 -6.6M-5 -1.4L1 -8.8M3 -1.8L9 -8.2M11 -1.7L15.5 -5.6M-12 -0.3L-7 5.6M-4 -1L2 7.2M4 -1.4L10 6.6M12 -1.3L16 3.6', nv, 0.4, 0.85);
    }),
    // Flor de cinco pétalos; `tallo` es su largo (0: sin tallo). El centro de la flor queda en (0, 0).
    flor: o => fig(F => {
      const q = op(o), c = FLOR[q.v] || FLOR.roja, t = q.tallo || 0, pet = 'M0 -0.8C-5.6 -3.4 -6.2 -10 0 -12.6C6.2 -10 5.6 -3.4 0 -0.8Z';
      return (t ? F.T(`M0 6Q-1.6 ${n(6 + t / 2)} 0 ${n(8 + t)}`, 1.5, '#4c8a34') + F.S(hojaD(0, 8 + t * 0.62, 9.5, 8 + t * 0.3, 2.8), '#55a53e', 0.5) + F.S(hojaD(-0.4, 8 + t * 0.8, -8, 8 + t * 0.55, 2.4), '#4a9638', 0.5) : '')
        + [144, 216, 72, 288, 0].map(g => F.S(giro(pet, g), c, 0.55) + L(giro('M0 -3.4L0 -9.4M-1.6 -4.4L-2.6 -8.4M1.6 -4.4L2.6 -8.4', g), oscuro(c, 0.3), 0.3, 0.45)).join('')
        + F.S(ov(0, 0, 3.5), '#f0b429', 0.5) + [0, 60, 120, 180, 240, 300].map(g => C(1.9 * Math.cos(g * Math.PI / 180), 1.9 * Math.sin(g * Math.PI / 180), 0.55, '#a2620c')).join('') + C(-0.9, -1, 0.7, '#fff3c0', 0.8);
    }),
    tomate: o => fig(F => {
      const c = TOMATE[op(o).v] || TOMATE.rojo;
      return sombra(0, 11.4, 10) + F.S('M0 -10.5C7 -11.6 12.6 -6.5 12.6 0C12.6 7 7 11.2 0 11.2C-7 11.2 -12.6 7 -12.6 0C-12.6 -6.5 -7 -11.6 0 -10.5Z', c)
        + L('M-3.2 -9.6Q-8.4 0 -4.2 10.2M3.6 -9.6Q8.6 0 4.6 10.2', oscuro(c, 0.3), 0.45, 0.35) + EL(-5.4, -4.6, 2.8, 1.5, '#ffffff', 0.6, -36) + C(-7.6, -1, 0.7, '#ffffff', 0.5)
        + F.S('M0 -9.9L-2 -12.6L-1 -9.6L-6.6 -10.6L-2.2 -8L-5.2 -5.4L-0.5 -7.6L1.5 -4.4L1.8 -7.8L6.6 -7L2.8 -9.3L6 -12.2L1.2 -10Z', '#43903a', 0.45) + L('M0.2 -9.4Q0.6 -12.6 2.8 -13.8', '#2f6e2a', 1.3);
    }),
    hongo: () => fig(F => sombra(0, 13.3, 10)
      + F.S('M-3.6 13C-3 8 -2.8 4 -3 0L3 0C2.8 4 3 8 3.9 13Q0 14.3 -3.6 13Z', '#efe5cf', 0.6) + L('M-3 5.4Q0 7 3.1 5.4', '#b9a98a', 0.9)
      + F.S('M-13.5 0.6Q0 4.4 13.5 0.6Q0 -1.4 -13.5 0.6Z', '#c7ab84', 0.5) + L('M-9 1.2L-7.5 2.6M-5 1.4L-4.2 3.2M5 1.4L4.2 3.2M9 1.2L7.5 2.6M0 1.4L0 3.4', '#8a7150', 0.3, 0.8)
      + F.S('M-15.6 1C-15.2 -11 -7 -17.6 0 -17.6C7 -17.6 15.2 -11 15.6 1C10 2.6 -10 2.6 -15.6 1Z', '#b9632d')
      + EL(-6, -8.5, 2.3, 1.6, '#f7edd8', 0.92, -20) + EL(3, -12.6, 1.9, 1.3, '#f7edd8', 0.92) + EL(7.5, -5.4, 2.1, 1.4, '#f7edd8', 0.92, 18) + EL(-10.5, -2.6, 1.5, 1, '#f7edd8', 0.9, -30) + EL(-0.5, -4, 1.4, 0.95, '#f7edd8', 0.9)),

    // ---------------------------------------------------------------------------------------------------- insectos y otros pequeños
    saltamontes: o => fig(F => {
      const c = SALTA[op(o).v] || SALTA.verde, b = oscuro(c, 0.36);
      return sombra(-1, 11.2, 14) + L('M12.6 -5Q17 -13 21.5 -12M11.6 -5.6Q13 -14 17.8 -15.8', b, 0.5) + L('M5 3L6.6 7.2L5.4 10.8M8.6 2.6L11 6.6L10.4 10.8', b, 0.85)
        + F.S('M-17.5 1.6C-12 -2.6 -2 -4 6 -3.6L7 3.6C0 5.6 -10 5.2 -17.5 1.6Z', c, 0.55) + L('M-11.6 -1L-12 3.4M-7.4 -2.2L-7.8 4.4M-3.2 -3L-3.6 4.8', b, 0.35, 0.6)
        + F.S('M5 -4.3C-3 -6.8 -13 -4.4 -20 -0.4C-12 -1 -3 -1.4 5 -1.2Z', mez(c, '#e3d59a', 0.4), 0.5)
        + F.S('M4 -5.2C7 -6.3 10 -5.8 10.6 -3.2L10.2 3.3C8 4.3 5.5 4.1 4 3.3Z', oscuro(c, 0.1), 0.55)
        + F.S('M10 -5.6C13 -7.2 15.7 -5.2 15.7 -2C15.7 1.6 13.6 3.9 11.6 3.9C10 3.9 9.6 0 10 -5.6Z', c, 0.55) + ojo(13.2, -3.5, 1.35)
        + F.S('M1.4 2.8C-2 -3 -7 -9.2 -10.8 -10.9C-10.4 -7 -6 0 -1.6 4.8Z', claro(c, 0.12), 0.55) + L('M-1 2L-7.6 -7', b, 0.3, 0.5) + L('M-10.6 -10.4L-14.8 8.4L-12 10.6', b, 0.95);
    }),
    grillo: () => X.saltamontes('grillo'),
    hormiga: () => fig(F => {
      const c = '#7d3f24', b = oscuro(c, 0.22);
      return sombra(0, 9.4, 11) + L('M-1.5 1L-4.5 5L-8 9M1 1.5L1.6 5.4L1 9M3 0.6L7 3.2L11 8.4', oscuro(c, 0.4), 0.55, 0.9) + L('M-2 1L-6.4 -3.6L-10.6 5.6M0 1.5L-1 5L-3.2 9.2M2 1L5.6 4.6L8.2 9.2', b, 0.7)
        + F.E(-8.6, -0.6, 5.3, 3.9, c, -8, 0.5) + L('M-10.6 -4Q-11.4 -0.6 -10.4 3M-7 -4.4Q-7.6 -0.6 -6.8 3', b, 0.3, 0.5) + F.E(-3.1, 0.7, 1.3, 1.3, c, 0, 0.4) + F.E(1.1, 0, 3.5, 2.4, c, -6, 0.5)
        + F.E(7.6, -1.6, 3.3, 3, c, 0, 0.5) + ojo(8.7, -2.3, 0.75) + L('M9 -4.2L12 -8.2L15.6 -6.6M8 -4.4L9.6 -9.2L13.2 -9.8', b, 0.5) + L('M10.4 -0.4L12.8 0.9', b, 0.7);
    }),
    garrapata: () => fig(F => {
      const c = '#8d4a2c', b = oscuro(c, 0.5), lado = 'M-4 -3L-9 -7.2L-11.6 -5M-5 -1L-11 -2L-13.2 0.6M-5 1.6L-11 3.6L-12.6 6.6M-4 4L-8.6 8.6L-9 11.6';
      return L(lado, b, 0.85) + L(lado.replace(/([ML])(-?[\d.]+)/g, (_, k, x) => `${k}${-x}`), b, 0.85)
        + F.S('M0 -5.6C4.6 -5.6 7.2 -1.6 7.2 2.6C7.2 6.6 4 9.2 0 9.2C-4 9.2 -7.2 6.6 -7.2 2.6C-7.2 -1.6 -4.6 -5.6 0 -5.6Z', c)
        + F.S('M0 -5.3C2.8 -5.3 4.3 -3 4.1 -0.8C3 0.9 -3 0.9 -4.1 -0.8C-4.3 -3 -2.8 -5.3 0 -5.3Z', oscuro(c, 0.3), 0.4) + L('M-5 6.4Q0 9 5 6.4M-2.4 8.2L-2.2 6.4M0 8.9L0 6.8M2.4 8.2L2.2 6.4', b, 0.3, 0.6)
        + F.S('M-1.7 -5L-1.1 -8.7L1.1 -8.7L1.7 -5Z', oscuro(c, 0.42), 0.4) + EL(-2.4, 2.4, 1.6, 2.2, '#ffffff', 0.18, -20);
    }),
    abeja: () => fig(F => {
      const am = '#eab42c', ng = '#4a3c30', ala = (d) => `<path d="${d}" fill="#e6f4fc" fill-opacity=".72" stroke="#6f93a8" stroke-width=".4"/>`;
      return ala('M2 -4.4C3 -11.4 8.4 -14 10 -10.8C10.6 -7 6 -5 2 -4.4Z') + ala('M1 -4C-3 -11.4 -10.4 -13.4 -11.6 -9.8C-11.6 -6 -4 -4 1 -4Z') + L('M0.4 -4.6Q-4 -8.6 -9.6 -9.4M2.4 -5Q5 -9 8.6 -10.4', '#6f93a8', 0.25, 0.7)
        + L('M-1 4L-2 8.2M2 4.6L2.6 8.6M5 4L7.2 7.6', ng, 0.65)
        + F.S('M-12.4 1.6C-11.8 -3 -6 -5.1 -1 -4.6L-0.4 5.1C-5 6.6 -10.6 5.6 -12.4 1.6Z', am, 0.55)
        + P('M-9 -3.5C-10 -1 -9.8 3 -8.8 5.2L-6.7 5.6C-7.5 3 -7.6 -1.5 -6.9 -4.3Z', ng, 0.92) + P('M-4.7 -4.6C-5.3 -1.5 -5.1 3 -4.5 5.6L-2.4 5.4C-3 2.5 -3 -2 -2.6 -4.7Z', ng, 0.92) + L('M-12.4 1.6L-14.2 2.2', ng, 0.5)
        + F.E(2.6, 0, 3.9, 4.3, '#b5832a', 0, 0.55) + L('M0.6 -3.4l-.5 -.9M2.6 -4.2l0 -1M4.6 -3.6l.5 -.9', '#8a611c', 0.3) + F.E(8.1, 0.4, 3, 3.3, '#3d322a', 0, 0.5) + ojo(9.1, -0.4, 1.15, null, '#6b5a4c')
        + L('M9.6 -2.5L12.6 -6.2L14.6 -5.6M8.6 -2.8L10 -7.2', ng, 0.5);
    }),
    bacteria: () => fig(F => {
      const c = '#57b199', b = oscuro(c, 0.3);
      return L('M8.6 0q3 -4.4 6 0t6 0', b, 0.65) + L('M-6 -4.7l-.8 -1.9M-2 -4.7l0 -2.1M2 -4.7l.6 -2M-5 4.7l-.8 1.9M0 4.7l0 2.1M4 4.7l.8 1.8', b, 0.35, 0.8)
        + `<path d="M-6 -4.7h10a4.7 4.7 0 0 1 0 9.4h-10a4.7 4.7 0 0 1 0 -9.4Z" fill="${claro(c, 0.5)}" fill-opacity=".5" stroke="${b}" stroke-width=".5"/>`
        + F.S('M-5.6 -3.2h9.2a3.2 3.2 0 0 1 0 6.4h-9.2a3.2 3.2 0 0 1 0 -6.4Z', c, 0.4) + L('M-4.4 0.6q2 -2.6 4 0t4 -0.6', oscuro(c, 0.5), 0.7, 0.75) + C(-5.4, -1, 0.5, '#ffffff', 0.6) + C(5, 1.2, 0.45, oscuro(c, 0.4), 0.7);
    }),
    lombriz: () => fig(F => {
      const d = 'M-19 7Q-13 -8 -5 2T9 0Q14 -4 19 -8', c = '#e6b3a3';
      return F.T(d, 3.6, c) + L(d, oscuro(c, 0.4), 3.6, 0.3, 'stroke-dasharray=".5 2.6" stroke-linecap="butt"') + C(19, -8, 0.6, oscuro(c, 0.5));
    }),
    caracol: o => fig(F => {
      const c = CONCHA[op(o).v] || CONCHA.dorado, cu = '#cdbb9c', pts = [];
      for (let i = 0; i <= 30; i++) { const a = -0.6 + i / 30 * Math.PI * 4.2, r = 0.7 + i / 30 * 8.2; pts.push(`${n(r * Math.cos(a))} ${n(r * Math.sin(a))}`); }
      return `<g transform="translate(-5 -1.5)">${sombra(4, 10.8, 16)}`
        + F.S('M-12.5 9.6C-8 7 4 6.6 12 7C14 3 16.6 0.6 19.6 1C22.2 2 22.2 6 20 8.6C17 10.7 0 11 -12.5 9.6Z', cu, 0.6) + L('M-9 9.4Q4 10.4 18 8.6', oscuro(cu, 0.3), 0.3, 0.6)
        + L('M19.4 1.6L21.8 -5M17.2 2L17.6 -3.4', oscuro(cu, 0.45), 1.4) + L('M19.4 1.6L21.8 -5M17.2 2L17.6 -3.4', cu, 0.8) + C(21.8, -5.2, 0.95, '#2a2018') + C(17.6, -3.6, 0.85, '#2a2018')
        + F.S(ov(0, 0, 10), c) + L(`M${pts.join('L')}`, oscuro(c, 0.48), 0.85, 0.9)
        + L('M-9.4 -2.4Q-7 -6.4 -3 -9.2M9.6 2Q9 6 5.6 8.4M-8.4 4.6Q-5 8 -0.6 9.6', oscuro(c, 0.3), 0.4, 0.5) + EL(-3.8, -5.4, 2.8, 1.4, '#ffffff', 0.45, -36) + '</g>';
    }),

    // ---------------------------------------------------------------------------------------------------- peces, anfibios y reptiles
    // `patas`: aletas carnosas que ya son patas cortas (un pez de transición).
    pez: o => fig(F => {
      const q = op(o), c = PEZ[q.v] || PEZ.azul, dk = oscuro(c, 0.22), b = oscuro(c, 0.58);
      const pat = x => F.S(`M${x} 5.4L${x + 1.4} 10.4L${x + 5.6} 11L${x + 5.2} 9.2L${x + 3.6} 8.8L${x + 3.6} 5.2Z`, dk, 0.5);
      return F.S('M-9.5 -1.6L-20.5 -9.6Q-16.4 0 -20.5 9.6L-9.5 1.8Z', dk, 0.6) + L('M-18.6 -6.4L-12 -1M-18.2 0L-12 0.2M-18.6 6.4L-12 1.4', b, 0.3, 0.5)
        + F.S('M-4 -6L2 -12.6Q7 -9.4 8.6 -5.6Z', dk, 0.6) + L('M-0.6 -8.6L1.4 -6.2M2.6 -10.6L4.4 -6', b, 0.3, 0.5)
        + (q.patas ? pat(-9) + pat(3.4) : F.S('M-6 5.6L-9 10.6L-1 7Z', dk, 0.55) + F.S('M3.6 6.4L2 11.4L8.6 6Z', dk, 0.55))
        + `<path d="M19 0.6C14 -6.6 2 -9.6 -10 -2.2L-10 2.6C2 9.2 14 6.6 19 0.6Z" fill="${F.d(oscuro(c, 0.18), claro(c, 0.72))}" stroke="${b}" stroke-width=".7" stroke-linejoin="round"/>`
        + P('M16 -1.6C11 -6 3 -8 -6 -3.6C3 -6.4 10 -5.6 16 -1.6Z', '#ffffff', 0.28) + L('M7 -0.4Q-2 -1.8 -9.6 0.2', claro(c, 0.5), 0.35, 0.7)
        + L('M-4 -3.6q1.4 1.6 0 3.2M-0.6 -4.4q1.4 2 0 4M2.8 -4.6q1.4 2 0 4M-7 -2.4q1.2 1.2 0 2.6', b, 0.25, 0.4)
        + L('M9.8 -4.6Q7.2 0 9.8 4.6', b, 0.5) + F.S('M7 1L1.4 5.6Q4.4 6.2 8 3.2Z', dk, 0.5) + ojo(13.6, -1.6, 1.75, '#f1e3a8') + L('M18.8 0.8L16.6 1.6', b, 0.45);
    }),
    rana: () => fig(F => {
      const c = '#5aa646', b = oscuro(c, 0.55);
      return sombra(0, 12.9, 15)
        + F.S('M-15 7C-15 0 -6 -5 3 -7.6C6 -11.2 13 -11.7 16.6 -7C19.2 -4 18.6 0 14.6 2.6C12 7 7 10 1 10.6L-10 10.6C-13.6 10.6 -15 9.6 -15 7Z', c)
        + P('M15.6 1.2C12.6 6.6 7 9.9 1 10.3L-7 10.3C1 8.6 9 5 13.2 -0.4Z', '#eef0c2', 0.9) + C(-4, -1.2, 1.6, b, 0.35) + C(1.6, -3.4, 1.15, b, 0.35) + C(-9.4, 1.6, 1.3, b, 0.35) + C(-1, 3, 1, b, 0.3)
        + L('M18.2 -2.6Q14 -0.4 9.4 -2.2', b, 0.5) + C(6.4, -3.8, 1.5, oscuro(c, 0.3), 0.75) + C(18, -5.6, 0.4, b)
        + F.E(10.4, -9.6, 3.5, 3.2, c, 0, 0.6) + ojo(10.9, -9.7, 2.15, '#dba520')
        + F.E(-7, 5.4, 7.2, 4, c, -18, 0.6) + F.S('M-13.6 9.6C-9 8.6 -3 10 2.6 11.3L5.4 12.9L-12 12.9C-14.2 12.6 -14.6 10.6 -13.6 9.6Z', oscuro(c, 0.1), 0.55) + L('M-1 12.6L2 11.6M-4.6 12.6L-1.6 11', b, 0.3, 0.6)
        + F.S('M9 4C10.6 6 10.9 9 10.6 11.2L14.6 12.9L7.4 12.9C8 10 7.5 7 6.5 5Z', c, 0.55);
    }),
    anfibio: () => fig(F => {
      const c = '#7f9a45', b = oscuro(c, 0.55), pt = (d, k) => L(d, b, 2.6) + L(d, k, 1.5);
      return sombra(0, 8.9, 18) + pt('M-5 2L-3 6.4L0.6 7.6M11.6 2L13.6 6.4L17 7.4', oscuro(c, 0.2))
        + F.S('M-8 -2.8C-14 -3.2 -19 -1 -22.5 4C-17 3.8 -12 4.2 -8 3.6Z', oscuro(c, 0.08), 0.6)
        + F.S('M-9 -3C-3 -5.2 6 -5.2 12 -3.6C16 -5.2 21.4 -3.6 21.9 -0.4C21.9 2.6 17 4.2 12.6 3.6C6 4.7 -3 4.7 -9 3.6Z', c)
        + P('M20.6 1.6C17 3.6 13 3.4 12 3.3C6 4.4 -3 4.4 -8.6 3.4C0 2.6 12 2.4 20.6 1.6Z', '#e9e6b4', 0.75) + C(-4, -1.6, 1.1, b, 0.35) + C(1, -2.6, 0.9, b, 0.35) + C(6, -1.8, 1.1, b, 0.35) + C(-12, 0.4, 0.9, b, 0.35) + C(10.4, -2.8, 0.7, b, 0.35)
        + pt('M-7.4 2.6L-9.8 7.2L-6 8.4M9 2.6L8 7.2L11.8 8.4', c) + ojo(17.6, -2.7, 1.05, '#e8c53a') + L('M21.6 0.4Q18 1.7 14.6 1.5', b, 0.4);
    }),
    culebra: () => fig(F => {
      const d = 'M-21 9Q-15 -6 -8 4T6 4T15.5 -4.4', c = '#7c9440';
      return sombra(-3, 10.6, 17) + F.T(d, 4, c) + L(d, oscuro(c, 0.5), 4, 0.55, 'stroke-dasharray="1.5 3.6" stroke-linecap="butt"')
        + F.S('M13.4 -6.4C16 -9.2 22 -8.4 24 -5.6C23 -3 17.6 -1.5 14 -2.4Z', c, 0.6) + ojo(19.4, -6, 0.95, '#e8c53a') + L('M24 -5.4L26.6 -5.8L28 -7.2M26.6 -5.8L28.2 -4.7', '#c0392b', 0.5);
    }),

    // ---------------------------------------------------------------------------------------------------- aves
    garza: () => fig(F => {
      const w = '#f4f3ec', pico = '#e2a82e', pa = '#4b473d';
      return sombra(1, 20.7, 9) + L('M-1.5 6L-2.6 13L-2 20M-2 20L1.6 20.7M-2 20L-4 20.9M3 6L5.2 13L4 20M4 20L7.6 20.7M4 20L2 20.9', pa, 0.9)
        + F.T('M6 -2C15.5 -6 3 -15 9.4 -23', 2.9, w)
        + F.S('M-17.5 5.4C-12 -3 -3 -7.6 5 -5C9 -3.6 10.2 1 7 4.6C3 8 -6 8.6 -11 6.6Z', w) + P('M-14 4.4C-8 -1.6 -1 -4 4 -2.6C5 1.6 0 5.6 -7 6Z', '#b9c0c8', 0.5) + L('M-12 4.6Q-5 3.6 2.6 -1.4M-9 5.6Q-2 5 3.6 0.6', '#8f98a2', 0.3, 0.7)
        + F.S('M12.6 -26.4L25 -23.4L12.6 -22.6Z', pico, 0.5) + F.E(10.3, -24.8, 3.6, 2.9, w, 0, 0.6) + L('M8 -26.6Q5 -27.6 3.6 -25.6', '#d9d9d2', 0.6) + ojo(11.4, -25.3, 0.95, '#ecc93c');
    }),
    // Ave rapaz en vuelo, con las alas en alto.
    rapaz: o => fig(F => {
      const c = RAPAZ[op(o).v] || RAPAZ.gris, dk = oscuro(c, 0.28), cr = '#eadbb8', b = oscuro(c, 0.58);
      return F.S('M6 -3.6C8 -10 12 -15 17.4 -18.2L16.8 -15L19.4 -14.6L17.6 -12L19.8 -10.8L16.6 -8.6C13 -6 10 -3.6 8 -2Z', dk, 0.6) + L('M16 -14.4L10.6 -6.6M17 -11.4L11.6 -5', b, 0.3, 0.5)
        + F.S('M-10 -0.4L-22.4 -2L-21.6 1.2L-23 3.6L-20.8 5.8L-9 4.2Z', dk, 0.6) + L('M-19.4 -0.6L-18.6 4.6M-16 -0.4L-15.4 4.4', cr, 0.7, 0.7)
        + L('M2 4.4L3.2 7.4L5.8 7.9M-2 4.8L-1.2 7.6L1.4 8.2', '#d9a528', 0.9)
        + F.S('M-12 1C-8 -3.6 2 -5.2 9 -4.6C12 -6.7 16.2 -6.2 17.2 -3.5C17.7 -1.4 16 0.6 13 1.1C9 4.6 0 5.6 -7 4.6Z', c)
        + P('M13 1.1C9 4.5 0 5.5 -7 4.5C-1 3.4 6 1.6 10.6 -1.6Z', cr, 0.9) + L('M2 2.2l1 .5M-1.6 3l1 .5M5.4 1.2l1 .5M8.4 -0.2l1 .5', dk, 0.45, 0.8)
        + F.S('M5 -3.2C3 -10 -2 -16.2 -8.2 -19.8L-8.8 -16.6L-11.8 -17.2L-11.2 -13.9L-14.3 -13.7L-12.8 -10.7L-15.5 -9.7L-13 -7L-14.8 -5.2C-10 -3 -5 -0.5 -1 1.3Z', c, 0.6)
        + L('M-9.4 -16L-2.6 -4.4M-11.6 -13L-4.6 -3.4M-13 -9.8L-6.6 -2.4', b, 0.3, 0.55) + L('M2.4 -5.6C0.6 -10 -2.6 -14.4 -6.6 -17.4', claro(c, 0.4), 0.9, 0.5)
        + F.S('M16.7 -4.7Q20.9 -4.5 20.6 -1.1Q18.7 -2.4 16.4 -2Z', '#e0ae2c', 0.45) + ojo(14.5, -3.9, 0.95, '#f0c234');
    }),
    // Pájaro pequeño posado, de los que cazan insectos.
    pajaro: () => fig(F => {
      const lomo = '#7a5c42', pecho = '#e2a15c', b = oscuro(lomo, 0.55);
      return sombra(0, 15.3, 10) + F.S('M-10 2L-25 9L-23.4 3.4L-12 -3Z', oscuro(lomo, 0.2), 0.6) + L('M-2 8L-2.6 14L-5.2 15M-2.6 14L0 15M4 8L4.6 14L2 15M4.6 14L7.2 15', '#8a6a40', 0.75)
        + F.S('M-13 -1C-9 -8.2 2 -10.2 9 -6C13.2 -3 13.2 4 8 7.6C2 10.6 -8 9 -13 -1Z', pecho) + F.S('M-13.2 -1.6C-8 -8.8 2 -9.8 7 -6.6C6 0 -1 4.2 -11.4 2Z', lomo, 0.55) + L('M-10 0.6Q-3 0 3.6 -4.6M-7.6 2Q-1 1.6 4.6 -2.4', b, 0.3, 0.6)
        + F.S('M17 -9.8L26.4 -6.6L17 -4.8Z', '#4a4038', 0.5) + F.E(12, -8, 6, 5.6, lomo, 0, 0.6) + P('M9 -4.6C11 -2.8 15 -3 17.4 -5.4C15 -5.2 11.6 -5.4 9 -4.6Z', '#f0dcb4', 0.85) + ojo(14.2, -9.2, 1.35);
    }),

    // ---------------------------------------------------------------------------------------------------- mamíferos
    raton: () => fig(F => {
      const c = '#9a8c81', rosa = '#e3a79c';
      return sombra(1, 11.4, 15) + L('M-11 5C-19 8.4 -24.4 2 -22 -6', oscuro(rosa, 0.4), 1.7) + L('M-11 5C-19 8.4 -24.4 2 -22 -6', rosa, 0.95)
        + F.E(-5, 10.4, 3, 1.2, rosa, 0, 0.4) + F.E(7.4, 10.5, 2.6, 1.1, rosa, 0, 0.4)
        + F.S('M-12.4 5C-13.4 -3 -5 -7.7 3 -6.1C8 -5.6 12 -2.6 15 1C17.6 2.6 19.7 4 19.7 5.3C19.7 6.6 17.6 7.1 15 7.1C12 9.6 6 10.3 -2 10.3C-8 10.3 -11.6 9 -12.4 5Z', c)
        + P('M15 7C12 9.4 6 10.1 -2 10.1C2 8.6 9 7.6 13.4 5.4Z', '#ece3d8', 0.85) + F.E(8, -5.6, 3.7, 4.1, mez(c, rosa, 0.35), 0, 0.55) + EL(8.4, -5.3, 2.1, 2.6, rosa, 0.9)
        + ojo(13.6, 1.1, 1.15) + C(19.5, 5.1, 0.9, '#c9837a') + L('M17.6 5.5L22.4 3.4M17.6 6L22.8 6.6M17.6 6.4L21.8 9', '#b9b0a8', 0.3, 0.9);
    }),
    cuy: () => fig(F => {
      const c = '#c58a4b', bl = '#f4ede1';
      return sombra(1, 11.4, 16) + F.E(-7.6, 10.2, 2.7, 1.4, '#e2b9a2', 0, 0.4) + F.E(8.6, 10.2, 2.7, 1.4, '#e2b9a2', 0, 0.4)
        + F.S('M-15.4 3C-15.4 -5 -8 -8.7 0 -8.7C8 -8.7 14 -7.6 17.6 -3.6C19.8 -1 19.8 3 17.6 5.6C15 8.6 9 10.1 0 10.1C-9 10.1 -15.4 9 -15.4 3Z', c)
        + P('M-2.4 -8.5C2 -8.7 5 -8.3 7.4 -7.6C6 -2 6.6 5 5 9.7C2.6 10 0 10 -3.4 9.9C-1.6 4 -3.4 -3 -2.4 -8.5Z', bl, 0.93) + P('M17.4 -3.4C19.5 -1 19.5 3 17.4 5.4C15.4 4 15 -1 17.4 -3.4Z', bl, 0.9)
        + L('M-11 -6Q-12.6 0 -11 7M-7 -7.6Q-8 0 -7 9', oscuro(c, 0.3), 0.3, 0.4)
        + F.S('M8.4 -7.6C8.8 -10.8 12.6 -10.8 13.2 -7.6C12 -6 10 -6 8.4 -7.6Z', oscuro(c, 0.22), 0.5) + ojo(14.2, -2.6, 1.25) + C(19.2, 0.6, 0.75, '#b9776a') + L('M19.4 2.2Q18 3.4 16.4 3', oscuro(c, 0.5), 0.35);
    }),
    chiguiro: () => fig(F => {
      const c = '#a97a44', dk = oscuro(c, 0.3), b = oscuro(c, 0.58);
      return sombra(1, 14.6, 18) + pata(F, -7, 5, 14, 2.1, dk) + pata(F, 7.6, 5, 14, 2.1, dk)
        + F.S('M-17.4 1C-18 -6 -10 -9.7 -1 -9.7C4 -9.7 8 -9.2 11 -8.2L13.4 5C10 8.7 3 9.7 -4 9.7C-12 9.7 -16.8 7 -17.4 1Z', c) + L('M-12 -6Q-13.6 0 -12 6.6M-6 -8.4Q-7.4 0 -6 8.6M1 -8.6Q0 0 1 8.6', b, 0.3, 0.3)
        + pata(F, -11.4, 5.6, 14.4, 2.3, c, '#4a3524') + pata(F, 10.6, 5.6, 14.4, 2.3, c, '#4a3524')
        + F.S('M6.6 -9C10 -12.7 17 -13.2 21 -11.7C23.7 -10.6 24.7 -8 24.7 -4.5C24.7 -1.4 23.6 0.6 21 1.1L15 2.1C10 2.1 5.6 -2 6.6 -9Z', claro(c, 0.06))
        + F.S('M9 -11.6C9 -14.3 12.2 -14.5 12.7 -11.9Z', oscuro(c, 0.25), 0.5) + ojo(14.6, -8.7, 1.05) + EL(23.7, -7, 0.7, 1, '#3a2a1c', 0.9) + L('M24.2 -2.4Q21 -1.4 18.4 -2.3', b, 0.45);
    }),
    hipo: () => fig(F => {
      const c = '#8d8892', rosa = '#c9a09a', dk = oscuro(c, 0.28), b = oscuro(c, 0.58);
      return sombra(2, 13.9, 21) + L('M-18.6 -3Q-21.4 -0.4 -20.6 3.4', b, 1) + pata(F, -8, 5, 13.2, 2.6, dk) + pata(F, 7, 5, 13.2, 2.6, dk)
        + F.S('M-19.4 1C-20 -8 -11 -11.7 -1 -11.7C5 -11.7 10 -10.7 13 -9.2L15.4 6C11 10.2 3 10.7 -4 10.7C-13 10.7 -18.8 8 -19.4 1Z', c) + P('M13 7.6C9 10.2 2 10.5 -4 10.5C-11 10.5 -16 9 -18 5.6C-10 8.4 4 8.6 13 7.6Z', rosa, 0.6)
        + pata(F, -13, 6, 13.6, 2.9, c, '#5a5560') + pata(F, 11, 6.4, 13.6, 2.9, c, '#5a5560')
        + F.S('M8.6 -10C12 -13.2 16 -12.7 18 -10.6C21 -11.7 26.2 -10.6 27.7 -6.5C28.7 -2.5 27.6 3 24 5.6C20 7.7 14 6.6 11 3.6C8.4 0.6 7.6 -6 8.6 -10Z', c)
        + P('M19 -3C23 -5.2 27.6 -4 27.9 -1C27.6 3 25 5.3 22 5.9C19 5 18 0 19 -3Z', rosa, 0.7) + L('M27 1.6Q23.6 4 19.6 3', b, 0.45)
        + F.S('M9.8 -11.6C9.8 -14.3 12.9 -14.3 13.2 -11.8Z', c, 0.5) + F.E(15.6, -9.9, 1.9, 1.7, c, 0, 0.5) + ojo(15.8, -9.8, 0.95) + EL(25.6, -8.2, 0.9, 0.65, '#3d3a42', 0.9);
    }),
    vaca: () => fig(F => {
      const bl = '#f3efe6', ma = '#4c3a30', rosa = '#e2a79c', lej = '#cfc8bb';
      return sombra(1, 16.6, 18) + L('M-15.6 -5Q-20 0 -18.4 7', '#8a8378', 1.1) + EL(-18.2, 8.6, 1.3, 2.3, ma) + pata(F, -8, 5, 16, 1.9, lej, ma) + pata(F, 6.6, 5, 16, 1.9, lej, ma)
        + F.E(-5.4, 8.8, 3.3, 2.3, rosa, 0, 0.5)
        + F.S('M-16.4 -6C-12 -9.7 6 -9.7 11 -8.2C14 -6 14.7 2 12.6 6.6C8 9.7 -9 9.7 -14.6 7.1C-17.2 3 -17.8 -3 -16.4 -6Z', bl)
        + P('M-11 -8.3C-6 -9.3 -1 -8.6 0 -5C0.5 -1 -4 1.6 -8 0C-11.6 -1.5 -12.6 -5 -11 -8.3Z', ma, 0.95) + P('M3 2C6 0 10 1 10.6 4.5C10 7.6 6 8.6 3.5 7C2 5.5 2 3.5 3 2Z', ma, 0.95) + P('M-16.2 -2C-14.6 -1 -14 2 -15.3 4.5C-16.9 3 -17.1 0 -16.2 -2Z', ma, 0.95)
        + pata(F, -12, 5.6, 16.4, 2, bl, ma) + pata(F, 10.4, 5.6, 16.4, 2, bl, ma)
        + F.S('M12.6 -10C10 -11.7 8.4 -10.6 8.7 -9C10 -8.1 11.6 -8.4 12.6 -9.2Z', bl, 0.5)
        + F.S('M9 -8.6C12 -11.7 17 -12.2 20 -10.1L24.6 -3C25.6 -1 24.6 1.6 22 1.6L18.4 1C15 0.5 12.4 -2 11.4 -5Z', bl) + P('M12.4 -9.6C15 -11.3 18 -11 19.5 -9.8L20.6 -7C17 -6 14 -7 12.4 -9.6Z', ma, 0.95)
        + F.S('M21 -1.9C22.6 -3.6 25.2 -2.9 25.2 -0.6C25 1.4 22.8 1.9 21.3 1.3Z', rosa, 0.5) + C(24, -1.2, 0.4, '#8a5a52')
        + F.S('M15 -11.3Q14.4 -14.7 17 -15.7Q16.5 -13 17.3 -11.4Z', '#e9dfc2', 0.45) + ojo(18.3, -7.1, 0.95);
    }),
    liebre: o => fig(F => {
      const c = LIEBRE[op(o).v] || LIEBRE.parda, b = oscuro(c, 0.58);
      return sombra(-1, 14.5, 15) + F.E(-14.6, 6.4, 2.9, 2.7, '#f7f5ef', 0, 0.5)
        + F.S('M-15 6C-15 -3 -8 -7.6 0 -6.6C5 -6 9 -3 10.6 1C12 5 11 11 8 14.2L-9 14.2C-13 13 -15 10 -15 6Z', c) + L('M-4.6 12C-10 10 -10.4 4.6 -5.6 2.2C-3 1 -0.4 1.6 1 3.4', b, 0.5, 0.4)
        + F.S('M-9.4 12.1L4 12.1C6.2 12.3 6.4 14.1 4.6 14.3L-9.4 14.3Z', c, 0.55) + F.S('M7 3C9 6 9.6 10 9 12.6L11.8 14.3L6.4 14.3C7 11 6.5 7 5 4.5Z', c, 0.55)
        + F.S('M9 -9C6.4 -14 6.4 -19.6 8.5 -21.2C10.6 -19 11.6 -14 11.6 -9.5Z', oscuro(c, 0.14), 0.55) + F.S('M11.5 -9.5C10 -15 11 -20.2 13.6 -21.2C15.7 -19 15.7 -13.5 14.6 -9Z', c, 0.55) + P('M12.6 -10.6C11.9 -14.5 12.4 -18 13.6 -19.3C14.5 -17.5 14.5 -13.5 13.9 -10.2Z', '#e8b3a6', 0.85)
        + F.S('M7 -6C7 -10.6 11 -12.6 14.6 -11.6C18 -10.6 20.7 -7.5 20.7 -5C20.7 -3 18.6 -1.4 15.6 -1.4C11 -1.4 7.5 -2.4 7 -6Z', c) + ojo(15.2, -7.6, 1.25) + C(20.5, -5.2, 0.75, '#c98a80') + L('M19 -3.6L23 -4.4M19 -3L23 -2', '#b9b0a8', 0.3, 0.9);
    }),
    // Un niño, de busto y de frente.
    persona: () => fig(F => {
      const piel = '#d9a273', pelo = '#3a2a1e';
      return F.S('M-10.4 15C-10.8 6 -7 2 -2.6 1L2.6 1C7 2 10.8 6 10.4 15Z', '#3f7fc0') + L('M-3 1.4Q0 4.6 3 1.4', '#2a5a8c', 0.5)
        + F.S('M-2.1 -3.4L-2.3 1.6Q0 3.8 2.3 1.6L2.1 -3.4Z', oscuro(piel, 0.12), 0.5) + F.E(-5.8, -8.4, 1.1, 1.7, piel, 0, 0.45) + F.E(5.8, -8.4, 1.1, 1.7, piel, 0, 0.45) + F.E(0, -9, 5.8, 6.5, piel, 0, 0.6)
        + F.S('M-6 -9.4C-7.2 -15.6 -2 -17.6 1 -17.1C5.6 -17.1 7.2 -13 6 -9.4C4.6 -12.4 1 -13.6 -2.6 -13C-4.6 -12.5 -5.6 -11 -6 -9.4Z', pelo, 0.5)
        + C(-2.2, -8.4, 0.75, '#2a1c14') + C(2.2, -8.4, 0.75, '#2a1c14') + C(-2.45, -8.65, 0.25, '#ffffff') + C(1.95, -8.65, 0.25, '#ffffff') + L('M-1.8 -5.5Q0 -4.2 1.8 -5.5', '#8a4a35', 0.5) + L('M0 -7.6L-0.5 -6.5', oscuro(piel, 0.3), 0.35);
    }),

    // ---------------------------------------------------------------------------------------------------- lo que no está vivo
    sol: () => fig(F => {
      const rayo = 'M-1.5 -10.6L0 -17.6L1.5 -10.6Z', corto = 'M-1.3 -10.6L0 -14.8L1.3 -10.6Z';
      return P(ov(0, 0, 19), F.luz('#ffd95a')) + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((g, i) => P(giro(i % 2 ? corto : rayo, g), '#ffb82e', 1, 'stroke="#d98a10" stroke-width=".35" stroke-linejoin="round"')).join('')
        + F.S(ov(0, 0, 8.8), '#ffc72c', 0.6);
    }),
    // `vapor`: una nube tenue, que deja leer lo que se escriba encima.
    nube: o => fig(F => {
      const d = 'M-14 9C-22.4 9 -22.8 -1 -14 -3C-13.6 -12.6 0 -15.6 5.6 -8C11 -12 19.6 -8 18 -1.6C24.2 0 23 9 15 9Z';
      if (op(o).vapor) return `<path d="${d}" fill="#dfe8f0" fill-opacity=".26" stroke="#9fb0c0" stroke-opacity=".8" stroke-width=".6"/>` + L('M-8 -1.6Q-3 -6.6 3 -3M6 0Q11 -4 15 0', '#9fb0c0', 0.45, 0.6);
      return `<path d="${d}" fill="${F.d('#ffffff', '#c3cfdb')}" stroke="#8f9fb0" stroke-width=".6" stroke-linejoin="round"/>` + L('M-8 -1.6Q-3 -6.6 3 -3M6 0Q11 -4 15 0M-15 3Q-12 0.6 -9 2', '#aab8c6', 0.5, 0.75) + EL(-6, -8, 4.4, 1.8, '#ffffff', 0.7, -18);
    }),
    gota: () => fig(F => F.S('M0 -13C5 -5 8.2 0 8.2 5A8.2 8.2 0 0 1 -8.2 5C-8.2 0 -5 -5 0 -13Z', '#3f9fe2') + L('M-4.4 3C-5 6 -3.6 8.6 -1.4 9.6', '#ffffff', 1, 0.7) + C(-2.6, -2.6, 0.9, '#ffffff', 0.6)),
    piedra: () => fig(F => sombra(0, 9.7, 16) + F.S('M-15 8C-17.2 0 -12 -7 -4 -9.2C5 -11.2 13 -7 15.6 0C17.7 6 13 9.6 7 9.6L-9 9.6C-12 9.6 -14 9.2 -15 8Z', '#8d9196')
      + P('M-12 -2.6C-8 -8 2 -9.7 8 -7C2 -6 -5 -4.4 -12 -2.6Z', '#ffffff', 0.28) + L('M2 -9L4.2 -3L1 2L3.6 6.4M4.2 -3L9 -1.4M-8 0L-5 4.6L-7 8.6', '#4d5257', 0.45, 0.55) + P('M-14 5C-11 2.6 -8 3 -6.4 5.4C-9 7 -12 7 -14 5Z', '#6f9a4c', 0.55)),
    termo: () => fig(F => `<path d="M-3 -14a3 3 0 0 1 6 0L3 3.6a6.2 6.2 0 1 1 -6 0Z" fill="#eef4f7" fill-opacity=".92" stroke="#74838d" stroke-width=".7"/>`
      + L('M0 8L0 -5', '#d8342b', 2.3) + F.S(ov(0, 9, 4.2), '#d8342b', 0.4) + L('M3.5 -10h2.6M3.5 -6h1.7M3.5 -2h2.6M3.5 2h1.7', '#74838d', 0.5) + L('M-1.5 -13L-1.5 2', '#ffffff', 0.6, 0.8)),
    fuego: () => fig(F => P(ov(0, 2, 15), F.luz('#ff9a2e'), 0.55)
      + F.S('M0 -17C2 -11 9 -6 8.6 2.6C8 9 4 12.2 0 12.2C-4.6 12.2 -8.6 9 -8.6 3C-8.6 -1 -6 -4 -4.6 -8C-3 -5 -2 -4 -1 -4.6C0.6 -8 -1 -12 0 -17Z', '#ef531c', 0.6, F.d('#f7401c', '#ff8a1e'))
      + P('M0.6 -8C2 -4 6 -1 5.6 4.6C5.2 9 3 11 0 11C-3.2 11 -5.6 8.6 -5.4 5C-5.2 2 -3.4 0.6 -2.6 -2C-1.6 0 -0.6 0.4 0 -0.4C0.8 -3 0 -5 0.6 -8Z', '#ffb52a') + P('M0.2 1C1.4 3.4 3 5 2.8 7.6C2.6 9.6 1.4 10.4 0 10.4C-1.6 10.4 -2.8 9.4 -2.8 7.4C-2.8 5.6 -1.4 4.4 -1 3C-0.4 3.8 0 3 0.2 1Z', '#fff1a6')),
  };

  X.en = (x, y, s, nombre, o) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${X[nombre](o)}</g>`;
  // Los nombres de las figuras (para galerías y pruebas).
  X.lista = Object.keys(X).filter(k => k !== 'en');
  return X;
})();
