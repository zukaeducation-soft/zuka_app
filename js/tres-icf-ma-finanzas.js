// Maqueta 3D del mundo «Matemática Financiera» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Dos montajes, uno
// a la vista por acto: una rejilla de 100 fichas (cada ficha es el 1 % de una cantidad: se encienden, se quitan o se marcan)
// y torres de plata por período (la parte oscura es el capital; encima, lo ganado), con una o dos torres por período para
// comparar simple y compuesto, y una raya de meta. Cada acto va antes de un paso de la explicación y deja descubrir su idea.
TRES.escenas['icf-ma-finanzas'] = {
  titulo: 'Rejilla de porcentajes y torres de ahorro en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 6, 9.5], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.4, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 5) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });
    const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const num = v => String(+(+v).toFixed(2));
    c.mil = mil; c.num = num;

    // --- rejilla: 100 fichas; estado de cada una: 'base', 'marca' (el pedazo que se mira) o 'fuera' (lo que se quitó) ---
    const rej = nuevo('rej');
    mesa(rej);
    const L = 0.38;
    c.fichas = Array.from({ length: 100 }, (_, k) => T.caja({ t: [L - 0.05, 0.16, L - 0.05], c: 'a', en: [-1.71 + (k % 10) * L, 0.08, -1.71 + Math.floor(k / 10) * L], dentro: rej, redondo: 0.2 }));
    c.rejLee = T.etiqueta('', { obj: ancla(rej, [0, 2.3, -1.2]), cls: 'grande' });
    c.rejSub = T.etiqueta('', { obj: ancla(rej, [0, 1.6, -1.2]) });
    c.rejT = T.etiqueta('', { obj: ancla(rej, [3.3, 0.4, 0]), cls: 'grande' });
    c.estados = Array(100).fill('base');
    c.pintaRej = () => {
      c.fichas.forEach((f, k) => {
        const e = c.estados[k];
        T.color(f, e === 'marca' ? 'd' : e === 'fuera' ? 'gris' : 'a');
        f.scale.y = e === 'fuera' ? 0.3 : e === 'marca' ? 1.6 : 1;
        f.position.y = 0.08 * f.scale.y;
      });
    };

    // --- torres: una o dos por período; abajo el capital (oscuro), encima lo ganado ---
    const tor = nuevo('tor');
    mesa(tor);
    c.torres = Array.from({ length: 11 }, (_, i) => [0, 1].map(s => ({
      cap: T.caja({ t: [0.3, 1, 0.5], c: s ? 'd3' : 'a3', dentro: tor, redondo: 0.1 }),
      gan: T.caja({ t: [0.3, 1, 0.5], c: s ? 'd' : 'b', dentro: tor, redondo: 0.1 }),
      x: -4.4 + i * 0.85 + (s ? 0.17 : -0.17),
    })));
    c.torNum = Array.from({ length: 11 }, (_, i) => T.etiqueta(String(i), { obj: ancla(tor, [-4.4 + i * 0.85, -0.05, 0.6]), cls: 'num' }));
    c.torEje = T.etiqueta('', { obj: ancla(tor, [5, -0.05, 0.6]), cls: 'eje' });
    c.torLee = [0, 1].map(s => T.etiqueta('', { obj: ancla(tor, [-2.4 + s * 4.8, 4.6, 0]), cls: 'grande', c: s ? 'd' : 'b' }));
    c.raya = T.caja({ t: [9.6, 0.03, 1.1], c: 'oro', dentro: tor, opac: 0.4, sombra: false });
    c.rayaEtq = T.etiqueta('', { obj: c.raya, off: [4.4, 0.3, 0] });
    c.tw = null;   // { n, tope, unidad, series: [{ cap, f(k), nombre }], raya, rayaTxt }
    c.pintaTor = () => {
      const W = c.tw; if (!W) return;
      const H = v => Math.max(0.001, 3.9 * v / W.tope), dos = W.series.length > 1;
      c.torres.forEach((par, i) => par.forEach((t, s) => {
        const S = W.series[s], ver = !!S && i <= W.n;
        T.ver(t.cap, ver); T.ver(t.gan, ver);
        if (!ver) return;
        const v = S.f(i), hc = H(Math.min(S.cap, v)), hg = H(Math.max(0, v - S.cap)), x = dos ? t.x : -4.4 + i * 0.85;
        t.cap.scale.y = hc; t.cap.position.set(x, hc / 2, 0);
        t.gan.scale.y = hg; t.gan.position.set(x, hc + hg / 2, 0);
      }));
      c.torNum.forEach((e, i) => e.ver(i <= W.n && !!W.unidad));
      c.torEje.texto(W.unidad);
      c.torLee.forEach((e, s) => { const S = W.series[s]; e.ver(!!S); if (S) e.texto(`${S.nombre}: $${mil(S.f(W.n))}$`); });
      T.ver(c.raya, W.raya != null); c.rayaEtq.ver(W.raya != null);
      if (W.raya != null) { c.raya.position.set(0, H(W.raya), 0); c.rayaEtq.texto(W.rayaTxt || mil(W.raya)); }
    };

    c.muestra = cual => Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
    c.pintaRej();
    return c;
  },
  actos: {
    'icf-ma-finanzas-1': {
      0: {
        invita: 'Las 100 fichas son los 80 000 pesos de Mateo: cada una es el 1 %. Mueve el mando para marcar fichas y busca el pedazo que vale 9 600 pesos.',
        pon(T, c) {
          c.muestra('rej'); c.pp = 5;
          const pinta = c.rep = () => {
            c.estados = c.estados.map((_, k) => (k < c.pp ? 'marca' : 'base')); c.pintaRej();
            c.rejLee.texto(`${c.pp} % de 80 000 = $${c.mil(800 * c.pp)}$`);
            c.rejSub.texto(`10 % = 8 000 · 1 % = 800`);
            c.rejT.texto('100 % = 80 000');
          };
          pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 20, paso: 1, valor: 5, nombre: 'Porcentaje', texto: v => `${v} %`, mapa: v => -3.5 + v * 0.3, al: v => { c.pp = v; pinta(); } });
        },
        meta: { cumple: c => c.pp === 12, bien: 'Es el 12 %: el 10 % son 8 000 y cada 1 % son 800, así que 8 000 + 800 + 800 = 9 600. Los porcentajes se arman con esos pedazos.', resuelve(c) { c.pp = 12; c.rep(); } },
      },
      7: {
        invita: 'Se prestan 200 mil al 3 % mensual simple: cada torre es lo que se debe. Mueve los meses con el mando hasta que la deuda llegue a 218 mil.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 1, tope: 240, unidad: 'meses', series: [{ cap: 200, f: k => 200 + 6 * k, nombre: 'se debe' }], raya: 218, rayaTxt: '218 mil' }; c.pintaTor();
          T.camara([0, 3.5, 10], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 1, nombre: 'Meses', texto: v => `${v}`, mapa: v => -4.4 + v * 0.85, al: v => { c.tw.n = v; c.pintaTor(); } });
        },
        meta: { cumple: c => c.tw.n === 3, bien: 'Tres meses: cada mes suma los mismos 6 mil, el 3 % de 200. 200 + 3 · 6 = 218. Con simple, el interés de cada período es el mismo.', resuelve(c) { c.tw.n = 3; c.pintaTor(); } },
      },
      11: {
        invita: 'Dos ahorros de 200 mil al 50 % anual: el azul es simple y el verde compuesto. Mueve el mando de los años hasta que el compuesto le saque más de 100 mil al simple.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 0, tope: 1100, unidad: 'años', series: [{ cap: 200, f: k => 200 + 100 * k, nombre: 'simple' }, { cap: 200, f: k => 200 * 1.5 ** k, nombre: 'compuesto' }] }; c.pintaTor();
          T.camara([0, 3.5, 10], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 0, a: 5, paso: 1, valor: 0, nombre: 'Años', texto: v => `${v}`, mapa: v => -4.4 + v * 0.85, al: v => { c.tw.n = v; c.pintaTor(); } });
        },
        meta: { cumple: c => c.tw.n === 3, bien: 'Al año 3 el simple va en 500 y el compuesto en 675. El simple suma 100 cada año; el compuesto gana también sobre lo ganado, y la distancia crece.', resuelve(c) { c.tw.n = 3; c.pintaTor(); } },
      },
      20: {
        invita: 'Ahora 100 mil al 10 % anual, simple y compuesto. La raya es el doble. Mueve el mando de los años y busca el primero en que el compuesto pasa la raya.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 0, tope: 280, unidad: 'años', series: [{ cap: 100, f: k => 100 + 10 * k, nombre: 'simple' }, { cap: 100, f: k => 100 * 1.1 ** k, nombre: 'compuesto' }], raya: 200, rayaTxt: 'el doble' }; c.pintaTor();
          T.camara([0, 3.5, 10.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Años', texto: v => `${v}`, mapa: v => -4.4 + v * 0.85, al: v => { c.tw.n = v; c.pintaTor(); } });
        },
        meta: { cumple: c => c.tw.n === 8, bien: 'En el año 8 el compuesto ya pasa del doble (1.1⁸ ≈ 2.14), mientras el simple necesita los 10 años. El interés también gana interés.', resuelve(c) { c.tw.n = 8; c.pintaTor(); } },
      },
    },
    'icf-ma-finanzas-2': {
      0: {
        invita: 'Las 100 fichas son los 64 000 pesos de unos audífonos. Mueve el mando del descuento para quitar fichas y busca el descuento con el que se pagan 54 400.',
        pon(T, c) {
          c.muestra('rej'); c.dd = 5;
          const pinta = c.rep = () => {
            c.estados = c.estados.map((_, k) => (k >= 100 - c.dd ? 'fuera' : 'base')); c.pintaRej();
            c.rejLee.texto(`descuento ${c.dd} %: se pagan $${c.mil(640 * (100 - c.dd))}$`);
            c.rejSub.texto(`10 % = 6 400 · 1 % = 640`);
            c.rejT.texto('100 % = 64 000');
          };
          pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 40, paso: 5, valor: 5, nombre: 'Descuento', texto: v => `${v} %`, mapa: v => -3.5 + v * 0.15, al: v => { c.dd = v; pinta(); } });
        },
        meta: { cumple: c => c.dd === 15, bien: 'Un 15 %: el 10 % son 6 400 y el 5 %, la mitad, 3 200. Se quitan 9 600 y se pagan 54 400.', resuelve(c) { c.dd = 15; c.rep(); } },
      },
      7: {
        invita: 'La torre es un precio sin IVA y encima va su 19 %. Mueve el precio de abajo hasta que, con el IVA encima, la torre llegue justo a la raya de 357 mil.',
        pon(T, c) {
          c.muestra('tor'); c.tw = { n: 0, tope: 420, unidad: '', series: [{ cap: 250, f: () => 250 * 1.19, nombre: 'con IVA' }], raya: 357, rayaTxt: '357 mil' }; c.pintaTor();
          c.base = 250;
          const pinta = c.rep = () => { c.tw.series[0] = { cap: c.base, f: () => c.base * 1.19, nombre: `$${c.base} \\cdot 1.19$` }; c.pintaTor(); };
          pinta(); T.camara([0, 3.5, 8], [-3, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.3, 1.8] });
          T.arrastra(man, { eje: 'x', de: 200, a: 400, paso: 10, valor: 250, nombre: 'Precio sin IVA', texto: v => `${v} mil`, mapa: v => -3.5 + (v - 200) * 0.02, al: v => { c.base = v; pinta(); } });
        },
        meta: { cumple: c => c.base === 300, bien: 'Sin IVA eran 300 mil: 300 · 1.19 = 357. Para volver se divide entre 1.19; quitar el 19 % de 357 no devuelve a 300.', resuelve(c) { c.base = 300; c.rep(); } },
      },
      11: {
        invita: 'Ya se quitó el 50 % y lo que se paga queda en verde. Mueve el segundo descuento, que se saca de lo que quedó, hasta que en total se pague el 40 % del precio.',
        pon(T, c) {
          c.muestra('rej'); c.d2 = 0;
          const pinta = c.rep = () => {
            const quita2 = c.d2 / 2, queda = 50 - quita2;
            c.estados = c.estados.map((_, k) => (k < queda ? 'marca' : 'fuera')); c.pintaRej();
            c.rejLee.texto(`queda $0.5 \\cdot ${c.num(1 - c.d2 / 100)} = ${c.num(queda / 100)}$: se paga el ${c.num(queda)} %`);
            c.rejSub.texto(`el ${c.d2} % de la mitad son ${c.num(quita2)} fichas`);
            c.rejT.texto('');
          };
          pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 50, paso: 10, valor: 0, nombre: 'Segundo descuento', texto: v => `${v} %`, mapa: v => -3.5 + v * 0.1, al: v => { c.d2 = v; pinta(); } });
        },
        meta: { cumple: c => c.d2 === 20, bien: 'Un 20 % de lo que quedó: 0.5 · 0.8 = 0.4. Se paga el 40 %, un descuento total del 60 %, no del 70 %. Los porcentajes seguidos se multiplican.', resuelve(c) { c.d2 = 20; c.rep(); } },
      },
    },
  },
};
