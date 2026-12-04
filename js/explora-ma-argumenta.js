// Preicfes · Matemáticas · mundo icf-ma-argumenta: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Es el último mundo de la ruta: cada lección vuelve a escenas de mundos anteriores (porcentajes, conjuntos, primos, áreas,
// sistemas, promedios) para validarlas. Tres ambientes: la pizarra del detective, el tribunal y el expediente.
// Los números de aquí no salen en los ejercicios de la lección.
{
  const signo = x => String(x).replace('-', '−');
  // Cinta de números del 1 al 20, con la marca que se arrastra.
  const NX = k => 18 + k * 15.2;
  const cinta = (K, n, marca, cls = 'fa') => {
    let h = K.l(NX(1) - 8, 120, NX(20) + 8, 120, 'lm');
    for (let k = 1; k <= 20; k++) h += K.l(NX(k), 115, NX(k), 125, 'lm') + (k === n ? '' : K.t(NX(k), 142, k, 's tm'));
    return h + K.r(NX(n) - 12, 128, 24, 20, cls, 6) + K.t(NX(n), 142, n, 'b') + (marca ? K.t(NX(n), 106, marca, 's ta') : '');
  };
  // Recta de −6 a 6.
  const RX = x => 170 + x * 24;
  const recta = (K, y = 120) => {
    let h = K.l(RX(-6.5), y, RX(6.5), y, 'lm');
    for (let x = -6; x <= 6; x++) h += K.l(RX(x), y - 5, RX(x), y + 5, x ? 'lm' : 'la') + K.t(RX(x), y + 20, signo(x), 's tm');
    return h;
  };

  // ================================================================================== lección 1: la pizarra del detective
  // Porcentajes (mundo 3): bajar 20 % y luego subir 20 % no deja el precio igual.
  const vueltaPorcentaje = (v, K) => {
    const Y = q => 180 - q * 1.4, bar = (x, q, et, cls) => K.r(x - 26, Y(q), 52, 180 - Y(q), cls, 4) + K.t(x, Y(q) - 6, q, 'b') + K.t(x, 198, et, 's tm');
    let h = K.l(24, 180, 320, 180, 'lm') + bar(60, 100, 'precio', 'fa');
    h += K.f(v.b, bar(170, 80, '− 20 %', 'fc') + K.ar(92, 50, 140, 64, 'lm') + K.t(116, 46, '× 0.8', 's tm'));
    h += K.f(v.s, bar(280, 96, '+ 20 %', 'fo') + K.ar(202, 64, 250, 50, 'lm') + K.t(226, 46, '× 1.2', 's tm'));
    return h + K.f(v.c, K.l(34, Y(100), 310, Y(100), 'lf d') + K.t(310, Y(100) - 6, 'no vuelve a 100', 's tf', 'end'));
  };
  // «Si termina en 0, es par»: la regla no va al revés.
  const cintaPar = (v, K) => {
    let h = K.r(20, 14, 300, 30, 'fc', 8) + K.t(170, 34, '«Si termina en 0, es par»', 's ta');
    const par = v.n % 2 === 0, cero = v.n % 10 === 0;
    h += cinta(K, v.n, par ? 'par' : 'impar', par && !cero ? 'fg' : 'fa');
    return h + K.t(170, 78, par && !cero ? 'es par y no termina en 0' : cero ? 'termina en 0 y es par: cumple la regla' : 'impar: no dice nada', par && !cero ? 's tg' : 's tm');
  };
  // Conjuntos (mundo 5): «si llueve, el piso se moja» pone un conjunto dentro de otro.
  const vennLluvia = (v, K) => {
    const px = 10 + v.x * 10, py = 10 + v.y * 10, d = Math.hypot(px - 150, py - 100), dentro = d < 82, chico = Math.hypot(px - 150, py - 116) < 40;
    let h = K.c(150, 100, 82, 'fn') + K.c(150, 116, 40, 'fa') + K.t(150, 36, 'piso mojado', 's tm') + K.t(150, 120, 'llueve', 's ta');
    h += K.c(px, py, 8, dentro ? 'fo' : 'fg');
    return h + K.t(330, 196, dentro ? (chico ? 'llovió: el piso se mojó' : 'mojado, sin saber si llovió') : 'piso seco: no llovió', dentro ? 's tm' : 's tg', 'end');
  };
  // Hace falta, pero no basta: dos lados iguales no hacen equilátero al triángulo.
  const isosceles = (v, K) => {
    const A = [100, 180], B = [240, 180], P = [v.x, v.y], la = Math.hypot(P[0] - A[0], P[1] - A[1]), lb = Math.hypot(P[0] - B[0], P[1] - B[1]);
    const iso = Math.abs(la - lb) < 1, eq = iso && Math.abs(la - 140) < 8;
    let h = K.p([A, B, P], iso ? (eq ? 'fo' : 'fg') : 'fn') + K.t(170, 198, '140', 's tm');
    h += K.t((A[0] + P[0]) / 2 - 10, (A[1] + P[1]) / 2, Math.round(la), 's tm', 'end') + K.t((B[0] + P[0]) / 2 + 10, (B[1] + P[1]) / 2, Math.round(lb), 's tm', 'start');
    return h + K.t(330, 24, eq ? 'equilátero' : iso ? 'dos iguales, no equilátero' : 'tres lados distintos', iso && !eq ? 's tg' : 's tm', 'end');
  };
  // Paso a paso: el 15 % de 80 en una barra de 20 casillas de 4.
  const barraPorciento = (v, K) => {
    let h = '';
    for (let k = 0; k < 20; k++) h += K.r(20 + k * 15, 90, 14, 40, k < v.c ? 'fa' : 'fn', 2);
    h += K.cota(20, 150, 320, 150, '80 = 20 casillas de 4');
    h += K.t(20, 70, 'cada casilla: 5 % = 4', 's tm', 'start');
    return h + K.t(320, 70, `${v.c * 5} % → ${v.c * 4}`, 'b ta', 'end');
  };
  // El área no crece como el lado.
  const cuadrados = (v, K) => {
    const u = 20, o = [40, 176];
    let h = '';
    for (let i = 0; i < v.s; i++) for (let j = 0; j < v.s; j++) h += K.r(o[0] + i * u, o[1] - (j + 1) * u, u - 2, u - 2, i < 3 && j < 3 ? 'fa' : 'fo', 2);
    h += K.r(o[0] - 1, o[1] - 3 * u - 1, 3 * u, 3 * u, 'fn d', 2);
    return h + K.t(330, 60, `lado ${v.s}: área ${v.s * v.s}`, 'b ta', 'end') + K.t(330, 84, `${Math.round(v.s * v.s / 9 * 100) / 100} veces la de lado 3`, 's tm', 'end');
  };
  // Lo que viene: un «todos» cae con un solo caso.
  const primos = (v, K) => {
    const P = [3, 5, 7, 11, 13, 17, 19];
    let h = K.t(170, 30, '«Todos los primos son impares»', 's ta');
    P.forEach((q, i) => { h += K.f(v.a, K.r(26 + i * 42, 70, 34, 34, 'fa', 6) + K.t(43 + i * 42, 93, q, 'b')); });
    h += K.f(v.b, K.r(150, 130, 40, 40, 'fo', 6) + K.t(170, 156, '2', 'b') + K.t(170, 190, 'primo y par', 's to'));
    return h + K.f(v.c, K.l(30, 30, 310, 30, 'lo'));
  };

  xpCambia('icf-ma-argumenta-1', {
    '^': { ...xpMira('dibujo', 'Viene de los porcentajes: un descuento y un aumento del mismo porcentaje no se cancelan, porque se sacan de bases distintas. Ese error suena lógico.', { dib: vueltaPorcentaje, v: { b: 0, s: 0, c: 0 }, alto: 206 }, [
      ['Un precio de cien. Baja el veinte por ciento: se multiplica por cero coma ocho.', { b: 1 }],
      ['Queda en ochenta. Ahora sube el veinte por ciento, pero de ochenta.', { b: 1, s: 1 }],
      ['Queda en noventa y seis: no vuelve a cien.', { b: 1, s: 1, c: 1 }],
      ['Decir «bajó y subió lo mismo, queda igual» suena lógico, y es falso.', { b: 1, s: 1, c: 1 }],
    ], 'Un porcentaje se saca de lo que hay en ese momento: bajar y subir lo mismo no deja igual.'), conecta: 'icf-ma-proporcion-2' },
    'Subraya la afirmación **verdadera**': xpHaz('dibujo', '«Si un número termina en 0, es par» es verdadera. ¿Vale al revés? Lleva la marca a un número **par** que **no** termine en 0.', { dib: cintaPar, v: { n: 10 }, cumple: v => v.n % 2 === 0 && v.n % 10 !== 0, sol: { n: 4 }, alto: 160,
      manijas: [{ k: 'n', min: 1, max: 20, paso: 1, cara: 'h', en: v => [NX(v.n), 138], de: x => (x - 18) / 15.2 }],
      lee: v => `${v.n}: ${v.n % 2 ? 'impar' : 'par'}, ${v.n % 10 ? 'no termina en 0' : 'termina en 0'}`, dice: () => 'Busca un par que acabe en otra cifra.' }, 'Una afirmación verdadera puede ser falsa al revés: «si es par, termina en 0» no vale.'),
    'El piso está seco': { ...xpHaz('dibujo', 'Como en los diagramas de conjuntos: «si llueve, el piso se moja» pone «llueve» dentro de «piso mojado». El piso está seco: lleva el punto a donde debe estar.', { dib: vennLluvia, v: { x: 15, y: 11 }, cumple: v => Math.hypot(10 + v.x * 10 - 150, 10 + v.y * 10 - 100) > 86, sol: { x: 29, y: 10 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [31, 18], paso: [1, 1], cara: 'xy', en: v => [10 + v.x * 10, 10 + v.y * 10], de: (x, y) => [(x - 10) / 10, (y - 10) / 10] }],
      lee: v => (Math.hypot(10 + v.x * 10 - 150, 10 + v.y * 10 - 100) > 86 ? 'fuera de los dos círculos' : 'dentro de «piso mojado»'), dice: () => 'Seco quiere decir fuera del círculo grande.' }, 'Si no pasa lo segundo, no pasó lo primero: fuera del grande, fuera del chico.'), conecta: 'icf-ma-numeros-2' },
    'para que un triángulo sea **equilátero**': xpHaz('dibujo', 'Para ser equilátero **hace falta** tener dos lados iguales. ¿Basta? Arrastra la punta hasta un triángulo con dos lados iguales que **no** sea equilátero.', { dib: isosceles, v: { x: 120, y: 90 }, cumple: v => v.x === 170 && Math.abs(Math.hypot(70, 180 - v.y) - 140) > 12, sol: { x: 170, y: 120 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [60, 20], max: [280, 160], paso: [10, 10], cara: 'xy', en: v => [v.x, v.y], de: (x, y) => [x, y] }],
      lee: v => { const a = Math.round(Math.hypot(v.x - 100, v.y - 180)), b = Math.round(Math.hypot(v.x - 240, v.y - 180)); return `lados ${a}, ${b} y 140`; }, dice: () => 'Con la punta justo en la mitad, los lados de los costados son iguales.' }, 'Dos lados iguales hacen falta para ser equilátero, pero no bastan.'),
    'el 15 % de 80': xpHaz('dibujo', 'Para el 15 % de 80, cada paso debe justificarse: 80 se parte en 20 casillas de 4 (cada una es el 5 %). Llena hasta el **15 %**.', { dib: barraPorciento, v: { c: 8 }, metas: { c: 3 }, alto: 170,
      manijas: [{ k: 'c', min: 0, max: 20, paso: 1, cara: 'h', en: v => [20 + v.c * 15, 110], de: x => (x - 20) / 15 }],
      lee: v => `$${v.c} \\cdot 5\\,\\% = ${v.c * 5}\\,\\%$ de 80 $= ${v.c * 4}$`, dice: () => '¿Cuántas veces cabe el 5 % en el 15 %?' }, 'Tres casillas de 4: el 15 % de 80 es 12. Cada paso se puede revisar.'),
    'Si duplico el lado de un cuadrado': xpHaz('dibujo', 'Dani: «si duplico el lado de un cuadrado, su área se duplica». Su cuadrado tiene lado 3. Arrastra el lado hasta el **doble** y mira el área.', { dib: cuadrados, v: { s: 4 }, metas: { s: 6 }, alto: 190,
      manijas: [{ k: 's', min: 1, max: 7, paso: 1, cara: 'h', en: v => [40 + v.s * 20, 182], de: x => (x - 40) / 20 }],
      lee: v => `$${v.s}^2 = ${v.s * v.s}$`, dice: () => 'El doble de 3 es el lado que buscas.' }, 'Con el lado doble el área es 36: cuatro veces 9. El razonamiento de Dani suena bien y es falso.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: para tumbar una afirmación con «todos» no hace falta un razonamiento largo. Basta un solo caso que la incumpla: un contraejemplo.', { dib: primos, v: { a: 0, b: 0, c: 0 }, alto: 206 }, [
      ['La afirmación: todos los primos son impares.', {}],
      ['Tres, cinco, siete, once: muchos casos a favor no la prueban.', { a: 1 }],
      ['El dos es primo y es par.', { a: 1, b: 1 }],
      ['Con ese solo caso, la afirmación queda tachada.', { a: 1, b: 1, c: 1 }],
    ], 'Un solo caso en contra tumba un «todos».'), prepara: 'icf-ma-argumenta-2' },
  });

  // ================================================================================== lección 2: el tribunal
  // Primos (mundo 1): casi todos impares.
  const criba = (v, K) => {
    const pr = n => n > 1 && [2, 3, 5, 7, 11, 13].every(d => d === n || n % d);
    let h = '';
    for (let n = 1; n <= 24; n++) {
      const x = 30 + ((n - 1) % 8) * 40, y = 40 + Math.floor((n - 1) / 8) * 44, es = pr(n);
      h += K.r(x - 16, y - 16, 32, 32, es && v.p ? (n === 2 && v.d ? 'fo' : 'fa') : 'fn', 6) + K.t(x, y + 5, n, es && v.p ? 'b' : 's tm');
    }
    return h + K.f(v.d, K.t(170, 196, 'el 2: el único primo par', 's to'));
  };
  // «Todos los meses tienen 30 días o más».
  const DIAS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MES = 'EFMAMJJASOND';
  const meses = (v, K) => {
    const Y = d => 170 - (d - 20) * 9;
    let h = K.l(16, Y(30), 288, Y(30), 'lf d') + K.t(334, Y(30) + 4, '30 días', 's tf', 'end');
    DIAS.forEach((d, i) => { const x = 30 + i * 22; h += K.r(x - 9, Y(d), 18, 170 - Y(d), i === v.m ? (d < 30 ? 'fo' : 'fa') : 'fn', 3) + K.t(x, 188, MES[i], i === v.m ? 'b' : 's tm'); });
    return h + K.t(30 + v.m * 22, Y(DIAS[v.m]) - 8, DIAS[v.m], 's ta');
  };
  // «Todo múltiplo de 3 es impar».
  const cintaTres = (v, K) => {
    const m3 = v.n % 3 === 0, par = v.n % 2 === 0;
    let h = K.r(20, 14, 300, 30, 'fc', 8) + K.t(170, 34, '«Todo múltiplo de 3 es impar»', 's ta');
    h += cinta(K, v.n, m3 ? 'de 3' : '', m3 && par ? 'fo' : 'fa');
    return h + K.t(170, 78, m3 ? (par ? 'múltiplo de 3 y par' : 'múltiplo de 3 e impar: cumple') : 'no es múltiplo de 3: no sirve', m3 && par ? 's to' : 's tm');
  };
  // «Si sumo dos números, el resultado es mayor que el primero».
  const suma = (v, K) => {
    let h = recta(K, 130) + K.c(RX(3), 130, 7, 'fa') + K.t(RX(3), 108, 'a = 3', 's ta');
    const r = 3 + v.b;
    h += K.ar(RX(3), 150, RX(r), 150, v.b > 0 ? 'lg' : 'lo');
    return h + K.c(RX(r), 130, 6, v.b > 0 ? 'fg' : 'fo') + K.t(170, 40, `3 + (${signo(v.b)}) = ${signo(r)}`, 'b') + K.t(170, 64, r > 3 ? 'mayor que 3' : 'no es mayor que 3', r > 3 ? 's tm' : 's to');
  };
  // «n² + 1 siempre es par».
  const puntos = (v, K) => {
    const n = Math.abs(v.n), u = n > 4 ? 16 : 20, o = [40, 30];
    let h = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.c(o[0] + i * u + u / 2, o[1] + j * u + u / 2, u / 2 - 3, 'fa');
    h += K.c(o[0] + n * u + 18, o[1] + u / 2, u / 2 - 3, 'fo');
    const q = v.n * v.n + 1;
    return h + K.t(330, 60, `n = ${signo(v.n)}: ${q}`, 'b', 'end') + K.t(330, 84, q % 2 ? 'impar' : 'par', q % 2 ? 's to' : 's tm', 'end');
  };
  // «Al dividir entre 2, el resultado es menor».
  const mitad = (v, K) => {
    let h = recta(K, 130) + K.c(RX(v.x), 130, 7, 'fa') + K.c(RX(v.x / 2), 130, 5, v.x / 2 < v.x ? 'fg' : 'fo');
    h += K.ar(RX(v.x), 154, RX(v.x / 2), 154, v.x / 2 < v.x ? 'lg' : 'lo');
    return h + K.t(170, 40, `${signo(v.x)} ÷ 2 = ${signo(v.x / 2)}`, 'b') + K.t(170, 64, v.x / 2 < v.x ? 'menor' : 'no es menor', v.x / 2 < v.x ? 's tm' : 's to');
  };
  // Buses cada 4 minutos y trenes cada 6, en un tablero de 1 a 36.
  const tablero = (v, K) => {
    const n = v.f * 6 + v.c + 1;
    let h = '';
    for (let k = 1; k <= 36; k++) {
      const c = (k - 1) % 6, f = Math.floor((k - 1) / 6), x = 30 + c * 38, y = 18 + f * 30, juntos = k % 12 === 0;
      h += K.r(x - 17, y, 34, 26, k === n ? (juntos && k % 24 ? 'fo' : 'fa') : juntos ? 'fc' : 'fn', 5) + K.t(x, y + 18, k, k === n ? 'b' : 's tm');
    }
    return h + K.t(330, 40, n % 4 ? 'sin bus' : 'bus', 's tm', 'end') + K.t(330, 62, n % 6 ? 'sin tren' : 'tren', 's tm', 'end') + K.t(330, 84, n % 24 ? 'no es de 24' : 'de 24', 's tm', 'end');
  };
  // Lo que viene: con un solo dato salen muchas respuestas.
  const recta8 = (v, K) => {
    const X = x => 50 + x * 30, Y = y => 180 - y * 18;
    let h = K.l(X(0), Y(0), X(8.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(8.5), 'lm') + K.t(X(8.5), Y(0) + 16, 'x', 's tm') + K.t(X(0) - 10, Y(8.5), 'y', 's tm');
    h += K.f(v.r, K.l(X(0), Y(8), X(8), Y(0), 'la') + K.t(X(5), Y(5) - 6, 'x + y = 8', 's ta', 'start'));
    for (let x = 0; x <= 8; x++) h += K.f(v.p, K.c(X(x), Y(8 - x), 4, 'fa'));
    return h + K.f(v.u, K.l(X(0), Y(2), X(8), Y(2), 'lg d') + K.c(X(6), Y(2), 7, 'fg') + K.t(X(8), Y(2) - 8, 'y = 2', 's tg', 'end'));
  };

  // Antes de primo-impostor: por qué una fórmula de primos falla. Si n es el número que se suma, todos los sumandos lo
  // tienen de factor y el resultado se arma en rectángulo. Puntos en filas (primo: una sola fila).
  const menor = m => { for (let d = 2; d * d <= m; d++) if (m % d === 0) return d; return 1; };
  const filas = (K, m, d) => {
    const cols = d > 1 ? m / d : m, sp = Math.min(14, 280 / cols);
    let h = '';
    for (let i = 0; i < m; i++) h += K.c(30 + (i % cols) * sp + sp / 2, 56 + Math.floor(i / cols) * sp, sp * 0.33, d > 1 ? 'fo' : 'fa');
    return h;
  };
  const seisN = (v, K) => {
    const n = Math.round(v.n), m = 6 * n + 5;
    let h = K.r(20, 10, 300, 28, 'fc', 8) + K.t(170, 29, '«6n + 5 es primo para todo n»', 's ta') + filas(K, m, v.f ? 5 : 1);
    h += K.t(170, 160, `n = ${n}: 6 · ${n} + 5 = ${m}`, 'b');
    return h + K.t(170, 184, v.f ? `${m} = 5 · ${m / 5}: no es primo` : 'solo en fila: primo', v.f ? 's to' : 's tm');
  };
  const dosN = (v, K) => {
    const m = 2 * v.n * v.n + 3, d = menor(m);
    let h = K.r(20, 10, 300, 28, 'fc', 8) + K.t(170, 29, '«2n² + 3 es primo para todo n»', 's ta') + filas(K, m, d);
    h += K.t(170, 150, d > 1 ? `${m} = ${d} · ${m / d}` : `${m}: solo en fila`, d > 1 ? 'b to' : 'b') + K.l(70, 180, 270, 180, 'lm');
    for (let n = 0; n <= 4; n++) h += K.l(70 + n * 50, 175, 70 + n * 50, 185, 'lm') + K.t(70 + n * 50, 200, n, 's tm');
    return h;
  };

  const ARG2_PRIMO = {
    'El primero es 3: mueve el segundo': viejo => [viejo,
      xpMira('dibujo', 'Que una fórmula funcione en los primeros casos no prueba nada. Para hallar el caso que falla, busca un n que deje sacar un **factor común**.', { dib: seisN, v: { n: 0, f: 0 }, alto: 200 }, [
        ['La afirmación: seis n más cinco es primo. Con n igual a cero da 5, que es primo.', {}],
        ['Con n igual a 1, 2, 3 y 4 salen 11, 17, 23 y 29: todos primos. Parece que siempre.', { n: 4 }],
        ['Prueba n igual a 5, el mismo número que se suma: los dos sumandos tienen el factor 5.', { n: 5 }, '$6 \\cdot 5 + 5$'],
        ['Se saca el 5 de factor común: 5 por 7 da 35, y los puntos se arman en rectángulo.', { f: 1 }, '$5 \\cdot (6 + 1) = 35$'],
        ['Con cuadrados pasa igual: si todos los sumandos comparten un factor, el resultado no es primo.', {}],
      ], 'Si n hace que todos los sumandos compartan un factor, se saca de factor común y el resultado no es primo.'),
      xpHaz('dibujo', '«2n² + 3 es primo para todo n». Mueve n hasta un caso que **no** sea primo: busca un factor que compartan los sumandos.', { dib: dosN, v: { n: 1 }, cumple: v => menor(2 * v.n * v.n + 3) > 1, sol: { n: 3 }, alto: 210,
        manijas: [{ k: 'n', min: 0, max: 4, paso: 1, cara: 'h', en: v => [70 + v.n * 50, 180], de: x => (x - 70) / 50 }],
        lee: v => `$2 \\cdot ${v.n}^2 + 3 = ${2 * v.n * v.n + 3}$`, dice: () => 'Con 0, 1 y 2 sale primo. ¿Qué n comparte factor con el 3?' },
      'Con n = 3 los dos sumandos tienen el factor 3: 2 · 9 + 3 = 3 · (6 + 1) = 21, que no es primo.')],
  };

  xpCambia('icf-ma-argumenta-2', {
    '^': { ...xpMira('dibujo', 'Viene de los primos: en la criba casi todos los primos son impares. Pero «casi todos» no es «todos»: uno solo basta para tumbar la frase.', { dib: criba, v: { p: 0, d: 0 }, alto: 206 }, [
      ['Los números del uno al veinticuatro.', {}],
      ['Los primos: dos, tres, cinco, siete, once, trece, diecisiete, diecinueve y veintitrés.', { p: 1 }],
      ['Todos son impares, menos uno: el dos.', { p: 1, d: 1 }],
      ['Ese solo caso basta para que «todos los primos son impares» sea falsa.', { p: 1, d: 1 }],
    ], 'Muchos casos a favor no prueban un «todos»; uno en contra lo tumba.'), conecta: 'icf-ma-cuentas-3' },
    'Todos los meses tienen 30 días o más': xpHaz('dibujo', 'En el juicio, el abogado afirma: «todos los meses tienen 30 días o más». Lleva el puntero al mes que lo tumba.', { dib: meses, v: { m: 4 }, cumple: v => DIAS[v.m] < 30, sol: { m: 1 }, alto: 200,
      manijas: [{ k: 'm', min: 0, max: 11, paso: 1, cara: 'h', en: v => [30 + v.m * 22, 186], de: x => (x - 30) / 22 }],
      lee: v => `${DIAS[v.m]} días`, dice: () => 'Busca la barra que no llega a la línea.' }, 'Febrero tiene 28 o 29 días: un solo mes basta para tumbar el «todos».'),
    'Todo múltiplo de 4 es múltiplo de 8': xpHaz('dibujo', '«Todo múltiplo de 3 es impar». Lleva la marca a un número que la tumbe: tiene que **ser** múltiplo de 3 y **no** ser impar.', { dib: cintaTres, v: { n: 9 }, cumple: v => v.n % 6 === 0, sol: { n: 6 }, alto: 160,
      manijas: [{ k: 'n', min: 1, max: 20, paso: 1, cara: 'h', en: v => [NX(v.n), 138], de: x => (x - 18) / 15.2 }],
      lee: v => `${v.n}: ${v.n % 3 ? 'no es de 3' : 'de 3'} y ${v.n % 2 ? 'impar' : 'par'}`, dice: () => 'Un número par que esté en la tabla del 3.' }, 'El contraejemplo cumple la condición y falla la conclusión: el 6, el 12 o el 18.'),
    'Si sumo dos números, el resultado es mayor que el primero': xpHaz('dibujo', '«Si sumo dos números, el resultado es mayor que el primero». El primero es 3: mueve el segundo hasta que la suma **no** quede a la derecha del 3.', { dib: suma, v: { b: 2 }, cumple: v => v.b <= 0, sol: { b: -2 }, alto: 180,
      manijas: [{ k: 'b', min: -6, max: 3, paso: 1, cara: 'h', en: v => [RX(3 + v.b), 150], de: x => (x - 170) / 24 - 3 }],
      lee: v => `$3 + (${signo(v.b)}) = ${signo(3 + v.b)}$`, dice: () => 'Sumar no siempre lleva a la derecha.' }, 'Con el cero o un negativo la suma no crece: la frase solo vale para positivos.'),
    'si ocurre siempre o a veces': xpHaz('dibujo', 'Con n entero, «n² + 1 siempre es par». Prueba y cambia n hasta un caso en que salga **impar**.', { dib: puntos, v: { n: 3 }, cumple: v => (v.n * v.n + 1) % 2 === 1, sol: { n: 2 }, alto: 170,
      manijas: [{ k: 'n', min: -5, max: 5, paso: 1, cara: 'h', en: v => [170 + v.n * 28, 160], de: x => (x - 170) / 28 }],
      lee: v => `$${v.n < 0 ? `(${signo(v.n)})` : v.n}^2 + 1 = ${v.n * v.n + 1}$`, dice: () => 'Mira qué pasa cuando n es par.' }, 'Con n impar sale par; con n par, impar: ocurre a veces, no siempre.'),
    'Al dividir un número entre 2': xpHaz('dibujo', '«Al dividir un número entre 2, el resultado es menor». Mueve el número hasta que su mitad **no** quede a su izquierda.', { dib: mitad, v: { x: 4 }, cumple: v => v.x <= 0, sol: { x: -4 }, alto: 180,
      manijas: [{ k: 'x', min: -6, max: 6, paso: 1, cara: 'h', en: v => [RX(v.x), 130], de: x => (x - 170) / 24 }],
      lee: v => `$${signo(v.x)} \\div 2 = ${signo(v.x / 2)}$`, dice: () => 'Prueba con el cero y con los negativos.' }, 'La mitad de −4 es −2, que es mayor: los negativos y el cero tumban la frase.'),
    'Subraya el cambio que la tumba': xpHaz('dibujo', 'En la terminal sale un bus cada 4 minutos y un tren cada 6. El cartel: «si salen juntos, pasó un múltiplo de 24 minutos». Lleva la marca al minuto que lo tumba.', { dib: tablero, v: { c: 1, f: 2 }, cumple: v => { const n = v.f * 6 + v.c + 1; return n % 12 === 0 && n % 24 !== 0; }, sol: { c: 5, f: 1 }, alto: 200,
      manijas: [{ k: ['c', 'f'], min: [0, 0], max: [5, 5], paso: [1, 1], cara: 'xy', en: v => [30 + v.c * 38, 31 + v.f * 30], de: (x, y) => [(x - 30) / 38, (y - 31) / 30] }],
      lee: v => `minuto ${v.f * 6 + v.c + 1}`, dice: () => 'Salen juntos cuando el minuto está en las dos tablas.' }, 'Salen juntos a los 12 minutos, que no es múltiplo de 24: el cartel cae.'),
    '$': { ...xpMira('dibujo', 'Lo que viene: a veces lo que falla no es el razonamiento sino los datos. Con «x + y = 8» y enteros desde 0 salen nueve parejas; hace falta otro dato para dejar una.', { dib: recta8, v: { r: 0, p: 0, u: 0 }, alto: 206 }, [
      ['Un solo dato: x más y es ocho.', { r: 1 }],
      ['Con enteros desde cero caben nueve parejas sobre la recta.', { r: 1, p: 1 }],
      ['Si además y es dos, queda una sola: seis y dos.', { r: 1, p: 1, u: 1 }],
      ['Un dato dejaba nueve respuestas; dos datos, una sola.', { r: 1, p: 1, u: 1 }],
    ], 'Si con los datos salen varias respuestas, la información no alcanza.'), prepara: 'icf-ma-argumenta-3' },
  });

  xpCambia('icf-ma-argumenta-2', ARG2_PRIMO);   // después: la clave es el texto que deja el cambio de arriba

  // ================================================================================== lección 3: el expediente
  // Promedio (mundo 14): el promedio por la cantidad de datos da la suma, aunque no se sepa cada dato.
  const sumaPromedio = (v, K) => {
    const Y = q => 170 - q * 8, d = [9, 14, 13];
    let h = K.l(24, 170, 320, 170, 'lm');
    d.forEach((q, i) => { h += K.r(50 + i * 60 - 20, Y(q), 40, 170 - Y(q), v.s ? 'fn' : 'fa', 4) + K.t(50 + i * 60, Y(q) - 6, v.s ? '?' : q, v.s ? 's tm' : 'b'); });
    h += K.f(v.m, K.l(24, Y(12), 200, Y(12), 'lf d') + K.t(200, Y(12) - 6, 'promedio 12', 's tf', 'end'));
    return h + K.f(v.t, K.r(236, 60, 80, 70, 'fc', 8) + K.t(276, 88, '3 · 12', 's tm') + K.t(276, 114, '= 36', 'b ta'));
  };
  // Una caja con base 3 × 4: sin el volumen no hay alto; con él, uno solo.
  const cajaAlto = (v, K) => K.caja([110, 186], 15, 3, 4, v.h, 'fa') + K.t(330, 50, `volumen = 3 · 4 · ${v.h}`, 's tm', 'end') + K.t(330, 76, `= ${12 * v.h}`, 'b ta', 'end');
  // Dos rectas de precios: cada dato solo es una recta de posibles; juntos se cruzan.
  const dosRectas = (v, K) => {
    const X = x => 50 + x * 42, Y = y => 180 - y * 22;
    let h = K.l(X(0), Y(0), X(6.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(7.5), 'lm');
    for (let k = 1; k <= 6; k++) h += K.t(X(k), Y(0) + 16, k, 's tm') + K.t(X(0) - 10, Y(k) + 4, k, 's tm', 'end');
    h += K.l(X(0), Y(7), X(3.5), Y(0), 'la') + K.t(X(0.4) + 6, Y(7) + 4, '2x + y = 7', 's ta', 'start');
    h += K.l(X(0), Y(4), X(4), Y(0), 'lg') + K.t(X(4) - 2, Y(0) - 8, 'x + y = 4', 's tg', 'start');
    const a = 2 * v.x + v.y === 7, b = v.x + v.y === 4;
    return h + K.c(X(v.x), Y(v.y), 8, a && b ? 'fo' : a || b ? 'fa' : 'fn') + K.t(330, 24, `cuaderno ${v.x}, lápiz ${v.y}`, 's tm', 'end');
  };
  // Edades de tres hermanos con promedio 15.
  const hermanos = (v, K) => {
    const Y = q => 180 - q * 7, d = [12, 14, v.c], m = (12 + 14 + v.c) / 3;
    let h = K.l(24, 180, 320, 180, 'lm') + K.l(24, Y(15), 290, Y(15), 'lf d') + K.t(334, Y(15) - 6, 'pide 15', 's tf', 'end');
    d.forEach((q, i) => { h += K.r(70 + i * 80 - 22, Y(q), 44, 180 - Y(q), i === 2 ? 'fo' : 'fa', 4) + K.t(70 + i * 80, Y(q) - 6, q, 'b'); });
    return h + K.l(24, Y(m), 290, Y(m), 'la') + (Math.abs(m - 15) > 0.01 ? K.t(334, Y(m) + 16, `hay ${Math.round(m * 100) / 100}`, 's ta', 'end') : '');
  };
  // «¿Es x mayor que y?» con solo el dato «x es par».
  const xy = (v, K) => {
    const X = k => 30 + k * 28;
    let h = K.l(X(0) - 8, 120, X(10) + 8, 120, 'lm');
    for (let k = 0; k <= 10; k++) h += K.l(X(k), 115, X(k), 125, 'lm') + K.t(X(k), 160, k, 's tm');
    h += K.c(X(v.x), 120, 9, v.x % 2 ? 'fn' : 'fa') + K.t(X(v.x), 98, 'x', 'b') + K.c(X(v.y), 120, 7, 'fc') + K.t(X(v.y), 146, 'y', 'b');
    return h + K.t(170, 40, `x = ${v.x} (${v.x % 2 ? 'impar' : 'par'}), y = ${v.y}`, 's tm') + K.t(170, 64, v.x > v.y ? 'x es mayor' : v.x < v.y ? 'x es menor' : 'iguales', 's ta');
  };
  // Una carretera: tiempo y velocidad alcanzan para la distancia.
  const carretera = (v, K) => {
    const X = d => 20 + d * 1.25;
    let h = K.l(X(0), 120, X(240), 120, 'lm');
    for (let d = 0; d <= 240; d += 30) h += K.l(X(d), 114, X(d), 126, 'lm') + K.t(X(d), 146, d, 's tm');
    h += K.r(X(v.d) - 16, 92, 32, 20, 'fa', 5) + K.c(X(v.d) - 8, 114, 4, 'fc') + K.c(X(v.d) + 8, 114, 4, 'fc');
    return h + K.t(170, 40, `${v.d} km a 60 km/h: ${Math.round(v.d / 60 * 100) / 100} h`, 's ta') + K.t(170, 64, 'salió 8:20 · llegó 10:50', 's tm');
  };
  // Tres pagos que suman 45, nadie más de 20: el menor pago posible.
  const pagos = (v, K) => {
    const Y = q => 170 - q * 6, c = 45 - v.a - v.b, mal = c > 20;
    let h = K.l(24, 170, 320, 170, 'lm') + K.l(24, Y(20), 320, Y(20), 'lf d') + K.t(320, Y(20) - 6, 'tope: 20', 's tf', 'end');
    [[v.a, 'fa'], [v.b, 'fa'], [Math.min(c, 26), mal ? 'fo' : 'fg']].forEach(([q, cls], i) => { h += K.r(60 + i * 80 - 22, Y(q), 44, 170 - Y(q), cls, 4) + K.t(60 + i * 80, Y(q) - 6, i === 2 ? c : q, 'b'); });
    return h + K.t(220, 190, mal ? 'el tercero pasa el tope' : 'el tercero', mal ? 's to' : 's tm');
  };

  xpCambia('icf-ma-argumenta-3', {
    '^': { ...xpMira('dibujo', 'Viene del promedio: aunque no se sepa cada dato, el promedio por la cantidad de datos da la suma. Un dato puede estar escondido en otros.', { dib: sumaPromedio, v: { s: 0, m: 0, t: 0 }, alto: 200 }, [
      ['Tres compras: nueve, catorce y trece mil.', {}],
      ['Su promedio es doce.', { m: 1 }],
      ['Si se tapan los tres datos y solo queda el promedio…', { m: 1, s: 1 }],
      ['…la suma sigue saliendo: tres por doce, treinta y seis.', { m: 1, s: 1, t: 1 }],
    ], 'Promedio por cantidad = suma: un dato que no se ve puede salir de otros.'), conecta: 'icf-ma-datos-2' },
    'Se quiere el alto de una caja': xpHaz('dibujo', 'Una caja tiene base de 3 × 4. Sin otro dato su alto puede ser cualquiera; el dato que faltaba es su volumen: **60**. Sube el alto hasta que lo cumpla.', { dib: cajaAlto, v: { h: 2 }, metas: { h: 5 }, alto: 200,
      manijas: [{ k: 'h', min: 1, max: 7, paso: 1, cara: 'v', en: v => [80, 186 - v.h * 15], de: (x, y) => (186 - y) / 15 }],
      lee: v => `$3 \\cdot 4 \\cdot ${v.h} = ${12 * v.h}$`, dice: () => 'La base ya da 12 cubitos por piso.' }, 'Con la base y el volumen el alto queda determinado: una sola respuesta.'),
    'el precio de un lápiz': { ...xpHaz('dibujo', 'Como en los sistemas: 2 cuadernos y un lápiz valen 7; uno y uno, 4. Cada dato solo es una recta de precios. Lleva el punto al único que cumple los dos.', { dib: dosRectas, v: { x: 1, y: 1 }, cumple: v => 2 * v.x + v.y === 7 && v.x + v.y === 4, sol: { x: 3, y: 1 }, alto: 206,
      manijas: [{ k: ['x', 'y'], min: [0, 0], max: [6, 7], paso: [1, 1], cara: 'xy', en: v => [50 + v.x * 42, 180 - v.y * 22], de: (x, y) => [(x - 50) / 42, (180 - y) / 22] }],
      lee: v => `$2 \\cdot ${v.x} + ${v.y} = ${2 * v.x + v.y}$ · $${v.x} + ${v.y} = ${v.x + v.y}$`, dice: () => 'Busca dónde se cruzan las dos rectas.' }, 'Un dato solo deja muchos precios; los dos juntos, uno: donde se cruzan.'), conecta: 'icf-ma-ecuaciones-3' },
    'edad promedio de 3 hermanos': xpHaz('dibujo', 'Se pide la edad del tercer hermano. Datos: los otros tienen 12 y 14, y el promedio de los tres es **15**. Sube su barra hasta que el promedio sea 15.', { dib: hermanos, v: { c: 13 }, metas: { c: 19 }, alto: 200,
      manijas: [{ k: 'c', min: 5, max: 24, paso: 1, cara: 'v', en: v => [230, 180 - v.c * 7], de: (x, y) => (180 - y) / 7 }],
      lee: v => `$(12 + 14 + ${v.c}) \\div 3 = ${Math.round((26 + v.c) / 3 * 100) / 100}$`, dice: () => 'Los tres deben sumar tres veces el promedio.' }, 'Los tres suman 45: el tercero tiene 45 − 26 = 19. Con esos datos alcanza.'),
    'Dato 2: x es par': xpHaz('dibujo', '¿Es x mayor que y? Con el dato «x es par» solo, ¿alcanza? Pon a x en un número **par** y **mayor** que y; así ves que ese dato no decide.', { dib: xy, v: { x: 2, y: 5 }, cumple: v => v.x % 2 === 0 && v.x > v.y, sol: { x: 6, y: 5 }, alto: 170,
      manijas: [{ k: 'x', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + v.x * 28, 120], de: x => (x - 30) / 28 }, { k: 'y', min: 0, max: 10, paso: 1, cara: 'h', en: v => [30 + v.y * 28, 140], de: x => (x - 30) / 28 }],
      lee: v => `x = ${v.x}, y = ${v.y}`, dice: () => 'Antes x era par y menor; ahora haz que sea par y mayor.' }, 'Con x = 2 e y = 5, x es menor; con x = 6 e y = 5, mayor: el dato «x es par» no alcanza.'),
    'Un bus salió a las 7:10': xpHaz('dibujo', 'Un bus salió a las 8:20 y llegó a las 10:50, siempre a 60 km/h. No dicen la distancia, pero se puede sacar. Lleva el bus a donde llegó.', { dib: carretera, v: { d: 60 }, metas: { d: 150 }, alto: 170,
      manijas: [{ k: 'd', min: 0, max: 240, paso: 30, cara: 'h', en: v => [20 + v.d * 1.25, 102], de: x => (x - 20) / 1.25 }],
      lee: v => `$${v.d} \\div 60 = ${Math.round(v.d / 60 * 100) / 100}$ h`, dice: () => 'Primero cuenta cuánto tiempo viajó.' }, 'Viajó 2.5 h a 60 km/h: 150 km. El dato estaba escondido en las horas.'),
    'recogieron 30 tapas': xpHaz('dibujo', 'Tres amigos pagaron entre todos **45** mil y nadie pagó más de 20. No se sabe cuánto puso cada uno. Mueve los dos primeros pagos hasta que el tercero sea **el menor posible**.', { dib: pagos, v: { a: 15, b: 15 }, metas: { a: 20, b: 20 }, alto: 200,
      manijas: [{ k: 'a', min: 5, max: 20, paso: 1, cara: 'v', en: v => [60, 170 - v.a * 6], de: (x, y) => (170 - y) / 6 }, { k: 'b', min: 5, max: 20, paso: 1, cara: 'v', en: v => [140, 170 - v.b * 6], de: (x, y) => (170 - y) / 6 }],
      lee: v => `tercero: $45 - ${v.a} - ${v.b} = ${45 - v.a - v.b}$`, dice: () => 'Lo que los otros ponen de más, el tercero lo pone de menos.' }, 'Si los otros dos ponen el tope, el tercero pone 5: al menos 5 mil, con seguridad.'),
  });
}
