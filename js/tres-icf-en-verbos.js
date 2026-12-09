// Maqueta 3D del mundo «Los verbos» (Inglés del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes: una tarima
// donde se sube gente (la -s de he y she, was o were), una máquina de verbos que les pega -ing, -ed o los cambia del todo, un
// calendario de la semana (always, usually, sometimes, never) y una línea del tiempo con tres paradas (in the past, usually,
// right now) sobre una cocina. Fichas que se tocan y oraciones que se rehacen solas.
TRES.escenas['icf-en-verbos'] = {
  titulo: 'Verbos en 3D: sube gente a la tarima, pasa verbos por la máquina, marca la semana y recorre la línea del tiempo',
  camara: { en: [0, 7, 9], mira: [0, 1, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 20 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { arriba: [], verbo: 'study', tiempo: 'presente', aux: '', dias: {}, ahora: false, hechos: {}, punto: 0, puestas: 0, neg: false };
    const mesa = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const persona = (g, en, col) => {
      const p = T.grupo({ en, dentro: g });
      T.cilindro({ r: 0.3, r2: 0.42, h: 1.1, c: col, en: [0, 0.55, 0], dentro: p });
      T.esfera({ r: 0.3, c: col + '1', en: [0, 1.4, 0], dentro: p });
      return p;
    };

    // --- la tarima ---
    const tar = c.tar = T.grupo(); mesa(tar);
    T.cilindro({ r: 1.9, h: 0.3, c: 'a3', en: [0, 0.15, 0.6], dentro: tar });
    T.caja({ t: [8.6, 0.25, 0.9], c: 'gris', en: [0, 0.12, -2.1], dentro: tar });
    c.gentes = [['yo', 'd', -3], ['tú', 'b', -1], ['Laura', 'c', 1], ['Diego', 'a', 3]].map(([n, col, x]) => {
      const g = persona(tar, [x, 0.25, -2.1], col);
      T.etiqueta(n, { obj: g, off: [0, 2.05, 0] }); g.userData.n = n; g.userData.x = x; return g;
    });
    c.tarEtq = T.etiqueta('', { obj: tar, off: [0, 3.4, 0.6], cls: 'grande' });
    c.pron = () => {
      const s = c.arriba;
      if (!s.length) return '';
      if (s.includes('yo')) return s.length === 1 ? 'I' : 'we';
      if (s.includes('tú')) return 'you';   // tú, o tú con otros (ustedes)
      if (s.length > 1) return 'they';
      return s[0] === 'Diego' ? 'he' : 'she';
    };
    c.tarima = () => c.gentes.forEach(g => T.toca(g, () => {
      const n = g.userData.n, i = c.arriba.indexOf(n);
      if (i >= 0) c.arriba.splice(i, 1); else c.arriba.push(n);
      c.gentes.forEach(o => { const j = c.arriba.indexOf(o.userData.n); T.anima(o, { en: j >= 0 ? [(j - (c.arriba.length - 1) / 2) * 1.1, 0.3, 0.6] : [o.userData.x, 0.25, -2.1] }, 500, { resorte: true }); });
      c.pinta();
    }));
    c.bajaTodos = () => { c.arriba = []; c.gentes.forEach(o => o.position.set(o.userData.x, 0.25, -2.1)); };

    // --- la máquina de verbos ---
    const maq = c.maq = T.grupo(); mesa(maq);
    T.caja({ t: [2.4, 2, 1.8], c: 'a3', en: [0, 1, -0.6], dentro: maq, redondo: 0.1 });
    T.caja({ t: [0.9, 0.7, 0.1], c: 'b', en: [-1.2, 0.9, -0.6], rot: [0, Math.PI / 2, 0], brillo: 'b', dentro: maq });
    T.caja({ t: [0.9, 0.7, 0.1], c: 'd', en: [1.2, 0.9, -0.6], rot: [0, Math.PI / 2, 0], brillo: 'd', dentro: maq });
    c.engranes = [-0.5, 0.5].map(x => T.toro({ r: 0.35, grosor: 0.1, c: 'oro', en: [x, 2.2, -0.6], dentro: maq }));
    c.maqRot = T.etiqueta('', { obj: maq, off: [0, 2.9, -0.6], cls: 'grande' });
    c.maqEtq = T.etiqueta('', { obj: maq, off: [0, 3.6, -0.6] });

    // --- el calendario de la semana ---
    const cal = c.cal = T.grupo(); mesa(cal);
    c.diasP = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, k) => {
      const b = T.caja({ t: [1.1, 0.2, 1.3], c: 'blanco', en: [-3.6 + k * 1.2, 0.1, 0], redondo: 0.2, dentro: cal });
      T.etiqueta(d, { obj: b, off: [0, 0.3, 0.75], cls: 'num' });
      b.userData.fruta = T.esfera({ r: 0.26, c: 'd', en: [0, 0.38, 0], dentro: b });
      b.userData.d = d; return b;
    });
    c.calEtq = T.etiqueta('', { obj: cal, off: [0, 2.4, 0], cls: 'grande' });

    // --- la línea del tiempo con su cocina ---
    const lin = c.lin = T.grupo(); mesa(lin);
    T.caja({ t: [8.4, 0.12, 0.2], c: 'gris', en: [0, 0.2, 1.8], dentro: lin });
    [['in the past', -3.6], ['usually', 0], ['right now', 3.6]].forEach(([n, x]) => { T.cilindro({ r: 0.12, h: 0.4, c: 'gris', en: [x, 0.3, 1.8], dentro: lin }); T.etiqueta(n, { obj: lin, off: [x, 0.2, 2.5], cls: 'eje' }); });
    c.cocinera = persona(lin, [-0.8, 0, -1], 'c');
    T.caja({ t: [1.4, 0.9, 1], c: 'blanco', en: [0.8, 0.45, -1], dentro: lin });   // estufa
    c.olla = T.cilindro({ r: 0.35, h: 0.4, c: 'gris', en: [0.8, 1.1, -1], dentro: lin });
    c.vapor = T.particulas(10, { r: 0.06, c: 'blanco', dentro: lin, mueve: (p, t, k) => { const y = (t * 0.7 + k * 0.13) % 1.3; p.set(0.8 + Math.sin(t * 2 + k) * 0.15, c.ahora ? 1.4 + y : -9, -1); } });
    c.linEtq = T.etiqueta('', { obj: lin, off: [0, 3.2, 0], cls: 'grande' });

    function pinta() {
      // tarima
      const p = c.pron();
      if (c.tiempo === 'presente') {
        const v = c.verbo, tres = p === 'he' || p === 'she';
        const s = tres ? (v === 'study' ? 'studies' : v + 's') : v;
        c.tarEtq.texto(p ? `${p[0].toUpperCase() + p.slice(1)} ${s} English.` : 'Sube a alguien a la tarima');
      } else {
        const f = p === 'I' || p === 'he' || p === 'she' ? 'was' : 'were';
        c.tarEtq.texto(p ? `${p[0].toUpperCase() + p.slice(1)} ${f} at the farm yesterday.` : 'Sube a alguien a la tarima');
      }
      // calendario
      const n = c.diasP.filter(b => c.dias[b.userData.d]).length;
      c.diasP.forEach(b => T.ver(b.userData.fruta, !!c.dias[b.userData.d]));
      c.frec = n === 7 ? 'always' : n >= 5 ? 'usually' : n >= 1 ? 'sometimes' : 'never';
      c.calEtq.texto(`Lina ${c.frec} eats fruit. · ${n} de 7`);
    }
    c.pinta = pinta;
    c.muestra = cual => ['tar', 'maq', 'cal', 'lin'].forEach(n => T.ver(c[n], n === cual));
    // la máquina: cada ficha que se toca entra por la izquierda y sale cambiada por la derecha
    c.maquina = (lista, regla) => {
      c.hechos = {};
      lista.forEach(([v, sale, dice], k) => {
        const casa = [-4.2 + (k % 2) * 1.4, 0.35, 1.4 + Math.floor(k / 2) * 0.9];
        const b = T.caja({ t: [1.2, 0.4, 0.6], c: 'b', en: casa, redondo: 0.3, etq: v, etqOff: [0, 0.45, 0] });
        T.toca(b, () => {
          if (c.hechos[v]) return;
          c.hechos[v] = true;
          c.engranes.forEach((g, j) => T.anima(g, { rot: [0, 0, g.rotation.z + (j ? -1 : 1) * Math.PI * 2] }, 900));
          T.anima(b, { en: [-1.6, 0.9, -0.6] }, 500).then(() => {
            b.userData.etq.texto(sale); T.color(b, 'd');
            return T.anima(b, { en: [2.4 + (k % 2) * 1.4, 0.35, 0.6 + Math.floor(k / 2) * 0.9] }, 700, { resorte: true });
          });
          c.maqRot.texto(`${v} → ${sale}`); c.maqEtq.texto(dice);
        });
      });
      c.maqRot.texto(regla); c.maqEtq.texto('');
    };
    pinta();
    return c;
  },
  actos: {
    'icf-en-verbos-1': {
      13: {
        invita: 'Toca a las personas para subirlas a la tarima o bajarlas, y lee la oración. Fíjate en el verbo «study»: ¿con quién le aparece algo al final?',
        pon(T, c) { c.muestra('tar'); c.tiempo = 'presente'; c.verbo = 'study'; c.bajaTodos(); c.pinta(); c.tarima(); T.camara([0, 6.5, 9], [0, 1, 0], 700); },
        meta: { cumple: c => ['he', 'she'].includes(c.pron()), bien: 'Con una sola persona que no eres tú ni yo, he o she, el verbo cambia: she studies. La «y» tras consonante se vuelve «ies».', resuelve(c) { c.arriba = ['Laura']; c.pinta(); } },
      },
      21: {
        invita: 'La oración dice «She dances.». Para preguntar, toca una de las fichas Do o Does y mira qué le pasa al verbo. Arma la pregunta correcta.',
        pon(T, c) {
          c.muestra('tar'); c.bajaTodos(); c.aux = ''; c.tarEtq.texto(''); T.camara([0, 6, 8.5], [0, 1, 0.8], 700);
          const fr = T.etiqueta('She dances.', { en: [0, 2.6, 0.6], cls: 'grande' });
          [['Do', 'c', -1.6], ['Does', 'a', 1.6]].forEach(([w, col, x]) => {
            const b = T.caja({ t: [1.4, 0.45, 0.7], c: col, en: [x, 0.6, 1.9], redondo: 0.3, etq: w, etqOff: [0, 0.5, 0] });
            T.toca(b, () => {
              c.aux = w;
              fr.texto(w === 'Does' ? 'Does she dance?' : 'Do she dance?');
              T.dice(w === 'Does' ? 'Does ya lleva la marca de una sola persona: el verbo se queda sin -s.' : '«Do» es para I, you, we y they; ella es una sola persona.');
            });
          });
        },
        meta: { cumple: c => c.aux === 'Does', bien: 'Con he, she o it la pregunta empieza con «Does», y el verbo ya no lleva -s: Does she dance? Yes, she does.', resuelve(c) { c.aux = 'Does'; } },
      },
      32: {
        invita: 'Lina come fruta algunos días. Toca los días de la semana para marcarlos o desmarcarlos y lee la palabra de frecuencia. Haz que diga «usually».',
        pon(T, c) {
          c.muestra('cal'); c.dias = { Mon: true, Wed: true }; c.pinta(); T.camara([0, 6, 6.5], [0, 0.4, 0], 700);
          c.diasP.forEach(b => T.toca(b, () => { c.dias[b.userData.d] = !c.dias[b.userData.d]; c.pinta(); }));
        },
        meta: { cumple: c => c.frec === 'usually', bien: 'Cinco o seis días de siete es casi siempre: usually. Los siete, always; unos pocos, sometimes; ninguno, never.', resuelve(c) { c.dias = { Mon: true, Tue: true, Wed: true, Thu: true, Fri: true }; c.pinta(); } },
      },
    },
    'icf-en-verbos-2': {
      7: {
        invita: 'La cocinera cocina todos los días. Toca el reloj para pasar de «every day» a «right now» y mira cómo cambia la oración.',
        pon(T, c) {
          c.muestra('lin'); c.ahora = false; c.linEtq.texto('She cooks every day.'); T.camara([0, 4.5, 7], [0, 1.2, -0.6], 700);
          const reloj = T.cilindro({ r: 0.5, h: 0.15, c: 'blanco', en: [2.8, 1.6, -1], rot: [Math.PI / 2, 0, 0], etq: 'every day', etqOff: [0, 0.8, 0] });
          T.toca(reloj, () => {
            c.ahora = !c.ahora;
            reloj.userData.etq.texto(c.ahora ? 'right now' : 'every day');
            c.linEtq.texto(c.ahora ? 'She is cooking right now.' : 'She cooks every day.');
          });
        },
        meta: { cumple: c => c.ahora, bien: 'Lo que pasa en este momento se dice con am, is o are y el verbo con -ing: she is cooking. La costumbre va sin -ing: she cooks.', resuelve(c) { c.ahora = true; } },
      },
      14: {
        invita: 'Toca cada verbo para pasarlo por la máquina del -ing y mira cómo sale. Fíjate en lo que le pasa a cada final.',
        pon(T, c) {
          c.muestra('maq'); T.camara([0, 5.5, 8], [0, 1, 0.4], 700);
          c.maquina([['read', 'reading', 'Lo normal: se suma -ing.'], ['open', 'opening', 'Se suma -ing y ya.'], ['run', 'running', 'Vocal y consonante al final: se dobla la n.'], ['drive', 'driving', 'Termina en e: la e se va.']], 'verbo + -ing');
        },
        meta: { cumple: c => ['read', 'open', 'run', 'drive'].every(v => c.hechos[v]), bien: 'Casi siempre se suma -ing: reading. Run dobla la n, running, y drive pierde la e, driving.', resuelve(c) { c.hechos = { read: true, open: true, run: true, drive: true }; } },
      },
      24: {
        invita: 'Cada tarjeta dice algo de la cocinera. Lleva el punto por la línea del tiempo hasta donde va cada oración: in the past, usually o right now.',
        pon(T, c) {
          c.muestra('lin'); c.ahora = false; c.puestas = 0; T.camara([0, 5, 8], [0, 1, 0.6], 700);
          const tarj = [['She is cooking at the moment.', 2], ['She cooked rice yesterday.', 0], ['She cooks every afternoon.', 1]];
          c.linEtq.texto(tarj[0][0]);
          const pt = T.esfera({ r: 0.24, c: 'oro', en: [0, 0.45, 1.8] });
          T.arrastra(pt, { eje: 'x', de: 0, a: 2, paso: 1, valor: 1, nombre: 'Momento', texto: v => ['in the past', 'usually', 'right now'][v], mapa: v => -3.6 + v * 3.6, al: v => {
            c.ahora = v === 2;
            if (c.puestas >= tarj.length || v !== tarj[c.puestas][1]) return;
            c.puestas++;
            T.dice(['', 'Is + -ing: ahora mismo.', 'Cooked, con -ed: ya pasó.', 'Cooks y every afternoon: costumbre.'][c.puestas]);
            c.linEtq.texto(c.puestas < tarj.length ? tarj[c.puestas][0] : 'past · usually · right now');
          } });
        },
        meta: { cumple: c => c.puestas >= 3, bien: 'La forma del verbo te ubica: cooked es pasado, cooks es costumbre e is cooking es ahora mismo.', resuelve(c) { c.puestas = 3; } },
      },
    },
    'icf-en-verbos-3': {
      5: {
        invita: 'Ahora hablamos de ayer. Sube y baja gente de la tarima y mira qué palabra aparece: was o were. ¿Cuándo sale «were»?',
        pon(T, c) { c.muestra('tar'); c.tiempo = 'pasado'; c.bajaTodos(); c.pinta(); c.tarima(); T.camara([0, 6.5, 9], [0, 1, 0], 700); },
        meta: { cumple: c => ['you', 'we', 'they'].includes(c.pron()), bien: 'Was va con I, he, she e it; were con you, we y they. Es el pasado de am, is y are.', resuelve(c) { c.arriba = ['Laura', 'Diego']; c.pinta(); } },
      },
      14: {
        invita: 'Ahora la máquina pega -ed. Toca cada verbo para pasarlo y mira cómo cambia la escritura según el final de cada uno.',
        pon(T, c) {
          c.muestra('maq'); T.camara([0, 5.5, 8], [0, 1, 0.4], 700);
          c.maquina([['help', 'helped', 'Lo normal: se suma -ed.'], ['live', 'lived', 'Termina en e: solo una d.'], ['try', 'tried', 'Consonante y y: queda -ied.'], ['stop', 'stopped', 'Consonante, vocal, consonante: se dobla la p.']], 'verbo + -ed');
        },
        meta: { cumple: c => ['help', 'live', 'try', 'stop'].every(v => c.hechos[v]), bien: 'Helped, lived, tried, stopped: el -ed se acomoda al final del verbo, y vale igual para todas las personas.', resuelve(c) { c.hechos = { help: true, live: true, try: true, stop: true }; } },
      },
      18: {
        invita: 'Estos verbos se resisten a la máquina del -ed. Toca cada uno y mira qué sale por el otro lado.',
        pon(T, c) {
          c.muestra('maq'); T.camara([0, 5.5, 8], [0, 1, 0.4], 700);
          c.maquina([['go', 'went', '«Goed» no existe: go pasa a went.'], ['eat', 'ate', 'Eat pasa a ate.'], ['buy', 'bought', 'Buy pasa a bought.'], ['see', 'saw', 'See pasa a saw.']], 'verbo + ¿-ed?');
        },
        meta: { cumple: c => ['go', 'eat', 'buy', 'see'].every(v => c.hechos[v]), bien: 'Los irregulares tienen pasado propio, sin -ed: went, ate, bought, saw. Hay que aprenderlos de a uno.', resuelve(c) { c.hechos = { go: true, eat: true, buy: true, see: true }; } },
      },
      26: {
        invita: 'La oración dice «He called.». Toca la ficha «didn\'t» para negarla, y otra vez para quitarla. Mira qué le pasa al verbo.',
        pon(T, c) {
          c.muestra('tar'); c.bajaTodos(); c.neg = false; c.tarEtq.texto(''); T.camara([0, 6, 8.5], [0, 1, 0.8], 700);
          const fr = T.etiqueta('He called.', { en: [0, 2.6, 0.6], cls: 'grande' });
          const b = T.caja({ t: [1.6, 0.45, 0.7], c: 'bad', en: [0, 0.6, 1.9], redondo: 0.3, etq: "didn't", etqOff: [0, 0.5, 0] });
          T.toca(b, () => { c.neg = !c.neg; fr.texto(c.neg ? "He didn't call." : 'He called.'); T.dice(c.neg ? 'Didn\'t ya dice que es pasado: el verbo vuelve a su forma normal.' : 'Sin did, el pasado va en el verbo: called.'); });
        },
        meta: { cumple: c => c.neg, bien: 'En pasado se niega con didn\'t, y el verbo va en su forma normal: he didn\'t call, nunca «didn\'t called».', resuelve(c) { c.neg = true; } },
      },
    },
  },
};
