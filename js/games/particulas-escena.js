// Preicfes · Ciencias · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): átomos como bolitas con su
// símbolo, frascos de partículas y calor entre dos vasos, sobre XG.figura. Ninguno dice el resultado mientras se responde.
// Va después de conteo-escena.js y proposiciones-escena.js (usa sus armazones).
//   arma-molecula     params { atomos: [a, b], meta: [n, m], max }          v { a, b }  cuántos átomos de cada uno
//   cuenta-atomos     params { n, atomos: [a, b], sub: [n, m], max }        v { a, b }  átomos que hay en n moléculas
//   llena-frasco      params { pide, tipos: [{ f, atomos }], max }          v { t0, t1, t2 }
//   cuenta-clases     params { caja: [{ f, atomos, n }] }                   v { s, a }  clases de sustancia y de átomo
//   agita-particulas  params { a, c }                                       v { t }     una temperatura entre a y c
//   flecha-calor      params { a: { t, et }, b: { t, et } }                 v { d }     1: de A a B · -1: de B a A · 0: no pasa
//   temperatura-final params { a, b }  (dos vasos iguales)                  v { t }
(() => {
  // Cada átomo lleva siempre su símbolo y el mismo tono que en la explicación: H claro, O rojizo, C gris, N azul, He violeta.
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', He: 'fv' };
  const bola = (K, x, y, e, r = 13) => K.c(x, y, r, TONO[e] || 'fa') + K.t(x, y + r * 0.34, e, r < 11 ? 's' : 'b');
  // Una molécula: el átomo que va solo en el centro y los demás alrededor.
  const molecula = (K, x, y, atomos, r = 13) => {
    if (!atomos.length) return '';
    if (atomos.length === 1) return bola(K, x, y, atomos[0], r);
    if (atomos.length === 2) return bola(K, x - r * 0.8, y, atomos[0], r) + bola(K, x + r * 0.8, y, atomos[1], r);
    const veces = e => atomos.filter(q => q === e).length;
    const c = [...atomos].sort((p, q) => veces(p) - veces(q))[0], otros = [...atomos];
    otros.splice(otros.indexOf(c), 1);
    // El CO₂ va en línea recta y el agua, doblada.
    if (otros.length === 2 && c === 'C') return bola(K, x - r * 1.5, y, otros[0], r) + bola(K, x + r * 1.5, y, otros[1], r) + bola(K, x, y, c, r);
    if (otros.length === 2) return bola(K, x - r * 1.25, y + r * 0.6, otros[0], r) + bola(K, x + r * 1.25, y + r * 0.6, otros[1], r) + bola(K, x, y - r * 0.4, c, r);
    return otros.map((e, i) => { const g = Math.PI * (0.5 + 2 * i / otros.length); return bola(K, x + Math.cos(g) * r * 1.55, y - Math.sin(g) * r * 1.55, e, r); }).join('') + bola(K, x, y, c, r);
  };
  const lista = p => p.atomos.flatMap((e, i) => Array(p.meta[i]).fill(e));
  const NOMBRE = { H: 'hidrógeno', O: 'oxígeno', C: 'carbono', N: 'nitrógeno', He: 'helio' };

  // ------------------------------------------------------------------------------------------------------ armar una molécula
  XG.figura('arma-molecula', {
    ini: () => ({ a: 0, b: 0 }), alto: () => 262, ms: 1200, pie: 'Pon cuántos átomos de cada clase.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[0]}` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[1]}` }],
    ok: (v, p) => v.a === p.meta[0] && v.b === p.meta[1], sol: p => ({ a: p.meta[0], b: p.meta[1] }),
    texto: p => `${p.meta[0]} de ${NOMBRE[p.atomos[0]]} y ${p.meta[1]} de ${NOMBRE[p.atomos[1]]}`,
    dib(v, K, p, f) {
      const at = [...Array(v.a).fill(p.atomos[0]), ...Array(v.b).fill(p.atomos[1])], bien = v.a === p.meta[0] && v.b === p.meta[1];
      let h = K.r(20, 12, 300, 140, 'fn', 14);
      if (!at.length) h += K.t(170, 88, 'la molécula está vacía', 's tm');
      // Mientras se arma, los átomos van en fila; juntos solo se ven al comprobar.
      else if (f < 1) h += at.map((e, i) => bola(K, 170 + (i - (at.length - 1) / 2) * 32, 82, e, 14)).join('');
      else h += molecula(K, 170, 76, bien ? lista(p) : at.slice(0, 5), 18) + K.t(170, 144, bien ? 'molécula armada' : 'así no es', `s ${bien ? 'to' : 'tg'}`);
      return h;
    },
    lee: (v, p) => `${v.a} de ${p.atomos[0]} y ${v.b} de ${p.atomos[1]}`,
    aviso: (v, p) => (v.a === p.meta[1] && v.b === p.meta[0] && p.meta[0] !== p.meta[1] ? 'Quedaron cambiados: el numerito va con el símbolo que tiene antes.' : v.a !== p.meta[0] ? `Revisa cuántos átomos de ${p.atomos[0]} pide la fórmula.` : `Revisa cuántos átomos de ${p.atomos[1]} pide la fórmula.`),
    bien: (v, p) => `Tiene ${p.meta[0] + p.meta[1]} átomos unidos.`,
  });

  // ------------------------------------------------------------------------------------------------------ varias moléculas
  XG.figura('cuenta-atomos', {
    ini: () => ({ a: 0, b: 0 }), alto: p => 142 + Math.ceil(p.n / 3) * 76, ms: 1500, pie: 'Cuenta los átomos de todas las moléculas.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[0]}` }, { k: 'b', min: 0, max: p.max, paso: 1, et: `átomos de ${p.atomos[1]}` }],
    ok: (v, p) => v.a === p.n * p.sub[0] && v.b === p.n * p.sub[1], sol: p => ({ a: p.n * p.sub[0], b: p.n * p.sub[1] }),
    texto: p => `${p.atomos[0]}: $${p.n} \\cdot ${p.sub[0]} = ${p.n * p.sub[0]}$ y ${p.atomos[1]}: $${p.n} \\cdot ${p.sub[1]} = ${p.n * p.sub[1]}$`,
    dib(v, K, p, f) {
      const una = p.atomos.flatMap((e, i) => Array(p.sub[i]).fill(e)), vis = Math.ceil(p.n * Math.min(1, f));
      return Array.from({ length: p.n }, (_, i) => {
        const fila = Math.floor(i / 3), enFila = Math.min(3, p.n - fila * 3), x = 170 + (i % 3 - (enFila - 1) / 2) * 108, y = 42 + fila * 76;
        return K.r(x - 50, y - 32, 100, 66, 'fn', 12) + (i < vis ? molecula(K, x, y + 2, una, 13) : K.t(x, y + 7, '?', 'B tm'));
      }).join('') + K.t(170, 34 + Math.ceil(p.n / 3) * 76, `${p.n} moléculas iguales`, 's tm');
    },
    lee: (v, p) => `${v.a} de ${p.atomos[0]} y ${v.b} de ${p.atomos[1]}`,
    aviso: (v, p) => (v.a === p.sub[0] && v.b === p.sub[1] ? 'Esos son los átomos de una sola molécula: hay varias.' : v.a !== p.n * p.sub[0] ? `Revisa los átomos de ${p.atomos[0]}: cuántos trae cada molécula y cuántas hay.` : `Revisa los átomos de ${p.atomos[1]}: cuántos trae cada molécula y cuántas hay.`),
    bien: (v, p) => `${v.a + v.b} átomos en ${p.n} moléculas.`,
  });

  // ------------------------------------------------------------------------------------------------------ llenar un frasco
  const puestos = (v, p) => p.tipos.map((t, i) => ({ ...t, n: v[`t${i}`] || 0 })).filter(t => t.n > 0);
  const esElemento = t => new Set(t.atomos).size === 1;
  const total = l => l.reduce((a, t) => a + t.n, 0);
  const PIDE = {
    elemento: l => l.length === 1 && esElemento(l[0]),
    compuesto: l => l.length === 1 && !esElemento(l[0]),
    mezcla: l => l.length >= 2,
    'mezcla-elementos': l => l.length >= 2 && l.every(esElemento),
  };
  const cumple = (v, p) => { const l = puestos(v, p); return total(l) >= 3 && PIDE[p.pide](l); };
  const MINIMA = { elemento: [0], compuesto: [0], mezcla: [0, 1], 'mezcla-elementos': [0, 1] };
  const solFrasco = p => {
    const el = p.tipos.map((t, i) => (esElemento(t) ? i : -1)).filter(i => i >= 0), co = p.tipos.map((t, i) => (esElemento(t) ? -1 : i)).filter(i => i >= 0);
    const usa = p.pide === 'elemento' ? [el[0]] : p.pide === 'compuesto' ? [co[0]] : p.pide === 'mezcla-elementos' ? el.slice(0, 2) : MINIMA.mezcla;
    return Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, usa.includes(i) ? (usa.length > 1 ? 2 : 3) : 0]));
  };
  XG.figura('llena-frasco', {
    ini: p => Object.fromEntries(p.tipos.map((_, i) => [`t${i}`, 0])), alto: p => 188 + p.tipos.length * 44, ms: 1200, pie: 'Pon al menos tres partículas.',
    manijas: p => p.tipos.map((t, i) => ({ k: `t${i}`, min: 0, max: p.max, paso: 1, et: `partículas de ${t.f}` })),
    ok: (v, p) => cumple(v, p), sol: p => solFrasco(p),
    texto: p => `Sirve, por ejemplo: ${puestos(solFrasco(p), p).map(t => `${t.n} de ${t.f}`).join(' y ')}`,
    dib(v, K, p, f) {
      const l = puestos(v, p), todas2 = l.flatMap(t => Array(t.n).fill(t));
      let h = K.r(18, 8, 304, 146, 'fn', 22) + K.l(18, 26, 322, 26, 'lm');
      h += todas2.slice(0, 18).map((t, i) => molecula(K, 58 + (i % 6) * 45 + (Math.floor(i / 6) % 2) * 8, 52 + Math.floor(i / 6) * 40, t.atomos, 9)).join('');
      if (!todas2.length) h += K.t(170, 94, 'el frasco está vacío', 's tm');
      return h + (f >= 1 ? K.t(170, 172, cumple(v, p) ? 'cumple lo pedido' : 'no cumple lo pedido', `s ${cumple(v, p) ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => puestos(v, p).map(t => `${t.n} ${t.f}`).join(' + ') || 'vacío',
    aviso(v, p) {
      const l = puestos(v, p);
      if (total(l) < 3) return 'Pon al menos tres partículas en el frasco.';
      if (p.pide === 'elemento' || p.pide === 'compuesto') return l.length > 1 ? 'Hay partículas distintas revueltas: eso es una mezcla.' : p.pide === 'elemento' ? 'Esa partícula une átomos distintos.' : 'Esa partícula tiene una sola clase de átomo.';
      return l.length < 2 ? 'Todas las partículas son iguales: no hay mezcla.' : 'Metiste una partícula que une átomos distintos.';
    },
    bien: (v, p) => ({ elemento: 'Una sola clase de partícula, con una sola clase de átomo.', compuesto: 'Una sola clase de partícula, con átomos distintos unidos.', mezcla: 'Partículas distintas, cada una por su lado.', 'mezcla-elementos': 'Dos elementos revueltos, sin unirse.' }[p.pide]),
  });

  // ------------------------------------------------------------------------------------------------------ cuántas clases
  const clases = p => ({ s: p.caja.length, a: new Set(p.caja.flatMap(t => t.atomos)).size });
  XG.figura('cuenta-clases', {
    ini: () => ({ s: 0, a: 0 }), alto: () => 276, ms: 1200, pie: 'Cuenta en el frasco.',
    manijas: () => [{ k: 's', min: 0, max: 5, paso: 1, et: 'clases de partícula' }, { k: 'a', min: 0, max: 5, paso: 1, et: 'clases de átomo' }],
    ok: (v, p) => v.s === clases(p).s && v.a === clases(p).a, sol: p => clases(p),
    texto: p => `${clases(p).s} clases de partícula y ${clases(p).a} clases de átomo`,
    dib(v, K, p, f) {
      // Las partículas van revueltas, siempre en el mismo orden.
      const l = p.caja.flatMap(t => Array(t.n).fill(t)), m = l.map((t, i) => ({ t, k: (i * 7 + 3) % l.length, i })).sort((x, y) => x.k - y.k || x.i - y.i);
      let h = K.r(18, 8, 304, 134, 'fn', 22);
      h += m.map(({ t }, i) => molecula(K, 62 + (i % 5) * 54 + (Math.floor(i / 5) % 2) * 10, 44 + Math.floor(i / 5) * 54, t.atomos, 10)).join('');
      return h + (f >= 1 ? K.t(170, 166, p.caja.map(t => t.f).join('  ·  '), 'b ta') : '');
    },
    lee: v => `${v.s} de partícula, ${v.a} de átomo`,
    aviso: (v, p) => (v.s !== clases(p).s ? 'Revisa las clases de partícula: cuenta los grupos que son distintos entre sí.' : 'Revisa las clases de átomo: mira solo los símbolos.'),
    bien: (v, p) => (p.caja.length > 1 ? 'Hay varias sustancias: es una mezcla.' : 'Hay una sola sustancia.'),
  });

  // ------------------------------------------------------------------------------------------------------ la agitación
  // Un vaso con partículas; la estela de cada una crece con la temperatura.
  const vaso = (K, x, t, et, ocultaT) => {
    let h = K.r(x - 48, 28, 96, 118, 'fn', 12);
    const largo = t == null ? 0 : 8 + t / 100 * 18;
    for (let i = 0; i < 9; i++) {
      const px = x + (i % 3 - 1) * 28, py = 52 + Math.floor(i / 3) * 34, g = (i * 73) % 360 * Math.PI / 180;
      if (largo) h += K.l(px - Math.cos(g) * largo, py - Math.sin(g) * largo, px, py, t > 55 ? 'lg gr' : 'la');
      h += K.c(px, py, 6, 'fa');
    }
    return h + K.t(x, 18, et, 's ta') + K.t(x, 166, ocultaT ? '? °C' : `${t} °C`, 'b');
  };
  const entre = (v, p) => v.t > p.a && v.t < p.c;
  XG.figura('agita-particulas', {
    ini: () => ({ t: 0 }), alto: () => 250, ms: 1200, pie: 'Mueve la temperatura del vaso B.',
    manijas: () => [{ k: 't', min: 0, max: 100, paso: 5, et: 'temperatura de B (°C)' }],
    ok: (v, p) => entre(v, p), sol: p => ({ t: Math.round((p.a + p.c) / 10) * 5 }),
    texto: p => `Cualquier temperatura mayor que ${p.a} °C y menor que ${p.c} °C`,
    dib(v, K, p, f) { return vaso(K, 62, p.a, 'A') + vaso(K, 170, v.t, 'B') + vaso(K, 278, p.c, 'C') + (f >= 1 ? K.t(170, 190, entre(v, p) ? 'B quedó en medio' : 'B no quedó en medio', `s ${entre(v, p) ? 'to' : 'tg'}`) : ''); },
    lee: v => `$${v.t}$ °C`,
    aviso: (v, p) => (v.t <= p.a ? 'Así las partículas de B no se agitan más que las de A.' : 'Así las partículas de B no se agitan menos que las de C.'),
    bien: v => `A ${v.t} °C se agitan más que en A y menos que en C.`,
  });

  // ------------------------------------------------------------------------------------------------------ el calor
  const hacia = p => Math.sign(p.a.t - p.b.t);
  const cuerpo = (K, x, o) => K.r(x - 52, 42, 104, 92, 'fn', 14) + K.t(x, 30, o.et, 's ta') + K.t(x, 98, `${o.t} °C`, 'B');
  XG.figura('flecha-calor', {
    ini: () => ({ d: 2 }), alto: () => 232, ms: 1200, pie: 'Mueve la flecha del calor.',
    manijas: () => [{ k: 'd', min: -1, max: 2, paso: 1, et: 'hacia dónde pasa el calor', rot: v => ['←', '=', '→', '?'][v.d + 1] }],
    ok: (v, p) => v.d === hacia(p), sol: p => ({ d: hacia(p) }),
    texto: p => (hacia(p) > 0 ? `El calor pasa de ${p.a.et} a ${p.b.et}` : hacia(p) < 0 ? `El calor pasa de ${p.b.et} a ${p.a.et}` : 'No pasa calor: están a la misma temperatura'),
    dib(v, K, p, f) {
      let h = cuerpo(K, 66, p.a) + cuerpo(K, 274, p.b);
      if (v.d === 1) h += K.l(124, 88, 214, 88, 'lg gr') + K.p([[216, 88], [200, 78], [200, 98]], 'fG');
      else if (v.d === -1) h += K.l(126, 88, 216, 88, 'lg gr') + K.p([[124, 88], [140, 78], [140, 98]], 'fG');
      else if (v.d === 0) h += K.t(170, 94, 'no pasa', 's tm');
      else h += K.t(170, 94, '¿?', 'B tm');
      return h + (f >= 1 ? K.t(170, 168, v.d === hacia(p) ? 'así va el calor' : 'así no va', `s ${v.d === hacia(p) ? 'to' : 'tg'}`) : '');
    },
    lee: (v, p) => (v.d === 1 ? `de ${p.a.et} a ${p.b.et}` : v.d === -1 ? `de ${p.b.et} a ${p.a.et}` : v.d === 0 ? 'no pasa calor' : ''),
    aviso: (v, p) => (v.d === 2 ? 'Mueve la flecha para responder.' : v.d === 0 ? 'Tienen temperaturas distintas: algo de calor pasa.' : hacia(p) === 0 ? 'Compara las dos temperaturas.' : 'Compara las temperaturas: el tamaño y el nombre no deciden.'),
    bien: (v, p) => (hacia(p) ? 'Va del más caliente al más frío.' : 'Con igual temperatura no hay paso de calor.'),
  });

  // ------------------------------------------------------------------------------------------------------ hasta empatar
  const medio = p => (p.a + p.b) / 2;
  XG.figura('temperatura-final', {
    ini: () => ({ t: 0 }), alto: () => 250, ms: 1500, pie: 'Mueve la temperatura de la mezcla.',
    manijas: () => [{ k: 't', min: 0, max: 100, paso: 5, et: 'temperatura final (°C)' }],
    ok: (v, p) => v.t === medio(p), sol: p => ({ t: medio(p) }),
    texto: p => `$(${p.a} + ${p.b}) \\div 2 = ${medio(p)}$ °C`,
    dib(v, K, p, f) { return vaso(K, 62, p.a, 'un vaso') + vaso(K, 170, p.b, 'otro igual') + K.t(116, 96, '+', 'B') + K.t(224, 96, '=', 'B') + vaso(K, 278, v.t, 'mezcla') + (f >= 1 ? K.t(170, 190, v.t === medio(p) ? 'quedaron parejos' : 'no es esa', `s ${v.t === medio(p) ? 'to' : 'tg'}`) : ''); },
    lee: v => `$${v.t}$ °C`,
    aviso: (v, p) => (v.t === p.a + p.b ? 'Las temperaturas no se suman: la mezcla no queda más caliente que el agua caliente.' : v.t > Math.max(p.a, p.b) || v.t < Math.min(p.a, p.b) ? 'La mezcla queda entre las dos temperaturas.' : v.t > medio(p) ? 'Quedó más cerca del vaso caliente, y son iguales.' : 'Quedó más cerca del vaso frío, y son iguales.'),
    bien: v => `Los dos vasos son iguales: quedan en la mitad, ${v.t} °C.`,
  });

  // ------------------------------------------------------------------------------------------------------ frases y renglones
  XG.frases('toca-moleculas', 'Toca todas las oraciones correctas.');
  XG.frases('toca-elementos', 'Toca todos los elementos.');
  XG.frases('toca-calor', 'Toca todas las oraciones correctas.');
  XG.renglones('nombra-atomos', { w: 112, x: 262 });
  XG.renglones('lee-formula', { w: 76, x: 272 });
  XG.renglones('que-sustancia', { w: 112, x: 262 });
  XG.renglones('separa-mezcla', { w: 100, x: 266 });
  XG.renglones('ordena-agitacion', { w: 108, x: 264 });
  XG.renglones('calor-o-temperatura', { w: 112, x: 262 });
  XG.ascensor('sube-atomos', 30, 1, ['Subió de más: revisa qué te piden contar.', 'Se quedó corto: revisa qué te piden contar.']);
  XG.ascensor('sube-grados', 100, 5, ['Quedó más caliente de lo que toca.', 'Quedó más frío de lo que toca.']);
})();
