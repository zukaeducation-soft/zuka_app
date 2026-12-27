// Álgebra · mundo «Sucesiones y Series» con el molde único (spec 2026-12-26-molde-unico): alg-14, alg-14b, alg-14c, alg-14d y alg-15.
// Una historia real por lección (spec 2026-12-27-clases-narradas): las cigarras de Banneker, la rampa de Galileo, la noche de Mullis,
// Aquiles y la tortuga, y la letra de Euler. Datos con su respaldo en la spec.
// Todo mando con `en` se arrastra sobre la figura misma. Va después de explora-molde.js; los ejercicios, en js/games/series-molde.js.
{
  const c01 = x => Math.max(0, Math.min(1, x)), R = Math.round, M = SIM.modelos;
  const sig = x => String(Math.round(x * 100) / 100).replace('-', '−');
  const lista = (n, f) => Array.from({ length: Math.max(0, n) }, (_, i) => f(i));
  const T = s => String(Math.round(s * 10000) / 10000);                    // en TeX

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
      if (v.meta) s += K.l(30, BY(v, v.meta), 332, BY(v, v.meta), 'lf d') + K.t(332, BY(v, v.meta) - 7, v.rot || `meta: ${v.meta}`, 's tf', 'end');
      return s;
    },
    lee: v => (v.geo ? `$${v.a} \\cdot ${v.tx || v.d}^{${v.k - 1}}$` : `$${v.a} + ${v.k - 1} \\cdot ${v.d}$`),
    dice: v => `Vas en ${v.nom || 'la semana'} ${v.k}.`,
  };

  // ============================================================================================== alg-14 · las cigarras que cuentan
  // Banneker, 1749: h huecos, c cigarras afuera, a cuántos años lleva anotados, q la pregunta.
  M['sr-h-cigarra'] = {
    alto: 184, v: { h: 0, c: 0, a: 1, q: 0, fin: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v, K) {
      const H = HIS;
      let s = H.noche(184, { luna: [306, 30] }) + H.suelo(112, 184) + H.arbol(62, 113, 1);
      s += [[28, 146], [92, 158], [140, 142], [186, 162], [238, 150]].map(([x, y], i) => H.f(1 - v.c * 0.75, H.ninfa(x, y, 1)) + H.f(v.h, H.e(x + 6, 113, 6, 2.4, 'hueco'))).join('');
      s += H.f(v.c, [[56, 70, 0.8, 10], [80, 88, 0.7, -20], [38, 58, 0.7, 30], [112, 60, 0.8, 50], [136, 84, 0.7, -35], [104, 96, 0.7, 15]].map(q => H.cigarra(...q)).join(''));
      s += H.hoja(158, 18, 74, 86, v.fin > 0.5 ? [['1970'], ['1987'], ['2004'], ['2021', v.a > 1.5 ? 1 : 0]] : [['1749', v.a - 0], ['1766', v.a - 1], ['1783', v.a - 2], ['¿…?', v.q]]);
      return s + H.persona(272, 114, 1.05, { piel: 2, tela: 1, mano: [-30, -46] });
    },
  };
  // Salidas en a + (i − anc)·d. Bajo tierra, lo que esperan; arriba, el año en que salen. k: hasta cuál se ha avanzado.
  const CA = (v, i) => v.a + (i - v.anc) * v.d, CX = (v, y) => 34 + (y - v.y0) * 272 / v.sp;
  M['sr-cig'] = {
    alto: 172, v: { a: 1749, d: 17, anc: 1, N: 5, k: 1, e: 0, y0: 1745, sp: 76, meta: 0, obj: 0 },
    mandos: {
      k: { et: 'Hasta qué salida va', min: 1, max: 7, paso: 1, cara: 'h', en: v => [CX(v, CA(v, v.k)), 94], de: (x, y, v) => Math.min(v.N, ((x - 34) * v.sp / 272 + v.y0 - CA(v, 1)) / v.d + 1), limita: v => v.k <= v.N },
      d: { et: 'Años de espera', min: 8, max: 15, paso: 1, cara: 'h', en: v => [CX(v, CA(v, v.anc + 1)), 94], de: (x, y, v) => (x - 34) * v.sp / 272 + v.y0 - v.a },
    },
    calc: v => ({ x: CA(v, v.k) }),
    dib(v, K) {
      const H = HIS; let s = H.noche(172) + H.suelo(94, 172);
      if (v.bus) {   // solo se conocen las salidas 2 y 5: lo demás se descubre (arc: las esperas, rev: cuánto dura cada una, pri: la primera)
        for (let i = 1; i <= 5; i++) {
          const x = CX(v, CA(v, i)), w = CX(v, CA(v, i - 1)), on = i === 1 ? v.pri : i === 2 || i === 5 ? 1 : v.rev;
          s += H.e(x, 95, 6, 2.4, 'hueco') + K.t(x, 120, i, 's ht hm') + H.f(on, H.cigarra(x, 64, 0.9) + H.t(x, 38, R(CA(v, i)), 's'), `sale${i}`);
          if (i > 1) s += H.f(i === 2 ? v.pri : v.arc, H.p(`M${K.n(w)} 126 Q${K.n((x + w) / 2)} 176 ${K.n(x)} 126`, 'lio') + H.t((x + w) / 2, 143, v.rev > 0.5 ? `+${v.d}` : '?', 's ho'), `arco${i}`);
        }
        return s;
      }
      if (v.meta) s += H.l(CX(v, v.meta), 22, CX(v, v.meta), 94, 'lil pun') + H.t(CX(v, v.meta), 16, R(v.meta), 's hl');
      for (let i = 1; i <= v.N; i++) {
        const x = CX(v, CA(v, i)), on = v.obj ? 1 : c01(v.k - i + 1);
        s += H.e(x, 95, 6, 2.4, 'hueco') + K.t(x, 120, i, 's ht hm');
        s += H.f(on, H.cigarra(x, 64, 0.9) + (!v.obj || i === v.anc || i === v.obj ? H.t(x, 38, R(CA(v, i)), 's') : ''));
        if (i > 1) { const w = CX(v, CA(v, i - 1)); s += H.f(on, H.p(`M${K.n(w)} 126 Q${K.n((x + w) / 2)} 176 ${K.n(x)} 126`, 'lio') + (v.obj ? '' : H.t((x + w) / 2, 143, v.e > 0.5 ? i - 1 : `+${v.d}`, 's ho'))); }
      }
      return s;
    },
    lee: v => (v.obj ? `$${v.a} + ${v.obj - v.anc} \\cdot ${v.d}$` : v.k > 1 ? `$${v.a} + ${v.k - 1} \\cdot ${v.d}$` : ''),
    dice: v => (v.obj ? `Con ${v.d} años de espera, la salida ${v.obj} cae en ${CA(v, v.obj)}.` : v.k > 1 ? `Vas en la salida ${v.k}: ${v.k - 1} ${v.k === 2 ? 'espera' : 'esperas'} de ${v.d} años.` : 'Arrastra hacia la derecha: el tiempo pasa y vuelven a salir.'),
  };
  // Dos clases de cigarra desde 1803: una sale cada 17 años y otra cada 13.
  const DX2 = y => 22 + y * 296 / 221;
  M['sr-cruce'] = {
    alto: 160, v: { k: 0 },
    mandos: { k: { et: 'Salidas de la de 17', min: 0, max: 13, paso: 1, cara: 'h', en: v => [DX2(17 * v.k), 140], de: x => (x - 22) * 221 / 296 / 17 } },
    calc: v => ({ y: 17 * v.k, r: (17 * v.k) % 13 }),
    dib(v, K, c) {
      const H = HIS, x = DX2(c.y), junta = v.k > 0 && c.r === 0;
      return H.noche(160) + H.t(22, 44, 'cada 17 años', 's ha', 'start') + H.t(22, 92, 'cada 13 años', 's ho', 'start') + H.l(x, 26, x, 140, 'li')
        + H.l(22, 60, 318, 60) + H.l(22, 108, 318, 108) + lista(14, i => H.c(DX2(17 * i), 60, 5, 'azul')).join('') + lista(18, i => H.c(DX2(13 * i), 108, 5, 'oro')).join('')
        + H.f(junta ? 1 : 0, H.c(x, 60, 9, 'azul') + H.c(x, 108, 9, 'oro')) + H.t(Math.max(34, Math.min(306, x)), 20, R(1803 + c.y), '');
    },
    lee: v => `$1803 + ${v.k} \\cdot 17$`,
    dice: (v, c) => (v.k === 0 ? 'En 1803 salieron las dos. Arrastra de salida en salida.' : c.r ? `En ${1803 + c.y} la de 13 años no sale: solo hay una.` : `En ${1803 + c.y} salen las dos a la vez.`),
  };
  const montaña = (H) => H.p('M0 180 L70 96 L104 124 L196 26 L268 108 L300 84 L340 130 V166 Q340 180 326 180 H14 Q0 180 0 166 Z', 'monte') + H.p('M196 26 L172 52 L184 58 L196 48 L208 60 L219 52 Z', 'nieve');
  const V14 = hisVueltas([
    (K) => montaña(HIS) + [['0 km', '28°', 164], ['1 km', '22°', 137], ['2 km', '16°', 110], ['3 km', '10°', 83], ['4 km', '4°', 56]].map(([a, b, y]) => HIS.l(66, y, 262, y, 'li pun') + HIS.t(58, y + 4, a, 's hm', 'end') + HIS.t(272, y + 4, b, 'ho', 'start')).join(''),
    (K) => HIS.suelo(34, 180) + HIS.r(150, 34, 40, 130, 'hueco') + [['afuera', '20°', 48], ['1 km', '50°', 88], ['2 km', '80°', 128]].map(([a, b, y], i) => HIS.l(120, y, 220, y, 'li pun') + HIS.t(112, y + 4, a, 's hm', 'end') + HIS.t(230, y + 4, b, 'ho', 'start')).join('') + HIS.l(170, 34, 170, 100) + HIS.r(158, 100, 24, 26, 'oro', 3),
    (K) => [2024, 2028, 2032, 2036].map((a, i) => HIS.r(22 + i * 77, 62, 64, 58, 'papel', 8) + HIS.r(22 + i * 77, 62, 64, 16, 'azul', 6) + `<text class="xt tinta" x="${54 + i * 77}" y="105" style="text-anchor:middle">${a}</text>` + (i ? HIS.t(15.5 + i * 77, 142, '+4', 's ho') : '')).join(''),
    (K) => [0, 1, 2, 3, 4, 5].map(i => HIS.r(40 + i * 44, 150 - (i + 1) * 20, 44, (i + 1) * 20, i % 2 ? 'azul' : 'monte', 2)).join('') + HIS.l(20, 151, 320, 151) + HIS.persona(238, 51, 0.62, { tela: 3, pelo: 'largo' }),
  ]);
  M['sr-v14'] = V14;

  xpMolde('alg-14', {
    historia: simMira('sr-h-cigarra', 'Esta es la historia de un insecto que sabe **contar hasta 17**.', {}, [
      ['Maryland, 1749. Benjamin Banneker tiene 17 años y ve que la tierra se llena de huecos.', { h: 1 }],
      ['De noche salen millones de cigarras de ojos rojos. Cantan unas semanas y desaparecen.', { c: 1 }],
      ['En 1766 vuelven. Banneker, que aprendió matemáticas casi por su cuenta, no lo olvida.', { a: 2 }],
      ['Y en 1783, otra vez. Entre salida y salida pasan 17 años bajo tierra, sin ver el sol.', { a: 3, c: 0.3 }],
      ['Con esas tres fechas le basta para anunciar un año que todavía no ha llegado.', { q: 1 }],
    ], 'Una lista de números con una regla se llama **sucesión**. Esta suma siempre lo mismo.'),
    recuerda: xpLazo('alg-0a', simHaz('sr-cig', 'Los años de las salidas forman un **conjunto**: {1749, 1766, 1783, …}. Arrastra hasta el elemento que anunció Banneker.',
      { v: { k: 3 }, mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 },
        predice: { q: '¿Qué año anunció?', ops: ['1790', '1800', '1817'], bien: 1, porque: '1783 + 17 = 1800, y ese año salieron.' } }, 'Un conjunto con una **regla**: así se sabe quién pertenece sin esperar a verlo.')),
    ideas: [
      ['Esperas, no salidas', simMira('sr-cig', 'Banneker acaba de usar una **progresión aritmética**.', { N: 5 }, [
          ['La primera salida fue en 1749. Ese es el primer término.', {}, '$a_1 = 1749$'],
          ['Cada espera suma 17 años: esa es la diferencia.', { k: 2 }, '$d = 17$'],
          ['Hasta la cuarta salida hay tres esperas, no cuatro.', { k: 4, e: 1 }, '$a_4 = 1749 + 3 \\cdot 17 = 1800$'],
          ['La primera no gasta espera. Por eso siempre es una menos.', { k: 5 }, '$a_n = a_1 + (n - 1)d$'],
        ], '$a_n = a_1 + (n-1)d$: el primero más los saltos. Si baja, $d$ es negativa.'),
        simHaz('sr-cig', 'Las descendientes de esas cigarras salieron en **1970**. Avanza hasta la **quinta** salida, contando la de 1970.',
        { v: { a: 1970, y0: 1965, sp: 92, N: 6 }, mueve: ['k'], hasta: (c, v) => v.k === 5, sol: { k: 5 },
          predice: { q: '¿En qué año es la quinta?', ops: ['2055', '2021', '2038'], bien: 2, porque: 'Son 4 esperas: 1970 + 68 = 2038.' } }, 'A la quinta se llega con **cuatro** saltos.'), ['sr-cerca']],
      ['Con dos basta', simMira('sr-cig', 'Otro diario, de otra familia, perdió páginas: solo quedan **dos** fechas. Alcanza.', { a: 1834, bus: 1, arc: 0, rev: 0, pri: 0, y0: 1829, sp: 78 }, [
          ['La segunda que anotó fue en 1851 y la quinta, en 1902.', {}, '$a_2 = 1851, \\ a_5 = 1902$'],
          ['De la 2 a la 5 hay tres esperas.', { arc: 1 }, '$5 - 2 = 3$'],
          ['Son 51 años repartidos en tres: 17 cada una.', { rev: 1 }, '$d = \\tfrac{1902 - 1851}{3} = 17$'],
          ['Con una espera hacia atrás aparece la primera.', { pri: 1 }, '$a_1 = 1851 - 17 = 1834$'],
        ], '$d = \\tfrac{a_m - a_k}{m - k}$: lo que cambió, repartido entre los saltos.'),
        simHaz('sr-cig', 'Otra clase: en un registro, la **tercera** salida es la de **1972** y la **séptima**, la de **2024**. Arrastra la cuarta hasta que la séptima cuadre.',
        { v: { a: 1972, anc: 3, d: 9, N: 7, obj: 7, y0: 1940, sp: 95, k: 1, meta: 2024 }, mueve: ['d'], hasta: (c, v) => v.d === 13, sol: { d: 13 },
          predice: { q: '¿Cada cuántos años sale?', ops: ['Cada 13', 'Cada 52', 'Cada 8'], bien: 0, porque: 'Son 52 años en 4 esperas (de la 3 a la 7): 13 cada una.' } }, 'Hay cigarras de **17** años y cigarras de **13**.'), ['sr-escalera']],
      ['¿Está en la lista?', simMira('sr-cig', 'Tu hermana quiere verlas en **2060**. ¿Pertenece ese año a la lista?', { a: 2004, N: 6, y0: 1999, sp: 94, k: 1, meta: 2060 }, [
          ['Salen en 2004, 2021, 2038… ¿alguna cae en 2060?', { k: 3 }, '$2060 - 2004 = 56$'],
          ['56 años de a 17 no salen justos: no está.', { k: 4 }, '$56 \\div 17 = 3.29\\ldots$'],
          ['¿Y en 2055? Son 51 años.', { meta: 2055 }, '$51 \\div 17 = 3$'],
          ['Tres esperas justas: 2055 sí pertenece.', { e: 1 }, '$2055 = 2004 + 3 \\cdot 17$'],
        ], 'Está si $\\tfrac{x - a_1}{d}$ da un entero que no sea negativo.'),
        xpLazo('ari-divisibilidad-5', simHaz('sr-cruce', 'Hay varias camadas, cada una con su cuenta. En **1803** salieron juntas una de 17 años y una de 13. Avanza hasta que se **vuelvan a encontrar**.',
        { v: {}, mueve: ['k'], hasta: (c, v) => v.k === 13, sol: { k: 13 },
          predice: { q: '¿Cuántos años pasan?', ops: ['30', '221', '34'], bien: 1, porque: '13 y 17 son primos: su mínimo común múltiplo es 13 · 17 = 221.' } }, 'Pasó en **2024**. El año pertenece a las dos listas: es su **intersección**.')), ['sr-puerta', 'sr-mareas']],
    ],
    aparece: simMira('sr-v14', 'Sumar siempre lo mismo es una costumbre del **mundo**. Mira dónde.', {}, [
      ['Sube los Andes: por cada kilómetro hace unos 6 grados menos. De ahí salen los pisos térmicos.', {}, '$28, 22, 16, 10, 4 \\quad d = -6$'],
      ['Baja a una mina y pasa al revés: unos 30 grados más por kilómetro.', { s: 1 }, '$20, 50, 80 \\quad d = 30$'],
      ['Los Juegos Olímpicos de verano van de cuatro en cuatro años.', { s: 2 }, '$2024, 2028, 2032 \\quad d = 4$'],
      ['Y cada escalera de tu casa es una progresión que subes sin pensarlo.', { s: 3 }, '$a_n = a_1 + (n - 1)d$'],
    ], 'Si entre vecinos el cambio es **siempre igual**, hay una progresión aritmética.'),
    error: simHaz('sr-cig', 'Un periodista escribe: «de 1749 a 1800 salieron **4 veces**, entonces pasaron 4 · 17 = 68 años». Avanza hasta 1800 y cuenta las esperas.',
      { v: { e: 1 }, mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 },
        predice: { q: '¿Cuántos años pasaron de verdad?', ops: ['68', '85', '51'], bien: 2, porque: '4 salidas, pero solo 3 esperas: 3 · 17 = 51.' } }, 'Términos = saltos **+ 1**.'),
    problema: xpLazo('ari-operar-4', simHaz('sr-cig', 'En **2021** salieron en quince estados de EE. UU. ¿Cuál será la **primera salida después del año 2100**? Avanza hasta ella.',
      { v: { a: 2021, N: 7, y0: 2016, sp: 113, meta: 2100 }, mueve: ['k'], hasta: (c, v) => v.k === 6, sol: { k: 6 },
        predice: { q: '¿En qué año será?', ops: ['2106', '2117', '2100'], bien: 0, porque: 'Cinco esperas: 2021 + 85 = 2106.' } }, 'Faltan 79 años: cuatro esperas no alcanzan, la **quinta** sí.')),
    final: simMira('sr-h-cigarra', '¿Y qué pasó con el anuncio de **Banneker**?', { a: 4, q: 1, h: 1 }, [
      ['En 1800, como él decía, las cigarras salieron. Lo dejó escrito en su diario.', { c: 1 }],
      ['Han seguido la cuenta sin fallar: 1970, 1987, 2004…', { fin: 1, a: 1, c: 0.4 }, '$1749 + 13 \\cdot 17 = 1970$'],
      ['En 2021 fue la salida número 17 desde aquella de 1749.', { a: 2, c: 1 }, '$1749 + 16 \\cdot 17 = 2021$'],
      ['¿Por qué 17? Quizá porque es primo: así casi ningún depredador lleva su mismo ritmo.', { c: 0.6 }],
    ], 'Quien conoce el **primero** y la **diferencia** puede leer el futuro de la lista.'),
    cierre: 'El primero más los saltos, y siempre hay **un salto menos** que el puesto.',
  });

  // ============================================================================================= alg-14b · el teatro
  const fila = (v, i) => v.a + v.d * i;
  // Un teatro y su gemelo volteado. g: qué tan lejos está el gemelo (0 = pegado).
  const TE = v => { const W = v.a + fila(v, v.n - 1), u = Math.min(13, 226 / W); return { W, u, h: 132 / v.n }; };
  M['sr-teatro'] = {
    alto: 172, v: { a: 3, d: 2, n: 6, g: 9, op: 1, cor: 0 },
    mandos: { g: { et: 'Copia volteada', min: 0, max: 9, paso: 1, cara: 'h', en: v => { const t = TE(v); return [36 + t.W * t.u + v.g * 5.4 + 8, 14 + 132 / 2]; }, de: (x, y, v) => { const t = TE(v); return (x - 44 - t.W * t.u) / 5.4; } } },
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
    dice: v => (v.g === 0 ? 'Todas las filas quedaron iguales.' : 'Junta la copia dorada, que es la misma pero volteada.'),
  };
  // El mismo, al revés: la gemela se quita (el error de olvidar la mitad).
  M['sr-teatro-quita'] = { ...M['sr-teatro'], lee: (v, c) => (v.g === 9 ? `$${v.n} \\cdot ${c.W} \\div 2$` : `$${v.n} \\cdot ${c.W}$`),
    dice: v => (v.g === 9 ? 'Quedaron dos recorridos iguales; el tuyo es uno solo.' : 'Así, pegados, hay dos recorridos. Saca lo dorado hacia la derecha.') };
  // Filas que van apareciendo hacia abajo; a la derecha, los saltos.
  const FY = i => 16 + i * 15;
  M['sr-filas'] = {
    alto: 180, v: { a: 7, d: 4, k: 1, N: 10, tope: 39, e: 0 },
    mandos: { k: { et: 'Hasta dónde va', min: 1, max: 10, paso: 1, cara: 'v', inv: [1], en: v => [30 + fila(v, v.k - 1) * 5.4 + 18, FY(v.k - 1)], de: (x, y) => (y - 16) / 15 + 1 } },
    calc: v => ({ ult: fila(v, v.k - 1) }),
    dib(v, K) {
      let s = K.l(30 + v.tope * 5.4, 6, 30 + v.tope * 5.4, 164, 'lg d') + K.t(30 + v.tope * 5.4, 177, `último: ${v.tope}`, 's tg');
      for (let i = 0; i < v.N; i++) s += K.f(c01(v.k - i), K.r(30, FY(i) - 5.5, fila(v, i) * 5.4, 11, 'fa', 3) + K.f(v.e, K.t(18, FY(i) + 4, i + 1, 's ta')) + (i ? K.t(310, FY(i) - 3, i === 1 ? 'salto 1' : i, 's tm', 'end') : ''));
      return s;
    },
    lee: v => `$${v.a} + ${v.k - 1} \\cdot ${v.d}$`,
    dice: v => (v.k === 1 ? 'Arrastra hacia abajo para poner más tramos.' : `Llevas ${v.k - 1} ${v.k === 2 ? 'salto' : 'saltos'} de ${v.d}.`),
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
    dice: (v, c) => (c.s > c.h ? 'Sobran más metros de los que faltan: corre la raya a la derecha.' : c.s < c.h ? 'Falta más de lo que sobra: corre la raya a la izquierda.' : 'Lo que sobra tapa justo los huecos.'),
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

  M['sr-luna'] = {
    alto: 184, v: { y: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v, K) {
      const H = HIS, y = 84 + 62 * v.y;
      return H.noche(184) + H.c(276, 42, 20, 'azul') + H.p('M260 34 Q272 26 282 34 Q290 42 280 48 Q266 50 260 34 Z', 'hoja') + H.p('M0 150 Q80 132 170 148 T340 142 V170 Q340 184 326 184 H14 Q0 184 0 170 Z', 'gris') + H.e(60, 166, 20, 4, 'velo') + H.e(270, 164, 28, 5, 'velo')
        + H.g(170, 154, 1.15, H.e(0, 1, 18, 3, 'sombra') + H.r(-11, -22, 9, 22, 'papel', 3) + H.r(2, -22, 9, 22, 'papel', 3) + H.r(-15, -54, 30, 36, 'papel', 8) + H.r(-8, -44, 16, 10, 'azul', 2) + H.c(0, -66, 13, 'papel') + H.e(2, -66, 9, 8, 'oro') + H.p('M-15 -48 L-34 -48 V-40 L-15 -36 Z M15 -48 L34 -48 V-40 L15 -36 Z', 'papel'))
        + H.r(121, y, 4, 24, 'oro', 1) + H.r(113, y - 5, 20, 9, 'gris2', 2) + H.p(`M218 ${K.n(y - 6)} Q230 ${K.n(y + 6)} 219 ${K.n(y + 24)} Q208 ${K.n(y + 6)} 218 ${K.n(y - 6)} Z`, 'papel') + H.l(218, y - 4, 219, y + 28);
    },
  };
  // Galileo: la bola va por una rampa; en cada tiempo recorre 1, 3, 5, 7… tramos. n: tiempos que lleva (con fracción).
  const RP = q => [92 + q * 230, 56 + q * 92];   // de 0 a 1 por la rampa
  const rampa = (v, K) => {
    const H = HIS, [ax, ay] = RP(0), [bx, by] = RP(1); let s = H.p(`M${ax} ${ay + 6} L${bx} ${by + 6} V160 H${ax} Z`, 'tierra2') + H.l(ax, ay + 6, bx, by + 6);
    for (let i = 1; i <= 5; i++) {
      const a = RP((i - 1) ** 2 / 25), b = RP(Math.min(v.n, i) ** 2 / 25), m = RP(((i - 1) ** 2 + i * i) / 50), on = c01(v.n - i + 1);
      if (on > 0) s += H.f(1, H.l(a[0], a[1] + 6, b[0], b[1] + 6, i % 2 ? 'lia' : 'lio'));
      s += H.f(c01((v.n - i + 0.15) * 8), H.t(m[0] - 4, m[1] + 32, 2 * i - 1, i % 2 ? 'ha' : 'ho'));
    }
    const [x, y] = RP(v.n ** 2 / 25); return s + H.c(x + 3, y - 4, 9, 'lima') + H.c(x, y - 7, 3, 'velo2');
  };
  M['sr-h-galileo'] = {
    alto: 184, v: { n: 0, y: 0, r: 0, ag: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v, K) {
      const H = HIS; let s = H.noche(184) + H.suelo(160, 184);
      s += H.f(1 - v.r, H.r(196, 34, 46, 126, 'monte', 2) + H.p('M190 34 H248 L219 14 Z', 'monte') + [54, 84, 114].map(y => H.r(211, y, 16, 18, 'hueco', 8)).join('') + H.c(272, 40 + 108 * v.y, 8, 'gris'));
      s += H.f(v.r, rampa(v, K));
      s += H.persona(44, 161, 1.1, { pelo: 'barba', tela: 3, mano: [26, -46] });
      return s + H.f(v.ag, H.p('M64 118 H92 L88 144 H68 Z', 'azul') + H.r(62, 114, 32, 5, 'gris', 2) + H.l(78, 146, 78, 158, 'lia pun'));
    },
  };
  M['sr-rampa'] = {
    alto: 184, v: { n: 1 },
    mandos: { n: { et: 'Tiempos que pasan', min: 0, max: 5, paso: 1, cara: 'h', en: v => { const [x, y] = RP(v.n ** 2 / 25); return [x + 3, y - 4]; }, de: x => 5 * Math.sqrt(c01((x - 95) / 230)) } },
    calc: v => ({ s: v.n * v.n }),
    dib: (v, K) => HIS.noche(184) + HIS.suelo(160, 184) + rampa(v, K) + HIS.persona(44, 161, 1.1, { pelo: 'barba', tela: 3, mano: [26, -46] }),
    lee: v => (v.n ? `$${lista(v.n, i => 2 * i + 1).join(', \\ ')}$` : ''),
    dice: v => (v.n < 1 ? 'Suelta la bola: arrástrala por la rampa.' : `Van ${v.n} ${v.n === 1 ? 'tiempo' : 'tiempos'}. En el último recorrió ${2 * v.n - 1}.`),
  };
  M['sr-v14b'] = hisVueltas([
    K => [[5, 46], [15, 70], [25, 112]].map(([m, y], i) => HIS.l(96, 32 + i * i * 14, 96, 32 + (i + 1) ** 2 * 14, i % 2 ? 'lio' : 'lia') + HIS.t(108, 36 + (i * i + (i + 1) ** 2) * 7, `${m} m`, i % 2 ? 'ho' : 'ha', 'start')).join('') + HIS.p('M196 60 Q236 14 276 60 Q256 52 236 60 Q216 52 196 60 Z', 'azul') + HIS.l(200, 60, 236, 104) + HIS.l(272, 60, 236, 104) + HIS.persona(236, 150, 0.6, { tela: 2 }) + HIS.c(96, 158, 7, 'gris'),
    K => lista(4, i => lista(i + 1, j => HIS.g(170 + (j - i / 2) * 42, 58 + (3 - i) * 0 + i * 32, 0.62, HIS.p('M-6 -44 Q-9 -56 0 -58 Q9 -56 6 -44 Q4 -34 10 -20 Q16 0 8 6 H-8 Q-16 0 -10 -20 Q-4 -34 -6 -44 Z', 'papel') + HIS.r(-6, -44, 12, 4, 'ojo'))).join('')).join('') + [1, 2, 3, 4].map((q, i) => HIS.t(40, 44 + i * 32, q, 'ho')).join(''),
    K => lista(5, i => HIS.p(`M${96 - i * 17} ${148 - i * 22} H${244 + i * 17} L${250 + i * 17} ${134 - i * 22} H${90 - i * 17} Z`, i % 2 ? 'monte' : 'azul')).join('') + HIS.r(110, 152, 120, 14, 'oro', 7),
  ]);

  xpMolde('alg-14b', {
    historia: simMira('sr-h-galileo', 'Un hombre quiere medir cómo **cae** una piedra, y no tiene reloj.', {}, [
      ['Padua, 1604. Galileo quiere saber cómo caen las cosas, pero caen demasiado rápido para medirlas.', { y: 1 }],
      ['Se le ocurre un truco: frenar la caída. En lugar de soltar la bola, la pone en una rampa muy suave.', { r: 1 }],
      ['No hay cronómetros. Mide el tiempo con el agua que sale de una vasija.', { ag: 1 }],
      ['En el primer tiempo la bola recorre un tramo. En el segundo, tres.', { n: 2 }],
      ['Luego cinco. Luego siete. La naturaleza estaba contando de dos en dos.', { n: 4 }],
    ], 'La bola dibuja una progresión: 1, 3, 5, 7… Falta saber **cuánto lleva en total**.'),
    recuerda: xpLazo('alg-14', simHaz('sr-rampa', 'Los tramos 1, 3, 5, 7… son una **progresión aritmética** con diferencia 2. Lleva la bola hasta el final del **quinto** tiempo.',
      { v: { n: 1 }, mueve: ['n'], hasta: (c, v) => v.n === 5, sol: { n: 5 },
        predice: { q: '¿Cuántos tramos recorre solo en el quinto tiempo?', ops: ['11', '9', '10'], bien: 1, porque: 'Cuatro saltos de 2 desde el 1: 1 + 4 · 2 = 9.' } }, '1 + 3 + 5 + 7 + 9: eso es lo que hay que aprender a **sumar**.')),
    ideas: [
      ['Dos iguales, un rectángulo', simMira('sr-teatro', 'Cada tiempo es una fila. Cuentan que Gauss, de niño, sumaba así: se pone **otra igual, volteada**.', { a: 1, d: 2, n: 5, g: 9, op: 0 }, [
          ['Los cinco tramos de Galileo, uno debajo del otro.', {}, '$S = 1 + 3 + 5 + 7 + 9$'],
          ['Otra bola igual, al revés: ahora cada fila tiene 10.', { op: 1, g: 0, cor: 1 }, '$1 + 9 = 3 + 7 = 10$'],
          ['Cinco filas de 10 son las dos bolas juntas.', { g: 0.4 }, '$2S = 5 \\cdot 10$'],
          ['La tuya es la mitad: 25 tramos.', { g: 9, cor: 0 }, '$S = \\tfrac{5 \\cdot 10}{2} = 25$'],
        ], '$S_n = \\tfrac{n(a_1 + a_n)}{2}$: cuántos son, por primero más último, a la mitad.'),
        simHaz('sr-teatro', 'Con un empujón al salir, los tramos son **3, 5, 7, 9, 11 y 13**. Arrastra la copia dorada hasta que se junte.',
        { v: {}, mueve: ['g'], hasta: (c, v) => v.g === 0, sol: { g: 0 },
          predice: { q: '¿Cuánto medirá cada fila doble?', ops: ['Depende de la fila', '16 en todas', '26 en todas'], bien: 1, porque: 'La corta va con la larga: 3 + 13 = 16 siempre.' } }, '6 filas de 16 son dos recorridos: el de la bola es **48**.'), ['sr-nivela', 'sr-abanico']],
      ['Primero, ¿cuántos son?', simMira('sr-filas', 'Otra vez con un empujón al salir. Se sabe el primer tramo y el último: falta **cuántos** hubo.', { a: 6, d: 5, k: 1, tope: 36 }, [
          ['Los tramos van de 6 a 36, de cinco en cinco.', { k: 2 }, '$36 - 6 = 30$'],
          ['Treinta entre cinco: seis saltos, como las esperas de las cigarras.', { k: 7 }, '$30 \\div 5 = 6$'],
          ['Los tramos son uno más que los saltos.', { e: 1 }, '$n = 7$'],
          ['Ahora sí se suma.', { k: 7.01 }, '$S = \\tfrac{7 \\cdot 42}{2} = 147$'],
        ], '$n = \\tfrac{a_n - a_1}{d} + 1$, y después la suma.'),
        xpLazo('alg-14', simHaz('sr-filas', 'Con otro empujón, el primer tramo mide 7, cada uno crece 4 y el último mide **39**. Baja hasta el último.',
        { v: {}, mueve: ['k'], hasta: (c, v) => v.k === 9, sol: { k: 9 },
          predice: { q: '¿Cuántos tramos son?', ops: ['8', '9', '32'], bien: 1, porque: 'De 7 a 39 hay 8 saltos de 4; con el primero, 9 tramos.' } }, 'Saltos y **uno más**: ese es el número de términos.')), ['sr-latas']],
      ['El secreto de la caída', simMira('sr-escuadras', 'Galileo mira los totales: 1, 4, 9, 16… y los reconoce. Son **cuadrados**.', { n: 1 }, [
          ['En un tiempo, un tramo: un cuadrado de lado 1.', {}, '$1 = 1^2$'],
          ['El 3 lo abraza como una escuadra: lado 2.', { n: 2 }, '$1 + 3 = 2^2$'],
          ['Con el 5 y el 7, lado 4.', { n: 4 }, '$1 + 3 + 5 + 7 = 4^2$'],
          ['Es la ley de la caída: en el doble de tiempo recorre cuatro veces la distancia.', { n: 5 }, '$1 + 3 + \\cdots + (2n - 1) = n^2$'],
        ], '$1 + 3 + \\cdots + (2n - 1) = n^2$: la distancia crece con el **cuadrado** del tiempo.'),
        xpLazo('alg-21a', simHaz('sr-escuadras', 'Galileo deja correr la bola **6** tiempos. Arrastra la esquina hasta juntar los seis primeros impares.',
        { v: {}, mueve: ['n'], hasta: (c, v) => v.n === 6, sol: { n: 6 },
          predice: { q: '¿Cuántos tramos lleva en total?', ops: ['12', '66', '36'], bien: 2, porque: 'Seis impares arman un cuadrado de 6 por 6: 6² = 36.' } }, 'Seis impares hacen un cuadrado: **6² = 36**.')), ['sr-esquina']],
    ],
    aparece: simMira('sr-v14b', 'Sumar una lista que **crece parejo** aparece donde menos piensas.', {}, [
      ['Un paracaidista sin abrir el paracaídas cae unos 5 metros, luego 15, luego 25: 45 en tres segundos.', {}, '$\\tfrac{3(5 + 25)}{2} = 45$'],
      ['Los bolos: 1, 2, 3 y 4 por fila. Por eso son diez.', { s: 1 }, '$\\tfrac{4(1 + 4)}{2} = 10$'],
      ['En un estadio, cada grada tiene unas sillas más que la de abajo.', { s: 2 }, '$S_n = \\tfrac{n(a_1 + a_n)}{2}$'],
      ['Así se sabe cuántas boletas vender sin contar silla por silla.', { s: 2, t: 0 }, '$n \\cdot \\text{promedio de los extremos}$'],
    ], 'La suma es **cuántos** son por el **promedio** del primero y el último.'),
    error: simHaz('sr-teatro-quita', 'Sara empujó la bola y sumó los tramos 4 + 7 + 10 + 13 + 16 así: 5 por 20, **100**. Arrastra lo dorado hacia afuera y mira qué contó de más.',
      { v: { a: 4, d: 3, n: 5, g: 0 }, mueve: ['g'], hasta: (c, v) => v.g === 9, sol: { g: 9 },
        predice: { q: '¿Qué tan lejos está su respuesta?', ops: ['Contó el doble', 'Le sobra una fila', 'Está bien'], bien: 0, porque: 'Filas por primero más último son dos recorridos: el de verdad es 50.' } }, 'Falta partir por **2**.'),
    problema: xpLazo('ari-problemas-1', simHaz('sr-corte', 'Sueltas una piedra desde un puente y tarda **4 segundos** en tocar el agua: cae 5, 15, 25 y 35 m. Nivela las filas para hallar el **promedio**.',
      { v: { a: 5, d: 10, n: 4, c: 28 }, mueve: ['c'], hasta: (c, v) => v.c === 20, sol: { c: 20 },
        predice: { q: '¿Qué altura tiene el puente?', ops: ['35 m', '80 m', '140 m'], bien: 1, porque: '4 segundos a 20 m de promedio: 80 metros.' } }, 'Cuatro filas de 20: el puente mide unos **80 m**. El 20 es el promedio de 5 y 35.')),
    final: simMira('sr-luna', 'Galileo dijo algo más: **sin aire**, todo cae igual. A muchos les costó creerlo.', {}, [
      ['La Luna, 1971. No hay aire. El astronauta David Scott tiene un martillo y una pluma.', {}],
      ['Los suelta al mismo tiempo, frente a la cámara.', { y: 0.35 }],
      ['Bajan juntos: 1, 3, 5… los mismos tramos los dos.', { y: 1 }, '$1 + 3 + 5 = 3^2$'],
      ['«Galileo tenía razón», dijo Scott. Habían pasado más de 360 años.', {}],
    ], 'La bola, la piedra y la pluma siguen la misma **suma de impares**.'),
    cierre: 'Cuántos son, por primero más último, y a la **mitad**.',
  });

  // ============================================================================================ alg-14c · multiplicar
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
    dice: v => `Puesto ${v.k}: ${v.k === 1 ? 'las del comienzo' : `se multiplicó ${v.k - 1} ${v.k === 2 ? 'vez' : 'veces'}`}.`,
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

  // Mullis en la carretera: x avance del carro, idea: el globo con las copias, c vueltas de copiado.
  M['sr-h-adn'] = {
    alto: 184, v: { x: 0, idea: 0, c: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v, K) {
      const H = HIS, k = Math.floor(v.c + 0.02), m = Math.min(32, 2 ** k), col = m > 16 ? 8 : m > 4 ? 4 : Math.max(1, Math.min(2, m)), W = 176 / col, fil = Math.ceil(m / col), h = 72 / fil;
      let s = H.noche(184, { luna: [36, 32] }) + H.p('M0 128 Q60 84 130 118 T340 100 V150 H0 Z', 'monte') + H.suelo(138, 184) + H.r(0, 146, 340, 24, 'hueco') + lista(6, i => H.r(8 + i * 60, 157, 28, 2.5, 'oro', 1)).join('');
      s += [[20, 140, 0.5], [312, 140, 0.62]].map(q => H.arbol(...q)).join('') + H.carro(54 + v.x * 60, 156, 1);
      return s + H.f(v.idea, H.c(146, 116, 4, 'papel') + H.c(154, 106, 6, 'papel') + H.r(128, 10, 200, 88, 'papel', 16)
        + lista(m, i => H.adn(140 + (i % col) * W + W * 0.1, 18 + (Math.floor(i / col) + 0.5) * h, W * 0.8, Math.min(8, h * 0.3))).join(''));
    },
  };
  // Dos máquinas: una suma 2 en cada vuelta y la otra duplica.
  const YD = y => 146 - y * 0.47;
  M['sr-dos'] = {
    alto: 176, v: { k: 0 },
    mandos: { k: { et: 'Vueltas', min: 0, max: 8, paso: 1, cara: 'h', en: v => [40 + v.k * 34, 158], de: x => (x - 40) / 34 } },
    calc: v => ({ s: 1 + 2 * v.k, m: 2 ** v.k }),
    dib(v, K) {
      const H = HIS; let s = H.noche(176) + H.l(20, 146, 330, 146) + H.t(24, 24, 'suma 2', 's ho', 'start') + H.t(24, 42, 'duplica', 's ha', 'start');
      for (let i = 0; i <= 8; i++) s += H.f(c01(v.k - i + 1), H.r(27 + i * 34, YD(1 + 2 * i), 12, 146 - YD(1 + 2 * i), 'oro', 2) + H.r(41 + i * 34, YD(2 ** i), 12, 146 - YD(2 ** i), 'azul', 2) + (i > 2 ? H.t(i > 6 ? 38 + i * 34 : 47 + i * 34, YD(2 ** i) - (i === 8 ? -12 : 5), 2 ** i, 's ha', i > 6 ? 'end' : 'middle') : ''));
      return s;
    },
    lee: (v, c) => (v.k ? `$1 + ${v.k} \\cdot 2 = ${c.s} \\qquad 2^{${v.k}} = ${c.m}$` : ''),
    dice: v => (v.k ? `Van ${v.k} ${v.k === 1 ? 'vuelta' : 'vueltas'}.` : 'Las dos empiezan con una sola molécula. Arrastra.'),
  };
  const espiral = () => { let d = ''; for (let a = 0; a <= 900; a += 9) { const q = 5.4 * 3 ** (a / 360), g = a * Math.PI / 180; d += `${a ? 'L' : 'M'}${Math.round((196 + q * Math.cos(g)) * 10) / 10} ${Math.round((98 - q * Math.sin(g)) * 10) / 10}`; } return d; };
  M['sr-v14c'] = hisVueltas([
    K => lista(22, i => HIS.r(16 + i * 14, 72, 13, 74, [0, 7, 14, 21].includes(i) ? 'oro' : 'papel', 2)).join('') + lista(22, i => ([0, 1, 3, 4, 5].includes((i + 5) % 7) && i < 21 ? HIS.r(25 + i * 14, 72, 8, 44, 'hueco', 1) : '')).join('') + [110, 220, 440, 880].map((q, i) => HIS.t(Math.min(300, 24 + i * 98), 56, q, 'ho') + (i ? HIS.t(-25 + i * 98, 36, '×2', 's ha') : '')).join(''),
    K => HIS.p(espiral(), 'papel') + HIS.p(espiral(), 'lio'),
    K => [1, 2, 4, 8, 16].map((q, i) => lista(q, j => HIS.g(40 + i * 64 + (j % 4 - (Math.min(q, 4) - 1) / 2) * 13, 116 - Math.floor(j / 4) * 18, 1, HIS.r(-5, -7, 10, 14, 'lima', 5) + HIS.c(-1, -2, 1.6, 'hoja2'))).join('') + HIS.t(40 + i * 64, 150, `${i * 20} min`, 's hm')).join(''),
    K => HIS.p('M58 74 Q46 58 60 52 Q72 48 76 62 L262 62 Q268 48 280 52 Q294 58 282 74 Q294 90 280 96 Q268 100 262 86 L76 86 Q72 100 60 96 Q46 90 58 74 Z', 'papel') + [1, 0.5, 0.25, 0.125].map((q, i) => HIS.r(66 + i * 62, 156 - 44 * q, 34, 44 * q, 'azul', 2) + HIS.t(83 + i * 62, 172, ['hoy', '521', '1042', '1563'][i], 's hm')).join(''),
  ]);

  xpMolde('alg-14c', {
    historia: simMira('sr-h-adn', 'Una idea que cambió la medicina apareció **manejando de noche**.', {}, [
      ['California, 1983. Kary Mullis maneja de noche hacia su cabaña, por una carretera llena de curvas.', { x: 0.5 }],
      ['Va pensando en un problema: en una muestra hay tan poquito ADN que nadie logra leerlo.', { idea: 1 }],
      ['De pronto frena. ¿Y si cada copia sirve para hacer otra copia?', { x: 1 }],
      ['Una molécula da dos. Esas dos dan cuatro. Luego ocho, luego dieciséis…', { c: 4 }],
      ['Con treinta vueltas ya serían más de mil millones. Mullis no pudo dormir esa noche.', { c: 5 }],
    ], 'Aquí ya no se suma siempre lo mismo: se **multiplica** siempre por lo mismo.'),
    recuerda: xpLazo('alg-14', simHaz('sr-dos', 'Una máquina **suma 2** en cada vuelta: es una aritmética. La otra **duplica**. Avanza ocho vueltas.',
      { v: {}, mueve: ['k'], hasta: (c, v) => v.k === 8, sol: { k: 8 },
        predice: { q: 'Al final, ¿cuánto más tendrá la que duplica?', ops: ['Casi igual', 'El doble', '15 veces más'], bien: 2, porque: 'La que suma llega a 17; la que duplica, a 256.' } }, 'Sumar sube como una escalera; multiplicar **se dispara**.')),
    ideas: [
      ['Multiplicar siempre lo mismo', simMira('sr-red', 'La máquina de Mullis hace una **progresión geométrica**.', { a: 3, r: 2, N: 5, k: 1, e: 1 }, [
          ['Se empieza con 3 moléculas: el primer término.', {}, '$a_1 = 3$'],
          ['Cada vuelta multiplica por 2: esa es la razón.', { k: 2 }, '$r = 2$'],
          ['Hasta el puesto 5 se multiplicó cuatro veces. Otra vez, un salto menos.', { k: 5 }, '$a_5 = 3 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2$'],
          ['Multiplicar varias veces lo mismo es una potencia.', { e: 0 }, '$a_5 = 3 \\cdot 2^4 = 48 \\qquad a_n = a_1 \\cdot r^{\\,n-1}$'],
        ], '$a_n = a_1 \\cdot r^{\\,n-1}$: los saltos ahora van en el **exponente**.'),
        xpLazo('alg-21a', simHaz('sr-red', 'En otra muestra hay **2** moléculas al comienzo (puesto 1) y en cada vuelta se **duplican**. Avanza hasta el puesto **6**.',
        { v: { a: 2, r: 2, N: 6 }, mueve: ['k'], hasta: (c, v) => v.k === 6, sol: { k: 6 },
          predice: { q: '¿Cuántas hay en el puesto 6?', ops: ['12', '64', '128'], bien: 1, porque: 'Cinco saltos: 2 · 2⁵ = 2 · 32 = 64.' } }, 'En el puesto 6 se ha multiplicado **cinco** veces.')), ['sr-ramas', 'sr-alcanza']],
      ['Crece, se encoge o alterna', simMira('sr-zigzag', 'Si copiar multiplica por 2, romperse multiplica por un medio. La **razón** cuenta la historia.', { a: 5, y: 5.6 }, [
          ['Mayor que 1: crece, como las copias.', { y: 5.6, a: 5 }, '$r = 1.12$'],
          ['Entre 0 y 1: se encoge hacia cero, como el ADN de un fósil.', { a: 8, y: 4 }, '$r = \\tfrac12$'],
          ['Negativa: salta de un lado al otro, como un columpio que se frena.', { y: -6 }, '$r = -\\tfrac34$'],
          ['Igual a 1: nada cambia.', { a: 5, y: 5 }, '$r = 1$'],
        ], '$|r| > 1$ crece, $|r| < 1$ se encoge, $r < 0$ alterna.'),
        xpLazo('ari-signos-3', simHaz('sr-zigzag', 'Un columpio se frena: su primer vaivén llega a 8. Arrastra el segundo al **otro lado** y a la **mitad**.',
        { v: {}, mueve: ['y'], hasta: (c, v) => v.y === -4, sol: { y: -4 },
          predice: { q: 'Si la razón es −1/2, ¿cómo es el quinto valor?', ops: ['−4', '0.5', '4'], bien: 1, porque: 'Cuatro cambios de signo lo devuelven arriba: 8, −4, 2, −1, 0.5.' } }, 'Si r es **negativa**, los términos alternan de signo. Su tamaño dice si crecen o se encogen.')), ['sr-mesa']],
      ['Con dos basta', simMira('sr-cadena', 'El aparato solo alcanzó a medir **dos** vueltas. Con las cigarras repartíamos restando; aquí, dividiendo.', { p: 8, r: 1, meta: 64, i0: 3, ver: 0 }, [
          ['En el puesto 3 había 8 y en el 6, 64.', {}, '$a_3 = 8, \\ a_6 = 64$'],
          ['Se multiplicó por 8 en tres saltos.', { e: 1 }, '$r^3 = \\tfrac{64}{8} = 8$'],
          ['Dos por dos por dos: la razón es 2, su raíz cúbica.', { r: 2, ver: 3 }, '$r = \\sqrt[3]{8} = 2$'],
          ['Para devolverse se divide.', { e: 0 }, '$a_1 = 8 \\div 2^2 = 2$'],
        ], '$r^{\\,m-k} = \\tfrac{a_m}{a_k}$: se divide y se saca la raíz; su índice es el número de saltos.'),
        xpLazo('alg-22a', simHaz('sr-cadena', 'En un cultivo, el puesto 2 vale 6 y el puesto 5, **162**. Tira del arco para cambiar la razón hasta que cuadre.',
        { v: {}, mueve: ['r'], hasta: (c, v) => v.r === 3, sol: { r: 3 },
          predice: { q: '162 es 27 veces 6. ¿Cuál es la razón?', ops: ['3', '27', '9'], bien: 0, porque: 'Son tres saltos: 3 · 3 · 3 = 27, la raíz cúbica de 27.' } }, '¿Qué número, tres veces como factor, da 27? Si los saltos son **pares**, la razón también podría ser negativa.')), ['sr-cuadros']],
    ],
    aparece: simMira('sr-v14c', 'La naturaleza **multiplica** todo el tiempo. También la música.', {}, [
      ['En un piano, cada vez que subes una octava la cuerda vibra el doble de rápido.', {}, '$110, 220, 440, 880 \\quad r = 2$'],
      ['La concha del nautilo se hace unas tres veces más ancha en cada vuelta.', { s: 1 }, '$r \\approx 3$'],
      ['Una bacteria bien alimentada puede dividirse cada 20 minutos.', { s: 2 }, '$1, 2, 4, 8, 16 \\quad r = 2$'],
      ['Y en un hueso enterrado, el ADN se reduce a la mitad cada 521 años, más o menos.', { s: 3 }, '$1, \\tfrac12, \\tfrac14, \\tfrac18 \\quad r = \\tfrac12$'],
    ], 'Si cada vecino es el anterior **por lo mismo**, hay una progresión geométrica.'),
    error: xpLazo('alg-12e', simHaz('sr-fotos', 'Una foto pasa de 10 a 40 cm en **dos ampliaciones iguales**. Arrastra la de en medio hasta que las dos crezcan lo mismo.',
      { v: {}, mueve: ['x'], hasta: (c, v) => v.x === 20, sol: { x: 20 },
        predice: { q: '¿Cuánto mide la de en medio?', ops: ['25 cm', '20 cm', '30 cm'], bien: 1, porque: '10 es a 20 como 20 es a 40: se duplica las dos veces. 25 sería sumando.' } }, 'En una geométrica «la mitad del camino» **no** es el promedio.')),
    problema: simHaz('sr-barras', '¿Clonar un dinosaurio? El ADN se reduce a la **mitad** cada 521 años, más o menos. Avanza hasta que quede **menos de la décima parte**.',
      { v: { geo: 1, a: 16, d: 0.5, tx: '0.5', N: 7, u: 7, meta: 1.6, rot: 'la décima parte', nom: 'la barra' }, mueve: ['k'], hasta: (c, v) => v.k === 5, sol: { k: 5 },
        predice: { q: '¿Cuántos años marca esa barra?', ops: ['2 084 años', '5 210 años', 'Millones'], bien: 0, porque: '16, 8, 4, 2, 1: cuatro mitades, 4 · 521 = 2 084 años.' } }, 'El último dinosaurio gigante murió hace **66 millones** de años: no queda nada que copiar.'),
    final: simMira('sr-h-adn', '¿Qué fue de la idea de aquella noche?', { x: 0.2, idea: 1, c: 0 }, [
      ['Funcionó. Se llama PCR, y en 1993 le dio a Mullis el premio Nobel de Química.', { c: 1 }],
      ['Con ella se resuelven crímenes y se lee el ADN de mamuts.', { c: 2 }],
      ['En 2020 millones de personas se la hicieron: era la prueba de la COVID.', { c: 3 }],
      ['Si había mucho virus, bastaban pocas vueltas para verlo. Un exponente te daba la respuesta.', { c: 5 }, '$a_n = a_1 \\cdot 2^{\\,n-1}$'],
    ], 'Una sola molécula, multiplicada **siempre por 2**, llega a mil millones en 30 vueltas.'),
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

  // Aquiles y la tortuga. t: su parte entera dice cuántas veces se ha acercado la cámara; la parte decimal, la carrera (hasta 0.6) y el acercamiento.
  const VENTAJA = ['100 m', '10 m', '1 m', '10 cm', '1 cm', '1 mm'];
  const carrera = (v, K) => {
    const H = HIS, j = Math.floor(v.t + 1e-6), q = v.t - j < 1e-6 ? 0 : v.t - j, corre = c01(q / 0.6), z = c01((q - 0.6) / 0.4);
    const Z = x => K.lerp(x, 52 + (x - 252) * 10, z), a = Z(52 + 200 * corre), g = Z(252 + 20 * corre), hoy = z > 0.5 ? j + 1 : j;
    return H.noche(184, { luna: [306, 30] }) + H.p('M0 120 L40 92 H84 L120 120 Z M190 120 L236 84 L300 120 Z', 'monte') + H.r(141, 74, 30, 20, 'gris', 1) + [143, 151, 159, 167].map(x => H.r(x, 78, 3, 16, 'hueco')).join('') + H.p('M137 75 L156 64 L175 75 Z', 'gris')
      + H.suelo(118, 184) + H.l(0, 140, 340, 140, 'li pun') + H.corredor(a, 136, 1, 0.55 + 0.45 * Math.abs(Math.cos(corre * 14))) + H.tortuga(g + 6, 136, 1.1)
      + H.f(v.et, H.l(a, 152, g, 152, 'lio') + H.l(a, 147, a, 157, 'lio') + H.l(g, 147, g, 157, 'lio') + H.t((a + g) / 2, 172, corre > 0.05 && z < 0.95 ? '' : VENTAJA[Math.min(5, hoy)], 'ho'));
  };
  M['sr-h-zenon'] = { alto: 184, v: { t: 0, et: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', dib: carrera };
  M['sr-ventaja'] = {
    alto: 184, v: { k: 0 },
    mandos: { k: { et: 'Cuántas veces llega a donde ella estaba', min: 0, max: 5, paso: 1, cara: 'h', en: v => [40 + v.k * 52, 120], de: x => (x - 40) / 52 } },
    calc: v => ({}),
    dib(v, K) {
      const H = HIS; let s = H.noche(184) + H.suelo(120, 184) + H.corredor(26 + v.k * 6, 66, 0.72, 1) + H.tortuga(312, 66, 0.9) + H.l(20, 70, 330, 70, 'li pun') + H.l(40, 120, 300, 120);
      for (let i = 0; i <= 5; i++) s += H.c(40 + i * 52, 120, 4, i <= v.k ? 'oro' : 'gris') + H.f(c01(v.k - i + 1), H.t(40 + i * 52, 98, VENTAJA[i], 's ho')) + (i ? H.f(c01(v.k - i + 1), H.t(14 + i * 52, 148, '÷10', 's ha')) : '');
      return s;
    },
    lee: v => (v.k ? `$100 \\cdot \\left(\\tfrac{1}{10}\\right)^{${v.k}} \\ \\text{metros}$` : ''),
    dice: v => (v.k ? `Aquiles llegó ${v.k} ${v.k === 1 ? 'vez' : 'veces'} a donde ella estaba. Le falta ${VENTAJA[v.k]}.` : 'Arrastra: cada punto es una vez que Aquiles llega a donde ella estaba.'),
  };
  const hojas = () => {   // pares de hojas a lado y lado de un tallo: cada par, el 82 % del anterior
    let s = HIS.p('M36 134 Q150 98 312 36', 'lil'), t = 0.06, L = 66;
    for (let i = 0; i < 13; i++) {
      const x = 36 + 228 * t + 48 * t * t, y = 134 - 72 * t - 26 * t * t, h = L * 0.2;
      for (const lado of [1, -1]) s += `<g transform="translate(${Math.round(x)} ${Math.round(y)}) rotate(${lado > 0 ? -78 : 34})">${HIS.p(`M0 0 Q${Math.round(L * 0.4)} ${-Math.round(h)} ${Math.round(L)} 0 Q${Math.round(L * 0.4)} ${Math.round(h)} 0 0 Z`, lado > 0 ? 'hoja' : 'hoja2')}</g>`;
      t += L / 390; L *= 0.82;
    }
    return s;
  };
  M['sr-v14d'] = hisVueltas([
    K => hojas(),
    K => { let s = '', x = 60, y = 14, w = 220, h = 152; for (let i = 0; i < 9; i++) { s += HIS.r(x, y, w, h, i % 2 ? 'azul' : 'monte', 4); const q = 0.72; x += w * (1 - q) * 0.62; y += h * (1 - q) * 0.5; w *= q; h *= q; } return s; },
    K => { let d = 'M30 40', x = 30, h = 116, w = 0; for (let i = 0; i < 9; i++) { const a = 26 * Math.sqrt(h / 116) * 1.5; d += i ? ` Q${K.n(x + a)} ${K.n(156 - 2 * h)} ${K.n(x + 2 * a)} 156` : ` Q${K.n(x + a * 0.7)} 44 ${K.n(x + a)} 156`; x += i ? 2 * a : a; h *= 0.6; } return HIS.l(16, 157, 326, 157) + HIS.p(d, 'lio') + HIS.c(30, 40, 9, 'lima'); },
  ]);

  xpMolde('alg-14d', {
    historia: simMira('sr-h-zenon', 'Hace unos 2 450 años, un griego **demostró** algo imposible.', {}, [
      ['Zenón de Elea anuncia: «Aquiles, el más veloz, nunca alcanzará a una tortuga».', {}],
      ['La tortuga sale con 100 metros de ventaja. Aquiles corre diez veces más rápido.', { et: 1 }],
      ['Cuando Aquiles llega a donde ella estaba, la tortuga ya avanzó 10 metros.', { t: 1 }],
      ['Corre esos 10, y ella va 1 metro más allá. Corre ese metro, y faltan 10 centímetros.', { t: 3 }],
      ['Siempre falta un pedazo. Son infinitos pedazos. ¿Entonces nunca llega?', { t: 4 }],
    ], 'La trampa duró dos mil años: ¿**infinitos** pedazos suman una distancia infinita?'),
    recuerda: xpLazo('alg-14c', simHaz('sr-ventaja', 'Las ventajas 100, 10, 1… son una **progresión geométrica**. Avanza hasta que a Aquiles le falte solo **1 cm**.',
      { v: {}, mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 },
        predice: { q: '¿Cuál es la razón?', ops: ['10', '1/10', '−90'], bien: 1, porque: 'Cada ventaja es la anterior por un décimo: se encoge.' } }, 'La razón es menor que 1: los pedazos **se encogen** muy rápido.')),
    ideas: [
      ['Correr y restar', simMira('sr-corre', 'Antes de lo infinito, lo corto. Euclides ya sabía **sumar una geométrica** sin ir uno por uno.', { a: 2, r: 3, n: 4, q: 0 }, [
          ['Se escribe la suma y, debajo, toda multiplicada por la razón.', {}, '$S = 2 + 6 + 18 + 54$'],
          ['Se corre un puesto, y casi todo se repite.', { q: 1 }, '$3S - S$'],
          ['Al restar solo quedan las dos puntas.', { e: 1 }, '$2S = 162 - 2 = 160$'],
          ['Se divide entre la razón menos uno: 80.', { e: 0.6 }, '$S = 80 \\qquad S_n = a_1\\tfrac{r^n - 1}{r - 1}$'],
        ], '$S_n = a_1\\tfrac{r^n - 1}{r - 1}$, si $r \\neq 1$.'),
        simHaz('sr-corre', 'S = 3 + 6 + 12 + 24, y debajo está **2S**. Corre la fila dorada un puesto para que los iguales queden juntos.',
        { v: {}, mueve: ['q'], hasta: (c, v) => v.q === 1, sol: { q: 1 },
          predice: { q: 'Si se restan las dos filas, ¿cuántos números sobreviven?', ops: ['Ninguno', 'Los cuatro', 'Dos'], bien: 2, porque: 'Quedan el 48, que sobra, y el 3, sin pareja.' } }, 'S = 48 − 3 = **45**, sin sumar uno por uno.'), ['sr-bloques', 'sr-tanque']],
      ['Infinitos que sí suman', simMira('sr-liston', 'Mira la carrera otra vez: después de cada tramo empieza **la misma carrera, más pequeña**.', { a: 0.5, r: 1 / 3, k: 1 }, [
          ['Pedazos que se encogen: cada uno es un tercio del anterior.', { k: 3 }, '$S = \\tfrac12 + \\tfrac16 + \\tfrac{1}{18} + \\cdots$'],
          ['Lo que sigue al primero es todo otra vez, encogido.', { k: 8, copia: 1 }, '$S = a_1 + r \\cdot S$'],
          ['De ahí se despeja la S, como en una ecuación.', { lim: 0.75, rot: '3/4' }, '$S = \\tfrac{a_1}{1 - r}$'],
          ['Infinitos pedazos, y no pasan de tres cuartos.', { copia: 0 }, '$S = \\tfrac12 \\div \\tfrac23 = \\tfrac34$'],
        ], 'Si $|r| < 1$, la suma infinita existe: $S = \\tfrac{a_1}{1 - r}$.'),
        simHaz('sr-liston', 'Se pone un tercio de listón, luego un tercio de eso, y así. Pon **siete** pedazos y mira a dónde llegan.',
        { v: { a: 1 / 3, r: 1 / 3 }, mueve: ['k'], hasta: (c, v) => v.k >= 7, sol: { k: 7 },
          predice: { q: 'Si se siguiera para siempre, ¿hasta dónde llegarían?', ops: ['Todo el listón', 'La mitad', 'Más que el listón'], bien: 1, porque: 'Un tercio entre dos tercios es 1/2: se pegan ahí y nunca lo pasan.' } }, 'Infinitos pedazos pueden sumar algo **finito**.'), ['sr-rana', 'sr-segundo-salto']],
      ['Decimales que se repiten', simMira('sr-liston', 'Los metros de Aquiles son 100 + 10 + 1 + 0.1 + …: **111.111…** Un decimal periódico es una suma infinita.', { a: 0.27, r: 0.01, N: 5, k: 0 }, [
          ['Mira otro: en 0.2727… se repite el 27.', { k: 1 }, '$0.27$'],
          ['Luego, 27 diezmilésimas, y así.', { k: 3 }, '$0.27 + 0.0027 + \\cdots$'],
          ['La razón es un centésimo.', { k: 5 }, '$r = \\tfrac{1}{100}$'],
          ['Veintisiete sobre noventa y nueve: una fracción.', { lim: 3 / 11, rot: '3/11' }, '$\\tfrac{0.27}{1 - 0.01} = \\tfrac{27}{99} = \\tfrac{3}{11}$'],
        ], 'Si el período empieza justo tras el punto, es el período sobre tantos **nueves** como cifras tenga.'),
        xpLazo('alg-11b', simHaz('sr-liston', 'El decimal **0.6666…** es 0.6 + 0.06 + 0.006 + … Pon cuatro pedazos y mira en qué raya se detiene.',
        { v: { a: 0.6, r: 0.1, tres: 3, N: 5 }, mueve: ['k'], hasta: (c, v) => v.k >= 4, sol: { k: 4 },
          predice: { q: '¿Qué número racional es?', ops: ['66/100', '6/10', '2/3'], bien: 2, porque: 'Se pega a la segunda raya de los tercios.' } }, '0.666… es exactamente **2/3**.')), []],
    ],
    aparece: simMira('sr-v14d', 'Cosas que contienen una **copia más pequeña** de sí mismas.', {}, [
      ['La hoja de un helecho: cada par es como el anterior, un poco más pequeño. Y la hoja termina.', {}, '$a_1 + a_1 r + a_1 r^2 + \\cdots$'],
      ['Dos espejos frente a frente: un espejo dentro de otro, y otro, y otro.', { s: 1 }, '$|r| < 1$'],
      ['Una pelota da muchísimos rebotes cada vez más bajitos, y aun así se detiene.', { s: 2 }, '$S = \\tfrac{a_1}{1 - r}$'],
      ['Si los pedazos se encogen siempre igual, el total tiene un tope.', { t: 0 }, '$r = 0.6 \\Rightarrow \\tfrac{1}{1 - 0.6} = 2.5$'],
    ], 'Copias que se **encogen** por la misma razón: infinitas, pero con un tope.'),
    error: simHaz('sr-cabe', 'La suma infinita **no siempre existe**. Si la tortuga fuera tan veloz como Aquiles… Sube la segunda barra hasta que la fila no se detenga.',
      { v: {}, mueve: ['r'], hasta: (c, v) => v.r >= 1, sol: { r: 1 },
        predice: { q: '¿Desde qué razón deja de haber suma?', ops: ['Desde 0.5', 'Desde 1', 'Siempre hay suma'], bien: 1, porque: 'Con razón 1 o más los pedazos no se encogen: ahí sí nunca la alcanza.' } }, 'Primero se mira la razón: solo hay suma si $|r| < 1$.'),
    problema: xpLazo('ari-fracciones-4', simHaz('sr-dosis', 'Tomas 40 mg cada día y al día siguiente queda **la quinta parte** de lo que había. Avanza hasta la quinta dosis y mira qué pasa.',
      { v: {}, mueve: ['k'], hasta: (c, v) => v.k >= 5, sol: { k: 5 },
        predice: { q: 'Con los meses, ¿cuánto habrá tras cada dosis?', ops: ['Casi 50 mg', 'Sin tope', '40 mg'], bien: 0, porque: '40 + 8 + 1.6 + … = 40 ÷ 0.8 = 50.' } }, 'Se acerca a 50 mg: $\\tfrac{40}{1 - 0.2}$. Así se sabe a qué nivel llega un medicamento.')),
    final: simMira('sr-h-zenon', 'Ya puedes contestarle a **Zenón**.', { et: 1 }, [
      ['Los tramos de Aquiles son 100, 10, 1, 0.1… metros. Infinitos, sí.', { t: 2 }, '$100 + 10 + 1 + 0.1 + \\cdots$'],
      ['Pero la razón es un décimo, así que tienen suma.', { t: 3 }, '$S = \\tfrac{100}{1 - \\frac{1}{10}}$'],
      ['La alcanza a los 111 metros y un poquito.', { t: 4 }, '$S = \\tfrac{1000}{9} = 111.11\\ldots$'],
      ['Si corre 10 metros por segundo, tarda once segundos. Infinitos pasos, y caben en once segundos.', { t: 5 }, '$111.11\\ldots \\div 10 \\approx 11.1$'],
    ], 'Zenón contó bien los pedazos. Le faltó ver que **se encogían**.'),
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
    dice: v => `${v.n} ${v.n === 1 ? 'cuadro' : 'cuadros'}. Abajo están todos los órdenes.`,
  };

  // Euler en su mesa: li renglones de sumas, sig la sigma, cor la hoja que se vacía.
  M['sr-h-euler'] = {
    alto: 184, v: { li: 0, sig: 0, cor: 0, hoy: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v, K) {
      const H = HIS, ren = ['1 + 4 + 9 + 16 + 25 +', '36 + 49 + 64 + 81 +', '100 + 121 + 144 +', '169 + 196 + 225 +', '256 + 289 + 324 +'];
      let s = H.noche(184) + H.r(16, 20, 54, 70, 'monte', 4) + H.l(43, 20, 43, 90) + H.l(16, 55, 70, 55) + H.c(54, 38, 8, 'luna') + H.suelo(164, 184);
      s += H.persona(66, 164, 1.25, { pelo: 'gorro', tela: 2, mano: [30, -36] }) + H.r(92, 122, 236, 8, 'tronco', 3) + H.r(104, 130, 8, 36, 'tronco') + H.r(308, 130, 8, 36, 'tronco');
      s += H.r(302, 100, 9, 22, 'papel', 2) + H.p('M306.5 82 Q314 94 306.5 99 Q299 94 306.5 82 Z', 'oro') + H.c(306, 92, 26, 'faro');
      s += H.r(128, 14, 154, 104, 'papel', 4) + ren.map((q, i) => H.f(c01(v.li - i) * (1 - v.cor), `<text class="xt s tinta" x="138" y="${36 + i * 18}" style="text-anchor:start">${q}</text>`)).join('');
      return s + H.f(v.sig, `<text class="xt tinta" x="205" y="80" style="text-anchor:middle;font-size:42px">Σ</text>`) + H.f(v.sig * v.hoy, '<text class="xt s tinta" x="205" y="32" style="text-anchor:middle">18</text><text class="xt s tinta" x="205" y="106" style="text-anchor:middle">k = 1</text><text class="xt tinta" x="248" y="72" style="text-anchor:middle">k²</text>');
    },
  };
  // Panal: una celda y k anillos alrededor. El anillo k tiene 6k celdas.
  const PU = 9.6, PC = HIS.celdas(150, 90, PU, 5);
  M['sr-panal'] = {
    alto: 184, v: { k: 0, N: 5 },
    mandos: { k: { et: 'Anillos', min: 0, max: 5, paso: 1, cara: 'h', en: v => [150 + (v.k + 1) * PU * 1.732 + 6, 90], de: x => (x - 156) / (PU * 1.732) - 1 } },
    calc: v => ({ s: 3 * v.k * (v.k + 1) }),
    dib: (v, K) => HIS.noche(184) + PC.filter(q => q[2] <= 5).map(([x, y, k]) => HIS.f(k === 0 ? 1 : c01(v.k - k + 1), HIS.hexa(x, y, PU - 0.8, k === 0 ? 'papel' : k % 2 ? 'oro' : 'azul'))).join('') + lista(Math.floor(v.k), i => HIS.t(24, 34 + i * 26, 6 * (i + 1), i % 2 ? 'ha' : 'ho')).join(''),
    lee: v => (v.k ? `$${lista(v.k, i => 6 * (i + 1)).join(' + ')}$` : ''),
    dice: v => (v.k ? `${v.k} ${v.k === 1 ? 'anillo' : 'anillos'}. El último tiene ${6 * v.k} celdas.` : 'Arrastra hacia afuera: las abejas construyen otro anillo.'),
  };
  M['sr-v15'] = hisVueltas([
    K => HIS.r(104, 18, 132, 146, 'papel', 8) + [['Taller', '3.5'], ['Parcial', '4.2'], ['Quiz', '4.0'], ['Final', '4.3']].map(([a, b], i) => `<text class="xt s tinta" x="118" y="${46 + i * 24}" style="text-anchor:start">${a}</text><text class="xt tinta" x="222" y="${46 + i * 24}" style="text-anchor:end">${b}</text>`).join('') + HIS.l(116, 128, 224, 128) + '<text class="xt s tinta" x="118" y="150" style="text-anchor:start">Promedio</text><text class="xt tinta" x="222" y="150" style="text-anchor:end">4.0</text>',
    K => [40, 90, 140].map((y, i) => HIS.l(92, y, 196, 90, i % 2 ? 'lio' : 'lia') + HIS.c(80, y, 14, i % 2 ? 'oro' : 'azul') + HIS.t(50, y + 5, `x${'₁₂₃'[i]}`, 's') + HIS.t(134, y + (90 - y) * 0.42 - 8, `w${'₁₂₃'[i]}`, 's hm')).join('') + HIS.c(210, 90, 30, 'tela1') + HIS.t(210, 100, 'Σ', 'B') + HIS.l(242, 90, 292, 90, 'lil') + HIS.c(300, 90, 8, 'lima'),
    K => HIS.p('M84 14 H256 V168 L242 158 L227 168 L213 158 L198 168 L184 158 L170 168 L156 158 L142 168 L127 158 L113 168 L98 158 L84 168 Z', 'papel') + [['3 × 2 500', '7 500'], ['2 × 4 000', '8 000'], ['6 × 700', '4 200']].map(([a, b], i) => `<text class="xt s tinta" x="98" y="${44 + i * 24}" style="text-anchor:start">${a}</text><text class="xt tinta" x="244" y="${44 + i * 24}" style="text-anchor:end">${b}</text>`).join('') + HIS.l(98, 106, 244, 106) + '<text class="xt s tinta" x="98" y="132" style="text-anchor:start">Total</text><text class="xt tinta" x="244" y="132" style="text-anchor:end">19 700</text>',
  ]);

  xpMolde('alg-15', {
    historia: simMira('sr-h-euler', 'Un hombre que se estaba quedando **ciego** inventó la letra que más papel ha ahorrado.', {}, [
      ['Berlín, 1755. Leonhard Euler escribe sin parar, aunque casi no ve por el ojo derecho.', { li: 1 }],
      ['Sus sumas son larguísimas: uno más cuatro más nueve más dieciséis… renglones enteros.', { li: 5 }],
      ['Necesita un atajo: una sola señal que diga «suma todo esto».', { cor: 1 }],
      ['Toma la S de los griegos, la de suma: sigma.', { sig: 1 }],
      ['Los números de abajo y de arriba llegaron años después. Dieciocho sumandos, en una esquina de la hoja.', { hoy: 1 }],
    ], 'Para usar Σ hay que saber la **receta** de cada sumando. Eso ya lo sabes hacer.'),
    recuerda: xpLazo('alg-14', simHaz('sr-panal', 'Las abejas construyen alrededor de una celda. El primer anillo tiene **6**; el segundo, **12**. Arrastra hasta poner el **cuarto**.',
      { v: {}, mueve: ['k'], hasta: (c, v) => v.k === 4, sol: { k: 4 },
        predice: { q: '¿Cuántas celdas tiene el cuarto anillo?', ops: ['24', '48', '18'], bien: 0, porque: 'Es una progresión aritmética con diferencia 6: 6, 12, 18, 24.' } }, 'El anillo k tiene **6k** celdas: esa es la receta.')),
    ideas: [
      ['Leer la Σ', simMira('sr-torres', 'La **sigma** de Euler es una orden: haz esto con cada k y suma. Aquí, tres anillos del panal.', { c: 6, d: 0, hi: 3, k: 0, u: 3.2 }, [
          ['Abajo está donde empieza la k; arriba, donde acaba. Al lado, la receta.', { e: 1 }, '$\\sum_{k=1}^{3} 6k$'],
          ['Con k = 1 la receta da 6: el primer anillo.', { k: 1 }, '$6 \\cdot 1 = 6$'],
          ['Con 2 y con 3 da 12 y 18.', { k: 3, e: 0 }, '$6, \\ 12, \\ 18$'],
          ['Y todo se suma: 36 celdas.', { ap: 1 }, '$\\sum_{k=1}^{3} 6k = 6 + 12 + 18 = 36$'],
        ], '$\\sum$: pon cada k en la receta y suma.'),
        simHaz('sr-torres', 'Una de las sumas de Euler, con cuadrados: k empieza **abajo** y termina **arriba**. Lleva la k hasta el final.',
        { v: { f: 'cua', lo: 2, hi: 5, k: 1, u: 4.2 }, mueve: ['k'], hasta: (c, v) => v.k >= 5, sol: { k: 5 },
          predice: { q: 'De k = 2 a 5, ¿cuántos números se suman?', ops: ['3', '5', '4'], bien: 2, porque: 'Son 2, 3, 4 y 5: cuatro. Tres saltos y uno más.' } }, 'Cada k da **un sumando**: 4 + 9 + 16 + 25.'), ['sr-limites', 'sr-receta']],
      ['Partir la suma', simMira('sr-parte', 'Una suma fea se vuelve **dos fáciles**. Es la propiedad distributiva, con otra ropa.', { n: 6, c: 2, d: 3, u: 6, q: 0 }, [
          ['Seis torres: cada una tiene dos k y tres más.', {}, '$\\sum_{k=1}^{6}(2k + 3)$'],
          ['Se separan en dos sumas, y el 2 sale adelante.', { q: 10 }, '$2\\sum k + \\sum 3$'],
          ['De 1 a 6 suman 21: seis por siete, a la mitad. Y seis treses, 18.', { e: 1 }, '$2 \\cdot 21 + 18 = 60$'],
          ['Con letras queda así.', { e: 0.7 }, '$c\\sum k + nd$'],
        ], '$\\sum_{k=1}^{n} (ck + d) = c\\,\\tfrac{n(n+1)}{2} + nd$.'),
        xpLazo('alg-14b', simHaz('sr-parte', 'Cada torre tiene **k** cubos azules y **2** dorados. Baja los dorados para contarlos aparte.',
        { v: {}, mueve: ['q'], hasta: (c, v) => v.q === 10, sol: { q: 10 },
          predice: { q: 'De k = 1 a 6, ¿cuántos dorados hay?', ops: ['2', '12', '8'], bien: 1, porque: 'Hay 2 en cada una de las 6 torres.' } }, 'Azules: 6 · 7 ÷ 2 = 21. Dorados: 12. La constante se suma **una vez por cada k**.')), ['sr-dos-partes']],
      ['Lo que se cancela', simMira('sr-telescopio', 'París, 1672. Huygens reta al joven Leibniz con una suma infinita. Él ve que los pedazos **se borran entre sí**.', { n: 0.01 }, [
          ['Cada pedazo se escribe como una resta. Un medio es uno menos un medio.', { n: 1 }, '$\\tfrac{1}{1 \\cdot 2} = 1 - \\tfrac12$'],
          ['Un sexto es un medio menos un tercio: devuelve el medio que se quitó.', { n: 2 }, '$\\tfrac{1}{2 \\cdot 3} = \\tfrac12 - \\tfrac13$'],
          ['Se cierra como un catalejo: por eso se llama telescópica.', { n: 4 }, '$\\sum_{k=1}^{4}(\\tfrac1k - \\tfrac{1}{k+1})$'],
          ['Quedan el primero y el último.', { e: 1 }, '$1 - \\tfrac15 = \\tfrac45$'],
        ], '$\\sum_{k=1}^{n}(\\tfrac1k - \\tfrac{1}{k+1}) = 1 - \\tfrac{1}{n+1}$.'),
        xpLazo('ari-fracciones-3', simHaz('sr-telescopio', 'Repite el truco de Leibniz. Cada pedazo va de una fracción a la siguiente: de 1 a 1/2, de 1/2 a 1/3… Pon **cinco**.',
        { v: { n: 0 }, mueve: ['n'], hasta: (c, v) => v.n >= 5, sol: { n: 5 },
          predice: { q: 'Al sumarlos, ¿qué números importan al final?', ops: ['Todos', 'El primero y el último', 'Ninguno'], bien: 1, porque: 'Queda de 1/6 a 1: los de en medio se borran.' } }, 'La suma es 1 − 1/6 = **5/6**.')), []],
      ['Π: multiplicar', simMira('sr-cuelga', 'Si Σ es la S de suma, **Π** es la P de producto: hace lo mismo, pero multiplica.', { n: 1 }, [
          ['Un cuadro en la pared: una sola manera de colgarlo.', {}, '$1$'],
          ['Con dos, se dobla.', { n: 2 }, '$1 \\cdot 2 = 2$'],
          ['Con tres, por tres: seis maneras.', { n: 3 }, '$1 \\cdot 2 \\cdot 3 = 6$'],
          ['Con cuatro, por cuatro. Multiplicar de 1 a n es el factorial.', { n: 4 }, '$\\prod_{k=1}^{4} k = 4! = 24$'],
        ], '$\\prod_{k=1}^{n} k = n!$, y por acuerdo $0! = 1$.'),
        simHaz('sr-cuelga', 'Tu lista de música tiene 4 canciones; cada cuadro es una. Pon las cuatro y mira en cuántos **órdenes** pueden sonar.',
        { v: {}, mueve: ['n'], hasta: (c, v) => v.n === 4, sol: { n: 4 },
          predice: { q: 'Con 5 canciones, ¿cuántos órdenes habría?', ops: ['120', '25', '28'], bien: 0, porque: 'Con 4 hay 24. Una más multiplica por 5: 24 · 5 = 120.' } }, 'Con 4 hay **24** órdenes; con 10 canciones, más de tres millones y medio.'), ['sr-repisa']],
    ],
    aparece: simMira('sr-v15', 'La letra de Euler está en cosas que usas **hoy**.', {}, [
      ['El promedio de tus notas: súmalas todas y divide entre cuántas son.', {}, '$\\tfrac{1}{n}\\sum_{k=1}^{n} x_k = \\tfrac{16}{4} = 4$'],
      ['Cada neurona de una inteligencia artificial suma lo que recibe, cada dato con su peso.', { s: 1 }, '$\\sum_{k=1}^{3} w_k x_k$'],
      ['La factura del mercado: cantidad por precio, producto por producto.', { s: 2 }, '$\\sum_{k=1}^{3} c_k p_k = 19\\,700$'],
      ['Sumar muchas cosas con la misma receta: eso es todo.', { t: 0 }, '$\\sum_{k=1}^{n} a_k$'],
    ], 'Donde se suman muchas cosas con **la misma receta**, hay una Σ.'),
    error: simHaz('sr-torres', 'Pedro dice que la suma de **5**, con k de 3 a 8, es 5: «porque no hay k». Lleva la k hasta el final.',
      { v: { f: 'cte', d: 5, lo: 3, hi: 8, k: 2, u: 12 }, mueve: ['k'], hasta: (c, v) => v.k >= 8, sol: { k: 8 },
        predice: { q: '¿Cuánto da de verdad?', ops: ['5', '25', '30'], bien: 2, porque: 'De 3 a 8 hay 6 valores de k: 6 · 5 = 30.' } }, 'De 3 a 8 hay 8 − 3 **+ 1** sumandos.'),
    problema: xpLazo('alg-14b', simHaz('sr-torres', 'Un panal tiene una celda en el centro y **5 anillos**; el anillo k tiene **6k** celdas. Avanza los cinco para saber cuántas celdas son.',
      { v: { c: 6, d: 0, lo: 1, hi: 5, k: 0, u: 3.4 }, mueve: ['k'], hasta: (c, v) => v.k >= 5, sol: { k: 5 },
        predice: { q: '¿Cuántas celdas tiene el panal?', ops: ['31', '90', '91'], bien: 2, porque: '6 · (1 + 2 + 3 + 4 + 5) = 6 · 15 = 90, y la del centro: 91.' } }, '$1 + \\sum_{k=1}^{5} 6k = 1 + 6 \\cdot 15 = 91$.')),
    final: simMira('sr-h-euler', '¿Y **Euler**? Siguió, aunque no veía.', { li: 5 }, [
      ['Años después perdió la vista por completo.', { li: 5 }],
      ['No paró: hacía las sumas de memoria y se las dictaba a sus ayudantes.', { cor: 1 }],
      ['Dejó cientos de trabajos escritos así, a oscuras.', { sig: 1 }],
      ['Su letra sigue en libros de matemáticas de todo el mundo. Ahora tú también la lees.', { hoy: 1 }, '$\\sum_{k=1}^{18} k^2$'],
    ], 'Una buena notación deja **ver** lo que una suma larga esconde.'),
    cierre: 'Σ suma y Π multiplica: **de dónde a dónde** y con qué receta.',
  });
}
