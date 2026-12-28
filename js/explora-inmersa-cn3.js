// Laboratorios inmersivos de Ciencias del Preicfes, tercera tanda: Dentro de la célula, La célula y Herencia (spec 2026-12-27-icfes-inmersivo).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig, U = INM.util;

  // ---- Un microscopio que acerca: cada paso, el campo mide la mitad.
  const COSAS = [['cabello', 80], ['célula de cebolla', 50], ['glóbulo rojo', 7], ['bacteria', 2], ['virus', 0.1]];
  const campo = z => 200 / 2 ** z, um = x => `${N(x, x < 1 ? 2 : x < 10 ? 1 : 0)} µm`;
  G.microscopio = {
    titulo: 'Un microscopio que se acerca cada vez más', v: { z: 0 }, mandos: { z: { n: 'Acercamientos', u: '', min: 0, max: 10, paso: 1, c: 'a' } },
    calc: v => ({ w: campo(v.z), x: 2 ** v.z }), lee: (v, r) => `$200 \\div 2^{${v.z}} = ${N(r.w, 2)}\\ \\text{µm}$ de campo`,
    dice: (v, r) => { const q = COSAS.filter(([, d]) => d <= r.w && d >= r.w / 20).map(x => x[0]); return (q.length ? `En este campo se reconoce: ${q.join(', ')}.` : 'Lo grande ya no cabe en el campo y lo pequeño todavía es un punto.') + (v.z >= 8 ? ' Con luz ya no se ve tan pequeño: es un microscopio electrónico.' : ''); },
    datos: (v, r) => [{ n: 'Ancho del campo', x: um(r.w), c: 'a' }, { n: 'Más cerca', x: `${N(r.x, 0)} ${r.x === 1 ? 'vez' : 'veces'}`, c: 'c' }, { n: 'El virus ocupa', x: `${N(10 / r.w, r.w > 10 ? 2 : 0)} %`, c: 'd' }],
    aspecto: 1.3, camara: { en: [0, 1.4, 10.5], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { g: [] }; T.toro({ r: 4.1, grosor: 0.12, c: 'gris', metal: 0.6, en: [0, 0, -0.4] });
      const P = [[-0.45, 0, 0], [0.12, 0, 0], [0, 0.1, 0], [0, -0.1, 0], [0, 0, 0]];   // su lugar, en tamaños propios
      COSAS.forEach(([n, d], k) => {
        const o = T.grupo(), I = T.grupo({ dentro: o, en: P[k] });
        if (k === 0) { T.cilindro({ r: 0.5, h: 9, c: 'n1', dentro: I, rugoso: 0.9, sombra: false }); for (let j = 0; j < 16; j++) T.toro({ r: 0.505, grosor: 0.018, c: 'gris', rot: [Math.PI / 2 + 0.12, 0, 0], en: [0, -3.8 + j * 0.5, 0], dentro: I, sombra: false }); }
        if (k === 1) { T.caja({ t: [1, 0.7, 0.5], c: 'd1', opac: 0.28, dentro: I, sombra: false }); T.esfera({ r: 0.13, c: 'a', en: [-0.25, 0.1, 0.05], dentro: I }); }
        if (k === 2) K.torno([[0, 0.05], [0.2, 0.07], [0.38, 0.14], [0.48, 0.1], [0.5, 0], [0.48, -0.1], [0.38, -0.14], [0.2, -0.07], [0, -0.05]], { c: 'bad', dentro: I, rot: [1.1, 0, 0.3] });
        if (k === 3) { T.cilindro({ r: 0.2, h: 0.6, c: 'c', dentro: I, rot: [0, 0, 1.2] }); for (const s of [-1, 1]) T.esfera({ r: 0.2, c: 'c', en: [s * 0.28, -s * 0.108, 0], dentro: I }); }
        if (k === 4) { T.esfera({ r: 0.36, c: 'a', dentro: I }); for (let j = 0; j < 24; j++) { const y = 1 - 2 * (j + 0.5) / 24, q = Math.sqrt(1 - y * y), a = j * 2.4; T.esfera({ r: 0.055, c: 'b', en: [0.44 * q * Math.cos(a), 0.44 * y, 0.44 * q * Math.sin(a)], dentro: I }); } }
        o.userData.e = T.etiqueta(n, { obj: o, off: [0, 0, 0] }); c.g.push([o, d, I]);
        // Cada cosa se dibuja encima de la que es más grande, y la que ya no cabe se desvanece: así ninguna tapa a otra.
        let primera = true; c.m = c.m || []; c.m[k] = []; o.traverse(m => { if (!m.isMesh) return; m.renderOrder = k + 1; m.material.transparent = true; c.m[k].push([m.material, m.material.opacity]); if (primera) { primera = false; m.frustumCulled = false; m.onBeforeRender = q => q.clearDepth(); } });
      }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const z = U.va(c, 'z', v.z, dt, 4), w = 200 / 2 ** z;
      c.g.forEach(([o, d, I], k) => { const s = d / w * 8, op = Math.max(0, Math.min(1, (18 - s) / 9)); o.visible = s > 0.04 && op > 0; o.scale.setScalar(s); I.rotation.y = k > 1 ? t * 0.3 : 0; c.m[k].forEach(([m, x]) => { m.opacity = x * op; }); const e = o.userData.e; e.ver(s > 0.25 && s < 9); e.off = [0, Math.min(3.4, s * 0.55 + 0.25), 0]; });
    },
    grafs: (v, r) => [{ x: { n: 'Acercamientos', de: 0, a: 10, paso: 1 }, y: { n: 'Campo (µm)', de: 0, a: 200, paso: 50 }, curvas: [{ p: INM.curva(campo, 0, 10), c: 'a' }], asas: [{ k: 'z', en: [v.z, r.w], c: 'a', de: x => x }] }],
  };

  // ---- Una mitocondria trabajando: más esfuerzo, más oxígeno, más CO₂. Persona de unos 60 kg.
  const VO = [[0, 0.2], [3, 0.5], [6, 0.8], [9, 2], [12, 2.6]], gasto = s => { const i = Math.min(3, Math.floor(s / 3)), [a, p] = VO[i], [b, q] = VO[i + 1]; return p + (q - p) * (s - a) / (b - a); };
  G.mitocondria = {
    titulo: 'Una mitocondria de un músculo, por dentro', v: { s: 0 }, mandos: { s: { n: 'Rapidez del corredor', u: 'km/h', min: 0, max: 12, paso: 1, c: 'd' } },
    calc: v => ({ o: gasto(v.s), veces: gasto(v.s) / 0.2 }), lee: (v, r) => `$${N(r.o, 1)} \\div 0.2 = ${N(r.veces, 1)}$ veces el reposo`,
    dice: (v, r) => (v.s === 0 ? 'En reposo la mitocondria no para: respiras hasta dormido.' : v.s <= 6 ? 'Caminando, el músculo pide más ATP y la mitocondria gasta más oxígeno.' : 'Corriendo entra mucho más oxígeno y sale mucho más CO₂: por eso jadeas.'),
    datos: (v, r) => [{ n: 'Oxígeno', x: `${N(r.o, 1)} L/min`, c: 'b' }, { n: 'CO₂ que sale', x: `${N(r.o, 1)} L/min`, c: 'n' }, { n: 'Frente al reposo', x: `${N(r.veces, 1)} veces`, c: 'd' }],
    aspecto: 1.7, camara: { en: [0.6, 3.6, 10], mira: [0, 0.2, 0] },
    monta(T, K) {
      const c = {}; T.esfera({ r: 1, c: 'a', opac: 0.16, esc: [3.3, 1.75, 1.6], sombra: false }); T.esfera({ r: 1, c: 'c', opac: 0.2, esc: [3.05, 1.52, 1.4], sombra: false });
      for (let k = 0; k < 6; k++) { const x = -2.1 + k * 0.84, h = 1.15 * Math.sqrt(1 - (x / 3.1) ** 2), s = k % 2 ? 1 : -1; T.caja({ t: [0.24, h * 1.7, 1.5], c: 'c', opac: 0.75, en: [x, s * h * 0.38, -0.1], redondo: 0.45 }); }
      c.o = K.nube(36, { r: 0.1, c: 'b' }); c.o2 = K.nube(36, { r: 0.1, c: 'b' }); c.co = K.nube(36, { r: 0.1, c: 'gris' }); c.atp = K.nube(48, { r: 0.12, c: 'oro', brillo: true }); c.f = 0;
      T.etiqueta('O₂', { en: [-4.3, 1.3, 0] }); T.etiqueta('CO₂', { en: [4.3, 1.3, 0] }); T.etiqueta('ATP', { en: [0, -2.4, 0] }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const q = U.va(c, 'q', r.o, dt), n = Math.round(4 + q * 12); c.f += dt * (0.12 + q * 0.14);
      for (let k = 0; k < 36; k++) { const u = (az(k, 1) + c.f) % 1, y = -0.8 + 1.6 * az(k, 2), z = -0.7 + 1.4 * az(k, 3), on = k < n ? 1 : 0, x = -4.6 + 4.4 * u; c.o.pon(k, x, y, z, on); c.o2.pon(k, x + 0.15, y + 0.08, z, on); c.co.pon(k, 0.3 + 4.3 * u, -y, z, on); }
      for (let k = 0; k < 48; k++) { const u = (az(k, 4) + c.f * 1.2) % 1; c.atp.pon(k, -2.2 + 4.4 * az(k, 5), -0.4 - 2 * u, 0.9 * (az(k, 6) - 0.3), k < n * 1.33 ? 1 - 0.5 * u : 0); } for (const k of ['o', 'o2', 'co', 'atp']) c[k].lista();
    },
    grafs: (v, r) => [{ x: { n: 'Rapidez (km/h)', de: 0, a: 12, paso: 3 }, y: { n: 'Oxígeno (L/min)', de: 0, a: 3, paso: 0.5 }, curvas: [{ p: VO, c: 'b' }], asas: [{ k: 's', en: [v.s, r.o], c: 'b', de: x => x }] }],
  };

  // ---- Una planta acuática que suelta burbujas: primero manda la luz y después lo que falta (CO₂).
  const TOPE = { 1: 24, 2: 36, 3: 42 }, burb = (L, c) => Math.min(0.6 * L, TOPE[c]);
  G.burbujas = {
    titulo: 'Una planta de acuario frente a una lámpara', v: { L: 20, c: 1 }, mandos: { L: { n: 'Luz', u: '%', min: 0, max: 100, paso: 5, c: 'd' }, c: { n: 'CO₂ en el agua', u: 'veces', min: 1, max: 3, paso: 1, c: 'a' } },
    calc: v => ({ b: burb(v.L, v.c), tope: TOPE[v.c], llena: 0.6 * v.L >= TOPE[v.c] }), lee: (v, r) => `Burbujas por minuto: $${N(r.b, 0)}$ de un tope de $${r.tope}$`,
    dice: (v, r) => (v.L === 0 ? 'A oscuras no hay fotosíntesis: no salen burbujas.' : r.llena ? 'Ya sobra luz: ahora el ritmo lo pone el CO₂.' : 'Falta luz: con un poco más, más burbujas.'),
    datos: (v, r) => [{ n: 'Burbujas', x: `${N(r.b, 0)} por min`, c: 'b' }, { n: 'Luz', x: `${v.L} %`, c: 'd' }, { n: 'Lo que manda', x: r.llena ? 'el CO₂' : 'la luz', c: 'a' }],
    aspecto: 1.45, camara: { en: [1.4, 3.6, 10], mira: [0.2, 1.8, 0] },
    monta(T, K) {
      K.mesa(8.6, 4.4); const c = {}; c.v = U.vaso(T, K, { r: 1.5, h: 3.7, en: [1.3, 0, 0], opac: 0.25 }); c.v.nivel(3.3);
      for (let j = 0; j < 5; j++) { const x = 0.7 + j * 0.3, z = 0.35 * Math.sin(j * 2), h = 1.7 + 0.6 * az(j, 1); T.tubo([[x, 0.1, z], [x + 0.08, h / 2, z + 0.1], [x - 0.03, h, z]], { c: 'c3', r: 0.04 }); for (let k = 0; k < 9; k++) { const y = 0.35 + k * h / 9.5, a = k * 2.1 + j; T.esfera({ r: 0.2, c: k % 2 ? 'c' : 'd', esc: [1, 0.18, 0.38], rot: [0, a, 0.4], en: [x + 0.16 * Math.cos(a), y, z - 0.16 * Math.sin(a)] }); } }
      K.varilla([-3.2, 0, 0], [-3.2, 2.4, 0], 0.08, { metal: 0.6 }); T.cono({ r: 0.75, h: 0.9, c: 'a', en: [-2.9, 2.5, 0], rot: [0, 0, 1.75] }); c.h = K.halo('oro', 1, [-2.45, 2.4, 0]); c.haz = T.cono({ r: 1.4, h: 3.4, c: 'oro', opac: 0.1, brillo: true, en: [-0.95, 2.15, 0], rot: [0, 0, 1.65], sombra: false });
      c.b = K.nube(50, { r: 0.09, c: 'blanco' }); c.co = K.nube(36, { r: 0.055, c: 'gris' }); c.f = 0; return c;
    },
    cuadro(c, v, r, t, dt) {
      const L = U.va(c, 'L', v.L / 100, dt), b = U.va(c, 'q', r.b, dt); c.h.scale.setScalar(0.3 + 2.4 * L); c.h.visible = L > 0.02; c.haz.material.opacity = 0.2 * L; c.f += dt * 0.28;
      for (let k = 0; k < 50; k++) { const u = (az(k, 1) + c.f) % 1, x = 0.7 + 1.2 * az(k, 2), y = 1.2 + 2.2 * u; c.b.pon(k, x + 0.06 * Math.sin(u * 20 + k), y, -0.3 + 0.6 * az(k, 3), k < b * 1.15 ? 0.5 + 0.7 * u : 0); }
      for (let k = 0; k < 36; k++) { const a = az(k, 4) * 6.28 + t * 0.1, q = 1.2 * Math.sqrt(az(k, 5)); c.co.pon(k, 1.3 + q * Math.cos(a), 0.3 + 2.8 * zig(az(k, 6) + t * 0.03), q * Math.sin(a), k < v.c * 12 ? 1 : 0); } c.b.lista(); c.co.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Luz (%)', de: 0, a: 100, paso: 20 }, y: { n: 'Burbujas por minuto', de: 0, a: 50, paso: 10 }, curvas: [1, 2, 3].map(k => ({ p: [[0, 0], [TOPE[k] / 0.6, TOPE[k]], [100, TOPE[k]]], c: k === v.c ? 'a' : 'b', cls: k === v.c ? undefined : 'fan', n: `CO₂ × ${k}`, en: [100, TOPE[k] + (k === 3 ? 1.5 : 0)] })), asas: [{ k: 'L', en: [v.L, r.b], c: 'a', de: x => x }] }],
  };

  // ---- Una enzima de la saliva: su bolsillo solo encaja si no hace demasiado calor ni hay mucha acidez.
  const fT = T => (T <= 37 ? 2 ** ((T - 37) / 10) : Math.max(0, 1 - ((T - 37) / 23) ** 2)), fP = p => Math.max(0, 1 - ((p - 7) / 3) ** 2);
  G.enzima = {
    titulo: 'Una enzima de la saliva que corta almidón', v: { T: 10, p: 5 }, mandos: { T: { n: 'Temperatura', u: '°C', min: 0, max: 80, paso: 1, c: 'd' }, p: { n: 'pH', u: '', min: 3, max: 11, paso: 0.5, c: 'a' } },
    calc: v => ({ e: 100 * fT(v.T) * fP(v.p), rota: Math.min(1, Math.max(0, (v.T - 40) / 20) + Math.min(1, Math.abs(v.p - 7) / 3) ** 2) }), lee: (v, r) => `Trabaja al $${N(r.e, 0)}\\,\\%$ de su máximo`,
    dice: (v, r) => (v.T >= 60 ? 'El calor la deformó: el almidón ya no encaja. Esa ya no se arregla: cada prueba usa una enzima nueva.' : r.e >= 90 ? 'Encaja y choca seguido con el almidón: trabaja a tope.' : fP(v.p) < fT(v.T) ? `El medio está ${fP(v.p) < 0.6 ? 'muy' : 'algo'} ${v.p < 7 ? 'ácido' : 'básico'} para ella: su bolsillo cambia de forma.` : v.T < 37 ? 'Encaja bien, pero con frío todo se mueve despacio.' : 'Pasó de su punto: el bolsillo empieza a deformarse.'),
    datos: (v, r) => [{ n: 'Actividad', x: `${N(r.e, 0)} %`, c: 'c' }, { n: 'Temperatura', x: `${v.T} °C`, c: 'd' }, { n: 'pH', x: N(v.p), c: 'a' }],
    aspecto: 1.35, camara: { en: [1.2, 3, 9.5], mira: [0, 0.6, 0] },
    monta(T, K) {
      const c = { b: [] }; for (let k = 0; k < 46; k++) { const a = 0.75 + (k % 23) / 22 * 4.78, j = k >= 23, q = 1.55 + 0.35 * az(k, 1); c.b.push({ m: T.esfera({ r: 0.42 + 0.16 * az(k, 2), c: j ? 'c' : 'c3', rugoso: 0.6 }), p: [q * Math.sin(a), q * Math.cos(a) - 0.1, j ? 0.35 : -0.35], d: [az(k, 3) - 0.5, az(k, 4) - 0.5, az(k, 5) - 0.5] }); }
      c.s = K.nube(4, { r: 0.4, c: 'a' }); c.l = K.nube(24, { r: 0.24, c: 'a1' }); c.f = 0; return c;
    },
    cuadro(c, v, r, t, dt) {
      const q = U.va(c, 'q', r.rota, dt, 4); c.f += dt * (0.02 + 0.5 * r.e / 100); const tem = (0.015 + v.T * 0.0007);
      c.b.forEach((b, k) => b.m.position.set(b.p[0] * (1 - 0.32 * q) + b.d[0] * 2.3 * q + tem * Math.sin(t * 9 + k), b.p[1] * (1 - 0.32 * q) + b.d[1] * 2.3 * q + tem * Math.sin(t * 11 + k * 2), b.p[2] + b.d[2] * q));
      const u = c.f % 1, roto = r.e < 1, y = roto ? 3 + 0.2 * Math.sin(t * 2) : u < 0.4 ? 3.6 - 3.1 * (u / 0.4) : u < 0.55 ? 0.5 : 0.5 + 3.4 * ((u - 0.55) / 0.45), sep = roto || u < 0.5 ? 0 : (u - 0.5) * 3.4;
      for (let k = 0; k < 4; k++) c.s.pon(k, (k - 1.5) * 0.42 + (k < 2 ? -sep : sep), y, 0, 0.75); c.s.lista(); for (let k = 0; k < 24; k++) { const w = c.f * 0.4 + az(k, 7); c.l.pon(k, -4 + 8 * zig(w), 2.4 + 1.8 * az(k, 8), -2 + 3 * az(k, 9), 0.6); } c.l.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Temperatura (°C)', de: 0, a: 80, paso: 20 }, y: { n: 'Actividad (%)', de: 0, a: 100, paso: 25 }, curvas: [{ p: INM.curva(T => 100 * fT(T), 0, 80), c: 'd', cls: 'fan' }, { p: INM.curva(T => 100 * fT(T) * fP(v.p), 0, 80), c: 'd' }], asas: [{ k: 'T', en: [v.T, r.e], c: 'd', de: x => x }] },
      { x: { n: 'pH', de: 3, a: 11, paso: 1 }, y: { n: 'Actividad (%)', de: 0, a: 100, paso: 25 }, curvas: [{ p: INM.curva(p => 100 * fT(v.T) * fP(p), 3, 11), c: 'a' }], asas: [{ k: 'p', en: [v.p, r.e], c: 'a', de: x => x }] }],
  };

  // ---- Una célula en forma de cubo: el alimento entra por la membrana y alcanza 1.5 µm.
  const come = L => (L <= 3 ? 1 : 1 - ((L - 3) / L) ** 3);
  G.cubocelula = {
    titulo: 'Una célula en forma de cubo, cortada por la mitad', v: { L: 8 }, mandos: { L: { n: 'Lado de la célula', u: 'µm', min: 1, max: 8, paso: 1, c: 'a' } },
    calc: v => ({ A: 6 * v.L ** 2, V: v.L ** 3, q: 6 / v.L, f: come(v.L) }), lee: (v, r) => `$${r.A} \\div ${r.V} = ${N(r.q, 2)}$ de membrana por cada µm³`,
    dice: (v, r) => (r.f === 1 ? (v.L === 3 ? 'El alimento llega justo hasta el centro. Un poco más grande y el centro pasa hambre.' : 'Le sobra membrana: todo el interior se alimenta.') : `El centro queda lejos de la membrana: ${N(100 - 100 * r.f, 0)} % del interior no recibe alimento.`),
    datos: (v, r) => [{ n: 'Membrana', x: `${r.A} µm²`, c: 'c' }, { n: 'Interior', x: `${r.V} µm³`, c: 'a' }, { n: 'Alimentado', x: `${N(100 * r.f, 0)} %`, c: 'd' }],
    aspecto: 1.2, camara: { en: [5, 4.6, 9], mira: [0, 1.9, 0] },
    monta(T, K) { K.mesa(7, 6); const c = {}; c.m = T.caja({ t: [1, 1, 0.5], c: 'c', opac: 0.3, redondo: 0.02, sombra: false }); c.a = T.caja({ t: [1, 1, 0.5], c: 'd', opac: 0.55, redondo: 0.02 }); c.h = T.caja({ t: [1, 1, 0.5], c: 'n', redondo: 0.02 }); c.p = K.nube(70, { r: 0.07, c: 'oro' }); return c; },
    cuadro(c, v, r, t, dt) {
      const L = U.va(c, 'L', v.L, dt) * 0.48, d = 1.5 * 0.48, H = Math.max(0, L - 2 * d), y = 0.05 + L / 2; c.m.scale.set(L, L, L); c.m.position.set(0, y, 0); c.a.scale.set(L * 0.985, L * 0.985, L * 0.985); c.a.position.set(0, y, -0.02);
      c.h.visible = H > 0.02; c.h.scale.set(Math.max(0.01, H), Math.max(0.01, H), Math.max(0.01, H + 2 * d) * 0.5); c.h.position.set(0, y, L * 0.125 + 0.02);
      for (let k = 0; k < 70; k++) { const l = k % 4, u = (az(k, 1) + t * 0.18) % 1, s = (az(k, 2) - 0.5) * L, q = L / 2 + 0.7 - u * (0.7 + Math.min(d, L / 2)); c.p.pon(k, l === 0 ? q : l === 1 ? -q : s, y + (l === 2 ? q : l === 3 ? -Math.min(q, L / 2) : s), L * 0.25 + 0.04, l === 3 && q > L / 2 ? 0 : 1); } c.p.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Lado (µm)', de: 0, a: 8, paso: 1 }, y: { n: 'Alimentado (%)', de: 0, a: 105, paso: 25 }, curvas: [{ p: INM.curva(L => 100 * come(L), 0.5, 8), c: 'd' }], asas: [{ k: 'L', en: [v.L, 100 * r.f], c: 'd', de: x => x }] }, { x: { n: 'Lado (µm)', de: 0, a: 8, paso: 1 }, y: { n: 'Crecen distinto', de: 0, a: 550, paso: 100 }, curvas: [{ p: INM.curva(L => 6 * L * L, 0, 8), c: 'c', n: 'membrana', en: [5.4, 235] }, { p: INM.curva(L => L ** 3, 0, 8), c: 'a', n: 'interior', en: [7.3, 480] }], punto: () => [[v.L, r.A, 'c'], [v.L, r.V, 'a']] }],
  };

  // ---- Un tubo del riñón: cuánta agua devuelve a la sangre según lo que tomaste y sudaste. 25 g de urea al día.
  G.rinon = {
    titulo: 'Un tubo del riñón junto a un vaso de sangre', v: { t: 2, s: 1.5 }, mandos: { t: { n: 'Agua que tomas', u: 'L/día', min: 1, max: 5, paso: 0.25, c: 'b' }, s: { n: 'Sudor', u: 'L/día', min: 0, max: 3, paso: 0.5, c: 'd' } },
    calc: v => { const o = Math.max(0.5, v.t - v.s); return { o, falta: Math.max(0, 0.5 - (v.t - v.s)), c: 25 / o }; }, lee: (v, r) => `$25\\ \\text{g} \\div ${N(r.o, 2)}\\ \\text{L} = ${N(r.c, 1)}\\ \\text{g/L}$`,
    dice: (v, r) => (r.falta ? `Al cuerpo le ${r.falta === 1 ? 'falta' : 'faltan'} ${N(r.falta, 2)} L: el riñón ahorra al máximo, pero no puede orinar menos de medio litro.` : r.c > 25 ? 'Hay poca agua: el riñón la devuelve a la sangre y la orina sale oscura.' : 'Sobra agua: el riñón la deja salir y la orina es clara.'),
    datos: (v, r) => [{ n: 'Orina', x: `${N(r.o, 2)} L/día`, c: 'b' }, { n: 'Urea en la orina', x: `${N(r.c, 0)} g/L`, c: 'a' }, { n: 'Agua que falta', x: `${N(r.falta, 2)} L`, c: 'd' }],
    aspecto: 1.4, camara: { en: [0.8, 3, 10.5], mira: [0, 1.9, 0] },
    monta(T, K) {
      const c = {}; T.piso({ y: 0 }); const tubo = [[-3, 4.1, 0], [-1.2, 4.1, 0], [-0.8, 3.6, 0], [-0.8, 1.1, 0], [-0.3, 0.6, 0], [0.2, 1.1, 0], [0.2, 3.4, 0], [0.8, 4, 0], [1.6, 3.7, 0], [1.8, 3, 0], [1.8, 1.9, 0]]; c.k = new T.THREE.CatmullRomCurve3(tubo.map(p => new T.THREE.Vector3(...p)));
      T.tubo(tubo, { c: 'oro', opac: 0.25, r: 0.27, sombra: false }); T.tubo([[-3, 2.6, -0.9], [-1, 2.4, -0.9], [0.8, 2.6, -0.9], [3, 2.4, -0.9]], { c: 'bad', opac: 0.35, r: 0.42, sombra: false }); T.etiqueta('sangre', { en: [-3, 3, -0.9] }); T.etiqueta('tubo del riñón', { en: [-2.4, 4.6, 0] });
      c.v = U.vaso(T, K, { r: 0.75, h: 1.6, en: [1.8, 0.02, 0], c: 'oro' }); c.a = K.nube(90, { r: 0.085, c: 'b' }); c.u = K.nube(26, { r: 0.1, c: 'oro' }); c.m = U.mezcla(K, 'blanco', 'oro'); return c;
    },
    cuadro(c, v, r, t, dt) {
      const o = U.va(c, 'o', r.o, dt), P = new c.k.points[0].constructor(), sale = Math.min(1, 0.1 + o / 5); c.v.nivel(0.1 + o * 0.28); c.v.l.material.color.copy(c.m(U.va(c, 'cc', r.c / 40, dt)));
      for (let k = 0; k < 90; k++) { const u = (az(k, 1) + t * 0.07) % 1, z = 0.35 + 0.35 * az(k, 2), vuelve = az(k, 3) > sale && u > z; c.k.getPointAt(Math.min(u, vuelve ? z : 1), P); const w = vuelve ? Math.min(1, (u - z) * 6) : 0, dx = (az(k, 4) - 0.5) * 0.3, dy = (az(k, 5) - 0.5) * 0.3; c.a.pon(k, P.x + dx + w * 0.9 + (vuelve ? (u - z) * 2.4 : 0), P.y + dy + (2.5 - P.y) * w, -0.9 * w + dy * 0.6, 1); }
      for (let k = 0; k < 26; k++) { c.k.getPointAt((az(k, 6) + t * 0.07) % 1, P); c.u.pon(k, P.x + (az(k, 7) - 0.5) * 0.25, P.y + (az(k, 8) - 0.5) * 0.25, 0.1); } c.a.lista(); c.u.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Agua que tomas (L/día)', de: 1, a: 5, paso: 1 }, y: { n: 'Urea (g/L)', de: 0, a: 55, paso: 10 }, curvas: [{ p: INM.curva(x => 25 / Math.max(0.5, x - v.s), 1, 5, 100), c: 'a' }], asas: [{ k: 't', en: [v.t, r.c], c: 'a', de: x => x }] }],
  };

  // ---- La doble hélice: cuánto hay de una base dice cuánto hay de las otras tres.
  G.helice = {
    titulo: 'Un tramo de ADN de 40 pares de bases', v: { A: 10 }, mandos: { A: { n: 'Adenina', u: '%', min: 5, max: 45, paso: 5, c: 'a' } },
    calc: v => ({ T: v.A, G: 50 - v.A, C: 50 - v.A, pares: v.A * 0.8, p2: v.A * 0.8 * 2 + (40 - v.A * 0.8) * 3 }), lee: (v, r) => `$${v.A} + ${r.T} + ${r.G} + ${r.C} = 100\\,\\%$`,
    dice: (v, r) => `Hay ${N(r.pares, 0)} pares A–T y ${N(40 - r.pares, 0)} pares G–C: donde hay una, enfrente está su pareja.`,
    datos: (v, r) => [{ n: 'A y T', x: `${v.A} % y ${v.A} %`, c: 'a' }, { n: 'G y C', x: `${r.G} % y ${r.G} %`, c: 'd' }, { n: 'Puentes de H', x: `${N(r.p2, 0)}`, c: 'c' }],
    aspecto: 0.95, camara: { en: [0, 1, 13], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { T, g: T.grupo({ rot: [0, 0, 0.18] }), q: [] }, h = (k, s) => { const a = k * 0.3 + (s ? Math.PI : 0); return [1.5 * Math.cos(a), -3.9 + k * 0.2, -1.5 * Math.sin(a)]; };
      for (const s of [0, 1]) T.tubo(Array.from({ length: 40 }, (_, k) => h(k, s)), { c: s ? 'b' : 'n1', r: 0.13, dentro: c.g, seg: 200 });
      for (let k = 0; k < 40; k++) { const a = h(k, 0), b = h(k, 1), m = a.map((x, i) => (x + b[i]) / 2), P = f => a.map((x, i) => x + (b[i] - x) * f); c.q.push({ i: K.varilla(a, P(0.47), 0.085, { c: 'a', dentro: c.g }), d: K.varilla(P(0.53), b, 0.085, { c: 'b', dentro: c.g }), o: az(k, 3), m }); }
      c.or = c.q.map((_, k) => k).sort((x, y) => c.q[x].o - c.q[y].o); c.et = ['A–T', 'G–C'].map((t, i) => T.etiqueta(t, { en: [i ? 2.7 : -2.7, 3.6, 0], c: i ? 'd' : 'a' })); return c;
    },
    cambia(c, v, r) { const n = Math.round(r.pares); c.or.forEach((k, j) => { const at = j < n, giro = az(k, 5) > 0.5, q = c.q[k], [x, y] = at ? ['a', 'b'] : ['d', 'oro']; [[q.i, giro ? y : x], [q.d, giro ? x : y]].forEach(([m, t]) => { c.tin ||= {}; const z = c.tin[t] ||= new m.material.color.constructor(c.T.tinta(t)); m.material.color.copy(z); m.material.emissive.copy(z); }); }); },
    cuadro(c, v, r, t, dt) { c.g.rotation.y += dt * 0.35; },
    grafs: (v, r) => [{ x: { n: 'Adenina (%)', de: 0, a: 50, paso: 10 }, y: { n: 'Las otras (%)', de: 0, a: 50, paso: 10 }, curvas: [{ p: [[0, 0], [50, 50]], c: 'b', n: 'T', en: [47, 45] }, { p: [[0, 50], [50, 0]], c: 'd', n: 'G y C', en: [11, 45] }], asas: [{ k: 'A', en: [v.A, r.T], c: 'b', de: x => x }], punto: () => [v.A, r.G, 'd'] }],
  };

  // ---- Guisantes de un cruce Aa × Aa: con pocos, cualquier cosa; con muchos, casi una cuarta parte.
  const GUI = Array.from({ length: 400 }, (_, k) => az(k + 11, 7) < 0.25), ACU = GUI.reduce((a, x) => (a.push((a.at(-1) || 0) + x), a), []), pct = n => 100 * ACU[n - 1] / n;
  G.guisantes = {
    titulo: 'La cosecha de un cruce Aa × Aa', v: { n: 4 }, mandos: { n: { n: 'Guisantes contados', u: '', min: 4, max: 400, paso: 4, c: 'a' } },
    calc: v => { let m = 0; for (let k = v.n; k <= 400; k++) m = Math.max(m, Math.abs(pct(k) - 25)); return { v: ACU[v.n - 1], p: pct(v.n), m }; }, lee: (v, r) => `$${r.v} \\div ${v.n} = ${N(r.p, 1)}\\,\\%$ verdes`,
    dice: (v, r) => (v.n < 20 ? 'Con tan pocos, un guisante más o menos cambia todo el porcentaje.' : r.m <= 3 ? 'Ya no se aleja: ronda el 25 % del cuadro.' : 'Todavía sube y baja bastante.'),
    datos: (v, r) => [{ n: 'Amarillos', x: `${v.n - r.v}`, c: 'a' }, { n: 'Verdes (aa)', x: `${r.v}`, c: 'c' }, { n: 'Verdes', x: `${N(r.p, 1)} %`, c: 'd' }],
    aspecto: 1.5, camara: { en: [0, 7.5, 7.6], mira: [0, 0, 0.2] },
    monta(T, K) { K.mesa(9, 6.2); T.caja({ t: [8.4, 0.12, 5.6], c: 'blanco', en: [0, 0.06, 0], propia: 0.25, redondo: 0.3 }); const c = { p: K.nube(400, { r: 0.13 }), y: Array(400).fill(3) }; GUI.forEach((g, k) => c.p.color(k, g ? 'c3' : 'oro')); return c; },
    cuadro(c, v, r, t, dt) { for (let k = 0; k < 400; k++) { const on = k < v.n; c.y[k] = on ? Math.max(0.25, c.y[k] - dt * (5 + 4 * az(k, 1))) : 3; const i = k % 25, j = Math.floor(k / 25); c.p.pon(k, -3.84 + i * 0.32, c.y[k], -2.4 + j * 0.32, on ? 1 : 0); } c.p.lista(); },
    grafs: (v, r) => [{ x: { n: 'Guisantes contados', de: 0, a: 400, paso: 100 }, y: { n: 'Verdes (%)', de: 0, a: 60, paso: 20 }, curvas: [{ p: Array.from({ length: Math.ceil(v.n / 2) }, (_, k) => [2 * k + 2, Math.min(60, pct(2 * k + 2))]), c: 'c' }], marcas: [{ y: 25, t: 'lo que dice el cuadro' }], asas: [{ k: 'n', en: [v.n, Math.min(60, r.p)], c: 'c', de: x => x }] }],
  };

  // ---- Barajar cromosomas: cada par se acomoda al azar, y cada par más duplica las combinaciones.
  G.baraja = {
    titulo: 'Los pares de cromosomas antes de separarse', v: { n: 1 }, mandos: { n: { n: 'Pares de cromosomas', u: '', min: 1, max: 8, paso: 1, c: 'a' } },
    calc: v => ({ g: 2 ** v.n }), lee: (v, r) => `$2^{${v.n}} = ${r.g}$ gametos distintos`, dice: (v, r) => (v.n === 1 ? 'Un solo par tiene dos maneras de acomodarse.' : `Cada par elige lado por su cuenta: ${Array(Math.min(4, v.n)).fill(2).join(' · ')}${v.n > 4 ? ' · …' : ''} da ${r.g}.`),
    datos: (v, r) => [{ n: 'Pares', x: `${v.n}`, c: 'a' }, { n: 'Gametos distintos', x: `${r.g}`, c: 'c' }, { n: 'Humanos: 23 pares', x: '8 millones', c: 'd' }],
    aspecto: 1.35, camara: { en: [0, 2.4, 10.5], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { p: [], ha: [] }; T.esfera({ r: 3.9, c: 'b1', opac: 0.1, esc: [1.25, 1, 0.5], sombra: false }); for (const s of [-1, 1]) { T.esfera({ r: 0.2, c: 'oro', en: [4.3 * s, 0, 0] }); }
      for (let k = 0; k < 8; k++) { const g = T.grupo(), h = 0.62 - k * 0.035; for (const s of [-1, 1]) for (const z of [-1, 1]) { K.varilla([s * 0.42 + z * 0.12, h, 0], [s * 0.42 - z * 0.12, -h, 0], 0.105, { c: s < 0 ? 'a' : 'c', dentro: g }); for (const e of [-1, 1]) T.esfera({ r: 0.105, c: s < 0 ? 'a' : 'c', en: [s * 0.42 + z * e * 0.12, e * h, 0], dentro: g }); } c.p.push({ g, a: 0, s: k % 2 }); for (const s of [-1, 1]) c.ha.push([K.varilla([4.3 * s, 0, 0], [0.5 * s, 1, 0], 0.012, { c: 'gris', opac: 0.6, sombra: false }), s, k]); }
      T.etiqueta('azules: de la madre', { en: [-2.2, 3.8, 0], c: 'a' }); T.etiqueta('verdes: del padre', { en: [2.2, 3.8, 0], c: 'c' }); c.t = 0; return c;
    },
    cuadro(c, v, r, t, dt) {
      c.t += dt; if (c.t > 1.7) { c.t = 0; c.b = (c.b || 0) + 1; c.p.forEach((p, k) => { p.s = az(k + c.b * 9, 3) > 0.5 ? 1 : 0; }); }
      const esc = v.n > 5 ? 0.72 : 0.95, alto = v.n > 5 ? 0.86 : 1.15; c.p.forEach((p, k) => { p.a += (p.s * Math.PI - p.a) * (1 - Math.exp(-dt * 6)); p.g.visible = k < v.n; p.g.rotation.y = p.a; p.g.scale.set(esc, esc * (v.n > 5 ? 0.62 : 0.8), esc); p.g.position.y = (k - (v.n - 1) / 2) * -alto; });
      c.ha.forEach(([m, s, k]) => { m.visible = k < v.n; const y = (k - (v.n - 1) / 2) * -alto, A = m.position.clone().set(4.3 * s, 0, 0), B = m.position.clone().set(0.4 * s, y, 0), d = B.clone().sub(A), n = d.length(); m.scale.y = n / m.geometry.parameters.height; m.position.copy(A).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(m.position.clone().set(0, 1, 0), d.normalize()); });
    },
    grafs: (v, r) => [{ x: { n: 'Pares de cromosomas', de: 0, a: 8, paso: 1 }, y: { n: 'Gametos distintos', de: 0, a: 260, paso: 50 }, curvas: [{ p: Array.from({ length: 9 }, (_, k) => [k, 2 ** k]), c: 'c' }], asas: [{ k: 'n', en: [v.n, r.g], c: 'c', de: x => x }] }],
  };

  // ---- Pinzones y semillas: la población cambia porque unos dejan más crías, no porque a nadie le crezca el pico.
  const pico = (s, g) => 9 + (s - 9) * (1 - 0.72 ** g), CAMP = m => x => 100 * Math.exp(-((x - m) ** 2) / 1.28) / 2.005;   // desviación 0.8 mm
  G.pinzones = {
    titulo: 'Una población de pinzones y las semillas de su isla', v: { s: 9, g: 0 }, mandos: { s: { n: 'Pico que mejor abre las semillas', u: 'mm', min: 8, max: 13, paso: 1, c: 'd' }, g: { n: 'Generaciones', u: '', min: 0, max: 10, paso: 1, c: 'a' } },
    calc: v => ({ m: pico(v.s, v.g) }), lee: (v, r) => `Pico medio: de $9$ a $${N(r.m, 1)}\\ \\text{mm}$`,
    dice: (v, r) => (v.s === 9 ? 'Las semillas son las de siempre: el pico medio se queda igual.' : v.g === 0 ? 'Cambiaron las semillas, pero todavía no han nacido crías.' : `Los de pico ${v.s > 9 ? 'grueso' : 'fino'} comieron mejor y dejaron más crías con ese pico. Ningún adulto cambió.`),
    datos: (v, r) => [{ n: 'Pico medio', x: `${N(r.m, 1)} mm`, c: 'a' }, { n: 'Generaciones', x: `${v.g}`, c: 'c' }, { n: 'Semilla pide', x: `${v.s} mm`, c: 'd' }],
    aspecto: 1.6, camara: { en: [1.6, 3.4, 10], mira: [0, 1.2, 0] },
    monta(T, K) {
      K.mesa(9.6, 5); const c = { p: [] };
      for (let k = 0; k < 9; k++) { const i = k % 5, j = k < 5 ? 0 : 1, g = T.grupo({ en: [(i - (j ? 1.5 : 2)) * 1.85, 0.75 + (j ? 0.5 : 0), j ? -1.4 : 0.1], rot: [0, -0.65 + 0.3 * az(k, 2), 0] }), col = ['n1', 'gris'][k % 2]; T.esfera({ r: 0.5, c: col, esc: [1.15, 0.95, 0.9], dentro: g }); T.esfera({ r: 0.34, c: col, en: [0.38, 0.55, 0], dentro: g }); T.esfera({ r: 0.05, c: 'blanco', en: [0.55, 0.66, 0.24], dentro: g, brillo: true }); T.caja({ t: [0.6, 0.08, 0.28], c: 'n', en: [-0.72, 0.05, 0], rot: [0, 0, -0.25], dentro: g }); for (const z of [-0.14, 0.14]) K.varilla([0, -0.4, z], [0.04, -0.75 - (j ? 0.5 : 0), z], 0.03, { c: 'oro', dentro: g }); const b = T.cono({ r: 0.2, h: 0.5, c: 'oro', rot: [0, 0, -Math.PI / 2 - 0.12], en: [0.85, 0.52, 0], dentro: g }); c.p.push({ g, b, d: (k - 4) * 0.3 }); }
      c.sem = K.nube(60, { r: 0.1, c: 'd' }); c.m = 9; c.u = 1; return c;
    },
    cuadro(c, v, r, t, dt) {   // al pasar generaciones salen unos pájaros y entran otros, con su pico ya hecho: a ninguno le crece
      const s = U.va(c, 's', v.s, dt, 4); if (c.u >= 1 && r.m !== c.m) c.u = 0; if (c.u < 1) { const a = c.u; c.u = Math.min(1, a + dt * 1.6); if (a < 0.5 && c.u >= 0.5) c.m = r.m; } const ve = Math.max(0.001, Math.abs(1 - 2 * c.u));
      c.p.forEach(p => { p.g.scale.setScalar(ve); const q = (c.m + p.d) / 9; p.b.scale.set(q ** 2.4, 1 + (q - 1) * 0.5, q ** 2.4); }); for (let k = 0; k < 60; k++) c.sem.pon(k, -4.4 + 8.8 * az(k, 1), 0.06 + 0.06 * (s / 9), 1 + 1.2 * az(k, 2), (s / 9) ** 2.2); c.sem.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Grosor del pico (mm)', de: 6, a: 15, paso: 1 }, y: { n: 'Pinzones (%)', de: 0, a: 60, paso: 20 }, curvas: [{ p: INM.curva(CAMP(9), 6, 15, 90), c: 'b', cls: 'fan', n: 'al inicio', en: [8.6, 52] }, { p: INM.curva(CAMP(r.m), 6, 15, 90), c: 'a', cls: 'area' }, { p: INM.curva(CAMP(r.m), 6, 15, 90), c: 'a' }], punto: () => [r.m, CAMP(r.m)(r.m), 'a'] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-organelos-1', { 'Paso a paso: qué tan pequeño es': [inmHaz('microscopio', 'Acércate paso a paso hasta que el **virus**, de 0.1 µm, ocupe al menos la **cuarta parte** del campo.', { hasta: r => 0.1 / r.w >= 0.25, sol: { z: 9 }, predice: pre('Cuando el virus se ve grande, ¿qué pasa con la célula de cebolla?', ['Se ve entera, muy grande', 'Ya no cabe en el campo', 'Se ve del mismo tamaño'], 1, 'La célula mide 50 µm: unas 500 veces más que el virus. El campo ya es mucho más pequeño que ella.') }, 'Célula, bacteria y virus no son «igual de chiquitos»: entre la célula de cebolla y el virus hay unas 500 veces.')] });
  inmSuma('icf-cn-organelos-2', { 'Más esfuerzo, más respiración': [inmHaz('mitocondria', 'En reposo se gastan 0.2 L de oxígeno por minuto. Sube la **rapidez** hasta que el gasto sea **10 veces** mayor.', { hasta: r => Math.abs(r.veces - 10) < 0.01, sol: { s: 9 }, predice: pre('Al correr entra más oxígeno a las mitocondrias. ¿Qué pasa con el CO₂ que sale?', ['También aumenta', 'Queda igual', 'Disminuye'], 0, 'La misma reacción que gasta el oxígeno produce el CO₂: si una va más rápido, la otra también.') }, 'De caminar a correr la línea se empina: el músculo pide ATP y la mitocondria responde.')] });
  inmSuma('icf-cn-organelos-3', { 'Paso a paso: contar burbujas': [inmHaz('burbujas', 'Consigue **36 burbujas por minuto o más**. Prueba primero solo con la luz.', { hasta: r => r.b >= 36, sol: { L: 60, c: 2 }, predice: pre('Ya hay mucha luz y sigues subiéndola. ¿Qué pasa con las burbujas?', ['Siguen aumentando igual', 'Llegan a un tope', 'Se acaban'], 1, 'Cuando sobra luz, falta otra cosa: el CO₂. La planta no puede ir más rápido.') }, 'La parte inclinada la manda la luz; la parte plana, el CO₂. Para subir hay que dar lo que falta.')] });
  inmSuma('icf-cn-organelos-4', { 'El calor y la acidez': [inmHaz('enzima', 'Busca la temperatura y el **pH** en que esta enzima de la saliva trabaja al **90 % o más**.', { hasta: r => r.e >= 90, sol: { T: 37, p: 7 }, predice: pre('Si calentar de 10 a 37 °C la acelera, ¿qué pasa a 80 °C?', ['Va todavía más rápido', 'Se deforma y deja de trabajar', 'Queda igual que a 37 °C'], 1, 'El calor también sacude a la enzima: pierde su forma y el almidón ya no encaja.') }, 'Cerca de 37 °C y pH 7, como en la boca. En el ácido del estómago esta enzima deja de cortar.')] });
  inmSuma('icf-cn-celula-1', { 'Difusión: de donde hay más a donde hay menos': [inmHaz('cubocelula', 'En este modelo, el alimento se difunde solo 1.5 µm hacia adentro. Busca la célula **más grande** en la que llega a **todo** el interior.', { hasta: (r, v) => v.L === 3, sol: { L: 3 }, predice: pre('Si el lado de la célula se duplica, ¿cuánto crece su interior?', ['El doble', 'Cuatro veces', 'Ocho veces'], 2, 'El interior crece dos por dos por dos. La membrana crece solo cuatro veces: no alcanza.') }, 'Al crecer, el interior le gana a la membrana. Por eso las células son pequeñas y se dividen.')] });
  inmSuma('icf-cn-celula-2', { 'Más difícil: el riñón y el agua': [inmHaz('rinon', 'Hoy sudaste 1.5 L. **Toma agua** hasta que la orina tenga **20 g de urea por litro o menos**.', { mueve: ['t'], hasta: r => r.c <= 20, sol: { t: 2.75 }, predice: pre('Sudas mucho y tomas lo mismo de siempre. ¿Cómo sale la orina?', ['Más clara', 'Más oscura y poca', 'Igual'], 1, 'El riñón devuelve agua a la sangre para no perderla. La misma urea sale en menos agua.') }, 'La urea es la misma, 25 g. Lo que el riñón ajusta es el agua, y así la sangre se mantiene estable.')] });
  inmSuma('icf-cn-celula-3', { 'Las cuatro bases y sus parejas': [inmHaz('helice', 'Mueve la **adenina** hasta que la **guanina** sea el **20 %** de las bases, casi como en el ADN humano.', { hasta: r => r.G === 20, sol: { A: 30 }, predice: pre('En un ADN la adenina es el 10 %. ¿Cuánta timina hay?', ['10 %', '40 %', 'No se puede saber'], 0, 'Frente a cada A siempre hay una T: hay las mismas de una que de la otra.') }, 'A con T y G con C: basta con saber una para conocer las cuatro. $30 + 30 + 20 + 20 = 100$.')] });
  inmSuma('icf-cn-herencia-1', { 'Lo que se espera': [inmHaz('guisantes', 'El cuadro de Aa × Aa dice 25 % de verdes. Cuenta más **guisantes** hasta que el porcentaje ya no se aleje más de **3 puntos**.', { hasta: r => r.m <= 3, sol: { n: 200 }, predice: pre('El cuadro dice 1 de cada 4. En una vaina con 4 guisantes, ¿hay siempre un verde?', ['Sí, siempre uno', 'No, puede haber ninguno, uno o varios', 'Nunca hay verdes'], 1, 'Cada guisante es un sorteo aparte. La cuarta parte se nota cuando son muchos.') }, 'El cuadro da la probabilidad de cada hijo. Con muchos, el porcentaje se acerca a ella.')] });
  inmSuma('icf-cn-herencia-2', { 'Barajar: por qué cada gameto es distinto': [inmHaz('baraja', 'Cada par se acomoda al azar. Pon los **pares** que hacen falta para tener **64 gametos distintos**.', { hasta: r => r.g === 64, sol: { n: 6 }, predice: pre('Con 3 pares hay 8 gametos distintos. ¿Cuántos hay con 4?', ['9', '12', '16'], 2, 'El par nuevo tiene dos maneras de acomodarse, y cada una va con las ocho de antes.') }, 'Cada par duplica las combinaciones: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 64$. Por eso los hermanos no son iguales.')] });
  inmSuma('icf-cn-herencia-3', { 'La población cambia': [inmHaz('pinzones', 'Una sequía deja semillas grandes. Cambia las **semillas** y deja pasar **generaciones** hasta que el pico medio sea de **11 mm o más**.', { hasta: r => r.m >= 11, sol: { s: 12, g: 4 }, predice: pre('Solo quedan semillas duras. ¿Qué le pasa a cada pinzón adulto?', ['El pico le crece para abrirlas', 'Su pico no cambia; unos comen mejor que otros', 'Aprende a tener el pico grueso'], 1, 'El pico viene de nacimiento. Los que ya lo tenían grueso comen mejor y dejan más crías.') }, 'La curva entera se corrió: cambió la población, no cada pinzón.')] });
})();
