// Maqueta 3D del mundo «Indagación Científica» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la
// mesa: dos rampas con carritos para comparar (cambiar una sola cosa), un resorte con pesas y su regla (los papeles de las
// variables), tres matas con y sin abono (el grupo de control), una gráfica de barras para seguir la tendencia, una pelota
// que rebota y anota cada ensayo (repetir) y un día de sol con helados y piscina (ir juntos no es causar).
TRES.escenas['icf-cn-indaga'] = {
  titulo: 'Rampas, resorte, matas, datos y ensayos en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { altB: 3, cargaB: 2, pesas: 1, control: false, toques: 0, pred: 20, ensayos: 0, sol: 20 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = g => T.caja({ t: [10.4, 0.3, 5], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- rampas A y B: altura en «tablas» (0.6 de alto cada una) y carga en bloques sobre el carrito ---
    const ramp = c.ramp = T.grupo();
    mesa(ramp);
    const rampa = (z, col) => {
      const g = T.grupo({ en: [0.5, 0, z], dentro: ramp });
      T.caja({ t: [4, 0.12, 1.1], c: 'n1', en: [-2, 0.06, 0], dentro: g, redondo: 0.3 });
      const carro = T.grupo({ en: [-3.4, 0.12, 0], dentro: g });
      T.caja({ t: [0.7, 0.3, 0.5], c: col, en: [0, 0.3, 0], dentro: carro, redondo: 0.25 });
      [[-0.22, -0.27], [0.22, -0.27], [-0.22, 0.27], [0.22, 0.27]].forEach(([x, zz]) => T.cilindro({ r: 0.11, h: 0.07, c: 'n', en: [x, 0.11, zz], rot: [Math.PI / 2, 0, 0], dentro: carro }));
      const carga = [0, 1, 2].map(k => T.caja({ t: [0.26, 0.18, 0.4], c: 'gris', en: [-0.15 + (k % 2) * 0.3, 0.55 + Math.floor(k / 2) * 0.2, 0], dentro: carro, redondo: 0.2 }));
      const pilar = T.caja({ t: [0.3, 1, 0.3], c: 'gris', dentro: ramp });
      // regla de piso: hasta dónde rueda se mide igual en las dos
      T.caja({ t: [4.2, 0.02, 0.08], c: 'blanco', en: [2.8, 0.02, z + 0.7], dentro: ramp, sombra: false });
      return { g, carga, pilar, z };
    };
    c.rA = rampa(-1.3, 'a'); c.rB = rampa(1.3, 'c');
    T.etiqueta('A', { obj: ancla(ramp, [-4.6, 0.3, -1.3]), cls: 'grande' });
    T.etiqueta('B', { obj: ancla(ramp, [-4.6, 0.3, 1.3]), cls: 'grande' });
    c.eRamp = T.etiqueta('', { obj: ancla(ramp, [0, 3.8, 0]), cls: 'grande' });
    const ponRampa = (r, alt, carga) => {
      const H = alt * 0.6, th = Math.asin(H / 4);
      r.g.rotation.z = -th;
      r.pilar.scale.y = H; r.pilar.position.set(0.5 - 4 * Math.cos(th) + 0.2, H / 2, r.z);
      r.carga.forEach((b, k) => T.ver(b, k < carga));
    };

    // --- resorte con pesas de 1 kg; cada pesa lo estira 3 cm (1 cm = 0.15 de escena) ---
    const res = c.res = T.grupo();
    mesa(res);
    T.caja({ t: [0.2, 4.6, 0.2], c: 'gris', en: [-1.6, 2.3, 0], dentro: res });
    T.caja({ t: [1.8, 0.16, 0.24], c: 'gris', en: [-0.8, 4.5, 0], dentro: res });
    c.resorte = T.grupo({ en: [0, 4.45, 0], dentro: res });
    const hel = []; for (let k = 0; k <= 140; k++) { const u = k / 140; hel.push([0.22 * Math.cos(u * 16 * Math.PI), -u, 0.22 * Math.sin(u * 16 * Math.PI)]); }
    T.tubo(hel, { r: 0.03, c: 'blanco', dentro: c.resorte, seg: 280 });
    c.colgadas = [0, 1, 2, 3, 4].map(() => T.cilindro({ r: 0.32, h: 0.22, c: 'n1', dentro: res }));
    // regla junto al resorte: el 0 está donde termina el resorte sin pesas
    const Y0 = 4.45 - 1.2;
    T.caja({ t: [0.3, 2.6, 0.06], c: 'a1', en: [0.9, Y0 - 1.2, 0], dentro: res });
    for (let cm = 0; cm <= 15; cm++) T.caja({ t: [cm % 5 ? 0.12 : 0.24, 0.015, 0.02], c: 'n', en: [0.8, Y0 - cm * 0.15, 0.04], dentro: res, sombra: false });
    [0, 5, 10, 15].forEach(cm => T.etiqueta(`${cm} cm`, { obj: ancla(res, [1.45, Y0 - cm * 0.15, 0]), cls: 'num' }));
    c.marca = T.caja({ t: [0.5, 0.03, 0.04], c: 'd', en: [0.65, Y0, 0.08], dentro: res, sombra: false });
    T.etiqueta('independiente: las pesas, tú las cambias', { obj: ancla(res, [-3.2, 3.6, 0]), cls: 'num' });
    T.etiqueta('dependiente: lo que se estira, se mide', { obj: ancla(res, [-3.2, 3.0, 0]), cls: 'num' });
    T.etiqueta('controlada: el mismo resorte', { obj: ancla(res, [-3.2, 2.4, 0]), cls: 'num' });
    c.eRes = T.etiqueta('', { obj: ancla(res, [3.2, 2.2, 0]), cls: 'grande' });

    // --- matas: dos con abono y una sin abono, en el mismo suelo, con la misma agua y la misma luz ---
    const mat = c.mat = T.grupo();
    mesa(mat);
    c.matas = [[-3, 1, 1.5], [0, 0, 1.1], [3, 1, 1.55]].map(([x, abono, alto], k) => {
      const g = T.grupo({ en: [x, 0, 0], dentro: mat });
      T.cilindro({ r: 0.55, r2: 0.42, h: 0.8, c: 'n1', en: [0, 0.4, 0], dentro: g });
      T.cilindro({ r: 0.05, h: alto, c: 'c', en: [0, 0.8 + alto / 2, 0], dentro: g });
      [0, 1, 2].forEach(j => T.esfera({ r: 0.22, c: 'd', esc: [1.3, 0.5, 0.8], en: [(j % 2 ? 0.2 : -0.2), 0.9 + alto * (0.4 + j * 0.25), 0], rot: [0, j, 0], dentro: g }));
      if (abono) T.caja({ t: [0.35, 0.45, 0.2], c: 'b', en: [0.7, 0.23, 0.2], dentro: g, redondo: 0.3 });
      T.etiqueta(abono ? 'con abono' : 'sin abono', { obj: g, off: [0, -0.35, 0.8], cls: 'num' });
      g.userData.k = k;
      return g;
    });
    c.eMat = T.etiqueta('', { obj: ancla(mat, [0, 3.8, 0]), cls: 'grande' });

    // --- gráfica de barras: temperatura de un vaso al sol cada 10 minutos (1 °C = 0.1 de alto) ---
    const bar = c.bar = T.grupo();
    mesa(bar);
    const O = T.grupo({ en: [-4, 0.3, 0], dentro: bar });
    T.ejes({ x: [0, 8], y: [0, 3.6], dentro: O, numeros: false, marcas: false });
    for (let g = 10; g <= 35; g += 5) T.caja({ t: [7.6, 0.012, 0.02], c: 'gris', en: [0, 0.3 + g * 0.1, -0.35], dentro: bar, sombra: false });
    [10, 20, 30].forEach(g => T.etiqueta(`${g} °C`, { obj: ancla(bar, [-4.6, 0.3 + g * 0.1, 0]), cls: 'num' }));
    [[20, 0], [24, 10], [28, 20]].forEach(([g, m], k) => { const b = T.caja({ t: [1.1, 1, 0.6], c: 'a', dentro: bar, redondo: 0.1 }); b.scale.y = g * 0.1; b.position.set(-3 + k * 1.9, 0.3 + g * 0.05, 0); T.etiqueta(`${m} min`, { obj: ancla(bar, [-3 + k * 1.9, 0, 0.7]), cls: 'num' }); });
    c.bPred = T.caja({ t: [1.1, 1, 0.6], c: 'c', dentro: bar, redondo: 0.1 });
    T.etiqueta('30 min', { obj: ancla(bar, [2.7, 0, 0.7]), cls: 'num' });
    c.eBar = T.etiqueta('', { obj: ancla(bar, [0, 4.4, 0]), cls: 'grande' });

    // --- ensayos: una pelota que rebota; cada rebote se anota como una barrita ---
    const ens = c.ens = T.grupo();
    mesa(ens);
    const DATOS = [44, 61, 43, 45, 44];
    c.pelota = T.esfera({ r: 0.3, c: 'b', en: [-3, 3.5, 0], dentro: ens });
    T.caja({ t: [0.08, 4, 0.5], c: 'a1', en: [-3.7, 2, 0], dentro: ens, etq: 'regla', etqOff: [0, 2.3, 0] });
    c.boton = T.cilindro({ r: 0.35, h: 0.2, c: 'd', en: [-1.5, 0.12, 1.6], dentro: ens, etq: 'repetir el ensayo', etqOff: [0, 0.5, 0] });
    c.notas = DATOS.map((v, k) => { const b = T.caja({ t: [0.6, 1, 0.5], c: v > 50 ? 'b' : 'a', dentro: ens, redondo: 0.12 }); b.scale.y = v * 0.04; b.position.set(0.4 + k * 0.9, v * 0.02, -0.5); return b; });
    c.eNotas = DATOS.map((v, k) => T.etiqueta(`${v} cm`, { obj: c.notas[k], off: [0, 0, 0.45], cls: 'num' }));
    c.eEns = T.etiqueta('', { obj: ancla(ens, [2.2, 3.4, 0]), cls: 'grande' });

    // --- un día de sol: suben los helados vendidos y la gente en la piscina ---
    const dia = c.dia = T.grupo();
    mesa(dia);
    c.astro = T.esfera({ r: 0.5, c: 'oro', brillo: true, en: [-3.6, 2, -1], dentro: dia });
    c.bHel = T.caja({ t: [1.2, 1, 0.8], c: 'b', dentro: dia, redondo: 0.1 });
    c.bPis = T.caja({ t: [1.2, 1, 0.8], c: 'c', dentro: dia, redondo: 0.1 });
    T.etiqueta('helados vendidos', { obj: ancla(dia, [0, 0, 1]), cls: 'num' });
    T.etiqueta('gente en la piscina', { obj: ancla(dia, [2.6, 0, 1]), cls: 'num' });
    c.eDia = T.etiqueta('', { obj: ancla(dia, [0.8, 4.2, 0]), cls: 'grande' });

    function pinta() {
      // rampas
      ponRampa(c.rA, 2, 1); ponRampa(c.rB, c.altB, c.cargaB);
      const dAlt = c.altB !== 2, dCar = c.cargaB !== 1;
      c.eRamp.texto(dAlt && dCar ? 'cambian dos cosas: no sabrías cuál fue' : dAlt ? 'solo cambia la altura' : dCar ? 'solo cambia la carga' : 'son iguales: no hay nada que comparar');
      // resorte
      const est = 3 * c.pesas, L = 1.2 + est * 0.15;
      c.resorte.scale.y = L;
      c.colgadas.forEach((p, k) => { T.ver(p, k < c.pesas); p.position.set(0, 4.45 - L - 0.13 - k * 0.24, 0); });
      c.marca.position.y = Y0 - est * 0.15;
      c.eRes.texto(`${c.pesas} ${c.pesas === 1 ? 'pesa' : 'pesas'} → ${est} cm`);
      // matas
      c.eMat.texto(c.control ? 'la mata sin abono: el control' : '¿con cuál comparas?');
      // barras
      c.bPred.scale.y = Math.max(0.01, c.pred * 0.1); c.bPred.position.set(2.7, 0.3 + c.pred * 0.05, 0);
      c.eBar.texto(`a los 30 min: ${c.pred} °C`);
      // ensayos
      c.notas.forEach((b, k) => T.ver(b, k < c.ensayos));
      const vistos = DATOS.slice(0, c.ensayos);
      c.eEns.texto(c.ensayos ? `ensayos: ${vistos.join(', ')}` : 'aún sin ensayos');
      // sol
      const k = (c.sol - 20) / 15;
      c.astro.position.y = 1.4 + k * 2.4;
      const hel = 20 + k * 60, pis = 10 + k * 50;
      c.bHel.scale.y = hel * 0.035; c.bHel.position.set(0, hel * 0.0175, 0);
      c.bPis.scale.y = pis * 0.035; c.bPis.position.set(2.6, pis * 0.0175, 0);
      c.eDia.texto(`${c.sol} °C · ${Math.round(hel)} helados · ${Math.round(pis)} bañistas`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['ramp', 'res', 'mat', 'bar', 'ens', 'dia'].forEach(n => T.ver(c[n], n === cual));
    c.ensaya = () => {
      if (c.ensayos >= DATOS.length) { T.dice('Ya hiciste los cinco ensayos.'); return; }
      const v = DATOS[c.ensayos]; c.ensayos++; c.pinta();
      c.pelota.position.y = 0.3;
      T.anima(c.pelota, { en: [-3, 0.3 + v * 0.06, 0] }, 500).then(() => T.anima(c.pelota, { en: [-3, 0.3, 0] }, 500));
      T.dice(`Rebotó ${v} cm.`);
    };
    pinta();
    return c;
  },
  actos: {
    'icf-cn-indaga-1': {
      7: {
        invita: 'Quieres saber si la altura de la rampa cambia cuánto rueda el carrito. Las rampas A y B difieren en dos cosas: mueve los mandos de B hasta que solo cambie la altura.',
        pon(T, c) {
          c.muestra('ramp'); Object.assign(c, { altB: 3, cargaB: 2 }); c.pinta();
          T.camara([1, 6, 8.5], [-1, 0.8, 0], 700);
          const pa = T.esfera({ r: 0.18, c: 'blanco', en: [-4.4, 0.3, 2.2] });
          T.arrastra(pa, { eje: 'x', de: 1, a: 4, paso: 1, valor: 3, nombre: 'Altura de B', texto: v => `${v} tablas`, mapa: v => -4.4 + (v - 1) * 0.6, al: v => { c.altB = v; c.pinta(); } });
          const pc = T.esfera({ r: 0.18, c: 'blanco', en: [0.6, 0.3, 2.2] });
          T.arrastra(pc, { eje: 'x', de: 1, a: 3, paso: 1, valor: 2, nombre: 'Carga de B', texto: v => `${v} ${v === 1 ? 'bloque' : 'bloques'}`, mapa: v => 0.6 + (v - 1) * 0.6, al: v => { c.cargaB = v; c.pinta(); } });
        },
        meta: { cumple: c => c.altB !== 2 && c.cargaB === 1, bien: 'Ahora la única diferencia es la altura. Si B rueda más lejos, sabrás que fue por la altura: se cambia una sola cosa y lo demás queda igual.', resuelve(c) { c.cargaB = 1; c.pinta(); } },
      },
      9: {
        invita: 'Cuelga pesas de 1 kg en el resorte con el mando y mira la regla. Busca cuántas pesas lo estiran 15 cm.',
        pon(T, c) {
          c.muestra('res'); c.pesas = 1; c.pinta();
          T.camara([0, 3.5, 8.5], [0, 2.4, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [2.4, 0.3, 1.4] });
          T.arrastra(p, { eje: 'x', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Pesas', texto: v => String(v), mapa: v => 2.4 + (v - 1) * 0.5, al: v => { c.pesas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pesas === 5, bien: 'Cinco pesas, 15 cm. Las pesas son la variable independiente, el estiramiento la dependiente que se mide, y el resorte, igual en cada prueba, la controlada.', resuelve(c) { c.pesas = 5; c.pinta(); } },
      },
      19: {
        invita: 'Tres matas iguales, en el mismo suelo y con la misma agua: dos llevan abono y una no. Toca la mata que te deja saber si el abono hizo algo.',
        pon(T, c) {
          c.muestra('mat'); Object.assign(c, { control: false, toques: 0 }); c.pinta();
          T.camara([0, 5, 8.5], [0, 1.2, 0], 700);
          c.matas.forEach(m => T.toca(m, () => {
            c.toques++;
            if (m.userData.k === 1) { c.control = true; c.pinta(); T.dice('Con esa comparas.'); }
            else T.dice('Esa lleva abono: es una de las que pones a prueba.');
          }));
        },
        meta: { cumple: c => c.control, bien: 'La mata sin abono es el grupo de control: es igual a las otras menos en lo que se prueba. Si las abonadas crecen más que ella, el abono hizo algo.', resuelve(c) { c.control = true; c.pinta(); } },
      },
    },
    'icf-cn-indaga-2': {
      7: {
        invita: 'Un vaso al sol marcó 20, 24 y 28 °C a los 0, 10 y 20 minutos. Sube la barra de los 30 minutos hasta donde la lleva la tendencia.',
        pon(T, c) {
          c.muestra('bar'); c.pred = 20; c.pinta();
          T.camara([0, 3, 10], [0, 2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [2.7, 2.5, 0.5] });
          T.arrastra(p, { eje: 'y', de: 20, a: 36, paso: 1, valor: 20, nombre: 'A los 30 minutos', texto: v => `${v} °C`, mapa: v => 0.3 + v * 0.1 + 0.15, al: v => { c.pred = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pred === 32, bien: 'Sube 4 °C cada 10 minutos: $28 + 4 = 32$ °C. La tendencia es hacia dónde van todos los datos, no un dato suelto.', resuelve(c) { c.pred = 32; c.pinta(); } },
      },
      19: {
        invita: 'Una pelota se suelta siempre desde la misma altura. Toca el botón verde para repetir el ensayo varias veces y mira los rebotes anotados.',
        pon(T, c) {
          c.muestra('ens'); c.ensayos = 0; c.pinta();
          T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
          T.toca(c.boton, () => c.ensaya());
        },
        meta: { cumple: c => c.ensayos >= 3, bien: 'Con varios ensayos salta a la vista que 61 cm no se parece a los demás: algo falló en esa medida. Una sola medida no muestra su error; repetir, sí.', resuelve(c) { c.ensayos = 3; c.pinta(); } },
      },
      23: {
        invita: 'Mueve el sol con el mando, del día fresco al más caluroso, y mira las dos barras: helados vendidos y gente en la piscina.',
        pon(T, c) {
          c.muestra('dia'); c.sol = 20; c.pinta();
          T.camara([0, 4.5, 9], [0.6, 1.8, 0], 700);
          T.arrastra(c.astro, { eje: 'y', de: 20, a: 35, paso: 5, valor: 20, nombre: 'Temperatura del día', texto: v => `${v} °C`, mapa: v => 1.4 + (v - 20) / 15 * 2.4, al: v => { c.sol = v; c.pinta(); } });
        },
        meta: { cumple: c => c.sol === 35, bien: 'Las dos barras suben juntas, pero los helados no llevan gente a la piscina: las dos dependen del calor, una tercera variable. Ir juntos no es causar.', resuelve(c) { c.sol = 35; c.pinta(); } },
      },
    },
  },
};
