// Aritmética · mundo «Fracciones» (spec 2026-12-01-aritmetica-mundos): partes iguales, equivalencias, las cuatro
// operaciones y problemas. Ocho ejercicios dibujados por lección; el último, en movimiento. Números y contextos propios.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  const l1 = leccion('ari-fracciones-1', 'Qué es una fracción', guion(
    ['Partes iguales', 'Para hablar de fracciones, el entero se parte en pedazos del mismo tamaño. Si los pedazos son disparejos, no hay fracción que los nombre.'],
    ['Arriba y abajo', 'En $\\tfrac{4}{7}$, el 7 (denominador) dice en cuántas partes iguales se partió y el 4 (numerador), cuántas se toman.'],
    ['Un grupo también es un entero', 'De 15 botones, $\\tfrac{2}{3}$ son dos de los tres grupos iguales de 5: 10 botones.'],
    ['En la recta', 'Cada unidad se parte en partes iguales y se cuentan saltos desde el 0. Así hay fracciones mayores que 1, como $\\tfrac{9}{7}$.'],
    ['Número mixto', '$\\tfrac{9}{4}$ son 2 enteros y sobra 1 cuarto: $2\\,\\tfrac{1}{4}$.']), [
    x('corta-iguales', 'Un pan de **18 cm** se cortó mal: las partes salieron disparejas. Corrige los cortes para partirlo en **tres partes iguales** y toma **dos**.', { ticks: 18, n: 3, toma: 2, ini: [4, 15] },
      'Tres partes iguales de 18 cm miden $18 \\div 3 = 6$ cm: los cortes van en 6 y en 12. Dos partes son $\\tfrac{2}{3}$ del pan.',
      'Reparte los 18 cm en tres pedazos del mismo largo: ¿cuánto mide cada uno? Cuenta desde la punta.'),
    x('fr-torta', 'Una torta se partió en porciones iguales para **8** personas, una por persona. En la bandeja quedan **5** porciones. Arma la torta y pinta la fracción que **ya se comió**.', { d: 8, quedan: 5 },
      'La torta va en 8 partes iguales (el denominador). Se comieron $8 - 5 = 3$ porciones (el numerador): $\\tfrac{3}{8}$.',
      'Primero decide en cuántas partes iguales va la torta. Después piensa cuántas faltan en la bandeja.'),
    x('fr-grupo', 'En una canasta hay **20 mangos** y se venden $\\tfrac{3}{5}$. Mueve la perilla hasta tener **cuántos mangos** se vendieron.', { total: 20, d: 5, n: 3, cosas: 'mangos' },
      'Cinco grupos iguales de 20 mangos son grupos de $20 \\div 5 = 4$. Tres grupos son $3 \\cdot 4 = 12$ mangos.',
      'El número de abajo dice en cuántos grupos iguales se reparten los mangos. El de arriba, cuántos grupos se toman.'),
    x('fr-del-conjunto', 'En un grupo de danza hay **5** mujeres y **4** hombres. Arrastra a cada renglón la fracción **del grupo** que le toca.', {
      a: 5, b: 4, na: 'mujeres', nb: 'hombres', et: ['son mujeres', 'son hombres', 'grupo completo'], metas: ['5/9', '4/9', '9/9'], fichas: ['5/9', '4/9', '9/9', '5/4', '4/5'],
      mira: ['El número de abajo cuenta a todas las personas del grupo y el de arriba, solo a las mujeres.', 'Abajo va el grupo entero; arriba, solo los hombres.', 'Si se toman todas las personas, arriba y abajo va el mismo número.'],
      trampas: { '0:5/4': 'Eso compara mujeres con hombres: abajo debe ir todo el grupo.', '1:4/5': 'Eso compara hombres con mujeres: abajo debe ir todo el grupo.' }, ok: 'El todo es el grupo: 9 personas.' },
      'El grupo tiene $5 + 4 = 9$ personas: ese es el denominador. Quedan $\\tfrac{5}{9}$ mujeres, $\\tfrac{4}{9}$ hombres y $\\tfrac{9}{9}$ es todo el grupo.',
      'Antes de elegir, cuenta cuántas personas hay en total: ese es el entero.'),
    x('fr-en-recta', 'En esta recta cada unidad está partida en **5** partes iguales. Lleva el punto a $\\tfrac{12}{5}$.', { d: 5, hi: 3, n: 12 },
      'Cada marca vale $\\tfrac{1}{5}$. Doce saltos desde el 0: 5 llegan al 1, 10 al 2 y 2 más quedan en $\\tfrac{12}{5}$.',
      'Cada marca pequeña es un quinto. Cuenta saltos desde el 0 y sigue contando al pasar por el 1.'),
    x('fr-lee-dibujo', 'Escribe debajo de cada dibujo la fracción **pintada**. En el último hay **más de una** unidad.', {
      figs: [{ t: 'barra', d: 8, n: 3, c: '3 de 8' }, { t: 'torta', d: 6, n: 5, c: '5 de 6' }, { t: 'doble', d: 3, n: 5, c: '5 tercios' }],
      metas: ['3/8', '5/6', '5/3'], fichas: ['3/8', '5/6', '5/3', '3/5', '5/8', '1/6'],
      mira: ['Cuenta en cuántas partes está cortada la barra y cuántas están pintadas.', 'Mira cuántas porciones tiene el círculo y cuántas están pintadas.', 'Cada círculo está en tercios: cuenta todos los tercios pintados entre los dos.'],
      trampas: { '0:3/5': 'Abajo van todas las partes de la barra, no solo las que quedaron sin pintar.', '1:1/6': 'Ese número es lo que quedó sin pintar.', '2:5/6': 'La unidad es un solo círculo, que está en 3 partes, no en 6.' }, ok: 'El denominador sale de una unidad; el numerador cuenta lo pintado.' },
      'La barra tiene 3 de 8 partes; el círculo, 5 de 6; y en el último hay 5 tercios, más que un entero: $\\tfrac{5}{3}$.',
      'El número de abajo sale de cuántas partes iguales tiene **una** unidad. El de arriba cuenta las pintadas.'),
    x('fr-mixto', 'Un domicilio llega con $\\tfrac{11}{4}$ de pizza: son **11** porciones de un cuarto. Arma las **pizzas completas** y las porciones **sueltas**, sin que sobren sueltas para otra pizza.', { n: 11, d: 4, maxE: 4, cosa: 'pizzas' },
      'Cada pizza completa gasta 4 porciones: $11 = 2 \\cdot 4 + 3$. Son 2 pizzas y 3 cuartos: $2\\,\\tfrac{3}{4}$.',
      'Cuenta cuántos grupos de 4 porciones se pueden formar con 11 y cuántas porciones sobran.'),
    x('fr-tiro-saltos', 'La rana salta pedazos iguales desde el 0. Estira hasta **cuántos saltos** necesita para llegar a la meta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Saltos de $\\tfrac{1}{4}$. Meta: $1\\,\\tfrac{3}{4}$', d: 4, n: 7, m: '1 3/4', c: '1\\,\\tfrac{3}{4} = \\tfrac{7}{4}' },
      { q: 'Saltos de $\\tfrac{1}{5}$. Meta: $2\\,\\tfrac{1}{5}$', d: 5, n: 11, m: '2 1/5', c: '2\\,\\tfrac{1}{5} = \\tfrac{11}{5}' },
      { q: 'Saltos de $\\tfrac{1}{6}$. Meta: $1\\,\\tfrac{1}{6}$', d: 6, n: 7, m: '1 1/6', c: '1\\,\\tfrac{1}{6} = \\tfrac{7}{6}' }] },
      '$1\\,\\tfrac{3}{4}$ son $4 + 3 = 7$ cuartos; $2\\,\\tfrac{1}{5}$ son $10 + 1 = 11$ quintos; $1\\,\\tfrac{1}{6}$ son $6 + 1 = 7$ sextos.',
      'Convierte cada entero en pedazos del tamaño del salto y después suma los pedazos sueltos.'),
  ]);

  const l2 = leccion('ari-fracciones-2', 'Equivalentes, simplificar y comparar', guion(
    ['La misma cantidad', '$\\tfrac{1}{2}$ y $\\tfrac{3}{6}$ ocupan lo mismo de la barra: son fracciones equivalentes.'],
    ['Amplificar', 'Si cada pedazo se corta en 4, arriba y abajo se multiplican por 4: $\\tfrac{2}{7} = \\tfrac{8}{28}$.'],
    ['Simplificar', 'Si los pedazos se juntan en grupos iguales, arriba y abajo se dividen por lo mismo: $\\tfrac{30}{45} = \\tfrac{2}{3}$.'],
    ['Comparar', 'Con pedazos del mismo tamaño gana el que tenga más. Con la misma cantidad de pedazos, gana el de pedazos más grandes.']), [
    x('fraccion-gemela', 'Arma una fracción que mida **lo mismo** que $\\tfrac{3}{8}$, pero con **más** de 8 partes.', { a: [3, 8], max: 24 },
      'Cada octavo se corta en 2 o en 3: $\\tfrac{3}{8} = \\tfrac{6}{16} = \\tfrac{9}{24}$. Arriba y abajo se multiplican por el mismo número.',
      'Imagina que cada pedazo se corta en varias partes iguales. ¿Qué le pasa al número de pedazos pintados y al total?'),
    x('fr-amplifica', 'Escribe $\\tfrac{2}{5}$ con **20** pedazos en total: arrastra por cuánto se multiplica **arriba** y **abajo**, y cuántos pedazos quedan pintados.', {
      a: [2, 5], d: 20, metas: ['× 4', '× 4', '8'], fichas: ['× 4', '× 4', '8', '× 5', '17', '6'],
      mira: ['Pregúntate por cuánto hay que multiplicar el 5 para llegar a 20.', 'El número de abajo se multiplica por el mismo factor que el de arriba.', 'Multiplica el 2 por el mismo factor que usaste en el 5.'],
      trampas: { '2:17': 'Sumar 15 arriba y abajo cambia la cantidad: se multiplica.', '0:× 5': 'Con 5 el denominador sería 25, no 20.' }, ok: 'Cada quinto se partió en 4: 2/5 = 8/20.' },
      'Para pasar de 5 a 20 se multiplica por 4, y arriba también: $2 \\cdot 4 = 8$. Entonces $\\tfrac{2}{5} = \\tfrac{8}{20}$.',
      'El total pasa de 5 a 20 pedazos. Lo que le pasa al número de abajo le tiene que pasar al de arriba.'),
    x('fr-simplifica', 'La barra tiene **18** pedazos y **12** están pintados. Agrúpalos en bloques del **mayor tamaño** posible: cada bloque queda todo pintado o todo sin pintar.', { n: 12, d: 18 },
      'Con bloques de 6 se ve $\\tfrac{2}{3}$: $12 \\div 6 = 2$ y $18 \\div 6 = 3$. 6 es el número más grande que divide a 12 y a 18.',
      'El tamaño del bloque tiene que dividir exacto a los pintados y al total. Prueba tamaños y quédate con el más grande.'),
    x('fr-escalera', 'Simplifica $\\tfrac{42}{70}$ en dos escalones. El primero ya está: **dividir entre 2**. Completa los demás.', {
      ini: '42/70', div: '÷ 2', metas: ['21/35', '÷ 7', '3/5'], fichas: ['21/35', '÷ 7', '3/5', '÷ 5', '40/68', '14/28'],
      mira: ['Divide el 42 y el 70 entre 2.', 'Busca un número que divida exacto a los dos de la nueva fracción.', 'Divide arriba y abajo por ese número.'],
      trampas: { '0:40/68': 'Restaste 2 arriba y abajo: simplificar es dividir.', '1:÷ 5': '5 divide a 35 pero no a 21.' }, ok: 'Ningún número mayor que 1 divide a 3 y a 5: esta es la forma más simple.' },
      '$\\tfrac{42}{70} = \\tfrac{21}{35}$ al dividir entre 2, y $\\tfrac{21}{35} = \\tfrac{3}{5}$ al dividir entre 7. Ya no se puede más.',
      'En cada escalón, el mismo número divide exacto arriba y abajo.'),
    x('fr-gemelas', 'Toca **todas** las fracciones que valen lo mismo que $\\tfrac{2}{3}$.', { a: [2, 3], fichas: ['8/12', '9/15', '10/15', '14/21', '6/8', '12/18'] },
      '$\\tfrac{8}{12}$, $\\tfrac{10}{15}$, $\\tfrac{14}{21}$ y $\\tfrac{12}{18}$ se simplifican a $\\tfrac{2}{3}$. En cambio $\\tfrac{9}{15} = \\tfrac{3}{5}$ y $\\tfrac{6}{8} = \\tfrac{3}{4}$.',
      'Divide arriba y abajo de cada una por el número más grande que sirva, y mira cuál queda igual a la fracción pedida.'),
    x('entre-fracciones', 'Arma una fracción que caiga **entre** $\\tfrac{2}{3}$ y $\\tfrac{3}{4}$.', { lo: [2, 3], hi: [3, 4], max: 12 },
      'Con denominador 7 sirve $\\tfrac{5}{7}$ y con denominador 10, $\\tfrac{7}{10}$: ambas quedan entre $0.66\\ldots$ y $0.75$.',
      'Prueba con denominadores mayores: entre más pequeños los pedazos, más posibilidades hay de caer en medio.'),
    x('fr-signos', 'Arrastra **<**, **>** o **=** a cada pareja. Las barras salen al comprobar.', {
      pares: [[[3, 7], [3, 5]], [[5, 8], [1, 2]], [[4, 6], [6, 9]]], metas: ['<', '>', '='], fichas: ['<', '>', '=', '<', '>'],
      mira: ['Las dos toman 3 pedazos: ¿en cuál barra son más grandes?', 'Compara con la mitad: ¿cuántos octavos hacen una mitad?', 'Simplifica las dos y vuelve a mirar.'],
      trampas: { '0:>': 'Con el mismo número de pedazos, gana la de pedazos más grandes: la de denominador menor.', '2:<': 'Un número más grande abajo no significa que valga menos si arriba también creció igual.' }, ok: 'Mismo numerador, referencia a la mitad y simplificar: tres maneras de comparar.' },
      '$\\tfrac{3}{7} < \\tfrac{3}{5}$ porque los séptimos son más pequeños; $\\tfrac{5}{8} > \\tfrac{4}{8} = \\tfrac{1}{2}$; y $\\tfrac{4}{6} = \\tfrac{2}{3} = \\tfrac{6}{9}$.',
      'Antes de elegir, pregúntate si comparten numerador, si están a un lado de la mitad o si son la misma al simplificar.'),
    x('fr-tiro-equivale', 'Estira hasta el **numerador** que hace equivalentes las dos fracciones. Puedes fallar **una** vez.', { tiros: [
      { q: '$\\tfrac{2}{5}$ escrita con **35** abajo', a: [2, 5], d: 35 },
      { q: '$\\tfrac{5}{6}$ escrita con **24** abajo', a: [5, 6], d: 24 },
      { q: '$\\tfrac{3}{4}$ escrita con **28** abajo', a: [3, 4], d: 28 }] },
      'Se multiplica por el mismo número: $\\tfrac{2}{5} = \\tfrac{14}{35}$, $\\tfrac{5}{6} = \\tfrac{20}{24}$ y $\\tfrac{3}{4} = \\tfrac{21}{28}$.',
      'Mira por cuánto se multiplicó el denominador y haz lo mismo con el numerador.'),
  ]);

  const l3 = leccion('ari-fracciones-3', 'Sumar y restar fracciones', guion(
    ['Pedazos del mismo tamaño', 'Si son del mismo tamaño, se cuentan: $\\tfrac{3}{10} + \\tfrac{4}{10} = \\tfrac{7}{10}$. El tamaño no cambia.'],
    ['Primero igualar', 'Con tamaños distintos se cortan más fino hasta que coincidan: $\\tfrac{1}{3} + \\tfrac{1}{5} = \\tfrac{5}{15} + \\tfrac{3}{15} = \\tfrac{8}{15}$.'],
    ['El común más pequeño', 'El mejor denominador común es el menor número que se puede dividir exacto entre los dos de abajo.'],
    ['Con enteros', 'Un número mixto se puede pasar a pedazos: $2\\,\\tfrac{1}{3} = \\tfrac{7}{3}$.']), [
    x('fr-junta', 'Una barra de chocolate tiene **9** cuadros iguales. Sara se come $\\tfrac{2}{9}$ y Tomás $\\tfrac{4}{9}$. Mueve la perilla hasta marcar **lo que queda**.', { d: 9, a: 2, b: 4, na: 'Sara', nb: 'Tomás' },
      'Se comieron $\\tfrac{2}{9} + \\tfrac{4}{9} = \\tfrac{6}{9}$. Queda $\\tfrac{9}{9} - \\tfrac{6}{9} = \\tfrac{3}{9}$ de la barra.',
      'La barra entera son 9 novenos. Primero junta lo que se comieron y quítalo del entero.'),
    x('fr-comun', 'Para sumar $\\tfrac{1}{4} + \\tfrac{1}{6}$ hay que cortar las dos barras en **pedazos del mismo tamaño**. Busca el número **más pequeño** de pedazos que sirve para las dos.', { a: [1, 4], b: [1, 6], max: 24 },
      'Con 12 pedazos coinciden: $\\tfrac{1}{4} = \\tfrac{3}{12}$ y $\\tfrac{1}{6} = \\tfrac{2}{12}$. 12 es el primer número que se divide exacto entre 4 y entre 6.',
      'El número de pedazos debe poderse dividir exacto entre 4 y también entre 6. Busca el primero que cumpla.'),
    x('fr-suma-arma', 'Arma la suma $\\tfrac{1}{4} + \\tfrac{2}{5}$: cambia cada fracción a **veinteavos** y escribe el total.', {
      a: [1, 4], b: [2, 5], d: 20, metas: ['5/20', '8/20', '13/20'], fichas: ['5/20', '8/20', '13/20', '3/9', '2/20', '1/20'],
      mira: ['¿Cuántos veinteavos hay en un cuarto?', '¿Cuántos veinteavos hay en dos quintos?', 'Junta los veinteavos de los dos primeros.'],
      trampas: { '2:3/9': 'Sumaste también los números de abajo: el tamaño del pedazo no se suma.', '1:2/20': 'Si cambias el 5 por 20, el 2 también se multiplica.', '0:1/20': 'Un cuarto es mucho más que un veinteavo: multiplica arriba y abajo.' }, ok: '5/20 + 8/20 = 13/20.' },
      '$\\tfrac{1}{4} = \\tfrac{5}{20}$ y $\\tfrac{2}{5} = \\tfrac{8}{20}$. Juntos, $\\tfrac{13}{20}$.',
      'Para cada fracción, mira por cuánto se multiplica su denominador para llegar a 20 y haz lo mismo arriba.'),
    x('resta-falta', 'Una greca de tinto estaba llena hasta $\\tfrac{5}{6}$ y ahora marca $\\tfrac{1}{4}$. ¿Qué fracción de la greca se **sirvió**?', { de: [5, 6], queda: [1, 4], max: 12 },
      'En doceavos: había $\\tfrac{10}{12}$ y quedan $\\tfrac{3}{12}$. Se sirvieron $\\tfrac{10}{12} - \\tfrac{3}{12} = \\tfrac{7}{12}$.',
      'Pasa las dos fracciones a pedazos del mismo tamaño y mira cuántos pedazos faltan ahora.'),
    x('fr-cinta', 'De una cinta de **3 metros** se usan $1\\,\\tfrac{1}{4}$ m para un moño y $\\tfrac{5}{8}$ m para una tarjeta. Arrastra el corte hasta donde llega **lo usado**.', { d: 8, hi: 3, u: [10, 5], t: ['10/8', '5/8'] },
      '$1\\,\\tfrac{1}{4} = \\tfrac{10}{8}$. Con $\\tfrac{5}{8}$ más son $\\tfrac{15}{8}$ de metro: $1\\,\\tfrac{7}{8}$ m.',
      'Convierte el número mixto en octavos antes de sumar. En la cinta cada marca es un octavo de metro.'),
    x('fr-suman-uno', 'Toca **todas** las sumas que dan exactamente $1$.', { casos: [{ t: '2/7 + 5/7', v: [7, 7] }, { t: '1/2 + 1/3', v: [5, 6] }, { t: '3/4 + 2/8', v: [8, 8] }, { t: '1/3 + 4/6', v: [6, 6] }, { t: '2/5 + 3/10', v: [7, 10] }, { t: '1/2 + 2/5', v: [9, 10] }] },
      '$\\tfrac27 + \\tfrac57 = \\tfrac77$; $\\tfrac34 + \\tfrac28 = \\tfrac68 + \\tfrac28 = \\tfrac88$; $\\tfrac13 + \\tfrac46 = \\tfrac26 + \\tfrac46 = \\tfrac66$. Las otras dan $\\tfrac56$, $\\tfrac{7}{10}$ y $\\tfrac{9}{10}$.',
      'Una suma vale 1 cuando, ya con pedazos iguales, arriba queda el mismo número que abajo.'),
    x('piezas-exactas', 'Escoge los **tres** pedazos que juntos llenan justo $\\tfrac{3}{4}$ de la barra.', { meta: [3, 4], den: 24, k: 3, piezas: [[1, 3], [1, 8], [1, 4], [1, 12], [1, 6]] },
      'En veinticuatroavos, $\\tfrac{3}{4} = \\tfrac{18}{24}$: $\\tfrac{8}{24} + \\tfrac{6}{24} + \\tfrac{4}{24} = \\tfrac{18}{24}$, o sea $\\tfrac13 + \\tfrac14 + \\tfrac16$.',
      'Pasa todo al mismo tamaño de pedazo (24 sirve para todas) y busca tres que sumen la marca.'),
    x('fr-tiro-suma', 'Llena el frasco hasta el resultado de la cuenta. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuántos **sextos** son $\\tfrac{1}{3} + \\tfrac{1}{6}$?', d: 6, a: 2, b: 1, c: '\\tfrac{2}{6} + \\tfrac{1}{6} = \\tfrac{3}{6}' },
      { q: '¿Cuántos **octavos** son $\\tfrac{3}{4} - \\tfrac{1}{8}$?', d: 8, a: 6, b: -1, c: '\\tfrac{6}{8} - \\tfrac{1}{8} = \\tfrac{5}{8}' },
      { q: '¿Cuántos **décimos** son $\\tfrac{1}{2} + \\tfrac{1}{10}$?', d: 10, a: 5, b: 1, c: '\\tfrac{5}{10} + \\tfrac{1}{10} = \\tfrac{6}{10}' }] },
      '$\\tfrac13 = \\tfrac26$ da $\\tfrac36$; $\\tfrac34 = \\tfrac68$ da $\\tfrac58$; y $\\tfrac12 = \\tfrac{5}{10}$ da $\\tfrac{6}{10}$.',
      'Primero cambia la fracción que no está en el tamaño de las rayas; después suma o resta los de arriba.'),
  ]);

  const l4 = leccion('ari-fracciones-4', 'Multiplicar y dividir fracciones', guion(
    ['Varias veces', '$5 \\cdot \\tfrac{2}{7}$ son cinco grupos de 2 séptimos: $\\tfrac{10}{7}$.'],
    ['La parte de una parte', '$\\tfrac{2}{3}$ de $\\tfrac{5}{7}$ se ve en un rectángulo: se multiplican los de arriba y los de abajo, $\\tfrac{10}{21}$.'],
    ['Cuántas veces cabe', 'Dividir $2 \\div \\tfrac{1}{5}$ es preguntar cuántos quintos caben en 2 enteros: 10.'],
    ['Voltear', 'Dividir entre una fracción es multiplicar por ella volteada: $\\tfrac{2}{3} \\div \\tfrac{4}{7} = \\tfrac{2}{3} \\cdot \\tfrac{7}{4}$.']), [
    x('fr-veces', 'Para un jugo se echan **4** vasos de $\\tfrac{2}{5}$ de litro cada uno. Mueve la perilla hasta llenar las jarras con **todo** el jugo, medido en quintos de litro.', { a: [2, 5], m: 4 },
      '$4 \\cdot \\tfrac{2}{5} = \\tfrac{8}{5}$ de litro: la primera jarra queda llena (5 quintos) y la segunda con 3 quintos.',
      'Cada vaso aporta la misma cantidad de quintos. Cuenta los quintos de los cuatro vasos.'),
    x('parte-de-parte', 'Una finca está partida en 20 lotes iguales. $\\tfrac{3}{5}$ de los lotes tienen árboles frutales y $\\tfrac{3}{4}$ **de los frutales** son naranjos. Marca los naranjos.', { cols: 5, filas: 4, de: [3, 5], parte: [3, 4] },
      '$\\tfrac{3}{4} \\cdot \\tfrac{3}{5} = \\tfrac{9}{20}$: 9 de las 20 casillas del lote.',
      'Primero ubica los frutales en el lote y, solo dentro de ellos, toma los tres cuartos.'),
    x('fr-producto', 'Multiplica $\\tfrac{5}{6} \\cdot \\tfrac{3}{10}$: arrastra el número de **arriba**, el de **abajo** y la fracción **simplificada**.', {
      a: [5, 6], b: [3, 10], metas: ['15', '60', '1/4'], fichas: ['15', '60', '1/4', '8', '16', '2/5'],
      mira: ['Arriba se multiplican los dos números de arriba.', 'Abajo se multiplican los dos números de abajo.', 'Divide arriba y abajo por el número más grande que sirva a ambos.'],
      trampas: { '0:8': 'Sumaste 5 y 3: al multiplicar fracciones se multiplica.', '1:16': 'Sumaste 6 y 10: se multiplican.' }, ok: '15/60 se divide entre 15 arriba y abajo: 1/4.' },
      '$\\tfrac{5 \\cdot 3}{6 \\cdot 10} = \\tfrac{15}{60}$ y, dividiendo entre 15, $\\tfrac{1}{4}$.',
      'No hace falta el mismo denominador: se multiplica arriba por arriba y abajo por abajo, y al final se simplifica.'),
    x('fr-cabe', 'Hay $\\tfrac{9}{4}$ de litro de avena y vasos de $\\tfrac{3}{8}$ de litro. ¿Cuántos vasos se llenan **exactos**?', { a: [9, 4], b: [3, 8], max: 10 },
      '$\\tfrac{9}{4} = \\tfrac{18}{8}$ y cada vaso gasta $\\tfrac{3}{8}$: caben $18 \\div 3 = 6$ vasos.',
      'Pasa lo que hay a octavos de litro y pregúntate cuántos grupos del tamaño del vaso salen.'),
    x('fr-voltea', 'Resuelve $\\tfrac{3}{4} \\div \\tfrac{2}{5}$: primero la fracción por la que se **multiplica** y después el resultado.', {
      a: [3, 4], b: [2, 5], metas: ['5/2', '15/8'], fichas: ['5/2', '15/8', '2/5', '4/3', '6/20'],
      mira: ['La división se vuelve multiplicación por la segunda fracción volteada.', 'Multiplica arriba por arriba y abajo por abajo con la fracción volteada.'],
      trampas: { '0:2/5': 'Dividir se cambia por multiplicar por la segunda volteada.', '0:4/3': 'Se voltea la segunda, la que divide, no la primera.', '1:6/20': 'Ese es el producto sin voltear la segunda.' }, ok: 'Volteada y multiplicada: 15/8, casi dos veces.' },
      '$\\tfrac{3}{4} \\cdot \\tfrac{5}{2} = \\tfrac{15}{8}$: en $\\tfrac34$ cabe $\\tfrac25$ casi 2 veces.',
      'Cambia el ÷ por · y escribe la segunda fracción al revés.'),
    x('fr-reparte', 'Quedó $\\tfrac{3}{4}$ de una pizza y se reparte en partes iguales entre **6** amigos. ¿Qué fracción de la pizza **entera** recibe cada uno?', { a: [3, 4], m: 6, maxN: 6, maxD: 24 },
      '$\\tfrac{3}{4} \\div 6 = \\tfrac{3}{24} = \\tfrac{1}{8}$: cada uno recibe un octavo de la pizza entera.',
      'Piensa en cortar la pizza entera en pedazos pequeños de modo que los 3 cuartos se puedan repartir entre 6.'),
    x('fr-crece', 'Toca **todas** las cuentas que dan **más de 12**.', { n: 12, casos: [{ t: '12 · 3/4', v: [9, 1] }, { t: '12 ÷ 3/4', v: [16, 1] }, { t: '12 · 5/3', v: [20, 1] }, { t: '12 ÷ 5/3', v: [36, 5] }, { t: '12 · 1/2', v: [6, 1] }, { t: '12 ÷ 1/6', v: [72, 1] }] },
      'Dan más de 12 las que dividen entre menos de 1 ($12 \\div \\tfrac34 = 16$, $12 \\div \\tfrac16 = 72$) o multiplican por más de 1 ($12 \\cdot \\tfrac53 = 20$).',
      'No hace falta calcular todo: mira si el segundo número es mayor o menor que 1 y si se multiplica o se divide.'),
    x('fr-tiro-cabe', 'Estira hasta **cuántas veces cabe** el bloque en la barra. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuántas veces cabe $\\tfrac{1}{4}$ en **2**?', b: [1, 4], t: [2, 1], c: '2 \\div \\tfrac{1}{4} = 8' },
      { q: '¿Cuántas veces cabe $\\tfrac{3}{4}$ en **3**?', b: [3, 4], t: [3, 1], c: '3 \\div \\tfrac{3}{4} = 4' },
      { q: '¿Cuántas veces cabe $\\tfrac{1}{6}$ en $\\tfrac{3}{2}$?', b: [1, 6], t: [3, 2], c: '\\tfrac{3}{2} \\div \\tfrac{1}{6} = 9' }] },
      '$2 \\div \\tfrac14 = 8$; $3 \\div \\tfrac34 = 4$; y $\\tfrac32 = \\tfrac96$, así que $\\tfrac16$ cabe 9 veces.',
      'Convierte la barra en pedazos del tamaño del bloque y cuenta cuántos bloques salen.'),
  ]);

  const l5 = leccion('ari-fracciones-5', 'Problemas con fracciones', guion(
    ['La parte de qué', 'Antes de calcular, se pregunta cuál es el todo: la fracción siempre es una parte de algo.'],
    ['Fracción de una cantidad', 'Para sacar $\\tfrac{4}{7}$ de 63 se divide entre 7 (9 por parte) y se toman 4 partes: 36.'],
    ['De lo que quedó', 'En un segundo paso el todo cambia: la nueva fracción se saca de lo que quedó.'],
    ['Del pedazo al total', 'Si $\\tfrac{2}{9}$ de algo son 14, un noveno son 7 y el total, 63.']), [
    x('fr-de-cantidad', 'El mercado de la semana cuesta **84** mil pesos y $\\tfrac{3}{7}$ se van en verduras. Marca en la barra **cuánto** cuestan las verduras (en miles).', { total: 84, f: [3, 7], paso: 2, u: ' mil' },
      'Un séptimo de 84 es $84 \\div 7 = 12$; tres séptimos son $3 \\cdot 12 = 36$ mil.',
      'Halla primero cuánto vale una sola de las partes iguales de la cantidad y luego toma las que pide el numerador.'),
    x('fr-reparto', 'En una finca de **60** hectáreas, $\\tfrac{1}{3}$ es de café y $\\tfrac{2}{5}$ de plátano; el resto es potrero. Pon las dos cercas: primero el café y luego el plátano.', { total: 60, f1: [1, 3], f2: [2, 5], paso: 2, na: 'café', nb: 'plátano', nc: 'potrero', u: 'ha' },
      'Café: $60 \\div 3 = 20$. Plátano: $\\tfrac25$ de 60 son 24, así que la segunda cerca va en $20 + 24 = 44$. El potrero son 16 hectáreas.',
      'Las dos fracciones se sacan de las 60 hectáreas. La segunda cerca se cuenta desde donde terminó la primera.'),
    x('corta-barra', 'Una barra de **60** cuadros. Se gastan $\\tfrac{2}{5}$ y después $\\tfrac{1}{4}$ **de lo que queda**. Pon el corte de arriba donde termina el primer gasto y el de abajo donde termina el segundo.', { n: 60, a: 24, b: 33, f1: [2, 5] },
      'Primer corte: $\\tfrac25$ de 60 son 24. Quedan 36, y $\\tfrac14$ de 36 es 9: el segundo corte va en $24 + 9 = 33$.',
      'El segundo gasto se saca de lo que queda después del primero, no de toda la barra.'),
    x('fr-resto', 'De **48** huevos, $\\tfrac{1}{4}$ se rompieron y de los **buenos** se vendieron $\\tfrac{2}{3}$. ¿Cuántos huevos quedan?', { total: 48, f1: [1, 4], f2: [2, 3], na: 'rotos', nb: 'vendidos', cosas: 'huevos' },
      'Se rompen $48 \\div 4 = 12$ y quedan 36 buenos. Se venden $\\tfrac23$ de 36, que son 24: quedan 12.',
      'Haz un movimiento a la vez. La segunda fracción se saca de los huevos que no se rompieron.'),
    x('total-escondido', 'En una colecta ya se juntaron 36 mil pesos, que son $\\tfrac{4}{7}$ de la meta. Reconstruye la meta (en miles).', { frac: [4, 7], vale: 36 },
      'Cada séptimo vale $36 \\div 4 = 9$ mil y la meta son 7 séptimos: $7 \\cdot 9 = 63$ mil.',
      'Si 4 partes valen 36, piensa cuánto vale una sola y cuántas partes tiene el entero.'),
    x('desde-el-final', 'Alguien gasta $\\tfrac{2}{5}$ de su plata en un arreglo y después $\\tfrac{1}{3}$ de lo que le quedaba. Al final tiene **24** mil. Camina hacia atrás.', {
      s: ['gasta 2/5', 'gasta 1/3'], queda: '24', metas: ['60', '36'], fichas: ['60', '36', '40', '72', '48', '90'],
      mira: ['Al final le quedaron dos tercios de lo que tenía después del primer gasto: ¿y esos eran tres quintos de cuánto?', '24 son dos tercios de lo que había después del primer gasto.'],
      trampas: { '0:90': 'Lo de después del primer gasto son tres quintos del principio, no dos quintos.', '1:72': '24 son dos tercios, no un tercio.', '1:48': 'No se multiplica 24 por 2: lo que quedó es dos tercios.' }, ok: '60 − 24 = 36 y 36 − 12 = 24.' },
      '24 son $\\tfrac23$ de lo que había: eran 36. Y 36 son $\\tfrac35$ del principio: $36 \\div 3 \\cdot 5 = 60$.',
      'Lo que queda después de gastar un tercio son dos tercios. Averigua cuánto era antes y repite con el primer gasto.'),
    x('fr-que-operacion', 'Une cada situación con la operación que la resuelve. Al comprobar se ve por qué.', {
      et: [['Poner 3/4 de las 20 sillas', 'de un salón'], ['Empacar 20 kg de arroz', 'en bolsas de 3/4 kg'], ['Juntar 3/4 L de jugo', 'con 1/5 L de agua'], ['De 3/4 de torta', 'sacan 1/5 de torta']],
      idea: ['parte de', 'cuántas caben', 'juntar', 'quitar'], metas: ['20 · 3/4', '20 ÷ 3/4', '3/4 + 1/5', '3/4 − 1/5'], fichas: ['20 · 3/4', '20 ÷ 3/4', '3/4 + 1/5', '3/4 − 1/5', '3/4 ÷ 20', '3/4 · 1/5'],
      mira: ['Se pide una parte de 20: ¿qué operación saca una parte?', 'Se pregunta cuántas veces cabe una bolsa en los 20 kg.', 'Dos líquidos se juntan en un solo recipiente.', 'Se retira una cantidad de torta de otra.'],
      trampas: { '0:20 ÷ 3/4': 'Dividir diría cuántos grupos de 3/4 caben en 20, no una parte de 20.', '1:20 · 3/4': 'Eso saca una parte de 20; aquí se cuenta cuántas bolsas salen.', '3:3/4 · 1/5': 'Eso sacaría una parte de una parte; aquí se quita una cantidad de la torta entera.' }, ok: 'La pregunta de cada situación escoge la operación.' },
      'Parte de una cantidad: multiplicar. Cuántas veces cabe: dividir. Juntar: sumar. Quitar: restar.',
      'Fíjate en lo que se pregunta: una parte de algo, cuántas veces cabe, juntar o quitar.'),
    x('fr-tiro-cantidad', 'Estira hasta la cantidad justa. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuánto son $\\tfrac{5}{8}$ de **40**?', tipo: 'parte', t: 40, f: [5, 8], r: 25, c: '40 \\div 8 \\cdot 5 = 25' },
      { q: 'De **36** mil se gasta $\\tfrac{1}{4}$. ¿Cuánto **queda**?', tipo: 'queda', t: 36, f: [1, 4], r: 27, c: '36 - 36 \\div 4 = 27' },
      { q: '$\\tfrac{3}{5}$ de una cantidad son **18**. ¿Cuál es la cantidad?', tipo: 'todo', t: 18, f: [3, 5], r: 30, c: '18 \\div 3 \\cdot 5 = 30' }] },
      '$40 \\div 8 = 5$ y $5 \\cdot 5 = 25$; $36 - 9 = 27$; y si 3 quintos son 18, un quinto es 6 y el total, 30.',
      'En cada tiro, descubre primero cuánto vale un solo pedazo y luego arma lo que se pide.'),
  ]);

  return mundo('ari-fracciones', [l1, l2, l3, l4, l5], [
    ['ari-fracciones-1', 'Las completas se cuentan en grupos del tamaño del denominador y lo que sobra queda suelto.', x('fr-mixto', 'Quedaron $\\tfrac{13}{5}$ de torta, en porciones de un quinto. Arma las tortas **completas** y las porciones **sueltas**.', { n: 13, d: 5, maxE: 3 },
      '$13 = 2 \\cdot 5 + 3$: 2 tortas completas y 3 quintos sueltos.', 'Forma grupos de 5 porciones y mira cuántas quedan sin grupo.')],
    ['ari-fracciones-1', 'La fracción de un grupo: reparte en grupos iguales y toma los que diga el numerador.', x('fr-grupo', 'En un estante hay **18 libros** y $\\tfrac{5}{6}$ son novelas. ¿Cuántas novelas hay?', { total: 18, d: 6, n: 5, cosas: 'novelas' },
      '$18 \\div 6 = 3$ por grupo y $5 \\cdot 3 = 15$ novelas.', 'Parte los libros en tantos grupos iguales como diga el número de abajo.')],
    ['ari-fracciones-2', 'Los bloques más grandes dan la forma más simple de una fracción.', x('fr-simplifica', 'La barra tiene **20** pedazos y **8** pintados. Agrúpalos en bloques del **mayor tamaño** posible.', { n: 8, d: 20 },
      '4 es el número más grande que divide a 8 y a 20: $\\tfrac{8}{20} = \\tfrac{2}{5}$.', 'El tamaño del bloque debe dividir exacto a los dos números.')],
    ['ari-fracciones-2', 'Comparar: mismo numerador, referencia a la mitad o simplificar.', x('fr-signos', 'Arrastra **<**, **>** o **=** a cada pareja.', {
      pares: [[[2, 3], [2, 9]], [[7, 12], [1, 2]], [[6, 8], [9, 12]]], metas: ['>', '>', '='], fichas: ['>', '>', '=', '<', '<'],
      mira: ['Las dos toman 2 pedazos: ¿cuáles son más grandes?', 'Compara con la mitad: ¿cuántos doceavos son la mitad?', 'Simplifica las dos.'], trampas: {}, ok: 'Tres parejas, tres caminos.' },
      '$\\tfrac23 > \\tfrac29$; $\\tfrac{7}{12} > \\tfrac{6}{12}$; y $\\tfrac68 = \\tfrac34 = \\tfrac{9}{12}$.', 'Usa el truco que sirva en cada pareja: pedazos más grandes, la mitad o simplificar.')],
    ['ari-fracciones-3', 'El denominador común más pequeño es el primer número que se divide entre los dos.', x('fr-comun', 'Busca el número **más pequeño** de pedazos que sirve para $\\tfrac{1}{6}$ y $\\tfrac{3}{8}$.', { a: [1, 6], b: [3, 8], max: 30 },
      '24 se divide entre 6 y entre 8: $\\tfrac16 = \\tfrac{4}{24}$ y $\\tfrac38 = \\tfrac{9}{24}$.', 'Busca el primer número que se divide exacto entre los dos de abajo.')],
    ['ari-fracciones-3', 'Los mixtos se pasan a pedazos del mismo tamaño antes de sumar.', x('fr-cinta', 'De **3 metros** de cable se usan $1\\,\\tfrac{1}{3}$ m y $\\tfrac{1}{2}$ m. Marca hasta dónde llega **lo usado**.', { d: 6, hi: 3, u: [8, 3], t: ['8/6', '3/6'] },
      '$1\\,\\tfrac13 = \\tfrac{8}{6}$ y $\\tfrac12 = \\tfrac{3}{6}$: juntos $\\tfrac{11}{6}$ de metro.', 'Cada marca es un sexto de metro. Pasa las dos medidas a sextos.')],
    ['ari-fracciones-4', 'Dividir es preguntar cuántas veces cabe.', x('fr-cabe', 'Hay $\\tfrac{3}{2}$ litros de leche y pocillos de $\\tfrac{3}{10}$ de litro. ¿Cuántos pocillos se llenan?', { a: [3, 2], b: [3, 10], max: 10, vaso: 'pocillo' },
      '$\\tfrac32 = \\tfrac{15}{10}$ y $15 \\div 3 = 5$ pocillos.', 'Pasa la leche a décimos de litro.')],
    ['ari-fracciones-4', 'Al multiplicar: arriba por arriba, abajo por abajo, y se simplifica.', x('fr-producto', 'Multiplica $\\tfrac{4}{9} \\cdot \\tfrac{3}{8}$.', {
      a: [4, 9], b: [3, 8], metas: ['12', '72', '1/6'], fichas: ['12', '72', '1/6', '7', '17', '32/27'],
      mira: ['Multiplica los de arriba.', 'Multiplica los de abajo.', 'Simplifica dividiendo por el número más grande posible.'], trampas: {}, ok: '12/72 = 1/6.' },
      '$\\tfrac{4 \\cdot 3}{9 \\cdot 8} = \\tfrac{12}{72} = \\tfrac16$.', 'No se necesita denominador común: multiplica directo y simplifica al final.')],
    ['ari-fracciones-5', 'Cada fracción del total se saca del total; las cercas se acumulan.', x('fr-reparto', 'De **90** mil pesos, $\\tfrac{2}{9}$ van al transporte y $\\tfrac{1}{3}$ a la comida; el resto se ahorra. Pon las dos cercas.', { total: 90, f1: [2, 9], f2: [1, 3], paso: 5, na: 'bus', nb: 'comida', nc: 'ahorro', u: 'mil' },
      'Transporte: 20; comida: 30, así que la segunda cerca va en 50; ahorro: 40 mil.', 'Las dos fracciones son de los 90; la segunda cerca va desde donde termina la primera.')],
    ['ari-fracciones-5', 'Del pedazo al total: halla una parte y multiplícala por todas.', x('total-escondido', 'En un viaje ya se recorrieron 35 km, que son $\\tfrac{5}{9}$ del camino. Reconstruye el camino completo.', { frac: [5, 9], vale: 35 },
      '$35 \\div 5 = 7$ km por noveno y $9 \\cdot 7 = 63$ km.', 'Halla cuánto vale un noveno y cuenta todos.')],
  ]);
})());

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): una idea, un paso, números pequeños.
ARI.calienta('ari-fracciones-1', [
  ARI.x('fr-torta', 'Una torta se partió en porciones iguales para **4** personas. En la bandeja queda **1** porción. Arma la torta y pinta la fracción que **ya se comió**.', { d: 4, quedan: 1 },
    'La torta va en 4 partes iguales y se comieron $4 - 1 = 3$: eso es $\\tfrac{3}{4}$ de la torta.', 'Abajo va en cuántas partes se partió la torta. Arriba, cuántas ya no están.'),
  ARI.x('fr-grupo', 'Hay **12 canicas** y $\\tfrac{2}{3}$ son azules. ¿Cuántas canicas son **azules**?', { total: 12, d: 3, n: 2, cosas: 'canicas' },
    'En 3 grupos iguales quedan $12 \\div 3 = 4$ canicas por grupo. Dos grupos son $2 \\cdot 4 = 8$ canicas.', 'Reparte las canicas en tres grupos iguales y quédate con dos de esos grupos.')]);
ARI.calienta('ari-fracciones-2', [
  ARI.x('fraccion-gemela', 'Arma una fracción que mida **lo mismo** que $\\tfrac{1}{2}$, pero con **más** de 2 partes.', { a: [1, 2], max: 12 },
    'Sirve cualquiera con la mitad pintada: $\\tfrac{2}{4}$, $\\tfrac{3}{6}$, $\\tfrac{4}{8}$, $\\tfrac{5}{10}$ o $\\tfrac{6}{12}$.', 'Corta la barra en más pedazos iguales y pinta justo la mitad de ellos.'),
  ARI.x('fr-simplifica', 'La barra tiene **8** pedazos y **6** están pintados. Agrúpalos en bloques del **mayor tamaño** posible: cada bloque queda todo pintado o todo sin pintar.', { n: 6, d: 8 },
    'Con bloques de 2 pedazos se ven 4 bloques y 3 están pintados: $\\tfrac{6}{8} = \\tfrac{3}{4}$.', 'Busca un tamaño de bloque que reparta exacto los pintados y también todos los pedazos.')]);
ARI.calienta('ari-fracciones-3', [
  ARI.x('fr-junta', 'Una barra de maní tiene **6** cuadros iguales. Alma se come $\\tfrac{1}{6}$ y Leo $\\tfrac{3}{6}$. Mueve la perilla hasta marcar **lo que queda**.', { d: 6, a: 1, b: 3, na: 'Alma', nb: 'Leo' },
    'Se comieron $\\tfrac{1}{6} + \\tfrac{3}{6} = \\tfrac{4}{6}$. De $\\tfrac{6}{6}$ quedan $\\tfrac{2}{6}$ de la barra.', 'Todos los cuadros son del mismo tamaño: cuenta los que se comieron y mira cuántos faltan para la barra entera.'),
  ARI.x('fr-comun', 'Para sumar $\\tfrac{1}{2} + \\tfrac{1}{3}$ hacen falta **pedazos del mismo tamaño**. Busca el número **más pequeño** de pedazos que sirve para las dos barras.', { a: [1, 2], b: [1, 3], max: 12 },
    '6 es el primer número que se divide exacto entre 2 y entre 3: $\\tfrac{1}{2} = \\tfrac{3}{6}$ y $\\tfrac{1}{3} = \\tfrac{2}{6}$.', 'Los cortes punteados deben caer justo sobre la raya de la mitad y sobre las rayas de los tercios.')]);
ARI.calienta('ari-fracciones-4', [
  ARI.x('fr-veces', 'Echa en las jarras **3** vasos de $\\tfrac{1}{4}$ de litro. ¿Cuántos **cuartos** de litro hay?', { a: [1, 4], m: 3 },
    'Cada vaso aporta un cuarto: $3 \\cdot \\tfrac{1}{4} = \\tfrac{3}{4}$ de litro.', 'Cuenta un cuarto por cada vaso. El tamaño del pedazo no cambia.'),
  ARI.x('fr-cabe', 'Hay **2** litros de jugo. ¿Cuántos vasos de $\\tfrac{1}{3}$ de litro se llenan?', { a: [2, 1], b: [1, 3], max: 10 },
    'En cada litro caben 3 vasos, y en 2 litros, $2 \\div \\tfrac{1}{3} = 2 \\cdot 3 = 6$ vasos.', 'Mira primero cuántos vasos salen de un solo litro.')]);
ARI.calienta('ari-fracciones-5', [
  ARI.x('fr-de-cantidad', 'Un libro cuesta **20 mil** pesos y ya se pagaron $\\tfrac{3}{4}$. Marca **cuánto** se pagó.', { total: 20, f: [3, 4], paso: 1, u: ' mil' },
    'Una parte de cuatro vale $20 \\div 4 = 5$ mil, y tres partes son $3 \\cdot 5 = 15$ mil.', 'Parte los 20 mil en cuatro pedazos iguales y junta tres.'),
  ARI.x('total-escondido', 'En una caminata ya van **8 km**, que son $\\tfrac{2}{3}$ del recorrido. Reconstruye el **recorrido completo**.', { frac: [2, 3], vale: 8 },
    'Dos tercios son 8 km, así que un tercio son $8 \\div 2 = 4$ km. Los tres tercios son $3 \\cdot 4 = 12$ km.', 'Los 8 km cubren dos partes iguales. Halla cuánto mide una y cuenta las tres.')]);
