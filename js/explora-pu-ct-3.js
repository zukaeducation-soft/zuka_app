// Preuniversitario · pu-ct-3 «Dividir y comprobar» (Explora muy detallada, spec 2026-12-01-lecciones-detalladas): repartir y agrupar,
// residuo, división larga, prueba y qué hacer con lo que sobra, para quien casi no sabe nada. Los ejemplos no son los de los ejercicios.
{
  const R = Math.round, rango = n => Array.from({ length: Math.max(0, R(n)) }, (_, i) => i);
  // v.n cosas; v.k platos con v.a en cada uno; el resto, en el montón.
  const platos = (v, K) => {
    const k = Math.max(1, R(v.k)), a = R(v.a), n = R(v.n), w = Math.min(64, 300 / k), queda = Math.max(0, n - a * k);
    let h = K.t(170, 20, v.t || '', 'ta');
    for (let i = 0; i < k; i++) { const x = 170 + (i - (k - 1) / 2) * (w + 6); h += K.r(x - w / 2, 32, w, 74, 'fn', 20); for (let j = 0; j < a && j < 12; j++) h += K.c(x - 14 + (j % 3) * 14, 46 + Math.floor(j / 3) * 15, 5.5, 'fg'); }
    h += K.t(20, 126, `en el montón: ${queda}`, 's tm', 'start') + rango(queda).map(i => K.c(24 + (i % 16) * 19, 142 + Math.floor(i / 16) * 17, 5.5, 'fa')).join('');
    return h + K.t(170, 192, v.r || '', 'b tg');
  };
  // v.n puntos en filas de 10, agrupados de a v.d; v.g grupos coloreados.
  const grupos = (v, K) => {
    const n = R(v.n), d = Math.max(1, R(v.d)), g = R(v.g);
    return K.t(170, 20, v.t || '', 'ta') + rango(n).map(i => { const k = Math.floor(i / d), en = k < g; return K.c(35 + (i % 10) * 30, 42 + Math.floor(i / 10) * 24, 8.5, en ? (k % 2 ? 'fg' : 'fa') : 'fc') + (en ? K.t(35 + (i % 10) * 30, 46 + Math.floor(i / 10) * 24, k + 1, 's') : ''); }).join('') + K.t(170, 176, v.r || '', 'b tg') + K.t(170, 196, v.n2 || '', 's tm');
  };
  // División larga de n (tres cifras) entre d. v.k = pasos visibles (0 a 6).
  const larga = (n, d) => (v, K) => {
    const c = String(n).split('').map(Number), q = [], t = [], r = [];
    let sobra = 0;
    c.forEach((x, i) => { const parcial = sobra * 10 + x; t[i] = parcial; q[i] = Math.floor(parcial / d); sobra = parcial % d; r[i] = sobra; });
    const k = R(v.k), X = i => 80 + i * 34;
    let h = K.t(170, 18, v.t || '', 'ta') + c.map((x, i) => K.t(X(i), 56, x, 'B')).join('') + K.t(196, 54, `÷ ${d}`, 'b ta') + K.l(210, 66, 320, 66, 'lm') + K.t(214, 90, 'cociente:', 's tm', 'start');
    for (let i = 0; i < 3; i++) if (k > 2 * i) { h += K.t(240 + i * 28, 122, q[i], 'B to'); if (k === 2 * i + 1) h += K.r(X(i) - 15, 28, 30, 36, 'fn', 8); }
    for (let i = 0; i < 3; i++) if (k > 2 * i + 1) h += K.t(24, 104 + i * 30, `${t[i]} entre ${d}: ${q[i]}, sobran ${r[i]}`, 's', 'start');
    return h + K.t(170, 194, v.r || '', 's tg');
  };
  const frase = (v, K) => K.t(170, 28, v.t || '', 'ta') + K.t(170, 76, v.a || '', 'B') + K.t(170, 116, v.b || '', 'b tg') + K.t(170, 150, v.c || '', 'b to') + K.l(40, 164, 300, 164, 'lm') + K.t(170, 186, v.n || '', 's tm');
  const F0 = { t: '', a: '', b: '', c: '', n: '' };
  const P0 = { n: 12, k: 3, a: 0, t: '', r: '' };
  const G0 = { n: 20, d: 5, g: 0, t: '', r: '', n2: '' };
  const L0 = { k: 0, t: '', r: '' };

  xpLec('pu-ct-3', [
    ['Desde cero: repartir',
      xpMira('dibujo', 'Empecemos desde cero: **dividir** es repartir en partes iguales. Tenemos 12 galletas y 3 niños.', { dib: platos, v: P0, alto: 205 }, [
        ['Hay 12 galletas en el montón y 3 platos vacíos.', { t: '12 galletas, 3 platos' }],
        ['Damos una a cada plato. Gastamos 3 y quedan 9.', { a: 1, t: 'primera vuelta' }],
        ['Segunda vuelta: otra a cada uno. Quedan 6.', { a: 2, t: 'segunda vuelta' }],
        ['Tercera y cuarta vuelta: el montón queda vacío.', { a: 4, t: 'cuarta vuelta' }],
        ['Cada plato quedó con 4. Se escribe 12 ÷ 3 = 4.', { r: '12 ÷ 3 = 4' }],
        ['El signo ÷ se lee «dividido entre». Todos reciben lo mismo.', { t: 'partes iguales' }],
      ], 'Dividir es repartir en partes iguales: $12 \\div 3 = 4$ significa 4 para cada uno.'),
      xpHaz('dibujo', 'Reparte **15** galletas en **5** platos, todas las que puedas.', {
        dib: (v, K) => platos({ n: 15, k: 5, a: v.a, t: '15 galletas, 5 platos', r: '' }, K), v: { a: 0 }, metas: { a: 3 }, alto: 250,
        manijas: [{ k: 'a', min: 0, max: 3, paso: 1, et: 'en cada plato' }], dice: v => `Van ${v.a} en cada plato.`, pista: 'Sube de una en una hasta que el montón quede vacío.' },
        '15 ÷ 5 = 3: tres para cada plato.'),
      xpMira('dibujo', 'Tres casos que conviene conocer: entre **1**, entre **sí mismo** y entre **0**.', { dib: platos, v: { n: 6, k: 1, a: 0, t: '', r: '' }, alto: 205 }, [
        ['Repartir 6 entre 1 solo plato: ese plato recibe las 6.', { a: 6, t: '6 entre 1', r: '6 ÷ 1 = 6' }],
        ['Repartir 6 entre 6 platos: cada uno recibe 1.', { k: 6, a: 1, t: '6 entre 6', r: '6 ÷ 6 = 1' }],
        ['Si no hay nada que repartir, cada plato queda en 0.', { n: 0, k: 3, a: 0, t: '0 entre 3', r: '0 ÷ 3 = 0' }],
        ['Pero entre 0 platos no se puede repartir: no tiene sentido.', { n: 6, k: 1, t: '¿entre 0?', r: 'no se puede' }],
        ['Por eso nunca se divide entre cero.', { t: 'regla', r: 'nunca entre 0' }],
      ], 'Entre 1 queda igual, entre sí mismo da 1, y entre 0 no se puede dividir.'),
      xpHaz('casillas', 'Pon cada cociente.',
        { filas: [{ tex: '$14 \\div 1$', r: '14' }, { tex: '$25 \\div 25$', r: '1' }], fichas: ['14', '1', '0', '25', '15'], pista: 'Un solo plato recibe todo; y si hay tantos platos como cosas, a cada uno le toca poco.' },
        '14 ÷ 1 = 14 y 25 ÷ 25 = 1.')],
    ['Agrupar: cuántos caben',
      xpMira('dibujo', 'Dividir también es **agrupar**: ¿cuántos grupos de 5 caben en 20?', { dib: grupos, v: G0, alto: 205 }, [
        ['Tenemos 20 puntos sueltos y queremos grupos de 5.', { t: 'grupos de 5' }],
        ['Armamos el primer grupo: se usan 5.', { g: 1 }],
        ['Otro grupo, y van 10 puntos usados.', { g: 2, r: 'van 10' }],
        ['Dos grupos más completan los 20.', { g: 4, r: '4 grupos' }],
        ['Caben 4 grupos: 20 ÷ 5 = 4.', { r: '20 ÷ 5 = 4' }],
        ['Y se revisa multiplicando: 4 grupos de 5 son 20.', { n2: '4 × 5 = 20' }],
      ], 'La división pregunta cuántos grupos caben; la multiplicación la comprueba.'),
      xpHaz('casillas', 'Pregúntate cuántos grupos caben.',
        { filas: [{ tex: '$24 \\div 6$', r: '4' }, { tex: '$35 \\div 5$', r: '7' }], fichas: ['4', '7', '6', '5', '30'], pista: 'Busca por cuánto hay que multiplicar el segundo número para llegar al primero.' },
        '6 · 4 = 24 y 5 · 7 = 35.')],
    ['Paso a paso: lo que sobra',
      xpMira('dibujo', '¿Y si no alcanza justo? Lo que sobra tiene nombre: **residuo**.', { dib: platos, v: { n: 17, k: 5, a: 0, t: '17 entre 5', r: '' }, alto: 205 }, [
        ['17 galletas y 5 platos.', {}],
        ['Una vuelta: quedan 12.', { a: 1 }],
        ['Dos vueltas: quedan 7.', { a: 2 }],
        ['Tres vueltas: quedan 2. No alcanza para otra vuelta.', { a: 3 }],
        ['Cada plato tiene 3 y sobran 2.', { r: '3 y sobran 2' }],
        ['El 3 es el cociente y el 2 es el residuo.', { r: 'cociente 3, residuo 2' }],
      ], 'El residuo es lo que sobra cuando no alcanza para otra vuelta.'),
      xpHaz('casillas', 'Halla cuántos caben y cuánto sobra.',
        { filas: [{ tex: '$\\text{23 entre 4: cociente}$', r: '5' }, { tex: '$\\text{23 entre 4: residuo}$', r: '3' }], fichas: ['5', '3', '4', '6', '1'], pista: 'Busca el múltiplo de cuatro más grande que no pase de veintitrés.' },
        '4 · 5 = 20 y 23 − 20 = 3.')],
    ['Las cuatro partes',
      xpMira('dibujo', 'Cada número de una división tiene **nombre**. Conviene saberlos porque aparecen en los problemas.', { dib: frase, v: F0, alto: 195 }, [
        ['En 29 entre 6, el número que se reparte es el dividendo.', { a: '29 ÷ 6', b: '29: dividendo' }],
        ['El que dice en cuántas partes, o de a cuánto, es el divisor.', { b: '6: divisor' }],
        ['Cuántos caben es el cociente: 4, porque 6 × 4 = 24.', { b: '4: cociente', c: '6 × 4 = 24' }],
        ['Lo que falta de 24 a 29 es el residuo: 5.', { b: '5: residuo', c: '29 − 24 = 5' }],
        ['El residuo siempre es menor que el divisor.', { n: '5 es menor que 6' }],
        ['Si sobrara 6 o más, todavía cabría otro grupo.', { n: 'si no, falta repartir' }],
      ], 'Dividendo entre divisor da cociente y residuo, y el residuo es menor que el divisor.'),
      xpHaz('fichas', 'En $43 \\div 8$, pon el divisor, el cociente y el residuo.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'divisor' }, { x: 170, y: 58, w: 96, et: 'cociente' }, { x: 280, y: 58, w: 96, et: 'residuo' }], fichas: ['8', '5', '3', '43', '40', '11'], meta: ['8', '5', '3'], alto: 106, pista: 'Ocho por un número que no pase de cuarenta y tres; lo que falta es el residuo.' },
        '8 · 5 = 40 y faltan 3: divisor 8, cociente 5 y residuo 3.')],
    ['Paso a paso: división larga',
      xpMira('dibujo', 'Con números grandes se reparte **por puestos**: primero las centenas. Mira 745 entre 5.', { dib: larga(745, 5), v: L0, alto: 205 }, [
        ['Empezamos por las centenas: 7 entre 5. Cabe una vez.', { k: 1, t: '7 centenas entre 5' }],
        ['Sobran 2 centenas, que son 20 decenas.', { k: 2 }],
        ['Con las 4 decenas hay 24 decenas. Entre 5 caben 4.', { k: 3, t: '24 decenas entre 5' }],
        ['Sobran 4 decenas, que son 40 unidades.', { k: 4 }],
        ['Con las 5 unidades hay 45. Entre 5 caben 9.', { k: 5, t: '45 unidades entre 5' }],
        ['No sobra nada: el cociente es 149.', { k: 6, r: '745 ÷ 5 = 149' }],
      ], 'Lo que sobra en un puesto pasa al siguiente multiplicado por diez.'),
      xpMira('dibujo', 'Otro ejemplo, ahora con **residuo** al final: 857 entre 6.', { dib: larga(857, 6), v: L0, alto: 205 }, [
        ['8 centenas entre 6: cabe 1 y sobran 2.', { k: 2, t: '8 centenas entre 6' }],
        ['2 centenas son 20 decenas; con las 5 hay 25.', { k: 3, t: '25 decenas entre 6' }],
        ['En 25 el 6 cabe 4 veces y sobra 1.', { k: 4 }],
        ['Esa decena son 10 unidades; con las 7 hay 17.', { k: 5, t: '17 unidades entre 6' }],
        ['Caben 2 y sobran 5. Se escribe cociente 142.', { k: 6, r: '857 ÷ 6: 142 y sobran 5' }],
      ], 'Al final puede quedar un residuo, siempre menor que el divisor.'),
      xpHaz('casillas', 'Divide por puestos: centenas, decenas y unidades.',
        { filas: [{ tex: '$648 \\div 3$', r: '216' }, { tex: '$952 \\div 7$', r: '136' }], fichas: ['216', '136', '226', '126', '206'], pista: 'Reparte las centenas y junta lo que sobre con las decenas.' },
        '648 ÷ 3 = 216 y 952 ÷ 7 = 136.')],
    ['El cero del cociente',
      xpMira('dibujo', 'Cuidado: a veces en un puesto **no cabe ninguna** vez. Hay que escribir un 0.', { dib: larga(824, 8), v: L0, alto: 205 }, [
        ['8 centenas entre 8: cabe 1 y no sobra.', { k: 2, t: '8 entre 8' }],
        ['Quedan las decenas: 2 entre 8. No cabe ni una vez.', { k: 3, t: '2 decenas entre 8' }],
        ['Se escribe 0 en el cociente y las 2 decenas siguen.', { k: 4, r: 'va un cero' }],
        ['Son 20 unidades; con las 4 hay 24.', { k: 5, t: '24 unidades entre 8' }],
        ['Caben 3. El cociente es 103, no 13.', { k: 6, r: '824 ÷ 8 = 103' }],
      ], 'Si en un puesto no cabe, se escribe 0 en el cociente y se sigue.'),
      xpHaz('casillas', 'No olvides el cero.',
        { filas: [{ tex: '$612 \\div 6$', r: '102' }, { tex: '$540 \\div 5$', r: '108' }], fichas: ['102', '108', '12', '18', '120'], pista: 'Piensa cuántas centenas le tocan a cada parte: el cociente tiene tres cifras.' },
        '612 ÷ 6 = 102 y 540 ÷ 5 = 108.')],
    ['Comprobar la división',
      xpMira('dibujo', 'Toda división se **comprueba**: se vuelven a juntar los grupos y se agrega lo que sobró.', { dib: frase, v: F0, alto: 195 }, [
        ['Dividimos 38 entre 4 y salió cociente 9 con residuo 2.', { a: '38 ÷ 4', b: 'cociente 9, residuo 2' }],
        ['Juntamos los grupos: 4 × 9 = 36.', { c: '4 × 9 = 36' }],
        ['Agregamos lo que sobró: 36 + 2 = 38.', { c: '36 + 2 = 38' }],
        ['Salió el número del principio: está bien.', { n: 'sí, está bien' }],
        ['Además el residuo 2 es menor que 4: las dos cosas se cumplen.', { n: 'residuo menor que el divisor' }],
      ], 'Divisor por cociente más residuo debe devolver el dividendo.'),
      xpHaz('casillas', 'Reconstruye el número que se dividió.',
        { filas: [{ tex: '$\\text{divisor 6, cociente 8, residuo 3}$', r: '51' }, { tex: '$\\text{divisor 11, cociente 4, residuo 9}$', r: '53' }], fichas: ['51', '53', '17', '24', '44'], pista: 'Multiplica el divisor por el cociente y suma lo que sobró.' },
        '6 · 8 + 3 = 51 y 11 · 4 + 9 = 53.'),
      xpMira('dibujo', 'La prueba también **descubre errores**. Revisemos una cuenta mal hecha.', { dib: frase, v: F0, alto: 195 }, [
        ['Alguien escribió: 58 entre 7 da 7 y sobran 9.', { t: 'revisemos', a: '58 ÷ 7', b: 'cociente 7, residuo 9' }],
        ['Multiplica y suma: 7 × 7 es 49, más 9 son 58.', { c: '49 + 9 = 58', n: 'la suma sí cuadra' }],
        ['Pero el residuo 9 es mayor que el divisor 7.', { n: '9 es mayor que 7' }],
        ['Todavía cabe otro grupo de 7 dentro de ese 9.', { b: 'cabe uno más' }],
        ['Lo correcto es cociente 8 y residuo 2.', { b: 'cociente 8, residuo 2', c: '56 + 2 = 58' }],
      ], 'Que la suma cuadre no basta: el residuo debe ser menor que el divisor.')],
    ['Qué hacer con lo que sobra',
      xpMira('dibujo', 'En los problemas, **la historia decide** qué pasa con el residuo. Una misma cuenta, tres respuestas.', { dib: grupos, v: { n: 23, d: 5, g: 4, t: '23 ÷ 5: 4 y sobran 3', r: '', n2: '' }, alto: 205 }, [
        ['23 personas van en botes de 5. Salen 4 botes llenos.', { r: '4 llenos', n2: 'sobran 3 personas' }],
        ['Si todas deben ir, se necesita otro bote: 5 botes.', { r: 'se piden 5 botes' }],
        ['Ahora, 23 flores en ramos de 5: cuántos ramos completos.', { r: '4 ramos', n2: 'las 3 sobrantes no hacen ramo' }],
        ['Y si preguntan cuántas flores sueltas quedan, la respuesta es 3.', { r: '3 sueltas' }],
        ['Lee la pregunta antes de contestar.', { r: '¿llenos, todos o sobran?' }],
      ], 'Según la pregunta se sube un grupo, se ignora el residuo o el residuo es la respuesta.'),
      xpHaz('casillas', 'Cada historia usa distinto el residuo.',
        { filas: [{ tex: '$\\text{30 sillas en filas de 7: filas llenas}$', r: '4' }, { tex: '$\\text{30 niños en mesas de 7: mesas}$', r: '5' }], fichas: ['4', '5', '2', '7', '3'], pista: 'Una pregunta por filas completas y otra en la que nadie puede quedar de pie.' },
        '30 ÷ 7 = 4 y sobran 2: 4 filas llenas, pero 5 mesas.')],
    ['Apoyarse en diez grupos',
      xpMira('dibujo', 'Para dividir de cabeza, arma primero **diez grupos** y mira cuánto falta.', { dib: frase, v: F0, alto: 195 }, [
        ['¿Cuántos grupos de 7 caben en 91?', { a: '91 ÷ 7' }],
        ['Diez grupos de 7 son 70. Todavía falta.', { b: '10 grupos: 70' }],
        ['De 70 a 91 faltan 21.', { b: 'faltan 21' }],
        ['En 21 caben 3 grupos de 7.', { c: '3 grupos más' }],
        ['En total son 10 + 3 = 13 grupos.', { c: '10 + 3 = 13', n: '91 ÷ 7 = 13' }],
      ], 'Diez veces el divisor es un buen primer paso; luego se completa lo que falta.'),
      xpHaz('casillas', 'Usa el apoyo de los diez grupos.',
        { filas: [{ tex: '$78 \\div 6$', r: '13' }, { tex: '$128 \\div 8$', r: '16' }], fichas: ['13', '16', '12', '18', '14'], pista: 'Resta diez veces el divisor y mira cuántos más caben en lo que queda.' },
        '78 = 60 + 18, son 10 + 3. 128 = 80 + 48, son 10 + 6.'),
      xpMira('dibujo', 'También sirve para **estimar** antes de dividir en columnas.', { dib: frase, v: F0, alto: 195 }, [
        ['¿Cuántas cajas de 5 salen de 430 cosas?', { t: 'estimar', a: '430 ÷ 5' }],
        ['Cien cajas serían 500: es demasiado.', { b: '100 cajas: 500', n: 'se pasa' }],
        ['Entonces salen menos de 100, pero más de 80.', { b: '80 cajas: 400' }],
        ['De 400 a 430 faltan 30, que son 6 cajas más.', { c: '80 + 6 = 86' }],
        ['Salen 86 cajas: el tamaño quedó como esperábamos.', { n: '430 ÷ 5 = 86' }],
      ], 'Busca un múltiplo grande y cercano y completa lo que falta.')],
    ['Errores que quitan puntos',
      xpMira('dibujo', 'Antes del problema, los **tres errores** más comunes. Míralos para no caer.', {
        dib: (v, K) => {
          const fila = (y, mal, bien, f) => K.f(f, K.r(14, y - 22, 150, 34, 'ff', 8) + K.t(89, y, mal) + K.l(26, y - 5, 152, y - 5, 'lf') + K.r(176, y - 22, 150, 34, 'fo', 8) + K.t(251, y, bien));
          return K.t(89, 22, 'mal', 's tf') + K.t(251, 22, 'bien', 's to') + fila(60, v.m1, v.b1, v.f1) + fila(112, v.m2, v.b2, v.f2) + fila(164, v.m3, v.b3, v.f3);
        }, v: { m1: '29÷5: 4 y 9', b1: '29÷5: 5 y 4', f1: 0, m2: '416÷4: 14', b2: '416÷4: 104', f2: 0, m3: '26 en 8: 3', b3: '26 en 8: 4', f3: 0 }, alto: 190 }, [
        ['Error 1: dejar un residuo mayor que el divisor.', { f1: 1 }],
        ['En 9 cabe otro 5: son 5 y sobran 4.', {}],
        ['Error 2: saltarse el cero del cociente.', { f2: 1 }],
        ['416 entre 4 es 104: en las decenas va un cero.', {}],
        ['Error 3: no subir un grupo cuando todos deben caber.', { f3: 1 }],
        ['26 personas en carros de 8 necesitan 4 carros.', {}],
      ], 'Revisa el residuo, no olvides el cero y lee qué pide la historia.'),
      xpHaz('casillas', 'Resuelve sin caer en las trampas.',
        { filas: [{ tex: '$728 \\div 7$', r: '104' }, { tex: '$\\text{residuo de } 44 \\div 6$', r: '2' }, { tex: '$\\text{carros de 6 para 44}$', r: '8' }], fichas: ['104', '2', '8', '14', '7', '1'], pista: 'Escribe el cero que haga falta y revisa quién se queda por fuera.' },
        '104, 2 y 8 carros.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se guardan 138 libros en cajas de 12 y ninguno puede quedar por fuera. Pon las cajas llenas, los libros que sobran y las cajas que hacen falta.', {
        slots: [{ x: 60, y: 58, w: 96, et: 'llenas' }, { x: 170, y: 58, w: 96, et: 'sobran' }, { x: 280, y: 58, w: 96, et: 'hacen falta' }], fichas: ['11', '6', '12', '10', '18', '13'], meta: ['11', '6', '12'], alto: 106, pista: 'Diez cajas llevan ciento veinte libros: mira cuántos faltan y cuántas cajas más se llenan.' },
        '138 = 12 · 11 + 6: son 11 llenas, sobran 6 y hacen falta 12 cajas.')],
  ], 'Se reparte o se agrupa, se revisa que lo que sobra sea pequeño y se comprueba multiplicando.');

  xpDetalla('pu-ct-3', {
    practica: {
      'Paso a paso: lo que sobra': ['ct-reparte-platos', 'ct-arma-grupos'],
      'Paso a paso: división larga': ['ct-division-larga'],
      'Comprobar la división': ['ct-devuelve-dividendo', 'ct-division-comprobada'],
      'Qué hacer con lo que sobra': ['ct-que-hago-residuo'],
      'Apoyarse en diez grupos': ['ct-lanza-cociente'],
      'Errores que quitan puntos': ['completa-solucion', 'caza-error'],
      'Ahora sí, un problema': ['opcion-examen'],
    },
  });
}
