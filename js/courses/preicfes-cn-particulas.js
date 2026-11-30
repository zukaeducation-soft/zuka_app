// Preicfes · Ciencias Naturales · mundo base «De Qué Está Hecho Todo» (spec 2026-11-30-preicfes-cn-particulas): va entre
// Indagación y Materia, para un estudiante de nivel muy bajo. Átomo y molécula; elemento, compuesto y mezcla; calor y
// temperatura vistos en las partículas. Siete juegos de concepto por lección (los cinco primeros quedan en la lección), uno de
// ellos en movimiento, y la zona de examen. Ejemplos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  // --------------------------------------------------------------------------------------------------- 1 · átomo y molécula
  const l1 = leccion('icf-cn-particulas-1', 'Átomo y molécula', guion(
    ['Todo son partículas', 'Las cosas están hechas de **átomos**, bolitas pequeñísimas. Cada clase tiene su símbolo: H hidrógeno, O oxígeno, C carbono, N nitrógeno.'],
    ['Moléculas', 'Una **molécula** es un grupo de átomos unidos que se mueve como una sola pieza.'],
    ['La fórmula', 'El numerito dice cuántos átomos hay del símbolo que tiene antes: H₂O son 2 de H y 1 de O.'],
    ['Varias moléculas', 'El número grande de adelante dice cuántas moléculas hay: 3 H₂O son tres moléculas.']), [
    x('nombra-atomos', 'Cada símbolo es una clase de átomo. Arrastra su nombre.', { et: ['H', 'O', 'C', 'N'], metas: ['hidrógeno', 'oxígeno', 'carbono', 'nitrógeno'], fichas: ['hidrógeno', 'oxígeno', 'carbono', 'nitrógeno', 'helio', 'calcio'],
      mira: ['El helio se escribe He: busca el otro nombre que empieza por H.', 'Busca el nombre que empieza por esa letra.', 'El calcio se escribe Ca: busca el otro nombre que empieza por C.', 'Busca el nombre que empieza por esa letra.'], ok: 'Cuatro átomos que verás muchas veces.' },
      'H es hidrógeno, O oxígeno, C carbono y N nitrógeno. Son los átomos que más aparecen en el aire, el agua y los seres vivos.',
      'El símbolo suele ser la primera letra del nombre, aunque en algunos viene del latín.'),
    x('arma-molecula', 'Arma **una** molécula de agua, **H₂O**.', { atomos: ['H', 'O'], meta: [2, 1], max: 4 },
      'El 2 va con la H: son dos átomos de hidrógeno. La O no tiene numerito, así que es uno. En total, tres átomos unidos.',
      'El numerito pequeño acompaña al símbolo que tiene antes; si un símbolo no lo tiene, hay un solo átomo.'),
    x('lee-formula', '¿Cuántos **átomos en total** tiene cada molécula?', { et: ['H₂', 'CO₂', 'NH₃'], metas: ['2', '3', '4'], fichas: ['2', '3', '4', '1', '5'],
      mira: ['Solo hay hidrógeno: mira su numerito.', 'Suma el carbono y los oxígenos.', 'Suma el nitrógeno y los hidrógenos.'], ok: 'Se suman los átomos de todos los símbolos.' },
      'H₂ tiene 2 átomos; CO₂ tiene 1 de C y 2 de O, en total 3; y NH₃ tiene 1 de N y 3 de H, en total 4.',
      'Cuenta un átomo por cada símbolo sin numerito y suma los numeritos de los demás.'),
    x('toca-moleculas', 'Toca **todas** las oraciones correctas.', {
      casos: [{ t: 'O₂ es una molécula de dos átomos', si: true }, { t: 'En H₂O hay tres moléculas', si: false, no: 'H₂O es una sola molécula con tres átomos.' }, { t: '3 CO₂ son tres moléculas', si: true }, { t: 'Un átomo está hecho de moléculas', si: false, no: 'Es al revés: las moléculas están hechas de átomos.' }, { t: 'He puede andar como un átomo suelto', si: true }],
      falta: 'Falta una correcta: revísalas una por una.', ok: 'Átomos sueltos y átomos unidos en moléculas.' },
      'O₂ une dos átomos, 3 CO₂ son tres moléculas y el helio anda suelto. H₂O es una sola molécula y las moléculas se hacen con átomos.',
      'Pregunta en cada una cuántas piezas separadas hay y cuántos átomos tiene cada pieza.'),
    x('cuenta-atomos', 'Hay **3 moléculas de CO₂**. ¿Cuántos átomos de cada clase hay en total?', { n: 3, atomos: ['C', 'O'], sub: [1, 2], max: 8 },
      'Cada molécula trae 1 de C y 2 de O. En tres moléculas hay $3 \\cdot 1 = 3$ de carbono y $3 \\cdot 2 = 6$ de oxígeno.',
      'Cuenta primero los átomos de una sola molécula y después multiplica por las moléculas.'),
    x('paquetes-limite', 'Hay **8** átomos de H y **3** de O sueltos. Mueve cuántas moléculas de agua, **H₂O**, se pueden armar.', { hay: [['H', 8, 2], ['O', 3, 1]], que: 'moléculas de agua', max: 6 },
      'Cada molécula gasta 2 de H y 1 de O. El hidrógeno alcanzaría para 4, pero solo hay 3 oxígenos: salen 3 y sobran 2 de H.',
      'Mira para cuántas moléculas alcanza cada clase de átomo: manda la que se acaba primero.'),
    x('sube-atomos', 'Cuenta átomos y sube el ascensor hasta el resultado. Puedes fallar **una** vez.', { tiros: [
      { q: 'Átomos en total en una molécula de CH₄', r: 5, c: '1 + 4', e: { 4: 'Falta contar el átomo de carbono.' } }, { q: 'Átomos de H en 4 NH₃', r: 12, c: '4 \\cdot 3', e: { 3: 'Esos son los de una sola molécula.' } }, { q: 'Átomos en total en 2 CO₂', r: 6, c: '2 \\cdot 3', e: { 3: 'Son dos moléculas.' } }] },
      'CH₄ tiene 5 átomos; en 4 NH₃ hay 12 de hidrógeno; y 2 CO₂ suman 6 átomos.', 'Primero cuenta en una molécula y después mira si hay más de una.'),
    sol('Una caja tiene 5 moléculas de metano, CH₄. ¿Cuántos átomos hay en la caja?',
      ['Cada molécula tiene [[1]] átomo de carbono', 'y [[4]] átomos de hidrógeno', 'o sea [[5]] átomos por molécula', 'En las 5 moléculas hay [[25]] átomos'], ['9', '20', '54'],
      'CH₄ tiene 1 de C y 4 de H: 5 átomos. En 5 moléculas hay $5 \\cdot 5 = 25$ átomos.',
      'Lee la fórmula símbolo por símbolo y deja para el final la cuenta de las cinco moléculas.'),
    err('Para contar los átomos de oxígeno en 3 H₂O₂, una persona escribe:', ['Cada molécula trae 2 átomos de oxígeno', 'Como hay 3 moléculas, se suma 2 + 3', 'Esa cuenta da los oxígenos de toda la muestra'], 1,
      ['Como hay 3 moléculas, se multiplica 3 por 2', 'Como hay 3 moléculas, se resta 3 menos 2', 'Como hay 3 moléculas, se divide 2 entre 3'],
      'Las tres moléculas traen dos oxígenos cada una: se multiplica, $3 \\cdot 2 = 6$.',
      'Imagina las tres moléculas dibujadas y cuenta sus oxígenos: ¿qué operación hace eso?'),
    opc('¿Cuál de estas es una molécula formada por átomos de dos clases distintas?', ['O₂', 'He', 'H₂O', 'N₂'], 2,
      'H₂O une hidrógeno y oxígeno. O₂ y N₂ unen dos átomos iguales y He es un átomo suelto.', 'Cuenta cuántos símbolos distintos aparecen en cada opción.'),
  ]);

  // -------------------------------------------------------------------------------------- 2 · elemento, compuesto y mezcla
  const l2 = leccion('icf-cn-particulas-2', 'Elemento, compuesto y mezcla', guion(
    ['Elemento', 'Un **elemento** tiene una sola clase de átomo, esté suelto (He) o en moléculas (O₂).'],
    ['Compuesto', 'Un **compuesto** une átomos de clases distintas, siempre en la misma proporción: el agua es H₂O.'],
    ['Mezcla', 'Una **mezcla** junta sustancias distintas sin unirlas: cada una sigue siendo la misma y se pueden separar.'],
    ['Cómo reconocerlos', 'Mira las partículas: ¿hay una sola clase o varias? ¿Cada una trae átomos iguales o distintos?']), [
    x('llena-frasco', 'Llena el frasco para que contenga **un solo elemento**.', { pide: 'elemento', max: 5, tipos: [{ f: 'O₂', atomos: ['O', 'O'] }, { f: 'H₂O', atomos: ['H', 'H', 'O'] }, { f: 'N₂', atomos: ['N', 'N'] }] },
      'Sirve un frasco solo con O₂ o solo con N₂: una clase de partícula con una sola clase de átomo. El agua une dos clases de átomo.',
      'Un elemento tiene una única clase de átomo: no mezcles partículas distintas ni uses la que une dos clases.'),
    x('toca-elementos', 'Toca **todas** las sustancias que son **elementos**.', {
      casos: [{ t: 'Oxígeno: O₂', si: true }, { t: 'Agua: H₂O', si: false, no: 'El agua une hidrógeno y oxígeno: es un compuesto.' }, { t: 'Helio: He', si: true }, { t: 'Dióxido de carbono: CO₂', si: false, no: 'CO₂ une carbono y oxígeno: es un compuesto.' }, { t: 'Ozono: O₃', si: true }],
      falta: 'Falta un elemento: mira cuántos símbolos distintos tiene cada uno.', ok: 'Un solo símbolo: elemento, tenga uno o varios átomos.' },
      'O₂, He y O₃ tienen un solo símbolo: son elementos. El agua y el dióxido de carbono unen dos clases de átomo.',
      'No cuentes cuántos átomos hay, sino cuántas clases distintas de átomo aparecen.'),
    x('que-sustancia', 'Clasifica cada muestra.', { et: ['oxígeno, O₂', 'agua pura, H₂O', 'agua con azúcar'], metas: ['elemento', 'compuesto', 'mezcla'], fichas: ['elemento', 'compuesto', 'mezcla', 'un átomo'],
      mira: ['Cuenta las clases de átomo de esta muestra.', 'Cuenta las sustancias y luego las clases de átomo.', 'Pregunta cuántas sustancias distintas lleva.'], ok: 'Elemento, compuesto y mezcla.' },
      'El O₂ es un elemento, el agua pura un compuesto y el agua con azúcar una mezcla de dos sustancias.',
      'Pregunta primero si hay una sola sustancia o varias; si es una, mira sus clases de átomo.'),
    x('cuenta-clases', 'Esta caja guarda una muestra parecida al aire. ¿Cuántas clases de **partícula** y cuántas de **átomo** hay?', { caja: [{ f: 'N₂', atomos: ['N', 'N'], n: 5 }, { f: 'O₂', atomos: ['O', 'O'], n: 2 }, { f: 'CO₂', atomos: ['C', 'O', 'O'], n: 1 }] },
      'Hay tres clases de partícula (N₂, O₂ y CO₂) y tres clases de átomo (N, O y C). Por haber varias sustancias, es una mezcla.',
      'Para las partículas, compara los grupos completos; para los átomos, fíjate solo en las letras.'),
    x('separa-mezcla', '¿Cuál es la forma más sencilla de separar cada mezcla?', { et: ['piedras y arena', 'sal disuelta en agua', 'hierro en polvo y arena'], metas: ['colar', 'evaporar', 'usar un imán'], fichas: ['colar', 'evaporar', 'usar un imán', 'congelar', 'agitar'],
      mira: ['Sus pedazos tienen tamaños muy distintos.', 'La sal no se ve, pero se queda cuando el agua se va.', 'Piensa qué tiene de especial uno de los dos materiales.'], ok: 'En una mezcla, las partículas se separan sin romperse.' },
      'Las piedras se separan colando, la sal se recupera al evaporar el agua y el hierro se saca con un imán: ninguna molécula se rompe.',
      'Busca en cada mezcla una diferencia entre sus componentes: tamaño, si se evapora o si lo atrae un imán.'),
    x('arma-molecula', 'El gas de las gaseosas es el compuesto **CO₂**. Arma una de sus moléculas.', { atomos: ['C', 'O'], meta: [1, 2], max: 4 },
      'CO₂ tiene 1 átomo de carbono y 2 de oxígeno unidos. Como son clases distintas unidas, es un compuesto.',
      'El numerito acompaña al símbolo que tiene antes: mira cuál de los dos lo lleva.'),
    x('sube-atomos', 'Cuenta y sube el ascensor hasta el resultado. Puedes fallar **una** vez.', { tiros: [
      { q: 'Clases de átomo en la glucosa, C₆H₁₂O₆', r: 3, c: '1 + 1 + 1', e: { 24: 'Esos son todos los átomos: pregunta cuántas clases.' } }, { q: 'Átomos en total en una molécula de C₂H₆O', r: 9, c: '2 + 6 + 1', e: { 3: 'Esas son las clases: pregunta cuántos átomos.' } }, { q: 'Átomos de oxígeno en 4 CO₂', r: 8, c: '4 \\cdot 2', e: { 2: 'Son cuatro moléculas.' } }] },
      'La glucosa tiene 3 clases de átomo; C₂H₆O tiene 9 átomos; y 4 CO₂ traen 8 de oxígeno.', 'Distingue entre cuántas clases de átomo hay y cuántos átomos hay.'),
    sol('Una persona disuelve sal en agua y después quiere recuperar la sal.',
      ['El agua pura es un [[compuesto]]', 'El agua con sal es una [[mezcla]]', 'porque la sal y el agua no quedan [[unidas]] en moléculas nuevas', 'Para recuperar la sal se puede [[evaporar]] el agua'], ['elemento', 'filtrar', 'separadas'],
      'El agua es un compuesto; con sal es una mezcla, porque no se forma una sustancia nueva, y la sal se recupera al evaporar.',
      'Piensa si se creó una sustancia nueva y qué queda en el recipiente cuando el agua se va.'),
    err('Una persona clasifica el agua pura así:', ['El agua está hecha de átomos de H y de O', 'Cada molécula une 2 de H con 1 de O', 'Como une dos clases de átomo, es una mezcla', 'Es igual en cualquier gota de agua pura'], 2,
      ['Como une dos clases de átomo, es un compuesto', 'Como une dos clases de átomo, es un elemento', 'Como une dos clases de átomo, es un solo átomo'],
      'Átomos distintos unidos siempre en la misma proporción forman un compuesto; en una mezcla no estarían unidos.',
      'La diferencia está en si los átomos distintos van unidos dentro de una molécula o sueltos y revueltos.'),
    opc('¿Cuál de estos ejemplos es una mezcla?', ['Oxígeno puro', 'Agua destilada', 'Dióxido de carbono', 'Aire'], 3,
      'El aire junta nitrógeno, oxígeno y otros gases sin unirlos. Los otros tres son una sola sustancia.', 'Busca la opción que reúne varias sustancias distintas.'),
  ]);

  // ----------------------------------------------------------------------------- 3 · calor y temperatura en las partículas
  const l3 = leccion('icf-cn-particulas-3', 'Calor y temperatura en las partículas', guion(
    ['Siempre en movimiento', 'Las partículas nunca están quietas. La **temperatura** dice qué tan agitadas están, en promedio.'],
    ['El calor viaja', 'El **calor** es energía que pasa de lo más caliente a lo más frío, por ejemplo cuando las partículas chocan.'],
    ['Hasta empatar', 'El paso de calor termina cuando las dos cosas quedan a la misma temperatura.'],
    ['Temperatura no es cantidad', 'Dos cosas pueden tener la misma temperatura y guardar cantidades de energía muy distintas.']), [
    x('agita-particulas', 'Dale al vaso B una temperatura para que sus partículas se agiten **más que en A** y **menos que en C**.', { a: 25, c: 60 },
      'Cualquier temperatura entre 25 °C y 60 °C sirve: a mayor temperatura, partículas más agitadas.',
      'La temperatura marca la agitación: piensa entre qué dos valores debe quedar B.'),
    x('ordena-agitacion', 'Ordena las muestras según la agitación de sus partículas.', { et: ['las que más se agitan', 'las del medio', 'las que menos'], metas: ['sopa a 75 °C', 'agua a 22 °C', 'jugo a 4 °C'], fichas: ['sopa a 75 °C', 'agua a 22 °C', 'jugo a 4 °C', 'todas igual'],
      mira: ['Busca la temperatura más alta.', 'Busca la que queda entre las otras dos.', 'Busca la temperatura más baja.'], ok: 'Más temperatura, más agitación.' },
      'La sopa a 75 °C tiene las partículas más agitadas, el agua a 22 °C queda en medio y el jugo a 4 °C tiene las menos agitadas.',
      'Compara solo los grados: el nombre de la bebida no cambia nada.'),
    x('flecha-calor', 'Tomas una lata fría con la mano. ¿Hacia dónde pasa el calor?', { a: { t: 8, et: 'la lata' }, b: { t: 33, et: 'tu mano' } },
      'La mano está a 33 °C y la lata a 8 °C: el calor pasa de la mano a la lata. Por eso se siente fría: la mano pierde energía.',
      'Compara las dos temperaturas: el calor sale de lo que está más caliente.'),
    x('temperatura-final', 'Mezclas un vaso de agua a **25 °C** con otro igual a **85 °C**. ¿En qué temperatura quedan?', { a: 25, b: 85 },
      'Como son dos vasos iguales, quedan en la mitad: $(25 + 85) \\div 2 = 55$ °C. Uno entrega la energía que el otro recibe.',
      'La mezcla no puede quedar más caliente que el vaso caliente ni más fría que el frío.'),
    x('toca-calor', 'Toca **todas** las oraciones correctas.', {
      casos: [{ t: 'Al enfriarse, las partículas se agitan menos', si: true }, { t: 'El frío pasa de la nevera a la comida', si: false, no: 'Lo que viaja es calor, y sale de lo más caliente.' }, { t: 'A igual temperatura, no hay paso de calor', si: true }, { t: 'La olla caliente recibe calor de tu mano', si: false, no: 'El calor va de la olla caliente a la mano.' }, { t: 'El calor es energía que pasa de un cuerpo a otro', si: true }],
      falta: 'Falta una correcta: revísalas una por una.', ok: 'El calor viaja de lo caliente a lo frío.' },
      'Enfriar es agitar menos, a igual temperatura no pasa calor y el calor es energía en camino. El frío no viaja.',
      'En cada oración pregunta quién está más caliente: de allí sale la energía.'),
    x('calor-o-temperatura', '¿Cada frase habla de **calor** o de **temperatura**?', { et: ['la marca el termómetro', 'pasa del café a la taza', 'se dice en °C', 'es energía en camino'], metas: ['temperatura', 'calor', 'temperatura', 'calor'], fichas: ['temperatura', 'calor', 'temperatura', 'calor'],
      mira: ['Es lo que se lee en el aparato.', 'Es algo que va de un lugar a otro.', 'Los grados miden qué tan agitadas están.', 'Es algo que viaja, no una marca.'], ok: 'La temperatura se lee; el calor pasa.' },
      'La temperatura se lee en el termómetro y se dice en grados; el calor es la energía que pasa de un cuerpo a otro.',
      'Pregunta si la frase habla de algo que se lee en un aparato o de algo que viaja.'),
    x('sube-grados', 'Calcula la temperatura y sube el ascensor. Puedes fallar **una** vez.', { tiros: [
      { q: 'Dos vasos iguales a 30 °C y 50 °C se mezclan', r: 40, c: '(30 + 50) \\div 2', e: { 80: 'Las temperaturas no se suman.' } }, { q: 'Dos baldes iguales a 10 °C y 90 °C se mezclan', r: 50, c: '(10 + 90) \\div 2', e: { 100: 'Las temperaturas no se suman.' } }, { q: 'Un café a 65 °C se enfría 25 grados', r: 40, c: '65 - 25', e: { 90: 'Al enfriarse, baja.' } }] },
      'Los vasos quedan a 40 °C, los baldes a 50 °C y el café baja a 40 °C.', 'Con recipientes iguales se queda en la mitad; si algo se enfría, resta los grados.'),
    sol('Metes una cuchara a 20 °C en una sopa a 80 °C.',
      ['El calor pasa de la [[sopa]] a la [[cuchara]]', 'La cuchara [[sube]] su temperatura', 'El paso de calor termina cuando las dos quedan [[iguales]]'], ['baja', 'frías', 'olla'],
      'El calor va de lo caliente (la sopa) a lo frío (la cuchara), que sube su temperatura hasta empatar.',
      'Decide primero cuál está más caliente; con eso salen las demás.'),
    err('Alguien explica por qué se enfría un tinto en la mesa:', ['El tinto está más caliente que el aire', 'El frío del aire se mete dentro del tinto', 'Las partículas del tinto quedan menos agitadas'], 1,
      ['El calor pasa del tinto al aire', 'El calor pasa del aire al tinto', 'El tinto fabrica frío por dentro'],
      'Lo que se mueve es el calor: sale del tinto, que está más caliente, y pasa al aire. Por eso el tinto se enfría.',
      'Revisa qué es lo que viaja y de cuál de los dos sale.'),
    opc('Una olla grande y un pocillo tienen agua a 60 °C. Es correcto afirmar que:', ['Tienen la misma temperatura y la olla guarda más energía', 'La olla tiene más temperatura porque le cabe más agua', 'Las partículas del pocillo se agitan mucho más', 'Al tocarse, la olla le pasa calor al agua del pocillo'], 0,
      'Ambos marcan 60 °C: igual agitación promedio y ningún paso de calor entre ellos. La olla tiene más partículas y guarda más energía.',
      'Separa dos preguntas: qué tan agitadas están las partículas y cuántas partículas hay.'),
  ]);

  return mundo('icf-cn-particulas', 'De Qué Está Hecho Todo', 'ciencias', [l1, l2, l3], [
    ['icf-cn-particulas-1', 'El numerito dice cuántos átomos hay del símbolo que tiene antes.',
      x('arma-molecula', 'Arma una molécula de amoníaco, **NH₃**.', { atomos: ['N', 'H'], meta: [1, 3], max: 4 }, 'NH₃ tiene 1 átomo de nitrógeno y 3 de hidrógeno unidos.', 'Mira cuál de los dos símbolos lleva el numerito.')],
    ['icf-cn-particulas-1', 'El número de adelante dice cuántas moléculas hay: se multiplica.',
      x('cuenta-atomos', 'Hay **4 moléculas de H₂O**. ¿Cuántos átomos de cada clase hay?', { n: 4, atomos: ['H', 'O'], sub: [2, 1], max: 10 }, 'En 4 moléculas hay 4 · 2 = 8 de hidrógeno y 4 · 1 = 4 de oxígeno.', 'Cuenta una molécula y multiplica por cuántas hay.')],
    ['icf-cn-particulas-1', 'El número grande cuenta moléculas; el numerito, átomos dentro de cada una.',
      opc('En la expresión 3 O₂, el número 3 indica que hay:', ['Tres átomos de oxígeno', 'Tres moléculas de oxígeno', 'Tres clases de átomo', 'Una molécula de tres átomos'], 1, 'El 3 cuenta moléculas: son tres moléculas, cada una con 2 átomos, 6 en total.', 'Distingue el número grande de adelante del numerito pequeño.')],
    ['icf-cn-particulas-2', 'Un compuesto une átomos distintos en una sola clase de partícula.',
      x('llena-frasco', 'Llena el frasco con **un compuesto** y nada más.', { pide: 'compuesto', max: 5, tipos: [{ f: 'N₂', atomos: ['N', 'N'] }, { f: 'CO₂', atomos: ['C', 'O', 'O'] }, { f: 'He', atomos: ['He'] }] }, 'Solo CO₂: una clase de partícula que une carbono y oxígeno.', 'Piensa cuántas clases de partícula y cuántas clases de átomo debe tener un compuesto.')],
    ['icf-cn-particulas-2', 'Primero mira si hay una sustancia o varias; después, sus clases de átomo.',
      x('que-sustancia', 'Clasifica cada muestra.', { et: ['helio, He', 'sal de mesa, NaCl', 'jugo de naranja'], metas: ['elemento', 'compuesto', 'mezcla'], fichas: ['elemento', 'compuesto', 'mezcla', 'un átomo'], mira: ['Cuenta las clases de átomo de esta muestra.', 'Cuenta las sustancias y luego las clases de átomo.', 'Pregunta cuántas sustancias distintas lleva.'], ok: 'Una clase, dos unidas, varias revueltas.' }, 'El helio es elemento, la sal compuesto y el jugo una mezcla de sustancias.', 'Pregunta cuántas sustancias distintas hay en cada muestra.')],
    ['icf-cn-particulas-2', 'Una mezcla se puede separar sin romper sus moléculas.',
      opc('Para sacar unas puntillas de hierro mezcladas con aserrín, sin cambiar las sustancias, conviene:', ['Acercar un imán', 'Quemar la mezcla', 'Congelar la mezcla', 'Agitar con fuerza'], 0, 'El imán atrae el hierro y deja el aserrín: se separan sin transformar nada.', 'Busca una propiedad que tenga solo uno de los dos materiales.')],
    ['icf-cn-particulas-3', 'Sin diferencia de temperatura no pasa calor.',
      x('flecha-calor', 'Un cuaderno lleva toda la noche sobre una mesa. ¿Hacia dónde pasa el calor?', { a: { t: 25, et: 'el cuaderno' }, b: { t: 25, et: 'la mesa' } }, 'Los dos están a 25 °C: no pasa calor de uno a otro.', 'Compara las dos temperaturas antes de mover la flecha.')],
    ['icf-cn-particulas-3', 'Dos cantidades iguales de agua quedan en la temperatura del medio.',
      x('temperatura-final', 'Mezclas dos baldes iguales: uno a **35 °C** y otro a **65 °C**. ¿En qué temperatura quedan?', { a: 35, b: 65 }, 'Quedan en la mitad: (35 + 65) ÷ 2 = 50 °C.', 'Busca la temperatura que queda a la misma distancia de las dos.')],
    ['icf-cn-particulas-3', 'La temperatura dice qué tan agitadas están las partículas en promedio.',
      opc('Cuando se calienta el agua de una olla, sus partículas:', ['Se vuelven más grandes', 'Se mueven más rápido en promedio', 'Se convierten en otra clase de átomo', 'Dejan de chocar entre sí'], 1, 'Más temperatura significa partículas más agitadas; no crecen ni cambian de clase.', 'Piensa qué mide un termómetro en las partículas.')],
  ]);
})());
