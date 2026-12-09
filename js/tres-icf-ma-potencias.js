// Maqueta 3D del mundo «Potencias, Raíces y Plano» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes
// sobre la misma mesa: tapetes cuadrados de baldosas (cuadrado y raíz), una escalera de potencias de diez donde cada escalón
// multiplica por 10, y un plano cartesiano acostado sobre la mesa con un punto que se arrastra y dos espejos sobre los ejes.
// Cada acto muestra solo uno (c.muestra).
TRES.escenas['icf-ma-potencias'] = {
  titulo: 'Tapetes de baldosas, escalera de potencias de diez y plano cartesiano en 3D: arrastra para girar, toca y mueve',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { tap: 'area', lado: 1, k: 1, e: 0, ea: 0, eb: 0, esc: 'sube', x: 0, y: 0, x0: 0, y0: 0, bx: 0, espejos: 0 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);
    const menos = v => (v < 0 ? '−' + -v : String(v));

    // --- tapetes: uno grande (hasta 9 × 9), uno pequeño de lado 3 y un montón de 49 baldosas sueltas ---
    const tap = c.tap_ = T.grupo();
    const b = 0.34;
    c.grande = Array.from({ length: 81 }, () => T.caja({ t: [b - 0.04, 0.1, b - 0.04], c: 'b', dentro: tap, redondo: 0.2 }));
    c.chico = T.grupo({ en: [-3.7, 0, -1], dentro: tap });
    for (let i = 0; i < 9; i++) T.caja({ t: [b - 0.04, 0.1, b - 0.04], c: 'c', en: [((i % 3) - 1) * b, 0.06, (Math.floor(i / 3) - 1) * b], dentro: c.chico, redondo: 0.2 });
    T.etiqueta('lado 3', { obj: c.chico, off: [0, 0.4, 0.9], cls: 'num' });
    c.monton = Array.from({ length: 49 }, (_, i) => T.caja({ t: [b - 0.04, 0.1, b - 0.04], c: 'gris', en: [2.8 + (i % 5) * 0.36, 0.06 + Math.floor(i / 25) * 0.12, -2.2 + (Math.floor(i / 5) % 5) * 0.36], dentro: tap, redondo: 0.2 }));
    c.etqTap = T.etiqueta('', { obj: ancla(tap, [-0.6, 0.4, 2]), cls: 'grande' });
    c.rt = riel(tap, 2.75);

    // --- escalera de potencias de diez: del 10^-3 al 10^6 ---
    const esc = c.esc_ = T.grupo();
    const E = e => -4.05 + (e + 3) * 0.9, H = e => 0.25 + (e + 3) * 0.28;
    for (let e = -3; e <= 6; e++) {
      const p = T.caja({ t: [0.86, H(e), 1.6], c: e === 0 ? 'a1' : e > 0 ? 'b' : 'a3', en: [E(e), H(e) / 2, -0.6], dentro: esc, redondo: 0.04 });
      if (e % 3 === 0) T.etiqueta(`$10^{${e}}$`, { obj: p, off: [0, H(e) / 2 + 0.05, 1.05], cls: 'num' });
    }
    const ficha = col => T.cilindro({ r: 0.26, h: 0.24, c: col, en: [E(0), H(0) + 0.12, -0.6], dentro: esc });
    c.fE = ficha('d');
    c.etqE = T.etiqueta('', { obj: c.fE, off: [0, 0.7, 0], cls: 'grande' });
    c.re1 = riel(esc, 1.8); c.re2 = riel(esc, 2.6);
    c.E = E; c.H = H;

    // --- plano cartesiano acostado: x a la derecha, y hacia el fondo (0.7 por unidad) ---
    const pla = c.pla = T.grupo();
    const s = 0.7, PX = x => x * s, PZ = y => -y * s;
    c.PX = PX; c.PZ = PZ;
    T.plano({ t: [7.6, 6], c: 'n1', en: [0, 0.01, 0], dentro: pla });
    for (let x = -5; x <= 5; x++) if (x) T.caja({ t: [0.015, 0.01, 5.6], c: 'gris', en: [PX(x), 0.02, 0], dentro: pla, sombra: false, opac: 0.4 });
    for (let y = -4; y <= 4; y++) if (y) T.caja({ t: [7.2, 0.01, 0.015], c: 'gris', en: [0, 0.02, PZ(y)], dentro: pla, sombra: false, opac: 0.4 });
    T.flecha([PX(-5.3), 0.03, 0], [PX(5.5), 0.03, 0], { c: 'blanco', r: 0.03, punta: 0.3, dentro: pla });
    T.flecha([0, 0.03, PZ(-4.2)], [0, 0.03, PZ(4.3)], { c: 'blanco', r: 0.03, punta: 0.3, dentro: pla });
    T.etiqueta('x', { obj: ancla(pla, [PX(5.6), 0.1, 0.3]), cls: 'eje' });
    T.etiqueta('y', { obj: ancla(pla, [0.3, 0.1, PZ(4.4)]), cls: 'eje' });
    [[-4, 0], [4, 0], [0, -3], [0, 3]].forEach(([x, y]) => T.etiqueta(menos(x || y), { obj: ancla(pla, [PX(x) + (x ? 0 : -0.35), 0.05, PZ(y) + (x ? 0.35 : 0)]), cls: 'num' }));
    // la barra de la altura (se arrastra hacia el fondo o hacia acá) y el punto sobre ella (se arrastra de lado)
    c.fila = T.grupo({ dentro: pla });
    c.barra = T.caja({ t: [7.4, 0.06, 0.22], c: 'c', en: [0, 0.06, 0], opac: 0.55, dentro: c.fila, redondo: 0.3 });
    c.P = T.esfera({ r: 0.24, c: 'd', en: [0, 0.3, 0], dentro: c.fila });
    c.etqP = T.etiqueta('', { obj: c.P, off: [0, 0.6, 0], cls: 'grande' });
    c.fantasma = T.esfera({ r: 0.2, c: 'gris', en: [0, 0.25, 0], opac: 0.45, dentro: pla });
    // espejos de pie sobre los ejes
    c.espY = T.caja({ t: [0.06, 0.9, 5.6], c: 'b1', en: [0, 0.45, 0], opac: 0.3, dentro: pla });
    c.espX = T.caja({ t: [7.4, 0.9, 0.06], c: 'b1', en: [0, 0.45, 0], opac: 0.3, dentro: pla });
    T.toca(c.espY, () => { if (c.modoP !== 'espejo') return; c.x = -c.x; c.espejos++; c.pinta(); T.dice('El espejo del eje y cambia el signo de la x.'); });
    T.toca(c.espX, () => { if (c.modoP !== 'espejo') return; c.y = -c.y; c.espejos++; c.pinta(); T.dice('El espejo del eje x cambia el signo de la y.'); });
    // distancia en una misma línea: el punto fijo A y dos tramos (hasta el cero y desde el cero)
    c.A = T.esfera({ r: 0.22, c: 'a', en: [PX(-3), 0.3, PZ(-1)], dentro: pla });
    c.etqA = T.etiqueta('$-3$', { obj: c.A, off: [0, 0.6, 0], cls: 'num' });
    c.trA = T.caja({ t: [1, 0.08, 0.16], c: 'a1', en: [0, 0.12, PZ(-1)], dentro: pla, redondo: 0.3 });
    c.trB = T.caja({ t: [1, 0.08, 0.16], c: 'd', en: [0, 0.12, PZ(-1)], dentro: pla, redondo: 0.3 });
    c.etqDist = T.etiqueta('', { obj: ancla(pla, [0, 1.6, PZ(-1)]), cls: 'grande' });

    function pinta() {
      // tapetes
      const n = c.tap === 'crece' ? 3 * c.k : c.lado, x0 = c.tap === 'crece' ? 0.9 : -1.2;
      c.grande.forEach((o, i) => { const f = Math.floor(i / 9), j = i % 9, hay = f < n && j < n; T.ver(o, hay); if (hay) o.position.set(x0 + (j - (n - 1) / 2) * b, 0.06, -0.9 + (f - (n - 1) / 2) * b); });
      T.ver(c.chico, c.tap === 'crece');
      const usa = Math.min(49, n * n);
      c.monton.forEach((o, i) => T.ver(o, c.tap === 'raiz' && i < 49 - usa));
      if (c.tap === 'area') c.etqTap.texto(`$${n}^2 = ${n} \\cdot ${n} = ${n * n}$`);
      else if (c.tap === 'raiz') c.etqTap.texto(n * n === 49 ? '$7 \\cdot 7 = 49$: no sobra ninguna' : n * n < 49 ? `lado ${n}: ${n * n}, sobran ${49 - n * n}` : `lado ${n}: ${n * n}, faltan ${n * n - 49}`);
      else c.etqTap.texto(`lado × ${c.k}: $${n * n} = ${c.k * c.k} \\cdot 9$`);
      // escalera
      const e = c.esc === 'multiplica' ? c.ea + c.eb : c.e;
      c.fE.position.set(E(e), H(e) + 0.12, -0.6);
      const val = e >= 0 ? '1' + '0'.repeat(e) : '0.' + '0'.repeat(-e - 1) + '1';
      const grupos = e >= 4 ? val.replace(/\B(?=(\d{3})+$)/g, '\\,') : val;
      c.etqE.texto(c.esc === 'multiplica' ? `$10^{${c.ea}} \\cdot 10^{${c.eb}} = 10^{${e}} = ${grupos}$` : `$10^{${e}} = ${grupos}$`);
      // plano
      c.fila.position.z = PZ(c.y); c.P.position.x = PX(c.x);
      c.etqP.texto(`$(${c.x}, ${c.y})$`);
      c.fantasma.position.set(PX(c.x0), 0.25, PZ(c.y0));
      T.ver(c.fantasma, c.modoP === 'mueve');
      T.ver(c.espX, c.modoP === 'espejo'); T.ver(c.espY, c.modoP === 'espejo');
      const dist = c.modoP === 'dist';
      [c.A, c.trA, c.trB].forEach(o => T.ver(o, dist));
      if (dist) {
        const a = -3, xb = c.x, izq = Math.min(0, xb) - a, der = Math.max(0, xb);
        c.trA.scale.x = Math.max(0.01, PX(Math.min(0, xb)) - PX(a)); c.trA.position.x = (PX(a) + PX(Math.min(0, xb))) / 2;
        c.trB.scale.x = Math.max(0.01, PX(der)); c.trB.position.x = PX(der) / 2; T.ver(c.trB, xb > 0);
        c.etqDist.texto(xb > 0 ? `$${izq} + ${der} = ${xb - a}$ pasos` : `$${xb - a}$ pasos`);
      } else c.etqDist.texto('');
    }
    c.pinta = pinta;
    const todos = { tap: 'tap_', esc: 'esc_', pla: 'pla' };
    c.muestra = cual => Object.entries(todos).forEach(([k, g]) => T.ver(c[g], k === cual));
    c.riel = enRiel;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-potencias-1': {
      3: {
        invita: 'Mueve el mando del lado para armar tapetes cuadrados de baldosas y busca el que tiene 25 cuadritos. ¿Cuánto mide su lado?',
        pon(T, c) {
          c.muestra('tap'); c.tap = 'area'; c.lado = 1; c.pinta(); T.camara([0, 8, 6], [-0.6, 0, -0.4], 700);
          T.arrastra(c.rt, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Lado del tapete', texto: v => `lado ${v}`, mapa: v => c.riel(v, 1, 9), al: v => { c.lado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.lado === 5, bien: 'Cinco filas de cinco: 5² = 5 · 5 = 25, no 5 · 2. Elevar al cuadrado es multiplicar el número por sí mismo.', resuelve(c) { c.lado = 5; c.pinta(); } },
      },
      8: {
        invita: 'Un tapete cuadrado debe usar las 49 baldosas sueltas. Mueve el mando del lado, probando, hasta que no sobre ni falte ninguna.',
        pon(T, c) {
          c.muestra('tap'); c.tap = 'raiz'; c.lado = 4; c.pinta(); T.camara([0, 8, 6], [0, 0, -0.4], 700);
          T.arrastra(c.rt, { eje: 'x', de: 1, a: 9, paso: 1, valor: 4, nombre: 'Lado del tapete', texto: v => `lado ${v}`, mapa: v => c.riel(v, 1, 9), al: v => { c.lado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.lado === 7, bien: 'Con lado 7 caben justo las 49: 7 · 7 = 49. Por eso la raíz de 49 es 7; la raíz da el área y pregunta por el lado.', resuelve(c) { c.lado = 7; c.pinta(); } },
      },
      26: {
        invita: 'El tapete pequeño tiene lado 3. Mueve el mando para multiplicar el lado del grande por 2 y luego por 3. ¿Cuántos tapetes pequeños caben en el grande?',
        pon(T, c) {
          c.muestra('tap'); c.tap = 'crece'; c.k = 1; c.pinta(); T.camara([0, 8, 6], [-0.4, 0, -0.6], 700);
          T.arrastra(c.rt, { eje: 'x', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Lado multiplicado por', texto: v => `× ${v}`, mapa: v => c.riel(v, 1, 3), al: v => { c.k = v; c.pinta(); } });
        },
        meta: { cumple: c => c.k === 3, bien: 'Lado por 3 da área por 9: 81 cuadritos son 9 tapetes pequeños. Con lado por 2 eran 4. El área crece por el número al cuadrado.', resuelve(c) { c.k = 3; c.pinta(); } },
      },
    },
    'icf-ma-potencias-2': {
      3: {
        invita: 'Cada escalón multiplica por 10. Arrastra la ficha desde el 1 hacia arriba hasta el escalón que vale un millón, y mira cuántos ceros lleva.',
        pon(T, c) {
          c.muestra('esc'); c.esc = 'sube'; c.e = 0; c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, -0.4], 700);
          T.arrastra(c.fE, { eje: 'x', de: -3, a: 6, paso: 1, valor: 0, nombre: 'Escalón', texto: v => `10 a la ${v}`, mapa: c.E, al: v => { c.e = v; c.pinta(); } });
        },
        meta: { cumple: c => c.e === 6, bien: 'Seis escalones: 10⁶ = 1 000 000, un uno con seis ceros. El exponente cuenta los ceros sin tener que contarlos.', resuelve(c) { c.e = 6; c.pinta(); } },
      },
      7: {
        invita: 'Ahora multiplica 100 por 1 000: lleva un mando hasta 100 y el otro hasta 1 000, y mira a qué escalón sube la ficha del producto.',
        pon(T, c) {
          c.muestra('esc'); c.esc = 'multiplica'; c.ea = 0; c.eb = 0; c.pinta(); T.camara([0, 5.5, 8.5], [0, 1.2, -0.2], 700);
          T.arrastra(c.re1, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Primer factor', texto: v => '1' + '0'.repeat(v), mapa: v => c.riel(v, 0, 3), al: v => { c.ea = v; c.pinta(); } });
          T.arrastra(c.re2, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Segundo factor', texto: v => '1' + '0'.repeat(v), mapa: v => c.riel(v, 0, 3), al: v => { c.eb = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ea + c.eb === 5 && c.ea * c.eb === 6, bien: 'Dos ceros y tres ceros se juntan: 10² · 10³ = 10⁵ = 100 000. Al multiplicar potencias de diez se suman los exponentes.', resuelve(c) { c.ea = 2; c.eb = 3; c.pinta(); } },
      },
      13: {
        invita: 'Bajar un escalón divide entre 10. Arrastra la ficha desde el 1 hacia abajo hasta una milésima y mira hacia dónde corre el punto.',
        pon(T, c) {
          c.muestra('esc'); c.esc = 'sube'; c.e = 0; c.pinta(); T.camara([-1.5, 5, 8.5], [-1.2, 0.8, -0.4], 700);
          T.arrastra(c.fE, { eje: 'x', de: -3, a: 6, paso: 1, valor: 0, nombre: 'Escalón', texto: v => `10 a la ${v}`, mapa: c.E, al: v => { c.e = v; c.pinta(); } });
        },
        meta: { cumple: c => c.e === -3, bien: 'Tres escalones abajo: 10⁻³ = 0.001, el punto corrió tres lugares a la izquierda. Un milímetro es una milésima de metro.', resuelve(c) { c.e = -3; c.pinta(); } },
      },
    },
    'icf-ma-potencias-3': {
      3: {
        invita: 'Lleva el punto a (3, 2): arrastra la barra clara hacia el fondo para escoger la altura y el punto sobre ella para ir de lado.',
        pon(T, c) {
          c.muestra('pla'); c.modoP = 'ubica'; c.x = 0; c.y = 0; c.pinta(); T.camara([0, 8, 6], [0, 0, -0.3], 700);
          T.arrastra(c.P, { eje: 'x', de: -5, a: 5, paso: 1, valor: 0, nombre: 'x del punto', texto: v => `x = ${v}`, mapa: c.PX, al: v => { c.x = v; c.pinta(); } });
          T.arrastra(c.fila, { eje: 'z', de: -4, a: 4, paso: 1, valor: 0, nombre: 'y del punto', texto: v => `y = ${v}`, mapa: c.PZ, al: v => { c.y = v; c.pinta(); } });
        },
        meta: { cumple: c => c.x === 3 && c.y === 2, bien: 'Primero 3 a la derecha y después 2 hacia arriba: (3, 2). El orden importa: (2, 3) es otro lugar.', resuelve(c) { c.x = 3; c.y = 2; c.pinta(); } },
      },
      8: {
        invita: 'La ficha está en (−2, 4). Muévela 5 a la derecha y después 3 hacia abajo, y mira qué le pasa a cada número del par.',
        pon(T, c) {
          c.muestra('pla'); c.modoP = 'mueve'; c.x0 = -2; c.y0 = 4; c.x = -2; c.y = 4; c.pinta(); T.camara([0, 8, 6], [0, 0, -0.3], 700);
          T.arrastra(c.P, { eje: 'x', de: -5, a: 5, paso: 1, valor: -2, nombre: 'x del punto', texto: v => `x = ${v}`, mapa: c.PX, al: v => { c.x = v; c.pinta(); } });
          T.arrastra(c.fila, { eje: 'z', de: -4, a: 4, paso: 1, valor: 4, nombre: 'y del punto', texto: v => `y = ${v}`, mapa: c.PZ, al: v => { c.y = v; c.pinta(); } });
        },
        meta: { cumple: c => c.x === 3 && c.y === 1, bien: 'Llegó a (3, 1): a la x se le sumaron 5 y a la y se le restaron 3. Derecha y arriba suman; izquierda y abajo restan.', resuelve(c) { c.x = 3; c.y = 1; c.pinta(); } },
      },
      12: {
        invita: 'Sobre los ejes hay dos espejos. Toca un espejo para reflejar el punto, y úsalos hasta llevarlo a la parte de abajo a la izquierda. Mira qué signo cambia.',
        pon(T, c) { c.muestra('pla'); c.modoP = 'espejo'; c.x = 3; c.y = 2; c.espejos = 0; c.pinta(); T.camara([2, 8, 6], [0, 0, -0.3], 700); },
        meta: { cumple: c => c.x < 0 && c.y < 0, bien: 'El espejo del eje y cambia el signo de la x y el del eje x, el de la y: (3, 2) terminó en (−3, −2).', resuelve(c) { c.x = -3; c.y = -2; c.espejos = 2; c.pinta(); } },
      },
      20: {
        invita: 'Los dos puntos están a la misma altura, y = −1. Arrastra el punto verde de lado hasta que quede a 7 pasos del punto azul.',
        pon(T, c) {
          c.muestra('pla'); c.modoP = 'dist'; c.x = -1; c.y = -1; c.pinta(); T.camara([0, 7.5, 6.5], [0, 0, 0.3], 700);
          T.arrastra(c.P, { eje: 'x', de: -2, a: 5, paso: 1, valor: -1, nombre: 'x del punto verde', texto: v => `x = ${v}`, mapa: c.PX, al: v => { c.x = v; c.pinta(); } });
        },
        meta: { cumple: c => c.x === 4, bien: 'Del −3 al cero hay 3 pasos y del cero al 4 otros 4: 7. La cuenta es 4 − (−3) = 7; hacer 4 − 3 olvida el tramo al otro lado del cero.', resuelve(c) { c.x = 4; c.pinta(); } },
      },
    },
  },
};
