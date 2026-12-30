// Aritmética · mundo «Decimales» (spec 2026-12-01-aritmetica-mundos): valor posicional, sumas y restas con el punto en
// columna, productos y divisiones, y el paso entre fracciones, decimales y notación científica. Juegos propios en
// js/games/ari-escena-decimales.js; también cuelga-decimales, regla-mide, corre-coma, fraccion-decimal y saltos-de-diez.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  const l1 = leccion('ari-decimales-1', 'Décimas, centésimas y milésimas', guion(
    ['Partir el entero', 'Si algo entero se parte en 10 pedazos iguales, cada uno es una décima: 0.1. Si cada décima se parte en 10, salen centésimas: 0.01.'],
    ['El punto separa', 'A la izquierda del punto van los enteros. A la derecha, las décimas, las centésimas y las milésimas, en ese orden.'],
    ['Comparar', 'Los ceros al final no cambian el valor: 0.5 y 0.50 son lo mismo. Para comparar se igualan las cifras decimales.'],
    ['Redondear', 'Redondear es cambiar un número por la marca más cercana. De 4.82 a las décimas queda 4.8.']), [
    x('de-cuadrado-cien', 'El cuadrado grande vale **1**. Pinta **0.37** con columnas completas y cuadritos sueltos.', { n: 37 },
      'Una columna es una décima (0.1) y un cuadrito, una centésima (0.01). $0.37 = 0.3 + 0.07$: 3 columnas y 7 cuadritos.',
      'El cuadrado tiene 10 columnas de 10 cuadritos. Piensa qué cifra de 0.37 cuenta columnas y cuál cuenta cuadritos.'),
    x('de-tabla-posicion', 'Escribe en la tabla el número **cuatro enteros y setenta y cinco milésimas**.', { n: '4.075', extra: ['7', '2'] },
      'Las milésimas ocupan tres casillas después del punto. 75 milésimas son $0.075$: 0 décimas, 7 centésimas y 5 milésimas. Queda $4.075$.',
      'La última palabra dice hasta dónde llega el número: las milésimas usan tres casillas después del punto. Rellena con ceros.'),
    x('regla-mide', 'Un tornillo está sobre la regla y **no empieza en el cero**. ¿Cuánto mide, en centímetros?', { a: 14, b: 62, max: 80, et: 'tornillo' },
      'Empieza en 1.4 cm y termina en 6.2 cm: mide $6.2 - 1.4 = 4.8$ cm. Cada rayita pequeña es una décima de centímetro.',
      'Lee dónde empieza y dónde termina, contando las rayitas pequeñas. El largo es lo que hay entre esos dos lugares.'),
    x('de-zoom-recta', 'La lupa abre el tramo entre **0.520** y **0.530**. Arrastra el punto hasta **0.526**.', { a: 520, n: 526, dec: 3 },
      'El tramo está partido en 10 rayitas de una milésima. De $0.520$ a $0.526$ se cuentan 6 rayitas.',
      'Cuánto vale cada rayita sale de repartir el tramo entre 10. Después cuenta desde el número de la izquierda.'),
    x('cuelga-decimales', 'La recta va de 0 a 1 y cada marca vale **0.05**. Cuelga cada número donde va.', { min: 0, max: 20, den: 20, rotulos: [0, 10, 20], pie: 'De una marca a la siguiente hay 0.05.', fichas: [
      { t: '0.7', v: 14 }, { t: '0.15', v: 3 }, { t: '0.45', v: 9 }, { t: '0.95', v: 19 }] },
      '0.7 es 0.70: 14 marcas de 0.05. 0.15 son 3 marcas, 0.45 son 9 y 0.95 son 19. Por eso 0.7 queda más a la derecha que 0.45.',
      'Escribe cada número con dos cifras después del punto y mira cuántas marcas de 5 centésimas caben desde el 0.'),
    x('de-compara-decimales', 'Toca todos los números que son **mayores que 0.6**.', { ref: '0.6', op: 'mayor', nums: ['0.65', '0.59', '0.7', '0.099', '0.601', '0.060'] },
      'En milésimas, 0.6 son 600. Pasan de 600: $0.65 = 650$, $0.7 = 700$ y $0.601 = 601$ milésimas. $0.59$, $0.099$ y $0.060$ quedan por debajo.',
      'Agrega ceros al final hasta que todos tengan tres cifras después del punto. Así se comparan como números enteros.'),
    x('de-redondea-marca', 'Una bolsa de arroz pesa **7.38** kg. Redondea ese peso **a las décimas**.', { n: 738, dec: 2, a: 700, paso: 10, a2: 'a las décimas' },
      '$7.38$ está entre $7.3$ y $7.4$. A $7.4$ le faltan 2 centésimas y desde $7.3$ sobran 8: lo más cercano es $7.4$.',
      'Busca las dos marcas que encierran al número y pregúntate cuál de las dos le queda más cerca.'),
    x('de-dardo-recta', 'Lanza el dardo al número que se pide. Cada rayita vale **0.01**. Puedes fallar **una** vez.', { tiros: [
      { q: '**47 centésimas**', lo: 40, dec: 2, m: 7 }, { q: '**6 décimas y 5 centésimas**', lo: 52, dec: 2, m: 13 }, { q: '**3.286** redondeado a las centésimas', lo: 321, dec: 2, m: 8 }] },
      '47 centésimas son $0.47$. 6 décimas y 5 centésimas son $0.65$. Y $3.286$ está más cerca de $3.29$ que de $3.28$.',
      'Escribe primero el número con cifras y después mira en qué número empieza la recta para contar las rayitas.'),
  ]);

  const l2 = leccion('ari-decimales-2', 'Sumar y restar decimales', guion(
    ['Punto bajo punto', 'Para sumar o restar se escribe un número debajo del otro con los puntos en la misma columna.'],
    ['Los ceros que ayudan', 'Si un número tiene menos cifras decimales, se completa con ceros: 6.2 es 6.20.'],
    ['Llevar y prestar', 'Diez centésimas forman una décima y diez décimas forman un entero. Al restar, se presta en sentido contrario.'],
    ['La vuelta', 'La vuelta es lo que pagas menos lo que cuesta. También se halla contando hacia arriba desde el precio.']), [
    x('de-alinea-puntos', 'Pon **4.85** debajo de **23.6** para sumarlos. Corre el número de abajo.', { a: '23.6', b: '4.85', op: '+' },
      'Los puntos van en la misma columna: $23.60 + 4.85 = 28.45$. Si se juntan las últimas cifras, se mezclan décimas con centésimas.',
      'Mira dónde está el punto de cada número. Las cifras que se suman deben valer lo mismo: décimas con décimas.'),
    x('de-columnas-cero', 'Resta **8.3 − 2.57**: completa la casilla vacía y pon el resultado.', { a: '8.3', b: '2.57', op: '−', extra: ['4', '6'] },
      'Se escribe $8.30 - 2.57$. En las centésimas, $0 - 7$ no alcanza y se presta una décima: $10 - 7 = 3$. Queda $5.73$.',
      'Primero completa la casilla vacía para que los dos tengan dos cifras decimales. Luego resta de derecha a izquierda.'),
    x('de-balanza-bolsas', 'En la plaza hay bolsas de lenteja de **0.35 kg** y de **0.6 kg**. Pon en la balanza **2.25 kg** justos.', { pa: 35, pb: 60, meta: 225, max: 6 },
      'Con 3 bolsas de $0.35$ hay $1.05$ kg y con 2 de $0.60$ hay $1.20$ kg: $1.05 + 1.20 = 2.25$ kg.',
      'Prueba una cantidad de las bolsas grandes y mira si lo que falta se puede completar exacto con las pequeñas.'),
    x('de-jarra-falta', 'La jarra tiene **0.65 L** de limonada. ¿Cuánto hay que echarle para llegar a **1.4 L**?', { hay: 65, meta: 140, max: 200, paso: 5 },
      '$1.40 - 0.65 = 0.75$ L, que son 75 centésimas de litro. Comprobación: $0.65 + 0.75 = 1.40$.',
      'Lo que falta es la diferencia entre lo que quieres tener y lo que ya hay. Escribe 1.4 con dos cifras decimales.'),
    x('de-vuelta-saltos', 'Una compra vale **6.3 mil** y pagas con un billete de **10 mil**. Cuenta la vuelta con dos saltos: primero hasta el siguiente entero y luego hasta el billete.', { precio: 63, billete: 10 },
      'De $6.3$ a $7$ hay $0.7$ y de $7$ a $10$ hay $3$. La vuelta es $0.7 + 3 = 3.7$ mil.',
      'El primer salto completa el mil que va empezado. El segundo cuenta miles completos hasta llegar al billete.'),
    x('de-tiquete-tienda', 'Completa el tiquete: el **total** de la compra y la **vuelta** si pagas con 20 mil (los precios van en miles de pesos).', { items: [['Arroz', '4.6'], ['Huevos', '7.85'], ['Panela', '3.2']], paga: 20, extra: ['15.15', '5.35', '12.9'] },
      '$4.60 + 7.85 + 3.20 = 15.65$ y $20.00 - 15.65 = 4.35$ mil de vuelta.',
      'Escribe los tres precios con dos cifras decimales, punto bajo punto. La vuelta sale de restar el total a lo que pagas.'),
    x('de-alcanza-plata', 'Tienes **15 mil** pesos. Toca las compras que **sí alcanzan** (precios en miles).', { tope: 15, casos: [['6.8', '4.5', '3.4'], ['7.9', '5.4', '2.2'], ['9.5', '5.45'], ['8.75', '6.5'], ['4.99', '4.99', '4.99'], ['12.8', '2.35']] },
      'Alcanzan: $6.8 + 4.5 + 3.4 = 14.7$, $9.5 + 5.45 = 14.95$ y $4.99 \\times 3 = 14.97$. Las otras suman $15.5$, $15.25$ y $15.15$.',
      'Redondear ayuda a darse una idea, pero cuando la suma queda muy cerca del tope hay que hacerla exacta.'),
    x('de-sirve-jarra', 'Sirve en la jarra el resultado de cada cuenta. Puedes fallar **una** vez.', { tiros: [
      { q: '**0.45 + 0.8** litros', c: '0.45 + 0.8', r: 125 }, { q: '**1.5 − 0.65** litros', c: '1.5 - 0.65', r: 85 }, { q: '**0.7 + 0.55 + 0.4** litros', c: '0.7 + 0.55 + 0.4', r: 165 }] },
      '$0.45 + 0.80 = 1.25$, $1.50 - 0.65 = 0.85$ y $0.70 + 0.55 + 0.40 = 1.65$ litros.',
      'Completa con ceros para que todos tengan dos cifras decimales y haz la cuenta antes de estirar.'),
  ]);

  const l3 = leccion('ari-decimales-3', 'Multiplicar y dividir decimales', guion(
    ['Por 10, 100 y 1 000', 'Multiplicar por 10, 100 o 1 000 corre el punto uno, dos o tres lugares a la derecha. Dividir lo corre a la izquierda.'],
    ['Producto de decimales', 'Se multiplica como si no hubiera puntos y al final se cuentan las cifras decimales de los dos factores.'],
    ['Achicar y agrandar', 'Multiplicar por un número menor que 1 achica. Dividir entre un número menor que 1 agranda.'],
    ['Dividir entre un decimal', 'Se multiplican los dos números por 10 o 100 hasta que el divisor quede entero: el resultado no cambia.']), [
    x('corre-coma', 'Una cuchara desechable pesa **3.07** gramos. ¿Cuánto pesan **100** cucharas iguales? Corre el punto.', { n: '3.07', por: 100 },
      '$3.07 \\times 100 = 307$ gramos: el punto corre dos lugares a la derecha, uno por cada cero del 100.',
      'Multiplicar por 100 agranda el número. Cuenta los ceros del 100 para saber cuántos lugares corre el punto.'),
    x('de-cuentas-iguales', 'Toca todas las cuentas que dan **4.5**.', { meta: '4.5', casos: [['45', '÷', '10'], ['0.45', '×', '10'], ['450', '÷', '1000'], ['450', '×', '0.01'], ['45', '×', '0.01'], ['0.045', '×', '10']] },
      '$45 \\div 10$, $0.45 \\times 10$ y $450 \\times 0.01$ dan $4.5$. Las otras tres dan $0.45$.',
      'En cada una decide hacia qué lado corre el punto y cuántos lugares. Ojo: por 0.01 es lo mismo que entre 100.'),
    x('de-area-decimal', 'El cuadrado mide **1 por 1**. Con un ancho de **0.6**, ¿qué alto hace que el área sea **0.24**?', { w: 6, area: 24 },
      '$0.6 \\times 0.4 = 0.24$: son 6 columnas por 4 filas, 24 cuadritos de 100.',
      'Cada cuadrito es una centésima. Mira cuántos cuadritos pide el área y cuántos entran en cada fila.'),
    x('de-punto-producto', 'Ya se multiplicaron las cifras de **2.3 × 1.35** sin puntos. Pon el punto donde va.', { a: '2.3', b: '1.35' },
      '$23 \\times 135 = 3105$. Hay $1 + 2 = 3$ cifras decimales en total: $2.3 \\times 1.35 = 3.105$.',
      'Cuenta cuántas cifras hay después del punto en cada factor. También puedes estimar: poco más de 2 por poco más de 1.'),
    x('de-agranda-achica', 'Sin hacer toda la cuenta: toca las que dan **menos de 8**.', { base: '8', pide: 'menos', casos: [['×', '0.9'], ['×', '1.05'], ['÷', '0.5'], ['÷', '1.6'], ['×', '0.25'], ['÷', '0.8']] },
      '$8 \\times 0.9 = 7.2$, $8 \\div 1.6 = 5$ y $8 \\times 0.25 = 2$ quedan por debajo de 8. Las otras dan $8.4$, $16$ y $10$.',
      'Compara cada número con 1. Multiplicar y dividir hacen lo contrario cuando el número es menor que 1.'),
    x('de-corre-los-dos', 'Para dividir **4.8 ÷ 0.06**, conviértela en una división con números enteros y resuélvela.', { a: '4.8', b: '0.06', extra: ['48', '8', '60'] },
      'Se multiplican los dos por 100: $4.8 \\div 0.06 = 480 \\div 6 = 80$.',
      'Mira cuántos lugares hay que correr el punto de 0.06 para que quede entero y haz lo mismo con 4.8.'),
    x('de-cuantas-caben', 'De una cinta de **3.6 m** se cortan moños de **0.4 m** cada uno. ¿Cuántos salen justos?', { total: 360, pieza: 40, u: 'm', que: 'moños', max: 14 },
      '$3.6 \\div 0.4 = 36 \\div 4 = 9$ moños, porque $9 \\times 0.4 = 3.6$.',
      'Dividir es preguntar cuántas veces cabe. Convierte la división en una de enteros multiplicando los dos por 10.'),
    x('de-cohete-cuenta', 'Envía el cohete al resultado de cada cuenta. Puedes fallar **una** vez.', { tiros: [
      { q: '**0.4 × 7**', c: '0.4 \\times 7', r: 28 }, { q: '**12.5 ÷ 5**', c: '12.5 \\div 5', r: 25 }, { q: '**0.9 ÷ 0.3**', c: '0.9 \\div 0.3', r: 30 }] },
      '$0.4 \\times 7 = 2.8$, $12.5 \\div 5 = 2.5$ y $0.9 \\div 0.3 = 9 \\div 3 = 3$.',
      'Estima primero: ¿el resultado debe ser mayor o menor que el primer número? Luego haz la cuenta.'),
  ]);

  const l4 = leccion('ari-decimales-4', 'Fracciones, decimales y notación científica', guion(
    ['La fracción es una división', 'Tres cuartos es 3 dividido entre 4. También se puede llevar a centésimas: 3/4 = 75/100 = 0.75.'],
    ['Decimales que no se acaban', 'Algunas divisiones nunca terminan: 1/3 = 0.333… La cifra o el grupo que se repite es el período.'],
    ['Potencias de 10', '$10^3$ es 1 000 y $10^{-3}$ es 0.001. El exponente dice cuántos lugares corre el punto.'],
    ['Notación científica', 'Un número muy grande o muy pequeño se escribe como una cifra con decimales por una potencia de 10: $52\\,000 = 5.2 \\times 10^4$.']), [
    x('de-amplifica-cien', 'Convierte $\\tfrac{7}{25}$ en una fracción con **100** abajo.', { n: 7, d: 25, den: 100, max: 25 },
      '$25 \\times 4 = 100$, así que $\\tfrac{7}{25} = \\tfrac{28}{100} = 0.28$.',
      'Pregúntate por cuánto hay que multiplicar el número de abajo para llegar a 100. El de arriba se multiplica por lo mismo.'),
    x('fraccion-decimal', 'Pon el decimal de cada fracción.', { et: ['3/4', '2/5', '1/8', '7/10'], metas: ['0.75', '0.4', '0.125', '0.7'], fichas: ['0.75', '0.4', '0.125', '0.7', '0.34', '0.25', '0.18', '7.10'],
      mira: ['Lleva la fracción a centésimas: 4 por 25 es 100.', 'Lleva la fracción a décimas: 5 por 2 es 10.', 'Busca por cuánto multiplicar el 8 para llegar a 1 000.', 'Siete décimas: una cifra después del punto.'],
      trampas: { '0:0.34': 'Una fracción no se lee pegando sus números.', '1:0.25': 'Ese es un cuarto, no dos quintos.', '2:0.18': 'Una fracción no se lee pegando sus números.', '3:7.10': 'Siete décimas es menor que 1.' }, ok: 'Cada fracción es una división.' },
      '$\\tfrac34 = 0.75$, $\\tfrac25 = 0.4$, $\\tfrac18 = \\tfrac{125}{1000} = 0.125$ y $\\tfrac{7}{10} = 0.7$.',
      'Amplifica cada fracción hasta que abajo quede 10, 100 o 1 000 y lee el número de arriba.'),
    x('de-sombrero-periodo', 'Al dividir **7 entre 22** sale un decimal sin fin. Pon la raya del período **lo más corta posible** y **lo antes posible**.', { pre: '3', per: '18', frac: '7/22' },
      '$7 \\div 22 = 0.3181818…$ El 3 sale una sola vez y después se repite el grupo 18: $0.3\\overline{18}$.',
      'Mira las cifras de izquierda a derecha: alguna puede salir una sola vez antes de que empiece el grupo que vuelve.'),
    x('de-acaba-repite', 'Toca las fracciones cuyo decimal **sí termina**.', { fracs: [[3, 8], [2, 3], [9, 20], [5, 6], [6, 15], [4, 11]], pide: 'acaba' },
      '$\\tfrac38 = 0.375$, $\\tfrac{9}{20} = 0.45$ y $\\tfrac{6}{15} = \\tfrac25 = 0.4$ terminan. Las otras se repiten sin fin.',
      'Simplifica primero. Termina cuando el número de abajo se puede ampliar hasta 10, 100 o 1 000.'),
    x('saltos-de-diez', 'Una bacteria mide cerca de $10^{-6}$ m y el grosor de un cabello, cerca de $10^{-4}$ m. ¿Cuántos saltos de × 10 van de la bacteria al cabello?', { a: { t: 'grosor de un cabello', e: -4, txt: '0.0001 m' }, b: { t: 'bacteria', e: -6, txt: '0.000001 m' }, lo: -7, hi: 0 },
      'De $10^{-6}$ a $10^{-4}$ hay 2 saltos: el cabello es $10 \\times 10 = 100$ veces más ancho que la bacteria.',
      'Cada salto de × 10 sube en uno el exponente. Cuenta desde el exponente más pequeño hasta el otro.'),
    x('de-exponente-diez', 'Un estadio recibe **52 000** personas. Escribe ese número como **5.2** por una potencia de 10.', { n: '52000', m: '5.2', e: 4, lo: -6, hi: 6 },
      'El punto de $5.2$ corre 4 lugares a la derecha para llegar a $52\\,000$: $5.2 \\times 10^4$.',
      'Cuenta cuántos lugares tiene que correr el punto de 5.2 para llegar al número grande y hacia qué lado.'),
    x('de-arma-cientifica', 'Una partícula mide **0.00036** cm. Escríbela en **notación científica**.', { n: '0.00036', m: '3.6', e: -4, extra: ['36', '4', '−5'] },
      'El punto corre 4 lugares hasta quedar en $3.6$. Como el número es menor que 1, el exponente es negativo: $3.6 \\times 10^{-4}$.',
      'El primer número lleva una sola cifra distinta de cero antes del punto. Cuenta los lugares que corre el punto.'),
    x('de-flecha-fraccion', 'Lanza la flecha al lugar de cada fracción. Cada rayita vale **0.05**. Puedes fallar **una** vez.', { tiros: [
      { q: '$\\tfrac{3}{4}$', f: [3, 4] }, { q: '$\\tfrac{2}{5}$', f: [2, 5] }, { q: '$\\tfrac{7}{20}$', f: [7, 20] }] },
      '$\\tfrac34 = \\tfrac{75}{100} = 0.75$, $\\tfrac25 = 0.4$ y $\\tfrac{7}{20} = \\tfrac{35}{100} = 0.35$.',
      'Amplifica cada fracción hasta que abajo quede 100: así sabes su decimal y puedes contar las rayitas.'),
  ]);

  const items = [
    ['ari-decimales-1', 'Cada casilla después del punto vale la décima parte de la anterior.',
      x('de-tabla-posicion', 'Escribe en la tabla el número **tres enteros y doscientas ocho milésimas**.', { n: '3.208', extra: ['8', '5'] },
        '208 milésimas son $0.208$: 2 décimas, 0 centésimas y 8 milésimas. Queda $3.208$.',
        'Las milésimas ocupan tres casillas después del punto. Escribe el número que se lee y ubica cada cifra.')],
    ['ari-decimales-1', 'Redondear es escoger la marca más cercana.',
      x('de-redondea-marca', 'Redondea **4.963** a las **centésimas**.', { n: 4963, dec: 3, a: 4900, paso: 10, a2: 'a las centésimas' },
        '$4.963$ está entre $4.96$ y $4.97$. Está a 3 milésimas de $4.96$ y a 7 de $4.97$: queda $4.96$.',
        'Mira entre qué dos marcas queda el número y cuenta cuál de las dos está más cerca.')],
    ['ari-decimales-2', 'Antes de sumar o restar, punto debajo de punto.',
      x('de-alinea-puntos', 'Pon **15.4** debajo de **7.08** para sumarlos. Corre el número de abajo.', { a: '7.08', b: '15.4', op: '+' },
        'Con los puntos en la misma columna: $7.08 + 15.40 = 22.48$.',
        'Fíjate en el punto de cada número, no en cuál tiene más cifras ni en dónde terminan.')],
    ['ari-decimales-2', 'La vuelta se cuenta desde el precio hasta el billete.',
      x('de-vuelta-saltos', 'Una compra vale **12.8 mil** y pagas con **20 mil**. Cuenta la vuelta: primero hasta el siguiente entero y luego hasta el billete.', { precio: 128, billete: 20 },
        'De $12.8$ a $13$ hay $0.2$ y de $13$ a $20$ hay $7$: la vuelta es $7.2$ mil.',
        'Completa primero el mil que va empezado y después cuenta los miles completos que faltan.')],
    ['ari-decimales-3', 'El producto tiene tantas cifras decimales como los dos factores juntos.',
      x('de-punto-producto', 'Las cifras de **0.36 × 2.4** sin puntos ya están multiplicadas. Pon el punto donde va.', { a: '0.36', b: '2.4' },
        '$36 \\times 24 = 864$ y hay $2 + 1 = 3$ cifras decimales: $0.36 \\times 2.4 = 0.864$.',
        'Suma las cifras decimales de los dos factores. Estima también: menos de la mitad de 2.4.')],
    ['ari-decimales-3', 'Dividir es repartir en partes iguales o ver cuántas veces cabe.',
      x('de-reparte-jarras', 'Hay **8.4 L** de jugo para repartir en **6** jarras iguales. ¿Cuánto lleva cada una?', { total: 84, n: 6, max: 20 },
        '$8.4 \\div 6 = 1.4$ L, porque $6 \\times 1.4 = 8.4$.',
        'Reparte primero los litros enteros y luego las décimas que sobran entre las seis jarras.')],
    ['ari-decimales-4', 'El período es el grupo de cifras que se repite sin fin.',
      x('de-sombrero-periodo', 'Al dividir **3 entre 11** sale un decimal sin fin. Pon la raya del período **lo más corta posible** y **lo antes posible**.', { pre: '', per: '27', frac: '3/11' },
        '$3 \\div 11 = 0.272727…$ El grupo 27 se repite desde la primera cifra: $0.\\overline{27}$.',
        'Busca el grupo más pequeño que vuelve una y otra vez, y mira desde qué cifra empieza.')],
    ['ari-decimales-4', 'Si el número es menor que 1, el exponente del 10 es negativo.',
      x('de-exponente-diez', 'Una gota ocupa **0.0081** L. Escríbelo como **8.1** por una potencia de 10.', { n: '0.0081', m: '8.1', e: -3, lo: -6, hi: 6 },
        'El punto de $8.1$ corre 3 lugares a la izquierda: $0.0081 = 8.1 \\times 10^{-3}$.',
        'Decide primero hacia qué lado corre el punto y después cuenta los lugares.')],
  ];

  return mundo('ari-decimales', [l1, l2, l3, l4], items);
})());

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): una idea, un paso, números pequeños.
ARI.calienta('ari-decimales-1', [
  ARI.x('de-cuadrado-cien', 'El cuadrado grande vale **1**. Pinta **0.2**.', { n: 20 },
    'Cada columna es una décima. $0.2$ son 2 columnas completas, que tienen 20 cuadritos: $0.2 = 0.20$.', 'La primera cifra después del punto cuenta columnas completas, no cuadritos.'),
  ARI.x('de-compara-decimales', 'Toca **todos** los números **mayores** que **0.5**.', { ref: '0.5', op: 'mayor', nums: ['0.6', '0.4', '0.9', '0.45'] },
    '0.6 y 0.9 tienen más de 5 décimas. 0.4 tiene 4, y 0.45 también tiene solo 4 décimas, aunque se escriba con más cifras.', 'Mira primero la cifra que va justo después del punto.')]);
ARI.calienta('ari-decimales-2', [
  ARI.x('de-alinea-puntos', 'Corre el número de abajo hasta que la suma **2.5 + 1.25** quede bien puesta.', { a: '2.5', b: '1.25', op: '+' },
    'Punto debajo de punto: $2.50 + 1.25 = 3.75$. La casilla vacía vale cero.', 'No mires la última cifra de cada número: mira dónde está el punto.'),
  ARI.x('de-jarra-falta', 'La jarra tiene **0.5 L** y debe llegar a **1.2 L**. ¿Cuánto falta echar?', { hay: 50, meta: 120, max: 200, paso: 10 },
    'De $0.5$ a $1$ hay $0.5$ y de $1$ a $1.2$ hay $0.2$: faltan $0.7$ litros.', 'Sube primero hasta el litro completo y después hasta la raya.')]);
ARI.calienta('ari-decimales-3', [
  ARI.x('corre-coma', 'Un lápiz pesa **4.5** gramos. Corre el punto para hallar cuánto pesan **10** lápices iguales.', { n: '4.5', por: 10 },
    'Por 10, el punto corre un lugar a la derecha: $4.5 \\times 10 = 45$ gramos.', 'Diez lápices pesan más que uno: el punto corre hacia el lado que hace crecer el número.'),
  ARI.x('de-cuantas-caben', 'Hay **2 m** de cuerda y cada nudo gasta **0.5 m**. ¿Cuántos nudos salen justos?', { total: 200, pieza: 50, u: 'm', que: 'nudos', max: 8 },
    'En un metro salen 2 nudos, y en 2 metros, 4: $2 \\div 0.5 = 20 \\div 5 = 4$.', '0.5 es medio metro. Piensa cuántos medios metros hay en un metro.')]);
ARI.calienta('ari-decimales-4', [
  ARI.x('de-amplifica-cien', 'Lleva $\\tfrac{1}{4}$ a una fracción con **100** abajo para leerla como decimal.', { n: 1, d: 4, den: 100, max: 30 },
    '$4 \\times 25 = 100$, así que $\\tfrac{1}{4} = \\tfrac{25}{100} = 0.25$.', 'Piensa en monedas o en un cuadrado de cien cuadritos: ¿cuántos hay en cada una de sus cuatro partes iguales?'),
  ARI.x('de-exponente-diez', 'Un colegio tiene **3 000** libros. Escribe ese número como **3** por una potencia de 10.', { n: '3000', m: '3', e: 3, lo: -6, hi: 6 },
    '$3\\,000 = 3 \\times 1\\,000 = 3 \\times 10^{3}$: el punto corre tres lugares a la derecha.', 'Cuenta cuántas veces hay que multiplicar por 10 para que el número crezca hasta el de los libros.')]);
