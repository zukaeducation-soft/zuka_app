// Maqueta 3D del mundo «Medir en Ciencias» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la
// mesa: una regla de 10 cm con barras que se estiran, una escalera de unidades (km, m, cm, mm), un laboratorio con balanza de
// dos platos, probeta y dinamómetro, una gráfica de pie (punto, barras o dos líneas) y tres relaciones (monedas que suben
// con los kilos, trabajadores que reparten una obra y un patio de baldosas). Cada acto muestra un solo montaje.
TRES.escenas['icf-cn-medir'] = {
  titulo: 'Regla, balanza, probeta, gráficas y relaciones en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { ref: 4.7, ini: 0, azul: 1, esc: 1, pesas: [0, 0, 0, 0], dentro: false, luna: 0,
      graf: 'punto', min: 0, barra: 20, m: 1, rel: 'directa', kilos: 2, obreros: 2, lado: 2 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = (g, fondo = 4.4) => T.caja({ t: [10.4, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const barra = (g, col, z, y = 0.3) => T.caja({ t: [1, 0.22, 0.4], c: col, en: [0, y, z], dentro: g, redondo: 0.25 });
    const estira = (b, de, L) => { b.scale.x = Math.max(0.01, L); b.position.x = de + L / 2; };

    // --- regla: 10 cm a lo largo (1 cm = 0.9 de escena) con rayas de milímetro ---
    const regla = c.regla = T.grupo();
    mesa(regla);
    const RX = cm => -4.5 + cm * 0.9;
    T.caja({ t: [9.6, 0.08, 0.9], c: 'a1', en: [0, 0.04, 0], dentro: regla, redondo: 0.2 });
    for (let mm = 0; mm <= 100; mm++) {
      const cm = mm / 10, largo = mm % 10 === 0 ? 0.42 : mm % 5 === 0 ? 0.28 : 0.16;
      T.caja({ t: [0.018, 0.02, largo], c: 'n', en: [RX(cm), 0.09, -0.45 + largo / 2], dentro: regla, sombra: false });
    }
    [0, 2, 4, 6, 8, 10].forEach(cm => T.etiqueta(String(cm), { obj: ancla(regla, [RX(cm), 0.1, 0.2]), cls: 'num' }));
    T.etiqueta('cm', { obj: ancla(regla, [4.9, 0.1, 0.2]), cls: 'eje' });
    c.bRef = barra(regla, 'c', -1.0);
    c.lapiz = T.grupo({ dentro: regla });
    T.cilindro({ r: 0.14, h: 1, c: 'd', rot: [0, 0, Math.PI / 2], dentro: c.lapiz });
    c.punta = T.cono({ r: 0.14, h: 0.3, c: 'n1', rot: [0, 0, -Math.PI / 2], dentro: c.lapiz });
    c.bAzul = barra(regla, 'a', 1.0);
    c.eRef = T.etiqueta('', { obj: ancla(regla, [-3, 0.5, -1.7]), cls: 'num' });
    c.eAzul = T.etiqueta('', { obj: ancla(regla, [-3, 0.5, 1.7]), cls: 'grande' });

    // --- escalera de unidades: una cinta de 2.5 m que no cambia y cuatro escalones ---
    const UN = [['km', 0.0025], ['m', 2.5], ['cm', 250], ['mm', 2500]];
    const esc = c.escalera = T.grupo();
    mesa(esc);
    c.escalones = UN.map(([u], k) => {
      const e = T.caja({ t: [1.6, 2.6 - k * 0.6, 1.6], c: 'n1', en: [-3.6 + k * 1.7, (2.6 - k * 0.6) / 2, -0.4], dentro: esc, redondo: 0.06 });
      T.etiqueta(u, { obj: e, off: [0, (2.6 - k * 0.6) / 2 + 0.3, 0.6], cls: 'grande' });
      return e;
    });
    T.caja({ t: [7, 0.06, 0.3], c: 'd', en: [-0.6, 0.04, 1.5], dentro: esc, sombra: false, etq: 'la cinta: siempre la misma', etqOff: [0, 0.35, 0.3] });
    c.eEsc = T.etiqueta('', { obj: ancla(esc, [0, 3.8, 0]), cls: 'grande' });

    // --- laboratorio: balanza de dos platos, probeta y dinamómetro ---
    const lab = c.lab = T.grupo();
    mesa(lab);
    T.cilindro({ r: 0.35, h: 0.12, c: 'gris', en: [-3, 0.06, 0], dentro: lab });
    T.caja({ t: [0.14, 2.4, 0.14], c: 'gris', en: [-3, 1.2, 0], dentro: lab });
    c.brazo = T.caja({ t: [2.6, 0.1, 0.16], c: 'gris', en: [-3, 2.45, 0], dentro: lab });
    const plato = () => { const g = T.grupo({ dentro: lab }); T.caja({ t: [0.03, 0.9, 0.03], c: 'gris', en: [0, -0.45, 0], dentro: g, sombra: false }); T.cilindro({ r: 0.55, h: 0.05, c: 'gris', en: [0, -0.92, 0], dentro: g }); return g; };
    c.platos = [plato(), plato()];
    c.bolsa = T.caja({ t: [0.6, 0.5, 0.5], c: 'c', dentro: lab, redondo: 0.4, etq: 'bolsa', etqOff: [0, 0.5, 0] });
    const PES = [500, 200, 100, 50];
    c.pesasO = PES.map((g, k) => { const r = [0.22, 0.18, 0.15, 0.12][k]; return T.cilindro({ r, h: r * 1.5, c: 'n1', dentro: lab, etq: `${g} g`, etqOff: [0, 0.35, 0] }); });
    c.eBal = T.etiqueta('', { obj: ancla(lab, [-3, 3.3, 0]), cls: 'grande' });
    // probeta: 1 mL = 0.04 de alto
    T.cilindro({ r: 0.45, h: 3, c: 'b1', opac: 0.16, en: [0.6, 1.6, 0], dentro: lab, sombra: false });
    for (let ml = 10; ml <= 70; ml += 10) T.caja({ t: [0.2, 0.015, 0.02], c: 'blanco', en: [0.25, 0.1 + ml * 0.04, 0.42], dentro: lab, sombra: false });
    [20, 40, 60].forEach(ml => T.etiqueta(`${ml}`, { obj: ancla(lab, [-0.1, 0.1 + ml * 0.04, 0.45]), cls: 'num' }));
    c.agua = T.cilindro({ r: 0.42, h: 1, c: 'b', opac: 0.6, en: [0.6, 0.6, 0], dentro: lab, sombra: false });
    c.piedra = T.esfera({ r: 0.24, c: 'gris', esc: [1.2, 0.85, 1], dentro: lab, etq: 'piedra', etqOff: [0, 0.45, 0] });
    c.eProb = T.etiqueta('', { obj: ancla(lab, [0.6, 3.6, 0]), cls: 'grande' });
    // dinamómetro con una bolsa de 3 kg
    T.caja({ t: [0.16, 4.2, 0.16], c: 'gris', en: [4.4, 2.1, 0], dentro: lab });
    T.caja({ t: [1.3, 0.14, 0.16], c: 'gris', en: [3.8, 4.15, 0], dentro: lab });
    c.resorte = T.grupo({ en: [3.2, 4.1, 0], dentro: lab });
    const hel = []; for (let k = 0; k <= 140; k++) { const u = k / 140; hel.push([0.18 * Math.cos(u * 18 * Math.PI), -u, 0.18 * Math.sin(u * 18 * Math.PI)]); }
    T.tubo(hel, { r: 0.025, c: 'blanco', dentro: c.resorte, seg: 280 });
    c.mochila = T.caja({ t: [0.6, 0.7, 0.45], c: 'a', dentro: lab, redondo: 0.4, etq: '3 kg', etqOff: [0, 0, 0.45] });
    c.eDin = T.etiqueta('', { obj: ancla(lab, [2.3, 3.2, 0]), cls: 'grande' });
    T.esfera({ r: 0.25, c: 'c', en: [2.4, 0.3, 1.6], dentro: lab, etq: 'Tierra', etqOff: [0, 0.5, 0] });
    T.esfera({ r: 0.18, c: 'gris', en: [3.8, 0.25, 1.6], dentro: lab, etq: 'Luna', etqOff: [0, 0.45, 0] });
    c.perillaLugar = T.esfera({ r: 0.15, c: 'blanco', en: [2.4, 0.85, 1.6], dentro: lab });

    // --- gráfica de pie: ejes de 0 a 10 a lo ancho (0.8 cada uno) y de 0 a 4 de alto ---
    const gr = c.gr = T.grupo();
    mesa(gr, 3);
    const O = T.grupo({ en: [-4, 0.3, 0], dentro: gr });
    T.ejes({ x: [0, 8.3], y: [0, 4], dentro: O, numeros: false, marcas: false });
    const GX = x => -4 + x, GY = y => 0.3 + y;
    // punto: un tren, km = 1.5 · minutos
    c.gPunto = T.grupo({ dentro: gr });
    T.linea([[GX(0), GY(0), 0], [GX(8), GY(3.6), 0]], { c: 'c', r: 0.05, dentro: c.gPunto });
    [0, 2, 4, 6, 8, 10].forEach(m => T.etiqueta(String(m), { obj: ancla(c.gPunto, [GX(m * 0.8), GY(-0.35), 0]), cls: 'num' }));
    T.etiqueta('minutos', { obj: ancla(c.gPunto, [GX(8.6), GY(0), 0]), cls: 'eje' });
    T.etiqueta('km', { obj: ancla(c.gPunto, [GX(0), GY(4.4), 0]), cls: 'eje' });
    c.guiaV = T.caja({ t: [0.03, 1, 0.03], c: 'blanco', dentro: c.gPunto, sombra: false });
    c.guiaH = T.caja({ t: [1, 0.03, 0.03], c: 'blanco', dentro: c.gPunto, sombra: false });
    c.gpunto = T.esfera({ r: 0.12, c: 'blanco', dentro: c.gPunto });
    c.eGraf = T.etiqueta('', { obj: ancla(gr, [1, 4.6, 0]), cls: 'grande' });
    // barras: cada línea vale 20 botellas; 1 botella = 0.03 de alto
    c.gBarras = T.grupo({ dentro: gr });
    for (let b = 20; b <= 120; b += 20) T.caja({ t: [7.6, 0.015, 0.02], c: 'gris', en: [GX(4), GY(b * 0.03), -0.3], dentro: c.gBarras, sombra: false });
    [0, 40, 80, 120].forEach(b => T.etiqueta(String(b), { obj: ancla(c.gBarras, [GX(-0.4), GY(b * 0.03), 0]), cls: 'num' }));
    [[40, 'a'], [100, 'b']].forEach(([v, col], k) => { const b = T.caja({ t: [1.2, 1, 0.6], c: col, dentro: c.gBarras, redondo: 0.1 }); b.scale.y = v * 0.03; b.position.set(GX(1.4 + k * 2.4), GY(v * 0.03 / 2), 0); T.etiqueta(String(v), { obj: b, off: [0, 0, 0.5], cls: 'num' }); });
    c.bTur = T.caja({ t: [1.2, 1, 0.6], c: 'c', dentro: c.gBarras, redondo: 0.1 });
    // dos líneas: agua que sube (cm) contra horas; 1 hora = 1.6 de ancho y 1 cm = 0.16 de alto
    c.gLineas = T.grupo({ dentro: gr });
    T.linea([[GX(0), GY(0), 0], [GX(8), GY(15 * 0.16), 0]], { c: 'c', r: 0.05, dentro: c.gLineas });
    T.etiqueta('3 cm por hora', { obj: ancla(c.gLineas, [GX(8.2), GY(15 * 0.16), 0]), cls: 'num' });
    [0, 1, 2, 3, 4, 5].forEach(h => T.etiqueta(String(h), { obj: ancla(c.gLineas, [GX(h * 1.6), GY(-0.35), 0]), cls: 'num' }));
    T.etiqueta('horas', { obj: ancla(c.gLineas, [GX(8.7), GY(0.3), 0]), cls: 'eje' });
    c.linAzul = null;

    // --- relaciones: monedas y kilos, trabajadores y días, patio de baldosas ---
    const rel = c.relG = T.grupo();
    mesa(rel);
    c.rDir = T.grupo({ dentro: rel });
    c.cajas = Array.from({ length: 6 }, (_, k) => T.caja({ t: [0.55, 0.4, 0.55], c: 'c', en: [-3.6 + (k % 3) * 0.65, 0.2 + Math.floor(k / 3) * 0.45, 0], dentro: c.rDir, redondo: 0.2 }));
    c.monedas = Array.from({ length: 18 }, (_, k) => T.cilindro({ r: 0.32, h: 0.11, c: 'd', en: [1.2, 0.06 + k * 0.13, 0], dentro: c.rDir }));
    T.etiqueta('1 kilo por caja', { obj: ancla(c.rDir, [-3, 1.4, 0]), cls: 'num' });
    T.etiqueta('cada moneda: mil pesos', { obj: ancla(c.rDir, [2.9, 0.4, 0]), cls: 'num' });
    c.rInv = T.grupo({ dentro: rel });
    c.obrerosO = Array.from({ length: 8 }, (_, k) => {
      const g = T.grupo({ en: [-4 + k * 0.6, 0, -0.8], dentro: c.rInv });
      T.cilindro({ r: 0.17, h: 0.7, c: 'a', en: [0, 0.35, 0], dentro: g }); T.esfera({ r: 0.15, c: 'a1', en: [0, 0.85, 0], dentro: g });
      return g;
    });
    c.bDias = T.caja({ t: [1, 0.4, 0.5], c: 'b', dentro: c.rInv, redondo: 0.2 });
    T.etiqueta('días', { obj: ancla(c.rInv, [-4.5, 0.25, 1]), cls: 'eje' });
    c.rCua = T.grupo({ dentro: rel });
    c.baldosas = [];
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) c.baldosas.push([i, j, T.caja({ t: [0.5, 0.08, 0.5], c: (i + j) % 2 ? 'b' : 'c', en: [-1.4 + i * 0.55, 0.05, -1.4 + j * 0.55], dentro: c.rCua, redondo: 0.2 })]);
    c.eRel = T.etiqueta('', { obj: ancla(rel, [0, 3.4, 0]), cls: 'grande' });

    function pinta() {
      // regla
      const L = c.azul;
      estira(c.bAzul, RX(0), L * 0.9);
      T.ver(c.bRef, !c.ini); T.ver(c.lapiz, !!c.ini);
      if (!c.ini) { estira(c.bRef, RX(0), c.ref * 0.9); c.eRef.texto('barra de referencia'); }
      else {
        const de = RX(c.ini), largo = c.ref * 0.9 - 0.27;
        c.lapiz.position.set(de + largo / 2, 0.3, -1.0); c.lapiz.children[0].scale.y = largo; c.punta.position.x = largo / 2 + 0.15;
        c.eRef.texto(`lápiz: de ${c.ini} a ${+(c.ini + c.ref).toFixed(1)}`);
      }
      c.eAzul.texto(`azul: ${L.toFixed(1)} cm`);
      // escalera
      c.escalones.forEach((e, k) => T.color(e, k === c.esc ? 'a' : 'n1'));
      c.eEsc.texto(`la cinta mide ${String(UN[c.esc][1]).replace(/(\d)(\d{3})$/, '$1 $2')} ${UN[c.esc][0]}`);
      // balanza: se inclina hacia el lado con más masa
      const suma = PES.reduce((s, g, k) => s + (c.pesas[k] ? g : 0), 0), dif = 650 - suma;
      const fi = Math.max(-0.3, Math.min(0.3, dif / 600 * 0.35));
      c.brazo.rotation.z = fi;
      const ext = s => [-3 + s * 1.2 * Math.cos(fi), 2.45 + s * 1.2 * Math.sin(fi)];
      c.platos.forEach((p, k) => { const [x, y] = ext(k ? 1 : -1); p.position.set(x, y, 0); });
      const [lx, ly] = ext(-1), [rx, ry] = ext(1);
      c.bolsa.position.set(lx, ly - 0.92 + 0.28, 0);
      let alto = ry - 0.92 + 0.02;
      c.pesasO.forEach((o, k) => {
        const r = [0.22, 0.18, 0.15, 0.12][k], h = r * 1.5;
        if (c.pesas[k]) { o.position.set(rx, alto + h / 2, 0); alto += h; } else o.position.set(-1.9 + k * 0.5, h / 2, 1.3);
      });
      c.eBal.texto(suma ? `pesas: ${suma} g` : 'pesas: 0 g');
      // probeta y piedra
      const ml = c.dentro ? 52 : 40;
      c.agua.scale.y = ml * 0.04; c.agua.position.y = 0.1 + ml * 0.02;
      c.piedra.position.set(c.dentro ? 0.6 : 1.7, c.dentro ? 0.35 : 0.22, c.dentro ? 0 : 0.9);
      c.eProb.texto(`${ml} mL`);
      // dinamómetro
      const P = 3 * (c.luna ? 1.6 : 10), Lr = 0.6 + P / 30 * 1.6;
      c.resorte.scale.y = Lr; c.mochila.position.set(3.2, 4.1 - Lr - 0.35, 0);
      c.eDin.texto(`${+P.toFixed(1)} N`);
      // gráfica
      T.ver(c.gPunto, c.graf === 'punto'); T.ver(c.gBarras, c.graf === 'barras'); T.ver(c.gLineas, c.graf === 'lineas');
      const km = 1.5 * c.min, px = GX(c.min * 0.8), py = GY(km * 0.24);
      c.guiaV.scale.y = Math.max(0.01, km * 0.24); c.guiaV.position.set(px, GY(km * 0.12), 0.05);
      c.guiaH.scale.x = Math.max(0.01, c.min * 0.8); c.guiaH.position.set(GX(c.min * 0.4), py, 0.05);
      c.gpunto.position.set(px, py, 0.05);
      c.bTur.scale.y = Math.max(0.01, c.barra * 0.03); c.bTur.position.set(GX(6.2), GY(c.barra * 0.015), 0);
      if (c.linAzul) T.quita(c.linAzul);
      c.linAzul = T.linea([[GX(0), GY(0), 0.02], [GX(8), GY(5 * c.m * 0.16), 0.02]], { c: 'a', r: 0.05, dentro: c.gLineas });
      c.eGraf.texto(c.graf === 'punto' ? `minuto ${c.min} → ${km} km` : c.graf === 'barras' ? `barra turquesa: ${c.barra} botellas` : `azul: ${c.m} cm por hora`);
      // relaciones
      T.ver(c.rDir, c.rel === 'directa'); T.ver(c.rInv, c.rel === 'inversa'); T.ver(c.rCua, c.rel === 'cuadrado');
      c.cajas.forEach((o, k) => T.ver(o, k < c.kilos)); c.monedas.forEach((o, k) => T.ver(o, k < 3 * c.kilos));
      c.obrerosO.forEach((o, k) => T.ver(o, k < c.obreros));
      const dias = 24 / c.obreros; estira(c.bDias, -4, dias * 0.35); c.bDias.position.y = 0.2; c.bDias.position.z = 1;
      c.baldosas.forEach(([i, j, o]) => T.ver(o, i < c.lado && j < c.lado));
      c.eRel.texto(c.rel === 'directa' ? `${c.kilos} kilos → ${3 * c.kilos} mil · $${3 * c.kilos} \\div ${c.kilos} = 3$`
        : c.rel === 'inversa' ? `${c.obreros} ${c.obreros === 1 ? 'persona' : 'personas'} → ${+dias.toFixed(1)} días · $${c.obreros} \\cdot ${+dias.toFixed(1)} = 24$`
          : `lado ${c.lado} → ${c.lado * c.lado} baldosas`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['regla', 'escalera', 'lab', 'gr', 'relG'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-cn-medir-1': {
      4: {
        invita: 'Arrastra el extremo de la barra azul hasta que mida lo mismo que la turquesa. Fíjate en las rayitas pequeñas que hay entre dos números.',
        pon(T, c) {
          c.muestra('regla'); Object.assign(c, { ref: 4.7, ini: 0, azul: 1 }); c.pinta();
          T.camara([0, 6, 5.5], [0, 0, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.6, 0.3, 1.0] });
          T.arrastra(p, { eje: 'x', de: 1, a: 10, paso: 0.1, valor: 1, nombre: 'Largo de la barra azul', texto: v => `${v.toFixed(1)} cm`, mapa: v => -4.5 + v * 0.9, al: v => { c.azul = +v.toFixed(1); c.pinta(); } });
        },
        meta: { cumple: c => !c.ini && Math.abs(c.azul - 4.7) < 0.01, bien: 'Mide 4.7 cm: 4 centímetros completos y 7 milímetros. Cada centímetro de la regla está partido en 10 milímetros.', resuelve(c) { c.azul = 4.7; c.pinta(); } },
      },
      8: {
        invita: 'Este lápiz no empieza en el cero de la regla. Arrastra la barra azul, que sí empieza en cero, hasta que mida lo mismo que el lápiz.',
        pon(T, c) {
          c.muestra('regla'); Object.assign(c, { ref: 4.6, ini: 3, azul: 1 }); c.pinta();
          T.camara([0, 6, 5.5], [0, 0, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.6, 0.3, 1.0] });
          T.arrastra(p, { eje: 'x', de: 1, a: 10, paso: 0.1, valor: 1, nombre: 'Largo de la barra azul', texto: v => `${v.toFixed(1)} cm`, mapa: v => -4.5 + v * 0.9, al: v => { c.azul = +v.toFixed(1); c.pinta(); } });
        },
        meta: { cumple: c => c.ini === 3 && Math.abs(c.azul - 4.6) < 0.01, bien: 'El lápiz va de 3 a 7.6: mide $7.6 - 3 = 4.6$ cm. El largo es la marca del final menos la del comienzo.', resuelve(c) { c.azul = 4.6; c.pinta(); } },
      },
      20: {
        invita: 'Esta cinta mide 2.5 m. Baja de escalón con el mando, hacia unidades más pequeñas, hasta los milímetros, y mira qué le pasa al número.',
        pon(T, c) {
          c.muestra('escalera'); c.esc = 1; c.pinta();
          T.camara([0, 5.5, 9], [0, 1.4, 0], 700);
          const p = T.esfera({ r: 0.2, c: 'blanco', en: [-3.6, 0.3, 1.9] });
          T.arrastra(p, { eje: 'x', de: 0, a: 3, paso: 1, valor: 1, nombre: 'Unidad', texto: v => ['km', 'm', 'cm', 'mm'][v], mapa: v => -3.6 + v * 1.7, al: v => { c.esc = v; c.pinta(); } });
        },
        meta: { cumple: c => c.esc === 3, bien: 'En milímetros son 2 500. Hacia una unidad más pequeña caben más unidades y se multiplica; la cinta no cambió. Hacia una más grande, se divide.', resuelve(c) { c.esc = 3; c.pinta(); } },
      },
    },
    'icf-cn-medir-2': {
      9: {
        invita: 'La bolsa del plato izquierdo tiene una masa que no sabes. Toca las pesas para ponerlas o quitarlas del otro plato hasta que la balanza quede derecha.',
        pon(T, c) {
          c.muestra('lab'); Object.assign(c, { pesas: [0, 0, 0, 0], dentro: false, luna: 0 }); c.pinta();
          T.camara([-2.2, 4.8, 7], [-2.4, 1.6, 0], 700);
          c.pesasO.forEach((o, k) => T.toca(o, () => {
            c.pesas = c.pesas.map((v, i) => (i === k ? 1 - v : v)); c.pinta();
            if (c.pesas.reduce((s, v, i) => s + v * [500, 200, 100, 50][i], 0) === 650) T.dice('¡Derecha! Las dos masas son iguales.');
          }));
        },
        meta: { cumple: c => c.pesas.reduce((s, v, i) => s + v * [500, 200, 100, 50][i], 0) === 650, bien: 'Quedó derecha con $500 + 100 + 50 = 650$ g. La bolsa tiene la misma masa que todas las pesas del otro plato juntas.', resuelve(c) { c.pesas = [1, 0, 1, 1]; c.pinta(); } },
      },
      15: {
        invita: 'La probeta tiene agua hasta 40 mL. Toca la piedra para hundirla en el agua y mira cuánto sube el nivel.',
        pon(T, c) {
          c.muestra('lab'); Object.assign(c, { dentro: false, pesas: [0, 0, 0, 0] }); c.pinta();
          T.camara([1, 4.2, 6], [0.8, 1.6, 0], 700);
          T.toca(c.piedra, () => { c.dentro = !c.dentro; c.pinta(); T.dice(c.dentro ? 'El agua sube hasta 52 mL.' : 'Sin la piedra vuelve a 40 mL.'); });
        },
        meta: { cumple: c => c.dentro, bien: 'El agua subió de 40 a 52 mL: la piedra ocupa $52 - 40 = 12$ mL. Lo que sube el nivel es el volumen del objeto.', resuelve(c) { c.dentro = true; c.pinta(); } },
      },
      29: {
        invita: 'Esta bolsa de 3 kg cuelga del dinamómetro en la Tierra. Lleva el mando a la Luna y compara lo que marca el resorte con la masa escrita.',
        pon(T, c) {
          c.muestra('lab'); Object.assign(c, { luna: 0, dentro: false }); c.pinta();
          T.camara([3.4, 4, 6.5], [3.2, 2, 0], 700);
          T.arrastra(c.perillaLugar, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Lugar', texto: v => (v ? 'Luna' : 'Tierra'), mapa: v => 2.4 + v * 1.4, al: v => { c.luna = v; c.pinta(); } });
        },
        meta: { cumple: c => c.luna === 1, bien: 'En la Luna marca $3 \\cdot 1.6 = 4.8$ N y no 30 N, y la bolsa sigue teniendo 3 kg: el peso cambia con la gravedad, la masa no.', resuelve(c) { c.luna = 1; c.pinta(); } },
      },
    },
    'icf-cn-medir-3': {
      9: {
        invita: 'Esta línea dice cuántos km lleva un tren en cada minuto. Mueve la guía por el eje de abajo y busca el minuto en que el tren va en 9 km.',
        pon(T, c) {
          c.muestra('gr'); Object.assign(c, { graf: 'punto', min: 0 }); c.pinta();
          T.camara([0, 2.8, 10], [0, 2, 0], 700);
          T.arrastra(c.gpunto, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Minuto', texto: v => `${v} min`, mapa: v => -4 + v * 0.8, al: v => { c.min = v; c.pinta(); } });
        },
        meta: { cumple: c => c.graf === 'punto' && c.min === 6, bien: 'Sube desde el minuto 6 hasta la línea y mira a la izquierda: 9 km. Un dato de la gráfica es una pareja, (6, 9).', resuelve(c) { c.min = 6; c.pinta(); } },
      },
      16: {
        invita: 'Cada línea de esta gráfica vale 20 botellas. Sube la barra turquesa hasta 70 botellas, aunque quede entre dos líneas.',
        pon(T, c) {
          c.muestra('gr'); Object.assign(c, { graf: 'barras', barra: 20 }); c.pinta();
          T.camara([0, 2.8, 10], [0, 2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [2.2, 0.9, 0.5] });
          T.arrastra(p, { eje: 'y', de: 0, a: 120, paso: 10, valor: 20, nombre: 'Barra turquesa', texto: v => `${v} botellas`, mapa: v => 0.3 + v * 0.03 + 0.15, al: v => { c.barra = v; c.pinta(); } });
        },
        meta: { cumple: c => c.graf === 'barras' && c.barra === 70, bien: '70 queda justo a mitad de camino entre las líneas de 60 y 80. Antes de leer o dibujar una barra, mira cuánto vale cada línea.', resuelve(c) { c.barra = 70; c.pinta(); } },
      },
      28: {
        invita: 'El agua de la línea turquesa sube 3 cm cada hora. Inclina la línea azul con el mando hasta que su agua suba más rápido que la turquesa.',
        pon(T, c) {
          c.muestra('gr'); Object.assign(c, { graf: 'lineas', m: 1 }); c.pinta();
          T.camara([0, 2.8, 10], [0, 2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [4.4, 1.1, 0.3] });
          T.arrastra(p, { eje: 'y', de: 1, a: 5, paso: 1, valor: 1, nombre: 'Azul: cm por hora', texto: v => `${v} cm por hora`, mapa: v => 0.3 + 5 * v * 0.16, al: v => { c.m = v; c.pinta(); } });
        },
        meta: { cumple: c => c.graf === 'lineas' && c.m > 3, bien: 'Ahora la azul es la más empinada: en cada hora sube más. Lo que sube dividido entre lo que avanza es mayor, y la línea se ve más inclinada.', resuelve(c) { c.m = 4; c.pinta(); } },
      },
    },
    'icf-cn-medir-4': {
      7: {
        invita: 'Cada kilo de fruta cuesta 3 mil pesos. Ahora hay 2 kilos. Mueve los kilos con el mando y busca cuándo la torre de monedas es el doble de alta.',
        pon(T, c) {
          c.muestra('relG'); Object.assign(c, { rel: 'directa', kilos: 2 }); c.pinta();
          T.camara([0, 4.5, 8.5], [-0.8, 1.2, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-3.6, 0.3, 1.4] });
          T.arrastra(p, { eje: 'x', de: 1, a: 6, paso: 1, valor: 2, nombre: 'Kilos', texto: v => `${v} kg`, mapa: v => -4 + v * 0.6, al: v => { c.kilos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.rel === 'directa' && c.kilos === 4, bien: 'Con 4 kilos, 12 mil: el doble de 6 mil. En una relación directa, si una se duplica la otra también, y el precio entre los kilos siempre da 3.', resuelve(c) { c.kilos = 4; c.pinta(); } },
      },
      13: {
        invita: 'Una pared toma 24 días de trabajo de una sola persona. Pon más trabajadores con el mando y busca cuántos la terminan en 6 días.',
        pon(T, c) {
          c.muestra('relG'); Object.assign(c, { rel: 'inversa', obreros: 2 }); c.pinta();
          T.camara([0, 4.5, 8.5], [-1, 1, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-4, 0.3, -1.8] });
          T.arrastra(p, { eje: 'x', de: 1, a: 8, paso: 1, valor: 2, nombre: 'Trabajadores', texto: v => String(v), mapa: v => -4.6 + v * 0.6, al: v => { c.obreros = v; c.pinta(); } });
        },
        meta: { cumple: c => c.rel === 'inversa' && c.obreros === 4, bien: '4 trabajadores, 6 días: $4 \\cdot 6 = 24$. El trabajo total se reparte: al duplicar los trabajadores, los días quedan a la mitad.', resuelve(c) { c.obreros = 4; c.pinta(); } },
      },
      21: {
        invita: 'Este patio cuadrado tiene 2 baldosas por lado. Mueve el mando para alargar el lado hasta que el patio use cuatro veces las baldosas que tiene ahora.',
        pon(T, c) {
          c.muestra('relG'); Object.assign(c, { rel: 'cuadrado', lado: 2 }); c.pinta();
          T.camara([0, 7, 6], [0, 0, 0], 700);
          const p = T.esfera({ r: 0.18, c: 'blanco', en: [-1.4, 0.3, 2.2] });
          T.arrastra(p, { eje: 'x', de: 1, a: 6, paso: 1, valor: 2, nombre: 'Lado del patio', texto: v => `${v} baldosas`, mapa: v => -1.95 + v * 0.55, al: v => { c.lado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.rel === 'cuadrado' && c.lado === 4, bien: 'Con lado 4 hay 16 baldosas, cuatro veces 4. Duplicar el lado cuadruplica el patio: es una relación al cuadrado.', resuelve(c) { c.lado = 4; c.pinta(); } },
      },
    },
  },
};
