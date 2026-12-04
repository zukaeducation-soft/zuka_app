// Preicfes · Matemáticas · mundo 17 «Validar Procedimientos» (specs 2026-11-25-preicfes-estructura y 2026-12-03-ma-hilo). Es el
// cierre de la ruta: cada juego valida un razonamiento con lo de los mundos anteriores (porcentajes, conjuntos, rectas, ruletas,
// parábolas, promedios, primos, áreas, sistemas, urnas, triángulos y desigualdades). Juegos en js/games/ma-argumenta.js.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  // 1 · La pizarra del detective: eslabones con hilo rojo, una lupa y el veredicto de cada paso.
  const l1 = leccion('icf-ma-argumenta-1', '¿Es correcto el razonamiento?', guion(
    ['Del «si… entonces»', 'Si pasa lo primero, pasa lo segundo. No va al revés.'],
    ['Al revés y negado', '«Si no pasa lo segundo, no pasó lo primero» sí vale.'],
    ['Basta o hace falta', 'Una condición puede bastar o solo ser necesaria.'],
    ['Paso a paso', 'Un procedimiento vale si cada paso se puede justificar.']), [
    x('lupa-eslabon', 'Una chaqueta de **80 mil** baja **25 %** y después sube **25 %**. El detective concluye que vuelve a costar 80 mil. Lleva la lupa al **primer** paso falso y repara la barra del precio final.',
      { pasos: ['25 % de 80 = 20', 'Baja a 80 − 20 = 60', 'Sube 25 %: le suma 20', 'Precio final: 80'], malo: 3, barras: [['antes', 80], ['tras bajar', 60]], meta: 75, rmin: 50, rmax: 100, rpaso: 5, ini: 80,
        real: 'el 25 % que sube se saca de 60', porque: 'el aumento se calcula sobre el precio que ya bajó.', bien: 'El paso 3 usó 80 como base: el 25 % de 60 es 15, y el final es 60 + 15 = 75 mil.' },
      'El 25 % que sube se saca de 60, no de 80: $60 \\cdot 0.25 = 15$ y el precio final es $60 + 15 = 75$ mil. Por eso no vuelve a 80.', 'Rehaz cada cuenta con el precio que hay en ese momento: un porcentaje se saca siempre de lo que hay ahora.'),
    x('harina-cocina', 'Regla del caso: «**todo** el que estuvo en la cocina tiene harina en los zapatos». **A** estuvo en la cocina; **B** tiene los zapatos limpios; **C** tiene harina en los zapatos. Lleva a cada sospechoso a donde su pista lo obliga a estar, o a la banca de «no se sabe».',
      { grande: 'con harina', chico: 'cocina', ini: 3, sol: [0, 2, 3],
        mira: ['estuvo en la cocina, y la cocina está dentro de los que tienen harina.', 'si hubiera estado en la cocina tendría harina: está afuera de los dos.', 'tener harina no obliga a haber estado en la cocina: la regla no va al revés.'],
        bien: 'A va a la cocina; B, sin harina, no pudo estar en ella; C tiene harina, pero eso no basta para saber si cocinó.' },
      'A cumple lo primero y por eso lo segundo. B no cumple lo segundo: no pudo cumplir lo primero. C cumple lo segundo, que no obliga a nada.', 'La regla va de «cocina» a «harina»: pregúntate con cuál pista se puede ir de ida, con cuál de vuelta negando y con cuál no se llega a ningún lado.'),
    x('recta-coartada', 'Un taxi cobra un valor fijo al subir y otro parejo por kilómetro. Recibos: **2 km, 9 mil** y **5 km, 15 mil**. La coartada del sospechoso dice «4 mil al subir y 24 mil a los 8 km». Repara los dos puntos de la coartada.',
      { q: [[2, 9], [5, 15]], x: 8, dice: [4, 24] },
      'Sube 6 mil en 3 km: 2 por km. Al subir: $9 - 2 \\cdot 2 = 5$; a los 8 km: $5 + 2 \\cdot 8 = 21$. La coartada falla en los dos.', 'Lo que sube de un recibo al otro, repartido entre los kilómetros, es el cobro por kilómetro; con eso camina hacia atrás hasta el cero y hacia adelante.'),
    x('ruleta-dicho', 'La ruleta tiene **3** sectores rojos y **3** azules, y alguien dice: «salen igual de seguido». Ajusta los rojos (los tres miden lo mismo) para que, aun con 3 y 3, el rojo salga solo **1 de cada 4** veces.',
      { num: 1, den: 4 },
      'Un cuarto de 360° son 90°: cada rojo mide $90 \\div 3 = 30°$. Contar sectores no dice la probabilidad; la dice la parte de la vuelta.', 'Lo que manda es qué parte de la vuelta completa ocupan los tres rojos juntos, no cuántos son.'),
    x('maquina-cuadrado', 'La máquina calcula $f(x) = x^2 - 2x$. Como $f(3) = 3$, alguien concluye: «si la máquina da 3, la entrada fue 3». Busca **otra** entrada que también dé 3 y lánzala. Tienes **3** intentos.',
      { b: -2, sale: 3, conocido: 3, otro: -1 },
      '$(-1)^2 - 2(-1) = 1 + 2 = 3$: dos entradas dan 3. La conclusión usa la regla al revés.', 'La parábola tiene su eje en la mitad: busca la entrada que quede a la misma distancia del eje que el 3, pero del otro lado.'),
    x('pista-promedio', 'Cinco datos: **2, 5, 6, 7** y uno mayor. El detective razona: «la mediana es 6, así que el promedio también es 6». Mueve el dato mayor (la mediana no cambia) hasta que el promedio sea **8**.',
      { d: [2, 5, 6, 7], meta: 8, min: 7, max: 24, ini: 10 },
      'Con promedio 8 los cinco suman 40: $40 - 20 = 20$. La mediana sigue en 6: una medida no dice la otra.', 'Un promedio por la cantidad de datos da el total que deben sumar todos; mira cuánto suman los que ya están.'),
    x('sello-error', 'Arrastra el sello hasta el **primer** paso falso de cada procedimiento y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'El **30 %** de 60 más el **10 %** de 60.', pasos: ['30 % de 60 = 18', '10 % de 60 = 6', 'Juntos son el 40 % de 60', 'El 40 % de 60 es 2.4'], malo: 4, c: '0.4 \\cdot 60 = 24' },
      { q: 'El área de un triángulo de base **10** y altura **6**.', pasos: ['Área = base · altura ÷ 2', 'Base 10 y altura 6', 'Base · altura = 10 + 6 = 16', 'Área = 16 ÷ 2 = 8'], malo: 3, c: '10 \\cdot 6 \\div 2 = 30' },
      { q: 'La probabilidad de sacar **dos caras** al lanzar dos monedas.', pasos: ['Puede salir CC, CS, SC o SS', 'Los cuatro son igual de probables', 'Dos caras: solo CC', 'Probabilidad: 1 de 3'], malo: 4, c: 'P = \\tfrac{1}{4}' }] },
      'El 40 % de 60 es 24; base por altura es 60, no 16; y CC es 1 de los 4 casos: $\\tfrac14$.', 'Rehaz cada paso por tu cuenta y detente en el primero que no da lo mismo.'),
    sol('Un detective revisa: «si $x^2 = 16$, entonces $x = 4$». ¿Es correcto el razonamiento?', ['Con $x = 4$: $4^2 =$ [[16]]', 'Con $x =$ [[−4]] también da 16', 'El razonamiento es [[incorrecto]]'], ['8', 'correcto', '2'], 'Dos números tienen cuadrado 16: 4 y −4. La conclusión no se sigue.', 'Piensa en un número negativo.'),
    err('Una camisa de 50 mil paga IVA del 19 % y después tiene un descuento del 10 %. Leo dice que paga 54.5 mil.', ['Con IVA: $50 \\cdot 1.19 = 59.5$', 'El descuento es el 10 % de 59.5: 5.95', 'Paga $59.5 - 5 = 54.5$'], 2, ['Paga $59.5 - 5.95 = 53.55$', 'Paga $50 - 5 = 45$', 'Paga $59.5 + 5.95 = 65.45$'], 'El 10 % se saca del precio con IVA: 5.95. Paga 53.55 mil.', '¿Qué número calculó en el paso anterior y cuál usó después?'),
    opc('«Si un número es múltiplo de 10, es par». De un número **impar** se puede concluir que:', ['Es múltiplo de 10', 'No es múltiplo de 10', 'Es múltiplo de 5', 'No se sabe nada'], 1, 'Si fuera múltiplo de 10 sería par: al negar lo segundo se niega lo primero.', 'Devuélvete por la frase negando las dos partes.'),
  ]);

  // 2 · El tribunal: el abogado afirma un «todos» y se construye el caso que lo tumba.
  const l2 = leccion('icf-ma-argumenta-2', 'Contraejemplos', guion(
    ['Uno basta', 'Una afirmación con «todos» cae con un solo caso que la incumpla.'],
    ['Cumplir una parte no sirve', 'El contraejemplo debe cumplir la condición y fallar la conclusión.'],
    ['Muchos casos no prueban', 'Mil ejemplos a favor no demuestran un «todos».'],
    ['Siempre o a veces', 'Para decir «siempre» hace falta una razón general.']), [
    x('rectangulo-abogado', 'El abogado afirma: «si el perímetro de un terreno crece, su área también crece». Su terreno es un cuadrado de **6 × 6**. Estira la esquina hasta un terreno con **más perímetro** y **menos área**: el caso que lo tumba.',
      { l: 6, sol: [10, 3], varias: 10 },
      'Con 10 × 3 el perímetro es 26 (más que 24) y el área 30 (menos que 36). Un solo caso tumba el «siempre».', 'Alarga mucho un lado y achica el otro: un terreno largo y angosto tiene mucha cerca y poco suelo.'),
    x('primo-impostor', 'El abogado afirma: «$n^2 + n + 11$ es primo para **todo** $n$». Pruébalo con la máquina hasta encontrar un $n$ que lo tumbe. Tienes **2** intentos.',
      { intentos: 2, c: 11, sol: 10 },
      'Con $n = 10$: $100 + 10 + 11 = 121 = 11 \\cdot 11$. Con $n = 11$: $143 = 11 \\cdot 13$. Los primeros funcionan, pero no todos.', 'Los primeros casos funcionan; piensa qué $n$ hace que los tres sumandos compartan el factor del número que se suma.'),
    x('balanza-cuadrado', 'El abogado afirma: «el cuadrado de un número **siempre** es mayor que el número». Lleva el número por la recta hasta un caso que lo tumbe.',
      { varias: 5 },
      '$0.5^2 = 0.25$, menor que 0.5; con 0 y con 1 queda igual. Entre 0 y 1 la frase cae.', 'Sal de los enteros grandes: entre el cero y el uno, multiplicar un número por sí mismo lo achica.'),
    x('planes-abogado', 'Plan A: **10 mil** fijos y **3 mil** por hora. Plan B: **25 mil** fijos y **1 mil** por hora. El abogado: «A tiene menos fijo, así que **siempre** es más barato». Llena las horas del mes (en horas enteras) hasta el **primer** mes que lo tumbe: el de menos horas en que A sale más caro.',
      { a: [10, 3], c: [25, 1], max: 15, sol: 8 },
      'Con 7 horas A cobra 31 y B 32: A aún es más barato. Con 8 horas A cobra 34 y B 33: ya es más caro. $10 + 3x > 25 + x$ cuando $x > 7.5$, y el primer entero es 8.', 'B empieza más caro, pero A sube más por hora: busca cuándo se gastó la ventaja del comienzo.'),
    x('dado-abogado', 'El abogado afirma: «al lanzar dos dados, **todas** las sumas salen igual de seguido». Pon la ficha **a** en una suma que salga **exactamente el triple** de veces que la suma de la ficha **b**.',
      { veces: 3, varias: 6 },
      'El 7 sale de 6 formas y el 3 de 2; también sirven 4 y 2, 10 y 12, y así. Con un solo par así la frase cae.', 'Cuenta en la tabla de 36 casillas cuántas veces aparece cada suma: las del medio salen más que las de los extremos.'),
    x('media-abogado', 'Notas de **Ana, Beto, Caro y Dani**: 3, 3, 4 y 4. El abogado: «si el promedio sube, **todos** subieron». Mueve las cuatro notas nuevas (de 1 a 5) para que el promedio suba y alguien haya **bajado**.',
      { d: [3, 3, 4, 4], nombres: ['Ana', 'Beto', 'Caro', 'Dani'], varias: 87 },
      'Con 5, 5, 5 y 2 la suma pasa de 14 a 17: el promedio sube de 3.5 a 4.25 y Dani bajó.', 'Sube mucho a unos para compensar al que baja: el promedio solo mira la suma.'),
    x('martillo-juez', 'Lleva el mazo hasta el **menor** número que tumba cada afirmación y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: '«$2^n - 1$ es primo para todo $n \\ge 2$». El **menor** $n$ que lo tumba.', r: 4, c: '2^4 - 1 = 15 = 3 \\cdot 5' },
      { q: '«Todo múltiplo de 6 es múltiplo de 4». El **menor** múltiplo positivo de 6 que lo tumba.', r: 6, c: '6 \\div 4 = 1.5' },
      { q: '«Si $n$ es impar, $n^2 + 4$ es primo». El **menor** impar que lo tumba.', r: 9, c: '9^2 + 4 = 85 = 5 \\cdot 17' }] },
      '$2^4 - 1 = 15$; el 6 no es múltiplo de 4; con 1, 3, 5 y 7 sale primo, pero $81 + 4 = 85$ no.', 'Prueba desde el más pequeño y revisa que cumpla la condición antes de mirar la conclusión.'),
    sol('El abogado: «si dos números suman par, los dos son pares». Búscale el caso que la tumba.', ['Con 3 y 5 la suma es [[8]]', 'La suma es [[par]] y ninguno de los dos es par', 'La afirmación es [[falsa]]'], ['impar', 'verdadera', '15'], 'Dos impares suman par: 3 + 5 = 8 tumba la frase.', 'Prueba con dos impares.'),
    err('Para tumbar «todo número primo es impar», Sofía escribe:', ['Hace falta un primo que sea par', 'El 9 es impar y no es primo', 'Entonces el 9 la tumba'], 2, ['El 2 es primo y par: ese la tumba', 'El 4 es par y la tumba', 'El 15 también la tumba'], 'El contraejemplo debe ser primo y par: el 2. El 9 ni siquiera cumple la condición.', '¿El 9 cumple la primera parte de la frase?'),
    opc('«Si el área de un rectángulo es 24, su perímetro es 20». ¿Cuál rectángulo la tumba?', ['6 por 4', '8 por 3', '5 por 5', '10 por 2'], 1, '8 × 3 tiene área 24 y perímetro 22. El de 6 × 4 la cumple; los otros no tienen área 24.', 'Debe tener área 24 y un perímetro distinto de 20.'),
  ]);

  // 3 · El expediente: datos que se encienden y se apagan; se mira cuántas respuestas siguen posibles.
  const l3 = leccion('icf-ma-argumenta-3', '¿Alcanza la información?', guion(
    ['¿Qué falta?', 'Antes de calcular, mira si los datos determinan una sola respuesta.'],
    ['¿Qué sobra?', 'Un enunciado puede traer datos que no hacen falta.'],
    ['Dos casos', 'Si con los mismos datos salen dos respuestas, no alcanza.'],
    ['Juntos o por separado', 'A veces un dato solo no alcanza, pero dos sí.']), [
    x('expediente-precios', 'Un cuaderno vale **x** y un lápiz **y** (en miles, enteros de 0 a 10). El expediente trae cuatro datos. Enciende **solo dos** que, juntos, dejen **un solo** par de precios.',
      { cartas: [{ t: 'x + y = 10', f: (a, b) => a + b === 10, l: [1, 1, 10] }, { t: 'x − y = 2', f: (a, b) => a - b === 2, l: [1, -1, 2] }, { t: '2x + 2y = 20', f: (a, b) => 2 * a + 2 * b === 20, l: [2, 2, 20] }, { t: 'x es par', f: a => a % 2 === 0 }],
        sol: [0, 1], varias: 2, ex: 'x', ey: 'y', bien: 'Las dos rectas se cruzan en (6, 4). Ojo: 2x + 2y = 20 dice lo mismo que x + y = 10, y con eso no se gana nada nuevo.' },
      '$x + y = 10$ con $x - y = 2$ deja solo $(6, 4)$; también $2x + 2y = 20$ con $x - y = 2$, porque es el mismo dato que $x + y = 10$.', 'Hay dos datos que dicen lo mismo con otras palabras: juntos no aportan nada. Busca dos rectas que se crucen en un solo punto.'),
    x('urna-dos-datos', 'Expediente de una urna: «hay **4** azules más que rojas» y «sacar roja tiene probabilidad **1 de 3**». Ninguno solo alcanza. Sube las palancas hasta la única urna que cumple los dos.',
      { mas: 4, num: 1, den: 3 },
      'Con probabilidad $\\tfrac13$ hay el doble de azules que de rojas: $2r = r + 4$, así que hay 4 rojas y 8 azules.', 'Si la roja sale 1 de cada 3, por cada roja hay dos azules; además las azules le llevan una ventaja fija.'),
    x('balancin-promedio', 'Datos: **5, 9 y 6**, y faltan **dos iguales**. El promedio de los cinco es **7**. Ponlos en la tabla y suelta el balancín: el promedio es su punto de equilibrio. Tienes **3** intentos.',
      { d: [5, 9, 6], m: 7 },
      'Los cinco suman $7 \\cdot 5 = 35$; los tres conocidos suman 20; faltan 15 entre dos: 7.5 cada uno.', 'El promedio por la cantidad de datos da lo que suman todos; quita lo que ya está y reparte entre los dos que faltan.'),
    x('varilla-extremos', 'Un triángulo tiene dos lados de **4** y **9**, y el tercero es un número **entero**. No se sabe cuánto mide, pero sí hasta dónde puede llegar: marca en la regla el **menor** y el **mayor** posibles.',
      { a: 4, b: 9 },
      'Debe ser mayor que $9 - 4 = 5$ y menor que $9 + 4 = 13$: de 6 a 12.', 'Si el tercer lado es muy largo, las dos varillas no alcanzan a tocarse; si es muy corto, el triángulo queda aplastado.'),
    x('edad-testigos', 'Testigo 1: «hace **4** años tenía **más de 12**». Testigo 2: «dentro de **3** años tendrá **menos de 21**». Cada pista sola deja muchas edades. Lleva la marca a la edad que cumple las dos.',
      { t1: ['«Hace 4 años tenía', 'más de 12»'], t2: ['«En 3 años tendrá', 'menos de 21»'], lo: 17, hi: 17 },
      '$e - 4 > 12$ da $e > 16$; $e + 3 < 21$ da $e < 18$: juntas solo dejan una edad.', 'Lleva cada pista al presente: a la primera súmale los años que pasaron y a la segunda quítale los que faltan.'),
    x('reparto-tapas', 'Ana y Beto recogieron **30** tapas entre los dos y Ana recogió **más** que Beto. No se sabe cuántas tiene cada uno. Corre la marca hasta el **menor** número de tapas que Ana tiene **con seguridad**.',
      { total: 30 },
      'Con 15 y 15 empatarían; para tener más, Ana necesita al menos 16. Puede tener más, pero 16 es seguro.', 'Imagina el reparto más parejo en que Ana todavía gana: si tuvieran lo mismo, no tendría más.'),
    x('archivo-extremo', 'Saca el cajón hasta el número extremo que pide cada caso y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Tres enteros positivos **distintos** suman **18**. El mayor vale, **como mucho**:', r: 15, c: '18 - (1 + 2) = 15' },
      { q: 'Cinco notas enteras de 1 a 5 tienen promedio **4.6**. La más baja vale, **como mínimo**:', r: 3, c: '23 - 4 \\cdot 5 = 3' },
      { q: 'Un triángulo tiene lados enteros de **7** y **11**. El tercero mide, **como mínimo**:', r: 5, c: '11 - 7 + 1 = 5' }] },
      'Los otros dos lo menos posible: 1 y 2; las otras cuatro notas en 5; y el tercer lado tiene que pasar de 4.', 'Lleva todo lo demás al extremo contrario y mira qué le queda al que preguntan.'),
    sol('«Juan y Ema tienen 20 años entre los dos». ¿Alcanza para saber la edad de Juan?', ['Si Juan tiene 8, Ema tiene [[12]]', 'Si Juan tiene 11, Ema tiene [[9]]', 'Salen varias respuestas: [[no alcanza]]'], ['alcanza', '20', '10'], 'Falta otro dato, como la diferencia entre las edades.', 'Prueba con dos edades distintas para Juan.'),
    err('Se quiere el área de un rectángulo de perímetro 18. Mateo responde:', ['La base y la altura suman 9', 'Pueden ser 4 y 5', 'El área es 20'], 2, ['Puede ser 20, 18 o 14: no alcanza', 'El área es 81', 'El área es 18'], '4 × 5 = 20, pero 6 × 3 = 18 y 7 × 2 = 14 también tienen perímetro 18: ese dato solo no alcanza.', '¿Hay otros rectángulos con el mismo perímetro?'),
    opc('Se quiere saber cuántas bolas rojas hay en una urna. Dato 1: hay 15 bolas. Dato 2: la probabilidad de roja es 2/5. Se puede responder:', ['Con el dato 1 solo', 'Con el dato 2 solo', 'Con los dos juntos', 'Ni con los dos'], 2, 'Con los dos: $15 \\cdot \\tfrac25 = 6$. Cada uno solo deja muchas urnas.', 'Prueba cada dato por separado con dos urnas distintas.'),
  ]);

  return mundo('icf-ma-argumenta', 'Validar Procedimientos', 'matematicas', [l1, l2, l3], [
    ['icf-ma-argumenta-1', 'El condicional solo se rompe en un caso.', play('rompe-promesa', 'Toca los casos en que la frase queda falsa', { rounds: [{ say: 'Si el número es múltiplo de 10, termina en 0', p: 'es múltiplo de 10', q: 'termina en 0', f: (p, q) => !p || q, want: false }] }, 'Solo se rompe si es múltiplo de 10 y no termina en 0.', { hint: 'Busca el caso en que se cumple lo primero y no lo segundo.' })],
    ['icf-ma-argumenta-1', 'Un procedimiento vale si cada paso se justifica.', play('despeja-x', 'Arma un procedimiento válido: aplica lo mismo a los dos lados', { rounds: [{ a: 5, b: -8, c: 27, cards: [['+', -8], ['+', 8], ['×', 0.2], ['×', 5]] }] }, 'Se suma 8: $5x = 35$. Se multiplica por 0.2: $x = 7$.', { hint: 'Cada paso vale si se hace lo mismo en los dos lados.' })],
    ['icf-ma-argumenta-1', '«Si… entonces» no va al revés.', opc('«Si un número es múltiplo de 12, es múltiplo de 4». Si un número no es múltiplo de 4, entonces:', ['Es múltiplo de 12', 'No es múltiplo de 12', 'No se sabe', 'Es múltiplo de 3'], 1, 'Si fuera de 12 sería de 4: al negar lo segundo se niega lo primero.', 'Devuélvete por la frase negando.')],
    ['icf-ma-argumenta-2', 'Para tumbar un «todos» basta uno.', play('contraejemplo', 'Toca la ficha que tumba la afirmación', { rounds: [{ claim: 'Todos los múltiplos de 5 de la caja son impares', items: [15, 35, 20, 25, 8], bad: x => x % 5 === 0 && x % 2 === 0 }] }, 'El 20 es múltiplo de 5 y es par; el 8 no es múltiplo de 5.', { hint: 'Debe ser múltiplo de 5 y no ser impar.' })],
    ['icf-ma-argumenta-2', '«Todas» cae con una sola que no cumpla.', play('niega-todos', 'Cambia lo menos posible para que la frase sea falsa', { rounds: [{ kind: 'ninguna', on: [false, false, false, false] }] }, 'Con una prendida, «ninguna está prendida» ya es falsa.', { hint: 'Busca el cambio más pequeño posible.' })],
    ['icf-ma-argumenta-2', 'El contraejemplo cumple la condición y falla la conclusión.', opc('«La suma de dos números es mayor que cada uno de ellos». La tumba la pareja:', ['4 y 7', '1 y 2', '10 y 10', '5 y −3'], 3, '$5 + (-3) = 2$, menor que 5.', 'Suma cada pareja y compara con los dos números.')],
    ['icf-ma-argumenta-3', 'Con el promedio y los demás datos, alcanza.', play('dato-faltante', 'Mueve el dato que falta hasta el promedio pedido', { rounds: [{ data: [10, null, 6, 13], mean: 9, hi: 15, step: 1 }] }, '$36 - 29 = 7$: con el promedio alcanza.', { hint: 'Multiplica el promedio por los cuatro datos.' })],
    ['icf-ma-argumenta-3', 'Con las pistas justas queda un solo acomodo.', play('descarta-casos', 'Tacha los acomodos que no cumplen las pistas', { rounds: [{ cands: [['A', 'B', 'C'], ['B', 'C', 'A'], ['C', 'A', 'B']], clues: [{ t: 'before', a: 'C', b: 'A', say: 'C va antes que A' }, { t: 'notAt', a: 'C', i: 0, say: 'C no es el primero' }] }] }, 'Las otras dos chocan con una pista: solo queda B, C, A.', { hint: 'Una pista basta para tachar un acomodo.' })],
    ['icf-ma-argumenta-3', 'Si salen dos respuestas, no alcanza.', opc('Se quiere saber la edad de Nora. ¿Cuál dato, solo, alcanza?', ['Es mayor que Luis', 'Hace 5 años tenía 14', 'Nació un martes', 'Su edad es un número par'], 1, 'Si hace 5 años tenía 14, hoy tiene 19.', 'Busca el único que da una sola edad.')],
  ]);
})());
