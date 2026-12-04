// Preicfes · Matemáticas · mundo 6 «Triángulos y Semejanza» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  // El taller de Iván: paredes paralelas, cables, papel, tejados, varillas, un robot y una tijera.
  const l1 = leccion('icf-ma-forma-1', 'Ángulos y desigualdad triangular', guion(
    ['Media vuelta', 'Dos ángulos vecinos sobre una recta suman 180°. Los opuestos por el vértice son iguales.'],
    ['Paralelas', 'Una recta que cruza dos paralelas repite los mismos ángulos.'],
    ['Triángulo', 'Los tres ángulos suman 180°; el exterior vale los dos interiores lejanos.'],
    ['¿Cierra?', 'Cada lado debe ser menor que la suma de los otros dos.']), [
    x('zigzag-paralelas', 'Iván lanza una bola entre dos paredes **paralelas**: sale del suelo, rebota arriba, luego abajo, y en el tercer tramo debe caer en el hueco de la pared de arriba. Gira la mira y lánzala; tienes pocos intentos.', { g: 40 },
      'Entre paralelas los ángulos alternos son iguales: en cada rebote la bola sale con el mismo ángulo y los tres tramos avanzan lo mismo. Con 40° el tercer tramo termina justo en el hueco.',
      'No pruebes al azar: mira dónde cayó tu primer intento. Como el ángulo se repite en cada rebote, si el primer tramo es corto, los tres lo son.'),
    x('gancho-paralelas', 'Un cable baja de una viga y sube a otra **paralela**; el gancho cuelga donde se dobla. El gancho debe abrir **100°** y el tramo de arriba debe inclinarse **20° más** que el de abajo. Gira los dos tramos.', { giro: 100, dif: 20 },
      'Una paralela por el gancho parte su ángulo en dos alternos: arriba + abajo = 100° y arriba − abajo = 20°. Arriba 60° y abajo 40°.',
      'Imagina una tercera viga paralela que pasa por el gancho: parte el ángulo del gancho en dos trozos, y cada trozo es igual a uno de los ángulos de las vigas.'),
    x('esquinas-rotas', 'Iván recorta un triángulo de papel y luego le rasga las tres esquinas. Mueve la punta para que forme un **ángulo recto** y las dos esquinas de abajo queden **iguales**. Al comprobar, las tres esquinas se juntan sobre una recta.', { c: 90 },
      'Las tres esquinas juntas llenan media vuelta, 180°. Si la punta usa 90°, a las de abajo les quedan 90° entre las dos: 45° cada una. La punta queda sobre la mitad de la base, tan alta como media base.',
      'Lo que la punta no usa de la media vuelta se reparte entre las dos esquinas de abajo. Para que sean iguales, la punta debe quedar justo sobre la mitad de la base.'),
    x('viga-tejado', 'La punta de un tejado corre por una viga paralela al piso; la base mide **13 m**. El ángulo **exterior** en B (por fuera, junto al piso) debe ser el **doble** del ángulo en A. Corre la punta hasta allí.', { ab: 13, h: 12 },
      'El exterior en B vale A + C, los dos interiores que no lo tocan. Si es el doble de A, entonces C = A, y con dos ángulos iguales los lados de enfrente también lo son: la viga inclinada mide 13 m, como la base.',
      'Escribe el exterior en B como la suma de los dos ángulos que no lo tocan y compáralo con dos veces A: ¿qué tienen que cumplir la punta y A?'),
    x('compas-cierra', 'Iván arma un marco triangular con una base de **11** y una varilla de **5**; la tercera la puede cortar. Busca la varilla **más corta** (en unidades enteras) con la que el marco todavía cierra. Al lanzar, las dos varillas giran como un compás.', { a: 5, c: 11 },
      'Para cerrar, las dos que giran deben sumar más que la base: 5 + x > 11, o sea x > 6. La más corta entera es 7; con 6 se acuestan sobre la base y queda una línea.',
      'Si fallas, mira el hueco que quedó arriba: ¿cuánto les faltó a las dos varillas juntas para pasar el largo de la base?'),
    x('brazo-alcance', 'El brazo de un robot tiene un tramo de **7** y otro de **5**, y el codo nunca queda del todo estirado ni del todo plegado. Pon la caja dorada en el punto **más cercano** y la azul en el **más lejano** (enteros) que la mano alcanza.', { a: 7, b: 5 },
      'Hombro, codo y mano forman un triángulo: la mano queda a más de 7 − 5 = 2 y a menos de 7 + 5 = 12. Los enteros posibles van de 3 a 11.',
      'Si el codo se plegara del todo, la mano quedaría a la resta de los tramos; si se estirara, a la suma. Ninguno de esos dos extremos vale.'),
    x('tijera-papel', 'Abre la tijera con el asa de arriba a la derecha hasta que el ángulo marcado mida lo pedido, y suéltala para cortar. Puedes fallar **una** vez.', { tiros: [
      { q: 'El ángulo de abajo a la izquierda (el de enfrente) debe medir **50°**.', esq: 'BL', mide: 50, g: 50 },
      { q: 'El ángulo de arriba a la izquierda (el vecino) debe medir **125°**.', esq: 'TL', mide: 125, g: 55 },
      { q: 'El ángulo de abajo a la derecha (el otro vecino) debe medir **75°**.', esq: 'BR', mide: 75, g: 105 }] },
      'El de enfrente es igual: 50°. Los vecinos completan media vuelta: 180° − 125° = 55° y 180° − 75° = 105°.',
      'Las dos hojas forman una X: los ángulos de enfrente son iguales y los que comparten una hoja suman media vuelta.'),
    sol('En un triángulo isósceles, el ángulo desigual mide el doble de cada uno de los otros. ¿Cuánto miden?', ['Son $1 + 1 + 2 =$ [[4]] partes iguales', 'Cada parte mide [[45]]°', 'El desigual mide [[90]]°'], ['3', '60', '120'], 'Cuatro partes en 180°: 45, 45 y 90.', 'Cuenta en cuántas partes iguales se reparten los 180°.'),
    err('Con varillas de 3, 5 y 9 cm, ¿se arma un triángulo?', ['El lado mayor mide 9', 'Los otros dos suman $3 + 5 = 8$', 'Como 9 es mayor que 8, sí se arma'], 2, ['Como 9 es mayor que 8, no cierra', 'Como 9 es mayor que 3, sí se arma', 'Como 8 es mayor que 5, sí se arma'], 'Las dos cortas juntas no alcanzan a la larga.', '¿Las dos varillas cortas alcanzan a tocarse sobre la larga?'),
    opc('Dos caminos paralelos son cruzados por una carretera. Uno de los ángulos mide 125°. Los ángulos que NO miden 125° miden:', ['35°', '55°', '65°', '125°'], 1, '$180^\\circ - 125^\\circ = 55^\\circ$: son los vecinos.', 'En cada cruce hay dos medidas que suman media vuelta.'),
  ]);

  const l2 = leccion('icf-ma-forma-2', 'Pitágoras', guion(
    ['Cuadrados', 'En un triángulo rectángulo, el cuadrado de la hipotenusa vale los cuadrados de los catetos juntos.'],
    ['Falta un lado', 'Para la hipotenusa se suma; para un cateto se resta.'],
    ['Familias', '3-4-5, 5-12-13, 8-15-17 y sus múltiplos.'],
    ['En la vida', 'Diagonales, escaleras, atajos y alturas.']), [
    x('cuadrados-vivos', 'Estira los dos catetos hasta que el cuadrado de la **hipotenusa** valga **80**.', { c2: 80, sol: [4, 8], varias: 2 },
      '$4^2 + 8^2 = 16 + 64 = 80$: la hipotenusa mide $\\sqrt{80}$, casi 8.9.', 'Haz la lista de los cuadrados (1, 4, 9, 16…) y busca dos que juntos den lo pedido.'),
    x('llena-cuadrado', 'La hipotenusa mide **26** y un cateto, **24**: su cuadrado ya está dentro del grande. Estira el cuadrado del **otro cateto** hasta el tamaño que llena el grande justo, sin huecos y sin rebosar.', { c: 26, a: 24, max: 16 },
      '$26^2 - 24^2 = 676 - 576 = 100 = 10^2$: el otro cateto mide 10.', 'Al cuadrado grande quítale lo que ya entró: lo que falta es el cuadrado del otro cateto.'),
    x('apoya-escalera', 'Una escalera de **25 m** debe llegar justo a una ventana que está a **20 m** del suelo. Arrastra el pie de la escalera hasta donde debe ir.', { L: 25, h: 20, ini: 8, min: 5, u: 8 },
      '$25^2 - 20^2 = 625 - 400 = 225 = 15^2$: el pie va a 15 m de la pared.', 'La escalera es la hipotenusa: para hallar un cateto, los cuadrados se restan.'),
    x('cierra-escuadra', 'Un carpintero une una tabla de **10 m** con una de **7.5 m** y quiere que formen un **ángulo recto**, pero no tiene escuadra: solo la cinta que mide el tercer lado. Gira la tabla corta.', { a: 10, b: 7.5 },
      'Si la esquina es recta, la cinta mide $\\sqrt{100 + 56.25} = \\sqrt{156.25} = 12.5$. Con cualquier otro ángulo marca otra cosa.', 'Calcula cuánto mediría la hipotenusa con esos dos catetos y busca esa medida en la cinta.'),
    x('sube-cumbrera', 'Un techo de dos aguas tiene **32 m** de base y dos vigas iguales de **34 m**. Sube la punta hasta la altura que debe tener.', { base: 32, L: 34, max: 33, u: 5.5 },
      'La altura parte la base en dos de 16: $34^2 - 16^2 = 1156 - 256 = 900$, y la altura es 30 m.', 'La altura cae en la mitad de la base y arma dos triángulos rectángulos: mira uno solo.'),
    x('cuerda-diez', 'Arrastra el punto hasta que quede exactamente a **5** cuadros de A en línea recta, pero en diagonal: ni en su fila ni en su columna.', { d: 5, sol: [3, 4], varias: 2 },
      'Con 3 hacia un lado y 4 hacia el otro: $9 + 16 = 25 = 5^2$.', 'Busca dos catetos enteros cuyos cuadrados sumen el cuadrado de la distancia pedida.'),
    x('encaja-viga', 'Saca la cinta hasta el largo del lado que falta y suéltala. Puedes fallar **una** vez.', { tiros: [
      { q: 'Catetos **12** y **16**: falta la hipotenusa.', a: 12, b: 16, c: 20, falta: 'c' },
      { q: 'Hipotenusa **30** y un cateto **18**: falta el otro cateto.', a: 24, b: 18, c: 30, falta: 'a' },
      { q: 'Hipotenusa **25** y un cateto **24**: falta el otro cateto.', a: 24, b: 7, c: 25, falta: 'b' }] },
      '$144 + 256 = 20^2$; $900 - 324 = 24^2$; $625 - 576 = 7^2$.', 'Si falta la hipotenusa, se suman los cuadrados; si falta un cateto, se restan.'),
    sol('Ana camina 9 cuadras al norte y 12 al oriente. ¿Cuánto ahorra si va en línea recta?', ['Por las calles camina [[21]] cuadras', 'En línea recta son [[15]]', 'Ahorra [[6]] cuadras'], ['225', '3', '25'], '$81 + 144 = 225 = 15^2$; $21 - 15 = 6$.', 'El atajo es la hipotenusa de los dos recorridos.'),
    err('Una escalera de 10 m se apoya con el pie a 6 m de la pared. ¿A qué altura llega?', ['La escalera es la hipotenusa', 'La altura es un cateto', 'Altura: $\\sqrt{100 + 36} \\approx 11.7$ m'], 2, ['Altura: $\\sqrt{100 - 36} = 8$ m', 'Altura: $10 - 6 = 4$ m', 'Altura: $10 + 6 = 16$ m'], 'Para un cateto se restan los cuadrados: 8 m. No puede llegar más alto que su largo.', '¿Puede la altura ser mayor que la escalera?'),
    opc('Un televisor de 80 cm de ancho y 60 cm de alto tiene una diagonal de:', ['140 cm', '20 cm', '70 cm', '100 cm'], 3, '$6\\,400 + 3\\,600 = 10\\,000 = 100^2$.', 'Reconoce la familia 3-4-5.'),
  ]);

  // La ciudad de las sombras: Luna, la fotógrafa, mide lo que no alcanza con sombras, cuerdas, copias y una linterna.
  const l3 = leccion('icf-ma-forma-3', 'Tales y semejanza', guion(
    ['Misma forma', 'Dos figuras son semejantes si tienen los mismos ángulos y sus lados crecen por el mismo número.'],
    ['Sombras', 'A la misma hora, altura y sombra forman triángulos semejantes.'],
    ['Paralelas que cortan', 'Parten dos rectas en trozos proporcionales.'],
    ['Al escalar', 'Los lados crecen por k; el área, por k²; el volumen, por k³.']), [
    x('sol-dos-sombras', 'Luna, la fotógrafa, quiere saber cuánto mide un árbol con la copa metida en la niebla. Tiene un palo de **2 m**. Mueve el sol (cambian las dos sombras a la vez), sube la bandera hasta la altura de la copa y lanza: el viento se lleva la niebla.', { palo: 2, H: 14 },
      'A la misma hora, altura y sombra guardan la misma razón en el palo y en el árbol. Cuando la sombra del palo mide lo mismo que el palo, la del árbol mide lo mismo que el árbol: 14 m. A cualquier otra hora la cuenta da igual.',
      'Escoge la hora en que la sombra del palo es más fácil de comparar con el palo, y compara de la misma manera la sombra del árbol.'),
    x('nudo-tales', 'Tres repisas **paralelas** cortan dos cuerdas. En la de la izquierda dejan un tramo de **4** arriba y otro de **6** abajo. La de la derecha mide **15** y está estirada abajo: pon el nudo donde la cortará la repisa del medio.', { a: 4, b: 6, total: 15 },
      'Tales: las paralelas parten las dos cuerdas en la misma proporción. El tramo de arriba es 4 de 10, dos quintos; dos quintos de 15 son 6.',
      'Mira qué parte de la cuerda de la izquierda ocupa el tramo de arriba y toma esa misma parte de la cuerda de la derecha.'),
    x('corta-paralela', 'Una carpa triangular tiene un lado de **10** y una base de **15**. Una barra **paralela** a la base debe medir **6**. Córrela por el lado hasta su lugar; su largo se ve al comprobar.', { lado: 10, base: 15, barra: 6 },
      'La barra corta arriba un triángulo semejante al grande: barra entre base es igual a distancia desde la punta entre lado. 6/15 = 2/5, y dos quintos de 10 son 4.',
      'El triángulo pequeño de arriba es una copia del grande: busca por cuánto se achicó la base y aplica lo mismo al lado, contando desde la punta.'),
    x('copia-baldosas', 'Un mosaico de 3 por 2 baldosas se copia más grande, sin deformarlo y con baldosas del **mismo tamaño**. La copia debe gastar **54** baldosas. Estira la copia por su esquina.', { w: 3, h: 2, n: 54 },
      '54 entre 6 es 9: lo cubierto creció 9 veces. El área crece por el factor dos veces (k · k), así que el lado creció por 3.',
      'Primero mira cuántas veces más baldosas gasta la copia; luego piensa qué número multiplicado por sí mismo da eso.'),
    x('maqueta-tanque', 'La maqueta de un tanque guarda **3 L**. El tanque real es una copia ampliada de la maqueta. Usando la maqueta como balde, le echarán **81 L** al tanque real, que deben llenarlo justo. Estira el tanque real y lánzalo.', { litros: 3, meta: 81 },
      'El volumen crece por k · k · k. 81 entre 3 es 27, y 3 · 3 · 3 = 27: el lado del tanque es 3 veces el de la maqueta.',
      'Lo que guarda un tanque crece en tres direcciones a la vez: divide los litros y busca qué número, multiplicado tres veces por sí mismo, da eso.'),
    x('linterna-pared', 'Una linterna está a **10** pasos de la pared. La sombra de la figura de cartón debe salir **5 veces** más alta que la figura y llenar el marco. Corre la figura por el riel y enciende.', { D: 10, veces: 5 },
      'La sombra crece tantas veces como la pared está más lejos que la figura (una homotecia con centro en la linterna): 10 entre la distancia debe dar 5, así que la figura va a 2 pasos.',
      'Si la figura está en la mitad del camino, la sombra sale del doble. Piensa dónde la pared queda tantas veces más lejos como pide el marco.'),
    x('sube-torre', 'A la misma hora, un palo y una torre dan sombra. Sube la torre hasta su altura real y suéltala: el rayo de sol la mide. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un palo de **2 m** da **3 m** de sombra; la torre da **21 m**.', hp: 2, sp: 3, st: 21, h: 14 },
      { q: 'Un palo de **1.5 m** da **1 m** de sombra; la torre da **10 m**.', hp: 1.5, sp: 1, st: 10, h: 15 },
      { q: 'Un palo de **4 m** da **5 m** de sombra; la torre da **20 m**.', hp: 4, sp: 5, st: 20, h: 16 }] },
      'Altura entre sombra es igual en el palo y en la torre: 21 · 2/3 = 14; 10 · 1.5 = 15; 20 · 4/5 = 16.',
      'Halla cuántas veces cabe la sombra del palo en la de la torre y aplica ese mismo número a la altura del palo.'),
    sol('Un triángulo de lados 6, 8 y 10 es semejante a otro cuyo lado menor mide 15. ¿Cuánto mide su perímetro?', ['El factor es $15 \\div 6 =$ [[2.5]]', 'El perímetro del pequeño es [[24]]', 'El del grande es [[60]]'], ['9', '33', '150'], 'El perímetro también crece por 2.5: $24 \\cdot 2.5 = 60$.', 'El perímetro es un largo: crece por el mismo factor.'),
    err('Una maqueta $1 : 10$ de un tanque tiene 3 litros de capacidad. ¿Cuántos tiene el tanque real?', ['Los largos crecen por 10', 'La capacidad es un volumen', 'El tanque tiene $3 \\cdot 10 = 30$ litros'], 2, ['El tanque tiene $3 \\cdot 1\\,000 = 3\\,000$ litros', 'El tanque tiene $3 \\cdot 100 = 300$ litros', 'El tanque tiene $3 + 10 = 13$ litros'], 'El volumen crece por $10^3 = 1\\,000$.', '¿Cuántas medidas crecen cuando se trata de un volumen?'),
    opc('Dos rectángulos son semejantes. El primero mide 4 por 10 y el segundo tiene 6 de ancho (el lado menor). Su largo es:', ['12', '15', '24', '14'], 1, 'El factor es 1.5: $10 \\cdot 1.5 = 15$.', 'Divide los anchos para hallar el factor.'),
  ]);

  // El farero: rampas, toboganes, el haz de su faro, una azotea, la noria del puerto, una cometa y la grúa del muelle.
  const l4 = leccion('icf-ma-forma-4', 'Razones trigonométricas', guion(
    ['Tres lados, un ángulo', 'Desde θ: el opuesto queda enfrente, el adyacente al lado y la hipotenusa frente al ángulo recto.'],
    ['Seno, coseno y tangente', 'sen = op/hip, cos = ady/hip, tan = op/ady.'],
    ['Solo importa el ángulo', 'En triángulos semejantes la razón es la misma.'],
    ['Medir sin llegar', 'Con un ángulo y una distancia se halla una altura.']), [
    x('rampa-seno', 'El farero arma una rampa para subir botes. Debe medir **13 m** y el seno de su ángulo con el piso debe ser $\\tfrac{5}{13}$. Arrastra la punta por la cuadrícula (cada cuadro, 1 m).', { L: 13, op: 5 },
      'El seno es lo que sube entre lo que mide la rampa: 5/13 con una rampa de 13 m quiere decir subir 5 m. Por Pitágoras avanza $\\sqrt{169 - 25} = 12$ m.',
      'Primero decide cuánto debe subir una rampa de ese largo para tener ese seno; luego busca el avance con el que el largo queda justo.'),
    x('tobogan-gemelo', 'Un tobogán pequeño sube **3 m** con una rampa de **5 m**. El grande tiene el **mismo ángulo** y debe subir **9 m**. Estira su rampa; su altura se ve al comprobar.', { sube: 3, rampa: 5, alto: 9 },
      'Mismo ángulo, mismo seno: 3/5 = 9/L, así que L = 15 m. El tobogán grande es una copia tres veces mayor del pequeño.',
      'Con el mismo ángulo, lo que sube entre la rampa vale lo mismo en los dos toboganes: mira cuántas veces más alto es el grande.'),
    x('faro-haz', 'El faro está a **20 m** sobre el mar y el barco, a **34.6 m** de su pie. Baja el haz hasta alumbrar el barco y enciéndelo ($\\sqrt3 \\approx 1.73$). Cada intento deja su rastro.', { h: 20, d: 34.6, g: 30 },
      'Desde el barco, la tangente es 20 entre 34.6 ≈ 0.58 = 1/√3, la de 30°. El haz baja con ese mismo ángulo, porque son alternos entre la horizontal del faro y el mar.',
      'Usa los rastros: cada uno dice si te pasaste o te quedaste corto. Y compara la altura con la distancia: ¿qué ángulo notable tiene esa tangente?'),
    x('ojos-azotea', 'Sofía quiere ver el borde de una azotea de **21.5 m** con la mirada a **45°**. Sus ojos están a **1.5 m** del suelo. Llévala hasta el punto justo.', { H: 21.5, ojos: 1.5 },
      'La mirada sale de los ojos: arriba de ellos faltan 21.5 − 1.5 = 20 m. A 45° la tangente es 1, así que Sofía debe estar a 20 m del edificio.',
      'A 45° la mirada sube lo mismo que avanza. Pero no sale del suelo: mide la altura que falta desde los ojos.'),
    x('noria-seno', 'Una noria de **20 m** de radio gira al revés del reloj. Escoge la cabina que, al arrancar, está **10 m por encima del eje** y **va bajando**. Ponla a andar y mira la onda de su altura.', { r: 20, h: 10 },
      'La altura sobre el eje es 20 · sen θ. Para 10, sen θ = 1/2, que pasa en 30° y en 150°. En 30° la cabina sube; en 150°, del lado izquierdo, baja.',
      'Hay dos cabinas a esa altura, una a cada lado de la rueda. Fíjate hacia dónde gira la noria para saber cuál de las dos va hacia abajo.'),
    x('cometa-cuerda', 'Una cometa tiene **30 m** de cuerda tensa. El punto del suelo justo debajo de ella debe quedar a **15 m** de la mano. Inclina la cuerda; esa distancia se ve al comprobar.', { L: 30, d: 15 },
      'La distancia por el suelo es el lado que toca al ángulo: cos θ = 15/30 = 1/2, y eso es el coseno de 60°.',
      'Compara la distancia por el suelo con la cuerda: es el coseno. Busca el ángulo notable que tiene ese coseno.'),
    x('grua-brazo', 'Inclina el brazo de la grúa del muelle hasta donde se pide y suéltalo para dejar la carga. Puedes fallar **una** vez.', { tiros: [
      { q: 'Brazo de **20 m**: la punta debe quedar **10 m** por encima del eje.', L: 20, pide: 'alto', g: 30, c: '\\operatorname{sen}\\theta = \\tfrac{10}{20}' },
      { q: 'Brazo de **16 m**: la punta debe quedar **8 m** afuera, medidos sobre el eje.', L: 16, pide: 'lejos', g: 60, c: '\\cos\\theta = \\tfrac{8}{16}' },
      { q: 'Brazo de **12 m**: la punta debe quedar tan alta como lejos.', L: 12, pide: 'igual', g: 45, c: '\\tan\\theta = 1' }] },
      'Alto entre brazo es el seno: 1/2 en 30°. Afuera entre brazo es el coseno: 1/2 en 60°. Alto igual a afuera es tangente 1: 45°.',
      'La altura de la punta va con el seno y lo de afuera con el coseno; si las dos son iguales, piensa en la tangente.'),
    sol('Una cometa vuela con 40 m de cuerda tensa que forma 30° con el suelo. ¿A qué altura está? ($\\operatorname{sen}30^\\circ = 0.5$)', ['La altura es el lado [[opuesto]] a 30°', 'La cuerda es la [[hipotenusa]]', 'Altura: $40 \\cdot 0.5 =$ [[20]] m'], ['adyacente', '80', '35'], 'Seno: opuesto sobre hipotenusa; $40 \\cdot 0.5 = 20$.', 'Dibuja el triángulo y nombra los lados desde los 30°.'),
    err('A 50 m de un edificio se ve su techo con 40° de elevación. Halla la altura ($\\tan 40^\\circ \\approx 0.84$).', ['La distancia, 50, es el adyacente', 'La altura es el opuesto', 'Altura: $50 \\div 0.84 \\approx 59.5$ m'], 2, ['Altura: $50 \\cdot 0.84 = 42$ m', 'Altura: $50 + 0.84 = 50.84$ m', 'Altura: $0.84 \\div 50$ m'], 'Opuesto = adyacente por tangente: 42 m.', 'Tangente es opuesto sobre adyacente: despeja el opuesto.'),
    opc('Una rampa sube 1 m por cada 2 m de recorrido sobre ella. El ángulo con el piso cumple que su seno es:', ['$\\tfrac12$', '2', '$\\tfrac{\\sqrt3}{2}$', '$\\tfrac13$'], 0, 'Opuesto 1 sobre hipotenusa 2.', 'El recorrido sobre la rampa es la hipotenusa.'),
  ]);

  return mundo('icf-ma-forma', 'Triángulos y Semejanza', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-forma-1', 'Vecinos: media vuelta. Opuestos: iguales.', play('tijera-angulos', 'Deduce el ángulo que se pide', { rounds: [{ kind: 'sup', given: 65 }] }, 'Los vecinos llenan media vuelta: el otro mide 115°.', { hint: 'Los dos juntos llenan media vuelta.' })],
    ['icf-ma-forma-1', 'Los tres ángulos de un triángulo suman 180°.', play('apice-triangulo', 'El ángulo que falta en el triángulo', { rounds: [{ mode: 'falta', A: 60, C: 75 }] }, 'B = 180° − 135° = 45°.', { hint: 'Los tres ángulos llenan media vuelta.' })],
    ['icf-ma-forma-1', 'Cada lado, menor que la suma de los otros dos.', opc('Dos lados de un triángulo miden 6 y 10. El tercero NO puede medir:', ['5', '9', '16', '15'], 2, '$6 + 10 = 16$: con 16 queda una línea.', 'El tercero debe ser menor que la suma.')],
    ['icf-ma-forma-2', 'Pitágoras con escaleras: el largo es la hipotenusa.', play('escalera-pared', 'Apoya la escalera en la ventana', { rounds: [{ L: 17, h: 15 }] }, 'El pie queda a 8: 8-15-17.', { hint: 'Resta los cuadrados del largo y de la altura.' })],
    ['icf-ma-forma-2', 'Familias: 3-4-5 y 5-12-13.', play('cuadrados-pitagoras', 'Mueve los catetos hasta que la hipotenusa mida 10', { max: 12, rounds: [{ c2: 100 }] }, 'Los cuadrados de 6 y 8 suman 100: la hipotenusa mide 10.', { hint: 'Busca dos cuadrados que sumen el de la hipotenusa.' })],
    ['icf-ma-forma-2', 'La diagonal es la hipotenusa.', opc('La diagonal de un rectángulo mide 25 y su ancho 15. Su largo es:', ['10', '40', '20', '$\\sqrt{850}$'], 2, '$625 - 225 = 400 = 20^2$.', 'El largo es un cateto: se restan los cuadrados.')],
    ['icf-ma-forma-3', 'Paralelas: trozos proporcionales.', play('tales-rectas', 'Ubica el punto para que las rectas queden paralelas', { rounds: [{ a: 4, b: 6, c: 5 }] }, '$4/6 = 5/x$: $x = 7.5$.', { hint: 'La razón entre los trozos es la misma en las dos rectas.' })],
    ['icf-ma-forma-3', 'El volumen crece con el cubo del factor.', play('factor-area', 'Escala el cubo hasta el volumen pedido', { rounds: [{ kind: 'vol', side: 1, target: 27 }] }, 'De 1 a 27 cubitos: el factor es 3.', { hint: 'Busca un número que tres veces por sí mismo dé el volumen.' })],
    ['icf-ma-forma-3', 'Sombras a la misma hora: triángulos semejantes.', opc('Una persona de 1.8 m da 1.2 m de sombra. Un árbol da 6 m de sombra a la misma hora. El árbol mide:', ['4 m', '6.6 m', '9 m', '7.2 m'], 2, '$6 \\div 1.2 = 5$ y $1.8 \\cdot 5 = 9$.', 'Mira cuántas veces cabe una sombra en la otra.')],
    ['icf-ma-forma-4', 'Con un ángulo y una distancia se halla la altura.', play('mide-altura', 'Muévete hasta ver la cima con el ángulo pedido', { rounds: [{ kind: 'edificio', h: 25, angle: 45, maxD: 60 }] }, 'Con 45° la distancia es igual a la altura: 25 m.', { hint: 'La tangente de 45° vale uno.' })],
    ['icf-ma-forma-4', 'Seno: opuesto sobre hipotenusa.', play('toca-lados', 'Toca los lados que pide cada razón', { rounds: [{ items: [{ fn: 'sen', t: 2, len: [8, 15, 17] }, { fn: 'cos', t: 5, len: [20, 21, 29] }] }] }, 'Seno usa el opuesto y la hipotenusa; coseno, el adyacente y la hipotenusa.', { hint: 'Mira qué lado queda frente al ángulo.' })],
    ['icf-ma-forma-4', 'Coseno: adyacente sobre hipotenusa.', opc('En un triángulo rectángulo, desde θ: opuesto 12, adyacente 5. El coseno de θ es:', ['12/13', '5/12', '12/5', '5/13'], 3, 'La hipotenusa es 13: adyacente sobre hipotenusa, 5/13.', 'Primero halla la hipotenusa.')],
  ]);
})());
