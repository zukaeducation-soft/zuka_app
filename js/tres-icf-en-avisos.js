// Maqueta 3D del mundo «Avisos y textos cortos» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Una calle con avisos:
// una puerta con su letrero (push, pull), tres lugares a donde se lleva cada aviso (la palabra que delata el lugar), dos buzones
// de regla e información; y un mercado de pueblo con su gente y sus cosas (persona, lugar o cosa), una línea de tiempo de una
// tienda (antes, ahora, después) y una oración cuyas palabras se unen con flechas (a quién apunta she o them).
TRES.escenas['icf-en-avisos'] = {
  titulo: 'Avisos en 3D: abre la puerta como dice el letrero, lleva cada aviso a su lugar y sigue las flechas de los pronombres',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { letrero: 'PULL', puerta: 0, aviso: 0, hechos: 0, sobres: 0, tienda: 0, unidos: {}, elegido: '' };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });

    // --- la puerta con su letrero ---
    const pta = c.pta = T.grupo(); mesa(pta);
    T.caja({ t: [6, 3.4, 0.3], c: 'gris', en: [0, 1.7, -1], dentro: pta, opac: 0.85 });
    c.bisagra = T.grupo({ en: [-0.8, 0, -0.85], dentro: pta });
    c.hoja = T.caja({ t: [1.6, 2.6, 0.12], c: 'c', en: [0.8, 1.3, 0], dentro: c.bisagra, redondo: 0.1 });
    T.esfera({ r: 0.08, c: 'oro', en: [1.4, 1.3, 0.12], dentro: c.bisagra });
    c.placa = T.caja({ t: [1.2, 0.5, 0.06], c: 'blanco', en: [0.8, 2, 0.1], dentro: c.bisagra });
    c.placaEtq = T.etiqueta('', { obj: c.placa, off: [0, 0, 0.1], cls: 'grande' });
    c.ptaEtq = T.etiqueta('', { obj: pta, off: [0, 4, 0], cls: 'grande' });

    // --- tres lugares: zoológico, droguería y bote ---
    const lug = c.lug = T.grupo(); mesa(lug);
    const zoo = T.grupo({ en: [-3.2, 0, -1.2], dentro: lug });
    for (let k = 0; k < 6; k++) T.cilindro({ r: 0.05, h: 1.6, c: 'gris', en: [-0.75 + k * 0.3, 0.8, 0.6], dentro: zoo });
    T.caja({ t: [1.8, 0.1, 1.4], c: 'gris', en: [0, 1.6, 0], dentro: zoo });
    T.esfera({ r: 0.3, c: 'oro', en: [0, 0.35, 0], dentro: zoo }); T.esfera({ r: 0.2, c: 'oro', en: [0, 0.8, 0.1], dentro: zoo });   // el mico
    const drog = T.grupo({ en: [0, 0, -1.2], dentro: lug });
    T.caja({ t: [1.8, 1.8, 1.4], c: 'blanco', en: [0, 0.9, 0], dentro: drog });
    T.caja({ t: [0.5, 0.15, 0.1], c: 'ok', en: [0, 1.4, 0.72], dentro: drog }); T.caja({ t: [0.15, 0.5, 0.1], c: 'ok', en: [0, 1.4, 0.72], dentro: drog });
    const bote = T.grupo({ en: [3.2, 0, -1.2], dentro: lug });
    T.caja({ t: [2.2, 0.15, 1.8], c: 'b', en: [0, 0.08, 0], opac: 0.7, dentro: bote });
    T.caja({ t: [1.4, 0.35, 0.6], c: 'a', en: [0, 0.35, 0], redondo: 0.4, dentro: bote });
    T.caja({ t: [0.3, 0.4, 0.2], c: 'oro', en: [0, 0.7, 0], dentro: bote });   // el chaleco salvavidas
    c.lugares = [zoo, drog, bote];
    ['zoo', 'drugstore', 'boat'].forEach((n, k) => T.etiqueta(n, { obj: c.lugares[k], off: [0, 2.3, 0], cls: 'num' }));
    c.carta = T.caja({ t: [2.2, 0.12, 1], c: 'blanco', en: [-4, 0.5, 1.6], redondo: 0.3, dentro: lug });
    c.cartaEtq = T.etiqueta('', { obj: c.carta, off: [0, 0.45, 0] });
    c.lugEtq = T.etiqueta('', { obj: lug, off: [0, 3.6, 0], cls: 'grande' });
    // --- el mercado del pueblo: la gente, el lugar y las cosas ---
    const merc = c.merc = T.grupo(); mesa(merc);
    c.plaza = T.cilindro({ r: 1.6, h: 0.1, c: 'gris', en: [0, 0.05, -0.6], dentro: merc });
    T.caja({ t: [1.8, 0.15, 1], c: 'c3', en: [0, 1, -1.2], dentro: merc }); T.caja({ t: [2, 0.1, 1.2], c: 'a', en: [0, 2, -1.2], dentro: merc });
    [-0.8, 0.8].forEach(x => T.cilindro({ r: 0.05, h: 2, c: 'gris', en: [x, 1, -1.2], dentro: merc }));
    c.campesino = T.grupo({ en: [-3, 0, 0], dentro: merc });
    T.cilindro({ r: 0.32, r2: 0.44, h: 1.1, c: 'd', en: [0, 0.55, 0], dentro: c.campesino });
    T.esfera({ r: 0.3, c: 'd1', en: [0, 1.4, 0], dentro: c.campesino });
    T.cilindro({ r: 0.5, r2: 0.45, h: 0.12, c: 'oro', en: [0, 1.7, 0], dentro: c.campesino });   // sombrero
    c.canasta = T.grupo({ en: [3, 0, 0.4], dentro: merc });
    T.cilindro({ r: 0.55, r2: 0.42, h: 0.55, c: 'n1', en: [0, 0.28, 0], dentro: c.canasta });
    T.toro({ r: 0.45, grosor: 0.04, c: 'gris', en: [0, 0.8, 0], dentro: c.canasta });
    [[-0.15, 0], [0.15, 0.05], [0, -0.15]].forEach(([x, z]) => T.esfera({ r: 0.16, c: 'b', en: [x, 0.6, z], dentro: c.canasta }));
    c.objs = { person: c.campesino, place: c.plaza, thing: c.canasta };
    c.mercEtq = T.etiqueta('', { obj: merc, off: [0, 3.5, 0], cls: 'grande' });

    // --- línea del tiempo de una tienda ---
    const lin = c.lin = T.grupo(); mesa(lin);
    T.caja({ t: [8.4, 0.12, 0.2], c: 'gris', en: [0, 0.2, 1.6], dentro: lin });
    [['before', -3.6], ['now', 0], ['the future', 3.6]].forEach(([n, x]) => { T.cilindro({ r: 0.12, h: 0.4, c: 'gris', en: [x, 0.3, 1.6], dentro: lin }); T.etiqueta(n, { en: [x, 0.2, 2.3], obj: lin, off: [x, 0.2, 2.3], cls: 'eje' }); });
    c.tiendas = [-2, 0, 2].map((x, k) => {
      const g = T.grupo({ en: [x, 0, -0.8], dentro: lin });
      T.caja({ t: [1.5, 1.3, 1.2], c: ['a', 'c', 'd'][k], en: [0, 0.65, 0], dentro: g });
      T.caja({ t: [1.7, 0.15, 1.4], c: 'gris', en: [0, 1.35, 0], dentro: g });
      return g;
    });
    c.linEtq = T.etiqueta('', { obj: lin, off: [0, 3.2, 0], cls: 'grande' });

    // --- una oración con pronombres que apuntan ---
    const ora = c.ora = T.grupo(); mesa(ora);
    c.palabras = {};
    [['The florist', 'c', -3.6, -1], ['sells', 'gris', -1.6, -1], ['roses', 'c', 0, -1], ['next to', 'gris', 1.6, -1], ['the truck.', 'c', 3.6, -1],
      ['She', 'a', -3, 1], ['wraps', 'gris', -1.3, 1], ['them', 'a', 0.3, 1], ['in paper.', 'gris', 2.2, 1]].forEach(([w, col, x, z]) => {
      const b = T.caja({ t: [Math.max(1.1, w.length * 0.17), 0.4, 0.7], c: col, en: [x, 0.3, z], redondo: 0.3, dentro: ora });
      T.etiqueta(w, { obj: b, off: [0, 0.45, 0] });
      c.palabras[w] = b;
    });
    c.oraEtq = T.etiqueta('', { obj: ora, off: [0, 2.8, 0], cls: 'grande' });

    function pinta() {
      c.placaEtq.texto(c.letrero);
      c.bisagra.rotation.y = c.puerta * 1.1;   // -1 la empuja hacia adentro, 1 la hala hacia ti
      c.ptaEtq.texto(c.puerta === 0 ? 'The door is closed.' : c.puerta < 0 ? 'Empujaste: push.' : 'Halaste: pull.');
      c.tiendas.forEach((g, k) => { T.ver(g, k <= c.tienda); });
      c.linEtq.texto(['Before, he had one shop.', 'Now he has two shops.', 'He will open a third shop.'][c.tienda]);
    }
    c.pinta = pinta;
    c.muestra = cual => ['pta', 'lug', 'merc', 'lin', 'ora'].forEach(n => T.ver(c[n], n === cual));
    pinta();
    return c;
  },
  actos: {
    'icf-en-avisos-1': {
      7: {
        invita: 'Mueve la puerta con el mando: hacia adentro para empujarla o hacia ti para halarla. Toca el letrero para cambiarlo. Abre la puerta como dice el letrero.',
        pon(T, c) {
          c.muestra('pta'); c.letrero = 'PULL'; c.puerta = 0; c.pinta(); T.camara([0, 4.5, 7.5], [0, 1.6, -0.8], 700);
          T.toca(c.placa, () => { c.letrero = c.letrero === 'PULL' ? 'PUSH' : 'PULL'; c.pinta(); });
          const pp = T.esfera({ r: 0.2, c: 'c1', en: [0, 0.2, 1.6] });
          T.arrastra(pp, { eje: 'x', de: -1, a: 1, paso: 1, valor: 0, nombre: 'Puerta', texto: v => ['empujar', 'cerrada', 'halar'][v + 1], mapa: v => v * 1.5, al: v => { c.puerta = v; c.pinta(); } });
        },
        meta: { cumple: c => (c.letrero === 'PUSH' && c.puerta === -1) || (c.letrero === 'PULL' && c.puerta === 1), bien: 'Push es empujar y pull es halar. Exit es la salida, entrance la entrada y free, gratis.', resuelve(c) { c.letrero = 'PULL'; c.puerta = 1; c.pinta(); } },
      },
      12: {
        invita: 'Lleva cada aviso con el mando hasta el lugar donde lo verías: el zoológico, la droguería o el bote. Busca la palabra que delata el lugar.',
        pon(T, c) {
          c.muestra('lug'); c.aviso = 0; c.hechos = 0; T.camara([0, 6, 8], [0, 1, 0], 700);
          const avisos = [['Fasten your life jacket.', 3], ['Do not feed the monkeys.', 1], ['Collect your medicine here.', 2]];
          c.cartaEtq.texto(avisos[0][0]); c.lugEtq.texto('¿Dónde lo verías?');
          const pa = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.2, 2.6] });
          T.arrastra(pa, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Aviso', texto: v => ['aquí', 'zoo', 'drugstore', 'boat'][v], mapa: v => -4 + v * 2.4, al: v => {
            c.carta.position.x = -4 + v * 2.4 + (v ? 0.8 : 0); c.carta.position.z = v ? 0 : 1.6;
            if (c.aviso >= avisos.length || v !== avisos[c.aviso][1]) return;
            c.hechos++; c.aviso++;
            c.lugEtq.texto(['', 'Life jacket: un chaleco salvavidas, en un bote.', 'Monkeys: micos, en un zoológico.', 'Medicine: remedios, en una droguería.'][c.hechos]);
            c.cartaEtq.texto(c.aviso < avisos.length ? avisos[c.aviso][0] : '¡Listo!');
          } });
        },
        meta: { cumple: c => c.hechos >= 3, bien: 'No hace falta entender todo el aviso: basta la palabra delatora. Life jacket, bote; monkeys, zoológico; medicine, droguería.', resuelve(c) { c.hechos = 3; c.aviso = 3; } },
      },
      19: {
        invita: 'Cada aviso que aparece te pide algo o solo te cuenta un dato. Toca el buzón donde va: RULE o INFORMATION.',
        pon(T, c) {
          c.muestra(''); c.sobres = 0;
          T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
          // dos buzones: regla e información
          const buzones = [['RULE', 'a', -2], ['INFORMATION', 'c', 2]].map(([n, col, x]) => {
            const b = T.caja({ t: [2, 1.2, 1.2], c: col, en: [x, 0.6, 1.3], opac: 0.8, redondo: 0.1 });
            T.etiqueta(n, { obj: b, off: [0, 1, 0], cls: 'grande' });
            b.userData.n = n; return b;
          }); T.camara([0, 6, 8], [0, 1, 0.8], 700);
          const avisos = [['Wear your helmet.', 'RULE'], ['The office is on the second floor.', 'INFORMATION'], ['No smoking.', 'RULE'], ['Lifts are closed today.', 'INFORMATION']];
          const tarjeta = T.caja({ t: [3.6, 0.12, 1], c: 'blanco', en: [0, 2.6, -0.6], redondo: 0.3, etq: avisos[0][0], etqOff: [0, 0.45, 0] });
          buzones.forEach(b => {
            T.toca(b, () => {
              if (c.sobres >= avisos.length) return;
              const [txt, tipo] = avisos[c.sobres];
              if (b.userData.n !== tipo) { T.dice(tipo === 'RULE' ? `«${txt}» te pide algo: mira el verbo del comienzo o el «No».` : `«${txt}» no te pide nada: solo cuenta un dato.`); return; }
              c.sobres++;
              T.caja({ t: [1.2, 0.06, 0.5], c: 'blanco', en: [b.position.x, 1.25 + c.sobres * 0.08, b.position.z] });
              if (c.sobres < avisos.length) tarjeta.userData.etq.texto(avisos[c.sobres][0]); else T.ver(tarjeta, false);
            });
          });
        },
        meta: { cumple: c => c.sobres >= 4, bien: 'Rule te pide hacer o no hacer algo: wear, no smoking. Information solo cuenta un dato: dónde está la oficina, qué está cerrado.', resuelve(c) { c.sobres = 4; } },
      },
    },
    'icf-en-avisos-2': {
      12: {
        invita: 'Cada descripción busca una persona, un lugar o una cosa del mercado. Lee la tarjeta de arriba y toca lo que describe.',
        pon(T, c) {
          c.muestra('merc'); c.hechos = 0; T.camara([0, 6, 8], [0, 1, 0], 700);
          const defs = [['This person grows food and sells it.', 'person', 'farmer'], ['You carry fruit in it.', 'thing', 'basket'], ['An open place in the middle of the town.', 'place', 'square']];
          c.mercEtq.texto(defs[0][0]);
          Object.entries(c.objs).forEach(([tipo, o]) => T.toca(o, () => {
            if (c.hechos >= defs.length) return;
            const [, t, n] = defs[c.hechos];
            if (tipo !== t) { T.dice(`La tarjeta busca ${t === 'person' ? 'una persona' : t === 'place' ? 'un lugar' : 'una cosa'}: mira cómo empieza.`); return; }
            T.dice(`${n}`); T.brillo(o, true, 'ok'); c.hechos++;
            c.mercEtq.texto(c.hechos < defs.length ? defs[c.hechos][0] : 'farmer, basket, square');
          }));
          Object.values(c.objs).forEach(o => T.brillo(o, false));
        },
        meta: { cumple: c => c.hechos >= 3, bien: '«This person» busca una persona, «you carry… in it» una cosa y «a place» un lugar. Con la clase ya descartas la mitad.', resuelve(c) { c.hechos = 3; } },
      },
      22: {
        invita: 'Esta es la historia de un tendero. Mueve el mando por la línea del tiempo y mira cómo cambia el verbo en cada momento.',
        pon(T, c) {
          c.muestra('lin'); c.tienda = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.8, 0.4], 700);
          const pt = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.45, 1.6] });
          T.arrastra(pt, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Momento', texto: v => ['before', 'now', 'the future'][v], mapa: v => -3.6 + v * 3.6, al: v => { c.tienda = v; c.pinta(); } });
        },
        meta: { cumple: c => c.tienda === 2, bien: 'Had es pasado: antes. Has es ahora. Will open anuncia el futuro: la tercera tienda todavía no existe.', resuelve(c) { c.tienda = 2; c.pinta(); } },
      },
      27: {
        invita: 'Toca un pronombre de la segunda oración, «She» o «them», y después toca la palabra de la primera a la que apunta. Une los dos.',
        pon(T, c) {
          c.muestra('ora'); c.unidos = {}; c.elegido = ''; c.oraEtq.texto('¿A quién apunta cada uno?'); T.camara([0, 6.5, 7], [0, 0.3, 0], 700);
          const bien = { She: 'The florist', them: 'roses' };
          ['She', 'them'].forEach(p => T.toca(c.palabras[p], () => { c.elegido = p; T.brillo(c.palabras[p], true, 'oro'); }));
          ['The florist', 'roses', 'the truck.'].forEach(w => T.toca(c.palabras[w], () => {
            const p = c.elegido; if (!p) { T.dice('Primero toca «She» o «them».'); return; }
            if (bien[p] !== w) { T.dice(p === 'She' ? '«She» pide una sola mujer.' : '«Them» pide varias cosas.'); return; }
            const a = c.palabras[p].position, b = c.palabras[w].position;
            T.flecha([a.x, 0.8, a.z - 0.3], [b.x, 0.8, b.z + 0.3], { c: 'oro', r: 0.05 });
            c.unidos[p] = true; T.brillo(c.palabras[p], false); c.elegido = '';
            c.oraEtq.texto(p === 'She' ? 'She = the florist' : 'them = the roses');
          }));
        },
        meta: { cumple: c => !!(c.unidos.She && c.unidos.them), bien: 'She es la florista, la única mujer nombrada; them son las rosas, varias cosas. Pon el nombre en su lugar y relee.', resuelve(c) { c.unidos = { She: true, them: true }; } },
      },
    },
  },
};
