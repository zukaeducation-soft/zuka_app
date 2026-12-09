// Maqueta 3D del mundo «Historia del mundo» (Sociales del Preicfes; spec 2026-12-09-clase-3d-narrada). Cada acto arma su
// pieza sobre la mesa: la torre de los tres poderes, el barco de las ideas sobre el Atlántico, revoluciones que se ordenan en
// una línea, barriles de pólvora y una chispa, el dominó de 1929, las dos torres de la Guerra Fría, el tablero de las
// independencias de África, la regla que traza fronteras y el bus de Montgomery. Lo del acto se quita solo al terminar.
(() => {
  // --- piezas comunes ---
  function riel(T, g, { x0 = -3, x1 = 3, z = 2.55, de, a, paso = 1, valor, nombre, texto, al }) {
    T.caja({ t: [x1 - x0 + 0.5, 0.06, 0.14], c: 'gris', en: [(x0 + x1) / 2, 0.05, z], dentro: g, sombra: false });
    const pomo = T.esfera({ r: 0.24, c: 'blanco', en: [x0, 0.3, z], dentro: g });
    const X = v => x0 + (v - de) / ((a - de) || 1) * (x1 - x0);
    return T.arrastra(pomo, { eje: 'x', de, a, paso, valor, nombre, texto, mapa: X, al });
  }
  function ficha(T, g, txt, en, op = {}) {
    const f = T.caja({ t: op.t || [1.8, 0.3, 0.7], c: op.c || 'b', en, dentro: g, redondo: 0.3 });
    f.userData.e = T.etiqueta(txt, { obj: f, off: op.off || [0, 0.45, 0], cls: op.cls });
    return f;
  }
  function persona(T, g, en, c = 'a1', esc = 1) {
    const p = T.grupo({ en, esc, dentro: g });
    T.cilindro({ r: 0.14, r2: 0.2, h: 0.55, c, en: [0, 0.28, 0], dentro: p });
    T.esfera({ r: 0.14, c: 'blanco', en: [0, 0.7, 0], dentro: p });
    return p;
  }
  const mesa = (T, g, w = 10.4, d = 5.8) => T.caja({ t: [w, 0.3, d], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
  // Fichas revueltas que se tocan en el orden en que pasaron: la correcta salta a su casilla de la línea.
  function ordena(T, g, items, revuelto) {
    const est = { puestos: 0 };
    const sx = k => -3.6 + k * (7.2 / (items.length - 1));
    T.caja({ t: [8.6, 0.14, 0.3], c: 'gris', en: [0, 0.07, -1.4], dentro: g });
    const anios = items.map((it, k) => { const m = T.cilindro({ r: 0.12, h: 0.12, c: 'gris', en: [sx(k), 0.16, -1.4], dentro: g }); const e = T.etiqueta('', { obj: m, off: [0, 0, -0.55], cls: 'num' }); return e; });
    const fichas = revuelto.map((i, pos) => {
      const f = ficha(T, g, items[i].t, [-3.3 + pos * 2.2, 0.3, 1.5], { t: [1.95, 0.3, 0.7], c: 'a3' });
      T.toca(f, () => {
        if (f.userData.puesta) return;
        if (i !== est.puestos) { T.anima(f, { en: [f.position.x, 0.9, f.position.z] }, 260).then(() => T.anima(f, { en: [f.position.x, 0.3, f.position.z] }, 260)); T.dice('Esa todavía no: ¿qué pasó antes?'); return; }
        f.userData.puesta = true; T.color(f, 'b');
        T.anima(f, { en: [sx(i), 0.35, -0.6] }, 600, { resorte: true });
        anios[i].texto(items[i].a); est.puestos++;
      });
      return f;
    });
    est.resuelve = () => { est.puestos = items.length; fichas.forEach((f, pos) => { const i = revuelto[pos]; f.userData.puesta = true; T.anima(f, { en: [sx(i), 0.35, -0.6] }, 400); anios[i].texto(items[i].a); }); };
    return est;
  }

  TRES.escenas['icf-sc-mundo'] = {
    titulo: 'Historia del mundo en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      return {};
    },
    actos: {
      'icf-sc-mundo-1': {
        // La torre del rey absoluto y los tres poderes separados.
        4: {
          invita: 'Aquí un rey tiene en una sola torre las leyes, el gobierno y los jueces. Toca cada bloque para bajarlo a su propia base y mira qué pasa con la corona.',
          pon(T, c) {
            const a = c.a = { sueltos: new Set() };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Hace las leyes', 'Gobierna', 'Juzga'], destino = ['Congreso', 'Presidente', 'Jueces'];
            const bases = [-3, 0, 3].map(x => T.cilindro({ r: 0.9, h: 0.2, c: 'gris', en: [x, 0.1, -0.6], dentro: g }));
            T.cilindro({ r: 0.8, h: 0.3, c: 'a3', en: [0, 0.15, 1.6], dentro: g });
            const corona = T.toro({ r: 0.4, grosor: 0.1, c: 'oro', en: [0, 2.45, 1.6], rot: [Math.PI / 2, 0, 0], dentro: g, brillo: true });
            const eRey = T.etiqueta('Rey absoluto: no rinde cuentas', { obj: corona, off: [0, 0.6, 0] });
            nombres.forEach((n, k) => {
              const b = T.caja({ t: [1.2, 0.62, 1.2], c: ['a', 'b', 'c'][k], en: [0, 0.62 + k * 0.66, 1.6], dentro: g, redondo: 0.2 });
              b.userData.e = T.etiqueta(n, { obj: b, off: [1.2, 0, 0] });
              T.toca(b, () => {
                if (a.sueltos.has(k)) return;
                a.sueltos.add(k);
                T.anima(b, { en: [bases[k].position.x, 0.52, -0.6] }, 700, { resorte: true });
                b.userData.e.texto(`${destino[k]}: ${n.toLowerCase()}`);
                if (a.sueltos.size === 3) { T.anima(corona, { esc: 0.01, opac: 0 }, 600); eRey.ver(false); T.dice('Tres poderes, tres bases: nadie manda solo.'); }
              });
              return b;
            });
            T.camara([0, 6.5, 8.5], [0, 0.9, 0.4], 800);
          },
          meta: { cumple: c => c.a.sueltos.size === 3, bien: 'Con los tres poderes en bases distintas, nadie manda solo: así lo escribieron las trece colonias en su constitución de 1787.', resuelve(c) { c.a.sueltos = new Set([0, 1, 2]); } },
        },
        // El barco de las ideas cruza el Atlántico.
        6: {
          invita: 'Las ideas viajaban en barco. Arrastra la perilla para llevar el barco de puerto en puerto, desde Filadelfia, y lee qué pasaba en cada lugar.',
          pon(T, c) {
            const a = c.a = { parada: 0 };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.8, 0.08, 5.3], c: 'a3', en: [0, 0.04, -0.1], dentro: g, redondo: 0.2, opac: 0.85 });
            T.caja({ t: [2.4, 0.3, 4.4], c: 'c3', en: [-3.9, 0.15, -0.4], dentro: g, redondo: 0.3 });   // América
            T.caja({ t: [1.8, 0.3, 2.6], c: 'c3', en: [4, 0.15, -1.2], dentro: g, redondo: 0.3 });      // Europa
            T.caja({ t: [0.8, 0.25, 0.5], c: 'c3', en: [-1.8, 0.13, 0.9], dentro: g, redondo: 0.3 });   // isla de La Española
            const puertos = [
              { en: [-3.3, 0.35, -1.6], t: '1776, Filadelfia: trece colonias dejan de obedecer al rey' },
              { en: [3.5, 0.35, -1.1], t: '1789, París: los hombres nacen libres e iguales' },
              { en: [-1.8, 0.35, 0.9], t: '1804, Haití: los antiguos esclavizados fundan una república' },
              { en: [-3.4, 0.35, 1.5], t: '1810, Nueva Granada: las juntas' },
            ];
            const marcas = puertos.map((p, k) => { const m = T.cilindro({ r: 0.18, h: 0.3, c: 'a', en: p.en, dentro: g }); m.userData.e = T.etiqueta(p.t, { obj: m, off: [0, 0.8, 0] }); m.userData.e.ver(k === 0); return m; });
            T.tubo(puertos.map(p => [p.en[0], 0.12, p.en[2]]), { r: 0.03, c: 'b', dentro: g, opac: 0.6 });
            const barco = T.grupo({ en: [puertos[0].en[0] + 0.6, 0.1, puertos[0].en[2]], dentro: g });
            T.caja({ t: [0.9, 0.25, 0.35], c: 'blanco', en: [0, 0.15, 0], dentro: barco, redondo: 0.5 });
            T.cono({ r: 0.28, h: 0.7, c: 'b', en: [0, 0.6, 0], dentro: barco });
            riel(T, g, { x0: 0, x1: 3.5, z: 2.6, de: 0, a: 3, valor: 0, nombre: 'Viaje', texto: v => ['Filadelfia', 'París', 'Haití', 'Nueva Granada'][v], al: v => {
              a.parada = v; const p = puertos[v].en;
              T.anima(barco, { en: [p[0] + 0.6, 0.1, p[2]] }, 1100);
              marcas.forEach((m, k) => m.userData.e.ver(k === v));
            } });
            T.camara([0, 7.5, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.parada === 3, bien: 'De Filadelfia a París, de París a Haití y de allí a la Nueva Granada: cada revolución pudo influir en las que vinieron después, nunca en las de antes.', resuelve(c) { c.a.parada = 3; } },
        },
        // Revoluciones en cadena: ordenarlas.
        16: {
          invita: 'Cuatro revoluciones revueltas. Toca las fichas en el orden en que ocurrieron: cada una que aciertes salta a su lugar en la línea y muestra su año.',
          pon(T, c) {
            const g = T.grupo(); mesa(T, g);
            c.a = { o: ordena(T, g, [
              { t: 'Trece colonias se separan', a: '1776' },
              { t: 'Cae el privilegio en Francia', a: '1789' },
              { t: 'Haití: esclavizados libres', a: '1804' },
              { t: 'Juntas en la América española', a: '1810' },
            ], [2, 0, 3, 1]) };
            T.camara([0, 6.5, 8], [0, 0.3, 0], 800);
          },
          meta: { cumple: c => c.a.o.puestos === 4, bien: 'Primero las trece colonias, luego Francia, después Haití y por último las juntas de 1810. Algo solo pudo influir en lo que vino después.', resuelve(c) { c.a.o.resuelve(); } },
        },
      },
      'icf-sc-mundo-2': {
        // Pólvora y chispa.
        4: {
          invita: 'Cuatro barriles de pólvora y una chispa. Toca primero la chispa sola y mira qué pasa. Luego toca los barriles para llevarlos a la pila y prueba otra vez la chispa.',
          pon(T, c) {
            const a = c.a = { pila: 0, estallo: false };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Nacionalismo', 'Choques por colonias', 'Carrera de barcos de guerra', 'Alianzas'];
            const lugar = [[-3.6, 1.6], [-1.2, 2], [1.2, 2], [3.6, 1.6]];
            nombres.forEach((n, k) => {
              const b = T.cilindro({ r: 0.42, h: 0.9, c: 'a3', en: [lugar[k][0], 0.45, lugar[k][1]], dentro: g });
              const e = T.etiqueta(n, { obj: b, off: [0, 0.85, 0] });
              T.toca(b, () => {
                if (b.userData.en) return; b.userData.en = true; a.pila++;
                const ang = a.pila * 1.6;
                T.anima(b, { en: [Math.cos(ang) * 0.6, 0.45 + (a.pila > 2 ? 0.9 : 0), -0.8 + Math.sin(ang) * 0.6] }, 600, { resorte: true });
                e.ver(false); pila.texto(`pólvora: ${a.pila} de 4`);
              });
            });
            const base = T.cilindro({ r: 1.3, h: 0.08, c: 'gris', en: [0, 0.04, -0.8], dentro: g });
            const pila = T.etiqueta('pólvora: 0 de 4', { obj: base, off: [0, 2.6, 0], cls: 'grande' });
            T.linea([[0, 0.1, -0.8], [2.2, 0.1, -1.6], [3.4, 0.1, -1.8]], { c: 'blanco', dentro: g });
            const chispa = T.esfera({ r: 0.25, c: 'oro', en: [3.4, 0.35, -1.8], dentro: g, brillo: true });
            T.etiqueta('Sarajevo, 1914', { obj: chispa, off: [0, 0.6, 0] });
            T.particulas(40, { r: 0.12, c: 'oro', brillo: true, dentro: g, ini: () => [0, -5, -0.8], mueve: (q, t, k) => { if (!a.estallo) { q.set(0, -5, 0); return; } const ang = k * 2.4, r = 0.5 + ((t * 1.5 + k * 0.13) % 1) * 2.6; q.set(Math.cos(ang) * r, 0.6 + Math.sin(k) * 1.2 + 0.3, -0.8 + Math.sin(ang) * r * 0.6); } });
            T.toca(chispa, () => {
              if (a.pila >= 3) { a.estallo = true; pila.texto('Guerra entre muchos países'); T.dice('Con pólvora acumulada, la chispa enciende una guerra de muchos países.'); }
              else T.dice(a.pila ? 'Arde un poco y se apaga: falta pólvora.' : 'La chispa sola se apaga: sería un conflicto local.');
            });
            T.camara([0, 6.5, 8], [0, 0.6, 0], 800);
          },
          meta: { cumple: c => c.a.estallo, bien: 'La chispa de Sarajevo prendió porque había pólvora de años: nacionalismo, choques por colonias, carrera de armas y alianzas.', resuelve(c) { c.a.pila = 4; c.a.estallo = true; } },
        },
        // El dominó de 1929.
        9: {
          invita: 'Cada ficha de este dominó es una parte de la economía en 1929. Toca la primera, la bolsa de Nueva York, y sigue con la mirada hasta dónde llega la caída.',
          pon(T, c) {
            const a = c.a = { cayo: false };
            const g = T.grupo(); mesa(T, g);
            const nombres = ['Bolsa de Nueva York', 'Bancos', 'Fábricas: desempleo', 'Precio del café en Colombia', 'Alemania: hambre y rabia'];
            const fichas = nombres.map((n, k) => {
              const x = -4 + k * 2, z = Math.sin(k * 0.9) * 0.8;
              const f = T.grupo({ en: [x, 0, z], dentro: g });
              T.caja({ t: [0.25, 1.8, 1], c: k ? 'a' : 'b', en: [0, 0.9, 0], dentro: f, redondo: 0.2 });
              f.userData.e = T.etiqueta(n, { obj: f, off: [0, 2.3, 0] });
              return f;
            });
            T.toca(fichas[0], async () => {
              if (a.cayo) return; a.cayo = true;
              for (const f of fichas) { await T.anima(f, { rot: [0, 0, -1.2] }, 450); T.color(f, 'gris'); }
              T.dice('En Alemania, la crisis ayudó a Hitler a llegar al poder en 1933.');
            });
            T.camara([0, 5.5, 8.5], [0, 0.9, 0], 800);
          },
          meta: { cumple: c => c.a.cayo, bien: 'La caída de la bolsa tumbó bancos y fábricas, bajó el precio del café colombiano y, en Alemania, el hambre y la rabia ayudaron a Hitler a llegar al poder.', resuelve(c) { c.a.cayo = true; } },
        },
        // Dos torres que no se tocan y los puntos calientes.
        15: {
          invita: 'Dos torres: Estados Unidos y la Unión Soviética. Arrastra el mando de los años de 1947 a 1991 y mira dónde se encienden los conflictos y qué les pasa a las torres.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            const eeuu = T.cilindro({ r: 0.8, h: 3, c: 'a', en: [-3.6, 1.5, -0.8], dentro: g });
            const urss = T.cilindro({ r: 0.8, h: 3, c: 'c', en: [3.6, 1.5, -0.8], dentro: g });
            T.etiqueta('Estados Unidos', { obj: eeuu, off: [0, 2, 0] });
            const eU = T.etiqueta('Unión Soviética', { obj: urss, off: [0, 2, 0] });
            const trozos = Array.from({ length: 15 }, (_, k) => T.caja({ t: [0.35, 0.35, 0.35], c: 'c', en: [2.6 + (k % 5) * 0.5, 0.18, -0.2 + Math.floor(k / 5) * 0.5], dentro: g, redondo: 0.2 }));
            trozos.forEach(t => T.ver(t, false));
            const focos = [
              { en: [-1.3, 0.3, 0.9], t: 'Corea, 1950', d: 1 },
              { en: [0.2, 0.3, -1.6], t: 'Berlín, 1961: el muro', d: 2 },
              { en: [-1.9, 0.3, -0.6], t: 'Cuba, 1962: misiles', d: 3 },
              { en: [1.1, 0.3, 1.4], t: 'Vietnam, hasta 1975', d: 4 },
            ].map(f => { const s = T.esfera({ r: 0.28, c: 'gris', en: f.en, dentro: g }); s.userData.e = T.etiqueta(f.t, { obj: s, off: [0, 0.6, 0] }); s.userData.e.ver(false); s.userData.d = f.d; return s; });
            const nunca = T.caja({ t: [0.01, 0.01, 0.01], c: 'gris', en: [0, 3.4, -0.8], dentro: g });
            const eN = T.etiqueta('', { obj: nunca, off: [0, 0, 0], cls: 'grande' });
            const anios = [1947, 1950, 1961, 1962, 1975, 1991];
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 5, valor: 0, nombre: 'Año', texto: v => String(anios[v]), al: v => {
              a.i = v;
              focos.forEach(s => { const on = v >= s.userData.d; T.color(s, on ? 'b' : 'gris'); T.brillo(s, on, 'b'); s.userData.e.ver(on); });
              eN.texto(v >= 1 && v < 5 ? 'Nunca se atacan de frente' : '');
              T.ver(urss, v < 5); trozos.forEach(t => T.ver(t, v === 5)); eU.ver(v < 5);
              if (v === 5) T.dice('1991: la Unión Soviética se disuelve en quince países.');
            } });
            T.camara([0, 7, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.i === 5, bien: 'Las dos potencias nunca se dispararon entre ellas: pelearon en Corea, Vietnam y otros países. En 1991 la Unión Soviética se deshizo en quince países.', resuelve(c) { c.a.i = 5; } },
        },
      },
      'icf-sc-mundo-3': {
        // El tablero de las independencias de África.
        6: {
          invita: 'Hacia 1950 casi toda África era colonia: las fichas grises. Arrastra el mando de los años y mira cuándo se vuelven países. Llega hasta el año en que Portugal soltó sus colonias.',
          pon(T, c) {
            const a = c.a = { i: 0 };
            const g = T.grupo(); mesa(T, g);
            const anios = [1950, 1957, 1960, 1962, 1975, 1994];
            const piezas = [];
            const pon1 = (x, z, d, t, op = {}) => { const f = T.caja({ t: op.t || [0.9, 0.3, 0.9], c: 'gris', en: [x, 0.15, z], dentro: g, redondo: 0.2 }); f.userData.d = d; if (t) { f.userData.e = T.etiqueta(t, { obj: f, off: [0, 0.6, 0] }); } piezas.push(f); return f; };
            pon1(-3.6, -1.6, 1, 'Ghana, 1957');
            for (let k = 0; k < 17; k++) pon1(-2.2 + (k % 6) * 0.62, -1.9 + Math.floor(k / 6) * 0.62, 2, '', { t: [0.5, 0.24, 0.5] });
            const etq60 = T.etiqueta('1960: diecisiete países en un año', { obj: piezas[5], off: [0, 1.1, -0.6] });
            pon1(2.6, -1.7, 3, 'Argelia, 1962');
            pon1(1.4, 1.4, 4, 'Angola, 1975'); pon1(3.2, 1.2, 4, 'Mozambique, 1975');
            const sud = pon1(-1.6, 1.6, 5, 'Sudáfrica: apartheid');
            T.color(sud, 'a3');
            etq60.ver(false);
            riel(T, g, { x0: -2.5, x1: 2.5, z: 2.6, de: 0, a: 5, valor: 0, nombre: 'Año', texto: v => String(anios[v]), al: v => {
              a.i = v;
              piezas.forEach(f => { const libre = v >= f.userData.d; if (f !== sud) T.color(f, libre ? 'c' : 'gris'); });
              T.color(sud, v >= 5 ? 'c' : 'a3'); sud.userData.e.texto(v >= 5 ? 'Sudáfrica, 1994: fin del apartheid' : 'Sudáfrica: apartheid');
              etq60.ver(v === 2);
            } });
            T.camara([0, 7.5, 7], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.i >= 4, bien: 'Ghana en 1957, diecisiete países en 1960, Argelia en 1962 y Angola y Mozambique en 1975: en unos treinta años casi todo el mapa cambió. Pero en Sudáfrica el apartheid siguió hasta 1994.', resuelve(c) { c.a.i = 4; } },
        },
        // Fronteras trazadas con regla.
        10: {
          invita: 'Estás en una mesa europea de 1884 con una regla. Arrastra la regla para trazar la frontera entre dos colonias y mira qué pasa con los pueblos. Pruébala en varios lugares.',
          pon(T, c) {
            const a = c.a = { probadas: new Set() };
            const g = T.grupo(); mesa(T, g);
            T.caja({ t: [9.6, 0.1, 4.6], c: 'c3', en: [0, 0.05, -0.3], dentro: g, redondo: 0.2 });
            const pueblos = [{ n: 'pueblo A', x: [-4.2, -1.3], c: 'a' }, { n: 'pueblo B', x: [-1.8, 1.6], c: 'd' }, { n: 'pueblo C', x: [1.1, 4.2], c: 'b' }];
            pueblos.forEach((p, k) => {
              for (let i = 0; i < 9; i++) {
                const x = p.x[0] + 0.2 + ((i * 0.37 + k * 0.11) % 1) * (p.x[1] - p.x[0] - 0.4), z = -2.1 + ((i * 0.61 + k * 0.3) % 1) * 3.4;
                T.caja({ t: [0.32, 0.3, 0.32], c: p.c, en: [x, 0.25, z], dentro: g, redondo: 0.2 });
              }
            });
            const regla = T.caja({ t: [0.12, 0.1, 4.8], c: 'blanco', en: [0, 0.45, -0.3], dentro: g, redondo: 0.3 });
            const lee = T.etiqueta('', { obj: regla, off: [0, 1.2, -2.6], cls: 'grande' });
            T.arrastra(regla, { eje: 'x', de: -3, a: 3, paso: 1, valor: 0, nombre: 'Frontera', texto: v => `${v > 0 ? '+' : ''}${v}`, al: (v, desde) => {
              if (desde !== 'ini') a.probadas.add(v);
              const partidos = pueblos.filter(p => v > p.x[0] + 0.2 && v < p.x[1] - 0.2).map(p => p.n);
              lee.texto(partidos.length ? `Queda partido: ${partidos.join(' y ')}` : '');
            } });
            T.camara([0, 7.5, 6.5], [0, 0.2, 0], 800);
          },
          meta: { cumple: c => c.a.probadas.size >= 3, bien: 'Por donde pases la regla, algún pueblo queda partido: las rayas se trazaron sin mirar quién vivía allí. Por eso muchas fronteras rectas cuentan una historia colonial.', resuelve(c) { [-2, 0, 2].forEach(v => c.a.probadas.add(v)); } },
        },
        // El boicot de Montgomery.
        14: {
          invita: 'Este bus vive de sus pasajeros, y la caja de monedas es lo que gana la empresa. Mueve el mando para que la gente deje de subirse y mira qué le pasa a la caja.',
          pon(T, c) {
            const a = c.a = { fuera: 0 };
            const g = T.grupo(); mesa(T, g);
            const bus = T.grupo({ en: [-1.2, 0, -0.6], dentro: g });
            T.caja({ t: [4.6, 1.5, 1.6], c: 'a', en: [0, 0.95, 0], dentro: bus, redondo: 0.15, opac: 0.55 });
            [[-1.6, 0.8], [1.6, 0.8], [-1.6, -0.8], [1.6, -0.8]].forEach(([x, z]) => T.cilindro({ r: 0.3, h: 0.25, c: 'n1', en: [x, 0.3, z], rot: [Math.PI / 2, 0, 0], dentro: bus }));
            const gente = Array.from({ length: 10 }, (_, k) => persona(T, g, [-3 + (k % 5) * 0.9, 0.3, -1 + Math.floor(k / 5) * 0.75], 'a1', 0.8));
            const caja = T.caja({ t: [1.2, 0.2, 1.2], c: 'gris', en: [3.4, 0.1, -0.6], dentro: g });
            const monedas = Array.from({ length: 10 }, (_, k) => T.cilindro({ r: 0.35, h: 0.14, c: 'd', en: [3.4, 0.27 + k * 0.16, -0.6], dentro: g }));
            const lee = T.etiqueta('', { obj: caja, off: [0, 2.6, 0], cls: 'grande' });
            T.etiqueta('caja de la empresa', { obj: caja, off: [0, -0.4, 0.9] });
            riel(T, g, { x0: -3, x1: 1.5, z: 2.6, de: 0, a: 10, valor: 0, nombre: 'Dejan el bus', texto: v => `${v} de 10`, al: v => {
              a.fuera = v;
              gente.forEach((p, k) => T.anima(p, { en: k < v ? [-3.8 + (k % 5) * 0.9, 0, 1.2 + Math.floor(k / 5) * 0.6] : [-3 + (k % 5) * 0.9, 0.3, -1 + Math.floor(k / 5) * 0.75] }, 700));
              monedas.forEach((m, k) => T.ver(m, k < 10 - v));
              lee.texto(v >= 8 ? 'La empresa casi no gana' : v ? `Gana ${10 - v} de 10` : 'Gana todo');
            } });
            T.camara([0, 6, 8], [0, 0.8, 0], 800);
          },
          meta: { cumple: c => c.a.fuera >= 8, bien: 'Sin pasajeros, la empresa se queda sin ingresos: el boicot presionó donde dolía, sin una sola arma, mientras el caso llegaba a la Corte Suprema.', resuelve(c) { c.a.fuera = 9; } },
        },
      },
    },
  };
})();
