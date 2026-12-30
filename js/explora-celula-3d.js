// La célula en 3D (spec 2026-12-30-celula-viva). Una sola célula hecha de piezas que cambia según un estado `v` de números:
// se abre (`abre`), pasa de animal a vegetal (`forma`), pone o quita partes, se vuelve bacteria (`bac`) o muestra el viaje de una
// proteína (`min`). CELULA3(host, o) → { pon(v), destruye(), T }, con o = { esc, v, foco, toca(parte), titulo }.
// Usa el escenario TRES (js/tres.js) y las piezas INM (js/explora-inmersa.js). Las reglas y el dibujo en 2D están en
// js/explora-celula.js; aquí solo se dibuja: nada de lo que decide si algo está bien vive en este archivo.
const CELULA3 = (host, o) => {
  const T = TRES.monta(host, { titulo: o.titulo || 'Célula en 3D: arrastra para girarla y toca sus partes', fijo: true, fov: 32,
    camara: { en: [0, 2.4, 12.4], mira: [0, 0, 0] }, orbita: { thMax: Math.PI, phMin: 0.3, phMax: 2.1, min: 2.2, max: 24 } });
  const T3 = T.THREE, K = INM.piezas(T), az = INM.azar, S = Math.sin, C = Math.cos, PI = Math.PI;
  T.renderer.localClippingEnabled = true;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const FUEGO = css('--fire') || 'orange';
  let v = { ...o.v }, vivo = true, asp = 1.2;
  const c = {};   // valores dibujados: se acercan solos a los de `v`
  const va = (k, x, dt, q = 4.5) => (c[k] = c[k] == null ? x : c[k] + (x - c[k]) * (1 - Math.exp(-dt * q)));
  const zonas = new Map();   // pieza que se toca → parte
  const luz = [];            // [material, brillo de base, parte]: la parte enfocada late
  const etqs = {};
  const parte = (obj, k, toca = true) => {
    obj.traverse(x => { if (x.material?.emissive) luz.push([x.material, x.material.emissiveIntensity, k]); });
    if (toca && o.toca) { obj.userData.alza = () => {}; obj.userData.nombre = CEL.PARTES[k]?.[0]; zonas.set(obj, k); T.toca(obj, () => o.toca(k)); }
    return obj;
  };
  const rotulo = (k, txt, obj, off, cls) => { const e = T.etiqueta(txt, { obj, off, cls, c: { mit: FUEGO, nuc: 'a', gol: 'oro', adn: 'oro', clo: 'd', par: 'd', re: 'c' }[k] || 'b' }); e.ver(false); (etqs[k] ||= []).push(e); return e; };

  // ------------------------------------------------------------------------------------------------ corte
  // Dos planos que abren una cuña hacia el frente: lo que queda entre los dos no se dibuja (y no se puede tocar).
  const planos = [new T3.Plane(), new T3.Plane()], planosN = [new T3.Plane(), new T3.Plane()];
  const corta = (ps, ang, centro) => {
    const a = ang / 2; ps[0].normal.set(-C(a), 0, -S(a)); ps[1].normal.set(C(a), 0, -S(a));
    ps.forEach(p => { p.constant = centro ? -p.normal.dot(centro) : 0; });
  };
  const conCorte = (m, ps) => {
    m.material.clippingPlanes = ps; m.material.clipIntersection = true;
    const r0 = m.raycast.bind(m);
    m.raycast = (ray, hits) => { const n = hits.length; r0(ray, hits); for (let i = hits.length - 1; i >= n; i--) if (ps.every(p => p.distanceToPoint(hits[i].point) < 0)) hits.splice(i, 1); };
    return m;
  };

  // Una bolsa que va de huevo (animal) a caja redondeada (vegetal). `k`: tamaño frente a la membrana.
  const NX = 64, NY = 40;
  const forma = (x, y, z, f) => {
    const w = 1 + 0.03 * Math.hypot(x, z) * S(3 * Math.atan2(x, z) + 1) + 0.02 * S(5 * y + 2), q = (Math.abs(x) ** 7 + Math.abs(y) ** 7 + Math.abs(z) ** 7) ** (-1 / 7);
    return [x * (3.1 * w * (1 - f) + 3.3 * q * f), y * (2.55 * w * (1 - f) + 2.5 * q * f), z * (2.75 * w * (1 - f) + 2.5 * q * f)];
  };
  const bolsa = (k, op) => {
    const g = new T3.SphereGeometry(1, NX, NY), P = g.attributes.position, u = P.array.slice(), m = T.pon(new T3.Mesh(g, T.mat(op.c, { propia: 0.22, ...op })), op);
    m.userData.sinEncuadre = true; m.castShadow = false; m.receiveShadow = false;
    m.userData.da = (f, s = 1) => {
      for (let i = 0; i < P.count; i++) { const [x, y, z] = forma(u[i * 3], u[i * 3 + 1], u[i * 3 + 2], f); P.setXYZ(i, x * k * s, y * k * s, z * k * s); }
      P.needsUpdate = true; g.computeVertexNormals();
      const N = g.attributes.normal;   // la costura de la esfera: los dos bordes comparten su normal
      for (let j = 0; j <= NY; j++) { const a = j * (NX + 1), b = a + NX; for (const q of [0, 1, 2]) { const w = (N.array[a * 3 + q] + N.array[b * 3 + q]) / 2; N.array[a * 3 + q] = N.array[b * 3 + q] = w; } }
      g.computeBoundingSphere();
    };
    return m;
  };
  // El canto del corte: una cinta entre la cara de afuera y la de adentro, en cada plano.
  const canto = (k1, k2, col) => {
    const g = new T3.BufferGeometry(), n = 72, pos = new Float32Array((n + 1) * 2 * 2 * 3), ix = [];
    for (let l = 0; l < 2; l++) for (let i = 0; i < n; i++) { const a = l * (n + 1) * 2 + i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setIndex(ix);
    const m = T.pon(new T3.Mesh(g, T.mat(col, { doble: true, propia: 0.45 })), {}); m.castShadow = m.receiveShadow = false; m.userData.sinEncuadre = true;
    m.userData.da = (f, ang, s = 1) => {
      let q = 0;
      for (const l of [-1, 1]) for (let i = 0; i <= n; i++) {
        const fi = i / n * PI, x = S(fi) * S(l * ang / 2), z = S(fi) * C(ang / 2), y = C(fi), p = forma(x, y, z, f);
        for (const k of [k1, k2]) { pos[q++] = p[0] * k * s; pos[q++] = p[1] * k * s; pos[q++] = p[2] * k * s; }
      }
      g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); m.visible = ang > 0.03;
    };
    return m;
  };
  // Cápsula abierta por un lado (mitocondria, bacteria): perfil torneado con una ranura.
  const capsula = (r, L, ini, giro, op) => {
    const pts = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * PI / 2; pts.push(new T3.Vector2(r * S(a), -L - r * C(a))); } for (let i = 0; i <= 14; i++) { const a = i / 14 * PI / 2; pts.push(new T3.Vector2(r * C(a), L + r * S(a))); }
    return T.pon(new T3.Mesh(new T3.LatheGeometry(pts, 40, ini, giro), T.mat(op.c, { doble: true, ...op })), op);
  };

  // ------------------------------------------------------------------------------------------------ piezas
  // Cada parte: una o varias copias con su sitio en la célula animal (a) y en la vegetal (p): [x, y, z, tamaño].
  const piezas = {};
  const copia = (k, a, p, arma, rot) => {
    const g = T.grupo(), dentro = T.grupo({ dentro: g, rot: rot || [0, 0, 0] }); arma(dentro);
    parte(g, k); (piezas[k] ||= []).push({ g, a, p: p || a, i: (piezas[k] || []).length }); return g;
  };
  const cel = {}, bandeja = i => [-2.8 + i * 1.4, -3.3, 1.6];
  if (o.esc !== 'membrana') {
    cel.pared = conCorte(bolsa(1.075, { c: 'd', opac: 0.42, rugoso: 0.7 }), planos); cel.paredC = canto(1.115, 1.05, 'd');
    cel.fuera = conCorte(bolsa(1, { c: 'b', opac: 0.42, rugoso: 0.25 }), planos); cel.canto = canto(1.005, 0.955, 'b1');
    cel.dentro = conCorte(bolsa(0.955, { c: 'b', rugoso: 0.8 }), planos); cel.dentro.material.side = T3.BackSide; cel.dentro.material.opacity = 0.5; cel.dentro.material.transparent = true;
    cel.gel = conCorte(bolsa(0.94, { c: 'a', opac: 0.32, rugoso: 0.9 }), planos); cel.gel.material.side = T3.BackSide;
    [cel.pared, cel.fuera, cel.dentro, cel.gel].forEach((m, i) => { m.material.depthWrite = i === 2; m.renderOrder = [6, 5, 0, 1][i]; });
    parte(cel.pared, 'par'); parte(cel.fuera, 'mem'); parte(cel.canto, 'mem'); parte(cel.gel, 'cit');
    const punto = en => T.grupo({ en });
    cel.eMem = rotulo('mem', 'membrana', punto([-2.55, 1.5, 1]), [0, 0, 0]); cel.eCit = rotulo('cit', 'citoplasma', punto([1.9, -1.55, 1]), [0, 0, 0]); rotulo('par', 'pared', punto([-3, 2.55, 1]), [0, 0, 0]);
    if (o.v.tall) {   // la pared por poner: un trozo en la bandeja
      cel.trozo = T.grupo({ en: bandeja(0) }); for (const [x, y, q, h] of [[0, 0.36, 0.86, 0.17], [0, -0.36, 0.86, 0.17], [-0.36, 0, 0.17, 0.86], [0.36, 0, 0.17, 0.86]]) T.caja({ t: [q, h, 0.4], c: 'd', en: [x, y, 0], dentro: cel.trozo });
      parte(cel.trozo, 'par');
      CEL.BANDEJA.forEach((k, i) => { const e = rotulo(k, CEL.PARTES[k][0], T.grupo({ en: bandeja(i) }), [0, i % 2 ? 0.85 : -0.8, 0], 'num'); e.tray = true; });
    }

    // núcleo: envoltura con poros, abierta, con el ADN y el nucléolo adentro
    copia('nuc', [-1.05, 0.35, -0.2, 1], [-1.95, 0.95, -0.1, 0.8], d => {
      const f = conCorte(T.esfera({ r: 0.95, c: 'a', dentro: d, rugoso: 0.45 }), planosN), i = conCorte(T.esfera({ r: 0.87, c: 'a3', dentro: d }), planosN); i.material.side = T3.BackSide;
      const poros = K.nube(46, { r: 0.05, c: 'a1', dentro: d, sombra: false }); conCorte(poros.g, planosN);
      for (let k = 0; k < 46; k++) { const y = 1 - 2 * (k + 0.5) / 46, r = Math.sqrt(1 - y * y), t = k * 2.39996; poros.pon(k, 0.955 * r * C(t), 0.955 * y, 0.955 * r * S(t)); } poros.lista();
      cel.aroN = [-1, 1].map(l => { const m = T.pon(new T3.Mesh(new T3.RingGeometry(0.86, 0.955, 48, 1, -PI / 2, PI), T.mat('a1', { doble: true, propia: 0.4 })), { dentro: d }); m.userData.l = l; m.castShadow = false; return m; });
      const hilo = s => { const p = []; for (let k = 0; k < 34; k++) { const y = 1 - 2 * az(k, s), r = Math.sqrt(Math.max(0, 1 - y * y)), t = 2 * PI * az(k, s + 3), q = 0.34 + 0.32 * az(k, s + 6); p.push([q * r * C(t), q * y, q * r * S(t)]); } return p; };
      cel.adn = T.grupo({ dentro: d }); T.tubo(hilo(1), { r: 0.026, c: 'oro', seg: 260, tension: 0.5, dentro: cel.adn, sombra: false }); T.tubo(hilo(2), { r: 0.026, c: 'd', seg: 260, tension: 0.5, dentro: cel.adn, sombra: false });
      T.esfera({ r: 0.24, c: 'a1', en: [0.12, -0.1, 0.1], dentro: d });
    });
    rotulo('nuc', 'núcleo', piezas.nuc[0].g, [-0.35, 1.2, 0]); rotulo('adn', 'ADN', piezas.nuc[0].g, [0, -0.62, 0.7]);

    // retículo: láminas curvas que abrazan el núcleo, con ribosomas pegados
    copia('re', [-1.05, 0.35, -0.2, 1], [-1.95, 0.95, -0.1, 0.72], d => {
      const pts = [];
      [1.13, 1.32, 1.51].forEach((r, l) => {
        const a0 = PI * 0.62, da = PI * (0.66 - l * 0.06), t0 = PI * (0.24 + l * 0.03), dt = PI * (0.52 - l * 0.06), g = new T3.SphereGeometry(1, 44, 26, a0, da, t0, dt), P = g.attributes.position;
        for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = r + 0.035 * S(9 * y + l * 2) + 0.03 * S(7 * Math.atan2(z, x)); P.setXYZ(i, x * q, y * q, z * q); if ((i * 7 + l) % 9 === 0) pts.push([x * (q + 0.045), y * (q + 0.045), z * (q + 0.045)]); }
        g.computeVertexNormals(); T.pon(new T3.Mesh(g, T.mat(l % 2 ? 'c1' : 'c', { doble: true, rugoso: 0.5 })), { dentro: d });
      });
      const N = K.nube(pts.length, { r: 0.04, c: 'tinta', dentro: d, sombra: false }); pts.forEach((p, k) => N.pon(k, ...p)); N.lista();
    });
    rotulo('re', 'retículo', piezas.re[0].g, [1.35, 1, 0.5]);

    // Golgi: sacos curvos apilados y vesículas que se desprenden
    copia('gol', [1.25, 0.35, 0.35, 0.82], [-0.75, 1.72, 0.55, 0.5], d => {
      for (let l = 0; l < 5; l++) {
        const R = 0.62 + l * 0.19, a = 1.05 - l * 0.09, p = []; for (let k = 0; k <= 16; k++) { const t = -a + 2 * a * k / 16; p.push([R * C(t) - 0.6, R * S(t), 0]); }
        const m = T.tubo(p, { r: 0.075, c: l % 2 ? 'oro' : 'c1', dentro: d, seg: 40 }); m.material.color.setStyle(T.tinta('oro')); if (l % 2) m.material.color.lerp(new T3.Color('white'), 0.35); m.scale.z = 5.5;
        [p[0], p[16]].forEach(q => { const b = T.esfera({ r: 0.1, c: 'oro', en: q, esc: [1, 1, 4], dentro: d }); b.material.color.copy(m.material.color); });
      }
      [[1, 0.75, 0.3], [1.15, 0.3, -0.25], [1.1, -0.35, 0.35], [0.85, -0.85, 0], [0.55, 1.1, 0]].forEach((q, k) => T.esfera({ r: 0.09 + 0.03 * az(k, 4), c: 'oro', en: q, dentro: d }));
    }, [0, -0.35, 0.12]);
    rotulo('gol', 'aparato de Golgi', piezas.gol[0].g, [0.35, 1.15, 0]);

    // mitocondrias: doble membrana, abierta, con crestas
    [[-1.35, -1.5, 0.75, 1], [1.75, -1.05, 0.85, 1.12], [0.75, 1.75, -0.5, 0.9]].forEach((a, i) => copia('mit', a, [[-2.3, -1.6, 0.7, 0.8], [2.35, -1.75, 0.8, 0.8], [1.15, 1.8, 0.2, 0.72]][i], d => {
      const g = T.grupo({ dentro: d, rot: [0, 0, PI / 2] });
      capsula(0.42, 0.5, PI * 0.42, PI * 1.45, { c: FUEGO, dentro: g, rugoso: 0.4 }); capsula(0.355, 0.5, PI * 0.42, PI * 1.45, { c: FUEGO, dentro: g, rugoso: 0.6, propia: 0.38 });
      for (let k = 0; k < 7; k++) { const e = T.cilindro({ r: 0.31, h: 0.055, c: FUEGO, dentro: g, en: [k % 2 ? 0.05 : -0.05, -0.6 + k * 0.2, -0.02], propia: 0.5 }); e.scale.z = 0.86; e.material.color.lerp(new T3.Color('white'), 0.35); }
    }, [0.25, [0.5, -0.35, 0.2][i], [0.3, -0.25, 0.12][i]]));
    rotulo('mit', 'mitocondria', piezas.mit[1].g, [0.1, -0.72, 0]);

    copia('lis', [0.3, -1.65, 1, 1], null, d => { T.esfera({ r: 0.34, c: 'bad', opac: 0.5, dentro: d }); for (let k = 0; k < 9; k++) T.esfera({ r: 0.05 + 0.03 * az(k, 1), c: 'bad', en: [0, 1, 2].map(q => (az(k, q + 2) - 0.5) * 0.36), dentro: d }); });
    copia('lis', [2.3, 0.65, -0.6, 0.75], null, d => { T.esfera({ r: 0.34, c: 'bad', opac: 0.5, dentro: d }); for (let k = 0; k < 6; k++) T.esfera({ r: 0.06, c: 'bad', en: [0, 1, 2].map(q => (az(k, q + 9) - 0.5) * 0.36), dentro: d }); });
    rotulo('lis', 'lisosoma', piezas.lis[0].g, [0, -0.58, 0]);

    // ribosomas sueltos, en grupos (un toque cerca alcanza)
    [[[0.35, -0.75, 1.55, 1], [-0.75, -0.35, 1.45, 0.9]], [[-2.2, -0.75, 1, 1], [1.95, 1.95, 0.9, 0.8]], [[0.5, 1.45, 1.15, 1], [0.75, -1.95, 0.6, 0.9]]].forEach(([a, p], i) => copia('rib', a, p, d => {
      const N = K.nube(9, { r: 0.075, c: 'tinta', dentro: d, sombra: false }); for (let k = 0; k < 9; k++) N.pon(k, -0.36 + k * 0.09, 0.14 * S(k * 1.1 + i), 0.1 * C(k * 1.7)); N.lista();
      const z = T.esfera({ r: 0.48, c: 'b', dentro: d }); z.material.visible = false; z.castShadow = false;
    }));
    rotulo('rib', 'ribosomas', piezas.rib[0].g, [0, 0.42, 0]);

    // lo propio de la planta
    copia('vac', [0.75, -0.2, -0.45, 1], [0.8, -0.1, -0.35, 1], d => {
      const g = new T3.SphereGeometry(1, 48, 32), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), q = (Math.abs(x) ** 3.4 + Math.abs(y) ** 3.4 + Math.abs(z) ** 3.4) ** (-1 / 3.4); P.setXYZ(i, x * q * 1.6, y * q * 1.5, z * q * 1.35); } g.computeVertexNormals();
      T.pon(new T3.Mesh(g, T.mat('b1', { opac: 0.5, rugoso: 0.08, propia: 0.3 })), { dentro: d });
    });
    piezas.vac[0].g.traverse(x => { if (x.isMesh) { x.renderOrder = 3; x.material.depthWrite = false; } });
    rotulo('vac', 'vacuola', piezas.vac[0].g, [0.2, 0, 1.4]);
    [[2.75, 1.2, 0.6, 1], [2.8, -0.15, 1, 1], [-0.9, -1.95, 0.9, 1], [-2.65, -0.35, 0.9, 0.9]].forEach((p, i) => copia('clo', p, null, d => {
      const m = T.pon(new T3.Mesh(new T3.SphereGeometry(0.46, 40, 24, PI * 0.95, PI * 1.35), T.mat('d', { doble: true, rugoso: 0.45 })), { dentro: d, esc: [1.45, 0.72, 0.85] }); m.castShadow = true;
      for (let k = 0; k < 5; k++) for (let j = 0; j < 4; j++) T.cilindro({ r: 0.095, h: 0.035, c: 'd3', dentro: d, en: [-0.44 + k * 0.22, -0.12 + j * 0.058 + 0.03 * (k % 2), 0.05 + 0.06 * (k % 2)], propia: 0.35, sombra: false });
    }, [0.25, [-0.35, -0.5, 0.15, 0.4][i], [0.2, 1.2, 0, 1.25][i]]));
    rotulo('clo', 'cloroplasto', piezas.clo[1].g, [0, -0.85, 0]);

    cel.motas = K.nube(70, { r: 0.022, c: 'b1', sombra: false, brillo: true });
    corta(planos, 0.02); corta(planosN, 0.02);
  }

  // ------------------------------------------------------------------------------------------------ bacteria
  let B = null;
  if (o.v.bac != null) {
    B = { g: T.grupo() };
    const d = T.grupo({ dentro: B.g, rot: [0, 0, PI / 2] });
    const w = capsula(1.32, 1.35, PI * 0.38, PI * 1.5, { c: 'd', opac: 0.42, dentro: d }), m = capsula(1.2, 1.35, PI * 0.38, PI * 1.5, { c: 'b', opac: 0.75, dentro: d }), i = capsula(1.14, 1.35, PI * 0.38, PI * 1.5, { c: 'a', dentro: d, rugoso: 0.85 });
    [w, m, i].forEach((x, k) => { x.renderOrder = 3 - k; }); parte(w, 'par'); parte(m, 'mem'); parte(i, 'cit');
    const p = []; for (let k = 0; k < 46; k++) { const t = k / 46 * 2 * PI; p.push([1.05 * C(t) + 0.32 * C(7 * t), 0.42 * S(t) + 0.28 * S(9 * t), 0.35 + 0.3 * S(5 * t)]); }
    B.adn = T.tubo(p, { r: 0.045, c: 'oro', cerrado: true, seg: 420, tension: 0.5, dentro: B.g }); parte(B.adn, 'adn');
    const N = K.nube(60, { r: 0.065, c: 'tinta', dentro: B.g, sombra: false }); for (let k = 0; k < 60; k++) { const a = az(k, 1) * 2 * PI, r = 0.35 + 0.65 * az(k, 2); N.pon(k, (az(k, 3) - 0.5) * 3.9, r * C(a), r * S(a) * 0.9); } N.lista(); parte(N.g, 'rib');
    B.fla = T.grupo({ dentro: B.g, en: [2.6, 0, 0] }); const h = []; for (let k = 0; k <= 60; k++) { const q = Math.min(1, k / 10); h.push([k * 0.065, 0.3 * q * C(k * 0.36), 0.3 * q * S(k * 0.36)]); } T.tubo(h, { r: 0.05, c: 'b1', dentro: B.fla, seg: 200 }); parte(B.fla, 'fla');
    for (let k = 0; k < 26; k++) { const a = az(k, 5) * PI * 1.5 + PI * 0.75, x = (az(k, 6) - 0.5) * 3; K.varilla([x, 1.3 * S(a), 1.3 * C(a)], [x + 0.05, 1.65 * S(a), 1.65 * C(a)], 0.014, { c: 'd', dentro: B.g, sombra: false }); }
    const pt = en => T.grupo({ dentro: B.g, en });
    [['mem', 'membrana', [-1.1, 1.1, 0.75]], ['par', 'pared', [1, 1.45, 0.4]], ['adn', 'ADN suelto', [0, -0.15, 1.3]], ['rib', 'ribosomas', [-1.75, -0.7, 1]], ['fla', 'flagelo', [4.4, 0.6, 0]], ['bact', 'bacteria', [0, 0, 0]]].forEach(([k, n, en]) => { const e = rotulo(k, n, pt(en), k === 'bact' ? [0, 0.55, 0] : [0, 0, 0]); e.bac = true; });
  }

  // ------------------------------------------------------------------------------------------------ el viaje de la proteína
  let viaje = null;
  if (o.v.min != null) {
    const n = 44, sitio = (k, e) => {   // e: 0 retículo, 1 Golgi, 2 gránulos junto a la membrana
      const a = az(k, 1), b = az(k, 2), d = az(k, 3);
      if (e < 1) { const t = -0.75 + 1.35 * a, y = -0.75 + 1.5 * b, r = Math.sqrt(Math.max(0.1, 1.5 - y * y)) + 0.12; return [-1.05 + r * C(t), 0.35 + y, -0.2 - r * S(t)]; }
      if (e < 2) { const t = -0.8 + 1.6 * a; return [0.78 + (0.6 + 0.6 * b) * 0.82 * C(t), 0.35 + 0.95 * S(t), 0.75 + 0.35 * (d - 0.5)]; }
      const q = k % 5, y = -0.75 + q * 0.42; return [2.42 - 0.12 * Math.abs(q - 2) + 0.2 * (a - 0.5), y + 0.2 * (b - 0.5), 0.75 + 0.24 * (d - 0.5)];
    };
    viaje = { n, N: K.nube(n, { r: 0.075, c: 'oro', brillo: true, sombra: false }), p: Array.from({ length: n }, (_, k) => new T3.Vector3(...sitio(k, 0))), sitio,
      gra: Array.from({ length: 5 }, (_, q) => { const m = T.esfera({ r: 0.25, c: 'oro', opac: 0.3, en: [2.42 - 0.12 * Math.abs(q - 2), -0.75 + q * 0.42, 0.75] }); return m; }) };
    const e = T.etiqueta('gránulos: listas para salir', { obj: viaje.gra[4], off: [0, 0.55, 0], c: 'oro' }); viaje.e = e;
  }

  // ------------------------------------------------------------------------------------------------ la membrana de cerca
  let mb = null;
  if (o.esc === 'membrana') {
    mb = {}; const nx = 27, nz = 7, N = K.nube(nx * nz * 2, { r: 0.15, c: 'b', sombra: false }), colas = new T3.InstancedMesh(new T3.CylinderGeometry(0.028, 0.028, 0.44, 6), T.mat('oro', { rugoso: 0.6 }), nx * nz * 4), m4 = new T3.Matrix4();
    T.pon(colas, { sombra: false }); mb.pinta = t => {
      let i = 0, j = 0;
      for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
        const x = (a - (nx - 1) / 2) * 0.31, z = (b - 3) * 0.31 - 0.2, hueco = Math.hypot(x - CEL.PUERTA, z + 0.2) < 0.62, y = 0.05 * S(x * 1.3 + t * 0.9) + 0.03 * S(z * 2 + t);
        for (const s of [1, -1]) { N.pon(i++, x, y + s * 0.55, z, hueco ? 0 : 1); for (const q of [-0.06, 0.06]) { m4.makeTranslation(x + q, hueco ? -99 : y + s * 0.26, z); colas.setMatrixAt(j++, m4); } }
      }
      N.lista(); colas.instanceMatrix.needsUpdate = true;
    };
    const puerta = T.pon(new T3.Mesh(new T3.LatheGeometry([[0.3, 0.78], [0.52, 0.86], [0.62, 0.5], [0.55, 0], [0.62, -0.5], [0.52, -0.86], [0.3, -0.78], [0.26, 0], [0.3, 0.78]].map(q => new T3.Vector2(...q)), 40, PI * 0.32, PI * 1.45), T.mat('c', { doble: true, rugoso: 0.4 })), { en: [CEL.PUERTA, 0, -0.2] });
    mb.puerta = T.etiqueta('proteína de la membrana', { obj: puerta, off: [0.1, -1.3, 0], c: 'c' }); T.etiqueta('afuera', { en: [-3.7, 0.98, 0], cls: 'num' }); T.etiqueta('adentro', { en: [-3.7, -0.98, 0], cls: 'num' });
    mb.m = {};
    const mol = (k, n, arma, off) => { const g = T.grupo(); arma(g); mb.m[k] = g; T.etiqueta(n, { obj: g, off: [0, off, 0] }); if (o.toca) { g.userData.alza = () => {}; T.toca(g, () => o.toca(k)); } };
    mol('oxi', 'oxígeno', g => [-0.13, 0.13].forEach(x => T.esfera({ r: 0.19, c: 'bad', en: [x, 0, 0], dentro: g })), 0.45);
    mol('glu', 'glucosa', g => { for (let k = 0; k < 6; k++) T.esfera({ r: 0.115, c: k ? 'oro' : 'bad', en: [0.19 * C(k * PI / 3), 0.19 * S(k * PI / 3), 0], dentro: g }); }, 0.52);
    mol('pro', 'proteína grande', g => { for (let k = 0; k < 16; k++) T.esfera({ r: 0.24 + 0.08 * az(k, 2), c: k % 3 ? 'a' : 'a1', en: [0, 1, 2].map(q => (az(k, q + 5) - 0.5) * 0.85), dentro: g }); }, 0.85);
    for (const k of ['oxi', 'glu', 'pro']) c[k] = o.v[k] || 0;
  }

  // ------------------------------------------------------------------------------------------------ energía y burbujas
  const chispas = o.v.luz != null ? { e: K.nube(24, { r: 0.05, c: FUEGO, brillo: true, sombra: false }), a: K.nube(30, { r: 0.055, c: 'blanco', brillo: true, sombra: false }) } : null;

  // ------------------------------------------------------------------------------------------------ cámara
  const LEJOS = { membrana: [[0.4, 1.7, 11.2], [0, 0.15, 0]], bac: [[0.3, 2.6, 13.4], [0.75, 0, 0]], viaje: [[0.8, 1.9, 8.8], [0.55, 0.15, 0]] };
  // Dónde está una parte, en el mundo.
  const lugar = k => {
    if (v.bac > 0.5) { const q = { adn: [0, 0, 0.6], fla: [3.8, 0, 0], rib: [-1.5, -0.4, 0.8], mem: [-0.6, 0.6, 0.8] }[k]; return q ? [q, k === 'fla' ? 6.5 : 5.5] : null; }
    const q = piezas[{ adn: 'nuc' }[k] || k], i = { mit: 1, clo: 1 }[k] || 0; if (!q?.[i]) return null;
    const f = v.forma || 0, r = q[i].a.map((x, j) => x + (q[i].p[j] - x) * f), des = { re: [0.95, 0, 0.6], adn: [0, 0, 0.3] }[k] || [0, 0, 0];
    return [[0, 1, 2].map(j => r[j] + des[j] * r[3]), { nuc: 5.4, adn: 3.6, re: 5, gol: 4.8, vac: 8, rib: 3.6 }[k] || 3.8];
  };
  function camara(ms) {
    const l = v.foco && lugar(v.foco), kf = Math.max(1, 1.04 / asp); let en, a;
    if (l) { a = l[0]; const d = l[1] * Math.max(1, 1.05 / asp); en = [a[0] + d * 0.16, a[1] + d * 0.26, a[2] + d * 0.95]; }
    else { const [e, m] = LEJOS[o.esc === 'membrana' ? 'membrana' : v.bac > 0.5 && !(v.comp > 0.5) ? 'bac' : v.min != null ? 'viaje' : ''] || [[0.4, 2.7, v.tall ? 15 : v.par > 0.5 ? 13.6 : 12], [0, v.tall ? -0.85 : 0, 0]]; a = m; en = e.map((x, i) => m[i] + (x - m[i]) * kf); }
    T.camara(en, a, ms);
  }
  const mide = (w, h) => { if (w > 9 && h > 9) asp = w / h; camara(0); };   // sin tamaño todavía, se queda el de siempre
  T.alMedir = mide; T.tapado = w => [{ x: w - 57, y: 28, w: 98, h: 40 }];   // el selector 3D | 2D

  mide(host.clientWidth, host.clientHeight);

  // ------------------------------------------------------------------------------------------------ cada cuadro
  const rec = { f: -1, a: -1, s: -1 }, p0 = new T3.Vector3(), nucEn = new T3.Vector3(), VER = { mem: 1, cit: 1 };
  let antes = null;
  T.cada(t => {
    if (!vivo) return;
    const dt = antes == null ? 0.016 : Math.min(0.05, t - antes); antes = t;
    if (cel.fuera) {
      const f = va('forma', v.forma || 0, dt, 3), ab = va('abre', v.abre ?? 1, dt, 2.6) * PI * 0.93, agua = va('agua', v.agua ?? 100, dt, 3) / 100, bac = va('bac', v.bac || 0, dt, 4), comp = va('comp', v.comp || 0, dt, 2.4);
      const enc = 1 - 0.13 * (1 - agua) * f, hay = bac < 0.5 || comp > 0.02, tam = bac > 0.5 ? Math.max(0.001, comp) : 1;
      T.mundo.updateMatrixWorld();
      if (Math.abs(f - rec.f) > 1e-3 || Math.abs(ab - rec.a) > 1e-3 || Math.abs(enc - rec.s) > 1e-3 || rec.t !== tam) {
        Object.assign(rec, { f, a: ab, s: enc, t: tam }); corta(planos, ab);
        cel.fuera.userData.da(f, enc * tam); cel.dentro.userData.da(f, enc * tam); cel.gel.userData.da(f, enc * tam); cel.canto.userData.da(f, ab, enc * tam);
        cel.pared.userData.da(f, (1 + 0.02 * (agua - 0.7) * f) * tam); cel.paredC.userData.da(f, ab, tam);
      }
      const par = va('par', v.par || 0, dt, 3); if (cel.trozo) cel.trozo.visible = par < 0.4;
      cel.pared.material.opacity = 0.42 * par; [cel.pared, cel.paredC].forEach(m => { m.visible = hay && par > 0.03 && (m === cel.pared || ab > 0.03); m.scale.setScalar(v.tall && par < 0.98 ? par : 1); });
      [cel.fuera, cel.dentro, cel.gel].forEach(m => { m.visible = hay; }); cel.canto.visible = hay && ab > 0.03;
      let tr = 0;
      for (const k in piezas) {
        const q = va(k, v[k] ?? VER[k] ?? 0, dt, v.tall ? 3.6 : 5), enBandeja = v.tall && CEL.BANDEJA.includes(k);
        for (const z of piezas[k]) {
          let s = q, a = z.a.map((x, j) => x + (z.p[j] - x) * f);
          if (enBandeja && z.i === 0) { const b = bandeja(CEL.BANDEJA.indexOf(k)); a = [0, 1, 2].map(j => b[j] + (a[j] - b[j]) * q).concat(0.62 + (a[3] - 0.62) * q); s = 1; }
          const lat = k === v.sel || k === v.foco ? 1 + 0.03 * S(t * 4) : 1, e = Math.max(0.0001, s * a[3] * lat * tam * (k === 'vac' ? 0.6 + 0.4 * agua : 1));
          z.g.visible = hay && s > 0.02; z.g.scale.setScalar(e);
          z.g.position.set(a[0] * tam + 0.03 * S(t * 0.7 + z.i * 2 + tr), a[1] * tam + 0.04 * S(t * 0.9 + z.i + tr * 1.7), a[2] * tam); tr += 0.8;
        }
      }
      nucEn.copy(piezas.nuc[0].g.position); corta(planosN, Math.min(ab, PI * 0.9), nucEn);
      cel.aroN.forEach(m => { m.visible = ab > 0.03; m.rotation.y = m.userData.l * Math.min(ab, PI * 0.9) / 2 - PI / 2; });
      const M = cel.motas; for (let k = 0; k < M.n; k++) { const x = (az(k, 1) - 0.5) * 4.6, y = (az(k, 2) - 0.5) * 3.4, z = (az(k, 3) - 0.3) * 1.9; M.pon(k, x + 0.12 * S(t * 0.6 + k), y + 0.12 * S(t * 0.5 + k * 2), z, hay && bac < 0.5 ? 1 : 0); } M.lista();
      if (B) {
        const s = bac * (1 - comp) + 0.115 * bac * comp; B.g.visible = bac > 0.02; B.g.scale.setScalar(Math.max(0.001, s)); B.g.position.set(3.75 * comp, -1.9 * comp + 0.06 * S(t), 1.8 * comp); B.fla.rotation.x = t * 5;
      }
      if (viaje) {
        const [ret, gol] = CEL.reparto(va('min', v.min, dt, 6)), P = viaje.p;
        for (let k = 0; k < viaje.n; k++) { const u = (k + 0.5) / viaje.n * 100, e = u < ret ? 0 : u < ret + gol ? 1 : 2, q = viaje.sitio(k, e); P[k].lerp(p0.set(...q), 1 - Math.exp(-dt * (2 + 1.5 * az(k, 8)))); viaje.N.pon(k, P[k].x + 0.02 * S(t * 3 + k), P[k].y + 0.02 * S(t * 2.6 + k * 2), P[k].z); }
        viaje.N.lista(); const g = 100 - ret - gol; viaje.gra.forEach((m, q) => { m.scale.setScalar(0.35 + 0.65 * Math.min(1, g / 45)); }); viaje.e.ver(g > 25);
      }
      if (chispas) {
        const L = va('luz', v.luz, dt, 4) / 100, m = piezas.mit, h = piezas.clo;
        for (let k = 0; k < 24; k++) { const q = m[k % m.length].g.position, u = (t * 0.45 + az(k, 1)) % 1, a = az(k, 2) * 2 * PI; chispas.e.pon(k, q.x + u * 0.8 * C(a), q.y + 0.25 + u * 0.7 * S(a), q.z + 0.45 + 0.3 * u, 1 - u); } chispas.e.lista();
        for (let k = 0; k < 30; k++) { const q = h[k % h.length].g.position, u = (t * 0.35 + az(k, 3)) % 1, a = az(k, 4) * 2 * PI; chispas.a.pon(k, q.x + u * 0.9 * C(a), q.y + 0.2 + u * 0.8, q.z + 0.4, k / 30 < L ? 1 - u : 0); } chispas.a.lista();
        h.forEach(z => z.g.traverse(x => { if (x.material?.emissive && x.isMesh) x.material.emissiveIntensity = 0.05 + 0.4 * L; }));
        T.scene.environmentIntensity = 0.12 + 0.43 * L;
      }
    }
    if (mb) {
      mb.pinta(t);
      const pasa = c.glu > 0.7; if (pasa !== mb.pasa) { mb.pasa = pasa; mb.puerta.texto(pasa ? 'proteína: una puerta' : 'proteína de la membrana'); }
      for (const k in mb.m) { const meta = v[k] || 0; c[k] = meta > c[k] ? Math.min(meta, c[k] + dt / 2.6) : meta; const [x, y] = CEL.ruta(k, c[k]); mb.m[k].position.set(x, y + 0.05 * S(t * 1.4 + x), 0.25); mb.m[k].rotation.set(0.2 * S(t), t * 0.5, 0); }
    }
    const on = v.sel || v.foco; for (const [m, b, k] of luz) if (!(chispas && k === 'clo')) m.emissiveIntensity = b + (on === k || (on === 'adn' && k === 'nuc' && !B) ? 0.3 + 0.18 * S(t * 4) : 0);
  });

  function rotulos() {
    const l = new Set(String(v.l || '').split(' ').concat(v.sel || [])), hayB = v.bac > 0.5;
    for (const k in etqs) for (const e of etqs[k]) e.ver(v.tall ? (e.tray ? !(v[k] > 0.5) : v[k] > 0.5 || l.has(k)) : hayB && !(v.comp > 0.5) ? !!e.bac && l.has(k) : l.has(k) && (k === 'bact') === !!e.bac);
  }
  const api3 = {
    T, get v() { return v; },
    pon(n) {
      const f = `${v.foco}|${v.bac > 0.5}|${v.comp > 0.5}|${v.par > 0.5}`; v = { ...v, ...n }; T.despierta?.(); rotulos();
      if (mb) for (const k in mb.m) if (n[k] === 0) c[k] = 0;   // «tócala otra vez»: vuelve a empezar
      if (f !== `${v.foco}|${v.bac > 0.5}|${v.comp > 0.5}|${v.par > 0.5}`) camara(1300);
    },
    // Dónde quedó cada parte en la pantalla, para el robot.
    donde(k) { const q = (piezas[k] || [])[{ mit: 1, clo: 1 }[k] || 0]?.g || mb?.m[k]; if (!q) return null; q.getWorldPosition(p0); p0.project(T.camera); return [(p0.x + 1) / 2, (1 - p0.y) / 2]; },
    destruye() { vivo = false; T.destruye(); },
  };
  rotulos();
  return api3;
};
