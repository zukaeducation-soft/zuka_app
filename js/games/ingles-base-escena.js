// Preicfes · Inglés · mundo base «Primeros Pasos» (spec 2026-11-30-preicfes-en-base): huecos de gramática sobre la hoja y tres
// escenas que se mueven (un número, un reloj y un gato que cambia de lugar). Ninguna dice la respuesta mientras se responde.
// Va después de hoja-kit.js, conteo-escena.js y proposiciones-escena.js.
//   llena-hueco    params { lineas: [[antes, después]], fichas, va, mira, doc }
//   numero-ingles  params { n }                       v { t, u }  decenas y unidades
//   reloj-ingles   params { h, m }                    v { h, m }  hora y minutos
//   pon-gato       params { meta: 'on' | 'under' | 'next' | 'in' }   v { p }
(() => {
  const { esc, completo, zona, zonas } = HOJA;
  zonas('llena-hueco', {
    rot: (p, i) => `hueco ${i + 1}`,
    escena: p => `<div class="hj-pares">${p.lineas.map(([a, b], i) => `<p>${esc(a)} ${zona(i, '…', 'en-linea', `hueco ${i + 1}`)} ${esc(b)}</p>`).join('')}</div>${completo(p.docs || p.doc)}`,
    ayuda: 'Lleva a cada hueco la palabra que completa la oración. Sobran fichas.',
  });

  // ------------------------------------------------------------------------------------------------------ el número
  XG.figura('numero-ingles', {
    ini: () => ({ t: 0, u: 0 }), alto: () => 236, ms: 1000, pie: 'Mueve las decenas y las unidades.',
    manijas: () => [{ k: 't', min: 0, max: 9, paso: 1, et: 'decenas' }, { k: 'u', min: 0, max: 9, paso: 1, et: 'unidades' }],
    ok: (v, p) => v.t * 10 + v.u === p.n, sol: p => ({ t: Math.floor(p.n / 10), u: p.n % 10 }), texto: p => `Es el ${p.n}`,
    dib(v, K, p, f) {
      let h = K.r(96, 12, 66, 88, 'fc', 10) + K.r(178, 12, 66, 88, 'fc', 10) + K.t(129, 70, v.t, 'B') + K.t(211, 70, v.u, 'B');
      return h + (f >= 1 ? K.t(170, 128, v.t * 10 + v.u === p.n ? 'ese es' : 'no es ese', `s ${v.t * 10 + v.u === p.n ? 'to' : 'tg'}`) : '');
    },
    lee: v => `${v.t * 10 + v.u}`,
    aviso: (v, p) => (v.t === p.n % 10 && v.u === Math.floor(p.n / 10) ? 'Las cifras quedaron al revés: en inglés se dicen primero las decenas.' : v.t !== Math.floor(p.n / 10) ? 'Revisa la primera palabra: dice las decenas.' : 'Revisa la última palabra: dice las unidades.'),
    bien: (v, p) => `Armaste el ${p.n}.`,
  });

  // ------------------------------------------------------------------------------------------------------ el reloj
  const reloj = (K, h, m) => {
    let s = K.c(170, 96, 84, 'fc');
    for (let i = 1; i <= 12; i++) { const [x, y] = K.at(170, 96, 68, 90 - i * 30); s += K.t(x, y + 4, i, 's tm'); }
    s += K.l(170, 96, ...K.at(170, 96, 40, 90 - ((h % 12) + m / 60) * 30), 'la gr') + K.l(170, 96, ...K.at(170, 96, 56, 90 - m * 6), 'lg gr');
    return s + K.c(170, 96, 4, 'fA');
  };
  const dice = v => `${v.h}:${String(v.m).padStart(2, '0')}`;
  XG.figura('reloj-ingles', {
    ini: () => ({ h: 12, m: 0 }), alto: () => 288, ms: 1200, pie: 'Mueve la hora y los minutos.',
    manijas: () => [{ k: 'h', min: 1, max: 12, paso: 1, et: 'hora (aguja corta)' }, { k: 'm', min: 0, max: 55, paso: 5, et: 'minutos (aguja larga)' }],
    ok: (v, p) => v.h === p.h && v.m === p.m, sol: p => ({ h: p.h, m: p.m }), texto: p => `Son las ${dice(p)}`,
    dib(v, K, p, f) { return reloj(K, v.h, v.m) + (f >= 1 ? K.t(300, 24, v.h === p.h && v.m === p.m ? 'esa es' : 'no es esa', `s ${v.h === p.h && v.m === p.m ? 'to' : 'tg'}`, 'end') : ''); },
    lee: v => dice(v),
    aviso: (v, p) => (v.m !== p.m ? (p.m === 30 ? 'Revisa los minutos: «half» es la media hora.' : p.m === 15 ? 'Revisa los minutos: «quarter» son quince.' : 'Revisa los minutos.') : 'Los minutos están bien: revisa la hora.'),
    bien: (v, p) => `Marcaste las ${dice(p)}.`,
  });

  // ------------------------------------------------------------------------------------------------------ el gato
  const LUGAR = ['on', 'under', 'next', 'in'];
  const SITIO = [[160, 78], [160, 150], [272, 150], [56, 134]], CASA = [170, 26];
  const sitio = i => SITIO[i] || CASA;
  const gato = (K, x, y) => K.p([[x - 13, y - 12], [x - 10, y - 24], [x - 3, y - 15]], 'fg') + K.p([[x + 13, y - 12], [x + 10, y - 24], [x + 3, y - 15]], 'fg') + K.c(x, y - 6, 14, 'fg') + K.c(x - 5, y - 9, 1.8, 'fk') + K.c(x + 5, y - 9, 1.8, 'fk') + K.l(x - 4, y - 1, x + 4, y - 1, 'lm');
  const NOMBRE = { on: 'on the table', under: 'under the table', next: 'next to the table', in: 'in the box' };
  XG.figura('pon-gato', {
    ini: () => ({ p: -1 }), alto: () => 196, ms: 1000, pie: 'Arrastra el gato a su lugar.',
    manijas: () => [{ k: 'p', min: -1, max: 3, paso: 1, r: 18, en: v => sitio(v.p).map((c, i) => c - (i ? 6 : 0)),
      de: (x, y) => { let best = -1, d = 1e9; [CASA, ...SITIO].forEach((s, i) => { const q = Math.hypot(s[0] - x, s[1] - 6 - y); if (q < d) { d = q; best = i - 1; } }); return best; } }],
    ok: (v, p) => v.p === LUGAR.indexOf(p.meta), sol: p => ({ p: LUGAR.indexOf(p.meta) }), texto: p => `The cat is ${NOMBRE[p.meta]}`,
    dib(v, K, p, f) {
      // Mesa, caja y piso; el gato va donde está la manija.
      let h = K.l(10, 168, 330, 168, 'lm') + K.r(100, 86, 120, 10, 'fa', 3) + K.l(110, 96, 110, 168, 'la gr') + K.l(210, 96, 210, 168, 'la gr');
      h += gato(K, ...sitio(v.p));
      h += K.r(24, 134, 64, 34, 'fc', 4) + K.t(56, 186, 'box', 's tm') + K.t(160, 186, 'table', 's tm');
      return h + (f >= 1 ? K.t(330, 20, v.p === LUGAR.indexOf(p.meta) ? 'ahí es' : 'ahí no es', `s ${v.p === LUGAR.indexOf(p.meta) ? 'to' : 'tg'}`, 'end') : '');
    },
    lee: v => (v.p < 0 ? '' : 'gato puesto'),
    aviso: (v, p) => ({ on: '«On» es encima, tocando la superficie.', under: '«Under» es debajo.', next: '«Next to» es al lado.', in: '«In» es dentro de algo.' }[p.meta]),
    bien: (v, p) => `The cat is ${NOMBRE[p.meta]}.`,
  });
})();
