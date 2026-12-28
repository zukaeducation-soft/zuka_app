// Laboratorios inmersivos de Ciencias del Preicfes, quinta tanda: Ácidos, Luz, Disoluciones, Imanes y Ciencia en la vida (spec 2026-12-27-icfes-inmersivo).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig, U = INM.util, RAD = Math.PI / 180;

  // ---- 50 mL de ácido fuerte 0.1 mol/L y una bureta con base igual de concentrada: el pH salta cerca de 7.
  const pH = V => { const n = 5 - 0.1 * V, T = 50 + V; return Math.abs(n) < 1e-9 ? 7 : n > 0 ? -Math.log10(n / T) : 14 + Math.log10(-n / T); };   // n en milimoles
  G.titula = {
    titulo: 'Una bureta que gotea base sobre un ácido', v: { V: 0 }, mandos: { V: { n: 'Base agregada', u: 'mL', min: 0, max: 80, paso: 1, c: 'a' } },
    calc: v => ({ p: pH(v.V) }), lee: (v, r) => `$${v.V}$ mL de base, $\\text{pH} = ${N(r.p, 1)}$`,
    dice: (v, r) => (v.V === 50 ? 'Cada H⁺ encontró su OH⁻: solo queda agua con sal.' : v.V === 0 ? 'Solo hay ácido: el jugo de repollo se ve rojo.' : v.V < 45 ? 'La base se va gastando, pero todavía sobra mucho ácido: el pH casi no se mueve.' : v.V < 50 ? 'Queda poquísimo ácido: unas gotas más y el pH salta.' : 'Se pasó: ahora sobra base.'),
    datos: (v, r) => [{ n: 'pH', x: N(r.p, 1), c: 'a' }, { n: v.V > 50 ? 'Sobra base' : 'Sobra ácido', x: `${N(Math.abs(5 - 0.1 * v.V), 1)} mmol`, c: 'c' }, { n: 'Mezcla', x: v.V === 50 ? 'neutra' : v.V < 50 ? 'ácida' : 'básica', c: 'd' }],
    aspecto: 1, camara: { en: [1.6, 3.8, 11], mira: [0, 2.8, 0] },
    monta(T, K) {
      K.mesa(6.4, 4.6); const c = {}; K.torno([[0, 0.02], [1.5, 0.02], [1.45, 0.2], [0.55, 1.75], [0.45, 2], [0.45, 2.45], [0.52, 2.5]], { c: 'b1', opac: 0.2, sombra: false }); c.l = K.torno([[0, 0.08], [1.4, 0.08], [1.36, 0.22], [0.98, 0.8], [0, 0.8]], { c: 'c', opac: 0.75, sombra: false });
      K.varilla([-2.2, 0, -0.4], [-2.2, 6, -0.4], 0.08, { metal: 0.6 }); K.varilla([-2.2, 4.4, -0.4], [0, 4.4, 0], 0.06, { metal: 0.6 }); T.cilindro({ r: 0.21, h: 2.9, c: 'b1', opac: 0.22, en: [0, 4.55, 0], sombra: false }); c.b = T.cilindro({ r: 0.17, h: 1, c: 'a', opac: 0.7 }); T.caja({ t: [0.6, 0.12, 0.14], c: 'oro', en: [0, 3.02, 0] }); T.cono({ r: 0.1, h: 0.4, c: 'b1', rot: [Math.PI, 0, 0], en: [0, 2.8, 0] });
      for (let k = 0; k <= 8; k += 2) T.etiqueta(`${k * 10}`, { en: [0.5, 5.9 - k * 0.33, 0], cls: 'num' }); c.g = K.nube(4, { r: 0.07, c: 'a' }); c.h = K.nube(60, { r: 0.075, c: 'bad' }); c.o = K.nube(40, { r: 0.075, c: 'b' });
      c.tin = [['#ff3b5c', 0], ['#ff6a8a', 3], ['#b05ad8', 6], ['#8a5be0', 7], ['#3aa0e0', 8.5], ['#20c080', 11], ['#a8d820', 13]].map(([h, p]) => [new T.THREE.Color(h), p]); c.x = new T.THREE.Color(); return c;   // jugo de repollo morado
    },
    cuadro(c, v, r, t, dt) {
      const w = performance.now() / 1000, y = U.va(c, 'y', v.V, dt), p = U.va(c, 'p', r.p, dt), h = 2.8 - y * 0.033; c.b.scale.y = Math.max(0.05, h); c.b.position.set(0, 3.12 + h / 2, 0); c.l.scale.y = 1 + y * 0.0035;
      const i = Math.max(0, c.tin.findIndex(([, q]) => q >= p) - 1), [A, a] = c.tin[i], [B, b] = c.tin[Math.min(c.tin.length - 1, i + 1)]; c.x.copy(A).lerp(B, b > a ? Math.min(1, Math.max(0, (p - a) / (b - a))) : 0); c.l.material.color.copy(c.x); c.l.material.emissive.copy(c.x);
      const cae = Math.abs(v.V - y) > 0.3; for (let k = 0; k < 4; k++) { const u = (w * 1.8 + k / 4) % 1; c.g.pon(k, 0, 2.6 - 1.9 * u * u, 0, cae ? 1 : 0); } c.g.lista();
      const nube = (q, n, s) => { for (let k = 0; k < q.n; k++) { const a = az(k, s) * 6.28 + w * 0.3, R = 1.05 * Math.sqrt(az(k, s + 1)); q.pon(k, R * Math.cos(a), 0.18 + 0.5 * zig(az(k, s + 2) + w * 0.06), R * Math.sin(a), k < n ? 1 : 0); } q.lista(); }; nube(c.h, v.V < 50 ? Math.ceil((50 - v.V) * 1.2) : 0, 1); nube(c.o, v.V > 50 ? Math.ceil((v.V - 50) * 1.3) : 0, 5);
    },
    grafs: (v, r) => [{ x: { n: 'Base agregada (mL)', de: 0, a: 80, paso: 10 }, y: { n: 'pH', de: 0, a: 14, paso: 2 }, curvas: [{ p: Array.from({ length: 321 }, (_, k) => [k / 4, pH(k / 4)]), c: 'a' }], marcas: [{ y: 7, t: 'neutro' }], asas: [{ k: 'V', en: [v.V, r.p], c: 'a', de: x => x }] }],
  };

  // ---- Una linterna bajo el agua: pasado cierto ángulo la luz ya no sale.
  const MED = [['agua', 1.33], ['vidrio', 1.5]], lim = n => Math.asin(1 / n) / RAD, sale = (a, n) => { const s = n * Math.sin(a * RAD); return s >= 1 ? null : Math.asin(s) / RAD; };
  G.pecera = {
    titulo: 'Un rayo que sale del agua', v: { a: 20, m: 0 }, mandos: { a: { n: 'Ángulo con la normal', u: '°', min: 0, max: 80, paso: 1, c: 'a' }, m: { n: 'Material de abajo (agua, vidrio)', u: '', min: 0, max: 1, paso: 1, c: 'c' } },
    calc: v => ({ s: sale(v.a, MED[v.m][1]), l: lim(MED[v.m][1]), n: MED[v.m][1] }), lee: (v, r) => (r.s == null ? `$${N(r.n, 2)} \\cdot \\operatorname{sen} ${v.a}° > 1$: no hay salida` : `Entra a $${v.a}°$ y sale a $${N(r.s, 0)}°$`),
    dice: (v, r) => (r.s == null ? `Pasó del ángulo límite: toda la luz rebota y se queda en el ${MED[v.m][0]}.` : v.a === 0 ? 'De frente a la superficie, la luz sale derecho.' : 'Una parte rebota y otra sale al aire, más lejos de la normal.'),
    datos: (v, r) => [{ n: 'Abajo hay', x: MED[v.m][0], c: 'c' }, { n: 'Llega a', x: `${v.a}°`, c: 'a' }, { n: 'Sale a', x: r.s == null ? 'no sale' : `${N(r.s, 0)}°`, c: 'd' }],
    aspecto: 1.35, camara: { en: [0.8, 2.4, 11], mira: [0, -0.2, 0] },
    monta(T, K) {
      const c = {}; T.caja({ t: [8, 3.6, 3], c: 'b', opac: 0.22, en: [0, -1.8, 0], sombra: false, redondo: 0.02 }); c.sup = K.superficie({ t: [8, 3], n: [40, 12], c: 'b1', opac: 0.35, colores: false, sombra: false }); T.piso({ y: -3.65 });
      for (let k = 0; k < 9; k++) K.varilla([0, -2.4 + k * 0.6, 0], [0, -2.1 + k * 0.6, 0], 0.018, { c: 'gris', sombra: false }); T.etiqueta('normal', { en: [0, 3, 0] }); c.l = T.grupo(); T.cilindro({ r: 0.2, h: 0.9, c: 'n', metal: 0.4, en: [0, -0.5, 0], dentro: c.l }); T.cilindro({ r: 0.28, r2: 0.2, h: 0.25, c: 'oro', dentro: c.l });
      const rayo = o => T.cilindro({ r: 0.05, h: 1, c: 'd', brillo: true, opac: o, sombra: false }); c.r = [rayo(1), rayo(1), rayo(1)]; c.h = K.halo('d', 1, [0, 0, 0]); return c;
    },
    cuadro(c, v, r, t, dt) {
      const a = U.va(c, 'a', v.a, dt, 10) * RAD, L = 2.6, pon = (m, dx, dy, n) => { m.scale.y = n; m.position.set(dx * n / 2, dy * n / 2, 0); m.quaternion.setFromUnitVectors(m.position.clone().set(0, 1, 0), m.position.clone().set(dx, dy, 0).normalize()); m.position.set(dx * n / 2, dy * n / 2, 0); };
      pon(c.r[0], -Math.sin(a), -Math.cos(a), L); pon(c.r[1], Math.sin(a), -Math.cos(a), L * 1.05); c.r[1].material.opacity = r.s == null ? 1 : 0.12 + 0.25 * (v.a / r.l) ** 6; c.r[2].visible = r.s != null; if (r.s != null) { const b = r.s * RAD; pon(c.r[2], Math.sin(b), Math.cos(b), 3.4); c.r[2].material.opacity = 1 - 0.6 * (v.a / r.l) ** 8; }
      c.l.position.set(-Math.sin(a) * L, -Math.cos(a) * L, 0); c.l.rotation.z = -a; c.h.position.set(0, 0, 0); c.h.scale.setScalar(0.9 + 0.1 * Math.sin(t * 5)); c.sup.userData.pinta((x, z) => 0.025 * Math.sin(x * 2 + t * 1.6) * Math.cos(z * 2 + t));
    },
    grafs: (v, r) => { const L = Math.min(80, r.l); return [{ x: { n: 'Llega (°)', de: 0, a: 80, paso: 10 }, y: { n: 'Sale (°)', de: 0, a: 95, paso: 30 }, curvas: [{ p: [...INM.curva(a => sale(a, r.n) ?? 90, 0, L - 0.05, 90), [L, 90]], c: 'd' }], marcas: [{ x: r.l, t: 'de aquí en adelante no sale' }], asas: [{ k: 'a', en: [v.a, r.s ?? 90], c: 'a', de: x => x }] }]; },
  };

  // ---- Dos jarras de jugo, una fuerte y otra suave, se vacían en una grande.
  const JF = 60, JS = 10;
  G.jarras = {
    titulo: 'Dos jarras que se mezclan en una', v: { a: 1, b: 1 }, mandos: { a: { n: 'De la fuerte (60 g/L)', u: 'L', min: 0, max: 5, paso: 0.5, c: 'a' }, b: { n: 'De la suave (10 g/L)', u: 'L', min: 0.5, max: 5, paso: 0.5, c: 'c' } },
    calc: v => ({ V: v.a + v.b, g: JF * v.a + JS * v.b, c: (JF * v.a + JS * v.b) / (v.a + v.b) }), lee: (v, r) => `$(${N(JF * v.a)} + ${N(JS * v.b)}) \\div ${N(r.V)} = ${N(r.c)}\\ \\text{g/L}$`,
    dice: (v, r) => (v.a === v.b ? 'A partes iguales, queda justo en la mitad entre 10 y 60.' : v.a > v.b ? 'Hay más de la fuerte: la mezcla se le parece más.' : 'Hay más de la suave: la mezcla queda más cerca de 10.'),
    datos: (v, r) => [{ n: 'Litros', x: `${N(r.V)} L`, c: 'b' }, { n: 'Panela', x: `${N(r.g)} g`, c: 'a' }, { n: 'Concentración', x: `${N(r.c)} g/L`, c: 'd' }],
    aspecto: 1.45, camara: { en: [0.6, 3.6, 10], mira: [0, 1.7, 0] },
    monta(T, K) {
      K.mesa(8.8, 4.4); const fu = K.col('oro').multiplyScalar(0.62), cl = K.col('blanco'), mz = cl.clone(), c = { m: x => mz.copy(cl).lerp(fu, x) }; c.v = [[-3, 0.8, 'fuerte'], [3, 0.8, 'suave'], [0, 1.35, 'mezcla']].map(([x, r, n]) => { const u = U.vaso(T, K, { r, h: 3.2, en: [x, 0, 0], opac: 0.8 }); T.etiqueta(n, { en: [x, 3.6, 0] }); return u; });
      c.p = [-1, 1].map(() => K.nube(60, { r: 0.075, c: 'd3' })); c.q = K.nube(110, { r: 0.075, c: 'd3' }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const a = U.va(c, 'a', v.a, dt), b = U.va(c, 'b', v.b, dt), H = 0.56, h3 = (a + b) * 0.178; c.v[0].nivel(a * H); c.v[1].nivel(b * H); c.v[2].nivel(h3); [60, 10, U.va(c, 'c', r.c, dt)].forEach((g, k) => { const x = c.m((g / 60) ** 0.65); c.v[k].l.material.color.copy(x); c.v[k].l.material.emissive.copy(x); });
      const llena = (q, n, x, R, h, s) => { for (let k = 0; k < q.n; k++) { const w = az(k, s) * 6.28 + t * 0.2, u = R * (0.8 + 0.22 * az(k, s + 1)); q.pon(k, x + u * Math.cos(w), 0.2 + Math.max(0, h - 0.15) * zig(az(k, s + 2) + t * 0.02), u * Math.sin(w), k < n && h > 0.05 ? 1 : 0); } q.lista(); };   // pegadas al vidrio, para que se vean
      llena(c.p[0], a * JF / 5, -3, 0.72, a * H, 1); llena(c.p[1], b * JS / 5, 3, 0.72, b * H, 5); llena(c.q, r.g / 5, 0, 1.24, h3, 9);
    },
    grafs: (v, r) => [{ x: { n: 'De la fuerte (L)', de: 0, a: 5, paso: 1 }, y: { n: 'Mezcla (g/L)', de: 0, a: 70, paso: 10 }, curvas: [{ p: INM.curva(x => (JF * x + JS * v.b) / (x + v.b), 0, 5), c: 'd' }], marcas: [{ y: 60, t: 'la fuerte' }, { y: 10, t: 'la suave' }], asas: [{ k: 'a', en: [v.a, r.c], c: 'd', de: x => x }] }],
  };

  // ---- Un electroimán: vueltas de alambre por corriente. Un clip cada 20 (vueltas por amperio).
  G.electroiman = {
    titulo: 'Un electroimán que levanta clips', v: { I: 1, N: 40 }, mandos: { I: { n: 'Corriente', u: 'A', min: 0, max: 5, paso: 0.5, c: 'd' }, N: { n: 'Vueltas de alambre', u: '', min: 20, max: 100, paso: 20, c: 'a' } },
    calc: v => ({ k: v.N * v.I / 20 }), lee: (v, r) => `$${v.N} \\cdot ${N(v.I)} \\div 20 = ${N(r.k)}$${r.k % 1 ? `: levanta ${Math.floor(r.k)}` : ' clips'}`,
    dice: (v, r) => (v.I === 0 ? 'Sin corriente no hay imán: se caen todos los clips.' : r.k < 5 ? 'Un imán débil: pocas vueltas o poca corriente.' : 'Cada vuelta suma su parte de campo, y todas crecen con la corriente.'),
    datos: (v, r) => [{ n: 'Corriente', x: `${N(v.I)} A`, c: 'd' }, { n: 'Vueltas', x: `${v.N}`, c: 'a' }, { n: 'Clips que levanta', x: `${Math.floor(r.k)}`, c: 'c' }],
    aspecto: 1.2, camara: { en: [2, 3.4, 10.5], mira: [0, 2.3, 0] },
    monta(T, K) {
      K.mesa(7.4, 4.6); const c = { b: [], T, K }; T.cilindro({ r: 0.42, h: 3, c: 'gris', metal: 0.7, en: [0, 3.9, 0] }); T.cilindro({ r: 0.62, h: 0.18, c: 'gris', metal: 0.7, en: [0, 5.4, 0] }); K.varilla([-2.6, 0, -0.8], [-2.6, 5.9, -0.8], 0.09, { metal: 0.6 }); K.varilla([-2.6, 5.9, -0.8], [0, 5.5, 0], 0.07, { metal: 0.6 });
      for (let k = 0; k < 20; k++) c.b.push(T.toro({ r: 0.49, grosor: 0.055, c: 'oro', metal: 0.5, rot: [Math.PI / 2 + 0.06, 0, 0], en: [0, 5.15 - k * 0.128, 0] }));   // cada aro, 5 vueltas
      T.caja({ t: [1.1, 0.8, 0.7], c: 'a', en: [2.6, 0.4, 0] }); K.varilla([2.4, 0.8, 0], [2.4, 1, 0], 0.07, { c: 'bad' }); K.varilla([2.8, 0.8, 0], [2.8, 1, 0], 0.07, { c: 'n' }); T.tubo([[2.4, 1, 0], [2.2, 3.4, 0.2], [1.3, 5.2, 0.1], [0.5, 5.15, 0]], { c: 'bad', r: 0.035 });
      c.cab = T.grupo(); c.li = Array.from({ length: 6 }, (_, k) => { const a = k * 1.047, s = 1.5, q = [[0.25, 5.4, 0], [1.1, 6.1, 0], [1.9, 5, 0], [2, 3.4, 0], [1.4, 2.1, 0], [0.3, 2.3, 0]].map(([x, y]) => [x * s * Math.cos(a) * 0.8, y, x * s * Math.sin(a) * 0.8]); return T.tubo(q, { c: 'b', r: 0.022, brillo: true, opac: 0.7, sombra: false }); });
      c.k = Array.from({ length: 25 }, (_, k) => { const g = T.grupo(); T.tubo([[0, 0.26, 0], [0.1, 0.22, 0], [0.1, -0.2, 0], [0, -0.26, 0], [-0.1, -0.2, 0], [-0.1, 0.12, 0], [-0.03, 0.17, 0], [0.04, 0.12, 0], [0.04, -0.12, 0]], { c: k % 3 ? 'gris' : 'c', r: 0.026, dentro: g, seg: 40, metal: 0.4 }); return { g, y: 0.06 }; }); return c;
    },
    cambia(c, v) { if (c.cable) c.T.quita(c.cable); const y = 5.15 - (v.N / 5 - 1) * 0.128; c.cable = c.T.tubo([[0.5, y, 0], [1.7, y - 0.3, 0.3], [2.75, 2.2, 0.2], [2.8, 1, 0]], { c: 'n', r: 0.035 }); },
    cuadro(c, v, r, t, dt) {
      c.b.forEach((o, k) => { o.visible = k < v.N / 5; o.material.emissiveIntensity = 0.12 + 0.1 * v.I * (0.7 + 0.3 * Math.sin(t * 8 - k)); }); const f = U.va(c, 'f', Math.min(1, r.k / 25), dt); c.li.forEach(o => { o.visible = f > 0.01; o.material.opacity = 0.12 + 0.85 * f; });
      c.k.forEach((q, k) => { const on = k < Math.floor(r.k), a = k % 5 * 1.257 + Math.floor(k / 5) * 0.5, piso = Math.floor(k / 5); const ty = on ? 2.12 - piso * 0.4 : 0.06, R = on ? 0.27 : 0.5 + 1.2 * az(k, 1); q.y += (ty - q.y) * (1 - Math.exp(-dt * (on ? 7 : 9))); q.r = (q.r ?? R) + (R - (q.r ?? R)) * (1 - Math.exp(-dt * 7)); const b = on ? a : az(k, 2) * 6.28; q.a = (q.a ?? b) + (b - (q.a ?? b)) * (1 - Math.exp(-dt * 7)); const aire = Math.min(1, q.y / 1); q.g.position.set(q.r * Math.cos(q.a), q.y, q.r * Math.sin(q.a)); q.g.rotation.set((1 - aire) * Math.PI / 2, on ? a : 0, (1 - aire) * az(k, 3) * 3); });
    },
    grafs: (v, r) => [{ x: { n: 'Corriente (A)', de: 0, a: 5, paso: 1 }, y: { n: 'Clips', de: 0, a: 25, paso: 5 }, curvas: [20, 40, 60, 80, 100].map(n => ({ p: [[0, 0], [5, n / 4]], c: n === v.N ? 'a' : 'b', cls: n === v.N ? undefined : 'fan', n: n === v.N ? `${n} vueltas` : undefined, en: [4.2, n * 0.21 + 0.6] })), asas: [{ k: 'I', en: [v.I, r.k], c: 'a', de: x => x }] }],
  };

  // ---- Un contagio en un pueblo de 100: cuántos enferman a la vez según los vacunados. Cada enfermo contagiaría a 3.
  const brotes = {};
  function brote(q) {   // [susceptibles, enfermos, ya pasaron] por día, de 100
    if (brotes[q]) return brotes[q]; let s = 99 - q, i = 1, z = 0; const L = [[s, i, z]]; for (let d = 0; d < 80; d++) { for (let k = 0; k < 10; k++) { const n = 0.3 * s * i / 100 * 0.1, f = 0.1 * i * 0.1; s -= n; i += n - f; z += f; } L.push([s, i, z]); } for (let k = 0; k < 6000; k++) { const n = 0.03 * s * i / 100; s -= n; i += n - 0.01 * i; } L.fin = 100 - q - s; return brotes[q] = L;
  }
  const dia = t => Math.min(80, t / 7 * 80), en = (L, d) => { const i = Math.min(79, Math.floor(d)), f = d - i; return L[i].map((x, k) => x + (L[i + 1][k] - x) * f); };
  G.pueblo = {
    titulo: 'Un pueblo de 100 personas y un virus', v: { q: 0 }, dura: 7, mandos: { q: { n: 'Vacunados', u: 'de 100', min: 0, max: 90, paso: 5, c: 'c' } },
    calc: v => { const L = brote(v.q); return { L, pico: Math.max(...L.map(x => x[1])), z: L.fin }; }, lee: (v, r) => `Pico: $${N(r.pico, 0)}$ ${N(r.pico, 0) === '1' ? 'enfermo' : 'enfermos'} el mismo día`,
    dice: (v, r) => { const sin = 100 - v.q; return `De ${sin} sin vacuna, al final ${N(r.z, 0) === '1' ? 'enferma' : 'enferman'} ${N(r.z, 0)}.${v.q && r.z < sin * 0.5 ? ' Los demás se salvan sin vacuna: el virus no encuentra a quién pasar.' : ''}`; },
    datos: (v, r, t) => { const x = en(r.L, dia(t)); return [{ n: 'Día', x: `${N(dia(t), 0)}`, c: 'c' }, { n: 'Enfermos hoy', x: `${N(x[1], 0)}`, c: 'a' }, { n: 'Ya enfermaron', x: `${N(x[1] + x[2], 0)}`, c: 'd' }]; },
    aspecto: 1.75, camara: { en: [0, 6.4, 8.6], mira: [0, 0.2, 0.3] },
    monta(T, K) { K.mesa(10, 7); const c = { g: U.gente(T, K, 100, { esc: 1.05 }) }; c.or = Array.from({ length: 100 }, (_, k) => k).sort((a, b) => az(a, 5) - az(b, 5)); c.p = Array.from({ length: 100 }, (_, k) => [-4.4 + (k % 12) * 0.8 + (Math.floor(k / 12) % 2) * 0.3, -2.8 + Math.floor(k / 12) * 0.72]); return c; },
    cuadro(c, v, r, t) {
      const x = en(r.L, dia(t)), ya = x[2], pas = x[1] + x[2], w = performance.now() / 1000; c.or.forEach((k, j) => { const vac = j < v.q, m = j - v.q, col = vac ? 'c' : m < Math.round(ya) ? 'gris' : m < Math.round(pas) ? 'bad' : 'blanco', e = col === 'bad' ? 0.05 * Math.abs(Math.sin(w * 6 + k)) : 0; c.g.pon(k, c.p[k][0], c.p[k][1], e); c.g.color(k, col); }); c.g.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Días', de: 0, a: 80, paso: 20 }, y: { n: 'Enfermos el mismo día', de: 0, a: 35, paso: 5 }, curvas: [{ p: brote(0).map((x, d) => [d, x[1]]), c: 'b', cls: 'fan', n: 'sin vacunas', en: [41, 31], lado: 'start' }, { p: r.L.map((x, d) => [d, x[1]]), c: 'a' }], marcas: [{ y: 10, t: 'camas del hospital' }], punto: (_, q, t) => [dia(t), en(q.L, dia(t))[1], 'a'] }],
  };

  // ---- El calor que la Tierra devuelve: parte se queda en los gases. Unos 3 °C más por cada duplicación del CO₂.
  const temp = C => 14 + 3 * Math.log2(C / 280);
  G.invernadero = {
    titulo: 'El Sol, el suelo y los gases del aire', v: { C: 280 }, mandos: { C: { n: 'CO₂ en el aire', u: 'ppm', min: 280, max: 1120, paso: 70, c: 'a' } },
    calc: v => ({ T: temp(v.C), d: temp(v.C) - 14 }), lee: (v, r) => `De $14$ a $${N(r.T, 1)}\\ °\\text{C}$: $${N(r.d, 1)}$ más`,
    dice: (v, r) => (v.C === 280 ? 'Así era el aire antes de las fábricas: los gases ya abrigaban al planeta.' : 'La luz del Sol entra igual; el calor del suelo sale más difícil y el planeta se calienta.'),
    datos: (v, r) => [{ n: 'CO₂', x: `${v.C} ppm`, c: 'a' }, { n: 'Temperatura media', x: `${N(r.T, 1)} °C`, c: 'd' }, { n: 'Sin estos gases', x: '−18 °C', c: 'b' }],
    aspecto: 1.4, camara: { en: [0.6, 2.8, 10.8], mira: [0, 2.2, 0] },
    monta(T, K) {
      const c = {}; T.caja({ t: [9, 0.4, 3.6], c: 'c3', en: [0, -0.2, 0], rugoso: 1 }); T.caja({ t: [3, 0.42, 3.62], c: 'a', en: [3, -0.2, 0], rugoso: 0.2 }); for (let k = 0; k < 9; k++) { const x = -4 + 5 * az(k, 1), z = -1.4 + 2 * az(k, 2); T.cono({ r: 0.28, h: 0.8, c: 'd', en: [x, 0.5, z] }); K.varilla([x, 0, z], [x, 0.2, z], 0.06, { c: 'n1' }); }
      T.esfera({ r: 0.75, c: 'oro', brillo: true, en: [-4.2, 5.2, -1] }); K.halo('oro', 3, [-4.2, 5.2, -1]); c.g = K.nube(170, { r: 0.075, c: 'gris', sombra: false }); c.s = K.nube(40, { r: 0.08, c: 'oro', brillo: true, sombra: false }); c.c = K.nube(90, { r: 0.085, c: 'bad', brillo: true, sombra: false });
      K.varilla([4, 0.2, 1.2], [4, 3.6, 1.2], 0.12, { c: 'blanco', opac: 0.35, sombra: false }); T.esfera({ r: 0.2, c: 'bad', en: [4, 0.25, 1.2] }); c.t = T.cilindro({ r: 0.075, h: 1, c: 'bad' }); T.etiqueta('luz del Sol', { en: [-3.1, 3.5, 1], c: 'oro' }); T.etiqueta('calor del suelo', { en: [1.6, 1.2, 1.5] }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const C = U.va(c, 'C', v.C, dt), f = 0.3 + 0.45 * Math.log2(C / 280) / 2; for (let k = 0; k < 170; k++) c.g.pon(k, -4.3 + 8.6 * zig(az(k, 1) + t * 0.006), 2.3 + 1.3 * az(k, 2), -1.6 + 3.2 * az(k, 3), k < C * 0.15 ? 1 : 0); c.g.lista();
      for (let k = 0; k < 40; k++) { const u = (az(k, 4) + t * 0.3) % 1, x1 = -3 + 6.4 * az(k, 5); c.s.pon(k, -4 + (x1 + 4) * u, 4.9 * (1 - u), -1 + (1 + 2.4 * (az(k, 6) - 0.5)) * u, 1); } c.s.lista();
      for (let k = 0; k < 90; k++) { const ciclo = t * 0.2 + az(k, 7), u = ciclo % 1, vuelve = az(k, 20 + Math.floor(ciclo) % 7) < f, x = -4 + 8 * az(k, 8), y = vuelve ? 2.8 * zig(u) : 5.6 * u; c.c.pon(k, x + (vuelve ? 0.7 * u : 0), y, -1.3 + 2.6 * az(k, 9), y < 5.3 ? 1 : 0); } c.c.lista();
      const h = 0.5 + (U.va(c, 'T', r.T, dt, 3) - 10) * 0.25; c.t.scale.y = h; c.t.position.set(4, 0.25 + h / 2, 1.2);
    },
    grafs: (v, r) => [{ x: { n: 'CO₂ (ppm)', de: 280, a: 1120, paso: 140 }, y: { n: 'Temperatura (°C)', de: 13, a: 21, paso: 1 }, curvas: [{ p: INM.curva(temp, 280, 1120), c: 'd' }], asas: [{ k: 'C', en: [v.C, r.T], c: 'd', de: x => x }] }],
  };

  // ---- Un remedio y su grupo control: el efecto real es la diferencia entre los dos.
  G.placebo = {
    titulo: 'Cien personas con el remedio y cien con placebo', v: { a: 60, b: 20 }, mandos: { a: { n: 'Mejoran con el remedio', u: 'de 100', min: 0, max: 100, paso: 5, c: 'a' }, b: { n: 'Mejoran con el placebo', u: 'de 100', min: 0, max: 100, paso: 5, c: 'c' } },
    calc: v => ({ d: v.a - v.b }), lee: (v, r) => `$${v.a} - ${v.b} = ${r.d}$ puntos`,
    dice: (v, r) => (r.d === 0 ? 'Mejoran los mismos con el remedio que sin él: no sirve.' : r.d < 0 ? 'Mejoran más los que no lo tomaron: el remedio estorba.' : `De los ${v.a} que mejoraron, ${v.b} habrían mejorado de todos modos.`),
    datos: (v, r) => [{ n: 'Con el remedio', x: `${v.a} de 100`, c: 'a' }, { n: 'Con placebo', x: `${v.b} de 100`, c: 'c' }, { n: 'Efecto real', x: `${N(r.d, 0)} puntos`, c: 'd' }],
    aspecto: 1.75, camara: { en: [0, 6, 9.4], mira: [0, 0.3, 0] },
    monta(T, K) { const c = {}; c.g = [-2.6, 2.6].map((x, i) => { T.caja({ t: [4.9, 0.3, 5.2], c: 'n', en: [x, -0.15, 0], redondo: 0.2, propia: 0.35 }); T.etiqueta(i ? 'placebo' : 'remedio', { en: [x, 1.4, -2.6], c: i ? 'c' : 'a' }); return [U.gente(T, K, 100), x, Array(100).fill(0)]; }); T.piso({ y: -0.3 }); return c; },
    cuadro(c, v, r, t, dt) { c.g.forEach(([g, x, s], i) => { for (let k = 0; k < 100; k++) { const on = Math.floor(k * 37 % 100) < (i ? v.b : v.a); s[k] += ((on ? 1 : 0) - s[k]) * (1 - Math.exp(-dt * 6)); g.pon(k, x - 2.05 + (k % 10) * 0.455, -2.2 + Math.floor(k / 10) * 0.49, 0.12 * s[k] * Math.abs(Math.sin(t * 3 + k))); g.color(k, on ? (i ? 'c' : 'a') : 'gris'); } g.lista(); }); },
    grafs: (v, r) => [{ x: { n: 'Mejoran con el placebo (de 100)', de: 0, a: 100, paso: 20 }, y: { n: 'Efecto real', de: -100, a: 100, paso: 50 }, curvas: [{ p: [[0, v.a], [100, v.a - 100]], c: 'd' }], asas: [{ k: 'b', en: [v.b, r.d], c: 'd', de: x => x }] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-reacciones-3', { 'Más difícil: la curva de una neutralización': [inmHaz('titula', 'Hay 50 mL de ácido con jugo de repollo. Agrega **base**, igual de concentrada, hasta dejarlo **neutro**, con pH 7.', { hasta: r => Math.abs(r.p - 7) < 0.01, sol: { V: 50 }, predice: pre('Hacen falta 50 mL de base y ya van 40. ¿Cómo está el pH?', ['Cerca de 7', 'Todavía muy ácido, cerca de 2', 'Ya es básico'], 1, 'Queda la quinta parte del ácido. Para subir un solo punto de pH tendría que quedar la décima.') }, 'Casi plana, un salto cerca de 7 y casi plana otra vez. Por eso, al final, se agrega gota a gota.')] });
  inmSuma('icf-cn-ondas-2', { 'Más difícil: la luz atrapada': [inmHaz('pecera', 'El rayo sale del agua al aire. Inclínalo grado a grado y busca el **primer ángulo** en que **ya no sale** luz del agua.', { mueve: ['a'], hasta: (r, v) => v.a === 49, sol: { a: 49 }, predice: pre('Bajo el agua inclinas cada vez más el rayo. ¿Siempre sale algo de luz al aire?', ['Sí, el agua es transparente', 'No, pasado cierto ángulo rebota toda', 'Solo sale si es de noche'], 1, 'Al salir, el rayo se acuesta sobre la superficie. Cuando ya no puede acostarse más, rebota.') }, 'La curva llega a 90° y se acaba: ese es el ángulo límite. Así viaja la luz por la fibra óptica.')] });
  inmSuma('icf-cn-gases-2', { 'Más difícil: mezclar dos disoluciones': [inmHaz('jarras', 'Una jarra tiene agua de panela de 60 g/L y otra, de 10 g/L. Mézclalas para tener **5 L** de **30 g/L**.', { hasta: r => r.V === 5 && Math.abs(r.c - 30) < 0.01, sol: { a: 2, b: 3 }, predice: pre('Mezclas 1 L de 60 g/L con 1 L de 10 g/L. ¿Qué concentración queda?', ['70 g/L', '35 g/L', '50 g/L'], 1, 'Se juntan 70 gramos, pero también dos litros: 70 entre 2.') }, 'Gramos con gramos y litros con litros: $120 + 30 = 150$ g en 5 L. La mezcla siempre queda entre las dos.')] });
  inmSuma('icf-cn-electrico-2', { 'El electroimán: un imán con interruptor': [inmHaz('electroiman', 'El cable se calienta con más de **3 A**. Sin pasar de ahí, levanta **12 clips** o más.', { hasta: (r, v) => r.k >= 12 && v.I <= 3, sol: { I: 3, N: 80 }, predice: pre('Duplicas la corriente y también las vueltas. ¿Cuántos clips levanta?', ['El doble', 'El triple', 'Cuatro veces más'], 2, 'El doble por la corriente y otra vez el doble por las vueltas: dos por dos.') }, 'Más vueltas, recta más inclinada: se consigue el mismo imán con menos corriente. Y se apaga con un botón.')] });
  inmSuma('icf-cn-cts-1', { 'Más difícil: la protección de grupo': [inmHaz('pueblo', 'El hospital tiene **10 camas**. **Vacuna** a los que hagan falta para que nunca haya más de 10 enfermos el mismo día.', { hasta: r => r.pico <= 10, sol: { q: 35 }, predice: pre('Se vacuna la mitad del pueblo. ¿Les sirve de algo a los que no se vacunaron?', ['No, solo protege al vacunado', 'Sí, se contagian menos', 'Los perjudica'], 1, 'Cada vacunado es un camino cerrado para el virus: también les llega menos a los demás.') }, 'La curva no solo baja: se aplana. Con menos caminos, el virus se demora y encuentra a menos personas.')] });
  inmSuma('icf-cn-cts-2', { 'Efecto invernadero': [inmHaz('invernadero', 'Antes de las fábricas había 280 ppm de CO₂ y 14 °C de media. Sube el **CO₂** hasta que el planeta quede **3 °C** más caliente.', { hasta: r => Math.abs(r.d - 3) < 0.05, sol: { C: 560 }, predice: pre('¿Cómo sería la Tierra sin nada de gases de invernadero?', ['Igual que hoy', 'Más caliente', 'Helada'], 2, 'El calor del suelo se escaparía entero. La media sería de unos 18 °C bajo cero.') }, 'Cada vez que el CO₂ se duplica, el planeta gana unos 3 °C. El efecto es necesario; el exceso calienta.')] });
  inmSuma('icf-cn-cts-3', { 'Paso a paso: placebo y grupo control': [inmHaz('placebo', 'Un anuncio dice: «mejoran 60 de cada 100». Mueve el **grupo control** hasta que ese remedio **no sirva de nada**.', { mueve: ['b'], hasta: r => r.d === 0, sol: { b: 60 }, predice: pre('Mejoraron 60 de 100 personas que tomaron el remedio. ¿Funciona?', ['Sí, son más de la mitad', 'No, faltaron 40', 'Falta saber cuántos mejoran sin él'], 2, 'Mucha gente se mejora sola. Sin un grupo que no lo tome, no se sabe qué hizo el remedio.') }, 'El mismo 60 puede ser un gran remedio o ninguno: lo decide el grupo control.')] });
})();
