// Álgebra · mundo «Sucesiones y Series» con el molde único (spec 2026-12-26-molde-unico): alg-14, alg-14b, alg-14c, alg-14d y alg-15.
// Un hilo por lección: los faroles de una calle, un teatro, mensajes y una pelota, un listón que se parte y la máquina Σ.
// Todo mando con `en` se arrastra sobre la figura misma. Va después de explora-molde.js; los ejercicios, en js/games/series-molde.js.
{
  const c01 = x => Math.max(0, Math.min(1, x)), R = Math.round, M = SIM.modelos;
  const sig = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const T = s => String(Math.round(s * 10000) / 10000);                    // en TeX

  // ============================================================================================== alg-14 · la calle
  // Faroles en pos + (i − anc)·d (i desde 1). k: hasta cuál llegó quien camina. ver: cuántos metros se leen sin caminar.
  const CX = m => 18 + m * 5, metro = (v, i) => v.pos + (i - v.anc) * v.d;
  M['sr-calle'] = {
    alto: 176, v: { anc: 1, pos: 4, d: 6, N: 8, k: 1, ver: 1, meta: 0, e: 0 },
    mandos: {
      d: { et: 'Distancia entre faroles', min: 1, max: 12, paso: 1, cara: 'h', en: v => [CX(metro(v, v.anc + 1)), 42], de: (x, y, v) => (x - 18) / 5 - v.pos },
      k: { et: 'Hasta dónde va', min: 1, max: 8, paso: 1, cara: 'h', en: v => [CX(metro(v, v.k)), 128], de: (x, y, v) => Math.min(v.N, ((x - 18) / 5 - metro(v, 1)) / v.d + 1), limita: v => v.k <= v.N },
    },
    calc: v => ({ x: metro(v, v.k), saltos: v.k - 1 }),
    dib(v, K) {
      let s = K.r(8, 128, 324, 8, 'fz', 2) + K.l(14, 144, 326, 144, 'lm d');
      if (v.meta) s += K.r(CX(v.meta) - 8, 100, 16, 28, 'fg', 2) + K.c(CX(v.meta) + 4, 115, 1.6, 'fk') + K.t(CX(v.meta), 170, `puerta: ${R(v.meta)} m`, 's tg');
      for (let i = 1; i <= v.N; i++) {
        const x = CX(metro(v, i)), luz = i <= v.k + 0.02 || i <= v.ver ? 1 : 0.38;
        if (x > 336 || x < 6) continue;
        s += K.f(luz, K.p([[x, 46], [x - 11, 128], [x + 11, 128]], 'ag') + K.l(x, 128, x, 46, 'lm gr') + K.c(x, 42, 6, luz === 1 ? 'fG' : 'fc')) + K.t(x, 22, i, 's tm');
        if (i <= Math.max(v.k, v.ver) + 0.02) s += K.t(x, 158, sig(metro(v, i)), 's ta');
        if (i > 1) s += K.f(c01(v.k - i + 1), `<path class="xl la gr" d="M${K.n(CX(metro(v, i - 1)))} 126 Q${K.n((x + CX(metro(v, i - 1))) / 2)} 84 ${K.n(x)} 126"/>` + K.t((x + CX(metro(v, i - 1))) / 2, 98, v.e > 0.5 ? i - 1 : `+${sig(v.d)}`, 's ta'));
      }
      return s;
    },
    lee: v => (v.k > 1 ? `$${v.pos} + ${v.k - 1} \\cdot ${v.d}$` : ''),
    dice: v => (v.k > 1 ? `Vas por el farol ${v.k}: ${v.k - 1} ${v.k === 2 ? 'salto' : 'saltos'}.` : 'Arrastra a quien camina hasta el farol que toca.'),
  };
  const anclada = { ...M['sr-calle'], v: { ...M['sr-calle'].v, obj: 5, meta: 28 },   // se estira desde un farol que ya está puesto: la cuenta va desde ese farol
    lee: v => `$${v.pos} + ${v.obj - v.anc} \\cdot ${v.d}$`,
    dice: v => `Entre vecinos hay ${v.d} m. El farol ${v.obj} ${metro(v, v.obj) < v.meta ? 'todavía no llega a' : metro(v, v.obj) > v.meta ? 'se pasó de' : 'quedó justo en'} la puerta.` };
  M['sr-calle-anclada'] = anclada;

  // Barras: lo que vale cada semana. geo: se multiplica. k: hasta cuál se ve. meta: una raya.
  const bar = (v, i) => (v.geo ? v.a * v.d ** (i - 1) : v.a + (i - 1) * v.d);
  const BX = (v, i) => 36 + (i - 1) * 292 / v.N + 146 / v.N, BY = (v, y) => 146 - y * v.u;
  M['sr-barras'] = {
    alto: 176, v: { geo: 0, a: 12, d: 5, N: 10, k: 1, u: 2, meta: 0 },
    mandos: { k: { et: 'Hasta dónde va', min: 1, max: 10, paso: 1, cara: 'h', en: v => [BX(v, v.k), BY(v, bar(v, v.k))], de: (x, y, v) => Math.min(v.N, (x - 36 - 146 / v.N) * v.N / 292 + 1), limita: v => v.k <= v.N } },
    calc: v => ({ y: bar(v, v.k) }),
    dib(v, K) {
      const w = 292 / v.N - 6;
      let s = K.l(30, 146, 332, 146, 'lm');
      for (let i = 1; i <= v.N; i++) { const y = bar(v, i); s += K.f(c01(v.k - i + 1), K.r(BX(v, i) - w / 2, BY(v, y), w, y * v.u, i <= v.k && i > v.k - 1 ? 'fg' : 'fa', 4)) + K.t(BX(v, i), 164, i, 's tm'); }
      if (v.meta) s += K.l(30, BY(v, v.meta), 332, BY(v, v.meta), 'lf d') + K.t(332, BY(v, v.meta) - 7, `meta: ${v.meta}`, 's tf', 'end');
      return s;
    },
    lee: v => (v.geo ? `$${v.a} \\cdot ${v.tx || v.d}^{${v.k - 1}}$` : `$${v.a} + ${v.k - 1} \\cdot ${v.d}$`),
    dice: v => `Vas en ${v.nom || 'la semana'} ${v.k}.`,
  };

  xpMolde('alg-14', {
    reto: simHaz('sr-calle-anclada', 'El primer farol está en el metro **4** y el quinto debe alumbrar la puerta. Todos van a la misma distancia. Arrastra el segundo farol.',
      { v: { d: 3, N: 5, ver: 1, obj: 5, meta: 40 }, mueve: ['d'], hasta: (c, v) => v.d === 9, sol: { d: 9 } }, 'Con el primero y la distancia entre vecinos quedan puestos **todos**.'),
    ideas: [
      ['Saltos, no puestos', simHaz('sr-calle', 'El primero está en el metro 4 y hay 6 m entre vecinos. Camina hasta el **séptimo** farol.',
        { v: { d: 6, N: 8, e: 1 }, mueve: ['k'], hasta: (c, v) => v.k === 7, sol: { k: 7 },
          predice: { q: '¿En qué metro queda el séptimo?', ops: ['46', '40', '42'], bien: 1, porque: 'Hasta el séptimo hay 6 saltos: 4 + 36 = 40.' } }, 'Al séptimo se llega con **seis** saltos.'),
        simMira('sr-calle', 'Eso es una **progresión aritmética**: siempre se suma lo mismo.', { d: 7, pos: 5, N: 7, k: 1 }, [
          ['El primero está en 5.', {}, '$a_1 = 5$'],
          ['Cada vez se suman 7: esa es la diferencia.', { k: 3 }, '$d = 7$'],
          ['Al sexto se llega con cinco saltos.', { k: 6 }, '$a_6 = 5 + 5 \\cdot 7 = 40$'],
          ['Siempre es un salto menos que el puesto.', { e: 1 }, '$a_n = a_1 + (n - 1)d$'],
        ], '$a_n = a_1 + (n-1)d$: el primero más los saltos. Si baja, $d$ es negativa.'), ['sr-cerca']],
      ['Con dos basta', simHaz('sr-calle-anclada', 'El tercer farol está en el metro **18** y el séptimo va en la puerta, en el **42**. Arrastra el cuarto.',
        { v: { anc: 3, pos: 18, d: 2, N: 7, ver: 0, k: 0, obj: 7, meta: 42 }, mueve: ['d'], hasta: (c, v) => v.d === 6, sol: { d: 6 },
          predice: { q: '¿Cuánto hay entre dos vecinos?', ops: ['24 m', '8 m', '6 m'], bien: 2, porque: 'Son 24 m en 4 saltos (de 3 a 7): 6 m cada uno.' } }, 'Lo que cambió, repartido entre los **saltos**.'),
        simMira('sr-calle', 'Dos términos dicen todo: se **reparte** lo que hay entre ellos.', { anc: 2, pos: 12, d: 9, N: 6, k: 2, ver: 2 }, [
          ['El segundo está en 12 y el quinto, en 39.', {}, '$a_2 = 12, \\ a_5 = 39$'],
          ['Del 2 al 5 hay tres saltos.', { k: 5 }, '$5 - 2 = 3$'],
          ['Son 27 metros en tres saltos: 9 cada uno.', { e: 1 }, '$d = \\tfrac{39 - 12}{3} = 9$'],
          ['Un salto hacia atrás está el primero.', { k: 1, e: 0 }, '$a_1 = 12 - 9 = 3$'],
        ], '$d = \\tfrac{a_m - a_k}{m - k}$.'), ['sr-escalera']],
      ['¿Está en la lista?', simHaz('sr-calle', 'Hay un farol cada 7 m desde el metro 3. ¿Alguno queda justo en la puerta del metro **45**? Camina y míralo.',
        { v: { pos: 3, d: 7, N: 8, meta: 45 }, mueve: ['k'], hasta: (c, v) => v.k === 7, sol: { k: 7 },
          predice: { q: '¿Qué crees?', ops: ['Sí, el sexto', 'Sí, el séptimo', 'Ninguno'], bien: 1, porque: 'De 3 a 45 hay 42 m: 6 saltos justos. Es el séptimo.' } }, 'Está si se llega con un número **entero** de saltos.'),
        simMira('sr-calle', 'Un número está en la lista si los saltos salen **justos**.', { pos: 6, d: 8, N: 7, k: 1, meta: 46 }, [
          ['Faroles en 6, 14, 22… ¿Alguno en el 46?', { k: 3 }, '$46 - 6 = 40$'],
          ['Cuarenta metros de a ocho: cinco saltos.', { k: 6 }, '$40 \\div 8 = 5$'],
          ['Ahora la puerta está en el 50.', { meta: 50, e: 1 }, '$44 \\div 8 = 5.5$'],
          ['Cinco saltos y medio no se puede: no está.', { k: 7 }, '$50 \\ \\text{no está}$'],
        ], 'Está si $\\tfrac{x - a_1}{d}$ da un entero que no sea negativo.'), ['sr-puerta', 'sr-mareas']],
    ],
    error: simHaz('sr-calle', 'Un obrero dice: «hice **5 saltos**, entonces puse 5 faroles». Camina hasta completar los cinco saltos y cuenta.',
      { v: { pos: 2, d: 8, N: 7, e: 1, ver: 0 }, mueve: ['k'], hasta: (c, v) => v.k === 6, sol: { k: 6 },
        predice: { q: '¿Cuántos faroles hay desde el primero hasta donde llegó?', ops: ['5', '4', '6'], bien: 2, porque: 'El primero no gastó salto: 5 saltos, 6 faroles.' } }, 'Términos = saltos **+ 1**.'),
    problema: simHaz('sr-barras', 'Ahorras 12 mil la primera semana y cada semana guardas **5 mil más** que la anterior. ¿En cuál guardas 47 mil? Arrastra hasta esa semana.',
      { v: { meta: 47 }, mueve: ['k'], hasta: (c, v) => v.k === 8, sol: { k: 8 } }, 'Faltaban 35 mil, de a 5 mil: siete saltos y es la semana **8**.'),
    cierre: 'El primero más los saltos, y siempre hay **un salto menos** que el puesto.',
  });

  // ============================================================================================= alg-14b · el teatro
  const fila = (v, i) => v.a + v.d * i;
  // Un teatro y su gemelo volteado. g: qué tan lejos está el gemelo (0 = pegado).
  const TE = v => { const W = v.a + fila(v, v.n - 1), u = Math.min(13, 226 / W); return { W, u, h: 132 / v.n }; };
  M['sr-teatro'] = {
    alto: 172, v: { a: 3, d: 2, n: 6, g: 9, op: 1, cor: 0 },
    mandos: { g: { et: 'Teatro volteado', min: 0, max: 9, paso: 1, cara: 'h', en: v => { const t = TE(v); return [36 + t.W * t.u + v.g * 5.4 + 8, 14 + 132 / 2]; }, de: (x, y, v) => { const t = TE(v); return (x - 44 - t.W * t.u) / 5.4; } } },
    calc: v => ({ W: v.a + fila(v, v.n - 1) }),
    dib(v, K, c) {
      const t = TE(v), r = Math.min(t.u, t.h) * 0.36;
      let s = '';
      for (let i = 0; i < v.n; i++) {
        const y = 14 + t.h * (i + 0.5), m = fila(v, i), q = c.W - m;
        s += K.t(20, y + 4, m, 's ta');
        s += lista(m, k => K.r(36 + (k + 0.5) * t.u - r, y - r, 2 * r, 2 * r, 'fa', 3)).join('');
        s += K.f(v.op, lista(q, k => K.r(36 + (m + k + 0.5) * t.u + v.g * 5.4 - r, y - r, 2 * r, 2 * r, 'fg', 3)).join(''));
      }
      s += K.f(v.cor, K.l(36, 152, 36 + c.W * t.u, 152, 'lo gr') + K.t(36 + c.W * t.u / 2, 168, `${c.W} en cada fila`, 's to'));
      return s;
    },
    lee: (v, c) => (v.g === 0 ? `$${v.a} + ${fila(v, v.n - 1)} = ${v.a + v.d} + ${fila(v, v.n - 2)} = ${c.W}$` : ''),
    dice: v => (v.g === 0 ? 'Todas las filas quedaron iguales.' : 'Junta el teatro dorado, que es el mismo pero volteado.'),
  };
  // El mismo, al revés: la gemela se quita (el error de olvidar la mitad).
  M['sr-teatro-quita'] = { ...M['sr-teatro'], lee: (v, c) => (v.g === 9 ? `$${v.n} \\cdot ${c.W} \\div 2$` : `$${v.n} \\cdot ${c.W}$`),
    dice: v => (v.g === 9 ? 'Quedaron dos teatros iguales; el tuyo es uno solo.' : 'Así, pegadas, hay dos teatros. Saca el dorado hacia la derecha.') };
  // Filas que van apareciendo hacia abajo; a la derecha, los saltos.
  const FY = i => 16 + i * 15;
  M['sr-filas'] = {
    alto: 180, v: { a: 7, d: 4, k: 1, N: 10, tope: 39, e: 0 },
    mandos: { k: { et: 'Hasta dónde va', min: 1, max: 10, paso: 1, cara: 'v', inv: [1], en: v => [30 + fila(v, v.k - 1) * 5.4 + 18, FY(v.k - 1)], de: (x, y) => (y - 16) / 15 + 1 } },
    calc: v => ({ ult: fila(v, v.k - 1) }),
    dib(v, K) {
      let s = K.l(30 + v.tope * 5.4, 6, 30 + v.tope * 5.4, 164, 'lg d') + K.t(30 + v.tope * 5.4, 177, `última: ${v.tope}`, 's tg');
      for (let i = 0; i < v.N; i++) s += K.f(c01(v.k - i), K.r(30, FY(i) - 5.5, fila(v, i) * 5.4, 11, 'fa', 3) + K.f(v.e, K.t(18, FY(i) + 4, i + 1, 's ta')) + (i ? K.t(310, FY(i) - 3, i === 1 ? 'salto 1' : i, 's tm', 'end') : ''));
      return s;
    },
    lee: v => `$${v.a} + ${v.k - 1} \\cdot ${v.d}$`,
    dice: v => (v.k === 1 ? 'Arrastra hacia abajo para poner más filas.' : `Llevas ${v.k - 1} ${v.k === 2 ? 'salto' : 'saltos'} de ${v.d}.`),
  };
  // Nivelar: lo que pasa de la raya cae en los huecos.
  const CU = v => 284 / fila(v, v.n - 1), sobra = v => lista(v.n, i => Math.max(0, fila(v, i) - v.c)).reduce((x, y) => x + y, 0), hueco = v => lista(v.n, i => Math.max(0, v.c - fila(v, i))).reduce((x, y) => x + y, 0);
  M['sr-corte'] = {
    alto: 172, v: { a: 4, d: 2, n: 5, c: 12, q: 0 },
    mandos: { c: { et: 'Raya del nivel', min: 1, max: 60, paso: 1, cara: 'h', en: v => [28 + Math.min(v.c, fila(v, v.n - 1)) * CU(v), 14], de: (x, y, v) => Math.min(fila(v, v.n - 1), (x - 28) / CU(v)), limita: v => v.c <= fila(v, v.n - 1) } },
    calc: v => ({ s: sobra(v), h: hueco(v) }),
    dib(v, K) {
      const u = CU(v), h = 138 / v.n, C = Math.min(v.c, fila(v, v.n - 1));   // la raya no pasa de la fila más larga
      let s = '';
      for (let i = 0; i < v.n; i++) {
        const y = 30 + i * h, m = fila(v, i), base = Math.min(m, C);
        s += K.r(28, y, base * u, h - 4, 'fa', 3) + (m > v.c ? K.f(1 - v.q, K.r(28 + v.c * u, y, (m - v.c) * u, h - 4, 'ff', 3)) : K.r(28 + m * u, y, (C - m) * u, h - 4, v.q > 0.5 ? 'fo' : 'fn d', 3)) + (v.n < 8 ? K.t(16, y + h / 2 + 2, m, 's tm') : '');
      }
      return s + K.l(28 + C * u, 14, 28 + C * u, 168, 'lg gr');
    },
    lee: (v, c) => `$\\text{sobran } ${c.s} \\quad \\text{faltan } ${c.h}$`,
    dice: (v, c) => (c.s > c.h ? 'Sobran más sillas de las que faltan: corre la raya a la derecha.' : c.s < c.h ? 'Hay más huecos que sillas: corre la raya a la izquierda.' : 'Lo que sobra tapa justo los huecos.'),
  };
  // Impares en escuadras: cada uno abraza al cuadrado anterior.
  M['sr-escuadras'] = {
    alto: 176, v: { n: 1, N: 8, t: 0 },
    mandos: { n: { et: 'Cuántos van', min: 1, max: 8, paso: 1, cara: 'xy', en: v => [22 + v.n * 18 + 8, 10 + v.n * 18 + 8], de: (x, y) => (Math.max(x - 30, y - 18)) / 18 } },
    calc: v => ({ s: v.n * v.n }),
    dib(v, K) {
      let s = '';
      for (let i = 0; i < v.N; i++) for (let j = 0; j < v.N; j++) { const k = Math.max(i, j); s += K.f(c01(v.n - k), K.c(31 + i * 18, 19 + j * 18, 6.5, k % 2 ? 'fg' : 'fa')); }
      for (let k = 0; k < v.N; k++) s += K.f(c01(v.n - k), K.t(250 + (k > 3 ? 46 : 0), 40 + (k % 4) * 30, `+ ${2 * k + 1}`, k % 2 ? 'tg' : 'ta'));
      return s;
    },
    lee: v => `$${v.n < 5 ? lista(v.n, i => 2 * i + 1).join(' + ') : `1 + 3 + \\cdots + ${2 * v.n - 1}`}$`,
    dice: v => `Llevas ${v.n} ${v.n === 1 ? 'impar' : 'impares'}: cada uno se dobla como una escuadra.`,
  };

  xpMolde('alg-14b', {
    reto: simHaz('sr-corte', 'Este teatro tiene filas de 4, 6, 8, 10 y 12 sillas. Arrastra la raya hasta que lo que **sobra** llene justo los **huecos**.',
      { v: { c: 11 }, mueve: ['c'], hasta: (c, v) => v.c === 8, sol: { c: 8 } }, 'Quedan 5 filas de 8: la suma es una multiplicación.'),
    ideas: [
      ['Dos teatros, un rectángulo', simHaz('sr-teatro', 'Al lado hay **otro igual**, volteado. Arrástralo hasta que se junten.',
        { v: {}, mueve: ['g'], hasta: (c, v) => v.g === 0, sol: { g: 0 },
          predice: { q: 'Las filas van de 3 a 13. ¿Cuántas sillas tendrá cada fila doble?', ops: ['Depende de la fila', '16 en todas', '26 en todas'], bien: 1, porque: 'La corta va con la larga: 3 + 13 = 16 siempre.' } }, 'Primero + último se repite en **todas** las filas.'),
        simMira('sr-teatro', 'De ahí sale la **suma**: se cuentan los dos teatros y se toma la mitad.', { a: 5, d: 3, n: 5, g: 9, op: 0 }, [
          ['Cinco filas: 5, 8, 11, 14 y 17.', {}, '$S = \\,?$'],
          ['Con su gemelo, cada fila tiene 22.', { op: 1, g: 0, cor: 1 }, '$5 + 17 = 22$'],
          ['Cinco filas de 22 son dos teatros.', { g: 0.4 }, '$2S = 5 \\cdot 22$'],
          ['El tuyo es la mitad: 55 sillas.', { g: 9, cor: 0 }, '$S = \\tfrac{5 \\cdot 22}{2} = 55$'],
        ], '$S_n = \\tfrac{n(a_1 + a_n)}{2}$.'), ['sr-nivela', 'sr-abanico']],
      ['Primero, ¿cuántas filas?', simHaz('sr-filas', 'La primera fila tiene 7 sillas, cada una suma 4 y la última tiene **39**. Baja hasta la última.',
        { v: {}, mueve: ['k'], hasta: (c, v) => v.k === 9, sol: { k: 9 },
          predice: { q: '¿Cuántas filas son?', ops: ['8', '9', '32'], bien: 1, porque: 'De 7 a 39 hay 8 saltos de 4; con la primera, 9 filas.' } }, 'Saltos y **uno más**: ese es el número de filas.'),
        simMira('sr-filas', 'Antes de sumar se cuentan los **términos**.', { a: 6, d: 5, k: 1, tope: 36 }, [
          ['De 6 a 36, de cinco en cinco.', { k: 2 }, '$36 - 6 = 30$'],
          ['Treinta entre cinco: seis saltos.', { k: 7 }, '$30 \\div 5 = 6$'],
          ['Las filas son una más que los saltos.', { e: 1 }, '$n = 7$'],
          ['Ahora sí se suma.', { k: 7.01 }, '$S = \\tfrac{7 \\cdot 42}{2} = 147$'],
        ], '$n = \\tfrac{a_n - a_1}{d} + 1$, y después la suma.'), ['sr-latas']],
      ['Los impares', simHaz('sr-escuadras', 'Se suma 1 + 3 + 5 + … y cada impar se dobla en **escuadra**. Arrastra la esquina hasta juntar los seis primeros.',
        { v: {}, mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 },
          predice: { q: '¿Qué figura crees que forman?', ops: ['Un triángulo', 'Una fila larga', 'Un cuadrado'], bien: 2, porque: 'Cada escuadra agranda el lado en 1: seis dan 6 por 6.' } }, 'Seis impares hacen un cuadrado de **6 por 6**.'),
        simMira('sr-escuadras', 'Los primeros impares siempre suman un **cuadrado**.', { n: 1 }, [
          ['Uno solo: un cuadrado de lado 1.', {}, '$1 = 1^2$'],
          ['El 3 lo abraza: lado 2.', { n: 2 }, '$1 + 3 = 2^2$'],
          ['El 5 y el 7: lado 4.', { n: 4 }, '$1 + 3 + 5 + 7 = 4^2$'],
          ['La fórmula de siempre da lo mismo.', { n: 5 }, '$\\tfrac{5(1 + 9)}{2} = 25 = 5^2$'],
        ], '$1 + 3 + \\cdots + (2n - 1) = n^2$.'), ['sr-esquina']],
    ],
    error: simHaz('sr-teatro-quita', 'Sara sumó 4 + 7 + 10 + 13 + 16 así: 5 filas por 20, **100 sillas**. Arrastra lo dorado hacia afuera y mira qué contó de más.',
      { v: { a: 4, d: 3, n: 5, g: 0 }, mueve: ['g'], hasta: (c, v) => v.g === 9, sol: { g: 9 },
        predice: { q: '¿Qué tan lejos está su respuesta?', ops: ['Contó el doble', 'Le sobra una fila', 'Está bien'], bien: 0, porque: 'Filas por primero más último son dos teatros: son 50.' } }, 'Falta partir por **2**.'),
    problema: simHaz('sr-corte', 'Una tribuna tiene **12 filas**: la primera de 20 sillas y cada una con 2 más. Nivélala para saber cuántas boletas imprimir.',
      { v: { a: 20, d: 2, n: 12, c: 24 }, mueve: ['c'], hasta: (c, v) => v.c === 31, sol: { c: 31 } }, '12 filas de 31: **372** boletas. El 31 es el promedio de 20 y 42.'),
    cierre: 'Cuántos son, por primero más último, y a la **mitad**.',
  });

  // ============================================================================================ alg-14c · multiplicar
  // La pelota: cae de h0 y sube a h1; cada bote guarda la misma fracción.
  const PH = y => 150 - y * 1.55, alt = (v, i) => v.h0 * (v.h1 / v.h0) ** i, PX = i => 34 + i * 62;
  M['sr-pelota'] = {
    alto: 172, v: { h0: 80, h1: 70, N: 4, meta: 10, b: 3 },
    mandos: { h1: { et: 'Primer bote', min: 10, max: 70, paso: 5, cara: 'v', en: v => [PX(1), PH(v.h1)], de: (x, y) => (150 - y) / 1.55 } },
    calc: v => ({ h: alt(v, v.b) }),
    dib(v, K) {
      let s = VV.suelo(154), pts = [];
      for (let q = 0; q <= 1.0001; q += 0.1) pts.push([PX(0) + 31 * q, PH(v.h0 * (1 - q * q))]);
      for (let i = 1; i < v.N; i++) for (let q = -1; q <= 1.0001; q += 0.1) pts.push([PX(i) + 31 * q, PH(alt(v, i) * (1 - q * q))]);
      s += K.pl(pts, 'la d') + K.c(PX(0), PH(v.h0) - 4, 9, 'fF') + K.t(PX(0) + 16, PH(v.h0) + 2, `${v.h0} cm`, 's tf', 'start');
      if (v.meta) s += K.l(PX(v.b) - 26, PH(v.meta), PX(v.b) + 40, PH(v.meta), 'lg gr') + K.t(PX(v.b) + 45, PH(v.meta) + 4, `${v.meta} cm`, 's tg', 'start');
      for (let i = 1; i < v.N; i++) s += K.c(PX(i), PH(alt(v, i)), 5, 'fF');
      return s;
    },
    lee: v => `$80 \\to ${v.h1}$`,
    dice: (v, c) => (Math.abs(c.h - v.meta) < 1e-9 ? 'El tercer bote toca justo la raya.' : c.h > v.meta ? 'El tercer bote pasa por encima de la raya.' : 'El tercer bote no alcanza la raya.'),
  };
  // Mensajes: cada ronda tiene r veces la anterior.
  const RX = i => 34 + i * 54, gente = (v, i) => R(v.a * v.r ** i);
  M['sr-red'] = {
    alto: 178, v: { a: 3, r: 2, N: 6, k: 1, e: 0 },
    mandos: { k: { et: 'Hasta dónde va', min: 1, max: 6, paso: 1, cara: 'h', en: v => [RX(v.k - 1), 150], de: x => (x - 34) / 54 + 1 } },
    calc: v => ({ n: gente(v, v.k - 1) }),
    dib(v, K) {
      let s = K.l(12, 150, 328, 150, 'lm');
      for (let i = 0; i < v.N; i++) {
        const c = gente(v, i), x = RX(i), col = c > 48 ? 7 : 5, u = c > 48 ? 6.4 : 8;
        s += K.f(c01(v.k - i), lista(c, q => K.c(x + (q % col - (Math.min(c, col) - 1) / 2) * u, 132 - Math.floor(q / col) * u, u * 0.36, i % 2 ? 'fG' : 'fA')).join('') + K.t(x, 120 - Math.floor((c - 1) / col) * u, v.k - i > 0.98 ? c : '', 's'));
        s += K.t(x, 174, i + 1, 's tm');
        if (i && i < v.N) s += K.f(c01(v.k - i) * v.e, K.t(x - 27, 146, `×${sig(v.r)}`, 's ta'));
      }
      return s;
    },
    lee: v => `$${v.a}${' \\cdot ' + v.r}^{${v.k - 1}}$`,
    dice: v => `Ronda ${v.k}: ${v.k === 1 ? 'los que empezaron' : `se multiplicó ${v.k - 1} ${v.k === 2 ? 'vez' : 'veces'}`}.`,
  };
  // Puntos que crecen, se encogen o alternan: se arrastra el segundo.
  const ZX = i => 40 + i * 52, ZY = y => 88 - y * 9;
  M['sr-zigzag'] = {
    alto: 176, v: { a: 8, y: 6 },
    mandos: { y: { et: 'Segundo punto', min: -8, max: 8, paso: 1, cara: 'v', en: v => [ZX(1), ZY(v.y)], de: (x, y) => (88 - y) / 9 } },
    calc: v => ({ r: v.y / v.a }),
    dib(v, K, c) {
      let s = K.l(16, 88, 330, 88, 'lm') + K.t(14, 20, '+', 'tm') + K.t(14, 166, '−', 'tm');
      const pts = lista(6, i => [ZX(i), ZY(v.a * c.r ** i)]);
      s += K.pl(pts, 'lm d');
      pts.forEach(([x, y], i) => { s += K.l(x, 88, x, y, 'la gr') + K.c(x, y, 6, i === 1 ? 'fG' : 'fA') + K.t(x, y > 88 ? 80 : 104, i + 1, 's tm'); });
      return s;
    },
    lee: v => `$r = \\tfrac{${v.y}}{${v.a}}$`,
    dice: (v, c) => (c.r === 0 ? 'Se apagó: todo queda en cero.' : `${c.r < 0 ? 'Salta de un lado al otro' : 'Se queda de un lado'} y ${Math.abs(c.r) === 1 ? 'no se encoge' : 'se encoge'}.`),
  };
  // Cuatro cajas en cadena: cada una es la anterior por r. Se tira del primer arco.
  const JX = i => 44 + i * 84, caja = (v, i) => v.p * v.r ** i;
  M['sr-cadena'] = {
    alto: 168, v: { p: 6, r: 1, N: 4, meta: 162, i0: 2, ver: 9, e: 0 },
    mandos: { r: { et: 'Razón', min: 1, max: 5, paso: 1, cara: 'v', inv: 0, en: v => [(JX(0) + JX(1)) / 2, 84 - v.r * 13], de: (x, y) => (84 - y) / 13 } },
    calc: v => ({ fin: caja(v, v.N - 1) }),
    dib(v, K, c) {
      let s = '';
      for (let i = 0; i < v.N; i++) {
        s += K.r(JX(i) - 30, 92, 60, 36, i ? 'fa' : 'fg', 8) + K.t(JX(i), 115, i === 0 || i <= v.ver ? sig(R(caja(v, i))) : '?', '') + K.t(JX(i), 146, `puesto ${i + v.i0}`, 's tm');
        if (i) { const m = (JX(i) + JX(i - 1)) / 2, h = v.r * 13; s += `<path class="xl la gr" d="M${JX(i - 1)} 88 Q${m} ${K.n(88 - 2 * h)} ${JX(i)} 88"/>` + (i > 1 ? K.t(m, 80 - h, `×${sig(v.r)}`, 's ta') : ''); }
      }
      return s + (v.meta ? K.r(JX(v.N - 1) - 34, 88, 68, 44, Math.abs(c.fin - v.meta) < 1e-6 ? 'fn bien' : 'fn d', 10) + K.t(JX(v.N - 1), 164, `debe ser ${v.meta}`, 's tg') : '');
    },
    lee: v => `$${v.p} \\cdot ${v.r} \\cdot ${v.r} \\cdot ${v.r}$`,
    dice: (v, c) => (c.fin < v.meta ? 'La última caja se queda corta: tira más del arco.' : c.fin > v.meta ? 'La última caja se pasó: afloja el arco.' : 'La última caja quedó justa.'),
  };
  // Tres fotos: la de en medio debe crecer igual de una a otra.
  const foto = (K, x, w, u, cls) => { const W = w * u, H = W * 0.72, y = 138 - H; return K.r(x, y, W, H, cls, 3) + K.p([[x + W * 0.1, 138 - H * 0.12], [x + W * 0.38, y + H * 0.35], [x + W * 0.58, y + H * 0.66], [x + W * 0.7, y + H * 0.5], [x + W * 0.92, 138 - H * 0.12]], 'fz sn') + K.c(x + W * 0.76, y + H * 0.24, Math.max(1.5, H * 0.09), 'fG'); };
  M['sr-fotos'] = {
    alto: 172, v: { p: 10, x: 35, q: 40 },
    mandos: { x: { et: 'Foto de en medio', min: 11, max: 39, paso: 1, cara: 'h', en: v => [18 + v.p * 3 + 16 + v.x * 3 + 2, 138 - v.x * 3 * 0.36], de: (x, y, v) => (x - 36 - v.p * 3) / 3 } },
    calc: v => ({ a: v.x / v.p, b: v.q / v.x }),
    dib(v, K) {
      const x1 = 18 + v.p * 3 + 16, x2 = 212;
      return foto(K, 18, v.p, 3, 'fa') + foto(K, x1, v.x, 3, 'fg') + foto(K, x2, v.q, 3, 'fa')
        + K.t(18 + v.p * 1.5, 158, `${v.p} cm`, 's tm') + K.t(x1 + v.x * 1.5, 158, `${R(v.x)} cm`, 's tg') + K.t(x2 + v.q * 1.5, 158, `${v.q} cm`, 's tm');
    },
    lee: v => `$\\tfrac{${v.x}}{${v.p}} \\ \\text{y} \\ \\tfrac{${v.q}}{${v.x}}$`,
    dice: (v, c) => (Math.abs(c.a - c.b) < 1e-9 ? 'Las dos ampliaciones son iguales.' : c.a > c.b ? 'La primera ampliación es más fuerte que la segunda.' : 'La segunda ampliación es más fuerte que la primera.'),
  };

  xpMolde('alg-14c', {
    reto: simHaz('sr-pelota', 'La pelota cae de 80 cm y en cada bote sube a la **misma fracción** del anterior. Arrastra el primer bote para que el tercero toque la raya.',
      { v: {}, mueve: ['h1'], hasta: (c, v) => v.h1 === 40, sol: { h1: 40 } }, 'Cada bote es la **mitad** del anterior: 80, 40, 20, 10.'),
    ideas: [
      ['Multiplicar siempre lo mismo', simHaz('sr-red', 'La **ronda 1** son 3 personas con un mensaje. Cada una lo pasa a **2** nuevas: ellas son la ronda siguiente. Avanza hasta la **5**.',
        { v: {}, mueve: ['k'], hasta: (c, v) => v.k === 5, sol: { k: 5 },
          predice: { q: '¿Cuántas personas hay en la ronda 5?', ops: ['11', '96', '48'], bien: 2, porque: 'Se duplica 4 veces: 3 · 16 = 48.' } }, 'En la ronda 5 se ha multiplicado **cuatro** veces.'),
        simMira('sr-red', 'Eso es una **progresión geométrica**: siempre se multiplica por lo mismo.', { a: 2, r: 3, N: 4, k: 1, e: 1 }, [
          ['Al comienzo son dos personas.', {}, '$a_1 = 2$'],
          ['Cada ronda multiplica por 3: esa es la razón.', { k: 2 }, '$r = 3$'],
          ['En la cuarta se multiplicó tres veces.', { k: 4 }, '$a_4 = 2 \\cdot 3^3 = 54$'],
          ['Los saltos ahora van en el exponente.', { e: 0 }, '$a_n = a_1 \\cdot r^{\\,n-1}$'],
        ], '$a_n = a_1 \\cdot r^{\\,n-1}$.'), ['sr-ramas', 'sr-alcanza']],
      ['Crece, se encoge o alterna', simHaz('sr-zigzag', 'El primero vale 8. Arrastra el segundo hasta que los puntos **alternen** y cada uno sea la **mitad** de grande.',
        { v: {}, mueve: ['y'], hasta: (c, v) => v.y === -4, sol: { y: -4 },
          predice: { q: 'Si la razón es −1/2, ¿cómo será el quinto?', ops: ['Negativo', 'Positivo y pequeño', 'Positivo y grande'], bien: 1, porque: 'Cuatro cambios de signo lo devuelven arriba, ya pequeño.' } }, 'El signo de r alterna; su tamaño encoge o agranda.'),
        simMira('sr-zigzag', 'La **razón** cuenta toda la historia.', { a: 5, y: 5.6 }, [
          ['Mayor que 1: crece.', { y: 5.6, a: 5 }, '$r = 1.12$'],
          ['Entre 0 y 1: se encoge hacia cero.', { a: 8, y: 4 }, '$r = \\tfrac12$'],
          ['Negativa: salta de un lado al otro.', { y: -6 }, '$r = -\\tfrac34$'],
          ['Igual a 1: todos iguales.', { a: 5, y: 5 }, '$r = 1$'],
        ], '$|r| > 1$ crece, $|r| < 1$ se encoge, $r < 0$ alterna.'), ['sr-mesa']],
      ['Con dos basta', simHaz('sr-cadena', 'El segundo término es 6 y el quinto, **162**. Tira del arco para cambiar la razón hasta que cuadre.',
        { v: {}, mueve: ['r'], hasta: (c, v) => v.r === 3, sol: { r: 3 },
          predice: { q: '162 es 27 veces 6. ¿Cuál es la razón?', ops: ['3', '27', '9'], bien: 0, porque: 'Son tres saltos: 3 · 3 · 3 = 27.' } }, 'Se busca qué número, multiplicado **tres veces**, da 27.'),
        simMira('sr-cadena', 'Con dos términos se **divide** y se saca la raíz de los saltos.', { p: 5, r: 1, meta: 40, i0: 3, ver: 0 }, [
          ['El tercero es 5 y el sexto, 40.', {}, '$a_3 = 5, \\ a_6 = 40$'],
          ['Se multiplicó por 8 en tres saltos.', { e: 1 }, '$r^3 = \\tfrac{40}{5} = 8$'],
          ['Dos por dos por dos: la razón es 2.', { r: 2, ver: 3 }, '$r = \\sqrt[3]{8} = 2$'],
          ['Hacia atrás se divide.', { e: 0 }, '$a_1 = 5 \\div 2^2 = 1.25$'],
        ], '$r^{\\,m-k} = \\tfrac{a_m}{a_k}$.'), ['sr-cuadros']],
    ],
    error: simHaz('sr-fotos', 'Una foto pasa de 10 a 40 cm en **dos ampliaciones iguales**. Arrastra la de en medio hasta que las dos crezcan lo mismo.',
      { v: {}, mueve: ['x'], hasta: (c, v) => v.x === 20, sol: { x: 20 },
        predice: { q: '¿Cuánto mide la de en medio?', ops: ['25 cm', '20 cm', '30 cm'], bien: 1, porque: 'De 10 a 20 y de 20 a 40 se duplica las dos veces. 25 sería sumando.' } }, 'En una geométrica «la mitad del camino» **no** es el promedio.'),
    problema: simHaz('sr-barras', 'Una moto cuesta 16 millones y cada año conserva **tres cuartos** de su valor. Avanza hasta la primera barra que vale **menos de la mitad**.',
      { v: { geo: 1, a: 16, d: 0.75, tx: '0.75', N: 7, u: 7, meta: 8, nom: 'la barra' }, mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 },
        predice: { q: '¿Cuántos años tienen que pasar?', ops: ['2 años', '4 años', '3 años'], bien: 2, porque: '16, 12, 9 y 6.75: tres años, en la cuarta barra.' } }, 'Cada año pierde menos plata: pierde un cuarto de **lo que queda**.'),
    cierre: 'El primero por la razón, tantas veces como **saltos** haya.',
  });


  // ============================================================================================== alg-14d · el listón
  // Pedazos a·r^i puestos uno tras otro sobre un listón de largo 1; la cuenta avanza en una fila de puntos.
  const LX = t => 20 + t * 300, DX = (v, i) => 40 + (i - 1) * 260 / (v.N - 1), suma = (v, n) => { let s = 0; for (let i = 0; i < n; i++) s += v.a * v.r ** i; return s; };
  M['sr-liston'] = {
    alto: 168, v: { a: 0.5, r: 0.5, N: 8, k: 0, lim: 0, tres: 0, copia: 0, queda: 0 },
    mandos: { k: { et: 'Hasta dónde va', min: 0, max: 8, paso: 1, cara: 'h', en: v => [DX(v, Math.max(0.6, v.k)), 134], de: (x, y, v) => Math.min(v.N, (x - 40) * (v.N - 1) / 260 + 1), limita: v => v.k <= v.N } },
    calc: v => ({ s: suma(v, v.k) }),
    dib(v, K) {
      let s = K.r(20, 44, 300, 40, 'fc', 4), x = 0;
      if (v.tres) s += [1, 2].map(i => K.l(LX(i / v.tres), 38, LX(i / v.tres), 90, 'lm d')).join('');
      for (let i = 0; i < v.N; i++) { const w = v.a * v.r ** i; s += K.f(c01(v.k - i), K.r(LX(x), 44, w * 300, 40, ['fa', 'fg', 'ff'][i % 3], w > 0.02 ? 3 : 0)); x += w; }
      if (v.lim) s += K.l(LX(v.lim), 32, LX(v.lim), 92, 'lg gr') + K.t(LX(v.lim), 24, v.rot || '', 's tg');
      s += K.f(v.copia, K.cota(LX(0), 98, LX(v.a), 98, 'el primero', 'ta') + K.cota(LX(v.a), 98, LX(v.a / (1 - v.r)), 98, 'una copia de todo', 'tg'));
      s += K.f(1 - v.copia, K.l(40, 134, 300, 134, 'lm') + lista(v.N, i => K.c(DX(v, i + 1), 134, 3.5, i < v.k ? 'fA' : 'fM')).join('') + K.t(170, 162, 'pedazos', 's tm'));
      return s;
    },
    lee: (v, c) => (v.k ? `$\\text{van } ${T(c.s)}$` : ''),
    dice: v => (v.k ? `Ya van ${v.k} ${v.k === 1 ? 'pedazo' : 'pedazos'}.` : 'Arrastra para ir poniendo pedazos.'),
  };
  M['sr-liston-queda'] = { ...M['sr-liston'], lee: v => (v.k ? `$\\text{queda } \\tfrac{1}{${2 ** v.k}}$` : ''), dice: v => `Día ${v.k}: siempre queda un poco.` };
  // S y rS corrida un puesto.
  const QX = i => 74 + i * 56, ficha = (K, x, y, t, cls) => K.r(x - 25, y - 17, 50, 34, cls, 8) + K.t(x, y + 5, t, 's');
  M['sr-corre'] = {
    alto: 168, v: { a: 3, r: 2, n: 4, q: 0, e: 0 },
    mandos: { q: { et: 'Fila que se corre', min: 0, max: 1, paso: 0.25, cara: 'h', en: v => [QX(v.n - 1 + v.q) + 25, 116], de: (x, y, v) => (x - 99) / 56 - v.n + 1 } },
    calc: v => ({ sale: v.a * v.r ** v.n }),
    dib(v, K) {
      let s = K.t(20, 51, 'S', 'b ta') + K.t(20, 121, `${v.r}S`, 'b tg');
      const junta = c01((v.q - 0.8) * 5);
      s += lista(v.n, i => ficha(K, QX(i), 46, v.a * v.r ** i, 'fa')).join('') + lista(v.n, i => ficha(K, QX(i + v.q), 116, v.a * v.r ** (i + 1), 'fg')).join('');
      s += K.f(junta, lista(v.n - 1, i => K.l(QX(i + 1) - 22, 134, QX(i + 1) + 22, 28, 'lf gr')).join(''));
      return s + K.f(v.e, K.r(QX(0) - 29, 25, 58, 42, 'fn', 10) + K.r(QX(v.n) - 29, 95, 58, 42, 'fn', 10));
    },
    lee: (v, c) => (v.q === 1 ? `$${v.r}S - S = ${c.sale} - ${v.a}$` : ''),
    dice: v => (v.q === 1 ? 'Los iguales se tachan: solo quedan las puntas.' : 'Corre la fila dorada un puesto, hasta que los iguales queden uno sobre otro.'),
  };
  // La razón decide si hay suma: barras 1, r, r²… y debajo, todas puestas en fila.
  const VX = i => 34 + i * 34;
  M['sr-cabe'] = {
    alto: 176, v: { r: 0.3 },
    mandos: { r: { et: 'Razón', min: 0.1, max: 1.2, paso: 0.1, cara: 'v', en: v => [VX(1), 108 - v.r * 72], de: (x, y) => (108 - y) / 72 } },
    calc: v => ({ s: v.r < 1 ? 1 / (1 - v.r) : 99 }),
    dib(v, K, c) {
      let s = K.l(14, 108, 328, 108, 'lm'), x = 0;
      for (let i = 0; i < 9; i++) { const h = Math.min(98, v.r ** i * 72); s += K.r(VX(i) - 12, 108 - h, 24, h, i % 2 ? 'fg' : 'fa', 3); }
      s += K.r(20, 128, 300, 24, 'fc', 4);
      for (let i = 0; i < 40 && x < 12; i++) { const w = Math.min(v.r ** i, 12 - x); if (w > 0.02) s += K.r(20 + x * 25, 128, w * 25, 24, i % 2 ? 'fg' : 'fa', 1); x += v.r ** i; }
      return s + (c.s > 12 ? VV.flecha(296, 164, 326, 164, 'lf') + K.t(290, 169, 'no cabe: sigue sin parar', 's tf', 'end') : K.t(20, 169, 'todos los pedazos en fila', 's tm', 'start'));
    },
    lee: v => `$r = ${v.r}$`,
    dice: (v, c) => (v.r >= 1 ? 'Los pedazos ya no se encogen: la fila no termina nunca.' : 'La fila se detiene: la suma existe.'),
  };
  // Lo que queda en el cuerpo tras cada dosis.
  const dosis = (v, n) => v.D * (1 - v.r ** n) / (1 - v.r);
  M['sr-dosis'] = {
    alto: 172, v: { D: 40, r: 0.2, N: 7, k: 1, lim: 50 },
    mandos: { k: { et: 'Hasta dónde va', min: 1, max: 7, paso: 1, cara: 'h', en: v => [40 + (v.k - 1) * 43, 142 - dosis(v, v.k) * 2], de: x => (x - 40) / 43 + 1 } },
    calc: v => ({ s: dosis(v, v.k) }),
    dib(v, K) {
      let s = K.l(16, 142, 330, 142, 'lm') + K.l(16, 142 - v.lim * 2, 330, 142 - v.lim * 2, 'lg d') + K.t(330, 142 - v.lim * 2 - 8, `${v.lim} mg`, 's tg', 'end');
      for (let i = 1; i <= v.N; i++) { const x = 40 + (i - 1) * 43, t = dosis(v, i), n = v.D; s += K.f(c01(v.k - i + 1), K.r(x - 15, 142 - (t - n) * 2, 30, (t - n) * 2, 'fz', 2) + K.r(x - 15, 142 - t * 2, 30, n * 2, 'fa', 3)) + K.t(x, 160, i, 's tm'); }
      return s;
    },
    lee: (v, c) => `$\\text{en el cuerpo: } ${T(R(c.s * 100) / 100)} \\text{ mg}$`,
    dice: v => `Dosis ${v.k}: los 40 mg nuevos más lo que quedaba.`,
  };

  xpMolde('alg-14d', {
    reto: simHaz('sr-liston-queda', 'De un listón se corta cada día **la mitad de lo que queda**. Arrastra hasta el primer día en que quede menos de **1/50**.',
      { v: { rot: '' }, mueve: ['k'], hasta: (c, v) => v.k === 6, sol: { k: 6 } }, 'Nunca se acaba, pero lo que queda es cada vez **más pequeño**.'),
    ideas: [
      ['Correr y restar', simHaz('sr-corre', 'S = 3 + 6 + 12 + 24, y debajo está **2S**. Corre la fila dorada un puesto para que los iguales queden juntos.',
        { v: {}, mueve: ['q'], hasta: (c, v) => v.q === 1, sol: { q: 1 },
          predice: { q: 'Si se restan las dos filas, ¿cuántos números sobreviven?', ops: ['Ninguno', 'Los cuatro', 'Dos'], bien: 2, porque: 'Quedan el 48, que sobra, y el 3, sin pareja.' } }, 'S = 48 − 3 = **45**, sin sumar uno por uno.'),
        simMira('sr-corre', 'Así se suma una **geométrica** de cualquier largo.', { a: 2, r: 3, n: 4, q: 0 }, [
          ['S y, debajo, S por la razón: 3S.', {}, '$S = 2 + 6 + 18 + 54$'],
          ['Corrida un puesto, casi todo se repite.', { q: 1 }, '$3S - S$'],
          ['Solo quedan las dos puntas.', { e: 1 }, '$2S = 162 - 2 = 160$'],
          ['Y se divide entre la razón menos uno.', { e: 0.6 }, '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$'],
        ], '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$, si $r \\neq 1$.'), ['sr-bloques', 'sr-tanque']],
      ['Infinitos que sí suman', simHaz('sr-liston', 'Se pone un tercio de listón, luego un tercio de eso, y así. Pon **siete** pedazos y mira a dónde llegan.',
        { v: { a: 1 / 3, r: 1 / 3 }, mueve: ['k'], hasta: (c, v) => v.k >= 7, sol: { k: 7 },
          predice: { q: 'Si se siguiera para siempre, ¿hasta dónde llegarían?', ops: ['Todo el listón', 'La mitad', 'Más que el listón'], bien: 1, porque: 'Se pegan a 0.5 y nunca lo pasan.' } }, 'Infinitos pedazos pueden sumar algo **finito**.'),
        simMira('sr-liston', 'El truco: después del primero hay una **copia en pequeño** de todo.', { a: 0.5, r: 1 / 3, k: 1 }, [
          ['Una mitad, y cada pedazo es un tercio del anterior.', { k: 3 }, '$S = \\tfrac12 + \\tfrac16 + \\tfrac{1}{18} + \\cdots$'],
          ['Lo que sigue al primero es todo, encogido.', { k: 8, copia: 1 }, '$S = a_1 + r \\cdot S$'],
          ['De ahí se despeja la S.', { lim: 0.75, rot: '3/4' }, '$S = \\tfrac{a_1}{1 - r}$'],
          ['Un medio entre dos tercios: tres cuartos.', { copia: 0 }, '$S = \\tfrac12 \\div \\tfrac23 = \\tfrac34$'],
        ], 'Si $|r| < 1$: $S = \\tfrac{a_1}{1 - r}$.'), ['sr-rana', 'sr-segundo-salto']],
      ['Decimales que se repiten', simHaz('sr-liston', 'El decimal **0.6666…** es 0.6 + 0.06 + 0.006 + … Pon cuatro pedazos y mira en qué raya se detiene.',
        { v: { a: 0.6, r: 0.1, tres: 3, N: 5 }, mueve: ['k'], hasta: (c, v) => v.k >= 4, sol: { k: 4 },
          predice: { q: '¿Qué fracción es?', ops: ['66/100', '6/10', '2/3'], bien: 2, porque: 'Se pega a la segunda raya de los tercios.' } }, '0.666… es exactamente **2/3**.'),
        simMira('sr-liston', 'Un decimal periódico es una **suma infinita**.', { a: 0.27, r: 0.01, N: 5, k: 0 }, [
          ['En 0.2727… se repite el 27.', { k: 1 }, '$0.27$'],
          ['Luego, 27 diezmilésimas, y así.', { k: 3 }, '$0.27 + 0.0027 + \\cdots$'],
          ['La razón es un centésimo.', { k: 5 }, '$r = \\tfrac{1}{100}$'],
          ['Veintisiete sobre noventa y nueve.', { lim: 3 / 11, rot: '3/11' }, '$\\tfrac{0.27}{1 - 0.01} = \\tfrac{27}{99} = \\tfrac{3}{11}$'],
        ], 'El período sobre tantos **nueves** como cifras tenga.'), []],
    ],
    error: simHaz('sr-cabe', 'La suma infinita **no siempre existe**. Sube la segunda barra hasta que la fila de abajo no se detenga.',
      { v: {}, mueve: ['r'], hasta: (c, v) => v.r >= 1, sol: { r: 1 },
        predice: { q: '¿Desde qué razón deja de haber suma?', ops: ['Desde 0.5', 'Desde 1', 'Siempre hay suma'], bien: 1, porque: 'Con razón 1 o más, los pedazos no se encogen.' } }, 'Primero se mira la razón: solo hay suma si $|r| < 1$.'),
    problema: simHaz('sr-dosis', 'Tomas 40 mg cada día y al día siguiente queda **la quinta parte** de lo que había. Avanza hasta la quinta dosis y mira qué pasa.',
      { v: {}, mueve: ['k'], hasta: (c, v) => v.k >= 5, sol: { k: 5 },
        predice: { q: 'Con los meses, ¿cuánto habrá tras cada dosis?', ops: ['Casi 50 mg', 'Sin tope', '40 mg'], bien: 0, porque: '40 + 8 + 1.6 + … = 40 ÷ 0.8 = 50.' } }, 'Se acerca a 50 mg: $\\tfrac{40}{1 - 0.2}$.'),
    cierre: 'Correr y restar para sumas cortas; $\\tfrac{a_1}{1 - r}$ si los pedazos **se encogen**.',
  });

  // ================================================================================================= alg-15 · Σ y Π
  const FT = { lin: (v, k) => v.c * k + v.d, cua: (v, k) => k * k, cte: v => v.d };
  const receta = v => (v.f === 'cua' ? 'k²' : v.f === 'cte' ? String(v.d) : `${v.c === 1 ? '' : v.c}k${v.d ? (v.d > 0 ? ' + ' : ' − ') + Math.abs(v.d) : ''}`);
  const rTeX = v => receta(v).replace('²', '^2').replace('−', '-');
  const OX = (v, k) => 116 + (k - v.lo + 0.5) * 212 / (v.hi - v.lo + 1), OY = (v, y) => 140 - y * v.u;
  const signo = (K, v, on) => K.t(46, 96, 'Σ', 'B ta') + K.t(46, 66, v.hi, on ? 'tg' : 's tm') + K.t(46, 118, `k = ${v.lo}`, on ? 'tg' : 's tm') + K.t(46, 146, receta(v), '');
  M['sr-torres'] = {
    alto: 170, v: { f: 'lin', c: 1, d: 0, lo: 1, hi: 4, k: 1, u: 4, e: 0, ap: 0 },
    mandos: { k: { et: 'Hasta dónde va', min: 0, max: 9, paso: 1, cara: 'h', en: v => [Math.max(100, OX(v, v.k)), v.k < v.lo ? 126 : OY(v, FT[v.f](v, v.k))], de: (x, y, v) => Math.min(v.hi, (x - 116) * (v.hi - v.lo + 1) / 212 + v.lo - 0.5), limita: v => v.k <= v.hi } },
    calc: v => ({ s: lista(Math.max(0, Math.floor(v.k) - v.lo + 1), i => FT[v.f](v, v.lo + i)) }),
    dib(v, K) {
      const w = Math.min(34, 212 / (v.hi - v.lo + 1) - 6);
      let s = signo(K, v, v.e > 0.5) + K.l(92, 140, 332, 140, 'lm'), ac = 0;
      for (let k = v.lo; k <= v.hi; k++) {
        const y = FT[v.f](v, k), x = K.lerp(OX(v, k), 300, v.ap), b = K.lerp(140, 140 - ac * v.u, v.ap);
        s += K.f(c01(v.k - k + 1), K.r(x - w / 2, b - y * v.u, w, y * v.u - 1, (k - v.lo) % 2 ? 'fg' : 'fa', 3) + K.f(1 - v.ap, K.t(OX(v, k), OY(v, y) - 16 < 12 ? 12 : OY(v, y) - (v.k === k ? 18 : 6), y, 's')));
        s += K.f(1 - v.ap, K.t(OX(v, k), 158, k, 's tm')); ac += y;
      }
      return s;
    },
    lee: (v, c) => (c.s.length ? `$${c.s.join(' + ')}$` : ''),
    dice: v => (v.k < v.lo ? 'Arrastra la k: cada paso pone una torre.' : `k va en ${v.k}. ${v.k < v.hi ? 'Falta para llegar al de arriba.' : 'Llegó al número de arriba.'}`),
  };
  // La máquina hace una torre por número; la quinta la pone el estudiante.
  M['sr-regla'] = {
    alto: 176, v: { h: 3 },
    mandos: { h: { et: 'Quinta torre', min: 1, max: 15, paso: 1, cara: 'v', en: v => [282, 146 - v.h * 8.6], de: (x, y) => (146 - y) / 8.6 } },
    calc: () => ({}),
    dib(v, K) {
      let s = K.l(20, 146, 328, 146, 'lm');
      [3, 5, 7, 9].forEach((y, i) => { s += lista(y, q => K.r(38 + i * 58, 146 - (q + 1) * 8.6, 32, 7.4, 'fa', 2)).join('') + K.t(54 + i * 58, 166, i + 1, 's tm') + K.t(54 + i * 58, 138 - y * 8.6, y, 's'); });
      return s + lista(R(v.h), q => K.r(266, 146 - (q + 1) * 8.6, 32, 7.4, 'fg', 2)).join('') + K.t(282, 166, 5, 's tg');
    },
    lee: () => '', dice: () => 'La máquina sigue siempre la misma receta.',
  };
  // Cada término es k y un pedazo fijo: se separan las dos familias.
  M['sr-parte'] = {
    alto: 178, v: { n: 6, c: 1, d: 2, q: 0, u: 9, e: 0 },
    mandos: { q: { et: 'Fila que se corre', min: 0, max: 10, paso: 1, cara: 'v', inv: [1], en: v => [318, 126 - (v.c * v.n + v.d / 2) * v.u + v.q * ((v.c * v.n + v.d) * v.u + 10) / 10], de: (x, y, v) => (y - 126 + (v.c * v.n + v.d / 2) * v.u) * 10 / ((v.c * v.n + v.d) * v.u + 10) } },
    calc: v => ({ a: v.c * v.n * (v.n + 1) / 2, b: v.d * v.n }),
    dib(v, K, c) {
      const w = 272 / v.n; let s = K.l(20, 126, 300, 126, 'lm');
      for (let k = 1; k <= v.n; k++) {
        const x = 24 + (k - 1) * w, h = v.c * k * v.u, t = v.q / 10, y = K.lerp(126 - h - v.d * v.u, 136, t);
        s += K.r(x, 126 - h, w - 5, h - 1, 'fa', 3) + K.r(x, y, w - 5, v.d * v.u - 1, 'fg', 3);
        s += K.f(1 - t, K.t(x + w / 2 - 2, 146, k, 's tm'));
      }
      return s + K.f(v.e, K.t(24, 22, `${c.a} azules`, 'ta', 'start') + K.t(24, 44, `${c.b} dorados`, 'tg', 'start'));
    },
    lee: v => (v.q === 10 ? `$${v.c === 1 ? '' : v.c}(1 + 2 + \\cdots + ${v.n}) \\ + \\ ${v.n} \\cdot ${v.d}$` : `$\\textstyle\\sum (${v.c === 1 ? '' : v.c}k + ${v.d})$`),
    dice: v => (v.q === 10 ? 'Dos sumas fáciles en lugar de una rara.' : 'Baja lo dorado hasta el piso.'),
  };
  // 1/k − 1/(k + 1): los pedazos se encadenan.
  const HX = t => 20 + t * 300;
  M['sr-telescopio'] = {
    alto: 150, v: { n: 0.4, N: 6, e: 0 },
    mandos: { n: { et: 'Cuántos van', min: 0, max: 6, paso: 1, cara: 'h', en: v => [HX(1 / (v.n + 1)) - 2, 104], de: x => 300 / Math.max(20, x - 18) - 1 } },
    calc: v => ({ fin: 1 / (v.n + 1) }),
    dib(v, K) {
      let s = K.r(20, 46, 300, 34, 'fc', 3);
      for (let k = 1; k <= v.N; k++) s += K.f(c01(v.n - k + 1), K.r(HX(1 / (k + 1)), 46, (1 / k - 1 / (k + 1)) * 300, 34, k % 2 ? 'fa' : 'fg', 2)) + (k <= 4 ? K.t(HX(1 / k), 38, k === 1 ? '1' : `1/${k}`, 's tm') : '');
      s += K.t(20, 38, '0', 's tm') + K.l(HX(1 / (v.n + 1)), 42, HX(1 / (v.n + 1)), 104, 'lm d');
      return s + K.f(v.e, K.c(HX(1), 63, 7, 'fA') + K.c(HX(1 / (v.n + 1)), 63, 7, 'fG') + K.t(176, 140, 'solo quedan las dos puntas', 's to'));
    },
    lee: v => (v.n > 0 && v.n < 4 ? `$${lista(v.n, i => `(${i ? `\\tfrac1${i + 1}` : '1'} - \\tfrac1${i + 2})`).join(' + ')}$` : v.n ? `$(1 - \\tfrac12) + \\cdots + (\\tfrac1${v.n} - \\tfrac1${v.n + 1})$` : ''),
    dice: v => (v.n ? `${v.n} ${v.n === 1 ? 'pedazo' : 'pedazos'}: donde acaba uno empieza el otro.` : 'Arrastra hacia la izquierda para poner pedazos.'),
  };
  // Π: colgar n cuadros en fila. En cada puesto queda una opción menos.
  const fac = n => (n <= 1 ? 1 : n * fac(n - 1));
  M['sr-cuelga'] = {
    alto: 174, v: { n: 1, N: 4 },
    mandos: { n: { et: 'Cuántos van', min: 1, max: 4, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 72 + 26, 38], de: x => (x - 66) / 72 + 1 } },
    calc: v => ({ f: fac(R(v.n)) }),
    dib(v, K, c) {
      let s = K.l(14, 14, 326, 14, 'lm');
      for (let i = 0; i < v.N; i++) { const on = c01(v.n - i); s += K.f(0.3 + 0.7 * on, K.l(40 + i * 72, 14, 40 + i * 72, 24, 'lm') + K.r(20 + i * 72, 24, 40, 30, on > 0.5 ? 'fg' : 'fn d', 3)) + K.f(on, K.t(40 + i * 72, 74, `${i + 1}`, 'tg') + (i ? K.t(4 + i * 72, 74, '×', 'tm') : '')); }
      const n = c.f, col = n > 6 ? 8 : n;
      return s + lista(n, q => K.r(170 - col * 16 + (q % col) * 32 + 3, 92 + Math.floor(q / col) * 24, 26, 18, 'fa', 3) + lista(R(v.n), j => K.c(170 - col * 16 + (q % col) * 32 + 16 + (j - (R(v.n) - 1) / 2) * 5.4, 101 + Math.floor(q / col) * 24, 1.8, 'fA')).join('')).join('');
    },
    lee: v => `$${lista(v.n, i => i + 1).join(' \\cdot ')}$`,
    dice: v => `${v.n} ${v.n === 1 ? 'cuadro' : 'cuadros'}. Abajo están todas las maneras de colgarlos.`,
  };

  xpMolde('alg-15', {
    reto: simHaz('sr-regla', 'Una máquina hace una torre por cada número: 3, 5, 7, 9… Arrastra **la quinta** hasta la altura que le toca.',
      { v: {}, mueve: ['h'], hasta: (c, v) => v.h === 11, sol: { h: 11 } }, 'La receta era **2k + 1**: con k = 5 da 11.'),
    ideas: [
      ['Leer la Σ', simHaz('sr-torres', 'La Σ manda a sumar: k empieza **abajo** y termina **arriba**. Lleva la k hasta el final.',
        { v: { f: 'cua', lo: 2, hi: 5, k: 1, u: 4.2 }, mueve: ['k'], hasta: (c, v) => v.k >= 5, sol: { k: 5 },
          predice: { q: 'De k = 2 a 5, ¿cuántos números se suman?', ops: ['3', '5', '4'], bien: 2, porque: 'Son 2, 3, 4 y 5: cuatro.' } }, 'Cada k da **un sumando**: 4 + 9 + 16 + 25.'),
        simMira('sr-torres', '**Sigma** es una orden corta: haz esto con cada k y suma.', { c: 3, d: -1, k: 0, u: 5 }, [
          ['Abajo está donde empieza; arriba, donde acaba.', { e: 1 }, '$\\sum_{k=1}^{4}(3k - 1)$'],
          ['Con k = 1 la receta da 2.', { k: 1 }, '$3 \\cdot 1 - 1 = 2$'],
          ['Con 2, 3 y 4 da 5, 8 y 11.', { k: 4, e: 0 }, '$2, \\ 5, \\ 8, \\ 11$'],
          ['Y se apila todo.', { ap: 1 }, '$2 + 5 + 8 + 11 = 26$'],
        ], '$\\sum$: pon cada k en la receta y suma.'), ['sr-limites', 'sr-receta']],
      ['Partir la suma', simHaz('sr-parte', 'Cada torre tiene **k** cubos azules y **2** dorados. Baja los dorados para contarlos aparte.',
        { v: {}, mueve: ['q'], hasta: (c, v) => v.q === 10, sol: { q: 10 },
          predice: { q: 'De k = 1 a 6, ¿cuántos dorados hay?', ops: ['2', '12', '8'], bien: 1, porque: 'Hay 2 en cada una de las 6 torres.' } }, 'La constante se suma **una vez por cada k**.'),
        simMira('sr-parte', 'La suma se **parte** y los números de adelante salen.', { n: 6, c: 2, d: 3, u: 6, q: 0 }, [
          ['Seis torres de dos k más tres.', {}, '$\\sum_{k=1}^{6}(2k + 3)$'],
          ['Se separan en dos sumas.', { q: 10 }, '$2\\sum k + \\sum 3$'],
          ['De 1 a 6 suman 21; seis treses, 18.', { e: 1 }, '$2 \\cdot 21 + 18 = 60$'],
          ['Con letras queda así.', { e: 0.7 }, '$c\\sum k + nd$'],
        ], '$\\sum_{k=1}^{n} (ck + d) = c\\,\\tfrac{n(n+1)}{2} + nd$.'), ['sr-dos-partes']],
      ['Lo que se cancela', simHaz('sr-telescopio', 'Cada pedazo va de una fracción a la siguiente: de 1 a 1/2, de 1/2 a 1/3… Pon **cinco**.',
        { v: { n: 0 }, mueve: ['n'], hasta: (c, v) => v.n >= 5, sol: { n: 5 },
          predice: { q: 'Al sumarlos, ¿qué números importan al final?', ops: ['Todos', 'El primero y el último', 'Ninguno'], bien: 1, porque: 'Queda de 1/6 a 1: los de en medio se borran.' } }, 'La suma es 1 − 1/6 = **5/6**.'),
        simMira('sr-telescopio', 'Una suma **telescópica** se cierra como un catalejo.', { n: 0.01 }, [
          ['Uno menos un medio.', { n: 1 }, '$1 - \\tfrac12$'],
          ['El siguiente pone el medio que se quitó.', { n: 2 }, '$1 - \\tfrac12 + \\tfrac12 - \\tfrac13$'],
          ['Con cuatro pasa lo mismo.', { n: 4 }, '$\\sum_{k=1}^{4}(\\tfrac1k - \\tfrac{1}{k+1})$'],
          ['Quedan el primero y el último.', { e: 1 }, '$1 - \\tfrac15 = \\tfrac45$'],
        ], '$\\sum_{k=1}^{n}(\\tfrac1k - \\tfrac{1}{k+1}) = 1 - \\tfrac{1}{n+1}$.'), []],
      ['Π: multiplicar', simHaz('sr-cuelga', 'La Π es igual a la Σ, pero **multiplica**. Pon cuatro cuadros en la pared y mira de cuántas maneras se cuelgan.',
        { v: {}, mueve: ['n'], hasta: (c, v) => v.n === 4, sol: { n: 4 },
          predice: { q: '¿De cuántas maneras se cuelgan 4 cuadros?', ops: ['24', '10', '16'], bien: 0, porque: '1 · 2 · 3 · 4 = 24, no 1 + 2 + 3 + 4.' } }, '1 · 2 · 3 · 4 se escribe **4!** y vale 24.'),
        simMira('sr-cuelga', 'Multiplicar de 1 a n es el **factorial**.', { n: 1 }, [
          ['Un cuadro: una manera.', {}, '$1! = 1$'],
          ['Con dos, se dobla.', { n: 2 }, '$2! = 1 \\cdot 2$'],
          ['Con tres, por tres: seis.', { n: 3 }, '$3! = 6$'],
          ['Con cuatro, por cuatro.', { n: 4 }, '$\\prod_{k=1}^{4} k = 4! = 24$'],
        ], '$\\prod_{k=1}^{n} k = n!$, y por acuerdo $0! = 1$.'), ['sr-repisa']],
    ],
    error: simHaz('sr-torres', 'Pedro dice que la suma de **5**, con k de 3 a 8, es 5: «porque no hay k». Lleva la k hasta el final.',
      { v: { f: 'cte', d: 5, lo: 3, hi: 8, k: 2, u: 12 }, mueve: ['k'], hasta: (c, v) => v.k >= 8, sol: { k: 8 },
        predice: { q: '¿Cuánto da de verdad?', ops: ['5', '25', '30'], bien: 2, porque: 'De 3 a 8 hay 6 valores de k: 6 · 5 = 30.' } }, 'De 3 a 8 hay 8 − 3 **+ 1** sumandos.'),
    problema: simHaz('sr-torres', 'Un domiciliario gana **4k + 6** mil pesos el día k. Avanza los seis días para ver cuánto junta.',
      { v: { c: 4, d: 6, lo: 1, hi: 6, k: 0, u: 3.6 }, mueve: ['k'], hasta: (c, v) => v.k >= 6, sol: { k: 6 },
        predice: { q: '¿Cuánto junta en los seis días?', ops: ['30 mil', '90 mil', '120 mil'], bien: 2, porque: '4 · 21 + 6 · 6 = 84 + 36 = 120.' } }, 'Partida es más fácil: $4 \\cdot 21 + 6 \\cdot 6 = 120$.'),
    cierre: 'Σ suma y Π multiplica: **de dónde a dónde** y con qué receta.',
  });
}
