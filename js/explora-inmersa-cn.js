// Laboratorios inmersivos de Ciencias del Preicfes (spec 2026-12-27-icfes-inmersivo; motor en js/explora-inmersa.js).
(() => {
  const N = INM.num, G = INM.mundos, zig = INM.zig, az = INM.azar;

  // ---- Un gas en un cilindro: émbolo, llama o hielo, manómetro. modo 0: V y T libres; 1: presión fija (Charles).
  // La cantidad de gas no cambia: a 12 L y 300 K hay 1 atm, así que P = T / (25 V).
  const gasX = { 0: 'V', 1: 'T', 2: 'T' };
  G.gas = {
    titulo: 'Un gas en un cilindro con émbolo', v: { V: 12, T: 300, modo: 0 },
    mandos: { V: { n: 'Volumen', u: 'L', min: 3, max: 18, paso: 0.5, c: 'c' }, T: { n: 'Temperatura', u: 'K', min: 150, max: 450, paso: 25, c: 'd' } },
    calc: v => { const V = v.modo === 1 ? v.T / 25 : v.V; return { V, T: v.T, P: v.T / (25 * V) }; },
    lee: (v, r) => (v.modo === 0 ? `$P \\cdot V = ${N(r.P, 2)} \\cdot ${N(r.V, 1)} = ${N(r.P * r.V, 1)}$` : v.modo === 1 ? `$V \\div T = ${N(r.V, 1)} \\div ${r.T} = 0.04$` : `$P \\div T = ${N(r.P, 2)} \\div ${r.T} = ${N(r.P / r.T, 4)}$`),
    dice: (v, r) => (v.modo === 0 ? (r.V < 12 ? 'Menos espacio: las partículas chocan más seguido y el manómetro sube.' : r.V > 12 ? 'Más espacio: los choques se demoran y la presión baja.' : 'Empuja el émbolo y mira el manómetro.')
      : v.modo === 1 ? (r.T > 300 ? 'Más rápidas: empujan el émbolo hacia arriba y ganan espacio. La presión sigue igual.' : r.T < 300 ? 'Más lentas: el émbolo baja. La presión sigue igual.' : 'El émbolo está suelto: sube o baja solo.')
        : (r.T > 300 ? 'La tapa está fija: más rapidez son más golpes, y más fuertes.' : r.T < 300 ? 'Más lentas: golpean menos y más suave.' : 'La tapa está fija. Cambia la temperatura.')),
    datos: (v, r) => [{ n: 'Presión', x: `${N(r.P, 2)} atm`, c: 'a' }, { n: 'Volumen', x: `${N(r.V, 1)} L`, c: 'c' }, { n: 'Temperatura', x: `${r.T} K`, c: 'd' }],
    aspecto: 0.95, camara: { en: [2.4, 4.6, 13], mira: [0.5, 3.1, 0] },
    monta(T, K, L, v) {
      K.mesa(8, 5);
      const c = { R: 1.55, y0: 1.35, fl: [], cho: [], u: 0 };
      // vaso de vidrio con base de metal, sobre un trípode
      K.torno([[0, 0.02], [1.7, 0.02], [1.7, 5.1], [1.76, 5.16], [1.62, 5.16], [1.62, 0.1], [0, 0.1]], { c: 'b1', opac: 0.16, en: [0, c.y0 - 0.1, 0], sombra: false });
      T.cilindro({ r: 1.85, h: 0.12, c: 'gris', metal: 0.6, en: [0, c.y0 - 0.13, 0] });
      for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; K.varilla([1.6 * Math.cos(a), c.y0 - 0.15, 1.6 * Math.sin(a)], [2 * Math.cos(a), 0, 2 * Math.sin(a)], 0.06, { metal: 0.6 }); }
      c.emb = T.grupo();
      K.torno([[0, 0], [1.56, 0], [1.6, 0.05], [1.6, 0.27], [1.56, 0.32], [0.2, 0.32], [0.16, 0.4], [0, 0.4]], { c: 'gris', metal: 0.7, dentro: c.emb });
      T.toro({ r: 1.585, grosor: 0.035, c: 'n', rot: [Math.PI / 2, 0, 0], en: [0, 0.16, 0], dentro: c.emb });
      if (v.modo !== 2) { T.cilindro({ r: 0.1, h: 1.5, c: 'gris', metal: 0.7, en: [0, 1.1, 0], dentro: c.emb }); T.cilindro({ r: 0.62, h: 0.16, c: v.modo ? 'n1' : 'a', en: [0, 1.88, 0], dentro: c.emb }); }
      else for (let k = 0; k < 6; k++) T.caja({ t: [0.22, 0.3, 0.22], c: 'a', en: [1.75 * Math.cos(k * 1.047), 0.15, 1.75 * Math.sin(k * 1.047)], dentro: c.emb });
      if (v.modo === 0) L.asa3(c.emb, 'V', { eje: 'y', mapa: x => c.y0 + x * 0.27 });
      // manómetro
      K.varilla([1.65, 1.75, 0], [2.7, 1.75, 0], 0.06, { metal: 0.6 }); K.varilla([2.7, 1.72, 0], [2.7, 2.6, 0], 0.06, { metal: 0.6 });
      const man = T.grupo({ en: [2.75, 3.2, 0.05] });
      T.cilindro({ r: 0.78, h: 0.24, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, 0], dentro: man }); T.cilindro({ r: 0.69, h: 0.02, c: 'blanco', propia: 0.6, rot: [Math.PI / 2, 0, 0], en: [0, 0, 0.13], dentro: man });
      for (let k = 0; k <= 4; k++) { const a = Math.PI * (1.25 - k * 0.375); T.caja({ t: [0.04, 0.14, 0.02], c: 'n', rot: [0, 0, a - Math.PI / 2], en: [0.56 * Math.cos(a), 0.56 * Math.sin(a), 0.15], dentro: man }); }
      c.ag = T.grupo({ en: [0, 0, 0.17], dentro: man }); T.caja({ t: [0.05, 0.52, 0.02], c: 'a', en: [0, 0.2, 0], dentro: c.ag }); T.cilindro({ r: 0.07, h: 0.05, c: 'n', rot: [Math.PI / 2, 0, 0], dentro: man, en: [0, 0, 0.18] });
      // mechero de gas (llama azul) y cubos de hielo
      T.cilindro({ r: 0.5, h: 0.22, c: 'n', metal: 0.5, en: [0, 0.11, 0] }); T.cilindro({ r: 0.16, h: 0.3, c: 'gris', metal: 0.6, en: [0, 0.35, 0] });
      for (let k = 0; k < 7; k++) { const a = k * 0.9, q = k ? 0.17 : 0; c.fl.push(T.cono({ r: 0.13, h: 0.7, c: k % 2 ? 'b' : 'a1', brillo: true, opac: 0.62, en: [q * Math.cos(a), 0.8, q * Math.sin(a)], sombra: false })); }
      c.hielo = T.grupo(); for (let k = 0; k < 7; k++) T.caja({ t: [0.42, 0.42, 0.42], c: 'b1', opac: 0.45, redondo: 0.18, rot: [0.2 * k, k, 0], en: [0.95 * Math.cos(k * 0.9), 0.22, 0.95 * Math.sin(k * 0.9)], dentro: c.hielo });
      // partículas y destellos de choque
      c.n = 46; c.p = K.nube(c.n, { r: 0.105, c: 'b' }); c.d = K.nube(18, { r: 0.2, c: 'blanco', brillo: true, opac: 0.5, sombra: false }); c.di = 0; c.dv = Array(18).fill(0); c.dp = Array(18).fill([0, 0, 0]);
      c.q = Array.from({ length: c.n }, (_, k) => { const a = az(k, 1) * 6.28, ra = 1.3 * Math.sqrt(az(k, 2)), b = Math.acos(2 * az(k, 3) - 1), g = az(k, 4) * 6.28, s = 2.1 + 1.4 * az(k, 5); return { x: ra * Math.cos(a), y: az(k, 6) * 2 + 0.2, z: ra * Math.sin(a), a: s * Math.sin(b) * Math.cos(g), b: s * Math.cos(b), c: s * Math.sin(b) * Math.sin(g) }; });
      c.y = G.gas.calc(v).V * 0.27; c.f = 0; c.pr = 1; c.fria = K.col('a1'); c.cal = K.col('d'); c.mez = K.col('b');
      return c;
    },
    cuadro(c, v, r, t, dt) {
      const k = 1 - Math.exp(-dt * 7), f = Math.max(0, (r.T - 300) / 150);
      c.y += (r.V * 0.27 - c.y) * k; c.pr += (r.P - c.pr) * k; c.f += (f - c.f) * k;
      c.emb.position.y = c.y0 + c.y;
      c.ag.rotation.z = Math.PI * 0.75 - Math.min(4, c.pr) / 4 * Math.PI * 1.5;
      c.fl.forEach((o, i) => { const s = c.f * (0.8 + 0.35 * Math.sin(t * 17 + i * 2)); o.visible = c.f > 0.04; o.scale.set(0.7 + c.f * 0.5, Math.max(0.01, s * 1.1), 0.7 + c.f * 0.5); o.position.y = 0.5 + 0.38 * s; });
      c.hielo.visible = r.T < 300; c.hielo.scale.setScalar(Math.max(0.01, Math.min(1, (300 - r.T) / 75)));
      const vel = Math.sqrt(r.T / 300), h = c.y - 0.1, lim = 1.44, u = (r.T - 150) / 300;
      c.mez.copy(c.fria).lerp(c.cal, u);
      const choque = q => { c.dp[c.di] = [q.x, c.y0 + q.y, q.z]; c.dv[c.di] = 1; c.di = (c.di + 1) % 18; };
      c.q.forEach((q, i) => {
        q.x += q.a * vel * dt; q.y += q.b * vel * dt; q.z += q.c * vel * dt;
        const rr = Math.hypot(q.x, q.z);
        if (rr > lim) { const nx = q.x / rr, nz = q.z / rr, d = q.a * nx + q.c * nz; if (d > 0) { q.a -= 2 * d * nx; q.c -= 2 * d * nz; choque(q); } q.x = nx * lim; q.z = nz * lim; }
        if (q.y > h) { q.y = h; if (q.b > 0) { q.b = -q.b; choque(q); } } else if (q.y < 0.14) { q.y = 0.14; if (q.b < 0) q.b = -q.b; }
        c.p.pon(i, q.x, c.y0 + q.y, q.z); c.p.color(i, c.mez);
      });
      c.p.lista(); c.dv.forEach((d, i) => { c.dv[i] = Math.max(0, d - dt * 5); c.d.pon(i, ...c.dp[i], c.dv[i]); }); c.d.lista();
    },
    grafs(v, r) {
      if (v.modo === 0) return [{ x: { n: 'Volumen (L)', de: 0, a: 18, paso: 3 }, y: { n: 'Presión (atm)', de: 0, a: 4, paso: 1 },
        curvas: [{ p: INM.curva(V => v.T / (25 * V), 3, 18), c: 'a' }, { p: [[0, r.P], [r.V, r.P], [r.V, 0]], c: 'c', cls: 'fan' }], asas: [{ k: 'V', en: [r.V, r.P], c: 'a', de: x => x }] }];
      const m = v.modo === 1, y = T => (m ? T / 25 : T / (25 * v.V)), top = m ? 18 : 1.5;
      return [{ x: { n: 'Temperatura (K)', de: 0, a: 450, paso: 75 }, y: { n: m ? 'Volumen (L)' : 'Presión (atm)', de: 0, a: top, paso: m ? 3 : 0.5 },
        curvas: [{ p: [[0, 0], [150, y(150)]], c: 'a', cls: 'fan' }, { p: [[150, y(150)], [450, y(450)]], c: m ? 'c' : 'a' }], asas: [{ k: 'T', en: [r.T, y(r.T)], c: m ? 'c' : 'a', de: x => x }] }];
    },
  };

  // ---- 100 g de hielo a −40 °C: energía dada contra temperatura, con los calores de verdad (en kJ).
  const E1 = 8.4, E2 = E1 + 33.4, E3 = E2 + 41.8, E4 = E3 + 226;
  const tempE = E => (E < E1 ? -40 + E / E1 * 40 : E <= E2 ? 0 : E < E3 ? (E - E2) / 41.8 * 100 : E <= E4 ? 100 : 100 + (E - E4) / 0.2);
  G.hielo = {
    titulo: 'Un vaso con hielo sobre el mechero', v: { E: 0 }, mandos: { E: { n: 'Energía que recibe', u: 'kJ', min: 0, max: 320, paso: 4, c: 'a' } },
    calc: v => ({ T: tempE(v.E), fm: xpClamp((v.E - E1) / 33.4, 0, 1), fv: xpClamp((v.E - E3) / 226, 0, 1) }),
    lee: (v, r) => `$${N(v.E, 0)}\\ \\text{kJ} \\to ${N(r.T, 0).replace('−', '-')}\\ °\\text{C}$`,
    dice: (v, r) => (r.fv >= 1 ? 'Todo es vapor: ahora sí la temperatura vuelve a subir.' : r.fv > 0 ? 'Hierve. La energía separa las partículas: el termómetro no se mueve.' : r.fm >= 1 ? 'Todo es agua líquida: la energía la calienta.' : r.fm > 0 ? 'Se derrite. La energía suelta las partículas: el termómetro no se mueve.' : 'Hielo: las partículas vibran en su puesto, cada vez más.'),
    datos: (v, r) => [{ n: 'Temperatura', x: `${N(r.T, 0)} °C`, c: 'd' }, { n: 'Derretido', x: `${N(r.fm * 100, 0)} %`, c: 'b' }, { n: 'Hecho vapor', x: `${N(r.fv * 100, 0)} %`, c: 'c' }],
    aspecto: 1.05, camara: { en: [0, 4.6, 11.6], mira: [0.7, 2.9, 0] },
    monta(T, K) {
      K.mesa(8, 5); const c = { y0: 1.35, fl: [] };
      K.torno([[0, 0], [1.85, 0], [1.95, 0.1], [1.95, 3.3], [2.05, 3.42], [1.88, 3.4], [1.84, 0.14], [0, 0.12]], { c: 'b1', opac: 0.16, en: [0, c.y0 - 0.12, 0], sombra: false });
      T.cilindro({ r: 2.05, h: 0.1, c: 'gris', metal: 0.6, en: [0, c.y0 - 0.18, 0] });
      for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5; K.varilla([1.8 * Math.cos(a), c.y0 - 0.2, 1.8 * Math.sin(a)], [2.2 * Math.cos(a), 0, 2.2 * Math.sin(a)], 0.06, { metal: 0.6 }); }
      T.cilindro({ r: 0.55, h: 0.22, c: 'n', metal: 0.5, en: [0, 0.11, 0] }); T.cilindro({ r: 0.17, h: 0.3, c: 'gris', metal: 0.6, en: [0, 0.35, 0] });
      for (let k = 0; k < 9; k++) { const a = k * 0.78, q = k ? 0.22 : 0; c.fl.push(T.cono({ r: 0.14, h: 0.7, c: k % 2 ? 'b' : 'a1', brillo: true, opac: 0.62, en: [q * Math.cos(a), 0.8, q * Math.sin(a)], sombra: false })); }
      // el agua líquida y el termómetro
      c.agua = T.cilindro({ r: 1.82, h: 1, c: 'b', opac: 0.24, sombra: false, en: [0, 2, 0] });
      const tx = 3, ty = 1.1; T.cilindro({ r: 0.2, h: 4.1, c: 'b1', opac: 0.2, en: [tx, ty + 2.1, 0], sombra: false }); T.esfera({ r: 0.32, c: 'd', brillo: true, en: [tx, ty, 0] });
      c.col = T.cilindro({ r: 0.1, h: 1, c: 'd', brillo: true, en: [tx, ty, 0] }); c.ty = ty;
      for (const g of [-40, 0, 100]) { const y = ty + 0.5 + (g + 40) / 180 * 3.4; T.caja({ t: [0.34, 0.03, 0.03], c: 'gris', en: [tx + 0.33, y, 0.1] }); T.etiqueta(`${N(g)} °C`, { en: [tx + 0.95, y, 0.1], cls: 'num' }); }
      K.varilla([tx, 0, 0], [tx, ty - 0.2, 0], 0.07, { metal: 0.6 });
      c.o = K.nube(100, { r: 0.17, c: 'a' }); c.h = K.nube(200, { r: 0.095, c: 'blanco' });
      const ord = Array.from({ length: 100 }, (_, k) => k).sort((a, b) => az(a, 9) - az(b, 9)), pu = []; ord.forEach((k, i) => { pu[k] = i; }); c.pu = pu; c.x = Array.from({ length: 100 }, () => null); c.E = null; c.T = -40; c.fm = 0; c.fv = 0;
      return c;
    },
    cuadro(c, v, r, t, dt) {
      const s = 1 - Math.exp(-dt * 5); c.T += (Math.min(140, r.T) - c.T) * s; c.fm += (r.fm - c.fm) * s; c.fv += (r.fv - c.fv) * s;
      c.fl.forEach((o, i) => { const f = 0.85 + 0.3 * Math.sin(t * 17 + i * 2); o.scale.y = f; o.position.y = 0.5 + 0.35 * f; });
      const alto = Math.max(0.01, 0.5 + (c.T + 40) / 180 * 3.4); c.col.scale.y = alto; c.col.position.y = c.ty + alto / 2;
      const liq = Math.max(0, c.fm - c.fv), ha = 1.55 * liq; c.agua.visible = liq > 0.03; c.agua.scale.y = Math.max(0.01, ha); c.agua.position.y = c.y0 + 0.05 + ha / 2;
      const ag = 0.025 + (Math.min(0, c.T) + 40) / 40 * 0.045;
      for (let k = 0; k < 100; k++) {
        const i = k % 5, j = Math.floor(k / 5) % 5, l = Math.floor(k / 25), pu = c.pu[k] / 100, m = xpClamp((c.fm - pu * 0.92) * 12, 0, 1), g = xpClamp((c.fv - pu * 0.94) * 14, 0, 1);
        // sólido: en su puesto; líquido: juntas pero resbalando; gas: sueltas, suben y se van
        let x = (i - 2) * 0.46 + ag * Math.sin(t * 23 + k), y = 0.28 + l * 0.46 + ag * Math.sin(t * 27 + k * 2), z = (j - 2) * 0.46 + ag * Math.sin(t * 25 + k * 3);
        if (m > 0) { const a = az(k, 1) * 6.28 + t * (0.25 + 0.3 * az(k, 2)), q = 1.62 * Math.sqrt(az(k, 3)), lx = q * Math.cos(a), lz = q * Math.sin(a), ly = 0.2 + Math.max(0.05, ha - 0.25) * zig(az(k, 4) + t * 0.09 * (0.5 + az(k, 5))); x += (lx - x) * m; y += (ly - y) * m; z += (lz - z) * m; }
        if (g > 0) { const u = (t * (0.22 + 0.16 * az(k, 6)) + az(k, 7)) % 1, a = az(k, 8) * 6.28 + u * 3, q = 0.5 + u * 1.3; x += (q * Math.cos(a) - x) * g; y += (ha + 0.3 + u * (4.6 - ha) - y) * g; z += (q * Math.sin(a) - z) * g; }
        y += c.y0; const w = t * (0.4 + 2.4 * m) + k * 1.7, e = g > 0 ? 1 - 0.75 * Math.max(0, (y - 4.8) / 1.4) : 1;
        c.o.pon(k, x, y, z, e);
        for (const b of [0, 1]) { const an = w + b * 1.82; c.h.pon(k * 2 + b, x + 0.17 * Math.cos(an), y + 0.17 * Math.sin(an), z + 0.09 * Math.sin(w * 0.7), e); }
      }
      c.o.lista(); c.h.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Energía (kJ)', de: 0, a: 320, paso: 80 }, y: { n: 'Temperatura (°C)', de: -40, a: 160, paso: 40 },
      curvas: [{ p: [[0, -40], [E1, 0], [E2, 0], [E3, 100], [E4, 100], [320, tempE(320)]], c: 'gris', cls: 'fan' }, { p: [[0, -40], [E1, 0], [E2, 0], [E3, 100], [E4, 100], [320, tempE(320)]].filter(q => q[0] < v.E).concat([[v.E, r.T]]), c: 'd' }],
      asas: [{ k: 'E', en: [v.E, r.T], c: 'd', de: x => x }] }],
  };

  // ---- CO + NO₂ → CO₂ + NO: un choque sirve si lleva energía y llega bien orientado (barrera simplificada, de 0 a 10).
  G.choque = {
    titulo: 'Dos moléculas que chocan', v: { E: 4, giro: 90 }, dura: 3.6,
    mandos: { E: { n: 'Energía del choque', min: 1, max: 10, paso: 1, c: 'a' }, giro: { n: 'Giro de la molécula CO', u: '°', min: 0, max: 180, paso: 15, c: 'c' } },
    calc: v => { const fuerza = v.E >= 6, cara = v.giro <= 30; return { fuerza, cara, sirve: fuerza && cara }; },
    lee: (v, r) => (r.sirve ? '$CO + NO_2 \\to CO_2 + NO$' : '$CO + NO_2 \\to CO + NO_2$'),
    dice: (v, r) => (r.sirve ? 'Energía suficiente y el carbono de frente: el oxígeno cambia de dueño. Hay sustancias nuevas con los mismos átomos.' : r.cara ? 'Va bien orientada, pero sin energía no pasa la barrera: rebota igual que llegó.' : r.fuerza ? 'Energía hay, pero no choca el carbono con el oxígeno: rebotan enteras.' : 'Ni energía ni orientación: rebotan. No hubo reacción.'),
    datos: (v, r) => [{ n: 'Antes', x: '1 C, 1 N, 3 O', c: 'a' }, { n: 'Después', x: '1 C, 1 N, 3 O', c: 'c' }, { n: 'Reacción', x: r.sirve ? 'sí' : 'no', c: 'd' }],
    aspecto: 1.5, camara: { en: [0, 2.2, 9.6], mira: [0, 0.2, 0] }, orbita: { phMax: 2.4 },
    monta(T, K) {
      const c = {}, at = (l, r, col) => { const o = T.esfera({ r, c: col, rugoso: 0.22 }); c['e' + l] = T.etiqueta(l[0], { obj: o, cls: 'signo' }); return o; };
      c.C = at('C', 0.62, 'n1'); c.O1 = at('O1', 0.55, 'b'); c.N = at('N', 0.62, 'a'); c.O2 = at('O2', 0.55, 'b'); c.O3 = at('O3', 0.55, 'b');
      c.lz = Array.from({ length: 4 }, () => T.cilindro({ r: 0.13, h: 1, c: 'gris', metal: 0.5 }));
      c.halo = K.halo('b', 0.01, [0, 0, 0]); c.luz = K.luz('b', [0, 0, 2]); c.son = false; c.polvo = K.nube(50, { r: 0.035, c: 'b', sombra: false, opac: 0.6 });
      for (let k = 0; k < 50; k++) c.polvo.pon(k, (az(k, 1) - 0.5) * 14, (az(k, 2) - 0.5) * 8, -2 - az(k, 3) * 4); c.polvo.lista();
      c.une = (o, a, b, ver) => { o.visible = ver; const A = a.position, d = b.position.clone().sub(A); o.position.copy(A).addScaledVector(d, 0.5); o.scale.y = d.length(); o.quaternion.setFromUnitVectors(new T.THREE.Vector3(0, 1, 0), d.normalize()); };
      return c;
    },
    cuadro(c, v, r, t) {
      const t0 = 1.5, L = 1.12, vel = 0.55 + v.E * 0.17, a = v.giro * Math.PI / 180;
      // d: qué tan lejos están del punto de choque (C a la izquierda, O₂ a la derecha)
      const antes = t < t0, d = antes ? (t0 - t) * vel * 1.7 : (t - t0) * vel * (r.sirve ? 1.1 : 1.3), gira = antes ? 0 : (t - t0) * (r.sirve ? 0.35 : 0.9);
      const cx = -0.62 - d, th = a + (r.sirve ? 0 : gira);   // centro de CO: la mitad del enlace
      const ch = 0.5 * L, mx = cx - ch;
      c.C.position.set(mx + ch * Math.cos(th), ch * Math.sin(th), 0); c.O1.position.set(mx - ch * Math.cos(th), -ch * Math.sin(th), 0);
      const nx = 0.62 + L * 0.8 + d, g = r.sirve && !antes ? -gira : gira * 0.6;
      const pos = (o, x, y) => { const X = x * Math.cos(g) - y * Math.sin(g), Y = x * Math.sin(g) + y * Math.cos(g); o.position.set(nx + X, Y, 0); };
      pos(c.N, 0, 0); pos(c.O2, -L * 0.92, antes ? 0 : 0); pos(c.O3, L * 0.62, L * 0.86);
      if (r.sirve && !antes) { const k = Math.min(1, (t - t0) * 4), C = c.C.position; c.O2.position.lerpVectors(c.O2.position.clone(), C.clone().add({ x: L * Math.cos(th), y: L * Math.sin(th), z: 0 }), k); }
      c.une(c.lz[0], c.C, c.O1, true); c.une(c.lz[1], c.N, c.O3, true); c.une(c.lz[2], c.N, c.O2, !(r.sirve && !antes)); c.une(c.lz[3], c.C, c.O2, r.sirve && !antes);
      const f = Math.exp(-(((t - t0) / 0.16) ** 2)) * (r.sirve ? 1 : 0.35); c.halo.scale.setScalar(0.01 + f * 7); c.luz.intensity = f * 60;
      if (t < t0) c.son = false; else if (!c.son && t < t0 + 0.3) { c.son = true; r.sirve ? XS.merge?.() : XS.pop?.(); }
    },
    grafs(v, r) {
      const y = x => (x < 0.5 ? 1 + 5 * Math.sin(Math.PI * x) ** 2 : -1 + 7 * Math.sin(Math.PI * x) ** 2);
      return [{ x: { n: 'Avance de la reacción', de: 0, a: 1, paso: 0.5 }, y: { n: 'Energía', de: -2, a: 10, paso: 2 }, marcas: [{ y: v.E, t: 'la que lleva el choque' }], curvas: [{ p: INM.curva(y, 0, 1, 80), c: 'a', n: 'barrera: 6', en: [0.5, 6.2], lado: 'middle' }],
        punto(_, q, t) { let u = Math.min(1, t / 3); const tope = r.sirve ? 1 : r.fuerza ? 0.36 : Math.asin(Math.sqrt(Math.min(1, Math.max(0, v.E - 1) / 5))) / Math.PI; if (!r.sirve) u = tope * (1 - Math.abs(1 - 2 * u)); return [u, y(u), 'd']; } }];
    },
  };

  // ---- 2 H₂ + O₂ → 2 H₂O: cuánta agua sale y qué sobra.
  G.limite = {
    titulo: 'Una cámara con hidrógeno y oxígeno', v: { H: 4, O: 4 }, dura: 4.2, mandos: { H: { n: 'Moléculas de H₂', min: 2, max: 10, paso: 2, c: 'c' }, O: { n: 'Moléculas de O₂', min: 1, max: 6, paso: 1, c: 'b' } },
    calc: v => { const agua = Math.min(v.H, 2 * v.O); return { agua, sH: v.H - agua, sO: v.O - agua / 2 }; },   // el H₂ va de dos en dos: así ninguna queda sin pareja
    lee: (v, r) => `$${v.H}\\,H_2 + ${v.O}\\,O_2 \\to ${r.agua}\\,H_2O$`,
    dice: (v, r) => (!r.sH && !r.sO ? 'Nada sobra: están en la proporción de la receta, dos de H₂ por una de O₂.' : v.H < 2 * v.O ? `El H₂ se acaba primero: limita. ${r.sO === 1 ? 'Sobra 1 molécula' : `Sobran ${r.sO} moléculas`} de O₂.` : `El O₂ se acaba primero: limita. ${r.sH === 1 ? 'Sobra 1 molécula' : `Sobran ${r.sH} moléculas`} de H₂.`),
    datos: (v, r) => [{ n: 'Agua', x: String(r.agua), c: 'a' }, { n: 'Sobra H₂', x: String(r.sH), c: 'c' }, { n: 'Sobra O₂', x: String(r.sO), c: 'b' }],
    aspecto: 1.4, camara: { en: [2.5, 4, 10.2], mira: [0, 2.1, 0] },
    monta(T, K) {
      K.mesa(9, 5.5); T.caja({ t: [7, 4.2, 3.4], c: 'b1', opac: 0.13, en: [0, 2.15, 0], redondo: 0.08, sombra: false }); T.caja({ t: [7.2, 0.12, 3.6], c: 'gris', metal: 0.6, en: [0, 0.06, 0] });
      for (const s of [-1, 1]) K.varilla([s * 3.9, 2.2, 0], [s * 0.35, 2.2, 0], 0.05, { metal: 0.7 });
      return { h: K.nube(20, { r: 0.17, c: 'c1' }), o: K.nube(12, { r: 0.28, c: 'b' }), halo: K.halo('b', 0.01, [0, 2.2, 0]), luz: K.luz('b', [0, 2.2, 1.5]), son: false };
    },
    cuadro(c, v, r, t) {
      const caja = (k, s, q) => [(zig(az(k, s) + q * 0.06 * (0.6 + az(k, s + 1))) - 0.5) * 5.8, 0.6 + zig(az(k, s + 2) + q * 0.07) * 3.1, (zig(az(k, s + 3) + q * 0.05) - 0.5) * 2.4];
      const m = xpClamp((t - 1.3) / 1.2, 0, 1), e = m * m * (3 - 2 * m), q = t + performance.now() / 4000, mez = (a, b) => a.map((x, i) => x + (b[i] - x) * e), f = Math.exp(-(((t - 1.35) / 0.18) ** 2));
      c.halo.scale.setScalar(0.01 + f * 9); c.luz.intensity = f * 90; if (t < 1.3) c.son = false; else if (!c.son && t < 1.7) { c.son = true; XS.merge?.(); }
      const parH = i => { const p = caja(i, 1, q), a = q * 1.2 + i; return b => [p[0] + (b ? 1 : -1) * 0.14 * Math.cos(a), p[1] + (b ? 1 : -1) * 0.14 * Math.sin(a), p[2]]; };
      const agua = j => { const p = caja(j + 40, 11, q); return { p, a: q + j }; };
      for (let i = 0; i < 10; i++) for (const b of [0, 1]) { if (i >= v.H) { c.h.pon(i * 2 + b, 0, -99, 0, 0); continue; } let p = parH(i)(b); if (i < r.agua) { const w = agua(i), an = w.a + b * 1.82; p = mez(p, [w.p[0] + 0.3 * Math.cos(an), w.p[1] + 0.3 * Math.sin(an), w.p[2]]); } c.h.pon(i * 2 + b, ...p); }
      for (let i = 0; i < 6; i++) for (const b of [0, 1]) { const k = i * 2 + b; if (i >= v.O) { c.o.pon(k, 0, -99, 0, 0); continue; } const w = caja(i + 20, 5, q), an = q + i; let p = [w[0] + (b ? 1 : -1) * 0.24 * Math.cos(an), w[1] + (b ? 1 : -1) * 0.24 * Math.sin(an), w[2]]; if (k < r.agua) p = mez(p, agua(k).p); c.o.pon(k, ...p); }
      c.h.lista(); c.o.lista();
    },
    grafs: (v, r) => [{ x: { n: 'H₂ que se pone', de: 0, a: 10, paso: 2 }, y: { n: 'Agua que sale', de: 0, a: 10, paso: 2 }, curvas: [{ p: [[0, 0], [10, 10]], c: 'c', cls: 'fan' }, { p: [[0, 0], [Math.min(10, 2 * v.O), Math.min(10, 2 * v.O)], [10, Math.min(10, 2 * v.O)]], c: 'a', n: 2 * v.O < 9 ? 'tope que pone el O₂' : '' }], asas: [{ k: 'H', en: [v.H, r.agua], c: 'c', de: x => x }] }],
  };

  // ---- Montaña rusa de 500 kg, sin roce (g = 10): potencial = 5 kJ por metro de altura.
  const NUDOS = [[0, 0], [6, 1], [11, 6], [16, 1], [20, 3]];
  const pista = h0 => x => { const K = NUDOS.map((n, i) => (i ? n : [0, h0])); for (let i = 1; i < K.length; i++) if (x <= K[i][0]) { const [a, p] = K[i - 1], [b, q] = K[i]; return p + (q - p) * (1 - Math.cos(Math.PI * (x - a) / (b - a))) / 2; } return 3; };
  const viajes = {};
  // Posición en cada instante: baja con la rapidez que da la energía (½v² = g(h₀ − y)); si no alcanza, se devuelve.
  function viaje(h0) {
    if (viajes[h0]) return viajes[h0];
    const y = pista(h0), xs = [0.25]; let x = 0.25, dir = 1;
    for (let i = 0; i < 1800; i++) { const p = (y(x + 0.01) - y(x - 0.01)) / 0.02, u = 2 * 10 * (h0 - y(x)); if (u < 0.05) dir = p > 0 ? -1 : 1; x += dir * Math.sqrt(Math.max(0.3, u)) / Math.hypot(1, p) * 0.005; if (x >= 20) { xs.push(20); break; } if (x < 0.2) { x = 0.2; dir = 1; } xs.push(x); }
    return viajes[h0] = xs;
  }
  G.pista = {
    titulo: 'Una montaña rusa', v: { h: 9 }, mandos: { h: { n: 'Altura de salida', u: 'm', min: 3, max: 10, paso: 0.5, c: 'a' } }, dura: 9,
    calc: v => ({ E: 5 * v.h, pasa: v.h > 6 }),
    lee: (v, r) => `$m \\cdot g \\cdot h = 500 \\cdot 10 \\cdot ${N(v.h)} = ${N(r.E * 1000, 0).replace(' ', '\\,')}\\ \\text{J}$`,
    dice: (v, r) => (r.pasa ? `Pasa la loma de 6 m y arriba todavía le quedan ${N(r.E - 30)} kJ de movimiento.` : v.h === 6 ? 'Con 30 kJ apenas llega arriba, sin nada de movimiento: no alcanza a pasar.' : `Se devuelve: con ${N(r.E)} kJ no paga los 30 kJ que cuesta subir a 6 m.`),
    datos(v, r, t) { const xs = viaje(v.h), y = pista(v.h)(xs[Math.min(xs.length - 1, Math.floor(t / 0.005))]); return [{ n: 'Potencial', x: `${N(5 * y)} kJ`, c: 'a' }, { n: 'Cinética', x: `${N(Math.max(0, r.E - 5 * y))} kJ`, c: 'd' }, { n: 'Suma', x: `${N(r.E)} kJ`, c: 'c' }]; },
    aspecto: 1.85, camara: { en: [1.5, 4.6, 12.5], mira: [0, 1.9, 0] },
    monta(T, K) {
      K.mesa(13, 4.5); const c = { via: null, T, K };
      c.carro = T.grupo(); T.caja({ t: [0.85, 0.34, 0.6], c: 'a', en: [0, 0.4, 0], dentro: c.carro, redondo: 0.35, rugoso: 0.2 }); T.caja({ t: [0.12, 0.42, 0.55], c: 'a1', en: [-0.3, 0.66, 0], dentro: c.carro });
      for (const x of [-0.05, 0.22]) for (const z of [-0.14, 0.14]) { T.esfera({ r: 0.1, c: 'd', en: [x, 0.78, z], dentro: c.carro }); T.cilindro({ r: 0.09, h: 0.24, c: 'b', en: [x, 0.62, z], dentro: c.carro }); }
      for (const x of [-0.26, 0.26]) for (const z of [-0.3, 0.3]) T.cilindro({ r: 0.13, h: 0.08, c: 'gris', metal: 0.6, rot: [Math.PI / 2, 0, 0], en: [x, 0.18, z], dentro: c.carro });
      c.bE = T.caja({ t: [0.35, 1, 0.35], c: 'a', en: [5.6, 0, 1.5], redondo: 0.05 }); c.bC = T.caja({ t: [0.35, 1, 0.35], c: 'd', en: [5.6, 0, 1.5], redondo: 0.05 });
      T.etiqueta('6 m', { en: [0.55, 3.2, 0], cls: 'num' }); return c;
    },
    cambia(c, v) {
      const { T, K } = c; if (c.via) T.quita(c.via); const g = c.via = T.grupo(), y = pista(v.h), P = (x, z) => [x * 0.55 - 5.5, 0.12 + y(x) * 0.44, z], pts = z => Array.from({ length: 61 }, (_, i) => P(i / 3, z));
      T.tubo(pts(-0.3), { r: 0.055, c: 'gris', metal: 0.8, dentro: g, seg: 160 }); T.tubo(pts(0.3), { r: 0.055, c: 'gris', metal: 0.8, dentro: g, seg: 160 });
      for (let i = 0; i <= 40; i++) K.varilla(P(i / 2, -0.32), P(i / 2, 0.32), 0.03, { c: 'n1', dentro: g });
      for (let i = 0; i <= 10; i++) for (const z of [-0.3, 0.3]) { const p = P(i * 2, z); if (p[1] > 0.6) K.varilla(p, [p[0], 0, z * 1.8], 0.045, { c: 'n1', dentro: g }); }
    },
    cuadro(c, v, r, t) {
      const xs = viaje(v.h), x = xs[Math.min(xs.length - 1, Math.floor(t / 0.005))], y = pista(v.h), m = (y(x + 0.05) - y(x - 0.05)) / 0.1 * 0.8, h = y(x);
      c.carro.position.set(x * 0.55 - 5.5, 0.12 + h * 0.44, 0); c.carro.rotation.z = Math.atan(m);
      const e = Math.max(0.01, h * 0.4), k = Math.max(0.01, (v.h - h) * 0.4); c.bE.scale.y = e; c.bE.position.y = e / 2; c.bC.scale.y = k; c.bC.position.y = e + k / 2;
    },
    grafs(v, r) { const y = pista(v.h), xs = viaje(v.h); return [{ x: { n: 'Avance por la pista (m)', de: 0, a: 20, paso: 4 }, y: { n: 'Energía (kJ)', de: 0, a: 50, paso: 10 }, curvas: [{ p: INM.curva(x => 5 * y(x), 0, 20, 80), c: 'a', cls: 'area' }, { p: INM.curva(x => 5 * y(x), 0, 20, 80), c: 'a' }, { p: [[0, r.E], [20, r.E]], c: 'c', n: 'total' }],
      punto(_, q, t) { const x = xs[Math.min(xs.length - 1, Math.floor(t / 0.005))]; return [[x, 5 * y(x), 'a'], [x, r.E, 'c']]; } }]; },
  };

  // ---- Olas en un estanque de 12 m con un corcho en la mitad.
  const ola = (v, x, t) => v.A * Math.sin(2 * Math.PI * (v.f * t - x / v.L));
  G.ola = {
    titulo: 'Olas que pasan bajo un corcho', v: { A: 0.4, L: 3, f: 0.25 }, mandos: { A: { n: 'Amplitud', u: 'm', min: 0.2, max: 0.8, paso: 0.1, c: 'c' }, L: { n: 'Longitud de onda', u: 'm', min: 2, max: 8, paso: 1, c: 'a' }, f: { n: 'Frecuencia', u: 'Hz', min: 0.25, max: 1, paso: 0.25, c: 'd' } },
    calc: v => ({ T: 1 / v.f, vel: v.L * v.f }),
    lee: (v, r) => `$v = \\lambda \\cdot f = ${v.L} \\cdot ${N(v.f, 2)} = ${N(r.vel, 2)}\\ \\text{m/s}$`,
    dice: (v, r) => `De cresta a cresta hay ${v.L} m. El corcho sube y baja una vez cada ${N(r.T, 2)} s, sin irse con la ola.`,
    datos: (v, r) => [{ n: 'Longitud', x: `${v.L} m`, c: 'a' }, { n: 'Periodo', x: `${N(r.T, 2)} s`, c: 'd' }, { n: 'Rapidez', x: `${N(r.vel, 2)} m/s`, c: 'c' }],
    aspecto: 1.85, camara: { en: [2.5, 4.6, 11.5], mira: [0, -0.1, 0] },
    monta(T, K) {
      const c = { s: K.superficie({ t: [11, 5], n: [110, 10], c: 'b', colores: true, opac: 0.92, rugoso: 0.08, metal: 0.1, sombra: false }) };
      T.caja({ t: [11.3, 1.6, 5.3], c: 'b1', opac: 0.14, en: [0, -0.7, 0], sombra: false }); T.caja({ t: [11.5, 0.15, 5.5], c: 'n', en: [0, -1.55, 0], redondo: 0.3 }); T.piso({ y: -1.65 });
      c.hon = K.col('a3'); c.alt = K.col('b1'); c.m = K.col('b');
      c.co = T.grupo(); T.cilindro({ r: 0.32, h: 0.4, c: 'blanco', dentro: c.co, rugoso: 0.7 }); T.cilindro({ r: 0.33, h: 0.14, c: 'd', dentro: c.co }); K.varilla([0, 0.2, 0], [0, 1.1, 0], 0.03, { dentro: c.co }); T.caja({ t: [0.5, 0.3, 0.03], c: 'd', en: [0.26, 0.95, 0], dentro: c.co });
      K.varilla([0, -1.5, 1.2], [0, 2, 1.2], 0.035, { metal: 0.5 }); c.cr = [0, 1].map(() => T.cono({ r: 0.16, h: 0.35, c: 'a', brillo: true, rot: [Math.PI, 0, 0], sombra: false })); c.sep = T.caja({ t: [1, 0.05, 0.05], c: 'a', brillo: true, sombra: false }); return c;
    },
    cuadro(c, v, r, t) {
      const Y = x => ola(v, x / 11 * 12 + 6, t), tmp = c.m;
      c.s.userData.pinta(x => Y(x), (x, y) => tmp.copy(c.hon).lerp(c.alt, (y / v.A + 1) / 2));
      const m = (Y(0.1) - Y(-0.1)) / 0.2; c.co.position.set(0, Y(0) + 0.1, 1.2); c.co.rotation.z = Math.atan(m) * 0.7;
      // dos crestas seguidas, para medir la longitud de onda
      let x0 = (((v.f * t - 0.25) * v.L) % v.L + v.L) % v.L; if (x0 + v.L > 12) x0 -= v.L; const a = x0 / 12 * 11 - 5.5, b = (x0 + v.L) / 12 * 11 - 5.5, ve = a > -5.5 && b < 5.5; c.cr.forEach((o, i) => { o.visible = ve; o.position.set(i ? b : a, v.A + 0.35, 2.3); }); c.sep.visible = ve; c.sep.scale.x = b - a; c.sep.position.set((a + b) / 2, v.A + 0.6, 2.3);
    },
    grafs: v => [{ x: { n: 'Posición (m), en este instante', de: 0, a: 12, paso: 2 }, y: { n: 'Altura (m)', de: -0.8, a: 0.8, paso: 0.4 }, curvas: [], viva: (w, r, t) => [{ p: INM.curva(x => ola(w, x, t), 0, 12, 90), c: 'a' }], punto: (w, r, t) => [6, ola(w, 6, t), 'd'] },
      { x: { n: 'Tiempo (s), solo el corcho', de: 0, a: 8, paso: 2 }, y: { n: 'Altura (m)', de: -0.8, a: 0.8, paso: 0.4 }, curvas: [], viva: (w, r, t) => { const b = Math.floor(t / 8) * 8; return [{ p: INM.curva(x => ola(w, 6, b + x), 0, Math.max(0.05, t % 8), 90), c: 'd' }]; }, punto: (w, r, t) => [t % 8, ola(w, 6, t), 'd'] }],
  };

  // ---- Un circuito con electrones que se ven: I = V / R.
  G.ohm = {
    titulo: 'Un circuito con pila, resistencia y bombillo', v: { V: 3, R: 4 }, mandos: { V: { n: 'Voltaje de la pila', u: 'V', min: 1, max: 12, paso: 1, c: 'a' }, R: { n: 'Resistencia', u: 'Ω', min: 2, max: 12, paso: 1, c: 'c' } },
    calc: v => ({ I: v.V / v.R }), lee: (v, r) => `$I = V \\div R = ${v.V} \\div ${v.R} = ${N(r.I, 2)}\\ \\text{A}$`,
    dice: (v, r) => (r.I >= 3 ? 'Mucha corriente: los electrones corren y el bombillo brilla fuerte.' : r.I >= 1 ? 'Más empuje sube la corriente; más resistencia la baja.' : 'Poca corriente: el bombillo apenas alumbra.'),
    datos: (v, r) => [{ n: 'Voltaje', x: `${v.V} V`, c: 'a' }, { n: 'Resistencia', x: `${v.R} Ω`, c: 'c' }, { n: 'Corriente', x: `${N(r.I, 2)} A`, c: 'd' }],
    aspecto: 1.75, camara: { en: [0.5, 6.3, 9.4], mira: [0, 0.6, 0] },
    monta(T, K) {
      K.mesa(10.5, 6.5); const c = { u: 0, I: 0, T, K, cv: new T.THREE.CatmullRomCurve3([[-3.8, 1.9], [-3.8, -1.6], [-3.5, -1.9], [3.5, -1.9], [3.8, -1.6], [3.8, 1.6], [3.5, 1.9], [-3.5, 1.9]].map(p => new T.THREE.Vector3(p[0], 0.45, p[1])), true, 'catmullrom', 0.05) };
      T.pon(new T.THREE.Mesh(new T.THREE.TubeGeometry(c.cv, 240, 0.13, 12, true), T.mat('b1', { opac: 0.3 })), { sombra: false });
      // pila al frente, resistencia al fondo, bombillo a la derecha
      T.cilindro({ r: 0.55, h: 2.1, c: 'n1', rot: [0, 0, Math.PI / 2], en: [-0.35, 0.6, 1.9], metal: 0.4 }); T.cilindro({ r: 0.56, h: 0.75, c: 'a', rot: [0, 0, Math.PI / 2], en: [1, 0.6, 1.9] }); T.cilindro({ r: 0.2, h: 0.25, c: 'gris', metal: 0.8, rot: [0, 0, Math.PI / 2], en: [1.5, 0.6, 1.9] });
      T.etiqueta('+', { en: [1, 0.6, 2.5], cls: 'signo' }); T.etiqueta('−', { en: [-1, 0.6, 2.5], cls: 'signo' });
      c.res = T.grupo({ en: [0, 0.45, -1.9] }); K.torno([[0, -1.1], [0.4, -1.05], [0.46, -0.8], [0.34, -0.6], [0.34, 0.6], [0.46, 0.8], [0.4, 1.05], [0, 1.1]], { c: 'c1', rot: [0, 0, Math.PI / 2], dentro: c.res }); c.an = [-0.45, -0.15, 0.15, 0.45].map(x => T.cilindro({ r: 0.36, h: 0.12, c: 'n', rot: [0, 0, Math.PI / 2], en: [x, 0, 0], dentro: c.res }));
      const bo = [3.8, 0.45, 0]; T.cilindro({ r: 0.34, h: 0.5, c: 'gris', metal: 0.8, en: [bo[0], 0.7, 0] }); K.torno([[0.3, 0], [0.34, 0.2], [0.72, 0.75], [0.74, 1.05], [0.5, 1.45], [0, 1.6]], { c: 'blanco', opac: 0.2, en: [bo[0], 0.92, 0], sombra: false });
      c.fil = T.toro({ r: 0.2, grosor: 0.035, c: 'd', brillo: true, en: [bo[0], 1.75, 0] }); K.varilla([bo[0] - 0.16, 0.95, 0], [bo[0] - 0.18, 1.7, 0], 0.02); K.varilla([bo[0] + 0.16, 0.95, 0], [bo[0] + 0.18, 1.7, 0], 0.02);
      c.halo = K.halo('d1', 0.1, [bo[0], 1.75, 0]); c.luz = K.luz('d1', [bo[0], 1.9, 0.3]); c.e = K.nube(44, { r: 0.1, c: 'b', brillo: true, sombra: false }); return c;
    },
    cuadro(c, v, r, t, dt) {
      c.I += (r.I - c.I) * (1 - Math.exp(-dt * 6)); c.u += dt * c.I * 0.028;   // por el cable, los electrones van del − al +
      for (let k = 0; k < 44; k++) { const p = c.cv.getPointAt((((k / 44 + c.u) % 1) + 1) % 1); c.e.pon(k, p.x, p.y, p.z); } c.e.lista();
      const b = Math.min(1, c.I / 4); c.halo.scale.setScalar(0.4 + 5 * Math.sqrt(b)); c.halo.material.opacity = 0.15 + 0.85 * b; c.luz.intensity = 45 * b; c.fil.material && (c.fil.material.emissiveIntensity = 0.3 + 3 * b);
      const g = 0.75 + v.R / 12 * 0.55; c.res.scale.set(1, g, g);
    },
    grafs: (v, r) => [{ x: { n: 'Voltaje (V)', de: 0, a: 12, paso: 2 }, y: { n: 'Corriente (A)', de: 0, a: 6, paso: 1 }, curvas: [{ p: [[0, 0], [12, 12 / v.R]], c: 'c', n: `con ${v.R} Ω` }, { p: [[0, r.I], [v.V, r.I], [v.V, 0]], c: 'a', cls: 'fan' }], asas: [{ k: 'V', en: [v.V, r.I], c: 'd', de: x => x }] }],
  };

  // ---- Una pluma y una bola de acero en un tubo de 5 m del que se saca el aire. Se ve a la mitad de la rapidez.
  const LENTO = 0.4, plumaV = (a, t) => (a ? 10 / (4 * a) * (1 - Math.exp(-4 * a * t)) : 10 * t), plumaX = (a, t) => { if (!a) return 5 * t * t; const k = 4 * a; return 10 / k * (t - (1 - Math.exp(-k * t)) / k); };
  const llega = a => { let t = 1; while (plumaX(a, t) < 5) t += 0.005; return t; };
  G.tubo = {
    titulo: 'Un tubo con una pluma y una bola de acero', v: { aire: 100 }, mandos: { aire: { n: 'Aire dentro del tubo', u: '%', min: 0, max: 100, paso: 10, c: 'b' } }, dura: 2.6 / LENTO,
    calc: v => ({ tp: llega(v.aire / 100) }),
    lee: (v, r) => `$\\text{bola: } 1\\ \\text{s} \\qquad \\text{pluma: } ${N(r.tp, 2)}\\ \\text{s}$`,
    dice: v => (v.aire === 0 ? 'Sin aire nada frena a la pluma: caen juntas, con 10 m/s más cada segundo.' : v.aire <= 40 ? 'Con menos aire la pluma se demora menos.' : 'El aire empuja a la pluma hacia arriba: pronto deja de ganar rapidez.'),
    datos(v, r, t) { const q = t * LENTO; return [{ n: 'Tiempo', x: `${N(Math.min(q, 2.6), 1)} s`, c: 'a' }, { n: 'Bola', x: `${N(Math.min(1, q) * 10, 0)} m/s`, c: 'c' }, { n: 'Pluma', x: `${N(plumaV(v.aire / 100, Math.min(q, r.tp)), 1)} m/s`, c: 'd' }]; },
    aspecto: 0.85, camara: { en: [0, 3.9, 13.6], mira: [0.5, 3.1, 0] },
    monta(T, K) {
      K.mesa(7, 4.5); const c = {}; T.cilindro({ r: 1.95, h: 0.3, c: 'gris', metal: 0.7, en: [0, 0.15, 0] }); T.cilindro({ r: 1.95, h: 0.3, c: 'gris', metal: 0.7, en: [0, 6.2, 0] }); T.cilindro({ r: 1.8, h: 5.8, c: 'b1', opac: 0.13, en: [0, 3.2, 0], sombra: false });
      for (let k = 0; k <= 5; k++) { T.toro({ r: 1.81, grosor: 0.012, c: 'gris', rot: [Math.PI / 2, 0, 0], en: [0, 5.55 - k, 0], sombra: false }); T.etiqueta(`${k} m`, { en: [2.35, 5.55 - k, 0], cls: 'num' }); }
      c.b = T.esfera({ r: 0.36, c: 'gris', metal: 0.9, en: [-0.75, 5.5, 0] }); c.p = T.grupo(); K.varilla([-0.55, 0, 0], [0.55, 0.1, 0], 0.025, { c: 'd3', dentro: c.p });
      for (let k = 0; k < 13; k++) for (const s of [-1, 1]) { const x = -0.38 + k * 0.07, l = 0.3 * Math.sin((k + 2) / 15 * Math.PI) + 0.06; K.varilla([x, 0.02 + x * 0.06, 0], [x + 0.12, 0.05 + x * 0.06, s * l], 0.028, { c: k % 2 ? 'd' : 'd1', dentro: c.p }); }
      c.rb = K.nube(8, { r: 0.07, c: 'c', sombra: false, opac: 0.7 }); c.rp = K.nube(16, { r: 0.06, c: 'd', sombra: false, opac: 0.7 }); c.a = K.nube(90, { r: 0.045, c: 'b', opac: 0.6, sombra: false }); c.son = 0;
      K.varilla([1.9, 0.6, 0], [2.9, 0.6, 0], 0.09, { metal: 0.6 }); T.caja({ t: [1, 0.8, 0.9], c: 'a', en: [3, 0.4, 0] }); return c;
    },
    cuadro(c, v, r, t) {
      const q = t * LENTO, a = v.aire / 100, xb = Math.min(5, 5 * q * q), xp = Math.min(5, plumaX(a, Math.min(q, r.tp))), w = performance.now() / 1000;
      c.b.position.y = 5.55 - xb; const vuela = xp < 5 && a > 0; c.p.position.set(0.7 + (vuela ? 0.3 * a * Math.sin(q * 5) : 0), 5.55 - xp, 0); c.p.rotation.set(0, 0, vuela ? 0.5 * a * Math.cos(q * 5) : 0);
      for (let k = 0; k < 8; k++) { const s = k * 0.2; s <= Math.min(1, q) ? c.rb.pon(k, -1.35, 5.55 - 5 * s * s, 0) : c.rb.pon(k, 0, -99, 0, 0); } for (let k = 0; k < 16; k++) { const s = k * 0.2; s <= Math.min(r.tp, q) ? c.rp.pon(k, 1.45, 5.55 - plumaX(a, s), 0) : c.rp.pon(k, 0, -99, 0, 0); } c.rb.lista(); c.rp.lista();
      for (let k = 0; k < 90; k++) { const h = az(k, 1) * 6.28 + w * 0.2 * (az(k, 5) - 0.5), ra = 1.65 * Math.sqrt(az(k, 2)); c.a.pon(k, ra * Math.cos(h), 0.5 + 5.4 * zig(az(k, 3) + w * 0.02), ra * Math.sin(h), k < v.aire * 0.9 ? 1 : 0); } c.a.lista();
      const l = (q >= 1) + (q >= r.tp); if (l > c.son) XS.pop?.(); c.son = l;
    },
    grafs(v, r) { const a = v.aire / 100; return [{ x: { n: 'Tiempo (s)', de: 0, a: 2.5, paso: 0.5 }, y: { n: 'Rapidez (m/s)', de: 0, a: 10, paso: 2 }, curvas: [{ p: [[0, 0], [1, 10]], c: 'c', n: 'bola', en: [1, 9.6], lado: 'start' }, { p: INM.curva(t => plumaV(a, t), 0, r.tp), c: 'd', n: a ? 'pluma' : 'y pluma', en: a ? undefined : [1.32, 9.6], lado: a ? 'end' : 'start' }], punto(_, _r, t) { const q = t * LENTO, b = Math.min(1, q), p = Math.min(r.tp, q); return [[b, 10 * b, 'c'], [p, plumaV(a, p), 'd']]; } }]; },
  };

  // ---- Un viaje en carro dibujado por el estudiante: la posición a los 2, 4 y 6 segundos.
  const donde = (v, t) => { const p = [0, v.a, v.b, v.c], i = Math.min(2, Math.floor(t / 2)); return p[i] + (p[i + 1] - p[i]) * Math.min(1, (t - 2 * i) / 2); };
  const pt = (n, c) => ({ n, u: 'm', min: 0, max: 60, paso: 10, c });
  G.viaje = {
    titulo: 'Un carro en una carretera de 60 metros', v: { a: 20, b: 30, c: 50 }, dura: 6, mandos: { a: pt('Posición a los 2 s', 'a'), b: pt('Posición a los 4 s', 'c'), c: pt('Posición a los 6 s', 'd') },
    calc: v => ({ v1: v.a / 2, v2: (v.b - v.a) / 2, v3: (v.c - v.b) / 2 }),
    lee: (v, r) => `$${N(r.v1)}\\ \\text{m/s},\\quad ${N(r.v2).replace('−', '-')}\\ \\text{m/s},\\quad ${N(r.v3).replace('−', '-')}\\ \\text{m/s}$`,
    dice: (v, r) => [r.v1, r.v2, r.v3].map((x, i) => `${['Primero', 'luego', 'al final'][i]} ${x > 0 ? 'avanza' : x < 0 ? 'se devuelve' : 'está quieto'}`).join(', ') + '.',
    datos: (v, r, t) => { const i = Math.min(2, Math.floor(t / 2)); return [{ n: 'Tiempo', x: `${N(t, 1)} s`, c: 'a' }, { n: 'Posición', x: `${N(donde(v, t), 0)} m`, c: 'c' }, { n: 'Velocidad', x: `${N([r.v1, r.v2, r.v3][i], 0)} m/s`, c: 'd' }]; },
    aspecto: 2, camara: { en: [1, 4.4, 11.5], mira: [0, 0.6, 0] },
    monta(T, K) {
      const c = {}; K.mesa(12.5, 6); T.caja({ t: [12.5, 0.06, 2.2], c: 'gris', en: [0, 0.03, 0.4], redondo: 0.02, rugoso: 0.9, propia: 0.02 });
      for (let k = 0; k < 12; k++) T.caja({ t: [0.5, 0.02, 0.07], c: 'blanco', en: [-5.6 + k * 1.02, 0.075, 0.4], sombra: false });
      for (let k = 0; k <= 6; k++) { K.varilla([-5.1 + k * 1.7, 0, 1.75], [-5.1 + k * 1.7, 0.5, 1.75], 0.04, { c: 'blanco' }); T.etiqueta(`${k * 10}`, { en: [-5.1 + k * 1.7, 0.8, 1.75], cls: 'num' }); }
      for (let k = 0; k < 9; k++) { const x = -5.6 + k * 1.4, z = -1.5 - az(k, 1), h = 0.7 + az(k, 2) * 0.7; if (k % 3 === 1) { T.caja({ t: [0.95, h, 0.9], c: k % 2 ? 'b1' : 'a1', en: [x, h / 2, z] }); T.cono({ r: 0.8, h: 0.5, c: 'a3', en: [x, h + 0.24, z], rot: [0, 0.78, 0] }); } else { K.varilla([x, 0, z], [x, 0.6, z], 0.07, { c: 'd3' }); T.esfera({ r: 0.35 + 0.15 * az(k, 3), c: k % 2 ? 'c' : 'c3', en: [x, 0.95, z] }); } }
      c.k = T.grupo({ esc: 0.95 }); T.caja({ t: [1.5, 0.36, 0.76], c: 'a', en: [0, 0.38, 0], dentro: c.k, redondo: 0.35, rugoso: 0.18, metal: 0.1 }); T.caja({ t: [0.85, 0.34, 0.66], c: 'b1', en: [-0.08, 0.68, 0], dentro: c.k, redondo: 0.4, rugoso: 0.08 });
      c.r = []; for (const x of [-0.45, 0.45]) for (const z of [-0.38, 0.38]) { const w = T.grupo({ en: [x, 0.22, z], dentro: c.k }); T.cilindro({ r: 0.21, h: 0.14, c: 'n', rot: [Math.PI / 2, 0, 0], dentro: w, propia: 0.02 }); T.caja({ t: [0.26, 0.05, 0.16], c: 'gris', metal: 0.7, dentro: w }); c.r.push(w); }
      c.m = K.nube(13, { r: 0.08, c: 'd', sombra: false }); return c;
    },
    cuadro(c, v, r, t) { const X = x => -5.1 + x * 0.17, p = donde(v, t), i = Math.min(2, Math.floor(t / 2)), at = [r.v1, r.v2, r.v3][i] < 0 && t < 6; c.k.position.set(X(p), 0.06, 0.4); c.k.rotation.y += ((at ? Math.PI : 0) - c.k.rotation.y) * 0.15; c.r.forEach(w => { w.rotation.z = (at ? 1 : -1) * p * 0.17 / 0.2; }); for (let k = 0; k <= 12; k++) k * 0.5 <= t ? c.m.pon(k, X(donde(v, k * 0.5)), 0.12, 1.3) : c.m.pon(k, 0, -99, 0, 0); c.m.lista(); },
    grafs: v => [{ x: { n: 'Tiempo (s)', de: 0, a: 6, paso: 1 }, y: { n: 'Posición (m)', de: 0, a: 60, paso: 10 }, curvas: [{ p: [[0, 0], [2, v.a], [4, v.b], [6, v.c]], c: 'a' }], asas: [['a', 2, 'a'], ['b', 4, 'c'], ['c', 6, 'd']].map(([k, t, c]) => ({ k, en: [t, v[k]], c, de: (x, y) => y })), punto: (w, r, t) => [t, donde(w, t), 'd'] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  inmSuma('icf-cn-gases-1', {
    Boyle: [inmHaz('gas', 'La temperatura no cambia. Empuja el **émbolo** hasta que el manómetro marque **3 atm**.', { mueve: ['V'], hasta: r => Math.abs(r.P - 3) < 0.01, sol: { V: 4 }, predice: { q: 'Si el gas queda en la mitad del espacio, ¿qué pasa con los choques contra las paredes?', ops: ['Son la mitad', 'Son los mismos', 'Son el doble'], bien: 2, porque: 'En la mitad del espacio cada partícula llega a la pared el doble de veces: el doble de presión.' } }, '$1 \\cdot 12 = 3 \\cdot 4$: el volumen quedó en la tercera parte y la presión se triplicó.')],
    Charles: [inmHaz('gas', 'El émbolo está suelto y la presión es siempre 1 atm. Calienta el gas hasta que ocupe **18 L**.', { v: { modo: 1 }, mueve: ['T'], hasta: r => r.V === 18, sol: { T: 450 }, predice: { q: 'Calientas el gas con el émbolo suelto. ¿Qué cambia?', ops: ['Sube la presión', 'Sube el émbolo', 'Hay más partículas'], bien: 1, porque: 'Las partículas empujan más fuerte, el émbolo cede y el gas gana espacio hasta que la presión vuelve a ser la misma.' } }, '$12 \\div 300 = 18 \\div 450$: el volumen creció una vez y media, igual que los kelvin.')],
    'Recipiente rígido': [inmHaz('gas', 'Ahora la tapa está **atornillada**. Cambia la temperatura hasta que la presión baje a **la mitad**.', { v: { modo: 2 }, mueve: ['T'], hasta: r => Math.abs(r.P - 0.5) < 0.01, sol: { T: 150 } }, '$1 \\div 300 = 0.5 \\div 150$: con el volumen fijo, la mitad de los kelvin da la mitad de la presión.')],
  });
  inmSuma('icf-cn-materia-1', { 'El tramo plano': [inmHaz('hielo', 'A nivel del mar hay 100 g de hielo a −40 °C. Dales energía hasta que **la mitad** del agua se haya hecho vapor.', { hasta: r => r.fv >= 0.48 && r.fv <= 0.52, sol: { E: 196 }, predice: { q: 'El agua ya está hirviendo y el mechero sigue encendido. ¿Qué marca el termómetro?', ops: ['Sube más despacio', 'Se queda en 100 °C', 'Baja un poco'], bien: 1, porque: 'Mientras hierve, toda la energía se gasta en separar las partículas. Por eso ese tramo es plano, y es el más largo.' } }, 'Hervir cuesta mucho más que calentar: 226 kJ contra 42 kJ para llevar la misma agua de 0 a 100 °C.')] });
  inmSuma('icf-cn-reacciones-1', { 'Los átomos se reacomodan': [inmHaz('choque', 'Una molécula de CO viaja hacia una de NO₂. Ajusta la **energía** y el **giro** hasta que un oxígeno cambie de molécula.', { hasta: r => r.sirve, sol: { E: 7, giro: 0 }, predice: { q: '¿Cualquier choque entre las dos moléculas produce una reacción?', ops: ['Sí, basta con tocarse', 'No, también importa cómo chocan', 'Solo si hay más de dos'], bien: 1, porque: 'Hace falta energía para romper el enlace y que el carbono quede de frente al oxígeno que va a recibir.' } }, 'Un choque que sirve rompe un enlace y forma otro: $CO + NO_2 \\to CO_2 + NO$, con los mismos cinco átomos.')] });
  inmSuma('icf-cn-reacciones-2', { 'El que limita': [inmHaz('limite', 'La receta es $2H_2 + O_2 \\to 2H_2O$. Pon las moléculas para que salgan **8 de agua** y **no sobre nada**.', { hasta: r => r.agua === 8 && !r.sH && !r.sO, sol: { H: 8, O: 4 }, predice: { q: 'Hay 4 moléculas de H₂ y 4 de O₂. ¿Cuál se acaba primero?', ops: ['El H₂', 'El O₂', 'Las dos a la vez'], bien: 0, porque: 'Cada O₂ necesita dos H₂. Con 4 de H₂ solo se gastan 2 de O₂ y sobran otras 2.' } }, 'Al subir solo uno de los dos, el agua crece hasta un tope: ese tope lo pone el que limita.')] });
  inmSuma('icf-cn-energia-1', { 'Dos formas': [inmHaz('pista', 'El carro sale quieto y no hay roce. Sube la salida de medio en medio metro y busca la **menor** con la que pasa la loma de **6 m**.', { hasta: (r, v) => v.h === 6.5, sol: { h: 6.5 }, predice: { q: '¿Desde dónde debe salir para pasar una loma de 6 m?', ops: ['Desde 4 m: la bajada le da impulso', 'Desde más de 6 m', 'Desde cualquier altura'], bien: 1, porque: 'La bajada no crea energía: solo cambia potencial por cinética. Si sale desde 6 m o menos, no le alcanza.' } }, 'Las dos energías se turnan y la suma es una línea recta: el carro nunca sube más alto que donde salió.')] });
  inmSuma('icf-cn-ondas-1', { 'Medir una onda': [inmHaz('ola', 'Mueve los mandos hasta que haya **6 m** de cresta a cresta y el corcho suba y baje una vez cada **2 s**.', { hasta: (r, v) => v.L === 6 && r.T === 2, sol: { L: 6, f: 0.5 }, predice: { q: 'La ola avanza hacia la derecha. ¿Qué hace el corcho?', ops: ['Se va con la ola', 'Sube y baja en su sitio', 'Se queda quieto'], bien: 1, porque: 'La ola lleva energía, no agua. El corcho sube y baja donde está.' } }, 'La misma onda da dos gráficas: contra la posición se mide la longitud (6 m); contra el tiempo, el periodo (2 s).')] });
  inmSuma('icf-cn-electrico-1', { Ohm: [inmHaz('ohm', 'La pila es de 3 V y la resistencia, de 4 Ω (el bombillo casi no resiste). Pon el **doble** de voltaje y el **doble** de resistencia.', { hasta: (r, v) => v.V === 6 && v.R === 8, sol: { V: 6, R: 8 }, predice: { q: 'Si se duplican el voltaje y la resistencia, ¿qué pasa con la corriente?', ops: ['Se duplica', 'Queda igual', 'Se hace cuatro veces mayor'], bien: 1, porque: 'El doble de empuje contra el doble de estorbo: 6 entre 8 da lo mismo que 3 entre 4.' } }, 'La inclinación de la recta depende de la resistencia: más ohmios, recta más acostada.')] });
  inmSuma('icf-cn-movimiento-3', { 'Caer igual': [inmHaz('tubo', 'Una pluma y una bola de acero se sueltan a 5 m. Cambia el **aire** hasta que lleguen **al mismo tiempo**.', { hasta: (r, v) => v.aire === 0, sol: { aire: 0 }, predice: { q: 'Si se saca todo el aire del tubo, ¿cuál llega primero?', ops: ['La bola, porque pesa más', 'La pluma, porque es liviana', 'Llegan juntas'], bien: 2, porque: 'Lo que demoraba a la pluma era el aire, no su peso.' } }, 'Sin aire las dos rectas de la gráfica son la misma: ganan 10 m/s cada segundo, sin importar la masa.')] });
  inmSuma('icf-cn-movimiento-1', { 'La gráfica cuenta un viaje': [inmHaz('viaje', 'Arrastra los puntos para que el carro avance a **20 m/s** dos segundos, se quede **quieto** dos y se devuelva a **10 m/s**.', { hasta: (r, v) => v.a === 40 && v.b === 40 && v.c === 20, sol: { a: 40, b: 40, c: 20 }, predice: { q: 'En la gráfica de posición hay un tramo horizontal. ¿Qué hace el carro ahí?', ops: ['Va a velocidad constante', 'Está quieto', 'Anda por terreno plano'], bien: 1, porque: 'El tiempo corre y la posición no cambia. La gráfica no dibuja la carretera.' } }, 'Inclinada hacia arriba: avanza. Horizontal: quieto. Hacia abajo: se devuelve.')] });
})();
