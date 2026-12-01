// Preuniversitario · mundo «Las Cuatro Cuentas» (spec 2026-12-01-vacios-preuda): el primero de Razonamiento lógico, para quien casi
// no sabe nada. Columnas, tablas, división y decimales: siete juegos dibujados y de arrastrar (js/games/preuda-cuentas-escena.js) por
// lección, el último en movimiento, y la zona de examen; después la evaluación del mundo.
PU_JUEGOS.push(({ setLesson, setExam, sol, err, opc, diez }) => {
  const P = (game, q, params, explain, hint) => play(game, q, params, explain, { hint });

  // ------------------------------------------------------------------------------------------- pu-ct-1 · sumar y restar por columnas
  setLesson('pu-ct-1', [
    P('ct-arma-billetes', 'En la caja queda **un solo billete de 100** y no hay más de **9** monedas de 1. Arma **253** pesos.', { meta: 253, maxC: 1, maxD: 20 },
      'Con un solo billete de 100 faltan 153: quince billetes de 10 son 150 y tres monedas completan. Quince decenas valen lo mismo que una centena y cinco decenas.',
      'Pon primero el billete de 100 y mira cuánto falta. Lo que no cabe en billetes grandes va en billetes de 10.'),
    P('ct-valor-puesto', 'En el número **5 308**, ¿cuánto vale cada cifra por el puesto que ocupa?', {
      n: '5 308', digs: ['5', '3', '0', '8'], et: ['el 5', 'el 3', 'el 0', 'el 8'], metas: ['5000', '300', '0', '8'], fichas: ['5000', '300', '0', '8', '500', '3000', '30', '80'],
      mira: ['El 5 es la primera de cuatro cifras: está en el puesto de los miles.', 'El 3 está en las centenas: cada unidad de ese puesto vale cien.', 'En las decenas no hay nada: ¿cuánto vale ese hueco?', 'El 8 es la última cifra: son unidades sueltas.'],
      ok: 'Cada cifra vale según su puesto: 5000 + 300 + 0 + 8.' },
      'La misma cifra vale distinto según el puesto: de derecha a izquierda van unidades, decenas, centenas y miles. El 0 guarda el puesto vacío.',
      'Cuenta los puestos de derecha a izquierda: unidades, decenas, centenas y miles. Cada paso multiplica por diez.'),
    P('ct-funde-diez', 'Al sumar **86 + 59** quedaron 15 sueltas y 13 decenas. Cambia grupos de diez hasta que ninguna columna pase de 9.', { c: 0, d: 13, u: 15 },
      'Diez sueltas son una decena: quedan 5 sueltas y 14 decenas. Diez de esas decenas son una centena: quedan 4. El número es 145.',
      'Empieza por las sueltas: cada diez de ellas pasan como una sola pieza a la columna de la izquierda.'),
    P('ct-cifra-escondida', 'A esta suma se le borraron **tres** cifras. Pon cada una en su sitio.', {
      filas: [['4', '?', '6'], ['2', '7', '?'], ['?', '1', '3']], sg: '+', metas: ['3', '7', '7'], fichas: ['3', '7', '7', '2', '4', '8'],
      mira: ['Mira las decenas: lo que llega de las sueltas también se suma.', 'Mira las sueltas: ¿qué cifra sumada con 6 termina en 3?', 'En las centenas se suman 4, 2 y lo que llegue de las decenas.'],
      trampas: { '0:4': 'Con 4 se olvida la decena que llega de las sueltas.' }, ok: '436 + 277 = 713, llevando una dos veces.' },
      'Sueltas: 6 + 7 = 13, se escribe 3 y se lleva 1. Decenas: 3 + 7 + 1 = 11, se escribe 1 y se lleva 1. Centenas: 4 + 2 + 1 = 7.',
      'Empieza por las sueltas, a la derecha: busca qué cifra hace que la columna termine así y anota si se lleva una.'),
    P('ct-rompe-diez', 'Hay que quitar **158** a **302**. Rompe solo las piezas necesarias para que en cada columna alcance.', { c: 3, d: 0, u: 2, q: [1, 5, 8] },
      'Las sueltas piden una decena, pero no hay: primero se rompe una centena en 10 decenas y luego una decena en 10 sueltas. Quedan 2, 9 y 12; al quitar queda 144.',
      'Mira de derecha a izquierda. Si una columna no alcanza y la vecina está vacía, hay que ir una columna más allá.'),
    P('ct-resta-comprobada', 'Toca las restas que **están bien**. Compruébalas sumando.', {
      casos: [
        { t: '523 − 187 = 336', si: true },
        { t: '700 − 245 = 565', si: false, no: '565 + 245 da 810, no 700: se olvidó descontar lo que se prestó.' },
        { t: '412 − 238 = 174', si: true },
        { t: '654 − 276 = 422', si: false, no: '422 + 276 da 698, no 654: se restó la cifra menor de la mayor.' },
        { t: '805 − 429 = 376', si: true },
      ], falta: 'Falta una resta correcta: suma el resultado con lo que se quitó.', ok: 'En las correctas, resultado más lo quitado devuelve el número del principio.' },
      'Una resta se comprueba sumando: 336 + 187 = 523, 174 + 238 = 412 y 376 + 429 = 805.',
      'No hace falta restar otra vez: suma el resultado con el número que se quitó y compara con el primero.'),
    P('ct-tira-recta', 'Salta en la recta hasta cada resultado. Puedes fallar **una** vez.', {
      tiros: [
        { q: 'Primer salto', s: '350 + 280', c: '350 + 280', r: 630, e: { 530: 'Cayó en 530: faltó la centena que llega al sumar las decenas.' } },
        { q: 'Segundo salto', s: '900 − 460', c: '900 - 460', r: 440, e: { 540: 'Cayó en 540: una de las centenas ya se había roto.' } },
        { q: 'Tercer salto', s: '475 + 125', c: '475 + 125', r: 600 },
      ] },
      '350 + 280 = 630, 900 − 460 = 440 y 475 + 125 = 600: cuando una columna pasa de 9, llega una pieza a la de la izquierda.',
      'Opera primero las centenas y después las decenas: así sabes entre qué dos marcas grandes cae.'),
    sol('Una papelería tenía 640 cuadernos. El lunes vendió 275 y el martes le llegaron 180. ¿Cuántos tiene ahora?',
      ['Después de vender quedan 640 − 275 = [[365]]', 'Llegan 180 y hay 365 + 180 = [[545]]', 'La resta se comprueba sumando: 365 + 275 = [[640]]'],
      ['435', '455', '375'],
      '640 − 275 = 365 y 365 + 180 = 545. La resta está bien porque 365 + 275 = 640.',
      'Primero se resta lo que salió y después se suma lo que entró. La comprobación de una resta es una suma.'),
    err('En una rifa había 503 boletas y ya se vendieron 267. ¿Cuántas quedan por vender?',
      ['Sueltas: 3 no alcanza para 7 y no hay decenas: se rompe una centena en 10 decenas', 'Se rompe una de esas decenas: quedan 13 sueltas y 9 decenas', 'Sueltas: 13 − 7 = 6', 'Decenas: 9 − 6 = 3 y centenas: 5 − 2 = 3'], 3,
      ['Decenas: 9 − 6 = 3 y centenas: 4 − 2 = 2', 'Decenas: 10 − 6 = 4 y centenas: 4 − 2 = 2', 'Decenas: 6 − 0 = 6 y centenas: 5 − 2 = 3'],
      'La centena que se rompió ya no está: quedan 4. El resultado es 236, y 236 + 267 = 503.',
      'Lleva la cuenta de las piezas que van quedando después de cada rompimiento, columna por columna.'),
    opc('Un camión lleva 1 250 kg. Descarga 385 kg en un barrio y 470 kg en otro, y después carga 90 kg. ¿Cuántos kilos lleva al final?',
      ['485 kg', '305 kg', '2 195 kg', '395 kg'], 0,
      '1 250 − 385 = 865; 865 − 470 = 395; y 395 + 90 = 485 kg.',
      'Haz un movimiento cada vez y fíjate en cada uno si el peso sale del camión o entra en él.'),
  ]);

  // ---------------------------------------------------------------------------------------------- pu-ct-2 · tablas y multiplicación
  setLesson('pu-ct-2', [
    P('ct-estira-rectangulo', 'Estira un rectángulo de **36 casillas** que tenga al menos 2 filas, sea **más ancho que alto** y quepa en la cuadrícula de 10 × 10.', { n: 36 },
      'Con 36 casillas y hasta 10 de ancho solo sirven 4 filas de 9: 4 × 9 = 36. El de 6 por 6 es igual de ancho que de alto.',
      'Piensa qué parejas de números multiplicados dan 36 y descarta las que no cumplen lo demás.'),
    P('ct-todos-rectangulos', 'Toca **todos** los rectángulos que tienen **24** casillas. El primer número son las filas.', {
      n: 24, casos: [[3, 8], [4, 6], [5, 5], [2, 12], [4, 8], [1, 24], [8, 3], [6, 3]], ok: 'Tienen 24 casillas: 3 × 8, 4 × 6, 2 × 12, 1 × 24 y 8 × 3.' },
      '3 × 8, 4 × 6, 2 × 12, 1 × 24 y 8 × 3 dan 24. Girar un rectángulo no cambia cuántas casillas tiene.',
      'En cada tarjeta multiplica las filas por las columnas, o suma una fila tantas veces como filas haya.'),
    P('ct-tabla-huecos', 'A este pedazo de la tabla le faltan **cuatro** productos. Complétalos.', {
      filas: [6, 7, 8], cols: [6, 7, 9], huecos: [[0, 2], [1, 2], [2, 0], [1, 1]], fichas: ['42', '63', '48', '49', '54', '56', '36', '64'],
      mira: ['Es la fila del 6 con la columna del 9: diez seises menos un seis.', 'Fila del 7 y columna del 9: diez sietes menos un siete.', 'Fila del 8 y columna del 6: el doble de 4 × 6.', 'Es siete veces siete: súmale un 7 a seis veces siete.'],
      trampas: { '1:56': '56 es 7 × 8; aquí la columna es la del 9.', '2:56': '56 es 8 × 7; aquí la columna es la del 6.' }, ok: 'Cada casilla es su fila por su columna.' },
      'Cada casilla es su fila por su columna: 6 × 9 = 54, 7 × 9 = 63, 8 × 6 = 48 y 7 × 7 = 49.',
      'Mira el número de la izquierda y el de arriba. Si no recuerdas un producto, súmalo desde un vecino que ya esté escrito.'),
    P('ct-dobla-tabla', 'La tabla del 8 sale **doblando**: halla dos veces 7, luego el doble y luego el doble del doble.', {
      b: 7, g: [2, 4, 8], et: ['2 veces', '4 veces', '8 veces'], ops: ['→', '→'], metas: ['14', '28', '56'], fichas: ['14', '28', '56', '16', '21', '54'],
      mira: ['Dos veces siete es siete y otro siete.', 'Cuatro veces es el doble de lo anterior.', 'Ocho veces es el doble de cuatro veces.'], ok: 'Doblando salen 14, 28 y 56.' },
      'El doble de 7 es 14, el de 14 es 28 y el de 28 es 56: ocho veces siete.',
      'Cada montón tiene el doble de columnas que el anterior: suma cada resultado consigo mismo.'),
    P('ct-bloques-producto', 'El rectángulo de **13 × 14** está cortado en cuatro bloques. Llena cada bloque y el total.', {
      a: 13, b: 14, fichas: ['100', '40', '30', '12', '182', '7', '140', '170'],
      mira: ['El bloque grande mide 10 por 10.', 'Arriba a la derecha son 10 filas de 4.', 'Abajo a la izquierda son 3 filas de 10.', 'El bloque pequeño tiene 3 filas de 4.', 'El total junta los cuatro bloques.'],
      trampas: { '3:7': 'En el bloque pequeño las casillas se multiplican: no se suman los lados.' }, ok: '100 + 40 + 30 + 12 = 182.' },
      '13 × 14 = 100 + 40 + 30 + 12 = 182. Partir en decenas y sueltas convierte una cuenta grande en cuatro pequeñas.',
      'Cada bloque sale del número de su lado izquierdo por el de su borde de arriba. Al final se juntan los cuatro.'),
    P('ct-producto-dos-cifras', 'Multiplica **23 × 45** por partes: primero por 5, después por 40, y suma.', {
      a: 23, b: 45, fichas: ['115', '920', '1035', '92', '207', '1135'],
      mira: ['La primera fila es 23 por las 5 sueltas de 45.', 'La segunda fila es por 40, no por 4: termina en cero.', 'La última casilla suma las dos filas.'],
      trampas: { '1:92': '92 es 23 × 4, pero el 4 de 45 vale cuarenta.' }, ok: '115 + 920 = 1035.' },
      '23 × 5 = 115 y 23 × 40 = 920; juntas dan 1035.',
      'El 4 de 45 está en las decenas: la segunda fila es diez veces más grande que 23 × 4.'),
    P('ct-lanza-tablas', 'Lanza justo las casillas de cada rectángulo. Puedes fallar **una** vez.', {
      tiros: [
        { q: 'Primer tiro: $6 \\cdot 8$', a: 6, b: 8, c: '6 \\cdot 8', r: 48 },
        { q: 'Segundo tiro: $7 \\cdot 9$', a: 7, b: 9, c: '7 \\cdot 9', r: 63 },
        { q: 'Tercer tiro: $12 \\cdot 5$', a: 12, b: 5, c: '12 \\cdot 5', r: 60 },
      ] },
      '6 × 8 = 48, 7 × 9 = 63 y 12 × 5 = 60: filas por columnas.',
      'Apóyate en una tabla que ya sepas: diez veces menos una fila, o el doble de la mitad.'),
    sol('En un teatro hay 14 filas con 26 sillas cada una. Ya se llenaron 8 filas completas. ¿Cuántas sillas quedan libres?',
      ['Quedan libres 14 − 8 = [[6]] filas', 'Por partes: 6 × 20 = [[120]] sillas y 6 × 6 = [[36]]', 'En total quedan [[156]] sillas libres'],
      ['364', '96', '32'],
      'Quedan 6 filas de 26 sillas: 120 + 36 = 156.',
      'Cuenta primero las filas que no se llenaron y multiplícalas partiendo las sillas de cada fila en decenas y sueltas.'),
    err('Para surtir 34 cajas con 27 lápices cada una, ¿cuántos lápices se necesitan en total?',
      ['34 × 27 es 34 × 7 más 34 × 20', '34 × 7 = 238', '34 × 20 = 68', 'En total: 238 + 68 = 306'], 2,
      ['34 × 20 = 680', '34 × 20 = 54', '34 × 20 = 6 800'],
      '34 × 20 es 34 × 2 y luego diez veces: 680. El total es 238 + 680 = 918 lápices.',
      'El 2 de 27 está en las decenas. Revisa si el segundo producto tiene el tamaño que le toca.'),
    opc('Un bus escolar hace 4 viajes al día y en cada viaje lleva 38 estudiantes. ¿Cuántos puestos ocupa en total en 5 días?',
      ['190 puestos', '760 puestos', '152 puestos', '47 puestos'], 1,
      'En un día son 4 × 38 = 152 puestos, y en cinco días 5 × 152 = 760.',
      'Halla primero lo de un solo día y después repítelo tantas veces como días haya.'),
  ]);

  // ------------------------------------------------------------------------------------------------------ pu-ct-3 · dividir
  setLesson('pu-ct-3', [
    P('ct-reparte-platos', 'Reparte **29** galletas en **4** platos: lo máximo posible y la misma cantidad en cada uno.', { n: 29, k: 4, max: 9 },
      'Con 7 por plato se usan 28 y sobra 1. Para poner 8 en cada uno harían falta 32.',
      'Sube de una en una y mira el montón: para otra vuelta hacen falta tantas galletas como platos hay.'),
    P('ct-arma-grupos', 'Con **38** jugadores se arman equipos de **6**. ¿Cuántos equipos completos salen?', { n: 38, d: 6, max: 8 },
      'Seis equipos usan 36 jugadores y sobran 2, que no alcanzan para otro equipo.',
      'Cada equipo gasta seis puntos. Arma equipos hasta que lo que sobra ya no alcance para uno más.'),
    P('ct-division-larga', 'Divide **936 ÷ 4** columna por columna: arriba el cociente y al lado lo que se va juntando.', {
      n: 936, d: 4, fichas: ['2', '13', '3', '16', '4', '0', '1', '12', '9'],
      mira: ['Empieza por el 9: ¿cuántas veces cabe el 4?', 'Lo que sobró de las centenas se junta con el 3.', '¿Cuántas veces cabe el 4 en el número que se armó?', 'Lo que sobró ahora se junta con el 6.', '¿Cuántas veces cabe el 4 en ese último número?', 'Después del último paso, mira si queda algo sin repartir.'],
      ok: '936 ÷ 4 = 234 y no sobra nada.' },
      '9 entre 4 da 2 y sobra 1; con el 3 se arma 13, que da 3 y sobra 1; con el 6 se arma 16, que da 4 y no sobra. El cociente es 234.',
      'Reparte primero las centenas. Lo que sobre se vuelve diez veces más al juntarlo con la cifra que sigue.'),
    P('ct-devuelve-dividendo', 'Al dividir un número entre **7**, el cociente fue **12** y sobraron **5**. ¿Cuál era el número?', {
      s: 'cociente 12, residuo 5', s2: 'se repartió entre 7', et: ['7 × 12', 'residuo', 'número'], ops: ['+', '='], metas: ['84', '5', '89'], fichas: ['84', '5', '89', '79', '19', '63', '77'],
      mira: ['Primero lo que sí se repartió: el divisor por el cociente.', 'Lo que sobró se escribe tal cual.', 'Junta lo repartido con lo que sobró.'], ok: '84 + 5 = 89.' },
      'Se repartieron 7 × 12 = 84 y sobraron 5: el número era 89. Esa es la prueba de toda división.',
      'Piensa en volver a juntarlo todo: tantos grupos como dice el cociente, y además lo que sobró.'),
    P('ct-division-comprobada', 'Toca las divisiones **bien hechas**.', {
      casos: [
        { t: '47 ÷ 5: cociente 9 y sobran 2', si: true },
        { t: '47 ÷ 5: cociente 8 y sobran 7', si: false, no: 'Sobran 7 y se reparte entre 5: todavía cabe otro.' },
        { t: '62 ÷ 8: cociente 7 y sobran 6', si: true },
        { t: '50 ÷ 6: cociente 8 y sobran 4', si: false, no: '6 × 8 + 4 da 52, no 50.' },
        { t: '36 ÷ 9: cociente 4 y sobran 0', si: true },
      ], falta: 'Falta una buena: multiplica, suma lo que sobra y mira su tamaño.', ok: 'Divisor por cociente más residuo da el número, y el residuo es menor que el divisor.' },
      'Una división está bien si divisor × cociente + residuo da el número y además el residuo es menor que el divisor.',
      'Revisa dos cosas en cada una: que al juntar los grupos y lo que sobra salga el número, y que lo que sobra no alcance para otro grupo.'),
    P('ct-que-hago-residuo', 'La misma clase de cuenta pide cosas distintas. Pon la respuesta de cada historia.', {
      et: ['Carros de 4 para 50 niños', 'Cubetas llenas: 50 huevos de a 6', 'Sobran: 50 fichas en grupos de 8', 'Mil por persona: 50 mil entre 4'],
      metas: ['13', '8', '2', '12'], fichas: ['13', '8', '2', '12', '14', '9', '6'],
      mira: ['Todos deben ir: mira si los que sobran necesitan otro carro.', 'Solo cuentan las cubetas que quedan completas.', 'Aquí se pregunta lo que sobra, no cuántos grupos salen.', 'Billetes enteros para cada uno, sin pasarse.'],
      trampas: { '0:12': 'En 12 carros caben 48: dos niños quedan sin puesto.', '1:9': 'Nueve cubetas llenas necesitarían 54 huevos.' }, ok: 'La historia decide qué hacer con lo que sobra.' },
      '50 entre 4 da 12 y sobran 2: se necesitan 13 carros, pero cada persona recibe 12 billetes. 50 entre 6 deja 8 cubetas llenas. En grupos de 8 sobran 2.',
      'Haz cada división con su residuo y después lee la historia: decide si se agrega un grupo, si se ignora lo que sobra o si eso es lo que piden.'),
    P('ct-lanza-cociente', 'Lanza el número de grupos completos de cada división. Puedes fallar **una** vez.', {
      tiros: [
        { q: 'Grupos de 6 que salen de 84', n: 84, d: 6, c: '84 \\div 6', r: 14 },
        { q: 'Grupos de 8 que salen de 96', n: 96, d: 8, c: '96 \\div 8', r: 12 },
        { q: 'Grupos de 5 que salen de 75', n: 75, d: 5, c: '75 \\div 5', r: 15 },
      ] },
      '84 ÷ 6 = 14, 96 ÷ 8 = 12 y 75 ÷ 5 = 15.',
      'Empieza por diez grupos, mira cuánto falta para llegar al número y completa con los grupos que todavía quepan.'),
    sol('En una panadería hay 157 panes para empacar en bolsas de 6. ¿Cuántas bolsas completas salen y cuántos panes sobran?',
      ['Con veinte bolsas se usan 20 × 6 = [[120]] panes', 'Quedan 157 − 120 = [[37]] y con ellos salen [[6]] bolsas más', 'En total salen [[26]] bolsas y sobra [[1]]'],
      ['7', '25', '31'],
      '157 entre 6 da 26 y sobra 1, porque 26 × 6 + 1 = 157.',
      'Reparte primero un paquete grande de bolsas, resta lo usado y sigue con lo que queda.'),
    err('Para llevar a 83 personas se alquilan mesas de 8 puestos. ¿Cuántas mesas hacen falta para que todas se sienten?',
      ['Diez mesas dan 8 × 10 = 80 puestos', 'Quedan sin puesto 83 − 80 = 3 personas', 'Se alquilan 10 mesas, porque las 3 que sobran no completan una mesa'], 2,
      ['Esas 3 personas necesitan otra mesa: se alquilan 11', 'Se alquilan 3 mesas, una por cada persona que sobra', 'Se alquilan 8 mesas, una por cada puesto'],
      '83 entre 8 da 10 y sobran 3. Como todos deben sentarse, se necesita una mesa más: 11.',
      'Pregúntate qué pasa en la historia con las personas que no alcanzan a completar una mesa.'),
    opc('Una cuerda de 215 cm se corta en pedazos de 12 cm. ¿Cuántos pedazos completos salen y cuánta cuerda sobra?',
      ['18 pedazos y sobra 1 cm', '16 pedazos y sobran 23 cm', '17 pedazos y sobran 11 cm', '17 pedazos y no sobra nada'], 2,
      '17 × 12 = 204 y 215 − 204 = 11. No cabe otro pedazo porque 11 es menor que 12.',
      'Multiplica los pedazos por su largo: no pueden pasar de la cuerda, y lo que sobre debe ser menor que un pedazo.'),
  ]);

  // ------------------------------------------------------------------------------------------------------- pu-ct-4 · decimales
  setLesson('pu-ct-4', [
    P('ct-compara-decimales', 'Toca las afirmaciones **verdaderas**.', {
      casos: [
        { t: '0.5 es mayor que 0.45', si: true },
        { t: '0.30 vale lo mismo que 0.3', si: true },
        { t: '2.05 es mayor que 2.5', si: false, no: '2.05 no tiene décimas y 2.5 tiene cinco: es menor.' },
        { t: '1.30 vale lo mismo que 1.3', si: true },
        { t: '0.7 es menor que 0.19', si: false, no: '0.7 son 70 centésimas y 0.19 son solo 19.' },
        { t: '0.09 es mayor que 0.1', si: false, no: '0.09 son 9 centésimas y 0.1 son 10: es menor.' },
      ], falta: 'Falta una verdadera: iguala la cantidad de cifras después del punto.', ok: 'Se comparan décimas con décimas y centésimas con centésimas.' },
      '0.5 = 0.50, que es más que 0.45; 0.30 y 0.3 son lo mismo, igual que 1.30 y 1.3.',
      'Escribe los dos números con la misma cantidad de cifras después del punto, agregando ceros al final.'),
    P('ct-alinea-puntos', 'Para sumar **12.4 + 3.75**, desliza el número de abajo hasta que las columnas queden bien.', { a: '12.4', b: '3.75', suma: '16.15' },
      'Con punto debajo de punto quedan décimas con décimas: 12.40 + 3.75 = 16.15.',
      'Cada columna debe juntar cifras del mismo tamaño: unidades con unidades y décimas con décimas.'),
    P('ct-devuelta-monedas', 'Pagas con **20 mil** una compra de **13.65 mil**. Arma la devuelta con la **menor** cantidad de piezas.', { paga: 20, vale: 13.65, max: [3, 4, 9, 3] },
      '20 − 13.65 = 6.35 mil: un billete de 5, uno de 1, tres monedas de 0.1 y una de 0.05.',
      'Halla primero cuánto va de lo que cuesta a lo que pagaste, y empieza por la pieza más grande que quepa.'),
    P('ct-area-decimales', 'Un mantel mide **1.5 m** por **2.4 m**. Llena el área de cada bloque y el total.', {
      a: 1.5, b: 2.4, fichas: ['2', '0.4', '1', '0.2', '3.6', '20', '1.5', '3.9'],
      mira: ['El bloque grande mide 1 por 2.', 'Arriba a la derecha mide 1 por 0.4.', 'Abajo a la izquierda mide 0.5 por 2: la mitad de 2.', 'El pequeño mide 0.5 por 0.4: la mitad de 0.4.', 'El total junta los cuatro bloques.'],
      trampas: { '3:20': 'La mitad de 0.4 es más pequeña que 0.4: no puede dar 20.' }, ok: '2 + 0.4 + 1 + 0.2 = 3.6 metros cuadrados.' },
      '1 × 2 = 2, 1 × 0.4 = 0.4, 0.5 × 2 = 1 y 0.5 × 0.4 = 0.2: en total 3.6 metros cuadrados.',
      'Cada bloque es su lado izquierdo por su borde de arriba. Multiplicar por 0.5 es sacar la mitad.'),
    P('ct-reparte-decimales', 'Reparte **27 mil** entre **6** personas, cambiando en décimas lo que sobre.', {
      n: 6, et: ['enteros', 'sobran', 'décimas', 'cada una', 'total'], ops: ['→', '→', '→', '→'], metas: ['4', '3', '30', '5', '4.5'], fichas: ['4', '3', '30', '5', '4.5', '4.3', '0.3', '27'],
      mira: ['Cuántos miles enteros recibe cada una de las seis.', 'Resta de 27 lo que ya se entregó.', 'Cada mil que sobra se cambia por diez décimas.', 'Reparte las décimas entre las seis personas.', 'Junta los enteros y las décimas de cada persona.'], ok: 'Cada persona recibe 4.5 mil.' },
      '6 × 4 = 24 y sobran 3 mil, que son 30 décimas: 5 para cada una. En total 4.5 mil.',
      'Primero entrega miles enteros. Lo que no alcance se cambia por piezas diez veces más pequeñas y se reparte otra vez.'),
    P('ct-punto-estima', 'Las cifras ya están: pon cada resultado con el punto en su lugar **estimando** su tamaño.', {
      et: ['6.2 × 3.1: cifras 1922', '0.48 × 52: cifras 2496', '98.4 ÷ 4: cifras 246', '0.5 × 0.7: cifras 35'],
      metas: ['19.22', '24.96', '24.6', '0.35'], fichas: ['19.22', '24.96', '24.6', '0.35', '192.2', '2.496', '246', '3.5'],
      mira: ['Está cerca de 6 veces 3: ¿de qué tamaño debe ser?', '0.48 es casi la mitad: el resultado ronda la mitad de 52.', 'Está cerca de 100 entre 4.', 'La mitad de 0.7 es menor que 1.'],
      trampas: { '0:192.2': '192 es diez veces lo que dan 6 veces 3.' }, ok: 'Una cuenta con números redondos dice dónde va el punto.' },
      '6 × 3 = 18, así que es 19.22; la mitad de 52 es 26: 24.96; 100 ÷ 4 = 25: 24.6; la mitad de 0.7 es 0.35.',
      'Redondea cada número a uno fácil, haz esa cuenta de cabeza y escoge la ficha de ese tamaño.'),
    P('ct-lanza-decimal', 'Salta en la recta hasta cada resultado con decimales. Puedes fallar **una** vez.', {
      tiros: [
        { q: 'Primer salto', s: '1.4 + 0.85', c: '1.4 + 0.85', r: 2.25 },
        { q: 'Segundo salto', s: '5 − 1.7', c: '5 - 1.7', r: 3.3, e: { '4.3': 'Cayó en 4.3: faltó descontar el entero que se rompió en décimas.' } },
        { q: 'Tercer salto', s: '0.6 × 4', c: '0.6 \\cdot 4', r: 2.4 },
      ] },
      '1.4 + 0.85 = 2.25, 5 − 1.7 = 3.3 y 0.6 × 4 = 2.4.',
      'Escribe cada número con dos cifras después del punto y piensa entre qué dos enteros cae el resultado.'),
    sol('Camila compra 3 cuadernos de 4.5 mil cada uno y un estuche de 8.75 mil, y paga con 30 mil. ¿Cuánto le devuelven?',
      ['Los cuadernos cuestan 3 × 4.5 = [[13.5]] mil', 'Con el estuche son 13.5 + 8.75 = [[22.25]] mil', 'Le devuelven 30 − 22.25 = [[7.75]] mil'],
      ['10.10', '8.25', '12.5'],
      '3 × 4.5 = 13.5; con el estuche son 22.25; y 30 − 22.25 = 7.75 mil.',
      'Primero lo que cuestan las cosas repetidas, después se suma lo demás con punto debajo de punto y al final se resta del pago.'),
    err('Una cinta de 9 m se corta en 4 partes iguales. ¿Cuánto mide cada parte?',
      ['A cada parte le tocan 2 m enteros y sobra 1 m', 'El metro que sobra son 10 décimas', 'De los 10 décimas van 2 a cada parte y sobran 2 décimas', 'Cada parte mide 2.2 m y los 2 décimas ya no se pueden repartir'], 3,
      ['Los 2 décimas son 20 centésimas, 5 por parte: mide 2.25 m', 'Los 2 décimas se le dan a una parte: mide 2.4 m', 'Los 2 décimas se botan y cada parte mide 2.1 m'],
      'Lo que sobra se cambia por piezas diez veces más pequeñas: 20 centésimas entre 4 son 5. Cada parte mide 2.25 m.',
      'Cuando sobra algo, ¿se puede cambiar por piezas más pequeñas y seguir repartiendo?'),
    opc('Una bebida cuesta 2.4 mil y un pan cuesta 0.85 mil. Si se compran 2 bebidas y 4 panes, ¿cuánto se paga en total?',
      ['3.25 mil', '6.5 mil', '19.5 mil', '8.2 mil'], 3,
      'Las bebidas son 2 × 2.4 = 4.8 mil y los panes 4 × 0.85 = 3.4 mil: en total 8.2 mil.',
      'Calcula por separado lo de las bebidas y lo de los panes, y al final junta las dos cantidades.'),
  ]);

  // ------------------------------------------------------------------------------------------------------------------- evaluación
  setExam('pu-cuentas', 'Las Cuatro Cuentas', [
    ['pu-ct-1', 'En una suma, lo que pasa de 9 viaja a la columna de la izquierda.',
      P('ct-cifra-escondida', 'A esta suma le faltan **tres** cifras. Ponlas.', {
        filas: [['5', '?', '8'], ['1', '4', '?'], ['?', '2', '3']], sg: '+', metas: ['7', '5', '7'], fichas: ['7', '5', '7', '2', '8', '6'],
        mira: ['Mira las decenas y lo que llega de las sueltas.', 'Mira las sueltas: ¿qué cifra sumada con 8 termina en 3?', 'En las centenas se suma también lo que llega.'], ok: '578 + 145 = 723.' },
        '578 + 145 = 723: se lleva una en las sueltas y otra en las decenas.', 'Empieza por la columna de la derecha y anota cuándo se lleva una.')],
    ['pu-ct-1', 'Una resta está bien si resultado más lo quitado devuelve el primer número.',
      P('ct-resta-comprobada', 'Toca las restas **correctas**.', {
        casos: [
          { t: '900 − 99 = 801', si: true },
          { t: '634 − 258 = 424', si: false, no: '424 + 258 da 682, no 634.' },
          { t: '507 − 349 = 158', si: true },
          { t: '410 − 176 = 344', si: false, no: '344 + 176 da 520, no 410.' },
        ], falta: 'Falta una correcta: compruébala sumando.', ok: 'Las dos correctas pasan la prueba de la suma.' },
        '801 + 99 = 900 y 158 + 349 = 507.', 'Suma cada resultado con el número quitado y compara con el primero.')],
    ['pu-ct-1', 'Cada movimiento se hace por aparte: lo que sale se resta y lo que entra se suma.',
      opc('Un equipo tenía 800 puntos en un concurso. Perdió 365 y después ganó 148. ¿Con cuántos puntos terminó?', ['287 puntos', '583 puntos', '1 313 puntos', '435 puntos'], 1,
        '800 − 365 = 435 y 435 + 148 = 583.', 'Haz primero lo que perdió y después lo que ganó, cuidando lo que se presta.')],
    ['pu-ct-2', 'Un producto grande se parte en bloques de decenas y sueltas.',
      P('ct-bloques-producto', 'Parte **12 × 23** en cuatro bloques y halla el total.', {
        a: 12, b: 23, fichas: ['200', '30', '40', '6', '276', '5', '260', '230'],
        mira: ['El bloque grande mide 10 por 20.', 'Arriba a la derecha son 10 filas de 3.', 'Abajo a la izquierda son 2 filas de 20.', 'El pequeño son 2 filas de 3.', 'El total junta los cuatro bloques.'], ok: '200 + 30 + 40 + 6 = 276.' },
        '12 × 23 = 200 + 30 + 40 + 6 = 276.', 'Cada bloque es su lado izquierdo por su borde de arriba.')],
    ['pu-ct-2', 'Un rectángulo tiene tantas casillas como filas por columnas.',
      P('ct-todos-rectangulos', 'Toca **todos** los rectángulos de **18** casillas.', {
        n: 18, casos: [[2, 9], [3, 6], [4, 5], [18, 1], [6, 3], [3, 5], [4, 4], [9, 2]], ok: 'Con 18 casillas: 2 × 9, 3 × 6, 18 × 1, 6 × 3 y 9 × 2.' },
        '2 × 9, 3 × 6, 18 × 1, 6 × 3 y 9 × 2 dan 18.', 'Multiplica filas por columnas en cada tarjeta, también en las acostadas.')],
    ['pu-ct-2', 'Filas por columnas cuenta objetos puestos en orden.',
      opc('Un edificio tiene 18 pisos y en cada piso hay 12 ventanas. ¿Cuántas ventanas tiene el edificio completo?', ['216 ventanas', '30 ventanas', '196 ventanas', '2 160 ventanas'], 0,
        '18 × 12 = 18 × 10 + 18 × 2 = 180 + 36 = 216.', 'Parte uno de los factores en diez y sueltas.')],
    ['pu-ct-3', 'Divisor por cociente más residuo reconstruye el número.',
      P('ct-devuelve-dividendo', 'Entre **9**, el cociente fue **15** y sobraron **4**. Halla el número.', {
        s: 'cociente 15, residuo 4', s2: 'se repartió entre 9', et: ['9 × 15', 'residuo', 'número'], ops: ['+', '='], metas: ['135', '4', '139'], fichas: ['135', '4', '139', '131', '24', '145'],
        mira: ['El divisor por el cociente.', 'Lo que sobró.', 'Junta lo repartido y lo que sobró.'], ok: '135 + 4 = 139.' },
        '9 × 15 = 135 y 135 + 4 = 139.', 'Vuelve a juntar los grupos y agrega lo que sobró.')],
    ['pu-ct-3', 'La historia decide qué hacer con el residuo.',
      P('ct-que-hago-residuo', 'Pon la respuesta de cada historia.', {
        et: ['Buses de 30 para 130 personas', 'Cajas llenas: 130 libros de a 12', 'Sobran: 130 en grupos de 9', 'Fichas por persona: 130 entre 8'],
        metas: ['5', '10', '4', '16'], fichas: ['5', '10', '4', '16', '11', '14', '3'],
        mira: ['Nadie se queda: mira lo que sobra.', 'Solo las cajas completas.', 'Aquí se pregunta lo que sobra.', 'Fichas enteras para cada persona.'], ok: 'Cada historia usa el residuo a su manera.' },
        '130 entre 30 da 4 y sobran 10, así que son 5 buses; salen 10 cajas llenas; sobran 4; y tocan 16 fichas.', 'Divide con residuo y luego lee qué pide la historia.')],
    ['pu-ct-3', 'El residuo siempre es menor que el divisor.',
      opc('Se reparten 500 hojas entre 16 estudiantes, en partes iguales. ¿Cuántas recibe cada uno y cuántas sobran?', ['31 y sobran 14', '30 y sobran 4', '32 y no sobra ninguna', '31 y sobran 4'], 3,
        '16 × 31 = 496 y sobran 4.', 'Multiplica lo que recibe cada uno por 16 y revisa lo que falta para 500.')],
    ['pu-ct-4', 'Estimar con números redondos dice dónde va el punto.',
      P('ct-punto-estima', 'Pon cada resultado con su punto.', {
        et: ['4.9 × 6.1: cifras 2989', '0.9 × 45: cifras 405', '63 ÷ 6: cifras 105', '0.3 × 0.4: cifras 12'],
        metas: ['29.89', '40.5', '10.5', '0.12'], fichas: ['29.89', '40.5', '10.5', '0.12', '298.9', '4.05', '1.05', '1.2'],
        mira: ['Está cerca de 5 veces 6.', 'Es casi todo el 45.', 'Está cerca de 60 entre 6.', 'Tres décimas de 0.4 son menos que 0.4.'], ok: 'Los tamaños redondos ubican el punto.' },
        '29.89, 40.5, 10.5 y 0.12.', 'Redondea, calcula de cabeza y compara tamaños.')],
    ['pu-ct-4', 'La devuelta es lo pagado menos lo que vale, y se arma de mayor a menor.',
      P('ct-devuelta-monedas', 'Pagas con **10 mil** algo de **3.8 mil**. Arma la devuelta con **pocas** piezas.', { paga: 10, vale: 3.8, max: [1, 4, 9, 3] },
        '10 − 3.8 = 6.2 mil: un billete de 5, uno de 1 y dos monedas de 0.1.', 'Resta primero y empieza por la pieza más grande que quepa.')],
    ['pu-ct-4', 'En decimales se divide igual: lo que sobra se vuelve décimas.',
      opc('Tres amigos pagan en partes iguales una cuenta de 40.5 mil. ¿Cuánto pone cada uno de ellos?', ['13.05 mil', '135 mil', '13.5 mil', '12.5 mil'], 2,
        '40.5 entre 3: 13 mil cada uno y sobran 1.5, que dan 0.5 más: 13.5 mil.', 'Reparte los enteros y después lo que sobre, en décimas.')],
  ]);
  diez('pu-cuentas');
});
