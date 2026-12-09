// Maqueta 3D del mundo «Ondas, Luz y Sonido» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes:
// una cuerda de cuentas por la que pasa una onda (con una cuenta blanca para seguirla y un tablero de cuadros detrás),
// un espejo con su normal, una linterna y una diana, un bloque transparente donde la luz se dobla, y un muro que devuelve
// el eco de un grito. Cada acto va antes de un paso de la explicación y muestra un solo montaje.
TRES.escenas['icf-cn-ondas'] = {
  titulo: 'Cuerda con ondas, espejo, refracción y eco en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 5.5, 10], mira: [0, 1.5, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { A: 1, lam: 4, f: 1, vFija: 0, seguida: false, th: 20, mat: 0, d: 170 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = g => T.caja({ t: [10.4, 0.3, 4], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const rad = g => g * Math.PI / 180;

    // --- cuerda: 9 m de largo (1 m = 1 de escena) a 1.8 de alto; un cuadro de amplitud = 0.4 ---
    const cuerda = c.cuerda = T.grupo();
    mesa(cuerda);
    const Y0 = 1.8, CU = 0.4;
    T.caja({ t: [9.4, 3.2, 0.06], c: 'n1', opac: 0.6, en: [0, Y0, -0.6], dentro: cuerda, sombra: false });
    for (let k = -3; k <= 3; k++) T.caja({ t: [9.2, 0.015, 0.02], c: k ? 'gris' : 'blanco', en: [0, Y0 + k * CU, -0.55], dentro: cuerda, sombra: false });
    for (let x = -4; x <= 4; x++) T.caja({ t: [0.015, 2.6, 0.02], c: 'gris', en: [x, Y0, -0.55], dentro: cuerda, sombra: false });
    [-4, 0, 4].forEach(x => T.etiqueta(`${x + 4} m`, { obj: ancla(cuerda, [x, Y0 - 1.55, -0.5]), cls: 'num' }));
    [-4.6, 4.6].forEach(x => T.caja({ t: [0.2, 3.4, 0.2], c: 'gris', en: [x, 1.7, 0], dentro: cuerda }));
    c.fase = 0;
    const y = x => Y0 + c.A * CU * Math.sin(2 * Math.PI * ((x + 4.5) / c.lam) - c.fase);
    T.particulas(64, { r: 0.07, c: 'b', dentro: cuerda, ini: k => [-4.5 + k * 9 / 63, Y0, 0], mueve: (q, t, k) => { const x = -4.5 + k * 9 / 63; q.set(x, y(x), 0); } });
    c.cuenta = T.esfera({ r: 0.2, c: 'blanco', en: [-1.5, Y0, 0], dentro: cuerda });
    c.guia = T.caja({ t: [0.03, 3, 0.03], c: 'blanco', opac: 0.5, en: [-1.5, Y0, 0.05], dentro: cuerda, sombra: false });
    c.lee = T.etiqueta('', { obj: ancla(cuerda, [0, 4, 0]), cls: 'grande' });

    // --- espejo: el rayo llega con un ángulo desde la normal y sale con otro; una diana espera el rebote ---
    const esp = c.esp = T.grupo();
    mesa(esp);
    T.caja({ t: [6, 0.12, 2], c: 'b1', en: [0, 0.06, 0], dentro: esp, redondo: 0.3, brillo: 'b1' });
    T.etiqueta('espejo', { obj: ancla(esp, [2.6, 0.2, 1.2]) });
    for (let k = 0; k < 9; k++) T.caja({ t: [0.03, 0.22, 0.03], c: 'gris', en: [0, 0.3 + k * 0.38, 0], dentro: esp, sombra: false });
    T.etiqueta('normal', { obj: ancla(esp, [0, 3.85, 0]), cls: 'eje' });
    const D = 3.4, P = th => [D * Math.sin(rad(th)), 0.12 + D * Math.cos(rad(th)), 0];
    c.diana = T.toro({ r: 0.3, grosor: 0.07, c: 'c', en: [P(50)[0], P(50)[1], 0], dentro: esp });
    T.esfera({ r: 0.1, c: 'c', en: [P(50)[0], P(50)[1], 0], dentro: esp });
    c.linterna = T.cilindro({ r: 0.26, r2: 0.18, h: 0.6, c: 'n1', dentro: esp });
    c.eLlega = T.etiqueta('', { obj: ancla(esp, [-0.9, 1.4, 0]), cls: 'num' });
    c.eSale = T.etiqueta('', { obj: ancla(esp, [0.9, 1.4, 0]), cls: 'num' });
    c.rayos = [];

    // --- refracción: aire arriba, un bloque abajo; la luz llega a 50° de la normal ---
    const MAT = [['aire', 1], ['agua', 1.33], ['vidrio', 1.5], ['diamante', 2.42]];
    const ref = c.ref = T.grupo();
    mesa(ref);
    c.bloque = T.caja({ t: [6, 1.8, 2], c: 'b1', opac: 0.05, en: [0, 1.1, 0], dentro: ref, sombra: false, redondo: 0.05 });
    for (let k = 0; k < 10; k++) T.caja({ t: [0.03, 0.2, 0.03], c: 'gris', en: [0, 0.35 + k * 0.4, 1.02], dentro: ref, sombra: false });
    c.eMat = T.etiqueta('', { obj: ancla(ref, [-2.2, 1, 1.1]), cls: 'grande' });
    c.eRef = T.etiqueta('', { obj: ancla(ref, [1.6, 0.6, 1.1]), cls: 'num' });
    T.etiqueta('aire · 50°', { obj: ancla(ref, [-1.6, 3.3, 1.1]), cls: 'num' });
    c.rRef = [];
    c.angRef = () => Math.asin(Math.sin(rad(50)) / MAT[c.mat][1]) * 180 / Math.PI;

    // --- eco: alguien grita frente a un muro; el sonido va y vuelve a 340 m/s (85 m = 1 de escena) ---
    const eco = c.eco = T.grupo();
    mesa(eco);
    T.cilindro({ r: 0.25, h: 1.2, c: 'a', en: [-4.4, 0.6, 0], dentro: eco });
    T.esfera({ r: 0.22, c: 'a1', en: [-4.4, 1.45, 0], dentro: eco, etq: 'tú', etqOff: [0, 0.5, 0] });
    c.muro = T.caja({ t: [0.4, 2.6, 3], c: 'n1', en: [-2, 1.3, 0], dentro: eco, redondo: 0.08 });
    c.pulso = T.esfera({ r: 0.16, c: 'oro', brillo: true, en: [-4.1, 1.45, 0], dentro: eco });
    c.eEco = T.etiqueta('', { obj: ancla(eco, [0, 3.6, 0]), cls: 'grande' });

    function pinta() {
      // cuerda
      const v = c.vFija || c.lam * c.f;
      c.lee.texto(c.vFija ? `$v = ${v}$ m/s · $f = ${c.f}$ Hz · $\\lambda = ${+(v / c.f).toFixed(2)}$ m` : `$\\lambda = ${c.lam}$ m · amplitud ${c.A} ${c.A === 1 ? 'cuadro' : 'cuadros'}`);
      T.ver(c.guia, c.seguida);
      // espejo
      c.rayos.forEach(r => T.quita(r)); c.rayos = [];
      const A = P(-c.th), B = P(c.th), O = [0, 0.13, 0];
      c.rayos.push(T.linea([A, O], { c: 'oro', r: 0.045, dentro: esp }), T.linea([O, B], { c: 'oro', r: 0.045, dentro: esp }));
      c.linterna.position.set(A[0] * 1.08, A[1] * 1.08, 0); c.linterna.rotation.set(0, 0, Math.PI + rad(c.th));
      c.eLlega.texto(`llega ${c.th}°`); c.eSale.texto(`sale ${c.th}°`);
      T.color(c.diana, c.th === 50 ? 'd' : 'c');
      // refracción
      c.rRef.forEach(r => T.quita(r)); c.rRef = [];
      const r = c.angRef(), Y = 2, L = 1.7;
      c.rRef.push(T.linea([[-2.6 * Math.sin(rad(50)), Y + 2.6 * Math.cos(rad(50)), 0], [0, Y, 0]], { c: 'oro', r: 0.045, dentro: ref }));
      c.rRef.push(T.linea([[0, Y, 0], [L * Math.sin(rad(r)), Y - L * Math.cos(rad(r)), 0]], { c: 'oro', r: 0.045, dentro: ref }));
      c.bloque.material.opacity = [0.05, 0.25, 0.4, 0.6][c.mat];
      c.eMat.texto(MAT[c.mat][0]); c.eRef.texto(`adentro ${Math.round(r)}°`);
      // eco
      c.muro.position.x = -4 + c.d / 85;
      c.eEco.texto(`muro a ${c.d} m · ida y vuelta ${2 * c.d} m · eco en ${+(2 * c.d / 340).toFixed(2)} s`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['cuerda', 'esp', 'ref', 'eco'].forEach(n => T.ver(c[n], n === cual));

    // Movimiento: la onda corre (despacio: un cuarto de su rapidez); la cuenta blanca solo sube y baja; el pulso del eco va y vuelve.
    let antes = 0, u = 0;
    T.cada(t => {
      const dt = Math.min(0.05, t - antes || 0); antes = t;
      c.fase += dt * 2 * Math.PI * c.f * 0.25;
      c.cuenta.position.y = y(-1.5);
      const muroX = -4 + c.d / 85 - 0.3, ida = muroX - (-4.1);
      u = (u + dt * 1.6 / Math.max(1, ida)) % 2;
      c.pulso.position.x = -4.1 + ida * (u < 1 ? u : 2 - u);
    });
    pinta();
    return c;
  },
  actos: {
    'icf-cn-ondas-1': {
      3: {
        invita: 'Por esta cuerda pasa una onda. Toca la cuenta blanca para marcar su lugar y mira si avanza con la onda o se queda.',
        pon(T, c) {
          c.muestra('cuerda'); Object.assign(c, { A: 2, lam: 4, f: 1, vFija: 0, seguida: false }); c.pinta();
          T.camara([0, 4, 9], [0, 1.8, 0], 700);
          T.toca(c.cuenta, () => { c.seguida = true; c.pinta(); T.dice('La cuenta sube y baja junto a la raya, pero no avanza.'); });
        },
        meta: { cumple: c => c.seguida, bien: 'La cuenta sube y baja en su sitio mientras las crestas avanzan. Lo que viaja es la perturbación con su energía, no la cuerda.', resuelve(c) { c.seguida = true; c.pinta(); } },
      },
      9: {
        invita: 'Mueve los dos mandos y arma tu onda: déjala con 2 cuadros de amplitud y 3 m de una cresta a la siguiente. Usa el tablero para medir.',
        pon(T, c) {
          c.muestra('cuerda'); Object.assign(c, { A: 1, lam: 6, f: 0.6, vFija: 0, seguida: false }); c.pinta();
          T.camara([0, 3.5, 9], [0, 1.8, 0], 700);
          const pA = T.esfera({ r: 0.18, c: 'blanco', en: [4.9, 2.2, 0.4] });
          T.arrastra(pA, { eje: 'y', de: 1, a: 3, paso: 1, valor: 1, nombre: 'Amplitud', texto: v => `${v} ${v === 1 ? 'cuadro' : 'cuadros'}`, mapa: v => 1.8 + v * 0.4, al: v => { c.A = v; c.pinta(); } });
          const pL = T.esfera({ r: 0.18, c: 'blanco', en: [-4, 0.3, 1.3] });
          T.arrastra(pL, { eje: 'x', de: 1, a: 6, paso: 1, valor: 6, nombre: 'De cresta a cresta', texto: v => `${v} m`, mapa: v => -4 + (v - 1) * 0.8, al: v => { c.lam = v; c.pinta(); } });
        },
        meta: { cumple: c => !c.vFija && c.A === 2 && c.lam === 3, bien: 'La amplitud va del centro a la cresta, 2 cuadros; la longitud de onda, de una cresta a la siguiente, 3 m. Son medidas distintas de la misma onda.', resuelve(c) { c.A = 2; c.lam = 3; c.pinta(); } },
      },
      16: {
        invita: 'En esta cuerda la onda viaja a 6 m/s. Mueve la frecuencia con el mando y mira la longitud de onda: busca la frecuencia con la que cada onda mide 2 m.',
        pon(T, c) {
          c.muestra('cuerda'); Object.assign(c, { A: 2, vFija: 6, f: 1, lam: 6, seguida: false }); c.pinta();
          T.camara([0, 3.5, 9], [0, 1.8, 0], 700);
          const pF = T.esfera({ r: 0.18, c: 'blanco', en: [-4, 0.3, 1.3] });
          T.arrastra(pF, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Frecuencia', texto: v => `${v} Hz`, mapa: v => -4 + (v - 1) * 0.8, al: v => { c.f = v; c.lam = 6 / v; c.pinta(); } });
        },
        meta: { cumple: c => c.vFija === 6 && c.f === 3, bien: '$6 \\div 3 = 2$ m. El medio pone la rapidez y no cambia: si la frecuencia sube, cada onda se acorta.', resuelve(c) { c.f = 3; c.lam = 2; c.pinta(); } },
      },
    },
    'icf-cn-ondas-2': {
      9: {
        invita: 'Una linterna apunta al espejo. Cambia con el mando el ángulo con que llega la luz hasta que el rayo que rebota dé en la diana.',
        pon(T, c) {
          c.muestra('esp'); c.th = 20; c.pinta();
          T.camara([0, 3.5, 9], [0, 1.6, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.5, 0.3, 1.3] });
          T.arrastra(p, { eje: 'x', de: 10, a: 80, paso: 5, valor: 20, nombre: 'Ángulo de llegada', texto: v => `${v}° de la normal`, mapa: v => -3.5 + (v - 10) * 0.04, al: v => { c.th = v; c.pinta(); } });
        },
        meta: { cumple: c => c.th === 50, bien: 'Llega a 50° de la normal y sale a 50°: en la reflexión el ángulo de salida es igual al de llegada, medido desde la normal.', resuelve(c) { c.th = 50; c.pinta(); } },
      },
      14: {
        invita: 'Gritas frente a un muro y el sonido va a 340 m/s. Mueve el muro con el mando y ponlo donde el eco tarde 2 segundos en volver.',
        pon(T, c) {
          c.muestra('eco'); c.d = 170; c.pinta();
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          T.arrastra(c.muro, { eje: 'x', de: 170, a: 680, paso: 85, valor: 170, nombre: 'Distancia al muro', texto: v => `${v} m`, mapa: v => -4 + v / 85, al: v => { c.d = v; c.pinta(); } });
        },
        meta: { cumple: c => c.d === 340, bien: 'El sonido va y vuelve: $2 \\cdot 340 = 680$ m de recorrido en 2 s. El muro está a la mitad del recorrido, a 340 m.', resuelve(c) { c.d = 340; c.pinta(); } },
      },
      18: {
        invita: 'La luz llega del aire a 50° de la normal. Cambia con el mando el material de abajo y busca el que deja el rayo de adentro a menos de 20° de la normal.',
        pon(T, c) {
          c.muestra('ref'); c.mat = 0; c.pinta();
          T.camara([0, 3.5, 9], [0, 1.8, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3, 0.3, 1.4] });
          T.arrastra(p, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Material de abajo', texto: v => ['aire', 'agua', 'vidrio', 'diamante'][v], mapa: v => -3 + v * 1.2, al: v => { c.mat = v; c.pinta(); } });
        },
        meta: { cumple: c => c.mat === 3, bien: 'En el diamante la luz va mucho más despacio y se dobla hasta unos 18° de la normal. Cuanto más la frena el material, más se acerca a la normal.', resuelve(c) { c.mat = 3; c.pinta(); } },
      },
    },
  },
};
