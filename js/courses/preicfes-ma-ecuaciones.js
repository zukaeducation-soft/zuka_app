// Preicfes · Matemáticas · mundo 7 «Ecuaciones en Contexto» (spec 2026-11-25-preicfes-estructura). Números y contextos propios.
PI_MUNDOS.push((() => {
  const { leccion, mundo, x, sol, err, opc, guion } = ICF;

  const l1 = leccion('icf-ma-ecuaciones-1', 'Plantear ecuaciones', guion(
    ['Ponerle nombre', 'La cantidad que no se conoce se llama x; lo demás se escribe con ella.'],
    ['Balanza', 'Lo que se hace en un lado se hace en el otro.'],
    ['Frase por frase', '«El doble de x, más 3» no es «el doble de x más 3 juntos».'],
    ['Comprobar', 'El valor hallado se lleva al enunciado.']), [
    x('balanza-quita', 'La balanza de la plaza está derecha: a la izquierda hay **3 cajas** iguales y **2 pesas** de 1 kg; a la derecha, **1 caja** y **10 pesas**. Quita cajas o pesas de los platos para que queden las cajas solas en un lado y las pesas solas en el otro, y suelta la traba: la balanza debe seguir derecha.', { a: 3, b: 2, c: 1, d: 10, x: 4 },
      'Quitar una caja de cada lado y dos pesas de cada lado es quitar lo mismo: queda $2x = 8$, así que cada caja pesa 4 kg.', 'Lo que saques de un plato debe pesar lo mismo que lo que sacas del otro: empieza por la caja que está sola a la derecha.'),
    x('cinta-frase', 'A cada cuaderno se le pone un forro de **4 mil**. **Dos cuadernos forrados** cuestan **38 mil**. Arma la cinta que dice esa frase: bloques **x** (el precio de un cuaderno) y bloques de 4.', { total: 38, n: 4, k: 2, f: 2, maxk: 4, maxf: 3, texto: '2(x + 4) = 38', mira: 'cada cuaderno lleva su propio forro, así que el forro también se repite.', ok: 'Cada cuaderno va con su forro.' },
      'Son dos veces «cuaderno más forro»: $2(x + 4) = 38$. Media cinta es $x + 4 = 19$, así que el cuaderno vale 15 mil.', 'Lee la frase despacio: ¿qué se repite, el cuaderno solo o el cuaderno con su forro?'),
    x('torre-seguidos', '**Cinco** números enteros seguidos suman **155**. Arrastra la primera columna (el menor de los cinco) y apila la torre hasta que llegue justo a la raya.', { n: 5, S: 155, min: 10, max: 40 },
      'Si los cinco fueran iguales valdrían $155 \\div 5 = 31$ cada uno: ese es el del medio. Van del 29 al 33.', 'Lo que les falta a los de abajo del medio les sobra a los de arriba: reparte la suma por igual y retrocede.'),
    x('linea-edades', 'Hoy una mamá tiene **41** años y su hijo **17**. Pon la bandera **×5** en el año en que ella tenía **cinco veces** la edad de él, y la bandera **×2** en el año en que tendrá **el doble**.', { a: 41, b: 17, k1: 5, k2: 2, min: -16, max: 30, na: 'mamá', nb: 'hijo' },
      'Se llevan 24 años siempre. Con cinco veces, esa diferencia es cuatro veces la edad del hijo: él tenía 6, hace 11 años. Con el doble, es una vez su edad: él tendrá 24, en 7 años.', 'La diferencia de edades no cambia nunca: ¿cuántas veces la edad del hijo cabe en esa diferencia en cada bandera?'),
    x('cerca-huerta', 'El **largo** de una huerta es **2 m menos que el triple del ancho**, y la cerca que la rodea mide **36 m**. Arrastra la esquina hasta la huerta que cumple las dos cosas.', { k: 3, q: 2, P: 36, lmax: 14, amax: 10 },
      'Ancho $a$ y largo $3a - 2$: la mitad de la cerca es $a + 3a - 2 = 18$, así que $a = 5$ y el largo es 13.', 'Ancho y largo juntos son la mitad de la cerca: escribe el largo con el ancho y suma.'),
    x('tijera-cuerda', 'Una cuerda de **47 m** se corta en dos: el trozo largo mide **7 m más que el triple** del corto. Arrastra la tijera hasta el corte.', { L: 47, k: 3, m: 7 },
      'El corto y el largo son cuatro cortos y 7 más: $4c + 7 = 47$, así que el corto mide 10 m y el largo 37 m.', 'Quita primero los metros de más y reparte lo que queda entre todos los trozos cortos que caben.'),
    x('grua-caja', 'La grúa baja cajas iguales a la balanza. Escoge el peso de cada caja en el medidor y suelta: la balanza debe quedar derecha. Puedes fallar **una** vez.', { max: 20, tiros: [
      { q: 'A la izquierda, **4 cajas** y 2 kg; a la derecha, **1 caja** y 23 kg. ¿Cuánto pesa cada caja?', a: 4, b: 2, c: 1, d: 23 },
      { q: 'A la izquierda, **3 cajas** y 5 kg; a la derecha, **1 caja** y 21 kg. ¿Cuánto pesa cada caja?', a: 3, b: 5, c: 1, d: 21 },
      { q: 'A la izquierda, **5 cajas** solas; a la derecha, **2 cajas** y 27 kg. ¿Cuánto pesa cada caja?', a: 5, b: 0, c: 2, d: 27 }] },
      '$3x = 21$ da 7; $2x = 16$ da 8; $3x = 27$ da 9.', 'Quita de los dos platos las cajas del lado que tiene menos y mira cuántos kilos quedan para las cajas que sobran.'),
    sol('Tres hermanos reparten 94 mil: el segundo recibe 6 mil más que el primero y el tercero, el doble del primero. ¿Cuánto recibe cada uno?', ['Juntos: $x + (x + 6) + 2x$ son [[4x + 6]]', 'Sin los 6 quedan [[88]]', 'El primero recibe [[22]] mil'], ['4x', '100', '44'], '$4x = 88$: 22; el segundo 28 y el tercero 44.', 'Suma las tres partes escritas con la misma letra.'),
    err('«El doble de la edad de Iván, aumentada en 5, es 44». Lo que se dobla es la edad ya aumentada.', ['Sea $x$ la edad de Iván', 'La edad aumentada en 5 es $x + 5$', 'El doble de eso es $2x + 5 = 44$'], 2, ['El doble de eso es $2(x + 5) = 44$', 'El doble de eso es $x + 10 = 44$', 'El doble de eso es $2x - 5 = 44$'], 'Se dobla toda la edad aumentada: $2(x + 5) = 44$, $x = 17$.', '¿Los 5 también se doblan?'),
    opc('Un libro de 180 páginas se lee en tres días: cada día se leen 10 páginas más que el anterior. Si $x$ son las del primer día, la ecuación es:', ['$x + 10x + 20x = 180$', '$3x + 10 = 180$', '$3x + 20 = 180$', '$3x + 30 = 180$'], 3, '$x + (x + 10) + (x + 20) = 3x + 30$.', 'Escribe las páginas de cada día y súmalas.'),
  ]);

  const l2 = leccion('icf-ma-ecuaciones-2', 'Expresiones algebraicas', guion(
    ['Términos semejantes', 'Se juntan los de la misma clase: $3x$ con $2x$, números con números.'],
    ['Áreas', 'Un producto es un rectángulo: $(x + a)(x + b)$ tiene cuatro pedazos.'],
    ['Factor común', 'Es el alto que comparten dos rectángulos.'],
    ['Reemplazar', 'Dos expresiones equivalentes dan lo mismo con cualquier número.']), [
    x('engranaje-regla', 'Una máquina tiene un engranaje que **multiplica** y otro que **suma**, en el orden que tú decidas. Debe convertir 1 en 8, 4 en 14 y 6 en 18. Arma la regla y pasa las tres bolas.', { pares: [[1, 8], [4, 14], [6, 18]], amin: 1, amax: 5, bmin: -5, bmax: 5, sol: { a: 2, b: 3, o: 1 }, texto: '2(x + 3)', mira: 'Sumar antes de multiplicar no da lo mismo que sumar después.' },
      'De 4 a 6 la salida sube 4 por cada 2: el engranaje multiplica por 2. Con «primero ×» haría falta sumar 6, que no está; sumando 3 antes sí: $2(x + 3)$.', 'Mira cuánto cambia la salida cuando la entrada sube de a uno; después prueba los dos órdenes.'),
    x('rect-producto', 'Un taller corta láminas: un cuadrado de lado **x** y franjas de **x por 1**. Estira las dos franjas para que el rectángulo completo tenga área $x^2 + 9x + 20$.', { s: 9, p: 20, max: 8, sol: { a: 4, b: 5 }, varias: 2, meta: 'x² + 9x + 20', texto: '(x + 4)(x + 5)' },
      'Las barras de las dos franjas suman 9 y la esquina tiene 20 cuadritos: 4 y 5. El área es $(x + 4)(x + 5)$.', 'Las dos franjas juntas dan las barras x; la esquina, los cuadritos sueltos: busca dos números que hagan las dos cosas.'),
    x('bandeja-semejantes', 'Hay **3 bolsas** con $2x + 3$ cada una y se quita una bolsa roja con $x + 4$: $3(2x + 3) - (x + 4)$. Pon en la bandeja las barras **x** y los cuadritos que quedan.', { k: 3, a: 2, b: 3, c: 1, d: 4, nmax: 9, mmax: 12, tex: '3(2x + 3) − (x + 4)' },
      'Tres bolsas dan $6x + 9$; la roja quita $x$ y 4: quedan $5x + 5$.', 'El número de adelante multiplica a toda la bolsa, y el menos le quita a la roja todo lo que tiene.'),
    x('alto-comun', 'En un estante hay $12x + 18$: barras **x** y cuadritos. Se arman **filas iguales** sin que sobre nada. Arrastra el borde hasta el mayor número de filas posible.', { a: 12, b: 18, max: 12 },
      'El 6 divide a 12 y a 18, y no hay uno mayor: $12x + 18 = 6(2x + 3)$.', 'Con pocas filas no sobra nada, pero quizá se pueden más: busca el número más grande que divida a los dos.'),
    x('esquina-cuadrado', 'Hay un cuadrado $x^2$ y **8 barras x**. Repártelas a la derecha y abajo, escoge cuántos cuadritos van a la esquina y lánzalos: deben cerrar un cuadrado perfecto, sin huecos ni sobrantes.', { n: 8, cmax: 25 },
      'Las barras se parten en 4 y 4; la esquina es de 4 por 4: $x^2 + 8x + 16 = (x + 4)^2$.', 'Un cuadrado mide lo mismo de ancho que de alto: las dos franjas deben ser iguales y la esquina también.'),
    x('odometro-cifras', 'Un contador muestra un número de dos cifras que **suman 13**. Al leerlo al revés, el número **crece 45**. Gira los dos tambores.', { S: 13, D: 45 },
      '$10a + b$ y al revés $10b + a$: la diferencia es $9(b - a) = 45$, así que $b - a = 5$ y $a + b = 13$: el número es 49.', 'Al pasar una cifra a las decenas vale diez veces más: escribe el número con sus dos cifras antes de restar.'),
    x('aguja-reemplazo', 'La máquina reemplaza las letras y marca el resultado. Apunta la aguja a lo que va a marcar y suelta. Puedes fallar **una** vez.', { max: 60, tiros: [
      { q: 'La máquina calcula $x^2 + 3x$ con **x = 4**. ¿Qué marca?', ex: 'x² + 3x con x = 4', r: 28, c: '16 + 12', e: { 20: 'x² es 4 por 4, no 4 por 2.', 19: 'Falta multiplicar el 3 por 4.' } },
      { q: 'La máquina calcula $3a(b + 1)$ con **a = 5** y **b = 2**. ¿Qué marca?', ex: '3a(b + 1) con a = 5, b = 2', r: 45, c: '15 \\cdot 3', e: { 31: 'El paréntesis va primero y multiplica a todo.' } },
      { q: 'Se sabe que **m + n = 7**. La máquina calcula $4m + 4n - 3$. ¿Qué marca?', ex: '4m + 4n − 3 con m + n = 7', r: 25, c: '4 \\cdot 7 - 3', e: { 28: 'Falta quitar los 3.', 31: 'Los 3 se restan, no se suman.' } }] },
      '$16 + 12 = 28$; $15 \\cdot 3 = 45$; $4(m + n) - 3 = 25$.', 'No siempre hace falta conocer cada letra: busca lo que se repite y reemplázalo de una vez.'),
    sol('El perímetro de un rectángulo de lados $x + 5$ y $2x$ es 40. ¿Cuánto mide $x$?', ['Los dos lados suman [[3x + 5]]', 'Eso es la mitad del perímetro: [[20]]', '$x =$ [[5]]'], ['2x + 5', '40', '15'], 'De $3x + 5 = 20$ sale $3x = 15$ y $x = 5$.', 'El perímetro es dos veces la suma de los lados.'),
    err('Alguien simplifica la expresión $2(x + 4) - 3(x - 1)$.', ['$2x + 8 - 3(x - 1)$', '$2x + 8 - 3x - 3$', 'Se juntan las x y los números'], 1, ['$2x + 8 - 3x + 3$', '$2x + 8 + 3x - 3$', '$2x + 4 - 3x + 3$'], '$-3 \\cdot (-1) = +3$: queda $-x + 11$.', 'Mira el signo del producto de los dos negativos.'),
    opc('Un número de dos cifras tiene $a$ decenas y $b$ unidades. El número se escribe:', ['$ab$', '$a + b$', '$10a + b$', '$10(a + b)$'], 2, 'Cada decena vale 10: $10a + b$.', 'Piensa en 47: ¿cuántas decenas y unidades tiene?'),
  ]);

  const l3 = leccion('icf-ma-ecuaciones-3', 'Sistemas', guion(
    ['Dos condiciones', 'Un sistema pide números que cumplan dos igualdades a la vez.'],
    ['Comparar recibos', 'Al restar, lo que es igual desaparece.'],
    ['Suponer', 'Si todos fueran de una clase, lo que sobra o falta dice cuántos hay de la otra.'],
    ['En el plano', 'La solución es el punto que está en las dos rectas.']), [
    x('faros-sistema', 'Dos faros vigilan el puerto: el faro 1 pide $x + 2y = 14$ y el faro 2 pide $3x - y = 7$. Pon la lancha en un cruce de la cuadrícula y deja que la alumbren: solo pasa donde **los dos** dicen «justo».', { e1: [1, 2, 14], e2: [3, -1, 7], max: 8, sol: [4, 5], t1: 'x + 2y = 14', t2: '3x − y = 7' },
      'En (4, 5): $4 + 10 = 14$ y $12 - 5 = 7$. Es el único punto que está en las dos rectas.', 'Lo que dijo cada faro en un intento te dice hacia dónde mover la lancha: un paso a la derecha cambia cada cuenta siempre lo mismo.'),
    x('recibos-resta', 'En una papelería, **2 cuadernos y 3 lápices** cuestan **24 mil**, y **2 cuadernos y 7 lápices**, **40 mil**. Cuelga las dos etiquetas de precio para que los dos recibos cuadren.', { r: [[2, 3, 24], [2, 7, 40]], max: 12, sol: { c: 6, l: 4 }, ec: 'cuaderno', el: 'lápiz', ecs: 'cuadernos', els: 'lápices' },
      'Los cuadernos son los mismos: 4 lápices más cuestan 16 mil más, 4 mil cada uno. Entonces $24 - 12 = 12$ son los dos cuadernos: 6 mil cada uno.', 'Compara los dos recibos: lo que se repite se cancela y lo distinto dice cuánto vale una sola cosa.'),
    x('patas-terrario', 'En un terrario hay **9** animales entre arañas (**8 patas**) y hormigas (**6 patas**), y en total **66 patas**. Mueve la divisoria y cuenta.', { n: 9, T: 66, pa: 8, pb: 6 },
      'Con todas hormigas serían $9 \\cdot 6 = 54$ patas; faltan 12 y cada araña suma 2: 6 arañas y 3 hormigas.', 'Imagina que todos son hormigas, mira cuántas patas faltan y cuántas suma cada cambio por una araña.'),
    x('mezcla-jarras', 'Una jarra tiene jugo con **10 %** de pulpa y otra con **40 %**. Vierte de las dos en la del centro para tener **9 L** con **30 %** de pulpa.', { cap: 9, L: 9, ca: 10, cb: 40, cm: 30, sol: { a: 3, b: 6 } },
      'Hacen falta $9 \\cdot 0.3 = 2.7$ L de pulpa: 3 L del 10 % dan 0.3 y 6 L del 40 % dan 2.4. Juntos, 9 L.', 'Son dos condiciones a la vez: los litros deben sumar el total y la pulpa de cada jarra debe sumar el porcentaje pedido.'),
    x('sin-cruce', 'Una ruta de bus sigue la recta $y = 2x + 1$. Traza otra ruta que pase por la **estrella** y que **nunca** se cruce con la primera.', { m: 2, n: 1, px: 3, py: 4, tf: 'y = 2x + 1' },
      'Para no cruzarse, las dos deben subir 2 por cada 1. Pasando por (3, 4) la nueva es $y = 2x - 2$. El sistema de las dos no tiene solución.', 'Dos rectas que nunca se cruzan suben lo mismo en cada paso; además, la tuya debe pasar por la estrella.'),
    x('marcador-suma', 'En un partido de baloncesto los **Leones** y los **Tigres** hicieron **58 puntos** entre los dos, y los Leones ganaron por **12**. Mueve los puntos de cada equipo.', { S: 58, D: 12, max: 40, e1: 'Leones', e2: 'Tigres' },
      'Sin la ventaja quedan $58 - 12 = 46$, dos veces lo de los Tigres: 23. Los Leones, $23 + 12 = 35$.', 'Quita la ventaja del total: lo que queda se reparte por igual entre los dos equipos.'),
    x('lanza-sistema', 'Sube la barra del que tiene más y suelta: la otra se arma con la ventaja y las dos se apilan hasta la raya. Puedes fallar **una** vez.', { max: 60, tiros: [
      { q: 'Dos amigas tienen juntas **50** láminas y una tiene **12** más que la otra. ¿Cuántas tiene la que más tiene?', S: 50, D: 12, e1: 'Ana', e2: 'Bea' },
      { q: 'Dos tanques suman **38** litros y uno tiene **10** más. ¿Cuántos litros tiene el mayor?', S: 38, D: 10, e1: 'A', e2: 'B' },
      { q: 'En una votación hubo **64** votos entre dos listas y la ganadora sacó **18** más. ¿Cuántos votos sacó la ganadora?', S: 64, D: 18, e1: 'gana', e2: 'pierde' }] },
      '$(50 + 12) \\div 2 = 31$; $(38 + 10) \\div 2 = 24$; $(64 + 18) \\div 2 = 41$.', 'El mayor es el menor más la ventaja: los dos juntos son dos menores y la ventaja.'),
    sol('En un teatro, 5 adultos y 2 niños pagan 120; 3 adultos y 2 niños, 80. ¿Cuánto paga cada uno?', ['Al restar desaparecen los [[niños]]', 'La resta de los pagos es [[40]]', 'Cada adulto paga [[20]]', 'Cada niño paga [[10]]'], ['adultos', '200', '60'], '$120 - 80 = 40$: 20 por adulto; $80 - 60 = 20$ por dos niños.', 'Resta los recibos: lo igual se va.'),
    err('Alguien resuelve el sistema $x + y = 15$, $x - y = 5$.', ['Se suman las dos ecuaciones', '$2x = 20$, $x = 10$', '$y = 15 + 10 = 25$'], 2, ['$y = 15 - 10 = 5$', '$y = 10 - 15 = -5$', '$y = 5 + 10 = 15$'], 'En $x + y = 15$, con $x = 10$ queda $y = 5$.', 'Reemplaza en la primera y despeja.'),
    opc('Un sistema tiene dos rectas paralelas distintas. El número de soluciones es:', ['Una', 'Dos', 'Ninguna', 'Infinitas'], 2, 'Las paralelas distintas no se cruzan: no hay punto común.', 'Piensa cuántos puntos comparten.'),
  ]);

  const l4 = leccion('icf-ma-ecuaciones-4', 'Desigualdades', guion(
    ['Muchas respuestas', 'Una desigualdad la cumplen muchos números: se pintan en la recta.'],
    ['El signo', 'Sumar o restar no lo cambia; multiplicar o dividir por un negativo lo voltea.'],
    ['El borde', 'Entra con ≤ o ≥ y no entra con < o >.'],
    ['Como máximo, al menos', '«Como máximo» es ≤; «al menos», ≥.']), [
    x('ascensor-carga', 'Un ascensor de carga aguanta **como máximo 450 kg**. Sube un operario de **72 kg** con cajas de **24 kg**. Carga la mayor cantidad de cajas con la que el ascensor todavía sube.', { cap: 450, op: 72, caja: 24, max: 25 },
      '$72 + 24n \\le 450$ da $24n \\le 378$, $n \\le 15.75$: como máximo 15 cajas. Con 16 serían 456 kg.', 'Quita el peso del operario y mira cuántas cajas completas caben en lo que queda; lo que sobra no alcanza para otra.'),
    x('pinta-borde', 'Pinta en la recta todos los números que cumplen $7 - 3x \\le 13$: pon el borde, la dirección y si el borde entra (aro lleno) o no (hueco).', { tex: '7 − 3x ≤ 13', n: 7, m: -3, c: 13, op: '≤', prueba: [-3, -2, 1], mira: '' },
      '$-3x \\le 6$; al dividir entre $-3$ el signo se voltea: $x \\ge -2$, y el borde entra porque hay igual.', 'Despeja como en una ecuación, cuida qué pasa al dividir entre un negativo y prueba el borde en la desigualdad.'),
    x('nota-minima', 'Una estudiante tiene **3.0**, **4.2** y **3.6**. Necesita un promedio de **al menos 3.7** con la cuarta nota. Escoge la **menor** cuarta nota que le sirve y promedia.', { notas: [30, 42, 36], min: 37 },
      'Las cuatro deben sumar al menos $4 \\cdot 3.7 = 14.8$; ya tiene 10.8, así que necesita al menos 4.0.', 'Piensa en cuánto deben sumar las cuatro notas para ese promedio y quítale lo que ya tiene.'),
    x('porton-enteros', 'En un parqueadero, cada puesto tiene un número entero **x**. Solo se parquea donde $-11 < 3x - 2 \\le 13$. Mueve los dos portones para encerrar todos esos puestos y ninguno más.', { a: 3, b: -2, lo: -11, hi: 13, tex: '−11 &lt; 3x − 2 ≤ 13', ex: 'arriba sale lo que da 3x − 2 en cada puesto' },
      'Sumando 2 y dividiendo entre 3: $-3 < x \\le 5$. El $-3$ da justo $-11$ y no entra; el 5 da 13 y sí: van del $-2$ al 5.', 'Prueba los puestos cerca de cada borde: uno de los bordes entra y el otro no.'),
    x('rango-mezcla', 'Se mezcla café suave de **6 mil** con café fuerte de **14 mil** el kilo, poniendo **más del suave** que del fuerte (y algo de los dos). Marca en la regla entre qué precios puede quedar el kilo de la mezcla.', { pa: 6, pb: 14, e1: 'suave 6', e2: 'fuerte 14', n1: 'café suave', n2: 'café fuerte', prueba: [[2, 1], [3, 1], [1, 1], [1, 2], [1, 0]], ex: 'los puntos son mezclas suave:fuerte' },
      'En partes iguales valdría el promedio, 10; con más suave baja hacia 6 sin llegar: entre 6 y 10, sin los bordes.', 'Piensa en el precio con partes iguales y en hacia dónde se mueve cuando hay más de uno de los dos.'),
    x('buses-paseo', 'Al paseo van **250 personas** y cada bus lleva **38**. Todos deben ir sentados. Pon los buses que hacen falta, sin que sobre ninguno.', { P: 250, c: 38, max: 10 },
      '$250 \\div 38 \\approx 6.6$: con 6 buses quedan personas de pie, así que se necesitan 7.', 'Divide y piensa qué pasa con las personas que no completan un bus: no pueden quedarse.'),
    x('lanza-limite', 'Pon la bandera en el número que responde y suelta: la bola lo prueba a él y a su vecino. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuál es el **mayor** entero que cumple $4x - 5 < 27$?', ex: '4x − 5 &lt; 27', m: 4, n: -5, op: '<', c: 27, k: 'max', r: 7, cu: '4x < 32 \\Rightarrow x < 8' },
      { q: '¿Cuál es el **menor** entero que cumple $3x + 2 \\ge 31$?', ex: '3x + 2 ≥ 31', m: 3, n: 2, op: '≥', c: 31, k: 'min', r: 10, cu: '3x \\ge 29 \\Rightarrow x \\ge \\tfrac{29}{3} \\approx 9.67' },
      { q: '¿Cuál es el **mayor** entero que cumple $5 + 2x \\le 38$?', ex: '5 + 2x ≤ 38', m: 2, n: 5, op: '≤', c: 38, k: 'max', r: 16, cu: '2x \\le 33 \\Rightarrow x \\le 16.5' }] },
      '$x < 8$ da 7; $x \\ge \\tfrac{29}{3} \\approx 9.67$ da 10; $x \\le 16.5$ da 16.', 'Despeja, mira si el borde entra y busca el entero más cercano que todavía cumple.'),
    sol('Una estudiante tiene 3.2, 4.1 y 3.5. ¿Cuánto necesita en la cuarta nota para que el promedio sea al menos 3.8?', ['Las cuatro deben sumar al menos [[15.2]]', 'Las tres que tiene suman [[10.8]]', 'Necesita al menos [[4.4]]'], ['3.8', '11.4', '4.0'], '$3.8 \\cdot 4 = 15.2$ y $15.2 - 10.8 = 4.4$.', 'Multiplica el promedio por las cuatro notas.'),
    err('Alguien resuelve la desigualdad $8 - 2x > 2$ paso a paso.', ['Se quita 8: $-2x > -6$', 'Se divide entre $-2$', 'Queda $x > 3$'], 2, ['Queda $x < 3$', 'Queda $x > -3$', 'Queda $x < -3$'], 'Al dividir entre un negativo el signo se voltea: $x < 3$.', '¿Qué le pasa al signo al dividir entre un negativo?'),
    opc('Para subir a una montaña rusa se debe medir al menos 1.40 m y pesar menos de 110 kg. Si $h$ es la altura y $p$ el peso, las condiciones son:', ['$h \\ge 1.40$ y $p < 110$', '$h > 1.40$ y $p \\le 110$', '$h \\le 1.40$ y $p < 110$', '$h \\ge 1.40$ y $p > 110$'], 0, '«Al menos» incluye 1.40; «menos de» no incluye 110.', 'Pregunta si el borde entra en cada frase.'),
  ]);

  return mundo('icf-ma-ecuaciones', 'Ecuaciones en Contexto', 'matematicas', [l1, l2, l3, l4], [
    ['icf-ma-ecuaciones-1', 'Escribe todas las cantidades con la misma letra.', x('tijera-cuerda', 'Una manguera de **52 m** se corta en dos: el trozo largo mide **4 m más que el doble** del corto. Arrastra la tijera hasta el corte.', { L: 52, k: 2, m: 4 },
      'El corto es $c$ y el largo, $2c + 4$: juntos son $3c + 4 = 52$, así que el corto mide 16 m y el largo 36 m.', 'Escribe el trozo largo con la letra del corto y suma los dos trozos: deben dar toda la manguera.')],
    ['icf-ma-ecuaciones-1', 'Despejar: lo mismo en los dos lados.', x('balanza-quita', 'Otra balanza está derecha: a la izquierda hay **4 cajas** iguales y **2 pesas** de 1 kg; a la derecha, **1 caja** y **11 pesas**. Quita cajas o pesas de los platos para que queden las cajas solas en un lado y las pesas solas en el otro, y suelta la traba: la balanza debe seguir derecha.', { a: 4, b: 2, c: 1, d: 11, x: 3 },
      'Quitar una caja y dos pesas de cada plato es quitar lo mismo: queda $3x = 9$, así que cada caja pesa 3 kg.', 'Lo que saques de un plato debe pesar lo mismo que lo que sacas del otro: mira qué hay en el plato con menos cajas.')],
    ['icf-ma-ecuaciones-1', 'Comprueba siempre en el enunciado.', opc('La suma de un número y su mitad es 36. El número es:', ['18', '12', '24', '72'], 2, '$24 + 12 = 36$, así que es 24.', 'El número y su mitad son tres mitades.')],
    ['icf-ma-ecuaciones-2', 'Un producto es un rectángulo con cuatro pedazos.', x('rect-producto', 'Con un cuadrado de lado **x** y franjas de **x por 1**, estira las dos franjas para que el rectángulo completo tenga área $x^2 + 7x + 12$.', { s: 7, p: 12, max: 8, sol: { a: 3, b: 4 }, varias: 2, meta: 'x² + 7x + 12', texto: '(x + 3)(x + 4)' },
      'Las barras de las dos franjas suman 7 y la esquina tiene 12 cuadritos: 3 y 4. El área es $(x + 3)(x + 4)$.', 'Las franjas dan las barras x y la esquina, los cuadritos sueltos: busca dos números que sumen lo uno y que, multiplicados, den lo otro.')],
    ['icf-ma-ecuaciones-2', 'Factor común: el alto que comparten.', x('alto-comun', 'En una caja hay $16x + 24$: barras **x** y cuadritos. Se arman **filas iguales** sin que sobre nada. Arrastra el borde hasta el mayor número de filas posible.', { a: 16, b: 24, max: 12 },
      'El 8 divide a 16 y a 24, y no hay uno mayor: $16x + 24 = 8(2x + 3)$.', 'Que no sobre nada no basta: busca el número más grande que divida a la vez a las barras y a los cuadritos.')],
    ['icf-ma-ecuaciones-2', 'Equivalentes: dan lo mismo con cualquier número.', opc('La expresión $3(2x - 1) + 4$ equivale a:', ['$6x + 3$', '$6x + 1$', '$6x - 1$', '$5x + 3$'], 1, '$6x - 3 + 4 = 6x + 1$.', 'El 3 multiplica a los dos términos.')],
    ['icf-ma-ecuaciones-3', 'Supón que todas son iguales y corrige.', x('patas-terrario', 'En otro terrario hay **8** animales entre arañas (**8 patas**) y hormigas (**6 patas**), y en total **54 patas**. Mueve la divisoria y cuenta.', { n: 8, T: 54, pa: 8, pb: 6 },
      'Con todas hormigas serían $8 \\cdot 6 = 48$ patas; faltan 6 y cada araña suma 2: 3 arañas y 5 hormigas.', 'Imagina que todos son hormigas y mira cuántas patas faltan; cada cambio de una hormiga por una araña suma lo mismo.')],
    ['icf-ma-ecuaciones-3', 'En una mezcla se suman los costos y los kilos.', x('mezcla-jarras', 'Una jarra tiene jugo con **20 %** de pulpa y otra con **50 %**. Vierte de las dos en la del centro para tener **9 L** con **30 %** de pulpa.', { cap: 9, L: 9, ca: 20, cb: 50, cm: 30, sol: { a: 6, b: 3 } },
      'Hacen falta $9 \\cdot 0.3 = 2.7$ L de pulpa: 6 L del 20 % dan 1.2 y 3 L del 50 % dan 1.5. Juntos, 9 L.', 'Son dos cuentas a la vez: los litros deben sumar el total, y la pulpa que aporta cada jarra debe sumar la que pide la mezcla.')],
    ['icf-ma-ecuaciones-3', 'Al restar, lo igual desaparece.', opc('Tres jugos y dos tortas valen 27; tres jugos y cinco tortas, 45. Una torta vale:', ['9', '5', '3', '6'], 3, 'Tres tortas más valen 18: 6 cada una.', 'Compara los dos recibos.')],
    ['icf-ma-ecuaciones-4', 'El borde entra o no según el signo.', x('pinta-borde', 'Pinta en la recta todos los números que cumplen $1 - 4x \\ge 9$: pon el borde, la dirección y si el borde entra (aro lleno) o no (hueco).', { tex: '1 − 4x ≥ 9', n: 1, m: -4, c: 9, op: '≥', prueba: [-3, -2, 0], mira: '' },
      '$-4x \\ge 8$; al dividir entre $-4$ el signo se voltea: $x \\le -2$, y el borde entra porque hay igual.', 'Deja sola la x paso a paso; antes de dividir, mira el signo del número que la acompaña, y prueba si el borde cumple.')],
    ['icf-ma-ecuaciones-4', 'Entre dos números: dos bordes.', x('porton-enteros', 'En otro parqueadero solo se parquea en los puestos enteros **x** donde $-9 < 2x + 3 \\le 7$. Mueve los dos portones para encerrar todos esos puestos y ninguno más.', { a: 2, b: 3, lo: -9, hi: 7, tex: '−9 &lt; 2x + 3 ≤ 7', ex: 'arriba sale lo que da 2x + 3 en cada puesto' },
      'Restando 3 y dividiendo entre 2: $-6 < x \\le 2$. El $-6$ da justo $-9$ y no entra; el 2 da 7 y sí: van del $-5$ al 2.', 'Prueba los puestos cerca de cada borde: mira si la cuenta queda dentro y fíjate en cuál de los dos bordes lleva igual.')],
    ['icf-ma-ecuaciones-4', 'Como máximo: menor o igual.', opc('Con 50 mil se compran empanadas de 3 mil y un jugo de 8 mil. Como máximo se compran:', ['14 empanadas', '16 empanadas', '13 empanadas', '15 empanadas'], 0, '$42 \\div 3 = 14$, justo.', 'Quita el jugo y reparte lo que queda.')],
  ]);
})());
