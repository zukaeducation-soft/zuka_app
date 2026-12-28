// Laboratorios inmersivos de Ciencias del Preicfes, segunda tanda: Indagación, Medir y Partículas (spec 2026-12-27-icfes-inmersivo).
// Aquí van también las piezas que comparten las tandas -cn2 a -cn5: INM.util.
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig;
  const U = INM.util = {
    // Acerca c[k] a x sin saltos.
    va(c, k, x, dt, q = 6) { if (c[k] == null) c[k] = x; return c[k] += (x - c[k]) * (1 - Math.exp(-dt * q)); },
    // Vaso de vidrio con su líquido: `nivel(h)` pone la altura del líquido. Devuelve también la malla para teñirla.
    vaso(T, K, op = {}) {
      const { r = 1, h = 2, en = [0, 0, 0], c = 'b' } = op, g = T.grupo({ en, dentro: op.dentro });
      K.torno([[0, 0.02], [r, 0.02], [r, h], [r + 0.05, h + 0.05], [r - 0.06, h + 0.05], [r - 0.06, 0.1], [0, 0.1]], { c: 'b1', opac: 0.2, dentro: g, sombra: false });
      const l = T.cilindro({ r: r - 0.09, h: 1, c, opac: op.opac || 0.55, dentro: g, sombra: false });
      return { g, l, nivel(y) { l.visible = y > 0.01; l.scale.y = Math.max(0.01, y); l.position.y = 0.1 + y / 2; } };
    },
    // Personas de juego: cuerpo y cabeza en nubes (una sola llamada de dibujo por parte).
    gente(T, K, n, op = {}) {
      const e = op.esc || 1, b = K.nube(n, { caja: [0.34 * e, 0.55 * e, 0.24 * e] }), h = K.nube(n, { r: 0.17 * e });
      return { pon(k, x, z, y = 0) { b.pon(k, x, y + 0.3 * e, z); h.pon(k, x, y + 0.76 * e, z); }, color(k, c) { b.color(k, c); h.color(k, c); }, lista() { b.lista(); h.lista(); } };
    },
    // Una planta en su matera: `alto(h)` la hace crecer.
    planta(T, K, en, op = {}) {
      const g = T.grupo({ en, esc: op.esc || 1 }); K.torno([[0, 0], [0.32, 0], [0.45, 0.6], [0.5, 0.6], [0.5, 0.7], [0.4, 0.7], [0.36, 0.55], [0, 0.55]], { c: op.c || 'n1', dentro: g, rugoso: 0.8 });
      T.cilindro({ r: 0.4, h: 0.05, c: 'n3', en: [0, 0.6, 0], dentro: g, rugoso: 1 });
      const t = T.cilindro({ r: 0.045, h: 1, c: 'd3', dentro: g }), hs = Array.from({ length: 9 }, (_, k) => { const o = T.grupo({ dentro: g }); T.esfera({ r: 0.24, c: k % 2 ? 'c' : 'd', esc: [1, 0.16, 0.5], en: [0.24, 0, 0], dentro: o }); return o; });
      return { g, alto(h) { t.scale.y = Math.max(0.05, h); t.position.y = 0.6 + h / 2; hs.forEach((o, k) => { const y = 0.3 + k * 0.28; o.visible = y <= h + 0.05; o.position.y = 0.6 + Math.min(y, h); o.rotation.set(0, k * 2.4, 0.45); }); } };
    },
    // Columna que crece desde el piso (para comparar cantidades en la escena).
    barra(T, en, c, w = 0.6) { const m = T.caja({ t: [w, 1, w], c, redondo: 0.06 }); return h => { h = Math.max(0.02, h); m.scale.y = h; m.position.set(en[0], (en[1] || 0) + h / 2, en[2] || 0); }; },
    mezcla(K, a, b) { const A = K.col(a), B = K.col(b), M = A.clone(); return x => M.copy(A).lerp(B, Math.max(0, Math.min(1, x))); },
  };

  // ---- Dos materas: A es el control; en B se escoge qué cambiar. Solo si cambia una cosa se sabe qué la hizo crecer.
  const crece = (agua, luz, abono) => 8 + 0.06 * agua + 1.2 * luz + 0.5 * abono, sig = (d, H) => H * d * d * (60 - 2 * d) / 8000;   // d de 0 a 20 días
  G.materas = {
    titulo: 'Dos plantas: la del grupo de control y la de la prueba', v: { agua: 150, luz: 9, abono: 10 }, dura: 5,
    mandos: { agua: { n: 'Agua de B', u: 'mL', min: 50, max: 200, paso: 25, c: 'b' }, luz: { n: 'Luz de B', u: 'h', min: 3, max: 12, paso: 1, c: 'd' }, abono: { n: 'Abono de B', u: 'g', min: 0, max: 20, paso: 5, c: 'a' } },
    calc: v => ({ A: crece(100, 6, 0), B: crece(v.agua, v.luz, v.abono), n: (v.agua !== 100) + (v.luz !== 6) + (v.abono > 0) }),
    lee: (v, r) => `$${N(r.B)} - ${N(r.A)} = ${N(r.B - r.A).replace('−', '-')}\\ \\text{cm}$`,
    dice: (v, r) => (r.n === 0 ? 'Las dos materas son iguales: no se prueba nada.' : r.n > 1 ? `Cambian ${r.n} cosas a la vez: no se sabe a cuál se debe la diferencia.` : `Solo cambia ${v.abono ? 'el abono' : v.agua !== 100 ? 'el agua' : 'la luz'}: la diferencia se debe a eso.`),
    datos: (v, r, t) => { const d = Math.min(20, t * 4); return [{ n: 'Día', x: N(d, 0), c: 'c' }, { n: 'Planta A', x: `${N(sig(d, r.A))} cm`, c: 'b' }, { n: 'Planta B', x: `${N(sig(d, r.B))} cm`, c: 'a' }]; },
    aspecto: 1.45, camara: { en: [1.5, 4, 11], mira: [0, 1.7, 0] },
    monta(T, K) {
      K.mesa(8.5, 4.6); const c = {}; c.a = U.planta(T, K, [-2.1, 0, 0]); c.b = U.planta(T, K, [2.1, 0, 0], { c: 'a' });
      c.g = [-2.1, 2.1].map((x, i) => { const g = T.grupo({ en: [x, 0, 0] }); K.varilla([-1.2, 0, -0.6], [-1.2, 4.4, -0.6], 0.05, { dentro: g }); K.varilla([-1.2, 4.4, -0.6], [0, 4.4, 0], 0.05, { dentro: g }); T.cono({ r: 0.5, h: 0.5, c: 'gris', metal: 0.5, en: [0, 4.35, 0], dentro: g }); const f = T.cono({ r: 1, h: 3.4, c: 'oro', opac: 0.12, brillo: true, en: [0, 2.5, 0], dentro: g, sombra: false }); T.etiqueta(i ? 'B: prueba' : 'A: control', { en: [x, 0.25, 1.2] }); return f; });
      c.v = [-0.9, 3.3].map(x => U.vaso(T, K, { r: 0.35, h: 1.2, en: [x, 0, 1.1] })); c.v[0].nivel(0.5);
      c.ab = K.nube(40, { r: 0.05, c: 'blanco' }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const d = Math.min(20, t * 4); c.a.alto(sig(d, r.A) * 0.09); c.b.alto(sig(d, r.B) * 0.09);
      c.g[0].material.opacity = 0.12; c.g[1].material.opacity = 0.02 * v.luz; c.v[1].nivel(U.va(c, 'ag', v.agua / 200, dt));
      for (let k = 0; k < 40; k++) { const a = az(k, 1) * 6.28, q = 0.36 * Math.sqrt(az(k, 2)); c.ab.pon(k, 2.1 + q * Math.cos(a), 0.66, q * Math.sin(a), k < v.abono * 2 ? 1 : 0); } c.ab.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Días', de: 0, a: 20, paso: 5 }, y: { n: 'Altura (cm)', de: 0, a: 45, paso: 15 }, curvas: [{ p: INM.curva(d => sig(d, r.A), 0, 20), c: 'b', n: 'A', en: [20, r.A - 5] }, { p: INM.curva(d => sig(d, r.B), 0, 20), c: 'a', n: 'B' }], punto: (_, q, t) => { const d = Math.min(20, t * 4); return [[d, sig(d, q.A), 'b'], [d, sig(d, q.B), 'a']]; } }],
  };

  // ---- Medir muchas veces el tiempo de una bola que baja por una rampa: el promedio se asienta.
  const RUIDO = [0.21, -0.12, 0.16, 0.05, -0.18, 0.11, -0.07, -0.14, 0.09, 0.02, -0.1, 0.13, -0.04, -0.16, 0.07, 0.03, -0.09, 0.12, -0.05, -0.04], MED = RUIDO.map(x => +(2 + x).toFixed(2));
  const prom = n => MED.slice(0, n).reduce((a, x) => a + x, 0) / n, FIN = prom(20), firme = n => { let m = 0; for (let k = n; k <= 20; k++) m = Math.max(m, Math.abs(prom(k) - FIN)); return m; };
  G.repetir = {
    titulo: 'Una bola baja por una rampa y se cronometra', v: { n: 1 }, mandos: { n: { n: 'Medidas', u: '', min: 1, max: 20, paso: 1, c: 'a' } },
    calc: v => ({ p: prom(v.n), f: firme(v.n), ult: MED[v.n - 1], min: Math.min(...MED.slice(0, v.n)), max: Math.max(...MED.slice(0, v.n)) }),
    lee: (v, r) => (v.n === 1 ? `$${N(r.ult, 2)}\\ \\text{s}$ y nada más` : `Promedio de ${v.n}: $${N(r.p, 2)}\\ \\text{s}$`),
    dice: (v, r) => (v.n === 1 ? 'Una sola medida: el dedo del cronómetro pudo adelantarse o atrasarse.' : r.f <= 0.03 ? 'Unas medidas salieron largas y otras cortas: en el promedio casi se cancelan. Ya no se mueve.' : 'El promedio todavía salta con cada medida nueva.'),
    datos: (v, r) => [{ n: 'Última medida', x: `${N(r.ult, 2)} s`, c: 'b' }, { n: 'Promedio', x: `${N(r.p, 2)} s`, c: 'a' }, { n: 'Entre', x: `${N(r.min, 2)} y ${N(r.max, 2)} s`, c: 'c' }],
    aspecto: 1.7, camara: { en: [2, 4.4, 10.5], mira: [0, 1.4, 0] },
    monta(T, K) {
      K.mesa(10, 5); const c = {}; T.caja({ t: [6.6, 0.14, 1], c: 'b1', en: [-1.2, 1.75, -1.2], rot: [0, 0, -0.32] }); T.caja({ t: [0.3, 2.8, 1], c: 'n1', en: [-4.2, 1.4, -1.2] }); T.caja({ t: [0.12, 0.9, 1.1], c: 'd', en: [2.1, 0.45, -1.2] });
      c.bola = T.esfera({ r: 0.28, c: 'a', metal: 0.5 });
      // recta de las medidas: cada una deja una ficha encima de su valor (en décimas)
      for (let k = 0; k <= 6; k++) { const x = -3 + k; T.caja({ t: [0.04, 0.04, 0.4], c: 'gris', en: [x, 0.03, 1.4] }); T.etiqueta(N(1.7 + k / 10, 1), { en: [x, 0.05, 1.95], cls: 'num' }); }
      c.f = K.nube(20, { r: 0.16, c: 'b' }); c.p = T.cono({ r: 0.16, h: 0.5, c: 'a', rot: [Math.PI, 0, 0] }); c.t0 = 0; return c;
    },
    cambia(c) { c.t0 = 0; },
    cuadro(c, v, r, t, dt) {
      c.t0 += dt; const u = Math.min(1, c.t0 / 1.1), s = u * u; c.bola.position.set(-4.1 + 5.9 * s, 2.98 - 1.955 * s, -1.2); c.bola.rotation.z = -s * 20;
      const pila = {}; MED.forEach((m, k) => { const q = Math.round((m - 1.7) * 10), h = k < v.n ? (pila[q] = (pila[q] || 0) + 1) : 0; h ? c.f.pon(k, -3 + q, h * 0.31 - 0.13, 1.4) : c.f.pon(k, 0, -99, 0, 0); c.f.color(k, k === v.n - 1 ? 'd' : 'b'); }); c.f.lista();
      c.p.position.set(U.va(c, 'x', -3 + (r.p - 1.7) * 10, dt), 2.3, 1.4);
    },
    grafs: (v, r) => [{ x: { n: 'Número de medidas', de: 0, a: 20, paso: 4 }, y: { n: 'Tiempo (s)', de: 1.7, a: 2.3, paso: 0.1 }, curvas: [{ p: MED.slice(0, v.n).map((m, k) => [k + 1, prom(k + 1)]), c: 'a' }], punto: () => [...MED.slice(0, v.n).map((m, k) => [k + 1, m, 'b']), [v.n, r.p, 'a']] }],
  };

  // ---- Un lápiz de 7.5 cm sobre una regla: el largo es la resta de las dos marcas.
  G.regla = {
    titulo: 'Un lápiz sobre una regla de 15 centímetros', v: { p: 0 }, mandos: { p: { n: 'Dónde empieza', u: 'cm', min: 0, max: 7, paso: 0.5, c: 'c' } },
    calc: v => ({ fin: v.p + 7.5 }), lee: (v, r) => `$${N(r.fin)} - ${N(v.p)} = 7.5\\ \\text{cm}$`,
    dice: v => (v.p ? 'La punta marca otro número, pero el lápiz es el mismo: el largo es la resta.' : 'Empieza en cero: solo aquí la marca de la punta es también el largo.'),
    datos: (v, r) => [{ n: 'Empieza en', x: `${N(v.p)} cm`, c: 'c' }, { n: 'La punta marca', x: `${N(r.fin)} cm`, c: 'd' }, { n: 'Largo', x: '7.5 cm', c: 'a' }],
    aspecto: 2.3, camara: { en: [0, 5, 8.5], mira: [0, 0.4, 0.2] },
    monta(T, K, L) {
      K.mesa(12, 4.4); const c = {}, X = x => -5.25 + x * 0.7; T.caja({ t: [11.4, 0.14, 1.5], c: 'blanco', en: [0, 0.07, 0.9], propia: 0.3, redondo: 0.1 });
      for (let k = 0; k <= 150; k++) { const m = k % 10 === 0, h = m ? 0.55 : k % 5 ? 0.22 : 0.38; T.caja({ t: [m ? 0.035 : 0.018, 0.01, h], c: 'n', en: [X(k / 10), 0.146, 0.18 + h / 2], sombra: false, redondo: 0 }); }
      for (let k = 0; k <= 15; k++) T.etiqueta(`${k}`, { en: [X(k), 0.15, 1.05], cls: 'num' });
      const g = c.g = T.grupo(); const w = 7.5 * 0.7; T.cilindro({ r: 0.22, h: w - 1.05, c: 'oro', rot: [0, 0, Math.PI / 2], en: [0.4 + (w - 1.05) / 2, 0, 0], dentro: g }); T.cilindro({ r: 0.23, h: 0.4, c: 'a', rot: [0, 0, Math.PI / 2], en: [0.2, 0, 0], dentro: g });
      T.cono({ r: 0.22, h: 0.65, c: 'blanco', rot: [0, 0, -Math.PI / 2], en: [w - 0.325, 0, 0], dentro: g }); T.cono({ r: 0.075, h: 0.22, c: 'n', rot: [0, 0, -Math.PI / 2], en: [w - 0.11, 0, 0], dentro: g });
      c.l = [0, w].map(x => T.caja({ t: [0.03, 0.03, 0.9], c: x ? 'd' : 'c', en: [x, -0.05, 0.6], dentro: g, brillo: true, sombra: false }));
      L.asa3(g, 'p', { eje: 'x', mapa: X }); c.X = X; g.position.set(X(0), 0.24, -0.25); return c;
    },
    cuadro(c, v, r, t, dt) { c.g.position.x = U.va(c, 'x', c.X(v.p), dt, 14); },
    grafs: (v, r) => [{ x: { n: 'Dónde empieza (cm)', de: 0, a: 7, paso: 1 }, y: { n: 'Centímetros', de: 0, a: 15, paso: 5 }, curvas: [{ p: [[0, 7.5], [7, 14.5]], c: 'd', n: 'marca de la punta' }, { p: [[0, 7.5], [7, 7.5]], c: 'a', n: 'largo' }], asas: [{ k: 'p', en: [v.p, r.fin], c: 'd', de: x => x }], punto: () => [v.p, 7.5, 'a'] }],
  };

  // ---- La misma roca en cuatro mundos: la balanza de platos (masa) y el resorte (peso).
  const LUG = [['la Luna', 1.6, 'gris'], ['Marte', 3.7, 'bad'], ['la Tierra', 10, 'a'], ['Júpiter', 25, 'oro']];
  G.pesar = {
    titulo: 'Una roca colgada de un resorte', v: { m: 10, i: 2 }, mandos: { m: { n: 'Masa', u: 'kg', min: 2, max: 20, paso: 2, c: 'c' }, i: { n: 'Lugar', u: '', min: 0, max: 3, paso: 1, c: 'a' } },
    calc: v => ({ g: LUG[v.i][1], P: v.m * LUG[v.i][1], l: LUG[v.i][0] }), lee: (v, r) => `$${v.m} \\cdot ${N(r.g)} = ${N(r.P)}\\ \\text{N}$`,
    dice: (v, r) => `En ${r.l} cada kilogramo pesa ${N(r.g)} N. La masa sigue siendo ${v.m} kg.`,
    datos: (v, r) => [{ n: 'Lugar', x: r.l[0].toUpperCase() + r.l.slice(1), c: 'a' }, { n: 'Masa', x: `${v.m} kg`, c: 'c' }, { n: 'Peso', x: `${N(r.P)} N`, c: 'd' }],
    aspecto: 1.15, camara: { en: [2.2, 3.6, 11.5], mira: [0, 2.7, 0] },
    monta(T, K, L, v) {
      const c = { s: [] }; T.piso({ y: -0.02 }); LUG.forEach(([, , col], k) => { const g = T.grupo(); T.cilindro({ r: 3.6, r2: 3.2, h: 0.4, c: col, en: [0, -0.2, 0], dentro: g, rugoso: 0.95 }); for (let j = 0; j < 16; j++) { const a = az(j, k) * 6.28, q = 1.4 + 1.9 * az(j, k + 5); T.esfera({ r: 0.1 + 0.16 * az(j, k + 9), c: col, esc: [1.4, 0.5, 1.2], en: [q * Math.cos(a), 0.02, q * Math.sin(a)], dentro: g, rugoso: 1 }); } if (k === 2) for (let j = 0; j < 40; j++) T.cono({ r: 0.05, h: 0.35, c: 'c', en: [3.1 * Math.cos(j * 0.157), 0.15, 3.1 * Math.sin(j * 0.157)], dentro: g }); c.s.push(g); });
      K.varilla([-2, 0, -0.5], [-2, 6, -0.5], 0.09, { metal: 0.6 }); K.varilla([-2.05, 6, -0.5], [0.4, 6, -0.5], 0.09, { metal: 0.6 }); T.caja({ t: [0.5, 3.9, 0.06], c: 'blanco', en: [-1, 3.95, -0.5], propia: 0.3 });
      for (let k = 0; k <= 5; k++) { T.caja({ t: [0.2, 0.03, 0.03], c: 'n', en: [-0.84, 5.1 - k * 0.6, -0.44] }); T.etiqueta(`${k * 100}`, { en: [-1.55, 5.1 - k * 0.6, -0.4], cls: 'num' }); }
      c.r = Array.from({ length: 10 }, () => T.toro({ r: 0.22, grosor: 0.035, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, 0] })); c.f = T.cono({ r: 0.1, h: 0.35, c: 'd', rot: [0, 0, Math.PI / 2] });
      c.roca = T.grupo(); [[0, 0, 0, 0.6], [0.35, -0.15, 0.1, 0.4], [-0.3, 0.1, -0.1, 0.45], [0.05, -0.3, 0.2, 0.42]].forEach(([x, y, z, q]) => T.esfera({ r: q, c: 'n1', en: [x, y, z], dentro: c.roca, rugoso: 1, esc: [1, 0.85, 1] })); return c;
    },
    cuadro(c, v, r, t, dt) {
      c.s.forEach((g, k) => { g.visible = k === v.i; }); const e = U.va(c, 'e', r.P, dt, 5) / 100 * 0.6, y = 5.1 - e;
      c.r.forEach((o, k) => o.position.set(0.2, 5.95 - (5.95 - y) * (k + 0.5) / 10, -0.5)); c.f.position.set(-0.35, y, -0.4); const s = 0.55 + 0.45 * Math.cbrt(v.m / 20); c.roca.scale.setScalar(s * 0.8); c.roca.position.set(0.2, y - 0.55 * s, -0.5);
    },
    grafs: (v, r) => [{ x: { n: 'Masa (kg)', de: 0, a: 20, paso: 4 }, y: { n: 'Peso (N)', de: 0, a: 500, paso: 100 }, curvas: LUG.map(([n, g], k) => ({ p: [[0, 0], [20, 20 * g]], c: k === v.i ? 'a' : 'b', cls: k === v.i ? undefined : 'fan' })), asas: [{ k: 'm', en: [v.m, r.P], c: 'c', de: x => x }] }],
  };

  // ---- Dos tanques que se llenan: A ya tenía agua, B arranca vacío. Gana la pendiente, no el arranque.
  const SEG = 0.6;   // segundos de pantalla por minuto
  G.tanques = {
    titulo: 'Dos tanques que se llenan', v: { q: 2 }, dura: 10 * SEG, mandos: { q: { n: 'Llave de B', u: 'L/min', min: 1, max: 6, paso: 0.5, c: 'a' } },
    calc: v => ({ cruce: v.q > 2 ? 12 / (v.q - 2) : null }), lee: (v, r) => (r.cruce && r.cruce <= 10 ? `$12 + 2 \\cdot ${N(r.cruce)} ${Math.abs(+(12 + 2 * +N(r.cruce)).toFixed(3) - +(v.q * +N(r.cruce)).toFixed(3)) < 1e-6 ? '=' : '\\approx'} ${N(v.q)} \\cdot ${N(r.cruce)}$` : `$B = ${N(v.q)}\\cdot t,\\quad A = 12 + 2 \\cdot t$`),
    dice: (v, r) => (v.q < 2 ? 'B sube más despacio que A: cada minuto queda más atrás.' : v.q === 2 ? 'Las dos rectas tienen la misma inclinación: la distancia no cambia.' : r.cruce > 10 ? 'B sube más rápido, pero en 10 minutos no alcanza.' : `B alcanza a A a los ${N(r.cruce)} minutos y desde ahí va arriba.`),
    datos: (v, r, t) => { const m = Math.min(10, t / SEG); return [{ n: 'Tiempo', x: `${N(m)} min`, c: 'c' }, { n: 'Tanque A', x: `${N(12 + 2 * m, 0)} L`, c: 'b' }, { n: 'Tanque B', x: `${N(v.q * m, 0)} L`, c: 'a' }]; },
    aspecto: 1.45, camara: { en: [1.2, 3.6, 10.5], mira: [0, 2.2, 0] },
    monta(T, K) {
      K.mesa(8, 4.4); const c = {}; c.t = [-1.9, 1.9].map((x, i) => { const u = U.vaso(T, K, { r: 1.15, h: 3.9, en: [x, 0, 0], c: i ? 'a' : 'b' }); K.varilla([x, 5, -1.4], [x, 5, 0], 0.13, { metal: 0.7 }); K.varilla([x, 5, 0], [x, 4.6, 0], 0.13, { metal: 0.7 }); T.toro({ r: 0.24, grosor: 0.06, c: i ? 'a' : 'b', en: [x, 5.25, -0.6] }); T.etiqueta(i ? 'B' : 'A', { en: [x, 4.4, 1.2], cls: 'grande' }); for (let k = 1; k <= 6; k++) T.caja({ t: [0.35, 0.025, 0.02], c: 'gris', en: [x + 0.95, 0.1 + k * 0.6, 0.68], sombra: false }); return u; });
      c.h = [-1.9, 1.9].map((x, i) => T.cilindro({ r: 0.09, h: 1, c: i ? 'a1' : 'b1', opac: 0.7, sombra: false })); return c;
    },
    cuadro(c, v, r, t) { const m = Math.min(10, t / SEG), n = [12 + 2 * m, v.q * m]; n.forEach((L, i) => { const y = L * 0.06; c.t[i].nivel(y); const h = c.h[i], q = i ? v.q : 2; h.visible = m < 10; h.scale.set(0.5 + q * 0.22, 4.5 - y, 0.5 + q * 0.22); h.position.set(i ? 1.9 : -1.9, 0.1 + y + (4.5 - y) / 2, 0); }); },
    grafs: v => [{ x: { n: 'Tiempo (min)', de: 0, a: 10, paso: 2 }, y: { n: 'Agua (L)', de: 0, a: 60, paso: 10 }, curvas: [{ p: [[0, 12], [10, 32]], c: 'b', n: 'A', en: [9.9, 33], }, { p: [[0, 0], [10, 10 * v.q]], c: 'a', cls: 'fan', n: 'B', en: [8.6, 8.6 * v.q + 2] }], viva: (_, r, t) => { const m = Math.min(10, t / SEG); return [{ p: [[0, 0], [m, v.q * m]], c: 'a' }]; }, punto: (_, r, t) => { const m = Math.min(10, t / SEG); return [[m, 12 + 2 * m, 'b'], [m, v.q * m, 'a']]; } }],
  };

  // ---- Una linterna y una pared de baldosas: al doble de lejos, cuatro veces el área.
  G.linterna = {
    titulo: 'Una linterna cuadrada frente a una pared', v: { d: 2 }, mandos: { d: { n: 'Distancia', u: 'm', min: 1, max: 7, paso: 1, c: 'a' } },
    calc: v => ({ A: v.d * v.d }), lee: (v, r) => `$${v.d}^2 = ${r.A}$ baldosas de 1 m²`,
    dice: v => (v.d === 2 ? 'A 2 m la luz cubre 2 por 2 baldosas.' : `La luz crece a lo ancho y a lo alto: ${v.d} por ${v.d}.`),
    datos: (v, r) => [{ n: 'Distancia', x: `${v.d} m`, c: 'a' }, { n: 'Lado con luz', x: `${v.d} m`, c: 'b' }, { n: 'Área', x: `${r.A} m²`, c: 'd' }],
    aspecto: 1.5, camara: { en: [8, 5.6, 9.5], mira: [0.2, 2.1, 0] },
    monta(T, K, L) {
      K.mesa(11, 6); const c = {}; c.b = K.nube(64, { caja: [0.07, 0.49, 0.49], c: 'n1' }); c.on = K.nube(64, { caja: [0.075, 0.49, 0.49], c: 'oro', brillo: true });
      c.l = T.grupo({ en: [0, 0.6, 0] }); T.caja({ t: [0.9, 0.42, 0.42], c: 'a', en: [0.45, 0, 0], dentro: c.l }); T.caja({ t: [0.16, 0.56, 0.56], c: 'gris', metal: 0.6, en: [-0.05, 0, 0], dentro: c.l });
      c.rayos = Array.from({ length: 4 }, () => T.cilindro({ r: 0.025, h: 1, c: 'oro', brillo: true, opac: 0.75, sombra: false })); c.h = K.halo('oro', 1.3, [0, 0, 0]); L.asa3(c.l, 'd', { eje: 'x', mapa: d => -4.4 + d * 1.25 }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const x = U.va(c, 'x', v.d, dt, 7), px = -4.4 + x * 1.25, y0 = 2.35;
      for (let k = 0; k < 64; k++) { const i = k % 8, j = k >> 3, a = Math.floor((8 - v.d) / 2), on = i >= a && i < a + v.d && j >= a && j < a + v.d; const q = [k, -4.4, 0.4 + j * 0.54, (i - 3.5) * 0.54]; c.b.pon(...q, on ? 0 : 1); c.on.pon(...q, on ? 1 : 0); } c.b.lista(); c.on.lista();
      const imp = v.d % 2 ? -0.27 : 0; c.l.position.set(px, y0 + imp, imp); c.h.position.set(px - 0.15, y0 + imp, imp);
      c.rayos.forEach((o, k) => { const s = x * 0.27, A = [px - 0.12, y0 + imp, imp], B = [-4.35, y0 + imp + (k & 1 ? s : -s), imp + (k & 2 ? s : -s)], d = B.map((q, i) => q - A[i]), n = Math.hypot(...d); o.scale.y = n; o.position.set(...A.map((q, i) => q + d[i] / 2)); o.quaternion.setFromUnitVectors(o.position.clone().set(0, 1, 0), o.position.clone().set(...d).normalize()); });
    },
    grafs: (v, r) => [{ x: { n: 'Distancia (m)', de: 0, a: 7, paso: 1 }, y: { n: 'Área (baldosas)', de: 0, a: 50, paso: 10 }, curvas: [{ p: INM.curva(d => d * d, 0, 7), c: 'a' }], asas: [{ k: 'd', en: [v.d, r.A], c: 'a', de: x => x }] }],
  };

  // ---- Bolsas de moléculas: agua y dióxido de carbono. Los numeritos se multiplican.
  const mol = (T, K, nA, cen, pun, colC, colP, ang) => { const a = K.nube(nA, { r: cen, c: colC }), b = K.nube(nA * 2, { r: pun, c: colP }); return { pon(k, x, y, z, g, s) { a.pon(k, x, y, z, s); for (const j of [0, 1]) { const w = g + (j ? ang : 0), q = cen + pun * 0.55; b.pon(2 * k + j, x + q * Math.cos(w), y + q * Math.sin(w), z + 0.1 * Math.sin(g * 2), s); } }, lista() { a.lista(); b.lista(); } }; };
  G.bolsas = {
    titulo: 'Moléculas de agua y de dióxido de carbono', v: { a: 1, b: 1 }, mandos: { a: { n: 'Moléculas de agua', u: '', min: 0, max: 8, paso: 1, c: 'b' }, b: { n: 'Moléculas de CO₂', u: '', min: 0, max: 6, paso: 1, c: 'a' } },
    calc: v => ({ H: 2 * v.a, O: v.a + 2 * v.b, C: v.b }), lee: (v, r) => `$${v.a}H_2O + ${v.b}CO_2:\\quad O = ${v.a} + 2 \\cdot ${v.b} = ${r.O}$`,
    dice: (v, r) => (v.a + v.b ? `Hay ${v.a + v.b} ${v.a + v.b === 1 ? 'molécula' : 'moléculas'} y ${r.H + r.O + r.C} átomos: cada molécula trae tres.` : 'La caja está vacía.'),
    datos: (v, r) => [{ n: 'Hidrógeno', x: `${r.H}`, c: 'b' }, { n: 'Oxígeno', x: `${r.O}`, c: 'a' }, { n: 'Carbono', x: `${r.C}`, c: 'c' }],
    aspecto: 1.4, camara: { en: [1.6, 3.6, 10], mira: [0, 2, 0] },
    monta(T, K) { K.mesa(8.5, 4.4); T.caja({ t: [6.8, 3.7, 3], c: 'b1', opac: 0.1, en: [0, 1.95, 0], sombra: false, redondo: 0.04 }); return { a: mol(T, K, 8, 0.36, 0.23, 'a', 'blanco', 1.82), b: mol(T, K, 6, 0.33, 0.36, 'n1', 'a', Math.PI), s: Array(14).fill(0) }; },
    cuadro(c, v, r, t, dt) {
      const w = t * 0.12, P = (k, h) => [-2.6 + (k * 3 % 14 % 5) * 1.3 + 0.3 * Math.sin(w * 5 + k * 2), 0.75 + Math.floor(k * 3 % 14 / 5) * 1.15 + 0.22 * Math.sin(w * 6 + k * 3), 0.7 * Math.sin(w * 4 + k * 1.7), az(k, 7) * 6 + t * (0.4 + az(k, 8)) * h];
      for (let k = 0; k < 14; k++) { const on = k < 8 ? k < v.a : k - 8 < v.b; c.s[k] += ((on ? 1 : 0) - c.s[k]) * (1 - Math.exp(-dt * 9)); k < 8 ? c.a.pon(k, ...P(k, 1), c.s[k]) : c.b.pon(k - 8, ...P(k, -1), c.s[k]); } c.a.lista(); c.b.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Moléculas de agua', de: 0, a: 8, paso: 2 }, y: { n: 'Átomos', de: 0, a: 20, paso: 5 }, curvas: [{ p: [[0, 0], [8, 16]], c: 'b', n: 'H', en: [7.7, 16] }, { p: [[0, 2 * v.b], [8, 8 + 2 * v.b]], c: 'a', n: 'O', en: [0.8, 2.5 + 2 * v.b] }], asas: [{ k: 'a', en: [v.a, r.O], c: 'a', de: x => x }], punto: () => [v.a, r.H, 'b'] }],
  };

  // ---- Agua turbia con arena, barro y sal; el filtro es un papel con poros. Lo disuelto pasa siempre.
  const ARENA = [100, 260], BARRO = [20, 60], pasa = ([a, b], p) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  G.filtro = {
    titulo: 'Un filtro de papel visto muy de cerca', v: { p: 300 }, mandos: { p: { n: 'Ancho del poro', u: 'µm', min: 5, max: 300, paso: 5, c: 'a' } },
    calc: v => ({ ar: pasa(ARENA, v.p), ba: pasa(BARRO, v.p) }), lee: (v, r) => `Pasan: arena ${N(100 * r.ar, 0)} %, barro ${N(100 * r.ba, 0)} %, sal 100 %`,
    dice: (v, r) => (r.ba === 0 ? 'Abajo solo cae agua salada, transparente. La sal está en partículas miles de veces más pequeñas que el poro.' : r.ar === 0 ? 'La arena ya se queda arriba, pero el barro todavía se cuela.' : 'El hueco es tan ancho que se cuelan granos de arena.'),
    datos: (v, r) => [{ n: 'Arena que pasa', x: `${N(100 * r.ar, 0)} %`, c: 'd' }, { n: 'Barro que pasa', x: `${N(100 * r.ba, 0)} %`, c: 'c' }, { n: 'Sal que pasa', x: '100 %', c: 'b' }],
    aspecto: 1.25, camara: { en: [2.2, 5.4, 10], mira: [0, 2.2, 0] },
    monta(T, K) {
      const c = {}; T.caja({ t: [6, 5, 3.4], c: 'b1', opac: 0.1, en: [0, 2.5, 0], sombra: false, redondo: 0.03 }); T.piso({ y: 0 }); T.etiqueta('papel', { en: [3.3, 2.5, 1.2] });
      c.h = Array.from({ length: 21 }, () => K.varilla([0, 0, -1.7], [0, 0, 1.7], 0.11, { c: 'blanco', rugoso: 0.9 })); c.w = Array.from({ length: 13 }, () => K.varilla([-3, 0, 0], [3, 0, 0], 0.11, { c: 'blanco', rugoso: 0.9 }));
      c.ar = K.nube(12, { r: 1, c: 'oro', rugoso: 0.9 }); c.ba = K.nube(40, { r: 1, c: 'n1', rugoso: 0.9 }); c.sal = K.nube(110, { r: 0.045, c: 'b' }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const p = U.va(c, 'p', v.p, dt), E = 0.0042, paso = Math.max(0.3, p * E + 0.22), n = c.h.length;   // E: unidades de escena por micrómetro
      c.h.forEach((o, k) => { const x = (k - (n - 1) / 2) * paso; o.visible = Math.abs(x) < 3; o.position.set(x, 2.5, 0); }); c.w.forEach((o, k) => { const z = (k - 6) * paso; o.visible = Math.abs(z) < 1.7; o.position.set(0, 2.5, z); });
      const cae = (nube, k, R, cabe, vel) => { const f = (az(k, 1) + t * vel) % 1, H = u => (cabe ? (Math.floor(u / paso) + 0.5) * paso : u), x = Math.max(-2.7, Math.min(2.7, H(-2.6 + 5.2 * az(k, 2)))), z = Math.max(-1.5, Math.min(1.5, H(-1.4 + 2.8 * az(k, 3)))); const y = cabe ? 4.9 - 4.7 * f : 2.5 + 0.13 + R + 0.6 * az(k, 4) * R * 4 + 0.05 * Math.sin(t * 2 + k); nube.pon(k, x, y, z, R); };
      for (let k = 0; k < 12; k++) { const D = ARENA[0] + (ARENA[1] - ARENA[0]) * (k + 0.5) / 12; cae(c.ar, k, D * E / 2, D < v.p, 0.09); } for (let k = 0; k < 40; k++) { const D = BARRO[0] + (BARRO[1] - BARRO[0]) * (k + 0.5) / 40; cae(c.ba, k, D * E / 2, D < v.p, 0.07); }
      for (let k = 0; k < 110; k++) c.sal.pon(k, -2.8 + 5.6 * az(k, 2) + 0.05 * Math.sin(t * 3 + k), 4.9 - 4.8 * ((az(k, 1) + t * 0.05) % 1), -1.6 + 3.2 * az(k, 3)); c.ar.lista(); c.ba.lista(); c.sal.lista();
    },
    grafs: v => [{ x: { n: 'Ancho del poro (µm)', de: 0, a: 300, paso: 50 }, y: { n: 'Pasa (%)', de: 0, a: 110, paso: 25 }, curvas: [{ p: [[0, 0], [100, 0], [260, 100], [300, 100]], c: 'd', n: 'arena', en: [190, 40], lado: 'start' }, { p: [[0, 0], [20, 0], [60, 100], [300, 100]], c: 'c', n: 'barro', en: [55, 60], lado: 'start' }, { p: [[0, 104], [300, 104]], c: 'b', n: 'sal', en: [300, 104] }], asas: [{ k: 'p', en: [v.p, 100 * pasa(ARENA, v.p)], c: 'd', de: x => x }], punto: (_, r) => [v.p, 100 * r.ba, 'c'] }],
  };

  // ---- Dos bloques iguales que se tocan: el calor pasa hasta empatar.
  G.empate = {
    titulo: 'Dos bloques de cobre que se tocan', v: { A: 60, B: 20 }, dura: 7, mandos: { A: { n: 'Bloque A al inicio', u: '°C', min: 0, max: 100, paso: 5, c: 'a' }, B: { n: 'Bloque B al inicio', u: '°C', min: 0, max: 100, paso: 5, c: 'c' } },
    calc: v => ({ F: (v.A + v.B) / 2, D: (v.A - v.B) / 2 }), lee: (v, r) => `$(${v.A} + ${v.B}) \\div 2 = ${N(r.F)}\\ °\\text{C}$`,
    dice: (v, r) => (v.A === v.B ? 'Están igual: ningún bloque le pasa calor neto al otro.' : `El calor pasa de ${v.A > v.B ? 'A hacia B' : 'B hacia A'} hasta que los dos quedan a ${N(r.F)} °C.`),
    datos: (v, r, t) => { const e = Math.exp(-t * 0.75); return [{ n: 'Bloque A', x: `${N(r.F + r.D * e, 0)} °C`, c: 'a' }, { n: 'Bloque B', x: `${N(r.F - r.D * e, 0)} °C`, c: 'c' }, { n: 'Diferencia', x: `${N(Math.abs(2 * r.D * e), 0)} °C`, c: 'd' }]; },
    aspecto: 1.7, camara: { en: [1.8, 4, 9.5], mira: [0, 1.4, 0] },
    monta(T, K) { K.mesa(8.5, 4.6); const c = {}; [-1.55, 1.55].forEach((x, i) => { T.caja({ t: [3.05, 2.6, 2.1], c: i ? 'c1' : 'a1', opac: 0.14, en: [x, 1.35, 0], sombra: false, redondo: 0.05 }); T.etiqueta(i ? 'B' : 'A', { en: [x, 3.1, 0], cls: 'grande' }); }); c.p = K.nube(192, { r: 0.17 }); c.m = U.mezcla(K, 'b', 'bad'); c.fr = Array.from({ length: 3 }, (_, k) => T.flecha([-0.6, 0.7 + k * 0.7, 1.35], [0.6, 0.7 + k * 0.7, 1.35], { c: 'bad', r: 0.05, brillo: true })); return c; },
    cuadro(c, v, r, t) {
      const e = Math.exp(-t * 0.75), TA = r.F + r.D * e, TB = r.F - r.D * e, w = performance.now() / 1000; let k = 0;
      for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) for (let z = 0; z < 4; z++, k++) { const q = i < 4 ? TA : TB, a = 0.02 + q * 0.0011, x = (i < 4 ? -2.75 : 0.35) + (i % 4) * 0.8; c.p.pon(k, x + a * Math.sin(w * 23 + k * 7), 0.35 + j * 0.4 + a * Math.sin(w * 27 + k * 5), -0.75 + z * 0.5 + a * Math.cos(w * 25 + k * 3)); c.p.color(k, c.m(q / 100)); } c.p.lista();
      const d = r.D * e; c.fr.forEach((f, i) => { f.visible = Math.abs(d) > 0.8; f.scale.setScalar(Math.min(1, 0.35 + Math.abs(d) / 40)); f.rotation.set(0, 0, d > 0 ? -Math.PI / 2 : Math.PI / 2); f.position.set((d > 0 ? -0.6 : 0.6), 0.7 + i * 0.7, 1.35); });
    },
    grafs: (v, r) => [{ x: { n: 'Tiempo (min)', de: 0, a: 7, paso: 1 }, y: { n: 'Temperatura (°C)', de: 0, a: 100, paso: 20 }, curvas: [{ p: INM.curva(t => r.F + r.D * Math.exp(-t * 0.75), 0, 7), c: 'a' }, { p: INM.curva(t => r.F - r.D * Math.exp(-t * 0.75), 0, 7), c: 'c' }], asas: [{ k: 'A', en: [0, v.A], c: 'a', de: (x, y) => y }, { k: 'B', en: [0, v.B], c: 'c', de: (x, y) => y }], punto: (_, q, t) => { const e = Math.exp(-t * 0.75); return [[t, q.F + q.D * e, 'a'], [t, q.F - q.D * e, 'c']]; } }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-indaga-1', { 'Más difícil: el grupo de control': [inmHaz('materas', 'A recibe 100 mL de agua, 6 h de luz y nada de abono. Ajusta B para probar **solo el abono**.', { hasta: (r, v) => r.n === 1 && v.abono > 0, sol: { agua: 100, luz: 6 }, predice: pre('B tiene más agua, más luz y abono, y creció más. ¿Fue por el abono?', ['Sí, porque creció más', 'No, el abono no sirve', 'Con esta prueba no se sabe'], 2, 'Cambiaron tres cosas a la vez. Cualquiera de ellas, o todas juntas, pudo ser la causa.') }, 'Prueba justa: el control y la prueba son iguales en todo, menos en lo que se quiere averiguar.')] });
  inmSuma('icf-cn-indaga-2', { 'Repetir y medir bien': [inmHaz('repetir', 'Cronometra la bola más veces hasta que el **promedio** se asiente: que, aunque midas más, no se aleje más de **0.03 s**.', { hasta: r => r.f <= 0.03, sol: { n: 12 }, predice: pre('Mides el mismo recorrido veinte veces. ¿Qué pasa con los resultados?', ['Salen todos iguales', 'Salen parecidos, unos más largos y otros más cortos', 'Cada vez salen más largos'], 1, 'Toda medida trae un pequeño error. Unas veces por encima y otras por debajo.') }, 'Repetir no borra los errores: los reparte a los dos lados y el promedio se asienta.')] });
  inmSuma('icf-cn-medir-1', { 'Desde cero: cuando no empieza en cero': [inmHaz('regla', 'Corre el **lápiz** hasta que la punta marque **12 cm** y mira qué pasa con su largo.', { hasta: r => r.fin === 12, sol: { p: 4.5 }, predice: pre('Un lápiz empieza en 3 cm y su punta marca 10.5 cm. ¿Cuánto mide?', ['10.5 cm', '7.5 cm', '13.5 cm'], 1, 'Entre la marca 3 y la 10.5 hay 7.5 centímetros. Los tres primeros no son del lápiz.') }, '$12 - 4.5 = 7.5$: la marca de la punta sube, el largo no cambia.')] });
  inmSuma('icf-cn-medir-2', { 'El peso y la gravedad': [inmHaz('pesar', 'La roca es de 10 kg. Llévala a otro **lugar** o cambia su **masa** hasta que pese **37 N**.', { hasta: r => Math.abs(r.P - 37) < 0.01, sol: { i: 1 }, predice: pre('Llevas la roca de la Tierra a la Luna. ¿Qué cambia?', ['Su masa', 'Su peso', 'Las dos cosas'], 1, 'La roca tiene la misma materia en todas partes. Lo que cambia es la fuerza con que el lugar la atrae.') }, 'Cada recta es un lugar: la inclinación es su gravedad. La masa no cambió.')] });
  inmSuma('icf-cn-medir-3', { 'Más difícil: comparar dos líneas': [inmHaz('tanques', 'A ya tiene 12 L y sube 2 L por minuto. B empieza vacío: abre su **llave** hasta que alcance a A justo a los **4 minutos**.', { hasta: r => r.cruce === 4, sol: { q: 5 }, predice: pre('A empieza con más agua que B. ¿Puede B terminar con más?', ['No, A lleva ventaja', 'Sí, si su línea es más inclinada', 'Solo si A se cierra'], 1, 'La inclinación dice cuánto sube cada minuto. Con más inclinación, la ventaja se acaba.') }, 'Donde se cruzan las líneas hay la misma agua: $12 + 2 \\cdot 4 = 5 \\cdot 4 = 20$ litros.')] });
  inmSuma('icf-cn-medir-4', { 'Al cuadrado': [inmHaz('linterna', 'A 2 m la luz cubre 4 baldosas. Aleja la **linterna** hasta que cubra **9 veces más**.', { hasta: r => r.A === 36, sol: { d: 6 }, predice: pre('Si la linterna se pone al doble de distancia, ¿cuántas baldosas alumbra?', ['El doble', 'El triple', 'Cuatro veces más'], 2, 'La luz crece el doble a lo ancho y el doble a lo alto: dos por dos.') }, 'El triple de distancia, $3^2 = 9$ veces el área: de 4 a 36. La curva sube cada vez más rápido.')] });
  inmSuma('icf-cn-particulas-1', { 'Varias moléculas': [inmHaz('bolsas', 'Pon moléculas de agua y de CO₂ hasta reunir **10 átomos de hidrógeno** y **11 de oxígeno**.', { hasta: r => r.H === 10 && r.O === 11, sol: { a: 5, b: 3 }, predice: pre('En $3H_2O$, ¿cuántos átomos de hidrógeno hay?', ['2', '3', '6'], 2, 'Son tres moléculas y cada una trae dos hidrógenos: tres por dos.') }, 'El hidrógeno solo viene en el agua: 5 moléculas. Dan 5 oxígenos y los otros 6 vienen de 3 de CO₂.')] });
  inmSuma('icf-cn-particulas-2', { 'Paso a paso: lo disuelto pasa el filtro': [inmHaz('filtro', 'El agua trae arena, barro y sal disuelta. Cierra los **poros** hasta que no se cuele nada de arena **ni de barro**.', { hasta: r => r.ar === 0 && r.ba === 0, sol: { p: 20 }, predice: pre('Con un filtro de papel muy fino, ¿se puede sacar la sal disuelta?', ['Sí, si el papel es bien fino', 'No, la sal pasa con el agua', 'Se queda la mitad'], 1, 'Disuelta, la sal queda en partículas sueltas, miles de veces más pequeñas que los poros del papel.') }, 'Filtrar separa por tamaño. Para sacar lo disuelto hay que evaporar el agua.')] });
  inmSuma('icf-cn-particulas-3', { 'Hasta empatar': [inmHaz('empate', 'Los bloques son iguales. Cambia sus temperaturas para que terminen a **50 °C** y el calor pase **de B hacia A**.', { hasta: (r, v) => r.F === 50 && v.B > v.A, sol: { A: 20, B: 80 }, predice: pre('Un bloque a 60 °C toca a otro igual, a 20 °C. ¿A cuánto terminan?', ['Los dos a 80 °C', 'Los dos a 40 °C', 'Uno a 20 °C y el otro a 60 °C'], 1, 'Uno baja lo mismo que el otro sube, hasta que quedan iguales: en la mitad del camino.') }, 'Las dos curvas se acercan rápido al principio y lento al final. Cuando se juntan, ya no pasa calor.')] });
})();
