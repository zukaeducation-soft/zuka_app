// Lecciones y evaluación del mundo ari-logaritmos de Aritmética (spec 2026-12-01-aritmetica-mundos): «Logaritmos desde Cero».
// Siempre con números. Los ejercicios van en el orden de los capítulos de js/explora-ari-logaritmos.js.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  const l1 = leccion('ari-logaritmos-1', 'Qué es un logaritmo', guion(
    ['La pregunta al revés', 'En $2^3 = 8$ se conoce el exponente y se busca el resultado. El logaritmo pregunta al revés: ¿a qué exponente hay que elevar 2 para llegar a 8? A 3.'],
    ['Cómo se escribe', '$\\log_2 8 = 3$ se lee «logaritmo en base 2 de 8 es 3» y dice lo mismo que $2^3 = 8$. La base es el número que se repite y el logaritmo es el exponente.'],
    ['Base 10', 'Cuando no se escribe la base, es 10. En un 1 seguido de ceros, el logaritmo es la cantidad de ceros: $\\log 1000 = 3$.'],
    ['Cero, uno y fracciones', '$\\log_5 1 = 0$ y $\\log_5 5 = 1$. Dividir en vez de multiplicar da exponentes negativos: $\\log_2 \\tfrac12 = -1$.'],
    ['Entre dos enteros', 'Si el número no es una potencia exacta, el logaritmo queda entre dos enteros: $2^3 = 8$ y $2^4 = 16$, así que $\\log_2 10$ está entre 3 y 4.']), [
    x('lg-dobla-papel', 'Cada doblez **duplica** las capas de una hoja. ¿Cuántos dobleces hacen falta para tener **32 capas**?', { meta: 32, max: 8 },
      'Cada doblez multiplica por 2: $1, 2, 4, 8, 16, 32$. Son 5 dobleces porque $2^5 = 32$; en forma de logaritmo, $\\log_2 32 = 5$.',
      'Empieza con una sola capa y duplica una y otra vez. Cuenta cuántas veces tuviste que duplicar, no cuántas capas hay.'),
    x('lg-arma-frase', 'Escribe la potencia $5^4 = 625$ **como un logaritmo**: pon cada número en su lugar.', { pot: '5⁴ = 625', metas: ['5', '625', '4'], fichas: ['5', '625', '4', '20', '125'], por: '¿5 elevado a qué da 625? A la 4' },
      'La base de la potencia es la base del logaritmo, el resultado va al lado de «log» y lo que vale es el exponente: $\\log_5 625 = 4$.',
      'Un logaritmo pregunta por un exponente. Decide primero cuál número se repite, a cuál se llega y cuántas veces se multiplica.'),
    x('crece-factor', 'Cada ronda **multiplica por 3**, empezando en 1. ¿Cuántas rondas hacen falta para llegar a **243**?', { base: 3, meta: 243, max: 8 },
      'Se multiplica por 3 hasta llegar: $3, 9, 27, 81, 243$. Son 5 rondas, así que $\\log_3 243 = 5$.',
      'Sigue la cadena que empieza en 1 y crece de tres en tres veces. Cuenta las multiplicaciones que hiciste.'),
    x('lg-regla-diez', 'La regla muestra **cuánto vale el logaritmo** en base 10. Cuelga cada número en su marca.', { marcas: [1, 3, 5], metas: ['10', '1 000', '100 000'], fichas: ['10', '1 000', '100 000', '50', '300'] },
      '$10 = 10^1$, $1000 = 10^3$ y $100\\,000 = 10^5$: el logaritmo cuenta los ceros. El 50 y el 300 no son un 1 seguido de ceros, así que no caen en una marca entera.',
      'En base 10 pregunta cuántas veces se multiplica el 10. Fíjate en los ceros que acompañan a un 1 al comienzo.'),
    x('lg-ascensor', 'En este edificio, **subir un piso multiplica por 2** y **bajar divide entre 2**. Lleva la cabina al piso donde está **1/16**.', { b: 2, t: '1/16', e: -4, min: -5, max: 4 },
      'Desde el 1 se divide entre 2 cuatro veces: $\\tfrac12, \\tfrac14, \\tfrac18, \\tfrac{1}{16}$. Se bajan 4 pisos, así que $\\log_2 \\tfrac{1}{16} = -4$.',
      'El piso 0 vale 1. Para llegar a una fracción hay que dividir: piensa hacia dónde se mueve la cabina y cuántas veces divides.'),
    x('lg-entre-dos', 'Pon la ventana entre los **dos enteros** donde queda $\\log_2 40$.', { b: 2, x: 40, max: 8 },
      '$2^5 = 32$ todavía no llega a 40 y $2^6 = 64$ ya se pasa: $\\log_2 40$ está entre 5 y 6.',
      'Busca las dos potencias de 2 vecinas que encierran al número: una se queda corta y la siguiente se pasa.'),
    x('lg-valen', 'Toca **todos** los logaritmos que valen **3**.', { t: 'toca los que valen 3', cartas: [
      ['log₅ 125', 1, ''], ['log₂ 6', 0, '6 ÷ 2 = 3, pero el logaritmo no divide: pregunta a qué exponente va el 2 para dar 6, y 2 · 2 · 2 ya da 8.'],
      ['log 1 000', 1, ''], ['log₄ 12', 0, '4 · 3 = 12, pero un logaritmo no es esa multiplicación: 4 · 4 · 4 da 64, no 12.'],
      ['log₇ 343', 1, ''], ['log₈ 64', 0, '8 · 8 = 64: son dos factores, así que ese logaritmo vale 2.']],
      falta: 'Falta otro que también vale 3: multiplica cada base tres veces y compara.', ok: 'En los tres, la base multiplicada tres veces da el número.' },
      '$5^3 = 125$, $10^3 = 1000$ y $7^3 = 343$. En cambio $\\log_8 64 = 2$, y $\\log_2 6$ y $\\log_4 12$ no valen 3 porque $2^3 = 8$ y $4^3 = 64$.',
      'No dividas ni multipliques la base por 3. Para cada tarjeta, multiplica la base por sí misma tres veces y mira si llegas al número.'),
    x('lg-salta-potencias', 'Desde el 1, cada salto **multiplica por la base**. Lanza los saltos justos para caer en cada número. Puedes fallar **una** vez.', { max: 10, tiros: [
      { q: '$\\log_2 512$', b: 2, x: 512, r: 9 }, { q: '$\\log_4 256$', b: 4, x: 256, r: 4 }, { q: '$\\log 1\\,000\\,000$', b: 10, x: 1000000, r: 6 }] },
      '$2^9 = 512$, $4^4 = 256$ y $10^6 = 1\\,000\\,000$: cada logaritmo es el número de saltos.',
      'Cuenta cuántas veces hay que multiplicar la base desde 1. Si no se escribe la base, es 10.'),
  ]);

  const l2 = leccion('ari-logaritmos-2', 'Leyes de los logaritmos', guion(
    ['Un logaritmo cuenta factores', '$\\log_2 32 = 5$ porque 32 son cinco factores de 2. Con esa idea salen las tres leyes.'],
    ['Producto y cociente', 'Al multiplicar, los factores se juntan: $\\log_2(2 \\cdot 8) = 1 + 3$. Al dividir, se tachan: $\\log_2(32 \\div 4) = 5 - 2$.'],
    ['Potencia', 'Una potencia copia un grupo de factores: $\\log_2(4^3) = 3 \\cdot \\log_2 4 = 6$.'],
    ['Lo que no se puede', 'No hay ley para una suma: $\\log_2(4 + 4)$ es $\\log_2 8 = 3$, y no $\\log_2 4 + \\log_2 4 = 4$.']), [
    x('lg-junta-factores', 'Halla $\\log_2 (8 \\cdot 32)$ **sin multiplicar** los números: deja la perilla en su valor.', { b: 2, m: 3, n: 5, max: 16 },
      '8 son 3 factores de 2 y 32 son 5. Al multiplicarlos quedan juntos $3 + 5 = 8$ factores: $\\log_2(8 \\cdot 32) = \\log_2 8 + \\log_2 32 = 8$.',
      'Pregunta por separado cuántos factores de 2 tiene cada número. Luego piensa qué pasa con ellos al multiplicar.'),
    x('lg-tacha-factores', 'Halla $\\log_3 (729 \\div 9)$ **sin dividir** los números.', { b: 3, m: 6, n: 2, max: 12 },
      '729 son 6 factores de 3 y 9 son 2. Al dividir se tachan dos parejas: quedan $6 - 2 = 4$, así que $\\log_3(729 \\div 9) = 4$.',
      'Cuenta los factores de 3 de arriba y los de abajo. Cada factor de abajo se lleva uno de arriba.'),
    x('lg-copia-grupos', 'Arma $25^4$ con **grupos de cincos**: cada grupo es **un 25**. Escoge cuántos grupos hay y cuántos cincos tiene cada uno, para hallar $\\log_5 (25^4)$.', { b: 5, base: 25, n: 2, e: 4, max: 6 },
      '$25^4$ son 4 copias de 25 y cada 25 es $5 \\cdot 5$: 4 grupos de 2 factores, $\\log_5(25^4) = 4 \\cdot 2 = 8$.',
      'Una perilla sale del exponente y la otra de descomponer el número que se repite. No las confundas.'),
    x('lg-un-solo-log', 'Junta cada pareja en **un solo logaritmo** y después calcúlalo.', { filas: [{ t: 'log 4 + log 25', b: 10, op: '+' }, { t: 'log₃ 54 − log₃ 2', b: 3, op: '−' }],
      metas: ['100', '2', '27', '3'], fichas: ['100', '2', '27', '3', '29', '52', '108'] },
      '$\\log 4 + \\log 25 = \\log(4 \\cdot 25) = \\log 100 = 2$ y $\\log_3 54 - \\log_3 2 = \\log_3(54 \\div 2) = \\log_3 27 = 3$.',
      'Una suma de logaritmos corresponde a una operación entre los números de adentro, y una resta, a otra. Solo al final pregunta por el exponente.'),
    x('lg-regla-dato', 'Con el dato $\\log 2 \\approx 0.3$, pon la marca donde queda $\\log 40$.', { x: 40, d: 16, saltos: [[10, '×10'], [3, '×2'], [3, '×2']],
      trampas: { 6: 'Eso es el logaritmo de 4: falta el factor 10.', 13: 'Con un solo 2 se llega a 20: en 40 hay otro factor 2.' } },
      '$40 = 10 \\cdot 2 \\cdot 2$, así que $\\log 40 = \\log 10 + \\log 2 + \\log 2 \\approx 1 + 0.3 + 0.3 = 1.6$.',
      'Escribe el número como un producto en el que solo haya dieces y doses. Cada factor aporta su propio salto en la regla.'),
    x('lg-expande', 'Separa el logaritmo con las tres leyes: pon el **número** que baja y los **signos**.', { ex: 'log (7² · 3 ÷ 5)', t: ['log 7', 'log 3', 'log 5'], metas: ['2', '+', '−'], fichas: ['2', '+', '−', '×', '7', '÷'],
      mira: ['El exponente del 7 baja a multiplicar a log 7.', 'El 3 está multiplicando: su logaritmo se suma.', 'El 5 está dividiendo: su logaritmo se resta.'], ok: 'Cada operación de adentro se volvió una más sencilla afuera.' },
      '$\\log(7^2 \\cdot 3 \\div 5) = 2\\log 7 + \\log 3 - \\log 5$: la potencia baja, el producto suma y el cociente resta.',
      'Mira qué le pasa a cada número dentro del paréntesis: cuál está elevado, cuál multiplica y cuál divide.'),
    x('lg-valen', 'Toca **todas** las expresiones que valen lo mismo que $\\log_2 64$, que es **6**.', { t: 'toca las que valen 6', cartas: [
      ['log₂ 4 + log₂ 16', 1, ''], ['log₂ 32 + log₂ 32', 0, 'Sumar logaritmos multiplica adentro: 32 · 32 es mucho más que 64. Aquí da 5 + 5 = 10.'],
      ['log₂ 128 − log₂ 2', 1, ''], ['log₂ 60 + log₂ 4', 0, '60 + 4 = 64, pero la suma de logaritmos multiplica: queda log₂ 240.'],
      ['3 · log₂ 4', 1, ''], ['log₂ 8 · log₂ 8', 0, 'Un logaritmo por otro no sigue ninguna ley: da 3 · 3 = 9.']],
      falta: 'Falta otra que también vale 6: aplica la ley que corresponda a cada tarjeta.', ok: 'Suma, resta y múltiplo llevan al mismo 6 cuando se usa bien cada ley.' },
      '$\\log_2 4 + \\log_2 16 = 2 + 4$, $\\log_2 128 - \\log_2 2 = 7 - 1$ y $3 \\log_2 4 = 3 \\cdot 2$ valen 6. Las otras dan 10, $\\log_2 240$ y 9.',
      'Calcula cada logaritmo por separado o júntalos con su ley. Ojo: sumar logaritmos no es sumar los números de adentro.'),
    x('lg-lanza-leyes', 'Usa las leyes y lanza el **valor** de cada expresión. Puedes fallar **una** vez.', { max: 14, tiros: [
      { q: '$\\log_2 (4 \\cdot 64)$', r: 8, c: '\\log_2 4 + \\log_2 64 = 2 + 6' }, { q: '$\\log 100\\,000 - \\log 100$', r: 3, c: '5 - 2' }, { q: '$\\log_3 (9^5)$', r: 10, c: '5 \\cdot \\log_3 9 = 5 \\cdot 2' }] },
      'Producto: $2 + 6 = 8$. Cociente: $5 - 2 = 3$. Potencia: $5 \\cdot 2 = 10$.',
      'Antes de lanzar, mira si adentro hay un producto, una resta de logaritmos o una potencia, y escoge la ley.'),
  ]);

  const l3 = leccion('ari-logaritmos-3', 'Potencias, raíces y logaritmos juntos', guion(
    ['Una familia de tres', 'En $3^2 = 9$ hay tres números. La potencia busca el 9, la raíz $\\sqrt{9}$ busca el 3 y el logaritmo $\\log_3 9$ busca el 2.'],
    ['Se deshacen', 'La raíz cúbica deshace el cubo y el logaritmo en base 2 deshace «2 elevado a». Por eso $\\log_7 7^3 = 3$.'],
    ['El orden', 'Primero lo de adentro de paréntesis y raíces; después potencias, raíces y logaritmos; luego multiplicar y dividir; al final sumar y restar.'],
    ['Paso a paso', '$2^3 \\cdot \\log 100 - \\sqrt[3]{27} = 8 \\cdot 2 - 3 = 13$.']), [
    x('lg-tres-preguntas', 'Tres preguntas distintas: arrastra el **resultado** de cada una.', { q: ['6³', '∜81', 'log₄ 1 024'], tipo: ['potencia', 'raíz', 'logaritmo'], metas: ['216', '3', '5'], fichas: ['216', '3', '5', '18', '256', '20'],
      mira: ['6³ es 6 · 6 · 6, no 6 · 3.', 'La raíz cuarta busca el número que multiplicado cuatro veces da 81.', 'El logaritmo busca cuántas veces se multiplica el 4 para dar 1 024.'],
      por: ['6 · 6 · 6 = 216', '3 · 3 · 3 · 3 = 81', '4 · 4 · 4 · 4 · 4 = 1 024'] },
      '$6^3 = 216$; $\\sqrt[4]{81} = 3$ porque $3^4 = 81$; y $\\log_4 1024 = 5$ porque $4^5 = 1024$.',
      'Mira qué falta en cada caso: el resultado, el número que se repite o la cantidad de veces que se repite.'),
    x('lg-camino-vuelta', 'En cada camino, escoge la operación que **devuelve el número del inicio**.', { cadenas: [['5', '2ⁿ', '32'], ['4', 'n³', '64'], ['1 000', 'log', '3']],
      metas: ['log₂', '∛', '10ⁿ'], fichas: ['log₂', '∛', '10ⁿ', '√', 'log₅', 'n³'],
      mira: ['Para volver de 32 al exponente se pregunta con un logaritmo de la misma base.', 'El cubo se deshace con la raíz del mismo índice.', 'El logaritmo en base 10 se deshace elevando el 10.'], ok: 'Cada operación tiene una que la deshace.' },
      '$\\log_2 32 = 5$, $\\sqrt[3]{64} = 4$ y $10^3 = 1000$: logaritmo y potencia se deshacen, y también raíz y potencia.',
      'La última máquina tiene que usar el mismo número que la primera: la misma base o el mismo índice, pero al revés.'),
    x('lg-parte-raiz', 'Halla $\\log_2 \\sqrt[3]{512}$ pensando en cómo la raíz **reparte** los factores.', { b: 2, n: '512', e: 9, r: 3, rad: '∛', max: 12 },
      '512 son 9 factores de 2. La raíz cúbica deja una de tres partes iguales: $9 \\div 3 = 3$. Comprueba: $\\sqrt[3]{512} = 8 = 2^3$.',
      'Primero cuenta los factores de 2 que forman el número de adentro. La raíz pide quedarse con una de sus partes iguales.'),
    x('lg-capas', 'Resuelve $\\sqrt{36} + \\log_2 16 \\cdot 3^2$ **por capas**.', { partes: ['√36', 'log₂ 16', '3²'], metas: ['6', '4', '9', '36', '42'], fichas: ['6', '4', '9', '36', '42', '90', '8'],
      mira: ['√36 es el número que por sí mismo da 36.', 'log₂ 16 pregunta a qué exponente va el 2 para dar 16; no es una división.', '3² es 3 · 3.', 'La multiplicación va antes que la suma: multiplica el logaritmo por la potencia.', 'Al final se suma la raíz con el producto.'], ok: 'Primero raíz, logaritmo y potencia; luego el producto y al final la suma.' },
      '$6 + 4 \\cdot 9 = 6 + 36 = 42$. Sumar antes de multiplicar daría 90, que es un error.',
      'Resuelve primero cada pieza de arriba por separado. Antes de sumar, fíjate qué dos piezas están unidas por el punto.'),
    x('lg-dentro-primero', 'Las cajas están una dentro de otra. ¿Cuánto vale $\\log_2 \\left(\\sqrt{100 - 36} + 8\\right)$?', { capas: [['log₂ ( … )', '4'], ['… + 8', '16'], ['√ ( … )', '8'], ['100 − 36', '64']], r: 4, max: 20,
      trampas: { 16: '16 es lo que queda dentro del logaritmo: falta preguntar a qué exponente va el 2.', 8: '8 es la raíz: todavía falta sumar y sacar el logaritmo.' } },
      '$100 - 36 = 64$, $\\sqrt{64} = 8$, $8 + 8 = 16$ y $\\log_2 16 = 4$.',
      'Empieza por la resta que está más escondida. Cada resultado entra en la caja siguiente hacia afuera.'),
    x('lg-hueco-justo', 'Escoge el número del hueco para que $\\sqrt{\\square} + \\log_3 81$ valga **11**.', { f: 'raiz', opciones: [4, 9, 16, 25, 36, 49, 64, 81, 100], k: ['log₃ 81', 4], op: '+', T: 11 },
      '$\\log_3 81 = 4$, así que la raíz debe valer $11 - 4 = 7$. El número cuya raíz es 7 es 49.',
      'Calcula primero lo que no tiene hueco. Después piensa cuánto le falta a la raíz y deshazla.'),
    x('lg-linea-mala', 'Alguien resolvió esta cuenta. Toca la **primera línea equivocada**.', { ex: '√(64 + 36) + log 1 000 · 2', lineas: ['√100 + log 1 000 · 2', '10 + 3 · 2', '13 · 2', '26'], mala: 2,
      mira: ['Esa línea está bien: dentro de la raíz se suma primero y da 100.', 'Esa línea está bien: la raíz de 100 es 10 y log 1 000 es 3.', '', 'Esa línea sale mal, pero el error empezó antes.'], ok: 'Se sumó antes de multiplicar: lo correcto es 10 + 6 = 16.' },
      'En la tercera línea se sumó $10 + 3$ antes de multiplicar. Lo correcto es $10 + 3 \\cdot 2 = 10 + 6 = 16$.',
      'Compara cada línea con la anterior y revisa si respetó el orden: adentro primero, después multiplicar y al final sumar.'),
    x('lg-lanza-mezcla', 'Calcula cada expresión y **lanza** la bola al resultado. Puedes fallar **una** vez.', { max: 20, tiros: [
      { q: '$\\sqrt{49} + \\log_2 4$', r: 9, c: '7 + 2' }, { q: '$4^2 - \\sqrt[3]{125} \\cdot \\log 100$', r: 6, c: '16 - 5 \\cdot 2' }, { q: '$\\log_3 \\left(\\sqrt{81} \\cdot 3\\right)$', r: 3, c: '\\log_3 (9 \\cdot 3) = \\log_3 27' }] },
      '$7 + 2 = 9$; $16 - 5 \\cdot 2 = 16 - 10 = 6$; y dentro del logaritmo $9 \\cdot 3 = 27$, con $\\log_3 27 = 3$.',
      'Cambia cada raíz, potencia o logaritmo por su número. Si hay un paréntesis, resuélvelo antes que lo de afuera.'),
  ]);

  return mundo('ari-logaritmos', [l1, l2, l3], [
    ['ari-logaritmos-1', 'El logaritmo es el exponente; por debajo de 1 es negativo.', x('lg-ascensor', 'Subir multiplica por **4** y bajar divide entre 4. Lleva la cabina al piso de **1/64**.', { b: 4, t: '1/64', e: -3, min: -4, max: 4 },
      '$4 \\cdot 4 \\cdot 4 = 64$ y para quedar en $\\tfrac{1}{64}$ se divide tres veces: $\\log_4 \\tfrac{1}{64} = -3$.', 'Desde el 1, una fracción se consigue dividiendo entre la base.')],
    ['ari-logaritmos-1', 'Base, número y exponente: log de la base b del número es el exponente.', x('lg-arma-frase', 'Escribe $2^7 = 128$ **como un logaritmo**.', { pot: '2⁷ = 128', metas: ['2', '128', '7'], fichas: ['2', '128', '7', '14', '64'], por: '¿2 elevado a qué da 128? A la 7' },
      'La base es 2, el número 128 y el exponente 7: $\\log_2 128 = 7$.', 'El logaritmo vale el exponente; la base es el número que se repite.')],
    ['ari-logaritmos-2', 'Dividir adentro es restar los logaritmos.', x('lg-tacha-factores', 'Halla $\\log_2 (512 \\div 16)$.', { b: 2, m: 9, n: 4, max: 12 },
      '$\\log_2 512 = 9$ y $\\log_2 16 = 4$: $9 - 4 = 5$.', 'Cuenta los factores de arriba y quita los de abajo.')],
    ['ari-logaritmos-2', 'Suma de logaritmos: producto adentro. Resta: cociente adentro.', x('lg-un-solo-log', 'Junta cada pareja en **un solo logaritmo** y calcúlalo.', { filas: [{ t: 'log 5 + log 200', b: 10, op: '+' }, { t: 'log₂ 96 − log₂ 3', b: 2, op: '−' }],
      metas: ['1 000', '3', '32', '5'], fichas: ['1 000', '3', '32', '5', '205', '93', '4'] },
      '$\\log(5 \\cdot 200) = \\log 1000 = 3$ y $\\log_2(96 \\div 3) = \\log_2 32 = 5$.', 'Convierte la suma o la resta en una sola operación adentro.')],
    ['ari-logaritmos-3', 'Primero raíces, logaritmos y potencias; luego multiplicar; al final sumar.', x('lg-capas', 'Resuelve $\\sqrt[3]{8} + \\log 10\\,000 \\cdot 5^2$ por capas.', { partes: ['∛8', 'log 10 000', '5²'], metas: ['2', '4', '25', '100', '102'], fichas: ['2', '4', '25', '100', '102', '150', '10'],
      mira: ['La raíz cúbica de 8 es el número que multiplicado tres veces da 8.', 'En base 10 el logaritmo cuenta los ceros.', '5² es 5 · 5.', 'Multiplica antes de sumar.', 'Al final suma la raíz con el producto.'], ok: 'Cada capa en su orden.' },
      '$2 + 4 \\cdot 25 = 2 + 100 = 102$.', 'Resuelve cada pieza por separado y multiplica antes de sumar.')],
    ['ari-logaritmos-3', 'Para hallar lo que falta se calcula lo conocido y se deshace la operación.', x('lg-hueco-justo', 'Escoge el número del hueco para que $\\square^2 - \\sqrt{144}$ valga **52**.', { f: 'cuadrado', opciones: [3, 4, 5, 6, 7, 8, 9, 10], k: ['√144', 12], op: '−', T: 52 },
      '$\\sqrt{144} = 12$, así que el cuadrado debe valer $52 + 12 = 64$ y el número es 8.', 'Halla primero la raíz que se conoce y piensa cuánto debe valer el cuadrado.')],
  ]);
})());

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): dos ejercicios amables por lección.
ARI.calienta('ari-logaritmos-1', [
  ARI.x('lg-dobla-papel', 'Cada doblez **duplica** las capas de una hoja. ¿Cuántos dobleces hacen falta para tener **8 capas**?', { meta: 8, max: 6 },
    'De 1 a 2, de 2 a 4 y de 4 a 8: son 3 dobleces, así que $\\log_2 8 = 3$.', 'Empieza en 1 capa y duplica hasta llegar; cuenta cuántas veces lo hiciste.'),
  ARI.x('crece-factor', 'Cada ronda **multiplica por 5**, empezando en 1. ¿Cuántas rondas hacen falta para llegar a **25**?', { base: 5, meta: 25, max: 5 },
    '$1 \\cdot 5 = 5$ y $5 \\cdot 5 = 25$: son 2 rondas, así que $\\log_5 25 = 2$.', 'Multiplica por 5 desde el 1 y cuenta cada multiplicación.')]);
ARI.calienta('ari-logaritmos-2', [
  ARI.x('lg-junta-factores', 'Halla $\\log_2 (4 \\cdot 8)$ **sin multiplicar**: cuenta los doses de cada número y júntalos.', { b: 2, m: 2, n: 3, max: 10 },
    '4 tiene dos factores 2 y 8 tiene tres: $\\log_2 (4 \\cdot 8) = 2 + 3 = 5$.', 'Escribe el 4 y el 8 con puros doses multiplicados y cuéntalos todos.'),
  ARI.x('lg-tacha-factores', 'Halla $\\log_2 (32 \\div 4)$ **sin dividir**: cada 2 de abajo tacha un 2 de arriba.', { b: 2, m: 5, n: 2, max: 8 },
    '32 tiene cinco factores 2 y 4 tiene dos: quedan $5 - 2 = 3$.', 'Escribe el 32 y el 4 con puros doses, tacha por parejas y cuenta los que quedan.')]);
ARI.calienta('ari-logaritmos-3', [
  ARI.x('lg-parte-raiz', 'Halla $\\log_2 \\sqrt[3]{64}$: la raíz cúbica **reparte** los doses de 64 en tres partes iguales.', { b: 2, n: '64', e: 6, r: 3, rad: '∛', max: 8 },
    '$64 = 2^6$ tiene seis doses. En tres partes iguales quedan $6 \\div 3 = 2$ en cada una.', 'Cuenta primero los doses de 64 y después repártelos en tres grupos.'),
  ARI.x('lg-hueco-justo', 'Escoge el número del hueco para que $\\sqrt{\\square} + \\log 10$ valga **5**.', { f: 'raiz', opciones: [1, 4, 9, 16, 25, 36], k: ['log 10', 1], op: '+', T: 5 },
    '$\\log 10 = 1$, así que la raíz debe valer 4: el número es 16, porque $4 \\cdot 4 = 16$.', 'Halla el logaritmo que sí se conoce y mira cuánto le falta para llegar a 5.')]);
