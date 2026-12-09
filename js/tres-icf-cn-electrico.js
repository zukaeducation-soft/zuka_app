// Maqueta 3D del mundo «Electricidad» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Dos montajes sobre la mesa:
// un circuito (pila, cables, bombillo, resistencia con su perilla, interruptor, electrones que corren) y dos cargas para la
// ley de Coulomb. Cada acto va antes de un paso de la explicación y muestra solo uno de los dos.
TRES.escenas['icf-cn-electrico'] = {
  titulo: 'Circuito y cargas en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { V: 10, R: 2, largo: 1, cerrado: true, toques: 0, signo: [-1, -1], cambios: 0, d: 1 };
    c.I = () => (c.cerrado ? c.V / (c.R * c.largo) : 0);

    // --- circuito ---
    const circ = c.circ = T.grupo();
    T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: circ, redondo: 0.06, rugoso: 0.9 });
    const esq = [[-4, 0.25, -2], [4, 0.25, -2], [4, 0.25, 2], [-4, 0.25, 2]];
    T.linea([...esq, esq[0]], { r: 0.07, c: 'oro', dentro: circ });
    const pila = T.cilindro({ r: 0.42, h: 1.7, c: 'a', en: [-4, 0.62, 0], rot: [Math.PI / 2, 0, 0], dentro: circ });
    T.cilindro({ r: 0.2, h: 0.2, c: 'gris', en: [-4, 0.62, -0.95], rot: [Math.PI / 2, 0, 0], dentro: circ });
    T.etiqueta('pila', { obj: pila, off: [-0.9, 0.5, 0] });
    c.etqV = T.etiqueta('10 V', { obj: pila, off: [0, 0.75, 0], cls: 'num' });
    const vidrio = c.vidrio = T.esfera({ r: 0.62, c: 'oro', en: [0, 1.25, -2], opac: 0.88, propia: 0.1, dentro: circ });
    T.cilindro({ r: 0.3, h: 0.5, c: 'gris', en: [0, 0.45, -2], dentro: circ });
    T.etiqueta('bombillo', { obj: vidrio, off: [0, 1, 0] });
    const res = c.res = T.caja({ t: [0.7, 0.55, 1.6], c: 'b', en: [4, 0.45, 0], dentro: circ, redondo: 0.3 });
    [-0.45, 0, 0.45].forEach((z, k) => T.caja({ t: [0.74, 0.58, 0.12], c: ['n', 'oro', 'c'][k], en: [0, 0, z], dentro: res, sombra: false }));
    T.etiqueta('resistencia', { obj: res, off: [1.1, 0.5, 0] });
    c.perilla = T.esfera({ r: 0.22, c: 'blanco', en: [4, 0.95, -0.6], dentro: circ });
    // interruptor: una palanca que se abre y se cierra al tocarla
    T.caja({ t: [1.2, 0.18, 0.5], c: 'gris', en: [0, 0.3, 2], dentro: circ });
    const palanca = c.palanca = T.caja({ t: [1.3, 0.12, 0.22], c: 'c', en: [0, 0.48, 2], dentro: circ, redondo: 0.4 });
    T.etiqueta('interruptor', { obj: palanca, off: [0, 0.55, 0.6] });
    T.toca(palanca, () => {
      c.cerrado = !c.cerrado; c.toques++;
      T.anima(palanca, { rot: [0, 0, c.cerrado ? 0 : -0.7] }, 260);
      T.dice(c.cerrado ? 'Cerrado: el camino da la vuelta y los electrones corren.' : 'Abierto: el camino se corta y todo se detiene.');
      pinta();
    });
    c.lectura = T.etiqueta('', { en: [0, 3.3, -2], cls: 'grande' });
    // electrones: puntos que recorren el cable; van más rápido con más corriente
    const per = [[-4, -2], [4, -2], [4, 2], [-4, 2]], lados = [8, 4, 8, 4], P = 24;
    const enCable = u => { let d = (((u % 1) + 1) % 1) * P; for (let i = 0; i < 4; i++) { if (d <= lados[i]) { const a = per[i], b = per[(i + 1) % 4]; return [a[0] + (b[0] - a[0]) * d / lados[i], a[1] + (b[1] - a[1]) * d / lados[i]]; } d -= lados[i]; } return per[0]; };
    let fase = 0, antes = 0;
    T.particulas(30, { r: 0.1, c: 'b', brillo: true, dentro: circ, mueve: (q, t, k) => { const [x, z] = enCable(fase + k / 30); q.set(x, 0.42, z); } });
    T.cada(t => { const dt = Math.min(0.05, t - antes || 0); antes = t; fase -= c.I() * dt * 0.012; });

    // --- cargas (Coulomb) ---
    const carg = c.carg = T.grupo();
    T.caja({ t: [10.4, 0.3, 4], c: 'n', en: [0, -0.15, 0], dentro: carg, redondo: 0.06, rugoso: 0.9 });
    for (let x = -4; x <= 4; x += 1.6) T.caja({ t: [0.04, 0.02, 3.4], c: 'gris', en: [x, 0.02, 0], dentro: carg, sombra: false });
    c.q = [-1, 1].map((s, k) => T.esfera({ r: 0.55, c: 'a', en: [k ? -2.4 + 1.6 : -2.4, 0.8, 0], dentro: carg }));
    c.qEtq = c.q.map(q => T.etiqueta('−', { obj: q, off: [0, 0, 0], cls: 'signo' }));
    c.q.forEach((q, k) => T.toca(q, () => { c.signo[k] *= -1; c.cambios++; pinta(); T.dice(c.signo[0] === c.signo[1] ? 'Signos iguales: se repelen.' : 'Signos distintos: se atraen.'); }));
    c.fuerza = T.etiqueta('', { en: [0, 2.3, 0], cls: 'grande' });
    c.flechas = [];

    function pinta() {
      const I = c.I();
      c.vidrio.material.emissive.setStyle(T.tinta('oro'));
      c.vidrio.material.emissiveIntensity = Math.min(1.6, I / 3.5);
      c.etqV.texto(`${c.V} V`);
      c.lectura.texto(c.cerrado ? `$I = ${+(I).toFixed(2)}$ A` : 'apagado');
      c.perilla.position.z = -0.6 + (c.R - 1) * 0.24;
      // cargas
      c.q.forEach((q, k) => { T.color(q, c.signo[k] > 0 ? 'c' : 'a'); c.qEtq[k].texto(c.signo[k] > 0 ? '+' : '−'); });
      c.q[1].position.x = c.q[0].position.x + c.d * 1.6;
      const F = 720 / (c.d * c.d), igual = c.signo[0] === c.signo[1];
      c.fuerza.texto(`$F = ${+F.toFixed(1)}$ · ${igual ? 'se repelen' : 'se atraen'}`);
      c.flechas.forEach(f => T.quita(f)); c.flechas = [];
      const L = Math.min(2.4, 0.5 + F / 400), x0 = c.q[0].position.x, x1 = c.q[1].position.x;
      const dir = igual ? -1 : 1;
      c.flechas.push(T.flecha([x0 - (dir < 0 ? 0.6 : -0.6), 0.8, 0], [x0 - (dir < 0 ? 0.6 + L : -0.6 - L), 0.8, 0], { c: 'oro', r: 0.06, dentro: carg }));
      c.flechas.push(T.flecha([x1 + (dir < 0 ? 0.6 : -0.6), 0.8, 0], [x1 + (dir < 0 ? 0.6 + L : -0.6 - L), 0.8, 0], { c: 'oro', r: 0.06, dentro: carg }));
    }
    c.pinta = pinta;
    c.muestra = cual => { T.ver(circ, cual === 'circ'); T.ver(carg, cual === 'carg'); [c.etqV, c.lectura].forEach(e => e.ver(cual === 'circ')); [...c.qEtq, c.fuerza].forEach(e => e.ver(cual === 'carg')); };
    pinta();
    return c;
  },
  actos: {
    'icf-cn-electrico-1': {
      0: {
        invita: 'Antes de empezar, juega con este circuito. Toca el interruptor de abajo para abrirlo y otra vez para cerrarlo. Mira qué hacen los electrones.',
        pon(T, c) { c.muestra('circ'); c.cerrado = true; c.V = 10; c.R = 2; c.largo = 1; c.toques = 0; c.pinta(); T.camara([0, 7.5, 9], [0, 0.4, 0], 700); },
        meta: { cumple: c => c.toques >= 2 && c.cerrado, bien: 'Eso es. Con el camino cerrado los electrones corren y el bombillo prende; abierto, todo se detiene.', resuelve(c) { c.toques = 2; c.cerrado = true; c.pinta(); } },
      },
      7: {
        invita: 'Ahora la pila empuja con 10 voltios. Arrastra la perilla de la resistencia hasta que pasen exactamente 5 amperios.',
        pon(T, c) {
          c.muestra('circ'); c.cerrado = true; c.V = 10; c.largo = 1; c.R = 5; c.pinta();
          T.camara([5.5, 6, 6.5], [2.5, 0.5, 0], 800);
          T.arrastra(c.perilla, { eje: 'z', de: 1, a: 6, paso: 1, valor: 5, nombre: 'Resistencia', texto: v => `${v} Ω`, mapa: v => -0.6 + (v - 1) * 0.24, al: v => { c.R = v; c.pinta(); } });
        },
        meta: { cumple: c => c.R === 2, bien: 'Diez entre dos, cinco amperios. La corriente es el empuje repartido entre lo que estorba.', resuelve(c) { c.R = 2; c.pinta(); } },
      },
      13: {
        invita: 'Este cable se puede alargar. Mueve el mando del largo hasta el doble y mira qué le pasa a la corriente.',
        pon(T, c) {
          c.muestra('circ'); c.cerrado = true; c.V = 12; c.R = 2; c.largo = 1; c.pinta();
          T.camara([0, 8.5, 8], [0, 0.3, 0], 800);
          const marca = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.3, 2.6] });
          T.arrastra(marca, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Largo del cable', texto: v => `×${v}`, mapa: v => -2 + (v - 1) * 1.3, al: v => { c.largo = v; c.pinta(); } });
        },
        meta: { cumple: c => c.largo === 2, bien: 'Con el doble de largo, el doble de resistencia: pasa la mitad de la corriente, 3 amperios.', resuelve(c) { c.largo = 2; c.pinta(); } },
      },
    },
    'icf-cn-electrico-2': {
      0: {
        invita: 'Estas dos esferas tienen carga. Toca cada una para cambiarle el signo y mira cuándo se atraen y cuándo se repelen.',
        pon(T, c) { c.muestra('carg'); c.signo = [-1, -1]; c.cambios = 0; c.d = 2; c.pinta(); T.camara([0, 5.5, 8.5], [0, 0.6, 0], 700); },
        meta: { cumple: c => c.cambios >= 2, bien: 'Lo viste tú: cargas iguales se repelen y distintas se atraen.', resuelve(c) { c.cambios = 2; } },
      },
      11: {
        invita: 'A un cuadro de distancia la fuerza es 720. Arrastra la esfera de la derecha hasta el doble de distancia y lee la fuerza.',
        pon(T, c) {
          c.muestra('carg'); c.signo = [-1, 1]; c.d = 1; c.pinta(); T.camara([0, 6, 8], [0, 0.6, 0], 700);
          T.arrastra(c.q[1], { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Distancia', texto: v => `${v} cuadros`, mapa: v => c.q[0].position.x + v * 1.6, al: v => { c.d = v; c.pinta(); } });
        },
        meta: { cumple: c => c.d === 2, bien: 'Al doble de distancia no queda la mitad: queda la cuarta parte. 720 entre 4, 180.', resuelve(c) { c.d = 2; c.pinta(); } },
      },
    },
  },
};
