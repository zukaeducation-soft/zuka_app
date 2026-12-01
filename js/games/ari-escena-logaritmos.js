// Juegos del mundo ari-logaritmos de Aritmética (spec 2026-12-01-aritmetica-mundos), sobre XG.figura, XG.rotula, XG.marca y
// XG.tiros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se eligió.
//   lg-dobla-papel    params { meta, max }                                   v { k }     dobleces para llegar a las capas pedidas
//   lg-arma-frase     params { pot, metas: [base, número, exponente], fichas, por }       escribir una potencia como logaritmo
//   lg-regla-diez     params { marcas: [k…], metas: [número…], fichas }                   cada número en la marca de su logaritmo
//   lg-ascensor       params { b, t, e, min, max }                           v { e }     el piso (exponente) de un número
//   lg-entre-dos      params { b, x, max }                                   v { k }     entre qué enteros cae un logaritmo
//   lg-valen          params { t, cartas: [[texto, va, aviso]], ok, falta }               tocar las expresiones que valen lo pedido
//   lg-salta-potencias params { max, tiros: [{ q, b, x, r }] }                            saltos de × b desde 1 (en movimiento)
//   lg-junta-factores params { b, m, n, max }                                v { r }     logaritmo de un producto
//   lg-tacha-factores params { b, m, n, max }                                v { r }     logaritmo de un cociente
//   lg-copia-grupos   params { b, base, n, e, max }                          v { g, c }  logaritmo de una potencia
//   lg-un-solo-log    params { filas: [{ t, b, op }], metas, fichas }                     juntar dos logaritmos en uno
//   lg-regla-dato     params { x, d, saltos: [[décimas, rótulo]], trampas? } v { d }     un logaritmo a partir de log 2 ≈ 0.3
//   lg-expande        params { ex, t: [3 términos], metas, fichas, mira, ok }             separar con las tres leyes
//   lg-lanza-leyes    params { max, tiros: [{ q, r, c }] }                                resultados con las leyes (en movimiento)
//   lg-tres-preguntas params { q: [3], tipo: [3], metas, fichas, mira, por }              potencia, raíz y logaritmo
//   lg-camino-vuelta  params { cadenas: [[ini, ida, medio]], metas, fichas, mira, ok }    la operación que devuelve al inicio
//   lg-parte-raiz     params { b, n, e, r, rad, max }                        v { k }     logaritmo de una raíz
//   lg-capas          params { partes: [a, b, c], metas: [5], fichas, mira, ok }          a + b · c por capas
//   lg-dentro-primero params { capas: [[texto, valor]…] de afuera a adentro, r, max, trampas? } v { r }
//   lg-hueco-justo    params { f: 'raiz' | 'cuadrado' | 'log2', opciones, k: [texto, valor], op: '+' | '−', T }  v { i }
//   lg-linea-mala     params { ex, lineas, mala, mira, ok }                               tocar la primera línea equivocada
//   lg-lanza-mezcla   params { max, tiros: [{ q, r, c }] }                                expresiones mezcladas (en movimiento)
{
  const R = Math.round;
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const milT = n => mil(n).replace(/ /g, '\\,');
  const M = n => String(n).replace('-', '−');
  const SUB = n => [...String(n)].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
  const LOG = b => (b === 10 ? 'log' : `log${SUB(b)}`);
  const LT = b => (b === 10 ? '\\log' : `\\log_{${b}}`);
  const clip = x => Math.max(0, Math.min(1, x));
  const por = (b, n) => (n > 0 ? Array(n).fill(b).join(' · ') : '1');
  const veces = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  // Fila de n fichas cuadradas centrada en cx; cada una con su rótulo.
  const fila = (K, cx, y, n, w, t, cls) => Array.from({ length: n }, (_, i) => {
    const x = cx - (n * w) / 2 + i * w;
    return K.r(x + 1, y, w - 2, 20, typeof cls === 'function' ? cls(i) : cls, 4) + (t ? K.t(x + w / 2, y + 14, t, 's') : '');
  }).join('');

  // ================================================================================== lección 1 · qué es un logaritmo
  const doblesDe = p => R(Math.log2(p.meta));
  XG.figura('lg-dobla-papel', {
    ini: () => ({ k: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'dobleces' }],
    ok: (v, p) => 2 ** v.k === p.meta, sol: p => ({ k: doblesDe(p) }),
    texto: p => `$\\log_2 ${p.meta} = ${doblesDe(p)}$, porque $2^{${doblesDe(p)}} = ${p.meta}$`,
    alto: () => 250, ms: 1900, pie: 'Mueve la perilla: cada paso es un doblez más.',
    dib(v, K, p, f) {
      const k = R(v.k);
      let h = K.t(170, 22, `hay que llegar a ${p.meta} capas`, 'ta');
      if (!(f > 0)) {   // la hoja se ve cada vez más pequeña; las capas no se cuentan todavía
        const w = 220 / 2 ** Math.ceil(k / 2), a = 104 / 2 ** Math.floor(k / 2);
        h += K.r(60, 40, 220, 104, 'fn d', 4) + K.r(170 - w / 2, 92 - a / 2, w, a, 'fa', 3);
        h += K.t(170, 166, `la hoja, con ${veces(k, 'doblez', 'dobleces')}`, 's tm') + K.t(170, 184, '¿cuántas capas quedan?', 's tm');
        return h;
      }
      const i = Math.floor(clip(f) * k + 1e-6), n = 2 ** i, bien = n === p.meta;
      if (n <= 32) for (let j = 0; j < n; j++) h += K.r(80, 144 - (j + 1) * (104 / n), 180, Math.max(1, 104 / n - 1), j % 2 ? 'fa' : 'fg', 1);
      else h += K.r(80, 40, 180, 104, 'fA', 3) + K.t(170, 98, 'muchas capas', 'b');
      h += K.t(170, 166, `capas: ${n}`, f >= 1 && bien ? 'b to' : 'b tg');
      h += K.t(170, 186, i ? (i <= 6 ? `${por(2, i)} = ${n}` : `${veces(i, 'doblez', 'dobleces')} de × 2`) : 'sin doblar: 1 capa', 's tm');
      return h;
    },
    lee: v => `$2^{${R(v.k)}} = ${2 ** R(v.k)}$`,
    aviso: (v, p) => (2 ** v.k < p.meta ? `Con ${veces(v.k, 'doblez', 'dobleces')} quedan ${2 ** v.k} capas: todavía faltan dobleces.` : `Con ${veces(v.k, 'doblez', 'dobleces')} quedan ${2 ** v.k} capas: te pasaste.`),
    bien: (v, p) => `${veces(doblesDe(p), 'doblez', 'dobleces')} dan ${p.meta} capas: log₂ ${p.meta} = ${doblesDe(p)}.`,
  });
  ariGuia('lg-dobla-papel', 'figura');

  // Una potencia a la vista y el logaritmo con tres huecos: la base (abajo), el número y lo que vale.
  XG.rotula('lg-arma-frase', {
    slots: () => [{ x: 96, y: 118, w: 40, h: 34 }, { x: 170, y: 94, w: 78, h: 38 }, { x: 276, y: 94, w: 48, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 192,
    texto: p => `$\\log_{${p.metas[0]}} ${p.metas[1].replace(/ /g, '\\,')} = ${p.metas[2]}$`,
    fondo: (K, p, f) => K.r(70, 8, 200, 40, 'fc', 10) + K.t(170, 36, p.pot, 'b ta') + K.t(48, 102, 'log', 'B') + K.t(230, 101, '=', 'b')
      + K.t(96, 154, 'base', 's tm') + K.t(170, 136, 'número', 's tm') + K.t(276, 136, 'vale', 's tm') + K.f(f, K.t(170, 182, p.por, 's ta')),
    aviso: (q, p) => (q[0][0] !== p.metas[0] ? 'El número pequeño de abajo es la base: el que se multiplica por sí mismo.'
      : q[1][0] !== p.metas[1] ? 'Al lado de «log» va el número al que se quiere llegar: el resultado de la potencia.'
        : 'Lo que vale un logaritmo es el exponente de la potencia.'),
    bien: p => `${p.por}.`,
  });
  ariGuia('lg-arma-frase', 'rotula');

  // Una regla marcada con el valor del logaritmo (base 10): se cuelga cada número en su marca.
  const MX = k => 44 + k * 42;
  XG.rotula('lg-regla-diez', {
    slots: p => p.marcas.map(k => ({ x: MX(k), y: 116, w: 72, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: () => 176,
    texto: p => p.metas.map((m, i) => `$\\log ${m.replace(/ /g, '\\,')} = ${p.marcas[i]}$`).join('; '),
    fondo(K, p, f) {
      let h = K.t(170, 18, 'cada marca es el valor de log (base 10)', 's tm') + K.l(30, 56, 310, 56, 'gr');
      for (let k = 0; k <= 6; k++) h += K.l(MX(k), 50, MX(k), 62, p.marcas.includes(k) ? 'la gr' : 'lm') + K.t(MX(k), 42, k, p.marcas.includes(k) ? 'b ta' : 's tm');
      for (const k of p.marcas) h += K.l(MX(k), 62, MX(k), 96, 'la d') + K.f(f, K.t(MX(k), 158, `10${'⁰¹²³⁴⁵⁶'[k]}`, 'b ta'));
      return h + K.t(170, 173, 'los números', 's tm');
    },
    aviso(q, p) { const i = p.metas.findIndex((m, k) => q[k][0] !== m), k = p.marcas[i]; return `En la marca ${k} va el 10 multiplicado ${veces(k, 'vez', 'veces')}: cuenta los ceros.`; },
    bien: () => 'En base 10, el logaritmo de un 1 seguido de ceros es la cantidad de ceros.',
  });
  ariGuia('lg-regla-diez', 'rotula');

  // El edificio de las potencias: piso 0 vale 1; subir multiplica por la base y bajar divide.
  const AY = (e, p) => 38 + (p.max - e) * 22;
  const valor = (b, e) => (e < 0 ? `1/${mil(b ** -e)}` : mil(b ** e));
  XG.figura('lg-ascensor', {
    ini: () => ({ e: 0 }),
    manijas: p => [{ k: 'e', min: p.min, max: p.max, paso: 1, r: 11, en: v => [150, AY(v.e, p)], de: (x, y) => p.max - (y - 38) / 22, rot: v => M(R(v.e)) }],
    ok: (v, p) => v.e === p.e, sol: p => ({ e: p.e }),
    texto: p => `piso $${p.e}$: $${LT(p.b)} ${p.t.includes('/') ? `\\tfrac{1}{${p.t.split('/')[1]}}` : p.t} = ${p.e}$`,
    alto: p => AY(p.min, p) + 22, ms: 1700, pie: 'Arrastra la cabina al piso.',
    dib(v, K, p, f) {
      const e = R(v.e), bien = e === p.e;
      let h = K.t(170, 16, `busca el piso donde está ${p.t}`, 'ta');
      h += K.r(96, AY(p.max, p) - 12, 108, (p.max - p.min) * 22 + 24, 'fn', 6);
      for (let g = p.min; g <= p.max; g++) {
        const y = AY(g, p), visto = g === 0 || (f > 0 && Math.abs(g) <= Math.abs(e) * clip(f) + 1e-6 && g * e >= 0);
        h += K.l(96, y + 11, 204, y + 11, g === 0 || g === 1 ? 'lm' : 'lr') + K.t(86, y + 4, `piso ${M(g)}`, g === 0 ? 's tg' : 's tm', 'end');
        h += K.t(214, y + 4, visto ? valor(p.b, g) : '?', visto ? (g === e && f >= 1 ? (bien ? 's to' : 's tf') : 's ta') : 's tm', 'start');
      }
      h += K.t(300, AY(2, p) + 4, `↑ × ${p.b}`, 's ta') + K.t(300, AY(-2, p) + 4, `↓ ÷ ${p.b}`, 's tg');
      return h + K.r(130, AY(v.e, p) - 10, 40, 20, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 5);
    },
    lee: (v, p) => { const e = R(v.e); return e < 0 ? `$${p.b}^{${e}} = \\tfrac{1}{${milT(p.b ** -e)}}$` : `$${p.b}^{${e}} = ${milT(p.b ** e)}$`; },
    aviso: (v, p) => {
      const e = R(v.e);
      if (e === -p.e && e !== 0) return p.e < 0 ? 'Subiste: arriba los números crecen. Una fracción como esa está bajo el piso 0.' : 'Bajaste: abajo quedan fracciones. Ese número está arriba.';
      return `En el piso ${M(e)} está ${valor(p.b, e)}: ${e < p.e ? 'hay que ir más arriba' : 'hay que ir más abajo'}.`;
    },
    bien: (v, p) => `En el piso ${M(p.e)} está ${p.t}: ${LOG(p.b)} ${p.t} = ${M(p.e)}.`,
  });
  ariGuia('lg-ascensor', 'figura');

  // Una ventana de un paso en la recta de los exponentes: ¿entre cuáles dos queda el logaritmo?
  const abajo = p => Math.floor(Math.log(p.x) / Math.log(p.b) + 1e-9);
  const EX = (t, p) => 26 + t * 288 / p.max;
  XG.figura('lg-entre-dos', {
    ini: () => ({ k: 0 }),
    manijas: p => [{ k: 'k', min: 0, max: p.max - 1, paso: 1, r: 12, en: v => [EX(v.k + 0.5, p), 92], de: x => (x - 26) * p.max / 288 - 0.5 }],
    ok: (v, p) => v.k === abajo(p), sol: p => ({ k: abajo(p) }),
    texto: p => { const k = abajo(p); return `entre $${k}$ y $${k + 1}$, porque $${p.b}^{${k}} = ${milT(p.b ** k)}$ y $${p.b}^{${k + 1}} = ${milT(p.b ** (k + 1))}$`; },
    alto: () => 196, ms: 1800, pie: 'Arrastra la ventana por la recta.',
    dib(v, K, p, f) {
      const k = R(v.k), bien = k === abajo(p);
      let h = K.t(170, 22, `¿dónde queda ${LOG(p.b)} ${mil(p.x)}?`, 'b ta') + K.t(170, 44, 'la ventana va de un entero al siguiente', 's tm');
      h += K.r(EX(v.k, p), 62, EX(1, p) - EX(0, p), 60, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 6);
      h += K.l(18, 122, 322, 122, 'gr');
      for (let t = 0; t <= p.max; t++) {
        h += K.l(EX(t, p), 116, EX(t, p), 128, 'lm') + K.t(EX(t, p), 144, t, 's');
        if (f > 0 && t / p.max <= clip(f) + 1e-6) h += K.t(EX(t, p), 164, mil(p.b ** t), `s ${p.b ** t < p.x ? 'ta' : 'tg'}`);
      }
      h += K.t(170, 188, f > 0 ? `abajo: las potencias de ${p.b}` : 'arriba de la recta: exponentes', 's tm');
      return h;
    },
    lee: (v, p) => `$${p.b}^{${R(v.k)}} = ${milT(p.b ** R(v.k))} \\qquad ${p.b}^{${R(v.k) + 1}} = ${milT(p.b ** (R(v.k) + 1))}$`,
    aviso: (v, p) => (v.k < abajo(p) ? `Esa ventana se queda corta: ${p.b} elevado a ${v.k + 1} da ${mil(p.b ** (v.k + 1))}, que no llega a ${mil(p.x)}.` : `Esa ventana se pasa: ${p.b} elevado a ${v.k} ya da ${mil(p.b ** v.k)}, más que ${mil(p.x)}.`),
    bien: (v, p) => { const k = abajo(p); return `${mil(p.x)} está entre ${mil(p.b ** k)} y ${mil(p.b ** (k + 1))}: su logaritmo está entre ${k} y ${k + 1}.`; },
  });
  ariGuia('lg-entre-dos', 'figura');

  // Se tocan las tarjetas que valen lo que pide el rótulo.
  const buenas = p => p.cartas.map((_, i) => i).filter(i => p.cartas[i][1]);
  const lugar = i => ({ x: 87 + (i % 2) * 166, y: 60 + Math.floor(i / 2) * 52 });
  XG.marca('lg-valen', {
    sitios: p => p.cartas.map((_, i) => ({ ...lugar(i), w: 158, h: 44 })),
    cara: (K, p, i) => K.t(lugar(i).x, lugar(i).y + 5, p.cartas[i][0]),
    fondo: (K, p) => K.t(170, 22, p.t, 'ta'), alto: p => 36 + Math.ceil(p.cartas.length / 2) * 52,
    nombre: (p, i) => p.cartas[i][0],
    sol: buenas,
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.cartas[k][1]); return i >= 0 ? p.cartas[i][2] : p.falta; },
    bien: p => p.ok, texto: p => buenas(p).map(i => p.cartas[i][0]).join(', '), pie: 'Toca todas las que valen eso. Otro toque las quita.',
  });
  ariGuia('lg-valen', 'marca');

  // En movimiento: desde 1, cada salto multiplica por la base; hay que caer justo en el número.
  XG.tiros('lg-salta-potencias', {
    perilla: (t, p) => ({ et: 'Saltos', min: 0, max: p.max, lee: v => veces(v, 'salto', 'saltos') }), meta: t => t.r, alto: 150, ms: 1900,
    dib(t, v, K, p, f) {
      const X = i => 24 + i * 292 / p.max, n = v == null ? 0 : v, pos = n * clip(f), i = Math.floor(pos + 1e-6), t1 = pos - i;
      let h = K.t(170, 20, `de 1 hasta ${mil(t.x)}, multiplicando por ${t.b}`, 'ta') + K.l(16, 92, 324, 92, 'lm');
      for (let k = 0; k <= p.max; k++) h += K.c(X(k), 92, 3.5, k <= i && n ? 'fA' : 'fc');
      for (let k = 0; k < i; k++) h += K.arc((X(k) + X(k + 1)) / 2, 92, (X(1) - X(0)) / 2, 0, 180, 'la');
      h += K.c(X(pos), 82 - Math.sin(Math.PI * t1) * 26, 9, f >= 1 ? (v === t.r ? 'fo' : 'ff') : 'fA');
      h += K.t(170, 128, `vas en ${mil(t.b ** i)}`, f >= 1 ? (v === t.r ? 'b to' : 'b tf') : 'b tg');
      return h + K.t(170, 146, veces(i, 'salto', 'saltos'), 's tm');
    },
    falla: (t, v) => (v < t.r ? `Con ${veces(v, 'salto', 'saltos')} llegas a ${mil(t.b ** v)}: todavía falta.` : `Con ${veces(v, 'salto', 'saltos')} llegas a ${mil(t.b ** v)}: te pasaste.`),
    cuenta: t => `$${LT(t.b)} ${milT(t.x)} = ${t.r}$`, pie: 'Estira los saltos y suelta.',
  });
  ariGuia('lg-salta-potencias', 'tiros');

  // ================================================================================== lección 2 · leyes
  const cuanto = (id, d) => XG.figura(id, {
    ini: () => ({ r: 0 }), manijas: p => [{ k: 'r', min: 0, max: p.max, paso: 1, et: d.et }], sol: p => ({ r: d.res(p) }), ok: (v, p) => v.r === d.res(p),
    texto: d.texto, alto: p => d.alto(p), ms: d.ms || 1800, pie: 'Mueve la perilla.', dib: d.dib, lee: (v, p) => d.lee(v, p), aviso: d.aviso, bien: d.bien,
  });
  // La fila de casillas que arma el estudiante: tantas como diga la perilla, sin comparar todavía.
  const mias = (K, r, y, f, bien) => (r ? fila(K, 170, y, r, Math.min(22, 316 / r), '', f >= 1 ? (bien ? 'fo' : 'ff') : 'fc d') : K.r(130, y, 80, 20, 'fn d', 4))
    + K.t(170, y + 38, `tu respuesta: ${r}`, f >= 1 ? (bien ? 's to' : 's tf') : 's tm');

  cuanto('lg-junta-factores', {
    et: 'valor del logaritmo', res: p => p.m + p.n, alto: () => 244,
    texto: p => `$${LT(p.b)} (${p.b ** p.m} \\cdot ${p.b ** p.n}) = ${p.m} + ${p.n} = ${p.m + p.n}$`,
    dib(v, K, p, f) {
      const w = Math.min(22, 316 / (p.m + p.n)), k = Math.floor(clip(f) * (p.m + p.n) + 1e-6);
      let h = K.t(170, 22, `${LOG(p.b)} (${p.b ** p.m} · ${p.b ** p.n})`, 'b ta');
      h += K.r(70, 38, 80, 34, 'fa', 8) + K.t(110, 61, p.b ** p.m, 'b') + K.t(170, 61, '·', 'b') + K.r(190, 38, 80, 34, 'fg', 8) + K.t(230, 61, p.b ** p.n, 'b');
      if (f > 0) h += fila(K, 170, 90, k, w, String(p.b), i => (i < p.m ? 'fa' : 'fg')) + K.t(170, 128, f >= 1 ? `${p.m} factores y ${p.n} factores: ${p.m + p.n}` : 'los factores se juntan', 's ta');
      else h += K.t(170, 106, 'factores escondidos', 's tm');
      return h + mias(K, R(v.r), 142, f, v.r === p.m + p.n);
    },
    lee: (v, p) => `$${p.m} + ${p.n} = ${p.m + p.n}$`,
    aviso: (v, p) => (v.r === p.m * p.n ? 'Multiplicaste los dos logaritmos: al multiplicar los números, sus factores se juntan y se suman.'
      : v.r > p.m + p.n ? 'Sobran factores: cuenta cuántos tiene cada número y júntalos.' : 'Faltan factores: hay que contar los de los dos números.'),
    bien: (v, p) => `${p.m} factores más ${p.n} factores son ${p.m + p.n}.`,
  });
  ariGuia('lg-junta-factores', 'figura');

  cuanto('lg-tacha-factores', {
    et: 'valor del logaritmo', res: p => p.m - p.n, alto: () => 244,
    texto: p => `$${LT(p.b)} (${milT(p.b ** p.m)} \\div ${milT(p.b ** p.n)}) = ${p.m} - ${p.n} = ${p.m - p.n}$`,
    dib(v, K, p, f) {
      const w = Math.min(22, 316 / p.m), x0 = 170 - p.m * w / 2, k = Math.floor(clip(f * 1.15) * p.n + 1e-6);
      let h = K.t(170, 22, `${LOG(p.b)} (${mil(p.b ** p.m)} ÷ ${mil(p.b ** p.n)})`, 'b ta');
      if (f > 0) {
        h += fila(K, 170, 40, p.m, w, String(p.b), i => (i < k ? 'fc' : 'fa')) + K.l(x0, 68, x0 + p.m * w, 68, 'gr') + fila(K, x0 + p.n * w / 2, 76, p.n, w, String(p.b), i => (i < k ? 'fc' : 'fg'));
        for (let i = 0; i < k; i++) h += K.l(x0 + i * w + 2, 60, x0 + (i + 1) * w - 2, 40, 'lf gr') + K.l(x0 + i * w + 2, 96, x0 + (i + 1) * w - 2, 76, 'lf gr');
        h += K.t(170, 128, f >= 1 ? `de ${p.m} factores se van ${p.n}: quedan ${p.m - p.n}` : 'se tachan por parejas', 's ta');
      } else h += K.r(60, 44, 220, 48, 'fc', 10) + K.t(170, 66, `${mil(p.b ** p.m)} arriba`, 's tm') + K.t(170, 84, `${mil(p.b ** p.n)} abajo`, 's tm');
      return h + mias(K, R(v.r), 142, f, v.r === p.m - p.n);
    },
    lee: (v, p) => `$${p.m} - ${p.n} = ${p.m - p.n}$`,
    aviso: (v, p) => (v.r * p.n === p.m ? 'Dividiste los dos logaritmos: al dividir los números se tachan factores, así que se restan.'
      : v.r === p.m + p.n ? 'Sumaste: dividir quita factores, no los junta.' : v.r > p.m - p.n ? 'Quedan menos factores: tacha uno de arriba por cada uno de abajo.' : 'Tachaste de más: solo se van tantos como haya abajo.'),
    bien: (v, p) => `${p.m} factores menos ${p.n} factores son ${p.m - p.n}.`,
  });
  ariGuia('lg-tacha-factores', 'figura');

  // Grupos de factores en filas de tres.
  const grupos = (K, g, c, b, y, cls) => Array.from({ length: g }, (_, i) => {
    const enFila = Math.min(3, g - Math.floor(i / 3) * 3), x = 170 + (i % 3 - (enFila - 1) / 2) * 106, yy = y + Math.floor(i / 3) * 30;
    return K.r(x - 50, yy - 3, 100, 26, 'fn', 7) + fila(K, x, yy, c, 15, String(b), cls);
  }).join('');
  XG.figura('lg-copia-grupos', {
    ini: () => ({ g: 1, c: 1 }),
    manijas: p => [{ k: 'g', min: 1, max: p.max, paso: 1, et: 'cuántos grupos' }, { k: 'c', min: 1, max: p.max, paso: 1, et: 'factores en cada grupo' }],
    ok: (v, p) => v.g === p.e && v.c === p.n, sol: p => ({ g: p.e, c: p.n }),
    texto: p => `$${LT(p.b)} (${p.base}^{${p.e}}) = ${p.e} \\cdot ${p.n} = ${p.e * p.n}$`,
    alto: () => 292, ms: 1900, pie: 'Mueve las dos perillas hasta armar la potencia.',
    dib(v, K, p, f) {
      const g = R(v.g), c = R(v.c), bien = g === p.e && c === p.n;
      let h = K.t(170, 20, `${LOG(p.b)} (${p.base}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[p.e]}): arma los grupos`, 'ta');
      h += grupos(K, g, c, p.b, 36, 'fa') + K.t(170, 108, `${veces(g, 'grupo', 'grupos')} de ${veces(c, 'factor', 'factores')}`, f >= 1 ? (bien ? 's to' : 's tf') : 's tm');
      if (f > 0) h += grupos(K, Math.floor(clip(f) * p.e + 1e-6), p.n, p.b, 118, 'fg') + K.t(170, 188, f >= 1 ? `la potencia: ${p.e} copias de ${p.base}, ${p.e * p.n} factores` : `cada copia de ${p.base}`, 's ta');
      return h;
    },
    lee: (v, p) => `$${p.e} \\cdot ${p.n} = ${p.e * p.n}$`,
    aviso: (v, p) => (v.g === p.n && v.c === p.e ? 'Los cambiaste: el exponente dice cuántas copias hay; el número, cuántos factores tiene cada copia.'
      : v.g !== p.e ? `El exponente de afuera dice cuántas veces se copia el ${p.base}.` : `Cada grupo es un ${p.base}: cuenta cuántos ${p.b} multiplicados lo forman.`),
    bien: (v, p) => `${p.e} grupos de ${p.n} factores: ${p.e * p.n}.`,
  });
  ariGuia('lg-copia-grupos', 'figura');

  XG.rotula('lg-un-solo-log', {
    slots: p => p.filas.flatMap((_, i) => [{ x: 134, y: 62 + i * 92, w: 72, h: 38 }, { x: 250, y: 62 + i * 92, w: 52, h: 38 }]),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => 16 + p.filas.length * 92,
    texto: p => p.filas.map((q, i) => `${q.t} = ${LOG(q.b)} ${p.metas[2 * i]} = ${p.metas[2 * i + 1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, i) => {
      const y = 62 + i * 92;
      return K.t(170, y - 30, q.t, 'b ta') + K.t(90, y + 5, `= ${LOG(q.b)}`, '', 'end') + K.t(197, y + 5, '=', 'b')
        + K.f(f, K.t(170, y + 36, q.op === '+' ? 'suma de logaritmos: se multiplica adentro' : 'resta de logaritmos: se divide adentro', 's tm'));
    }).join(''),
    aviso(q, p) {
      const i = p.metas.findIndex((m, k) => q[k][0] !== m), r = p.filas[Math.floor(i / 2)];
      return i % 2 ? `Pregunta a qué exponente va el ${r.b} para dar el número de adentro.` : r.op === '+' ? 'Sumar logaritmos multiplica los números de adentro, no los suma.' : 'Restar logaritmos divide los números de adentro, no los resta.';
    },
    bien: () => 'Dos logaritmos de la misma base se juntan en uno solo.',
  });
  ariGuia('lg-un-solo-log', 'rotula');

  // La regla de los logaritmos en base 10: de 0 a 3, en décimas.
  const DX = d => 24 + d * 292 / 30;
  XG.figura('lg-regla-dato', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: 0, max: 30, paso: 1, r: 12, en: v => [DX(v.d), 112], de: x => (x - 24) * 30 / 292, rot: v => (R(v.d) / 10).toFixed(1) }],
    ok: (v, p) => v.d === p.d, sol: p => ({ d: p.d }),
    texto: p => `$\\log ${milT(p.x)} \\approx ${p.saltos.map(s => (s[0] / 10).toFixed(s[0] % 10 ? 1 : 0)).join(' + ')} = ${(p.d / 10).toFixed(1)}$`,
    alto: () => 192, ms: 2000, pie: 'Arrastra la marca a lo largo de la regla.',
    dib(v, K, p, f) {
      let h = K.t(170, 20, `¿dónde cae el ${mil(p.x)}?`, 'b ta') + K.t(170, 40, 'dato: log 2 ≈ 0.3', 's tg') + K.l(18, 112, 322, 112, 'gr');
      for (let d = 0; d <= 30; d++) h += K.l(DX(d), d % 10 ? 108 : 102, DX(d), d % 10 ? 116 : 122, d % 10 ? 'lr' : 'lm');
      for (const d of [0, 10, 20, 30]) h += K.t(DX(d), 142, d / 10, 's');
      for (const [d, n] of [[0, '1'], [3, '2'], [10, '10'], [20, '100'], [30, '1 000']]) h += K.t(Math.min(DX(d), 316), 92, n, 's ta');
      h += K.t(170, 160, 'abajo, el logaritmo; arriba, el número', 's tm');
      if (f > 0) {
        let a = 0;
        p.saltos.forEach(([d, t], i) => {
          const k = clip(f * p.saltos.length - i);
          if (k > 0) h += K.ar(DX(a), 56 + (i % 2) * 14, DX(a + d * k), 56 + (i % 2) * 14, i % 2 ? 'lg gr' : 'la gr') + K.t(DX(a + d / 2), 53 + (i % 2) * 14, t, `s ${i % 2 ? 'tg' : 'ta'}`);
          a += d;
        });
        if (f >= 1) h += K.l(DX(p.d), 84, DX(p.d), 128, `${v.d === p.d ? 'lo' : 'lg'} gr d`) + K.t(170, 182, `el ${mil(p.x)} cae en ${(p.d / 10).toFixed(1)}`, v.d === p.d ? 's to' : 's tg');
      }
      return h;
    },
    lee: v => `$\\text{marca } ${(R(v.d) / 10).toFixed(1)}$`,
    aviso: (v, p) => p.trampas?.[R(v.d)] || (v.d > p.d ? `Quedó a la derecha. Escribe el ${mil(p.x)} como un producto de dieces y de doses.` : `Quedó a la izquierda. Escribe el ${mil(p.x)} como un producto de dieces y de doses.`),
    bien: (v, p) => `Se suman los saltos de cada factor: log ${mil(p.x)} ≈ ${(p.d / 10).toFixed(1)}.`,
  });
  ariGuia('lg-regla-dato', 'figura');

  XG.rotula('lg-expande', {
    slots: () => [{ x: 40, y: 92, w: 36, h: 38 }, { x: 140, y: 92, w: 36, h: 38 }, { x: 236, y: 92, w: 36, h: 38 }],
    fichas: p => p.fichas, metas: p => p.metas, alto: () => 150,
    texto: p => `${p.ex} = ${p.metas[0]} · ${p.t[0]} ${p.metas[1]} ${p.t[1]} ${p.metas[2]} ${p.t[2]}`,
    fondo: (K, p, f) => K.r(60, 12, 220, 40, 'fc', 10) + K.t(170, 39, p.ex, 'b ta') + K.t(12, 97, '=', 'b') + K.t(91, 97, `· ${p.t[0]}`) + K.t(188, 97, p.t[1]) + K.t(286, 97, p.t[2])
      + K.f(f, K.t(170, 140, 'potencia: baja; producto: suma; cociente: resta', 's ta')),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: p => p.ok,
  });
  ariGuia('lg-expande', 'rotula');

  // En movimiento: una torre de pisos que sube hasta el valor que se diga.
  XG.tiros('lg-lanza-leyes', {
    perilla: (t, p) => ({ et: 'Valor', min: 0, max: p.max, lee: v => `${v}` }), meta: t => t.r, alto: 160, ms: 1800,
    dib(t, v, K, p, f) {
      const w = 292 / p.max, n = v == null ? 0 : v, k = n * clip(f), bien = v === t.r;
      let h = K.t(170, 20, 'cada ficha vale 1', 's tm') + K.l(24, 104, 316, 104, 'gr');
      for (let i = 0; i < p.max; i++) h += K.l(24 + (i + 1) * w, 104, 24 + (i + 1) * w, 110, 'lm');
      for (let i = 0; i < Math.ceil(k - 1e-6); i++) {
        const a = clip(k - i);
        h += K.r(24 + i * w + 1, 78 - (1 - a) * 40, w - 2, 24, f >= 1 ? (bien ? 'fo' : 'ff') : 'fa', 4);
      }
      for (let i = 0; i <= p.max; i += 2) h += K.t(24 + i * w, 126, i, 's tm');
      return h + K.t(170, 152, v == null ? 'estira hasta el valor' : `llegaste a ${Math.round(k)}`, f >= 1 ? (bien ? 'b to' : 'b tf') : 'b tg');
    },
    falla: (t, v) => (v > t.r ? 'Es menos. Convierte primero cada número en un exponente y aplica la ley.' : 'Es más. Convierte primero cada número en un exponente y aplica la ley.'),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el valor y suelta.',
  });
  ariGuia('lg-lanza-leyes', 'tiros');

  // ================================================================================== lección 3 · las tres juntas
  XG.rotula('lg-tres-preguntas', {
    slots: p => p.q.map((_, i) => ({ x: 204, y: 34 + i * 50, w: 66, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => p.q.map((q, i) => `${q} = ${p.metas[i]}`).join('; '),
    fondo: (K, p, f) => p.q.map((q, i) => K.t(132, 40 + i * 50, q, 'b ta', 'end') + K.t(152, 40 + i * 50, '=', 'b') + K.t(292, 39 + i * 50, p.tipo[i], 's tm')
      + K.f(f, K.t(170, 172 + i * 18, p.por[i], 's ta'))).join(''),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: () => 'La potencia busca el resultado, la raíz la base y el logaritmo el exponente.',
  });
  ariGuia('lg-tres-preguntas', 'rotula');

  XG.rotula('lg-camino-vuelta', {
    slots: p => p.cadenas.map((_, i) => ({ x: 230, y: 54 + i * 58, w: 70, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: p => 20 + p.cadenas.length * 58,
    texto: p => p.cadenas.map(([a, op, m], i) => `${a} → ${op} → ${m} → ${p.metas[i]} → ${a}`).join('; '),
    fondo: (K, p, f) => K.t(170, 18, 'la última máquina devuelve el número del inicio', 's tm') + p.cadenas.map(([a, op, m], i) => {
      const y = 54 + i * 58;
      return K.t(28, y + 5, a, 'b ta') + K.ar(54, y, 100, y, 'lm') + K.t(77, y - 10, op, 's') + K.t(128, y + 5, m, 'b') + K.ar(156, y, 190, y, 'lm')
        + K.ar(268, y, 290, y, 'lm') + K.t(314, y + 5, a, 'b ta') + (f > 0 && f < 1 ? K.c(28 + 286 * f, y + 18, 5, 'fA') : '');
    }).join(''),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: p => p.ok,
  });
  ariGuia('lg-camino-vuelta', 'rotula');

  cuanto('lg-parte-raiz', {
    et: 'valor del logaritmo', res: p => p.e / p.r, alto: () => 244,
    texto: p => `$${LT(p.b)} \\sqrt[${p.r}]{${p.n}} = ${p.e} \\div ${p.r} = ${p.e / p.r}$`,
    dib(v, K, p, f) {
      const w = Math.min(22, 288 / p.e), parte = p.e / p.r, sep = clip(f * 1.6 - 0.6) * 12;
      let h = K.t(170, 28, `${LOG(p.b)} ${p.rad}${p.n}`, 'B ta') + K.t(170, 50, `raíz de índice ${p.r}`, 's tm');
      if (f > 0) {
        const k = Math.floor(clip(f * 1.6) * p.e + 1e-6);
        for (let j = 0; j < p.r; j++) h += fila(K, 170 + (j - (p.r - 1) / 2) * (parte * w + sep), 72, Math.max(0, Math.min(parte, k - j * parte)), w, String(p.b), j && f >= 1 ? 'fc' : 'fA');
        h += K.t(170, 116, f >= 1 ? `${p.e} factores en ${p.r} partes iguales: ${parte} cada una` : `${p.n} tiene ${p.e} factores`, 's ta');
      } else h += K.r(70, 66, 200, 36, 'fc', 10) + K.t(170, 89, `¿qué factores hay en ${p.n}?`, 's tm');
      return h + mias(K, R(v.r), 142, f, v.r === parte);
    },
    lee: (v, p) => `$${p.e} \\div ${p.r} = ${p.e / p.r}$`,
    aviso: (v, p) => (v.r === p.e ? 'Ese es el logaritmo del número sin la raíz. La raíz reparte esos factores.'
      : v.r === p.e - p.r ? 'Restaste el índice: la raíz reparte en partes iguales, así que se divide.' : v.r > p.e / p.r ? 'Es menos: reparte los factores en tantas partes como diga el índice.' : 'Es más: cuenta bien los factores del número y repártelos.'),
    bien: (v, p) => `${p.e} factores repartidos entre ${p.r}: ${p.e / p.r}.`,
  });
  ariGuia('lg-parte-raiz', 'figura');

  const LUG = [[60, 66], [170, 66], [282, 66], [226, 128], [143, 188]];
  XG.rotula('lg-capas', {
    slots: () => LUG.map(([x, y], i) => ({ x, y, w: i === 4 ? 80 : 66, h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: () => 216,
    texto: p => `${p.partes[0]} + ${p.partes[1]} · ${p.partes[2]} = ${p.metas[0]} + ${p.metas[1]} · ${p.metas[2]} = ${p.metas[0]} + ${p.metas[3]} = ${p.metas[4]}`,
    fondo: (K, p, f) => p.partes.map((t, i) => K.t(LUG[i][0], 30, t, 'b ta')).join('') + K.t(115, 30, '+', 'b') + K.t(228, 30, '·', 'b')
      + K.l(170, 86, 214, 108, 'lm') + K.l(282, 86, 238, 108, 'lm') + K.l(226, 148, 168, 170, f > 0.4 ? 'la gr' : 'lm') + K.l(60, 86, 122, 170, f > 0.4 ? 'la gr' : 'lm')
      + K.t(290, 134, 'producto', 's tm') + K.t(236, 194, 'total', 's tm'),
    aviso: (q, p) => p.mira[p.metas.findIndex((m, k) => q[k][0] !== m)],
    bien: p => p.ok,
  });
  ariGuia('lg-capas', 'rotula');

  // Cajas una dentro de otra: se resuelve desde la de más adentro.
  XG.figura('lg-dentro-primero', {
    ini: () => ({ r: 0 }),
    manijas: p => [{ k: 'r', min: 0, max: p.max, paso: 1, et: 'valor de toda la expresión' }],
    ok: (v, p) => v.r === p.r, sol: p => ({ r: p.r }),
    texto: p => [...p.capas].reverse().map(c => `${c[0].replace('( … )', '').replace('…', '□').trim()} → ${c[1]}`).join('; '),
    alto: p => p.capas.length * 40 + 100, ms: 2200, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const n = p.capas.length, H = n * 40 + 14, abiertas = Math.floor(clip(f) * n + 1e-6);
      let h = '';
      p.capas.forEach(([t, val], i) => {
        const resuelta = f > 0 && n - 1 - i < abiertas;
        h += K.r(14 + i * 24, 8 + i * 28, 312 - i * 48, H - i * 40, resuelta ? (i === 0 ? (v.r === p.r ? 'fo' : 'ff') : 'fa') : 'fc', 10)
          + K.t(170, 8 + i * 28 + (i === n - 1 ? (H - i * 40) / 2 + 5 : 19), resuelta ? `${t}  →  ${val}` : t, resuelta ? 'ta' : '');
      });
      return h + K.t(170, H + 26, `tu respuesta: ${R(v.r)}`, f >= 1 ? (v.r === p.r ? 's to' : 's tf') : 's tm');
    },
    lee: (v, p) => `$\\text{vale } ${p.r}$`,
    aviso: (v, p) => p.trampas?.[R(v.r)] || (v.r > p.r ? 'Es menos. Empieza por la caja de más adentro y resuelve una capa a la vez.' : 'Es más. Empieza por la caja de más adentro y resuelve una capa a la vez.'),
    bien: (v, p) => `De adentro hacia afuera se llega a ${p.r}.`,
  });
  ariGuia('lg-dentro-primero', 'figura');

  // Balanza con un hueco: se escoge el número que deja los dos lados iguales.
  const HF = { raiz: { t: x => `√${x}`, v: x => Math.sqrt(x) }, cuadrado: { t: x => `${x}²`, v: x => x * x }, log2: { t: x => `log₂ ${x}`, v: x => R(Math.log2(x)) } };
  const lado = (x, p) => HF[p.f].v(x) + (p.op === '−' ? -p.k[1] : p.k[1]);
  const buena = p => p.opciones.findIndex(x => lado(x, p) === p.T);
  XG.figura('lg-hueco-justo', {
    ini: () => ({ i: 0 }),
    manijas: p => [{ k: 'i', min: 0, max: p.opciones.length - 1, paso: 1, et: 'número del hueco', rot: v => `${p.opciones[R(v.i)]}` }],
    ok: (v, p) => lado(p.opciones[R(v.i)], p) === p.T, sol: p => ({ i: buena(p) }),
    texto: p => { const x = p.opciones[buena(p)]; return `El hueco es ${x}: ${HF[p.f].t(x)} ${p.op} ${p.k[0]} = ${HF[p.f].v(x)} ${p.op} ${p.k[1]} = ${p.T}`; },
    alto: () => 222, ms: 1500, pie: 'Mueve la perilla para llenar el hueco.',
    dib(v, K, p, f) {
      const x = p.opciones[R(v.i)], L = lado(x, p), g = Math.max(-18, Math.min(18, (L - p.T) * 4)) * clip(f), yl = 78 + g, yr = 78 - g;
      let h = K.p([[154, 146], [186, 146], [170, 80]], 'fa') + K.l(86, yl, 254, yr, 'gr');
      h += K.r(8, yl - 52, 156, 40, f >= 1 ? (L === p.T ? 'fo' : 'ff') : 'fc', 8) + K.t(86, yl - 27, `${HF[p.f].t(x)} ${p.op} ${p.k[0]}`, 'ta') + K.l(86, yl - 12, 86, yl, 'lm');
      h += K.r(216, yr - 52, 76, 40, 'fg', 8) + K.t(254, yr - 25, p.T, 'b') + K.l(254, yr - 12, 254, yr, 'lm');
      h += K.t(86, 124, f >= 1 ? `vale ${L}` : 'vale ?', f >= 1 ? (L === p.T ? 'b to' : 'b tf') : 'b tm');
      return h + K.t(254, 124, 'meta', 's tm');
    },
    lee: (v, p) => { const x = p.opciones[R(v.i)]; return `$\\text{lado izquierdo} = ${HF[p.f].v(x)} ${p.op === '−' ? '-' : '+'} ${p.k[1]} = ${lado(x, p)}$`; },
    aviso: (v, p) => { const x = p.opciones[R(v.i)], L = lado(x, p); return `Con ${x} el lado izquierdo vale ${M(L)}: ${L > p.T ? 'sobra, prueba un número menor' : 'falta, prueba un número mayor'}.`; },
    bien: (v, p) => { const x = p.opciones[buena(p)]; return `${HF[p.f].t(x)} vale ${HF[p.f].v(x)}, y ${HF[p.f].v(x)} ${p.op} ${p.k[1]} = ${p.T}.`; },
  });
  ariGuia('lg-hueco-justo', 'figura');

  XG.marca('lg-linea-mala', {
    sitios: p => p.lineas.map((_, i) => ({ x: 170, y: 76 + i * 46, w: 300, h: 38 })),
    cara: (K, p, i) => K.t(40, 81 + i * 46, `${i + 1}.`, 's tm') + K.t(170, 81 + i * 46, p.lineas[i]),
    fondo: (K, p) => K.t(170, 18, 'la cuenta', 's tm') + K.t(170, 42, p.ex, 'b ta'), alto: p => 54 + p.lineas.length * 46,
    nombre: (p, i) => `línea ${i + 1}: ${p.lineas[i]}`,
    sol: p => [p.mala],
    aviso(on, p) {
      if (on.filter(Boolean).length > 1) return 'Marca una sola: la primera línea donde la cuenta dejó de ser cierta.';
      const i = on.findIndex(Boolean);
      return i >= 0 && i !== p.mala ? p.mira[i] : 'Revisa línea por línea y toca la primera que no sale de la anterior.';
    },
    bien: p => p.ok, texto: p => `línea ${p.mala + 1}: ${p.lineas[p.mala]}`, pie: 'Toca la primera línea equivocada.',
  });
  ariGuia('lg-linea-mala', 'marca');

  // En movimiento: una bola sale en arco y cae sobre el número de la recta que se diga.
  XG.tiros('lg-lanza-mezcla', {
    perilla: (t, p) => ({ et: 'Resultado', min: 0, max: p.max, lee: v => `${v}` }), meta: t => t.r, alto: 150, ms: 1700,
    dib(t, v, K, p, f) {
      const X = n => 22 + n * 296 / p.max, a = clip(f), bien = v === t.r, n = v == null ? 0 : v;
      let h = K.l(14, 108, 326, 108, 'gr');
      for (let i = 0; i <= p.max; i++) h += K.l(X(i), i % 5 ? 105 : 101, X(i), i % 5 ? 111 : 115, 'lm') + (i % 5 ? '' : K.t(X(i), 132, i, 's tm'));
      const pts = Array.from({ length: 21 }, (_, i) => { const s = i / 20 * a; return [X(n * s), 98 - Math.sin(Math.PI * s) * 70]; });
      if (a > 0 && n) h += K.pl(pts, 'la d');
      const [x, y] = pts[pts.length - 1];
      h += K.c(x, y, 9, f >= 1 ? (bien ? 'fo' : 'ff') : 'fA');
      if (f >= 1) h += K.t(Math.max(28, Math.min(312, x)), 82, n, bien ? 'b to' : 'b tf');
      return h;
    },
    falla: (t, v) => (v > t.r ? 'Cayó más allá. Calcula primero potencias, raíces y logaritmos; luego multiplica y al final suma o resta.' : 'Se quedó corto. Calcula primero potencias, raíces y logaritmos; luego multiplica y al final suma o resta.'),
    cuenta: t => `$${t.c} = ${t.r}$`, pie: 'Estira hasta el resultado y suelta.',
  });
  ariGuia('lg-lanza-mezcla', 'tiros');
}
