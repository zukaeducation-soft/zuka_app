// Maqueta 3D del mundo «Geografía y territorio» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma su
// pieza sobre la mesa: un tablero con las seis regiones, una montaña con un caminante y un termómetro, un terreno a escala
// donde se cuenta la densidad, un bosque que se tala y crece, la mesa de tres patas de lo sostenible y una cuenca con un
// pueblo río abajo. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  function arbol(T, g, en, esc = 1) {
    const a = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.06, h: 0.35, c: 'gris', en: [0, 0.17, 0], dentro: a });
    T.cono({ r: 0.28, h: 0.7, c: 'c', en: [0, 0.65, 0], dentro: a });
    return a;
  }
  const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  TRES.escenas['icf-sc-geografia'] = {
    titulo: 'Geografía en 3D: arrastra para girar, toca las regiones y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-geografia-1': {
        // Las seis regiones naturales como piezas de un tablero.
        1: {
          invita: 'Este tablero tiene seis piezas, una por cada región natural de Colombia. Toca cada pieza para levantarla y leer su nombre y lo que la distingue.',
          pon(T, c) {
            const a = c.a = { vistas: new Set() };
            const g = T.grupo(); mesa(T, g);
            const regiones = [
              { n: 'Caribe', d: 'llanuras calientes y ciénagas', en: [0.6, -2.1], t: [4.2, 0.3, 1.2], c: 'b' },
              { n: 'Pacífica', d: 'una de las zonas más lluviosas del planeta', en: [-2.6, 0], t: [1, 0.3, 3], c: 'c' },
              { n: 'Andina', d: 'tres cordilleras y la mayoría de la gente', en: [-0.9, 0], t: [2.2, 0.3, 3], c: 'a' },
              { n: 'Orinoquía', d: 'los Llanos: sabanas planas', en: [1.8, -0.4], t: [2.8, 0.3, 2], c: 'd' },
              { n: 'Amazonía', d: 'selva: la más grande y la menos poblada', en: [1, 1.9], t: [3.6, 0.3, 1.6], c: 'c3' },
              { n: 'Insular', d: 'San Andrés, Providencia y Santa Catalina', en: [-4, -2.4], t: [0.5, 0.3, 0.5], c: 'b' },
            ];
            const piezas = regiones.map((r, k) => {
              const p = T.grupo({ en: [r.en[0], 0, r.en[1]], dentro: g });
              T.caja({ t: r.t, c: r.c, en: [0, 0.15, 0], dentro: p, redondo: 0.2 });
              if (r.n === 'Andina') [-0.6, 0, 0.6].forEach((x, i) => T.cono({ r: 0.35, h: 0.8 + i * 0.1, c: 'gris', en: [x, 0.7, -0.8 + i * 0.8], dentro: p }));
              p.userData.e = T.etiqueta('?', { obj: p, off: [0, 1.1, 0] });
              T.toca(p, () => {
                a.vistas.add(k);
                piezas.forEach((o, j) => { T.anima(o, { en: [regiones[j].en[0], j === k ? 0.5 : 0, regiones[j].en[1]] }, 450, { resorte: true }); o.userData.e.texto(j === k ? `${regiones[j].n}: ${regiones[j].d}` : a.vistas.has(j) ? regiones[j].n : '?'); });
              });
              return p;
            });
            T.camara([0, 8, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.vistas.size === 6, bien: 'Caribe, Pacífica, Andina, Orinoquía, Amazonía e Insular: seis regiones con relieve, clima y gente distintos. La Andina reúne las tres cordilleras.', resuelve(c) { [0, 1, 2, 3, 4, 5].forEach(k => c.a.vistas.add(k)); } },
        },
        // La montaña y el termómetro.
        4: {
          invita: 'Al pie de la montaña el termómetro marca 28 grados. Arrastra al caminante montaña arriba y mira el termómetro. Busca la altura donde marca 16 grados.',
          pon(T, c) {
            const a = c.a = { h: 0 };
            const g = T.grupo(); mesa(T, g);
            const R = 3, H = 4;
            T.cono({ r: R, h: H, c: 'c3', en: [-1, H / 2, 0], dentro: g });
            T.cono({ r: 0.6, h: 0.8, c: 'blanco', en: [-1, H - 0.4, 0], dentro: g });
            // regla de altura con su perilla
            T.cilindro({ r: 0.04, h: 4.2, c: 'gris', en: [2.6, 2.1, 1.2], dentro: g });
            for (let k = 0; k <= 4; k++) { const m = T.caja({ t: [0.3, 0.03, 0.03], c: 'gris', en: [2.6, k, 1.2], dentro: g }); T.etiqueta(`${fmt(k * 1000)} m`, { obj: m, off: [0.7, 0, 0], cls: 'num' }); }
            const pomo = T.esfera({ r: 0.2, c: 'blanco', en: [2.6, 0, 1.2], dentro: g });
            const cam = persona3(T, g);
            // termómetro
            T.cilindro({ r: 0.22, h: 3.2, c: 'blanco', en: [4, 1.7, -0.5], dentro: g, opac: 0.35 });
            T.esfera({ r: 0.32, c: 'oro', en: [4, 0.32, -0.5], dentro: g, brillo: true });
            const mercurio = T.cilindro({ r: 0.12, h: 1, c: 'oro', en: [4, 0.5, -0.5], dentro: g, brillo: true });
            const lee = T.etiqueta('', { obj: mercurio, off: [0, 2.6, 0], cls: 'grande' });
            T.arrastra(pomo, { eje: 'y', de: 0, a: 4000, paso: 500, valor: 0, nombre: 'Altura', texto: v => `${fmt(v)} m`, mapa: v => v / 1000, al: v => {
              a.h = v; const y = v / 1000, r = R * (1 - y / H) + 0.15;
              cam.position.set(-1 + r * 0.7, y, r * 0.7);
              const t = 28 - 6 * v / 1000, hm = 0.2 + t / 28 * 2.6;
              mercurio.scale.set(1, hm, 1); mercurio.position.y = 0.4 + hm / 2;
              lee.texto(`${+t.toFixed(1)} °C`);
            } });
            T.camara([1.5, 5, 9], [0.6, 1.7, 0], 800);
          },
          meta: { cumple: c => c.a.h === 2000, bien: 'Subiste 2 000 metros y bajaron 12 grados: unos seis grados menos por cada mil metros. Cerca del ecuador, el clima cambia sobre todo con la altura.', resuelve(c) { c.a.h = 2000; } },
        },
        // Escala y densidad en un terreno que se estira.
        11: {
          invita: 'Este terreno está dibujado en un mapa a escala 1 : 100 000 y en él viven 18 000 personas. Estira su ancho con el mando y busca cuándo la densidad llega a 3 000 personas por km².',
          pon(T, c) {
            const a = c.a = { w: 1 };
            const g = T.grupo(); mesa(T, g);
            const terreno = T.caja({ t: [1, 0.16, 2], c: 'c3', en: [-4 + 0.5, 0.08, 0], dentro: g, redondo: 0.1 });
            T.particulas(36, { r: 0.07, c: 'd', dentro: g, ini: () => [0, 0.2, 0], mueve: (q, t, k) => { const fx = ((k * 0.618) % 1), fz = ((k * 0.381 + 0.17) % 1); q.set(-4 + 0.1 + fx * (a.w - 0.2), 0.24, -0.9 + fz * 1.8); } });
            const lee = T.etiqueta('', { obj: terreno, off: [0, 2.2, -1.4], cls: 'grande' });
            const lado = T.etiqueta('', { obj: terreno, off: [0, 0.6, 1.5] });
            riel(T, g, { x0: -3.5, x1: 1.5, z: 2.6, de: 1, a: 5, valor: 1, nombre: 'Ancho en el mapa', texto: v => `${v} cm`, al: v => {
              a.w = v;
              terreno.scale.set(v, 1, 1); terreno.position.x = -4 + v / 2;
              lado.texto(`mapa: ${v} cm × 2 cm → real: ${v} km × 2 km`);
              lee.texto(`$\\frac{18\\,000}{${v * 2}\\text{ km}^2} = ${String(18000 / (v * 2)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,')}$ por km²`);
            } });
            T.camara([0, 7, 7], [-1.2, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.w === 3, bien: 'Cada centímetro del mapa es un kilómetro: 3 km por 2 km son 6 km², y 18 000 entre 6 da 3 000 personas por km². Primero se pasa cada lado a kilómetros.', resuelve(c) { c.a.w = 3; } },
        },
      },
      'icf-sc-geografia-2': {
        // Un bosque que crece y se tala.
        2: {
          invita: 'Este bosque gana 3 árboles por año. Mueve el mando de la tala y mira cómo queda dentro de diez años. Busca la tala más grande con la que el bosque no se encoge.',
          pon(T, c) {
            const a = c.a = { tala: 5 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [8.6, 0.12, 4], c: 'c3', en: [0, 0.06, -0.4], dentro: g, redondo: 0.2 });
            const arboles = Array.from({ length: 40 }, (_, k) => arbol(T, g, [-3.8 + (k % 10) * 0.85, 0.1, -2 + Math.floor(k / 10) * 0.95], 0.9));
            const lee = T.etiqueta('', { obj: arboles[4], off: [0.4, 1.6, -0.6], cls: 'grande' });
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.5, de: 0, a: 6, valor: 5, nombre: 'Tala por año', texto: v => `${v} árboles`, al: v => {
              a.tala = v; const n = Math.max(0, Math.min(40, 20 + 10 * (3 - v)));
              arboles.forEach((o, k) => T.anima(o, { esc: k < n ? 0.9 : 0.01 }, 500));
              lee.texto(`Hoy 20 árboles · en 10 años: ${n}${n === 0 ? ': se acabó' : n < 20 ? ': se encoge' : ''}`);
            } });
            T.camara([0, 7, 7.5], [0, 0.3, -0.3], 800);
          },
          meta: { cumple: c => c.a.tala === 3, bien: 'Talando lo mismo que crece, 3 por año, el bosque se mantiene. Si se saca más de lo que vuelve, se acaba, aunque sea renovable.', resuelve(c) { c.a.tala = 3; } },
        },
        // La mesa de tres patas.
        4: {
          invita: 'Esta mesa es un proyecto y sus patas son economía, sociedad y ambiente. Toca las patas para quitarlas o ponerlas y mira cuándo la mesa se sostiene derecha.',
          pon(T, c) {
            const a = c.a = { patas: [true, true, false], toques: 0 };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Economía', 'Sociedad', 'Ambiente'], col = ['a', 'b', 'c'];
            const tabla = T.grupo({ en: [0, 1.6, 0], dentro: g });
            T.cilindro({ r: 2, h: 0.2, c: 'blanco', en: [0, 0, 0], dentro: tabla });
            const lee = T.etiqueta('', { obj: tabla, off: [0, 1.4, 0], cls: 'grande' });
            const pos = [0, 1, 2].map(k => { const ang = -Math.PI / 2 + k * 2 * Math.PI / 3; return [Math.cos(ang) * 1.4, Math.sin(ang) * 1.4]; });
            const patas = nombres.map((n, k) => {
              const p = T.cilindro({ r: 0.16, h: 1.5, c: col[k], en: [pos[k][0], 0.75, pos[k][1]], dentro: g });
              p.userData.e = T.etiqueta(n, { obj: p, off: [0, -0.4, 0.6] });
              T.toca(p, () => { a.patas[k] = !a.patas[k]; a.toques++; pinta(); });
              return p;
            });
            function pinta() {
              patas.forEach((p, k) => T.anima(p, { en: [pos[k][0] * (a.patas[k] ? 1 : 2), 0.75, pos[k][1] * (a.patas[k] ? 1 : 2)], opac: a.patas[k] ? 1 : 0.35 }, 450));
              const falta = a.patas.findIndex(b => !b);
              const rot = falta < 0 ? [0, 0, 0] : [pos[falta][1] * 0.12, 0, -pos[falta][0] * 0.12];
              T.anima(tabla, { rot, en: [0, falta < 0 ? 1.6 : 1.45, 0] }, 600, { resorte: true });
              lee.texto(falta < 0 ? 'Se sostiene: sostenible' : `Cojea: falta ${nombres[falta].toLowerCase()}`);
            }
            pinta();
            T.camara([0, 5.5, 7.5], [0, 1, 0], 800);
          },
          meta: { cumple: c => c.a.patas.every(Boolean) && c.a.toques >= 1, bien: 'Solo con las tres patas la mesa queda derecha: un proyecto es sostenible si cuida a la vez la economía, la gente y el ambiente.', resuelve(c) { c.a.patas = [true, true, true]; c.a.toques = 1; } },
        },
        // Una cuenca: lo que se tala arriba le llega al pueblo de abajo.
        8: {
          invita: 'Arriba de la cuenca hay bosque y abajo un pueblo junto al río. Mueve el mando del bosque de la parte alta hasta los dos extremos y mira cómo le llega el agua al pueblo.',
          pon(T, c) {
            const a = c.a = { bosque: 50, vistos: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [3.6, 2, 4.6], c: 'c3', en: [-3, 1, -0.3], dentro: g, redondo: 0.1 });   // la parte alta
            T.caja({ t: [3, 1, 4.6], c: 'c3', en: [-0.1, 0.5, -0.3], dentro: g, redondo: 0.1 });  // la ladera
            T.tubo([[-3.5, 2.05, -0.3], [-1.6, 1.4, -0.1], [0, 1.05, 0.2], [1.6, 0.25, 0.4], [3.6, 0.2, 0.6]], { r: 0.12, c: 'a', dentro: g });
            const arboles = Array.from({ length: 16 }, (_, k) => arbol(T, g, [-4.4 + (k % 4) * 0.85, 2, -2.1 + Math.floor(k / 4) * 1], 0.8));
            const potrero = T.caja({ t: [3.4, 0.04, 4.4], c: 'd', en: [-3, 2.02, -0.3], dentro: g, opac: 0 });
            // el pueblo y el nivel del río a su lado
            [[2.6, -1.2], [3.4, -1.5], [3.8, -0.6]].forEach(([x, z]) => { T.caja({ t: [0.6, 0.5, 0.6], c: 'blanco', en: [x, 0.25, z], dentro: g }); T.cono({ r: 0.48, h: 0.4, c: 'a3', en: [x, 0.7, z], rot: [0, Math.PI / 4, 0], dentro: g }); });
            const agua = T.caja({ t: [2.4, 0.1, 1.2], c: 'a', en: [3, 0.1, 1], dentro: g, opac: 0.8 });
            const lee = T.etiqueta('', { obj: agua, off: [0, 2.4, -1.6], cls: 'grande' });
            T.cada(t => { const amp = (100 - a.bosque) / 100; agua.scale.y = 1 + amp * 5 * (0.5 + 0.5 * Math.sin(t * 1.1)); agua.position.y = 0.05 + agua.scale.y * 0.05; });
            riel(T, g, { x0: -4, x1: -0.5, z: 2.6, de: 0, a: 100, paso: 25, valor: 50, nombre: 'Bosque arriba', texto: v => `${v} %`, al: (v, desde) => {
              a.bosque = v; if (desde !== 'ini') a.vistos.add(v);
              const n = Math.round(16 * v / 100);
              arboles.forEach((o, k) => T.anima(o, { esc: k < n ? 0.8 : 0.01 }, 500));
              T.anima(potrero, { opac: (100 - v) / 160 }, 500);
              lee.texto(v >= 75 ? 'Pueblo: agua pareja todo el año' : v <= 25 ? 'Pueblo: sequías y crecientes' : 'Pueblo: el río sube y baja');
            } });
            T.camara([1, 6.5, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.vistos.has(0) && c.a.vistos.has(100), bien: 'Quien tala arriba gana el potrero; el costo baja con el agua y lo paga el pueblo. Por eso se mira la cuenca entera, no solo un predio.', resuelve(c) { c.a.vistos.add(0); c.a.vistos.add(100); } },
        },
      },
    },
  };

  // Un caminante con morral.
  function persona3(T, g) {
    const p = T.grupo({ dentro: g });
    T.cilindro({ r: 0.12, r2: 0.17, h: 0.5, c: 'd', en: [0, 0.25, 0], dentro: p });
    T.esfera({ r: 0.13, c: 'blanco', en: [0, 0.62, 0], dentro: p });
    T.caja({ t: [0.2, 0.25, 0.12], c: 'a', en: [0, 0.35, -0.16], dentro: p });
    p.position.set(1.1, 0, 2.1);
    return p;
  }
})();
