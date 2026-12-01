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
