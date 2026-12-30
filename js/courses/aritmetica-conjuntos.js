// Aritmética · «Conjuntos» rehecho al estándar de los mundos propios (spec 2026-12-03-aritmetica-revision): ocho ejercicios
// dibujados por lección (Valeria con su lonchera, la tienda, la cancha y las encuestas del colegio), el último en movimiento.
// Conserva ids, títulos, videos y la evaluación exam-alg-0. Números y contextos propios.
(() => {
  const { leccion, x, guion } = ARI;
  const si = ['∈', '∉', '∈', '∉', '∈'];

  const l1 = leccion('alg-0a', '¿Qué es un conjunto? Notación y pertenencia', guion(
    ['Juntar cosas', 'Un conjunto es una colección de cosas; cada cosa que está adentro es un elemento. La lonchera de Vale con mango, pan y jugo es un conjunto.'],
    ['Bien definido', 'Para que haya conjunto, cualquiera debe poder decidir sin discutir qué entra. «Las frutas» sirve; «las frutas más ricas», no.'],
    ['Pertenecer', 'queso $\\in$ E se lee «queso pertenece a E»; pan $\\notin$ E, «pan no pertenece a E». Primero el elemento, después el conjunto.'],
    ['Dos formas de escribirlo', 'Por extensión se nombran los elementos entre llaves: $\\{1, 3, 5\\}$. Por comprensión se da la regla: $\\{x : x \\text{ es impar}\\}$.'],
    ['Sin repetidos ni orden', 'En un conjunto nada se repite y el orden no importa. El cardinal $n(A)$ cuenta los elementos distintos.']), [
    x('cj-bien-definido', 'Vale anotó seis ideas en su tablero. Toca **todas** las que forman un conjunto **bien definido**.', { casos: [
      { t: ['los días', 'de la semana'], si: true },
      { t: ['las canciones', 'más bonitas'], si: false, no: '«Más bonitas» depende de quién opine: no está bien definido.' },
      { t: ['las vocales', ''], si: true },
      { t: ['las personas altas', 'del barrio'], si: false, no: '«Altas» no tiene una medida fija: cada quien pone el límite en otro lado.' },
      { t: ['los números pares', 'menores que 20'], si: true },
      { t: ['los mejores', 'jugadores del equipo'], si: false, no: '«Los mejores» es una opinión: dos personas harían listas distintas.' }] },
      'Los días de la semana, las vocales y los pares menores que 20 tienen una regla que nadie discute. «Más bonitas», «altas» y «mejores» dependen de quién opine.',
      'Pregúntate en cada idea: ¿dos personas cualesquiera harían exactamente la misma lista? Si depende de gustos u opiniones, no sirve.'),
    x('cj-lonchera', 'Vale solo empaca **frutas** en su lonchera L. Arrastra adentro lo que pertenece a L y deja lo demás en la mesa.', {
      nombre: 'L', regla: 'solo frutas', nota: '¡solo frutas!', ok: 'En L entra solo lo que cumple la regla.', els: [
        { t: 'mango', z: 0, por: 'es una fruta, así que entra a L.' }, { t: 'pan', z: 1, por: 'no es una fruta, así que se queda afuera.' },
        { t: 'uva', z: 0, por: 'es una fruta, así que entra a L.' }, { t: 'queso', z: 1, por: 'no es una fruta, así que se queda afuera.' },
        { t: 'pera', z: 0, por: 'es una fruta, así que entra a L.' }, { t: 'arepa', z: 1, por: 'no es una fruta, así que se queda afuera.' }] },
      'Mango, uva y pera son frutas: $\\text{mango} \\in L$. Pan, queso y arepa no lo son: $\\text{pan} \\notin L$. Así $L = \\{\\text{mango}, \\text{uva}, \\text{pera}\\}$.',
      'Mira cada cosa por separado y pregúntale a la regla: ¿es una fruta? Si sí, entra; si no, se queda en la mesa.'),
    x('cj-pertenece', 'M es el conjunto de los meses que tienen **exactamente 30 días**. Arrastra $\\in$ o $\\notin$ a cada renglón.', {
      nombre: 'M', rows: ['junio', 'mayo', 'noviembre', 'febrero'], set: ['abril', 'junio', 'septiembre', 'noviembre'], metas: ['∈', '∉', '∈', '∉'], fichas: si,
      mira: ['Recuerda cuántos días tiene junio.', 'Recuerda cuántos días tiene mayo.', 'Recuerda cuántos días tiene noviembre.', 'Febrero es el mes más corto del año.'], ok: 'Pertenecen solo los meses de 30 días exactos.' },
      'Junio y noviembre tienen 30 días: pertenecen. Mayo tiene 31 y febrero 28 o 29: no pertenecen. $M = \\{\\text{abril}, \\text{junio}, \\text{septiembre}, \\text{noviembre}\\}$.',
      'Recuerda cuántos días tiene cada mes. $\\in$ se lee «pertenece a» y $\\notin$, «no pertenece a».'),
    x('cj-extension', 'Escribe por extensión $B = \\{x : x \\text{ es múltiplo de } 4,\\ 0 < x < 20\\}$: arrastra sus elementos dentro de las llaves.', {
      nombre: 'B', metas: ['4', '8', '12', '16'], fichas: ['4', '8', '12', '16', '20', '2', '14'], hi: 20, paso: 4, ok: 'Cuatro elementos, en el orden que quieras.',
      mira: 'Revisa la regla: múltiplo de 4, mayor que 0 y menor que 20.', trampas: { 20: 'El 20 no es menor que 20: se queda afuera.', 2: 'El 2 no es múltiplo de 4: el 4 no cabe exacto en él.', 14: '14 entre 4 no da exacto: no es múltiplo de 4.' } },
      'Los múltiplos de 4 son 4, 8, 12, 16, 20…; la regla pide menores que 20, así que $B = \\{4, 8, 12, 16\\}$, en cualquier orden.',
      'Cuenta de 4 en 4 desde el 4 y para antes de llegar a 20. El orden dentro de las llaves no importa.'),
    x('cj-traduce', 'Cada regla describe un conjunto por comprensión. Arrastra a cada una el mismo conjunto escrito **por extensión**.', {
      rows: ['x es vocal de PERA', 'x es cifra de 303', 'x es letra de OSO'], metas: ['{e, a}', '{3, 0}', '{o, s}'], fichas: ['{e, a}', '{3, 0}', '{o, s}', '{p, e, r, a}', '{3}', '{o}'],
      mira: ['Busca solo las vocales de la palabra.', 'Las cifras de 303 son 3, 0 y 3; lo repetido va una vez.', 'OSO tiene tres letras, pero una se repite.'],
      trampas: { '0:{p, e, r, a}': 'Esas son todas las letras: la regla pide solo vocales.', '1:{3}': 'También está el 0 entre las cifras.', '2:{o}': 'Falta la s.' }, ok: 'Cada regla dice exactamente qué entra.' },
      'Vocales de PERA: $\\{e, a\\}$. Cifras de 303: $\\{3, 0\\}$, el 3 va una sola vez. Letras de OSO: $\\{o, s\\}$.',
      'Haz la lista de lo que cumple cada regla y tacha lo repetido antes de buscar la ficha.'),
    x('cj-regla', 'Vale numeró 40 frascos. Arma una regla que escoja **exactamente** $C = \\{6, 12, 18, 24\\}$: de qué número son múltiplos y hasta dónde llegan.', { meta: [6, 12, 18, 24], N: 40, maxK: 12 },
      'C son los múltiplos de 6 que no pasan de 24: $C = \\{x : x \\text{ es múltiplo de } 6,\\ x \\le 24\\}$. Un tope de 25 a 29 también sirve; con 30 ya entra el 30.',
      'Mira de cuánto en cuánto salta C y dónde termina. Después pon el tope para que no entre el siguiente múltiplo.'),
    x('cj-sin-repetir', 'El letrero de la tienda dice **COCADA**. L es el conjunto de sus letras. Mueve la perilla hasta $n(L)$, su número de elementos.', { w: 'COCADA', nombre: 'L', max: 8 },
      'COCADA tiene 6 letras, pero la c y la a se repiten: $L = \\{c, o, a, d\\}$ y $n(L) = 4$.',
      'Recorre el letrero y anota cada letra la primera vez que aparece; si ya la anotaste, no cuenta otra vez.'),
    x('cj-tiro-cardinal', 'Estira hasta el **cardinal** de cada conjunto y toca **Probar**: las bolitas caen en la membrana. Puedes fallar **una** vez.', { tiros: [
      { q: 'Las letras de la palabra ARRACACHA', ver: 'ARRACACHA', nombre: 'A', els: ['a', 'r', 'c', 'h'], tot: 9 },
      { q: 'Las vocales de la palabra MURCIÉLAGO', ver: 'MURCIÉLAGO', nombre: 'V', els: ['u', 'i', 'e', 'a', 'o'], tot: 10 },
      { q: '$P = \\{x : x \\text{ es par},\\ 3 < x < 15\\}$', ver: 'pares entre 3 y 15', nombre: 'P', els: ['4', '6', '8', '10', '12', '14'], tot: -1 }] },
      'ARRACACHA: $\\{a, r, c, h\\}$, son 4. MURCIÉLAGO tiene las cinco vocales: 5. Pares entre 3 y 15: 4, 6, 8, 10, 12 y 14, son 6.',
      'En cada tiro haz la lista sin repetir y cuéntala. Ojo: «entre 3 y 15» no incluye ni al 3 ni al 15.'),
  ]);

  const l2 = leccion('alg-0b', 'Tipos de conjuntos y relaciones entre ellos', guion(
    ['Vacío y unitario', 'El vacío $\\varnothing$ no tiene elementos; un unitario tiene exactamente uno. Ojo: $\\{\\varnothing\\}$ tiene un elemento.'],
    ['Finito, infinito y universal', 'Finito: se termina de contar. Infinito: nunca. El universal U contiene todo aquello de lo que se habla.'],
    ['Subconjunto', '$A \\subseteq B$ si todo elemento de A también está en B. Basta uno afuera para que no lo sea.'],
    ['Iguales y propios', 'Iguales: cada uno contenido en el otro. Propio ($A \\subsetneq B$): contenido y distinto. El vacío está contenido en todos.'],
    ['Conjunto de partes', 'Un conjunto con n elementos tiene $2^n$ subconjuntos: cada elemento va o no va. Disjuntos: no comparten nada.']), [
    x('cj-cuantos', '¿Cuántos elementos tiene cada conjunto? Arrastra la ficha. Al comprobar, cada bolsa se llena.', {
      cards: ['meses con 35 días', 'lunas de la Tierra', 'puntos cardinales', 'números pares'], metas: ['0', '1', '4', 'infinitos'], fichas: ['0', '1', '4', 'infinitos', '2', '12'],
      mira: ['Piensa si existe algún mes así.', 'La Tierra tiene una sola luna.', 'Norte, sur, oriente y occidente.', 'Después de cada par viene otro: la lista no se acaba.'],
      trampas: { '3:12': 'Los pares no se acaban en el 12: siempre hay uno más.' }, ok: 'Vacío, unitario, finito e infinito.' },
      'Ningún mes tiene 35 días: vacío, $\\varnothing$. La Luna sola: unitario. Cuatro puntos cardinales: finito. Los pares no se acaban: infinito.',
      'Imagina que metes los elementos en la bolsa uno por uno: ¿no entra ninguno, entra uno solo, terminas de contar o nunca terminas?'),
    x('cj-camisetas', 'El equipo de Vale usa las camisetas **1, 4, 6, 9 y 10**; hicieron gol el **4** y el **9**. El **3** y el **12** son del rival. Arrastra cada camiseta a su zona.', {
      na: 'hicieron gol', nb: 'equipo de Vale', ok: 'Todo el que hizo gol es del equipo: A cabe en B.', els: [
        { t: '4', z: 0, por: 'el 4 hizo gol, y es del equipo.' }, { t: '1', z: 1, por: 'el 1 es del equipo, pero no hizo gol.' }, { t: '9', z: 0, por: 'el 9 hizo gol, y es del equipo.' },
        { t: '6', z: 1, por: 'el 6 es del equipo, pero no hizo gol.' }, { t: '12', z: 2, por: 'el 12 es del equipo rival.' }, { t: '10', z: 1, por: 'el 10 es del equipo, pero no hizo gol.' },
        { t: '3', z: 2, por: 'el 3 es del equipo rival.' }] },
      '$A = \\{4, 9\\}$ queda dentro de $B = \\{1, 4, 6, 9, 10\\}$: todo el que hizo gol es del equipo, $A \\subseteq B$. El 3 y el 12 quedan fuera de B.',
      'Primero ubica a los del equipo dentro del óvalo grande; de ellos, los que hicieron gol van además dentro del círculo pequeño.'),
    x('cj-cabe-en', '$B = \\{a, e, i, o, u\\}$. Toca **todos** los conjuntos que son subconjuntos de B.', { B: '{a, e, i, o, u}', casos: [
      { t: '{a, e}', si: true }, { t: '{a, b}', si: false, no: 'La b no está en B: basta un elemento afuera para que no quepa.' },
      { t: '∅', si: true, falta: 'El vacío también cabe: no tiene ningún elemento que se salga.' }, { t: '{u}', si: true },
      { t: '{o, u, y}', si: false, no: 'La y no es vocal: se sale de B.' }, { t: '{a, e, i, o, u}', si: true, falta: 'B también es subconjunto de B: todos sus elementos están en B.' }] },
      '$\\{a, e\\}$, $\\{u\\}$, $\\varnothing$ y B mismo tienen todos sus elementos en B. $\\{a, b\\}$ y $\\{o, u, y\\}$ tienen un elemento afuera.',
      'Revisa elemento por elemento: si alguno no es vocal, ese conjunto no cabe. Piensa también en los casos extremos.'),
    x('cj-gemelo', 'A es el conjunto de las letras de **RAMO**. B ya tiene la o y la a. Completa B para que $B = A$.', {
      palabra: 'RAMO', A: ['r', 'a', 'm', 'o'], fijas: ['o', 'a'], metas: ['m', 'r'], fichas: ['m', 'r', 'a', 'o', 's'],
      mira: 'B debe tener exactamente las letras de A, ni una más ni una menos.', trampas: { s: 'La s no está en RAMO: B tendría algo que A no tiene.' }, ok: 'Cada elemento de A está en B y cada uno de B está en A.' },
      '$A = \\{r, a, m, o\\}$. A B le faltan la m y la r, en cualquier orden: así $A \\subseteq B$ y $B \\subseteq A$, que es lo mismo que $A = B$.',
      'Compara letra por letra: ¿qué letras de RAMO no están todavía en B? Nada repetido y nada de más.'),
    x('cj-simbolos', '$B = \\{1, 3, 5\\}$. Arrastra $\\in$, $\\subseteq$ o $\\not\\subset$ entre cada pareja.', {
      B: '{1, 3, 5}', rows: ['3', '{3}', '{3, 9}', '∅'], metas: ['∈', '⊆', '⊄', '⊆'], fichas: ['∈', '⊆', '⊄', '⊆', '∈'],
      mira: ['A la izquierda hay un número suelto, un elemento: va con el símbolo de pertenecer.', 'A la izquierda hay un conjunto: va con un símbolo de contenencia.', 'Revisa si todos los elementos de la izquierda están en B.', 'El vacío no tiene ningún elemento que se salga de B.'],
      trampas: { '1:∈': '{3} es un conjunto: B tiene el 3, no la caja {3}.', '3:⊄': 'El vacío está contenido en cualquier conjunto.', '2:⊆': 'El 9 no está en B: se sale.' }, ok: 'Elemento con ∈; conjunto con ⊆ o ⊄.' },
      '3 es un elemento: $3 \\in B$. $\\{3\\}$ es un conjunto: $\\{3\\} \\subseteq B$. $\\{3, 9\\}$ tiene el 9 afuera: $\\{3, 9\\} \\not\\subset B$. Y $\\varnothing \\subseteq B$.',
      'Primero mira si a la izquierda hay un elemento suelto o un conjunto entre llaves. Elemento: pertenecer. Conjunto: estar contenido.'),
    x('cj-arma-partes', 'Vale le pone a cada arepa, o no, **queso** (q) y **huevo** (h). Arma en los platos **todos** los subconjuntos de $\\{q, h\\}$, uno por plato.', {
      a: 'q', b: 'h', na: 'queso', nb: 'huevo', metas: ['∅', '{q}', '{h}', '{q, h}'], fichas: ['∅', '{q}', '{h}', '{q, h}', 'q', '{∅}'],
      mira: 'Cada ingrediente va o no va: busca los cuatro platos, del que no lleva nada al que lleva todo.',
      trampas: { q: 'q suelta es un elemento; un subconjunto va entre llaves.', '{∅}': '{∅} tiene un elemento, el vacío, y el vacío no es un ingrediente.' }, ok: 'Con 2 ingredientes salen 2 · 2 = 4 subconjuntos.' },
      'Cada ingrediente va o no va: $2 \\cdot 2 = 4$. Son $\\varnothing$ (la arepa sola), $\\{q\\}$, $\\{h\\}$ y $\\{q, h\\}$.',
      'Empieza por la arepa que no lleva nada y termina con la que lleva todo; en medio, las que llevan uno solo.'),
    x('cj-traslapa', 'Vale atiende la tienda los días **4, 8, 12 y 16** del mes; Tomás, los días **1, 3, 5, 7 y 9**. ¿Cuántos días atienden los dos? Mueve los círculos.', {
      A: ['4', '8', '12', '16'], B: ['1', '3', '5', '7', '9'], na: 'Vale', nb: 'Tomás', k0: 2, por: 'Ningún día está en las dos listas: los de Vale son pares y los de Tomás, impares.' },
      'Ningún día está en las dos listas: $A \\cap B = \\varnothing$. Cuando no comparten nada, los conjuntos son disjuntos y sus círculos no se tocan.',
      'Toma cada día de Vale y búscalo en la lista de Tomás. Fíjate si son pares o impares.'),
    x('cj-tiro-partes', 'Estira hasta el número de **subconjuntos** y toca **Probar**. Puedes fallar **una** vez.', { tiros: [
      { q: 'Subconjuntos de $\\{a, b, c\\}$', ver: '{a, b, c}', n: 3 },
      { q: 'Combinaciones de 4 salsas, cada una va o no va', ver: '4 salsas', n: 4 },
      { q: 'Subconjuntos del conjunto de las vocales', ver: '{a, e, i, o, u}', n: 5 }] },
      '$2^3 = 8$, $2^4 = 16$ y $2^5 = 32$: cada elemento duplica las opciones, porque va o no va.',
      'Cuenta los elementos y multiplica 2 por sí mismo esa cantidad de veces. No olvides el vacío.'),
  ]);

  const l3 = leccion('alg-0c', 'Operaciones entre conjuntos', guion(
    ['Diagrama de Venn', 'Dos círculos dentro de un rectángulo U: lo de uno solo, lo común en el cruce y lo de ninguno afuera.'],
    ['Unión e intersección', '$A \\cup B$: está en A o en B. $A \\cap B$: está en A y en B.'],
    ['Diferencia y complemento', '$A - B$: lo de A que no está en B. $A\'$: lo de U que no está en A. El orden importa en la diferencia.'],
    ['Diferencia simétrica', '$A \\triangle B$: en uno o en otro, pero no en los dos. Con tres conjuntos hay 8 zonas.'],
    ['Contar sin repetir', '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$: lo común se resta una vez.']), [
    x('cj-jugos', 'Vale hace jugo con **mango, mora y piña**; Tomás, con **mora, lulo y piña**. En la nevera también hay **coco**. Arrastra cada fruta a su zona.', {
      na: 'Vale', nb: 'Tomás', ok: 'Lo que comparten queda en el cruce: la intersección.', els: [
        { t: 'mango', z: 0, por: 'solo Vale le echa mango.' }, { t: 'mora', z: 1, por: 'la mora va en los dos jugos.' }, { t: 'piña', z: 1, por: 'la piña va en los dos jugos.' },
        { t: 'lulo', z: 2, por: 'solo Tomás le echa lulo.' }, { t: 'coco', z: 3, por: 'el coco está en la nevera, pero en ningún jugo.' }] },
      'Mora y piña están en los dos: $A \\cap B = \\{\\text{mora}, \\text{piña}\\}$. La unión junta las cuatro frutas de los jugos; el coco queda afuera, en U.',
      'Pregúntale a cada fruta dos cosas: ¿va en el jugo de Vale? ¿va en el de Tomás? Si las dos respuestas son sí, va en el cruce.'),
    x('cj-opera', 'A son las letras de **PERA** y B, las de **PIÑA**. Arrastra el resultado de cada operación. Al comprobar, cada zona se pinta.', {
      wa: 'PERA', wb: 'PIÑA', ops: [['A ∪ B', ['a', 'i', 'b']], ['A ∩ B', ['i']], ['A − B', ['a']], ['B − A', ['b']]],
      metas: ['{p, e, r, a, i, ñ}', '{p, a}', '{e, r}', '{i, ñ}'], fichas: ['{p, e, r, a, i, ñ}', '{p, a}', '{e, r}', '{i, ñ}', '{e, r, i, ñ}', '{a}'],
      mira: ['La unión junta todas las letras de las dos palabras, sin repetir.', 'La intersección tiene solo las letras que están en las dos palabras.', 'A − B: letras de PERA que no están en PIÑA.', 'B − A: letras de PIÑA que no están en PERA.'],
      trampas: { '0:{e, r, i, ñ}': 'Esas son las que están en una sola palabra: faltan las comunes.', '1:{a}': 'La p también está en las dos palabras.', '2:{i, ñ}': 'Esas son de PIÑA: A − B parte de PERA.', '3:{e, r}': 'Esas son de PERA: B − A parte de PIÑA.' }, ok: 'Cada operación es una zona del diagrama.' },
      '$A = \\{p, e, r, a\\}$ y $B = \\{p, i, \\text{ñ}, a\\}$. Unión: $\\{p, e, r, a, i, \\text{ñ}\\}$. Común: $\\{p, a\\}$. $A - B = \\{e, r\\}$ y $B - A = \\{i, \\text{ñ}\\}$.',
      'Escribe primero las letras de cada palabra sin repetir. Después busca las que comparten: eso decide las cuatro respuestas.'),
    x('cj-casilleros', 'En el colegio hay 12 casilleros. A son los de número **múltiplo de 3**. Toca **todos** los de $A\'$, el complemento de A.', { n: 12, A: [3, 6, 9, 12], regla: 'múltiplos de 3' },
      'Los múltiplos de 3 del 1 al 12 son 3, 6, 9 y 12. El complemento es todo lo demás de U: $A\' = \\{1, 2, 4, 5, 7, 8, 10, 11\\}$.',
      'Primero ubica los múltiplos de 3 contando de 3 en 3. Todo lo que sobre en U es el complemento.'),
    x('cj-elige-op', 'Vale regala un sticker a quien va a **una sola** de las dos actividades, danza o teatro. Lleva la ficha a la operación que dice quiénes reciben.', {
      op: 4, na: 'danza', nb: 'teatro', ok: 'Una sola de las dos: la diferencia simétrica.', els: [{ t: 'Ana', z: 'a' }, { t: 'Luis', z: 'a' }, { t: 'Sara', z: 'i' }, { t: 'Teo', z: 'b' }, { t: 'Ian', z: 'b' }, { t: 'Mía', z: 'o' }],
      mira: ['La unión también incluye a Sara, que va a las dos actividades.', 'La intersección es solo quien va a las dos: la frase pide lo contrario.', 'Así solo reciben los de danza: faltan los que van solo a teatro.', 'Así solo reciben los de teatro: faltan los que van solo a danza.', 'Esa es la buena.'] },
      'Ana, Luis, Teo e Ian van a una sola; Sara va a las dos y Mía a ninguna. Eso es $A \\triangle B = (A - B) \\cup (B - A)$.',
      'Fíjate en Sara, que va a las dos, y en Mía, que no va a ninguna. ¿Cuál operación deja por fuera a las dos?'),
    x('cj-tres-zonas', 'En $U = \\{1, \\dots, 15\\}$: A son los pares, B los múltiplos de 5 y C los menores que 9. Arrastra cada número a su zona.', {
      ea: 'pares', eb: 'múlt. de 5', ec: 'menores que 9', u: 'U: del 1 al 15', ok: 'Cada número quedó en la zona de las condiciones que cumple.', els: [
        { t: '10', z: 3, por: 'el 10 es par y múltiplo de 5, pero no es menor que 9.' }, { t: '4', z: 5, por: 'el 4 es par y menor que 9, pero no es múltiplo de 5.' },
        { t: '5', z: 6, por: 'el 5 es múltiplo de 5 y menor que 9, pero no es par.' }, { t: '7', z: 4, por: 'el 7 solo cumple ser menor que 9.' },
        { t: '12', z: 1, por: 'el 12 solo cumple ser par.' }, { t: '15', z: 2, por: 'el 15 solo cumple ser múltiplo de 5.' }, { t: '9', z: 0, por: 'el 9 no cumple ninguna de las tres.' }] },
      '10: A y B. 4: A y C. 5: B y C. 7: solo C. 12: solo A. 15: solo B. El 9 no cumple ninguna: afuera de los círculos, dentro de U. Nadie llega al centro.',
      'A cada número hazle las tres preguntas: ¿es par? ¿es múltiplo de 5? ¿es menor que 9? Las respuestas «sí» dicen en qué círculos va.'),
    x('cj-encuesta', 'En un curso de **34** estudiantes, **21** juegan fútbol, **18** baloncesto y **3** ninguno de los dos. Mueve la perilla hasta cuántos juegan **los dos**.', { T: 34, a: 21, b: 18, n: 3, na: 'fútbol', nb: 'baloncesto' },
      'Los que juegan algo son $34 - 3 = 31$. Sumar $21 + 18 = 39$ cuenta dos veces a los del cruce: $39 - 31 = 8$ juegan los dos.',
      'Primero quita a los que no juegan nada. Después compara esa cifra con 21 + 18: lo que sobra se contó dos veces.'),
    x('cj-zonas-tienda', 'En la tienda del barrio, de **50** clientes, **28** compraron pan, **19** leche y **9** las dos cosas. Llena las cuatro zonas.', {
      T: 50, na: 'pan', nb: 'leche', a: 28, b: 19, metas: ['19', '9', '10', '12'], fichas: ['19', '9', '10', '12', '28', '22'],
      mira: ['A los 28 de pan quítales los que compran las dos cosas.', 'Empieza por el centro: el dato de los que compran las dos.', 'A los 19 de leche quítales los que compran las dos cosas.', 'Suma las tres zonas de adentro y réstalo de 50.'],
      trampas: { '0:28': 'Esos son todos los de pan: incluye a los que también compran leche.', '3:22': 'Esos son los que no compran pan; algunos sí compran leche.' }, ok: 'Cada cliente quedó contado una vez.' },
      'Centro: 9. Solo pan: $28 - 9 = 19$. Solo leche: $19 - 9 = 10$. Ninguno: $50 - (19 + 9 + 10) = 12$.',
      'Llena primero el cruce; después réstalo a cada total. Lo que falte para 50 no compró ninguna de las dos cosas.'),
    x('cj-tiro-union', 'Estira hasta el número que pide cada encuesta y toca **Probar**. Puedes fallar **una** vez.', { tiros: [
      { q: '15 tienen perro, 12 gato y 5 las dos mascotas. ¿Cuántos tienen alguna?', na: 'perro', nb: 'gato', a: 15, b: 12, i: 5, pide: 'union' },
      { q: '18 leen cómics, 14 novelas y 7 las dos cosas. ¿Cuántos leen algo?', na: 'cómics', nb: 'novelas', a: 18, b: 14, i: 7, pide: 'union' },
      { q: '19 van a natación y 17 a ajedrez; en total son 30. ¿Cuántos van a las dos?', na: 'natación', nb: 'ajedrez', a: 19, b: 17, u: 30, pide: 'cruce' }] },
      '$15 + 12 - 5 = 22$ y $18 + 14 - 7 = 25$. En el último, al revés: $19 + 17 - 30 = 6$ van a las dos.',
      'Suma los dos grupos y quita una vez los que están en los dos. En el último, lo que la suma se pasa del total es el cruce.'),
  ]);

  ARI.rehace('conjuntos', [l1, l2, l3], [
    ['alg-0a', 'Pertenecer: ∈ si el elemento cumple la regla, ∉ si no.', x('cj-pertenece', 'D es el conjunto de los días de la semana que empiezan por **m**. Arrastra $\\in$ o $\\notin$ a cada renglón.', {
      nombre: 'D', rows: ['martes', 'lunes', 'miércoles', 'domingo'], set: ['martes', 'miércoles'], metas: ['∈', '∉', '∈', '∉'], fichas: si,
      mira: ['Mira con qué letra empieza martes.', 'Mira con qué letra empieza lunes.', 'Mira con qué letra empieza miércoles.', 'Mira con qué letra empieza domingo.'], ok: 'Solo martes y miércoles empiezan por m.' },
      'Martes y miércoles empiezan por m: pertenecen. Lunes y domingo no: $D = \\{\\text{martes}, \\text{miércoles}\\}$.', 'Di en voz alta cada día y mira su primera letra.')],
    ['alg-0a', 'El cardinal cuenta cada elemento una sola vez, aunque aparezca repetido.', x('cj-sin-repetir', 'T es el conjunto de las letras de **CHOCOLATE**. Mueve la perilla hasta $n(T)$.', { w: 'CHOCOLATE', nombre: 'T', max: 10 },
      'CHOCOLATE tiene 9 letras; la c y la o se repiten: $T = \\{c, h, o, l, a, t, e\\}$ y $n(T) = 7$.', 'Anota cada letra la primera vez que aparece y no vuelvas a contarla.')],
    ['alg-0b', 'Vacío, unitario, finito o infinito según cuántos elementos tenga el conjunto.', x('cj-cuantos', '¿Cuántos elementos tiene cada conjunto? Arrastra la ficha.', {
      cards: ['naturales entre 4 y 5', 'capitales de Colombia', 'dedos de una mano', 'múltiplos de 7'], metas: ['0', '1', '5', 'infinitos'], fichas: ['0', '1', '5', 'infinitos', '7'],
      mira: ['Entre 4 y 5 no hay ningún número natural.', 'Colombia tiene una sola capital.', 'Cuenta los dedos de una mano.', 'Los múltiplos de 7 siguen sin fin.'], ok: 'Vacío, unitario, finito e infinito.' },
      'No hay naturales entre 4 y 5: vacío. Bogotá: unitario. Cinco dedos: finito. Los múltiplos de 7 no se acaban: infinito.', 'Piensa si puedes terminar de contar y cuántos te quedan.')],
    ['alg-0b', 'Subconjunto: todos sus elementos están en el otro; el vacío y el mismo conjunto cuentan.', x('cj-cabe-en', '$B = \\{2, 4, 6, 8\\}$. Toca **todos** los subconjuntos de B.', { B: '{2, 4, 6, 8}', casos: [
      { t: '{2, 8}', si: true }, { t: '{4, 5}', si: false, no: 'El 5 no está en B.' }, { t: '∅', si: true, falta: 'El vacío es subconjunto de cualquier conjunto.' },
      { t: '{6}', si: true }, { t: '{2, 4, 6, 8}', si: true, falta: 'B es subconjunto de sí mismo.' }, { t: '{8, 10}', si: false, no: 'El 10 no está en B.' }] },
      '$\\{2, 8\\}$, $\\varnothing$, $\\{6\\}$ y B mismo son subconjuntos. $\\{4, 5\\}$ y $\\{8, 10\\}$ tienen un elemento fuera de B.', 'Revisa cada elemento contra B; un solo elemento afuera basta para descartar.')],
    ['alg-0c', 'Unión, intersección y diferencias: cada una es una zona del diagrama.', x('cj-opera', 'A son las letras de **LIMA** y B, las de **PALO**. Arrastra el resultado de cada operación.', {
      wa: 'LIMA', wb: 'PALO', ops: [['A ∪ B', ['a', 'i', 'b']], ['A ∩ B', ['i']], ['A − B', ['a']], ['B − A', ['b']]],
      metas: ['{l, i, m, a, p, o}', '{l, a}', '{i, m}', '{p, o}'], fichas: ['{l, i, m, a, p, o}', '{l, a}', '{i, m}', '{p, o}', '{i, m, p, o}', '{a}'],
      mira: ['Junta todas las letras sin repetir.', 'Solo las letras que están en las dos palabras.', 'Letras de LIMA que no están en PALO.', 'Letras de PALO que no están en LIMA.'], ok: 'Cada operación es una zona.' },
      '$A = \\{l, i, m, a\\}$, $B = \\{p, a, l, o\\}$: unión $\\{l, i, m, a, p, o\\}$, común $\\{l, a\\}$, $A - B = \\{i, m\\}$ y $B - A = \\{p, o\\}$.', 'Busca primero las letras comunes: la l y la a.')],
    ['alg-0c', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B): lo común se resta una vez.', x('cj-encuesta', 'De **40** personas, **24** toman café, **20** té y **6** ninguna de las dos. Mueve la perilla hasta cuántas toman **las dos**.', { T: 40, a: 24, b: 20, n: 6, na: 'café', nb: 'té' },
      'Toman algo $40 - 6 = 34$. Como $24 + 20 = 44$, se contaron dos veces $44 - 34 = 10$: toman las dos.', 'Quita primero a los que no toman nada y compara con la suma de los dos grupos.')],
  ]);
})();

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): dos ejercicios por lección, con números amables.
ARI.calienta('alg-0a', [
  ARI.x('cj-lonchera', 'Hoy Vale solo empaca **bebidas** en su lonchera L. Arrastra adentro lo que pertenece a L.', { nombre: 'L', regla: 'solo bebidas', nota: '¡bebidas!', ok: 'En L quedó solo lo que se bebe.', els: [
    { t: 'jugo', z: 0, por: 'es una bebida, así que entra a L.' }, { t: 'pan', z: 1, por: 'no es una bebida, así que se queda afuera.' }, { t: 'agua', z: 0, por: 'es una bebida, así que entra a L.' }, { t: 'uva', z: 1, por: 'es una fruta, no una bebida: se queda afuera.' }] },
    'El jugo y el agua son bebidas: $\\text{jugo} \\in L$ y $\\text{agua} \\in L$. El pan y la uva no cumplen la regla: $\\text{pan} \\notin L$.', 'Pregúntale a cada cosa si se bebe. Si la respuesta es sí, entra a la lonchera.'),
  ARI.x('cj-sin-repetir', 'C es el conjunto de las letras de **CASA**. Mueve la perilla hasta $n(C)$, su número de elementos.', { w: 'CASA', nombre: 'C', max: 5 },
    'CASA tiene 4 letras, pero la a está dos veces y cuenta una sola: $C = \\{c, a, s\\}$ y $n(C) = 3$.', 'Di las letras de una en una y no vuelvas a contar la que ya dijiste.')]);
ARI.calienta('alg-0b', [
  ARI.x('cj-camisetas', 'En el equipo de Vale juegan las camisetas **2, 5, 7 y 8**. Solo el **5** hizo gol. El **11** es del rival. Arrastra cada camiseta a su zona.', { na: 'hicieron gol', nb: 'equipo de Vale', ok: 'Quien hizo gol también es del equipo: A cabe en B.', els: [
    { t: '5', z: 0, por: 'el 5 hizo gol, y es del equipo.' }, { t: '2', z: 1, por: 'el 2 es del equipo, pero no hizo gol.' }, { t: '7', z: 1, por: 'el 7 es del equipo, pero no hizo gol.' }, { t: '8', z: 1, por: 'el 8 es del equipo, pero no hizo gol.' }, { t: '11', z: 2, por: 'el 11 es del equipo rival.' }] },
    '$A = \\{5\\}$ queda dentro de $B = \\{2, 5, 7, 8\\}$, porque quien hizo gol es del equipo: $A \\subseteq B$. El 11 queda fuera de B.', 'Primero decide si la camiseta es del equipo. Si lo es, pregúntate si hizo gol.'),
  ARI.x('cj-cabe-en', '$B = \\{1, 2, 3\\}$. Toca **todos** los conjuntos que son subconjuntos de B.', { B: '{1, 2, 3}', casos: [
    { t: '{1, 2}', si: true }, { t: '{2, 4}', si: false, no: 'El 4 no está en B: con uno afuera ya no cabe.' }, { t: '{3}', si: true, falta: 'El conjunto {3} también cabe: su único elemento está en B.' }, { t: '∅', si: true, falta: 'El vacío también cabe: no tiene nada que se salga de B.' }] },
    'Los elementos de $\\{1, 2\\}$ y de $\\{3\\}$ están en B, y $\\varnothing$ no tiene ninguno que se salga. $\\{2, 4\\}$ no cabe por culpa del 4.', 'Busca cada elemento de la tarjeta dentro de B. Con uno que falte, no es subconjunto.')]);
ARI.calienta('alg-0c', [
  ARI.x('cj-jugos', 'Vale hace jugo con **fresa y uva**; Tomás, con **uva y pera**. En la nevera también hay **kiwi**. Arrastra cada fruta a su zona.', { na: 'Vale', nb: 'Tomás', ok: 'La fruta que comparten quedó en el cruce.', els: [
    { t: 'fresa', z: 0, por: 'solo Vale le echa fresa.' }, { t: 'uva', z: 1, por: 'la uva va en los dos jugos.' }, { t: 'pera', z: 2, por: 'solo Tomás le echa pera.' }, { t: 'kiwi', z: 3, por: 'el kiwi está en la nevera, pero en ningún jugo.' }] },
    'La uva está en los dos jugos: $A \\cap B = \\{\\text{uva}\\}$. La unión es $\\{\\text{fresa}, \\text{uva}, \\text{pera}\\}$ y el kiwi queda por fuera.', 'Busca primero la fruta que está en los dos jugos: esa va en el centro.'),
  ARI.x('cj-opera', 'A son las letras de **SOL** y B, las de **SAL**. Arrastra el resultado de cada operación.', { wa: 'SOL', wb: 'SAL', ops: [['A ∪ B', ['a', 'i', 'b']], ['A ∩ B', ['i']]], metas: ['{s, o, l, a}', '{s, l}'], fichas: ['{s, o, l, a}', '{s, l}', '{o, a}', '{s}'],
    mira: ['La unión junta las letras de las dos palabras, sin repetir.', 'La intersección tiene solo las letras que están en las dos palabras.'], trampas: { '0:{o, a}': 'Esas son las que no comparten: también van las comunes.', '1:{o, a}': 'Esas están en una sola palabra.', '1:{s}': 'Hay otra letra que también está en las dos.' }, ok: 'La unión junta y la intersección deja lo común.' },
    '$A = \\{s, o, l\\}$ y $B = \\{s, a, l\\}$. Juntas dan $\\{s, o, l, a\\}$ y en común tienen $\\{s, l\\}$.', 'Escribe una palabra debajo de la otra y encierra las letras que se repiten.')]);
