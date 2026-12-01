// Aritmética · mundo «Fracciones» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde cero, con los
// ejercicios intercalados (`practica`). Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const barra = (K, x, y, w, h, d, n, cls = 'fa', desde = 0) => {
    let s = K.r(x, y, w, h, 'fc', 4);
    for (const i of rango(Math.min(n, d - desde))) s += K.r(x + (desde + i) * w / d, y, w / d, h, cls, 2);
    for (let i = 1; i < d; i++) s += K.l(x + i * w / d, y, x + i * w / d, y + h, 'lm');
    return s;
  };
  const torta = (K, x, y, r, d, n, cls = 'fg') => rango(d).map(i => K.sec(x, y, r, 90 - i * 360 / d, 90 - (i + 1) * 360 / d, i < n ? cls : 'fc')).join('');
  const pie = (K, v, y) => K.t(170, 24, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');

  // Una barra (el entero). v { d: partes, n: pintadas, mal: 1 = cortes disparejos, t, r }
  const entero = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n);
    if (N(v.mal)) {
      const c = [0, 50, 170, 215, 300];
      return pie(K, v, 140) + K.r(20, 50, 300, 52, 'fc', 4) + K.r(20, 50, 50, 52, 'ff', 2) + c.slice(1, -1).map(x => K.l(20 + x, 50, 20 + x, 102, 'lm')).join('');
    }
    return pie(K, v, 140) + barra(K, 20, 50, 300, 52, d, n, 'fa');
  };
  // Tortas: n porciones de 1/d, en las tortas que hagan falta. v { d, n, t, r }
  const tortas = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n), m = Math.max(1, Math.ceil(n / d));
    return pie(K, v, 168) + rango(m).map(i => torta(K, 170 + (i - (m - 1) / 2) * 76, 90, 34, d, Math.max(0, Math.min(d, n - i * d)))).join('');
  };
  // Objetos que se reparten en g grupos iguales y se toman k. v { total, g (0 = sueltos), k, t, r }
  const grupos = (v, K) => {
    const T = N(v.total), g = N(v.g), k = N(v.k), per = g ? T / g : 0, col = Math.ceil(per / 2);
    let h = pie(K, v, 168);
    for (const i of rango(T)) {
      let x = 170 + (i % 8 - 3.5) * 34, y = 62 + Math.floor(i / 8) * 32;
      if (g) { const q = Math.floor(i / per), j = i % per; x = 170 + (q - (g - 1) / 2) * (320 / g) + (j % col - (col - 1) / 2) * 22; y = 68 + Math.floor(j / col) * 28; }
      h += K.c(x, y, 9, i < k ? 'fg' : 'fc');
    }
    for (const q of rango(g)) h += K.r(170 + (q - (g - 1) / 2) * (320 / g) - col * 11 - 4, 52, col * 22 + 8, 62, q * per < k ? 'fn gr' : 'fn d', 10);
    return h;
  };
  // Recta de 0 a hi con cada unidad en d partes y k saltos. v { d, hi, k, t, r }
  const recta = (v, K) => {
    const d = N(v.d), T = d * N(v.hi), X = i => 24 + i * 292 / T, k = N(v.k);
    let h = pie(K, v, 144) + K.l(16, 82, 324, 82, 'gr');
    for (let i = 0; i <= T; i++) h += i % d ? K.l(X(i), 77, X(i), 87, 'lm') : K.l(X(i), 70, X(i), 94, '') + K.t(X(i), 114, i / d, 'b');
    for (const i of rango(k)) h += K.arc((X(i) + X(i + 1)) / 2, 74, (X(1) - X(0)) / 2, 180, 0, 'lg');
    return h + K.c(X(k), 82, 7, 'fG');
  };
  // Dos barras para comparar. v { a, b: numerador y partes de arriba; c, e: de abajo; t, r }
  const dos = (v, K) => pie(K, v, 168) + barra(K, 76, 46, 244, 34, Math.max(1, N(v.b)), N(v.a), 'fa') + barra(K, 76, 100, 244, 34, Math.max(1, N(v.e)), N(v.c), 'fg') +
    K.t(40, 68, v.la || '', 'b ta') + K.t(40, 122, v.lc || '', 'b tg');
  // Suma sobre la misma barra: a partes y luego b. Si no caben, siguen en otra barra. v { d, a, b, t, r }
  const junta = (v, K) => {
    const d = Math.max(1, N(v.d)), a = N(v.a), b = N(v.b);
    let h = pie(K, v, 168) + barra(K, 20, 50, 300, 34, d, a, 'fa') + K.r(20 + a * 300 / d, 50, Math.max(0, Math.min(b, d - a)) * 300 / d, 34, 'fg', 2);
    if (a + b > d) h += barra(K, 20, 100, 300, 34, d, a + b - d, 'fg');
    return h;
  };
  // Rectángulo: c columnas (a pintadas) y f filas (b pintadas dentro de las columnas). v { c, a, f, b, t, r }
  const area = (v, K) => {
    const c = Math.max(1, N(v.c)), f = Math.max(1, N(v.f)), a = N(v.a), b = N(v.b), W = 240 / c, H = 100 / f;
    let h = pie(K, v, 172) + K.r(50, 40, 240, 100, 'fc', 2) + K.r(50, 40, a * W, 100, 'fa', 2) + K.r(50, 40, a * W, b * H, 'fg', 2);
    for (let i = 1; i < c; i++) h += K.l(50 + i * W, 40, 50 + i * W, 140, 'lm');
    for (let i = 1; i < f; i++) h += K.l(50, 40 + i * H, 290, 40 + i * H, 'lm');
    return h;
  };
  // Cuántas veces cabe: L unidades cortadas en d, y k bloques de s partes. v { d, L, s, k, t, r }
  const cabe = (v, K) => {
    const d = Math.max(1, N(v.d)), L = N(v.L), s = Math.max(1, N(v.s)), k = N(v.k), u = 300 / (d * L);
    let h = pie(K, v, 156) + barra(K, 20, 42, 300, 30, d * L, 0);
    for (let i = 0; i <= L; i++) h += K.l(20 + i * d * u, 36, 20 + i * d * u, 78, '') + K.t(20 + i * d * u, 94, i, 's tm');
    for (const i of rango(k)) h += K.r(20 + i * s * u + 1, 104, s * u - 2, 24, i % 2 ? 'fa' : 'fg', 4);
    return h;
  };
  // Una cantidad partida en d partes de `cada`; n tomadas. Abajo, lo que quedó partido en e partes (m tomadas).
  // v { d, n, cada, e, m, t, r }
  const todo = (v, K) => {
    const d = Math.max(1, N(v.d)), n = N(v.n), cada = N(v.cada), e = N(v.e), m = N(v.m);
    let h = pie(K, v, 168) + barra(K, 20, 44, 300, 34, d, n, 'fa');
    if (cada) h += rango(d).map(i => K.t(20 + (i + 0.5) * 300 / d, 66, cada, 's')).join('');
    if (e) {
      const x = 20 + n * 300 / d, w = 320 - x;
      h += K.l(x, 80, x, 98, 'lm d') + K.l(320, 80, 320, 98, 'lm d') + barra(K, x, 100, w, 30, e, m, 'fg');
      if (cada) h += rango(e).map(i => K.t(x + (i + 0.5) * w / e, 120, N((d - n) * cada / e), 's')).join('');
    }
    return h;
  };
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 184) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ============================================================================================= 1 · qué es una fracción
  xpLec('ari-fracciones-1', [
    ['Desde cero: partir en partes iguales',
      mira(entero, 'Empecemos con algo de todos los días: una **panela** que se reparte.', { d: 1, n: 0, mal: 0, t: '', r: '' }, [
        ['Esta barra es una panela entera. A lo entero lo llamamos «el entero» o «la unidad».', { t: 'una panela entera' }],
        ['Si la partes en dos pedazos del mismo tamaño, cada uno es una mitad.', { d: 2, n: 1, t: 'una mitad', r: '1/2' }],
        ['En cuatro pedazos iguales, cada uno se llama un cuarto.', { d: 4, t: 'un cuarto', r: '1/4' }],
        ['Mira estos cortes: los pedazos salieron de tamaños distintos.', { mal: 1, t: 'pedazos disparejos', r: '' }],
        ['Aquí ninguno es «un cuarto», aunque sean cuatro: para nombrarlos, deben ser iguales.', { r: 'no son cuartos' }],
        ['Regla de oro: una fracción nombra pedazos iguales de un entero.', { mal: 0, d: 3, n: 1, t: 'un tercio', r: '1/3' }],
      ], 'Fracción: pedazos del mismo tamaño en que se partió un entero.'),
      xpHaz('dibujo', 'Parte la panela en **cuatro** pedazos iguales y deja pintado uno.', { dib: entero, v: { d: 1, n: 0, mal: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('d', 1, 8, 'pedazos'), sl('n', 0, 8, 'pintados')], metas: { d: 4, n: 1 }, pista: 'Primero decide en cuántos pedazos iguales; después cuántos se pintan.' }, 'Un cuarto: se parte en cuatro y se toma uno.')],
    ['Arriba y abajo',
      mira(entero, 'Una fracción se escribe con dos números, uno **arriba** y otro **abajo** de una raya.', { d: 1, n: 0, mal: 0, t: '', r: '' }, [
        ['Partimos la barra en 7 pedazos iguales. Ese 7 va abajo.', { d: 7, t: 'abajo: en cuántas partes', r: '?/7' }],
        ['El número de abajo se llama denominador: dice de qué tamaño es cada pedazo.', { r: 'denominador: 7' }],
        ['Pintamos 4 pedazos. Ese 4 va arriba.', { n: 4, t: 'arriba: cuántas se toman', r: '4/7' }],
        ['El de arriba se llama numerador: cuenta cuántos pedazos tomamos.', { r: 'numerador: 4' }],
        ['4/7 se lee «cuatro séptimos». Así: medios, tercios, cuartos, quintos, sextos.', { t: 'cuatro séptimos' }],
        ['Si abajo hay un número grande, los pedazos son más pequeños.', { d: 10, n: 1, t: 'un décimo es pequeño', r: '1/10' }],
      ], 'Abajo: en cuántas partes iguales. Arriba: cuántas se toman.'),
      xpHaz('casillas', 'Escribe la fracción de cada caso: **arriba** lo tomado y **abajo** el total de pedazos iguales.',
        { filas: [{ tex: '$\\text{3 de 7 pedazos}$', r: '3/7' }, { tex: '$\\text{2 de 9 pedazos}$', r: '2/9' }], fichas: ['3/7', '7/3', '2/9', '9/2', '7/9'], pista: 'El número de pedazos en que se partió todo va abajo.' }, 'Primero abajo el total, arriba lo tomado.')],
    ['Una parte de un grupo',
      mira(grupos, 'El entero no tiene que ser una sola cosa: también puede ser un **grupo** de objetos.', { total: 15, g: 0, k: 0, t: '', r: '' }, [
        ['Tienes 15 botones. Todo el grupo es el entero.', { t: '15 botones', r: 'el entero' }],
        ['Para sacar dos tercios, primero repartimos los botones en 3 grupos iguales.', { g: 3, t: 'tres grupos iguales', r: '15 ÷ 3 = 5' }],
        ['Cada grupo es un tercio y tiene 5 botones.', { k: 5, t: 'un tercio', r: '1/3 de 15 = 5' }],
        ['Dos tercios son dos grupos: 10 botones.', { k: 10, t: 'dos tercios', r: '2/3 de 15 = 10' }],
        ['También sirve contar clases: si hay 10 botones azules de 15, son 10/15 del grupo.', { g: 0, t: 'azules del total', r: '10/15' }],
        ['Ojo: abajo va siempre el total del grupo, no los que faltan.', { t: 'abajo, el total' }],
      ], 'Parte de un grupo: reparte en grupos iguales y toma los que pide el numerador.'),
      mira(grupos, 'Paso a paso: un grupo con **dos clases** de cosas. La pregunta es cuál fracción es cada clase.', { total: 10, g: 0, k: 0, t: '', r: '' }, [
        ['En una finca hay 7 gallinas y 3 patos. Todos juntos son el grupo.', { t: '7 gallinas y 3 patos', r: '7 + 3 = 10' }],
        ['Abajo va el total de animales, que es diez.', { r: 'abajo: 10' }],
        ['Para las gallinas, arriba van las gallinas: siete.', { k: 7, t: 'las gallinas', r: '7/10' }],
        ['Para los patos, arriba van los patos: tres.', { t: 'los patos: los otros 3', r: '3/10' }],
        ['Juntas, las dos fracciones completan el grupo: diez décimos.', { k: 10, t: 'todo el grupo', r: '7/10 y 3/10' }],
      ], 'Arriba la clase que se pregunta; abajo, todo el grupo.'),
      xpHaz('casillas', 'En una caja hay **24** colores. Reparte en grupos iguales y toma lo que pide cada fracción.',
        { filas: [{ tex: '$\\tfrac{1}{4}\\text{ de }24$', r: '6' }, { tex: '$\\tfrac{3}{4}\\text{ de }24$', r: '18' }], fichas: ['6', '18', '4', '8', '21'], pista: 'Halla primero cuánto tiene un grupo.' }, 'Un grupo tiene 6; tres grupos, 18.')],
    ['La fracción en la recta',
      mira(recta, 'Las fracciones también son **puntos** de una recta numérica, entre los números enteros.', { d: 3, hi: 2, k: 0, t: '', r: '' }, [
        ['Una recta con los enteros 0, 1 y 2. Cada unidad está partida en 3.', { t: 'tercios en la recta' }],
        ['Del 0 damos un salto de un tercio.', { k: 1, r: '1/3' }],
        ['Con dos saltos llegamos a dos tercios.', { k: 2, r: '2/3' }],
        ['Con tres saltos completamos el 1: tres tercios son un entero.', { k: 3, r: '3/3 = 1' }],
        ['Podemos seguir: cuatro tercios quedan pasado el 1.', { k: 4, r: '4/3' }],
        ['Cada salto es igual. El de arriba cuenta saltos; el de abajo, su tamaño.', { k: 5, t: 'cinco saltos de un tercio', r: '5/3' }],
      ], 'En la recta: parte cada unidad en las partes de abajo y salta las veces de arriba.', 164),
      xpHaz('dibujo', 'Cada unidad está en **cuartos**. Lleva el punto a $\\tfrac{5}{4}$.', { dib: recta, v: { d: 4, hi: 2, k: 0, t: '', r: '' }, alto: 200,
        manijas: [sl('k', 0, 8, 'saltos de un cuarto')], metas: { k: 5 }, pista: 'Cuenta saltos desde el 0, sin detenerte en el 1.' }, 'Cinco cuartos: un entero y un cuarto más.')],
    ['Más de un entero',
      mira(tortas, '¿Qué pasa si el numerador es **mayor** que el denominador? Hacen falta más tortas.', { d: 3, n: 2, t: '', r: '' }, [
        ['Dos tercios de torta: menos que una torta. Se llama fracción propia.', { t: 'propia: menos de 1', r: '2/3' }],
        ['Tres tercios completan una torta. Eso es igual a 1.', { n: 3, t: 'igual a un entero', r: '3/3 = 1' }],
        ['Con cuatro tercios ya se necesita una segunda torta.', { n: 4, t: 'más de un entero', r: '4/3' }],
        ['Siete tercios llenan dos tortas y sobra un tercio.', { n: 7, t: 'siete tercios', r: '7/3' }],
        ['Si arriba es mayor que abajo, se llama fracción impropia.', { t: 'impropia: más de 1' }],
        ['Compara: arriba menor, menos de 1; iguales, 1; arriba mayor, más de 1.', { r: '2/3, 3/3, 7/3' }],
      ], 'Propia: menos de 1. Igual: vale 1. Impropia: más de 1.', 184),
      xpHaz('casillas', '¿Cuántos **enteros** son estas fracciones?', { filas: [{ tex: '$\\tfrac{4}{4}$', r: '1' }, { tex: '$\\tfrac{10}{5}$', r: '2' }, { tex: '$\\tfrac{9}{3}$', r: '3' }], fichas: ['1', '2', '3', '5', '4'], pista: 'Cada entero necesita tantos pedazos como diga el número de abajo.' }, 'Se cuenta cuántos grupos completos caben.')],
    ['Número mixto',
      mira(tortas, 'Una impropia se puede decir de otra forma: **enteros y un pedazo**. Eso es un número mixto.', { d: 4, n: 9, t: '', r: '' }, [
        ['Aquí hay nueve cuartos: nueve porciones de un cuarto.', { t: 'nueve cuartos', r: '9/4' }],
        ['Con cuatro porciones se llena una torta. Con ocho, dos.', { t: 'dos tortas llenas', r: '4 + 4 = 8' }],
        ['Sobra una porción. En total: dos enteros y un cuarto.', { t: 'dos enteros y un cuarto', r: '2 1/4' }],
        ['Se escribe el entero grande y la fracción al lado: 2 1/4.', { r: '9/4 = 2 1/4' }],
        ['Al revés: tres enteros y dos quintos son tres veces cinco, más dos.', { d: 5, n: 17, t: '3 enteros y 2 quintos', r: '3 · 5 + 2 = 17' }],
        ['O sea, 17 quintos. Se multiplica el entero por el de abajo y se suma el de arriba.', { r: '3 2/5 = 17/5' }],
      ], 'Mixto a impropia: entero por denominador, más numerador.', 184),
      xpHaz('casillas', 'Pasa de una forma a la otra.', { filas: [{ tex: '$\\tfrac{10}{3}$', r: '3 y 1/3' }, { tex: '$2\\,\\tfrac{3}{7}$', r: '17/7' }], fichas: ['3 y 1/3', '1 y 3/3', '17/7', '5/7', '13/7'], pista: 'En la primera forma grupos de tres; en la segunda, multiplica y suma.' }, '10 tercios son 3 grupos y sobra 1; 2 · 7 + 3 = 17.')],
    ['Errores comunes',
      mira(entero, 'Cuatro tropiezos típicos. Míralos una vez para **no caer** en ellos.', { d: 5, n: 2, mal: 0, t: '', r: '' }, [
        ['Error 1: contar lo no pintado. Aquí se pintaron 2 de 5, no 3.', { t: 'lo que se pide', r: '2/5, no 3/5' }],
        ['Error 2: comparar pintados con sin pintar. 2 de 3 no es la fracción del entero.', { r: '2/3 está mal' }],
        ['Abajo va el total de partes: aquí 5, no las que sobran.', { t: 'abajo: todas las partes', r: '2/5' }],
        ['Error 3: pedazos desiguales. Si no son iguales, no hay fracción que valga.', { mal: 1, t: 'cortes disparejos', r: 'no vale' }],
        ['Error 4: leer al revés. 5/4 es más de 1, 4/5 es menos de 1.', { mal: 0, d: 5, n: 4, t: '4/5 es menos de 1', r: '5/4 no es 4/5' }],
      ], 'Antes de escribir: ¿son iguales los pedazos? ¿cuántos hay en total? ¿cuántos se piden?'),
      xpHaz('casillas', 'En una canasta hay 7 aguacates y 4 limones. Fracción **de la canasta** que es cada fruta.',
        { filas: [{ tex: '$\\text{aguacates}$', r: '7/11' }, { tex: '$\\text{limones}$', r: '4/11' }], fichas: ['7/11', '4/11', '7/4', '4/7', '1/11'], pista: 'El entero es la canasta completa: cuenta todas las frutas.' }, 'Abajo va el total de frutas: 11.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'En un salón de **28** estudiantes, $\\tfrac{4}{7}$ usan gafas. Mueve la perilla hasta cuántos son.', { dib: (v, K) => grupos({ total: 28, g: 0, k: v.k, t: '28 estudiantes', r: '' }, K), v: { k: 0 }, alto: 232,
        manijas: [sl('k', 0, 28, 'con gafas')], metas: { k: 16 }, pista: 'Parte 28 en 7 grupos iguales y toma cuatro.' }, '28 ÷ 7 = 4 y 4 · 4 = 16 estudiantes.')],
  ], 'Fracción: partes iguales de un entero, en una torta, un grupo o la recta.');

  // ============================================================================================= 2 · equivalentes y comparar
  xpLec('ari-fracciones-2', [
    ['Desde cero: la misma cantidad, otro nombre',
      xpMira('barras', 'Dos fracciones distintas pueden decir **exactamente la misma cantidad**.', {}, [
        ['Media panela: una parte de dos.', { barras: [{ n: 1, d: 2, label: '1/2' }] }],
        ['Ahora la misma panela en cuatro: tomamos dos. Ocupa lo mismo.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }] }],
        ['Y en ocho partes tomamos cuatro. Sigue llegando al mismo punto.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }] }],
        ['Las tres son la misma cantidad: las llamamos fracciones equivalentes.', { barras: [{ n: 1, d: 2, label: '1/2' }, { n: 2, d: 4, label: '2/4' }, { n: 4, d: 8, label: '4/8' }] }],
        ['Cambiaron el número de pedazos y su tamaño, pero no lo que se come.', { barras: [{ n: 4, d: 8, label: '4/8' }] }],
        ['Pregunta que vas a aprender a responder: ¿cómo saber si dos son equivalentes?', { barras: [{ n: 1, d: 3, label: '1/3' }, { n: 2, d: 6, label: '2/6' }] }],
      ], 'Equivalentes: distinto nombre, la misma cantidad.'),
      xpHaz('barras', 'Corta la barra en **12** partes y llénala hasta valer lo mismo que $\\tfrac{5}{6}$.', { meta: [5, 6], dpide: 12, cortar: true, d: 6, n: 0, pista: 'Cada sexto se vuelve dos pedazos más pequeños.' }, '5/6 es lo mismo que 10/12.')],
    ['Partir más fino: amplificar',
      mira(dos, 'Si cortas **cada pedazo** en varias partes iguales, la cantidad no cambia. Eso se llama amplificar.', { a: 4, b: 9, c: 4, e: 9, la: '4/9', lc: '4/9', t: '', r: '' }, [
        ['Arriba y abajo tenemos 4 pedazos de 9: la misma barra.', { t: 'cuatro novenos' }],
        ['En la de abajo cortamos cada noveno en 3. Ahora hay 27 pedazos.', { c: 12, e: 27, lc: '?', t: 'cada pedazo en 3', r: '9 · 3 = 27' }],
        ['Y los pintados también se partieron en 3: ahora son 12.', { lc: '12/27', r: '4 · 3 = 12' }],
        ['4/9 y 12/27 ocupan lo mismo.', { r: '4/9 = 12/27' }],
        ['Regla: multiplicar arriba y abajo por el mismo número no cambia el valor.', { t: 'misma cantidad', r: '× 3 y × 3' }],
        ['Sumar el mismo número arriba y abajo sí cambia el valor: eso no es amplificar.', { c: 7, e: 12, lc: '7/12', t: 'sumar 3 no sirve', r: '7/12 ≠ 4/9' }],
      ], 'Amplificar: arriba y abajo se multiplican por el mismo número.'),
      xpHaz('casillas', 'Amplifica: arriba va multiplicado por lo mismo que abajo.', { filas: [{ tex: '$\\tfrac{1}{3}$ con 12 abajo', r: '4/12' }, { tex: '$\\tfrac{3}{7}$ con 35 abajo', r: '15/35' }], fichas: ['4/12', '15/35', '10/12', '31/35', '3/12'], pista: 'Mira por cuánto se multiplicó el de abajo.' }, '1 · 4 = 4 y 3 · 5 = 15.')],
    ['Juntar pedazos: simplificar',
      mira(dos, 'Lo contrario: **agrupar** pedazos para que haya menos, pero más grandes. Eso es simplificar.', { a: 16, b: 28, c: 16, e: 28, la: '16/28', lc: '16/28', t: '', r: '' }, [
        ['16 de 28 pedazos pintados: son muchos pedacitos.', { t: 'dieciséis de veintiocho' }],
        ['Juntamos los pedazos de a dos. Quedan 14 bloques.', { c: 8, e: 14, lc: '8/14', t: 'bloques de 2', r: '28 ÷ 2 = 14' }],
        ['De ellos, 8 están pintados.', { r: '16 ÷ 2 = 8' }],
        ['Con bloques de 4: quedan 7 bloques y 4 pintados.', { c: 4, e: 7, lc: '4/7', t: 'bloques de 4', r: '16/28 = 4/7' }],
        ['Divides arriba y abajo por el mismo número, que debe dividir exacto a los dos.', { t: 'dividir arriba y abajo', r: '÷ 4 y ÷ 4' }],
      ], 'Simplificar: dividir arriba y abajo por el mismo número, sin dejar residuo.'),
      xpHaz('casillas', 'Divide arriba y abajo por el número indicado.', { filas: [{ tex: '$\\tfrac{12}{15}$ entre 3', r: '4/5' }, { tex: '$\\tfrac{10}{14}$ entre 2', r: '5/7' }], fichas: ['4/5', '5/7', '9/12', '8/12', '6/7'], pista: 'Haz la división por separado arriba y abajo.' }, '12 ÷ 3 = 4, 15 ÷ 3 = 5.')],
    ['La forma más simple',
      mira(dos, 'Seguimos dividiendo hasta que ningún número, salvo el **1**, divida a los dos.', { a: 30, b: 54, c: 30, e: 54, la: '30/54', lc: '30/54', t: '', r: '' }, [
        ['Queremos la forma más simple de 30/54.', { t: 'treinta cincuenta y cuatroavos' }],
        ['Vamos a dividir arriba y abajo varias veces, mientras se pueda hacer sin que sobre nada.', { t: 'dividir por partes' }],
        ['Los dos son pares: dividimos entre 2.', { c: 15, e: 27, lc: '15/27', r: '30/54 = 15/27' }],
        ['15 y 27 se dividen entre 3.', { c: 5, e: 9, lc: '5/9', r: '15/27 = 5/9' }],
        ['5 y 9 no comparten ningún divisor mayor que 1: terminamos.', { t: 'forma irreducible', r: '5/9' }],
        ['Atajo: dividir una sola vez por el mayor número que sirva, aquí el 6.', { r: '30 ÷ 6 = 5' }],
        ['Esta se llama fracción irreducible: ya no se puede reducir más.', { t: 'ya no se puede más' }],
      ], 'Irreducible: arriba y abajo solo comparten el 1.'),
      xpHaz('casillas', 'Simplifica hasta el final.', { filas: [{ tex: '$\\tfrac{18}{24}$', r: '3/4' }, { tex: '$\\tfrac{21}{49}$', r: '3/7' }], fichas: ['3/4', '3/7', '9/12', '6/8', '7/3'], pista: 'Busca el número más grande que divide a los dos.' }, '18 y 24 entre 6; 21 y 49 entre 7.')],
    ['Comparar con el mismo tamaño',
      mira(dos, '¿Cuál es mayor: 4/9 o 5/12? Primero hacemos que los pedazos sean **del mismo tamaño**.', { a: 4, b: 9, c: 5, e: 12, la: '4/9', lc: '5/12', t: '', r: '' }, [
        ['Los pedazos son de tamaños distintos: no se pueden contar juntos.', { t: 'tamaños distintos' }],
        ['36 se divide exacto entre 9 y entre 12.', { t: 'partes de 36', r: '36 sirve para las dos' }],
        ['4/9 amplificado por 4 es 16/36.', { a: 16, b: 36, la: '16/36', r: '4/9 = 16/36' }],
        ['5/12 amplificado por 3 es 15/36.', { c: 15, e: 36, lc: '15/36', r: '5/12 = 15/36' }],
        ['Ahora los pedazos son iguales: 16 es más que 15.', { t: 'se cuentan', r: '16/36 > 15/36' }],
        ['Por eso 4/9 es mayor que 5/12. El signo > se lee «mayor que».', { r: '4/9 > 5/12' }],
        ['Y el signo < se lee «menor que»: la punta señala siempre a la más pequeña.', { r: '5/12 < 4/9' }],
      ], 'Con el mismo tamaño de pedazo, gana la que tenga más pedazos.'),
      mira(dos, 'Paso a paso: buscar una fracción **en medio** de dos que parecen vecinas.', { a: 1, b: 5, c: 2, e: 5, la: '1/5', lc: '2/5', t: '', r: '' }, [
        ['Entre 1/5 y 2/5 no parece haber ningún quinto.', { t: 'nada en medio', r: '1/5 y 2/5' }],
        ['Cortamos cada quinto en dos: ahora son décimos.', { a: 2, b: 10, c: 4, e: 10, la: '2/10', lc: '4/10', r: '2/10 y 4/10' }],
        ['Entre 2 y 4 décimos aparece 3 décimos.', { c: 3, lc: '3/10', t: 'en medio', r: '3/10' }],
        ['Entonces 1/5 es menor que 3/10, y 3/10 es menor que 2/5.', { r: '1/5 < 3/10 < 2/5' }],
        ['Si todavía no aparece un hueco, corta más fino todavía.', { t: 'más partes, más huecos' }],
      ], 'Para meter una fracción en medio, usa pedazos más pequeños.'),
      xpHaz('casillas', 'Pon la fracción **mayor** de cada pareja. Pista: pasa las dos a doceavos.', { filas: [{ tex: '$\\tfrac{3}{4}\\text{ o }\\tfrac{5}{12}$', r: '3/4' }, { tex: '$\\tfrac{2}{3}\\text{ o }\\tfrac{7}{12}$', r: '2/3' }], fichas: ['3/4', '5/12', '2/3', '7/12'], pista: 'En doceavos: ¿cuántos vale cada una?' }, '3/4 = 9/12 y 2/3 = 8/12.')],
    ['Comparar con la mitad',
      mira(dos, 'A veces no hace falta calcular. Mira de qué lado de **la mitad** cae cada una.', { a: 4, b: 9, c: 6, e: 11, la: '4/9', lc: '6/11', t: '', r: '' }, [
        ['¿Cuántos novenos son la mitad? Cuatro y medio. Así que 4/9 queda antes.', { t: '4/9 es menos que 1/2', r: '4 es menos que 4.5' }],
        ['¿Y 6/11? La mitad son 5 y medio onceavos: 6 es más.', { t: '6/11 es más que 1/2', r: '6 es más que 5.5' }],
        ['Entonces 4/9 es menor que 6/11, sin sacar denominador común.', { r: '4/9 < 6/11' }],
        ['Otro atajo: mismo número arriba. Cinco pedazos de cuáles son más grandes.', { a: 5, b: 9, c: 5, e: 11, la: '5/9', lc: '5/11', t: 'mismo numerador', r: '' }],
        ['Los novenos son más grandes que los onceavos: 5/9 gana.', { r: '5/9 > 5/11' }],
        ['Con el numerador igual, el denominador menor es la fracción mayor.', { t: 'menos partes, más grandes' }],
      ], 'Mitad como referencia; con igual numerador, gana el denominador menor.'),
      xpHaz('casillas', 'Pon la fracción **menor** de cada pareja.', { filas: [{ tex: '$\\tfrac{3}{10}\\text{ o }\\tfrac{4}{7}$', r: '3/10' }, { tex: '$\\tfrac{6}{13}\\text{ o }\\tfrac{6}{17}$', r: '6/17' }], fichas: ['3/10', '4/7', '6/13', '6/17'], pista: 'La primera con la mitad; la segunda, por el tamaño del pedazo.' }, '3/10 está antes de la mitad; los diecisieteavos son más pequeños.')],
    ['Errores comunes',
      mira(dos, 'Tres errores que engañan a cualquiera. Míralos **con la barra**.', { a: 1, b: 3, c: 2, e: 4, la: '1/3', lc: '2/4', t: '', r: '' }, [
        ['Sumar 1 arriba y abajo: 1/3 se vuelve 2/4.', { t: 'sumar no es amplificar' }],
        ['Las barras no miden lo mismo: 1/3 no es igual a 2/4.', { r: '1/3 ≠ 2/4' }],
        ['Error 2: «mayor número abajo, mayor fracción». 1/12 es más pequeña que 1/5.', { a: 1, b: 12, c: 1, e: 5, la: '1/12', lc: '1/5', t: 'pedazos más chicos', r: '1/12 < 1/5' }],
        ['Error 3: simplificar solo arriba. 6/10 no es 3/10.', { a: 6, b: 10, c: 3, e: 10, la: '6/10', lc: '3/10', t: 'solo arriba: mal', r: '' }],
        ['Hay que dividir los dos: 6/10 es 3/5.', { c: 3, e: 5, lc: '3/5', r: '6/10 = 3/5' }],
        ['Prueba rápida: una fracción y su versión simplificada deben ocupar lo mismo en la barra.', { t: 'comprueba con la barra' }],
      ], 'Lo que haces arriba, lo haces abajo, y siempre multiplicando o dividiendo.'),
      xpHaz('casillas', 'Pon la fracción que de verdad es igual.', { filas: [{ tex: '$\\tfrac{4}{14}$', r: '2/7' }, { tex: '$\\tfrac{5}{6}$', r: '15/18' }], fichas: ['2/7', '15/18', '2/14', '8/9', '4/7'], pista: 'Divide o multiplica arriba y abajo por lo mismo.' }, '4/14 entre 2; 5/6 por 3.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Nora leyó $\\tfrac{7}{10}$ de un libro y Julio $\\tfrac{5}{8}$ del mismo. Pasa los dos a cuarentavos.', { filas: [{ tex: '$\\tfrac{7}{10}$', r: '28/40' }, { tex: '$\\tfrac{5}{8}$', r: '25/40' }], fichas: ['28/40', '25/40', '37/40', '35/40', '30/40'], pista: 'Cuántas veces cabe 10 en 40, y cuántas 8.' }, 'Nora leyó más: 28 contra 25 de 40.')],
  ], 'Equivalentes: multiplicar o dividir arriba y abajo. Para comparar, pedazos del mismo tamaño.');

  // ============================================================================================= 3 · sumar y restar
  xpLec('ari-fracciones-3', [
    ['Desde cero: juntar pedazos iguales',
      mira(junta, 'Sumar es **juntar**. Con fracciones se juntan pedazos del mismo tamaño y se cuentan.', { d: 11, a: 0, b: 0, t: '', r: '' }, [
        ['Una barra de 11 cuadros: cada cuadro es un onceavo.', { t: 'onceavos' }],
        ['Primero tomamos 2 cuadros.', { a: 2, r: '2/11' }],
        ['Luego otros 5, del mismo tamaño.', { b: 5, r: '2/11 + 5/11' }],
        ['En total hay 7 cuadros pintados.', { t: 'se cuentan los cuadros', r: '2/11 + 5/11 = 7/11' }],
        ['El 11 de abajo no cambia: solo dice el tamaño del cuadro.', { r: 'abajo queda 11' }],
        ['Es como contar frutas: 2 mangos más 5 mangos son 7 mangos.', { t: '2 + 5 = 7 onceavos' }],
        ['Las frutas del mismo tipo se cuentan juntas; los pedazos del mismo tamaño también.', { r: 'mismo tipo, mismo tamaño' }],
      ], 'Mismo tamaño de pedazo: se suman los de arriba y el de abajo no cambia.'),
      xpHaz('dibujo', 'Pinta primero $\\tfrac{5}{12}$ (azul) y después $\\tfrac{4}{12}$ (amarillo).', { dib: junta, v: { d: 12, a: 0, b: 0, t: '', r: '' }, alto: 256,
        manijas: [sl('a', 0, 12, 'primero'), sl('b', 0, 12, 'después')], metas: { a: 5, b: 4 }, pista: 'Cada perilla cuenta cuadros de la barra de doce.' }, 'Juntos son 9 de los 12 cuadros.')],
    ['Sumar y restar con el mismo abajo',
      mira(junta, 'Restar es **quitar**: de lo que hay, se sacan pedazos del mismo tamaño.', { d: 8, a: 7, b: 0, t: '', r: '' }, [
        ['Quedaron 7 octavos de una torta.', { t: 'hay 7 octavos', r: '7/8' }],
        ['Alguien come 2 octavos.', { a: 5, t: 'quitamos 2', r: '7/8 − 2/8' }],
        ['Al final quedan 5 octavos.', { r: '7/8 − 2/8 = 5/8' }],
        ['Si sumas y pasas del entero, el resultado es una impropia.', { a: 6, b: 5, t: 'más de un entero', r: '6/8 + 5/8 = 11/8' }],
        ['11 octavos son 1 entero y 3 octavos.', { r: '11/8 = 1 3/8' }],
        ['Siempre mira primero que los de abajo sean iguales.', { t: 'mismo abajo, listo' }],
        ['Si no lo son, todavía no se puede operar: toca igualarlos, como verás enseguida.', { t: 'primero igualar' }],
      ], 'Con el mismo denominador: se suman o restan los numeradores.'),
      xpHaz('casillas', 'Cuenta pedazos del mismo tamaño.', { filas: [{ tex: '$\\tfrac{9}{13} - \\tfrac{4}{13}$', r: '5/13' }, { tex: '$\\tfrac{5}{7} + \\tfrac{3}{7}$', r: '8/7' }], fichas: ['5/13', '8/7', '13/13', '8/14', '5/26'], pista: 'El número de abajo no se toca.' }, '9 − 4 = 5 y 5 + 3 = 8.')],
    ['Pedazos distintos no se suman',
      mira(dos, '¿Y si los pedazos tienen **tamaños distintos**? No se pueden contar todavía.', { a: 1, b: 2, c: 1, e: 5, la: '1/2', lc: '1/5', t: '', r: '' }, [
        ['Media barra y un quinto de barra: tamaños diferentes.', { t: 'tamaños distintos' }],
        ['Decir «2 pedazos» no dice cuánto hay.', { r: '¿dos qué?' }],
        ['Cortamos cada medio en 5: ahora hay décimos.', { a: 5, b: 10, la: '5/10', t: 'ahora en décimos', r: '1/2 = 5/10' }],
        ['Cada quinto en 2: también décimos.', { c: 2, e: 10, lc: '2/10', r: '1/5 = 2/10' }],
        ['Ya son del mismo tamaño: 5 más 2 son 7 décimos.', { r: '5/10 + 2/10 = 7/10' }],
        ['A ese tamaño que sirve a las dos lo llamamos denominador común.', { t: 'denominador común: 10' }],
      ], 'Primero se igualan los tamaños; después se suman.'),
      xpHaz('barras', 'Corta en **6** partes y llena lo que vale $\\tfrac{1}{3}$: así se prepara para sumarlo con sextos.', { meta: [1, 3], dpide: 6, cortar: true, d: 3, n: 0, pista: 'Cada tercio son dos sextos.' }, '1/3 es 2/6.')],
    ['El denominador común más pequeño',
      mira(dos, '¿Qué tamaño conviene? El **más pequeño** número que se divide exacto entre los dos.', { a: 3, b: 10, c: 1, e: 4, la: '3/10', lc: '1/4', t: '', r: '' }, [
        ['Queremos sumar 3/10 y 1/4.', { t: 'diez y cuatro' }],
        ['Múltiplos de 10: 10, 20, 30, 40.', { r: '10, 20, 30, 40' }],
        ['Múltiplos de 4: 4, 8, 12, 16, 20.', { r: '4, 8, 12, 16, 20' }],
        ['El primero que aparece en las dos listas es 20.', { r: 'común: 20' }],
        ['Ahora 3/10 es 6/20 y 1/4 es 5/20.', { a: 6, b: 20, c: 5, e: 20, la: '6/20', lc: '5/20', r: '6/20 y 5/20' }],
        ['El 40 también sirve, pero hace cuentas más largas.', { t: '20 es el más pequeño' }],
        ['Para dos números sin nada en común, como 4 y 7, el más pequeño es su producto: 28.', { t: '4 y 7 comparten 28' }],
      ], 'Denominador común más pequeño: el primer múltiplo que comparten los dos.'),
      xpHaz('casillas', '¿Cuál es el denominador común **más pequeño**?', { filas: [{ tex: '$\\tfrac{1}{6}\\text{ y }\\tfrac{1}{10}$', r: '30' }, { tex: '$\\tfrac{1}{9}\\text{ y }\\tfrac{1}{12}$', r: '36' }], fichas: ['30', '36', '60', '108', '16'], pista: 'Escribe los múltiplos del mayor y busca el primero que sirva para el otro.' }, '30 y 36 son los primeros que comparten.')],
    ['Sumar y restar con distintos',
      mira(junta, 'Ahora el proceso completo: **igualar, operar y revisar**.', { d: 20, a: 0, b: 0, t: '', r: '' }, [
        ['Pintamos 6 veinteavos, que valen 3/10.', { a: 6, t: '3/10 son 6/20', r: '6/20' }],
        ['Añadimos 5 veinteavos, que valen 1/4.', { b: 5, t: '1/4 son 5/20', r: '6/20 + 5/20' }],
        ['En total, 11 veinteavos.', { r: '3/10 + 1/4 = 11/20' }],
        ['Para restar se hace igual: 4/5 menos 1/3. El común es 15.', { d: 15, a: 12, b: 0, t: '4/5 son 12/15', r: '12/15' }],
        ['Quitamos 1/3, que son 5 quinceavos.', { a: 7, t: 'quitamos 5/15', r: '12/15 − 5/15' }],
        ['Contamos lo que sobra: quedan 7 quinceavos.', { r: '4/5 − 1/3 = 7/15' }],
      ], 'Igualar los de abajo, y luego sumar o restar los de arriba.'),
      mira(junta, 'Paso a paso: ¿cuánto **se gastó** si sabes cuánto había y cuánto quedó?', { d: 10, a: 8, b: 0, t: '', r: '' }, [
        ['Un galón estaba lleno hasta 4/5. Luego marcó solo 1/2.', { t: 'había 4/5, quedó 1/2' }],
        ['Los dos tamaños distintos se pasan a décimos.', { r: '4/5 = 8/10, 1/2 = 5/10' }],
        ['Lo gastado es lo que había menos lo que quedó.', { t: 'había − quedó', r: '8/10 − 5/10' }],
        ['Quitamos 5 décimos de los 8 que había.', { a: 3, r: '8/10 − 5/10 = 3/10' }],
        ['Se gastaron 3 décimos del galón. Comprueba: 3/10 más 5/10 son 8/10.', { t: 'comprobar sumando', r: 'se gastó 3/10' }],
      ], 'Lo que se gastó es la diferencia entre antes y después.'),
      xpHaz('casillas', 'Iguala los de abajo antes de operar.', { filas: [{ tex: '$\\tfrac{1}{2} + \\tfrac{2}{7}$', r: '11/14' }, { tex: '$\\tfrac{5}{6} - \\tfrac{2}{9}$', r: '11/18' }], fichas: ['11/14', '11/18', '3/9', '3/15', '9/14'], pista: 'El común de 2 y 7 es 14; el de 6 y 9 es 18.' }, '7/14 + 4/14 y 15/18 − 4/18.')],
    ['Con números mixtos',
      mira(junta, 'Con **enteros y pedazos**, conviene pasarlo todo a pedazos del mismo tamaño.', { d: 5, a: 0, b: 0, t: '', r: '' }, [
        ['3 enteros menos 1 y 2/5. ¿Cuánto queda?', { t: '3 − 1 2/5' }],
        ['Tres enteros son 15 quintos.', { a: 5, b: 10, r: '3 = 15/5' }],
        ['Uno y dos quintos son 7 quintos.', { t: '1 2/5 = 7/5', r: '7/5' }],
        ['Restamos: 15 quintos menos 7 son 8 quintos.', { a: 5, b: 3, r: '15/5 − 7/5 = 8/5' }],
        ['Ocho quintos son 1 entero y 3 quintos.', { t: '8/5 = 1 3/5' }],
        ['Si sumas mixtos, es igual: primero todo a pedazos, después a sumar.', { r: '1 3/5' }],
        ['Al final, si quieres, convierte la respuesta otra vez a número mixto.', { t: 'volver a mixto' }],
      ], 'Un mixto se vuelve impropia y luego se opera.'),
      xpHaz('casillas', 'Pasa primero cada mixto a pedazos.', { filas: [{ tex: '$1\\,\\tfrac{2}{7} + \\tfrac{3}{7}$', r: '12/7' }, { tex: '$2 - \\tfrac{5}{9}$', r: '13/9' }], fichas: ['12/7', '13/9', '6/7', '3/9', '15/7'], pista: 'Un entero son tantos pedazos como diga el de abajo.' }, '9/7 + 3/7 y 18/9 − 5/9.')],
    ['Errores comunes',
      mira(dos, 'El error más famoso: sumar **arriba con arriba y abajo con abajo**.', { a: 1, b: 2, c: 2, e: 4, la: '1/2', lc: '2/4', t: '', r: '' }, [
        ['Media más media: alguien suma 1 + 1 y 2 + 2.', { t: '¿1/2 + 1/2 = 2/4?' }],
        ['Pero 2/4 es media barra. Dos mitades deben ser un entero.', { r: '2/4 es solo la mitad' }],
        ['Lo correcto: 1/2 + 1/2 = 2/2, un entero.', { c: 2, e: 2, lc: '2/2', t: 'lo correcto', r: '1/2 + 1/2 = 1' }],
        ['Otro error: sumar los de arriba sin igualar antes los tamaños.', { a: 1, b: 3, c: 1, e: 6, la: '1/3', lc: '1/6', t: 'tamaños distintos', r: '' }],
        ['1/3 + 1/6 es 2/6 + 1/6, no 2/6.', { a: 2, b: 6, la: '2/6', r: '2/6 + 1/6 = 3/6' }],
        ['Antes de entregar, pregunta si el resultado tiene sentido: debe ser mayor que cada sumando.', { t: '¿tiene sentido?' }],
      ], 'El de abajo no se suma: dice el tamaño del pedazo.'),
      mira(junta, 'Paso a paso: ¿cuándo una suma completa **exactamente un entero**?', { d: 8, a: 5, b: 0, t: '', r: '' }, [
        ['Tenemos 5 octavos pintados de una barra.', { t: '5 octavos', r: '5/8' }],
        ['Para llegar al entero, faltan 3 octavos.', { b: 3, r: '5/8 + 3/8 = 8/8' }],
        ['Arriba quedó igual que abajo: eso es exactamente 1.', { t: 'un entero completo', r: '8/8 = 1' }],
        ['Con tamaños distintos, primero igualas: 1/4 más 6/8 son 2/8 más 6/8.', { a: 2, b: 6, t: '1/4 = 2/8', r: '1/4 + 6/8 = 8/8' }],
        ['También sirve para armar pedazos: tres tamaños que juntos llenen una marca.', { a: 4, b: 2, t: 'llenar hasta la marca', r: '1/2 + 2/8 = 6/8' }],
      ], 'La suma es 1 cuando, ya igualada, arriba y abajo coinciden.'),
      xpHaz('casillas', 'Elige el resultado correcto, no el del error.', { filas: [{ tex: '$\\tfrac{1}{4} + \\tfrac{1}{4}$', r: '2/4' }, { tex: '$\\tfrac{1}{5} + \\tfrac{1}{2}$', r: '7/10' }], fichas: ['2/4', '7/10', '2/8', '2/7'], pista: 'Primero iguala el tamaño; el de abajo no se suma.' }, '2/4 es media; y 2/10 + 5/10 = 7/10.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Para ir al colegio, Iván hace $\\tfrac{2}{7}$ del camino en bus y $\\tfrac{1}{2}$ en bici. ¿Cuánto lleva y cuánto falta?', { filas: [{ tex: '$\\text{lleva}$', r: '11/14' }, { tex: '$\\text{falta}$', r: '3/14' }], fichas: ['11/14', '3/14', '3/9', '6/9', '9/14'], pista: 'Pasa todo a catorceavos; el camino completo son 14/14.' }, '4/14 + 7/14 = 11/14, faltan 3/14.')],
  ], 'Para sumar y restar: igualar el tamaño, operar arriba y simplificar si se puede.');

  // ============================================================================================= 4 · multiplicar y dividir
  xpLec('ari-fracciones-4', [
    ['Desde cero: varias veces un pedazo',
      mira(junta, 'Multiplicar un número por una fracción es **repetir** el pedazo varias veces.', { d: 7, a: 0, b: 0, t: '', r: '' }, [
        ['Cada vaso lleva 2/7 de una jarra.', { t: 'un vaso: 2/7' }],
        ['Un vaso: 2 séptimos.', { a: 2, r: '2/7' }],
        ['Dos vasos: 2 más 2, son 4 séptimos.', { a: 2, b: 2, r: '2 · 2/7 = 4/7' }],
        ['Tres vasos: 6 séptimos.', { b: 4, r: '3 · 2/7 = 6/7' }],
        ['Regla: se multiplica solo el de arriba por las veces.', { t: 'veces por numerador', r: '3 · 2 = 6' }],
        ['El tamaño del pedazo, 7, no cambia.', { r: '6/7' }],
        ['Si el resultado pasa de un entero, queda una fracción impropia y está perfecto.', { t: 'puede pasar de 1' }],
      ], 'Número por fracción: se multiplica el numerador y el denominador queda igual.'),
      xpHaz('casillas', 'Repite el pedazo las veces que se piden.', { filas: [{ tex: '$5 \\cdot \\tfrac{2}{11}$', r: '10/11' }, { tex: '$4 \\cdot \\tfrac{3}{5}$', r: '12/5' }], fichas: ['10/11', '12/5', '7/11', '12/20', '10/55'], pista: 'Solo el de arriba se multiplica.' }, '5 · 2 = 10 y 4 · 3 = 12.')],
    ['Una parte de otra parte',
      mira(area, '¿Qué significa **2/3 de 5/7**? Tomar una parte de algo que ya es una parte.', { c: 7, a: 0, f: 1, b: 0, t: '', r: '' }, [
        ['Un terreno cortado en 7 franjas.', { t: '7 franjas' }],
        ['Pintamos 5 franjas: eso es 5/7.', { a: 5, r: '5/7' }],
        ['Ahora cortamos en 3 filas.', { f: 3, t: 'y en 3 filas', r: 'quedan 21 casillas' }],
        ['De lo pintado, tomamos 2 de las 3 filas.', { b: 2, t: '2/3 de 5/7' }],
        ['Quedan 2 por 5, o sea 10 casillas, de las 21.', { r: '10/21' }],
        ['Por eso 2/3 por 5/7 es 10/21.', { t: '«de» es «por»', r: '2/3 · 5/7 = 10/21' }],
        ['La palabra «de» entre dos fracciones siempre se traduce como multiplicación.', { r: '«2/3 de 5/7»' }],
      ], 'La parte de una parte se multiplica.'),
      xpHaz('dibujo', 'Pinta en el rectángulo $\\tfrac{1}{2}$ de $\\tfrac{3}{5}$: primero las franjas y luego las filas.', { dib: area, v: { c: 5, a: 0, f: 2, b: 0, t: 'la mitad de 3/5', r: '' }, alto: 260,
        manijas: [sl('a', 0, 5, 'franjas'), sl('b', 0, 2, 'filas')], metas: { a: 3, b: 1 }, pista: 'Primero las tres quintas partes; después la mitad de las filas.' }, '3 casillas de 10: 3/10.')],
    ['Multiplicar arriba y abajo',
      mira(area, 'La regla corta: **arriba por arriba** y **abajo por abajo**. Después se simplifica.', { c: 4, a: 3, f: 5, b: 2, t: '', r: '' }, [
        ['Queremos 2/5 de 3/4.', { t: '2/5 · 3/4' }],
        ['Arriba: 2 por 3 son 6 casillas pintadas.', { r: 'arriba 2 · 3 = 6' }],
        ['Abajo: 5 por 4 son 20 casillas en total.', { r: 'abajo 5 · 4 = 20' }],
        ['El resultado es 6/20.', { r: '6/20' }],
        ['Dividimos entre 2 arriba y abajo: 3/10.', { r: '6/20 = 3/10' }],
        ['También se puede simplificar antes, entre un número de arriba y uno de abajo.', { t: 'simplificar antes' }],
      ], 'Multiplicar: numerador por numerador y denominador por denominador.', 196),
      mira(area, 'Paso a paso: cuando los números son grandes, conviene **simplificar antes** de multiplicar.', { c: 7, a: 3, f: 6, b: 1, t: '', r: '' }, [
        ['Queremos 9/14 por 7/12.', { t: '9/14 · 7/12' }],
        ['9 y 12 se dividen entre 3: quedan 3 y 4.', { r: '9 → 3 y 12 → 4' }],
        ['7 y 14 se dividen entre 7: quedan 1 y 2.', { t: 'simplificar en cruz', r: '7 → 1 y 14 → 2' }],
        ['Ahora la cuenta es pequeña: 3 por 1, y 2 por 4.', { r: '3/2 · 1/4' }],
        ['El resultado es 3 octavos, ya simplificado.', { t: 'resultado', r: '3 · 1 = 3 y 2 · 4 = 8' }],
      ], 'Simplificar antes deja números pequeños.', 196),
      xpHaz('casillas', 'Multiplica y simplifica el resultado.', { filas: [{ tex: '$\\tfrac{8}{15} \\cdot \\tfrac{5}{12}$', r: '2/9' }, { tex: '$\\tfrac{4}{7} \\cdot \\tfrac{7}{10}$', r: '2/5' }], fichas: ['2/9', '2/5', '13/27', '11/17', '9/10'], pista: 'Multiplica arriba y abajo y luego divide los dos por el mayor número posible.' }, '40/180 = 2/9 y 28/70 = 2/5.')],
    ['Dividir: cuántas veces cabe',
      mira(cabe, 'Dividir también es preguntar **cuántas veces cabe** una cantidad en otra.', { d: 5, L: 3, s: 1, k: 0, t: '', r: '' }, [
        ['Tienes 3 litros de chicha y vasos de 1/5 de litro.', { t: '3 litros, vasos de 1/5' }],
        ['En un litro caben 5 vasos.', { k: 5, r: '1 L = 5 vasos' }],
        ['En dos litros, 10 vasos.', { k: 10, r: '2 L = 10 vasos' }],
        ['En tres litros, 15 vasos.', { k: 15, r: '3 ÷ 1/5 = 15' }],
        ['Si el vaso es de 3/5, cada uno ocupa tres quintos.', { s: 3, k: 0, t: 'vaso de 3/5', r: '' }],
        ['El litro tiene 5 quintos, y 3 litros reúnen 15 quintos en total.', { r: '3 L = 15 quintos' }],
        ['Caben 5 vasos de 3/5 en 3 litros.', { k: 5, r: '3 ÷ 3/5 = 5' }],
      ], 'Dividir es contar cuántas veces cabe.', 164),
      mira(cabe, 'Paso a paso: cuando hay fracciones por los dos lados, primero se pasa todo al **mismo tamaño**.', { d: 6, L: 3, s: 5, k: 0, t: '', r: '' }, [
        ['¿Cuántas veces cabe 5/6 de litro en 5/2 litros?', { t: '5/2 ÷ 5/6' }],
        ['5/2 son 15/6: lo mismo en sextos.', { r: '5/2 = 15/6' }],
        ['Cada recipiente gasta 5 sextos.', { k: 1, t: 'un recipiente', r: '5/6' }],
        ['Dos recipientes gastan 10 sextos.', { k: 2, r: '10/6' }],
        ['Tres gastan 15 sextos: justo lo que hay. Caben 3.', { k: 3, t: 'caben 3', r: '15 ÷ 5 = 3' }],
      ], 'Mismo tamaño de pedazo: luego se dividen los de arriba.', 164),
      xpHaz('dibujo', '¿Cuántos vasos de $\\tfrac{2}{3}$ de litro caben en **4** litros? Mueve la perilla.', { dib: cabe, v: { d: 3, L: 4, s: 2, k: 0, t: '4 litros, vasos de 2/3', r: '' }, alto: 220,
        manijas: [sl('k', 0, 8, 'vasos')], metas: { k: 6 }, pista: 'Cada litro son 3 tercios y cada vaso gasta 2.' }, '12 tercios ÷ 2 = 6 vasos.')],
    ['Dividir es multiplicar al revés',
      mira(cabe, 'Un atajo: dividir entre una fracción es **multiplicar por ella volteada**.', { d: 5, L: 2, s: 2, k: 0, t: '', r: '' }, [
        ['¿Cuántos vasos de 2/5 en 2 litros?', { t: '2 ÷ 2/5' }],
        ['Cada litro son 5 quintos. Dos litros son 10 quintos.', { r: '2 · 5 = 10' }],
        ['Cada vaso gasta 2 quintos: caben 10 entre 2, o sea 5.', { k: 5, r: '10 ÷ 2 = 5' }],
        ['Hicimos 2 por 5 y entre 2: eso es multiplicar por 5/2.', { t: 'multiplicar por 5/2', r: '2 · 5/2 = 5' }],
        ['Voltear una fracción es cambiar arriba y abajo. Se llama recíproco.', { r: '2/5 → 5/2' }],
        ['Se voltea la segunda, la que divide. Nunca la primera.', { t: 'la segunda se voltea' }],
        ['Piensa en el recíproco como la fracción que, multiplicada por la original, da 1.', { r: '2/5 · 5/2 = 1' }],
      ], 'a ÷ b: multiplica a por b volteada.', 164),
      xpHaz('casillas', 'Divide multiplicando por la segunda volteada.', { filas: [{ tex: '$\\tfrac{2}{3} \\div \\tfrac{4}{7}$', r: '7/6' }, { tex: '$\\tfrac{4}{5} \\div \\tfrac{2}{15}$', r: '6' }], fichas: ['7/6', '6', '8/21', '8/75', '6/7'], pista: 'Cambia el ÷ por · y voltea la segunda; luego simplifica.' }, '14/12 = 7/6 y 60/10 = 6.')],
    ['Repartir un pedazo',
      mira(junta, '¿Y dividir una fracción entre un número? Es **repartirla** en partes iguales.', { d: 7, a: 4, b: 0, t: '', r: '' }, [
        ['Quedan 4/7 de una torta.', { t: 'quedan 4/7', r: '4/7' }],
        ['La repartimos entre 2: cada uno recibe la mitad de eso.', { a: 2, b: 2, r: '4/7 ÷ 2 = 2/7' }],
        ['Si entre 3 no alcanza exacto, se corta más fino.', { d: 21, a: 12, b: 0, t: 'cortes más finos', r: '4/7 = 12/21' }],
        ['12 veintiunavos entre 3: cada uno recibe 4.', { a: 4, r: '4/7 ÷ 3 = 4/21' }],
        ['Regla: multiplicar abajo por el número entre quien se reparte.', { t: 'multiplica abajo', r: '7 · 3 = 21' }],
        ['Es la misma regla: ÷ 3 es por 1/3, el recíproco de 3.', { t: '÷ 3 es · 1/3' }],
        ['Comprueba multiplicando: lo que recibe cada uno, por tres, devuelve lo repartido.', { r: '4/21 · 3 = 4/7' }],
      ], 'Fracción entre número: el número multiplica al denominador.'),
      xpHaz('casillas', 'Reparte: el número multiplica abajo.', { filas: [{ tex: '$\\tfrac{2}{5} \\div 3$', r: '2/15' }, { tex: '$\\tfrac{5}{8} \\div 2$', r: '5/16' }], fichas: ['2/15', '5/16', '6/5', '5/4', '2/8'], pista: 'El pedazo que recibe cada uno es más pequeño que el original.' }, '5 · 3 = 15 y 8 · 2 = 16.')],
    ['Errores comunes',
      mira(cabe, 'Dos creencias que fallan: «multiplicar **siempre agranda**» y «voltear la que sea».', { d: 5, L: 2, s: 1, k: 0, t: '', r: '' }, [
        ['10 por 1/5 no agranda: son 2. Es una parte de 10.', { t: 'por menos de 1, achica', r: '10 · 1/5 = 2' }],
        ['Dividir entre 1/5 sí agranda: caben 10 vasos en 2 litros.', { k: 10, t: 'entre menos de 1, agranda', r: '2 ÷ 1/5 = 10' }],
        ['Al dividir se voltea solo la segunda.', { t: 'solo la segunda', r: '' }],
        ['Al multiplicar no se busca denominador común.', { t: 'sin común al multiplicar', r: '' }],
        ['Y al sumar sí se necesita: no confundas las dos reglas.', { t: 'sumar: sí · por: no' }],
        ['Con más de 1 es al revés: 10 por 3/2 sube a 15; 15 entre 3/2 baja a 10.', { t: 'más de 1: al revés', r: '10 · 3/2 = 15' }],
      ], 'Antes de calcular, decide si el resultado debe crecer o achicarse.', 164),
      xpHaz('casillas', 'Piensa si debe crecer o achicarse y calcula.', { filas: [{ tex: '$15 \\cdot \\tfrac{1}{3}$', r: '5' }, { tex: '$15 \\div \\tfrac{1}{3}$', r: '45' }], fichas: ['5', '45', '3', '12', '18'], pista: 'Por un tercio, la tercera parte; entre un tercio, cuántos tercios caben.' }, 'La tercera parte es 5; en 15 caben 45 tercios.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una cinta de **6 m** se corta en trozos de $\\tfrac{2}{5}$ m y cada trozo gasta $\\tfrac{3}{4}$ de su largo en un moño.', { filas: [{ tex: '$\\text{trozos}$', r: '15' }, { tex: '$\\text{metros por moño}$', r: '3/10' }], fichas: ['15', '3/10', '12/5', '8/15', '5/9'], pista: 'Primero cuántas veces cabe el trozo en 6; después, una parte de un trozo.' }, '6 ÷ 2/5 = 15 y 3/4 · 2/5 = 3/10.')],
  ], 'Por: arriba y abajo. Entre: se multiplica por la segunda volteada.');

  // ============================================================================================= 5 · problemas
  xpLec('ari-fracciones-5', [
    ['Desde cero: la parte de qué',
      mira(todo, 'En un problema, la fracción casi siempre es parte **de algo**. Ese algo es el todo.', { d: 9, n: 0, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['Un bus con 45 pasajeros.', { t: '45 pasajeros: el todo' }],
        ['Dice: 4/9 son estudiantes. El todo son los 45.', { n: 4, r: '4/9 de 45' }],
        ['Lee «4/9 de» y pregunta: ¿de qué? Aquí, de los pasajeros.', { t: '¿de qué?' }],
        ['Si dice «de lo que quedó», el todo cambia.', { t: 'el todo puede cambiar' }],
        ['Antes de calcular, escribe en una frase cuál es el todo.', { t: 'primero: el todo', r: 'todo = 45' }],
        ['Después viene la cuenta: partir y tomar.', { cada: 5, r: '9 partes de 5' }],
        ['Y al final respondemos con una frase, con sus unidades: personas, pesos o litros.', { t: 'responder con unidades' }],
      ], 'Primero identifica el todo; después calcula.'),
      xpHaz('casillas', '¿Cuál es el **todo** de cada situación?', { filas: [{ tex: '$\\tfrac{2}{3}\\text{ de 21 sillas}$', r: '21' }, { tex: '$\\text{Se rompe } \\tfrac{1}{2}\\text{ de las 8 tazas}$', r: '8' }], fichas: ['21', '8', '2', '3', '1'], pista: 'Es la cantidad que está después de «de».' }, 'El todo es lo que se reparte.')],
    ['La fracción de una cantidad',
      mira(todo, 'Para sacar **4/9 de 45**: parte en 9 y toma 4.', { d: 9, n: 0, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['Los 45 en 9 partes iguales.', { t: 'parte en 9' }],
        ['Cada parte es 45 entre 9: 5 pasajeros.', { cada: 5, r: '45 ÷ 9 = 5' }],
        ['Ahora tomamos 4 partes.', { n: 4, t: 'toma 4', r: '4 · 5 = 20' }],
        ['La respuesta es que 20 pasajeros son estudiantes.', { r: '4/9 de 45 = 20' }],
        ['También se puede escribir como multiplicar: 4/9 por 45.', { t: '«de» es «por»', r: '4/9 · 45 = 20' }],
        ['Si la división no da exacta, usa la multiplicación y simplifica.', { t: 'dos caminos' }],
      ], 'Fracción de una cantidad: dividir entre el de abajo y multiplicar por el de arriba.'),
      xpHaz('casillas', 'Divide primero y luego multiplica.', { filas: [{ tex: '$\\tfrac{2}{3}\\text{ de }27$', r: '18' }, { tex: '$\\tfrac{5}{6}\\text{ de }54$', r: '45' }], fichas: ['18', '45', '9', '40', '13'], pista: 'Halla cuánto vale un solo pedazo.' }, '27 ÷ 3 · 2 y 54 ÷ 6 · 5.')],
    ['Lo que queda',
      mira(todo, 'Si se gasta una parte, **lo que queda** es el entero menos esa parte.', { d: 10, n: 0, cada: 5, e: 0, m: 0, t: '', r: '' }, [
        ['Hay 50 mil pesos, partidos en 10 partes de 5 mil.', { t: '50 mil en 10 partes' }],
        ['De esas 10 partes se gastan tres.', { n: 3, t: 'se gasta', r: '3 · 5 = 15 mil' }],
        ['Quedan 7 partes: 7/10.', { t: 'quedan 7 de 10', r: '10/10 − 3/10 = 7/10' }],
        ['En plata: 50 menos 15 son 35 mil.', { r: '50 − 15 = 35' }],
        ['Con dos gastos del mismo todo, se suman las fracciones y se restan del entero.', { n: 5, t: '3/10 y 2/10', r: 'quedan 5/10' }],
        ['Esto solo vale si las dos fracciones son del mismo todo.', { t: 'mismo todo' }],
      ], 'Queda = entero − gastado.'),
      mira(todo, 'Paso a paso: un terreno **dividido en tres** partes, una detrás de otra.', { d: 12, n: 0, cada: 6, e: 0, m: 0, t: '', r: '' }, [
        ['Una finca de 72 hectáreas: 1/4 de maíz y 5/12 de yuca.', { t: '72 hectáreas en 12 partes' }],
        ['El maíz es un cuarto: 72 entre 4, son 18.', { n: 3, r: 'maíz: 18' }],
        ['La yuca son 5 doceavos: 5 veces 6, o sea 30.', { n: 8, t: 'maíz y yuca', r: 'yuca: 30' }],
        ['La yuca empieza donde termina el maíz: llega hasta la marca 48.', { r: '18 + 30 = 48' }],
        ['Lo que sobra es el resto de la finca: 24 hectáreas.', { t: 'el resto', r: '72 − 48 = 24' }],
      ], 'Cada fracción se saca del total; las marcas se van acumulando.'),
      xpHaz('casillas', 'Un tanque de 60 L gasta $\\tfrac{5}{12}$ de su agua.', { filas: [{ tex: '$\\text{gastado (L)}$', r: '25' }, { tex: '$\\text{queda (L)}$', r: '35' }], fichas: ['25', '35', '5', '55', '30'], pista: 'Primero cuánto vale un doceavo de 60.' }, '60 ÷ 12 · 5 = 25 y 60 − 25 = 35.')],
    ['Una parte de lo que queda',
      mira(todo, 'Ojo: si el segundo gasto es **«de lo que queda»**, el todo cambia.', { d: 8, n: 0, cada: 8, e: 0, m: 0, t: '', r: '' }, [
        ['En una biblioteca hay 64 libros: 8 partes de 8.', { t: '64 libros' }],
        ['Se prestan 3/8: 24 libros.', { n: 3, r: '3 · 8 = 24' }],
        ['Quedan 40. Ahora ese es el nuevo todo.', { t: 'nuevo todo: 40', r: '64 − 24 = 40' }],
        ['De los 40, 1/5 está dañado: partimos en 5.', { e: 5, t: '1/5 de lo que queda', r: '40 ÷ 5 = 8' }],
        ['Un pedazo: 8 libros dañados.', { m: 1, r: '8 dañados' }],
        ['No son 1/5 de 64: la frase dijo «de lo que queda».', { t: 'no es 1/5 de 64', r: '40 − 8 = 32 sanos' }],
      ], '«De lo que queda» cambia el todo en el segundo paso.'),
      xpHaz('casillas', 'De 42 empanadas se venden $\\tfrac{2}{7}$ y, **de las que quedan**, $\\tfrac{1}{3}$ se regalan.', { filas: [{ tex: '$\\text{vendidas}$', r: '12' }, { tex: '$\\text{regaladas}$', r: '10' }], fichas: ['12', '10', '14', '30', '18'], pista: 'La segunda fracción se saca de lo que no se vendió.' }, '42 ÷ 7 · 2 = 12; quedan 30; un tercio es 10.')],
    ['Del pedazo al total',
      mira(todo, 'Otra pregunta: conoces **una parte** y buscas el total.', { d: 10, n: 3, cada: 0, e: 0, m: 0, t: '', r: '' }, [
        ['3/10 de un grupo son 21 personas.', { t: '3 partes son 21' }],
        ['Esas 3 partes pintadas suman 21.', { r: '3 partes = 21' }],
        ['Una parte es 21 entre 3: 7.', { cada: 7, r: '21 ÷ 3 = 7' }],
        ['El total son 10 partes de 7.', { t: 'el total', r: '10 · 7 = 70' }],
        ['Entonces el grupo completo tiene 70 personas.', { r: '70' }],
        ['Compara: aquí se divide por el de arriba y se multiplica por el de abajo.', { t: 'al revés' }],
      ], 'Del pedazo al total: divide entre el de arriba y multiplica por el de abajo.'),
      mira(todo, 'Paso a paso: dos gastos seguidos y la pregunta es cuánto había **al principio**.', { d: 4, n: 3, cada: 6, e: 0, m: 0, t: '', r: '' }, [
        ['Tras gastar la mitad, y luego 1/4 de lo que quedaba, hay 18.', { t: 'al final quedan 18' }],
        ['Esos 18 son 3/4 de lo que había antes del segundo gasto.', { r: '3 partes son 18' }],
        ['Una parte es 6, y las cuatro son 24.', { n: 4, r: '18 ÷ 3 · 4 = 24' }],
        ['Esos 24 son la mitad del principio.', { d: 2, n: 1, cada: 24, t: 'la mitad era 24', r: '24 es 1/2' }],
        ['Al principio había 48. Comprueba: 48, menos 24, menos 6, queda 18.', { n: 2, t: 'al principio', r: '48' }],
      ], 'Se camina desde el final: cada paso se deshace sobre lo que había antes.'),
      xpHaz('casillas', 'Halla primero una parte y luego el total.', { filas: [{ tex: '$\\tfrac{3}{8}\\text{ son }24$', r: '64' }, { tex: '$\\tfrac{5}{7}\\text{ son }30$', r: '42' }], fichas: ['64', '42', '9', '72', '35'], pista: 'Divide el dato por el número de arriba.' }, '24 ÷ 3 · 8 = 64; 30 ÷ 5 · 7 = 42.')],
    ['Elegir la operación',
      mira(dos, 'La pregunta dice qué cuenta hacer: **parte de**, **cuántos caben**, juntar o quitar.', { a: 2, b: 5, c: 1, e: 5, la: '2/5', lc: '1/5', t: '', r: '' }, [
        ['«2/5 de algo»: una parte, se multiplica.', { t: '«de» → multiplicar', r: '2/5 · algo' }],
        ['«Cuántos pedazos de 1/5 caben»: se divide.', { t: '«cuántos caben» → dividir', r: 'algo ÷ 1/5' }],
        ['«Juntar» o «en total»: se suma.', { t: '«juntar» → sumar', r: '2/5 + 1/5' }],
        ['«Quitar» o «cuánto falta»: se resta.', { t: '«quitar» → restar', r: '2/5 − 1/5' }],
        ['Subraya la pregunta antes de operar.', { t: 'lee la pregunta' }],
        ['Si dudas, prueba con números fáciles: ¿qué cuenta daría la mitad de 10?', { t: 'probar con números fáciles' }],
      ], 'Parte de: por. Cuántos caben: entre. Juntar: más. Quitar: menos.'),
      xpHaz('casillas', 'Elige la cuenta de cada pregunta.', { filas: [{ tex: '$\\text{¿Cuántas porciones de }\\tfrac{1}{8}\\text{ hay en 2 pizzas?}$', r: 'dividir' }, { tex: '$\\tfrac{2}{3}\\text{ de 30 alumnos}$', r: 'multiplicar' }], fichas: ['dividir', 'multiplicar', 'sumar', 'restar'], pista: 'Mira si piden contar pedazos o tomar una parte.' }, 'Contar pedazos es dividir; una parte es multiplicar.')],
    ['Errores comunes',
      mira(todo, 'Tres errores en los problemas. El más común: **usar el todo equivocado**.', { d: 4, n: 1, cada: 12, e: 3, m: 1, t: '', r: '' }, [
        ['48 mil: se gasta 1/4 y luego 1/3 de lo que queda.', { t: '48 mil', r: '12 y 12' }],
        ['Error: sacar el segundo tercio de los 48. Sería 16.', { t: 'mal: 1/3 de 48', r: '16 no es' }],
        ['El tercio es de los 36 que quedan: 12.', { t: 'bien: 1/3 de 36', r: '36 ÷ 3 = 12' }],
        ['Otro error: quedarse con lo gastado cuando se pregunta lo que queda.', { t: 'lee qué piden', r: 'quedan 24' }],
        ['Y, al buscar el total, multiplicar por la fracción en vez de dividir.', { t: 'al revés para el total' }],
        ['Comprueba: tu respuesta debe cumplir la frase del problema.', { t: 'comprobar siempre' }],
      ], 'Comprueba leyendo la frase otra vez con tu respuesta.'),
      xpHaz('casillas', 'De 40 mil se gasta $\\tfrac{3}{8}$ y, **de lo que queda**, $\\tfrac{1}{5}$.', { filas: [{ tex: '$\\text{queda después del 1.º}$', r: '25' }, { tex: '$\\text{segundo gasto}$', r: '5' }], fichas: ['25', '5', '15', '8', '20'], pista: 'El quinto es de lo que sobró del primer gasto.' }, '40 − 15 = 25 y 25 ÷ 5 = 5.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una tienda vende $\\tfrac{3}{7}$ de su arroz en la mañana y le quedan **32 kg**. ¿Cuánto tenía al abrir y cuánto vendió?', { filas: [{ tex: '$\\text{tenía (kg)}$', r: '56' }, { tex: '$\\text{vendió (kg)}$', r: '24' }], fichas: ['56', '24', '14', '75', '45'], pista: 'Los 32 kg son las séptimas partes que no vendió. ¿Cuántas son?' }, '32 son 4/7: un séptimo es 8, total 56 y vendió 24.')],
  ], 'Identifica el todo, mira la pregunta y comprueba con la frase.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('ari-fracciones-1', {
    'Arriba y abajo': ['corta-iguales', 'fr-torta'], 'Una parte de un grupo': ['fr-grupo', 'fr-del-conjunto'], 'La fracción en la recta': ['fr-en-recta'],
    'Más de un entero': ['fr-lee-dibujo'], 'Número mixto': ['fr-mixto'], 'Ahora sí, un problema': ['fr-tiro-saltos'],
  });
  reparte('ari-fracciones-2', {
    'Partir más fino: amplificar': ['fraccion-gemela', 'fr-amplifica'], 'Juntar pedazos: simplificar': ['fr-simplifica'], 'La forma más simple': ['fr-escalera', 'fr-gemelas'],
    'Comparar con el mismo tamaño': ['entre-fracciones'], 'Comparar con la mitad': ['fr-signos'], 'Ahora sí, un problema': ['fr-tiro-equivale'],
  });
  reparte('ari-fracciones-3', {
    'Sumar y restar con el mismo abajo': ['fr-junta'], 'El denominador común más pequeño': ['fr-comun'], 'Sumar y restar con distintos': ['fr-suma-arma', 'resta-falta'],
    'Con números mixtos': ['fr-cinta'], 'Errores comunes': ['fr-suman-uno', 'piezas-exactas'], 'Ahora sí, un problema': ['fr-tiro-suma'],
  });
  reparte('ari-fracciones-4', {
    'Desde cero: varias veces un pedazo': ['fr-veces'], 'Una parte de otra parte': ['parte-de-parte'], 'Multiplicar arriba y abajo': ['fr-producto'],
    'Dividir: cuántas veces cabe': ['fr-cabe'], 'Dividir es multiplicar al revés': ['fr-voltea'], 'Repartir un pedazo': ['fr-reparte'], 'Errores comunes': ['fr-crece'], 'Ahora sí, un problema': ['fr-tiro-cabe'],
  });
  reparte('ari-fracciones-5', {
    'La fracción de una cantidad': ['fr-de-cantidad'], 'Lo que queda': ['fr-reparto'], 'Una parte de lo que queda': ['corta-barra', 'fr-resto'],
    'Del pedazo al total': ['total-escondido', 'desde-el-final'], 'Elegir la operación': ['fr-que-operacion'], 'Ahora sí, un problema': ['fr-tiro-cantidad'],
  });
}
