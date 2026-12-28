// Aritmética · «Conjuntos» contado con historias (spec 2026-12-27-aritmetica-narrada): Praga y Plutón (alg-0a), Viena y los
// grupos sanguíneos (alg-0b), Londres y la primera foto en color (alg-0c). Cada lección va con xpNarra (js/explora-molde.js), que
// reparte los ejercicios de js/courses/aritmetica-conjuntos.js entre las ideas. Los ejemplos son propios: no repiten los de los
// ejercicios, la evaluación ni el gimnasio. Reemplaza las explicaciones viejas de alg-0a, alg-0b y alg-0c (este archivo carga después).
{
  const N = x => Math.round(x), cl = x => Math.max(0, Math.min(1, x));

  // ============================================================================================== alg-0a · el día que Plutón salió
  // Praga, 2006. El conjunto de los planetas P pierde un elemento. La fila de cuerpos, el lazo y la regla son la misma figura siempre.
  const H = HIS, M = SIM.modelos, c01 = cl;
  const CUERPOS = [['Mercurio', 5, 'gris'], ['Venus', 8, 'barro'], ['Tierra', 9, 'azul'], ['Marte', 6, 'rojo'], ['Júpiter', 17, 'barro2'], ['Saturno', 13, 'oro', 1], ['Urano', 11, 'vidrio'], ['Neptuno', 11, 'agua'], ['Plutón', 4, 'papel'], ['Eris', 4, 'gris']];
  const PX = i => 32 + i * 30.6, astro = (i, x, y, s = 1) => H.planeta(x, y, CUERPOS[i][1] * s, CUERPOS[i][2], CUERPOS[i][3]);
  // La votación: gente con tarjeta en alto (voto), los cuerpos arriba, e: aparece Eris, fuera: Plutón se aparta.
  M['nr-cj-praga'] = {
    alto: 184, v: { gente: 1, voto: 0, e: 0, q: 0, fuera: 0, regla: 0, enano: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      let s = H.noche(184) + H.suelo(134, 184);
      s += CUERPOS.slice(0, 8).map((q, i) => H.f(1, astro(i, 26 + i * 28, 40, 0.72), `astro${i}`)).join('');
      s += H.f(1 - v.fuera * 0.35, astro(8, 254 + v.fuera * 30, 40 + v.fuera * 46, 1.3), 'pluton') + H.t(254 + v.fuera * 30, 60 + v.fuera * 46, 'Plutón', 's ho');
      s += H.f(v.e, astro(9, 312, 40, 1.3) + H.t(312, 60, 'Eris', 's hr'), 'eris') + H.f(v.q, H.t(170, 88, '¿planeta?', 'B ho'), 'duda');
      s += H.f(v.regla, H.t(120, 88, 'P = 8 planetas', 'hl'), 'ocho') + H.f(v.enano, H.r(238, 66, 92, 48, 'velo2', 20) + H.t(284, 128, 'planetas enanos', 's ha'), 'enanos');
      s += [44, 107, 170, 233, 296].map((x, i) => H.persona(x, 179, 0.8, { tela: i % 3 + 1, piel: i % 2 + 1, pelo: ['corto', 'largo', 'barba'][i % 3], mano: [12, -30 - 40 * v.voto] }).replace('data-xk="persona"', `data-xk="p${i}"`)
        + H.f(v.voto * v.gente, H.r(x + 3, 179 - 0.8 * (30 + 40 * v.voto) - 18, 13, 16, 'oro', 2), `tarjeta${i}`)).join('');
      return s;
    },
  };
  // Los cuerpos en fila, del más cercano al más lejano del Sol. k: hasta cuál llega el lazo.
  M['nr-cj-fila'] = {
    alto: 150, v: { k: 1 },
    mandos: { k: { et: 'Hasta dónde llega el lazo', min: 1, max: 10, paso: 1, cara: 'h', en: v => [Math.min(326, PX(v.k - 1) + 16), 76], de: x => (x - 16 - PX(0)) / 30.6 + 1 } },
    calc: v => ({ n: N(v.k) }),
    dib: (v, K) => H.noche(150) + H.r(PX(0) - 20, 40, PX(v.k - 1) - PX(0) + 36, 72, 'velo2', 26) + CUERPOS.map((q, i) => astro(i, PX(i), 76, 0.95).replace('data-xk="planeta"', `data-xk="ast${i}"`) + H.t(PX(i), i % 2 ? 30 : 130, q[0], `s ${i < v.k - 0.5 ? 'hl' : 'hm'}`)).join(''),
    lee: v => `$n(P) = ${N(v.k)}$`, dice: v => `${N(v.k) === 1 ? 'Va' : 'Van'} ${N(v.k)} adentro. El último que entró es ${CUERPOS[N(v.k) - 1][0]}.`,
  };
  // El límite de tamaño: barras de mayor a menor; k deja pasar las k más grandes.
  const TAM = [['Tierra', 12756], ['Venus', 12104], ['Marte', 6792], ['Mercurio', 4879], ['Luna', 3475], ['Plutón', 2377], ['Eris', 2326]];
  const TY = k => 23 + k * 23;
  M['nr-cj-corte'] = {
    alto: 200, v: { k: 4 },
    mandos: { k: { et: 'Dónde va el límite', min: 1, max: 7, paso: 1, cara: 'v', en: v => [318, TY(v.k) + 1], de: (x, y) => (y - 24) / 23 } },
    calc: v => ({ k: N(v.k) }),
    dib: (v, K) => TAM.map(([t, d], i) => K.t(74, TY(i) + 17, t, `s ${i < v.k - 0.5 ? '' : 'tm'}`, 'end') + K.r(82, TY(i) + 5, d / 12756 * 150, 14, i < v.k - 0.5 ? 'fa' : 'fn', 4) + K.t(90 + d / 12756 * 150, TY(i) + 17, d.toLocaleString('en-US').replace(',', ' '), 's tm', 'start')).join('') + K.l(16, TY(v.k) + 1, 308, TY(v.k) + 1, 'lf d'),
    lee: v => `$n = ${N(v.k)}$`,
    dice: v => (N(v.k) === 7 ? 'Pasan los siete, también Eris.' : `El límite cae entre ${TAM[N(v.k) - 1][0]} y ${TAM[N(v.k)][0]}.`),
  };
  // Las tres preguntas de 2006 para un cuerpo. Se desliza de uno a otro.
  const EX = [['la Luna', 3.2, 'gris', [0, 1, 0]], ['Ceres', 2, 'piedra', [1, 1, 0]], ['Plutón', 4, 'papel', [1, 1, 0]], ['Neptuno', 11, 'agua', [1, 1, 1]], ['el Halley', 2, 'vidrio', [1, 0, 0]]];
  const PREG = ['gira alrededor del Sol', 'es redondo', 'limpió su órbita'];
  const examen = (v, K) => {
    const i = Math.max(0, Math.min(4, N(v.i))), q = EX[i], pasa = q[3].every(Boolean);
    let s = H.noche(190) + EX.map((o, j) => H.planeta(46 + j * 62, 42, o[1] * 1.3 + 2, o[2]).replace('data-xk="planeta"', `data-xk="ex${j}"`) + H.t(46 + j * 62, 74, o[0], `s ${j === i ? 'ho' : 'hm'}`)).join('') + `<circle class="hi lio pun" cx="${46 + v.i * 62}" cy="42" r="24"/>`;
    s += PREG.map((t, j) => H.f(v.n > j - 0.5 + 1e-6 ? 1 : 0.0, H.t(60, 104 + j * 22, t, '', 'start') + H.t(292, 104 + j * 22, q[3][j] ? 'sí' : 'no', q[3][j] ? 'hl' : 'hr'), `preg${j}`)).join('');
    return s + H.f(Math.abs(v.i - i) < 0.02 ? v.f : 0, H.t(170, 178, `${q[0]} ${pasa ? '∈' : '∉'} P`, `B ${pasa ? 'hl' : 'hr'}`), 'veredicto');
  };
  M['nr-cj-examen'] = {
    alto: 190, v: { i: 0, n: 2, f: 0 },
    mandos: { i: { et: 'Qué cuerpo se examina', min: 0, max: 4, paso: 1, cara: 'h', en: v => [46 + v.i * 62, 42], de: x => (x - 46) / 62 } },
    calc: v => ({ pasa: EX[N(v.i)][3].every(Boolean) }), dib: examen, lee: v => (v.f > 0.5 ? '' : `$P = \\{x : x \\text{ cumple las tres}\\}$`),
    dice: (v, c) => (c.pasa ? 'Tres veces sí: pertenece.' : `Aquí falla: «${PREG[EX[N(v.i)][3].indexOf(0)]}».`),
  };
  // Distancia al Sol (en veces la de la Tierra): la regla x ≤ k recorta la fila y la lista entre llaves se escribe sola.
  const UA = [['Mercurio', 0.39], ['Venus', 0.72], ['Tierra', 1], ['Marte', 1.52], ['Júpiter', 5.2]], ux = d => 40 + d * 50;
  M['nr-cj-lejos'] = {
    alto: 176, v: { d: 0.5, lista: 1 },
    mandos: { d: { et: 'Hasta qué distancia', min: 0.5, max: 5.5, paso: 0.5, cara: 'h', en: v => [ux(v.d), 62], de: x => (x - 40) / 50 } },
    calc: v => ({ e: UA.filter(q => q[1] <= v.d).map(q => q[0]) }),
    dib(v, K, c) {
      const e = UA.filter(q => q[1] <= v.d).map(q => q[0]);
      return H.noche(176) + H.c(17, 62, 14, 'oro') + H.r(34, 30, Math.max(0, ux(v.d) - 34), 64, 'velo2', 8) + H.l(ux(v.d), 24, ux(v.d), 100, 'lil')
        + UA.map((q, i) => astro(i, ux(q[1]), 62, i === 4 ? 0.8 : 0.7).replace('data-xk="planeta"', `data-xk="ua${i}"`)).join('') + [1, 2, 3, 4, 5].map(k => H.l(ux(k), 102, ux(k), 108) + H.t(ux(k), 122, k, 's hm')).join('')
        + H.f(v.lista, H.t(170, 148, e.length > 3 ? `{${e.slice(0, 3).join(', ')},` : `{${e.join(', ')}}`, 'hl') + H.t(170, 168, e.length > 3 ? `${e.slice(3).join(', ')}}` : '', 'hl'), 'lista');
    },
    lee: v => `$\\{x : x \\text{ está a } ${v.d} \\text{ o menos}\\}$`, dice: (v, c) => (c.e.length ? c.e.length === 1 ? `Con ese tope entra 1: es ${c.e[0]}.` : `Con ese tope entran ${c.e.length}: el último es ${c.e.at(-1)}.` : 'Con ese tope no entra ninguno todavía.'),
  };
  // Una palabra o un año letra por letra: arriba lo escrito, abajo el conjunto, donde lo repetido no vuelve a entrar.
  M['nr-cj-letras'] = {
    alto: 170, v: { w: 'PLANETA', k: 0 },
    mandos: { k: { et: 'Hasta qué letra vas', min: 0, max: 8, paso: 1, cara: 'h', en: v => [34 + v.k * 34, 62], de: x => (x - 34) / 34, limita: v => v.k <= v.w.length } },
    calc: v => ({ e: [...new Set([...v.w].slice(0, N(v.k)))] }),
    dib(v, K) {
      const l = [...v.w], k = N(v.k), e = [...new Set(l.slice(0, k))];
      return K.l(34, 62, 34 + l.length * 34, 62, 'lm') + l.map((t, i) => K.f(i < k ? 1 : 0.4, K.r(36 + i * 34, 18, 30, 32, l.indexOf(t) < i && i < k ? 'fn' : 'fa', 7) + K.t(51 + i * 34, 40, t, 'b'))).join('')
        + K.r(14, 88, 312, 64, 'fg', 32) + e.map((t, i) => K.c(170 + (i - (e.length - 1) / 2) * 38, 120, 15, 'fc') + K.t(170 + (i - (e.length - 1) / 2) * 38, 125, t, 'b')).join('');
    },
    lee: (v, c) => `$n = ${c.e.length}$`,
    dice(v, c) { const k = Math.min(v.w.length, N(v.k)), t = v.w[k - 1]; return !k ? 'Arrastra: cada letra intenta entrar al conjunto.' : v.w.indexOf(t) < k - 1 ? `La ${t} ya estaba: el conjunto no crece.` : `Entra la ${t}. ${c.e.length === 1 ? 'Va 1 elemento' : `Van ${c.e.length} elementos`} en ${k} ${k === 1 ? 'letra' : 'letras'}.`; },
  };
  // Venus de madrugada y de tarde: dos nombres, un cuerpo (j los junta).
  M['nr-cj-lucero'] = {
    alto: 180, v: { a: 1, b: 0, j: 0, m: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib: v => H.noche(180) + H.suelo(128, 180) + H.l(170, 128, 170, 34, 'li pun') + H.f(1 - v.j, H.t(84, 118, 'madrugada', 's hm') + H.t(256, 118, 'tarde', 's hm'), 'horas')
      + H.f(v.a, H.planeta(84 + 86 * v.j, 62, 9, 'oro') + H.t(84 + 86 * v.j, 90, v.j > 0.5 ? 'Venus' : 'lucero del alba', 's ho'), 'alba') + H.f(v.b * (1 - v.j * 0.999), H.planeta(256 - 86 * v.j, 62, 9, 'oro') + H.f(1 - v.j, H.t(256, 90, 'lucero vespertino', 's ho'), 'tt'), 'tarde')
      + H.f(v.m, H.planeta(250, 62, 7, 'rojo') + H.t(250, 90, 'Marte', 's hr'), 'marte') + H.t(170, 160, v.m > 0.5 ? '{Venus, Marte} = {Marte, Venus}' : v.j > 0.5 ? '{Venus}' : v.b > 0.5 ? '{lucero del alba, lucero vespertino}' : '', 'hl'),
  };
  // El año cuyas cifras no se repiten.
  M['nr-cj-anio'] = {
    alto: 172, v: { y: 2006 },
    mandos: { y: { et: 'El año', min: 2006, max: 2015, paso: 1, cara: 'h', en: v => [38 + (v.y - 2006) * 29.4, 150], de: x => (x - 38) / 29.4 + 2006 } },
    calc: v => ({ e: [...new Set(String(N(v.y)))] }),
    dib(v, K) {
      const l = [...String(N(v.y))], e = [...new Set(l)];
      return l.map((t, i) => K.r(96 + i * 38, 10, 34, 38, l.indexOf(t) < i ? 'fn' : 'fa', 7) + K.t(113 + i * 38, 36, t, 'B')).join('') + K.r(60, 64, 220, 56, 'fg', 28)
        + e.map((t, i) => K.c(170 + (i - (e.length - 1) / 2) * 42, 92, 16, 'fc') + K.t(170 + (i - (e.length - 1) / 2) * 42, 98, t, 'b')).join('') + K.l(38, 150, 303, 150, 'lm');
    },
    lee: (v, c) => `$\\{${c.e.join(', ')}\\} \\quad n = ${c.e.length}$`, dice: (v, c) => `${N(v.y)} tiene 4 cifras y ${c.e.length} ${c.e.length === 1 ? 'elemento' : 'elementos'}.`,
  };
  M['nr-cj-v0a'] = hisVueltas([
    () => ['A', 'C', 'G', 'T'].map((t, i) => H.c(62 + i * 72, 64, 24, ['azul', 'oro', 'verde', 'rojo'][i]) + `<text class="xt tinta B" x="${62 + i * 72}" y="70" style="text-anchor:middle">${t}</text>`).join('') + H.adn(50, 130, 240, 14),
    () => ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'].map((t, i) => H.r(24 + (i % 5) * 60, 34 + (i / 5 | 0) * 58, 52, 50, 'papel', 6) + `<text class="xt tinta b" x="${50 + (i % 5) * 60}" y="${65 + (i / 5 | 0) * 58}" style="text-anchor:middle">${t}</text>`).join('') + H.t(170, 172, '… hasta 118', 's hm'),
    () => H.suelo(120, 180) + H.p('M118 120 V60 Q118 48 130 48 H210 Q222 48 222 60 V120 Z', 'gris2') + [0, 1, 2].map(i => H.r(130, 58 + i * 20, 80, 14, 'papel', 4) + H.c(139, 65 + i * 20, 4, ['azul', 'oro', 'rojo'][i])).join('') + H.persona(66, 164, 1, { tela: 2, pelo: 'largo', mano: [30, -48] }) + H.persona(276, 164, 1, { tela: 1, piel: 2, mano: [-30, -48] }),
    () => H.suelo(112, 180, 'agua2') + H.barco(82, 116, 0.8) + ['Magdalena', 'Cauca', 'Atrato'].map((t, i) => H.r(170, 26 + i * 28, 130, 22, 'papel', 5) + `<text class="xt tinta" x="235" y="${42 + i * 28}" style="text-anchor:middle">${t}</text>`).join(''),
  ]);

  xpNarra('alg-0a', {
    historia: simMira('nr-cj-praga', 'Esta es la historia de un conjunto que **perdió un elemento** en una votación.', {}, [
      ['Praga, 24 de agosto de 2006. Cientos de astrónomos van a decidir qué es un planeta.', {}],
      ['Suena raro, pero la palabra se usaba desde la antigüedad y nadie había votado una regla.', { voto: 0.4 }],
      ['El problema se llama Eris: un mundo helado, descubierto un año antes, casi igual a Plutón.', { e: 1, voto: 0 }],
      ['Si Plutón es planeta, ¿por qué Eris no? Sin una regla, cada quien contesta lo que quiere.', { q: 1 }],
      ['Votan. Esa tarde Plutón queda afuera, aunque en él nada cambió. ¿Qué cambió entonces?', { voto: 1, q: 0, fuera: 1 }],
    ], 'Lo que cambió fue la **regla** de un conjunto.'),
    recuerda: simHaz('nr-cj-fila', 'Empieza con algo que ya sabes: **contar**. Agranda el lazo hasta encerrar los planetas de hoy.',
      { v: { k: 1 }, hasta: (c, v) => v.k === 8, sol: { k: 8 }, predice: { q: '¿Cuántos planetas quedaron?', ops: ['8', '9', '10'], bien: 0, porque: 'De Mercurio a Neptuno son 8. Plutón y Eris quedan afuera del lazo.' } }, 'Un lazo que encierra cosas: eso es, dibujado, un conjunto.'),
    ideas: [
      ['Juntar cosas', ['cj-lonchera'],
        simMira('nr-cj-fila', 'Lo que encierra el lazo es un **conjunto**. Cada cosa de adentro, un **elemento**.', { k: 1 }, [
          ['Un conjunto es una colección de cosas. Aquí empieza con una sola: Mercurio.', {}],
          ['Entran Venus, la Tierra y Marte. Ya son cuatro elementos: los rocosos.', { k: 4 }],
          ['Al conjunto se le pone una letra mayúscula y su lista va entre llaves.', {}, '$R = \\{\\text{Mercurio}, \\text{Venus}, \\text{Tierra}, \\text{Marte}\\}$'],
          ['Con ocho elementos está completo el conjunto P, el de los planetas.', { k: 8 }, '$n(P) = 8$'],
        ], 'Conjunto: una colección. Se nombra con mayúscula y sus **elementos** van entre llaves.'),
        xpHaz('conjunto', 'Arma el conjunto G de los planetas **gigantes**, todos más anchos que tres Tierras. Arrastra solo esos.',
          { nombre: 'G', items: ['Júpiter', 'Marte', 'Saturno', 'Venus', 'Urano', 'Neptuno'], meta: ['Júpiter', 'Saturno', 'Urano', 'Neptuno'], pista: 'Venus y Marte son más pequeños que la Tierra.' }, 'G tiene cuatro elementos: Júpiter, Saturno, Urano y Neptuno.')],
      ['¿Está bien definido?', ['cj-bien-definido'],
        simMira('nr-cj-corte', 'Antes de 2006 muchos decían: «un planeta es algo **grande**». Pruébalo.', { k: 4 }, [
          ['Estos son los diámetros, en kilómetros. ¿Desde dónde es «grande»?', {}],
          ['Alguien puede cortar aquí. Quedan cuatro.', { k: 4 }],
          ['Otra persona corta más abajo y le entra la Luna. Ya son cinco.', { k: 5 }],
          ['Dos personas, dos listas: con «grande» no hay conjunto.', { k: 3 }],
          ['En cambio, «mide más de 4 000 km» da siempre la misma lista.', { k: 4 }, '$x > 4000$'],
        ], 'Está **bien definido** si dos personas cualesquiera hacen la misma lista.'),
        simHaz('nr-cj-corte', '¿Habrá un límite de tamaño que deje a Plutón **adentro** y a Eris **afuera**? Búscalo.',
          { v: { k: 3 }, hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Existe ese límite?', ops: ['No hay', 'Sí: 2 350 km', 'Sí: 3 000 km'], bien: 1, porque: 'Cabe entre 2 326 y 2 377 km. Es una regla clara, pero ¿por qué justo ahí?' } }, 'Una regla puede ser **clara** y parecer caprichosa. Por eso buscaron otra.')],
      ['Pertenecer', ['cj-pertenece'],
        simMira('nr-cj-examen', 'La regla de 2006 tiene **tres preguntas**. Hay que responder sí a todas.', { i: 0, n: -1 }, [
          ['Primera: ¿gira alrededor del Sol? La Luna gira alrededor de la Tierra: no.', { n: 0 }],
          ['Con un «no» basta. Se escribe con una raya que lo tacha.', { f: 1 }, '$\\text{Luna} \\notin P$'],
          ['Segunda: ¿es redondo? El cometa Halley parece una papa: afuera.', { i: 4, n: 1 }, '$\\text{Halley} \\notin P$'],
          ['Tercera: ¿limpió su órbita? Neptuno manda en la suya: adentro.', { i: 3, n: 2 }, '$\\text{Neptuno} \\in P$'],
          ['Se lee «Neptuno pertenece a P». Primero el elemento, después el conjunto.', {}, '$x \\in P$'],
        ], '$\\in$ se lee «pertenece a»; $\\notin$, «no pertenece a».'),
        simHaz('nr-cj-examen', 'Ahora examina tú. Lleva el aro hasta un cuerpo que diga **sí tres veces**.',
          { v: { i: 0, n: 2 }, hasta: (c, v) => v.i === 3, sol: { i: 3 }, predice: { q: '¿Cuál cumple todo?', ops: ['Ceres', 'Plutón', 'Neptuno'], bien: 2, porque: 'Ceres y Plutón fallan en la misma: comparten su órbita con muchos otros cuerpos.' } }, 'Plutón cumple dos de tres. Por eso $\\text{Plutón} \\notin P$.')],
      ['La lista o la regla', ['cj-extension', 'cj-regla'],
        simMira('nr-cj-lejos', 'Un conjunto se puede decir de dos maneras: con la **lista** o con la **regla**.', { d: 0.5, lista: 0 }, [
          ['Abajo está la distancia al Sol. La Tierra está a 1: esa es la medida.', {}],
          ['Nombrar uno por uno se llama escribir por extensión.', { d: 1, lista: 1 }, '$\\{\\text{Mercurio}, \\text{Venus}, \\text{Tierra}\\}$'],
          ['Dar la regla se llama escribir por comprensión.', {}, '$\\{x : x \\text{ está a } 1 \\text{ o menos}\\}$'],
          ['Los dos puntos se leen «tal que»: los x tales que están a 1 o menos.', {}],
          ['Si cambia la regla, cambia la lista.', { d: 1.5 }],
        ], '**Extensión**: la lista. **Comprensión**: $\\{x : \\text{regla}\\}$, y los dos puntos se leen «tal que».'),
        simHaz('nr-cj-lejos', 'Mueve el tope de la regla hasta que la lista tenga **exactamente** los cuatro planetas rocosos.',
          { v: { d: 1 }, hasta: c => c.e.length === 4, sol: { d: 2 }, predice: { q: '¿Cuántos topes sirven?', ops: ['Solo uno', 'Ninguno', 'Varios'], bien: 2, porque: 'De 2 a 5 la lista no cambia: Júpiter está a 5.2. Reglas distintas, el mismo conjunto.' } }, 'Dos reglas distintas pueden dar el **mismo** conjunto.')],
      ['Sin repetidos ni orden', ['cj-traduce', 'cj-sin-repetir'],
        simMira('nr-cj-lucero', 'Mucho antes de Praga, el cielo ya había jugado una broma con la **lista** de planetas.', {}, [
          ['Los griegos veían una estrella muy brillante antes del amanecer: el lucero del alba.', {}],
          ['Y otra igual de brillante al caer la tarde: el lucero vespertino. Dos nombres.', { b: 1 }],
          ['Eran la misma: Venus. En un conjunto, lo repetido cuenta una sola vez.', { j: 1 }, '$n = 1$'],
          ['Y el orden da igual: es el mismo conjunto, escrito al revés.', { m: 1 }, '$n = 2$'],
          ['Ese número, cuántos elementos distintos hay, es el cardinal.', {}, '$n(A)$'],
        ], 'Nada se repite y el orden no importa. El **cardinal** $n(A)$ cuenta los distintos.'),
        simHaz('nr-cj-letras', 'Pasa por las letras de **PLANETA** hasta el final y mira cuáles entran al conjunto.',
          { v: { w: 'PLANETA', k: 0 }, hasta: (c, v) => v.k === 7, sol: { k: 7 }, predice: { q: '¿Cuántos elementos tendrá?', ops: ['7', '6', '5'], bien: 1, porque: 'Son 7 letras, pero la A está dos veces: n = 6.' } }, 'Siete letras, seis elementos.')],
    ],
    aparece: simMira('nr-cj-v0a', 'Hacer conjuntos es decidir **qué entra**. Pasa todo el tiempo.', {}, [
      ['El ADN de una ballena y el tuyo se escriben con el mismo conjunto de cuatro letras.', {}, '$\\{A, C, G, T\\}$'],
      ['La materia conocida sale de un conjunto de 118 elementos químicos. Sí: también se llaman elementos.', { s: 1 }],
      ['El grupo de un chat es un conjunto: nadie está dos veces y no importa quién entró primero.', { s: 2 }],
      ['Y los ríos de Colombia: con una regla clara, cualquier mapa da la misma lista.', { s: 3 }],
    ], 'Clasificar seres vivos, átomos o archivos es armar conjuntos.'),
    error: simHaz('nr-cj-anio', 'Error común: contar **lo escrito** y no lo distinto. 2006 tiene 4 cifras, pero su conjunto es {2, 0, 6}. Busca un año que sí tenga **4 elementos**.',
      { hasta: c => c.e.length === 4, sol: { y: 2013 }, predice: { q: '¿Cuál será?', ops: ['2010', '2012', '2013'], bien: 2, porque: 'En 2010 se repiten dos cifras y en 2012, el 2. En 2013 las cuatro son distintas.' } }, 'Primero tacha lo repetido; después cuenta.'),
    errorJuegos: [],
    problema: xpHaz('conjunto', 'Un **planeta enano** gira alrededor del Sol y es redondo, pero **no** limpió su órbita. Arma el conjunto E de los enanos.',
      { nombre: 'E', items: ['Plutón', 'Luna', 'Eris', 'Neptuno', 'Ceres', 'Halley'], meta: ['Plutón', 'Eris', 'Ceres'], cardinal: true, pista: 'La Luna no gira directamente alrededor del Sol, el Halley no es redondo y Neptuno limpió su órbita.' }, 'Plutón perdió un conjunto y ganó otro: ahora es elemento de E.'),
    final: simMira('nr-cj-praga', 'Ya puedes contestar qué cambió aquella tarde en **Praga**.', { fuera: 1, e: 1 }, [
      ['Plutón gira alrededor del Sol: sí. Es redondo: sí.', {}],
      ['Pero comparte su camino con miles de cuerpos helados. Tercera pregunta: no.', {}, '$\\text{Plutón} \\notin P$'],
      ['El conjunto de los planetas queda con ocho elementos.', { regla: 1 }, '$n(P) = 8$'],
      ['Y nace otro, el de los planetas enanos, con Plutón y Eris adentro.', { enano: 1 }, '$\\text{Plutón} \\in E$'],
      ['En el cielo todo siguió igual. Cambió la regla, y con ella, el conjunto.', { q: 0, gente: 0, voto: 0.5 }],
    ], 'Un conjunto es su **regla**: si ella cambia, cambian sus elementos.'),
    cierre: 'Un conjunto es una colección bien definida, sin repetidos ni orden; se dice con la lista o con la regla.',
  });

  // ============================================================================================== alg-0b · la sangre es un conjunto
  // Viena, 1901. Cada sangre es el conjunto de sus marcas (A, B, Rh) y donar es ser subconjunto. Una sangre se guarda como máscara:
  // A vale 1, B vale 2 y Rh vale 4. En las explicaciones va como texto ('5'), para que el motor no pase por las de en medio.
  const MARCA = ['A', 'B', 'Rh'], tiene = (m, i) => (m >> i) & 1, marcas = m => MARCA.filter((_, i) => tiene(m, i)), mas = x => N(+x);
  const conj = m => (m ? `{${marcas(m).join(', ')}}` : '∅'), conjT = m => (m ? `\\{${marcas(m).map(xpEl).join(', ')}\\}` : '\\varnothing');
  const tipo = m => ['O', 'A', 'B', 'AB'][m & 3] + (m & 4 ? '+' : '−'), FILA = [0, 4, 1, 5, 2, 6, 3, 7], cabe = (a, b) => (a & ~b) === 0;
  // Lo translúcido va dentro de un grupo: así, al entrar, no se ve opaco un momento.
  const vel = (s, nom) => H.g(0, 0, 1, s, 0, nom), media = x => cl(2 * x - 1);
  const xk = (s, a, b) => s.replace(`data-xk="${a}"`, `data-xk="${b}"`);
  // Una marca con su forma y su color: A triángulo, B círculo, Rh cuadrado.
  const marca = (i, x, y, s, nom, rot = 0) => H.g(x, y, s, [H.p('M-7 5.5 H7 L0 -8 Z', 'oro'), H.c(0, 0, 6.5, 'azul'), H.r(-6, -6, 12, 12, 'lima', 2)][i], rot, nom);
  // Un glóbulo rojo de radio r con sus marcas en el borde.
  const cel = (x, y, r, m, nom) => H.g(x, y, 1, H.c(0, 0, r, 'rojo') + H.e(r * 0.06, r * 0.08, r * 0.56, r * 0.5, 'rojo2') + H.e(-r * 0.42, -r * 0.5, r * 0.24, r * 0.13, 'brillo')
    + [0, 1, 2].filter(i => tiene(m, i)).flatMap(i => [0, 1, 2].map(k => { const a = -90 + i * 40 + k * 120, q = a * Math.PI / 180; return marca(i, r * Math.cos(q), r * Math.sin(q), Math.max(0.42, r / 36), `m${i}${k}`, a + 90); })).join(''), 0, nom);
  // Bolsa de sangre colgada, con su rótulo; llena de 0 a 1.
  const bolsa = (x, y, s, llena, nom) => H.g(x, y, s, H.r(-3, -26, 6, 6, 'gris', 2) + H.r(-15, -20, 30, 38, 'vidrio', 7) + H.f(llena, H.r(-12, -10, 24, 25, 'rojo', 5) + H.r(-12, -10, 7, 25, 'velo2', 4), 'sangre') + H.r(-2, 18, 4, 7, 'gris'), 0, nom);
  // Alguien con bata: la figura del kit, con la ropa blanca.
  const bata = (x, y, s, o, nom) => xk(H.persona(x, y, s, o).replace('class="hi tela1"', 'class="hi papel"').replace('class="hi brazo tela1"', 'class="hi brazo lib grueso"'), 'persona', nom);
  // Tubo de ensayo: g de 0 (liso) a 1 (hecho grumos).
  const tubo = (x, y, g, nom) => H.g(x, y, 1, H.r(-8, 0, 16, 44, 'vidrio', 8) + H.r(-9, -2, 18, 4, 'papel', 2) + H.r(-5, 5, 2, 30, 'brillo', 1) + H.f(1 - g, H.r(-6, 12, 12, 30, 'rojo', 6), 'liso') + H.f(g, H.r(-6, 12, 12, 30, 'barro', 6) + [[-2, 20, 3], [3, 26, 3.4], [-2, 32, 3.6], [2.4, 37, 3]].map(q => H.c(...q, 'rojo2')).join(''), 'grumos'), 0, nom);

  M['nr-cj-viena'] = {
    alto: 184, v: { cama: 1, sal: 0, mal: 0, tub: 0, gru: 0, q: 0, reg: 0, uni: 0, nob: 0, co: 0, mk: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      let s = H.noche(184) + H.suelo(150, 184);
      const ca = media(v.cama), tu = media(v.tub);
      s += H.f(ca, H.r(196, 138, 116, 8, 'gris') + H.r(202, 146, 5, 22, 'gris2') + H.r(300, 146, 5, 22, 'gris2') + H.r(204, 128, 26, 10, 'papel', 5) + H.c(222, 124, 10, 'piel1') + H.p('M212 122 Q213 111 224 113 Q233 115 231 122 Q222 116 212 122 Z', 'pelo') + H.p('M232 138 Q234 120 256 120 H300 Q308 122 308 138 Z', 'tela2') + H.p('M232 138 Q234 130 256 130 H308 V138 Z', 'velo')
        + bolsa(172, 60, 1.15, 1, 'bolsaH') + H.p('M172 88 Q172 118 200 116 T244 128', 'lir fino'), 'cama');
      s += H.f(v.sal * ca, H.t(262, 100, 'a veces salva', 'hl'), 'salva') + H.f(v.mal * ca, H.t(262, 78, 'a veces mata', 'hr'), 'mata');
      s += H.f(tu, H.r(98, 132, 226, 8, 'barro2', 2) + H.r(108, 140, 7, 32, 'barro2') + H.r(306, 140, 7, 32, 'barro2') + H.r(108, 112, 206, 6, 'tronco', 2)
        + [0, 1, 0, 1, 1, 0].map((g, i) => tubo(126 + i * 34, 86, g * v.gru, `tubo${i}`)).join(''), 'mesa');
      s += H.f(v.q, H.t(211, 62, '¿por qué?', 'B ho'), 'duda');
      s += H.f(media(v.reg), cel(134, 44, 17, 1, 'ra') + H.t(172, 50, '⊆', 'B hl') + cel(212, 44, 17, 5, 'rb') + H.t(290, 50, 'sí pasa', 'hl'), 'regla');
      s += H.f(media(v.uni), cel(134, 44, 17, 0, 'ua') + H.t(172, 50, '= ∅', 'b ho', 'start') + H.t(262, 50, 'le sirve a todos', 's hl'), 'vacia');
      s += H.f(media(v.co), cel(134, 44, 17, 4, 'ca') + H.t(166, 50, '= {Rh}', 'b ho', 'start') + H.t(278, 50, '60 de cada 100', 's hl'), 'colombia');
      s += H.f(media(v.mk), H.t(211, 52, 'A, B, Rh, K…', 'B ho'), 'muchas');
      s += H.f(v.nob, H.c(30, 38, 20, 'oro') + H.c(30, 38, 16, 'faro') + `<text class="xt s tinta" x="30" y="42" style="text-anchor:middle">1930</text>`, 'nobel');
      return s + bata(52, 178, 1.3, { mano: [22, -42 - 6 * v.tub] }, 'karl');
    },
  };
  // Seis colegas y un gotero con el suero de Pletschnig: k dice hasta quién va. Se hacen grumos quienes tienen la marca A.
  const SEIS = [['Sturli', 1], ['Pletschnig', 2], ['Störk', 0], ['Erdheim', 1], ['Zaritsch', 2], ['Landsteiner', 0]], TX = k => 12 + k * 46;
  M['nr-cj-gotero'] = {
    alto: 178, v: { k: 1 },
    mandos: { k: { et: 'A quién le toca', min: 1, max: 6, paso: 1, cara: 'h', en: v => [TX(v.k), 26], de: x => (x - 12) / 46 } },
    calc: v => ({ s: SEIS.filter((q, i) => i < N(v.k) && q[1] === 1).map(q => q[0]) }),
    dib: v => H.noche(178) + H.l(TX(1), 26, TX(6), 26, 'li pun') + H.g(TX(v.k), 26, 1, H.p('M-5 10 H5 L2 34 H-2 Z', 'vidrio') + H.c(0, 42, 3, 'oro'), 0, 'gotero')
      + H.r(36, 104, 268, 6, 'tronco', 2) + SEIS.map((q, i) => tubo(TX(i + 1), 76, i < v.k - 0.5 && q[1] === 1 ? 1 : 0, `t${i}`) + H.t(TX(i + 1), i % 2 ? 158 : 140, q[0], `s ${i < v.k - 0.5 ? (q[1] === 1 ? 'hr' : 'hl') : 'hm'}`)).join(''),
    lee: (v, c) => `$G = \\{${c.s.map(xpEl).join(', ')}\\}$`,
    dice(v, c) { const q = SEIS[N(v.k) - 1]; return q[1] === 1 ? `La sangre de ${q[0]} se hizo grumos: entra en G.` : `La de ${q[0]} quedó lisa: no entra en G.`; },
  };
  // Los ocho tipos en fila; la lupa agranda uno y se lee su conjunto.
  M['nr-cj-lupa'] = {
    alto: 180, v: { i: 7, xs: 0, mm: 0 },
    mandos: { i: { et: 'Qué sangre miras', min: 0, max: 7, paso: 1, cara: 'h', en: v => [30 + v.i * 40, 136], de: x => (x - 30) / 40 } },
    calc: v => ({ m: FILA[N(v.i)] }),
    dib(v, K, c) {
      const x = 30 + v.i * 40;
      return H.noche(180) + H.p(`M84 100 L${K.n(x - 13)} 122 H${K.n(x + 13)} Z`, 'faro') + H.c(84, 58, 47, 'gris') + H.c(84, 58, 43, 'cielo') + cel(84, 58, 27, c.m, 'grande')
        + H.t(228, 48, conj(c.m), 'B ho') + H.t(228, 76, `tipo ${tipo(c.m)}`, 'hm')
        + FILA.map((m, i) => H.g(30 + i * 40, 136, 1, H.p('M0 -14 Q10 0 10 5 A10 10 0 0 1 -10 5 Q-10 0 0 -14 Z', 'rojo') + H.c(-4, 4, 2.4, 'velo2'), 0, `gota${i}`) + H.t(30 + i * 40, 168, tipo(m), Math.abs(v.i - i) < 0.5 ? 'ho' : 'hm')).join('');
    },
    lee: (v, c) => `$n(${conjT(c.m)}) = ${marcas(c.m).length}$`,
    dice(v, c) { const n = marcas(c.m).length; return `Tipo ${tipo(c.m)}: ${n ? `${n} ${n === 1 ? 'marca' : 'marcas'}` : 'ninguna marca, el conjunto vacío'}.`; },
  };
  // Cuántas cosas caben: sin marcas, una, muchísimas, sin fin; y U.
  M['nr-cj-cuantas'] = {
    alto: 184, v: { a: 1, b: 0, u: 0, gota: 0, inf: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const p = cl(1 - 2 * (v.gota + v.inf)), az = k => { const q = Math.sin(k * 12.9898) * 43758.5453; return q - Math.floor(q); };
      return H.noche(184) + H.f(p, H.f(v.a, cel(66, 76, 28, 0, 'cero') + H.t(66, 134, 'O−', 'hm') + H.t(66, 160, '∅', 'b ho'), 'c0') + H.f(v.b, cel(170, 76, 28, 1, 'uno') + H.t(170, 134, 'A−', 'hm') + H.t(170, 160, '{A}', 'b ho'), 'c1')
        + H.f(v.u, H.r(226, 26, 98, 142, 'velo2', 16) + H.t(244, 48, 'U', 'b hl') + [0, 1, 2].map(i => marca(i, 256, 72 + i * 32, 1.3, `u${i}`) + H.t(282, 77 + i * 32, MARCA[i], 'ho', 'start')).join(''), 'c2'), 'pocas')
        + H.f(media(v.gota), H.r(96, 14, 148, 126, 'hueco', 12) + Array.from({ length: 60 }, (_, k) => H.c(106 + (k % 10) * 14.2 + az(k) * 4 - 2, 27 + (k / 10 | 0) * 20 + az(k + 70) * 6 - 3, 6.4, k % 3 ? 'rojo' : 'rojo2')).join('') + H.t(170, 162, '1 mm³: unos 5 millones', 'ho'), 'gota')
        + H.f(media(v.inf), H.l(16, 92, 324, 92, 'lia') + [1, 2, 3, 4, 5, 6].map((k, i) => H.c(34 + i * 46, 92, 5, 'oro') + H.t(34 + i * 46, 76, k, 'ho')).join('') + H.t(312, 78, '…', 'b ho') + H.t(170, 130, 'siempre hay uno más', 'hl'), 'inf');
    },
  };
  // Una nevera con una bolsa vacía: mientras esté adentro, la nevera tiene un elemento.
  M['nr-cj-nevera'] = {
    alto: 176, v: { x: 0 },
    mandos: { x: { et: 'La bolsa', min: 0, max: 4, paso: 1, cara: 'h', en: v => [116 + v.x * 43, 140], de: x => (x - 116) / 43 } },
    calc: v => ({ fuera: v.x > 2.5 }),
    dib: (v, K, c) => H.noche(176) + H.suelo(152, 176) + H.r(60, 12, 112, 150, 'gris', 10) + H.r(70, 22, 92, 130, 'hueco', 6) + H.r(70, 60, 92, 4, 'piedra') + H.r(70, 126, 92, 4, 'piedra') + H.p('M172 18 L214 30 V156 L172 158 Z', 'papel') + H.p('M172 18 L214 30 V156 L172 158 Z', 'velo') + H.r(204, 80, 4, 24, 'gris2', 2)
      + H.t(116, 47, c.fuera ? '∅' : '{∅}', 'b ho') + bolsa(116 + v.x * 43, 96, 1, 0, 'vacia'),
    lee: (v, c) => (c.fuera ? '$\\{\\,\\} = \\varnothing$' : '$\\{\\varnothing\\}$'),
    dice: (v, c) => (c.fuera ? 'Ahora sí: adentro no hay nada.' : 'Adentro todavía hay una cosa: una bolsa.'),
  };
  // Donar: las marcas del donante D viajan al conjunto del paciente P; la que no está en P choca en el borde.
  const PM = [[-34, 12], [0, -16], [34, 12]];
  const dona = (v, d, p) => {
    const f = cl(v.f), ok = cabe(d, p);
    let s = vel(H.e(78, 72, 58, 42, 'velo2'), 'ed') + vel(H.e(250, 72, 66, 46, 'velo2'), 'ep') + H.t(78, 22, v.nd || 'donante D', 's hm') + H.t(250, 18, v.np || 'paciente P', 's hm');
    s += [0, 1, 2].filter(i => tiene(p, i)).map(i => marca(i, 250 + PM[i][0], 72 + PM[i][1], 1.25, `p${i}`) + H.t(250 + PM[i][0], 72 + PM[i][1] + 24, MARCA[i], 's')).join('') + (p ? '' : H.t(250, 78, '∅', 'b hm')) + (d ? '' : H.t(78, 78, '∅', 'b hm'));
    s += [0, 1, 2].filter(i => tiene(d, i)).map(i => { const x = 78 + PM[i][0], y = 72 + PM[i][1], X = tiene(p, i) ? 250 + PM[i][0] : 172, Y = tiene(p, i) ? y : 50 + i * 22; return marca(i, x, y, 1.25, `d${i}`) + H.t(x, y + 24, MARCA[i], 's')
      + H.f(f > 0.02 ? 1 : 0, marca(i, x + (X - x) * f, y + (Y - y) * f, 1.25, 'v') + H.f(f > 0.9 ? 1 : 0, `<circle class="hi ${tiene(p, i) ? 'lil' : 'lir'} fino" cx="${X}" cy="${Y}" r="14"/>`, 'aro'), `viaja${i}`); }).join('');
    return s + H.f(cl(f * 8 - 7), H.t(164, 140, ok ? 'D ⊆ P' : 'D ⊄ P', `b ${ok ? 'hl' : 'hr'}`), 'veredicto');
  };
  M['nr-cj-dona'] = {
    alto: 152, v: { d: '1', p: '5', f: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '', dib: v => H.noche(152) + dona(v, mas(v.d), mas(v.p)),
  };
  // Lo mismo, escogiendo la bolsa de la fila de abajo. p: el paciente.
  M['nr-cj-bolsas'] = {
    alto: 204, v: { i: 0, p: '3', f: 1 },
    mandos: { i: { et: 'Qué bolsa conectas', min: 0, max: 7, paso: 1, cara: 'h', en: v => [30 + v.i * 40, 168], de: x => (x - 30) / 40 } },
    calc: v => ({ d: FILA[N(v.i)], ok: cabe(FILA[N(v.i)], mas(v.p)) }),
    dib: (v, K, c) => H.noche(204) + dona(v, c.d, mas(v.p)) + FILA.map((m, i) => bolsa(30 + i * 40, 170, 0.72, 1, `b${i}`) + H.t(30 + i * 40, 200, tipo(m), `s ${Math.abs(v.i - i) < 0.5 ? 'ho' : 'hm'}`)).join(''),
    lee: (v, c) => `$${conjT(c.d)} ${c.ok ? '\\subseteq' : '\\not\\subset'} ${conjT(mas(v.p))}$`,
    dice: (v, c) => (c.ok ? `${tipo(c.d)}: ninguna marca se sale. Se puede.` : `${tipo(c.d)}: ${marcas(c.d & ~mas(v.p)).join(' y ')} no ${marcas(c.d & ~mas(v.p)).length === 1 ? 'está' : 'están'} en P. No se puede.`),
  };
  // Dos personas y dos flechas: de ida y de vuelta. ta: se ve la tabla de tipos, donde se escoge la segunda.
  M['nr-cj-ida'] = {
    alto: 196, v: { d: '6', m: 0, i: 1, w: 1, ta: 1, e: '', n1: 'B+', n2: '' },
    mandos: { m: { et: 'La otra persona', min: 0, max: 7, paso: 1, cara: 'xy', en: v => { const f = cl(v.m - 3); return [106 + (v.m - 4 * f) * 58, 142 + f * 36]; }, de: (x, y) => Math.max(0, Math.min(3, N((x - 106) / 58))) + (y > 160 ? 4 : 0) } },
    calc: v => ({ d: mas(v.d), e: v.e !== '' ? mas(v.e) : N(v.m) }),
    dib(v, K, c) {
      const y = 50 + 30 * (1 - v.ta), fl = (a, b, yy, ok, nom, f) => H.f(f, H.l(a, yy, b, yy, ok ? 'lil' : 'lir') + H.p(`M${b} ${yy} l${b > a ? -10 : 10} -6 v12 Z`, ok ? 'lima' : 'rojo') + H.t(170, yy + (b > a ? -9 : 20), ok ? 'cabe' : 'no cabe', `s ${ok ? 'hl' : 'hr'}`), nom);
      let s = H.noche(196) + cel(66, y, 27, c.d, 'uno') + cel(274, y, 27, c.e, 'dos') + H.t(66, y + 46, `${v.ta ? '' : 'D = '}${conj(c.d)}`, 'ho') + H.t(274, y + 46, `${v.ta ? '' : 'E = '}${conj(c.e)}`, 'ho') + H.t(66, y - 37, v.n1, 's hm') + H.t(274, y - 37, v.n2 || tipo(c.e), 's hm')
        + fl(112, 228, y - 12, cabe(c.d, c.e), 'ida', v.i) + fl(228, 112, y + 12, cabe(c.e, c.d), 'vuelta', v.w);
      return s + H.f(v.ta, ['O', 'A', 'B', 'AB'].map((t, g) => H.t(106 + g * 58, 124, t, 's hm')).join('') + [0, 1].map(r => H.t(58, 147 + r * 36, r ? 'con Rh' : 'sin Rh', 's hm') + [0, 1, 2, 3].map(g => H.r(84 + g * 58, 128 + r * 36, 44, 28, 'hueco', 8)).join('')).join(''), 'tabla');
    },
    lee: (v, c) => (c.d === c.e ? `$${conjT(c.d)} = ${conjT(c.e)}$` : `$${conjT(c.d)} \\ne ${conjT(c.e)}$`),
    dice: (v, c) => (c.d === c.e ? 'Cabe de ida y cabe de vuelta: son iguales.' : cabe(c.d, c.e) ? 'Cabe de ida, pero de vuelta algo se sale.' : cabe(c.e, c.d) ? 'De vuelta sí; de ida, algo se sale.' : 'No cabe ni de ida ni de vuelta.'),
  };
  // ¿Marca suelta o sangre completa? Tres renglones contra el conjunto P.
  M['nr-cj-llaves'] = {
    alto: 184, v: { k: 0, s: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const y = i => 36 + i * 56, ren = (i, dib, t, sig, c) => H.f(cl(v.k - i), dib + H.t(98, y(i) + 6, t, 'ho') + H.f(cl(v.s - i), H.t(158, y(i) + 8, sig, `B ${c}`) + H.t(190, y(i) + 6, 'P', 'b'), `sig${i}`), `ren${i}`);
      return H.noche(184) + H.t(268, 32, 'P = {A, Rh}', 'ho') + cel(268, 100, 38, 5, 'pac') + ren(0, marca(0, 40, y(0) + 2, 1.7, 'suelta'), 'A', '∈', 'hl') + ren(1, cel(40, y(1), 18, 1, 'caja'), '{A}', '⊆', 'hl') + ren(2, cel(40, y(2), 18, 6, 'otra'), '{B, Rh}', '⊄', 'hr');
    },
  };
  // Tres renglones contra P = {Rh}: cada perilla escoge el símbolo de su casilla. 0 es la casilla vacía.
  const SIMB = ['', '∈', '⊆', '⊄'], SIMT = ['\\square', '\\in', '\\subseteq', '\\not\\subset'], SX = k => 180 + k * 42, SY = i => 58 + i * 52;
  const pone = i => ({ et: `El símbolo del renglón ${i + 1}`, min: 0, max: 3, paso: 1, cara: 'h', en: v => [SX(v['abc'[i]]), SY(i)], de: x => (x - 180) / 42 });
  M['nr-cj-simbolo'] = {
    alto: 188, v: { a: 0, b: 0, c: 0 }, mandos: { a: pone(0), b: pone(1), c: pone(2) },
    calc: v => ({ bien: [N(v.a) === 1, N(v.b) === 2, N(v.c) === 3].filter(Boolean).length }),
    dib: v => H.noche(188) + [1, 2, 3].map(k => H.t(SX(k), 27, SIMB[k], 'B')).join('') + ['Rh', '{Rh}', '{A, Rh}'].map((t, i) => (i ? cel(28, SY(i), 17, [0, 4, 5][i], `r${i}`) : marca(2, 28, SY(0), 1.7, 'r0')) + H.t(80, SY(i) + 5, t, 'ho') + H.r(110, SY(i) - 15, 30, 30, 'hueco', 7) + H.t(125, SY(i) + 8, SIMB[N(v['abc'[i]])], 'B hl') + H.t(154, SY(i) + 6, 'P', 'b') + H.l(SX(0), SY(i), SX(3), SY(i), 'li pun')).join(''),
    lee: v => `$${['\\text{Rh}', '\\{\\text{Rh}\\}', '\\{A, \\text{Rh}\\}'].map((t, i) => `${t} ${SIMT[N(v['abc'[i]])]} P`).join(' \\quad ')}$`,
    dice: (v, c) => (c.bien === 3 ? 'Los tres quedaron en su sitio.' : 'Primero busca las llaves a la izquierda. Después mira si algo se sale de P.'),
  };
  // El árbol: cada marca va o no va. k: cuántas marcas se han decidido.
  M['nr-cj-arbol'] = {
    alto: 192, v: { k: 0, n: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const X = (L, i) => 44 + (i + 0.5) * 288 / 2 ** L, Y = L => 18 + L * 44, m = (L, i) => [0, 1, 2].reduce((s, j) => s + (j < L && (i >> (L - 1 - j)) & 1 ? 1 << j : 0), 0);
      let s = H.noche(192), a = '', b = '';
      for (let L = 0; L <= 3; L++) for (let i = 0; i < 2 ** L; i++) {
        const f = L ? cl(v.k - L + 1) : 1;
        if (L) a += H.f(f, H.l(X(L - 1, i >> 1), Y(L - 1), X(L, i), Y(L), i & 1 ? ['lio', 'lia', 'lil'][L - 1] + ' fino' : 'li pun'), `r${L}-${i}`);
        b += H.f(f, cel(X(L, i), Y(L), L === 3 ? 10 : 12, m(L, i), 'c'), `n${L}-${i}`);
      }
      s += a + b + [0, 1, 2].map(j => H.f(cl(v.k - j), marca(j, 14, Y(j) + 22, 0.9, 'q') + H.t(24, Y(j) + 27, '?', 'ho', 'start'), `p${j}`)).join('');
      return s + H.f(v.n, Array.from({ length: 8 }, (_, i) => H.t(X(3, i), 180, tipo(m(3, i)), 's hl')).join(''), 'tipos');
    },
  };
  // Cada marca nueva duplica la fila. n: cuántas marcas.
  const DY = n => 22 + n * 30;
  M['nr-cj-dobles'] = {
    alto: 188, v: { n: 0 },
    mandos: { n: { et: 'Cuántas marcas', min: 0, max: 5, paso: 1, cara: 'v', inv: [1], en: v => [318, DY(v.n)], de: (x, y) => (y - 22) / 30 } },
    calc: v => ({ t: 2 ** N(v.n) }),
    dib(v) {
      let s = H.noche(188) + H.l(318, DY(0), 318, DY(5), 'li pun');
      for (let j = 0; j <= 5; j++) { const c = 2 ** j, w = Math.min(28, 226 / c); s += H.f(cl(v.n - j + 1), H.t(10, DY(j) + 4, ['ninguna', '+ A', '+ B', '+ Rh', '+ K', '+ otra'][j], 's hm', 'start') + Array.from({ length: c }, (_, i) => H.c(181 + (i - (c - 1) / 2) * w, DY(j), Math.min(9, w * 0.42), i < c / 2 ? 'rojo' : ['rojo', 'oro', 'azul', 'lima', 'vidrio', 'papel'][j])).join(''), `f${j}`); }
      return s;
    },
    lee: (v, c) => `$2^{${N(v.n)}} = ${c.t}$`,
    dice: (v, c) => (N(v.n) ? `Con ${N(v.n)} ${N(v.n) === 1 ? 'marca' : 'marcas'}, ${c.t} tipos: el doble que antes.` : 'Sin marcas hay un solo tipo. Baja para agregar una.'),
  };
  // Los dos grupos de colegas como círculos; el de la marca B se acerca. ab: la persona con las dos marcas.
  const CX = k => 266 - k * 17;
  const cara = (x, y, i, nom, t) => H.g(x, y, 1, H.p('M-13 22 Q-12 8 0 8 Q12 8 13 22 Z', `tela${i % 3 + 1}`) + H.c(0, 0, 9, `piel${i % 2 + 1}`) + H.p('M-9 -1 Q-10 -13 0 -13 Q10 -13 9 -1 Q5 -7 0 -7 Q-6 -7 -9 -1 Z', 'pelo'), 0, nom) + H.t(x, y + 35, t, 's');
  M['nr-cj-circulos'] = {
    alto: 184, v: { k: 0, a: 1, b: 1, ab: 0, j: 0 },
    mandos: { k: { et: 'El círculo de B', min: 0, max: 5, paso: 1, cara: 'h', en: v => [CX(v.k), 162], de: x => (266 - x) / 17 } },
    calc: v => ({ toca: v.k > 4.5 }),
    dib(v, K, c) {
      const X = CX(v.k), aro = (x, cls, nom) => `<circle class="hi ${cls}" data-xk="${nom}" cx="${K.n(x)}" cy="92" r="70"/>`;
      return H.noche(184) + H.f(v.a, vel(H.c(76, 92, 70, 'velo2'), 'fa') + aro(76, 'lio', 'ca') + H.t(34, 18, 'marca A', 's ho') + cara(66, 54, 0, 'st', 'Sturli') + cara(66, 110, 1, 'er', 'Erdheim'), 'ga')
        + H.f(v.b, H.g(X, 92, 1, H.c(0, 0, 70, 'velo2'), 0, 'fb') + aro(X, 'lia', 'cb') + H.t(Math.min(X + 44, 310), 18, 'marca B', 's ha') + cara(X + 12, 44, 2, 'pl', 'Pletschnig') + cara(X + 12, 98, 3, 'za', 'Zaritsch'), 'gb')
        + H.f(v.ab, cara(127, 82, 4, 'los2', 'A y B'), 'ab') + H.f(v.j, H.t(171, 96, '∅', 'B hl'), 'nadie');
    },
    lee: (v, c) => (c.toca ? '$A \\cap B \\neq \\varnothing$' : '$A \\cap B = \\varnothing$'),
    dice: (v, c) => (c.toca ? 'Esa persona ya está en los dos círculos.' : 'La persona con A y B solo está en el círculo de A.'),
  };
  // Los ocho tipos como subconjuntos de {A, B, Rh}. Se encienden los que caben en el paciente p.
  const RED = [[170, 166], [88, 118], [170, 118], [88, 68], [252, 118], [170, 68], [252, 68], [170, 22]];
  M['nr-cj-red'] = {
    alto: 192, v: { p: 0 },
    mandos: { p: { et: 'El paciente', min: 0, max: 7, paso: 1, cara: 'xy', en: v => { const a = RED[Math.floor(v.p)], b = RED[Math.ceil(v.p)], f = v.p - Math.floor(v.p); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }, de: (x, y) => RED.map(([a, b], i) => [Math.hypot(a - x, b - y), i]).sort((q, w) => q[0] - w[0])[0][1] } },
    calc: v => ({ l: [0, 1, 2, 3, 4, 5, 6, 7].filter(m => cabe(m, N(v.p))) }),
    dib(v, K, c) {
      let s = H.noche(192);
      for (let a = 0; a < 8; a++) for (let i = 0; i < 3; i++) if (!tiene(a, i)) { const b = a | 1 << i; s += H.l(...RED[a], ...RED[b], c.l.includes(b) ? 'lil fino' : 'li pun'); }
      return s + RED.map(([x, y], m) => H.g(x, y, 1, H.f(c.l.includes(m) ? 1 : 0.28, cel(0, 0, 14, m, 'c'), 'q'), 0, `t${m}`) + H.t(x + (x < 100 ? -24 : 24), y + 5, tipo(m), c.l.includes(m) ? 'hl' : 'hm', x < 100 ? 'end' : 'start')).join('');
    },
    lee: (v, c) => `$P = ${conjT(N(v.p))}$`,
    dice: (v, c) => `Paciente ${tipo(N(v.p))}: ${c.l.length === 1 ? 'le sirve un solo tipo' : `le sirven ${c.l.length} tipos`}.`,
  };
  // Contornos sencillos en grados (longitud, latitud): Colombia, Antioquia y Chocó.
  const CO = [[-77.4, 8.6], [-76.8, 8], [-75.6, 9.5], [-75.5, 10.6], [-74.8, 11.1], [-73.3, 11.3], [-72.2, 11.9], [-71.4, 12.4], [-71.1, 12], [-71.9, 11.5], [-72.6, 10.9], [-73, 9.8], [-72.7, 9.1], [-72.4, 7.4], [-71.9, 7], [-70.2, 7], [-69.4, 6.1], [-67.5, 6.2], [-67.8, 4.5], [-67.3, 3.3], [-67.9, 2.8], [-66.9, 1.2], [-69.8, 1.7], [-69.8, 1.1], [-69.2, 0.9], [-70, 0.5], [-69.4, -1.4], [-69.9, -4.2], [-70.7, -3.8], [-70.1, -2.7], [-71.5, -2.3], [-73.1, -2.4], [-74, -1], [-75.4, -0.1], [-77.5, 0.4], [-78.8, 1.4], [-78.5, 2.6], [-77.5, 3], [-77.1, 3.9], [-77.5, 4.2], [-77.3, 5.5], [-77.5, 6.4], [-77.9, 7.2]];
  const ANT = [[-76.9, 8.1], [-76.5, 8.7], [-76.2, 8], [-75.2, 8.2], [-74.8, 8.1], [-74.6, 7.3], [-74, 7], [-74.5, 6.3], [-74.7, 5.8], [-75.8, 5.6], [-76.1, 6.4], [-76.8, 6.8]], CHO = [[-77.4, 8.6], [-76.9, 8.1], [-76.8, 6.8], [-76.1, 6.3], [-76.1, 5.1], [-76.6, 4.2], [-77.5, 4.2], [-77.3, 5.5], [-77.5, 6.4], [-77.9, 7.2]];
  const mapaCo = (l, x, y, q, lon, lat, sur = -5) => l.map(([c, P], i) => H.g(0, 0, 1, H.p('M' + P.map(([a, b]) => `${N(x + (a - lon) * q)} ${N(y + (lat - Math.max(sur, b)) * q)}`).join(' L') + ' Z', c), 0, `mapa${i}`)).join('');
  M['nr-cj-v0b'] = hisVueltas([
    () => H.e(170, 94, 158, 78, 'monte') + H.e(182, 104, 118, 60, 'agua2') + H.e(200, 112, 76, 44, 'piedra2') + H.t(84, 40, 'animales') + H.t(110, 80, 'mamíferos', '') + H.t(236, 146, 'felinos', 's')
      + H.g(200, 106, 1, H.c(-15, -16, 7, 'barro2') + H.c(15, -16, 7, 'barro2') + H.c(0, 0, 22, 'oro') + H.e(0, 9, 10, 7, 'papel') + H.c(-8, -3, 2.6, 'negro') + H.c(8, -3, 2.6, 'negro') + H.p('M-3 5 H3 L0 9 Z', 'negro') + [[-15, 4], [15, 4], [-9, -14], [9, -14], [0, -13], [-17, -6], [17, -6]].map(q => H.c(...q, 2.2, 'barro2')).join(''), 0, 'jaguar'),
    () => [[1, 3, 5, 6], [1, 3, 6], [1, 3], [1]].map((l, i) => H.r(22 + i * 77, 28, 64, 96, 'papel', 8) + [1, 2, 3, 4, 5, 6].map(p => H.c(42 + i * 77 + (p > 3 ? 24 : 0), 50 + ((p - 1) % 3) * 26, l.includes(p) ? 8 : 3, l.includes(p) ? 'agua' : 'gris')).join('') + H.t(54 + i * 77, 148, 'zuka'[i], 'b ho')).join(''),
    () => H.r(20, 126, 300, 8, 'barro2', 3) + H.e(100, 118, 62, 12, 'papel') + H.p('M58 114 Q100 62 142 114 Z', 'oro') + H.c(84, 100, 4, 'rojo') + H.c(108, 92, 4, 'verde') + H.c(118, 106, 4, 'rojo') + H.t(100, 52, 'el plato', 'hl') + H.e(250, 118, 40, 9, 'gris') + [[-14, 0], [12, 3], [0, -12]].map(([x, y], i) => H.g(250 + x, 104 + y, 1, H.c(-6, 0, 7, 'barro') + H.c(6, 0, 7, 'barro') + H.r(-6, -5, 12, 10, 'barro'), i * 40 - 30, `mani${i}`)).join('') + H.t(250, 52, 'lo que hace daño', 'hr') + H.t(170, 164, 'ni un solo elemento en común', 's hm'),
    () => H.r(0, 0, 340, 180, 'agua2', 14) + mapaCo([['hoja2', CO], ['oro', ANT]], 150, 6, 9.8, -79, 12.6) + H.t(66, 60, 'Antioquia', 'ho') + H.l(100, 58, 186, 58, 'lio fino') + H.c(183, 68, 4, 'rojo') + H.t(66, 98, 'Medellín', 'hr') + H.l(98, 93, 180, 70, 'lir fino') + H.t(212, 104, 'Colombia', 's'),
  ]);

  xpNarra('alg-0b', {
    historia: simMira('nr-cj-viena', 'Una bolsa de sangre salva a una persona y **mata** a otra. Nadie sabe por qué.', {}, [
      ['Viena, 1900. Pasar sangre de una persona a otra es una lotería: a veces salva.', { sal: 1 }],
      ['Y a veces mata en unas horas. Las dos sangres se ven iguales: rojas.', { mal: 1 }],
      ['Karl Landsteiner toma sangre suya y de cinco colegas, y las mezcla todas con todas.', { cama: 0, tub: 1 }],
      ['Unas mezclas quedan lisas. Otras se vuelven grumos.', { gru: 1 }],
      ['¿Qué lleva una sangre que la otra rechaza?', { q: 1 }],
    ], 'La respuesta: cada sangre lleva un **conjunto** de marcas.'),
    recuerda: xpLazo('alg-0a', simHaz('nr-cj-gotero', 'Repite el experimento con el líquido de la sangre de Pletschnig. Lleva el gotero hasta el final: sale un **conjunto** G.',
      { hasta: (c, v) => v.k === 6, sol: { k: 6 }, predice: { q: '¿Qué regla define bien a G?', ops: ['Es rara', 'Hace grumos', 'Es buena'], bien: 1, porque: 'Los grumos se ven: dos personas harían la misma lista, {Sturli, Erdheim}.' } }, 'Con una regla clara, G queda **bien definido**: Sturli y Erdheim.')),
    ideas: [
      ['Vacío, unitario, infinito', ['cj-cuantos'],
        simMira('nr-cj-cuantas', 'Los glóbulos rojos llevan marcas: **A**, **B** y otra, **Rh**, hallada en 1940. Algunos no llevan ninguna.', {}, [
          ['La sangre O negativo no tiene marcas. Es el conjunto vacío: se escribe ∅ o { }.', {}, '$n(\\varnothing) = 0$'],
          ['La A negativo tiene una sola. Con un elemento, el conjunto es unitario.', { b: 1 }, '$n(\\{A\\}) = 1$'],
          ['Todas las marcas de las que se habla forman el universal, U.', { u: 1 }, '$U = \\{A, B, \\text{Rh}\\}$'],
          ['En una gotica hay millones de glóbulos. Son muchísimos, pero se acaban: finito.', { gota: 1 }],
          ['Los números para contarlos no se acaban nunca: infinito.', { gota: 0, inf: 1 }, '$\\{1, 2, 3, \\ldots\\}$'],
        ], '**Vacío** ∅: nada. **Unitario**: uno. **Universal** U: todo de lo que se habla.'),
        xpLazo('alg-0a', simHaz('nr-cj-lupa', 'El **cardinal** cuenta elementos. Pasa la lupa y busca una sangre **O** que sea un conjunto **unitario**.',
          { v: { i: 7 }, hasta: (c, v) => v.i === 1, sol: { i: 1 }, predice: { q: '¿Cuál será?', ops: ['O negativo', 'O positivo', 'No existe'], bien: 1, porque: 'La O no lleva A ni B, pero «positivo» quiere decir que lleva Rh: {Rh}.' } }, 'O−, sin marcas, es ∅. O+ es {Rh}: **un** elemento.')),
        simHaz('nr-cj-nevera', 'En la nevera del hospital solo queda una **bolsa vacía**. Arrástrala hasta que la nevera sí sea el conjunto vacío.',
          { hasta: c => c.fuera, sol: { x: 4 }, predice: { q: 'Al empezar, ¿cuántos elementos tiene la nevera?', ops: ['0', '1', '2'], bien: 1, porque: 'Una bolsa vacía es una cosa: {∅} tiene un elemento. Al sacarla queda ∅.' } }, '$\\{\\varnothing\\}$ no es $\\varnothing$: tiene **un** elemento, una caja vacía.')],
      ['Caber adentro', ['cj-camisetas', 'cj-cabe-en'],
        simMira('nr-cj-dona', 'El cuerpo ataca toda marca que no conoce. Donar es una pregunta: ¿las marcas de D **caben** en P?', {}, [
          ['El donante tiene A. El paciente también la tiene: nada se sale y la sangre pasa.', { f: 1 }, '$\\{A\\} \\subseteq \\{A, \\text{Rh}\\}$'],
          ['Se lee «D es subconjunto de P»: todo elemento de D está en P.', {}, '$D \\subseteq P$'],
          ['Ahora dona un AB. La B no está en P: una sola marca afuera lo arruina.', { d: '3', f: 0.99 }, '$\\{A, B\\} \\not\\subset P$'],
          ['¿Y O negativo? No tiene nada que se pueda salir. El vacío cabe en todos.', { d: '0', f: 1 }, '$\\varnothing \\subseteq P$'],
          ['Con su misma sangre tampoco sobra nada: todo conjunto cabe en sí mismo.', { d: '5', f: 0.99 }, '$P \\subseteq P$'],
        ], '$D \\subseteq P$: todo lo de D está en P. Siempre caben $\\varnothing$ y el mismo P.'),
        simHaz('nr-cj-bolsas', 'El paciente es **AB negativo**: $P = \\{A, B\\}$. Conéctale la bolsa que quepa y traiga **más marcas**.',
          { hasta: (c, v) => v.i === 6, sol: { i: 6 }, predice: { q: '¿Cuál será?', ops: ['AB+', 'AB−', 'A+'], bien: 1, porque: 'A+ y AB+ traen Rh, que no está en P. La AB− es P mismo, y cabe.' } }, 'El subconjunto más grande de P es **P mismo**.')],
      ['Iguales, de ida y vuelta', ['cj-gemelo'],
        simMira('nr-cj-ida', 'Que D quepa en E no dice nada de la **vuelta**. Hay que mirar las dos flechas.', { d: '1', e: '5', i: 0, w: 0, ta: 0, n1: 'A negativo', n2: 'A positivo' }, [
          ['De A negativo a A positivo: la marca A está en los dos. Cabe.', { i: 1 }, '$D \\subseteq E$'],
          ['De vuelta no: la marca Rh se sale.', { w: 1 }, '$E \\not\\subset D$'],
          ['D cabe en E pero no es igual a E: es un subconjunto propio.', {}, '$D \\subsetneq E$'],
          ['La sangre de Sturli y la de Erdheim: ni de ida ni de vuelta hay grumos.', { e: '1', n1: 'Sturli', n2: 'Erdheim' }, '$D \\subseteq E \\ \\text{ y } \\ E \\subseteq D$'],
          ['Cuando caben en los dos sentidos, tienen los mismos elementos: son iguales.', { i: 0.99 }, '$D = E$'],
        ], '**Iguales**: caben de ida y de vuelta. **Propio**, $\\subsetneq$: cabe, pero no es igual.'),
        xpLazo('alg-0a', simHaz('nr-cj-ida', 'A una mujer **B positivo** le buscan una pareja de sangre que sirva **de ida y de vuelta**. Muévete por la tabla.',
          { v: { m: 1 }, hasta: c => c.e === c.d, sol: { m: 6 }, predice: { q: '¿Cuántos de los ocho tipos sirven?', ops: ['Uno', 'Dos', 'Cuatro'], bien: 0, porque: 'Solo B+, con sus mismas marcas. Un conjunto es sus elementos, nada más.' } }, '$D = E$ cuando no falta **ni** sobra ningún elemento.'))],
      ['¿Elemento o conjunto?', ['cj-simbolos'],
        simMira('nr-cj-llaves', 'Una **marca** suelta no es lo mismo que una **sangre** que solo tiene esa marca.', {}, [
          ['Esta es la marca A, sola. Es un elemento.', { k: 1 }],
          ['Un elemento pertenece o no pertenece.', { s: 1 }, '$A \\in P$'],
          ['Esto es un glóbulo que solo lleva A. Tiene llaves: es un conjunto.', { k: 2 }, '$\\{A\\}$'],
          ['Un conjunto cabe o no cabe.', { s: 2 }, '$\\{A\\} \\subseteq P$'],
          ['Este lleva B, que no está en P. Se tacha: no es subconjunto.', { k: 3, s: 3 }, '$\\{B, \\text{Rh}\\} \\not\\subset P$'],
        ], 'Elemento: $\\in$. Conjunto, con **llaves**: $\\subseteq$.'),
        simHaz('nr-cj-simbolo', 'El paciente es **O positivo**: $P = \\{\\text{Rh}\\}$. Corre cada perilla hasta el símbolo de su renglón.',
          { hasta: c => c.bien === 3, sol: { a: 1, b: 2, c: 3 }, predice: { q: '¿Qué va entre {Rh} y P?', ops: ['∈', '⊆', '⊄'], bien: 1, porque: 'Tiene llaves: es un conjunto. Y todo lo suyo está en P.' } }, 'Rh es una marca; {Rh}, una sangre entera. Por eso cambia el símbolo.')],
      ['Todos los subconjuntos', ['cj-arma-partes'],
        simMira('nr-cj-arbol', '¿Por qué hay justo **ocho** tipos de sangre? Se arma cada uno con preguntas de sí o no.', {}, [
          ['Se empieza sin nada: el vacío.', {}, '$\\varnothing$'],
          ['¿Lleva A? No o sí: dos caminos.', { k: 1 }, '$2$'],
          ['¿Lleva B? Cada camino se parte otra vez en dos.', { k: 2 }, '$2 \\cdot 2 = 4$'],
          ['¿Lleva Rh? Otra vez el doble.', { k: 3 }, '$2 \\cdot 2 \\cdot 2 = 2^3 = 8$'],
          ['Son todos los subconjuntos de U. Juntos forman el conjunto de partes.', { n: 1 }],
        ], 'Con n elementos hay $2^n$ subconjuntos. Juntos: el **conjunto de partes**.'),
        simHaz('nr-cj-dobles', 'En 1946 se halló otra marca, la **K**, del sistema Kell. Baja hasta contar los tipos con **cuatro** marcas.',
          { hasta: (c, v) => v.n === 4, sol: { n: 4 }, predice: { q: '¿Cuántos tipos habrá?', ops: ['9', '12', '16'], bien: 2, porque: 'Cada uno de los 8 se parte en dos, con K y sin K: 8 · 2 = 2⁴ = 16.' } }, 'Un elemento más no suma uno: **duplica**.')],
      ['Disjuntos', ['cj-traslapa'],
        simMira('nr-cj-circulos', 'Landsteiner separó a sus colegas en **grupos**. Míralos como círculos.', { a: 1, b: 0 }, [
          ['Sturli y Erdheim tienen la marca A.', {}, '$A = \\{\\text{Sturli}, \\text{Erdheim}\\}$'],
          ['Pletschnig y Zaritsch, la marca B.', { b: 1 }, '$B = \\{\\text{Pletschnig}, \\text{Zaritsch}\\}$'],
          ['¿Quién está en los dos? Nadie. Lo común es el vacío.', { j: 1 }, '$A \\cap B = \\varnothing$'],
          ['Se llaman disjuntos, y sus círculos se dibujan sin tocarse.', { j: 0 }],
        ], '**Disjuntos**: lo común, $A \\cap B$, es $\\varnothing$.'),
        simHaz('nr-cj-circulos', 'En 1902 aparecen personas con las **dos** marcas. Corre el círculo de B hasta que esta quede donde debe.',
          { v: { ab: 1 }, hasta: (c, v) => v.k === 5, sol: { k: 5 }, predice: { q: 'Los conjuntos A y B, ¿siguen disjuntos?', ops: ['Sí', 'No, se cruzan', 'No, son iguales'], bien: 1, porque: 'Basta un elemento en los dos para que se crucen. Iguales no: comparten solo una parte.' } }, 'Un solo elemento en común y dejan de ser disjuntos. Así nació el grupo **AB**.')],
    ],
    aparece: simMira('nr-cj-v0b', 'Caber adentro, o no compartir nada, pasa en todas partes.', {}, [
      ['Todo felino es mamífero y todo mamífero es animal. El jaguar está en los tres.', {}, '$F \\subseteq M \\subseteq \\text{animales}$'],
      ['En braille, cada letra es un subconjunto de seis puntos: sobresalen o no. Aquí dice «zuka».', { s: 1 }, '$2^6 = 64$'],
      ['Con una alergia, lo que comes y lo que te hace daño tienen que ser disjuntos.', { s: 2 }],
      ['Quien nace en Medellín nace en Antioquia. Al revés, no siempre.', { s: 3 }],
    ], 'Clasificar es meter unos conjuntos **dentro** de otros.'),
    error: simHaz('nr-cj-bolsas', 'Error común: voltear el $\\subseteq$. «O negativo le dona a todos, entonces **recibe** de todos». El paciente es O−: busca lo que le sirve.',
      { v: { i: 5, p: '0' }, hasta: (c, v) => v.i === 0, sol: { i: 0 }, predice: { q: '¿De cuántos tipos puede recibir?', ops: ['Ocho', 'Cuatro', 'Uno'], bien: 2, porque: 'En el vacío solo cabe el vacío: cualquier otra bolsa trae una marca de más.' } }, 'Que ∅ quepa en P no significa que P quepa en ∅.'),
    errorJuegos: [],
    problema: [
      xpLazo('alg-0a', xpHaz('conjunto', 'Urgencias: llega un paciente **B positivo**. Arma por extensión el conjunto S de las bolsas de la nevera que le **sirven**.',
        { nombre: 'S', items: ['A−', 'O−', 'AB+', 'B−', 'O+', 'A+'], meta: ['O−', 'B−', 'O+'], cardinal: true, pista: 'El paciente es {B, Rh}. Una bolsa con la marca A no cabe.' }, 'Sirven los subconjuntos de {B, Rh}: aquí, tres bolsas.')),
      simHaz('nr-cj-red', 'Los ocho tipos, unidos por sus marcas. Mueve al paciente hasta uno que pueda recibir de **exactamente cuatro**.',
        { hasta: c => c.l.length === 4, sol: { p: 3 }, predice: { q: '¿Cuántas marcas tendrá?', ops: ['Una', 'Dos', 'Cuatro'], bien: 1, porque: 'Con 2 marcas hay 2² = 4 subconjuntos. Tres son propios; el cuarto es él mismo.' } }, 'Recibe de sus subconjuntos: con n marcas, de $2^n$ tipos.')],
    final: simMira('nr-cj-viena', 'Ya puedes contestar qué pasaba en **Viena**.', { cama: 0, tub: 1, gru: 1 }, [
      ['La sangre pasa cuando toda marca del donante está en el paciente.', { reg: 1 }, '$D \\subseteq P$'],
      ['O negativo, sin marcas, le sirve a cualquiera. El conjunto vacío salva vidas.', { reg: 0, uni: 1 }, '$\\varnothing \\subseteq P$'],
      ['En 1930, Landsteiner recibió el Premio Nobel.', { nob: 1 }],
      ['En Colombia, unas 60 de cada 100 donaciones son O positivo: un conjunto unitario.', { uni: 0, co: 1 }, '$\\{\\text{Rh}\\}$'],
      ['Hay más marcas que estas tres. Por eso el hospital siempre hace otra prueba antes.', { co: 0, mk: 1 }],
    ], 'Donar glóbulos rojos es preguntar si un conjunto **cabe** en otro.'),
    cierre: 'Un conjunto cabe en otro si ninguno de sus elementos se sale.',
  });

  // ============================================================================================== alg-0c · tres linternas
  // Londres, 1861. Cada linterna alumbra un conjunto de puntos: R (roja), V (verde) y A (azul). Un color se guarda como máscara 1, 2, 4.
  const LUZ = [['negro', 'negro'], ['rojo', 'rojo'], ['verde', 'verde'], ['amarillo', 'oro'], ['azul', 'azul'], ['magenta', 'rojo'], ['cian', 'vidrio'], ['blanco', 'blanco']];
  // El magenta no tiene clase propia: es el rojo con el tono girado.
  const tinte = (m, s) => (m === 5 ? `<g data-xk="mg" style="filter:hue-rotate(-62deg)">${s}</g>` : s), luz = (m, dib) => tinte(m, dib(LUZ[m][1]));
  const aro = (x, y, q, cls, nom = 'aro') => `<circle class="hi ${cls}" data-xk="${nom}" cx="${K0(x)}" cy="${K0(y)}" r="${K0(q)}"/>`, K0 = x => Math.round(x * 100) / 100;
  // Lente donde se cruzan dos círculos iguales, y el centro de tres.
  const corta = ([ax, ay], [bx, by], R) => { const d = Math.hypot(bx - ax, by - ay), h = Math.sqrt(R * R - d * d / 4), mx = (ax + bx) / 2, my = (ay + by) / 2, ux = (by - ay) / d, uy = (ax - bx) / d; return [[mx + ux * h, my + uy * h], [mx - ux * h, my - uy * h]]; };
  const lente = (a, b, R) => { const [p, q] = corta(a, b, R).map(z => z.map(K0)); return `M${p} A${R} ${R} 0 0 1 ${q} A${R} ${R} 0 0 1 ${p} Z`; };
  const centro3 = (a, b, c, R) => { const den = (z, o) => Math.hypot(z[0] - o[0], z[1] - o[1]) < R, P = [[a, b, c], [b, c, a], [c, a, b]].map(([x, y, o]) => corta(x, y, R).find(z => den(z, o))), g = [0, 1].map(i => (P[0][i] + P[1][i] + P[2][i]) / 3);
    const o = P.sort((u, w) => Math.atan2(u[1] - g[1], u[0] - g[0]) - Math.atan2(w[1] - g[1], w[0] - g[0])).map(z => z.map(K0)); return `M${o[0]} A${R} ${R} 0 0 1 ${o[1]} A${R} ${R} 0 0 1 ${o[2]} A${R} ${R} 0 0 1 ${o[0]} Z`; };

  // La cinta escocesa: un moño con rayas. c: de 0 (gris) a 1 (en color).
  const lazoCinta = (x, y, s, c, nom) => {
    const A = 'M0 0 Q-14 -40 -58 -34 Q-80 0 -58 34 Q-14 40 0 0 Z', B = 'M0 0 Q14 -40 58 -34 Q80 0 58 34 Q14 40 0 0 Z', T = 'M-6 6 L-34 62 L-14 56 L-6 70 L6 10 Z M6 6 L34 62 L14 56 L6 70 L-6 10 Z';
    const ray = (cl) => H.p('M-10 -16 Q-40 -26 -66 -14 M10 -16 Q40 -26 66 -14', cl[0]) + H.p('M-8 0 H-68 M8 0 H68', cl[1]) + H.p('M-10 16 Q-40 26 -66 14 M10 16 Q40 26 66 14', cl[0]) + H.p('M-44 -34 Q-54 0 -44 34 M44 -34 Q54 0 44 34', cl[2]) + H.p('M-24 -26 Q-32 0 -24 26 M24 -26 Q32 0 24 26', cl[1]);
    const capa = (f, r) => H.p(T, f[0]) + H.p(A, f[0]) + H.p(B, f[0]) + ray(r) + H.r(-9, -12, 18, 24, f[1], 5);
    return H.g(x, y, s, capa(['gris', 'gris2'], ['lig', 'li', 'lib fino']) + H.f(c, capa(['rojo2', 'rojo'], ['liv', 'lio', 'lia']), 'color'), 0, nom);
  };
  const linterna = (x, y, i, nom) => H.g(x, y, 1, H.r(-20, -8, 40, 30, 'gris2', 5) + H.r(-20, -8, 40, 8, 'velo2', 5) + H.r(-9, -17, 18, 10, 'gris', 2) + H.r(-9, -20, 18, 5, ['rojo', 'verde', 'azul'][i], 2) + H.r(-16, 22, 5, 7, 'gris') + H.r(11, 22, 5, 7, 'gris'), 0, nom);
  M['nr-cj-londres'] = {
    alto: 190, v: { ret: 1, mano: 0, pl: 0, fil: 0, haz: 0, col: 0, q: 0, am: 0, uv: 0, pix: 0 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      let s = H.noche(190) + H.suelo(166, 190) + H.r(142, 12, 178, 92, 'gris2', 6) + H.r(147, 17, 168, 82, 'hueco', 3);
      s += H.f(v.ret, H.r(196, 20, 70, 76, 'gris', 3) + H.c(231, 48, 12, 'papel') + H.p('M206 92 Q208 64 231 64 Q254 64 256 92 Z', 'gris2') + H.p('M219 46 Q218 33 231 33 Q244 33 243 46 Q237 40 231 40 Q225 40 219 46 Z', 'negro'), 'retrato');
      s += H.f(v.haz, [0, 1, 2].map(i => H.g(0, 0, 1, H.p(`M${178 + i * 54} 128 L162 98 H300 L${184 + i * 54} 128 Z`, ['rojo', 'verde', 'azul'][i]).replace('/>', ' opacity="0.24"/>'), 0, `haz${i}`)).join(''), 'haces');
      s += H.f(v.haz, lazoCinta(204, 52, 0.62, v.col, 'cintaG'), 'proy');
      s += H.f(v.pl, H.r(144, 161, 176, 6, 'barro2', 2) + [0, 1, 2].map(i => H.f(media(1 - v.haz), H.g(178 + i * 54, 134, 1, H.r(-22, -24, 44, 48, 'papel', 3) + H.r(-18, -20, 36, 40, 'gris2', 2) + lazoCinta(0, -4, 0.22, 0, 'min') + H.f(v.fil, H.r(-22, -24, 44, 48, ['rojo', 'verde', 'azul'][i], 3).replace('/>', ' opacity="0.45"/>'), 'vid'), 0, 'pl'), `placa${i}`) + H.f(media(v.haz), linterna(181 + i * 54, 139, i, 'l'), `lint${i}`)).join(''), 'mesaL');
      s += H.f(v.q, H.t(284, 56, '¿amarillo?', 's ho'), 'duda') + H.f(cl(v.am), v.am > 1.5 ? H.t(284, 46, 'rojo', 's hr') + H.t(284, 68, 'R − V', 'hr') : H.t(284, 46, 'amarillo', 's ho') + H.t(284, 68, 'R ∩ V', 'ho'), 'amar');
      s += H.f(media(v.uv), H.p('M120 20 l-9 24 h8 l-6 22 l18 -28 h-9 l8 -18 Z', 'oro') + H.t(100, 84, 'luz invisible', 's ho'), 'uv');
      s += H.f(media(v.pix), H.r(84, 22, 48, 88, 'negro', 8) + H.r(88, 30, 40, 68, 'agua2', 3) + [0, 1, 2].map(i => H.r(93 + i * 11, 48, 8, 32, ['rojo', 'verde', 'azul'][i], 3)).join('') + H.c(108, 104, 2.4, 'gris'), 'celu');
      s += xk(H.persona(46, 186, 1.4, { pelo: 'barba', tela: 3, mano: [24, -44] }), 'persona', 'max');
      return s + H.f(v.mano, lazoCinta(94, 112, 0.42, 1, 'cintaM'), 'enmano');
    },
  };
  // Tres linternas con tapa: se corre la tapa y sale la luz. El disco es la mezcla.
  const LY = i => 32 + i * 58, LT = ['roja', 'verde', 'azul'], prende = v => N(v.r) + 2 * N(v.g) + 4 * N(v.b);
  const tapa = i => ({ et: `Luz ${LT[i]}`, min: 0, max: 1, paso: 1, cara: 'h', en: v => [78 + v['rgb'[i]] * 40, LY(i)], de: x => (x - 78) / 40 });
  M['nr-cj-luces'] = {
    alto: 184, v: { r: 0, g: 0, b: 0 }, mandos: { r: tapa(0), g: tapa(1), b: tapa(2) },
    calc: v => ({ m: prende(v) }),
    dib(v, K, c) {
      let s = H.noche(184);
      [v.r, v.g, v.b].forEach((f, i) => { s += H.f(f, vel(H.p(`M66 ${LY(i) - 9} L258 40 V136 L66 ${LY(i) + 9} Z`, ['rojo', 'verde', 'azul'][i]).replace('/>', ' opacity="0.26"/>'), 'luz'), `haz${i}`); });
      s += aro(258, 88, 51, 'gris2', 'marco') + luz(c.m, cl => H.c(258, 88, 47, cl));
      s += [0, 1, 2].map(i => H.g(36, LY(i), 1, H.r(-24, -15, 42, 30, 'gris2', 5) + H.r(-24, -15, 42, 8, 'velo2', 5) + H.r(18, -10, 9, 20, ['rojo', 'verde', 'azul'][i], 2), 0, `li${i}`) + H.t(33, LY(i) + 6, 'RVA'[i], 'b') + H.r(74, LY(i) - 15, 48, 30, 'hueco', 15)).join('');
      return s + H.t(258, 164, LUZ[c.m][0], 'b ho');
    },
    lee: (v, c) => (c.m ? `$\\{${LT.filter((_, i) => tiene(c.m, i)).map(xpEl).join(', ')}\\}$` : '$\\varnothing$'),
    dice: (v, c) => (c.m ? `Luces prendidas: ${['roja', 'verde', 'azul'].filter((_, i) => tiene(c.m, i)).join(', ')}. Se ve ${LUZ[c.m][0]}.` : 'Todo apagado: negro. Corre una tapa.'),
  };
  // Dos luces en la pared. zonas: a solo R, i las dos, b solo V, o ninguna. op: las que se encienden; col: las fichas de color adentro.
  const F1 = [126, 90], F2 = [214, 90], FR = 70, [FP, FQ] = corta(F1, F2, FR).map(z => z.map(K0));
  const ZONA = { i: lente(F1, F2, FR), a: `M${FP} A${FR} ${FR} 0 0 1 ${FQ} A${FR} ${FR} 0 1 1 ${FP} Z`, b: `M${FP} A${FR} ${FR} 0 1 1 ${FQ} A${FR} ${FR} 0 0 1 ${FP} Z` };
  if (Math.hypot(FP[0] - 170, FP[1] - 20) > Math.hypot(FQ[0] - 170, FQ[1] - 20)) { ZONA.a = `M${FQ} A${FR} ${FR} 0 0 1 ${FP} A${FR} ${FR} 0 1 1 ${FQ} Z`; ZONA.b = `M${FQ} A${FR} ${FR} 0 1 1 ${FP} A${FR} ${FR} 0 0 1 ${FQ} Z`; }
  const donde = (x, y) => (Math.hypot(x - F1[0], y - F1[1]) < FR ? 1 : 0) + (Math.hypot(x - F2[0], y - F2[1]) < FR ? 2 : 0);
  const FICHA = [[1, 92, 55], [5, 94, 103], [3, 170, 55], [7, 170, 103], [2, 248, 55], [6, 246, 103], [4, 32, 40], [0, 308, 40]];
  M['nr-cj-pared'] = {
    alto: 184, v: { r: 1, g: 1, luz: 1, op: '', col: 0, n: 1 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
    dib(v) {
      const on = v.op.split(' ').filter(Boolean), zn = m => 'oabi'[(m & 1) + (m & 2)];
      let s = H.noche(184) + H.f(on.includes('o') ? 1 : 0, H.r(4, 4, 332, 160, 'faro', 12), 'fuera') + H.f(on.includes('o') && !on.includes('a') ? 1 : 0, H.c(...F1, FR, 'cielo'), 'tapaR') + H.f(on.includes('o') && !on.includes('b') ? 1 : 0, H.c(...F2, FR, 'cielo'), 'tapaV');
      s += H.f(v.luz, H.f(v.r, H.p(ZONA.a, 'rojo'), 'za') + H.f(v.g, H.p(ZONA.b, 'verde'), 'zb') + H.f(v.r * v.g, H.p(ZONA.i, 'oro'), 'zi'), 'luces');
      for (const z of ['a', 'i', 'b']) s += H.f(on.includes(z) ? 1 : 0, H.p(ZONA[z], 'faro'), `op${z}`);
      s += H.f(v.r, aro(...F1, FR, 'lir', 'aR') + H.t(66, 22, 'R', 'b hr'), 'cR') + H.f(v.g, aro(...F2, FR, 'liv', 'aV') + H.t(274, 22, 'V', 'b hl'), 'cV') + H.t(16, 156, 'U', 'b hm', 'start');
      s += H.f(v.col, FICHA.map(([m, x, y], i) => H.f(!on.length || on.includes(zn(m)) ? 1 : 0.25, H.g(x, y, 1, H.c(0, 0, 12.5, 'gris') + luz(m, c => H.c(0, 0, 11, c)), 0, `f${i}`) + H.t(x, y + 27, LUZ[m][0], 's'), `fi${i}`)).join(''), 'fichas');
      return s + H.f(v.t ? 1 : 0, H.t(170, 178, v.t || '', 'b ho'), 'titulo');
    },
  };
  // Los sitios de la polilla son una rejilla de 24 × 10 puntos, cada 12 unidades: p dice en cuál está.
  const EN = p => { const a = Math.floor(p), f = p - a, q = i => [32 + (i % 24) * 12, 24 + Math.floor(i / 24) * 12], u = q(a), w = q(Math.min(239, a + 1)); return [u[0] + (w[0] - u[0]) * f, u[1] + (w[1] - u[1]) * f]; };
  const DE = (x, y) => Math.max(0, Math.min(23, N((x - 32) / 12))) + 24 * Math.max(0, Math.min(9, N((y - 24) / 12)));
  // Una polilla vuela por la pared: ¿en qué zona está?
  const polilla = (x, y) => H.g(x, y, 0.8, H.p('M0 -4 Q-20 -24 -26 -8 Q-26 6 -4 4 Q-20 16 -12 20 Q-4 20 0 6 Q4 20 12 20 Q20 16 4 4 Q26 6 26 -8 Q20 -24 0 -4 Z', 'papel') + H.c(-16, -8, 3, 'gris') + H.c(16, -8, 3, 'gris') + H.e(0, 2, 3, 10, 'gris2'), 0, 'polilla');
  M['nr-cj-polilla'] = {
    alto: 180, v: { p: DE(32, 140) },
    mandos: { p: { et: 'La polilla', min: 0, max: 239, paso: 1, cara: 'xy', en: v => [EN(v.p)[0], EN(v.p)[1] + 38], de: (x, y) => DE(x, y - 38) } },
    calc: v => ({ m: donde(...EN(v.p)) }),
    dib: (v, K, c) => H.noche(180) + H.p(ZONA.a, 'rojo') + H.p(ZONA.b, 'verde') + H.p(ZONA.i, 'oro') + aro(...F1, FR, 'lib fino', 'a1') + aro(...F2, FR, 'lib fino', 'a2') + H.t(62, 22, 'R', 'b hr') + H.t(278, 22, 'V', 'b hl') + H.t(324, 172, 'U', 'b hm') + polilla(...EN(v.p)),
    lee: (v, c) => `$x ${c.m & 1 ? '\\in' : '\\notin'} R \\quad x ${c.m & 2 ? '\\in' : '\\notin'} V$`,
    dice: (v, c) => ['No le llega ninguna luz.', 'Le llega solo la luz roja.', 'Le llega solo la luz verde.', 'Le llegan las dos luces: se ve amarilla.'][c.m],
  };
  // Las ocho tarjetas de color detrás de un vidrio: brillan las que tienen esa luz. f: 1 vidrio rojo, 2 verde. u: '1' deja solo tres.
  const TARJ = [1, 6, 7, 4, 3, 0, 5, 2];
  M['nr-cj-filtro'] = {
    alto: 176, v: { k: 0, f: 1, u: '0' },
    mandos: { k: { et: 'Hasta dónde va el filtro', min: 0, max: 8, paso: 1, cara: 'h', en: v => [Math.min(322, 18 + v.k * 38), 74], de: x => (x - 18) / 38 } },
    calc: v => ({ no: TARJ.filter((m, i) => i < N(v.k) && !(m & v.f)) }),
    dib(v) {
      const w = v.k * 38;
      return H.noche(176) + TARJ.map((m, i) => { const x = 20 + i * 38, bajo = v.k > i + 0.5, br = m & v.f, vive = v.u !== '1' || [1, 2, 4].includes(m);
        return H.f(vive ? 1 : 0.15, H.g(x, 38, 1, H.r(0, 0, 34, 72, 'gris', 5) + luz(m, c => H.r(2, 2, 30, 68, c, 4)) + H.f(bajo ? 1 : 0, H.r(2, 2, 30, 68, br ? (v.f === 1 ? 'rojo' : 'verde') : 'negro', 4), 'vista'), 0, `ta${i}`) + H.t(x + 17, i % 2 ? 146 : 130, LUZ[m][0], `s ${bajo && !br ? 'hm' : ''}`), `car${i}`); }).join('')
        + H.f(cl(v.k), vel(H.r(16, 24, w, 90, v.f === 1 ? 'rojo' : 'verde', 6).replace('/>', ' opacity="0.16"/>'), 'cristal') + H.p(`M20 24 H${K0(12 + Math.max(8, w))} M20 114 H${K0(12 + Math.max(8, w))}`, v.f === 1 ? 'lir' : 'liv'), 'vidrio') + H.t(18, 168, 'U: los ocho colores', 's hm', 'start');
    },
    lee: (v, c) => (N(v.k) ? `$${v.f === 1 ? 'R' : 'V'}' = \\{${c.no.map(m => xpEl(LUZ[m][0])).join(', ')}\\}$` : ''),
    dice(v, c) { const m = TARJ[N(v.k) - 1]; return !N(v.k) ? 'Corre el filtro sobre las tarjetas.' : m & v.f ? `La tarjeta de color ${LUZ[m][0]} brilla: tiene esa luz.` : `La de color ${LUZ[m][0]} se ve oscura: está en el complemento.`; },
  };
  // Tres luces: ocho zonas. t: cuántas luces ya están; n: los números de las zonas.
  const G3 = [[130, 68], [210, 68], [170, 130]], R3 = 52, L3 = [[0, 1, 3], [0, 2, 5], [1, 2, 6]], C3 = centro3(...G3, R3), en3 = (x, y) => G3.reduce((s, [a, b], i) => s + (Math.hypot(x - a, y - b) < R3 ? 1 << i : 0), 0);
  const tres = v => { const f = [cl(v.t), cl(v.t - 1), cl(v.t - 2)];
    return [0, 1, 2].map(i => H.f(f[i], H.c(...G3[i], R3, ['rojo', 'verde', 'azul'][i]), `d${i}`)).join('') + L3.map(([a, b, m], i) => H.f(f[a] * f[b], luz(m, c => H.p(lente(G3[a], G3[b], R3), c)), `l${i}`)).join('') + H.f(f[2], H.p(C3, 'blanco'), 'c3')
      + [0, 1, 2].map(i => H.f(f[i], aro(...G3[i], R3, 'lib fino', `a${i}`) + H.t([66, 274, 236][i], [26, 26, 172][i], 'RVA'[i], 'b'), `n${i}`)).join(''); };
  M['nr-cj-tres'] = {
    alto: 188, v: { t: 3, p: DE(44, 144), bug: 1, n: 0 },
    mandos: { p: { et: 'La polilla', min: 0, max: 239, paso: 1, cara: 'xy', en: v => [EN(v.p)[0], EN(v.p)[1] + 38], de: (x, y) => DE(x, y - 38) } },
    calc: v => ({ m: en3(...EN(v.p)) }),
    dib: v => H.noche(188) + tres(v) + H.f(v.n, [[108, 52], [232, 52], [170, 48], [170, 156], [128, 106], [212, 106], [170, 89], [30, 130]].map(([x, y], i) => H.c(x, y, 9, 'papel') + `<text class="xt s tinta" x="${x}" y="${y + 4}" style="text-anchor:middle">${i + 1}</text>`).join(''), 'nums') + H.f(v.bug, polilla(...EN(v.p)), 'bicho'),
    lee: (v, c) => `$${['R', 'V', 'A'].map((q, i) => `x ${tiene(c.m, i) ? '\\in' : '\\notin'} ${q}`).join(' \\quad ')}$`,
    dice: (v, c) => (c.m ? `Le llega: ${LT.filter((_, i) => tiene(c.m, i)).join(', ')}. Se ve de color ${LUZ[c.m][0]}.` : 'No le llega ninguna luz.'),
  };
  // Una pared de baldosas y dos ventanas de luz. a y b: columnas de cada una; s: dónde empieza la verde.
  const BX = c => 20 + c * 30, FILAS = 4;
  const cruz = v => Math.max(0, Math.min(v.r0 + v.a, v.s + v.b) - Math.max(v.r0, v.s));
  M['nr-cj-baldosas'] = {
    alto: 186, v: { a: 4, b: 3, r0: 1, s: 6, R: 1, V: 1, osc: 0 },
    mandos: { s: { et: 'La luz verde', min: 0, max: 7, paso: 1, cara: 'h', en: v => [BX(v.s + v.b / 2), 146], de: (x, y, v) => (x - 20) / 30 - v.b / 2 } },
    calc: v => ({ nr: v.a * FILAS, nv: v.b * FILAS, x: cruz(v) * FILAS, u: (v.a + v.b - cruz(v)) * FILAS }),
    dib(v) {
      let s = H.noche(186);
      for (let f = 0; f < FILAS; f++) for (let c = 0; c < 10; c++) { const R = v.R > 0.5 && c >= v.r0 && c < v.r0 + v.a, V = v.V > 0.5 && c + 0.5 > v.s && c + 0.5 < v.s + v.b; s += H.r(BX(c) + 1.5, 32 + f * 24 + 1.5, 27, 21, R && V ? 'oro' : R ? 'rojo' : V ? 'verde' : 'gris2', 3).replace('/>', `${v.osc && (R || V) ? ' opacity="0.3"' : ''}/>`); }
      const marco = (x, w, y, h, cls, t, tc) => `<rect class="hi ${cls}" x="${K0(x)}" y="${y}" width="${w}" height="${h}" rx="6"/>` + H.t(x + w / 2, 22, t, tc);
      return s + H.f(v.R, marco(BX(v.r0) - 1, v.a * 30 + 2, 29, 102, 'lir', 'R', 'b hr'), 'mR') + H.f(v.V, marco(BX(v.s) - 1, v.b * 30 + 2, 29, 102, 'liv', 'V', 'b hl'), 'mV') + H.t(20, 178, `${10 * FILAS} baldosas`, 's hm', 'start');
    },
    lee: (v, c) => `$n(R) = ${c.nr} \\quad n(V) = ${c.nv}$`,
    dice: (v, c) => (c.x ? `${c.x} baldosas reciben las dos luces: encendidas hay ${c.nr} + ${c.nv} − ${c.x} = ${c.u}.` : `No comparten ninguna: encendidas hay ${c.nr} + ${c.nv} = ${c.u}.`),
  };
  // Cuarenta fotos en fila: 26 con luz roja y 21 con verde. La cinta verde se corre hasta que sobren 5.
  const FX = k => 20 + k * 7.5;
  M['nr-cj-fotos'] = {
    alto: 176, v: { s: 19 },
    mandos: { s: { et: 'Las fotos con verde', min: 0, max: 19, paso: 1, cara: 'h', en: v => [FX(v.s + 10.5), 124], de: x => (x - 20) / 7.5 - 10.5 } },
    calc: v => ({ x: Math.max(0, 26 - v.s), nada: 40 - Math.max(26, v.s + 21) }),
    dib: v => H.noche(176) + Array.from({ length: 40 }, (_, k) => { const R = k < 26, V = k + 0.5 > v.s && k + 0.5 < v.s + 21; return H.r(FX(k) + 0.6, 34, 6.3, 34, R && V ? 'oro' : R ? 'rojo' : V ? 'verde' : 'gris2', 1.5); }).join('')
      + H.r(FX(0), 80, 26 * 7.5, 20, 'rojo', 5) + `<text class="xt s tinta" x="${FX(13)}" y="94" style="text-anchor:middle">26 con luz roja</text>` + H.g(FX(v.s), 114, 1, H.r(0, 0, 21 * 7.5, 20, 'verde', 5), 0, 'cintaV') + H.t(FX(v.s + 10.5), 156, '21 con luz verde', 's hl') + H.t(20, 24, '40 fotos', 's hm', 'start'),
    lee: () => '$n(U) = 40$',
    dice: (v, c) => `Sin ninguna luz quedan ${c.nada}; con las dos hay ${c.x}.`,
  };
  M['nr-cj-v0c'] = hisVueltas([
    () => H.r(28, 22, 82, 144, 'negro', 12) + H.r(35, 34, 68, 116, 'agua2', 4) + H.c(69, 68, 14, 'oro') + H.p('M35 150 V120 L58 96 L76 116 L88 104 L103 122 V150 Z', 'hoja2') + H.l(83, 66, 176, 36, 'li fino') + H.l(83, 72, 176, 146, 'li fino') + H.c(226, 91, 74, 'gris') + H.c(226, 91, 69, 'negro') + [0, 1, 2].map(i => H.r(183 + i * 30, 60, 25, 62, ['rojo', 'verde', 'azul'][i], 6).replace('/>', `${i === 2 ? ' opacity="0.22"' : ''}/>`)).join(''),
    () => H.p('M24 92 Q92 22 160 92 Q92 162 24 92 Z', 'papel') + H.c(92, 92, 30, 'agua') + H.c(92, 92, 14, 'negro') + H.c(84, 82, 5, 'blanco') + [0, 1, 2].map(i => H.g(210 + i * 44, 140, 1, H.p('M-12 0 L-6 -58 Q0 -68 6 -58 L12 0 Z', ['rojo', 'verde', 'azul'][i]) + H.r(-7, 0, 14, 16, 'gris', 5) + H.p('M-2 -8 L-3 -52', 'lib fino'), 0, `cono${i}`)).join('') + H.t(254, 54, 'conos', 'hm'),
    () => H.r(40, 20, 260, 32, 'papel', 16) + H.c(62, 34, 6, 'gris') + H.l(66, 39, 72, 45, 'lig') + `<text class="xt tinta" x="178" y="41" style="text-anchor:middle">cumbia sin letra</text>` + H.c(138, 116, 48, 'verde') + H.c(202, 116, 48, 'cielo') + aro(138, 116, 48, 'lil', 'b1') + aro(202, 116, 48, 'lib', 'b2') + H.t(122, 121, 'cumbia') + H.t(214, 121, 'letra', 'hm'),
    () => H.r(0, 0, 340, 180, 'agua2', 14) + mapaCo([['hoja2', CO], ['oro', CHO]], 90, 8, 18, -79, 12.6, 3.05) + H.t(60, 74, 'Chocó', 'ho') + H.l(82, 76, 122, 104, 'lio fino') + H.t(48, 140, 'Pacífico') + H.t(78, 30, 'Caribe') + H.t(214, 126, 'Colombia', 's'),
  ]);

  xpNarra('alg-0c', {
    historia: simMira('nr-cj-londres', 'Tres fotos **grises** van a dar una foto en **color**. ¿Cómo?', {}, [
      ['Londres, 17 de mayo de 1861. Las fotos llevan unos veinte años saliendo en grises.', {}],
      ['James Clerk Maxwell llega con una cinta escocesa llena de colores.', { mano: 1, ret: 0 }],
      ['Thomas Sutton la fotografió a través de tres filtros: rojo, verde y azul. Salieron tres fotos grises.', { pl: 1, fil: 1 }],
      ['Maxwell pone cada foto en una linterna con su color y apunta las tres al mismo sitio.', { haz: 1, mano: 0 }],
      ['Aparece la cinta en color. Tiene amarillo, y no hay ninguna linterna amarilla. ¿De dónde salió?', { col: 1, q: 1 }],
    ], 'Cada linterna alumbra un **conjunto** de puntos. El secreto está en cómo se cruzan.'),
    recuerda: xpLazo('alg-0b', simHaz('nr-cj-luces', 'Cada luz está prendida o apagada: cada color es un **subconjunto** de {roja, verde, azul}. Corre las tres tapas.',
      { hasta: c => c.m === 7, sol: { r: 1, g: 1, b: 1 }, predice: { q: '¿Cuántos colores salen, con el negro?', ops: ['Tres', 'Seis', 'Ocho'], bien: 2, porque: 'Tres luces, cada una va o no va: 2 · 2 · 2 = 8. Con todas sale el blanco.' } }, 'Ocho subconjuntos, ocho colores. El blanco es el conjunto **completo**.')),
    ideas: [
      ['Dos luces, cuatro zonas', ['cj-jugos'],
        simMira('nr-cj-pared', 'Un dibujo con círculos dentro de un marco se llama **diagrama de Venn**. Aquí lo pintan las luces.', { r: 0, g: 0 }, [
          ['El marco es U, toda la pared. A oscuras no hay nada marcado.', {}, '$U$'],
          ['La luz roja alumbra los puntos del conjunto R.', { r: 1 }, '$R$'],
          ['La verde alumbra V. Donde caen las dos hay un color nuevo.', { g: 1 }, '$V$'],
          ['Salen cuatro zonas: solo R, las dos, solo V y ninguna.', { luz: 0.35, col: 1 }],
          ['Los colores con luz roja y luz verde van en el cruce. Lo demás, a su zona.', { op: 'i' }],
        ], '¿Está en R? ¿Está en V? Eso dice la zona. Lo de ninguno, afuera pero **en U**.'),
        simHaz('nr-cj-polilla', 'Lleva la polilla a un punto que esté **en R y en V** a la vez.',
          { hasta: c => c.m === 3, sol: { p: DE(170, 90) }, predice: { q: '¿Cuántas de las cuatro zonas sirven?', ops: ['Una', 'Dos', 'Tres'], bien: 0, porque: 'Solo el cruce. En las otras falta una de las dos luces, o faltan ambas.' } }, 'Ahí estaba el amarillo de Maxwell: donde se **cruzan** las luces roja y verde.')],
      ['Unión, cruce y resta', ['cj-opera'],
        simMira('nr-cj-pared', 'Con dos conjuntos se arman otros. Mira qué colores quedan **encendidos** en cada operación.', { luz: 0.25, col: 1, op: '' }, [
          ['Unión: todo lo que está en R o en V. Son seis colores.', { op: 'a i b', t: 'R ∪ V' }, '$R \\cup V$'],
          ['Intersección: lo que está en R y en V a la vez. Amarillo y blanco.', { op: 'i', t: 'R ∩ V' }, '$R \\cap V = \\{\\text{amarillo}, \\text{blanco}\\}$'],
          ['Diferencia: lo de R que no está en V. Se quita el cruce.', { op: 'a', t: 'R − V' }, '$R - V = \\{\\text{rojo}, \\text{magenta}\\}$'],
          ['Al revés sale otra cosa. En la diferencia, el orden importa.', { op: 'b', t: 'V − R' }, '$V - R = \\{\\text{verde}, \\text{cian}\\}$'],
        ], '$\\cup$: en uno **o** en otro. $\\cap$: en uno **y** en otro. $R - V$: en R y **no** en V.'),
        simHaz('nr-cj-luces', 'Enciende un color de $R \\cap V$ que **no** sea el blanco.',
          { v: { b: 1 }, hasta: c => c.m === 3, sol: { r: 1, g: 1, b: 0 }, predice: { q: '¿Cuántos de los ocho colores hay en R ∩ V?', ops: ['Uno', 'Dos', 'Seis'], bien: 1, porque: 'Roja y verde prendidas; la azul puede ir o no: blanco y amarillo.' } }, 'Para estar en $\\cap$ hay que cumplir las **dos** condiciones; lo demás no importa.'),
        xpLazo('alg-0a', simHaz('nr-cj-polilla', 'Ahora **lleva la polilla** a un punto x de $R - V$.',
          { v: { p: DE(170, 90) }, hasta: c => c.m === 1, sol: { p: DE(92, 90) }, predice: { q: 'Un punto de R − V cumple…', ops: ['x ∈ R, x ∈ V', 'x ∈ R, x ∉ V', 'x ∉ R, x ∈ V'], bien: 1, porque: 'Restar V es sacar lo que también está en V. Queda lo rojo sin verde.' } }, '$x \\in R - V$ quiere decir $x \\in R$ y $x \\notin V$.'))],
      ['Lo que falta', ['cj-casilleros'],
        simMira('nr-cj-filtro', 'Sutton puso un **filtro rojo** frente a la cámara: solo deja pasar la luz roja. ¿Qué queda oscuro?', { k: 0 }, [
          ['Hay ocho tarjetas, una de cada color. Ese es el universal.', {}, '$U$'],
          ['Con el filtro brillan las que tienen luz roja: el conjunto R.', { k: 5 }],
          ['Las oscuras son las que no están en R. Forman su complemento.', { k: 8 }, '$R\' = \\{\\text{cian}, \\text{azul}, \\text{negro}, \\text{verde}\\}$'],
          ['Entre R y su complemento está todo U, sin repetir nada.', {}, '$R \\cup R\' = U$'],
          ['Si U fuera solo rojo, verde y azul, faltarían menos.', { u: '1' }, '$R\' = \\{\\text{verde}, \\text{azul}\\}$'],
        ], '$A\'$: lo de U que **no** está en A.'),
        simHaz('nr-cj-filtro', 'Cambia al filtro **verde** y pásalo por todas. Las oscuras son $V\'$.',
          { v: { f: 2 }, hasta: (c, v) => v.k === 8, sol: { k: 8 }, predice: { q: '¿Cuál de estas quedará oscura?', ops: ['Blanco', 'Amarillo', 'Magenta'], bien: 2, porque: 'El magenta es roja con azul, sin verde. Blanco y amarillo sí llevan verde.' } }, '$V\' = \\{\\text{rojo}, \\text{azul}, \\text{negro}, \\text{magenta}\\}$: todo lo que no lleva verde.')],
      ['En uno, pero no en los dos', ['cj-elige-op'],
        simMira('nr-cj-pared', '¿Y si se piden los colores que llevan **exactamente una** de las dos luces, roja o verde?', { luz: 0.25, col: 1, op: '' }, [
          ['La unión trae de más: ahí están también el amarillo y el blanco.', { op: 'a i b', t: 'R ∪ V' }],
          ['Esos dos llevan ambas luces. Hay que sacar el cruce.', { op: 'i', t: 'R ∩ V' }],
          ['Quedan las dos puntas. Se llama diferencia simétrica.', { op: 'a b', t: 'R △ V' }, '$R \\triangle V$'],
          ['Es juntar las dos restas.', { col: 0.99 }, '$R \\triangle V = (R - V) \\cup (V - R)$'],
        ], '$R \\triangle V$: en uno o en otro, pero **no en los dos**.'),
        simHaz('nr-cj-luces', 'Enciende un color de $R \\triangle V$ que además lleve luz **azul**.',
          { v: { r: 1, g: 1, b: 1 }, hasta: c => c.m === 5 || c.m === 6, sol: { r: 0 }, predice: { q: '¿Cuál de estos está en R △ V?', ops: ['Blanco', 'Cian', 'Azul'], bien: 1, porque: 'El cian lleva verde y no roja: una sola de las dos. El blanco lleva ambas; el azul, ninguna.' } }, 'Sirven dos: cian y magenta. En cada uno falta **una** de las dos luces.')],
      ['Tres luces', ['cj-tres-zonas'],
        simMira('nr-cj-tres', 'Maxwell usó **tres** linternas. Con tres círculos el diagrama tiene más zonas.', { t: 1, bug: 0 }, [
          ['Una luz parte la pared en dos: adentro y afuera.', {}, '$2$'],
          ['Con la segunda ya son cuatro zonas.', { t: 2 }, '$4$'],
          ['La tercera corta cada zona en dos: ocho.', { t: 3 }, '$2^3 = 8$'],
          ['En el centro están las tres luces: blanco. La zona 8 queda afuera.', { n: 1 }, '$R \\cap V \\cap A$'],
          ['Para ubicar algo, tres preguntas: ¿está en R?, ¿en V?, ¿en A?', { n: 0.99 }],
        ], 'Tres conjuntos dan **ocho** zonas: $2^3$.'),
        xpLazo('alg-0b', simHaz('nr-cj-tres', 'Lleva la polilla a la zona que está **en R y en A, pero no en V**.',
          { hasta: c => c.m === 5, sol: { p: DE(128, 108) }, predice: { q: '¿De qué color se verá?', ops: ['Blanco', 'Magenta', 'Cian'], bien: 1, porque: 'Roja y azul, sin verde: magenta. En el centro habría también verde.' } }, 'Cada zona es un **subconjunto** de las tres luces: las que le llegan.'))],
      ['Contar sin repetir', ['cj-encuesta'],
        simMira('nr-cj-baldosas', '¿Cuántas baldosas quedan **encendidas**? Sumar las dos luces no siempre sirve.', { a: 4, b: 3, r0: 1, s: 4, V: 0 }, [
          ['La luz roja alumbra 16 baldosas.', {}, '$n(R) = 16$'],
          ['La verde alumbra 12. ¿Son 28 encendidas?', { V: 1 }, '$16 + 12 = 28$'],
          ['No: las 4 amarillas están en las dos cuentas. Se restan una vez.', { s: 3.99 }, '$n(R \\cup V) = 16 + 12 - 4 = 24$'],
          ['De 40 baldosas, las que no reciben luz son 16.', { osc: 1 }, '$40 - 24 = 16$'],
          ['Al revés también sirve: lo que la suma se pasa es el cruce.', { osc: 0 }, '$28 - 24 = 4$'],
        ], '$n(R \\cup V) = n(R) + n(V) - n(R \\cap V)$: lo común se resta **una** vez.'),
        simHaz('nr-cj-baldosas', 'Dos luces de **16** baldosas cada una. Corre la verde hasta que haya **24** encendidas.',
          { v: { a: 4, b: 4, r0: 1, s: 6 }, mueve: ['s'], hasta: c => c.u === 24, sol: { s: 3 }, predice: { q: '¿Cuántas recibirán las dos luces?', ops: ['4', '8', '12'], bien: 1, porque: 'La suma da 32 y solo hay 24: sobran 8, que se contaron dos veces.' } }, '16 + 16 − 24 = 8: la suma se **pasa** justo por el cruce.')],
    ],
    aparece: simMira('nr-cj-v0c', 'Cruzar, juntar y restar conjuntos: lo haces todos los días.', {}, [
      ['Mira tu pantalla con una lupa. No hay luz amarilla: hay roja y verde juntas.', {}, '$R \\cap V$'],
      ['Tu ojo hace lo mismo: tiene tres clases de conos y el cerebro los cruza.', { s: 1 }],
      ['Cuando buscas canciones sin algo, el buscador hace una diferencia.', { s: 2 }, '$\\text{cumbia} - \\text{con letra}$'],
      ['¿Qué departamento tiene costa en el Pacífico y en el Caribe? Solo Chocó.', { s: 3 }, '$P \\cap C = \\{\\text{Chocó}\\}$'],
    ], 'Cada filtro, cada búsqueda y cada color es una **operación** entre conjuntos.'),
    error: xpLazo('alg-0b', simHaz('nr-cj-baldosas', 'Error común: sumar **sin mirar el cruce**. Alguien anotó 16 + 12 = 28 encendidas. Corre la luz verde hasta que eso sea verdad.',
      { v: { a: 4, b: 3, r0: 1, s: 3 }, mueve: ['s'], hasta: c => c.x === 0, sol: { s: 6 }, predice: { q: 'Al empezar, ¿cuántas hay encendidas?', ops: ['28', '20', '8'], bien: 1, porque: '8 recibían las dos luces: 28 − 8 = 20. Solo se suma directo si no comparten nada.' } }, 'Sumar directo solo vale si son **disjuntos**.')),
    errorJuegos: ['cj-zonas-tienda'],
    problema: simHaz('nr-cj-fotos', 'En una exposición hay **40** fotos: 26 usan luz roja, 21 usan verde y **5** no usan ninguna. Corre la cinta verde hasta que cuadre.',
      { hasta: c => c.nada === 5, sol: { s: 14 }, predice: { q: '¿Cuántas usan las dos luces?', ops: ['7', '12', '5'], bien: 1, porque: 'Con luz hay 40 − 5 = 35. La suma da 47 y se pasa por 12: esas llevan las dos.' } }, 'Con las dos, 12. **Solo** roja: 26 − 12 = 14. **Solo** verde: 21 − 12 = 9.'),
    final: simMira('nr-cj-londres', 'Vuelve a **Londres**. ¿De dónde salió el amarillo?', { ret: 0, pl: 1, haz: 1, col: 1 }, [
      ['Donde la cinta es amarilla caen la luz roja y la verde a la vez.', { am: 1 }, '$R \\cap V$'],
      ['Donde es roja y no amarilla, la verde no llega.', { am: 2 }, '$R - V$'],
      ['La sorpresa: aquellas placas casi no veían el rojo. No debió funcionar.', { am: 0, col: 0.3 }],
      ['Un siglo después se propuso por qué: la tela roja quizá reflejaba luz ultravioleta, y la placa sí la veía.', { uv: 1, col: 1 }],
      ['Hoy tu pantalla repite el truco en cada punto.', { uv: 0, pix: 1 }],
    ], 'Tres conjuntos de puntos, bien **cruzados**, hacen todos los colores.'),
    cierre: 'Cada operación es una parte del diagrama. Al contar, lo común va una vez.',
  });
}
