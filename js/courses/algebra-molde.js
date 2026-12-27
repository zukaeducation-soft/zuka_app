// Álgebra · ejercicios de las lecciones con el molde único (spec 2026-12-26-molde-unico). Va después de alg-practica-3.js y
// reemplaza los ejercicios de esas lecciones: conservan id, título, video y evaluación. Mundo hecho: Sucesiones y Series.
// Orden de cada lista: los juegos de las ideas, «caza-error», el juego en movimiento y la zona de examen.
const MOLDE = (() => {
  const { sol, err, opc, x } = ICF;
  // El primer fallo enseña (activoEn, js/exercises.js): `ejercicios` solo cambia la lista de la lección.
  const ejercicios = (id, ex) => {
    const l = COURSE_ALGEBRA.units.flatMap(u => u.lessons).find(q => q.id === id);
    if (!l) throw new Error(`MOLDE: no existe la lección ${id}`);
    l.ex = ex; l.molde = true;
  };
  return { ejercicios, sol, err, opc, x };
})();
{
  const { ejercicios, sol, err, opc, x } = MOLDE;

  ejercicios('alg-14', [
    x('sr-cerca', 'Una cerca empieza en el metro **5** y lleva un poste cada **4 m**. Clava el poste **9** en su metro.', { a: 5, d: 4, n: 9 },
      'Hasta el poste 9 hay 8 saltos de 4 m: $5 + 8 \\cdot 4 = 37$.', 'El primer poste ya está puesto. ¿Cuántos saltos faltan desde él hasta el que buscas?'),
    x('sr-escalera', 'Todos los peldaños suben lo mismo. El **tercero** está a **54 cm** y el **séptimo**, a **110 cm**. Pon el **primero** y el **décimo**.', { i: 3, hi: 54, j: 7, hj: 110 },
      'De 54 a 110 suben 56 cm en 4 saltos: 14 cada uno. El primero queda en $54 - 28 = 26$ y el décimo en $110 + 42 = 152$.', 'Entre los dos que conoces hay varios saltos iguales: reparte ahí lo que sube y luego avanza o devuélvete.'),
    x('sr-puerta', 'El primer farol va en el metro **4**. Debe quedar uno justo en la puerta del metro **22** y **el último** en la del **40**. Con más de **8 m** entre faroles la calle queda oscura, y solo tienes **10 faroles**.', { a: 4, m1: 22, m2: 40, dmax: 8, sol: { d: 6, n: 7 } },
      'Hay 18 m hasta la primera puerta y 36 hasta la segunda: saltos de 6 m caben justos en los dos. $36 \\div 6 = 6$ saltos, 7 faroles.', 'Busca una separación que quepa un número entero de veces en los dos tramos, y no olvides el farol de salida.'),
    x('sr-mareas', 'En la primera lectura el agua marca **84 cm** y en cada lectura baja **4 cm**. ¿En cuál llega a la marca de **48 cm**?', { a: 84, b: 4, m: 48 },
      'Aquí la diferencia es $-4$. Bajó 36 cm, que son 9 descensos: es la lectura 10.', 'Mira cuánto tiene que bajar en total y cuántos descensos son. La primera lectura es antes de bajar.'),
    err('Una progresión empieza en 7 y suma 4 cada vez. Halla el término 10.', ['$a_1 = 7$ y $d = 4$', 'Hasta el término 10 hay 10 saltos', 'Los saltos se multiplican por 4 y se suman a 7'], 1, ['Hasta el término 10 hay 9 saltos', 'Hasta el término 10 hay 11 saltos', 'Hasta el término 10 hay 7 saltos'], 'El primero no gasta salto: $7 + 9 \\cdot 4 = 43$.', 'Piensa cuántos saltos hay hasta el término 2.'),
    x('sr-canguro', 'Clava la bandera donde caerá cada huella. La **huella 1** es la de salida.', { tiros: [
      { q: 'Sale del metro **4** y salta **7 m**. Huella **6**.', a: 4, d: 7, n: 6, otro: { q: 'Sale del metro **3** y salta **8 m**. Huella **7**.', a: 3, d: 8, n: 7 } },
      { q: 'Sale del metro **10** y salta **5 m**. Huella **9**.', a: 10, d: 5, n: 9, otro: { q: 'Sale del metro **6** y salta **6 m**. Huella **8**.', a: 6, d: 6, n: 8 } },
      { q: 'Sale del metro **56** y salta **6 m hacia atrás**. Huella **8**.', a: 56, d: -6, n: 8, otro: { q: 'Sale del metro **58** y salta **9 m hacia atrás**. Huella **6**.', a: 58, d: -9, n: 6 } }] },
      'Siempre es la salida más los saltos, y los saltos son uno menos que la huella.', 'Resta uno al número de la huella: esos son los saltos que da el canguro.'),
    sol('En una progresión aritmética el término 4 es 19 y el 9 es 44. Halla el primero.', ['Del término 4 al 9 hay [[5]] saltos', 'La diferencia es $25 \\div 5 =$ [[5 por salto]]', 'Del 4 al 1 hay que devolver [[15]]', 'El primero es [[4]]'], ['6', '20', '9'], '$d = 5$ y $a_1 = 19 - 3 \\cdot 5 = 4$.', 'Reparte lo que cambió entre los saltos y luego devuélvete.'),
    opc('Las sillas de una fila llevan los números 8, 14, 20, 26… ¿Cuál de estos números lleva alguna silla?', ['52', '60', '68', '76'], 2, '$68 - 8 = 60$ y $60 \\div 6 = 10$ saltos justos: es la silla 11.', 'Réstale el primero y mira si lo que queda se reparte justo en saltos de 6.'),
  ]);

  ejercicios('alg-14b', [
    x('sr-nivela', 'Hay 6 filas de ladrillos: **4, 6, 8, 10, 12 y 14**. Arma un marco de **6 filas iguales** donde quepan todos, sin que sobre espacio.', { a: 4, d: 2, n: 6 },
      'El promedio de los extremos es $\\tfrac{4 + 14}{2} = 9$: seis filas de 9 son 54 ladrillos.', 'Junta la fila más corta con la más larga y repártelas en dos filas iguales.'),
    x('sr-abanico', 'Estos diez números van de **4 en 4**. El primero y el último ya están unidos. Une el **7** y el **15** con el que hace la **misma suma**.', { a: 3, d: 4, n: 10, i: 1, j: 3 },
      'Los extremos suman $3 + 39 = 42$. Lo mismo dan $7 + 35$ y $15 + 27$: cinco parejas de 42 son 210.', 'Si uno se corre un puesto desde un extremo, su pareja se corre un puesto desde el otro.'),
    x('sr-latas', 'Una pila de latas tiene **3** arriba, **15** en la fila de abajo y cada fila lleva **2 más**. Elige cuántas **filas** son y cuántas **latas** pedir para que no sobre ninguna.', { a: 3, z: 15, d: 2 },
      'De 3 a 15 hay 6 saltos: 7 filas. $\\tfrac{7 \\cdot (3 + 15)}{2} = 63$ latas.', 'Cuenta primero las filas con los saltos; después suma con la fila de arriba y la de abajo.'),
    x('sr-esquina', 'Con **1 + 3 + 5 + … + 15** baldosas puestas en escuadra se arma un cuadrado. Arrastra la esquina hasta su tamaño.', { u: 15 },
      'De 1 a 15 hay 8 impares: el cuadrado es de 8 por 8 y tiene 64 baldosas.', 'Cada impar agranda el lado en uno: cuenta cuántos impares hay en la suma.'),
    err('Suma $5 + 8 + 11 + \\cdots + 32$.', ['Son $27 \\div 3 = 9$ saltos', 'Hay 9 términos', 'Primero más último: $5 + 32 = 37$', 'Se multiplica por el número de términos y se toma la mitad'], 1, ['Hay 10 términos', 'Hay 8 términos', 'Hay 27 términos'], 'Los términos son uno más que los saltos: $\\tfrac{10 \\cdot 37}{2} = 185$.', 'Si das un solo salto, ¿cuántos términos hay?'),
    x('sr-bascula', 'Pon en la báscula el peso que equilibra cada pila. Cada caja pesa 1 kg.', { tiros: [
      { q: '**6 filas**: de **5** a **15** cajas.', a: 5, d: 2, n: 6, otro: { q: '**5 filas**: de **7** a **15** cajas.', a: 7, d: 2, n: 5 } },
      { q: '**5 filas**: de **3** a **15** cajas.', a: 3, d: 3, n: 5, otro: { q: '**5 filas**: de **2** a **18** cajas.', a: 2, d: 4, n: 5 } },
      { q: '**8 filas**: de **2** a **23** cajas.', a: 2, d: 3, n: 8, otro: { q: '**6 filas**: de **5** a **25** cajas.', a: 5, d: 4, n: 6 } }] },
      'El número de filas por la suma de los extremos, y la mitad.', 'Imagina otra pila igual volteada al lado: el rectángulo pesa el doble.'),
    sol('Una sala tiene 12 filas. La primera es de 10 sillas y cada una lleva 3 más. ¿Cuántas sillas son?', ['La última fila tiene $10 + 11 \\cdot 3 =$ [[43]]', 'Primera más última: [[53]]', 'Dos salas iguales tendrían [[636]]', 'La sala tiene [[318]] sillas'], ['46', '56', '330'], '$\\tfrac{12 \\cdot (10 + 43)}{2} = 318$.', 'Empieza por la última fila: hay un salto menos que filas.'),
    opc('¿Cuánto suman los números enteros del 1 al 40?', ['800', '1600', '1640', '820'], 3, '$\\tfrac{40 \\cdot 41}{2} = 820$.', 'Junta el primero con el último. ¿Cuántas parejas así hay?'),
  ]);

  ejercicios('alg-14c', [
    x('sr-ramas', 'De un tronco salen **2** ramas y en cada nivel cada rama se parte en **3**. Lleva la señal hasta las puntas que hay en el **nivel 4**.', { a: 2, r: 3, n: 4 },
      'Hasta el nivel 4 se multiplica tres veces: $2 \\cdot 3^3 = 54$.', 'En el primer nivel todavía no se ha partido nada: cuenta cuántas veces se multiplica desde ahí.'),
    x('sr-alcanza', 'Diseña una cadena de mensajes que empiece con **8 personas o menos**: en la **ronda 4** les debe llegar **justo a 40** personas.', { n: 4, m: 40, sol: { a: 5, r: 2 } },
      'Se multiplica 3 veces por lo mismo: $5 \\cdot 2^3 = 40$.', 'Prueba qué número multiplicado por sí mismo, tantas veces como saltos, divide justo a la meta.'),
    x('sr-mesa', 'Una lámpara se mece. El primer vaivén llega a **8** y la razón es $-\\tfrac12$. Pon los tres que siguen.', { a: 8, r: -0.5 },
      'Cada uno es el anterior por $-\\tfrac12$: $-4$, $2$ y $-1$.', 'El menos cambia de lado en cada paso y el medio lo hace más pequeño.'),
    x('sr-cuadros', 'Cuatro cuadros crecen con la **misma razón**. El primero mide **8 cm** y el último, **27 cm**. Ajusta los dos de en medio.', { w: [8, 12, 18, 27] },
      'De 8 a 27 se multiplica tres veces: $r^3 = \\tfrac{27}{8}$ y $r = \\tfrac32$. Quedan 12 y 18.', 'Busca una fracción que multiplicada tres veces por sí misma lleve del primero al último.'),
    err('El primer término es 3 y la razón es 2. Halla el término 5.', ['Hasta el término 5 hay 4 saltos', 'En cada salto se multiplica por 2', 'Los cuatro saltos multiplican por $4 \\cdot 2 = 8$'], 2, ['Los cuatro saltos multiplican por $2^4 = 16$', 'Los cuatro saltos multiplican por $4^2 + 2 = 18$', 'Los cuatro saltos multiplican por $2 + 4 = 6$'], 'Multiplicar cuatro veces es una potencia: $3 \\cdot 16 = 48$.', 'Escribe los cuatro saltos uno por uno: por dos, por dos…'),
    x('sr-aro', 'Pon el aro a la altura del bote que se pide. En cada bote la pelota sube la misma fracción.', { tiros: [
      { q: 'Cae de **80 cm** y sube **la mitad** cada vez. **Bote 3**.', h: 80, p: 1, q2: 2, n: 3, otro: { q: 'Cae de **40 cm** y sube **la mitad** cada vez. **Bote 2**.', h: 40, p: 1, q2: 2, n: 2 } },
      { q: 'Cae de **45 cm** y sube **dos tercios** cada vez. **Bote 2**.', h: 45, p: 2, q2: 3, n: 2, otro: { q: 'Cae de **45 cm** y sube **un tercio** cada vez. **Bote 2**.', h: 45, p: 1, q2: 3, n: 2 } },
      { q: 'Cae de **80 cm** y sube **tres cuartos** cada vez. **Bote 2**.', h: 80, p: 3, q2: 4, n: 2, otro: { q: 'Cae de **80 cm** y sube **un cuarto** cada vez. **Bote 2**.', h: 80, p: 1, q2: 4, n: 2 } }] },
      'La altura inicial por la fracción, tantas veces como botes.', 'Aquí la caída no es un bote: cuenta uno por cada vez que toca el piso.'),
    sol('En una progresión geométrica de términos positivos, el segundo es 12 y el cuarto, 108. Halla el primero.', ['Del segundo al cuarto se multiplica por $108 \\div 12 =$ [[9]]', 'Son dos saltos: la razón es [[3]]', 'El primero es $12 \\div 3 =$ [[4]]'], ['4.5', '36', '48'], '$r^2 = 9$, $r = 3$ y $a_1 = 4$.', 'Cuenta los saltos entre los dos que conoces: ese es el exponente.'),
    opc('Un cultivo de 200 bacterias se triplica cada hora. ¿Qué expresión da las que hay después de $t$ horas?', ['$200 + 3t$', '$200 \\cdot 3^t$', '$600 \\cdot t$', '$200^{3t}$'], 1, 'Cada hora multiplica por 3: en $t$ horas, $t$ veces.', 'Escribe las de la hora 1 y las de la hora 2 y mira qué se repite.'),
  ]);

  ejercicios('alg-14d', [
    x('sr-bloques', 'S = 3 + 6 + 12 + 24 + 48 y debajo está **2S**. Al hacer **2S − S**, señala el número que **queda** y el que **se resta**.', { a: 3, r: 2, n: 5 },
      'Los de en medio están en las dos filas y se van: $S = 96 - 3 = 93$.', 'Mira columna por columna: si un número está arriba y abajo, desaparece al restar.'),
    x('sr-tanque', 'Un tanque de **93 litros** se llena así: cada día se echa **el doble** que el anterior. Elige los litros del **primer día** (máximo 8) y los **días** para llenarlo justo.', { V: 93, sol: { a: 3, n: 5 } },
      '$3 + 6 + 12 + 24 + 48 = 3 \\cdot (2^5 - 1) = 93$.', 'Empezando con un litro, en total entran 1, 3, 7, 15, 31… Busca cuál de esos divide a la capacidad.'),
    x('sr-rana', 'Una rana salta **6 m** y cada salto es $\\tfrac23$ del anterior. Clava la bandera donde **terminaría** si saltara para siempre.', { a: 6, p: 2, q: 3 },
      '$\\tfrac{6}{1 - \\tfrac23} = 6 \\div \\tfrac13 = 18$ m.', 'Después del primer salto queda una copia encogida de todo el recorrido. ¿Qué parte del total es ese primer salto?'),
    x('sr-segundo-salto', 'El primer salto es de **12 m** y todos juntos, sin parar nunca, deben llegar a los **16 m**. Elige hasta dónde llega el **segundo salto**.', { a: 12, T: 16 },
      '$12 = 16 \\cdot (1 - r)$, así que $r = \\tfrac14$ y el segundo salto es de 3 m.', 'El primer salto es una parte del total; la razón es la parte que falta.'),
    err('Halla la suma infinita $2 + 3 + 4.5 + 6.75 + \\cdots$', ['El primer término es 2', 'La razón es $3 \\div 2 = 1.5$', 'La suma es $\\tfrac{2}{1 - 1.5} = -4$'], 2, ['No hay suma: la razón es mayor que 1 y los términos crecen', 'La suma es 4, sin el signo', 'La suma es $\\tfrac{2}{1 + 1.5} = 0.8$'], 'La fórmula solo vale si $|r| < 1$. Aquí los pedazos crecen y nunca se detiene.', '¿Tiene sentido que números positivos sumen algo negativo?'),
    x('sr-pintura', 'Cada día se pinta un pedazo más pequeño, sin parar nunca. Pon la cinta donde se **detendrá** la pintura.', { tiros: [
      { q: 'Primero $\\tfrac14$ de la pared; cada pedazo es $\\tfrac14$ del anterior.', a: 1, b: 4, p: 1, q2: 4, otro: { q: 'Primero $\\tfrac16$ de la pared; cada pedazo es $\\tfrac13$ del anterior.', a: 1, b: 6, p: 1, q2: 3 } },
      { q: 'Primero $\\tfrac12$ de la pared; cada pedazo es $\\tfrac17$ del anterior.', a: 1, b: 2, p: 1, q2: 7, otro: { q: 'Primero $\\tfrac12$ de la pared; cada pedazo es $\\tfrac14$ del anterior.', a: 1, b: 2, p: 1, q2: 4 } },
      { q: 'Primero $\\tfrac{5}{12}$ de la pared; cada pedazo es $\\tfrac12$ del anterior.', a: 5, b: 12, p: 1, q2: 2, otro: { q: 'Primero $\\tfrac38$ de la pared; cada pedazo es $\\tfrac12$ del anterior.', a: 3, b: 8, p: 1, q2: 2 } }] },
      'El primer pedazo dividido entre lo que le falta a la razón para llegar a 1.', 'Réstale la razón a 1 y divide el primer pedazo entre eso.'),
    sol('Escribe $0.4545\\ldots$ como fracción.', ['El primer pedazo es [[0.45]]', 'La razón es [[0.01]]', 'La suma es $\\tfrac{0.45}{0.99}$, que es 45 sobre [[99]]', 'Simplificada queda 5 sobre [[11]]'], ['0.1', '100', '9'], '$\\tfrac{45}{99} = \\tfrac{5}{11}$.', 'Parte el decimal en bloques de dos cifras: cada bloque vale cien veces menos.'),
    opc('Una suma geométrica infinita da 20 y su primer término es 15. ¿Cuál es la razón?', ['$\\tfrac14$', '$\\tfrac34$', '$\\tfrac43$', '$5$'], 0, '$20 = \\tfrac{15}{1 - r}$: $1 - r = \\tfrac34$ y $r = \\tfrac14$.', '¿Qué parte del total es el primer término?'),
  ]);

  ejercicios('alg-15', [
    x('sr-limites', 'La receta es **3k + 1**. Mueve los topes para que la Σ escriba esta suma.', { c: 3, d: 1, lo: 3, hi: 6 },
      'Con $k = 3$ da 10 y con $k = 6$ da 19: son cuatro sumandos.', 'Busca qué número hay que poner en la receta para obtener el primer sumando, y luego el último.'),
    x('sr-receta', 'Las torres miden **7, 12, 17 y 22**. Encuentra la receta: cuántos cubos **por cada k** y cuántos **fijos**.', { c: 5, d: 2 },
      'Crecen de a 5, así que va $5k$; con $k = 1$ faltan 2 para llegar a 7: $5k + 2$.', 'Lo que crece de una torre a la siguiente es lo que se repite con k.'),
    x('sr-dos-partes', 'Parte $\\sum_{k=1}^{8} (3k + 4)$ en dos y llena cada frasco con lo que aporta su parte.', { c: 3, d: 4, n: 8, pa: 6, pb: 4 },
      '$3 \\cdot 36 = 108$ y $8 \\cdot 4 = 32$: en total, 140.', 'La parte fija se suma en cada torre. Para la otra, suma primero los números del 1 al último.'),
    x('sr-repisa', '¿Cuántos libros distintos hay que poner para que se puedan ordenar de **120 maneras**?', { m: 120, n: 5 },
      '$1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 = 5! = 120$.', 'Al llegar un libro nuevo se multiplica por los lugares donde puede ir. Ve multiplicando desde uno.'),
    err('Halla $\\sum_{k=2}^{9} 6$.', ['No hay $k$ en la receta: siempre se suma 6', 'De 2 a 9 hay $9 - 2 = 7$ sumandos', 'Se multiplica 6 por el número de sumandos'], 1, ['De 2 a 9 hay $9 - 2 + 1 = 8$ sumandos', 'De 2 a 9 hay 9 sumandos', 'De 2 a 9 hay 1 sumando'], 'Se cuentan los dos extremos: $8 \\cdot 6 = 48$.', 'Cuéntalos con los dedos: 2, 3, 4…'),
    x('sr-apila', 'Pon la raya donde llegará la torre al apilar **todos** los sumandos.', { tiros: [
      { q: 'La k va de **1 a 4** y la receta es **k²**.', f: 'cua', lo: 1, hi: 4, tx: 'k²', otro: { q: 'La k va de **1 a 3** y la receta es **k²**.', f: 'cua', lo: 1, hi: 3, tx: 'k²' } },
      { q: 'La k va de **2 a 5** y la receta es siempre **7**.', c: 0, d: 7, lo: 2, hi: 5, tx: '7', otro: { q: 'La k va de **3 a 7** y la receta es siempre **4**.', c: 0, d: 4, lo: 3, hi: 7, tx: '4' } },
      { q: 'La k va de **3 a 5** y la receta es **2k + 1**.', c: 2, d: 1, lo: 3, hi: 5, tx: '2k + 1', otro: { q: 'La k va de **2 a 5** y la receta es **2k**.', c: 2, d: 0, lo: 2, hi: 5, tx: '2k' } }] },
      'Un sumando por cada k, desde la de abajo hasta la de arriba.', 'Escribe lo que da la receta con cada k y suma todo, sin saltarte los extremos.'),
    sol('Halla $\\sum_{k=1}^{10} (2k + 3)$.', ['Se parte: $2\\sum k$ más diez veces [[3]]', 'De 1 a 10 suman [[55]]', 'La primera parte da [[110]]', 'El total es [[140]]'], ['10', '113', '65'], '$2 \\cdot 55 + 10 \\cdot 3 = 140$.', 'Saca el 2, suma los números del 1 al 10 y cuenta cuántas veces va el fijo.'),
    opc('¿Cuánto da $\\sum_{k=1}^{9} \\left(\\tfrac1k - \\tfrac{1}{k+1}\\right)$?', ['$\\tfrac{1}{10}$', '$\\tfrac89$', '$\\tfrac{9}{10}$', '$1$'], 2, 'Todo lo de en medio se cancela: $1 - \\tfrac{1}{10} = \\tfrac{9}{10}$.', 'Escribe los dos primeros pedazos y mira qué se borra.'),
  ]);
}
