// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-ari-logaritmos.js
// Explicaciones del mundo ari-logaritmos de Aritmética (spec 2026-12-01-aritmetica-mundos): «Logaritmos desde Cero», para
// quien nunca ha visto un logaritmo. Todo con fichas, saltos y reglas. Los ejemplos no salen en los ejercicios.
{
  const R = Math.round, F = x => Math.floor(x + 1e-6), clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  // Fila de n fichas cuadradas centrada en cx.
  const fila = (K, cx, y, n, w, t, cls) => Array.from({ length: n }, (_, i) => {
    const x = cx - (n * w) / 2 + i * w;
    return K.r(x + 1, y, w - 2, 22, typeof cls === 'function' ? cls(i) : cls, 4) + K.t(x + w / 2, y + 15, t, 's');
  }).join('');

  // ------------------------------------------------------------------------------------------------ escenas de la lección 1
  // Un plato de bacterias que se duplican: v.k horas.
  const colonia = (v, K) => {
    const n = 2 ** F(v.k);
    let h = K.t(170, 20, v.a || '', 'ta') + K.r(40, 30, 260, 104, 'fn', 14);
    for (let i = 0; i < n && i < 32; i++) h += K.c(65 + (i % 8) * 30, 46 + Math.floor(i / 8) * 24, 8, i % 2 ? 'fg' : 'fa');
    return h + K.t(170, 156, v.b || '', 'b') + K.t(170, 180, v.c || '', 's tg');
  };
  // La cadena que empieza en 1 y multiplica por la base: v.e saltos.
  const cadena = (v, K) => {
    const b = R(v.b), e = F(v.e), X = i => 34 + i * 68;
    let h = K.t(170, 24, v.q || '', 'b ta');
    for (let i = 0; i <= 4; i++) {
      const visto = i <= e;
      h += K.r(X(i) - 24, 62, 48, 34, visto ? (i === e ? 'fA' : 'fa') : 'fc d', 8) + K.t(X(i), 84, visto ? mil(b ** i) : '?', visto ? '' : 'tm');
      if (i) h += K.arc(X(i) - 34, 62, 18, 160, 20, i <= e ? 'la gr' : 'lm d') + K.t(X(i) - 34, 40, `× ${b}`, i <= e ? 's ta' : 's tm');
      h += K.t(X(i), 114, i, 's tm');
    }
    return h + K.t(170, 134, 'saltos', 's tm') + K.t(170, 156, v.r || '', 'tg');
  };
  // La potencia y el logaritmo, pieza por pieza: v.h resalta base (1), número (2) o exponente (3).
  const escribe = (v, K) => {
    const h0 = R(v.h), marca = (x, y, k, cls) => (h0 === k ? K.c(x, y, 21, cls) : '');
    let h = marca(112, 48, 1, 'fa') + marca(228, 48, 2, 'fg') + marca(142, 32, 3, 'ff');
    h += K.t(112, 58, '2', 'B') + K.t(138, 40, '4', 'b') + K.t(176, 56, '=', 'B') + K.t(228, 58, '16', 'B');
    h += K.f(v.l, marca(110, 126, 1, 'fa') + marca(166, 112, 2, 'fg') + marca(246, 112, 3, 'ff')
      + K.t(66, 122, 'log', 'B') + K.t(110, 132, '2', 'b') + K.t(166, 122, '16', 'B') + K.t(208, 120, '=', 'B') + K.t(246, 122, '4', 'B'));
    return h + K.t(170, 168, ['', 'la base: el número que se repite', 'el número al que se llega', 'el exponente: lo que vale el logaritmo'][h0] || '', 'ta') + K.t(170, 188, v.t || '', 's tg');
  };
  // Un 1 seguido de v.z ceros.
  const ceros = (v, K) => {
    const z = F(v.z), w = 34, x0 = 170 - (z + 1) * w / 2;
    let h = K.t(170, 24, v.t || '', 'b ta');
    for (let i = 0; i <= z; i++) h += K.r(x0 + i * w + 2, 44, w - 4, 40, i ? 'fa' : 'fg', 6) + K.t(x0 + i * w + w / 2, 71, i ? '0' : '1', 'b') + (i ? K.t(x0 + i * w + w / 2, 102, i, 's tm') : '');
    return h + K.t(170, 124, `ceros: ${z}`, 's tg') + K.t(170, 146, v.r || '', 'b');
  };
  // Pisos de las potencias de 2, de −3 a 3.
  const pisos = (v, K) => {
    const e = R(v.e), nombre = ['1/8', '1/4', '1/2', '1', '2', '4', '8'];
    let h = '';
    for (let g = 3; g >= -3; g--) {
      const y = 12 + (3 - g) * 23;
      h += K.r(70, y, 70, 20, g === e ? 'fA' : g === 0 ? 'fg' : 'fc', 5) + K.t(105, y + 15, nombre[g + 3], 's') + K.t(60, y + 15, K.sig(g), g === e ? 's ta' : 's tm', 'end');
    }
    return h + K.t(30, 87, 'saltos', 's tm') + K.t(196, 40, '↑ × 2', 'ta', 'start') + K.t(196, 150, '↓ ÷ 2', 'tg', 'start') + K.t(240, 94, v.r || '', 'b') + K.t(170, 188, v.t || '', 's tm');
  };
  // La recta de los exponentes con las potencias de 2: v.w ventana, v.a si se ve, v.m la marca de log₂ 10.
  const entre = (v, K) => {
    const X = t => 30 + t * 56;
    let h = K.t(170, 22, v.q || '', 'b ta') + K.f(v.a, K.r(X(v.w), 52, 56, 50, 'fa', 6)) + K.l(20, 102, 320, 102, 'gr');
    for (let t = 0; t <= 5; t++) h += K.l(X(t), 96, X(t), 108, 'lm') + K.t(X(t), 124, t, 's') + K.t(X(t), 146, 2 ** t, 's ta');
    h += K.f(v.m, K.l(X(3.32), 44, X(3.32), 102, 'lg gr') + K.c(X(3.32), 102, 5, 'fG') + K.t(X(3.32), 38, '3.32', 's tg'));
    return h + K.t(170, 164, 'arriba: saltos · abajo: potencias de 2', 's tm') + K.t(170, 186, v.r || '', 'tg');
  };
  // Dos tarjetas: la cuenta mala (arriba) y la buena (abajo), con fichas que la prueban.
  const errores = (v, K) => {
    const k = F(v.k || 0);
    let h = K.r(20, 14, 300, 40, 'ff', 10) + K.t(40, 40, '✗', 'b tf') + K.t(180, 40, v.m || '', '');
    h += K.r(20, 64, 300, 40, 'fo', 10) + K.t(40, 90, '✓', 'b to') + K.t(180, 90, v.b || '', '');
    h += fila(K, 170, 122, k, 30, String(R(v.f || 2)), 'fa');
    return h + K.t(170, 172, v.t || '', 's tg');
  };

  xpLec('ari-logaritmos-1', [
    ['Desde cero: duplicar',
      xpMira('dibujo', 'Antes de hablar de logaritmos, mira algo de todos los días: una cosa que se **duplica** una y otra vez.', { dib: colonia, v: { k: 0, a: '', b: '', c: '' }, alto: 192 }, [
        ['En un plato hay una bacteria. Cada hora, cada bacteria se parte en dos.', { k: 0, a: 'hora 0', b: '1 bacteria' }],
        ['Pasa la primera hora: esa única bacteria ahora son 2.', { k: 1, a: 'hora 1', b: '1 · 2 = 2' }],
        ['Pasa otra hora y cada una de las dos se parte: ya son 4.', { k: 2, a: 'hora 2', b: '2 · 2 = 4' }],
        ['Una hora más y son 8. Multiplicar por 2 cada vez se llama duplicar.', { k: 3, a: 'hora 3', b: '2 · 2 · 2 = 8' }],
        ['En la cuarta hora hay 16: multiplicamos el 2 cuatro veces seguidas.', { k: 4, a: 'hora 4', b: '2 · 2 · 2 · 2 = 16' }],
        ['Eso se escribe corto, con un 4 pequeño arriba. Se llama potencia.', { c: '2⁴ = 16: la base es 2 y el exponente es 4' }],
      ], 'Una potencia dice cuántas veces se multiplica un número: la base se repite tantas veces como diga el exponente.'),
      xpHaz('casillas', 'Ahora empiezan **3** bacterias y cada hora se duplican. ¿Cuántas hay en cada momento?',
        { filas: [{ tex: '$\\text{a la hora 1}$', r: '6' }, { tex: '$\\text{a la hora 2}$', r: '12' }], fichas: ['6', '12', '5', '9'], pista: 'Cada hora se multiplica por 2 lo que había.' },
        'Duplicar es multiplicar por 2 lo que ya se tenía.')],
    ['La pregunta por el exponente',
      xpMira('dibujo', 'Hasta ahora sabías cuántas veces y buscabas el resultado. Ahora la pregunta va **al revés**.', { dib: cadena, v: { b: 2, e: 0, q: '', r: '' }, alto: 170 }, [
        ['Antes: me dicen duplicar cuatro veces y yo calculo que sale 16.', { e: 4, q: '2⁴ = ?', r: 'sale 16' }],
        ['Ahora me dicen: quiero llegar a 8. ¿Cuántas veces tengo que duplicar?', { e: 0, q: '2 elevado a ? = 8', r: '' }],
        ['Empiezo en 1 y duplico una vez: llego a 2. Todavía falta.', { e: 1, r: '1 salto' }],
        ['Duplico de nuevo: llego a 4. Aún no es 8.', { e: 2, r: '2 saltos' }],
        ['Con el tercer salto llego a 8. La respuesta es 3.', { e: 3, r: '3 saltos: llegamos a 8' }],
        ['Esa pregunta tiene nombre: logaritmo. Pregunta cuántas veces hay que multiplicar.', { q: 'logaritmo: ¿cuántas veces?', r: 'para llegar a 8 con doses: 3' }],
      ], 'El logaritmo es la cantidad de veces que se multiplica la base para llegar a un número.'),
      xpHaz('dibujo', 'Mueve los saltos hasta que la cadena del 2 llegue justo a **16**.',
        { alto: 214, v: { b: 2, e: 0, q: '2 elevado a ? = 16', r: '' }, manijas: [{ k: 'e', min: 0, max: 4, et: 'saltos' }], metas: { e: 4 }, dib: cadena, pista: 'Cuenta un salto por cada vez que duplicas.' },
        'Hicieron falta 4 saltos: ese 4 es el logaritmo de 16 en base 2.')],
    ['Cómo se escribe',
      xpMira('dibujo', 'Un logaritmo se escribe con la palabra **log**. Dice lo mismo que una potencia, pero pregunta por el exponente.', { dib: escribe, v: { h: 0, l: 0, t: '' }, alto: 200 }, [
        ['Esta es una potencia que ya conoces: 2 multiplicado cuatro veces da 16.', { h: 0 }],
        ['Escribimos log, un 2 pequeño abajo y al lado el número 16.', { l: 1 }],
        ['El 2 es la base en las dos escrituras: el número que se repite.', { h: 1 }],
        ['El 16 era el resultado de la potencia. Ahora va justo al lado de log.', { h: 2 }],
        ['El 4 era el exponente. Ahora es lo que vale el logaritmo.', { h: 3 }],
        ['Se lee así: logaritmo en base 2 de 16 es igual a 4.', { h: 0, t: '«logaritmo en base 2 de 16 es 4»' }],
      ], '$\\log_2 16 = 4$ dice lo mismo que $2^4 = 16$: el logaritmo vale el exponente.'),
      xpHaz('casillas', 'Sabiendo que $3^2 = 9$ y que $6^2 = 36$, completa cada dato.',
        { filas: [{ tex: '$\\log_3 9 \\text{ vale}$', r: '2' }, { tex: '$\\text{base de } \\log_6 36$', r: '6' }], fichas: ['2', '6', '9', '36', '3'], pista: 'El logaritmo vale el exponente y la base es el número que se repite.' },
        'La base se repite, el número es la meta y el logaritmo es el exponente.')],
    ['Otras bases',
      xpMira('dibujo', 'La base no tiene que ser 2. Puede ser **3**, **5** u otro número: solo cambia el tamaño de cada salto.', { dib: cadena, v: { b: 3, e: 0, q: '', r: '' }, alto: 170 }, [
        ['Con base 3, cada salto multiplica por 3. Queremos llegar a 27.', { b: 3, e: 0, q: 'log₃ 27 = ?', r: '' }],
        ['Primer salto: 1 por 3 es 3. Va una vez.', { e: 1, r: '1 salto' }],
        ['Segundo salto: 3 por 3 es 9. Van dos veces.', { e: 2, r: '2 saltos' }],
        ['Tercer salto: 9 por 3 es 27. Entonces el logaritmo vale 3.', { e: 3, r: 'log₃ 27 = 3' }],
        ['Con base 5 se hace igual: dos saltos llegan a 25.', { b: 5, e: 2, q: 'log₅ 25 = ?', r: 'log₅ 25 = 2' }],
        ['La base dice de cuánto es cada salto y el logaritmo, cuántos fueron.', { r: 'base: el salto · logaritmo: cuántos' }],
      ], 'Para hallar un logaritmo, empieza en 1 y multiplica por la base hasta llegar al número.'),
      xpHaz('casillas', 'Cuenta los saltos de cada uno.',
        { filas: [{ tex: '$\\log_6 36$', r: '2' }, { tex: '$\\log_3 81$', r: '4' }], fichas: ['2', '4', '6', '27'], pista: 'Multiplica la base por sí misma y cuenta cuántas veces aparece.' },
        '$6 \\cdot 6 = 36$ son dos factores y $3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$ son cuatro.')],
    ['Base 10: contar ceros',
      xpMira('dibujo', 'La base más usada es **10**, porque nuestros números se cuentan de diez en diez. Y ahí hay un atajo.', { dib: ceros, v: { z: 1, t: '', r: '' }, alto: 160 }, [
        ['El número 10 es un uno seguido de un cero.', { z: 1, t: '10', r: '10 = 10¹' }],
        ['Multiplicar por 10 agrega un cero: 10 por 10 es 100.', { z: 2, t: '100', r: '10 · 10 = 100' }],
        ['100 tiene dos ceros y su logaritmo en base 10 vale 2.', { r: 'log 100 = 2' }],
        ['Cuando no se escribe la base pequeña, se entiende que es 10.', { r: 'log 100 quiere decir log en base 10' }],
        ['Diez millones tiene siete ceros: su logaritmo vale 7.', { z: 7, t: '10 000 000', r: 'log 10 000 000 = 7' }],
        ['Ojo: el atajo solo sirve para un 1 seguido únicamente de ceros.', { r: '500 no es un 1 seguido de ceros' }],
      ], 'En base 10, el logaritmo de un 1 seguido de ceros es la cantidad de ceros.'),
      xpHaz('dibujo', 'Agrega ceros hasta armar el número cuyo logaritmo en base 10 vale **8**.',
        { alto: 206, v: { z: 1, t: 'log del número = 8', r: '' }, manijas: [{ k: 'z', min: 1, max: 8, et: 'ceros' }], metas: { z: 8 }, dib: ceros, pista: 'Cada unidad del logaritmo es un cero.' },
        'Un 1 con ocho ceros es cien millones, y su logaritmo vale 8.')],
    ['El 1, la base y las mitades',
      xpMira('dibujo', 'Hay tres casos que conviene mirar con calma: el número **1**, la propia **base** y las **fracciones**.', { dib: pisos, v: { e: 3, r: '', t: '' }, alto: 196 }, [
        ['¿Cuánto vale el logaritmo de 1? Sin dar ningún salto ya estás en 1.', { e: 0, r: 'log₂ 1 = 0' }],
        ['Cero saltos. Por eso el logaritmo de 1 es 0 en cualquier base.', { t: 'también log₇ 1 = 0 y log 1 = 0' }],
        ['Un solo salto llega a la base misma: su logaritmo vale 1.', { e: 1, r: 'log₂ 2 = 1', t: '' }],
        ['Hacia atrás se divide: del 1 bajamos a un medio. Es un salto negativo.', { e: -1, r: 'log₂ ½ = −1' }],
        ['Dos divisiones llegan a un cuarto, así que el logaritmo vale menos 2.', { e: -2, r: 'log₂ ¼ = −2' }],
        ['Por más que dividas, nunca llegas a 0 ni a un número negativo.', { e: -3, r: 'log₂ 0 no existe', t: 'solo los números mayores que 0 tienen logaritmo' }],
      ], 'El logaritmo de 1 es 0, el de la base es 1 y el de una fracción como $\\tfrac14$ es negativo.'),
      xpHaz('casillas', 'Completa estos tres casos.',
        { filas: [{ tex: '$\\log_9 1$', r: '0' }, { tex: '$\\log_9 9$', r: '1' }, { tex: '$\\log_3 \\tfrac13$', r: '−1' }], fichas: ['0', '1', '−1', '9', '3'], pista: 'Piensa en los saltos: ninguno, uno hacia adelante o uno hacia atrás.' },
        'Ningún salto es 0, un salto es 1 y un salto hacia atrás es −1.')],
    ['Entre dos enteros',
      xpMira('dibujo', 'No siempre se cae justo. Si el número **no es una potencia** de la base, el logaritmo queda entre dos enteros.', { dib: entre, v: { w: 3, a: 0, m: 0, q: '', r: '' }, alto: 196 }, [
        ['Queremos el logaritmo en base 2 de 10. Duplicando nunca sale 10.', { q: 'log₂ 10 = ?', r: '1, 2, 4, 8, 16… el 10 no está' }],
        ['Con tres saltos llego a 8: todavía no alcanzo el 10.', { a: 1, w: 3, r: '2³ = 8: se queda corto' }],
        ['Con cuatro saltos llego a 16: ya me pasé.', { r: '2⁴ = 16: se pasa' }],
        ['Entonces la respuesta está entre 3 y 4. No es un número entero.', { r: 'log₂ 10 está entre 3 y 4' }],
        ['Una calculadora da cerca de 3.32: está más cerca del 3.', { m: 1, r: 'log₂ 10 ≈ 3.32 (≈ es «casi igual»)' }],
        ['Para encerrar un logaritmo basta hallar las dos potencias vecinas.', { r: 'una se queda corta y la otra se pasa' }],
      ], 'Si $2^3 < 10 < 2^4$, entonces $\\log_2 10$ está entre 3 y 4.'),
      xpHaz('dibujo', 'Mueve la ventana a donde queda $\\log_2 20$.',
        { alto: 240, v: { w: 0, a: 1, m: 0, q: 'log₂ 20 = ?', r: '' }, manijas: [{ k: 'w', min: 0, max: 4, et: 'desde qué entero' }], metas: { w: 4 }, dib: entre, pista: 'Busca la potencia de 2 que queda justo antes de 20 y la que queda justo después.' },
        '20 está entre 16 y 32, así que su logaritmo está entre 4 y 5.')],
    ['Errores comunes',
      xpMira('dibujo', 'Antes de seguir, mira los **tropiezos** más repetidos. Arriba va la cuenta mala y abajo la buena.', { dib: errores, v: { m: '', b: '', k: 0, f: 2, t: '' }, alto: 186 }, [
        ['Primer error: dividir. El logaritmo no es el número partido por la base.', { m: 'log₂ 8 = 8 ÷ 2 = 4', b: 'log₂ 8 = 3', k: 3, f: 2, t: 'son tres factores de 2' }],
        ['Segundo: cambiar de puesto la base. La base es el número que se repite.', { m: 'log₉ 3 = 2', b: 'log₃ 9 = 2', k: 2, f: 3, t: 'el 3 se repite dos veces' }],
        ['Tercero: decir que el logaritmo de la base es 0. Hay un salto.', { m: 'log₅ 5 = 0', b: 'log₅ 5 = 1', k: 1, f: 5, t: 'un factor de 5' }],
        ['Cuarto: decir que el logaritmo de 1 es 1. No hay ningún salto.', { m: 'log₅ 1 = 1', b: 'log₅ 1 = 0', k: 0, t: 'ningún factor' }],
        ['Quinto: sacar el logaritmo de un negativo. Multiplicando doses nunca sale.', { m: 'log₂ (−8) = −3', b: 'log₂ (−8) no existe', t: '2 · 2 · 2 es 8, no −8' }],
      ], 'El logaritmo cuenta factores: no divide, y solo existe para números mayores que 0.'),
      xpHaz('casillas', 'Evita las trampas y completa.',
        { filas: [{ tex: '$\\log_9 81$', r: '2' }, { tex: '$\\log_4 4$', r: '1' }], fichas: ['2', '1', '9', '0', '4'], pista: 'Cuenta cuántas veces se multiplica la base; no dividas.' },
        '$9 \\cdot 9 = 81$ son dos factores, y la base sola es un factor.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una noticia: en cada ronda se multiplica por **6** la gente nueva que la oye. ¿En qué ronda son **1 296** personas nuevas?',
        { alto: 214, v: { b: 6, e: 0, q: 'log₆ 1 296 = ?', r: '' }, manijas: [{ k: 'e', min: 0, max: 4, et: 'rondas' }], metas: { e: 4 }, dib: cadena, pista: 'Multiplica por 6 desde 1 hasta llegar a 1 296.' },
        'Son 4 rondas: $6 \\cdot 6 \\cdot 6 \\cdot 6 = 1\\,296$, así que $\\log_6 1\\,296 = 4$.')],
  ], 'El logaritmo responde cuántas veces hay que multiplicar la base para llegar a un número.');

  // ------------------------------------------------------------------------------------------------ escenas de la lección 2
  // Dos grupos de fichas que se juntan: v.m y v.n fichas, v.j de 0 (separados) a 1 (juntos).
  const juntos = (v, K) => {
    const m = F(v.m), n = F(v.n), w = 24, b = String(R(v.b));
    let h = K.t(170, 28, v.t || '', 'b ta');
    h += fila(K, K.lerp(88, 170 - n * w / 2, v.j), 58, m, w, b, 'fa') + fila(K, K.lerp(252, 170 + m * w / 2, v.j), 58, n, w, b, 'fg');
    h += K.f(v.j, K.cota(170 - (m + n) * w / 2, 98, 170 + (m + n) * w / 2, 98, `${m + n} fichas`));
    return h + K.t(170, 142, v.r || '', 'tg');
  };
  // Fichas arriba y abajo; v.k parejas tachadas. v.m y v.o: grupos de arriba (dos colores); v.n: abajo.
  const tachar = (v, K) => {
    const m = F(v.m), o = F(v.o || 0), n = F(v.n), k = F(v.k), w = 26, total = m + o, x0 = 170 - total * w / 2, b = String(R(v.b));
    let h = K.t(170, 26, v.t || '', 'b ta');
    h += fila(K, 170, 46, total, w, b, i => (i < k ? 'fc' : i < m ? 'fa' : 'fg'));
    if (total) h += K.l(x0, 76, x0 + total * w, 76, 'gr');
    h += fila(K, x0 + n * w / 2, 84, n, w, b, i => (i < k ? 'fc' : 'ff'));
    for (let i = 0; i < k && i < n; i++) h += K.l(x0 + i * w + 2, 68, x0 + (i + 1) * w - 2, 46, 'lf gr') + K.l(x0 + i * w + 2, 106, x0 + (i + 1) * w - 2, 84, 'lf gr');
    return h + K.t(170, 140, v.r || '', 'tg');
  };
  // v.g copias de un grupo de v.n fichas.
  const copias = (v, K) => {
    const g = F(v.g), n = F(v.n), w = 22, ancho = n * w + 12;
    let h = K.t(170, 28, v.t || '', 'b ta');
    for (let i = 0; i < g; i++) {
      const cx = 170 + (i - (g - 1) / 2) * (ancho + 8);
      h += K.r(cx - ancho / 2, 52, ancho, 34, 'fn', 8) + fila(K, cx, 58, n, w, String(R(v.b)), i % 2 ? 'fg' : 'fa') + K.t(cx, 106, `copia ${i + 1}`, 's tm');
    }
    return h + K.t(170, 142, v.r || '', 'tg');
  };
  // Dos logaritmos que se vuelven uno: v.j de 0 a 1.
  const unir = (v, K) => {
    const xa = K.lerp(84, 122, v.j), xb = K.lerp(256, 218, v.j);
    let h = K.t(170, 24, v.t || '', 's tm') + K.r(xa - 46, 40, 92, 40, 'fa', 10) + K.t(xa, 66, v.a || '') + K.r(xb - 46, 40, 92, 40, 'fg', 10) + K.t(xb, 66, v.c || '');
    h += K.t(170, 66, v.o || '+', 'b');
    h += K.f(v.j, K.l(xa, 80, 170, 104, 'lm') + K.l(xb, 80, 170, 104, 'lm') + K.r(90, 104, 160, 40, 'fA', 10) + K.t(170, 130, v.u || '', 'b'));
    return h + K.t(170, 172, v.r || '', 'tg');
  };
  // La regla en base 10 (en décimas). v.c escoge los saltos; v.s cuántos se ven.
  const SALTOS = [[3], [10], [10, 3], [3, 3], [10, -3]];
  const regla = (v, K) => {
    const X = d => 24 + d * 292 / 30, s = SALTOS[R(v.c)] || [];
    let h = K.t(170, 20, v.q || '', 'b ta') + K.l(18, 96, 322, 96, 'gr');
    for (let d = 0; d <= 30; d++) h += K.l(X(d), d % 10 ? 92 : 86, X(d), d % 10 ? 100 : 106, d % 10 ? 'lr' : 'lm');
    for (const d of [0, 10, 20, 30]) h += K.t(X(d), 124, d / 10, 's');
    let a = 0;
    s.forEach((d, i) => {
      const k = clip(v.s - i), y = 48 + i * 22;
      if (k > 0) h += K.ar(X(a), y, X(a + d * k), y, d < 0 ? 'lf gr' : i ? 'lg gr' : 'la gr') + K.t(X(a + d / 2), y - 5, `${d < 0 ? '−' : '+'}${Math.abs(d) / 10}`, d < 0 ? 's tf' : i ? 's tg' : 's ta');
      a += d;
    });
    return h + K.t(170, 148, v.r || '', 'tg');
  };

  xpLec('ari-logaritmos-2', [
    ['Desde cero: contar factores',
      xpMira('dibujo', 'Un **factor** es cada número que se está multiplicando. Un logaritmo, en el fondo, cuenta factores iguales.', { dib: juntos, v: { b: 3, m: 0, n: 0, j: 0, t: '', r: '' }, alto: 160 }, [
        ['El número 27 se puede desarmar: 3 por 3 por 3.', { m: 3, t: '27 = 3 · 3 · 3', r: '3 fichas de 3' }],
        ['El logaritmo en base 3 de 27 cuenta esas fichas: son 3.', { r: 'log₃ 27 = 3' }],
        ['El 9 son dos fichas de 3, así que su logaritmo vale 2.', { n: 2, t: '27     y     9', r: 'log₃ 9 = 2' }],
        ['Piensa en cada logaritmo como una bolsa con tantas fichas.', { r: 'logaritmo = contar fichas iguales' }],
        ['Si vaciamos las dos bolsas en una, las fichas se suman.', { j: 1, r: '3 fichas y 2 fichas son 5 fichas' }],
        ['Con esa imagen salen las tres leyes de los logaritmos. Una ley es una regla que siempre se cumple.', { r: 'ley: regla que siempre funciona' }],
      ], 'Un logaritmo cuenta cuántos factores iguales a la base forman el número.'),
      xpHaz('casillas', 'Cuenta las fichas de 3 que forman cada número.',
        { filas: [{ tex: '$\\log_3 81$', r: '4' }, { tex: '$\\log_3 3$', r: '1' }], fichas: ['4', '1', '3', '27', '2'], pista: 'Desarma el número en treses y cuéntalos.' },
        '$81 = 3 \\cdot 3 \\cdot 3 \\cdot 3$ son cuatro fichas y 3 es una sola.')],
    ['El producto se vuelve suma',
      xpMira('dibujo', 'Primera ley. ¿Qué pasa con el logaritmo cuando los números se **multiplican**?', { dib: juntos, v: { b: 5, m: 0, n: 0, j: 0, t: '', r: '' }, alto: 160 }, [
        ['Queremos multiplicar 25 por 125 sin hacer esa cuenta grande.', { t: 'log₅ (25 · 125)' }],
        ['25 son dos fichas de 5 y 125 son tres fichas de 5.', { m: 2, n: 3, r: 'log₅ 25 = 2     log₅ 125 = 3' }],
        ['Multiplicar los dos números es poner todas las fichas juntas.', { j: 1, r: 'ninguna ficha se pierde' }],
        ['Juntas son 5 fichas, así que el logaritmo del producto vale 5.', { r: 'log₅ (25 · 125) = 5' }],
        ['Ese 5 salió de sumar: 2 más 3. Esa es la ley del producto.', { r: 'log₅ 25 + log₅ 125 = 2 + 3' }],
        ['En general, con la misma base: producto adentro, suma afuera.', { t: 'log (M · N) = log M + log N', r: 'M y N son dos números positivos' }],
      ], 'El logaritmo de un producto es la suma de los logaritmos, con la misma base.'),
      xpHaz('casillas', 'Suma los logaritmos de cada factor.',
        { filas: [{ tex: '$\\log_4 (16 \\cdot 4)$', r: '3' }, { tex: '$\\log (10 \\cdot 1\\,000)$', r: '4' }], fichas: ['3', '4', '2', '6'], pista: 'Halla el logaritmo de cada número por separado y súmalos.' },
        '$2 + 1 = 3$ y $1 + 3 = 4$.')],
    ['El cociente se vuelve resta',
      xpMira('dibujo', 'Segunda ley. Ahora los números se **dividen**: mira qué les pasa a las fichas.', { dib: tachar, v: { b: 2, m: 0, o: 0, n: 0, k: 0, t: '', r: '' }, alto: 154 }, [
        ['Dividamos 32 entre 4. Las fichas de 32 van arriba y las de 4 abajo.', { m: 5, n: 2, t: '32 ÷ 4', r: '5 arriba y 2 abajo' }],
        ['32 son cinco fichas de 2 y 4 son dos fichas de 2.', { r: 'log₂ 32 = 5     log₂ 4 = 2' }],
        ['Un 2 de arriba dividido entre un 2 de abajo da 1: se van.', { k: 1, r: '2 ÷ 2 = 1' }],
        ['Se va otra pareja. Ya no queda ninguna ficha abajo.', { k: 2, r: 'se fueron 2 parejas' }],
        ['Arriba sobreviven 3 fichas: el logaritmo del cociente vale 3.', { r: 'log₂ (32 ÷ 4) = 3' }],
        ['Salió de restar 5 menos 2. Dividir adentro es restar afuera.', { t: 'log (M ÷ N) = log M − log N', r: '5 − 2 = 3' }],
      ], 'El logaritmo de un cociente es la resta de los logaritmos: el de arriba menos el de abajo.'),
      xpHaz('casillas', 'Resta: el logaritmo de arriba menos el de abajo.',
        { filas: [{ tex: '$\\log_5 (625 \\div 5)$', r: '3' }, { tex: '$\\log_2 (256 \\div 8)$', r: '5' }], fichas: ['3', '5', '4', '8', '2'], pista: 'Cuenta las fichas de cada número y quita las de abajo.' },
        '$4 - 1 = 3$ y $8 - 3 = 5$.')],
    ['La potencia multiplica',
      xpMira('dibujo', 'Tercera ley. ¿Y si el número de adentro está elevado a una **potencia**?', { dib: copias, v: { b: 3, g: 1, n: 2, t: '', r: '' }, alto: 156 }, [
        ['Mira el 9. Son dos fichas de 3 en un grupo.', { g: 1, t: '9 = 3 · 3', r: 'log₃ 9 = 2' }],
        ['9 al cubo son tres copias del 9 multiplicadas entre sí.', { t: '9³ = 9 · 9 · 9', r: 'vamos a copiar el grupo' }],
        ['Con la segunda copia ya hay cuatro fichas.', { g: 2, r: '9 · 9 tiene 4 fichas' }],
        ['Con la tercera copia hay seis fichas en total.', { g: 3, r: '9 · 9 · 9 tiene 6 fichas' }],
        ['Son 3 grupos de 2: el exponente multiplica al logaritmo.', { r: 'log₃ (9³) = 3 · 2 = 6' }],
        ['El exponente de adentro baja y queda multiplicando afuera.', { t: 'log (Mᵖ) = p · log M', r: 'p es el exponente' }],
      ], 'El logaritmo de una potencia es el exponente multiplicado por el logaritmo de la base de esa potencia.'),
      xpHaz('casillas', 'Baja el exponente y multiplica.',
        { filas: [{ tex: '$\\log_2 (4^5)$', r: '10' }, { tex: '$\\log (100^3)$', r: '6' }], fichas: ['10', '6', '7', '5', '8'], pista: 'Primero el logaritmo del número que se repite; luego multiplica por las copias.' },
        '$5 \\cdot 2 = 10$ y $3 \\cdot 2 = 6$.')],
    ['Al revés: juntar en uno',
      xpMira('dibujo', 'Las leyes también se usan **al revés**: dos logaritmos se pueden volver uno solo.', { dib: unir, v: { a: '', c: '', o: '+', u: '', j: 0, t: '', r: '' }, alto: 184 }, [
        ['Miremos log 2 más log 50. Ninguno da un número entero.', { a: 'log 2', c: 'log 50', t: 'base 10 los dos' }],
        ['Como se están sumando, juntamos los números multiplicándolos.', { j: 1, u: 'log (2 · 50)', r: 'suma afuera, producto adentro' }],
        ['2 por 50 es 100, y ese sí es fácil: vale 2.', { u: 'log 100', r: 'log 2 + log 50 = 2' }],
        ['Con una resta se divide. Mira este otro caso en base 2.', { j: 0, a: 'log₂ 48', c: 'log₂ 6', o: '−', u: '', t: 'base 2 los dos', r: '' }],
        ['48 dividido entre 6 es 8. Queda un solo logaritmo.', { j: 1, u: 'log₂ 8', r: 'resta afuera, cociente adentro' }],
        ['Y log en base 2 de 8 vale 3. Salió sin calculadora.', { r: 'log₂ 48 − log₂ 6 = 3' }],
        ['Importante: solo se pueden juntar si los dos tienen la misma base.', { t: 'misma base, siempre' }],
      ], 'Suma de logaritmos: se multiplican los números. Resta: se dividen. Siempre con la misma base.'),
      xpHaz('casillas', 'Junta en un solo logaritmo y calcula.',
        { filas: [{ tex: '$\\log 20 + \\log 50$', r: '3' }, { tex: '$\\log_2 48 - \\log_2 3$', r: '4' }], fichas: ['3', '4', '70', '45', '2'], pista: 'La suma multiplica los números; la resta los divide.' },
        '$\\log 1\\,000 = 3$ y $\\log_2 16 = 4$.')],
    ['Un dato, muchos logaritmos',
      xpMira('dibujo', 'En base 10 casi ningún logaritmo sale entero. Pero con **un solo dato** y las leyes se calculan muchos.', { dib: regla, v: { c: 0, s: 0, q: '', r: '' }, alto: 160 }, [
        ['El dato: el logaritmo de 2 en base 10 vale casi 0.3.', { c: 0, s: 1, q: 'dato', r: 'log 2 ≈ 0.3' }],
        ['El de 10 vale exactamente 1: es un salto entero.', { c: 1, q: 'el otro conocido', r: 'log 10 = 1' }],
        ['Como 20 es 10 por 2, saltamos 1 y luego 0.3.', { c: 2, s: 2, q: 'log 20', r: 'log 20 ≈ 1 + 0.3 = 1.3' }],
        ['4 es 2 por 2: son dos saltos de 0.3.', { c: 3, q: 'log 4', r: 'log 4 ≈ 0.3 + 0.3 = 0.6' }],
        ['5 es 10 dividido entre 2: avanzamos 1 y devolvemos 0.3.', { c: 4, q: 'log 5', r: 'log 5 ≈ 1 − 0.3 = 0.7' }],
        ['La receta: escribe el número usando dieces y doses.', { r: 'producto: avanza · cociente: devuelve' }],
      ], 'Se escribe el número como productos y cocientes de números conocidos y se suman o restan sus logaritmos.'),
      xpHaz('dibujo', 'Mueve la marca a donde queda **log 50**. Piensa que 50 es 100 dividido entre 2.',
        { alto: 184, v: { d: 0 }, manijas: [{ k: 'd', min: 0, max: 30, et: 'décimas' }], metas: { d: 17 },
          dib: (v, K) => { const X = d => 24 + d * 292 / 30; let h = K.t(170, 22, 'log 100 = 2     log 2 ≈ 0.3', 'tg') + K.l(18, 80, 322, 80, 'gr'); for (let d = 0; d <= 30; d++) h += K.l(X(d), d % 10 ? 76 : 70, X(d), d % 10 ? 84 : 90, d % 10 ? 'lr' : 'lm'); for (const d of [0, 10, 20, 30]) h += K.t(X(d), 108, d / 10, 's'); return h + K.c(X(v.d), 80, 7, 'fA') + K.t(X(v.d), 56, (Math.round(v.d) / 10).toFixed(1), 'ta'); },
          pista: 'Parte del logaritmo de 100 y devuelve el salto del 2.' },
        '$\\log 50 \\approx 2 - 0.3 = 1.7$.')],
    ['Varias leyes en una cuenta',
      xpMira('dibujo', 'Una sola cuenta puede mezclar las leyes. Se aplican **una por una**, leyendo las operaciones.', { dib: tachar, v: { b: 2, m: 0, o: 0, n: 0, k: 0, t: '', r: '' }, alto: 154 }, [
        ['Vamos a calcular el logaritmo de 16 por 8 dividido entre 4.', { t: 'log₂ (16 · 8 ÷ 4)' }],
        ['El 16 aporta cuatro fichas de 2.', { m: 4, r: '4' }],
        ['El 8 está multiplicando: agrega tres fichas más.', { o: 3, r: '4 + 3' }],
        ['El 4 está dividiendo: trae dos fichas abajo.', { n: 2, r: '4 + 3 y 2 abajo' }],
        ['Cada ficha de abajo se lleva una de arriba.', { k: 2, r: '4 + 3 − 2' }],
        ['Quedan cinco fichas: toda la expresión vale 5.', { r: '4 + 3 − 2 = 5' }],
        ['Si hay una potencia, su exponente baja a multiplicar antes de sumar o restar.', { m: 0, o: 0, n: 0, k: 0, t: 'log (11³ ÷ 13)', r: '3 · log 11 − log 13' }],
      ], 'Potencia: multiplica. Multiplicación: suma. División: resta.'),
      xpHaz('fichas', 'Separa $\\log (2^5 \\cdot 7)$: pon el número que baja y el signo.',
        { slots: [{ x: 110, y: 62, w: 52, et: 'número' }, { x: 230, y: 62, w: 52, et: 'signo' }], fichas: ['5', '+', '−', '2'], meta: ['5', '+'], alto: 110, pista: 'El exponente baja y el 7 está multiplicando.',
          fondo: K => K.t(170, 24, '▢ · log 2   ▢   log 7', 'ta') },
        '$\\log(2^5 \\cdot 7) = 5 \\log 2 + \\log 7$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Estas son las **confusiones** más frecuentes. Arriba va la cuenta mala y abajo la correcta.', { dib: errores, v: { m: '', b: '', k: 0, f: 2, t: '' }, alto: 186 }, [
        ['Primer error: partir una suma. No hay ninguna ley para sumas adentro.', { m: 'log₂ (4 + 4) = log₂ 4 + log₂ 4', b: 'log₂ (4 + 4) = log₂ 8 = 3', t: 'la cuenta mala daría 4' }],
        ['Segundo: multiplicar los logaritmos. Producto adentro es suma afuera.', { m: 'log (M · N) = log M · log N', b: 'log (M · N) = log M + log N', t: 'las fichas se juntan: se suman' }],
        ['Tercero: dividir los logaritmos. Cociente adentro es resta afuera.', { m: 'log (M ÷ N) = log M ÷ log N', b: 'log (M ÷ N) = log M − log N', t: 'las fichas se tachan: se restan' }],
        ['Cuarto: el exponente solo baja si está sobre el número de adentro.', { m: '(log₂ 8)² = 2 · log₂ 8', b: 'log₂ (8²) = 2 · log₂ 8', t: '3² es 9, pero 2 · 3 es 6' }],
        ['Quinto: juntar bases distintas. Cada logaritmo se calcula por aparte.', { m: 'log₂ 4 + log₃ 9 = log₅ 13', b: 'log₂ 4 + log₃ 9 = 2 + 2', t: 'las leyes piden la misma base' }],
      ], 'Las leyes sirven para productos, cocientes y potencias dentro del logaritmo, no para sumas.'),
      xpHaz('casillas', 'Parecen iguales, pero no lo son. Calcula cada uno.',
        { filas: [{ tex: '$\\log_2 (16 + 16)$', r: '5' }, { tex: '$\\log_2 16 + \\log_2 16$', r: '8' }], fichas: ['5', '8', '4', '16', '32'], pista: 'En el primero se suma adentro antes de buscar el exponente.' },
        'Adentro se suma: $\\log_2 32 = 5$. Afuera se suman logaritmos: $4 + 4 = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Una canción tenía **1 000** reproducciones y se multiplicaron por **100**. Halla el logaritmo del total.',
        { filas: [{ tex: '$\\log 1\\,000$', r: '3' }, { tex: '$\\log 100$', r: '2' }, { tex: '$\\log (1\\,000 \\cdot 100)$', r: '5' }], fichas: ['3', '2', '5', '6', '1'], pista: 'En base 10 cuenta los ceros; el producto suma los logaritmos.' },
        'El total son 100 000 y su logaritmo es $3 + 2 = 5$.')],
  ], 'Las leyes salen de contar fichas: el producto suma, el cociente resta y la potencia multiplica.');

  // ------------------------------------------------------------------------------------------------ escenas de la lección 3
  // Un patio cuadrado de v.s baldosas de lado.
  const patio = (v, K) => {
    const s = F(v.s), w = 22;
    let h = K.t(170, 20, v.a || '', 'ta');
    for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) h += K.r(170 - s * w / 2 + j * w + 1, 32 + i * w + 1, w - 2, w - 2, i % 2 ? 'fa' : 'fg', 3);
    return h + K.t(170, 172, v.r || '', '');
  };
  // La familia de tres: base, exponente y potencia; v.q marca la que se busca.
  const familia = (v, K) => {
    const q = R(v.q), nodo = (x, y, val, et, k) => K.c(x, y, 28, q === k ? 'fA' : 'fc') + K.t(x, y + 6, q === k && !v.v ? '?' : val, 'b') + K.t(x, y + 44, et, q === k ? 's ta' : 's tm');
    return K.t(170, 20, v.t || '', 'b ta') + K.l(100, 70, 240, 70, 'lm') + K.l(80, 70, 170, 132, 'lm') + K.l(260, 70, 170, 132, 'lm')
      + nodo(80, 62, v.b, 'base', 2) + nodo(260, 62, v.e, 'exponente', 3) + nodo(170, 132, v.p, 'potencia', 1) + K.t(300, 150, v.r || '', 'tg', 'end');
  };
  // Dos máquinas seguidas; v.x de 0 a 4 mueve la ficha.
  const maquinas = (v, K) => {
    const X = x => 28 + x * 71, x = v.x;
    let h = K.t(170, 22, v.t || '', 'b ta') + K.l(28, 84, 312, 84, 'lm');
    h += K.r(66, 64, 66, 40, 'fa', 10) + K.t(99, 90, v.f || '') + K.r(208, 64, 66, 40, 'fg', 10) + K.t(241, 90, v.g || '');
    h += K.c(X(0), 84, 20, 'fc') + K.t(X(0), 90, v.a || '', 'b') + K.c(170, 84, 22, x >= 2 ? 'fa' : 'fc') + K.t(170, 90, x >= 1.9 ? v.m || '' : '?', 'b')
      + K.c(312, 84, 20, x >= 4 ? 'fA' : 'fc') + K.t(312, 90, x >= 3.9 ? v.z || '' : '?', 'b');
    return h + K.c(X(x), 124, 6, 'fA') + K.t(170, 154, 'primera máquina        segunda máquina', 's tm');
  };
  // Las fichas del número repartidas por la raíz: v.s separa en v.g grupos.
  const reparte = (v, K) => {
    const n = 6, g = Math.max(1, R(v.g)), w = 26, c = n / g, s = clip(v.s) * 20;
    let h = K.t(170, 28, v.t || '', 'b ta');
    if (Number.isInteger(c)) for (let j = 0; j < g; j++) h += fila(K, 170 + (j - (g - 1) / 2) * (c * w + s), 60, c, w, '2', j && v.s > 0.5 ? 'fc' : 'fA');
    return h + K.t(170, 110, v.s > 0.5 ? `${g} partes iguales: nos quedamos con una` : 'las 6 fichas juntas', 's tm') + K.t(170, 142, v.r || '', 'tg');
  };
  // 5 + √16 · log₂ 8, capa por capa.
  const orden = (v, K) => {
    const k = R(v.k), X = [60, 170, 280];
    let h = ['5', '√16', 'log₂ 8'].map((t, i) => K.r(X[i] - 42, 14, 84, 34, 'fc', 8) + K.t(X[i], 37, t, 'b')).join('') + K.t(115, 37, '+', 'b') + K.t(225, 37, '·', 'b');
    if (k >= 1) h += ['5', '4', '3'].map((t, i) => K.l(X[i], 48, X[i], 62, 'lm') + K.c(X[i], 78, 16, 'fa') + K.t(X[i], 84, t, 'b')).join('');
    if (k >= 2) h += K.l(170, 94, 216, 110, 'lm') + K.l(280, 94, 234, 110, 'lm') + K.r(196, 108, 58, 30, 'fg', 8) + K.t(225, 129, '12', 'b');
    if (k >= 3) h += K.l(60, 94, 122, 150, 'lm') + K.l(225, 138, 164, 150, 'lm') + K.r(110, 148, 66, 30, 'fA', 8) + K.t(143, 169, '17', 'b');
    return h + K.t(170, 196, v.t || '', 's tg');
  };
  // Una caja dentro de otra: cuando un texto trae «→», esa caja ya está resuelta.
  const cajas = (v, K) => {
    const hecho = t => String(t || '').includes('→');
    return K.t(170, 20, v.t || '', 'b ta') + K.r(40, 32, 260, 112, hecho(v.o) ? 'fA' : 'fc', 14) + K.t(170, 56, v.o || '', 'b')
      + K.r(90, 72, 160, 54, hecho(v.i) ? 'fa' : 'fc', 10) + K.t(170, 105, v.i || '', 'b') + K.t(170, 170, v.m || '', 'tg');
  };
  // Una cuenta (o una búsqueda) línea por línea.
  const CUENTAS = [['2³ · log 100 − ∛27', '8 · 2 − 3', '16 − 3', '13'], ['√▢ − 2 = 3', '√▢ = 3 + 2 = 5', '▢ = 5² = 25', '√25 − 2 = 3']];
  const pasos = (v, K) => {
    const n = F(v.k), l = CUENTAS[n > 4 ? 1 : 0], k = n > 4 ? n - 4 : n;
    return l.map((t, i) => {
      const y = 14 + i * 42;
      return i < k ? K.r(50, y, 240, 34, i === k - 1 ? 'fa' : 'fc', 8) + K.t(170, y + 23, t, 'b') + K.t(32, y + 22, i + 1, 's tm') : K.r(50, y, 240, 34, 'fn d', 8);
    }).join('') + K.t(170, 192, v.t || '', 's tg');
  };

  xpLec('ari-logaritmos-3', [
    ['Desde cero: una familia de tres',
      xpMira('dibujo', 'Potencia, raíz y logaritmo son **parientes**. Para verlo, empecemos con las baldosas de un patio cuadrado.', { dib: patio, v: { s: 0, a: '', r: '' }, alto: 184 }, [
        ['Un patio cuadrado con 3 baldosas de lado tiene 3 filas de 3.', { s: 3, a: 'lado: 3' }],
        ['En total son 9 baldosas, porque 3 por 3 es 9.', { r: '3 · 3 = 9' }],
        ['En esa cuenta se esconden tres números: el 3, el 2 y el 9.', { r: 'el 2: el 3 aparece dos veces' }],
        ['El 3 es la base, el número que se repite.', { a: 'base: 3' }],
        ['El 2 es el exponente: las veces que se repite. Se escribe pequeño arriba.', { a: 'exponente: 2', r: '3² = 9' }],
        ['El 9 es el resultado, y se llama potencia.', { a: 'potencia: 9' }],
        ['Si el patio crece a 5 de lado, son 5 por 5, o sea 25.', { s: 5, a: 'lado: 5', r: '5² = 25' }],
      ], 'En $3^2 = 9$ hay base, exponente y potencia: tres números de una misma familia.'),
      xpHaz('casillas', 'Mira bien quién es quién y completa.',
        { filas: [{ tex: '$4^2$', r: '16' }, { tex: '$\\text{exponente de } 6^3$', r: '3' }], fichas: ['16', '3', '8', '6', '18'], pista: 'El exponente es el número pequeño de arriba y dice cuántas veces se multiplica.' },
        '$4 \\cdot 4 = 16$, y en $6^3$ el 6 se repite 3 veces.')],
    ['Tres preguntas distintas',
      xpMira('dibujo', 'Con la misma familia se pueden hacer **tres preguntas**, según cuál de los tres números falte.', { dib: familia, v: { q: 0, v: 0, b: '2', e: '4', p: '16', t: '', r: '' }, alto: 190 }, [
        ['Tomemos la familia del 2, el 4 y el 16.', { t: '2⁴ = 16' }],
        ['Potencia: conozco la base y el exponente, y busco el resultado.', { q: 1, t: '2⁴ = ?', r: 'sale 16' }],
        ['Raíz: conozco el exponente y el resultado, y busco la base.', { q: 2, t: '∜16 = ?', r: 'es 2' }],
        ['El 4 pequeño de la raíz pregunta: ¿qué número, cuatro veces, da 16?', { v: 1, t: '2 · 2 · 2 · 2 = 16', r: '∜16 = 2' }],
        ['Logaritmo: conozco la base y el resultado, y busco el exponente.', { q: 3, v: 0, t: 'log₂ 16 = ?', r: 'es 4' }],
        ['Si la raíz no lleva número pequeño es cuadrada: se repite dos veces.', { q: 2, v: 1, b: '7', e: '2', p: '49', t: '√49 = 7', r: '7 · 7 = 49' }],
      ], 'La potencia busca el resultado, la raíz la base y el logaritmo el exponente.'),
      xpHaz('casillas', 'Fíjate en qué se busca en cada una.',
        { filas: [{ tex: '$\\sqrt[3]{27}$', r: '3' }, { tex: '$\\log_7 49$', r: '2' }, { tex: '$7^2$', r: '49' }], fichas: ['3', '2', '49', '9', '14'], pista: 'La raíz busca el número que se repite; el logaritmo, cuántas veces.' },
        '$3 \\cdot 3 \\cdot 3 = 27$ y $7 \\cdot 7 = 49$.')],
    ['Operaciones que se deshacen',
      xpMira('dibujo', 'Dos operaciones son **inversas** cuando una deshace lo que hizo la otra, como amarrar y desamarrar.', { dib: maquinas, v: { x: 0, a: '5', f: 'n²', m: '25', g: '√', z: '5', t: '' }, alto: 168 }, [
        ['Dos máquinas seguidas: la segunda deshace lo que hizo la primera.', { x: 0, t: 'elevar y sacar raíz' }],
        ['Entra un 5 y la primera lo eleva al cuadrado: sale 25.', { x: 2 }],
        ['La raíz cuadrada busca qué número al cuadrado da 25: vuelve el 5.', { x: 4, t: '√(5²) = 5' }],
        ['Con el logaritmo pasa igual: 6 elevado a 2 y después log en base 6.', { x: 0, a: '2', f: '6ⁿ', m: '36', g: 'log₆', z: '2', t: 'elevar y sacar logaritmo' }],
        ['Entra 2, sale 36, y el logaritmo devuelve el 2.', { x: 4, t: 'log₆ (6²) = 2' }],
        ['Por eso log₇ de 7³ es 3, sin calcular la potencia.', { t: 'log₇ (7³) = 3' }],
        ['Al revés también funciona: 10 elevado a log 100 vuelve a ser 100.', { x: 0, a: '100', f: 'log', m: '2', g: '10ⁿ', z: '100', t: 'primero log y luego potencia' }],
      ], 'La raíz deshace la potencia, y el logaritmo deshace «elevar la base».'),
      xpHaz('casillas', 'Cada ida y vuelta te deja donde empezaste.',
        { filas: [{ tex: '$\\log_9 (9^5)$', r: '5' }, { tex: '$\\sqrt[3]{11^3}$', r: '11' }], fichas: ['5', '11', '9', '3', '45'], pista: 'Mira qué operación deshace a cuál y qué número entró primero.' },
        'No hace falta calcular la potencia: vuelven el 5 y el 11.')],
    ['El logaritmo de una raíz',
      xpMira('dibujo', 'Antes viste que una potencia multiplica el logaritmo. Una **raíz** hace lo contrario: lo reparte.', { dib: reparte, v: { g: 2, s: 0, t: '', r: '' }, alto: 156 }, [
        ['Queremos el logaritmo en base 2 de la raíz cuadrada de 64.', { t: 'log₂ √64' }],
        ['El 64 está formado por seis fichas de 2.', { r: '64 = 2 · 2 · 2 · 2 · 2 · 2' }],
        ['La raíz cuadrada reparte esas fichas en dos partes iguales.', { s: 1, r: 'dos partes de 3 fichas' }],
        ['Una sola parte vale 8, y tiene tres fichas.', { r: '√64 = 8 = 2 · 2 · 2' }],
        ['Entonces el logaritmo es 6 repartido entre 2, que da 3.', { r: 'log₂ √64 = 6 ÷ 2 = 3' }],
        ['Con raíz cúbica se reparte en tres partes: seis entre tres, 2.', { g: 3, t: 'log₂ ∛64', r: '6 ÷ 3 = 2' }],
        ['En general, el índice de la raíz divide al logaritmo.', { r: 'logaritmo de la raíz = logaritmo ÷ índice' }],
      ], 'El logaritmo de una raíz es el logaritmo del número dividido entre el índice de la raíz.'),
      xpHaz('casillas', 'Primero cuenta las fichas y luego repártelas.',
        { filas: [{ tex: '$\\log_3 \\sqrt{81}$', r: '2' }, { tex: '$\\log_5 \\sqrt[3]{25 \\cdot 5}$', r: '1' }], fichas: ['2', '1', '4', '3', '9'], pista: 'Halla el logaritmo de lo de adentro y divídelo entre el índice.' },
        '$4 \\div 2 = 2$, y $(2 + 1) \\div 3 = 1$.')],
    ['Qué se hace primero',
      xpMira('dibujo', 'Cuando una cuenta mezcla todo, hay un **orden** que todos respetan para llegar al mismo resultado.', { dib: orden, v: { k: 0, t: '' }, alto: 204 }, [
        ['Esta cuenta mezcla una suma, una raíz, un producto y un logaritmo.', { k: 0, t: '5 + √16 · log₂ 8' }],
        ['Primero van las operaciones de un solo número: raíces, potencias y logaritmos.', { k: 1, t: 'primero: raíz y logaritmo' }],
        ['La raíz de 16 es 4 y el logaritmo en base 2 de 8 es 3.', { t: '√16 = 4   y   log₂ 8 = 3' }],
        ['Después van las multiplicaciones y divisiones: 4 por 3 es 12.', { k: 2, t: 'segundo: 4 · 3 = 12' }],
        ['Al final las sumas y restas: 5 más 12 es 17.', { k: 3, t: 'al final: 5 + 12 = 17' }],
        ['Si sumaras primero te daría 27, y esa respuesta está mal.', { t: '(5 + 4) · 3 = 27 no respeta el orden' }],
      ], 'Orden: primero raíces, potencias y logaritmos; luego multiplicar y dividir; al final sumar y restar.'),
      xpHaz('casillas', 'Calcula cada una respetando el orden.',
        { filas: [{ tex: '$2 + \\sqrt{9} \\cdot 4$', r: '14' }, { tex: '$3^2 - \\log 100$', r: '7' }], fichas: ['14', '7', '20', '9', '11'], pista: 'Cambia primero cada raíz, potencia o logaritmo por su número.' },
        '$2 + 3 \\cdot 4 = 14$ y $9 - 2 = 7$.')],
    ['Lo de adentro, primero',
      xpMira('dibujo', 'Los **paréntesis** y el techo de una raíz juntan cosas. Todo lo que cubren se resuelve antes.', { dib: cajas, v: { t: '', o: '', i: '', m: '' }, alto: 184 }, [
        ['En la raíz de 9 más 16, el techo cubre toda la suma.', { t: '√(9 + 16)', o: '√ ( … )', i: '9 + 16' }],
        ['Primero lo de adentro: 9 más 16 son 25.', { i: '9 + 16  →  25' }],
        ['Ahora sí la raíz: la de 25 es 5.', { o: '√ ( … )  →  5' }],
        ['Repartir la raíz daría 3 más 4, o sea 7. Es un error.', { m: '√9 + √16 = 7 está mal' }],
        ['Con el logaritmo es igual: dentro del paréntesis primero se suma.', { t: 'log₂ (3 + 5)', o: 'log₂ ( … )', i: '3 + 5', m: '' }],
        ['3 más 5 son 8, y el logaritmo en base 2 de 8 vale 3.', { i: '3 + 5  →  8', o: 'log₂ ( … )  →  3', m: 'log₂ (3 + 5) = log₂ 8 = 3' }],
      ], 'Paréntesis y raíces agrupan: se resuelven de adentro hacia afuera.'),
      xpHaz('casillas', 'Empieza por lo de adentro.',
        { filas: [{ tex: '$\\sqrt{50 - 1}$', r: '7' }, { tex: '$\\log_2 (20 - 4)$', r: '4' }], fichas: ['7', '4', '16', '49', '10'], pista: 'Haz la resta antes de sacar la raíz o el logaritmo.' },
        '$\\sqrt{49} = 7$ y $\\log_2 16 = 4$.')],
    ['Una cuenta completa, paso a paso',
      xpMira('dibujo', 'Juntemos todo en una cuenta **larga**. El secreto es escribir una línea nueva en cada paso.', { dib: pasos, v: { k: 0, t: '' }, alto: 200 }, [
        ['Esta es la cuenta completa. No la hagas de un solo golpe.', { k: 1 }],
        ['Cambia cada pieza por su número: 8, después 2 y después 3.', { k: 2, t: '2³ = 8     log 100 = 2     ∛27 = 3' }],
        ['Ahora la multiplicación: 8 por 2 son 16.', { k: 3, t: 'el producto antes de la resta' }],
        ['Y la resta al final: 16 menos 3 son 13.', { k: 4, t: 'listo' }],
        ['A veces falta un número. Aquí hay un hueco dentro de la raíz.', { k: 5, t: 'se busca el número del hueco' }],
        ['Si la raíz menos 2 da 3, la raíz debe valer 5: se deshace la resta.', { k: 6, t: 'deshacer restar es sumar' }],
        ['Y si la raíz vale 5, el hueco es 25. Comprueba al final.', { k: 8, t: 'deshacer la raíz es elevar al cuadrado' }],
      ], 'Una línea por paso. Para hallar un hueco se deshacen las operaciones desde la última.'),
      xpHaz('casillas', 'Busca el número del hueco en $\\sqrt[3]{\\square} + 1 = 5$.',
        { filas: [{ tex: '$\\text{la raíz vale}$', r: '4' }, { tex: '$\\text{el hueco vale}$', r: '64' }], fichas: ['4', '64', '12', '16', '5'], pista: 'Primero quita el 1; después deshaz la raíz cúbica.' },
        '$5 - 1 = 4$ y $4^3 = 64$.')],
    ['Errores comunes',
      xpMira('dibujo', 'Un repaso de los **tropiezos** que más cuestan puntos. Arriba la cuenta mala y abajo la buena.', { dib: errores, v: { m: '', b: '', k: 0, f: 2, t: '' }, alto: 186 }, [
        ['Primer error: multiplicar base por exponente. El exponente dice cuántas veces.', { m: '2³ = 6', b: '2³ = 8', k: 3, f: 2, t: 'tres factores de 2' }],
        ['Segundo: repartir una raíz sobre una suma. Primero se suma adentro.', { m: '√(9 + 16) = 3 + 4', b: '√(9 + 16) = √25 = 5', k: 0, t: 'la suma va primero' }],
        ['Tercero: partir el número a la mitad. La raíz busca un factor repetido.', { m: '√16 = 8', b: '√16 = 4', k: 2, f: 4, t: '4 · 4 = 16' }],
        ['Cuarto: dividir entre la base. El logaritmo cuenta factores.', { m: 'log 100 = 10', b: 'log 100 = 2', k: 2, f: 10, t: 'dos factores de 10' }],
        ['Quinto: sumar antes de multiplicar. El producto tiene turno primero.', { m: '5 + 4 · 3 = 27', b: '5 + 4 · 3 = 17', k: 0, t: '4 · 3 = 12 y 5 + 12 = 17' }],
      ], 'Revisa tres cosas: qué busca cada operación, lo de adentro y el orden.'),
      xpHaz('casillas', 'Calcula sin caer en las trampas.',
        { filas: [{ tex: '$4^3$', r: '64' }, { tex: '$\\sqrt{81}$', r: '9' }, { tex: '$2 + 3 \\cdot 5$', r: '17' }], fichas: ['64', '9', '17', '12', '40', '25'], pista: 'El exponente repite la base y el producto va antes que la suma.' },
        '$4 \\cdot 4 \\cdot 4 = 64$, $9 \\cdot 9 = 81$ y $2 + 15 = 17$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'La clave de una bodega es $\\sqrt{64} \\cdot \\log_3 9 + 5^2$. Calcula cada pieza y después la clave.',
        { filas: [{ tex: '$\\sqrt{64}$', r: '8' }, { tex: '$\\log_3 9$', r: '2' }, { tex: '$5^2$', r: '25' }, { tex: '$\\text{clave}$', r: '41' }], fichas: ['8', '2', '25', '41', '35', '27'], pista: 'Primero las tres piezas, luego el producto y al final la suma.' },
        '$8 \\cdot 2 + 25 = 16 + 25 = 41$.')],
  ], 'Potencia, raíz y logaritmo son la misma familia: se leen, se deshacen y se calculan en orden.');
}
;
//#archivo js/explora-ari-medidas.js
// Aritmética · mundo «Magnitudes y Medidas» (spec 2026-12-01-aritmetica-mundos): la explicación de cada lección, desde cero y
// con los ejercicios intercalados (`practica`). Ejemplos propios, que no salen en los ejercicios ni en el gimnasio.
{
  const R = Math.round;
  const clip = x => Math.max(0, Math.min(1, x));

  // Dos columnas: lo que sale mal y cómo es. v { m1, b1, f1, … }
  const errores = (v, K) => {
    let h = K.t(89, 20, 'así no', 's tf') + K.t(251, 20, 'así sí', 's to');
    for (let i = 1; i <= 3; i++) {
      const y = 12 + i * 48;
      h += K.f(v[`f${i}`], K.r(12, y - 21, 154, 34, 'ff', 8) + K.t(89, y + 1, v[`m${i}`], 's') + K.r(174, y - 21, 154, 34, 'fo', 8) + K.t(251, y + 1, v[`b${i}`], 's'));
    }
    return h;
  };

  // ============================================================================================== 1 · longitud, masa y capacidad
  // Una mesa medida a cuartas: v.k cuartas puestas de las v.c que caben.
  const cuartas = (v, K) => {
    const c = Math.max(1, R(v.c)), w = 280 / c;
    let h = K.r(30, 100, 280, 12, 'fg', 3) + K.l(46, 112, 46, 142, 'gr') + K.l(294, 112, 294, 142, 'gr');
    for (let i = 0; i < c; i++) {
      const f = clip(v.k - i);
      h += K.f(f, K.arc(30 + (i + 0.5) * w, 98, w / 2, 0, 180, 'la gr') + K.t(30 + (i + 0.5) * w, 94, i + 1, 's'));
    }
    return h + K.t(170, 26, v.a, 'ta') + K.t(170, 168, v.b, 'b');
  };
  // Una regla de 12 cm y un objeto que va de v.a a v.b.
  const RX = cm => 26 + cm * 24;
  const regla = (v, K) => {
    let h = K.r(RX(v.a), 46, RX(v.b) - RX(v.a), 18, 'fa', 5) + K.l(RX(v.a), 64, RX(v.a), 92, 'lm d') + K.l(RX(v.b), 64, RX(v.b), 92, 'lm d');
    h += K.r(16, 92, 308, 40, 'fc', 4);
    for (let i = 0; i <= 24; i++) h += K.l(RX(i / 2), 92, RX(i / 2), i % 2 ? 100 : 108, i % 2 ? 'ls' : 'lm');
    for (let i = 0; i <= 12; i++) h += K.t(RX(i), 125, i, 's');
    return h + K.f(v.m, K.l(RX(v.a), 78, RX(v.b), 78, 'lo gr')) + K.t(170, 24, v.t, 'ta') + K.t(170, 164, v.r, 'b');
  };
  // Las tres cosas que se miden. v { a, b, c: cuánto se ve cada una, t }
  const tres = (v, K) => {
    const col = (x, f, tono, nombre, unidad, ej, icono) => K.f(f, K.r(x - 52, 40, 104, 118, tono, 10) + icono + K.t(x, 104, nombre, '') + K.t(x, 126, unidad, 'ta') + K.t(x, 147, ej, 's tm'));
    let h = col(60, v.a, 'fc', 'longitud', 'metro (m)', 'cuán largo', K.r(30, 62, 60, 16, 'fa', 3) + [40, 50, 60, 70, 80].map(x => K.l(x, 62, x, 70, 'lm')).join(''));
    h += col(170, v.b, 'fc', 'masa', 'gramo (g)', 'cuánta materia', K.p([[150, 84], [190, 84], [182, 58], [158, 58]], 'fg') + K.c(170, 54, 6, 'fn'));
    h += col(280, v.c, 'fc', 'capacidad', 'litro (L)', 'cuánto cabe', K.r(266, 58, 28, 30, 'fa', 6) + K.r(274, 48, 12, 10, 'fa', 2));
    return h + K.t(170, 22, v.t, 'ta') + K.t(170, 182, v.r, 'b');
  };
  // La escalera de unidades. v.n peldaños a la vista, v.k el iluminado, v.p dónde va la ficha (−1: no se ve).
  const UN = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
  const escalera = (v, K) => {
    let h = '';
    for (let i = 0; i < 7; i++) {
      const x = 6 + i * 47, y = 44 + i * 15;
      h += K.f(clip(v.n - i), K.r(x, y, 46, 28, i === R(v.k) ? 'fo' : 'fa', 5) + K.t(x + 23, y + 19, UN[i], 's'));
    }
    if (v.p >= -0.5) h += K.c(29 + v.p * 47, 34 + v.p * 15, 7, 'fF');
    return h + K.t(334, 20, v.t, 's ta', 'end') + K.t(170, 184, v.r, 'b');
  };
  // Un total partido en porciones iguales.
  const porciones = (v, K) => {
    const n = Math.max(1, R(v.n));
    let h = K.r(20, 60, 300, 42, 'fa', 6);
    for (let i = 1; i < n; i++) h += K.l(20 + i * 300 / n, 60, 20 + i * 300 / n, 102, 'gr');
    if (n <= 7 && v.c) for (let i = 0; i < n; i++) h += K.t(20 + (i + 0.5) * 300 / n, 86, v.c, 's');
    return h + K.cota(20, 118, 320, 118, v.m) + K.t(170, 32, v.t, 'ta') + K.t(170, 168, v.r, 'b');
  };
  // Dos tiras: 1.5 m y 40 cm; al juntarlas (v.j) se ve el total en centímetros.
  const juntar = (v, K) => {
    const j = v.j, bx = 20 + 225 * j, by = 74 + (38 - 74) * j;
    let h = K.r(20, 38, 225, 22, 'fa', 4) + K.t(132, 54, v.a, 's');
    h += K.r(bx, by, 60, 22, 'fg', 4) + K.t(bx + 30, by + 16, v.b, 's');
    h += K.f(v.c, K.cota(20, 116, 245, 116, '150 cm') + K.cota(245, 116, 305, 116, '40 cm'));
    return h + K.t(170, 22, v.t, 's ta') + K.t(170, 168, v.r, 'b');
  };
  // Práctica: una cinta métrica que se estira.
  const cinta = (v, K) => {
    const w = v.cm * 1.4;
    return K.t(170, 24, '1.3 m = ¿cuántos cm?', 'b ta') + K.r(30, 54, 280, 20, 'fn d', 3) + K.r(30, 54, w, 20, 'fg', 3) + K.l(170, 48, 170, 80, 'lm')
      + K.t(30, 96, '0', 's tm') + K.t(170, 96, '100 cm = 1 m', 's tm') + K.t(310, 96, '200', 's tm') + K.t(170, 120, `${R(v.cm)} cm`, 'b');
  };

  xpLec('ari-medidas-1', [
    ['Desde cero: medir es comparar',
      xpMira('dibujo', 'Empecemos desde cero. **Medir** es comparar algo con una pieza que ya conocemos y contar cuántas veces cabe.', { dib: cuartas, v: { c: 7, k: 0, a: '', b: '' }, alto: 180 }, [
        ['Quieres saber qué tan larga es una mesa y no tienes regla. Usas la mano abierta.', { a: 'la mesa y tu mano' }],
        ['Pones una cuarta, otra y otra, sin dejar huecos ni montarlas.', { k: 3, b: '1, 2, 3…' }],
        ['Al llegar a la punta contaste siete: la mesa mide 7 cuartas.', { k: 7, b: '7 cuartas' }],
        ['Un niño tiene la mano más pequeña: en la misma mesa le caben diez cuartas.', { c: 10, k: 10, a: 'con una mano más pequeña', b: '10 cuartas' }],
        ['La mesa no cambió, cambió la pieza. Esa pieza se llama unidad.', { a: 'la pieza que se repite: unidad', b: 'número + unidad' }],
        ['Para entendernos todos usamos unidades iguales en todas partes, como el metro.', { c: 7, k: 7, a: 'todos con la misma unidad', b: 'metro, gramo, litro' }],
      ], 'Una medida es un número acompañado de su unidad. El número solo no dice nada.'),
      xpHaz('casillas', 'Cada cuarta de Julián mide 20 cm. ¿Cuántos centímetros tiene cada mueble?',
        { filas: [{ tex: '$\\text{repisa: 8 cuartas}$', r: '160 cm' }, { tex: '$\\text{cama: 10 cuartas}$', r: '200 cm' }], fichas: ['28 cm', '160 cm', '30 cm', '200 cm'], pista: 'La cuarta se repite: multiplica su largo por el número de veces.' },
        '8 veces 20 cm son 160 cm; 10 veces son 200 cm.')],
    ['La regla y el metro',
      xpMira('dibujo', 'El **metro** (m) es la unidad de **longitud**. En una regla lo ves partido en **centímetros** (cm).', { dib: regla, v: { a: 0, b: 7, m: 0, t: '', r: '' }, alto: 180 }, [
        ['Un metro es más o menos la distancia del piso a la cintura de un adulto.', { t: 'un metro: 100 centímetros' }],
        ['Partido en 100 pedazos iguales, cada pedazo es un centímetro.', { r: '1 m = 100 cm' }],
        ['Para medir, pon el inicio del objeto en el cero y mira dónde termina.', { a: 0, b: 7, m: 1, t: 'empieza en 0, termina en 7', r: '7 cm' }],
        ['Si no empieza en el cero, la marca del final no es el largo.', { a: 3, b: 11, t: 'empieza en 3, termina en 11', r: '¿11 cm?' }],
        ['El largo es lo que hay entre las dos marcas: 11 menos 3.', { r: '11 − 3 = 8 cm' }],
        ['Cada centímetro tiene 10 rayitas más pequeñas: son milímetros (mm).', { a: 3, b: 11.5, t: 'media marca más: 5 mm', r: '1 cm = 10 mm' }],
      ], 'Largo = marca del final menos marca del inicio. 1 m = 100 cm y 1 cm = 10 mm.'),
      xpHaz('casillas', 'Un lápiz va de la marca 2 a la marca 14 de la regla. Un clavo mide 40 mm. ¿Cuántos centímetros mide cada uno?',
        { filas: [{ tex: '$\\text{lápiz}$', r: '12 cm' }, { tex: '$\\text{clavo}$', r: '4 cm' }], fichas: ['14 cm', '4 cm', '40 cm', '12 cm'], pista: 'Resta las marcas del lápiz. En el clavo, cada 10 mm hacen 1 cm.' },
        '$14 - 2 = 12$ cm y $40 \\div 10 = 4$ cm.')],
    ['Gramos y litros',
      xpMira('dibujo', 'No todo se mide en metros. Hay tres preguntas distintas y cada una tiene su **unidad**.', { dib: tres, v: { a: 0, b: 0, c: 0, t: '', r: '' }, alto: 192 }, [
        ['Cuán largo, alto o lejos: es la longitud y se mide en metros.', { a: 1, t: 'longitud' }],
        ['Cuánta materia tiene algo: es la masa y se mide en gramos. En la calle decimos peso.', { b: 1, t: 'masa' }],
        ['Un clip grande tiene cerca de 1 gramo. Mil gramos son 1 kilogramo (kg).', { r: '1 kg = 1 000 g' }],
        ['Cuánto líquido cabe en un recipiente: es la capacidad y se mide en litros.', { c: 1, t: 'capacidad', r: 'una botella grande: 1 L' }],
        ['Una cucharadita guarda unos 5 mililitros (mL). Mil mililitros son 1 litro.', { r: '1 L = 1 000 mL' }],
      ], 'Longitud en metros, masa en gramos, capacidad en litros. Primero di qué estás midiendo.'),
      xpHaz('casillas', 'Elige la unidad con la que se mide cada cosa.',
        { filas: [{ tex: '$\\text{masa de un gato: 4}$', r: 'kg' }, { tex: '$\\text{jugo de un vaso: 200}$', r: 'mL' }, { tex: '$\\text{largo de un bus: 12}$', r: 'm' }], fichas: ['km', 'kg', 'L', 'm', 'g', 'mL'], pista: 'Piensa qué se mide y si la cosa es grande o pequeña.' },
        'El gato en kilogramos, el vaso en mililitros y el bus en metros.')],
    ['Los prefijos',
      xpMira('dibujo', 'Delante de metro, gramo o litro se pone una palabrita, el **prefijo**, que agranda o achica la unidad.', { dib: escalera, v: { n: 0, k: 3, p: -1, t: '', r: '' }, alto: 196 }, [
        ['En medio está la unidad sola: el metro. Los demás nacen de ella.', { n: 4, k: 3, t: 'la unidad: m' }],
        ['Kilo significa mil: un kilómetro, km, son mil metros.', { k: 0, t: 'kilo = mil', r: '1 km = 1 000 m' }],
        ['Hecto significa cien y deca, diez: se usan menos.', { k: 1, t: 'hecto = 100, deca = 10', r: '1 hm = 100 m' }],
        ['Deci es la décima parte: un metro partido en diez pedazos iguales.', { n: 7, k: 4, t: 'deci = una de 10 partes', r: '1 dm = 0.1 m' }],
        ['Centi es la centésima parte: un metro partido en cien pedazos.', { k: 5, t: 'centi = una de 100 partes', r: '1 cm = 0.01 m' }],
        ['Mili es la milésima parte. Y sirve igual para gramos y litros: mg, mL.', { k: 6, t: 'mili = una de 1 000 partes', r: '1 000 mm = 1 m' }],
      ], 'Kilo, hecto y deca agrandan (1 000, 100, 10). Deci, centi y mili achican (10, 100, 1 000 partes).'),
      xpHaz('casillas', 'Lee el prefijo y di cuánto vale cada una.',
        { filas: [{ tex: '$1 \\text{ kilogramo}$', r: '1 000 g' }, { tex: '$1 \\text{ centilitro}$', r: '0.01 L' }, { tex: '$1 \\text{ hectómetro}$', r: '100 m' }], fichas: ['100 g', '1 000 g', '0.001 L', '0.01 L', '10 m', '100 m'], pista: 'Kilo es mil, hecto es cien y centi es la centésima parte.' },
        'Kilo: 1 000. Centi: una de 100 partes. Hecto: 100.')],
    ['La escalera de unidades',
      xpMira('dibujo', '¿Cómo se pasa de una unidad a otra? Imagina una **escalera**: cada escalón vale 10 veces el de abajo.', { dib: escalera, v: { n: 7, k: 3, p: 3, t: '', r: '' }, alto: 196 }, [
        ['Parte de 7 metros. En un metro caben diez decímetros.', { p: 3, k: 3, t: 'empezamos en m', r: '7 m' }],
        ['Bajas un escalón: son piezas más pequeñas, así que caben más. Por 10.', { p: 4, k: 4, t: 'un escalón abajo: × 10', r: '70 dm' }],
        ['Bajas otro escalón, a centímetros: otra vez por 10.', { p: 5, k: 5, t: 'dos escalones: × 100', r: '700 cm' }],
        ['De vuelta hacia arriba las piezas son grandes y caben menos: se divide.', { p: 3, k: 3, t: 'subir: ÷ 10 cada escalón', r: '700 cm ÷ 100 = 7 m' }],
        ['Con 5.2 metros pasa igual: dos escalones abajo es mover el punto dos lugares.', { p: 5, k: 5, t: '× 100', r: '5.2 m = 520 cm' }],
        ['Regla: cuenta escalones. Bajando multiplicas, subiendo divides.', { t: 'baja ×, sube ÷', r: 'un escalón, un 10' }],
      ], 'Bajar a una unidad pequeña multiplica por 10 en cada escalón; subir a una grande divide.'),
      xpHaz('dibujo', 'Del metro al centímetro hay dos escalones. Estira la cinta hasta los centímetros que tiene 1.3 m.',
        { dib: cinta, v: { cm: 0 }, alto: 182, manijas: [{ k: 'cm', min: 0, max: 200, paso: 10, et: 'centímetros' }], metas: { cm: 130 }, pista: 'Un metro son 100 cm: multiplica por 100.' },
        '$1.3 \\cdot 100 = 130$ cm.')],
    ['Cuántas porciones caben',
      xpMira('dibujo', 'Muchas preguntas son de **reparto**: cuántas porciones iguales salen de un total. Primero, la misma unidad.', { dib: porciones, v: { n: 1, c: '', m: '', t: '', r: '' }, alto: 180 }, [
        ['Tienes 1 kilogramo de maní y vas a hacer paquetes de 200 gramos.', { t: '1 kg en paquetes de 200 g', m: '1 kg' }],
        ['Un total en kilos y paquetes en gramos no se pueden repartir todavía.', { r: 'dos unidades distintas' }],
        ['Cambia el total a gramos: 1 kilogramo son 1 000 gramos.', { m: '1 000 g', r: '1 kg = 1 000 g' }],
        ['Ahora ve poniendo paquetes de 200 gramos hasta llenar la barra.', { n: 5, c: '200 g', r: '5 paquetes' }],
        ['Cuántas veces cabe se calcula dividiendo: 1 000 entre 200 da 5.', { r: '1 000 ÷ 200 = 5' }],
      ], 'Para saber cuántas veces cabe una porción: iguala las unidades y divide el total entre la porción.'),
      xpHaz('casillas', 'Convierte primero y después responde.',
        { filas: [{ tex: '$3600 \\text{ mL en litros}$', r: '3.6' }, { tex: '$\\text{porciones de 200 g en 1.4 kg}$', r: '7' }], fichas: ['36', '3.6', '70', '7'], pista: 'Mil mililitros son un litro. Y 1.4 kg se escribe en gramos antes de dividir.' },
        '$3\\,600 \\div 1\\,000 = 3.6$ L; $1\\,400 \\div 200 = 7$.')],
    ['Antes de sumar, la misma unidad',
      xpMira('dibujo', 'Para **sumar** o **comparar** medidas, todas deben estar en la **misma unidad**.', { dib: juntar, v: { j: 0, c: 0, a: '1.5 m', b: '40 cm', t: '', r: '' }, alto: 180 }, [
        ['Una tira mide 1.5 metros y otra 40 centímetros. Queremos pegarlas.', { t: 'dos tiras, dos unidades' }],
        ['Sumar 1.5 más 40 daría 41.5, y eso no es ni metros ni centímetros.', { r: '1.5 + 40 no sirve' }],
        ['Pasamos todo a centímetros: 1.5 por 100 son 150 centímetros.', { a: '150 cm', r: '1.5 m = 150 cm' }],
        ['Ahora sí se pegan: 150 más 40 son 190 centímetros.', { j: 1, c: 1, r: '150 + 40 = 190 cm' }],
        ['Comparar es igual: 1.5 metros es más largo que 140 centímetros, porque son 150.', { r: '150 cm > 140 cm', t: '> quiere decir «es mayor que»' }],
      ], 'Primero convierte, después suma, resta o compara. La unidad acompaña al resultado.'),
      xpHaz('casillas', 'Pasa todo a la unidad pequeña y calcula.',
        { filas: [{ tex: '$2 \\text{ m} + 35 \\text{ cm}$', r: '235 cm' }, { tex: '$1 \\text{ kg} - 300 \\text{ g}$', r: '700 g' }], fichas: ['37 cm', '235 cm', '299 g', '700 g'], pista: 'Escribe los metros en centímetros y el kilo en gramos.' },
        '$200 + 35 = 235$ cm y $1\\,000 - 300 = 700$ g.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Mira los **tres errores** más comunes con medidas, para reconocerlos a tiempo.', { dib: errores, alto: 180, v: { m1: '3 m + 20 cm = 23', b1: '300 + 20 = 320 cm', f1: 0, m2: '6 m = 0.06 cm', b2: '6 m = 600 cm', f2: 0, m3: '1 mm = 1 cm', b3: '10 mm = 1 cm', f3: 0 } }, [
        ['Primer error: sumar números que están en unidades distintas.', { f1: 1 }],
        ['Tres metros son 300 centímetros; recién ahí se les suman los 20.', {}],
        ['Segundo error: dividir cuando se baja a una unidad más pequeña.', { f2: 1 }],
        ['En 6 metros caben muchos centímetros: 600. El número debe crecer.', {}],
        ['Tercer error: confundir mili con centi. El milímetro es diez veces menor.', { f3: 1 }],
        ['Revisa siempre: unidad más pequeña, número más grande.', {}],
      ], 'Misma unidad antes de sumar; unidad pequeña, número grande; mili no es lo mismo que centi.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$4 \\text{ m} + 5 \\text{ cm}$', r: '405 cm' }, { tex: '$6 \\text{ mL en litros}$', r: '0.006 L' }], fichas: ['9 cm', '405 cm', '0.06 L', '0.006 L'], pista: 'Cuatro metros son muchos centímetros. Un litro tiene mil mililitros.' },
        '$400 + 5 = 405$ cm y $6 \\div 1\\,000 = 0.006$ L.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En una fiesta hay 6 L de limonada y vasos de 200 mL. ¿Cuántos mL hay y cuántos vasos se llenan?',
        { filas: [{ tex: '$\\text{mililitros}$', r: '6 000' }, { tex: '$\\text{vasos}$', r: '30' }], fichas: ['600', '6 000', '3', '30'], pista: 'Pon la limonada en mililitros y mira cuántas veces cabe un vaso.' },
        '$6$ L $= 6\\,000$ mL y $6\\,000 \\div 200 = 30$ vasos.')],
  ], 'Medir es comparar con una unidad; los prefijos y la escalera te dejan pasar de una a otra.');
  EXPLORA['ari-medidas-1'].practica = {
    'La regla y el metro': ['regla-mide'], 'Gramos y litros': ['md-que-unidad'], 'Los prefijos': ['convierte-unidades'], 'La escalera de unidades': ['md-tabla-punto'],
    'Cuántas porciones caben': ['md-balanza-bolsas'], 'Antes de sumar, la misma unidad': ['md-jarra-mezcla', 'md-pasa-de'], 'Ahora sí, un problema': ['md-lanza-cinta'],
  };

  // ============================================================================================================ 2 · área y volumen
  // Un piso de 5 × 3 baldosas: v.n puestas, v.b ilumina el borde.
  const baldosas = (v, K) => {
    let h = K.r(85, 40, 170, 102, 'fn d', 2);
    for (let i = 0; i < 15; i++) h += K.f(clip(v.n - i), K.r(86 + (i % 5) * 34, 41 + Math.floor(i / 5) * 34, 32, 32, 'fa', 3) + K.t(102 + (i % 5) * 34, 62 + Math.floor(i / 5) * 34, i + 1, 's'));
    h += K.f(v.b, K.r(85, 40, 170, 102, 'fn', 2) + K.pl([[85, 40], [255, 40], [255, 142], [85, 142], [85, 40]], 'lg gr') + K.t(170, 158, '5', 's tg') + K.t(268, 96, '3', 's tg'));
    return h + K.t(170, 24, v.t, 'ta') + K.t(170, 184, v.r, 'b');
  };
  // Dos corrales con el mismo borde: 7 × 1 y 4 × 4.
  const dos = (v, K) => {
    let h = '';
    for (let i = 0; i < 7; i++) h += K.f(v.a, K.r(18 + i * 20, 82, 20, 20, 'fa', 2));
    for (let i = 0; i < 16; i++) h += K.f(v.b, K.r(214 + (i % 4) * 22, 50 + Math.floor(i / 4) * 22, 22, 22, 'fg', 2));
    return h + K.f(v.a, K.t(88, 160, v.x, '')) + K.f(v.b, K.t(258, 160, v.y, '')) + K.t(170, 24, v.t, 'ta') + K.t(170, 188, v.r, 'b');
  };
  // Un cuadrado partido en 10 × 10: v.g rayas a la vista, v.n cuadritos pintados.
  const cien = (v, K) => {
    let h = K.r(95, 32, 150, 150, 'fc', 2);
    for (let r = 0; r < 10; r++) { const n = Math.max(0, Math.min(10, R(v.n) - r * 10)); if (n) h += K.r(95, 32 + r * 15, n * 15, 15, 'fa', 1); }
    for (let i = 1; i < 10; i++) h += K.f(v.g, K.l(95 + i * 15, 32, 95 + i * 15, 182, 'ls') + K.l(95, 32 + i * 15, 245, 32 + i * 15, 'ls'));
    return h + K.t(170, 22, v.l, 's ta') + K.t(86, 112, v.l, 's ta', 'end') + K.t(334, 60, v.a, 's tg', 'end') + K.t(170, 204, v.r, 'b');
  };
  // Una hectárea (100 m × 100 m) al lado de una cancha de fútbol (105 m × 68 m).
  const hectarea = (v, K) => {
    let h = K.f(v.a, K.r(20, 40, 120, 120, 'fa', 3) + K.t(80, 105, v.x, 'b') + K.cota(20, 170, 140, 170, '100 m'));
    h += K.f(v.b, K.r(190, 60, 126, 81.6, 'fo', 3) + K.l(253, 60, 253, 141.6, 'lm') + K.c(253, 101, 13, 'fn') + K.cota(190, 150, 316, 150, '105 m') + K.t(253, 52, 'cancha: 68 m de ancho', 's tm'));
    return h + K.t(170, 22, v.t, 'ta') + K.t(170, 208, v.r, 'b');
  };
  // Cajas de cubitos: v.c capas de a × b.
  // Con v.g se ve el cubo de 1 dm de arista: 10 × 10 cubitos por capa.
  const capas = (v, K) => {
    const c = Math.max(0, R(v.c));
    return (v.g > 0.5 ? K.caja([170, 178], 7.5, 10, 10, c, 'fa', true) : K.caja([162, 166], 22, 4, 3, Math.min(3, c), 'fa', true)) + K.t(170, 20, v.t, 'ta') + K.t(170, 202, v.r, 'b');
  };
  // Tres cubos (no a escala): centímetro, decímetro y metro cúbicos.
  const litro = (v, K) => {
    const cubo = (x, u, f, tono, a, b) => K.f(f, K.caja([x, 122], u, 1, 1, 1, tono, false) + K.t(x, 144, a, 's') + K.t(x, 164, b, 'ta'));
    return cubo(56, 12, v.a, 'fg', '1 cm³', v.x) + cubo(165, 26, v.b, 'fa', '1 dm³', v.y) + cubo(280, 42, v.c, 'fo', '1 m³', v.z) + K.t(170, 22, v.t, 'ta') + K.t(170, 188, 'dibujos sin escala', 's tm');
  };
  // Un tanque de 3 dm × 2 dm que se llena por capas.
  const tanque = (v, K) => {
    const o = [160, 172], I = (x, y, z) => K.iso(o, 24, x, y, z), h0 = Math.max(0, v.h);
    let h = h0 > 0.05 ? K.caja(o, 24, 3, 2, h0, 'fa', false) : '';
    for (const [x, y] of [[0, 0], [3, 0], [0, 2], [3, 2]]) { const a = I(x, y, 0), b = I(x, y, 4); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    h += K.pl([I(0, 0, 4), I(3, 0, 4), I(3, 2, 4), I(0, 2, 4), I(0, 0, 4)], 'lm') + K.t(226, 174, '3 dm', 's ta') + K.t(100, 180, '2 dm', 's ta');
    return h + K.t(332, 40, v.a, 's', 'end') + K.t(332, 60, v.b, 's tg', 'end') + K.t(170, 202, v.r, 'b');
  };
  // Prácticas: el corral que se arrastra y el tanque que se sube.
  const corral = (v, K) => {
    let h = '';
    for (let i = 0; i <= 8; i++) h += K.l(50 + i * 30, 20, 50 + i * 30, 170, 'ls');
    for (let j = 0; j <= 5; j++) h += K.l(50, 170 - j * 30, 290, 170 - j * 30, 'ls');
    return h + K.r(50, 170 - v.h * 30, v.a * 30, v.h * 30, 'fa', 2) + K.t(50 + v.a * 15, 190, `${R(v.a)} de largo`, 's ta') + K.t(44, 170 - v.h * 15 + 4, `${R(v.h)}`, 's ta', 'end');
  };
  const sube = (v, K) => {
    const o = [150, 168], I = (x, y, z) => K.iso(o, 18, x, y, z);
    let h = v.h > 0.05 ? K.caja(o, 18, 4, 2, v.h, 'fa', false) : K.p([I(0, 0, 0), I(4, 0, 0), I(4, 2, 0), I(0, 2, 0)], 'fc');
    for (const [x, y] of [[0, 0], [4, 0], [0, 2], [4, 2]]) { const a = I(x, y, 0), b = I(x, y, 6); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    return h + K.t(332, 30, 'fondo: 8 dm²', 's ta', 'end') + K.t(332, 52, 'meta: 40 L', 's ta', 'end') + K.t(332, 90, `altura: ${R(v.h)} dm`, '', 'end');
  };

  xpLec('ari-medidas-2', [
    ['Desde cero: cubrir y rodear',
      xpMira('dibujo', 'Piensa en el piso de un baño. Se puede preguntar **cuántas baldosas lo cubren** o cuánto mide su **orilla**.', { dib: baldosas, v: { n: 0, b: 0, t: '', r: '' }, alto: 194 }, [
        ['Cubrimos el piso con cuadrados iguales, sin huecos ni encimar ninguno.', { n: 5, t: 'cubrir con cuadrados' }],
        ['Van tres filas de cinco baldosas. En total son quince.', { n: 15, r: '3 filas de 5 = 15' }],
        ['Esa cantidad de cuadrados que cubren se llama área.', { t: 'área: lo que se cubre', r: 'área = 5 · 3 = 15' }],
        ['La orilla es otra cosa: se recorre por el borde, lado por lado.', { b: 1, t: 'borde: la orilla', r: '5 + 3 + 5 + 3 = 16' }],
        ['Si cada baldosa mide 1 metro de lado, el área son 15 metros cuadrados, m².', { t: 'm²: cuadrados de 1 m de lado', r: 'área 15 m², borde 16 m' }],
      ], 'El área cuenta cuadrados que cubren (m²); el borde mide la orilla (m). En un rectángulo, área = largo · ancho.'),
      xpHaz('casillas', 'Un tapete rectangular mide 6 m de largo y 5 m de ancho. ¿Cuánto es su área y cuánto su borde?',
        { filas: [{ tex: '$\\text{área en m²}$', r: '30' }, { tex: '$\\text{borde en m}$', r: '22' }], fichas: ['11', '30', '60', '22'], pista: 'Para el área multiplica los dos lados; para el borde recorre los cuatro.' },
        '$6 \\cdot 5 = 30$ y $6 + 5 + 6 + 5 = 22$.')],
    ['Área o borde',
      xpMira('dibujo', '¿Dos figuras con el mismo borde tienen la misma área? Vamos a **comprobarlo** con dos corrales.', { dib: dos, v: { a: 0, b: 0, x: '', y: '', t: '', r: '' }, alto: 198 }, [
        ['Este corral mide 7 de largo y 1 de ancho. Su borde es 16.', { a: 1, x: 'borde 16', t: 'corral largo y angosto' }],
        ['Adentro solo caben 7 cuadros.', { x: 'borde 16, área 7' }],
        ['Este otro mide 4 por 4. Su borde también es 16.', { b: 1, y: 'borde 16', t: 'corral cuadrado' }],
        ['Pero adentro caben 16 cuadros, más del doble.', { y: 'borde 16, área 16' }],
        ['Mismo borde, áreas distintas. Siempre se calculan por separado.', { t: 'el borde no decide el área', r: '7 y 16 con la misma cerca' }],
      ], 'Con el mismo borde puede haber áreas muy distintas. Pregunta siempre si quieren cubrir o rodear.'),
      xpHaz('dibujo', 'Arrastra la esquina: haz un rectángulo de 12 cuadros de área y 16 de borde.',
        { dib: corral, v: { a: 2, h: 1 }, alto: 200, manijas: [{ k: ['a', 'h'], min: [1, 1], max: [8, 5], paso: [1, 1], en: v => [50 + v.a * 30, 170 - v.h * 30], de: (x, y) => [(x - 50) / 30, (170 - y) / 30] }],
          cumple: v => v.a * v.h === 12 && v.a + v.h === 8, sol: { a: 6, h: 2 }, pista: 'Los dos lados multiplican 12 y suman la mitad del borde.' },
        '$6 \\cdot 2 = 12$ y $6 + 2 + 6 + 2 = 16$.')],
    ['El salto de 100',
      xpMira('dibujo', 'Un metro tiene 10 decímetros. Pero un **metro cuadrado** no tiene 10 decímetros cuadrados. Míralo.', { dib: cien, v: { g: 0, n: 0, l: '1 m', a: '', r: '' }, alto: 214 }, [
        ['Este cuadrado mide 1 metro de lado: es un metro cuadrado, 1 m².', { r: '1 m²' }],
        ['Partimos cada lado en 10: cada cuadrito mide 1 decímetro de lado, 1 dm².', { g: 1, a: '□ = 1 dm²', r: 'cuadritos de 1 dm²' }],
        ['En una fila caben 10 cuadritos.', { n: 10, r: '1 fila = 10 dm²' }],
        ['Y hay 10 filas iguales: 10 por 10 son 100 cuadritos.', { n: 100, r: '1 m² = 100 dm²' }],
        ['Igual pasa un escalón más abajo: 1 dm² tiene 100 centímetros cuadrados.', { l: '1 dm', a: '□ = 1 cm²', r: '1 dm² = 100 cm²' }],
        ['Por eso en área cada escalón multiplica por 100, porque crecen largo y ancho.', { a: '', r: '1 m² = 10 000 cm²' }],
      ], 'En área cada escalón vale 100: 10 de largo por 10 de ancho.'),
      xpHaz('casillas', 'En área, cada escalón es por 100 o entre 100.',
        { filas: [{ tex: '$3 \\text{ m² en dm²}$', r: '300' }, { tex: '$250 \\text{ cm² en dm²}$', r: '2.5' }], fichas: ['30', '300', '25', '2.5'], pista: 'Bajar multiplica por 100; subir divide entre 100.' },
        '$3 \\cdot 100 = 300$ dm² y $250 \\div 100 = 2.5$ dm².')],
    ['La hectárea',
      xpMira('dibujo', 'En el campo los lotes son grandes y se miden en **hectáreas** (ha).', { dib: hectarea, v: { a: 0, b: 0, x: '', t: '', r: '' }, alto: 216 }, [
        ['Imagina un cuadrado de 100 metros de lado.', { a: 1, t: 'un cuadrado de 100 m' }],
        ['Su área es 100 por 100, es decir, 10 000 metros cuadrados.', { x: '1 ha', r: '100 · 100 = 10 000 m²' }],
        ['A ese tamaño se le llama una hectárea.', { t: '1 hectárea = 10 000 m²' }],
        ['Una cancha de fútbol de 105 por 68 metros tiene 7 140 m²: no llega a una hectárea.', { b: 1, r: '105 · 68 = 7 140 m²' }],
        ['Una hectárea no tiene que ser cuadrada: 200 por 50 metros también lo es.', { t: 'vale cualquier forma', r: '200 · 50 = 10 000 m²' }],
      ], '1 hectárea son 10 000 m², tenga la forma que tenga.'),
      xpHaz('casillas', 'Recuerda cuántos metros cuadrados tiene una hectárea.',
        { filas: [{ tex: '$2 \\text{ ha en m²}$', r: '20 000' }, { tex: '$\\text{ha de un lote de 500 m × 60 m}$', r: '3' }], fichas: ['200', '20 000', '30', '3'], pista: 'Halla el área del lote en m² y mira cuántas veces cabe 10 000.' },
        '$2 \\cdot 10\\,000 = 20\\,000$ m²; $500 \\cdot 60 = 30\\,000$ m², que son 3 ha.')],
    ['Volumen y el salto de 1 000',
      xpMira('dibujo', 'El **volumen** es el espacio que algo ocupa. Se cuenta con **cubos**, como dados iguales.', { dib: capas, v: { c: 0, g: 0, t: '', r: '' }, alto: 214 }, [
        ['En el fondo de la caja caben 4 cubitos de largo y 3 de ancho.', { t: 'el fondo: 4 por 3' }],
        ['Una capa llena el fondo: son 12 cubitos.', { c: 1, r: '1 capa = 12' }],
        ['Con tres capas iguales hay 12 por 3, o sea 36 cubitos.', { c: 3, r: '4 · 3 · 3 = 36' }],
        ['El volumen de una caja es largo por ancho por alto.', { t: 'largo · ancho · alto', r: 'volumen = 36 cubos' }],
        ['Si cada cubo mide 1 cm de arista, son centímetros cúbicos, cm³.', { t: 'cm³: cubos de 1 cm', r: '36 cm³' }],
        ['En un cubo de 1 dm caben 10 por 10 por 10 cubos de 1 cm: son 1 000.', { c: 10, g: 1, t: '1 dm³ tiene 10 capas de 100', r: '1 dm³ = 1 000 cm³' }],
      ], 'Volumen = largo · ancho · alto. En volumen cada escalón vale 1 000.'),
      xpHaz('casillas', 'Cuenta cubos: capas y escalones.',
        { filas: [{ tex: '$\\text{caja de 5, 2 y 2 cubitos}$', r: '20' }, { tex: '$2 \\text{ dm³ en cm³}$', r: '2 000' }], fichas: ['9', '20', '200', '2 000'], pista: 'Multiplica las tres medidas. Cada decímetro cúbico tiene mil cm³.' },
        '$5 \\cdot 2 \\cdot 2 = 20$ y $2 \\cdot 1\\,000 = 2\\,000$ cm³.')],
    ['El litro es un cubo',
      xpMira('dibujo', 'El **litro** y los cubos son la misma cosa vista de dos formas.', { dib: litro, v: { a: 0, b: 0, c: 0, x: '', y: '', z: '', t: '' }, alto: 196 }, [
        ['Toma un cubo de 1 decímetro de arista, es decir, 10 cm por cada lado.', { b: 1, t: 'el cubo de 1 dm' }],
        ['El agua que le cabe es exactamente un litro.', { y: '1 L', t: '1 dm³ = 1 L' }],
        ['El cubito de 1 cm es la milésima parte: guarda 1 mililitro.', { a: 1, x: '1 mL', t: '1 cm³ = 1 mL' }],
        ['El cubo de 1 metro es enorme: le caben 1 000 cubos de 1 dm.', { c: 1, t: '1 000 veces el de 1 dm' }],
        ['Por eso 1 metro cúbico guarda 1 000 litros.', { z: '1 000 L', t: '1 m³ = 1 000 L' }],
      ], '1 cm³ = 1 mL, 1 dm³ = 1 L, 1 m³ = 1 000 L.'),
      xpHaz('casillas', 'Cambia cada volumen a su capacidad.',
        { filas: [{ tex: '$500 \\text{ cm³}$', r: '500 mL' }, { tex: '$2 \\text{ m³}$', r: '2 000 L' }, { tex: '$7 \\text{ dm³}$', r: '7 L' }], fichas: ['5 L', '500 mL', '200 L', '2 000 L', '70 L', '7 L'], pista: 'Cada centímetro cúbico es un mililitro y cada decímetro cúbico, un litro.' },
        '$500$ mL, $2 \\cdot 1\\,000 = 2\\,000$ L y $7$ L.')],
    ['Cuánta agua cabe',
      xpMira('dibujo', 'Paso a paso: si mides un tanque en **decímetros**, el volumen sale directamente en **litros**.', { dib: tanque, v: { h: 0, a: '', b: '', r: '' }, alto: 212 }, [
        ['Este tanque tiene un fondo de 3 dm por 2 dm.', { a: 'fondo: 3 · 2' }],
        ['Una capa de 1 dm de alto guarda 6 decímetros cúbicos: 6 litros.', { h: 1, b: '1 capa: 6 L' }],
        ['Con 4 dm de agua son 4 capas: 24 litros.', { h: 4, r: '3 · 2 · 4 = 24 L' }],
        ['Al revés: para tener 12 litros, ¿cuántas capas de 6 litros hacen falta?', { h: 4, a: 'quiero 12 L', b: 'cada capa: 6 L', r: '12 ÷ 6 = ?' }],
        ['Dos capas. La altura es el volumen dividido entre el área del fondo.', { h: 2, r: '12 ÷ 6 = 2 dm' }],
      ], 'Litros = largo · ancho · alto en dm. La altura sale al dividir los litros entre el área del fondo.'),
      xpHaz('dibujo', 'El fondo mide 8 dm². Sube el agua hasta tener 40 L.',
        { dib: sube, v: { h: 0 }, alto: 232, manijas: [{ k: 'h', min: 0, max: 6, paso: 1, et: 'altura en dm' }], metas: { h: 5 }, pista: 'Cada decímetro de altura pone tantos litros como dm² tiene el fondo.' },
        '$40 \\div 8 = 5$ dm.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Tres **errores** que aparecen mucho con áreas y volúmenes.', { dib: errores, alto: 180, v: { m1: '2 m² = 20 dm²', b1: '2 m² = 200 dm²', f1: 0, m2: '1 m³ = 100 L', b2: '1 m³ = 1 000 L', f2: 0, m3: 'área = 5 + 3', b3: 'área = 5 · 3', f3: 0 } }, [
        ['Primer error: usar el salto de 10, que solo sirve para longitudes.', { f1: 1 }],
        ['En área son cien por escalón: dos metros cuadrados son 200 dm².', {}],
        ['Segundo error: usar en volumen el salto de 100 del área.', { f2: 1 }],
        ['En volumen son mil: un metro cúbico guarda mil litros.', {}],
        ['Tercer error: sumar lados cuando piden el área.', { f3: 1 }],
        ['Sumar lados mide la orilla; el área se obtiene multiplicando largo y ancho.', {}],
      ], 'Longitud salta de 10 en 10; área de 100 en 100; volumen de 1 000 en 1 000.'),
      xpHaz('casillas', 'Elige el salto que corresponde a cada una.',
        { filas: [{ tex: '$5 \\text{ m² en dm²}$', r: '500' }, { tex: '$6 \\text{ L en cm³}$', r: '6 000' }], fichas: ['50', '500', '600', '6 000'], pista: 'La primera es área. En la segunda, un litro es un decímetro cúbico.' },
        '$5 \\cdot 100 = 500$ dm² y $6 \\cdot 1\\,000 = 6\\,000$ cm³.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un lavadero mide 12 dm de largo, 10 dm de ancho y 5 dm de hondo. ¿Cuántos litros guarda y cuántos m³ son?',
        { filas: [{ tex: '$\\text{litros}$', r: '600' }, { tex: '$\\text{metros cúbicos}$', r: '0.6' }], fichas: ['27', '600', '6', '0.6'], pista: 'En decímetros sale en litros; mil litros hacen un metro cúbico.' },
        '$12 \\cdot 10 \\cdot 5 = 600$ L y $600 \\div 1\\,000 = 0.6$ m³.')],
  ], 'El área cubre y salta de 100 en 100; el volumen llena y salta de 1 000 en 1 000; un dm³ es un litro.');
  EXPLORA['ari-medidas-2'].practica = {
    'Área o borde': ['md-lote'], 'El salto de 100': ['md-pinta-dm'], 'La hectárea': ['md-hectarea'], 'Volumen y el salto de 1 000': ['md-escalera-saltos'],
    'El litro es un cubo': ['md-envases-litro', 'md-litros-cubos'], 'Cuánta agua cabe': ['md-tanque-litros'], 'Ahora sí, un problema': ['md-lanza-agua'],
  };

  // ========================================================================================================== 3 · tiempo y velocidad
  // Un reloj: v.m minutos del puntero largo, v.h horas del corto.
  const reloj = (v, K) => {
    const A = (m, r) => K.at(108, 104, r, 90 - m * 6);
    let h = K.c(108, 104, 76, 'fc') + K.sec(108, 104, 76, 90 - Math.min(59.9, v.m) * 6, 90, 'fa sn');
    for (let i = 0; i < 60; i += 5) { const a = A(i, 68), b = A(i, 76); h += K.l(a[0], a[1], b[0], b[1], 'lm'); }
    for (const [i, t] of [[0, '12'], [15, '3'], [30, '6'], [45, '9']]) { const q = A(i, 56); h += K.t(q[0], q[1] + 4, t, 's'); }
    h += K.l(108, 104, ...A(v.m, 62), 'la gr') + K.l(108, 104, ...A(v.h * 5, 38), 'lg gr') + K.c(108, 104, 4, 'fk');
    return h + K.t(264, 64, v.a, '') + K.t(264, 104, v.b, 'ta') + K.t(264, 144, v.c, 'b');
  };
  // Una tira de minutos (v.n) que al partirse (v.s) deja ver una hora y lo que sobra.
  const tira = (v, K) => {
    const n = Math.max(0, v.n), w = n * 2.4, s = v.s;
    let h = K.r(20, 62, Math.min(144, w), 34, 'fa', 5);
    if (n > 60) h += K.r(164 + s * 14, 62, (n - 60) * 2.4, 34, 'fg', 5);
    h += K.f(s, K.t(92, 84, '60 min = 1 h', 's') + K.t(178 + (n - 60) * 1.2, 118, `${R(n - 60)} min`, 's tg'));
    return h + K.t(170, 30, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  // Una hora partida en v.p partes con v.k pintadas.
  const partes = (v, K) => {
    const p = Math.max(1, R(v.p));
    let h = K.r(20, 56, 300, 40, 'fc', 5) + K.r(20, 56, 300 * Math.min(p, v.k) / p, 40, 'fa', 5);
    for (let i = 1; i < p; i++) h += K.l(20 + i * 300 / p, 56, 20 + i * 300 / p, 96, 'lm');
    return h + K.t(20, 118, '0', 's tm') + K.t(320, 118, '60 min', 's tm', 'end') + K.t(170, 32, v.t, 'ta') + K.t(170, 160, v.r, 'b');
  };
  // Línea de tiempo de `a` a `b` (en minutos del día), con la marca en v.t y dos saltos: de v.i a v.j y de v.j a v.t.
  const hora = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  const linea = (a, b) => (v, K) => {
    const X = t => 30 + (t - a) / (b - a) * 280;
    let h = K.l(18, 112, 322, 112, 'gr');
    for (let t = a; t <= b; t += 15) h += K.l(X(t), t % 60 ? 108 : 104, X(t), t % 60 ? 116 : 120, 'lm') + (t % 60 ? '' : K.t(X(t), 136, hora(t), 's tm'));
    const salto = (x, y, tono, et) => (Math.abs(y - x) < 1 ? '' : `<path class="xl ${tono} gr" d="M${K.n(X(x))} 110 Q${K.n((X(x) + X(y)) / 2)} 60 ${K.n(X(y))} 110"/>` + K.t((X(x) + X(y)) / 2, 74, et, 's'));
    const dir = v.t >= v.i ? Math.min : Math.max;
    if (R(v.t) !== R(v.i)) h += salto(v.i, dir(v.j, v.t), 'la', v.u) + ((v.t - v.j) * (v.j - v.i) > 0 ? salto(v.j, v.t, 'lg', v.w) : '');
    return h + K.c(X(v.i), 112, 4, 'fk') + K.c(X(v.t), 112, 7, 'fF') + K.t(170, 30, v.s, 'ta') + K.t(170, 172, v.r, 'b');
  };
  // Una carretera de 240 km recorrida en tramos de 60.
  const via = (v, K) => {
    const X = km => 24 + km * 1.2;
    let h = K.l(18, 104, 322, 104, 'gr');
    for (let k = 0; k <= 240; k += 60) h += K.l(X(k), 98, X(k), 110, 'lm') + K.t(X(k), 128, k, 's tm');
    for (let i = 0; i < 4; i++) { const f = clip(v.h - i); h += K.f(f, K.r(X(i * 60), 80, 72 * f, 18, i % 2 ? 'fg' : 'fa', 3) + K.t(X(i * 60) + 36, 70, `hora ${i + 1}`, 's')); }
    const x = X(v.h * 60);
    h += K.r(x - 11, 42, 22, 12, 'ff', 4) + K.c(x - 6, 56, 3, 'fk') + K.c(x + 6, 56, 3, 'fk');
    return h + K.t(332, 148, 'kilómetros', 's tm', 'end') + K.t(170, 24, v.t, 'ta') + K.t(170, 174, v.r, 'b');
  };
  // De km/h a m/s: la distancia y el tiempo se cambian por separado.
  const cambio = (v, K) => {
    const fila = (y, a, b, f) => K.r(30, y - 20, 100, 30, 'fc', 8) + K.t(80, y, a, '') + K.f(f, K.ar(138, y - 5, 196, y - 5, 'lm') + K.r(204, y - 20, 106, 30, 'fa', 8) + K.t(257, y, b, ''));
    let h = fila(60, v.x, v.y, v.a) + fila(106, v.z, v.w, v.b);
    return h + K.f(v.c, K.l(30, 124, 310, 124, 'lg gr') + K.t(170, 148, v.q, 'tg')) + K.t(170, 24, v.t, 'ta') + K.t(170, 180, v.r, 'b');
  };
  // Práctica: 0.7 de una hora.
  const decimo = (v, K) => {
    let h = K.t(170, 24, 'pinta 0.7 horas', 'b ta') + K.r(20, 48, 300, 38, 'fc', 5) + K.r(20, 48, v.m * 5, 38, 'fa', 5);
    for (let i = 1; i < 10; i++) h += K.l(20 + i * 30, 48, 20 + i * 30, 86, 'lm');
    return h + K.t(20, 106, '0', 's tm') + K.t(320, 106, '60 min', 's tm', 'end') + K.t(170, 108, `${R(v.m)} min`, 'b');
  };

  xpLec('ari-medidas-3', [
    ['Desde cero: contar de 60 en 60',
      xpMira('dibujo', 'El tiempo no se cuenta de 10 en 10. Mira un **reloj**: se cuenta de **60 en 60**.', { dib: reloj, v: { m: 0, h: 3, a: '', b: '', c: '' }, alto: 196 }, [
        ['El puntero corto señala las horas; el largo, los minutos.', { a: 'son las', b: '3:00' }],
        ['Cada rayita pequeña es un minuto. Entre dos números hay cinco.', { m: 5, b: '3:05', c: '5 minutos' }],
        ['El puntero largo llega abajo: pasó media vuelta, 30 minutos.', { m: 30, h: 3.5, b: '3:30', c: 'media hora' }],
        ['Al completar la vuelta pasaron 60 minutos: una hora entera.', { m: 60, h: 4, a: 'una vuelta completa', b: '60 min = 1 h', c: '4:00' }],
        ['Cada minuto tiene a su vez 60 segundos. Y un día tiene 24 horas.', { a: '1 min = 60 s', b: '1 h = 60 min', c: '1 día = 24 h' }],
      ], '1 min = 60 s, 1 h = 60 min, 1 día = 24 h. En el tiempo el salto es 60, no 10.'),
      xpHaz('casillas', 'Pasa a la unidad pequeña.',
        { filas: [{ tex: '$3 \\text{ minutos, en segundos}$', r: '180' }, { tex: '$2 \\text{ horas, en minutos}$', r: '120' }, { tex: '$2 \\text{ días, en horas}$', r: '48' }], fichas: ['300', '180', '200', '120', '20', '48'], pista: 'Multiplica por 60 los minutos y las horas, y por 24 los días.' },
        '$3 \\cdot 60 = 180$, $2 \\cdot 60 = 120$ y $2 \\cdot 24 = 48$.')],
    ['Minutos que forman horas',
      xpMira('dibujo', 'Si juntas muchos minutos, cada **grupo de 60** se cambia por una hora.', { dib: tira, v: { n: 0, s: 0, t: '', r: '' }, alto: 176 }, [
        ['Un recreo largo, un almuerzo y un juego suman 95 minutos.', { n: 95, t: '95 minutos' }],
        ['Separamos un grupo completo de 60 minutos: es una hora.', { s: 1, r: '95 = 60 + 35' }],
        ['Los 35 que sobran no alcanzan para otra hora: se quedan en minutos.', { t: '35 minutos sueltos', r: '1 h 35 min' }],
        ['Eso es dividir entre 60: el cociente son las horas y lo que sobra, los minutos.', { t: '95 ÷ 60 = 1 y sobran 35', r: '1 h 35 min' }],
        ['Con segundos igual: 150 segundos son 2 minutos y sobran 30.', { t: '150 s = 60 + 60 + 30', r: '2 min 30 s' }],
      ], 'Divide entre 60: las veces que cabe son horas y lo que sobra, minutos.'),
      xpHaz('casillas', 'Saca los grupos completos de 60.',
        { filas: [{ tex: '$80 \\text{ minutos}$', r: '1 h 20 min' }, { tex: '$135 \\text{ segundos}$', r: '2 min 15 s' }], fichas: ['0 h 80 min', '1 h 20 min', '1 min 35 s', '2 min 15 s'], pista: 'Resta 60 las veces que puedas y mira lo que queda.' },
        '$80 = 60 + 20$ y $135 = 120 + 15$.')],
    ['Horas con decimales',
      xpMira('dibujo', 'A veces las horas se escriben con **decimales**: 0.5 h. El decimal es una **parte de la hora**.', { dib: partes, v: { p: 1, k: 0, t: '', r: '' }, alto: 176 }, [
        ['Esta barra es una hora completa, de 60 minutos.', { t: 'una hora' }],
        ['0.5 es la mitad. Media hora son 30 minutos, no 50.', { p: 2, k: 1, t: '0.5 h: la mitad', r: '0.5 · 60 = 30 min' }],
        ['Partida en cuatro, cada parte es 0.25 horas: 15 minutos.', { p: 4, k: 1, t: '0.25 h: un cuarto', r: '0.25 · 60 = 15 min' }],
        ['Entonces 1.25 horas es una hora entera y 15 minutos más.', { t: '1.25 h', r: '1 h 15 min' }],
        ['Partida en diez, cada parte es 0.1 horas: apenas 6 minutos.', { p: 10, k: 1, t: '0.1 h: un décimo', r: '0.1 · 60 = 6 min' }],
      ], 'Para pasar la parte decimal de una hora a minutos, multiplícala por 60.'),
      xpHaz('dibujo', 'Cada parte de la barra es 0.1 h. Estira hasta los minutos que son 0.7 horas.',
        { dib: decimo, v: { m: 0 }, alto: 172, manijas: [{ k: 'm', min: 0, max: 60, paso: 3, et: 'minutos' }], metas: { m: 42 }, pista: 'Toma siete de las diez partes de la hora.' },
        '$0.7 \\cdot 60 = 42$ minutos.')],
    ['Sumar tiempos',
      xpMira('dibujo', 'Para **sumar tiempo**, avanza sobre una línea y detente en la **hora en punto**.', { dib: linea(150, 270), v: { i: 230, j: 240, t: 230, u: '', w: '', s: '', r: '' }, alto: 188 }, [
        ['Son las 3:50 y la sopa necesita 25 minutos.', { s: '3:50 más 25 min', r: 'sale de las 3:50' }],
        ['Con 10 minutos llegas a las 4:00, la hora en punto.', { t: 240, u: '+10', r: '4:00' }],
        ['Te faltan 15 de los 25: avanzas hasta las 4:15.', { t: 255, w: '+15', r: '4:15' }],
        ['No existe el 3:75. Cada 60 minutos juntos pasan a ser una hora.', { s: '50 + 25 = 75 min = 1 h 15', r: '4:15' }],
        ['Con horas y minutos: 2:40 más 1 h 30 min. Primero la hora: 3:40.', { i: 160, j: 220, t: 220, u: '+1 h', w: '', s: '2:40 más 1 h 30 min', r: '3:40' }],
        ['Luego los 30 minutos: 20 hasta las 4:00 y 10 más. Son las 4:10.', { i: 220, j: 240, t: 250, u: '+20', w: '+10', r: '4:10' }],
      ], 'Suma las horas, luego los minutos; si pasan de 60, cambia 60 minutos por una hora.'),
      xpHaz('casillas', 'Avanza hasta la hora en punto y sigue.',
        { filas: [{ tex: '$\\text{6:35 más 40 min}$', r: '7:15' }, { tex: '$\\text{10:40 más 2 h 30 min}$', r: '13:10' }], fichas: ['6:75', '7:15', '12:70', '13:10'], pista: 'Los minutos nunca llegan a 60: al completarlos sube la hora.' },
        '$6{:}35 + 40$ min son las $7{:}15$; $10{:}40 + 2$ h 30 min son las $13{:}10$.')],
    ['Restar tiempos',
      xpMira('dibujo', 'Para saber **cuándo empezó** algo, se camina **hacia atrás** en la línea.', { dib: linea(480, 600), v: { i: 555, j: 540, t: 555, u: '', w: '', s: '', r: '' }, alto: 188 }, [
        ['La cita es a las 9:15 y el camino dura 40 minutos.', { s: 'llegar a las 9:15', r: '¿a qué hora salir?' }],
        ['Retrocede 15 minutos y quedas en las 9:00, la hora en punto.', { t: 540, u: '−15', r: '9:00' }],
        ['Llevas 15 de 40: faltan 25 por retroceder.', { s: '40 − 15 = 25 por quitar', r: '9:00' }],
        ['Veinticinco minutos antes de las 9:00 son las 8:35.', { t: 515, w: '−25', r: '8:35' }],
        ['Si lo restas en columna y no alcanzan los minutos, pides una hora: 60 minutos.', { s: '9:15 = 8 h 75 min', r: '75 − 40 = 35 → 8:35' }],
      ], 'Si no alcanzan los minutos, una hora se convierte en 60 minutos, nunca en 100.'),
      xpHaz('casillas', 'Retrocede hasta la hora en punto y sigue.',
        { filas: [{ tex: '$\\text{4:05 menos 20 min}$', r: '3:45' }, { tex: '$\\text{11:00 menos 1 h 15 min}$', r: '9:45' }], fichas: ['3:85', '3:45', '10:15', '9:45'], pista: 'Quita primero lo que te deja en una hora en punto.' },
        '$4{:}05 - 20$ min son las $3{:}45$; $11{:}00 - 1$ h 15 min son las $9{:}45$.')],
    ['Qué es la rapidez',
      xpMira('dibujo', 'La **rapidez** dice cuánto se avanza en cada unidad de tiempo. En un carro: **km/h**.', { dib: via, v: { h: 0, t: '', r: '' }, alto: 188 }, [
        ['Un bus recorre 240 kilómetros en 4 horas, siempre al mismo ritmo.', { t: '240 km en 4 horas' }],
        ['En la primera hora avanza 60 kilómetros.', { h: 1, r: '1 h: 60 km' }],
        ['Cada hora repite el mismo tramo, hasta completar los 240.', { h: 4, r: '240 ÷ 4 = 60 km/h' }],
        ['60 km/h se lee «60 kilómetros por hora»: la raya significa «en cada».', { t: 'km/h: kilómetros en cada hora', r: 'rapidez = distancia ÷ tiempo' }],
        ['Si la conoces, la distancia sale multiplicando: en 3 horas son 180 km.', { h: 3, t: '60 km/h durante 3 horas', r: '60 · 3 = 180 km' }],
        ['Y el tiempo sale dividiendo: 120 km a 60 km/h toman 2 horas.', { h: 2, t: '120 km a 60 km/h', r: '120 ÷ 60 = 2 h' }],
      ], 'Rapidez = distancia ÷ tiempo. Distancia = rapidez · tiempo. Tiempo = distancia ÷ rapidez.'),
      xpHaz('casillas', 'Decide si hay que dividir o multiplicar.',
        { filas: [{ tex: '$\\text{160 km en 2 h}$', r: '80 km/h' }, { tex: '$\\text{40 km/h durante 3 h}$', r: '120 km' }], fichas: ['320 km/h', '80 km/h', '43 km', '120 km'], pista: 'En la primera, reparte la distancia entre las horas. En la segunda, repite el tramo.' },
        '$160 \\div 2 = 80$ km/h y $40 \\cdot 3 = 120$ km.')],
    ['De km/h a m/s',
      xpMira('dibujo', 'La rapidez también se mide en **metros por segundo** (m/s). Se cambian las dos unidades.', { dib: cambio, v: { a: 0, b: 0, c: 0, x: '18 km', y: '18 000 m', z: '1 h', w: '3 600 s', q: '', t: '', r: '' }, alto: 192 }, [
        ['Una bicicleta va a 18 km/h: 18 kilómetros en 1 hora.', { t: '18 km/h' }],
        ['Los kilómetros pasan a metros: 18 por 1 000 son 18 000 metros.', { a: 1, r: '18 000 m' }],
        ['La hora pasa a segundos: 60 minutos de 60 segundos son 3 600.', { b: 1, r: '60 · 60 = 3 600 s' }],
        ['Ahora reparte los metros entre los segundos: 5 metros en cada segundo.', { c: 1, q: '18 000 ÷ 3 600 = 5', r: '5 m/s' }],
        ['Atajo: 18 entre 5 es 3.6. Dividir entre 3.6 pasa de km/h a m/s.', { q: '18 ÷ 3.6 = 5', t: 'de km/h a m/s: ÷ 3.6' }],
        ['Para volver se multiplica: 5 m/s por 3.6 son 18 km/h.', { q: '5 · 3.6 = 18', t: 'de m/s a km/h: · 3.6', r: '18 km/h' }],
      ], 'De km/h a m/s se divide entre 3.6; de m/s a km/h se multiplica por 3.6.'),
      xpHaz('casillas', 'Elige si divides o multiplicas por 3.6.',
        { filas: [{ tex: '$144 \\text{ km/h en m/s}$', r: '40' }, { tex: '$3 \\text{ m/s en km/h}$', r: '10.8' }], fichas: ['518.4', '40', '0.83', '10.8'], pista: 'En m/s el número es más pequeño que en km/h.' },
        '$144 \\div 3.6 = 40$ m/s y $3 \\cdot 3.6 = 10.8$ km/h.')],
    ['Errores que se repiten',
      xpMira('dibujo', 'Tres **errores** muy comunes con el tiempo y la rapidez.', { dib: errores, alto: 180, v: { m1: '2.30 h = 2 h 30', b1: '2.5 h = 2 h 30', f1: 0, m2: '2:50 + 20 = 2:70', b2: '2:50 + 20 = 3:10', f2: 0, m3: '10 m/s = 2.8 km/h', b3: '10 m/s = 36 km/h', f3: 0 } }, [
        ['Primer error: leer los decimales de la hora como si fueran minutos.', { f1: 1 }],
        ['2.30 horas son 2 horas y 18 minutos; 2 h 30 es 2.5 horas.', {}],
        ['Segundo error: dejar que los minutos pasen de 59.', { f2: 1 }],
        ['Cada 60 minutos se vuelven una hora: son las 3:10.', {}],
        ['Tercer error: dividir entre 3.6 cuando había que multiplicar.', { f3: 1 }],
        ['En una hora se recorre mucho más que en un segundo: de m/s a km/h el número crece.', {}],
      ], 'Decimales de hora por 60; minutos siempre menores que 60; de m/s a km/h el número crece.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$3.5 \\text{ horas}$', r: '3 h 30 min' }, { tex: '$\\text{1 h 75 min}$', r: '2 h 15 min' }], fichas: ['3 h 50 min', '3 h 30 min', '1 h 15 min', '2 h 15 min'], pista: 'Medio es la mitad de 60. De 75 minutos sale una hora entera.' },
        '$0.5 \\cdot 60 = 30$; $75 = 60 + 15$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un bus sale a las 6:40 y recorre 180 km a 60 km/h. ¿Cuántas horas viaja y a qué hora llega?',
        { filas: [{ tex: '$\\text{horas de viaje}$', r: '3' }, { tex: '$\\text{hora de llegada}$', r: '9:40' }], fichas: ['120', '3', '6:43', '9:40'], pista: 'Primero halla el tiempo con distancia y rapidez; después súmalo a la salida.' },
        '$180 \\div 60 = 3$ h y las $6{:}40$ más 3 h son las $9{:}40$.')],
  ], 'El tiempo se cuenta de 60 en 60, y la rapidez reparte la distancia entre el tiempo.');
  EXPLORA['ari-medidas-3'].practica = {
    'Minutos que forman horas': ['md-bloques-hora'], 'Horas con decimales': ['md-dial-hora'], 'Sumar tiempos': ['md-linea-llegada'], 'Restar tiempos': ['md-reloj-antes'],
    'Qué es la rapidez': ['md-rapidez-hora'], 'De km/h a m/s': ['md-puente-vel', 'md-mas-rapido'], 'Ahora sí, un problema': ['md-lanza-carro'],
  };
}
;
//#archivo js/explora-ari-numeros.js
// Aritmética · «Sistemas numéricos y axiomas» rehecho (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Mira el sistema completo y por qué crece; reemplaza las explicaciones viejas de
// js/explora-alg-mundos-1-2.js (que se cargan antes). Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const sg = x => String(x).replace('-', '−');
  const d1 = x => (Math.round(x * 10) / 10).toFixed(1);
  const lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  // Un decimal partido en el punto (la parte entera termina en x y las cifras siguen desde x).
  const dtx = (K, x, y, s, cls = 'b') => {
    const i = String(s).indexOf('.');
    return i < 0 ? K.t(x, y, s, cls) : K.t(x, y, String(s).slice(0, i + 1), cls, 'end') + K.t(x, y, String(s).slice(i + 1), cls, 'start');
  };
  const persona = (K, x, y, cls = 'fa', s = 1) => K.c(x, y - 31 * s, 7 * s, cls) + K.l(x, y - 24 * s, x, y - 9 * s, 'la gr') +
    K.l(x, y - 9 * s, x - 7 * s, y, 'la') + K.l(x, y - 9 * s, x + 7 * s, y, 'la') + K.l(x - 9 * s, y - 19 * s, x + 9 * s, y - 19 * s, 'la');

  // El bus de don Julio: pasajeros que suben y bajan. v { p: pasajeros, x: 1 = no se puede, t, r }
  const bus = (v, K) => {
    const p = lim(N(v.p), 0, 12);
    let h = pie(K, v, 184) + K.l(0, 152, 340, 152, 'gr') + K.r(30, 62, 250, 78, 'fn', 12) + K.r(42, 78, 16, 56, 'fc', 3);
    for (const i of rango(6)) h += K.r(66 + i * 34, 72, 28, 26, 'fc', 4);
    for (const j of rango(p)) h += K.c(73 + (j % 6) * 34 + (j >= 6 ? 13 : 0), 86, 5, 'fa');
    h += K.c(84, 142, 12, 'fk') + K.c(240, 142, 12, 'fk') + K.t(170, 124, `pasajeros: ${p}`, 'b ta');
    h += persona(K, 310, 152, 'fg', 0.9);
    return h + K.f(v.x, K.l(120, 66, 220, 136, 'lf') + K.l(220, 66, 120, 136, 'lf'));
  };

  // La familia de los números: membranas una dentro de otra. v { n: capas (1 ℕ … 4 ℝ e 𝕀), hi: 'N' | 'Z' | 'Q' | 'I' | '', t, r }
  const familia = (v, K) => {
    const n = N(v.n);
    const capa = (k, x, y, w, hh, lab, desde) => (n >= desde ? K.r(x, y, w, hh, v.hi === k ? 'fo' : 'fn', 12) + K.t(x + 8, y + 16, lab, 'ta', 'start') : '');
    let h = pie(K, v, 204);
    h += capa('R', 8, 30, 288, 158, 'ℝ', 4) + capa('Q', 20, 50, 180, 128, 'ℚ', 3) + capa('Z', 32, 68, 120, 100, 'ℤ', 2) + capa('N', 44, 86, 64, 70, 'ℕ', 1) + capa('I', 210, 50, 76, 128, '𝕀', 4);
    if (n >= 1) h += K.t(76, 132, '1  2  3', 's');
    if (n >= 2) h += K.t(131, 104, '−4', 's') + K.t(131, 144, '0', 's');
    if (n >= 3) h += K.t(176, 104, '1/2', 's') + K.t(176, 144, '−0.75', 's');
    if (n >= 4) h += K.t(248, 104, '√2', 's') + K.t(248, 144, 'π', 's');
    // Una guía señala la caja de la que se habla.
    const P = { N: [76, 118], Z: [131, 124], Q: [176, 124], I: [248, 124], R: [270, 40] }[v.hi];
    if (P) h += K.l(310, 160, P[0], P[1], 'lg') + K.c(P[0], P[1], 4, 'fG');
    return h + persona(K, 320, 188, 'fg', 0.9);
  };

  // Recta numérica. v { lo, hi, a, pa, b, pb, s: arco de a a b, neg: sombra a la izquierda del 0, t, r }
  const recta = (v, K) => {
    const lo = N(v.lo), hi = Math.max(lo + 1, N(v.hi)), X = x => 24 + (x - lo) * 292 / (hi - lo), cada = hi - lo > 14 ? 2 : 1;
    let h = pie(K, v, 152);
    if (lo < 0) h += K.f(v.neg, K.r(X(lo) - 6, 80, X(Math.min(0, hi)) - X(lo) + 6, 20, 'ff', 4));
    h += K.l(14, 90, 326, 90, 'gr');
    for (let i = lo; i <= hi; i++) h += K.l(X(i), 84, X(i), 96, '') + ((i - lo) % cada ? '' : K.t(X(i), 116, sg(i), 's'));
    const a = lim(v.a, lo, hi), b = lim(v.b, lo, hi);
    if (v.s > 0.01 && Math.abs(X(b) - X(a)) > 2) h += K.f(v.s, K.arc((X(a) + X(b)) / 2, 84, Math.abs(X(b) - X(a)) / 2, 180, 0, 'lg'));
    h += K.f(v.pa, K.c(X(a), 90, 7, 'fG') + K.t(X(a), 70, sg(N(a)), 'b'));
    return h + K.f(v.pb, K.c(X(b), 90, 7, 'fA') + K.t(X(b), 70, sg(N(b)), 'b'));
  };

  // El termómetro del páramo. v { T: grados, t, r }
  const termo = (v, K) => {
    const T = lim(v.T, -10, 15), Y = x => 160 - (x + 10) * 120 / 25;
    let h = pie(K, v, 210) + K.r(60, 30, 20, 140, 'fc', 10) + K.r(64, Y(T), 12, 172 - Y(T), 'ff', 6) + K.c(70, 178, 14, 'ff');
    for (let x = -10; x <= 15; x += 5) h += K.l(80, Y(x), 88, Y(x), '') + K.t(92, Y(x) + 4, `${sg(x)}°`, 's', 'start');
    h += K.l(52, Y(0), 88, Y(0), 'lo');
    h += K.p([[170, 172], [244, 96], [320, 172]], 'fn') + K.p([[230, 110], [244, 96], [258, 110]], 'fc');
    h += persona(K, 200, 172, 'fa', 0.9) + K.t(256, 66, `${sg(N(T))} °C`, 'B ta');
    return h;
  };

  // La máquina de operar: dos números entran y el resultado cae dentro o fuera del conjunto. v { a, b, o: 0 + 1 − 2 · 3 ÷, dentro, set, res, t, r }
  const maquina = (v, K) => {
    const op = ['+', '−', '·', '÷'][lim(N(v.o), 0, 3)], ox = 210 + (1 - v.dentro) * 96;
    let h = pie(K, v, 184) + K.r(150, 44, 120, 104, 'fn', 40) + K.t(164, 66, v.set || '', 'b ta', 'start');
    h += K.r(14, 56, 50, 32, 'fc', 8) + K.t(39, 78, sg(N(v.a)), 'b') + K.r(14, 106, 50, 32, 'fc', 8) + K.t(39, 128, sg(N(v.b)), 'b');
    h += K.l(64, 72, 88, 97, 'lm') + K.l(64, 122, 88, 97, 'lm') + K.c(100, 97, 16, 'fa') + K.t(100, 103, op, 'b') + K.l(116, 97, ox - 28, 97, 'lm');
    h += K.r(ox - 28, 81, 56, 32, 'fc', 8) + K.t(ox, 103, v.res || '', 'b');
    return h + K.f(v.dentro, K.t(210, 136, 'se queda adentro', 's to')) + K.f(1 - v.dentro, K.t(300, 136, 'se sale', 's tf'));
  };

  // Arepas repartidas: n arepas, cada una en d pedazos; k pintados (lo de un amigo). v { n, d, k, m: amigos, t, r }
  const arepas = (v, K) => {
    const n = lim(N(v.n), 1, 4), d = lim(N(v.d), 1, 8), k = N(v.k), m = lim(N(v.m), 0, 6);
    let h = pie(K, v, 196);
    for (const i of rango(n)) {
      const x = 170 + (i - (n - 1) / 2) * 80;
      if (d === 1) h += K.c(x, 88, 32, i < k ? 'fg' : 'fc');
      else for (const j of rango(d)) h += K.sec(x, 88, 32, 90 - j * 360 / d, 90 - (j + 1) * 360 / d, i * d + j < k ? 'fg' : 'fc');
    }
    for (const j of rango(m)) h += persona(K, 170 + (j - (m - 1) / 2) * 44, 170, j === 0 ? 'fg' : 'fa', 0.7);
    return h;
  };

  // La lupa entre dos fracciones. v { q, a, b: de a/q a b/q; z: veces que se parte a la mitad; m: punto del medio; ml, t, r }
  const lupa = (v, K) => {
    const q = Math.max(1, N(v.q)), X = x => 30 + x * 280, A = X(v.a / q), B = X(v.b / q), z = lim(N(v.z), 0, 3), sub = 2 ** z;
    let h = pie(K, v, 194) + K.l(24, 60, 316, 60, 'gr');
    for (let i = 0; i <= q; i++) h += K.l(X(i / q), 54, X(i / q), 66, '');
    h += K.t(X(0), 82, '0', 's') + K.t(X(1), 82, '1', 's') + K.r(A, 56, B - A, 8, 'fo', 3);
    h += K.l(A, 64, 30, 104, 'lm') + K.l(B, 64, 310, 104, 'lm') + K.r(30, 104, 280, 60, 'fn', 8) + K.l(40, 134, 300, 134, 'gr');
    for (let j = 0; j <= sub; j++) h += K.l(40 + j * 260 / sub, 126, 40 + j * 260 / sub, 142, j % sub ? 'lm' : '');
    h += K.t(40, 158, `${N(v.a)}/${q}`, 's') + K.t(300, 158, `${N(v.b)}/${q}`, 's');
    return h + K.f(v.m, K.c(170, 134, 7, 'fG') + K.t(170, 120, v.ml || '', 's ta'));
  };

  // El reloj de los restos al dividir n entre d. v { n, d, k: pasos, t, r }
  const restos = (v, K) => {
    const d = lim(N(v.d), 2, 16), n = N(v.n) % d, k = lim(N(v.k), 0, 12), rs = [n], ds = [];
    for (let i = 0; i < 12; i++) { ds.push(Math.floor(10 * rs[i] / d)); rs.push(10 * rs[i] % d); }
    const P = r => K.at(96, 112, 66, 90 - r * 360 / d);
    let h = pie(K, v, 210) + K.c(96, 112, 66, 'fn');
    for (const r of rango(d)) { const [x, y] = P(r), [lx, ly] = K.at(96, 112, 80, 90 - r * 360 / d); h += K.c(x, y, 3, 'fc') + K.t(lx, ly + 4, r, 's tm'); }
    if (k > 0) h += K.pl(rs.slice(0, k + 1).map(P), 'lg');
    rs.slice(0, k + 1).forEach((r, i) => { const [x, y] = P(r); h += K.c(x, y, i === 0 ? 7 : 5, i > 0 && r === rs[0] ? 'fo' : i === 0 ? 'fA' : 'fG'); });
    h += K.t(252, 64, `${n} ÷ ${d}`, 'b') + K.t(250, 104, '0.', 'B', 'end') + K.t(252, 104, ds.slice(0, k).join(''), 'B', 'start');
    return h + K.t(252, 140, k ? `último resto: ${rs[k]}` : 'resto inicial', 's tm');
  };

  // Los primos del denominador. v { fr, ps: primos (texto), ver, dec, t, r }
  const primos = (v, K) => {
    let h = pie(K, v, 186) + K.r(18, 60, 92, 58, 'fc', 10) + K.t(64, 98, v.fr || '', 'B');
    const ps = String(v.ps || '').split(' ').filter(Boolean);
    ps.forEach((p, i) => { const x = 150 + i * 38; h += K.r(x - 15, 64, 30, 30, p === '2' || p === '5' ? 'fg' : 'ff', 8) + K.t(x, 85, p, 'b'); });
    if (ps.length) h += K.l(110, 89, 128, 79, 'lm');
    return h + K.t(220, 128, v.ver || '', 'b') + dtx(K, 220, 160, v.dec || '', 'B');
  };

  // Renglones de cuentas, alineados en el punto. v { fil: [[rótulo, número]], k: renglones a la vista, tc: tachar colas, t, r }
  const cuentas = (v, K) => {
    const k = N(v.k), fil = v.fil || [];
    let h = pie(K, v, 196);
    fil.slice(0, k).forEach(([lab, num], i) => {
      const y = 60 + i * 36;
      h += K.t(24, y, lab, 'ta', 'start') + dtx(K, 196, y, num, 'b');
      if (i === 2) h += K.l(110, y - 26, 330, y - 26, '');
    });
    return h + K.f(v.tc, [0, 1].filter(i => i < k).map(i => K.l(200, 54 + i * 36, 320, 54 + i * 36, 'lf')).join(''));
  };

  // El piso de baldosas 1 × 1 con la diagonal y el cuadrado inclinado. v { dg, gi, ar, la, t, r }
  const baldosas = (v, K) => {
    let h = pie(K, v, 196);
    for (const i of rango(2)) for (const j of rango(2)) h += K.r(40 + i * 56, 40 + j * 56, 56, 56, 'fc', 2);
    h += K.f(v.gi, K.p([[96, 40], [152, 96], [96, 152], [40, 96]], 'fo'));
    h += K.f(v.dg, K.l(40, 96, 96, 40, 'la'));
    return h + K.t(250, 78, v.ar || '', 'b') + K.t(250, 116, v.la || '', 'b') + persona(K, 312, 172, 'fg', 0.9);
  };

  // Acorralar una raíz entre décimas. v { lo, a, b, n, m: mostrar la raíz, t, r }
  const acota = (v, K) => {
    const lo = N(v.lo), X = x => 30 + (x - lo) * 280;
    let h = pie(K, v, 196) + K.l(22, 90, 318, 90, 'gr');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i / 10), i % 10 ? 85 : 80, X(lo + i / 10), i % 10 ? 95 : 100, '') + (i % 10 ? K.t(X(lo + i / 10), 112, d1(lo + i / 10).slice(-2), 's tm') : K.t(X(lo + i / 10), 116, lo + i / 10, 'b'));
    const a = lim(v.a, lo, lo + 1), b = lim(v.b, lo, lo + 1);
    h += K.c(X(a), 90, 6, 'fA') + K.c(X(b), 90, 6, 'fA') + K.r(X(a), 86, X(b) - X(a), 8, 'fo', 3);
    h += K.t(24, 148, `${d1(a)}² = ${(a * a).toFixed(2)}`, '', 'start') + K.t(316, 148, `${d1(b)}² = ${(b * b).toFixed(2)}`, '', 'end');
    return h + K.f(v.m, K.c(X(Math.sqrt(v.n)), 90, 5, 'fG') + K.t(X(Math.sqrt(v.n)), 70, `√${N(v.n)}`, 'b'));
  };

  // El taller de Mateo: un marco cuadrado con su refuerzo en diagonal y la cinta métrica. v { L, c, mx, m, t, r }
  const taller = (v, K) => {
    const mx = Math.max(10, N(v.mx)), X = x => 172 + lim(x, 0, mx) / mx * 150;
    let h = pie(K, v, 196) + K.r(24, 40, 116, 116, 'fn', 2) + K.l(28, 152, 136, 44, 'la') + K.t(82, 174, `lado ${N(v.L)}`, 's');
    h += K.r(166, 112, 162, 22, 'fc', 4);
    for (let i = 0; i <= 10; i++) h += K.l(X(i * mx / 10), 112, X(i * mx / 10), i % 2 ? 120 : 126, '') + (i % 2 ? '' : K.t(X(i * mx / 10), 148, N(i * mx / 10), 's tm'));
    return h + K.f(v.m, K.c(X(v.c), 108, 6, 'fG') + K.t(X(v.c), 96, d1(v.c), 'b'));
  };

  // La rueda que da una vuelta. v { d, k: fracción de vuelta, m: mostrar la medida, t, r }
  const rueda = (v, K) => {
    const X = u => 24 + u * 40, R = 20 * v.d, k = lim(v.k, 0, 1), cx = X(k * Math.PI * v.d), cy = 140 - R;
    let h = pie(K, v, 180) + K.l(14, 140, 326, 140, 'gr');
    for (let i = 0; i <= 7; i++) h += K.l(X(i), 135, X(i), 145, '') + K.t(X(i), 160, i, 's');
    h += K.l(X(0), 140, cx, 140, 'lg') + K.c(X(0), 140, 4, 'fA') + K.c(cx, cy, R, 'fn');
    const [px, py] = K.at(cx, cy, R, -90 - k * 360);
    h += K.l(cx, cy, px, py, 'lm') + K.c(px, py, 4, 'fG');
    return h + K.f(v.m, K.t(cx, cy - R - 10, v.ml || '', 's ta'));
  };

  // Rectángulo de a por b cortado en c: la distributiva. v { a, b, c, t, r }
  const rect = (v, K) => {
    const a = N(v.a), b = Math.max(1, N(v.b)), c = lim(N(v.c), 0, b), W = 250, x0 = 60, xc = x0 + c / b * W;
    let h = pie(K, v, 184) + K.r(x0, 54, W, 90, 'fc', 3) + K.r(x0, 54, xc - x0, 90, 'fa', 3) + K.r(xc, 54, x0 + W - xc, 90, 'fg', 3);
    h += K.t(x0 - 10, 104, a, 'b', 'end') + K.t((x0 + xc) / 2, 46, c, 's') + K.t((xc + x0 + W) / 2, 46, b - c, 's');
    if (xc - x0 > 74) h += K.t((x0 + xc) / 2, 104, `${a}·${c} = ${a * c}`, 's');
    if (x0 + W - xc > 74) h += K.t((xc + x0 + W) / 2, 104, `${a}·${b - c} = ${a * (b - c)}`, 's');
    return h + (c > 0 && c < b ? K.l(xc, 48, xc, 150, 'lf') : '');
  };

  // Una foto que se amplía: z es el factor de zoom. v { z, zl, t, r }
  const foto = (v, K) => {
    const s = lim(v.z, 0.3, 2.6), w = 60 * s, hh = 40 * s, x = 170 - w / 2, y = 100 - hh / 2;
    let h = pie(K, v, 194) + K.r(x, y, w, hh, 'fn', 4);
    h += K.p([[x + 4, y + hh - 3], [x + w * 0.38, y + hh * 0.35], [x + w * 0.62, y + hh - 3]], 'fg') + K.c(x + w * 0.78, y + hh * 0.3, 5 * s, 'fA');
    return h + K.t(296, 60, v.zl || '', 'B ta');
  };

  // La balanza: baja el plato con el número mayor. v { L, R, la, lr, t, r }
  const balanza = (v, K) => {
    const g = lim((v.L - v.R) * 3, -14, 14) * Math.PI / 180, c = Math.cos(g), s = Math.sin(g);
    const lx = 170 - 110 * c, ly = 80 + 110 * s, rx = 170 + 110 * c, ry = 80 - 110 * s;
    let h = pie(K, v, 194) + K.p([[146, 172], [194, 172], [170, 150]], 'fk') + K.r(166, 80, 8, 72, 'fk', 2) + K.l(lx, ly, rx, ry, 'la');
    const plato = (x, y, lab) => K.l(x, y, x, y + 34, 'lm') + K.r(x - 40, y + 34, 80, 8, 'fc', 4) + K.t(x, y + 28, lab, 'b');
    return h + plato(lx, ly, v.la || '') + plato(rx, ry, v.lr || '') + K.c(170, 80, 5, 'fA');
  };

  // La carretilla de la obra: T bultos en viajes de p. v { T, p, t, r }
  const carretilla = (v, K) => {
    const T = lim(N(v.T), 0, 20), p = lim(N(v.p), 0, 8);
    let h = pie(K, v, 186);
    for (const i of rango(T)) h += K.r(18 + (i % 5) * 24, 146 - Math.floor(i / 5) * 18, 20, 14, 'fA', 3);
    h += K.p([[196, 112], [300, 112], [284, 142], [212, 142]], 'fn') + K.c(248, 152, 12, 'fk') + K.l(300, 112, 330, 96, 'la');
    for (const j of rango(Math.min(p, 7))) h += K.r(206 + j * 13, 98, 11, 12, 'fA', 2);
    const txt = p === 0 ? `con 0 por viaje nunca termina` : T % p ? `${T} ÷ ${p}: no da viajes justos` : `${T} ÷ ${p} = ${T / p} viajes`;
    return h + K.t(250, 72, txt, p === 0 || T % p ? 's tf' : 's to');
  };

  // El tablero de una prueba: renglones que aparecen. v { L: renglones, k, t, r }
  const tablero = (v, K) => {
    const k = N(v.k);
    let h = pie(K, v, 192) + K.r(12, 34, 262, 142, 'fn', 8);
    (v.L || []).slice(0, k).forEach((s, i) => { h += K.t(26, 62 + i * 32, s, i === k - 1 ? 'ta' : '', 'start'); });
    return h + persona(K, 308, 172, 'fg', 0.95);
  };

  // La vía con un tramo en obra. v { lo, hi, a, b, ca, cb, inf: 0, 1 = sin fin a la derecha, 2 = a la izquierda; t, r }
  const via = (v, K) => {
    const lo = N(v.lo), hi = N(v.hi), X = x => 24 + (lim(x, lo, hi) - lo) * 292 / (hi - lo), inf = N(v.inf);
    let h = pie(K, v, 176) + K.r(10, 84, 320, 30, 'fc', 4) + K.l(12, 99, 328, 99, 'lm d');
    const paso = (hi - lo) / 10;
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i * paso), 114, X(lo + i * paso), 120, '') + (i % 2 ? '' : K.t(X(lo + i * paso), 136, sg(N(lo + i * paso)), 's'));
    const xa = inf === 2 ? 10 : X(v.a), xb = inf === 1 ? 330 : X(v.b);
    h += K.r(xa, 92, xb - xa, 14, 'fo', 4);
    const punto = (x, cerr) => K.p([[x - 7, 82], [x + 7, 82], [x, 62]], 'fA') + K.c(x, 99, 6, cerr > 0.5 ? 'fG' : 'fc');
    if (inf !== 2) h += punto(X(v.a), v.ca);
    if (inf !== 1) h += punto(X(v.b), v.cb);
    return h;
  };

  // La regla del control de calidad: centro c, tolerancia tol y una medida x. v { c, tol, x, t, r }
  const control = (v, K) => {
    const X = u => 30 + (u - (v.c - 3)) * 280 / 6, ok = Math.abs(v.x - v.c) <= v.tol + 1e-9;
    let h = pie(K, v, 186) + K.r(X(v.c - v.tol), 96, X(v.c + v.tol) - X(v.c - v.tol), 14, 'fo', 4) + K.l(22, 103, 318, 103, 'gr');
    for (let i = 0; i <= 6; i++) h += K.l(X(v.c - 3 + i), 96, X(v.c - 3 + i), 110, '') + K.t(X(v.c - 3 + i), 128, N(v.c - 3 + i), 's');
    h += K.r(30, 54, X(v.x) - 30, 14, 'fA', 4) + K.c(X(v.x), 103, 6, ok ? 'fG' : 'ff');
    return h + K.t(170, 154, `|${d1(v.x)} − ${N(v.c)}| = ${d1(Math.abs(v.x - v.c))}`, ok ? 's to' : 's tf');
  };

  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 196) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const caja = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas, fichas, pista }, idea);

  // ================================================================================== 1 · los naturales y los enteros
  const BUS = { p: 0, x: 0, t: '', r: '' }, MAQ = { a: 5, b: 8, o: 0, dentro: 1, set: 'ℕ', res: '', t: '', r: '' };
  xpLec('alg-11', [
    ['Desde cero: los números de contar',
      mira(bus, 'Don Julio maneja un bus en Medellín. Antes de arrancar, **cuenta** a sus pasajeros.', BUS, [
        ['Sube una señora: uno. Sube un estudiante: dos. Sube un señor con un perro: tres.', { p: 3, t: 'contar', r: '1, 2, 3' }],
        ['Para contar usamos 1, 2, 3, 4… Son los números naturales: ℕ = {1, 2, 3, …}.', { p: 4, r: 'ℕ = {1, 2, 3, …}' }],
        ['Nunca se acaban: después de cada natural viene otro, sumándole 1.', { p: 9, t: 'siempre hay un siguiente', r: '9 → 10 → 11' }],
        ['¿Y el cero? Con el bus vacío no hay a quién contar: aquí el 0 no es natural.', { p: 0, t: 'bus vacío', r: '0 no está en ℕ' }],
        ['El 1 es el primero: no hay ningún natural antes que él.', { p: 1, t: 'el primero', r: 'el menor natural es 1' }],
      ], 'Naturales: los números de contar, 1, 2, 3, … Siempre hay un siguiente y el primero es 1.'),
      caja('Completa: el **siguiente** de 99 y el natural que va **antes** del 1.', [{ tex: '$\\text{siguiente de } 99$', r: '100' }, { tex: '$\\text{antes de } 1 \\text{ en } \\mathbb{N}$', r: 'ninguno' }],
        ['100', 'ninguno', '0', '98'], 'El siguiente es sumar 1. Recuerda con qué número empiezan los naturales.', 'Siempre hay un siguiente; antes del 1 no hay ningún natural.')],
    ['La caja de los naturales',
      mira(maquina, 'Imagina una **máquina** que recibe dos naturales, los opera y suelta el resultado. ¿Cae dentro de ℕ?', MAQ, [
        ['Entran 5 y 8, la máquina suma: sale 13, que también es natural.', { res: '13', t: 'sumar', r: '5 + 8 = 13' }],
        ['Con 4 y 6, multiplicando, sale 24: otra vez un natural.', { a: 4, b: 6, o: 2, res: '24', r: '4 · 6 = 24' }],
        ['Pruebes con los que pruebes, sumar o multiplicar naturales da otro natural.', { a: 17, b: 9, o: 0, res: '26', r: '17 + 9 = 26' }],
        ['Por eso se dice que ℕ es cerrado para la suma y para el producto.', { t: 'ℕ es cerrado para + y ·', r: 'nunca se sale' }],
        ['Cerrado quiere decir eso: el resultado se queda dentro de la caja.', { a: 12, b: 3, o: 2, res: '36', r: '12 · 3 = 36' }],
      ], 'Cerrado: operar dos números del conjunto siempre da otro número del mismo conjunto.'),
      caja('Opera con la máquina: ¿qué sale en cada caso?', [{ tex: '$15 + 27$', r: '42' }, { tex: '$8 \\cdot 7$', r: '56' }],
        ['42', '56', '32', '15'], 'Haz cada cuenta; los dos resultados tienen que ser naturales.', 'Suma y producto de naturales: otro natural.')],
    ['Restar a veces se sale',
      mira(bus, 'Llegan a la última parada. En el bus van **5** pasajeros y don Julio oye que **8** se quieren bajar.', { ...BUS, p: 5 }, [
        ['Van 5 pasajeros. Si se bajan 2, quedan 3: la resta 5 − 2 funciona.', { p: 3, t: 'se bajan 2', r: '5 − 2 = 3' }],
        ['Vuelven a ser 5. ¿Pueden bajarse 8? No hay 8 personas en el bus.', { p: 5, t: '¿se bajan 8?', r: '5 − 8 = ?' }],
        ['La resta 5 − 8 no tiene respuesta entre los naturales.', { x: 1, r: 'no hay natural' }],
        ['Tampoco 5 − 5: el bus queda vacío y el 0 no es natural.', { x: 0, p: 0, t: 'se bajan los 5', r: '5 − 5 = 0, fuera de ℕ' }],
        ['Basta un caso así, un contraejemplo, para decir: ℕ no es cerrado para la resta.', { t: 'un contraejemplo basta', r: 'ℕ no es cerrado para −' }],
      ], 'Restar un número igual o mayor se sale de ℕ: la resta no siempre tiene respuesta allí.'),
      caja('¿Qué da cada resta, si se puede hacer en ℕ?', [{ tex: '$12 - 5$', r: '7' }, { tex: '$5 - 12$', r: 'no está en ℕ' }],
        ['7', 'no está en ℕ', '17', '0'], 'Cuando el que se quita es mayor, no queda ningún natural.', 'Restar al revés se sale de ℕ.')],
    ['Nacen los enteros',
      mira(termo, 'Valentina sube al páramo con un termómetro. A las 6 de la tarde marca **4 °C**, y en la noche baja **7** grados.', { T: 4, t: '', r: '' }, [
        ['Empieza en 4 grados. Si baja 4, llega justo a 0.', { T: 0, t: 'baja 4', r: '4 − 4 = 0' }],
        ['Faltan 3 grados por bajar: el líquido sigue por debajo del cero.', { T: -3, t: 'baja 3 más', r: '4 − 7 = −3' }],
        ['Para medir esto necesitamos el 0 y los números negativos: −1, −2, −3…', { r: '−3 °C: tres bajo cero' }],
        ['Juntos forman los enteros: ℤ = {…, −2, −1, 0, 1, 2, …}.', { T: 2, t: 'los enteros', r: 'ℤ = {…, −1, 0, 1, …}' }],
        ['En ℤ toda resta tiene respuesta: ahora sí es cerrado para la resta.', { T: -6, t: 'restar ya no se sale', r: '2 − 8 = −6' }],
        ['Y los naturales siguen ahí: ℕ queda dentro de ℤ, como una caja dentro de otra.', { T: 5, t: 'ℕ está dentro de ℤ', r: 'ℕ ⊂ ℤ' }],
      ], 'Enteros: los naturales, el 0 y los negativos. En ℤ se suma, se resta y se multiplica sin salir.', 214),
      xpHaz('dibujo', 'A las 6 p.m. hacía **2 °C** y en la madrugada bajó **9** grados. Pon el termómetro en la temperatura de la madrugada.', { dib: termo, v: { T: 2, t: '', r: '' }, alto: 250,
        manijas: [sl('T', -10, 15, 'temperatura')], metas: { T: -7 }, pista: 'Baja primero hasta el cero y mira cuánto falta.' }, '2 − 9 = −7: siete bajo cero.')],
    ['Qué se queda adentro',
      mira(maquina, 'Ahora la máquina trabaja con **enteros**. Sumar, restar y multiplicar se quedan adentro. ¿Y dividir?', { ...MAQ, a: 3, b: 9, o: 1, set: 'ℤ', res: '−6' }, [
        ['Entran 3 y 9 y la máquina resta: sale −6, un entero.', { t: 'restar en ℤ', r: '3 − 9 = −6' }],
        ['Con −4 y 5, multiplicando, sale −20: sigue adentro.', { a: -4, b: 5, o: 2, res: '−20', r: '(−4) · 5 = −20' }],
        ['Con 12 y 4, dividiendo, sale 3: esta vez la división se quedó adentro.', { a: 12, b: 4, o: 3, res: '3', r: '12 ÷ 4 = 3' }],
        ['Pero con 7 y 2 sale 3.5, que no es entero: el resultado se sale.', { a: 7, b: 2, res: '3.5', dentro: 0, r: '7 ÷ 2 = 3.5' }],
        ['Así que ℤ no es cerrado para la división. Para arreglarlo hará falta otra caja.', { t: 'ℤ no es cerrado para ÷', r: 'próxima lección: ℚ' }],
      ], 'En ℤ se suma, se resta y se multiplica sin salir; dividir todavía se sale.'),
      caja('¿Dónde cae cada resultado?', [{ tex: '$-8 + 3$', r: '−5' }, { tex: '$9 \\div 4$', r: 'no está en ℤ' }],
        ['−5', 'no está en ℤ', '5', '−11'], 'Haz cada cuenta y pregúntate si el resultado es entero.', 'Sumar enteros da un entero; dividir puede salirse.')],
    ['Vecinos sin nada en medio',
      mira(recta, 'En la **recta** los enteros quedan como postes a la misma distancia, cada uno con un vecino a cada lado.', { lo: -5, hi: 5, a: 2, pa: 0, b: 3, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['El 2 y el 3 son vecinos: el 3 es el siguiente del 2.', { pa: 1, pb: 1, s: 1, t: 'vecinos', r: '2 y 3' }],
        ['Entre ellos no cabe ningún otro entero: el salto de uno es el más corto.', { r: 'entre 2 y 3: ningún entero' }],
        ['Los negativos también: el siguiente de −1 es 0 y el anterior de −1 es −2.', { a: -2, b: -1, t: 'a la izquierda', r: '−2, −1, 0' }],
        ['¿Cuántos enteros hay entre −2 y 2? Se cuentan sin los extremos: −1, 0 y 1.', { a: -2, b: 2, s: 1, neg: 1, t: 'entre −2 y 2', r: 'tres enteros' }],
        ['Más a la derecha es mayor: −1 es mayor que −4, aunque el 4 parezca grande.', { a: -4, b: -1, neg: 0, t: 'comparar', r: '−4 < −1' }],
      ], 'Cada entero tiene un anterior y un siguiente, y entre dos enteros seguidos no cabe otro.', 168),
      caja('Completa los vecinos de −10.', [{ tex: '$\\text{siguiente de } -10$', r: '−9' }, { tex: '$\\text{anterior de } -10$', r: '−11' }],
        ['−9', '−11', '9', '11'], 'El siguiente queda un paso a la derecha; el anterior, uno a la izquierda.', 'A la derecha, el siguiente; a la izquierda, el anterior.')],
    ['Errores comunes',
      mira(recta, 'Tres tropiezos que se repiten mucho con los naturales y los enteros.', { lo: -8, hi: 2, a: -7, pa: 0, b: -2, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['Creer que −7 es mayor que −2 porque 7 es mayor que 2.', { pa: 1, pb: 1, t: '¿−7 > −2?', r: 'no: −7 < −2' }],
        ['En la recta, −7 queda más a la izquierda: es el menor de los dos.', { s: 1, r: 'más a la izquierda, menor' }],
        ['Contar el 0 como natural: aquí ℕ empieza en 1, así que 4 − 4 se sale de ℕ.', { s: 0, a: 0, b: 0, pb: 0, t: 'el 0', r: '0 no es natural' }],
        ['Pensar que ℤ ya sirve para todo: 1 ÷ 3 sigue sin ser entero.', { pa: 0, t: 'dividir', r: '1 ÷ 3 no está en ℤ' }],
        ['Y al contar enteros entre dos números, no se cuentan los extremos.', { a: -6, b: -3, pa: 1, pb: 1, s: 1, t: 'entre −6 y −3', r: 'solo −5 y −4' }],
      ], 'Más a la izquierda es menor, el 0 no es natural y ℤ todavía no sirve para dividir.', 168),
      caja('Elige bien.', [{ tex: '$\\text{el mayor entre } -7 \\text{ y } -2$', r: '−2' }, { tex: '$\\text{¿El 0 está en } \\mathbb{N}?$', r: 'no' }],
        ['−2', '−7', 'no', 'sí'], 'Piensa en la recta: más a la derecha es mayor.', 'Más a la derecha, mayor; y ℕ empieza en 1.')],
    ['Ahora sí, un problema',
      caja('Camila tiene **20 000** pesos en su cuenta y paga una compra de **35 000** con sobregiro. ¿Cuál es su saldo y está en ℕ?', [{ tex: '$\\text{saldo}$', r: '−15 000' }, { tex: '$\\text{¿está en } \\mathbb{N}?$', r: 'no' }],
        ['−15 000', '15 000', 'no', 'sí', '55 000'], 'Al saldo se le resta la compra. Si se quita más de lo que hay, queda bajo cero.', '20 000 − 35 000 = −15 000: un entero negativo, no un natural.')],
  ], 'ℕ sirve para contar; ℤ arregla la resta, pero dividir todavía se sale.');

  // ================================================================================== 2 · los racionales
  const AR = { n: 3, d: 1, k: 0, m: 4, t: '', r: '' };
  xpLec('alg-11b', [
    ['Desde cero: repartir arepas',
      mira(arepas, 'La tía Rosa hizo **3 arepas** y llegan **4 sobrinos**. Quiere que a cada uno le toque lo mismo.', AR, [
        ['Tres arepas para cuatro: no alcanza una entera para cada uno.', { t: '3 arepas, 4 sobrinos', r: '3 ÷ 4 = ?' }],
        ['En los enteros, 3 ÷ 4 no tiene respuesta. Pero la tía no se rinde: corta.', { r: 'ningún entero sirve' }],
        ['Parte cada arepa en 4 pedazos iguales: son 12 cuartos.', { d: 4, t: 'cada arepa en cuartos', r: '3 · 4 = 12 cuartos' }],
        ['A cada sobrino le tocan 3 de esos cuartos: tres cuartos de arepa.', { k: 3, t: 'lo de un sobrino', r: '3 ÷ 4 = 3/4' }],
        ['Así nace un número nuevo: 3/4, un cociente de enteros.', { r: '3/4 es racional' }],
      ], 'Al repartir en partes iguales, el resultado es un cociente de enteros: una fracción.'),
      xpHaz('dibujo', 'Ahora son **2 arepas** para **3 sobrinos**. Córtalas en pedazos iguales y pinta lo que le toca a **uno**.', { dib: arepas, v: { n: 2, d: 1, k: 0, m: 3, t: '', r: '' }, alto: 290,
        manijas: [sl('d', 1, 8, 'pedazos por arepa'), sl('k', 0, 8, 'pedazos de un sobrino')], metas: { d: 3, k: 2 }, pista: 'Corta cada arepa en tantos pedazos como sobrinos.' }, 'Cada arepa en tercios: 6 tercios, 2 para cada uno. 2 ÷ 3 = 2/3.')],
    ['Cocientes de enteros',
      mira(familia, 'Con esas fracciones la familia crece otra vez. A la caja nueva se le llama **ℚ**, la de los racionales.', { n: 2, hi: '', t: '', r: '' }, [
        ['Ya teníamos ℕ dentro de ℤ.', { t: 'lo que había', r: 'ℕ ⊂ ℤ' }],
        ['Llega ℚ: los números a/b con a y b enteros y b distinto de 0.', { n: 3, hi: 'Q', t: 'los racionales', r: 'a/b con b ≠ 0' }],
        ['Todo entero es racional: −4 = −4/1. Por eso ℤ queda dentro de ℚ.', { hi: 'Z', r: '−4 = −4/1' }],
        ['También los decimales que terminan: −0.75 = −75/100 = −3/4.', { hi: 'Q', r: '−0.75 = −3/4' }],
        ['Lo único prohibido es el 0 abajo: 5/0 no es ningún número.', { hi: '', t: 'abajo nunca 0', r: '5/0 no existe' }],
        ['En ℚ se suma, se resta, se multiplica y se divide (menos entre 0) sin salir.', { t: 'ℚ es cerrado', r: 'ℕ ⊂ ℤ ⊂ ℚ' }],
      ], 'Racional: un cociente de enteros a/b con b distinto de 0. Todo entero es racional.', 214),
      caja('Escribe cada número como un entero sobre otro.', [{ tex: '$-6$', r: '−6/1' }, { tex: '$0.5$', r: '1/2' }],
        ['−6/1', '1/2', '6/−0', '5/1'], 'Un entero se escribe sobre 1. El decimal 0.5 es cinco décimas.', 'Enteros sobre 1; decimales que terminan, sobre 10, 100…')],
    ['Siempre cabe otro',
      mira(lupa, 'Entre dos enteros seguidos no cabe nada. ¿Pasa lo mismo con las fracciones? Miremos con una **lupa**.', { q: 4, a: 3, b: 4, z: 0, m: 0, ml: '', t: '', r: '' }, [
        ['Tomemos 3/4 y 1, que es 4/4. Parecen vecinos.', { t: 'entre 3/4 y 1', r: '¿no hay nada?' }],
        ['Con la lupa, partimos el tramo a la mitad: aparece un punto en medio.', { z: 1, m: 1, ml: '7/8', r: 'la mitad: 7/8' }],
        ['La mitad de dos números es su suma entre 2: (3/4 + 1) ÷ 2 = 7/8.', { r: '(3/4 + 1) ÷ 2 = 7/8' }],
        ['Entre 7/8 y 1 cabe otra mitad, y así sin parar.', { z: 2, ml: 'y otra…', r: 'y otra: 15/16' }],
        ['Entre dos racionales distintos siempre hay otro. Se dice que ℚ es denso.', { z: 3, t: 'ℚ es denso', r: 'infinitos en cualquier tramo' }],
      ], 'Entre dos racionales siempre cabe otro: por ejemplo, la mitad de los dos.', 200),
      caja('Encuentra la **mitad** de cada pareja.', [{ tex: '$\\text{entre } 1 \\text{ y } 2$', r: '3/2' }, { tex: '$\\text{entre } \\tfrac{1}{2} \\text{ y } 1$', r: '3/4' }],
        ['3/2', '3/4', '1/4', '2/3'], 'Suma los dos números y divide entre 2.', 'La mitad: suma entre 2.')],
    ['Termina o se repite',
      mira(primos, 'Al dividir, unos decimales **terminan** y otros **se repiten** sin fin. El secreto está en el número de abajo.', { fr: '3/8', ps: '', ver: '', dec: '', t: '', r: '' }, [
        ['Toma 3/8. Descompón el 8 en primos: 2 · 2 · 2.', { ps: '2 2 2', t: 'abajo solo hay doses', r: '8 = 2 · 2 · 2' }],
        ['Si abajo solo hay doses y cincos, se puede llegar a 10, 100 o 1 000: el decimal termina.', { ver: 'termina', dec: '0.375' }],
        ['Ahora 4/15. El 15 es 3 · 5, y el 3 no es ni 2 ni 5.', { fr: '4/15', ps: '3 5', ver: '', dec: '', t: 'aparece un 3', r: '15 = 3 · 5' }],
        ['Con un primo distinto de 2 y 5, el decimal no termina: repite un bloque para siempre.', { ver: 'se repite', dec: '0.2666…' }],
        ['Ojo: primero se simplifica. 21/28 es 3/4, y el 4 solo tiene doses.', { fr: '21/28', ps: '2 2', ver: 'es 3/4: termina', dec: '0.75', t: 'simplifica primero: 21/28 = 3/4', r: 'el 28 tenía un 7; el 4, no' }],
      ], 'Ya simplificada: si abajo solo hay 2 y 5, el decimal termina; si hay otro primo, se repite.'),
      caja('Sin dividir: ¿termina o se repite?', [{ tex: '$\\tfrac{9}{25}$', r: 'termina' }, { tex: '$\\tfrac{1}{6}$', r: 'se repite' }],
        ['termina', 'se repite', 'termina', 'se repite'], 'Descompón el de abajo: 25 y 6. ¿Aparece algo distinto de 2 y 5?', '25 = 5 · 5 termina; 6 = 2 · 3 se repite.')],
    ['Por qué se repite',
      mira(restos, 'Dividamos **1 entre 13** a mano y miremos solo los **restos**: viven en un reloj de 13 casillas.', { n: 1, d: 13, k: 0, t: '', r: '' }, [
        ['El primer resto es 1. Le ponemos un cero: 10 entre 13 da 0 y sobra 10.', { k: 1, t: 'cada paso: resto · 10', r: '10 ÷ 13 = 0, resto 10' }],
        ['100 entre 13 da 7 y sobra 9. Luego 90 entre 13 da 6 y sobra 12.', { k: 3, r: 'restos: 1, 10, 9, 12' }],
        ['Los restos solo pueden ser 0, 1, 2, … 12: hay pocas casillas en el reloj.', { k: 4, r: 'solo 13 restos posibles' }],
        ['Tarde o temprano un resto se repite, y desde ahí todo vuelve a empezar.', { k: 6, t: 'volvió el 1', r: '1/13: período 076923' }],
        ['Si algún resto da 0, la división termina. Si no, queda un período que se repite.', { r: 'resto 0: termina; si no, período' }],
      ], 'Los restos son menores que el divisor: alguno vuelve y desde ahí las cifras se repiten.', 216),
      caja('Divide **2 entre 3** mirando los restos.', [{ tex: '$\\text{primer resto después de 20} \\div 3$', r: '2' }, { tex: '$\\text{cifra que se repite}$', r: '6' }],
        ['2', '6', '3', '0'], '20 ÷ 3 da 6 y sobra 2: el mismo resto del comienzo.', 'El resto 2 vuelve enseguida: 2/3 = 0.666…')],
    ['De periódico a fracción',
      mira(cuentas, 'Todo decimal periódico es una fracción. Vamos a encontrarla para **x = 0.151515…**', { fil: [['100x =', '15.1515…'], ['x =', '0.1515…'], ['99x =', '15']], k: 0, tc: 0, t: '', r: '' }, [
        ['El período 15 tiene dos cifras: multiplicamos por 100 y el punto corre dos lugares.', { k: 1, t: 'correr el punto dos lugares', r: '100x: el punto corre 2' }],
        ['Debajo escribimos x. Las colas quedaron iguales, cifra por cifra.', { k: 2, r: 'las colas son iguales' }],
        ['Al restar, las colas infinitas se cancelan: 100x − x = 99x.', { tc: 1, k: 3, t: 'restar', r: '99x = 15' }],
        ['Despejamos: x = 15/99, y simplificando entre 3, x = 5/33.', { r: 'x = 15/99 = 5/33' }],
        ['Con un período de una cifra basta 10x: si x = 0.777…, 9x = 7 y x = 7/9.', { r: 'período de 1 cifra: 10x' }],
      ], 'Período de n cifras: multiplica por 1 seguido de n ceros, resta x y las colas se cancelan.', 204),
      caja('Halla la fracción de $0.\\overline{4} = 0.444\\ldots$', [{ tex: '$10x - x$', r: '9x' }, { tex: '$x$', r: '4/9' }],
        ['9x', '4/9', '10x', '4/10'], 'El período tiene una cifra: multiplica por 10 y resta.', '10x − x = 9x = 4, así que x = 4/9.')],
    ['Período que no empieza enseguida',
      mira(cuentas, 'En **x = 0.1666…** el 1 no se repite. Primero hay que dejar detrás del punto **solo** el período.', { fil: [['100x =', '16.666…'], ['10x =', '1.666…'], ['90x =', '15']], k: 0, tc: 0, t: '', r: '' }, [
        ['Con 10x el punto salta el 1: 10x = 1.666…, y detrás solo quedan seises.', { k: 2, t: 'dejar solo el período', r: '10x: solo seises detrás' }],
        ['Con 100x, una vuelta más del período: 100x = 16.666…', { r: '100x: una vuelta más' }],
        ['Las dos colas son seises: al restar se cancelan. 100x − 10x = 90x.', { tc: 1, k: 3, t: 'restar', r: '90x = 15' }],
        ['Entonces x = 15/90, que simplificado es 1/6.', { r: 'x = 15/90 = 1/6' }],
        ['Comprueba siempre dividiendo: 1 ÷ 6 = 0.1666… Sí coincide.', { t: 'comprobar', r: 'sí: 1/6 coincide' }],
      ], 'Período mixto: se restan dos versiones con la misma cola, por ejemplo 100x − 10x.', 204),
      caja('Ahora $0.8\\overline{3} = 0.8333\\ldots$: completa.', [{ tex: '$100x - 10x$', r: '90x' }, { tex: '$83.33\\ldots - 8.33\\ldots$', r: '75' }],
        ['90x', '75', '99x', '83'], 'Resta las dos líneas: las colas de treses se cancelan.', '90x = 75, así que x = 75/90 = 5/6.')],
    ['Errores comunes',
      mira(cuentas, 'Los tropiezos más comunes al pasar de decimal a fracción.', { fil: [['¿periódico =', '15/100?'], ['10x − x =', '9x'], ['¿mixto =', '16/99?']], k: 0, tc: 0, t: '', r: '' }, [
        ['Escribir 0.1515… como 15/100: eso es 0.15, que termina.', { k: 1, t: 'termina ≠ se repite', r: '15/100 = 0.15' }],
        ['Olvidar que 10x − x no es 10x: quedan 9x.', { k: 2, r: '10x − x = 9x' }],
        ['Tratar un período mixto como puro: 16/99 = 0.1616…, no 0.1666…', { k: 3, t: 'mixto no es puro', r: '16/99 repite el 16' }],
        ['Decidir si termina sin simplificar primero la fracción.', { t: 'simplifica antes', r: '21/28 = 3/4' }],
        ['Y poner 0 abajo: ninguna fracción tiene denominador 0.', { t: 'abajo nunca 0', r: 'b ≠ 0' }],
      ], 'Un periódico no es una fracción sobre 100; con período mixto se resta 10x.', 204),
      caja('Corrige los errores.', [{ tex: '$0.\\overline{3} \\text{ como fracción}$', r: '1/3' }, { tex: '$100x - x$', r: '99x' }],
        ['1/3', '99x', '3/10', '100x'], '0.333… sigue sin fin: no puede ser 3/10, que termina.', '0.333… = 3/9 = 1/3; y 100x − x = 99x.')],
    ['Ahora sí, un problema',
      caja('Una receta pide $\\tfrac{5}{12}$ de taza de azúcar y la báscula marca decimales. ¿Termina el decimal y cuánto es, a la centésima?', [{ tex: '$\\tfrac{5}{12}$', r: 'se repite' }, { tex: '$\\text{a la centésima}$', r: '0.42' }],
        ['se repite', '0.42', 'termina', '0.41'], '12 = 2 · 2 · 3. Para la centésima, divide y mira la tercera cifra.', '12 tiene un 3: se repite. 5 ÷ 12 = 0.4166…, a la centésima 0.42.')],
  ], 'ℚ arregla la división: cocientes de enteros, densos en la recta, con decimales que terminan o se repiten.');

  // ================================================================================== 3 · irracionales y reales
  xpLec('alg-11c', [
    ['Desde cero: la diagonal de una baldosa',
      mira(baldosas, 'Ana mira el piso de su cocina: baldosas cuadradas de **1 × 1**. Se pregunta cuánto mide la **diagonal** de una.', { dg: 0, gi: 0, ar: '', la: '', t: '', r: '' }, [
        ['Cuatro baldosas forman un cuadrado de 2 × 2: su área es 4.', { t: 'cuatro baldosas', ar: 'área 4' }],
        ['La diagonal de una baldosa va de una esquina a la otra.', { dg: 1, t: 'la diagonal de una' }],
        ['Uniendo los puntos medios sale un cuadrado inclinado cuyo lado es esa diagonal.', { gi: 1, t: 'el cuadrado inclinado' }],
        ['El inclinado cubre media baldosa de cada una de las cuatro: su área es 2.', { ar: 'área 2', r: '4 mitades = 2' }],
        ['Un cuadrado de área 2 tiene un lado que al cuadrado da 2. Ese número se llama √2.', { la: 'lado √2', r: 'diagonal = √2' }],
      ], 'La diagonal de un cuadrado de lado 1 mide √2: el lado del cuadrado de área 2.'),
      caja('El cuadrado inclinado de la cocina de Ana:', [{ tex: '$\\text{área}$', r: '2' }, { tex: '$\\text{lado}$', r: '√2' }],
        ['2', '√2', '4', '1'], 'Cuenta las mitades de baldosa que cubre. El lado al cuadrado da el área.', 'Área 2 y lado √2.')],
    ['√2 no es una fracción',
      mira(acota, '¿Será √2 una fracción, como las de la lección pasada? Busquemos un número que al cuadrado dé **2**.', { lo: 1, a: 1, b: 2, n: 2, m: 0, t: '', r: '' }, [
        ['1² = 1 se queda corto y 2² = 4 se pasa: √2 está entre 1 y 2.', { t: 'entre 1 y 2', r: '1 < √2 < 2' }],
        ['Probamos décimas: 1.4² = 1.96 no llega y 1.5² = 2.25 se pasa.', { a: 1.4, b: 1.5, r: '1.4 < √2 < 1.5' }],
        ['Con más cifras, 1.41… y 1.414…: nunca llega a dar 2 exacto.', { m: 1, r: '√2 = 1.41…' }],
        ['Se puede demostrar que ninguna fracción al cuadrado da 2: √2 no es racional.', { t: 'no es fracción', r: 'su decimal no termina ni se repite' }],
        ['A los números así se les llama irracionales. Su conjunto se escribe 𝕀.', { t: 'los irracionales', r: '√2 está en 𝕀' }],
      ], 'Irracional: un número que no es fracción; su decimal sigue sin fin y sin período.', 200),
      caja('¿Racional o irracional?', [{ tex: '$\\sqrt{25}$', r: 'racional' }, { tex: '$\\sqrt{5}$', r: 'irracional' }],
        ['racional', 'irracional', 'racional', 'irracional'], 'Si la raíz es exacta, es un entero. Si no, ninguna fracción al cuadrado la da.', '√25 = 5 es racional; √5 no es exacta: irracional.')],
    ['Acorralar una raíz',
      mira(acota, 'Aunque √5 no sea fracción, sí podemos **encerrarlo** entre dos décimas, como un perro entre dos rejas.', { lo: 2, a: 2, b: 3, n: 5, m: 0, t: '', r: '' }, [
        ['2² = 4 y 3² = 9: el 5 queda entre 4 y 9, y √5 entre 2 y 3.', { t: 'entre dos enteros', r: '2 < √5 < 3' }],
        ['Subimos por décimas: 2.1² = 4.41 y 2.2² = 4.84, todavía cortos.', { a: 2.1, b: 2.2, r: '2.2² = 4.84 < 5' }],
        ['2.3² = 5.29 ya se pasa. Así que √5 está entre 2.2 y 2.3.', { a: 2.2, b: 2.3, r: '2.2 < √5 < 2.3' }],
        ['La raíz queda dentro de la reja: √5 ≈ 2.24.', { m: 1, r: '√5 ≈ 2.24' }],
        ['Siempre igual: eleva al cuadrado y mira cuándo te pasas.', { t: 'el truco', r: 'el cuadrado decide' }],
      ], 'Para acotar √n, eleva al cuadrado candidatos: el que se queda corto y el que se pasa.', 200),
      xpHaz('dibujo', 'Encierra $\\sqrt{3}$ entre **dos décimas seguidas**.', { dib: acota, v: { lo: 1, a: 1, b: 2, n: 3, m: 0, t: '', r: '' }, alto: 280,
        manijas: [sl('a', 1, 2, 'la que se queda corta', 0.1), sl('b', 1, 2, 'la que se pasa', 0.1)], metas: { a: 1.7, b: 1.8 }, pista: 'Mira los cuadrados que salen abajo.' }, '1.7² = 2.89 < 3 < 3.24 = 1.8².')],
    ['La regla del carpintero',
      mira(taller, 'Mateo es carpintero. Para reforzar un marco **cuadrado** le pone una tabla en **diagonal**. ¿De qué largo la corta?', { L: 30, c: 0, mx: 50, m: 0, t: '', r: '' }, [
        ['El marco mide 30 cm por lado. La diagonal es más larga que el lado.', { t: 'marco de 30 cm', r: 'diagonal > 30' }],
        ['En un cuadrado de lado 1, la diagonal mide √2. Si el lado se multiplica, la diagonal también.', { r: 'diagonal = lado · √2' }],
        ['Mateo usa √2 ≈ 1.41: 30 · 1.41 = 42.3.', { c: 42.3, m: 1, r: '30 · 1.41 ≈ 42.3 cm' }],
        ['La cinta no puede marcar un número sin fin: se redondea a lo que se puede cortar.', { t: 'en la práctica', r: 'unos 42.4 cm' }],
        ['El número exacto es 30√2, irracional; la cinta da una buena aproximación.', { c: 42.4, r: '30√2 ≈ 42.4 cm' }],
        ['Si corta la tabla con 1.4 en vez de 1.41, le queda corta y el marco baila.', { c: 42, t: 'con 1.4 se queda corta', r: '30 · 1.4 = 42 cm' }],
      ], 'La diagonal de un cuadrado es el lado por √2 ≈ 1.41.', 200),
      caja('Un marco cuadrado de **10 cm** de lado. Usa $\\sqrt{2} \\approx 1.41$.', [{ tex: '$\\text{diagonal exacta}$', r: '10√2' }, { tex: '$\\text{aproximada}$', r: '14.1' }],
        ['10√2', '14.1', '20', '10.2'], 'La diagonal es el lado por √2.', '10 · 1.41 = 14.1 cm.')],
    ['π, la vuelta de la rueda',
      mira(rueda, 'Otro irracional famoso aparece al rodar. Esta rueda mide **1** de diámetro y tiene una marca abajo.', { d: 1, k: 0, m: 0, ml: '', t: '', r: '' }, [
        ['La rueda empieza a rodar sin resbalar.', { k: 0.3, t: 'rueda sin resbalar' }],
        ['Al terminar una vuelta, la marca toca el piso otra vez.', { k: 1, t: 'una vuelta completa' }],
        ['Avanzó un poco más de 3 diámetros: 3.14…', { m: 1, ml: 'π = 3.14…', r: 'una vuelta = π · diámetro' }],
        ['Ese número es π. Su decimal no termina ni se repite: π es irracional.', { t: 'π es irracional', r: 'π = 3.14…' }],
        ['22/7 o 3.14 son aproximaciones útiles, pero ninguna es π exacto.', { t: 'aproximaciones', r: '22/7 ≈ 3.14, no π' }],
        ['Desde hace miles de años se sabía que era «tres y un poco»; hoy se conocen billones de cifras.', { t: 'una historia larga', r: 'π sigue sin repetirse' }],
      ], 'Una vuelta mide π veces el diámetro; π = 3.14159… es irracional.', 186),
      caja('Una rueda de **diámetro 3** da una vuelta.', [{ tex: '$\\text{distancia exacta}$', r: '3π' }, { tex: '$\\text{a la décima}$', r: '9.4' }],
        ['3π', '9.4', '9', '6π'], 'Una vuelta mide π veces el diámetro.', '3π ≈ 3 · 3.14 = 9.42, a la décima 9.4.')],
    ['Los reales: la recta llena',
      mira(familia, 'Con racionales e irracionales la recta queda **sin huecos**. Juntos forman los números reales, **ℝ**.', { n: 3, hi: '', t: '', r: '' }, [
        ['Los racionales son densos, pero dejan huecos: √2 no está entre ellos.', { t: 'ℚ deja huecos', r: '√2 no está en ℚ' }],
        ['Los irracionales llenan esos huecos. Van en su propia caja, 𝕀, al lado de ℚ.', { n: 4, hi: 'I', t: 'llegan los irracionales', r: '√2, π, …' }],
        ['ℝ es todo junto: ℝ = ℚ ∪ 𝕀. Cada punto de la recta es un real.', { hi: 'R', t: 'los reales', r: 'ℝ = ℚ ∪ 𝕀' }],
        ['Un número no puede ser racional e irracional a la vez: las dos cajas no se tocan.', { hi: '', r: 'ℚ ∩ 𝕀 = ∅' }],
        ['Cada número vive en la caja más pequeña que lo contiene: 3 es natural, aunque también sea real.', { hi: 'N', r: '3: su casa es ℕ' }],
      ], 'ℝ = ℚ ∪ 𝕀. Cada número tiene una casa más pequeña: ℕ, ℤ, ℚ o 𝕀.', 214),
      caja('La casa más pequeña de cada número.', [{ tex: '$-\\tfrac{8}{2}$', r: 'ℤ' }, { tex: '$\\sqrt{2} + 1$', r: '𝕀' }],
        ['ℤ', '𝕀', 'ℚ', 'ℕ'], 'Simplifica primero: −8/2 es un entero. Sumar 1 a un irracional no lo vuelve fracción.', '−8/2 = −4 va en ℤ; √2 + 1 sigue siendo irracional.')],
    ['Errores comunes',
      mira(familia, 'Los errores típicos al clasificar números.', { n: 4, hi: '', t: '', r: '' }, [
        ['Ver una raíz y decir «irracional»: √9 = 3 es natural.', { hi: 'N', t: 'raíz exacta', r: '√9 = 3' }],
        ['Ver un decimal largo y decir «irracional»: 0.252525… tiene período, es racional.', { hi: 'Q', t: 'con período', r: '25 repetido = 25/99' }],
        ['Creer que 3.14 es π: es solo una aproximación racional.', { hi: 'Q', t: '3.14 no es π', r: '3.14 = 314/100' }],
        ['Operar dos irracionales y suponer que da irracional: √3 · √3 = 3.', { hi: 'N', t: 'cuidado', r: '√3 · √3 = 3' }],
        ['Y decir «real» cuando se pide la casa más pequeña: todos son reales.', { hi: 'R', r: 'la casa más pequeña' }],
      ], 'Simplifica antes de clasificar: raíces exactas, períodos y productos pueden cambiar la casa.', 214),
      caja('Clasifica bien.', [{ tex: '$\\sqrt{16}$', r: 'ℕ' }, { tex: '$0.\\overline{25}$', r: 'ℚ' }],
        ['ℕ', 'ℚ', '𝕀', 'ℝ'], 'Calcula la raíz. Un decimal con período es una fracción.', '√16 = 4 es natural; 0.2525… = 25/99 es racional.')],
    ['Ahora sí, un problema',
      caja('Un parque cuadrado tiene **50 m** de lado y un sendero en diagonal. Usa $\\sqrt{2} \\approx 1.41$.', [{ tex: '$\\text{largo exacto}$', r: '50√2' }, { tex: '$\\text{aproximado (m)}$', r: '70.5' }],
        ['50√2', '70.5', '100', '25√2', '75'], 'La diagonal es el lado por √2.', '50 · 1.41 = 70.5 m: el sendero exacto mide 50√2, un irracional.')],
  ], 'Con los irracionales la recta queda llena: ℝ = ℚ ∪ 𝕀.');

  // ================================================================================== 4 · axiomas de campo
  xpLec('alg-12b', [
    ['Desde cero: atajos de cálculo mental',
      mira(tablero, 'Lucía atiende la caja de una tienda y suma de cabeza más rápido que la calculadora. ¿Su secreto? **Reordena**.', { L: ['36 + 18 + 64', '= 36 + 64 + 18', '= 100 + 18', '= 118'], k: 0, t: '', r: '' }, [
        ['Le dictan 36 + 18 + 64.', { k: 1, t: 'la cuenta', r: '36 + 18 + 64' }],
        ['Ella mueve el 64 junto al 36, porque juntos hacen 100.', { k: 2, t: 'cambia el orden', r: '36 + 64 = 100' }],
        ['Primero los suma: 100. Después le agrega 18.', { k: 3, r: '100 + 18' }],
        ['Total: 118, y casi sin esfuerzo.', { k: 4, t: 'listo', r: '118' }],
        ['Puede hacerlo porque la suma tiene reglas: cambiar el orden y los grupos no cambia el total.', { t: 'las reglas del campo', r: 'conmutativa y asociativa' }],
        ['Hoy verás cinco reglas así. Con ellas, muchas cuentas largas se vuelven cortas y seguras.', { t: 'cinco reglas', r: 'atajos con permiso' }],
      ], 'Las propiedades de la suma y el producto son los atajos del cálculo mental.', 200),
      caja('Busca la pareja que hace un número redondo.', [{ tex: '$47 + 29 + 53$', r: '47 + 53' }, { tex: '$5 \\cdot 13 \\cdot 2$', r: '5 · 2' }],
        ['47 + 53', '5 · 2', '47 + 29', '13 · 2'], 'Busca dos números que juntos den 10, 100 o 1 000.', '47 + 53 = 100 y 5 · 2 = 10.')],
    ['El orden y los grupos',
      mira(tablero, 'Dos reglas dan esa libertad: la **conmutativa** (el orden) y la **asociativa** (los grupos).', { L: ['8 + 5 = 5 + 8', '4 · 9 = 9 · 4', '(6 + 3) + 7 = 6 + (3 + 7)', '10 − 4 ≠ 4 − 10'], k: 0, t: '', r: '' }, [
        ['Conmutativa: el orden no cambia una suma. 8 + 5 y 5 + 8 dan 13.', { k: 1, t: 'conmutativa', r: 'a + b = b + a' }],
        ['Tampoco un producto: 4 · 9 = 9 · 4 = 36.', { k: 2, r: 'a · b = b · a' }],
        ['Asociativa: los paréntesis pueden moverse. Las dos formas dan 16.', { k: 3, t: 'asociativa', r: '(a + b) + c = a + (b + c)' }],
        ['La resta no es conmutativa: 10 − 4 = 6 pero 4 − 10 = −6.', { k: 4, t: 'cuidado con la resta', r: '10 − 4 ≠ 4 − 10' }],
        ['Con la división pasa igual: 8 ÷ 2 = 4, pero 2 ÷ 8 = 1/4.', { t: 'y con la división', r: '8 ÷ 2 ≠ 2 ÷ 8' }],
        ['Con las dos reglas juntas, una suma larga se ordena como más convenga.', { t: 'juntas', r: '17 + 9 + 3 = 17 + 3 + 9 = 29' }],
        ['Con el producto pasa igual: primero 2 · 5, que da 10, y luego por 9.', { t: 'en el producto', r: '2 · 9 · 5 = 90' }],
      ], 'Suma y producto: el orden y los grupos no importan. Resta y división: sí importan.', 200),
      caja('¿Dan lo mismo?', [{ tex: '$13 \\cdot 6 \\text{ y } 6 \\cdot 13$', r: 'sí' }, { tex: '$(20 - 5) - 3 \\text{ y } 20 - (5 - 3)$', r: 'no' }],
        ['sí', 'no', 'sí', 'no'], 'Calcula los dos lados. Desconfía de la resta.', '78 = 78; pero 12 ≠ 18.')],
    ['Repartir: la distributiva',
      mira(rect, 'Para multiplicar **5 · 38** de cabeza, piensa en un rectángulo de 5 por 38 y córtalo.', { a: 5, b: 38, c: 0, t: '', r: '' }, [
        ['El área del rectángulo es 5 · 38. Calcularla de una vez cuesta.', { t: 'un rectángulo de 5 × 38', r: '5 · 38 = ?' }],
        ['Lo cortamos en 30 y 8: dos pedazos fáciles.', { c: 30, t: 'cortar en 30 y 8', r: '38 = 30 + 8' }],
        ['El de la izquierda es 5 · 30 = 150 y el otro 5 · 8 = 40.', { r: '150 + 40' }],
        ['Juntos: 190. Es la propiedad distributiva: a · (b + c) = a · b + a · c.', { t: 'distributiva', r: '5 · 38 = 190' }],
        ['Funciona con cualquier corte, pero conviene uno que deje cuentas fáciles.', { c: 19, t: 'otro corte', r: '5 · 19 + 5 · 19 = 190' }],
        ['También sirve al revés: 6 · 17 + 6 · 3 = 6 · 20 = 120. Se saca el factor común.', { t: 'al revés: factor común', r: '6·17 + 6·3 = 6·20' }],
      ], 'Distributiva: multiplicar el total es multiplicar cada parte y sumar.', 196),
      xpHaz('dibujo', 'Corta el rectángulo de **4 por 23** para calcular $4 \\cdot 23$ con una decena y lo que sobra.', { dib: rect, v: { a: 4, b: 23, c: 0, t: '', r: '' }, alto: 250,
        manijas: [sl('c', 0, 23, 'dónde cortar')], metas: { c: 20 }, cumple: v => v.c === 20 || v.c === 3, pista: 'Deja una decena exacta de un lado.' }, '4 · 20 + 4 · 3 = 80 + 12 = 92.')],
    ['Casi un número redondo',
      mira(rect, 'Con **7 · 19** conviene otra idea: 19 es casi 20. Se multiplica por 20 y se quita lo que sobra.', { a: 7, b: 20, c: 20, t: '', r: '' }, [
        ['7 · 20 = 140 es facilísimo.', { t: '7 · 20', r: '140' }],
        ['Pero 20 es 19 + 1: tenemos una columna de 7 de más.', { c: 19, t: 'una columna de más', r: '20 = 19 + 1' }],
        ['Se quita esa columna: 140 − 7 = 133.', { r: '7 · 19 = 140 − 7 = 133' }],
        ['Es la distributiva con resta: 7 · (20 − 1) = 7 · 20 − 7 · 1.', { t: 'distributiva con resta', r: 'a(b − c) = ab − ac' }],
        ['Sirve con 29, 49, 99…: cualquier número cerca de uno redondo.', { t: 'sirve con 99', r: '3 · 99 = 300 − 3 = 297' }],
        ['Y hacia arriba: 7 · 21 es 7 · 20 más una columna de 7, o sea 147.', { c: 20, t: 'hacia arriba también', r: '7 · 21 = 140 + 7 = 147' }],
      ], 'Casi redondo: multiplica por el redondo y quita lo que sobra.', 196),
      caja('Calcula como «casi redondo».', [{ tex: '$4 \\cdot 49$', r: '196' }, { tex: '$9 \\cdot 29$', r: '261' }],
        ['196', '261', '200', '270'], 'Piensa en 50 y en 30, y quita una columna.', '4 · 50 − 4 = 196 y 9 · 30 − 9 = 261.')],
    ['Neutros e inversos',
      mira(foto, 'En el celular, una foto se amplía con dos dedos. El **zoom** es una multiplicación.', { z: 1, zl: '× 1', t: '', r: '' }, [
        ['Con zoom × 1 la foto queda igual: el 1 es el neutro del producto.', { t: 'el neutro del producto', r: 'a · 1 = a' }],
        ['La amplías × 2: se ve el doble de grande.', { z: 2, zl: '× 2', t: 'ampliar', r: '1 · 2 = 2' }],
        ['Para volver, se multiplica por 1/2: 2 · 1/2 = 1. Ese 1/2 es el inverso de 2.', { z: 1, zl: '× 1/2', t: 'deshacer', r: '2 · 1/2 = 1' }],
        ['Con la suma pasa igual: sumar 0 no cambia nada, y 7 + (−7) = 0 deshace el 7.', { t: 'en la suma', r: 'a + 0 = a y a + (−a) = 0' }],
        ['El 0 es el único que no tiene inverso del producto: 0 · algo da siempre 0.', { z: 0.3, zl: '× 0', t: 'el 0 no se deshace', r: '0 no tiene inverso ·' }],
        ['Por eso dividir entre 2 es lo mismo que multiplicar por su inverso, un medio.', { z: 1, zl: '× 1/2', t: 'dividir = multiplicar por el inverso', r: 'a ÷ b = a · 1/b' }],
      ], 'Neutros: 0 para sumar y 1 para multiplicar. Inversos: el opuesto −a y el recíproco 1/a.', 200),
      caja('Completa neutros e inversos.', [{ tex: '$\\text{inverso de } 5 \\text{ para el producto}$', r: '1/5' }, { tex: '$\\text{opuesto de } -3$', r: '3' }],
        ['1/5', '3', '−5', '−1/3'], 'El inverso del producto da 1; el opuesto da 0 al sumar.', '5 · 1/5 = 1 y −3 + 3 = 0.')],
    ['Errores comunes',
      mira(tablero, 'Los errores que más se cuelan al usar las propiedades.', { L: ['12 ÷ 3 ÷ 2 ≠ 12 ÷ (3 ÷ 2)', '3 · (4 + 5) ≠ 3 · 4 + 5', '0 no tiene recíproco', 'opuesto ≠ recíproco'], k: 0, t: '', r: '' }, [
        ['Mover paréntesis en una división: 12 ÷ 3 ÷ 2 = 2, pero 12 ÷ (3 ÷ 2) = 8.', { k: 1, t: 'la división no se agrupa', r: '2 ≠ 8' }],
        ['Repartir solo a una parte: 3 · (4 + 5) es 27, no 3 · 4 + 5 = 17.', { k: 2, t: 'reparte a todas', r: '27 ≠ 17' }],
        ['Buscarle recíproco al 0: no existe.', { k: 3, r: '0 · algo = 0' }],
        ['Confundir el opuesto con el recíproco: de 4, el opuesto es −4 y el recíproco 1/4.', { k: 4, t: 'opuesto y recíproco', r: '−4 y 1/4' }],
        ['Antes de usar un atajo, comprueba que la operación lo permite.', { t: 'comprueba', r: 'solo + y · conmutan' }],
        ['Truco: una resta se vuelve suma con el opuesto, y entonces sí se puede reordenar.', { t: 'restar = sumar el opuesto', r: '30 − 7 + 7 = 30 + (−7) + 7' }],
      ], 'La distributiva reparte a todas las partes; resta y división no se reordenan.', 200),
      caja('Corrige.', [{ tex: '$2 \\cdot (6 + 1)$', r: '14' }, { tex: '$\\text{recíproco de } 4$', r: '1/4' }],
        ['14', '1/4', '13', '−4'], 'El 2 multiplica al 6 y también al 1.', '2 · 6 + 2 · 1 = 14; 4 · 1/4 = 1.')],
    ['Ahora sí, un problema',
      caja('Lucía vende **25** cuadernos a **4 000** y **25** lapiceros a **2 000**. Con la distributiva:', [{ tex: '$25 \\cdot (4\\,000 + 2\\,000)$', r: '25 · 6 000' }, { tex: '$\\text{total}$', r: '150 000' }],
        ['25 · 6 000', '150 000', '100 000', '25 · 4 000'], 'Junta lo que cuesta un cuaderno y un lapicero, y multiplica una sola vez.', '25 · 6 000 = 150 000, lo mismo que 100 000 + 50 000.')],
  ], 'Las reglas del campo (orden, grupos, distributiva, neutros e inversos) son atajos seguros.');

  // ================================================================================== 5 · consecuencias de los axiomas
  xpLec('alg-12c', [
    ['Desde cero: dividir es multiplicar al revés',
      mira(carretilla, 'En la obra hay **15 bultos** de arena y la carretilla lleva una carga igual en cada viaje.', { T: 15, p: 0, t: '', r: '' }, [
        ['Con 5 bultos por viaje: 15 ÷ 5 = 3 viajes, porque 3 · 5 = 15.', { p: 5, t: 'carga de 5', r: '15 ÷ 5 = 3' }],
        ['Dividir pregunta: ¿qué número por 5 da 15? La división se comprueba multiplicando.', { r: 'comprobación: 3 · 5 = 15' }],
        ['Con 3 por viaje: 15 ÷ 3 = 5, porque 5 · 3 = 15.', { p: 3, t: 'carga de 3', r: '15 ÷ 3 = 5' }],
        ['Con 4 por viaje no sale justo: 15 ÷ 4 no da un número entero de viajes.', { p: 4, t: 'carga de 4', r: '15 ÷ 4 = 3.75' }],
        ['Y con 0 por viaje la carretilla va y vuelve vacía: nunca termina.', { p: 0, t: 'carga de 0', r: '15 ÷ 0 = ?' }],
        ['Ningún número de viajes multiplicado por 0 da 15: 15 ÷ 0 no existe.', { t: 'no hay respuesta', r: 'nada por 0 da 15' }],
      ], 'a ÷ b es el número que multiplicado por b da a. Por eso entre 0 no se divide.', 196),
      xpHaz('dibujo', 'Ahora hay **18** bultos. Elige la carga para hacer exactamente **3** viajes.', { dib: carretilla, v: { T: 18, p: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('p', 0, 8, 'bultos por viaje')], metas: { p: 6 }, pista: '¿Qué número multiplicado por 3 da 18?' }, '18 ÷ 3 = 6 porque 6 · 3 = 18.')],
    ['Por qué no se divide entre cero',
      mira(tablero, 'Usemos la regla «dividir es multiplicar al revés» para ver **qué falla** con el cero.', { L: ['0 ÷ 6 = 0 porque 0 · 6 = 0', '6 ÷ 0 = ?  · 0 = 6', '0 ÷ 0 = ?  · 0 = 0', 'entre 0: sin resultado'], k: 0, t: '', r: '' }, [
        ['0 ÷ 6 sí existe: es 0, porque 0 · 6 = 0.', { k: 1, t: 'cero arriba: bien', r: '0 ÷ 6 = 0' }],
        ['6 ÷ 0 pediría un número que por 0 dé 6. Todo número por 0 da 0: no hay ninguno.', { k: 2, t: 'cero abajo', r: '6 ÷ 0 no existe' }],
        ['0 ÷ 0 tiene el problema contrario: cualquier número por 0 da 0.', { k: 3, r: '¿1? ¿5? ¿−8? todos sirven' }],
        ['Una división debe tener un solo resultado: por eso 0 ÷ 0 tampoco se define.', { t: 'un solo resultado', r: '0 ÷ 0 no se define' }],
        ['Resumen: el 0 puede ir arriba, nunca abajo.', { k: 4, t: 'la regla', r: 'abajo nunca 0' }],
        ['Una calculadora lo dice a su manera: muestra un error al dividir entre cero.', { t: 'en la calculadora', r: 'Error' }],
      ], 'Cero arriba da 0; cero abajo no tiene resultado (ni 6 ÷ 0 ni 0 ÷ 0).', 200),
      caja('¿Tiene resultado?', [{ tex: '$0 \\div 11$', r: '0' }, { tex: '$11 \\div 0$', r: 'no existe' }],
        ['0', 'no existe', '11', '1'], 'Busca el número que multiplicado por el de abajo da el de arriba.', '0 · 11 = 0; nada por 0 da 11.')],
    ['Por cero da cero',
      mira(tablero, 'Que todo número por 0 dé 0 no es un capricho: **sale** de las reglas del campo. Mira la prueba.', { L: ['a · 0 = a · (0 + 0)', '      = a · 0 + a · 0', 'quito a · 0 a cada lado', 'a · 0 = 0'], k: 0, t: '', r: '' }, [
        ['Como 0 + 0 = 0, podemos cambiar el 0 por 0 + 0.', { k: 1, t: 'neutro de la suma', r: '0 = 0 + 0' }],
        ['Repartimos la a: a · 0 + a · 0. Es la distributiva.', { k: 2, t: 'distributiva', r: 'a(b + c) = ab + ac' }],
        ['Quedó: a · 0 es igual a a · 0 + a · 0. Quitamos a · 0 de los dos lados.', { k: 3, t: 'cancelar', r: 'lo mismo de cada lado' }],
        ['Lo que queda es a · 0 = 0. ¡Demostrado con las reglas!', { k: 4, t: 'demostrado', r: 'a · 0 = 0' }],
        ['Las demás cosas que sabes de signos también salen de las reglas, como veremos.', { t: 'consecuencias', r: 'todo sale de los axiomas' }],
        ['Fíjate: no usamos ningún «porque sí», solo reglas que ya habíamos aceptado.', { t: 'sin trampas', r: 'solo axiomas' }],
      ], 'a · 0 = 0 sale del neutro de la suma, la distributiva y la cancelación.', 200),
      caja('¿Qué regla se usa?', [{ tex: '$0 = 0 + 0$', r: 'neutro de +' }, { tex: '$a(0 + 0) = a \\cdot 0 + a \\cdot 0$', r: 'distributiva' }],
        ['neutro de +', 'distributiva', 'conmutativa', 'neutro de ×'], 'Sumar 0 no cambia nada; repartir un factor es la distributiva.', 'Neutro de la suma y distributiva.')],
    ['Menos por menos',
      mira(recta, 'Multiplicar por **−1** es como un espejo en el cero: manda cada número al otro lado.', { lo: -6, hi: 6, a: 4, pa: 0, b: -4, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['El 4 está a la derecha del cero.', { pa: 1, t: 'el 4', r: '4' }],
        ['(−1) · 4 = −4: el espejo lo manda a la izquierda.', { pb: 1, s: 1, t: 'por −1: al otro lado', r: '(−1) · 4 = −4' }],
        ['Si al −4 lo multiplicamos otra vez por −1, vuelve a su lugar: (−1)(−4) = 4.', { a: -4, b: 4, t: 'otra vez por −1', r: '(−1) · (−4) = 4' }],
        ['La prueba con las reglas: (−1)·[1 + (−1)] = (−1)·0 = 0.', { s: 0, t: 'la prueba', r: '(−1)·[1 + (−1)] = 0' }],
        ['Repartiendo: −1 + (−1)(−1) = 0. Y lo que sumado a −1 da 0 es el 1.', { r: '(−1)(−1) = 1' }],
        ['Por eso menos por menos da más: lo exige la distributiva.', { a: 3, b: -3, s: 1, t: 'regla de signos', r: '(−a)(−b) = ab' }],
        ['Y −a quiere decir (−1) · a, así que la regla vale con cualquier pareja de números.', { a: -3, b: 3, t: '−a es (−1) · a', r: '(−a)(−b) = (−1)(−1)ab = ab' }],
      ], 'Por −1 cada número pasa al otro lado del 0; dos veces, vuelve. Así (−1)(−1) = 1.', 168),
      caja('Con el espejo:', [{ tex: '$(-1) \\cdot 6$', r: '−6' }, { tex: '$(-1)(-1)(-5)$', r: '−5' }],
        ['−6', '−5', '6', '5'], 'Cada factor −1 manda el número al otro lado del cero.', '(−1) · 6 = −6; dos espejos devuelven el −5 a donde estaba.')],
    ['Cancelar con cuidado',
      mira(balanza, 'En una balanza derecha, si quitas **lo mismo** de los dos platos, sigue derecha. Eso es cancelar.', { L: 0, R: 0, la: 'x + 3', lr: '9', t: '', r: '' }, [
        ['La balanza está derecha: x + 3 = 9.', { t: 'una igualdad', r: 'x + 3 = 9' }],
        ['Quitamos 3 de cada plato: x = 6. Sigue derecha.', { la: 'x', lr: '6', t: 'quitar 3 de cada lado', r: 'x = 6' }],
        ['Un sumando se puede cancelar siempre.', { t: 'sumandos: siempre', r: 'a + c = b + c ⇒ a = b' }],
        ['Un factor, solo si no es 0: 0 · 2 = 0 · 7, pero 2 no es 7.', { la: '0 · 2', lr: '0 · 7', t: 'factor 0: no', r: '0 · 2 = 0 · 7 y 2 ≠ 7' }],
        ['Cancelar un factor es dividir entre él, y entre 0 no se divide.', { t: 'cancelar = dividir', r: 'ac = bc, c ≠ 0 ⇒ a = b' }],
        ['Antes de cancelar un factor, pregúntate siempre: ¿puede valer cero?', { la: 'x · c', lr: 'y · c', t: '¿c puede ser 0?', r: 'si no, se cancela' }],
      ], 'Un sumando se cancela siempre; un factor, solo si no es cero.', 200),
      caja('¿Se puede cancelar?', [{ tex: '$x + 8 = 11 + 8$', r: 'sí' }, { tex: '$x \\cdot 0 = 4 \\cdot 0$', r: 'no' }],
        ['sí', 'no', 'sí', 'no'], 'Los sumandos se cancelan siempre; los factores, solo si no son cero.', 'x = 11; pero x · 0 = 4 · 0 vale para cualquier x.')],
    ['Errores comunes',
      mira(tablero, 'Tres trampas con el cero y los signos.', { L: ['5 ÷ 0 = 0   ✗', '0 ÷ 0 = 1   ✗', '(−2)² = −4   ✗', 'x · 0 = 3 · 0 ⇒ x = 3   ✗'], k: 0, t: '', r: '' }, [
        ['Decir que 5 ÷ 0 es 0: entonces 0 · 0 daría 5, y no.', { k: 1, t: 'entre 0', r: '5 ÷ 0 no existe' }],
        ['Decir que 0 ÷ 0 = 1: cualquier número serviría, así que no se define.', { k: 2, r: '0 ÷ 0 no se define' }],
        ['Escribir (−2)² = −4: menos por menos da más, (−2)(−2) = 4.', { k: 3, t: 'signos', r: '(−2)² = 4' }],
        ['Cancelar un cero: x · 0 = 3 · 0 es cierto para cualquier x.', { k: 4, t: 'cancelar un 0', r: 'no dice nada de x' }],
        ['Si dudas, vuelve a la regla: dividir es multiplicar al revés.', { t: 'la brújula', r: 'a ÷ b = c ⇔ c · b = a' }],
        ['Otra trampa: −3² es −9, porque el cuadrado va solo sobre el 3; en cambio (−3)² es 9.', { t: 'paréntesis', r: '−3² = −9 y (−3)² = 9' }],
      ], 'El 0 nunca va abajo, (−a)² es positivo y no se cancela un factor 0.', 200),
      caja('Corrige.', [{ tex: '$(-3)^2$', r: '9' }, { tex: '$0 \\div 0$', r: 'no se define' }],
        ['9', 'no se define', '−9', '1'], 'Menos por menos da más. Con 0 ÷ 0 cualquier número serviría.', '(−3)(−3) = 9; 0 ÷ 0 no tiene un solo resultado.')],
    ['Ahora sí, un problema',
      caja('Una app calcula el precio por persona como $\\text{total} \\div (\\text{personas} - 2)$. Con **6** personas y **48 000** pesos:', [{ tex: '$\\text{precio por persona}$', r: '12 000' }, { tex: '$\\text{personas que dañan la app}$', r: '2' }],
        ['12 000', '2', '8 000', '0', '6'], 'Calcula lo de abajo primero. La app falla cuando lo de abajo da 0.', '48 000 ÷ 4 = 12 000; con 2 personas abajo queda 0 y no hay resultado.')],
  ], 'Restar, dividir y los signos salen de los axiomas: entre 0 no se divide y menos por menos da más.');

  // ================================================================================== 6 · orden y valor absoluto
  const VIA = { lo: 0, hi: 50, a: 10, b: 40, ca: 1, cb: 1, inf: 0, t: '', r: '' };
  xpLec('alg-12d', [
    ['Desde cero: comparar en la recta',
      mira(recta, 'En el colegio de Simón miden la temperatura de varias ciudades. ¿Cuál es **menor**? La recta lo decide.', { lo: -6, hi: 6, a: -5, pa: 0, b: 2, pb: 0, s: 0, neg: 0, t: '', r: '' }, [
        ['−5 queda a la izquierda de 2: se escribe −5 < 2.', { pa: 1, pb: 1, t: 'a la izquierda, menor', r: '−5 < 2' }],
        ['a < b quiere decir que b − a es positivo: 2 − (−5) = 7.', { s: 1, r: '2 − (−5) = 7 > 0' }],
        ['Entre negativos también manda la recta: −1 es mayor que −3.', { a: -3, b: -1, t: 'entre negativos', r: '−3 < −1' }],
        ['≤ quiere decir «menor o igual»: 4 ≤ 4 es cierto, pero 4 < 4 no.', { a: 4, b: 4, s: 0, pb: 0, t: 'menor o igual', r: '4 ≤ 4' }],
        ['Dados dos números distintos, siempre uno es menor que el otro.', { a: -2, b: 5, pb: 1, s: 1, t: 'tricotomía', r: 'a < b, a = b o a > b' }],
        ['Así se ordena cualquier lista de números: de izquierda a derecha en la recta.', { a: -4, b: 3, t: 'ordenar', r: '−4 < −1 < 0 < 3' }],
      ], 'a < b: a queda a la izquierda de b en la recta, es decir, b − a es positivo.', 168),
      caja('Pon el signo.', [{ tex: '$-8 \\;\\square\\; -3$', r: '<' }, { tex: '$0 \\;\\square\\; -1$', r: '>' }],
        ['<', '>', '=', '<'], 'Ubícalos en la recta: el de la izquierda es el menor.', '−8 < −3 y 0 > −1.')],
    ['Las reglas de la balanza',
      mira(balanza, 'Una desigualdad es como una **balanza inclinada**: baja el plato del número mayor.', { L: -2, R: 5, la: '−2', lr: '5', t: '', r: '' }, [
        ['−2 < 5: baja el plato del 5.', { t: '−2 < 5', r: 'baja el mayor' }],
        ['Sumamos 3 a cada lado: 1 < 8. La balanza sigue igual de inclinada.', { L: 1, R: 8, la: '1', lr: '8', t: 'sumar 3', r: '1 < 8' }],
        ['Multiplicamos por 2, un positivo: 2 < 16. Sigue igual.', { L: 2, R: 16, la: '2', lr: '16', t: 'por 2', r: '2 < 16' }],
        ['Ahora por −1: −2 y −16. ¡La balanza se voltea!', { L: -2, R: -16, la: '−2', lr: '−16', t: 'por −1', r: '−2 > −16' }],
        ['Por un negativo el orden se invierte: el que era menor pasa a ser mayor.', { t: 'se voltea', r: 'a < b y c < 0 ⇒ ac > bc' }],
        ['Con dividir pasa igual: entre un positivo se conserva y entre un negativo se voltea.', { t: 'dividir también', r: '÷ (−2) voltea el signo' }],
        ['Restar es sumar el opuesto: por eso restar tampoco voltea nada.', { t: 'restar', r: 'restar no voltea' }],
      ], 'Sumar o multiplicar por un positivo conserva el orden; por un negativo, lo voltea.', 200),
      caja('¿Qué signo queda?', [{ tex: '$3 < 7 \\;\\text{por}\\; -2: \\; -6 \\;\\square\\; -14$', r: '>' }, { tex: '$3 < 7 \\;\\text{sumar}\\; -10: \\; -7 \\;\\square\\; -3$', r: '<' }],
        ['>', '<', '=', '>'], 'Solo multiplicar o dividir por un negativo voltea el signo.', '−6 > −14 (se voltea); −7 < −3 (no se voltea).')],
    ['Despejar con cuidado',
      mira(tablero, 'Despejar una desigualdad es como una ecuación, con **una** diferencia: el signo puede voltearse.', { L: ['−3x + 2 > 14', '−3x > 12', 'x < −4   (se voltea)', 'cumplen: −5, −6, …'], k: 0, t: '', r: '' }, [
        ['Empezamos con −3x + 2 > 14.', { k: 1, t: 'la desigualdad', r: '−3x + 2 > 14' }],
        ['Restamos 2 a cada lado: −3x > 12. Restar no voltea nada.', { k: 2, t: 'restar 2', r: '−3x > 12' }],
        ['Dividimos entre −3: el signo se voltea. x < −4.', { k: 3, t: 'dividir entre −3', r: 'x < −4' }],
        ['Comprobamos con x = −5: −3(−5) + 2 = 17, y 17 > 14. Sí cumple.', { k: 4, t: 'comprobar', r: '17 > 14' }],
        ['Con x = −4 da 14 > 14, falso: el borde no entra.', { t: 'el borde', r: '−4 no cumple' }],
        ['Otra ruta sin dividir entre negativo: pasa el término con x al otro lado.', { t: 'otra ruta', r: '2 − 14 > 3x ⇒ −4 > x' }],
        ['Y con ≤ o ≥ el igual se conserva al voltear: el ≤ pasa a ser ≥.', { t: 'el igual se queda', r: '−x ≤ 2 ⇒ x ≥ −2' }],
      ], 'Al dividir o multiplicar por un negativo, el signo se voltea. Comprueba con un número.', 200),
      caja('Despeja $-2x \\le 10$.', [{ tex: '$x \\;\\square\\; -5$', r: '≥' }, { tex: '$\\text{¿cumple } x = -5?$', r: 'sí' }],
        ['≥', 'sí', '≤', 'no'], 'Al dividir entre −2, voltea el signo. El igual se conserva.', 'x ≥ −5; con −5 queda 10 ≤ 10, cierto.')],
    ['Intervalos: tramos de carretera',
      mira(via, 'En la vía a la costa anuncian una **obra**. Un tramo de la recta se escribe como **intervalo**.', VIA, [
        ['La obra va del km 10 al km 40, incluidos los dos: [10, 40].', { t: 'del 10 al 40, incluidos', r: '[10, 40]' }],
        ['Corchete: el extremo cuenta. Bolita rellena en el dibujo.', { r: '10 ≤ x ≤ 40' }],
        ['Si el km 40 no está incluido, se usa paréntesis: [10, 40).', { cb: 0, t: 'el 40 no cuenta', r: '[10, 40) · 10 ≤ x < 40' }],
        ['Si no tiene fin hacia la derecha: [10, ∞). Al infinito siempre va paréntesis.', { cb: 0, inf: 1, t: 'sin fin', r: '[10, ∞) · x ≥ 10' }],
        ['Hacia la izquierda: (−∞, 25] son todos los x ≤ 25.', { inf: 2, b: 25, cb: 1, t: 'desde siempre hasta 25', r: '(−∞, 25] · x ≤ 25' }],
        ['Un intervalo es otra forma de escribir una desigualdad: [10, 40) es 10 ≤ x < 40.', { inf: 0, a: 10, b: 40, ca: 1, cb: 0, t: 'dos formas de decirlo', r: '[10, 40) ⇔ 10 ≤ x < 40' }],
      ], 'Corchete: el extremo cuenta. Paréntesis: no cuenta, y siempre en el infinito.', 184),
      xpHaz('dibujo', 'Arma el tramo **(15, 35]**: arrastra los extremos.', { dib: via, v: { ...VIA, a: 5, b: 45, ca: 0, cb: 1 }, alto: 280,
        manijas: [sl('a', 0, 50, 'comienzo'), sl('b', 0, 50, 'final')], metas: { a: 15, b: 35 }, pista: 'El primer número es el comienzo y el segundo el final.' }, '(15, 35]: de 15 a 35, sin el 15 y con el 35.')],
    ['Distancia y tolerancia',
      mira(control, 'En una fábrica de **varillas** de 50 cm, se aceptan las que miden a lo sumo **2** cm más o menos.', { c: 50, tol: 2, x: 50, t: '', r: '' }, [
        ['|a − b| es la distancia entre a y b, sin importar cuál es mayor.', { t: 'distancia', r: '|a − b|' }],
        ['Una varilla de 49 está a |49 − 50| = 1 del ideal: se acepta.', { x: 49, t: 'mide 49', r: '|49 − 50| = 1 ≤ 2' }],
        ['Una de 52.5 está a 2.5: se rechaza.', { x: 52.5, t: 'mide 52.5', r: '|52.5 − 50| = 2.5 > 2' }],
        ['Las aceptadas cumplen |x − 50| ≤ 2: de 48 a 52.', { x: 51.5, t: 'el tramo aceptado', r: '|x − 50| ≤ 2 · [48, 52]' }],
        ['Al revés: el tramo de 48 a 52 tiene centro 50 y radio 2.', { x: 48, t: 'centro y radio', r: 'centro 50, radio 2' }],
        ['También sirve con puntos de la recta: la distancia de −2 a 5 es |−2 − 5| = 7.', { t: 'distancia en la recta', r: '|−2 − 5| = 7' }],
      ], '|x − c| ≤ t: los x a lo sumo a t de c, es decir, el tramo [c − t, c + t].', 194),
      caja('Una nevera debe estar a **4 °C** con un error de **1** grado como máximo.', [{ tex: '$\\text{mínima}$', r: '3' }, { tex: '$\\text{máxima}$', r: '5' }],
        ['3', '5', '4', '1', '6'], 'Al centro réstale y súmale el error.', '|x − 4| ≤ 1: de 3 a 5 grados.')],
    ['Errores comunes',
      mira(balanza, 'Los descuidos que más se ven con desigualdades y valor absoluto.', { L: 3, R: 1, la: '3', lr: '1', t: '', r: '' }, [
        ['Olvidar voltear el signo al multiplicar por un negativo.', { t: '3 > 1 por −1', r: '−3 < −1, no −3 > −1' }],
        ['Voltearlo al sumar un negativo: 3 > 1 y 3 − 5 > 1 − 5, sin voltear.', { L: -2, R: -4, la: '−2', lr: '−4', t: 'sumar −5', r: '−2 > −4' }],
        ['Poner corchete en el infinito: [3, ∞] está mal; va (3, ∞) o [3, ∞).', { t: 'el infinito', r: 'siempre paréntesis' }],
        ['Creer que |x − 5| es x − 5: |2 − 5| = 3, no −3.', { t: 'valor absoluto', r: '|2 − 5| = 3' }],
        ['Y olvidar que la distancia se cuenta hacia los dos lados del centro.', { t: 'dos lados', r: 'c − t y c + t' }],
        ['Ni olvidar que |x| ≤ 3 son los números de −3 a 3, no solo los de 0 a 3.', { t: '|x| ≤ 3', r: '[−3, 3]' }],
      ], 'Voltea solo con negativos al multiplicar o dividir; al infinito, paréntesis; la distancia es positiva.', 200),
      caja('Corrige.', [{ tex: '$|3 - 10|$', r: '7' }, { tex: '$x \\ge 2 \\text{ como intervalo}$', r: '[2, ∞)' }],
        ['7', '[2, ∞)', '−7', '[2, ∞]'], 'La distancia nunca es negativa. Al infinito va paréntesis.', '|3 − 10| = 7 y x ≥ 2 es [2, ∞).')],
    ['Ahora sí, un problema',
      caja('Una ruta de bus cobra igual si el viaje dura entre **20** y **40** minutos. Escríbelo como distancia: $|x - c| \\le t$.', [{ tex: '$c$', r: '30' }, { tex: '$t$', r: '10' }],
        ['30', '10', '20', '40', '60'], 'El centro está en la mitad de 20 y 40.', 'Centro 30 y radio 10: |x − 30| ≤ 10.')],
  ], 'El orden sigue reglas de balanza; los intervalos son tramos y |x − c| ≤ t una tolerancia.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-11', {
    'Restar a veces se sale': ['rr-hasta-donde', 'rr-contraejemplos'], 'Nacen los enteros': ['rr-tabla-posiciones', 'rr-borde-recta'],
    'Qué se queda adentro': ['rr-donde-cae', 'rr-cerradura'], 'Vecinos sin nada en medio': ['rr-entre-enteros'], 'Ahora sí, un problema': ['rr-tiro-frontera'],
  });
  reparte('alg-11b', {
    'Desde cero: repartir arepas': ['rr-reparte-panelas'], 'Cocientes de enteros': ['rr-cazar-racionales'], 'Siempre cabe otro': ['rr-lupa-mitad', 'rr-entre-dos'],
    'Termina o se repite': ['rr-acaba-repite'], 'De periódico a fracción': ['rr-generatriz-pura'], 'Período que no empieza enseguida': ['rr-generatriz-mixta'],
    'Ahora sí, un problema': ['rr-tiro-restos'],
  });
  reparte('alg-11c', {
    'Desde cero: la diagonal de una baldosa': ['rr-baldosa-diagonal'], '√2 no es una fracción': ['rr-irracionales'], 'Acorralar una raíz': ['rr-acota-raiz'],
    'La regla del carpintero': ['rr-regla-carpintero'], 'π, la vuelta de la rueda': ['rr-rueda-pi'], 'Los reales: la recta llena': ['rr-clasifica'],
    'Errores comunes': ['rr-casa-numero'], 'Ahora sí, un problema': ['rr-tiro-raiz'],
  });
  reparte('alg-12b', {
    'Desde cero: atajos de cálculo mental': ['rr-pareja-redonda'], 'El orden y los grupos': ['rr-cambia-orden'], 'Repartir: la distributiva': ['rr-rectangulo-parte', 'rr-combo-tienda'],
    'Casi un número redondo': ['rr-casi-cien'], 'Neutros e inversos': ['rr-foto-deshace'], 'Errores comunes': ['rr-nombra-propiedad'], 'Ahora sí, un problema': ['rr-tiro-hueco'],
  });
  reparte('alg-12c', {
    'Desde cero: dividir es multiplicar al revés': ['rr-viajes'], 'Por qué no se divide entre cero': ['rr-tiene-sentido'], 'Por cero da cero': ['rr-prueba-cero'],
    'Menos por menos': ['rr-prueba-menos', 'rr-esquina-doble'], 'Cancelar con cuidado': ['rr-balanza-cancela', 'rr-cancela-mal'], 'Ahora sí, un problema': ['rr-tiro-prohibido'],
  });
  reparte('alg-12d', {
    'Las reglas de la balanza': ['rr-signo-tras', 'rr-balanza-voltea'], 'Despejar con cuidado': ['rr-cumplen'], 'Intervalos: tramos de carretera': ['rr-tramo-carretera', 'rr-intervalo-lee'],
    'Distancia y tolerancia': ['rr-calibrador', 'rr-centro-radio'], 'Ahora sí, un problema': ['rr-tiro-bascula'],
  });
}
;
//#archivo js/explora-ari-razones.js
// Aritmética · «Razones, proporciones y porcentajes» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección,
// desde cero, con los ejercicios intercalados (`practica`). Reemplaza las de js/explora-alg-mundos-3-5.js (carga después).
// Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const mil = n => String(N(n)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 190) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // Jarra con a partes de color (abajo) y b de base (arriba); con m la mezcla se revuelve.
  const jarra = (K, x, y, w, h, a, b, cap, m, tinte = 'fG', base = 'fg') => {
    const u = h / cap, ha = Math.max(0, a) * u, hb = Math.max(0, b) * u, fondo = y + h, top = fondo - ha - hb, fu = a + b > 0 ? a / (a + b) : 0;
    const capas = K.r(x + 2, fondo - ha, w - 4, ha, `${tinte} sn`, 2) + K.r(x + 2, top, w - 4, hb, 'fc sn', 2);
    const mezcla = K.r(x + 2, top, w - 4, ha + hb, `${base} sn`, 2) + K.f(fu * 1.5, K.r(x + 2, top, w - 4, ha + hb, `${tinte} sn`, 2));
    return K.f(1 - m, capas) + K.f(m, mezcla) + K.r(x, y, w, h, 'fn', 7) + K.arc(x + w, y + h * 0.42, h * 0.2, 90, -90, '');
  };
  // Dos jarras. v { a1, b1, a2, b2, m, la, lb, t, r }
  const jarras = (v, K) => pie(K, v, 178) + jarra(K, 56, 36, 76, 104, v.a1, v.b1, 14, v.m) + jarra(K, 196, 36, 76, 104, v.a2, v.b2, 14, v.m) +
    K.t(98, 156, v.la || '', 's') + K.t(238, 156, v.lb || '', 's');
  // Objetos de dos clases en fila; con g se encierran en grupos de g. v { a, b, g, gente, t, r }
  const fila = (v, K) => {
    const a = N(v.a), b = N(v.b), n = a + b, g = N(v.g), X = i => 170 + (i % 10 - 4.5) * 29, Y = i => 72 + Math.floor(i / 10) * 44;
    let h = pie(K, v, 176);
    for (const i of rango(n)) {
      const c = i < a ? 'fo' : 'fG';
      h += N(v.gente) ? K.c(X(i), Y(i) - 9, 6, c) + K.r(X(i) - 7, Y(i) - 2, 14, 15, c, 6) : K.c(X(i), Y(i), 10, c);
    }
    if (g) for (let s = 0; s < n; s += g) h += K.r(X(s) - 14, Y(s) - 20, 29 * Math.min(g, n - s) - 1, 40, 'fn d', 10);
    return h;
  };
  // Dos ofertas de paquetes. v { n1, p1, n2, p2, u (1 = ver precio de uno), t, r }
  const tienda = (v, K) => {
    let h = pie(K, v, 180);
    [[N(v.n1), v.p1, 90], [N(v.n2), v.p2, 250]].forEach(([n, P, cx]) => {
      h += K.r(cx - 70, 36, 140, 86, 'fc', 10) + K.p([[cx + 38, 36], [cx + 62, 36], [cx + 70, 44], [cx + 70, 66]], 'fop');
      for (const i of rango(n)) h += K.r(cx - 60 + (i % 6) * 20, 46 + Math.floor(i / 6) * 30, 14, 24, 'fg', 3);
      h += K.t(cx, 140, `${n} por ${mil(P)}`, 's') + K.f(v.u, K.t(cx, 158, `uno: ${mil(P / Math.max(1, n))}`, 's to'));
    });
    return h + K.l(10, 127, 330, 127, 'lm') + K.c(170, 70, 7, 'fk') + K.p([[160, 122], [180, 122], [176, 82], [164, 82]], 'fa');
  };
  // Mapa con su escala: c centímetros de k km. v { c, k, t, r }
  const mapa = (v, K) => {
    const c = N(v.c);
    let h = pie(K, v, 182) + K.r(14, 34, 312, 96, 'fc', 8) + K.pl([[40, 34], [70, 70], [56, 130]], 'la') + K.c(40, 104, 7, 'fk');
    for (const i of rango(c)) h += K.r(40 + i * 24, 98, 23, 12, i % 2 ? 'fa' : 'fg', 2);
    h += K.c(40 + c * 24, 104, 7, 'fk') + K.r(190, 42, 126, 24, 'fop', 4) + K.t(196, 58, `1 cm : ${N(v.k)} km`, 's ta', 'start');
    for (let i = 0; i <= 10; i++) h += K.l(40 + i * 24, 140, 40 + i * 24, i % 5 ? 145 : 150, 'lm');
    return h + K.l(40, 140, 280, 140, 'lm') + K.t(40, 162, '0', 's tm') + K.t(160, 162, '5 cm', 's tm') + K.t(280, 162, '10 cm', 's tm');
  };
  // Balanza con dos rótulos. v { a (inclinación), L, D, t, r }
  const balz = (v, K) => {
    const g = v.a * Math.PI / 180, c = Math.cos(g) * 100, s = Math.sin(g) * 100, P = [170 - c, 70 + s], Q = [170 + c, 70 - s];
    let h = pie(K, v, 184) + K.p([[170, 70], [154, 150], [186, 150]], 'fc') + K.l(130, 150, 210, 150, 'gr') + K.l(P[0], P[1], Q[0], Q[1], 'gr');
    for (const [W, t] of [[P, v.L], [Q, v.D]]) h += K.l(W[0], W[1], W[0] - 24, W[1] + 32, 'lm') + K.l(W[0], W[1], W[0] + 24, W[1] + 32, 'lm') + K.r(W[0] - 36, W[1] + 32, 72, 8, 'fa', 4) + K.t(W[0], W[1] + 26, t || '', 's');
    return h + K.c(170, 70, 5, 'fk');
  };
  // Tabla de dos filas con números escritos en texto. v { e1, e2, f1, f2, t, r }
  const tabla = (v, K) => {
    const a = (v.f1 || '').split(' '), b = (v.f2 || '').split(' ');
    let h = pie(K, v, 176) + K.l(14, 104, 326, 104, 'lm') + K.l(92, 52, 92, 150, 'lm') + K.t(18, 86, v.e1 || '', 's', 'start') + K.t(18, 134, v.e2 || '', 's', 'start');
    a.forEach((x, i) => { h += K.t(124 + i * 52, 86, x.replace(/_/g, ' '), 'b'); });
    b.forEach((x, i) => { h += K.t(124 + i * 52, 134, x.replace(/_/g, ' '), 'b ta'); });
    return h;
  };
  // Rectángulo de trabajo: o filas (trabajadores) por d columnas (días). v { o, d, t, r }
  const rect = (v, K) => {
    const o = N(v.o), d = N(v.d), c = Math.min(20, 300 / Math.max(1, d)), x0 = 170 - d * c / 2;
    let h = pie(K, v, 182);
    for (const i of rango(o)) h += K.c(x0 - 14, 46 + i * 15, 5, 'fg');
    for (const i of rango(o)) for (const j of rango(d)) h += K.r(x0 + j * c, 40 + i * 15, c - 2, 13, 'fa', 2);
    return h;
  };
  // Dos barras para comparar cantidades. v { a, b, max, la, lb, t, r }
  const barras2 = (v, K) => {
    const u = 210 / Math.max(1, v.max);
    const xa = 108 + v.a * u, xb = 108 + v.b * u, d = xb > xa + 6 ? 1 : xb < xa - 6 ? -1 : 0;
    return pie(K, v, 172) + K.l(108, 42, 108, 140, 'lm') + K.t(100, 70, v.la || '', 's', 'end') + K.r(108, 50, v.a * u, 30, 'fg', 4) + K.t(100, 122, v.lb || '', 's', 'end') + K.r(108, 102, v.b * u, 30, 'fa', 4) +
      K.l(xa, 44, xa, 140, 'ls d') + (d ? K.l(xa, 91, xb, 91, 'lo') + K.p([[xb, 91], [xb - 7 * d, 86], [xb - 7 * d, 96]], 'fop') : '');
  };
  // Cuadrícula de 100: k casillas de un color y q del otro. v { k, q, t, r }
  const cuad = (v, K) => {
    const k = N(v.k), q = N(v.q), s = 12, x = 110, y = 36;
    let h = pie(K, v, 184) + K.r(x, y, 120, 120, 'fc', 2);
    for (const i of rango(Math.min(100, k + q))) h += K.r(x + (i % 10) * s, y + Math.floor(i / 10) * s, s, s, i < k ? 'fa' : 'fg', 1);
    for (let i = 1; i < 10; i++) h += K.l(x + i * s, y, x + i * s, y + 120, 'ls') + K.l(x, y + i * s, x + 120, y + i * s, 'ls');
    return h;
  };
  // Barra del 100 %: se pinta hasta k %, partida en d trozos. v { k, d, t, r, s (rótulo de cada trozo) }
  const barra100 = (v, K) => {
    const d = Math.max(1, N(v.d));
    let h = pie(K, v, 164) + K.r(20, 60, 300, 40, 'fc', 4) + K.r(20, 60, v.k * 3, 40, 'fa', 3);
    for (let i = 1; i < d; i++) h += K.l(20 + i * 300 / d, 54, 20 + i * 300 / d, 106, 'lm');
    if (v.s) for (const i of rango(d)) h += K.t(20 + (i + 0.5) * 300 / d, 126, v.s, 's');
    return h + K.t(20, 50, '0 %', 's tm', 'start') + K.t(320, 50, '100 %', 's tm', 'end');
  };
  // Etiqueta de precio y barra de antes y de ahora. v { P, n, max, t, r }
  const precio = (v, K) => {
    const u = 280 / Math.max(1, v.max);
    let h = pie(K, v, 176) + K.p([[20, 52], [34, 38], [130, 38], [130, 66], [34, 66]], 'fg') + K.c(32, 52, 3, 'fop') + K.t(82, 58, `${mil(v.P)}`, 's');
    h += K.t(20, 92, 'antes', 's tm', 'start') + K.r(64, 78, v.P * u, 20, 'fc', 3);
    return h + K.t(20, 130, 'ahora', 's tm', 'start') + K.r(64, 116, v.n * u, 20, 'fa', 3) + K.l(64 + v.P * u, 72, 64 + v.P * u, 142, 'ls d');
  };
  // Escalones: hasta cuatro barras seguidas. v { b0, b1, b2, b3, esc, t, r }
  const escalones = (v, K) => {
    let h = pie(K, v, 180) + K.l(14, 150, 326, 150, 'lm');
    [v.b0, v.b1, v.b2, v.b3].forEach((b, i) => { if (b > 0.5) h += K.r(30 + i * 76, 150 - b * v.esc, 56, b * v.esc, i ? 'fa' : 'fg', 4) + K.t(58 + i * 76, 144 - b * v.esc, mil(b), 's'); });
    return h;
  };
  const casillas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);

  // ============================================================================================= 1 · razones
  xpLec('alg-12', [
    ['Desde cero: comparar dos cantidades',
      mira(fila, 'En la cancha hay **4 balones** y **6 conos**. ¿Cómo se comparan dos cantidades?', { a: 4, b: 6, g: 0, gente: 0, t: '', r: '' }, [
        ['Verde son balones y dorado son conos. Hay 4 y 6.', { t: '4 balones y 6 conos' }],
        ['Una forma de comparar es restar: hay 2 conos más que balones.', { r: '6 − 4 = 2' }],
        ['La otra es dividir: cuántos de uno hay por cada uno del otro.', { r: '4 : 6' }],
        ['Esa comparación por división se llama razón. Se lee «4 es a 6».', { t: 'una razón' }],
        ['Si los juntamos de a dos, quedan 2 grupos de balones y 3 de conos.', { g: 2, t: 'grupos de 2', r: '4 : 6 = 2 : 3' }],
        ['Dos balones por cada tres conos: así se dice la razón más simple.', { r: '2 : 3' }],
      ], 'Razón: comparar dos cantidades dividiendo. Se simplifica como una fracción.'),
      casillas('Escribe la razón **simplificada**.', [['$\\text{12 lápices y 4 borradores}$', '3 : 1'], ['$\\text{10 sillas y 15 mesas}$', '2 : 3']], ['3 : 1', '2 : 3', '1 : 3', '12 : 4', '3 : 2'],
        'Divide los dos números entre el número más grande que los divida a ambos.', 'La razón se simplifica dividiendo las dos partes por lo mismo.')],
    ['Parte con parte, parte con el todo',
      mira(fila, 'En una fila del banco hay **3 mujeres** y **5 hombres**. Hay dos maneras de compararlos.', { a: 3, b: 5, g: 0, gente: 1, t: '', r: '' }, [
        ['Tres mujeres en verde y cinco hombres en dorado.', { t: '3 mujeres y 5 hombres' }],
        ['Parte con parte: mujeres a hombres. La razón es 3 : 5.', { r: 'mujeres : hombres = 3 : 5' }],
        ['Parte con el todo: mujeres a toda la fila. Primero se cuenta el total.', { t: 'el todo: 3 + 5 = 8' }],
        ['Las mujeres son 3 de cada 8 personas de la fila.', { r: 'mujeres : total = 3 : 8' }],
        ['Y los hombres, 5 de cada 8. Esa razón es como una fracción: 5/8.', { r: 'hombres : total = 5 : 8' }],
        ['Ojo con el orden: 3 : 5 no es lo mismo que 5 : 3.', { t: 'el orden importa' }],
      ], 'Parte con parte compara dos grupos; parte con el todo compara un grupo con la suma de todos.'),
      casillas('En un parqueadero hay **4 motos** y **8 carros**. Escribe cada razón simplificada.', [['$\\text{motos : carros}$', '1 : 2'], ['$\\text{motos : total}$', '1 : 3']], ['1 : 2', '1 : 3', '2 : 1', '4 : 12', '1 : 4'],
        'El total son todos los vehículos. Después simplifica.', 'Para la razón con el todo, primero se suman las partes.')],
    ['La misma razón, más grande',
      mira(jarras, 'Un fresco de maracuyá: **1 vaso de pulpa por cada 3 de agua**. ¿Qué pasa si se prepara más?', { a1: 1, b1: 3, a2: 0, b2: 0, m: 0, la: '', lb: '', t: '', r: '' }, [
        ['La jarra de la izquierda tiene la receta: 1 de pulpa y 3 de agua.', { la: '1 : 3', t: 'la receta' }],
        ['Al revolver, toma un color. Ese color depende de la razón.', { m: 1 }],
        ['Si se duplica todo, 2 de pulpa y 6 de agua, el color es el mismo.', { a2: 2, b2: 6, lb: '2 : 6', m: 0 }],
        ['Revuelta, la jarra grande sabe igual: la razón no cambió.', { m: 1, r: '1 : 3 = 2 : 6' }],
        ['Pero si se suma 1 a cada parte, 2 y 4, el fresco queda más fuerte.', { a2: 2, b2: 4, lb: '2 : 4', r: '2 : 4 ≠ 1 : 3' }],
        ['La razón se conserva multiplicando las dos partes por el mismo número.', { a2: 3, b2: 9, lb: '3 : 9', r: '× 3 y × 3' }],
      ], 'Multiplicar o dividir las dos partes por lo mismo conserva la razón; sumar no.'),
      xpHaz('dibujo', 'La receta es **1 : 3**. Ya hay **3 vasos de pulpa**. Pon el agua que conserva el sabor.', { dib: jarras, v: { a1: 1, b1: 3, a2: 3, b2: 0, m: 0, la: '1 : 3', lb: '', t: '', r: '' }, alto: 240,
        manijas: [sl('b2', 0, 11, 'vasos de agua')], metas: { b2: 9 }, pista: 'La pulpa se multiplicó por 3: el agua también.' }, '3 de pulpa piden 9 de agua.')],
    ['Razón unitaria: el precio de uno',
      mira(tienda, 'En la tienda: **4 bolsas de leche por 13 200** o **6 por 19 200**. ¿Cuál conviene?', { n1: 4, p1: 13200, n2: 6, p2: 19200, u: 0, t: '', r: '' }, [
        ['La oferta de 4 cuesta menos plata, pero trae menos bolsas.', { t: 'dos ofertas distintas' }],
        ['Para comparar con justicia, se mira cuánto vale una sola bolsa.', { r: 'precio ÷ cantidad' }],
        ['13 200 entre 4 da 3 300 por bolsa.', { u: 1, r: '13 200 ÷ 4 = 3 300' }],
        ['19 200 entre 6 da 3 200 por bolsa.', { r: '19 200 ÷ 6 = 3 200' }],
        ['La de 6 bolsas sale 100 pesos más barata por bolsa.', { t: 'gana la de 6', r: '3 200 < 3 300' }],
        ['Esa razón precio entre unidades se llama razón unitaria.', { t: 'razón unitaria' }],
      ], 'Razón unitaria: cuánto vale o cuánto rinde una sola unidad. Sirve para comparar ofertas.'),
      casillas('Halla el precio de **uno**.', [['$\\text{5 panes por 3\\,000}$', '600'], ['$\\text{8 huevos por 4\\,400}$', '550']], ['600', '550', '1 500', '440', '650'],
        'Divide el precio entre la cantidad.', 'Precio de uno = precio total ÷ número de unidades.')],
    ['Escalas: mapas y planos',
      mira(mapa, 'Un mapa es un dibujo achicado. La **escala** dice cuánto se achicó.', { c: 0, k: 20, t: '', r: '' }, [
        ['Este mapa tiene escala 1 cm : 20 km.', { t: 'la escala del mapa' }],
        ['Quiere decir que cada centímetro del papel son 20 km de verdad.', { c: 1, r: '1 cm → 20 km' }],
        ['Un camino de 4 cm en el mapa mide 4 veces 20 km.', { c: 4, r: '4 · 20 = 80 km' }],
        ['Al revés: 120 km reales son 120 entre 20, o sea 6 cm.', { c: 6, r: '120 ÷ 20 = 6 cm' }],
        ['Un plano 1 : 100 es igual: 1 cm del papel son 100 cm de verdad.', { t: 'plano 1 : 100', r: '1 cm → 1 m' }],
        ['La escala es una razón entre el dibujo y la realidad.', { t: 'dibujo : realidad' }],
      ], 'Escala: dibujo : realidad. Del mapa a la realidad se multiplica; de la realidad al mapa se divide.'),
      casillas('Escala **1 cm : 20 km**.', [['$\\text{3 cm en el mapa}$', '60 km'], ['$\\text{180 km reales}$', '9 cm']], ['60 km', '9 cm', '23 km', '3 cm', '90 cm'],
        'Del mapa a la realidad multiplica por 20; de la realidad al mapa divide entre 20.', 'Cada centímetro son 20 km.')],
    ['Razón, fracción y decimal',
      mira(fila, 'Un equipo jugó **20 partidos**: ganó **12** y perdió **8**. La misma razón se escribe de varias formas.', { a: 12, b: 8, g: 0, gente: 0, t: '', r: '' }, [
        ['Verde son los partidos ganados y dorado, los perdidos.', { t: '12 ganados y 8 perdidos' }],
        ['Ganados a perdidos: 12 : 8. Juntándolos de a 4 queda 3 : 2.', { g: 4, r: '12 : 8 = 3 : 2' }],
        ['Por cada 3 partidos ganados, perdió 2. Así se dice más corto.', { t: '3 por cada 2' }],
        ['Ganados al total: 12 : 20, que simplificado es 3 : 5.', { r: '12 : 20 = 3 : 5' }],
        ['Como fracción: 3/5 de los partidos fueron victorias.', { g: 0, r: '3/5 de los partidos' }],
        ['Y como división: 3 entre 5 da 0.6. Ganó 0.6 de lo que jugó.', { r: '3 ÷ 5 = 0.6' }],
      ], 'Una razón se escribe a : b, como fracción a/b o como el decimal de dividir a entre b.'),
      casillas('Un club ganó **14** de **20** partidos. Escribe cada razón **simplificada**.', [['$\\text{ganados : perdidos}$', '7 : 3'], ['$\\text{ganados : total}$', '7 : 10']], ['7 : 3', '7 : 10', '3 : 7', '10 : 7', '7 : 6'],
        'Primero halla los perdidos; después divide entre lo mismo.', 'Perdió 6: 14 : 6 = 7 : 3 y 14 : 20 = 7 : 10.')],
    ['Errores comunes',
      mira(fila, 'Cuatro tropiezos típicos con las razones. Míralos una vez.', { a: 2, b: 6, g: 0, gente: 0, t: '', r: '' }, [
        ['Hay 2 verdes y 6 dorados. Error 1: cambiar el orden.', { t: 'verdes : dorados', r: '2 : 6, no 6 : 2' }],
        ['Error 2: olvidar el todo. Verdes con el total es 2 : 8, no 2 : 6.', { r: 'verdes : total = 2 : 8' }],
        ['Error 3: sumar para agrandar. 2 : 6 no es lo mismo que 4 : 8.', { a: 4, b: 8, r: '4 : 8 ≠ 2 : 6' }],
        ['Lo correcto es multiplicar las dos: 2 : 6 es igual a 4 : 12.', { a: 4, b: 12, r: '2 : 6 = 4 : 12' }],
        ['Error 4: comparar ofertas por el precio total y no por el de uno.', { a: 2, b: 6, t: 'compara por unidad' }],
        ['Error 5: mezclar unidades. Una razón de tazas con vasos no sirve: primero se igualan.', { t: 'mismas unidades' }],
      ], 'Respeta el orden, mira si te piden el todo, multiplica para agrandar y compara por unidad.'),
      casillas('¿Cuál razón es **igual** a $3 : 4$?', [['$\\text{con 9 arriba}$', '9 : 12'], ['$\\text{con 8 abajo}$', '6 : 8']], ['9 : 12', '6 : 8', '9 : 10', '5 : 8', '4 : 3'],
        'Multiplica las dos partes por el mismo número.', '3 : 4 = 6 : 8 = 9 : 12.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un abono para matas mezcla **2 tazas de compost por cada 5 de tierra**. Hay **10 tazas de tierra**. Pon el compost.', { dib: jarras, v: { a1: 2, b1: 5, a2: 0, b2: 10, m: 0, la: '2 : 5', lb: '', t: '', r: '' }, alto: 240,
        manijas: [sl('a2', 0, 4, 'tazas de compost')], metas: { a2: 4 }, pista: 'La tierra se multiplicó por 2: el compost también.' }, '10 de tierra son 2 veces 5: van 2 veces 2 de compost, 4 tazas.')],
  ], 'Razón: comparar dividiendo. Se conserva multiplicando las dos partes por lo mismo.');

  // ============================================================================================= 2 · proporciones
  xpLec('alg-12e', [
    ['Desde cero: dos razones que valen lo mismo',
      mira(jarras, 'Dos tazas de chocolate: una con **2 cucharadas por 3 de leche** y otra con **4 por 6**.', { a1: 2, b1: 3, a2: 4, b2: 6, m: 0, la: '2 : 3', lb: '4 : 6', t: '', r: '' }, [
        ['La de la derecha tiene el doble de todo.', { t: 'el doble de cada parte' }],
        ['Al revolver, las dos quedan del mismo color: saben igual.', { m: 1 }],
        ['Cuando dos razones valen lo mismo, se escribe una igualdad.', { r: '2/3 = 4/6' }],
        ['Esa igualdad entre dos razones se llama proporción.', { t: 'una proporción' }],
        ['Se lee: 2 es a 3 como 4 es a 6.', { r: '2 : 3 :: 4 : 6' }],
        ['Si las mezclas tuvieran otro color, no habría proporción.', { a2: 4, b2: 3, lb: '4 : 3', r: '2/3 ≠ 4/3' }],
        ['Una proporción sirve para preparar más sin dañar el sabor: 6 por 9 también vale.', { a2: 6, b2: 9, lb: '6 : 9', m: 1, r: '2/3 = 6/9' }],
      ], 'Proporción: dos razones iguales. Se escribe como dos fracciones iguales.'),
      casillas('¿Forman proporción? Completa para que sí.', [['$\\tfrac{1}{4} = \\tfrac{3}{?}$', '12'], ['$\\tfrac{5}{2} = \\tfrac{?}{6}$', '15']], ['12', '15', '7', '9', '10'],
        'Mira por cuánto se multiplicó la parte que conoces.', 'Lo que se hace arriba se hace abajo.')],
    ['Productos cruzados',
      mira(balz, 'Hay un truco para saber si dos razones forman proporción: **multiplicar en cruz**.', { a: 0, L: '', D: '', t: '', r: '' }, [
        ['Tomemos 3/5 y 9/15. Se multiplica el 3 por el 15.', { L: '3 · 15', t: '3/5 = 9/15' }],
        ['Y el 5 por el 9. Son los que quedan en cruz.', { D: '5 · 9' }],
        ['Los dos dan 45: la balanza queda en equilibrio.', { L: '45', D: '45', r: 'proporción' }],
        ['Si un producto da más, la balanza se inclina: no hay proporción.', { a: 10, L: '3 · 16 = 48', D: '45', t: '3/5 y 9/16', r: 'no es proporción' }],
        ['Para hallar un número escondido: 2/7 = 6/x. En cruz, 2 · x = 7 · 6.', { a: 0, L: '2 · x', D: '7 · 6 = 42', t: '2/7 = 6/x' }],
        ['Si 2 veces x es 42, x es 21. Ese número se llama cuarto proporcional.', { L: '2 · 21 = 42', r: 'x = 21' }],
        ['Comprueba siempre: con 2/7 y 6/21 los dos productos en cruz dan 42.', { L: '2 · 21 = 42', D: '7 · 6 = 42' }],
      ], 'En una proporción, los productos cruzados son iguales. Así se halla el término que falta.'),
      casillas('Halla la x multiplicando en cruz.', [['$\\tfrac{4}{6} = \\tfrac{x}{9}$', '6'], ['$\\tfrac{5}{x} = \\tfrac{10}{14}$', '7']], ['6', '7', '12', '28', '3'],
        'Multiplica los dos números conocidos que quedan en cruz y divide entre el otro.', '4 · 9 = 36 = 6x; 5 · 14 = 70 = 10x.')],
    ['Directamente proporcionales',
      mira(tabla, 'En la panadería, cada pan vale **500 pesos**. Mira cómo crecen juntos panes y precio.', { e1: 'panes', e2: 'pesos', f1: '', f2: '', t: '', r: '' }, [
        ['Un pan, 500 pesos.', { f1: '1', f2: '500' }],
        ['Dos panes, el doble: 1 000.', { f1: '1 2', f2: '500 1_000' }],
        ['Tres panes, el triple: 1 500. Si una crece, la otra crece igual.', { f1: '1 2 3 4', f2: '500 1_000 1_500 2_000' }],
        ['Pesos entre panes da siempre 500. Ese número fijo es la clave.', { r: 'pesos ÷ panes = 500' }],
        ['Cuando el cociente no cambia, son directamente proporcionales.', { t: 'proporcionalidad directa' }],
        ['En una gráfica, sus puntos quedan en una recta que sale del 0.', { t: 'recta por el origen' }],
        ['Si un pan costara 600, la constante sería 600 y toda la fila de abajo cambiaría.', { f2: '600 1_200 1_800 2_400', r: 'pesos ÷ panes = 600' }],
      ], 'Directa: si una se duplica, la otra también; el cociente se queda quieto.'),
      casillas('Una llave echa **6 litros por minuto**.', [['$\\text{3 minutos}$', '18'], ['$\\text{7 minutos}$', '42']], ['18', '42', '9', '13', '36'],
        'Multiplica los minutos por los litros de un minuto.', 'Directa: litros = 6 · minutos.')],
    ['Inversamente proporcionales',
      mira(rect, 'Un lote de **24 cajas** se descarga. Entre más personas, menos viajes hace cada una.', { o: 2, d: 12, t: '', r: '' }, [
        ['Con 2 personas, cada una hace 12 viajes. Cada cuadrito es un viaje.', { t: '2 personas', r: '2 · 12 = 24' }],
        ['Con 4 personas, cada una hace 6. El doble de gente, la mitad de viajes.', { o: 4, d: 6, t: '4 personas', r: '4 · 6 = 24' }],
        ['Con 6 personas, 4 viajes cada una.', { o: 6, d: 4, t: '6 personas', r: '6 · 4 = 24' }],
        ['El rectángulo cambia de forma, pero siempre tiene 24 cuadritos.', { r: 'el producto es 24' }],
        ['Cuando una crece y la otra baja así, son inversamente proporcionales.', { t: 'proporcionalidad inversa' }],
        ['La clave aquí es el producto: no cambia.', { o: 3, d: 8, t: '3 personas', r: '3 · 8 = 24' }],
      ], 'Inversa: si una se duplica, la otra se reduce a la mitad; el producto se queda quieto.'),
      xpHaz('dibujo', 'Hay **24 viajes** de cajas. Con **8 personas**, ¿cuántos viajes hace cada una?', { dib: rect, v: { o: 8, d: 1, t: '8 personas', r: '' }, alto: 250,
        manijas: [sl('d', 1, 12, 'viajes de cada una')], metas: { d: 3 }, pista: 'El rectángulo debe tener 24 cuadritos.' }, '8 · 3 = 24.')],
    ['El cuarto proporcional en la vida',
      mira(barras2, 'Las proporciones resuelven preguntas de todos los días. Ejemplo: una **foto que se agranda**.', { a: 0, b: 0, max: 30, la: '', lb: '', t: '', r: '' }, [
        ['Una foto mide 10 cm de ancho y 15 cm de alto.', { a: 10, b: 15, la: 'ancho', lb: 'alto', t: 'la foto' }],
        ['Se quiere ampliar a 20 cm de ancho sin que se deforme.', { a: 20, t: 'la ampliación' }],
        ['Sin deformar quiere decir que ancho y alto guardan la misma razón.', { r: '10/15 = 20/x' }],
        ['En cruz: 10 · x = 15 · 20 = 300.', { r: '10 · x = 300' }],
        ['Entonces x = 30: la foto queda de 20 por 30 cm.', { b: 30, r: 'x = 30 cm' }],
        ['Si al alto le sumaras 10 como al ancho, saldría estirada.', { b: 25, t: 'sumar deforma', r: '25 cm, mal' }],
        ['Comprueba: 10/15 y 20/30 se simplifican las dos a 2/3.', { b: 30, t: 'la misma razón', r: '10/15 = 20/30 = 2/3' }],
      ], 'Para no deformar, las medidas nuevas guardan la misma razón: se plantea la proporción y se cruza.'),
      casillas('Una foto de **8 × 12** se amplía. Completa.', [['$\\text{ancho 16, alto}$', '24'], ['$\\text{alto 30, ancho}$', '20']], ['24', '20', '20 cm', '18', '26'],
        'Escribe la proporción ancho/alto y multiplica en cruz.', 'Ancho y alto crecen por el mismo factor.')],
    ['La constante de proporcionalidad',
      mira(tabla, 'Una ciclista pedalea parejo: **15 km en cada hora**. Mira qué número nunca cambia.', { e1: 'horas', e2: 'km', f1: '', f2: '', t: '', r: '' }, [
        ['En una hora avanza 15 km.', { f1: '1', f2: '15', t: '15 km cada hora' }],
        ['En 2 horas, 30 km; en 4 horas, 60 km.', { f1: '1 2 4', f2: '15 30 60' }],
        ['Divide cada distancia entre su tiempo: siempre da 15.', { r: 'km ÷ horas = 15' }],
        ['Ese número fijo se llama constante de proporcionalidad.', { t: 'la constante: 15' }],
        ['Con ella sale cualquier valor: en 6 horas, 6 por 15, 90 km.', { f1: '1 2 4 6', f2: '15 30 60 90', r: '6 · 15 = 90' }],
        ['Y al revés: 45 km entre 15 son 3 horas.', { f1: '2 3 4 6', f2: '30 45 60 90', r: '45 ÷ 15 = 3' }],
      ], 'Constante de proporcionalidad: el cociente fijo de una directa. Se multiplica o se divide por ella.'),
      casillas('En una tabla directa, **3 h** son **12 km** y **5 h** son **20 km**.', [['$\\text{la constante}$', '4'], ['$\\text{km en 7 h}$', '28']], ['4', '28', '36', '15', '3'],
        'Divide los km entre las horas y usa ese número.', '12 ÷ 3 = 4 y 7 · 4 = 28.')],
    ['Errores comunes',
      mira(tabla, 'Tres confusiones típicas. Míralas para **no caer**.', { e1: 'A', e2: 'B', f1: '1 2 3', f2: '4 8 12', t: '', r: '' }, [
        ['Error 1: creer que todo lo que crece junto es directo. Mira el cociente.', { t: 'aquí 4, 8, 12', r: 'B ÷ A = 4 siempre' }],
        ['Esta tabla también crece, pero 5, 6, 7 no es directa: el cociente cambia.', { f2: '5 6 7', r: '5, 3, 2.33…' }],
        ['Error 2: en una inversa, usar el cociente. Ahí se mira el producto.', { f1: '2 3 6', f2: '9 6 3', t: 'inversa', r: '2 · 9 = 3 · 6 = 18' }],
        ['Error 3: multiplicar en línea y no en cruz. En 2/5 = 6/x van 2 · x y 5 · 6.', { f1: '', f2: '', t: '2/5 = 6/x', r: '2x = 30, x = 15' }],
        ['Antes de calcular: ¿el cociente queda fijo o el producto queda fijo?', { t: 'mira antes de calcular' }],
        ['Y al final, comprueba: pon el número hallado y mira si las dos razones valen igual.', { t: 'comprueba al final' }],
      ], 'Directa: cociente fijo. Inversa: producto fijo. Y en la proporción, se multiplica en cruz.'),
      casillas('¿Qué queda fijo en cada tabla?', [['$\\text{(2, 10), (3, 15), (4, 20)}$', 'cociente 5'], ['$\\text{(2, 15), (3, 10), (5, 6)}$', 'producto 30']], ['cociente 5', 'producto 30', 'cociente 2', 'producto 20', 'nada'],
        'Prueba dividir y multiplicar los números de cada pareja.', 'La primera es directa; la segunda, inversa.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un plano de una finca guarda la razón **ancho : largo = 3 : 5**. El largo real es de **40 m**. Pon el ancho.', { dib: barras2, v: { a: 0, b: 40, max: 40, la: 'ancho', lb: 'largo', t: '3 : 5', r: '' }, alto: 230,
        manijas: [sl('a', 0, 40, 'metros de ancho')], metas: { a: 24 }, pista: 'Plantea 3/5 = x/40 y multiplica en cruz.' }, '5x = 120 y x = 24 m.')],
  ], 'Proporción: dos razones iguales. Directa, cociente fijo; inversa, producto fijo.');

  // ============================================================================================= 3 · regla de tres
  xpLec('alg-12f', [
    ['Desde cero: pasar por la unidad',
      mira(tienda, 'Doña Rosa vende **arepas**: 3 por 4 500. ¿Cuánto valen 7? Primero se piensa en **una**.', { n1: 3, p1: 4500, n2: 7, p2: 10500, u: 0, t: '', r: '' }, [
        ['A la izquierda, las 3 arepas que conocemos.', { t: '3 arepas: 4 500 pesos' }],
        ['Si 3 cuestan 4 500, una cuesta la tercera parte.', { r: '4 500 ÷ 3 = 1 500' }],
        ['Con el precio de una, se arma cualquier cantidad.', { u: 1, t: 'el precio de una' }],
        ['Siete arepas son siete veces 1 500.', { r: '7 · 1 500 = 10 500' }],
        ['Ir de lo que se sabe a uno, y de uno a lo que se pide, se llama reducir a la unidad.', { t: 'reducir a la unidad' }],
        ['Así se resuelve toda regla de tres: con calma y sin fórmulas.', { r: '3 → 1 → 7' }],
        ['Si cambian los números, el camino es el mismo: dividir primero y multiplicar después.', { t: 'siempre el mismo camino' }],
      ], 'Pasar por la unidad: divide para hallar cuánto vale uno y multiplica para llegar a lo pedido.'),
      casillas('**6 empanadas** cuestan **9 000**.', [['$\\text{una}$', '1 500'], ['$\\text{diez}$', '15 000']], ['1 500', '15 000', '13 000', '900', '54 000'],
        'Divide entre 6 para una; multiplica por 10 para diez.', 'De 6 a 1 y de 1 a 10.')],
    ['Regla de tres directa',
      mira(tabla, 'Una impresora saca **24 hojas en 3 minutos**. ¿Cuántas en **8 minutos**?', { e1: 'minutos', e2: 'hojas', f1: '3', f2: '24', t: '', r: '' }, [
        ['Más minutos, más hojas: es directa.', { t: 'si una crece, la otra crece' }],
        ['Se escriben los datos en una tabla: arriba los minutos, abajo las hojas.', { f1: '3 8', f2: '24 ?' }],
        ['En un minuto saca 24 entre 3: 8 hojas.', { f1: '3 1 8', f2: '24 8 ?', r: '24 ÷ 3 = 8' }],
        ['En 8 minutos, 8 veces 8 hojas.', { f2: '24 8 64', r: '8 · 8 = 64' }],
        ['En una sola cuenta: x = 24 · 8 ÷ 3 = 64.', { r: 'x = 24 · 8 ÷ 3' }],
        ['Comprueba: más minutos dio más hojas. Tiene sentido.', { t: 'comprobar el sentido' }],
        ['Con 12 minutos sería igual: 8 hojas por minuto, 12 veces, son 96 hojas.', { f1: '3 1 12', f2: '24 8 96', r: '8 · 12 = 96' }],
      ], 'Directa: se multiplica en cruz como en una proporción (o se pasa por la unidad).'),
      casillas('Un carro gasta **5 litros** en **60 km**.', [['$\\text{litros para 180 km}$', '15'], ['$\\text{km con 2 litros}$', '24']], ['15', '24', '12', '30', '36'],
        'Halla cuántos km anda con un litro.', 'Un litro: 12 km.')],
    ['Regla de tres inversa',
      mira(rect, 'Para recoger café, **3 recolectores** tardan **8 días**. ¿Y **6 recolectores**?', { o: 3, d: 8, t: '', r: '' }, [
        ['Cada fila es un recolector y cada cuadrito, un día de trabajo.', { t: '3 recolectores, 8 días' }],
        ['Todo el trabajo son 3 por 8: 24 jornadas.', { r: '3 · 8 = 24 jornadas' }],
        ['Con 6 recolectores, las 24 jornadas se reparten entre más.', { o: 6, d: 4, t: '6 recolectores' }],
        ['24 entre 6 da 4 días. Más gente, menos días: es inversa.', { r: '24 ÷ 6 = 4 días' }],
        ['En la inversa no se cruza: se multiplica en línea y se divide.', { r: 'x = 3 · 8 ÷ 6' }],
        ['Comprueba: duplicar la gente redujo a la mitad los días.', { t: 'el doble, la mitad' }],
        ['Con solo 2 recolectores serían 24 entre 2: 12 días de trabajo.', { o: 2, d: 12, t: '2 recolectores', r: '24 ÷ 2 = 12 días' }],
      ], 'Inversa: el producto se conserva. Se multiplica lo que va junto y se divide entre el dato nuevo.'),
      casillas('**4 llaves** llenan una piscina en **6 horas**.', [['$\\text{con 8 llaves}$', '3 h'], ['$\\text{con 3 llaves}$', '8 h']], ['3 h', '8 h', '12 h', '4.5 h', '2 h'],
        'Multiplica llaves por horas: ese trabajo se reparte.', '4 · 6 = 24.')],
    ['Directa o inversa: decidir antes',
      mira(barras2, 'Antes de calcular, **una pregunta**: si una cantidad crece, ¿la otra crece o disminuye?', { a: 0, b: 0, max: 12, la: '', lb: '', t: '', r: '' }, [
        ['Más kilos de arroz cuestan más pesos: las dos suben. Directa.', { a: 4, b: 8, la: 'kilos', lb: 'pesos', t: 'suben juntas' }],
        ['Más velocidad, menos tiempo de viaje: una sube y la otra baja. Inversa.', { a: 10, b: 3, la: 'velocidad', lb: 'tiempo', t: 'una sube, otra baja' }],
        ['Más trabajadores, menos días. Inversa.', { a: 9, b: 2, la: 'personas', lb: 'días', t: 'inversa' }],
        ['Más horas trabajadas, más paga. Directa.', { a: 6, b: 9, la: 'horas', lb: 'paga', t: 'directa' }],
        ['Y algunas no son ninguna: la edad y la estatura no van en proporción.', { a: 8, b: 5, la: 'edad', lb: 'estatura', t: 'ni una ni otra' }],
        ['Más grifos abiertos, menos minutos para llenar la tina. Inversa.', { a: 8, b: 3, la: 'grifos', lb: 'minutos', t: 'inversa' }],
        ['Más litros de pintura alcanzan para más paredes. Directa.', { a: 5, b: 10, la: 'litros', lb: 'paredes', t: 'directa' }],
      ], 'Primero se decide si es directa o inversa. Después se calcula.'),
      casillas('¿Directa o inversa?', [['$\\text{personas y comida por persona}$', 'inversa'], ['$\\text{metros de tela y precio}$', 'directa']], ['inversa', 'directa', 'ninguna'],
        'Imagina que la primera cantidad se duplica: ¿la otra se duplica o se reduce a la mitad?', 'Comida repartida: inversa. Tela comprada: directa.')],
    ['Regla de tres compuesta',
      mira(rect, 'Con **tres magnitudes**: **2 hornos** hornean **60 panes** en **3 horas**. ¿Cuántos con **4 hornos** en **5 horas**?', { o: 2, d: 3, t: '', r: '' }, [
        ['Cada fila es un horno y cada cuadrito, una hora de horno.', { t: '2 hornos, 3 horas', r: '2 · 3 = 6 horas-horno' }],
        ['60 panes en 6 horas-horno: 10 panes por cada una.', { r: '60 ÷ 6 = 10' }],
        ['Con 4 hornos y 5 horas hay 4 por 5: 20 horas-horno.', { o: 4, d: 5, t: '4 hornos, 5 horas', r: '4 · 5 = 20' }],
        ['20 por 10 panes: 200 panes.', { r: '20 · 10 = 200 panes' }],
        ['Otra forma: un factor por magnitud. Hornos 4/2 y horas 5/3, los dos directos.', { r: '60 · 4/2 · 5/3 = 200' }],
        ['Si una magnitud es inversa, su fracción va volteada.', { t: 'inversa: fracción volteada' }],
        ['Comprueba por la unidad: en las dos cuentas salen 10 panes por horno y por hora.', { t: '10 por horno y hora' }],
      ], 'Compuesta: se pasa por la unidad de todas a la vez, o se multiplica un factor por cada magnitud.'),
      casillas('**3 máquinas** hacen **90 piezas** en **2 h**.', [['$\\text{piezas por máquina y hora}$', '15'], ['$\\text{5 máquinas en 4 h}$', '300']], ['15', '300', '30', '180', '450'],
        'Divide 90 entre 3 · 2 y después multiplica por 5 · 4.', '15 piezas por máquina-hora.')],
    ['Plantear sin perderse',
      mira(tabla, 'Con **12 m** de tela salen **4 cortinas**. ¿Cuántas salen con **30 m**? Primero se ordena.', { e1: 'metros', e2: 'cortinas', f1: '', f2: '', t: '', r: '' }, [
        ['Se ordenan los datos: metros arriba, cortinas abajo.', { f1: '12 30', f2: '4 ?', t: 'ordenar los datos' }],
        ['La incógnita es lo que se pregunta: las cortinas que salen de 30 m.', { r: 'x = cortinas con 30 m' }],
        ['Más tela da más cortinas: es directa.', { t: 'directa' }],
        ['Una cortina gasta 12 entre 4: 3 metros.', { f1: '12 3 30', f2: '4 1 ?', r: '12 ÷ 4 = 3 m' }],
        ['Con 30 m salen 30 entre 3: 10 cortinas.', { f2: '4 1 10', r: '30 ÷ 3 = 10' }],
        ['Comprueba con la razón: 12 : 4 y 30 : 10 valen 3 las dos.', { r: '12/4 = 30/10 = 3' }],
        ['Si fueran 18 m, saldrían 18 entre 3: 6 cortinas.', { f1: '12 3 18', f2: '4 1 6', r: '18 ÷ 3 = 6' }],
      ], 'Ordena los datos en una tabla, nombra la incógnita, decide el tipo y comprueba con la razón.'),
      casillas('Con **9 m** de tela salen **3 manteles**.', [['$\\text{metros por mantel}$', '3'], ['$\\text{manteles con 21 m}$', '7']], ['3', '7', '27', '63', '6'],
        'Halla lo que gasta un mantel y reparte los 21 m.', '9 ÷ 3 = 3 m y 21 ÷ 3 = 7.')],
    ['Errores comunes',
      mira(rect, 'Los tropiezos más comunes con la regla de tres.', { o: 2, d: 6, t: '', r: '' }, [
        ['Error 1: calcular sin decidir. 2 albañiles en 6 días; 4 albañiles no tardan 12.', { t: 'no son 12 días', r: '4 albañiles: 3 días' }],
        ['Con el doble de albañiles el rectángulo se hace más alto y más corto.', { o: 4, d: 3, r: '4 · 3 = 2 · 6' }],
        ['Error 2: sumar en vez de multiplicar. 2 albañiles más no quitan 2 días.', { t: 'no se resta igual' }],
        ['Error 3: en la compuesta, olvidar una magnitud.', { t: 'mira todas las magnitudes' }],
        ['Comprueba siempre: ¿el resultado tiene sentido con la vida real?', { o: 2, d: 6, t: 'comprobar el sentido' }],
        ['Y ordena bien los datos: en cada fila va lo que es de la misma clase.', { t: 'cada cosa en su fila' }],
      ], 'Decide directa o inversa, multiplica (no sumes), no olvides magnitudes y comprueba.'),
      casillas('**6 obreros** tardan **4 días**. ¿Cuántos días tardan **3 obreros**?', [['$\\text{días}$', '8']], ['8', '2', '7', '12'],
        'Menos obreros, ¿más o menos días? Multiplica obreros por días.', '6 · 4 = 24 y 24 ÷ 3 = 8.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una cosecha la recogen **5 personas en 6 días**. Si vienen **10 personas**, ¿en cuántos días?', { dib: rect, v: { o: 10, d: 1, t: '10 personas', r: '' }, alto: 270,
        manijas: [sl('d', 1, 12, 'días')], metas: { d: 3 }, pista: 'El trabajo son 5 · 6 jornadas: repártelas entre 10.' }, '30 jornadas entre 10 personas: 3 días.')],
  ], 'Regla de tres: decide si es directa o inversa, pasa por la unidad y comprueba.');

  // ============================================================================================= 4 · porcentajes
  xpLec('alg-13', [
    ['Desde cero: de cada cien',
      mira(cuad, 'La palabra **por ciento** quiere decir **de cada cien**. Imagina 100 casillas.', { k: 0, q: 0, t: '', r: '' }, [
        ['Esta cuadrícula tiene 100 casillas: es el todo, el 100 %.', { t: 'el todo: 100 casillas' }],
        ['Pintamos 40: el 40 %, 40 de cada 100.', { k: 40, r: '40 %' }],
        ['La mitad son 50 casillas: el 50 %.', { k: 50, r: '50 % = la mitad' }],
        ['Una sola casilla es el 1 %.', { k: 1, r: '1 %' }],
        ['El signo % es como escribir «sobre 100»: 7 % es 7/100.', { k: 7, r: '7 % = 7/100' }],
        ['Todo pintado es el 100 %: la cantidad completa.', { k: 100, r: '100 % = todo' }],
      ], 'Porcentaje: cuántas partes de cada 100. El 100 % es el todo.'),
      xpHaz('dibujo', 'Pinta el **35 %** de la cuadrícula.', { dib: cuad, v: { k: 0, q: 0, t: '', r: '' }, alto: 250, manijas: [sl('k', 0, 100, 'casillas')], metas: { k: 35 }, pista: 'El porcentaje dice cuántas casillas de 100.' }, '35 de 100.')],
    ['Porcentaje y fracción',
      mira(cuad, 'Un porcentaje es una **fracción sobre 100**, y se puede simplificar.', { k: 0, q: 0, t: '', r: '' }, [
        ['50 de 100 es la mitad.', { k: 50, r: '50 % = 1/2' }],
        ['10 de 100 es la décima parte: una fila de diez.', { k: 10, r: '10 % = 1/10' }],
        ['40 de 100 se simplifica: 40/100 = 2/5.', { k: 40, r: '40 % = 2/5' }],
        ['Al revés: 3/10 son 30 de cada 100.', { k: 30, r: '3/10 = 30 %' }],
        ['Y un grupo que no es de 100: 9 de 20 son 45 de cada 100.', { k: 45, t: 'cada uno de 20 vale 5', r: '9/20 = 45 %' }],
        ['También en decimal: 45 % es 0.45.', { r: '45 % = 0.45' }],
      ], 'Porcentaje, fracción y decimal: tres formas de decir lo mismo. 45 % = 45/100 = 0.45.'),
      casillas('Escribe como porcentaje.', [['$\\tfrac{1}{2}$', '50 %'], ['$\\tfrac{7}{10}$', '70 %'], ['$\\tfrac{3}{20}$', '15 %']], ['50 %', '70 %', '15 %', '7 %', '3 %'],
        'Lleva el número de abajo a 100.', '1/2 = 50/100; 7/10 = 70/100; 3/20 = 15/100.')],
    ['El porcentaje de una cantidad',
      mira(barra100, 'Un bono de **60 mil** y te dan el **30 %**. La barra entera es el 100 %: los 60 mil.', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['Toda la barra son los 60 mil: el 100 %.', { t: 'el 100 %: 60 mil' }],
        ['Partida en diez, cada trozo es el 10 %: 60 entre 10, 6 mil.', { d: 10, s: '6', r: '10 % = 6 mil' }],
        ['El 30 % son tres trozos: 18 mil.', { k: 30, r: '30 % = 18 mil' }],
        ['En una cuenta: 30 % es 0.30, y 0.30 por 60 es 18.', { r: '0.3 · 60 = 18' }],
        ['El 5 % es medio trozo: 3 mil. Así se arma cualquier porcentaje.', { k: 5, r: '5 % = 3 mil' }],
      ], 'Porcentaje de una cantidad: pasa el porcentaje a decimal y multiplica (o usa trozos de 10 %).', 176),
      casillas('Calcula.', [['$20\\,\\%\\text{ de }70$', '14'], ['$15\\,\\%\\text{ de }40$', '6']], ['14', '6', '50', '35', '3'],
        'El 10 % es dividir entre 10; arma el resto con eso.', '20 % = 2 · 7; 15 % = 4 + 2.')],
    ['De cabeza: 10 %, 25 % y 50 %',
      mira(barra100, 'Hay porcentajes que se sacan **de cabeza**. Un precio de **120 mil**.', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['El 50 % es la mitad: 60 mil.', { k: 50, d: 2, t: 'la mitad', r: '50 % = 120 ÷ 2 = 60' }],
        ['El 25 % es la cuarta parte: 30 mil.', { k: 25, d: 4, t: 'la cuarta parte', r: '25 % = 120 ÷ 4 = 30' }],
        ['El 10 % es la décima parte: 12 mil.', { k: 10, d: 10, t: 'la décima parte', r: '10 % = 120 ÷ 10 = 12' }],
        ['El 20 % es el doble del 10 %: 24 mil.', { k: 20, r: '20 % = 2 · 12 = 24' }],
        ['El 75 % es tres cuartas partes: 90 mil.', { k: 75, d: 4, r: '75 % = 3 · 30 = 90' }],
        ['El 1 % es la centésima parte: 1.2 mil. Sirve para los porcentajes raros.', { k: 1, d: 10, r: '1 % = 120 ÷ 100 = 1.2' }],
      ], '50 %: la mitad. 25 %: un cuarto. 10 %: la décima parte. Con ellos se arman muchos más.', 176),
      casillas('De cabeza.', [['$50\\,\\%\\text{ de }64$', '32'], ['$25\\,\\%\\text{ de }80$', '20'], ['$10\\,\\%\\text{ de }250$', '25']], ['32', '20', '25', '128', '2.5'],
        'Mitad, cuarta parte y décima parte.', '64 ÷ 2, 80 ÷ 4, 250 ÷ 10.')],
    ['Qué porcentaje es',
      mira(cuad, 'En un salón de **20 estudiantes**, **6** llegaron en bicicleta. ¿Qué porcentaje es?', { k: 0, q: 0, t: '', r: '' }, [
        ['El salón son 20 estudiantes, pero el porcentaje se cuenta sobre 100.', { t: '6 de 20' }],
        ['Si los 20 llenan las 100 casillas, a cada uno le tocan 5.', { k: 5, r: '100 ÷ 20 = 5' }],
        ['Los 6 de la bicicleta pintan 6 por 5: 30 casillas.', { k: 30, r: '6 · 5 = 30' }],
        ['Son el 30 %. En fracción: 6/20 = 30/100.', { r: '6/20 = 30 %' }],
        ['Con una división: 6 entre 20 da 0.3, que es el 30 %.', { r: '6 ÷ 20 = 0.3' }],
        ['Comprueba al revés: el 30 % de 20 es 6. La cuenta cierra.', { k: 30, r: '0.3 · 20 = 6' }],
      ], 'Qué porcentaje es: parte ÷ total, y el resultado por 100.'),
      casillas('¿Qué porcentaje?', [['$\\text{9 de 25}$', '36 %'], ['$\\text{14 de 50}$', '28 %']], ['36 %', '28 %', '9 %', '14 %', '18 %'],
        'Lleva el total a 100 multiplicando arriba y abajo por lo mismo.', '9/25 = 36/100; 14/50 = 28/100.')],
    ['Hallar el total',
      mira(barra100, 'A veces se sabe la **parte** y no el todo: **16 mil** son el **40 %** de una deuda. ¿De cuánto es?', { k: 0, d: 1, t: '', r: '', s: '' }, [
        ['Los 16 mil ocupan el 40 % de la barra.', { k: 40, t: '16 mil = 40 %' }],
        ['Partida en diez, el 40 % son cuatro trozos. Cada trozo vale 4 mil.', { d: 10, r: '16 ÷ 4 = 4 mil' }],
        ['Toda la barra son diez trozos: 40 mil.', { k: 100, s: '4', r: '10 · 4 = 40 mil' }],
        ['En una cuenta: 16 entre 0.4 da 40.', { r: '16 ÷ 0.4 = 40' }],
        ['Comprueba: el 40 % de 40 es 16. Sí.', { k: 40, r: '0.4 · 40 = 16' }],
        ['Otro camino, por el 1 %: 16 entre 40 da 0.4 mil, y cien veces eso son 40 mil.', { r: '16 ÷ 40 · 100 = 40' }],
      ], 'Hallar el total: halla cuánto vale el 10 % (o el 1 %) y llega al 100 %. O divide entre el decimal.', 176),
      casillas('Halla el total.', [['$12 = 30\\,\\%\\text{ de ?}$', '40'], ['$9 = 25\\,\\%\\text{ de ?}$', '36']], ['40', '36', '3.6', '360', '4'],
        'Halla cuánto vale el 10 % o el 25 % y completa el 100 %.', '30 % = 12 → 10 % = 4; 25 % = 9 → 100 % = 36.')],
    ['Más del 100 %',
      mira(barras2, 'Un porcentaje puede pasar de 100. Una **mata** medía **20 cm** y no ha parado de crecer.', { a: 20, b: 0, max: 60, la: 'antes', lb: 'ahora', t: '', r: '' }, [
        ['Los 20 cm de antes son el todo: el 100 %.', { t: 'antes: 20 cm = 100 %' }],
        ['Ahora mide 40 cm: el doble, el 200 % de lo que medía.', { b: 40, r: '40 = 200 % de 20' }],
        ['Un porcentaje mayor que 100 dice que hay más que el todo de antes.', { t: 'más del 100 %' }],
        ['Si llega a 50 cm, es 50 entre 20: 2.5 veces, el 250 %.', { b: 50, r: '50 ÷ 20 = 2.5 = 250 %' }],
        ['Y también hay menos del 1 %: el 0.5 % de 200 es apenas 1.', { t: 'menos del 1 %', r: '0.5 % de 200 = 1' }],
        ['El porcentaje compara con el todo, aunque la parte sea más grande.', { t: 'siempre contra el todo' }],
      ], 'Más del 100 % es más que el todo de antes: 200 % es el doble y 250 % es dos veces y media.'),
      casillas('Una mata pasó de **30 cm** a otras alturas. ¿Qué porcentaje de 30 es cada una?', [['$\\text{60 cm}$', '200 %'], ['$\\text{45 cm}$', '150 %']], ['200 %', '150 %', '100 %', '50 %', '30 %'],
        'Divide la altura nueva entre 30 y pasa el resultado a porcentaje.', '60 ÷ 30 = 2 y 45 ÷ 30 = 1.5.')],
    ['Errores comunes',
      mira(cuad, 'Los tropiezos típicos con los porcentajes.', { k: 0, q: 0, t: '', r: '' }, [
        ['Error 1: confundir el 25 % con 1/25. El 25 % es 25 de 100: un cuarto.', { k: 25, r: '25 % = 1/4' }],
        ['Error 2: tomar la parte como porcentaje. 6 de 20 no es el 6 %.', { k: 30, r: '6 de 20 = 30 %' }],
        ['Error 3: olvidar sobre qué total se calcula. Siempre se pregunta: ¿de qué?', { t: '¿por ciento de qué?' }],
        ['Error 4: correr mal la coma. El 10 % de 450 es 45, no 4.5.', { k: 10, r: '10 % de 450 = 45' }],
        ['Comprueba con un número fácil: el 50 % de algo siempre es su mitad.', { k: 50, r: 'comprueba con la mitad' }],
      ], 'Porcentaje = de cada cien, sobre un total que hay que saber. Comprueba con la mitad o el 10 %.'),
      casillas('Corrige.', [['$\\text{20 de 80 es el}$', '25 %'], ['$10\\,\\%\\text{ de }730$', '73']], ['25 %', '73', '20 %', '7.3', '60 %'],
        'En la primera, lleva el total a 100. En la segunda, la décima parte.', '20/80 = 1/4 = 25 %.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una tienda vendió **450 helados** en un día, y el **20 %** fueron de mora. Marca el porcentaje en la barra; cada trozo de 10 % son **45 helados**.', { dib: barra100, v: { k: 0, d: 10, t: '450 helados', r: '', s: '45' }, alto: 230,
        manijas: [sl('k', 0, 100, 'por ciento', 10)], metas: { k: 20 }, pista: 'El 20 % son dos trozos de 10 %.' }, 'Dos trozos de 45: 90 helados de mora.')],
  ], 'Porcentaje: de cada cien. Parte, total y porcentaje: con dos se halla el tercero.');

  // ============================================================================================= 5 · aumentos y descuentos
  xpLec('alg-13c', [
    ['Desde cero: el precio que cambia',
      mira(precio, 'Un balón cuesta **40 mil**. El precio puede **subir** o **bajar** un porcentaje.', { P: 40, n: 40, max: 60, t: '', r: '' }, [
        ['Antes y ahora: por ahora el precio es el mismo.', { t: 'el precio de antes: 40 mil' }],
        ['Si sube el 25 %, se le suma el 25 % de 40, que son 10 mil.', { n: 50, t: 'sube 25 %', r: '40 + 10 = 50' }],
        ['Si baja el 25 %, se le resta ese mismo 25 %.', { n: 30, t: 'baja 25 %', r: '40 − 10 = 30' }],
        ['El porcentaje siempre se calcula sobre el precio de antes.', { t: 'sobre el precio de antes' }],
        ['Aumento: más de lo que había. Descuento: menos.', { n: 44, t: 'sube 10 %', r: '40 + 4 = 44' }],
        ['Un aumento deja más del 100 % del precio y un descuento, menos del 100 %.', { t: 'más o menos del 100 %' }],
      ], 'Aumentar o descontar un porcentaje: se calcula sobre el precio de antes y se suma o se resta.'),
      casillas('Una gorra de **30 mil**.', [['$\\text{sube }10\\,\\%$', '33'], ['$\\text{baja }20\\,\\%$', '24']], ['33', '24', '40', '10', '27'],
        'Halla el porcentaje de 30 y súmalo o réstalo.', '10 % de 30 = 3; 20 % de 30 = 6.')],
    ['Descuentos',
      mira(precio, 'Un pantalón de **80 mil** con **30 %** de descuento. Hay dos caminos.', { P: 80, n: 80, max: 90, t: '', r: '' }, [
        ['Camino 1: el descuento es el 30 % de 80, o sea 24 mil.', { t: 'descuento: 24 mil', r: '0.3 · 80 = 24' }],
        ['Se paga 80 menos 24: 56 mil.', { n: 56, r: '80 − 24 = 56' }],
        ['Camino 2: si se quita el 30 %, se paga el 70 %.', { t: 'queda el 70 %' }],
        ['El 70 % de 80 es 56. El mismo resultado, en una sola cuenta.', { r: '0.7 · 80 = 56' }],
        ['El segundo camino es el más rápido y es el que más se usa.', { t: 'se paga lo que queda' }],
        ['De cabeza también sale: el 10 % de 80 son 8 mil, y 3 trozos son 24.', { n: 56, r: '80 − 3 · 8 = 56' }],
      ], 'Con un descuento se paga lo que queda: 100 % menos el descuento.'),
      casillas('Con descuento.', [['$50\\text{ mil con }40\\,\\%$', '30'], ['$90\\text{ mil con }10\\,\\%$', '81']], ['30', '81', '20', '9', '46'],
        'Piensa qué porcentaje se paga y saca ese porcentaje.', '50 · 0.6 = 30; 90 · 0.9 = 81.')],
    ['Un solo factor',
      mira(precio, 'Cada cambio se puede hacer con **una sola multiplicación**. Se llama **factor**.', { P: 50, n: 50, max: 70, t: '', r: '' }, [
        ['Subir el 20 % es quedar con el 120 %: multiplicar por 1.2.', { n: 60, t: 'sube 20 %: × 1.2', r: '50 · 1.2 = 60' }],
        ['Bajar el 20 % es quedar con el 80 %: multiplicar por 0.8.', { n: 40, t: 'baja 20 %: × 0.8', r: '50 · 0.8 = 40' }],
        ['Subir el 6 % es multiplicar por 1.06.', { n: 53, t: 'sube 6 %: × 1.06', r: '50 · 1.06 = 53' }],
        ['Bajar el 6 % es multiplicar por 0.94.', { n: 47, t: 'baja 6 %: × 0.94', r: '50 · 0.94 = 47' }],
        ['Si el factor es mayor que 1, sube; si es menor que 1, baja.', { t: 'mayor que 1 sube' }],
      ], 'Factor: 1 más el aumento o 1 menos el descuento, en decimal.'),
      casillas('Escribe el factor.', [['$\\text{sube }30\\,\\%$', '× 1.3'], ['$\\text{baja }5\\,\\%$', '× 0.95']], ['× 1.3', '× 0.95', '× 0.3', '× 1.05', '× 0.7'],
        'Piensa qué porcentaje del precio queda después del cambio.', '130 % = 1.3; 95 % = 0.95.')],
    ['IVA y propina',
      mira(precio, 'Dos aumentos de todos los días: el **IVA** de la factura y la **propina** del restaurante.', { P: 30, n: 30, max: 40, t: '', r: '' }, [
        ['El IVA es un impuesto: en Colombia, en muchos productos, es el 19 %.', { t: 'IVA: 19 %' }],
        ['Un producto de 30 mil sin IVA: el impuesto es 0.19 por 30, 5.7 mil.', { r: '0.19 · 30 = 5.7' }],
        ['Con IVA cuesta 35.7 mil. En un paso: 30 por 1.19.', { n: 35.7, r: '30 · 1.19 = 35.7' }],
        ['La propina suele ser el 10 %: sobre una cuenta de 30 mil son 3 mil.', { n: 33, t: 'propina: 10 %', r: '30 · 1.1 = 33' }],
        ['Los dos son aumentos sobre el precio de la cuenta.', { t: 'aumentos sobre la cuenta' }],
        ['La factura suele separar el IVA: así se ve qué parte del pago es impuesto.', { t: 'la factura lo separa' }],
      ], 'IVA y propina: aumentos. Con IVA del 19 %, se multiplica por 1.19; con 10 % de propina, por 1.1.'),
      casillas('Una cuenta de **20 mil**.', [['$\\text{con }10\\,\\%\\text{ de propina}$', '22'], ['$\\text{con }19\\,\\%\\text{ de IVA}$', '23.8']], ['22', '23.8', '21.9', '39', '30'],
        'Multiplica por 1.1 y por 1.19.', '20 · 1.1 = 22; 20 · 1.19 = 23.8.')],
    ['Volver al precio de antes',
      mira(precio, 'Un mercado costó **46.8 mil** después de subir el **4 %**. ¿Cuánto costaba antes?', { P: 45, n: 46.8, max: 50, t: '', r: '' }, [
        ['El precio nuevo es el de antes multiplicado por 1.04.', { t: 'antes × 1.04 = 46.8' }],
        ['Para volver, se deshace la multiplicación: se divide entre 1.04.', { r: '46.8 ÷ 1.04 = 45' }],
        ['Costaba 45 mil. Comprueba: 45 por 1.04 da 46.8.', { r: '45 · 1.04 = 46.8' }],
        ['Restar el 4 % de 46.8 daría 44.9: no es el precio de antes.', { t: 'restar no devuelve', r: '44.9 no es' }],
        ['El 4 % se calculó sobre 45, no sobre 46.8: por eso hay que dividir.', { t: 'dividir entre el factor' }],
      ], 'Para volver al precio de antes se divide entre el factor. Restar el porcentaje no sirve.'),
      casillas('¿Cuánto costaba antes?', [['$\\text{con }10\\,\\%\\text{ más: }55$', '50'], ['$\\text{con }20\\,\\%\\text{ menos: }32$', '40']], ['50', '40', '49.5', '38.4', '45'],
        'Divide entre el factor: 1.1 en la primera y 0.8 en la segunda.', '55 ÷ 1.1 = 50; 32 ÷ 0.8 = 40.')],
    ['Cuánto cambió en porcentaje',
      mira(barras2, 'Una libra de café pasó de **20 mil** a **23 mil**. ¿Qué porcentaje subió?', { a: 20, b: 20, max: 26, la: 'antes', lb: 'ahora', t: '', r: '' }, [
        ['Antes 20 mil. Ahora 23 mil.', { b: 23, t: 'de 20 a 23' }],
        ['Subió 3 mil. Esa diferencia se compara con el precio de antes.', { r: '23 − 20 = 3' }],
        ['3 sobre 20 es 0.15: subió el 15 %.', { r: '3 ÷ 20 = 0.15 = 15 %' }],
        ['Si se compara con 23, sale otro número: no se hace así.', { t: 'siempre sobre el de antes' }],
        ['Si baja de 20 a 17, también bajó 3, el 15 %.', { b: 17, r: '3 ÷ 20 = 15 % menos' }],
      ], 'Porcentaje de cambio = cuánto cambió ÷ el valor de antes.'),
      casillas('¿Qué porcentaje cambió?', [['$\\text{de 40 a 50}$', 'sube 25 %'], ['$\\text{de 50 a 40}$', 'baja 20 %']], ['sube 25 %', 'baja 20 %', 'sube 10 %', 'baja 25 %', 'sube 20 %'],
        'Divide el cambio entre el valor de antes en cada caso.', '10 ÷ 40 = 25 %; 10 ÷ 50 = 20 %.')],
    ['Pesos o porcentaje',
      mira(precio, 'Unos zapatos de **100 mil**. La tienda A rebaja **15 mil** y la tienda B, el **12 %**. ¿Cuál rebaja más?', { P: 100, n: 100, max: 110, t: '', r: '' }, [
        ['En la tienda A quedan en 100 menos 15: 85 mil.', { n: 85, t: 'A: 15 mil menos', r: '100 − 15 = 85' }],
        ['La tienda B anuncia el 12 % de descuento.', { n: 100, t: 'B: 12 % menos' }],
        ['El 12 % de 100 son 12 mil: en B quedan en 88.', { n: 88, r: '100 · 0.88 = 88' }],
        ['A rebaja más: sus 15 mil son el 15 % del precio.', { n: 85, t: 'gana A', r: '15 ÷ 100 = 15 %' }],
        ['Para comparar, todo se pasa a lo mismo: pesos o porcentaje.', { t: 'la misma unidad' }],
        ['Con un precio de 50 mil, los mismos 15 mil serían el 30 %.', { P: 50, n: 35, r: '15 ÷ 50 = 30 %' }],
      ], 'Una rebaja en pesos y otra en porcentaje se comparan pasando las dos a la misma unidad.'),
      casillas('Un reloj de **80 mil**.', [['$\\text{rebaja de 20 mil: porcentaje}$', '25 %'], ['$\\text{con }10\\,\\%\\text{ menos queda}$', '72']], ['25 %', '72', '20 %', '70', '60'],
        'Divide la rebaja entre el precio; para el 10 %, piensa qué parte se paga.', '20 ÷ 80 = 25 % y 80 · 0.9 = 72.')],
    ['Errores comunes',
      mira(precio, 'Los tropiezos típicos con aumentos y descuentos.', { P: 60, n: 60, max: 80, t: '', r: '' }, [
        ['Error 1: restar el número del porcentaje. 60 con 15 % no es 45.', { n: 51, r: '60 · 0.85 = 51' }],
        ['Error 2: usar 0.15 como factor de un descuento. Ese es solo el descuento.', { t: 'queda el 85 %: × 0.85' }],
        ['Error 3: restar para volver. Se divide entre el factor.', { t: 'volver: dividir' }],
        ['Error 4: medir el cambio sobre el precio nuevo. Se mide sobre el de antes.', { t: 'sobre el de antes' }],
        ['Comprueba: un descuento siempre deja menos y un aumento, más.', { n: 69, t: 'sube 15 %', r: '60 · 1.15 = 69' }],
      ], 'Un solo factor para cambiar; dividir para volver; y el porcentaje, sobre el precio de antes.'),
      casillas('Corrige.', [['$80\\text{ con }25\\,\\%\\text{ menos}$', '60'], ['$\\text{antes de subir }20\\,\\%\\text{: }72$', '60']], ['60', '55', '57.6', '52', '100'],
        'Multiplica por 0.75 en la primera; divide entre 1.2 en la segunda.', '80 · 0.75 = 60; 72 ÷ 1.2 = 60.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una bicicleta de **90 mil** tiene **20 %** de descuento. Mueve el precio que se paga.', { dib: precio, v: { P: 90, n: 0, max: 100, t: 'baja 20 %', r: '' }, alto: 240,
        manijas: [sl('n', 0, 100, 'precio en miles', 2)], metas: { n: 72 }, pista: 'Se paga el 80 % del precio.' }, '90 · 0.8 = 72 mil.')],
  ], 'Aumentos y descuentos: un solo factor. Para volver, se divide entre el factor.');

  // ============================================================================================= 6 · cambios sucesivos
  xpLec('alg-13d', [
    ['Desde cero: un cambio después de otro',
      mira(escalones, 'Un arriendo de **100 mil** sube el **10 %** este año y otro **10 %** el siguiente.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Empieza en 100 mil.', { t: 'el arriendo hoy' }],
        ['El primer año sube 10 % de 100: 10 mil. Queda en 110.', { b1: 110, r: '100 · 1.1 = 110' }],
        ['El segundo año sube 10 %, pero de 110: 11 mil. Queda en 121.', { b2: 121, r: '110 · 1.1 = 121' }],
        ['En total subió 21 mil, el 21 %, no el 20 %.', { r: '121 − 100 = 21' }],
        ['Cada cambio se calcula sobre lo que dejó el anterior.', { t: 'sobre lo que quedó' }],
        ['Sumar los dos 10 % daría 120: se pierde el aumento sobre el aumento, 1 mil.', { r: '121, no 120' }],
      ], 'Cambios sucesivos: cada porcentaje se aplica sobre el valor que dejó el cambio anterior.', 196),
      casillas('Un precio de **100** sube **20 %** dos veces.', [['$\\text{tras el primero}$', '120'], ['$\\text{tras el segundo}$', '144']], ['120', '144', '140', '40', '124'],
        'El segundo 20 % es de 120, no de 100.', '100 · 1.2 = 120; 120 · 1.2 = 144.')],
    ['Los factores se multiplican',
      mira(escalones, 'Con factores es más fácil: cada cambio es una multiplicación, y se **multiplican** entre sí.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Sube 30 %: por 1.3. Queda 130.', { b1: 130, t: '× 1.3', r: '100 · 1.3 = 130' }],
        ['Después baja 10 %: por 0.9. Queda 117.', { b2: 117, t: '× 0.9', r: '130 · 0.9 = 117' }],
        ['Un solo factor: 1.3 por 0.9 es 1.17.', { r: '1.3 · 0.9 = 1.17' }],
        ['1.17 quiere decir que en total subió el 17 %.', { b3: 117, t: 'un factor: 1.17', r: 'sube 17 %' }],
        ['No es 30 menos 10: los porcentajes no se suman ni se restan.', { t: 'no es 20 %' }],
        ['Y el orden no importa: 0.9 por 1.3 da lo mismo.', { r: '0.9 · 1.3 = 1.17' }],
      ], 'Varios cambios = multiplicar sus factores. El resultado dice el cambio total.', 196),
      casillas('Un solo factor.', [['$\\times 1.1\\text{ y }\\times 1.5$', '× 1.65'], ['$\\times 0.5\\text{ y }\\times 1.2$', '× 0.6']], ['× 1.65', '× 0.6', '× 2.6', '× 1.7', '× 0.7'],
        'Multiplica los dos factores.', '1.1 · 1.5 = 1.65; 0.5 · 1.2 = 0.6.')],
    ['Subir y bajar no se cancelan',
      mira(escalones, 'Una acción vale **100**. Sube el **50 %** y después baja el **50 %**. ¿Vuelve a 100?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.7, t: '', r: '' }, [
        ['Sube 50 %: queda en 150.', { b1: 150, r: '100 · 1.5 = 150' }],
        ['Baja 50 %, pero de 150: pierde 75. Queda en 75.', { b2: 75, r: '150 · 0.5 = 75' }],
        ['¡Quedó en 75! Perdió la cuarta parte.', { t: 'no vuelve a 100', r: '1.5 · 0.5 = 0.75' }],
        ['La subida se calculó sobre 100 y la bajada sobre 150, que es más.', { t: 'distintas bases' }],
        ['Por eso subir y bajar el mismo porcentaje siempre deja menos.', { b3: 75, t: 'siempre baja' }],
        ['En el otro orden pasa igual: baja a 50 y después sube a 75.', { b1: 50, b2: 75, r: '0.5 · 1.5 = 0.75' }],
      ], 'Subir y bajar el mismo porcentaje no deja igual: el segundo se calcula sobre otro número.', 196),
      casillas('Empieza en **100**.', [['$\\text{sube }20\\,\\%\\text{ y baja }20\\,\\%$', '96'], ['$\\text{baja }10\\,\\%\\text{ y sube }10\\,\\%$', '99']], ['96', '99', '100', '104', '101'],
        'Multiplica los factores: 1.2 · 0.8 y 0.9 · 1.1.', '0.96 y 0.99: siempre menos que 100.')],
    ['El mismo cambio, varias veces',
      mira(escalones, 'Una colonia de bacterias se **duplica** cada hora: crece el **100 %**.', { b0: 10, b1: 0, b2: 0, b3: 0, esc: 1.5, t: '', r: '' }, [
        ['Empieza con 10 mil bacterias.', { t: 'la colonia: 10 mil' }],
        ['En una hora se duplica: por 2. Hay 20 mil.', { b1: 20, r: '10 · 2 = 20' }],
        ['En la segunda hora otra vez por 2: 40 mil.', { b2: 40, r: '20 · 2 = 40' }],
        ['En la tercera, 80 mil. Repetir un cambio es multiplicar varias veces.', { b3: 80, r: '10 · 2 · 2 · 2 = 80' }],
        ['Se escribe con potencia: 10 por 2 al cubo.', { r: '10 · 2³ = 80' }],
        ['Con un 5 % cada año durante 4 años, el factor es 1.05 a la 4.', { t: '× 1.05 cuatro veces' }],
      ], 'Repetir el mismo cambio n veces: multiplicar por el factor n veces (una potencia).', 196),
      casillas('Un cultivo de **1 000** crece **10 %** por semana.', [['$\\text{a la semana 1}$', '1 100'], ['$\\text{a la semana 2}$', '1 210']], ['1 100', '1 210', '1 200', '1 300', '1 110'],
        'Multiplica por 1.1 cada semana.', '1 000 · 1.1 = 1 100; 1 100 · 1.1 = 1 210.')],
    ['Dos descuentos seguidos',
      mira(escalones, 'Un almacén da **30 %** y en caja otro **10 %**. ¿Es un 40 %?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Con 100: el 30 % deja 70.', { b1: 70, r: '100 · 0.7 = 70' }],
        ['El 10 % se quita de 70: 7. Queda 63.', { b2: 63, r: '70 · 0.9 = 63' }],
        ['Se paga el 63 %: el descuento total es el 37 %, no el 40 %.', { t: 'descuento total: 37 %', r: '0.7 · 0.9 = 0.63' }],
        ['Dos descuentos seguidos dan menos que su suma.', { t: 'menos que la suma' }],
        ['El orden no cambia nada: 0.9 por 0.7 también es 0.63.', { b3: 63, r: '0.9 · 0.7 = 0.63' }],
        ['Con 30 % dos veces queda el 49 %: el descuento total es del 51 %.', { b1: 70, b2: 49, r: '0.7 · 0.7 = 0.49' }],
      ], 'Dos descuentos seguidos: multiplica lo que queda de cada uno. El total es menos que la suma.', 196),
      casillas('Descuento total.', [['$10\\,\\%\\text{ y luego }10\\,\\%$', '19 %'], ['$50\\,\\%\\text{ y luego }20\\,\\%$', '60 %']], ['19 %', '60 %', '20 %', '70 %', '81 %'],
        'Multiplica lo que queda: 0.9 · 0.9 y 0.5 · 0.8. Después mira cuánto falta para 100 %.', 'Queda 81 % y 40 %.')],
    ['Volver al valor de antes',
      mira(escalones, 'Un precio de **100** baja el **25 %**. ¿Cuánto debe subir para volver a 100?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Baja 25 %: queda en 75.', { b1: 75, r: '100 · 0.75 = 75' }],
        ['Subir 25 % de 75 da 93.75: no alcanza.', { b2: 93.75, t: 'subir 25 % no basta', r: '75 · 1.25 = 93.75' }],
        ['Para volver faltan 25, y hay que compararlos con 75.', { r: '25 ÷ 75 = 1/3' }],
        ['Un tercio es un 33.3 %. Debe subir más de lo que bajó.', { b3: 100, t: 'sube 33.3 %', r: '75 · 4/3 = 100' }],
        ['La subida se calcula sobre un número más pequeño: por eso es mayor.', { t: 'base más pequeña' }],
      ], 'Para volver, el aumento se calcula sobre lo que quedó: siempre es mayor que la bajada.', 196),
      casillas('¿Cuánto debe subir para volver?', [['$\\text{bajó }50\\,\\%$', '100 %'], ['$\\text{bajó }20\\,\\%$', '25 %']], ['100 %', '25 %', '50 %', '20 %', '40 %'],
        'Halla lo que quedó de 100 y compara lo que falta con eso.', '50 sobre 50; 20 sobre 80.')],
    ['De una vez o en dos pasos',
      mira(escalones, 'Un sueldo de **100 mil** puede subir **30 %** de una vez, o **10 %** y luego **20 %**. ¿Da lo mismo?', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['De una vez: 100 por 1.3 da 130.', { b1: 130, t: 'una vez: 30 %', r: '100 · 1.3 = 130' }],
        ['En dos pasos: primero 10 %, y queda en 110.', { b1: 110, t: '10 % y luego 20 %', r: '100 · 1.1 = 110' }],
        ['El 20 % de 110 son 22: llega a 132.', { b2: 132, r: '110 · 1.2 = 132' }],
        ['En dos pasos gana 2 mil más: el segundo aumento crece sobre el primero.', { r: '132 > 130' }],
        ['Con descuentos pasa al revés: dos pasos quitan menos que uno solo.', { t: 'descuentos: al revés' }],
        ['Por eso, antes de elegir, se multiplican los factores.', { b3: 132, r: '1.1 · 1.2 = 1.32' }],
      ], 'Dos aumentos seguidos dan más que su suma de una vez; dos descuentos seguidos, menos.', 196),
      casillas('Empieza en **100**. Pon el valor final.', [['$\\text{sube }20\\,\\%\\text{ y luego }30\\,\\%$', '156'], ['$\\text{sube }50\\,\\%\\text{ de una vez}$', '150']], ['156', '150', '160', '144', '130'],
        'Multiplica los factores en la primera; en la segunda, uno solo.', '1.2 · 1.3 = 1.56 y 1.5.')],
    ['Errores comunes',
      mira(escalones, 'Los tropiezos típicos con cambios sucesivos.', { b0: 100, b1: 0, b2: 0, b3: 0, esc: 0.9, t: '', r: '' }, [
        ['Error 1: sumar porcentajes. 10 % y 20 % no dan 30 %, dan 32 %.', { b1: 132, r: '1.1 · 1.2 = 1.32' }],
        ['Error 2: creer que subir y bajar lo mismo deja igual.', { b1: 0, b2: 96, t: '20 % arriba y abajo', r: 'queda 96' }],
        ['Error 3: calcular el segundo cambio sobre el valor inicial.', { t: 'el segundo, sobre lo nuevo' }],
        ['Error 4: repetir sumando. 3 veces 10 % no es 30 %, es 33.1 %.', { b2: 0, b3: 133.1, r: '1.1 · 1.1 · 1.1 ≈ 1.33' }],
        ['La salida es siempre la misma: escribe los factores y multiplícalos.', { t: 'factores multiplicados' }],
      ], 'En cadena, los factores se multiplican; nunca se suman los porcentajes.', 196),
      casillas('Corrige con factores (empieza en 100).', [['$\\text{sube }10\\,\\%\\text{ y }10\\,\\%$', '121'], ['$\\text{baja }30\\,\\%\\text{ y sube }30\\,\\%$', '91']], ['121', '91', '120', '100', '130'],
        'Multiplica 1.1 · 1.1 y 0.7 · 1.3.', '1.21 y 0.91.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un celular de **100 mil** baja **20 %** y después sube **10 %**. Mueve el precio final.', { dib: escalones, v: { b0: 100, b1: 80, b2: 0, b3: 0, esc: 0.9, t: 'baja 20 % y sube 10 %', r: '' }, alto: 250,
        manijas: [sl('b2', 0, 120, 'precio final')], metas: { b2: 88 }, pista: 'Multiplica 100 por 0.8 y luego por 1.1.' }, '100 · 0.8 · 1.1 = 88 mil.')],
  ], 'Cambios en cadena: se multiplican los factores. Subir y bajar lo mismo no deja igual.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-12', {
    'Parte con parte, parte con el todo': ['rz-parte-todo'], 'La misma razón, más grande': ['rz-receta-jugo', 'rz-razon-equiv'],
    'Razón unitaria: el precio de uno': ['rz-precio-unidad', 'rz-compara-ofertas'], 'Escalas: mapas y planos': ['rz-escala-mapa', 'rz-plano-casa'], 'Ahora sí, un problema': ['rz-tiro-jarra'],
  });
  reparte('alg-12e', {
    'Productos cruzados': ['rz-balanza-prop', 'rz-cruzados'], 'Directamente proporcionales': ['rz-tabla-directa', 'rz-recta-origen'],
    'Inversamente proporcionales': ['rz-tabla-inversa', 'rz-llaves-tanque'], 'El cuarto proporcional en la vida': ['rz-sombras'], 'Ahora sí, un problema': ['rz-tiro-balanza'],
  });
  reparte('alg-12f', {
    'Regla de tres directa': ['rz-unidad-camino', 'rz-gasolina'], 'Regla de tres inversa': ['rz-pintores', 'rz-viaje-bus'], 'Directa o inversa: decidir antes': ['rz-raciones'],
    'Regla de tres compuesta': ['rz-costureras', 'rz-compuesta-factores'], 'Ahora sí, un problema': ['rz-tiro-tres'],
  });
  reparte('alg-13', {
    'Porcentaje y fracción': ['rz-porc-fraccion', 'rz-pinta-cien'], 'El porcentaje de una cantidad': ['rz-ahorro-porc', 'rz-tanque-porc'], 'De cabeza: 10 %, 25 % y 50 %': ['rz-cabeza'],
    'Qué porcentaje es': ['rz-bus-sillas'], 'Hallar el total': ['rz-hallar-total'], 'Ahora sí, un problema': ['rz-tiro-cien'],
  });
  reparte('alg-13c', {
    'Descuentos': ['rz-etiqueta-desc'], 'Un solo factor': ['rz-factor'], 'IVA y propina': ['rz-iva', 'rz-propina'], 'Volver al precio de antes': ['rz-precio-original', 'rz-quita-iva'],
    'Cuánto cambió en porcentaje': ['rz-cuanto-subio'], 'Ahora sí, un problema': ['rz-tiro-factor'],
  });
  reparte('alg-13d', {
    'Los factores se multiplican': ['rz-dos-escalones', 'rz-factor-total'], 'Subir y bajar no se cancelan': ['rz-cadena'], 'El mismo cambio, varias veces': ['rz-repite', 'rz-depreciacion'],
    'Dos descuentos seguidos': ['rz-dos-descuentos'], 'Volver al valor de antes': ['rz-vuelve'], 'Ahora sí, un problema': ['rz-tiro-sucesivos'],
  });
}
;
//#archivo js/explora-ari-potencias.js
// Aritmética · «Potenciación y radicación» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Reemplaza las de js/explora-alg-mundos-3-5.js (se cargan antes).
// Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const cl = x => Math.min(1, Math.max(0, x || 0));
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = n => String(n).split('').map(c => SUP[c] || c).join('');
  const val = (b, e) => (e >= 0 ? `${b ** e}` : `1/${b ** -e}`);
  const primos = n => { const f = []; let m = n; for (let d = 2; d * d <= m; d++) while (m % d === 0) { f.push(d); m /= d; } if (m > 1) f.push(m); return f; };
  const pie = (K, v, y) => K.t(170, 22, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');
  const lado = (K, v) => K.t(255, 64, v.t || '', 'ta') + K.t(255, 104, v.r || '', 'b');
  const ficha = (K, x, y, t, cls = 'fc', r = 11) => K.c(x, y, r, cls) + K.t(x, y + 4, t, 's');
  const radical = (K, x0, x1, y, h) => K.pl([[x0 - 18, y + h * 0.55], [x0 - 12, y + h * 0.45], [x0 - 6, y + h], [x0, y], [x1, y]], 'gr');

  // La hoja que se dobla. v { n: dobleces, abre: 0 doblada · 1 abierta, t, r }
  const hoja = (v, K) => {
    const n = N(v.n), a = cl(v.abre), cols = 2 ** Math.ceil(n / 2), filas = 2 ** Math.floor(n / 2), x0 = 50, y0 = 36, W = 240, H = 110, w = W / cols, h = H / filas;
    let s = pie(K, v, 172) + K.r(x0, y0, W, H, 'fn d', 4) + K.r(x0, y0, w + (W - w) * a, h + (H - h) * a, 'fa', 2);
    let g = '';
    for (let i = 1; i < cols; i++) g += K.l(x0 + i * w, y0, x0 + i * w, y0 + H, 'lm');
    for (let i = 1; i < filas; i++) g += K.l(x0, y0 + i * h, x0 + W, y0 + i * h, 'lm');
    s += K.f(a, g);
    if (a < 0.5) for (const i of rango(Math.min(2 ** n, 16))) s += K.l(x0 + 3, y0 + h + 4 + i * 2.2, x0 + w - 3, y0 + h + 4 + i * 2.2, 'lm');
    return s;
  };
  // Cajas dentro de cajas. v { k: cuántas en cada nivel, niv: 1, 2 o 3 niveles, t, r }
  const cajas = (v, K) => {
    const k = Math.max(1, N(v.k)), bw = Math.min(70, 300 / k - 8), niv = v.niv || 1;
    let h = pie(K, v, 176);
    for (const i of rango(k)) {
      const x = 170 + (i - (k - 1) / 2) * (bw + 8) - bw / 2;
      h += K.r(x, 40, bw, 112, 'fn gr', 6);
      for (const j of rango(k)) {
        const y = 46 + j * (100 / k), hh = 100 / k - 6;
        h += K.f(niv - 1, K.r(x + 6, y, bw - 12, hh, 'fc', 4));
        for (const q of rango(k)) h += K.f(niv - 2, K.c(x + 6 + (q + 0.5) * (bw - 12) / k, y + hh / 2, Math.min(6, (bw - 12) / k / 2 - 1), 'fa'));
      }
    }
    return h;
  };
  // Baldosas en cuadrado y, si c > 0, un cubo de s × s × c. v { s, c, t, r }
  const baldosas = (v, K) => {
    const s = Math.max(1, N(v.s)), c = N(v.c || 0), S = Math.min(110, s * 24), u = S / s, x0 = c > 0 ? 30 : 170 - S / 2, y0 = 40 + (110 - S) / 2;
    let h = pie(K, v, 178) + K.r(x0, y0, S, S, 'fa', 2);
    for (let i = 1; i < s; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
    if (c > 0) h += K.caja([255, 152], Math.min(14, 104 / (0.8 * s + c)), s, s, c, 'fg', true);
    return h;
  };
  // Factores en fila, con o sin signo. v { n, neg (1 = base negativa entre paréntesis), fuera (1 = menos afuera), k (multiplicados), b, t, r }
  const signos = (v, K) => {
    const n = N(v.n), k = N(v.k), neg = N(v.neg), b = N(v.b) || 2, w = Math.min(64, 280 / Math.max(n, 1));
    let h = pie(K, v, 164);
    const X = i => 170 + (i - (n - 1) / 2) * w;
    for (const i of rango(n)) h += K.r(X(i) - w / 2 + 3, 56, w - 6, 34, neg ? 'ff' : 'fa', 6) + K.t(X(i), 78, neg ? `(−${b})` : `${b}`, 's');
    if (N(v.fuera) && n) h += K.t(X(0) - w / 2 - 12, 80, '−', 'B tf');
    if (neg) {
      for (let i = 0; i + 1 < Math.min(k, n); i += 2) h += K.pl([[X(i), 96], [X(i), 104], [X(i + 1), 104], [X(i + 1), 96]], 'lo') + K.t((X(i) + X(i + 1)) / 2, 124, '+', 'b to');
      if (k >= n && n % 2) h += K.t(X(n - 1), 124, '−', 'b tf');
    }
    return h;
  };
  // Escalera de potencias. v { b, hi, lo, k: escalón marcado, ver: desde qué exponente se ven los valores, t, r }
  const escalera = (v, K) => {
    const b = N(v.b), hi = N(v.hi), lo = N(v.lo), n = hi - lo + 1, w = 300 / n, Y = i => 46 + i * 12, k = N(v.k), ver = N(v.ver);
    let h = pie(K, v, 180);
    for (const i of rango(n)) {
      const e = hi - i, x = 20 + i * w;
      h += K.r(x, Y(i), w - 1, 156 - Y(i), e === k ? 'fn gr' : 'fc', 3) + K.t(x + w / 2, Y(i) + 13, `${b}${sup(e)}`, 's');
      h += K.t(x + w / 2, Y(i) - 4, e >= ver ? val(b, e) : '?', e === k ? 's ta' : e >= ver ? 's' : 's tm');
    }
    h += K.pl(rango(n).map(i => [20 + (i + 0.5) * w, Y(i) - 18]), 'lm');
    const i = hi - k;
    if (i >= 0 && i < n - 1) h += K.ar(20 + (i + 0.6) * w, 164, 20 + (i + 1.4) * w, 164, 'lo');
    return h;
  };
  // Árbol que se ramifica. v { k: ramas por nudo, n: niveles (puede ser fraccionario mientras crece), t, r }
  const arbol = (v, K) => {
    const k = Math.max(1, N(v.k)), L = Math.max(0, v.n || 0), Y = l => 158 - l * 22, X = (l, i) => 20 + (i + 0.5) * 300 / k ** l;
    let h = pie(K, v, 184) + K.l(20, 160, 320, 160, 'lm') + K.c(170, 158, 4, 'fk');
    for (let l = 1; l <= Math.ceil(L); l++) {
      const q = Math.min(1, L - (l - 1));
      for (const i of rango(k ** l)) {
        const a = [X(l - 1, Math.floor(i / k)), Y(l - 1)], b = [X(l, i), Y(l)];
        h += K.l(a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, 'lg');
      }
    }
    const f = Math.floor(L);
    if (f >= 1 && k ** f <= 81) for (const i of rango(k ** f)) h += K.c(X(f, i), Y(f) - 3, Math.min(4, 120 / k ** f), 'fa');
    return h;
  };
  // Filas de factores: producto (q = 0) o cociente con tachones (q = 1). v { a, c, q, tacha, b, t, r }
  const tren = (v, K) => {
    const a = N(v.a), c = N(v.c), b = v.b ?? 3;
    let h = pie(K, v, 170);
    if (!N(v.q)) {
      const T = a + c, u = Math.min(32, 300 / Math.max(T, 1)), x0 = 170 - T * u / 2;
      h += K.l(10, 120, 330, 120, 'lm');
      for (const i of rango(T)) h += K.r(x0 + i * u + 1, 72, u - 2, 34, i < a ? 'fa' : 'fg', 5) + K.t(x0 + (i + 0.5) * u, 94, b, 's') + K.c(x0 + (i + 0.3) * u, 113, 4, 'fk') + K.c(x0 + (i + 0.7) * u, 113, 4, 'fk') + (i ? K.l(x0 + i * u - 2, 100, x0 + i * u + 2, 100, 'gr') : '');
      if (a) h += K.t(x0 + a * u / 2, 62, `${b}${sup(a)}`, 's ta');
      if (c) h += K.t(x0 + (a + c / 2) * u, 62, `${b}${sup(c)}`, 's tg');
      return h;
    }
    const u = 30, M = Math.max(a, c, 1), x0 = 170 - M * u / 2;
    h += K.l(x0 - 6, 96, x0 + M * u + 6, 96, 'gr');
    for (const i of rango(a)) h += K.r(x0 + i * u + 2, 58, u - 4, 32, 'fa', 5) + K.t(x0 + (i + 0.5) * u, 79, b, 's');
    for (const i of rango(c)) h += K.r(x0 + i * u + 2, 102, u - 4, 32, 'fg', 5) + K.t(x0 + (i + 0.5) * u, 123, b, 's');
    let x = '';
    for (const i of rango(Math.min(a, c))) x += K.l(x0 + i * u + 2, 138, x0 + i * u + u - 2, 54, 'lf gr');
    return h + K.f(cl(v.tacha), x);
  };
  // Paquetes: c cajas de a factores b; la caja dice `et` o bᵃ. v { c, a, b, abre, et, t, r }
  const paq = (v, K) => {
    const c = Math.max(1, N(v.c)), a = N(v.a), ab = cl(v.abre), bw = Math.min(70, 300 / c - 8);
    let h = pie(K, v, 168);
    for (const i of rango(c)) {
      const x = 170 + (i - (c - 1) / 2) * (bw + 8) - bw / 2, cu = Math.min(20, (bw - 6) / Math.min(Math.max(a, 1), 3));
      h += K.r(x, 50, bw, 80, 'fn gr', 6) + K.f(1 - ab * 2, K.t(x + bw / 2, 96, v.et || `${v.b}${sup(a)}`, 'b'));
      for (const j of rango(a)) h += K.f(ab * 2 - 1, ficha(K, x + 3 + (bw - 6 - cu * Math.min(a, 3)) / 2 + cu * (j % 3 + 0.5), 66 + Math.floor(j / 3) * 24, v.b, 'fa', Math.min(9, cu / 2 - 0.5)));
    }
    return h;
  };
  // El exponente reparte: n copias de (num · l) se reacomodan. v { n, num, l, f, t, r }
  const grupos = (v, K) => {
    const n = Math.max(1, N(v.n)), f = cl(v.f), W = 96, x0 = 170 - n * W / 2;
    let h = pie(K, v, 178);
    for (const i of rango(n)) {
      const gx = x0 + i * W, y = 66 + 54 * f;
      h += K.f(1 - f, K.r(gx + 6, 44, W - 12, 44, 'fn gr', 8));
      h += ficha(K, gx + 30 + (60 + i * 34 - gx - 30) * f, y, v.num, 'fa', 13) + ficha(K, gx + 66 + (204 + i * 34 - gx - 66) * f, y, v.l, 'fg', 13);
    }
    return h + K.f(f, K.t(60 + (n - 1) * 17, 154, `${v.num}${sup(n)}`, 's ta') + K.t(204 + (n - 1) * 17, 154, `${v.l}${sup(n)}`, 's tg'));
  };
  // (a + b)² como cuadrado de baldosas. v { a, b, rej, rect, t, r }
  const binomio = (v, K) => {
    const a = Math.max(1, N(v.a)), b = Math.max(1, N(v.b)), n = a + b, S = 140, u = S / n, x0 = 24, y0 = 34, A = a * u, re = cl(v.rect);
    let h = K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A, y0 + A, S - A, S - A, 'fg', 2) + K.r(x0 + A, y0, S - A, A, 'fc', 2) + K.r(x0, y0 + A, A, S - A, 'fc', 2);
    h += K.f(re, K.r(x0 + A, y0, S - A, A, 'fk', 2) + K.r(x0, y0 + A, A, S - A, 'fk', 2) + K.t(x0 + A + (S - A) / 2, y0 + A / 2 + 5, a * b, 's') + K.t(x0 + A / 2, y0 + A + (S - A) / 2 + 5, a * b, 's'));
    let g = '';
    for (let i = 1; i < n; i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + S, 'lr') + K.l(x0, y0 + i * u, x0 + S, y0 + i * u, 'lr');
    return h + K.f(cl(v.rej), g) + K.t(x0 + A / 2, y0 + A / 2 + 5, a * a, 's') + K.t(x0 + A + (S - A) / 2, y0 + A + (S - A) / 2 + 5, b * b, 's') + lado(K, v);
  };
  // Torre de factores, con los de arriba tachados. v { n, x: tachados, g: tamaño de cada grupo de color, t, r }
  const torre = (v, K) => {
    const n = Math.max(0, v.n || 0), x = N(v.x || 0), u = Math.min(9, 130 / Math.max(n, 12)), g = v.g || 1;
    let h = K.l(60, 164, 200, 164, 'lm');
    for (const i of rango(Math.ceil(n))) {
      const tach = i >= N(n) - x;
      h += K.f(Math.min(1, n - i), K.r(100, 164 - (i + 1) * u, 60, u - 1.5, tach ? 'fc' : Math.floor(i / g) % 2 ? 'fg' : 'fa', 2) + (tach ? K.l(94, 164 - (i + 0.5) * u, 166, 164 - (i + 0.5) * u, 'lf') : ''));
    }
    return h + lado(K, v);
  };
  // El lote cuadrado. v { s: lado, rej, m: lado más grande del dibujo, t, r }
  const lote = (v, K) => {
    const s = Math.max(0, v.s || 0), u = 130 / (v.m || 10), L = s * u, x0 = 30, y0 = 30;
    let h = K.r(x0, y0, L, L, 'fg', 2) + K.r(x0, y0, L, L, 'fn d', 2), g = '';
    for (let i = 1; i < N(s); i++) g += K.l(x0 + i * u, y0, x0 + i * u, y0 + L, 'lr') + K.l(x0, y0 + i * u, x0 + L, y0 + i * u, 'lr');
    if (s >= 0.5) h += K.t(x0 + L / 2, y0 + L + 16, `${N(s)} m`, 's');
    return h + K.f(cl(v.rej), g) + lado(K, v);
  };
  // La recta con los cuadrados perfectos encima. v { hi, k: tramo marcado (−1 ninguno), sq, n, pt, t, r }
  const recta = (v, K) => {
    const hi = N(v.hi) || 10, u = 280 / hi, X = x => 30 + x * u, k = N(v.k);
    let h = pie(K, v, 172) + K.l(22, 96, 318, 96, 'gr');
    for (let i = 0; i <= hi; i++) h += K.l(X(i), 88, X(i), 104, '') + K.t(X(i), 122, i, 's');
    if (k >= 0) h += K.r(X(k), 82, u, 28, 'fn gr', 6);
    h += K.f(cl(v.sq), rango(hi + 1).map(i => K.t(X(i), 74, i * i, 's tm')).join(''));
    if (v.n) h += K.f(cl(v.pt), K.c(X(Math.sqrt(v.n)), 96, 5, 'fo') + K.t(X(Math.sqrt(v.n)), 144, `√${v.n}`, 's to'));
    return h;
  };
  // Ladrillos de largo √rad y una viga de √n. v { rad, k, n, esc: píxeles por unidad, t, r }
  const ladr = (v, K) => {
    const r = N(v.rad), k = Math.max(0, v.k || 0), sc = v.esc || 40, w = Math.sqrt(r) * sc;
    let h = pie(K, v, 168) + K.l(20, 48, 320, 48, 'lm');
    for (let i = 0; i <= Math.min(Math.ceil(k), 300 / w); i++) h += K.l(20 + i * w, 42, 20 + i * w, 52, 'lm');
    for (const i of rango(Math.ceil(k))) h += K.f(Math.min(1, k - i), K.r(20 + i * w + 1, 56, w - 2, 28, i % 2 ? 'fa' : 'fg', 3) + (w > 26 ? K.t(20 + (i + 0.5) * w, 75, `√${r}`, 's') : ''));
    if (v.n >= 1) h += K.r(20, 102, Math.sqrt(v.n) * sc, 24, 'fk', 3) + K.t(26, 119, `√${N(v.n)}`, 's', 'start');
    return h;
  };
  // Factores primos dentro de la raíz; las parejas salen. v { n, sale, t, r }
  const rad = (v, K) => {
    const n = N(v.n), f = primos(n), s = cl(v.sale), items = [];
    for (let i = 0; i < f.length;) { if (f[i] === f[i + 1]) { items.push([f[i], true]); i += 2; } else { items.push([f[i], false]); i++; } }
    let h = pie(K, v, 166) + radical(K, 110, 320, 56, 46), x = 128, o = 0;
    for (const [q, par] of items) {
      if (par) { const ox = 40 + o++ * 30; h += ficha(K, x + (ox - x) * s, 80 - Math.sin(Math.PI * s) * 24, q, 'fa') + K.f(1 - s, ficha(K, x + 26, 80, q, 'fa')); x += 60; }
      else { h += ficha(K, x, 80, q, 'fg'); x += 34; }
    }
    return h;
  };
  // Rectángulo de √p por √q y el cuadrado de la misma área. v { p, q, f, lp, lq, t, r }
  const rect = (v, K) => {
    const sc = 30, W = Math.sqrt(v.q) * sc, H = Math.sqrt(v.p) * sc, f = cl(v.f), S = Math.sqrt(v.p * v.q) * 22;
    let h = pie(K, v, 182) + K.r(50, 50, W, H, 'fa', 2) + K.t(50 + W / 2, 44, v.lq || `√${N(v.q)}`, 's ta') + K.t(44, 50 + H / 2 + 4, v.lp || `√${N(v.p)}`, 's tg', 'end');
    h += K.l(50, 58 + H, 50 + W, 58 + H, 'lm') + K.l(50, 54 + H, 50, 62 + H, 'lm') + K.l(50 + W, 54 + H, 50 + W, 62 + H, 'lm') + K.l(50, 50 + H, 50 + W, 50, 'lr');
    return h + K.f(f, K.ar(56 + W, 50 + H / 2, 194, 50 + S / 2, 'lo') + K.r(200, 50, S, S, 'fg', 2) + K.t(200 + S / 2, 44, 'misma área', 's tm'));
  };
  // El conjugado: el cuadrado de √a menos el de √b se reacomoda en un rectángulo. v { a, b, f, t, r }
  const conj = (v, K) => {
    const sc = 90 / Math.sqrt(v.a), A = 90, B = Math.sqrt(v.b) * sc, f = cl(v.f), x0 = 24, y0 = 40;
    let h = pie(K, v, 178) + K.r(x0, y0, A, A, 'fa', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fc', 2) + K.r(x0 + A - B, y0 + A - B, B, B, 'fn d', 2);
    h += K.t(x0 + A / 2, y0 - 6, `√${N(v.a)}`, 's ta') + K.t(x0 + A - B / 2, y0 + A + 14, `√${N(v.b)}`, 's tm');
    h += K.l(x0 + A - B, y0, x0 + A - B, y0 + A - B, 'lr') + K.ar(x0 + A + 6, y0 + (A - B) / 2, 144, 58 + (A - B) / 2, 'lo');
    return h + K.f(f, K.r(150, 58, A + B, A - B, 'fa', 2) + K.t(150 + (A + B) / 2, 52, `√${N(v.a)} + √${N(v.b)}`, 's') + K.t(150, 58 + A - B + 16, `alto √${N(v.a)} − √${N(v.b)}`, 's', 'start'));
  };
  // Dos barras: la cuenta bien hecha y la del error (pueden ser negativas). v { a, b, la, lb, t, r }
  const barras2 = (v, K) => {
    const M = Math.max(Math.abs(v.a || 0), Math.abs(v.b || 0), 1e-9), s = 140 / M;
    const bar = (y, x, cls) => (x >= 0 ? K.r(170, y, x * s, 26, cls, 3) : K.r(170 + x * s, y, -x * s, 26, cls, 3));
    return pie(K, v, 178) + K.l(170, 40, 170, 150, 'lm') + bar(58, v.a || 0, 'fo') + K.t(170, 52, v.la || '', 's to') + bar(118, v.b || 0, 'ff') + K.t(170, 112, v.lb || '', 's tf');
  };
  const sl = (k, min, max, et) => ({ k, min, max, paso: 1, et });
  const mira = (dib, texto, v, momentos, idea, alto = 190) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);

  // ============================================================================================= 1 · potencias y exponentes
  xpLec('alg-21a', [
    ['Desde cero: doblar una hoja',
      mira(hoja, 'Toma una hoja de papel, dóblala por la mitad y cuenta las **capas** cada vez.', { n: 0, abre: 0, t: '', r: '' }, [
        ['Sin doblar, la hoja es una sola capa de papel.', { t: 'sin doblar', r: '1 capa' }],
        ['Un doblez por la mitad: ahora hay dos capas, una encima de la otra.', { n: 1, t: '1 doblez', r: '2 capas' }],
        ['Otro doblez: cada una de las dos capas se vuelve dos. Son cuatro.', { n: 2, t: '2 dobleces', r: '2 · 2 = 4 capas' }],
        ['Un tercer doblez duplica otra vez: ocho capas.', { n: 3, t: '3 dobleces', r: '2 · 2 · 2 = 8' }],
        ['Con cuatro dobleces son dieciséis. Al abrir la hoja se ven los rectángulos.', { n: 4, abre: 1, t: '4 dobleces, abierta', r: '2 · 2 · 2 · 2 = 16' }],
        ['Multiplicar el 2 cuatro veces se escribe corto: un 2 con un 4 pequeño arriba.', { r: '2⁴ = 16' }],
      ], 'Cada doblez multiplica las capas por 2: cuatro dobleces son 2⁴ = 16.'),
      xpHaz('dibujo', 'Dobla la hoja hasta que tenga **8** capas.', { dib: hoja, v: { n: 0, abre: 0, t: '', r: '' }, alto: 240,
        manijas: [sl('n', 0, 6, 'dobleces')], metas: { n: 3 }, pista: 'Cada doblez duplica: 1, 2, 4… cuenta las veces.' }, 'Tres dobleces: 2 · 2 · 2 = 2³ = 8 capas.')],
    ['Base y exponente',
      mira(cajas, 'Una **potencia** es una multiplicación de factores iguales, escrita en corto.', { k: 2, niv: 1, t: '', r: '' }, [
        ['Una viajera lleva 2 maletas.', { t: '2 maletas', r: '2' }],
        ['Dentro de cada maleta hay 2 bolsos: 2 · 2 = 4 bolsos.', { niv: 2, t: 'bolsos en las maletas', r: '2 · 2 = 4' }],
        ['Y dentro de cada bolso, 2 estuches: 2 · 2 · 2 = 8 estuches.', { niv: 3, t: 'estuches en los bolsos', r: '2 · 2 · 2 = 8' }],
        ['El 2 que se repite se llama base. Se escribe grande.', { r: 'base: 2' }],
        ['Cuántas veces se repite se llama exponente. Va pequeño, arriba a la derecha.', { r: 'exponente: 3, o sea 2³' }],
        ['Se lee «dos a la tres» o «dos al cubo». Ojo: 2³ = 8, no 2 · 3 = 6.', { r: '2³ = 8' }],
      ], 'Base: el factor que se repite. Exponente: cuántas veces se repite.'),
      xpHaz('casillas', 'Escribe cada multiplicación como **potencia**.', { filas: [{ tex: '$6 \\cdot 6 \\cdot 6 \\cdot 6$', r: '6⁴' }, { tex: '$10 \\cdot 10 \\cdot 10$', r: '10³' }], fichas: ['6⁴', '4⁶', '10³', '30', '24'], pista: 'Cuenta cuántas veces aparece el factor: ese número es el exponente.' }, 'El factor es la base; las veces, el exponente.')],
    ['Cuadrados y cubos',
      mira(baldosas, '¿Por qué se dice «al cuadrado» y «al cubo»? Por las **baldosas** y los **cubitos**.', { s: 1, c: 0, t: '', r: '' }, [
        ['Un piso cuadrado de 3 baldosas de lado.', { s: 3, t: 'lado 3', r: '3 filas de 3' }],
        ['Tiene 3 filas de 3: 3 · 3 = 9 baldosas. Eso es 3², «tres al cuadrado».', { r: '3² = 9' }],
        ['Si el lado es 4, son 4 · 4 = 16 baldosas: 4².', { s: 4, t: 'lado 4', r: '4² = 16' }],
        ['Ahora apilamos capas iguales sobre un piso de 3 por 3: una caja de cubitos.', { s: 3, c: 1, t: 'una capa de 9', r: '9 cubitos' }],
        ['Con 3 capas de 9, el cubo tiene 3 · 3 · 3 = 27 cubitos. Eso es 3³.', { c: 3, t: '3 capas', r: '3³ = 27' }],
        ['El área multiplica el lado dos veces; el volumen, tres veces.', { r: 'lado² y arista³' }],
      ], 'Cuadrado: lado · lado = lado². Cubo: arista · arista · arista = arista³.'),
      xpHaz('dibujo', 'Arma un cubo de **2** cubitos por arista: pon el lado del piso y las capas.', { dib: baldosas, v: { s: 1, c: 0, t: '', r: '' }, alto: 268,
        manijas: [sl('s', 1, 6, 'lado del piso'), sl('c', 0, 6, 'capas')], metas: { s: 2, c: 2 }, pista: 'Un cubo tiene tantas capas como cubitos por lado.' }, '2 · 2 · 2 = 2³ = 8 cubitos.')],
    ['El signo y los paréntesis',
      mira(signos, 'Con números negativos, los **paréntesis** deciden qué se repite.', { n: 0, neg: 1, fuera: 0, k: 0, b: 2, t: '', r: '' }, [
        ['(−2)⁴ repite el −2 cuatro veces, porque está entre paréntesis.', { n: 4, t: '(−2)⁴', r: '(−2)(−2)(−2)(−2)' }],
        ['Menos por menos da más: cada pareja de negativos da positivo.', { k: 4, r: '(+4) · (+4) = 16' }],
        ['Sin paréntesis, en −2⁴ el exponente toca solo al 2, y el menos se pone al final.', { neg: 0, fuera: 1, k: 0, t: '−2⁴', r: '−(2 · 2 · 2 · 2) = −16' }],
        ['Con exponente impar, (−2)³: una pareja se cancela y un negativo queda solo.', { neg: 1, fuera: 0, n: 3, k: 3, t: '(−2)³', r: '(+4) · (−2) = −8' }],
        ['Regla: base negativa con exponente par da positivo; con impar, negativo.', { t: 'par: más · impar: menos', r: '(−2)⁴ = 16 · (−2)³ = −8' }],
        ['Con la base −1 se ve claro: (−1)¹⁰⁰ = 1 y (−1)¹⁰¹ = −1. Solo importa si el exponente es par.', { t: 'base −1', r: '(−1)¹⁰⁰ = 1 · (−1)¹⁰¹ = −1' }],
      ], 'El exponente toca solo lo que tiene pegado; un paréntesis incluye el signo.'),
      xpHaz('casillas', 'Pon el **valor** de cada potencia.', { filas: [{ tex: '$(-4)^2$', r: '16' }, { tex: '$-4^2$', r: '−16' }, { tex: '$(-1)^7$', r: '−1' }], fichas: ['16', '−16', '−1', '1', '8'], pista: 'Mira si el menos está dentro del paréntesis y si el exponente es par o impar.' }, 'Con paréntesis se eleva el signo; sin paréntesis, no.')],
    ['Exponente 1 y exponente 0',
      mira(escalera, 'Una **escalera de potencias** de 2: cada escalón hacia abajo divide entre 2.', { b: 2, hi: 4, lo: -3, k: 4, ver: 1, t: '', r: '' }, [
        ['Arriba está 2⁴ = 16. Un escalón abajo, 2³ = 8: se dividió entre 2.', { k: 3, t: 'bajar = dividir entre 2', r: '16 ÷ 2 = 8' }],
        ['Seguimos: 2² = 4 y 2¹ = 2. Con exponente 1 queda la base sola.', { k: 1, r: '2¹ = 2' }],
        ['Un escalón más: 2 ÷ 2 = 1. Ese escalón es 2⁰.', { k: 0, ver: 0, r: '2⁰ = 1' }],
        ['No es cero: el exponente 0 dice que no hay factores, y queda el 1 de partida.', { r: '2⁰ = 1, no 0' }],
        ['Pasa con cualquier base distinta de cero: 9⁰ = 1 y 100⁰ = 1.', { t: 'cualquier base', r: 'a⁰ = 1' }],
        ['El caso 0⁰ queda por fuera: bajar desde 0¹ = 0 obligaría a dividir entre cero.', { t: 'el caso 0⁰', r: 'sin valor en esta lección' }],
      ], 'Exponente 1: la base sola. Exponente 0: siempre 1.'),
      xpHaz('casillas', 'Completa con lo que vale cada una.', { filas: [{ tex: '$12^1$', r: '12' }, { tex: '$12^0$', r: '1' }, { tex: '$0^4$', r: '0' }], fichas: ['12', '1', '0', '120', '4'], pista: 'Exponente 1 deja la base; exponente 0 deja 1; cero por cero da cero.' }, '12¹ = 12, 12⁰ = 1 y 0⁴ = 0.')],
    ['Exponente negativo',
      mira(escalera, '¿Y si seguimos **bajando** después de 2⁰? Aparecen los exponentes negativos.', { b: 2, hi: 4, lo: -3, k: 0, ver: 0, t: '', r: '' }, [
        ['Desde 2⁰ = 1 bajamos: 1 ÷ 2 es un medio. Ese escalón es 2⁻¹.', { k: -1, ver: -1, r: '2⁻¹ = 1/2' }],
        ['Otro escalón: un medio entre 2 es un cuarto. 2⁻² = 1/4.', { k: -2, ver: -2, r: '2⁻² = 1/4' }],
        ['Y 2⁻³ = 1/8: un octavo, como partir una arepa en 8 pedazos.', { k: -3, ver: -3, r: '2⁻³ = 1/8' }],
        ['Fíjate: 1/8 es 1 entre 2³. El signo menos manda la potencia abajo.', { r: '2⁻³ = 1/2³' }],
        ['Un exponente negativo no da un número negativo: da un pedazo pequeño.', { t: 'negativo no es menor que cero', r: '2⁻³ es positivo' }],
        ['Con base 10 pasa igual: 10⁻² = 1/100 = 0.01, como un centavo de cada peso.', { b: 10, hi: 2, lo: -3, k: -2, ver: -3, t: 'en la escalera de 10', r: '10⁻² = 0.01' }],
      ], 'a⁻ⁿ = 1/aⁿ: el exponente negativo da el recíproco de la potencia.'),
      xpHaz('dibujo', 'En la escalera de **10**, lleva la marca al escalón que vale $\\tfrac{1}{1000}$.', { dib: escalera, v: { b: 10, hi: 3, lo: -3, k: 3, ver: 1, t: 'cada escalón abajo: ÷ 10', r: '' }, alto: 244,
        manijas: [sl('k', -3, 3, 'escalón')], metas: { k: -3 }, pista: 'Cada escalón abajo divide entre 10: 10, 1, 1/10…' }, '10⁻³ = 1/10³ = 1/1000.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro tropiezos típicos con las potencias. Míralos una vez para **no caer** en ellos.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: confundir 3⁴ con 3 · 4. Uno es 81 y el otro, 12.', { a: 81, b: 12, la: '3⁴ = 81', lb: '3 · 4 = 12', t: 'repetir no es multiplicar por' }],
        ['Error 2: creer que 5⁰ es 0. Bajando la escalera, 5⁰ = 1.', { a: 1, b: 0, la: '5⁰ = 1', lb: '0 está mal', t: 'exponente cero' }],
        ['Error 3: creer que 4⁻¹ es negativo. Es un cuarto, mayor que cero.', { a: 0.25, b: -4, la: '4⁻¹ = 1/4', lb: '−4 está mal', t: 'exponente negativo' }],
        ['Error 4: olvidar el paréntesis. (−6)² = 36, pero −6² = −36.', { a: 36, b: -36, la: '(−6)² = 36', lb: '−6² = −36', t: 'el paréntesis cuenta' }],
        ['Error 5: cambiar el orden. 2³ = 8 pero 3² = 9: base y exponente no se intercambian.', { a: 8, b: 9, la: '2³ = 8', lb: '3² = 9', t: 'el orden importa' }],
        ['Antes de calcular, pregúntate qué se repite y cuántas veces.', { t: '¿qué se repite?', r: 'base y exponente' }],
      ], 'Repetir no es multiplicar por el exponente; a⁰ = 1; a⁻¹ es un pedazo.'),
      xpHaz('casillas', 'Pon el valor correcto, no el del error.', { filas: [{ tex: '$2^5$', r: '32' }, { tex: '$8^0$', r: '1' }, { tex: '$10^{-1}$', r: '0.1' }], fichas: ['32', '10', '1', '0', '0.1', '−10'], pista: 'Desarma cada potencia: cinco doses, ningún factor y un décimo.' }, '2⁵ = 32, 8⁰ = 1 y 10⁻¹ = 0.1.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un aviso se reenvía: cada persona lo manda a **3** personas nuevas. ¿En cuántas rondas llega a **81** personas nuevas a la vez?', { dib: arbol, v: { k: 3, n: 0, t: '', r: '' }, alto: 244,
        manijas: [sl('n', 0, 5, 'rondas')], metas: { n: 4 }, pista: 'En cada ronda las personas nuevas se multiplican por 3: 3, 9…' }, '3 · 3 · 3 · 3 = 3⁴ = 81: cuatro rondas.')],
  ], 'Una potencia repite un factor: la base se multiplica tantas veces como diga el exponente.');

  // ============================================================================================= 2 · leyes de los exponentes
  xpLec('alg-21b', [
    ['Desde cero: juntar filas de factores',
      mira(tren, 'Una potencia es una **fila de factores** iguales. ¿Qué pasa al juntar dos filas?', { a: 0, c: 0, q: 0, b: 3, t: '', r: '' }, [
        ['Aquí está 3²: una fila con dos factores 3.', { a: 2, t: '3²', r: '3 · 3' }],
        ['Y aquí 3⁴: otra fila con cuatro factores 3.', { c: 4, t: '3² y 3⁴', r: '3 · 3 · 3 · 3' }],
        ['Multiplicarlas es poner una fila detrás de la otra.', { t: '3² · 3⁴', r: '2 + 4 factores' }],
        ['En total hay seis factores 3: el resultado es 3⁶.', { r: '3² · 3⁴ = 3⁶' }],
        ['Con la misma base, los exponentes se suman. La base no cambia.', { t: 'misma base', r: 'aᵐ · aⁿ = aᵐ⁺ⁿ' }],
        ['Otro ejemplo: 3¹ · 3³. Un factor y tres factores son cuatro: 3⁴ = 81.', { a: 1, c: 3, t: '3¹ · 3³', r: '1 + 3 = 4, o sea 3⁴' }],
        ['Con letras es igual: m⁵ · m² = m⁷, aunque no sepamos cuánto vale m.', { t: 'con letras', r: 'm⁵ · m² = m⁷' }],
      ], 'Juntar potencias de la misma base suma los exponentes.'),
      xpHaz('casillas', 'Junta las filas en **una** potencia.', { filas: [{ tex: '$5^2 \\cdot 5^3$', r: '5⁵' }, { tex: '$y \\cdot y^6$', r: 'y⁷' }], fichas: ['5⁵', '5⁶', '25⁵', 'y⁷', 'y⁶'], pista: 'Suma los exponentes; una letra sola tiene exponente 1.' }, '2 + 3 = 5 y 1 + 6 = 7.')],
    ['Dividir: cancelar factores',
      mira(tren, 'Dividir potencias de la misma base es **tachar** factores iguales arriba y abajo.', { a: 5, c: 2, q: 1, tacha: 0, b: 6, t: '', r: '' }, [
        ['6⁵ ÷ 6²: arriba cinco factores 6 y abajo dos.', { t: '6⁵ / 6²', r: 'arriba 5, abajo 2' }],
        ['Cada 6 de abajo se cancela con uno de arriba, porque 6 ÷ 6 = 1.', { tacha: 1, r: 'se tachan 2 parejas' }],
        ['Arriba quedan 5 − 2 = 3 factores: el resultado es 6³.', { r: '6⁵ ÷ 6² = 6³' }],
        ['Si arriba y abajo hay los mismos, se tachan todos y queda 1, que es 6⁰.', { a: 3, c: 3, t: '6³ / 6³', r: '6⁰ = 1' }],
        ['Si sobran abajo, como en 6² ÷ 6⁵, quedan tres abajo: 1/6³ = 6⁻³.', { a: 2, c: 5, t: '6² / 6⁵', r: '2 − 5 = −3' }],
        ['Regla: al dividir con la misma base, exponente de arriba menos el de abajo.', { r: 'aᵐ ÷ aⁿ = aᵐ⁻ⁿ' }],
        ['Comprobación con números: 6⁵ ÷ 6² = 7 776 ÷ 36 = 216, y 6³ también es 216.', { a: 5, c: 2, t: 'comprobación', r: '7 776 ÷ 36 = 216 = 6³' }],
      ], 'Dividir potencias de igual base resta los exponentes: arriba menos abajo.'),
      xpHaz('casillas', 'Divide restando exponentes.', { filas: [{ tex: '$\\tfrac{4^7}{4^3}$', r: '4⁴' }, { tex: '$\\tfrac{y^2}{y^6}$', r: 'y⁻⁴' }], fichas: ['4⁴', '4¹⁰', '1⁴', 'y⁻⁴', 'y⁴', 'y³'], pista: 'Arriba menos abajo, aunque dé negativo.' }, '7 − 3 = 4 y 2 − 6 = −4.')],
    ['Paquetes: potencia de potencia',
      mira(paq, 'A veces una potencia entera se repite: es una **potencia de potencia**.', { c: 1, a: 2, b: 5, abre: 0, t: '', r: '' }, [
        ['(5²)³ son tres paquetes iguales y cada paquete es 5².', { c: 3, t: '(5²)³', r: '5² · 5² · 5²' }],
        ['Abrimos los paquetes: cada uno trae dos factores 5.', { abre: 1, r: '2 + 2 + 2 factores' }],
        ['Tres paquetes de dos factores son 3 · 2 = 6 factores: 5⁶.', { r: '(5²)³ = 5⁶' }],
        ['Con cuatro paquetes de 5³ serían 4 · 3 = 12 factores.', { c: 4, a: 3, abre: 0, t: '(5³)⁴', r: '5³ · 5³ · 5³ · 5³' }],
        ['Al abrirlos: 3 + 3 + 3 + 3 = 12. Se multiplican los exponentes.', { abre: 1, r: '(aᵐ)ⁿ = aᵐ·ⁿ' }],
        ['Ojo: (5³)⁴ no es 5⁷. Los paquetes multiplican exponentes; juntar filas los suma.', { t: 'no confundir', r: '(5³)⁴ = 5¹² y no 5⁷' }],
      ], 'Potencia de una potencia: los exponentes se multiplican.'),
      xpHaz('casillas', 'Escribe como **una** potencia.', { filas: [{ tex: '$(7^4)^2$', r: '7⁸' }, { tex: '$(x^5)^3$', r: 'x¹⁵' }], fichas: ['7⁸', '7⁶', '49⁴', 'x¹⁵', 'x⁸'], pista: 'Cuántos paquetes por cuántos factores en cada uno.' }, '4 · 2 = 8 y 5 · 3 = 15.')],
    ['Repartir el exponente',
      mira(grupos, 'Si dentro del paréntesis hay una **multiplicación**, el exponente le llega a cada factor.', { n: 2, num: '3', l: 'a', f: 0, t: '', r: '' }, [
        ['(3a)² es el paquete 3a escrito dos veces.', { t: '(3a)²', r: '(3a) · (3a)' }],
        ['Se reacomodan: los números con los números y las letras con las letras.', { f: 1, r: '3 · 3 · a · a' }],
        ['Queda 3² · a² = 9a². El exponente llegó a los dos factores.', { r: '(3a)² = 9a²' }],
        ['Con (5b)³: tres copias que se reacomodan en 5 · 5 · 5 · b · b · b.', { n: 3, num: '5', l: 'b', f: 0, t: '(5b)³', r: '' }],
        ['Queda 5³ · b³ = 125b³.', { f: 1, r: '(5b)³ = 125b³' }],
        ['Con fracciones pasa igual: (2/7)² = 2² / 7² = 4/49.', { t: 'en fracciones', r: '(a/b)ⁿ = aⁿ/bⁿ' }],
        ['Pero si adentro hay una suma, como (3 + a)², el exponente no se reparte.', { t: 'solo con multiplicación', r: '(3 + a)² ≠ 9 + a²' }],
      ], 'El exponente de un paréntesis llega a cada factor de adentro.'),
      xpHaz('casillas', 'Reparte el exponente.', { filas: [{ tex: '$(4y)^2$', r: '16y²' }, { tex: '$\\left(\\tfrac{1}{3}\\right)^3$', r: '1/27' }], fichas: ['16y²', '4y²', '8y', '1/27', '1/9', '3/27'], pista: 'Eleva cada factor; en la fracción, arriba y abajo.' }, '4² · y² = 16y² y 1³/3³ = 1/27.')],
    ['Primero la misma base',
      mira(paq, 'Las leyes solo sirven con la **misma base**. A veces hay que cambiar la base primero.', { c: 3, a: 2, b: 2, abre: 0, et: '4', t: '', r: '' }, [
        ['Queremos 4³ · 2⁴, pero las bases son distintas: 4 y 2.', { t: '4³ · 2⁴', r: 'bases distintas' }],
        ['Cada 4 es 2 · 2. Abrimos las tres cajas de 4.', { abre: 1, r: '4 = 2²' }],
        ['Entonces 4³ = (2²)³ = 2⁶: seis factores 2.', { r: '4³ = 2⁶' }],
        ['Ahora sí hay una sola base: 2⁶ · 2⁴ = 2¹⁰.', { r: '2⁶ · 2⁴ = 2¹⁰' }],
        ['Nunca se juntan las bases: 4³ · 2⁴ no es 8⁷.', { t: 'error típico', r: '8⁷ está mal' }],
        ['Otro caso: 27 = 3³, así que 27² · 3 = 3⁶ · 3 = 3⁷.', { t: '27² · 3', r: '= 3⁶ · 3 = 3⁷' }],
        ['Pregunta clave antes de cada ley: ¿las bases ya son iguales? Si no, se descomponen.', { t: 'pregunta clave', r: 'misma base primero' }],
      ], 'Antes de usar una ley, escribe todo con la misma base.'),
      xpHaz('casillas', 'Pasa todo a base **2**.', { filas: [{ tex: '$8$', r: '2³' }, { tex: '$8^2 \\cdot 2$', r: '2⁷' }], fichas: ['2³', '2⁴', '2⁷', '16³', '2⁶'], pista: '8 es 2 · 2 · 2; luego paquetes y juntar.' }, '8 = 2³; 8² = 2⁶ y 2⁶ · 2 = 2⁷.')],
    ['Varias leyes seguidas',
      mira(torre, 'Una cuenta larga son varias leyes, **una por paso**. Las vemos con una torre de factores.', { n: 0, x: 0, g: 3, t: '(a³)² · a² ÷ a⁵', r: '' }, [
        ['Simplifiquemos (a³)² · a² ÷ a⁵ paso a paso.', { t: '(a³)² · a² ÷ a⁵', r: 'torre vacía' }],
        ['Paréntesis primero: dos paquetes de tres son seis factores a.', { n: 6, r: '(a³)² = a⁶' }],
        ['Juntamos a²: dos factores más, la torre llega a ocho.', { n: 8, r: 'a⁶ · a² = a⁸' }],
        ['Dividir entre a⁵ tacha cinco factores de la torre.', { x: 5, r: 'a⁸ ÷ a⁵' }],
        ['Quedan tres: el resultado es a³.', { r: '= a³' }],
        ['Orden: paréntesis, después juntar y al final dividir.', { t: 'una ley por paso', r: 'a³' }],
        ['Comprobación con a = 2: (2³)² · 2² ÷ 2⁵ = 64 · 4 ÷ 32 = 8, que es 2³.', { r: 'con a = 2: 8 = 2³' }],
      ], 'Paso a paso: paréntesis, juntar, dividir.'),
      xpHaz('dibujo', 'Arma la torre de $(b^2)^4$: mueve cuántos factores **b** tiene.', { dib: torre, v: { n: 0, x: 0, g: 2, t: '(b²)⁴', r: '' }, alto: 236,
        manijas: [sl('n', 0, 12, 'factores b')], metas: { n: 8 }, pista: 'Cuatro paquetes de dos factores cada uno.' }, '(b²)⁴ = b⁸: ocho factores.')],
    ['Errores comunes',
      mira(binomio, 'El error más famoso: elevar una **suma** como si fuera una multiplicación.', { a: 2, b: 3, rej: 0, rect: 0, t: '', r: '' }, [
        ['Muchos creen que (2 + 3)² es 2² + 3² = 13.', { t: '(2 + 3)²', r: '¿2² + 3² = 13?' }],
        ['Dibujemos el cuadrado de lado 2 + 3 = 5: tiene 25 baldosas.', { rej: 1, r: '5² = 25' }],
        ['Los cuadrados de 2 y de 3 solo cubren 4 + 9 = 13.', { r: '4 + 9 = 13' }],
        ['Faltan dos rectángulos de 2 · 3 = 6 baldosas cada uno.', { rect: 1, r: '2 · 6 = 12' }],
        ['Completo: 4 + 12 + 9 = 25. Así, (a + b)² = a² + 2ab + b².', { r: '4 + 12 + 9 = 25' }],
        ['Y otro error: 2³ · 2⁴ no es 4⁷. La base se queda: 2⁷.', { t: 'la base no cambia', r: '2³ · 2⁴ = 2⁷' }],
      ], 'Una suma al cuadrado trae dos rectángulos más; al juntar potencias la base no cambia.'),
      xpHaz('casillas', 'Pon el valor correcto de cada una.', { filas: [{ tex: '$(1 + 4)^2$', r: '25' }, { tex: '$1^2 + 4^2$', r: '17' }, { tex: '$3^2 \\cdot 3^3$', r: '3⁵' }], fichas: ['25', '17', '3⁵', '9⁵', '3⁶'], pista: 'En la primera suma adentro antes de elevar; en la última, la base se queda.' }, '5² = 25, 1 + 16 = 17 y 3²⁺³ = 3⁵.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una memoria guarda $2^{20}$ bytes y cada foto ocupa $2^{10}$ bytes. ¿Cuántas fotos caben? Arma la torre del **exponente**.', { dib: torre, v: { n: 0, x: 0, g: 1, t: '2²⁰ ÷ 2¹⁰ = 2^?', r: '' }, alto: 236,
        manijas: [sl('n', 0, 20, 'exponente')], metas: { n: 10 }, pista: 'Dividir potencias de la misma base resta los exponentes.' }, '2²⁰ ÷ 2¹⁰ = 2¹⁰ = 1024 fotos.')],
  ], 'Las leyes cuentan factores: juntar suma, dividir resta y los paquetes multiplican.');

  // ============================================================================================= 3 · raíces y exponentes racionales
  xpLec('alg-22a', [
    ['Desde cero: del área al lado',
      mira(lote, 'Un lote cuadrado mide **49 m²**. ¿Cuánto mide cada lado? Probemos.', { s: 0, rej: 0, m: 10, t: 'área: 49 m²', r: '' }, [
        ['Probamos con lado 5: 5 · 5 = 25 m². Se queda corto.', { s: 5, r: '5² = 25' }],
        ['Con lado 8: 8 · 8 = 64 m². Se pasa.', { s: 8, r: '8² = 64' }],
        ['Con lado 7: 7 · 7 = 49 m². ¡Justo!', { s: 7, rej: 1, r: '7² = 49' }],
        ['Buscar el lado a partir del área se llama sacar la raíz cuadrada.', { r: '√49 = 7' }],
        ['El símbolo √ pregunta: ¿qué número multiplicado por sí mismo da esto?', { t: '√ deshace el cuadrado', r: '√49 = 7' }],
        ['No hay que probar a ciegas: 49 termina en 9, así que el lado termina en 3 o en 7.', { r: 'termina en 3 o en 7' }],
      ], 'La raíz cuadrada convierte el área de un cuadrado en su lado.'),
      xpHaz('dibujo', 'Un patio cuadrado tiene **36 m²**. Mueve su lado.', { dib: lote, v: { s: 1, rej: 0, m: 10, t: 'área: 36 m²', r: '' }, alto: 246,
        manijas: [sl('s', 1, 10, 'lado (m)')], metas: { s: 6 }, pista: 'Busca el número que por sí mismo da 36.' }, '6 · 6 = 36: √36 = 6.')],
    ['Deshacer la potencia',
      mira(baldosas, 'La **raíz** es lo contrario de la potencia: la deshace.', { s: 5, c: 0, t: '', r: '' }, [
        ['5² = 25, entonces √25 = 5. Del área volvemos al lado.', { t: 'cuadrado', r: '√25 = 5' }],
        ['Con cubos: un cubo de 27 cubitos, ¿cuántos van por arista?', { s: 3, c: 3, t: '27 cubitos', r: '? · ? · ? = 27' }],
        ['3 · 3 · 3 = 27: la arista es 3. Eso es la raíz cúbica.', { r: '∛27 = 3' }],
        ['El numerito de la raíz se llama índice: dice cuántos factores iguales se buscan.', { s: 2, c: 2, t: '∛8', r: '2 · 2 · 2 = 8' }],
        ['Si no hay numerito, el índice es 2: es la raíz cuadrada.', { c: 0, t: 'sin numerito: índice 2', r: '√4 = 2' }],
        ['Lo de adentro se llama radicando. En ∛8, el radicando es 8.', { s: 2, c: 2, t: '∛8', r: 'índice 3, radicando 8' }],
      ], 'La raíz de índice n busca n factores iguales que den el radicando.'),
      xpHaz('casillas', 'Deshaz cada potencia.', { filas: [{ tex: '$\\sqrt{49}$', r: '7' }, { tex: '$\\sqrt[3]{1000}$', r: '10' }, { tex: '$\\sqrt[5]{32}$', r: '2' }], fichas: ['7', '10', '2', '24', '333', '16'], pista: 'El índice dice cuántas veces se repite el factor. Comprueba multiplicando.' }, '7² = 49, 10³ = 1000 y 2⁵ = 32.')],
    ['Raíces que no son exactas',
      mira(recta, '¿Qué pasa con √20? No hay un entero que por sí mismo dé 20. Vamos a **acotarla**.', { hi: 10, k: -1, sq: 0, n: 20, pt: 0, t: '', r: '' }, [
        ['Los cuadrados perfectos son 1, 4, 9, 16, 25… Los ponemos sobre la recta.', { sq: 1, t: 'cuadrados perfectos' }],
        ['20 no es un cuadrado perfecto: su raíz no es un número entero.', { t: '√20', r: '20 no está en la lista' }],
        ['20 queda entre 16 y 25, que son 4² y 5².', { k: 4, r: '16 < 20 < 25' }],
        ['Entonces √20 está entre 4 y 5.', { r: '4 < √20 < 5' }],
        ['Más cerca de 4, porque 20 está más cerca de 16: √20 ≈ 4.47.', { pt: 1, r: '√20 ≈ 4.47' }],
        ['Encerrar la raíz entre dos enteros seguidos se llama acotar.', { t: 'acotar', r: '' }],
      ], 'Una raíz inexacta queda entre las raíces de los cuadrados perfectos vecinos.'),
      xpHaz('dibujo', '¿Entre qué enteros está $\\sqrt{30}$? Arrastra el tramo.', { dib: recta, v: { hi: 10, k: 0, sq: 1, n: 0, pt: 0, t: '√30', r: '' }, alto: 186,
        manijas: [{ k: 'k', min: 0, max: 9, paso: 1, en: v => [30 + (v.k + 0.5) * 28, 96], de: x => (x - 30) / 28 - 0.5 }], metas: { k: 5 }, pista: 'Busca los cuadrados perfectos que rodean a 30.' }, '25 < 30 < 36: entre 5 y 6.')],
    ['Índice par y números negativos',
      mira(signos, '¿Tiene raíz un número **negativo**? Depende del índice.', { n: 2, neg: 0, fuera: 0, k: 0, b: 5, t: '', r: '' }, [
        ['5 · 5 = 25. Y también (−5) · (−5) = 25: menos por menos da más.', { neg: 1, k: 2, t: '(−5)²', r: '= 25, positivo' }],
        ['Ningún número real multiplicado por sí mismo da negativo.', { t: '√(−25)', r: 'no existe en los reales' }],
        ['Por acuerdo, √25 es la raíz positiva: √25 = 5.', { neg: 0, k: 0, t: '√25', r: '= 5' }],
        ['Con índice impar sí se puede: (−2)³ = −8.', { n: 3, neg: 1, k: 3, b: 2, t: '(−2)³', r: '= −8' }],
        ['Entonces ∛(−8) = −2: la raíz impar conserva el signo.', { t: '∛(−8)', r: '= −2' }],
        ['Por eso una calculadora marca error con √(−4): ningún número real sirve.', { t: '√(−4)', r: 'error en los reales' }],
      ], 'Índice par: un negativo adentro no tiene raíz real. Índice impar: el signo se conserva.'),
      xpHaz('casillas', 'Pon el resultado, o **no existe**.', { filas: [{ tex: '$\\sqrt[3]{-64}$', r: '−4' }, { tex: '$\\sqrt{-1}$', r: 'no existe' }, { tex: '$\\sqrt[3]{-1000}$', r: '−10' }], fichas: ['−4', 'no existe', '−10', '4', '10', '−1'], pista: 'Mira si el índice es par o impar antes de buscar el número.' }, 'Impar conserva el signo; par con negativo no existe.')],
    ['Raíz y cuadrado se deshacen',
      mira(lote, 'Si elevas al cuadrado y luego sacas la raíz, **vuelves** al número de partida. Casi siempre.', { s: 0, rej: 0, m: 10, t: '', r: '' }, [
        ['Un lado de 6 m da un lote de 36 m². La raíz de 36 devuelve el lado: 6.', { s: 6, rej: 1, t: 'área: 36 m²', r: '√(6²) = 6' }],
        ['Con lado 9 pasa lo mismo: 9² = 81 y √81 = 9. La raíz deshace el cuadrado.', { s: 9, t: 'área: 81 m²', r: '√(9²) = 9' }],
        ['Y al revés: un lote de lado √50 tiene un área de justo 50, porque (√50)² = 50.', { s: 7, rej: 0, t: 'lado √50, casi 7 m', r: '(√50)² = 50' }],
        ['Cuidado con los negativos: (−6)² = 36, pero √36 = 6. El resultado sale positivo.', { s: 6, rej: 1, t: '(−6)² = 36', r: '√((−6)²) = 6, no −6' }],
        ['Un lado nunca es negativo: la raíz cuadrada siempre entrega el valor positivo.', { r: '√(x²) ≥ 0' }],
        ['Con raíz cúbica no pasa eso: ∛((−2)³) = ∛(−8) = −2, el signo se conserva.', { t: 'índice impar', r: '∛((−2)³) = −2' }],
      ], 'La raíz cuadrada deshace el cuadrado, pero siempre entrega el valor positivo.'),
      xpHaz('casillas', 'Deshaz cada pareja de raíz y cuadrado.', { filas: [{ tex: '$\\sqrt{17^2}$', r: '17' }, { tex: '$(\\sqrt{13})^2$', r: '13' }, { tex: '$\\sqrt{(-7)^2}$', r: '7' }], fichas: ['17', '13', '7', '−7', '289', '169'], pista: 'La raíz y el cuadrado se deshacen; la raíz cuadrada nunca entrega un negativo.' }, '√(17²) = 17, (√13)² = 13 y √((−7)²) = √49 = 7.')],
    ['Exponente fraccionario',
      mira(baldosas, 'Un exponente también puede ser una **fracción**. El de abajo dice la raíz.', { s: 3, c: 0, t: '', r: '' }, [
        ['9 a la 1/2 significa √9 = 3: el lado de un cuadrado de 9 baldosas.', { t: '9 a la 1/2', r: '= √9 = 3' }],
        ['¿Por qué? Porque 9 a la 1/2 por sí mismo da 9 a la 1/2 + 1/2, o sea 9.', { r: '1/2 + 1/2 = 1' }],
        ['Y 8 a la 1/3 es ∛8 = 2: el cubo de 8 cubitos tiene arista 2.', { s: 2, c: 2, t: '8 a la 1/3', r: '∛8 = 2' }],
        ['Ahora 8 a la 2/3: primero la raíz cúbica, 2; después al cuadrado, 4.', { c: 0, t: '8 a la 2/3', r: '(∛8)² = 2² = 4' }],
        ['Regla: el número de abajo es la raíz y el de arriba, la potencia.', { r: 'a^(m/n) = (ⁿ√a)ᵐ' }],
        ['Otro: 32 a la 3/5. La raíz quinta de 32 es 2, y 2³ = 8.', { s: 2, c: 0, t: '32 a la 3/5', r: '(⁵√32)³ = 2³ = 8' }],
      ], 'a^(m/n): primero la raíz de índice n y después la potencia m.'),
      xpHaz('casillas', 'Calcula cada exponente fraccionario.', { filas: [{ tex: '$25^{1/2}$', r: '5' }, { tex: '$1000^{1/3}$', r: '10' }, { tex: '$4^{3/2}$', r: '8' }], fichas: ['5', '10', '8', '12.5', '6', '333'], pista: 'Primero la raíz que dice el de abajo, después la potencia de arriba.' }, '√25 = 5, ∛1000 = 10 y (√4)³ = 8.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro errores típicos con raíces. Las barras comparan lo **correcto** con el error.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: la raíz no se reparte en una suma. √(9 + 16) no es √9 + √16.', { a: 5, b: 7, la: '√(9 + 16) = 5', lb: '√9 + √16 = 7', t: 'raíz de una suma' }],
        ['Primero se suma adentro: 9 + 16 = 25, y √25 = 5. No 3 + 4 = 7.', { r: '√25 = 5' }],
        ['Error 2: confundir la raíz con la mitad. √36 = 6, no 18.', { a: 6, b: 18, la: '√36 = 6', lb: '36 ÷ 2 = 18', t: 'raíz no es mitad', r: '' }],
        ['Error 3: decir que √(−25) = −5. No existe, porque (−5)² = 25.', { a: 0, b: -5, la: '√(−25): no existe', lb: '−5 está mal', t: 'índice par' }],
        ['Error 4: leer 8 a la 1/3 como 8/3. Es ∛8 = 2.', { a: 2, b: 2.67, la: '8 a la 1/3 = 2', lb: '8/3 ≈ 2.67', t: 'exponente fraccionario' }],
      ], 'La raíz no se reparte en sumas, no es la mitad y con índice par no admite negativos.'),
      xpHaz('casillas', 'Pon el valor correcto de cada una.', { filas: [{ tex: '$\\sqrt{144 + 25}$', r: '13' }, { tex: '$\\sqrt{144} + \\sqrt{25}$', r: '17' }], fichas: ['13', '17', '169', '12.5'], pista: 'En la primera se suma adentro antes de sacar la raíz.' }, '√169 = 13, pero 12 + 5 = 17.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una huerta cuadrada tiene **400 m²** y se va a cercar. Mueve el lado: ¿cuántos metros de cerca lleva **cada** lado?', { dib: lote, v: { s: 1, rej: 0, m: 25, t: 'área: 400 m²', r: '' }, alto: 246,
        manijas: [sl('s', 1, 25, 'lado (m)')], metas: { s: 20 }, pista: 'Busca el número que por sí mismo da 400: piensa en 4 y en 100.' }, '20 · 20 = 400: cada lado mide 20 m.')],
  ], 'La raíz deshace la potencia: busca factores iguales, y el exponente fraccionario la escribe.');

  // ============================================================================================= 4 · simplificar y racionalizar
  xpLec('alg-22b', [
    ['Desde cero: ladrillos de largo √2',
      mira(ladr, 'Imagina **ladrillos** que miden √2 de largo, casi 1.41. ¿Qué medidas se arman con ellos?', { rad: 2, k: 0, n: 0, esc: 40, t: '', r: '' }, [
        ['Un ladrillo mide √2: casi 1.41 de largo.', { k: 1, t: 'un ladrillo de √2', r: '√2 ≈ 1.41' }],
        ['Dos ladrillos en fila miden 2√2, casi 2.83.', { k: 2, r: '2√2 ≈ 2.83' }],
        ['Ahora una viga de √8. Mide… ¡lo mismo!', { n: 8, t: 'viga de √8', r: '√8 ≈ 2.83' }],
        ['Porque 8 = 4 · 2 y √4 = 2: √8 = 2√2.', { r: '√8 = √(4 · 2) = 2√2' }],
        ['Con tres ladrillos: 3√2 = √(9 · 2) = √18.', { k: 3, n: 18, t: 'viga de √18', r: '3√2 = √18' }],
        ['Simplificar una raíz es contar cuántos ladrillos iguales caben en ella.', { t: 'simplificar', r: 'k√n = √(k² · n)' }],
      ], 'k√n = √(k² · n): el número de afuera entra a la raíz elevado al cuadrado.'),
      xpHaz('dibujo', '¿Cuántos ladrillos de $\\sqrt5$ miden lo mismo que una viga de $\\sqrt{45}$?', { dib: ladr, v: { rad: 5, k: 1, n: 45, esc: 40, t: '', r: '' }, alto: 236,
        manijas: [sl('k', 1, 6, 'ladrillos')], metas: { k: 3 }, pista: '45 es 9 por 5, y la raíz de 9 es 3.' }, '√45 = √(9 · 5) = 3√5.')],
    ['Sacar factores de la raíz',
      mira(rad, '¿Cómo se simplifica √72? Se buscan **parejas** de factores iguales.', { n: 72, sale: 0, t: '√72', r: '' }, [
        ['Partimos 72 en factores primos: 2 · 2 · 2 · 3 · 3.', { r: '72 = 2 · 2 · 2 · 3 · 3' }],
        ['Buscamos parejas de factores iguales: dos doses y dos treses.', { r: '(2 · 2) · 2 · (3 · 3)' }],
        ['De cada pareja sale un solo factor, porque √(2 · 2) = 2.', { sale: 1, r: 'salen un 2 y un 3' }],
        ['Afuera queda 2 · 3 = 6 y adentro el 2 que no tenía pareja.', { r: '√72 = 6√2' }],
        ['Atajo: 72 = 36 · 2, y 36 es un cuadrado perfecto: √36 = 6.', { t: 'el cuadrado perfecto más grande', r: '√72 = √36 · √2 = 6√2' }],
        ['Comprobación: 6√2 ≈ 6 · 1.414 ≈ 8.49, y √72 ≈ 8.49. Coinciden.', { r: '6√2 ≈ 8.49 ≈ √72' }],
      ], 'De cada pareja de factores iguales sale uno; lo que no tiene pareja se queda adentro.'),
      xpHaz('casillas', 'Simplifica al máximo.', { filas: [{ tex: '$\\sqrt{50}$', r: '5√2' }, { tex: '$\\sqrt{20}$', r: '2√5' }, { tex: '$\\sqrt{80}$', r: '4√5' }], fichas: ['5√2', '2√5', '4√5', '25√2', '10√2', '2√20'], pista: 'Busca el cuadrado perfecto más grande que divide a cada número.' }, '50 = 25 · 2, 20 = 4 · 5 y 80 = 16 · 5.')],
    ['Sumar radicales semejantes',
      mira(ladr, 'Las raíces se suman como objetos: solo se juntan las que son **iguales**.', { rad: 5, k: 0, n: 0, esc: 18, t: '', r: '' }, [
        ['3√5 son tres ladrillos de √5.', { k: 3, t: '3√5 + 4√5', r: 'tres ladrillos' }],
        ['4√5 son cuatro más. Juntos son siete ladrillos: 7√5.', { k: 7, r: '3√5 + 4√5 = 7√5' }],
        ['Se suman como manzanas: 3 manzanas y 4 manzanas son 7 manzanas.', { r: '3a + 4a = 7a' }],
        ['Si los ladrillos son distintos, como √2 + √3, no se juntan en uno.', { rad: 2, k: 1, esc: 40, t: '√2 + √3', r: 'no es √5' }],
        ['A veces se parecen después de simplificar: √8 + √2 = 2√2 + √2 = 3√2.', { k: 3, t: '√8 + √2', r: '= 3√2' }],
        ['Igual al restar: 5√3 − 2√3 = 3√3. De cinco ladrillos se quitan dos.', { rad: 3, k: 3, t: '5√3 − 2√3', r: '= 3√3' }],
      ], 'Solo se suman raíces iguales: se suman los números de afuera.'),
      xpHaz('casillas', 'Suma las raíces.', { filas: [{ tex: '$2\\sqrt7 + 5\\sqrt7$', r: '7√7' }, { tex: '$\\sqrt{18} + \\sqrt{2}$', r: '4√2' }], fichas: ['7√7', '10√7', '4√2', '√20', '7√14'], pista: 'Simplifica primero; después suma los números de afuera.' }, '2 + 5 = 7 y √18 = 3√2, más √2.')],
    ['Multiplicar y dividir radicales',
      mira(rect, 'Para multiplicar o dividir raíces del mismo índice se opera **por dentro**.', { p: 2, q: 8, f: 0, t: '', r: '' }, [
        ['Un rectángulo de √2 por √8. ¿Cuál es su área?', { t: '√2 · √8', r: 'área = ?' }],
        ['Se multiplica por dentro: √2 · √8 = √16 = 4.', { r: '√(2 · 8) = √16 = 4' }],
        ['Tiene la misma área que un cuadrado de lado 2: 2 · 2 = 4.', { f: 1, r: '4 = 2 · 2' }],
        ['Para dividir, también por dentro: √45 ÷ √5 = √9 = 3.', { p: 5, q: 9, f: 0, t: '√45 ÷ √5', r: '√(45 ÷ 5) = √9 = 3' }],
        ['Es el otro lado de un rectángulo de área √45 con un lado de √5.', { r: 'otro lado: 3' }],
        ['Regla: √a · √b = √(a · b) y √a ÷ √b = √(a ÷ b).', { t: 'por dentro', r: '√a · √b = √(ab)' }],
      ], 'Con el mismo índice, las raíces se multiplican y se dividen por dentro.'),
      xpHaz('casillas', 'Opera por dentro.', { filas: [{ tex: '$\\sqrt3 \\cdot \\sqrt{12}$', r: '6' }, { tex: '$\\sqrt{80} \\div \\sqrt{5}$', r: '4' }], fichas: ['6', '4', '√15', '16', '36'], pista: 'Junta bajo una sola raíz y busca el cuadrado perfecto.' }, '√36 = 6 y √16 = 4.')],
    ['Racionalizar con una raíz',
      mira(rect, '¿Cuánto es 4/√2? Con una raíz **abajo** es difícil medir y comparar.', { p: 2, q: 8, f: 0, lq: '?', t: '4 / √2', r: '' }, [
        ['La raíz está en el denominador. Queremos que abajo quede un número entero.', { r: 'raíz abajo' }],
        ['Truco: multiplicar arriba y abajo por √2. La fracción no cambia de valor.', { r: '(4 · √2) / (√2 · √2)' }],
        ['Abajo, √2 · √2 = 2: la raíz desaparece.', { r: '4√2 / 2' }],
        ['Se simplifica: 4√2 / 2 = 2√2.', { lq: '2√2', r: '4/√2 = 2√2' }],
        ['En el dibujo: un rectángulo de área 4 y lado √2 tiene el otro lado 2√2.', { f: 1, r: '√2 · 2√2 = 4' }],
        ['Esto se llama racionalizar: dejar el denominador sin raíz.', { t: 'racionalizar', r: '' }],
      ], 'Racionalizar: multiplicar arriba y abajo por la raíz de abajo.'),
      xpHaz('casillas', 'Racionaliza y simplifica.', { filas: [{ tex: '$\\tfrac{5}{\\sqrt5}$', r: '√5' }, { tex: '$\\tfrac{12}{\\sqrt6}$', r: '2√6' }], fichas: ['√5', '5√5', '2√6', '12√6', '√6'], pista: 'Multiplica arriba y abajo por la raíz de abajo y divide.' }, '5√5 / 5 = √5 y 12√6 / 6 = 2√6.')],
    ['Racionalizar con el conjugado',
      mira(conj, '¿Y si abajo hay **dos términos**, como √5 − √2? Ahí sirve el conjugado.', { a: 5, b: 2, f: 0, t: '1 / (√5 − √2)', r: '' }, [
        ['Multiplicar solo por √5 no basta: abajo quedaría otra raíz.', { r: 'no alcanza con una raíz' }],
        ['El conjugado es el mismo par con el signo del medio cambiado: √5 + √2.', { r: 'conjugado: √5 + √2' }],
        ['En el dibujo: el cuadrado de √5 menos el de √2 deja una L de área 5 − 2.', { r: 'área de la L: 5 − 2' }],
        ['La L se reacomoda en un rectángulo de (√5 + √2) por (√5 − √2).', { f: 1, r: '(√5 + √2)(√5 − √2)' }],
        ['Su área es 5 − 2 = 3: un número sin raíz. Los productos cruzados se cancelan.', { r: '= 3' }],
        ['Así, 1/(√5 − √2) = (√5 + √2)/3.', { t: 'racionalizado', r: '(√5 + √2) / 3' }],
      ], 'Con dos términos se multiplica por el conjugado: abajo quedan los cuadrados restados.'),
      xpHaz('casillas', 'Multiplica por el conjugado.', { filas: [{ tex: '$(\\sqrt6 - \\sqrt2)(\\sqrt6 + \\sqrt2)$', r: '4' }, { tex: '$(\\sqrt{10} + 3)(\\sqrt{10} - 3)$', r: '1' }], fichas: ['4', '1', '8', '19', '√4'], pista: 'Cada término al cuadrado y se restan.' }, '6 − 2 = 4 y 10 − 9 = 1.')],
    ['Errores comunes',
      mira(barras2, 'Cuatro errores típicos con radicales. Las barras miden lo **correcto** y el error.', { a: 0, b: 0, la: '', lb: '', t: '', r: '' }, [
        ['Error 1: √2 + √3 no es √5. Midiendo: 1.41 + 1.73 = 3.14, y √5 ≈ 2.24.', { a: 3.14, b: 2.24, la: '√2 + √3 ≈ 3.14', lb: '√5 ≈ 2.24', t: 'no se suman por dentro' }],
        ['Error 2: sacar sin raíz. √18 = 3√2, no 9√2: de 9 sale 3.', { a: 4.24, b: 12.73, la: '3√2 ≈ 4.24', lb: '9√2 ≈ 12.73', t: 'de la pareja sale la raíz' }],
        ['Error 3: racionalizar solo abajo. 2/√3 no es 2/3: arriba también se multiplica.', { a: 1.15, b: 0.67, la: '2/√3 ≈ 1.15', lb: '2/3 ≈ 0.67', t: 'arriba y abajo' }],
        ['Error 4: multiplicar por el mismo par. (√5 − √2) por sí mismo deja raíces.', { a: 3, b: 0.68, la: 'con el conjugado: 3', lb: 'mismo par ≈ 0.68', t: 'signo cambiado' }],
        ['Error 5: no simplificar. √20 + √5 no es √25 = 5: es 2√5 + √5 = 3√5 ≈ 6.71.', { a: 6.71, b: 5, la: '3√5 ≈ 6.71', lb: '√25 = 5', t: 'simplifica primero' }],
        ['Truco para comprobar: calcula con decimales los dos lados de la igualdad.', { t: 'comprobar', r: '3√2 ≈ 4.24 ≈ √18' }],
      ], 'No se suman por dentro, sale la raíz de la pareja y se multiplica arriba y abajo.'),
      xpHaz('casillas', 'Pon el resultado correcto.', { filas: [{ tex: '$\\sqrt{2} + \\sqrt{2}$', r: '2√2' }, { tex: '$\\sqrt{2} \\cdot \\sqrt{2}$', r: '2' }], fichas: ['2√2', '2', '4', '√2', '2√4'], pista: 'Sumar junta ladrillos; multiplicar va por dentro.' }, 'Dos ladrillos de √2, y √4 = 2.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una repisa mide $\\sqrt{75}$ dm. ¿Cuántas tablillas de $\\sqrt3$ dm caben justas, una tras otra?', { dib: ladr, v: { rad: 3, k: 1, n: 75, esc: 30, t: '', r: '' }, alto: 236,
        manijas: [sl('k', 1, 7, 'tablillas')], metas: { k: 5 }, pista: '75 es 25 por 3: simplifica la raíz.' }, '√75 = √(25 · 3) = 5√3: cinco tablillas.')],
  ], 'Simplificar saca parejas, se suman raíces iguales y racionalizar deja el denominador sin raíz.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('alg-21a', {
    'Desde cero: doblar una hoja': ['pt-doblar'], 'Base y exponente': ['pt-base-exp'], 'Cuadrados y cubos': ['pt-lado-area-vol'], 'El signo y los paréntesis': ['pt-signo'],
    'Exponente 1 y exponente 0': ['pt-escalera'], 'Exponente negativo': ['pt-recorte'], 'Errores comunes': ['pt-valen-igual'], 'Ahora sí, un problema': ['pt-arbol-tiro'],
  });
  reparte('alg-21b', {
    'Desde cero: juntar filas de factores': ['pt-tren'], 'Dividir: cancelar factores': ['pt-cociente'], 'Paquetes: potencia de potencia': ['pt-paquetes'], 'Repartir el exponente': ['pt-reparte-exp'],
    'Primero la misma base': ['pt-balanza'], 'Varias leyes seguidas': ['pt-escalones-ley'], 'Errores comunes': ['pt-binomio-area'], 'Ahora sí, un problema': ['pt-tiro-leyes'],
  });
  reparte('alg-22a', {
    'Desde cero: del área al lado': ['pt-lote'], 'Deshacer la potencia': ['pt-cubo-raiz', 'pt-deshace'], 'Raíces que no son exactas': ['pt-acota'], 'Índice par y números negativos': ['pt-raiz-signo'],
    'Exponente fraccionario': ['pt-fraccion-exp'], 'Errores comunes': ['pt-junta-cuadrados'], 'Ahora sí, un problema': ['pt-tiro-raiz'],
  });
  reparte('alg-22b', {
    'Desde cero: ladrillos de largo √2': ['pt-ladrillos'], 'Sacar factores de la raíz': ['pt-saca-parejas'], 'Sumar radicales semejantes': ['pt-semejantes'], 'Multiplicar y dividir radicales': ['pt-producto-raiz'],
    'Racionalizar con una raíz': ['pt-racionaliza'], 'Racionalizar con el conjugado': ['pt-conjugado'], 'Errores comunes': ['pt-mide-suma'], 'Ahora sí, un problema': ['pt-tiro-saca'],
  });
}
;
//#archivo js/explora-ari-problemas.js
// Aritmética · mundo «Problemas del Día a Día» (spec 2026-12-03-aritmetica-revision): la explicación de cada lección, desde
// cero, con los ejercicios intercalados (`practica`). Escenas con un personaje, un lugar y un objeto que reacciona: torres de
// canastos en la finca, la chiva, la balanza de los promedios, la bolsa del premio, el camión del abono, la escalera de la deuda
// y las barras de la tienda. Ejemplos propios: no repiten los de los ejercicios ni los del gimnasio.
{
  const N = x => Math.round(x);
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const mil = n => String(N(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DUE = ['fa', 'fg', 'ff', 'fo'];
  const gente = (K, x, y, cls = 'fo', s = 1) => K.c(x, y - 30 * s, 7 * s, cls) + K.r(x - 8 * s, y - 21 * s, 16 * s, 15 * s, cls, 6 * s) +
    K.l(x - 4 * s, y - 7 * s, x - 5 * s, y, 'la') + K.l(x + 4 * s, y - 7 * s, x + 5 * s, y, 'la');
  const casa = (K, x, y, cls = 'fc') => K.r(x - 16, y - 20, 32, 20, cls, 2) + K.p([[x - 20, y - 20], [x, y - 36], [x + 20, y - 20]], cls) + K.r(x - 4, y - 10, 8, 10, 'fn', 1);
  const pie = (K, v, y = 176) => K.t(170, 18, v.t || '', 'ta') + K.t(170, y, v.r || '', 'b');

  // ------------------------------------------------------------------------------------------------ escenas del promedio
  // Torres de canastos junto a quien las llenó. v { n, a…e: alturas, lv: nivel parejo (0 = no se ve), u: píxeles por unidad, t, r }
  const torres = (v, K) => {
    const hs = ['a', 'b', 'c', 'd', 'e'].slice(0, N(v.n) || 5).map(k => Math.max(0, v[k] || 0)), n = hs.length, u = v.u || 11, yb = 150, w = 34;
    const gap = (256 - n * w) / (n + 1);
    let s = pie(K, v) + K.l(56, yb, 332, yb, 'gr') + gente(K, 30, yb, 'fo');
    hs.forEach((h, i) => {
      const x = 66 + gap + i * (w + gap);
      s += K.r(x, yb - h * u, w, h * u, DUE[i % 4], 3);
      for (let j = 1; j < h - 0.05; j++) s += K.l(x, yb - j * u, x + w, yb - j * u, 'lm');
      s += h > 0.05 ? K.t(x + w / 2, yb - h * u - 6, K.sig(h), 's') : K.t(x + w / 2, yb - 6, '?', 's tf');
    });
    if (v.lv > 0.05) s += K.l(60, yb - v.lv * u, 332, yb - v.lv * u, 'lo d') + K.t(330, yb - v.lv * u + 14, `nivel ${K.sig(v.lv)}`, 's to', 'end');
    return s;
  };
  // Las notas de un boletín, de 0 a 5 (en décimas). v { n, a…e, m: meta en décimas (0 = no se ve), t, r }
  const notas = (v, K) => {
    const ks = ['a', 'b', 'c', 'd', 'e'].slice(0, N(v.n)), n = ks.length, yb = 140, H = 2, x0 = 170 - (n * 60 - 22) / 2;
    let s = pie(K, v) + K.r(30, 28, 280, 116, 'fc', 8) + K.l(40, yb, 300, yb, 'lm') + gente(K, 324, 150, 'fo', 0.8);
    ks.forEach((k, i) => {
      const x = x0 + i * 60, h = Math.max(0, v[k] || 0);
      s += K.r(x, yb - h * H, 38, h * H, h > 0.5 ? 'fa' : 'fn d', 3) + K.t(x + 19, yb - h * H - 6, h > 0.5 ? K.sig(h / 10) : '?', h > 0.5 ? 's' : 's tf');
      s += K.t(x + 19, 158, `${i + 1}.ª`, 's tm');
    });
    if (v.m > 0.5) s += K.l(36, yb - v.m * H, 304, yb - v.m * H, 'lo d') + K.t(304, yb - v.m * H - 5, `meta ${K.sig(v.m / 10)}`, 's to', 'end');
    return s;
  };
  // La chiva con sus pasajeros y alguien que espera en la parada. v { p: pasajeros, x: 0..1 el que espera, s: rótulo de la suma, t, r }
  const chiva = (v, K) => {
    let s = pie(K, v) + K.l(10, 152, 330, 152, 'gr') + K.r(22, 44, 262, 90, 'fc', 16) + K.r(22, 44, 262, 12, 'ff', 6);
    for (const i of rango(6)) {
      const x = 34 + i * 40;
      s += K.r(x, 62, 32, 30, 'fn', 4);
      if (i < N(v.p)) s += K.c(x + 16, 72, 7, DUE[i % 4]) + K.r(x + 8, 80, 16, 12, DUE[i % 4], 4);
    }
    s += K.c(70, 138, 13, 'fk') + K.c(236, 138, 13, 'fk') + K.t(150, 118, v.s || '', 's');
    s += K.r(298, 92, 26, 6, 'fk', 2) + K.l(311, 98, 311, 152, 'lm');   // la parada
    return s + K.f(v.x, gente(K, 300, 152, 'ff'));
  };
  // Notas que pesan: el ancho de cada rectángulo es su peso; el alto, la nota. v { p1, p2, n1, n2, e: 0..1 la línea final, pm, t, r }
  const pesan = (v, K) => {
    const yb = 146, H = 20, X = 40;
    let s = pie(K, v) + K.l(30, yb, 330, yb, 'lm') + gente(K, 20, yb, 'fo', 0.8), x = X;
    [[v.p1, v.n1, 'talleres'], [v.p2, v.n2, 'examen']].forEach(([p, nt, et], i) => {
      const w = p * 2.8, h = nt * H;
      s += K.r(x, yb - h, w, h, DUE[i], 3) + K.t(x + w / 2, yb - h - 6, `${et}: ${K.sig(nt)}`, 's') + K.t(x + w / 2, yb - 8, `${N(p)} %`, 's');
      x += w;
    });
    return s + K.f(v.e, K.l(X, yb - v.pm * H, X + 280, yb - v.pm * H, 'lo d') + K.t(X + 280, yb - v.pm * H - 6, `final ${K.sig(v.pm)}`, 's to', 'end'));
  };
  // Balanza de dos grupos: cada grupo pesa según cuántos son; el apoyo va en la nota x (de 2 a 5). v { na, a, nb, b, x, t, r }
  const balanza = (v, K) => {
    const X = q => 30 + (q - 2) / 3 * 280, f = X(v.x), tq = v.na * (v.a - v.x) + v.nb * (v.b - v.x), m = clamp(tq * 0.02, -0.16, 0.16), Y = x => 96 + m * (x - f);
    let s = pie(K, v) + K.l(20, 150, 320, 150, 'gr') + K.l(X(2), Y(X(2)), X(5), Y(X(5)), 'la gr');
    for (const q of [2, 3, 4, 5]) s += K.t(X(q), 166, q, 's tm');
    [[v.na, v.a, 'fa'], [v.nb, v.b, 'fg']].forEach(([n, q, cls]) => { const r = 4 * Math.sqrt(n); s += K.c(X(q), Y(X(q)) - r - 2, r, cls) + K.t(X(q), Y(X(q)) - 2 * r - 8, `${N(n)} con ${K.sig(q)}`, 's'); });
    return s + K.p([[f, 98], [f - 12, 150], [f + 12, 150]], 'fo') + K.t(f, 140, K.sig(v.x), 's');
  };

  // ------------------------------------------------------------------------------------------------ escenas del reparto
  // La bolsa del premio partida en tajadas iguales, con quién recibe cada una. v { a, b, c: partes, tot (miles), pv: valor de una
  // parte (si se da, lo pone quien juega), k: 0..1 se ven los valores, nm: 'nombre,nombre', t, r }
  const bolsa = (v, K) => {
    const ps = [v.a, v.b, v.c].map(x => Math.max(0, x || 0)).filter(x => x > 0.01), T = ps.reduce((s, x) => s + x, 0) || 1, w = 300 / T;
    const nm = (v.nm || '').split(','), pv = v.pv != null ? v.pv : v.tot / T;
    let s = pie(K, v) + K.r(20, 32, 300, 40, 'fc', 4), x = 20;
    ps.forEach((p, i) => {
      s += K.r(x, 32, p * w, 40, DUE[i], 3);
      for (let j = 1; j < p - 0.05; j++) s += K.l(x + j * w, 32, x + j * w, 72, 'lm');
      s += K.f(v.k, rango(Math.ceil(p - 0.05)).map(j => K.t(x + (j + 0.5) * w, 57, K.sig(pv), 's')).join(''));
      s += gente(K, x + p * w / 2, 128, DUE[i], 0.9) + K.t(x + p * w / 2, 144, nm[i] || '', 's');
      s += K.f(v.k * 2 - 1, K.t(x + p * w / 2, 160, `${K.sig(p * pv)} mil`, 's ' + ['ta', 'tg', 'tf'][i]));
      x += p * w;
    });
    if (v.pv != null) s += K.t(320, 90, `reparto: ${K.sig(T * pv)} de ${K.sig(v.tot)} mil`, 's tm', 'end');
    return s;
  };
  // El camión del abono: dos fincas sobre la misma vía. v { d1, d2 (km), b1, b2 (bultos), tot (si se da, b2 = tot − b1), t, r }
  const fincas = (v, K) => {
    const X = d => 40 + d * 70, b1 = Math.max(0, v.b1 || 0), b2 = v.tot ? Math.max(0, v.tot - b1) : Math.max(0, v.b2 || 0);
    let s = pie(K, v) + K.l(20, 132, 330, 132, 'gr') + casa(K, 30, 130, 'ff') + K.t(30, 148, 'bodega', 's tm');
    s += K.r(54, 112, 30, 16, 'fo', 3) + K.r(84, 117, 12, 11, 'fo', 2) + K.c(62, 130, 4, 'fk') + K.c(88, 130, 4, 'fk');   // el camión
    [[v.d1, b1, 'fa', 'tg'], [v.d2, b2, 'fg', 'ta']].forEach(([d, b, cls], i) => {
      const x = X(d), h = b * 0.7;
      s += casa(K, x, 130, 'fc') + K.r(x - 30, 128 - h, 12, h, cls, 2) + K.t(x - 24, 122 - h, K.sig(b), 's');
      s += K.t(x, 148, `${K.sig(d)} km`, 's tm') + K.t(x, 164, `${K.sig(b)} · ${K.sig(d)} = ${K.sig(b * d)}`, 's ' + (i ? 'tg' : 'ta'));
    });
    return s;
  };

  // ------------------------------------------------------------------------------------------------ escenas del interés
  // La escalera de una deuda: el capital abajo y un escalón igual por mes; con cp, la línea del compuesto. v { m: meses, iv: interés
  // de un mes (miles), C: capital (miles), sc: píxeles por mil, mx: meses dibujados, cp: 0..1, t, r }
  const escalera = (v, K) => {
    const M = N(v.mx) || 6, sc = v.sc || 1.6, yb = 150, B = 40, sp = 270 / (M + 1), W = Math.min(28, sp - 6), m = clamp(v.m, 0, M);
    let s = pie(K, v) + K.l(40, yb, 330, yb, 'lm') + gente(K, 20, yb, 'fo', 0.8), q = [];
    for (const j of rango(M + 1)) {
      const x = 50 + j * sp, on = j <= m + 1e-6;
      s += K.r(x, yb - B, W, B, on ? 'fa' : 'fn d', 3) + K.t(x + W / 2, 164, j, 's tm');
      if (on) for (const k of rango(j)) s += K.r(x, yb - B - (k + 1) * v.iv * sc, W, v.iv * sc - 1, 'fg', 2);
      if (v.C) q.push([x + W / 2, yb - B - v.C * ((1 + v.iv / v.C) ** j - 1) * sc]);
    }
    s += v.C ? K.t(44, 40, `capital: ${mil(v.C * 1000)}`, 's ta', 'start') : '';
    if (m >= 1) s += K.t(50 + sp + W + 4, yb - B - v.iv * sc / 2 + 4, `+${K.sig(v.iv)}`, 's tg', 'start');
    s += K.t(330, 40, `interés: ${K.sig(N(m) * v.iv)} mil`, 's tg', 'end');
    return s + K.f(v.cp, K.pl(q, 'lo') + q.map(([x, y]) => K.c(x, y, 3, 'fo')).join(''));
  };
  // La máquina de la fórmula: entran el capital, la tasa y el tiempo; sale el interés. v { k: 0..5, t, r }
  const maquina = d => (v, K) => {
    let s = pie(K, v) + K.r(120, 52, 100, 70, 'fc', 10) + K.t(170, 92, 'C · r · t', 'b') + gente(K, 30, 150, 'fo') + K.l(10, 150, 330, 150, 'gr');
    [['C', d.C], ['r', d.r], ['t', d.t]].forEach(([e, x], i) => {
      s += K.f(v.k - i, K.r(48, 34 + i * 34, 62, 26, DUE[i], 6) + K.t(79, 52 + i * 34, `${e} = ${x}`, 's') + K.ar(110, 47 + i * 34, 120, 70 + i * 6, 'lm'));
    });
    return s + K.f(v.k - 3, K.ar(220, 87, 236, 87, 'lm') + K.r(238, 66, 92, 40, 'fg', 8) + K.t(284, 91, `I = ${d.I}`, 's')) +
      K.f(v.k - 4, K.t(284, 128, `monto = ${d.M}`, 's to'));
  };
  // Un año en doce cajitas: la tasa del año repartida entre los meses. v { m: meses del préstamo, ra: tasa anual, t, r }
  const anio = (v, K) => {
    const w = 296 / 12, m = N(v.m);
    let s = pie(K, v) + K.r(22, 34, 296, 18, 'ff', 4) + K.t(170, 47, `un año: ${K.sig(v.ra)} %`, 's');
    for (const i of rango(12)) s += K.r(22 + i * w + 1, 60, w - 2, 46, i < m ? 'fa' : 'fc', 3) + K.t(22 + (i + 0.5) * w, 88, K.sig(v.ra / 12), 's') + K.t(22 + (i + 0.5) * w, 120, i + 1, 's tm');
    return s + gente(K, 30, 160, 'fo', 0.7) + K.t(170, 146, m ? `${m} meses: ${K.sig(m * v.ra / 12)} %` : 'cada cajita es un mes', 's to');
  };

  // ------------------------------------------------------------------------------------------------ escenas de varios pasos
  // Un papel con la historia: cada renglón se marca como dato, dato que sobra o pregunta. v { k: renglones marcados, t, r }
  const MARCA = { d: ['fg', 'dato', 'tg'], s: ['ff', 'sobra', 'tf'], p: ['fo', 'pregunta', 'to'], e: ['ff', 'error', 'tf'], o: ['fg', 'plan', 'tg'] };
  const papel = lineas => (v, K) => {
    let s = pie(K, v) + K.r(52, 28, 276, 22 * lineas.length + 14, 'fc', 6) + gente(K, 26, 150, 'fo');
    lineas.forEach(([txt, tipo], i) => {
      const y = 36 + i * 22, [cls, et, tc] = MARCA[tipo];
      s += K.f(v.k - i, K.r(58, y, 196, 18, cls, 3) + K.t(322, y + 13, et, 's ' + tc, 'end'));
      s += K.t(62, y + 13, txt, 's', 'start');
    });
    return s;
  };
  // Barras que se comparan: A es un bloque; B, vz bloques y un pedazo ex; abajo, las dos juntas contra la marca mt.
  // v { val: valor de un bloque, sc: píxeles por unidad, vz, ex, k: 0..1 se ve «juntos», mt (0 = sin marca), sv: 1 = valor en el
  // bloque, la, lb, tot: rótulo del total, t, r }
  const barras = (v, K) => {
    const X = 76, w = Math.max(0, v.val) * v.sc, e = Math.max(0, v.ex || 0) * v.sc, lab = w > 22 && v.sv ? K.sig(v.val) : '';
    const blq = (x, y, h, n, cls) => rango(n).map(i => K.r(x + i * w, y, w, h, cls, 3) + (lab ? K.t(x + (i + 0.5) * w, y + h / 2 + 5, lab, 's') : '')).join('');
    let s = pie(K, v) + gente(K, 18, 62, 'fa', 0.6) + K.t(X - 6, 51, v.la || '', 's', 'end') + blq(X, 34, 26, 1, 'fa');
    s += gente(K, 18, 104, 'fg', 0.6) + K.t(X - 6, 93, v.lb || '', 's', 'end') + blq(X, 76, 26, N(v.vz), 'fg') + K.r(X + N(v.vz) * w, 76, e, 26, 'ff', 3);
    if (e > 16) s += K.t(X + N(v.vz) * w + e / 2, 94, `+${K.sig(v.ex)}`, 's');
    const g = blq(X, 122, 22, 1, 'fa') + blq(X + w, 122, 22, N(v.vz), 'fg') + K.r(X + (1 + N(v.vz)) * w, 122, e, 22, 'ff', 3) + K.t(X - 6, 138, 'juntos', 's tm', 'end') +
      (v.tot ? K.t(X + (1 + N(v.vz)) * w + e + 6, 138, `= ${v.tot}`, 's to', 'start') : '');
    s += K.f(v.k, g);
    if (v.mt) s += K.l(X + v.mt * v.sc, 114, X + v.mt * v.sc, 152, 'lo gr d') + K.t(X + v.mt * v.sc, 164, K.sig(v.mt), 's to');
    return s;
  };
  // De ida y de vuelta: tres cajas, las flechas de ida arriba y, de vuelta, las operaciones contrarias. v { k: 0..2, t, r }
  const vuelta = d => (v, K) => {
    const xs = [58, 170, 282];
    let s = pie(K, v) + gente(K, 22, 150, 'fo', 0.8);
    xs.forEach((x, i) => {
      const val = i === 2 ? d.vals[2] : (i === 1 ? (v.k >= 0.95 ? d.vals[1] : '?') : (v.k >= 1.95 ? d.vals[0] : '?'));
      s += K.r(x - 40, 66, 80, 34, i === 2 ? 'fg' : 'fc', 6) + K.t(x, 89, val, val === '?' ? 'b tf' : 's');
    });
    for (const i of [0, 1]) {
      s += K.ar(xs[i] + 42, 56, xs[i + 1] - 42, 56, 'lm') + K.t((xs[i] + xs[i + 1]) / 2, 46, d.ops[i], 's tm');
      s += K.f(v.k - (1 - i), K.ar(xs[i + 1] - 42, 112, xs[i] + 42, 112, 'lo') + K.t((xs[i] + xs[i + 1]) / 2, 132, d.inv[i], 's to'));
    }
    return s;
  };
  // Estimar: los precios exactos uno tras otro sobre una regla y, debajo, los redondeados. v { k: 0..1 redondeo, s: 0..1 suma, t, r }
  const estima = (items, tope) => (v, K) => {
    const X = q => 30 + q / tope * 290;
    let s = pie(K, v) + K.l(30, 150, 320, 150, 'lm'), a = 0, b = 0;
    for (let q = 0; q <= tope; q += 10000) s += K.l(X(q), 146, X(q), 154, 'lm') + K.t(X(q), 166, q / 1000, 's tm');
    items.forEach(([p, et], i) => {
      const r = Math.round(p / 1000) * 1000, w = K.lerp(p, r, clamp(v.k, 0, 1));
      s += K.r(X(a), 52, X(p) - X(0), 22, DUE[i], 3) + K.t(X(a) + (X(p) - X(0)) / 2, 44, et, 's tm') + K.t(X(a) + (X(p) - X(0)) / 2, 68, mil(p), 's');
      s += K.f(v.k, K.r(X(b), 96, X(w) - X(0), 22, DUE[i], 3) + K.t(X(b) + (X(w) - X(0)) / 2, 112, mil(Math.round(w / 100) * 100), 's'));
      a += p; b += w;
    });
    return s + K.f(v.s, K.l(X(b), 90, X(b), 124, 'lo gr') + K.t(X(b), 140, `≈ ${mil(b)}`, 's to'));
  };

  const sl = (k, min, max, et, paso = 1) => ({ k, min, max, paso, et });
  const mira = (dib, texto, v, momentos, idea, alto = 184) => xpMira('dibujo', texto, { dib, v, alto }, momentos, idea);
  const haz = (dib, texto, v, manijas, metas, pista, idea, alto = 256) => xpHaz('dibujo', texto, { dib, v, alto, manijas, metas, pista }, idea);
  const cas = (texto, filas, fichas, pista, idea) => xpHaz('casillas', texto, { filas: filas.map(([tex, r]) => ({ tex, r })), fichas, pista }, idea);

  // ============================================================================================= 1 · el promedio
  xpLec('ari-problemas-1', [
    ['Desde cero: nivelar torres',
      mira(torres, 'En la finca, cuatro recolectores llenaron canastos de mora. ¿Cuánto recogió **cada uno, en parejo**?', { n: 4, a: 8, b: 2, c: 6, d: 4, lv: 0, t: '', r: '' }, [
        ['Doña Elsa armó una torre por recolector: 8, 2, 6 y 4 canastos.', { t: 'canastos de mora' }],
        ['Las torres son disparejas. Buscamos el nivel en que quedarían todas iguales.', { lv: 5, r: '¿nivel parejo?' }],
        ['La torre de 8 le pasa 3 canastos a la de 2: quedan 5 y 5.', { a: 5, b: 5, r: '8 − 3 = 5 y 2 + 3 = 5' }],
        ['La de 6 le pasa 1 a la de 4: también quedan 5 y 5.', { c: 5, d: 5, r: '6 − 1 = 5 y 4 + 1 = 5' }],
        ['Ese nivel parejo, 5, es el promedio: lo que tendría cada uno si todo se repartiera igual.', { t: 'todas en 5', r: 'promedio = 5' }],
        ['El atajo: sumar todo y repartir. 8 + 2 + 6 + 4 = 20, y 20 ÷ 4 = 5.', { r: '20 ÷ 4 = 5' }],
      ], 'Promedio: el nivel parejo. Se suma todo y se divide entre cuántos son.'),
      haz(torres, 'Tres vendedores de mazorca vendieron **3, 9 y 6** bultos. Mueve la línea hasta el **nivel parejo**.', { n: 3, a: 3, b: 9, c: 6, lv: 1, t: 'bultos de mazorca', r: '' },
        [sl('lv', 1, 10, 'nivel')], { lv: 6 }, 'Lo que le sobra a la torre alta debe alcanzar para las bajas: suma y reparte.', '3 + 9 + 6 = 18 y 18 ÷ 3 = 6.')],
    ['La suma escondida',
      mira(torres, 'Si sabes el promedio y cuántos son, puedes saber **cuánto hay en total** sin ver cada torre.', { n: 5, a: 6, b: 6, c: 6, d: 6, e: 6, lv: 6, t: '', r: '' }, [
        ['La panadería de don Luis vendió, en promedio, 6 docenas de pan por día durante 5 días.', { t: 'promedio: 6 docenas' }],
        ['Promedio 6 quiere decir: si todo se repartiera igual, cada día tendría 6.', { r: 'cinco torres de 6' }],
        ['Entonces el total son 5 torres de 6: 5 · 6 = 30 docenas.', { r: '5 · 6 = 30' }],
        ['En verdad los días fueron distintos: 9, 4, 7, 3 y 7.', { a: 9, b: 4, c: 7, d: 3, e: 7, t: '9, 4, 7, 3 y 7 docenas' }],
        ['Pero suman lo mismo: 9 + 4 + 7 + 3 + 7 = 30. El total no cambió.', { r: 'suma = 30' }],
        ['Regla: promedio por cantidad da la suma de todos.', { r: 'promedio · cantidad = suma' }],
      ], 'Promedio por cantidad = suma de todos.'),
      cas('Halla el **total** con el promedio y la cantidad.', [['$\\text{4 días, promedio de 9 docenas}$', '36'], ['$\\text{7 tiendas, promedio de 5 cajas}$', '35']],
        ['36', '35', '13', '12', '45'], 'Cada caso es como torres iguales: multiplica.', '4 · 9 = 36 y 7 · 5 = 35.')],
    ['El dato que falta',
      mira(notas, 'Andrea quiere terminar física con **3.5** de promedio. Le falta un examen. ¿Cuánto necesita sacar?', { n: 4, a: 30, b: 38, c: 31, d: 0, m: 0, t: 'notas de física', r: '' }, [
        ['Lleva tres notas: 3.0, 3.8 y 3.1. Falta la cuarta.', { r: '3.0, 3.8, 3.1 y ?' }],
        ['Quiere promedio 3.5 en cuatro notas: esa es la línea a la que quiere llegar.', { m: 35, r: 'meta: 3.5' }],
        ['Para promediar 3.5 en cuatro, las notas deben sumar 4 · 3.5 = 14.', { r: '4 · 3.5 = 14' }],
        ['Ya tiene 3.0 + 3.8 + 3.1 = 9.9 puntos.', { r: 'ya tiene 9.9' }],
        ['Le faltan 14 − 9.9 = 4.1. Esa es la nota que necesita.', { d: 41, r: '14 − 9.9 = 4.1' }],
        ['Comprobación: 9.9 + 4.1 = 14, y 14 entre 4 da 3.5.', { r: '14 ÷ 4 = 3.5' }],
        ['Si quisiera 4.5, le faltarían 18 − 9.9 = 8.1: más de 5, la nota más alta. Imposible.', { m: 45, d: 0, r: 'meta 4.5: no alcanza' }],
      ], 'Lo que falta = promedio deseado · cantidad − lo que ya hay.'),
      haz(notas, 'Felipe tiene **3.0** y **4.2**. Sube la tercera barra hasta la nota que necesita para promediar **3.8**.', { n: 3, a: 30, b: 42, c: 0, m: 38, t: 'notas de Felipe', r: '' },
        [sl('c', 0, 50, 'tercera nota (décimas)')], { c: 42 }, 'Las tres notas deben sumar tres veces el promedio que quiere.', '3 · 3.8 = 11.4 y 11.4 − 7.2 = 4.2.')],
    ['Alguien entra o sale',
      mira(chiva, 'En la chiva van pasajeros. Cuando alguien **sube o baja**, el promedio de edades cambia. ¿Cómo saber su edad?', { p: 3, x: 0, s: '', t: 'tres pasajeros, promedio 40 años', r: '' }, [
        ['Tres pasajeros tienen 40 años de promedio. Juntos suman 3 · 40 = 120 años.', { s: 'suma: 120 años' }],
        ['En la parada espera un muchacho.', { x: 1, r: 'alguien espera' }],
        ['Se sube, y ahora los cuatro promedian 35 años.', { p: 4, x: 0, t: 'cuatro pasajeros, promedio 35 años' }],
        ['La suma nueva es 4 · 35 = 140 años.', { s: 'suma: 140 años' }],
        ['La diferencia la trajo él: 140 − 120 = 20 años.', { r: 'tiene 20 años' }],
        ['Si alguien baja, se hace igual: suma de antes menos suma de después.', { r: 'se comparan las sumas' }],
        ['Si de los cuatro baja uno y los tres quedan en 30, bajó alguien de 140 − 90 = 50 años.', { p: 3, s: 'antes 140, después 90', r: 'bajó alguien de 50' }],
      ], 'Entra o sale alguien: se comparan las dos sumas.'),
      cas('Compara las sumas de antes y de después.', [['$\\text{3 promedian 20; entra uno y los 4 promedian 25}$', '40'], ['$\\text{6 promedian 10; sale uno y los 5 promedian 9}$', '15']],
        ['40', '15', '5', '25', '1'], 'Pasa cada promedio a suma: promedio por cuántos son.', '4 · 25 − 3 · 20 = 40 y 6 · 10 − 5 · 9 = 15.')],
    ['Notas que pesan más',
      mira(pesan, 'En el colegio no todas las notas valen igual: el examen final puede **pesar** más que los talleres.', { p1: 40, p2: 60, n1: 4, n2: 3, e: 0, pm: 0, t: '', r: '' }, [
        ['Cada rectángulo es una nota: el alto es la nota y el ancho, lo que pesa.', { t: 'talleres 40 %, examen 60 %' }],
        ['Talleres: 4.0 con peso 40 %. Aporta 4.0 · 0.40 = 1.6.', { r: '4.0 · 0.40 = 1.6' }],
        ['Examen: 3.0 con peso 60 %. Aporta 3.0 · 0.60 = 1.8.', { r: '3.0 · 0.60 = 1.8' }],
        ['La nota final suma los aportes: 1.6 + 1.8 = 3.4.', { e: 1, pm: 3.4, r: '1.6 + 1.8 = 3.4' }],
        ['No es 3.5, la mitad entre 3 y 4: el examen pesa más y jala la nota hacia su lado.', { r: '3.4, no 3.5' }],
        ['Los pesos suman 100 %. Si no suman eso, falta alguna nota.', { r: '40 % + 60 % = 100 %' }],
      ], 'Ponderado: cada nota por su peso en decimal, y se suman los aportes.'),
      cas('El taller vale **25 %** y el examen **75 %**. Laura sacó 4.0 y 3.0. Completa.', [['$\\text{aporte del taller}$', '1'], ['$\\text{aporte del examen}$', '2.25'], ['$\\text{nota final}$', '3.25']],
        ['1', '2.25', '3.25', '3.5', '100'], 'Pasa cada porcentaje a decimal y multiplícalo por su nota.', '4.0 · 0.25 = 1 y 3.0 · 0.75 = 2.25; suman 3.25.')],
    ['Errores comunes',
      mira(balanza, 'El error más común: **promediar promedios** de grupos de distinto tamaño. Mira la balanza.', { na: 4, a: 3, nb: 16, b: 4.5, x: 3.75, t: '', r: '' }, [
        ['A la izquierda, 4 estudiantes con promedio 3.0; a la derecha, 16 con promedio 4.5.', { t: 'dos grupos de distinto tamaño' }],
        ['Si apoyas en la mitad, 3.75, la balanza se va hacia el grupo grande.', { r: 'en 3.75 no se equilibra' }],
        ['Hay que juntar todas las notas: 4 · 3.0 + 16 · 4.5 = 12 + 72 = 84.', { r: 'suma = 84' }],
        ['Y repartir entre los 20 estudiantes: 84 ÷ 20 = 4.2.', { x: 4.2, r: '84 ÷ 20 = 4.2' }],
        ['En 4.2 la balanza queda quieta: ese es el promedio de todos.', { t: 'equilibrio en 4.2' }],
        ['Otro error: dividir mal. Se divide entre cuántos datos hay, y un 0 también cuenta.', { r: 'un 0 también es un dato' }],
      ], 'Grupos distintos: se juntan las sumas y se divide entre todos.'),
      cas('En un curso, **20** sacaron en promedio 3.0 y **5** sacaron 4.0. Completa.', [['$\\text{suma de todas las notas}$', '80'], ['$\\text{promedio de los 25}$', '3.2']],
        ['80', '3.2', '3.5', '7', '40'], 'Junta las sumas de los dos grupos antes de dividir.', '20 · 3 + 5 · 4 = 80 y 80 ÷ 25 = 3.2.')],
    ['Ahora sí, un problema',
      haz(torres, 'Una heladería vendió **13, 6 y 9** cajas en tres días. Sube la cuarta torre hasta lo que debe vender el cuarto día para que el **promedio sea 10**.', { n: 4, a: 13, b: 6, c: 9, d: 0, lv: 10, u: 8, t: 'cajas de helado por día', r: '' },
        [sl('d', 0, 15, 'cuarto día')], { d: 12 }, 'Cuatro días con promedio 10 deben sumar cuatro veces 10.', '4 · 10 = 40 y 40 − 28 = 12 cajas.')],
  ], 'Promedio: el nivel parejo; por la cantidad da la suma, y los grupos se juntan antes de dividir.');

  // ============================================================================================= 2 · repartos proporcionales
  xpLec('ari-problemas-2', [
    ['Desde cero: dar más a quien puso más',
      mira(bolsa, 'Dos hermanos compraron una rifa: Pablo puso 1 parte y Sara 2. Ganaron **90 000**. ¿Cómo lo reparten?', { a: 1, b: 2, c: 0, tot: 90, k: 0, nm: 'Pablo,Sara', t: '', r: '' }, [
        ['Por igual no es justo: Sara puso el doble que Pablo.', { t: 'premio: 90 000', r: 'por igual, no' }],
        ['Repartir en proporción: quien puso el doble recibe el doble.', { r: 'el doble para Sara' }],
        ['Partimos el premio en 1 + 2 = 3 partes iguales.', { r: '1 + 2 = 3 partes' }],
        ['Cada parte vale 90 000 ÷ 3 = 30 000.', { k: 0.6, r: 'una parte: 30 000' }],
        ['Pablo recibe 1 parte, 30 000; Sara recibe 2, 60 000.', { k: 1, r: '30 000 y 60 000' }],
        ['Y suman el premio: 30 000 + 60 000 = 90 000.', { r: 'suman 90 000' }],
      ], 'En proporción: más partes para quien puso más.'),
      haz(bolsa, 'Ana y Leo reparten **120 000** en la razón **1 : 3**. Mueve la perilla hasta lo que vale **una parte** (en miles).', { a: 1, b: 3, c: 0, tot: 120, pv: 0, k: 1, nm: 'Ana,Leo', t: '120 000 en 1 : 3', r: '' },
        [sl('pv', 0, 60, 'una parte (miles)', 5)], { pv: 30 }, 'Cuenta las partes de los dos: el premio se parte en todas ellas.', '1 + 3 = 4 partes y 120 000 ÷ 4 = 30 000.')],
    ['Por partes',
      mira(bolsa, 'Con tres personas es igual. La razón **1 : 2 : 5** dice cuántas partes iguales le tocan a cada uno.', { a: 1, b: 2, c: 5, tot: 400, k: 0, nm: 'Iris,Joel,Kevin', t: '', r: '' }, [
        ['Iris pone 1 parte, Joel 2 y Kevin 5. La ganancia es 400 000.', { t: 'ganancia: 400 000', r: '1 : 2 : 5' }],
        ['En total hay 1 + 2 + 5 = 8 partes iguales, no 3.', { r: '8 partes' }],
        ['Cada parte vale 400 000 ÷ 8 = 50 000.', { k: 0.6, r: 'una parte: 50 000' }],
        ['Iris 50 000, Joel 2 · 50 000 = 100 000 y Kevin 5 · 50 000 = 250 000.', { k: 1, r: '50, 100 y 250 mil' }],
        ['Comprobación: 50 000 + 100 000 + 250 000 = 400 000.', { r: 'suman 400 000' }],
        ['Con la razón 1 : 1 : 2 serían 4 partes de 100 000, y Kevin recibiría 200 000.', { a: 1, b: 1, c: 2, r: '4 partes de 100 000' }],
      ], 'Se suman las partes, se divide el total y cada uno toma las suyas.'),
      cas('Reparte **180 000** en la razón **4 : 5**.', [['$\\text{una parte}$', '20 000'], ['$\\text{la parte de 5}$', '100 000']],
        ['20 000', '100 000', '80 000', '90 000', '45 000'], 'Primero suma 4 + 5 para saber cuántas partes hay.', '180 000 ÷ 9 = 20 000 y 5 · 20 000 = 100 000.')],
    ['Por aportes o por horas',
      mira(bolsa, 'Si cada uno puso distinta plata o trabajó distintas horas, **cada peso o cada hora es una parte**.', { a: 4, b: 6, c: 0, tot: 50, k: 0, nm: 'Nora,Raúl', t: '', r: '' }, [
        ['Nora puso 4 000 y Raúl 6 000 para comprar frutas y venderlas.', { t: 'aportes: 4 000 y 6 000', r: 'aportes 4 : 6' }],
        ['Ganaron 50 000. Cada mil puesto es una parte: hay 4 + 6 = 10 partes.', { t: 'ganancia: 50 000', r: '10 partes' }],
        ['Una parte vale 50 000 ÷ 10 = 5 000.', { k: 0.6, r: 'una parte: 5 000' }],
        ['Nora recibe 4 · 5 000 = 20 000 y Raúl 6 · 5 000 = 30 000.', { k: 1, r: '20 000 y 30 000' }],
        ['Con horas es igual: si ella trabaja 3 horas y él 5, el pago se parte en 8.', { a: 3, b: 5, tot: 40, k: 0, t: 'horas: 3 y 5; pago: 40 000', r: '8 partes' }],
        ['Con 40 000 de pago, la hora vale 5 000: 15 000 para ella y 25 000 para él.', { k: 1, r: '15 000 y 25 000' }],
      ], 'Por aportes o por horas: cada peso o cada hora es una parte igual.'),
      cas('Mía trabajó **2** horas y Tomás **5**. Les pagan **35 000**. ¿Cuánto recibe cada uno?', [['$\\text{Mía}$', '10 000'], ['$\\text{Tomás}$', '25 000']],
        ['10 000', '25 000', '17 500', '5 000', '7 000'], 'Reparte el pago entre todas las horas trabajadas.', '35 000 ÷ 7 = 5 000 la hora: 10 000 y 25 000.')],
    ['Al revés: el reparto inverso',
      mira(fincas, 'A veces quien tiene **más** recibe **menos**: más faltas, menos bono; más lejos, menos carga.', { d1: 1, d2: 3, b1: 0, b2: 0, t: '', r: '' }, [
        ['La bodega manda 80 bultos a dos fincas, al revés de su distancia.', { t: '80 bultos para dos fincas', r: 'inverso a la distancia' }],
        ['La Palma está a 1 km y El Cedro a 3 km: tres veces más lejos.', { r: '1 km y 3 km' }],
        ['Entonces La Palma recibe tres veces lo de El Cedro: partes 3 y 1.', { r: 'partes 3 : 1' }],
        ['Son 4 partes: 80 ÷ 4 = 20. La Palma recibe 60 bultos y El Cedro 20.', { b1: 60, b2: 20, r: '60 y 20' }],
        ['Prueba del inverso: bultos por kilómetros da lo mismo. 60 · 1 = 20 · 3 = 60.', { r: '60 · 1 = 20 · 3' }],
        ['Con las faltas pasa igual: quien falta el doble recibe la mitad.', { t: 'más faltas, menos bono', r: 'doble falta, mitad' }],
      ], 'Inverso: cantidad por distancia (o por faltas) da lo mismo para todos.'),
      haz(fincas, 'Se reparten **100** bultos al revés de la distancia: una finca a **2 km** y otra a **3 km**. Mueve la perilla hasta los bultos de la **cercana**.', { d1: 2, d2: 3, b1: 0, tot: 100, t: '100 bultos', r: '' },
        [sl('b1', 0, 100, 'finca cercana', 5)], { b1: 60 }, 'Al revés de la distancia: bultos por kilómetros debe dar lo mismo en las dos.', '60 · 2 = 120 y 40 · 3 = 120.')],
    ['Comprobar el reparto',
      mira(bolsa, 'Un reparto se puede **revisar** en dos pasos, sin rehacer todas las cuentas.', { a: 3, b: 4, c: 0, tot: 140, k: 1, nm: 'Gloria,Hugo', t: '140 000 en 3 : 4', r: '' }, [
        ['Gloria y Hugo repartieron 140 000 en 3 : 4, y les dio 60 000 y 80 000.', { r: '60 000 y 80 000' }],
        ['Revisión 1: ¿suman el total? 60 000 + 80 000 = 140 000. Sí.', { r: 'suman 140 000' }],
        ['Revisión 2: ¿cada parte vale lo mismo? 60 000 ÷ 3 y 80 000 ÷ 4 dan 20 000. Sí.', { r: '20 000 por parte' }],
        ['Si cada uno recibiera 70 000, sumaría bien, pero las partes no valdrían lo mismo.', { r: '70 y 70: no' }],
        ['Y 80 000 para Gloria estaría al revés: quien tiene 3 partes recibe menos.', { r: 'el orden importa' }],
      ], 'Comprobar: suman el total y cada parte vale lo mismo.'),
      cas('Revisa: **150 000** repartidos en **2 : 3** como 60 000 y 90 000.', [['$\\text{suma de las dos partes}$', '150 000'], ['$\\text{valor de una parte}$', '30 000']],
        ['150 000', '30 000', '75 000', '50 000', '15 000'], 'Suma lo repartido y divide cada parte entre su número.', '60 000 + 90 000 = 150 000 y 60 000 ÷ 2 = 30 000.')],
    ['Errores comunes',
      mira(bolsa, 'Tres tropiezos de los repartos. Míralos una vez para **no caer** en ellos.', { a: 2, b: 2, c: 0, tot: 100, k: 1, nm: 'Ema,Iván', t: '100 000 en 1 : 4', r: '' }, [
        ['Error 1: repartir por igual. 50 000 y 50 000 no respeta la razón 1 : 4.', { r: 'por igual, no' }],
        ['Lo correcto: 5 partes de 20 000. Ema recibe 20 000 e Iván 80 000.', { a: 1, b: 4, r: '20 000 y 80 000' }],
        ['Error 2: dividir entre el número de personas y no entre la suma de las partes.', { r: 'entre 5, no entre 2' }],
        ['Error 3: en el inverso, darle más a quien está más lejos o faltó más.', { r: 'el inverso va al revés' }],
        ['Error 4: cambiar el orden. En 1 : 4, la parte pequeña es la de Ema, no la de Iván.', { a: 4, b: 1, r: 'al revés, no' }],
        ['Antes de terminar, revisa que las partes sumen el total.', { a: 1, b: 4, r: '20 000 + 80 000 = 100 000' }],
      ], 'Se divide entre la suma de las partes, no entre las personas.'),
      cas('Juan faltó **1** día y Eva **2**. Reparten **90 000** al revés de las faltas.', [['$\\text{Juan}$', '60 000'], ['$\\text{Eva}$', '30 000']],
        ['60 000', '30 000', '45 000', '90 000', '20 000'], 'Quien faltó menos recibe más: ¿cuántas veces más?', 'Partes 2 : 1, cada una de 30 000: Juan 60 000 y Eva 30 000.')],
    ['Ahora sí, un problema',
      haz(bolsa, 'Tres primos cuidaron una finca **2, 3 y 4** días y reciben **270 000** según los días. Mueve la perilla hasta lo que vale **un día** (en miles).', { a: 2, b: 3, c: 4, tot: 270, pv: 0, k: 1, nm: 'Saúl,Gina,Marco', t: '270 000 por los días', r: '' },
        [sl('pv', 0, 60, 'un día (miles)')], { pv: 30 }, 'Cada día trabajado es una parte: cuenta todos los días.', '2 + 3 + 4 = 9 días y 270 000 ÷ 9 = 30 000.')],
  ], 'Repartir en proporción: se suman las partes, se divide y se comprueba que todo cuadre.');

  // ============================================================================================= 3 · interés simple
  xpLec('ari-problemas-3', [
    ['Desde cero: prestar cuesta',
      mira(escalera, 'Don Fabio pide prestado en la cooperativa para arreglar su tienda. Prestar **cuesta**: eso es el interés.', { m: 0, iv: 6, C: 300, cp: 0, t: '', r: '' }, [
        ['Lo que le prestan, 300 000, se llama capital. Es el bloque de abajo.', { t: 'préstamo de 300 000', r: 'capital: 300 000' }],
        ['La cooperativa cobra 2 % cada mes. Ese porcentaje se llama tasa.', { r: 'tasa: 2 % mensual' }],
        ['El 2 % de 300 000 es 300 000 · 0.02 = 6 000. Eso cuesta un mes.', { m: 1, r: 'un mes: 6 000' }],
        ['Cada mes que pasa se suma otro escalón de 6 000. Los meses son el tiempo.', { m: 3, r: 'tres meses: 18 000' }],
        ['Lo que se paga por usar la plata es el interés: aquí, 18 000.', { r: 'interés: 18 000' }],
        ['Capital, tasa y tiempo: con esos tres datos se calcula todo.', { r: 'capital, tasa y tiempo' }],
      ], 'Capital: lo prestado. Tasa: el porcentaje por periodo. Tiempo: cuántos periodos.'),
      haz(escalera, 'Le prestan **400 000** al **3 %** mensual. Sube el primer escalón hasta el interés de **un mes** (en miles).', { m: 4, iv: 0, C: 400, cp: 0, t: '400 000 al 3 % mensual', r: '' },
        [sl('iv', 0, 30, 'un mes (miles)')], { iv: 12 }, 'El 3 % es 3 de cada 100: parte la deuda en 100 y toma 3.', '400 000 · 0.03 = 12 000 cada mes.')],
    ['La escalera pareja',
      mira(escalera, 'Con interés **simple**, el porcentaje siempre se saca del capital. Por eso todos los escalones son iguales.', { m: 1, iv: 5, C: 250, cp: 0, t: '250 000 al 2 % mensual', r: '' }, [
        ['Un mes: 250 000 · 0.02 = 5 000.', { r: 'mes 1: 5 000' }],
        ['El segundo mes se cobra otra vez el 2 % de 250 000: otros 5 000.', { m: 2, r: 'dos meses: 10 000' }],
        ['No se cobra sobre los 5 000 de antes: el capital no cambia.', { r: 'siempre sobre 250 000' }],
        ['En seis meses son seis escalones iguales: 6 · 5 000 = 30 000.', { m: 6, r: '6 · 5 000 = 30 000' }],
        ['Al final se paga el capital más el interés: 250 000 + 30 000 = 280 000. Eso es el monto.', { r: 'monto: 280 000' }],
      ], 'Interés simple: el mismo escalón cada periodo. Monto = capital + interés.'),
      cas('Un préstamo de **150 000** al **4 %** mensual de interés simple.', [['$\\text{interés de un mes}$', '6 000'], ['$\\text{interés de 5 meses}$', '30 000'], ['$\\text{monto a los 5 meses}$', '180 000']],
        ['6 000', '30 000', '180 000', '156 000', '60 000'], 'Primero el escalón de un mes; los demás son iguales.', '150 000 · 0.04 = 6 000; 5 · 6 000 = 30 000; 150 000 + 30 000 = 180 000.')],
    ['La fórmula',
      mira(maquina({ C: '500 000', r: '0.03', t: '4', I: '60 000', M: '560 000' }), 'Lo que hicimos con la escalera cabe en una fórmula corta: $I = C \\cdot r \\cdot t$.', { k: 0, t: '500 000 al 3 % mensual por 4 meses', r: '' }, [
        ['C es el capital: 500 000. Entra a la máquina.', { k: 1, r: 'C = 500 000' }],
        ['r es la tasa en decimal: 3 % se escribe 0.03, tres de cada cien.', { k: 2, r: 'r = 0.03' }],
        ['t es el tiempo, en la unidad de la tasa: 4 meses, porque la tasa es mensual.', { k: 3, r: 't = 4' }],
        ['Sale el interés: 500 000 · 0.03 · 4 = 60 000.', { k: 4, r: 'I = 60 000' }],
        ['El monto suma lo prestado y el interés: 500 000 + 60 000 = 560 000.', { k: 5, r: 'monto = 560 000' }],
      ], 'I = C · r · t, con la tasa en decimal y el tiempo en la unidad de la tasa.'),
      cas('Pasa cada tasa a **decimal** para usarla en la fórmula.', [['$5\\,\\%$', '0.05'], ['$12\\,\\%$', '0.12'], ['$0.5\\,\\%$', '0.005']],
        ['0.05', '0.12', '0.005', '0.5', '1.2'], 'Un porcentaje dice cuántos de cada 100: divide entre 100.', '5 ÷ 100 = 0.05, 12 ÷ 100 = 0.12 y 0.5 ÷ 100 = 0.005.')],
    ['Meses y años',
      mira(anio, 'Muchas tasas son **anuales**, pero el préstamo dura meses. Tasa y tiempo deben ir en la misma unidad.', { m: 0, ra: 24, t: 'tasa: 24 % al año', r: '' }, [
        ['Un año tiene 12 meses. La tasa del año, 24 %, se reparte entre los 12.', { r: '24 % en 12 meses' }],
        ['A cada mes le toca 24 ÷ 12 = 2 %.', { m: 1, r: '2 % por mes' }],
        ['Si el préstamo dura 5 meses, se cuentan 5 cajitas: 5 · 2 % = 10 %.', { m: 5, r: '5 meses: 10 %' }],
        ['Con un capital de 200 000, el interés es el 10 % de 200 000: 20 000.', { r: '200 000 · 0.10 = 20 000' }],
        ['Error típico: usar 24 % con 5 meses. Daría 120 %, ¡más que lo prestado!', { r: '24 · 5 = 120: no' }],
      ], 'Tasa anual entre 12 = tasa mensual. Años por 12 = meses.'),
      cas('Un préstamo de **100 000** al **12 %** anual, por **6 meses**.', [['$\\text{tasa mensual}$', '1 %'], ['$\\text{interés de los 6 meses}$', '6 000']],
        ['1 %', '6 000', '72 000', '12 000', '2 %'], 'Reparte la tasa del año entre los 12 meses.', '12 % ÷ 12 = 1 % al mes; en 6 meses, 6 % de 100 000 = 6 000.')],
    ['Hallar el tiempo o la tasa',
      mira(escalera, 'A veces se sabe el interés y se busca **cuántos meses** o **qué tasa**. La escalera responde al revés.', { m: 0, iv: 8, C: 400, cp: 0, t: '400 000 al 2 % mensual', r: '' }, [
        ['Paola prestó 400 000 al 2 % mensual. Quiere ganar 40 000.', { r: 'meta: 40 000' }],
        ['Cada escalón vale 400 000 · 0.02 = 8 000.', { m: 1, r: 'un mes: 8 000' }],
        ['¿Cuántos escalones de 8 000 hacen 40 000? 40 000 ÷ 8 000 = 5.', { m: 5, r: '5 meses' }],
        ['Al revés: si en 3 meses ganó 24 000, un mes fue 24 000 ÷ 3 = 8 000.', { m: 3, r: 'un mes: 8 000' }],
        ['Y 8 000 de 400 000 es 8 000 ÷ 400 000 = 0.02: la tasa es 2 %.', { r: 'tasa: 2 %' }],
      ], 'Tiempo: interés ÷ interés de un periodo. Tasa: interés de un periodo ÷ capital.'),
      cas('Halla lo que falta, con interés simple.', [['$\\text{meses: 200 000 al 3 \\% gana 30 000}$', '5'], ['$\\text{tasa: 400 000 gana 8 000 en un mes}$', '2 %']],
        ['5', '2 %', '10', '20 %', '6'], 'Busca primero el interés de un solo mes.', '200 000 · 0.03 = 6 000 y 30 000 ÷ 6 000 = 5; 8 000 ÷ 400 000 = 0.02.')],
    ['Simple y compuesto',
      mira(escalera, 'Hay otra forma de cobrar: el **compuesto**, que cobra interés también sobre el interés.', { m: 6, iv: 10, C: 100, sc: 0.8, cp: 0, t: '100 000 al 10 % mensual', r: '' }, [
        ['Simple: cada mes se suma el 10 % de 100 000, siempre 10 000. Escalones iguales.', { r: 'simple: +10 000 cada mes' }],
        ['Compuesto: el segundo mes se cobra el 10 % de 110 000, o sea 11 000.', { cp: 1, r: 'compuesto: +10 000, +11 000…' }],
        ['El tercer mes, el 10 % de 121 000: 12 100. Cada escalón crece.', { r: '+12 100' }],
        ['Por eso la línea del compuesto se curva hacia arriba y se separa de la escalera.', { r: 'el compuesto crece más' }],
        ['En esta lección trabajamos el simple: escalones iguales, I = C · r · t.', { cp: 0, r: 'aquí: interés simple' }],
      ], 'Simple: escalones iguales. Compuesto: interés sobre el interés, escalones que crecen.'),
      cas('**1 000** al **10 %** por periodo, durante 2 periodos.', [['$\\text{monto con interés simple}$', '1 200'], ['$\\text{monto con interés compuesto}$', '1 210']],
        ['1 200', '1 210', '1 100', '1 020', '2 000'], 'En el compuesto, el segundo periodo cobra sobre 1 100.', 'Simple: 1 000 + 100 + 100 = 1 200. Compuesto: 1 100 + 110 = 1 210.')],
    ['Errores comunes',
      mira(escalera, 'Tres tropiezos del interés. Míralos una vez para **no caer** en ellos.', { m: 4, iv: 9, C: 300, cp: 0, t: '300 000 al 3 % mensual, 4 meses', r: '' }, [
        ['Error 1: usar 3 en vez de 0.03. 300 000 · 3 daría 900 000 en un solo mes.', { r: '3 % es 0.03' }],
        ['Bien hecho: 300 000 · 0.03 = 9 000 por mes; en 4 meses, 36 000.', { r: '4 · 9 000 = 36 000' }],
        ['Error 2: mezclar unidades. Una tasa mensual va con meses; una anual, con años.', { r: 'la misma unidad' }],
        ['Error 3: confundir interés con monto. Interés: 36 000. Monto: 336 000.', { r: 'interés ≠ monto' }],
        ['Lee la pregunta: ¿pide lo que se gana o lo que se paga al final?', { r: '¿interés o monto?' }],
      ], 'Tasa en decimal, la misma unidad de tiempo y leer si piden interés o monto.'),
      cas('**500 000** al **2 %** mensual por **3** meses.', [['$\\text{interés}$', '30 000'], ['$\\text{monto}$', '530 000']],
        ['30 000', '530 000', '3 000 000', '510 000', '10 000'], 'El interés es lo que se gana; el monto le suma el capital.', '500 000 · 0.02 · 3 = 30 000 y 500 000 + 30 000 = 530 000.')],
    ['Ahora sí, un problema',
      haz(escalera, 'Camila presta **600 000** al **2 %** mensual. Mueve la perilla hasta los **meses** en que el interés llega a **60 000**.', { m: 0, iv: 12, C: 600, sc: 0.8, mx: 10, cp: 0, t: '600 000 al 2 % mensual', r: '' },
        [sl('m', 0, 10, 'meses')], { m: 5 }, 'Halla cuánto gana en un mes y mira cuántos escalones hacen 60 000.', '600 000 · 0.02 = 12 000 al mes y 60 000 ÷ 12 000 = 5 meses.')],
  ], 'Interés simple: escalones iguales, I = C · r · t, con la tasa en decimal y el tiempo en su unidad.');

  // ============================================================================================= 4 · problemas de varios pasos
  xpLec('ari-problemas-4', [
    ['Desde cero: una historia con números',
      mira(papel([['Doña Rosa compra 3 libras de arroz.', 'd'], ['Cada libra cuesta 2 500.', 'd'], ['La tienda abre a las 7 de la mañana.', 's'], ['Paga con un billete de 10 000.', 'd'], ['¿Cuánto le devuelven?', 'p']]),
        'Un problema de palabras es una **historia corta**. Cada frase trae un dato, un dato que sobra o la pregunta.', { k: 0, t: '', r: '' }, [
        ['Primero leemos la historia completa, sin hacer cuentas.', { t: 'en la tienda de don Mario' }],
        ['Primera frase: 3 libras. Es un dato.', { k: 1 }],
        ['Segunda: 2 500 cada libra. Otro dato.', { k: 2 }],
        ['La hora en que abre la tienda no cambia la cuenta: es un dato que sobra.', { k: 3 }],
        ['Paga con 10 000: dato. Y la última frase es la pregunta: las vueltas.', { k: 5 }],
        ['Plan: gasto 3 · 2 500 = 7 500; vueltas 10 000 − 7 500 = 2 500.', { r: 'vueltas: 2 500' }],
      ], 'Cada frase es un paso: datos que sirven, datos que sobran y la pregunta.'),
      cas('Andrés compra **4** empanadas de **1 500** y paga con **10 000**. Completa el plan.', [['$\\text{gasto}$', '6 000'], ['$\\text{vueltas}$', '4 000']],
        ['6 000', '4 000', '5 500', '16 000', '1 500'], 'Primero lo que gasta; después lo que le devuelven.', '4 · 1 500 = 6 000 y 10 000 − 6 000 = 4 000.')],
    ['Separar los datos',
      mira(papel([['En el torneo del barrio hay 6 equipos.', 'd'], ['Cada equipo tiene 8 jugadores.', 'd'], ['El torneo empezó en marzo.', 's'], ['Las camisetas son azules.', 's'], ['¿Cuántos jugadores hay?', 'p']]),
        'Antes de calcular se hacen tres listas: **lo que se sabe**, **lo que se pregunta** y **lo que sobra**.', { k: 0, t: '', r: '' }, [
        ['Leemos: un torneo, equipos, jugadores, un mes y un color.', { t: 'el torneo del barrio' }],
        ['6 equipos y 8 jugadores por equipo: son datos que sirven.', { k: 2 }],
        ['Marzo y el color de las camisetas no cuentan jugadores: sobran.', { k: 4 }],
        ['La pregunta pide jugadores. Sirven 6 y 8: 6 · 8 = 48.', { k: 5, r: '6 · 8 = 48 jugadores' }],
        ['Los exámenes ponen datos de más a propósito. No hay que usarlos todos.', { r: 'no todo dato se usa' }],
      ], 'Separar: qué se sabe, qué se pregunta y qué sobra.'),
      cas('**5** amigas compran **2** helados cada una a **3 000**. La heladería queda a **4** cuadras. Completa.', [['$\\text{helados}$', '10'], ['$\\text{total a pagar}$', '30 000']],
        ['10', '30 000', '12 000', '4', '7'], 'Las cuadras no cambian la cuenta: busca los datos que sí sirven.', '5 · 2 = 10 helados y 10 · 3 000 = 30 000.')],
    ['Dibujar con barras',
      mira(barras, 'Cuando un problema compara cantidades, un **dibujo con barras** muestra la cuenta sin adivinar.', { val: 12, sc: 5, vz: 2, ex: 0, k: 0, mt: 0, sv: 0, la: 'Lucas', lb: 'Marta', tot: '', t: '', r: '' }, [
        ['Marta tiene el doble de canicas que Lucas. Lucas: un bloque; Marta: dos bloques iguales.', { t: 'Marta tiene el doble' }],
        ['Entre los dos tienen 36. Abajo van juntos: tres bloques iguales.', { k: 1, tot: '36', r: '3 bloques = 36' }],
        ['Tres bloques iguales son 36: cada bloque vale 36 ÷ 3 = 12.', { sv: 1, r: '36 ÷ 3 = 12' }],
        ['Lucas tiene 12 y Marta 2 · 12 = 24. Comprobación: 12 + 24 = 36.', { r: '12 y 24' }],
        ['Si Marta tuviera 6 más que Lucas, su barra sería un bloque y un pedazo de 6.', { vz: 1, ex: 6, sv: 0, k: 0, tot: '', t: 'Marta tiene 6 más', r: 'un bloque y 6' }],
      ], 'Barras: «el doble» son dos bloques iguales; «6 más» es un bloque y un pedazo.'),
      haz(barras, 'Pía tiene el **triple** de stickers que Tomás; juntos tienen **48**. Estira el bloque de Tomás hasta que los de abajo lleguen a la marca.', { val: 2, sc: 5, vz: 3, ex: 0, k: 1, mt: 48, sv: 1, la: 'Tomás', lb: 'Pía', tot: '', t: '', r: '' },
        [sl('val', 2, 20, 'stickers de Tomás')], { val: 12 }, 'Tomás es un bloque y Pía tres: son cuatro bloques iguales.', '48 ÷ 4 = 12: Tomás 12 y Pía 36.')],
    ['Barras con «más»',
      mira(barras, 'Si uno tiene **tanto más** que el otro, se quita primero ese pedazo y quedan barras iguales.', { val: 20, sc: 4, vz: 1, ex: 10, k: 1, mt: 0, sv: 0, la: 'Ciro', lb: 'Dana', tot: '50', t: 'Dana tiene 10 000 más', r: '' }, [
        ['Ciro y Dana tienen 50 000 entre los dos, y Dana tiene 10 000 más.', { r: 'juntos: 50 000' }],
        ['Dana es un bloque como el de Ciro más un pedazo de 10 000.', { r: 'un bloque + 10 000' }],
        ['Quitamos el pedazo: 50 000 − 10 000 = 40 000 quedan en dos bloques iguales.', { ex: 0, tot: '40', r: '50 − 10 = 40' }],
        ['Cada bloque: 40 000 ÷ 2 = 20 000. Ciro tiene 20 000.', { sv: 1, r: '40 ÷ 2 = 20' }],
        ['Dana: 20 000 + 10 000 = 30 000. Comprobación: 20 000 + 30 000 = 50 000.', { ex: 10, tot: '50', r: '20 000 y 30 000' }],
      ], 'Con «más»: se quita la diferencia, se reparte en partes iguales y se devuelve.'),
      cas('Entre Sergio y Lina tienen **50** láminas; Lina tiene **8** más.', [['$\\text{Sergio}$', '21'], ['$\\text{Lina}$', '29']],
        ['21', '29', '25', '42', '58'], 'Quita primero las 8 de más y reparte lo que queda en dos.', '50 − 8 = 42, 42 ÷ 2 = 21 y 21 + 8 = 29.')],
    ['Hacia atrás',
      mira(vuelta({ ops: ['× 2', '− 6 000'], inv: ['÷ 2', '+ 6 000'], vals: ['10 000', '20 000', '14 000'] }),
        'Si conoces el **final** de la historia, puedes devolverte paso a paso hasta el comienzo.', { k: 0, t: '', r: '' }, [
        ['Simón duplicó su plata, luego gastó 6 000 y le quedaron 14 000. ¿Con cuánto empezó?', { t: 'el final: 14 000' }],
        ['De ida: comienzo, por 2, menos 6 000, final. El comienzo es lo que no sabemos.', { r: 'el comienzo es ?' }],
        ['Nos devolvemos desde el último paso, haciendo lo contrario: lo que se restó, se suma.', { k: 1, r: '14 000 + 6 000 = 20 000' }],
        ['Antes había duplicado: lo contrario de duplicar es partir en dos.', { k: 2, r: '20 000 ÷ 2 = 10 000' }],
        ['Empezó con 10 000. Comprobación: 10 000 · 2 = 20 000 y 20 000 − 6 000 = 14 000.', { r: 'empezó con 10 000' }],
      ], 'Hacia atrás: desde el final, cada paso al revés y en el orden contrario.'),
      cas('Un número se multiplicó por **3**, se le sumó **6** y dio **30**. Devuélvete.', [['$\\text{antes de sumar 6}$', '24'], ['$\\text{el número}$', '8']],
        ['24', '8', '36', '12', '10'], 'Empieza por el último paso: lo que se sumó, se resta.', '30 − 6 = 24 y 24 ÷ 3 = 8.')],
    ['Estimar y comprobar',
      mira(estima([[8900, 'cuaderno'], [21300, 'colores'], [14600, 'tijeras']], 50000), 'Antes de pagar, **una cuenta redondeada** dice si el resultado tiene sentido.', { k: 0, s: 0, t: '', r: '' }, [
        ['En la papelería, Sofía lleva un cuaderno de 8 900, colores de 21 300 y tijeras de 14 600.', { t: 'tres precios, en miles' }],
        ['Redondeamos cada precio al mil más cercano: 9 000, 21 000 y 15 000.', { k: 1, r: '9 + 21 + 15' }],
        ['La estimación es fácil de sumar: 9 000 + 21 000 + 15 000 = 45 000.', { s: 1, r: 'cerca de 45 000' }],
        ['La cuenta exacta da 44 800: muy cerca. Si diera 4 480 o 448 000, algo estaría mal.', { r: 'exacta: 44 800' }],
        ['Comprobar es otra cosa: poner la respuesta en la historia y ver si cumple todo.', { r: 'estimar y comprobar' }],
      ], 'Estimar avisa si el resultado es razonable; comprobar, si cumple la historia.'),
      cas('Estima redondeando al **mil** más cercano: **3 900** + **7 200** + **5 800**.', [['$\\text{estimación}$', '17 000'], ['$\\text{cuenta exacta}$', '16 900']],
        ['17 000', '16 900', '15 000', '169 000', '1 690'], 'Redondea cada uno antes de sumar y compara con la cuenta exacta.', '4 000 + 7 000 + 6 000 = 17 000; la exacta da 16 900.')],
    ['Errores comunes',
      mira(papel([['Usar todos los números que aparecen.', 'e'], ['Responder otra cosa que la pregunta.', 'e'], ['No comprobar al final.', 'e'], ['Datos, dibujo, cuentas y revisar.', 'o']]),
        'Tres tropiezos de los problemas largos. Míralos una vez para **no caer** en ellos.', { k: 0, t: '', r: '' }, [
        ['Error 1: meter en la cuenta un dato que sobra, como la hora o el color.', { k: 1, t: 'tropiezos de siempre' }],
        ['Error 2: hallar algo que no se pide, como el gasto cuando preguntan las vueltas.', { k: 2 }],
        ['Error 3: no revisar. Si un bebé resulta de 45 años, algo falló.', { k: 3 }],
        ['El remedio es un plan corto: separar datos, dibujar, calcular y comprobar.', { k: 4, r: 'un plan en cuatro pasos' }],
      ], 'Antes de responder: ¿usé los datos que sirven, respondí la pregunta y comprobé?'),
      cas('Un bebé de **2** años y su papá de **31** toman el bus de las **8**. ¿Cuántos años le lleva el papá?', [['$\\text{diferencia de edades}$', '29'], ['$\\text{dato que sobra}$', '8']],
        ['29', '8', '33', '2', '31'], 'La hora del bus no tiene que ver con las edades.', '31 − 2 = 29 años; la hora del bus sobra.')],
    ['Ahora sí, un problema',
      haz(barras, 'Un cuaderno y un lápiz cuestan **9 000**; el cuaderno vale **5 000** más. Estira el bloque del lápiz (en miles) hasta que los de abajo lleguen a la marca.', { val: 0, sc: 12, vz: 1, ex: 5, k: 1, mt: 9, sv: 1, la: 'lápiz', lb: 'cuaderno', tot: '', t: '', r: '' },
        [sl('val', 0, 7, 'lápiz (miles)')], { val: 2 }, 'Quita los 5 000 de más y reparte lo que queda en dos.', '9 000 − 5 000 = 4 000 y 4 000 ÷ 2 = 2 000.')],
  ], 'Varios pasos: separar datos, dibujar, plantear, calcular y comprobar.');

  const reparte = (id, practica) => { EXPLORA[id].practica = practica; };
  reparte('ari-problemas-1', {
    'Desde cero: nivelar torres': ['pb-nivela'], 'La suma escondida': ['pb-suma-total', 'pb-cual-promedio'], 'El dato que falta': ['pb-falta-dato'],
    'Alguien entra o sale': ['pb-entra-sale'], 'Notas que pesan más': ['pb-ponderado'], 'Errores comunes': ['pb-trampa-promedios'], 'Ahora sí, un problema': ['pb-tiro-promedio'],
  });
  reparte('ari-problemas-2', {
    'Desde cero: dar más a quien puso más': ['pb-bolsa-partes'], 'Por partes': ['pb-total-desde-parte'], 'Por aportes o por horas': ['pb-vaca-vuelto', 'pb-horas-cosecha'],
    'Al revés: el reparto inverso': ['pb-faltas-partes', 'pb-fincas-camino'], 'Comprobar el reparto': ['pb-reparto-revisa'], 'Ahora sí, un problema': ['pb-tiro-tajada'],
  });
  reparte('ari-problemas-3', {
    'Desde cero: prestar cuesta': ['pb-escalera-interes'], 'La escalera pareja': ['pb-cdt-anos'], 'La fórmula': ['pb-formula-interes'], 'Meses y años': ['pb-ano-en-meses'],
    'Hallar el tiempo o la tasa': ['pb-cuantos-meses', 'pb-cual-tasa'], 'Simple y compuesto': ['pb-simple-compuesto'], 'Ahora sí, un problema': ['pb-tiro-alcancia'],
  });
  reparte('ari-problemas-4', {
    'Desde cero: una historia con números': ['pb-bus-datos'], 'Separar los datos': ['pb-plan-tienda'], 'Dibujar con barras': ['pb-barras-veces'], 'Barras con «más»': ['pb-barras-mas'],
    'Hacia atrás': ['pb-hacia-atras'], 'Estimar y comprobar': ['pb-estima-mercado', 'pb-revisa-respuesta'], 'Ahora sí, un problema': ['pb-tiro-pasos'],
  });
}
