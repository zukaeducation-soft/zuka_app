// Generado por tools/empaquetar.js: no editar a mano.
(function () {
;
//#archivo js/courses/algebra.js
// Curso de Álgebra — sigue el orden de las clases 1 a 19 del cronograma 2026-2 de Álgebra y Trigonometría
// (UdeA) con el contenido del Manual de Álgebra y Trigonometría (Instituto de Matemáticas, UdeA, 2024).
// Desigualdades, recta y funciones viven en el curso de Cálculo (js/courses/calculo.js), como en su cronograma.
// Spec: docs/superpowers/specs/2026-11-07-cronograma-algebra-calculo-design.md

const COURSE_ALGEBRA = {
  id: 'algebra', level: 'Fundamentos', name: 'Álgebra', icon: 'x²', color: '#2079ff',
  tagline: 'El lenguaje de las matemáticas: números, ecuaciones y funciones para describir el mundo.',
  units: [
    {
      // Unidad 0 (specs 2026-11-09-algebra-conjuntos y 2026-11-11-conjuntos-desde-cero): conjuntos desde cero,
      // tres lecciones, cada una con su video y luego sus ejercicios; sin números ni desigualdades.
      world: 'conjuntos', title: 'Conjuntos',
      lessons: [
        {
          id: 'alg-0a', title: '¿Qué es un conjunto? Notación y pertenencia',
          // Video «El día que Plutón cambió de conjunto» (video/conjunto-cosmos, corte con audio de 212.5 s) en Bunny desde
          // el 2026-11-17; antes el lámina (video/conjunto-lamina, 2c656c56-…, 249.4 s) y el zoom (382cb7b6-…). Las escenas
          // son el respaldo, con los ejemplos del video (planetas, Plutón, las bases del ADN).
          // Spec 2026-11-11-conjuntos-desde-cero: sin desigualdades; ejemplos de la vida diaria.
          clip: { bunny: '70757aa9-4d65-4414-963e-12045eb3675f', duration: 212.5, scenes: [
            sc(7, 'Praga, 24 de agosto de 2006: los astrónomos votan y Plutón deja de ser planeta. Plutón no cambió: cambió la **regla** que decide quién entra. Un **conjunto** es una colección **bien definida** de objetos, y cada objeto que está en él es un **elemento**.', { title: '$P$: el conjunto de los planetas', steps: ['De cada objeto se puede decidir si está o no está', '«Los planetas más bonitos» depende de quién opine: no es un conjunto'] }),
            sc(6, '$\\in$ se lee «pertenece a» o «es elemento de»; $\\notin$, el mismo símbolo tachado, «no pertenece a». Los conjuntos se nombran con mayúscula.', { title: '$\\text{Marte} \\in P \\qquad \\text{Plutón} \\notin P$' }),
            sc(7, 'Por **extensión** se nombran todos los elementos, entre llaves y con comas; por **comprensión** se escribe la condición que cumplen. «:» se lee «tal que».', { title: '$P = \\{x : x \\text{ es un planeta}\\}$', steps: ['$P = \\{\\text{Mercurio}, \\text{Venus}, \\text{Tierra}, \\text{Marte}, \\text{Júpiter}, \\text{Saturno}, \\text{Urano}, \\text{Neptuno}\\}$', 'Las estrellas de la Vía Láctea no se pueden nombrar una por una: solo cabe la condición'] }),
            sc(7, 'El ADN se escribe con cuatro bases: millones de letras, pero solo cuatro elementos. En un conjunto no hay repetidos y el orden no importa. El **cardinal** $n(A)$ es el número de elementos de $A$.', { steps: ['$\\{A, C, G, T\\} = \\{T, G, C, A\\}$', '$n(P) = 8$'] }),
            sc(6, 'Un detalle fino: la Tierra es un elemento, pero $\\{\\text{Tierra}\\}$ es un conjunto con un solo elemento. Y Plutón no desapareció: salió de un conjunto y entró a otro, el de los planetas enanos.', { title: '$\\text{Tierra} \\in P \\qquad \\{\\text{Tierra}\\} \\notin P$' }),
          ] },
          ex: [
            play('arma-notacion', 'Toca las fichas en orden para escribir cada conjunto por **extensión**', {
              rounds: [
                { prompt: 'B: los colores de la bandera de Colombia', name: 'B', members: ['amarillo', 'azul', 'rojo'], chips: ['B', '=', '{', '}', ',', '(', ')', 'amarillo', 'azul', 'rojo', 'verde'] },
                { prompt: 'P: los puntos cardinales', name: 'P', members: ['norte', 'sur', 'este', 'oeste'], chips: ['P', '=', '{', '}', ',', '[', ']', 'norte', 'sur', 'este', 'oeste', 'arriba'] },
                { prompt: 'G: las vocales de la palabra GATO', name: 'G', members: ['a', 'o'], chips: ['G', '=', '{', '}', ',', '(', ')', 'a', 'o', 'e', 'g', 't'] },
              ],
            }, 'Un conjunto por extensión se escribe así: su nombre en mayúscula, el signo $=$, una llave que abre, los elementos separados por comas y una llave que cierra: $B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$. Los paréntesis y los corchetes no sirven para conjuntos. El orden de los elementos no importa, pero ninguno se repite: en GATO las vocales son solo $a$ y $o$.',
              { hint: 'Empieza por el nombre del conjunto y el signo =. Luego abre la llave, pon un elemento, una coma, otro elemento… y cierra la llave. Cuidado con las fichas que no pertenecen.' }),
            play('cumple-notacion', 'Mete o saca cada ficha de la bolsa para que **todas** las frases sean ciertas', {
              rounds: [
                { set: 'M', tokens: ['perro', 'gato', 'pez', 'ballena', 'rana', 'loro'], inside: [true, true, false, true, false, false] },
                { set: 'R', tokens: ['fresa', 'cereza', 'limón', 'banano'], inside: [true, true, false, false] },
              ],
            }, '$\\in$ dice que el elemento está dentro del conjunto y $\\notin$ que está afuera. Con las frases de la primera ronda, $M = \\{\\text{perro}, \\text{gato}, \\text{ballena}\\}$ (los mamíferos); en la segunda, $R = \\{\\text{fresa}, \\text{cereza}\\}$.',
              { hint: 'Lee cada frase en voz alta: «∈» es «pertenece a» (va adentro de la bolsa) y «∉» es «no pertenece a» (se queda afuera). Al lado de cada frase aparece un ✓ cuando ya se cumple.' }),
            play('atrapa-elementos', 'Atrapa los elementos que cumplen la condición y escribe el conjunto por **extensión**', {
              rounds: [
                { name: 'E', rule: 'x : x es una estación del año', pool: ['primavera', 'enero', 'verano', 'lluvia', 'otoño', 'sol', 'invierno', 'julio'], members: ['primavera', 'verano', 'otoño', 'invierno'] },
                { name: 'J', rule: 'x : x es un mes que empieza por J', pool: ['enero', 'junio', 'jueves', 'julio', 'agosto', 'febrero'], members: ['junio', 'julio'] },
                { name: 'O', rule: 'x : x es un océano', pool: ['Pacífico', 'Caribe', 'Atlántico', 'Índico', 'Amazonas', 'Ártico', 'Antártico', 'Andes'], members: ['Pacífico', 'Atlántico', 'Índico', 'Ártico', 'Antártico'] },
              ],
            }, 'Por comprensión se da la condición; por extensión se listan los elementos que la cumplen. $E$ tiene las cuatro estaciones (enero y julio son meses). $J = \\{\\text{junio}, \\text{julio}\\}$: jueves empieza por J pero es un día, no un mes. Y los océanos son cinco; el Caribe es un mar y el Amazonas, un río.',
              { hint: 'Prueba cada ficha en la condición, leyéndola completa: no basta con que «suene» parecido. Por ejemplo, ¿jueves es un mes?' }),
            play('tacha-repetidos', 'Tacha las letras que sobran para que quede el conjunto de letras de cada palabra', {
              rounds: [{ word: 'BANANA', name: 'L' }, { word: 'COCODRILO', name: 'C' }, { word: 'PERRERA', name: 'P' }],
            }, 'En un conjunto cada elemento se escribe una sola vez, así que las letras repetidas sobran: BANANA tiene 6 letras, pero su conjunto de letras es $\\{B, A, N\\}$ y $n = 3$. COCODRILO da $\\{C, O, D, R, I, L\\}$ y PERRERA da $\\{P, E, R, A\\}$.',
              { hint: 'Deja una sola copia de cada letra y tacha las demás. Las letras que todavía están repetidas se ven en amarillo.' }),
            num('¿Cuántos elementos tiene el conjunto de las letras de la palabra CARACOL?', 5,
              'Las letras distintas de CARACOL son $C, A, R, O, L$: el conjunto es $\\{C, A, R, O, L\\}$ y su cardinal es $5$, aunque la palabra tenga 7 letras.',
              { hint: 'Escribe las letras una por una y no repitas las que ya escribiste. Luego cuenta.' }),
            // Juego final de la lección (spec 2026-11-26-conjuntos-lamina): de la condición a los elementos, con un lazo.
            play('lazo-conjunto', 'Encierra con el dedo (o toca) los elementos que **pertenecen** a cada conjunto', {
              rounds: [
                { title: 'Ronda 1 · De la condición a los elementos', items: [
                  { name: 'F', rule: 'x es una fruta', members: ['mango', 'pera', 'uva', 'piña'], others: ['papa', 'queso', 'arroz', 'pan', 'sal'] },
                  { name: 'D', rule: 'x es un día que empieza por M', members: ['martes', 'miércoles'], others: ['lunes', 'mayo', 'marzo', 'jueves', 'mesa'] },
                ] },
                { title: 'Ronda 2 · La condición entera', items: [
                  { name: 'A', rule: 'x es un animal que vuela', members: ['águila', 'colibrí', 'murciélago', 'abeja'], others: ['pingüino', 'gato', 'delfín', 'avestruz'] },
                  { name: 'T', rule: 'x es una letra de TORO', members: ['t', 'o', 'r'], others: ['a', 'e', 's', 'u', 'd'] },
                ] },
              ],
            }, 'Un elemento pertenece al conjunto solo si cumple la condición entera. $F = \\{\\text{mango}, \\text{pera}, \\text{uva}, \\text{piña}\\}$. En $D$ solo entran martes y miércoles: mayo y marzo empiezan por M, pero son meses. En $A$ no entran el pingüino ni el avestruz: son aves, pero no vuelan. Y las letras de TORO son $\\{t, o, r\\}$: la $o$ se cuenta una sola vez, así que $n(T) = 3$.',
              { hint: 'Lee la condición completa y pruébala con cada palabra antes de encerrarla: tiene que cumplirla entera. Mira abajo cómo va quedando escrito el conjunto; si algo no debería estar, tócalo adentro para sacarlo.' }),
          ],
        },
        {
          id: 'alg-0b', title: 'Tipos de conjuntos y relaciones entre ellos',
          // Video «Donar es ser subconjunto» (video/conjunto-cosmos-2, corte con audio de 218.5 s) en Bunny desde el
          // 2026-11-17; antes el zoom (video/conjunto-zoom-2, de65d162-…, 118 s). Las escenas son el respaldo, con los
          // ejemplos del video (las marcas A, B y Rh de la sangre; modelo simplificado, ver su FACTS.md).
          clip: { bunny: 'e4d2c680-ddbc-4d0e-b472-6103a2b5f155', duration: 218.5, scenes: [
            sc(7, 'Viena, 1901: Karl Landsteiner descubre que los glóbulos rojos llevan marcas. Con las marcas A, B y el factor Rh, la sangre de cada persona es un conjunto.', { title: '$M = \\{A, B, Rh\\}$', steps: ['O negativo no lleva ninguna marca: $\\{\\ \\}$', 'A negativo lleva solo una: $\\{A\\}$'] }),
            sc(6, 'El conjunto **vacío** no tiene ningún elemento: se escribe $\\varnothing$ o $\\{\\ \\}$ y $n(\\varnothing) = 0$. Un conjunto **unitario** tiene un solo elemento. El vacío sí es un conjunto: está bien definido, nada pertenece a él.', { title: '$\\varnothing = \\{\\ \\} \\qquad \\{A\\}$: unitario' }),
            sc(7, 'Cada marca puede estar o no estar: $2 \\cdot 2 \\cdot 2$ combinaciones, los ocho tipos de sangre. El **conjunto de partes** $P(M)$ reúne todos los subconjuntos de $M$; sus elementos son conjuntos.', { title: '$n(P(M)) = 2^3 = 8$' }),
            sc(7, '$D \\subseteq R$ (**subconjunto**, «está contenido en») cuando todo elemento de $D$ está en $R$: así se puede donar, porque el cuerpo rechaza toda marca que no conoce. El vacío es subconjunto de todos: O negativo es donante universal.', { steps: ['$\\{A\\} \\subseteq \\{A, Rh\\}$', '$\\{A, B\\} \\not\\subseteq \\{A\\}$: sobra la marca B', '$\\varnothing \\subseteq A \\qquad A \\subseteq A$'] }),
            sc(6, 'Dos conjuntos son **iguales** si tienen exactamente los mismos elementos (cada uno es subconjunto del otro), y **disjuntos** si no comparten ninguno.', { steps: ['$A \\subseteq B$ y $B \\subseteq A \\implies A = B$', '$\\{A\\}$ y $\\{B\\}$: disjuntos', '$\\{A, Rh\\}$ y $\\{B, Rh\\}$: distintos, pero no disjuntos'] }),
          ] },
          ex: [
            play('arma-conjunto', 'Arma en las llaves un conjunto que cumpla lo que pide cada ronda', {
              pool: ['perro', 'gato', 'loro', 'pez', 'vaca', 'oveja'],
              sets: { A: ['perro', 'gato', 'loro'], B: ['vaca', 'oveja'] },
              rounds: [
                { text: 'Un conjunto vacío (usa «∅ Vaciar»)', rule: { size: 0 }, example: [] },
                { text: 'Un conjunto unitario que sea subconjunto de A', rule: { size: 1, subsetOf: ['perro', 'gato', 'loro'] }, example: ['gato'] },
                { text: 'Un conjunto igual a B', rule: { equal: ['vaca', 'oveja'] }, example: ['oveja', 'vaca'] },
                { text: 'Un conjunto disjunto de A, con al menos dos elementos', rule: { disjointFrom: ['perro', 'gato', 'loro'], minSize: 2 }, example: ['pez', 'vaca'] },
                { text: 'Un conjunto con cuatro elementos del que A sea subconjunto', rule: { contains: ['perro', 'gato', 'loro'], size: 4 }, example: ['perro', 'gato', 'loro', 'pez'] },
              ],
            }, 'El vacío no lleva nada: $\\varnothing$. Un unitario tiene un solo elemento, y si es subconjunto de $A$ ese elemento debe estar en $A$ (sirven $\\{\\text{perro}\\}$, $\\{\\text{gato}\\}$ o $\\{\\text{loro}\\}$). Igual a $B$ es tener justo vaca y oveja, en cualquier orden. Disjunto de $A$ es no compartir ningún elemento con $A$. Y para que $A$ sea subconjunto de tu conjunto, este debe tener los tres elementos de $A$, y uno más.',
              { hint: 'Lee la condición palabra por palabra: «vacío» es sin elementos (el botón «∅ Vaciar» deja las llaves sin nada), «unitario» es uno solo, «subconjunto de A» es usar solo elementos de A, «disjunto» es no compartir ninguno. Puede haber varias respuestas buenas.' }),
            play('mueve-circulos', 'Arrastra el círculo B para dibujar cómo se relacionan los dos conjuntos', {
              rounds: [
                { A: '{do, re, mi, fa, sol, la, si}', B: '{do, mi, sol}', rB: 0.5, rel: 'sub' },
                { A: '{x : x es una vocal de PERA}', B: '{e, a}', rB: 1, rel: 'equal' },
                { A: '{mar, río, lago}', B: '{montaña, volcán}', rB: 0.6, rel: 'disjoint' },
                { A: '{rojo, azul, amarillo}', B: '{azul, verde}', rB: 0.6, rel: 'overlap' },
              ],
            }, 'Las tres notas de $B$ están en $A$: $B \\subseteq A$ y su círculo va adentro. Las vocales de PERA son justo $e$ y $a$: $A = B$, los círculos se enciman. Agua y montañas no comparten nada: son **disjuntos**. Y los colores comparten solo el azul: los círculos se cruzan.',
              { hint: 'Busca elementos que estén en los dos conjuntos. Si todos los de B están en A, B va adentro; si no comparten ninguno, sepáralos; si comparten algunos, crúzalos; si tienen exactamente los mismos, enciméralos.' }),
            play('cubo-partes', 'Arma cada subconjunto con los interruptores y enciéndelo: **todos**, sin repetir ninguno', {
              rounds: [
                { title: 'Ronda 1 · Dos elementos', items: [{ name: 'A', elements: ['x', 'y'] }] },
                { title: 'Ronda 2 · Tres elementos', items: [{ name: 'B', elements: ['1', '2', '3'] }, { name: 'C', elements: ['a', 'b', 'c'], start: 7 }] },
              ],
            }, 'Cada elemento entra o no entra en un subconjunto. Con dos elementos hay 4 subconjuntos: $\\varnothing$, uno solo de cada uno y los dos juntos. Con tres hay 8: el vacío, tres de un elemento, tres de dos y el conjunto completo. En el retículo, dos subconjuntos están unidos cuando se diferencian en un solo elemento: por eso el «?» unido a $\\{1\\}$ y a $\\{3\\}$ es $\\{1, 3\\}$. El vacío y el conjunto completo también cuentan.',
              { hint: 'Organízate por tamaños: primero el vacío, luego los de un elemento, luego los de dos… Los niveles del retículo van por tamaño, así que los «?» te dicen cuántos faltan de cada uno. Antes de encender, revisa que ese subconjunto no esté ya prendido.' }),
            num('En un pasillo hay 4 bombillos, y cada uno puede estar prendido o apagado. ¿De cuántas formas distintas se puede ver el pasillo, contando todos apagados?', 16,
              'Cada forma es el conjunto de bombillos prendidos: un subconjunto de los 4. Por tamaños: ninguno prendido (1), uno (4), dos (6), tres (4) y los cuatro (1): $1 + 4 + 6 + 4 + 1 = 16$. Es lo mismo que duplicar con cada bombillo nuevo: $2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$.',
              { hint: 'Cuenta por tamaños, como en el video: ¿cuántas formas hay con ningún bombillo prendido?, ¿con uno?, ¿con dos?… Y suma todo.' }),
            // Juego final de la lección (spec 2026-11-26-conjuntos-lamina): relaciones entre conjuntos, sin reloj.
            play('orbita-conjuntos', 'Marca **todos** los conjuntos que cumplen la relación de cada reto', {
              rounds: [
                { title: 'Ronda 1 · Subconjuntos e iguales', items: [
                  { kind: 'sub', A: ['a', 'b', 'c', 'd'], sets: [['a', 'b'], ['a', 'e'], [], ['b', 'c', 'd'], ['c', 'g'], ['d']] },
                  { kind: 'igual', A: ['1', '2', '3'], sets: [['2', '3', '1'], ['1', '2'], ['1', '3', '2', '1'], ['1', '2', '4'], ['3', '1', '2'], ['3']] },
                ] },
                { title: 'Ronda 2 · Disjuntos y unitarios', items: [
                  { kind: 'disj', A: ['x', 'y', 'z'], sets: [['p', 'q'], ['x', 'p'], [], ['z'], ['s', 't', 'q'], ['q', 'x', 'r']] },
                  { kind: 'unit', sets: [['α'], ['δ', 'α'], ['δ', 'δ'], [], ['ε', 'ζ', 'γ'], ['β']] },
                ] },
              ],
            }, 'Subconjunto de $A$: todos sus elementos están en $A$ (el vacío siempre lo es). Iguales: tienen los mismos elementos, sin importar el orden ni si alguno se escribió dos veces. Disjuntos: no comparten ningún elemento, y el vacío no comparte nada con nadie. Unitario: tiene un solo elemento distinto, así que $\\{\\delta, \\delta\\}$ también lo es.',
              { hint: 'Revisa cada conjunto elemento por elemento contra $A$. Para «subconjunto» basta un intruso para descartarlo; para «disjuntos» basta uno compartido. No olvides mirar el vacío: ¿cumple la relación?' }),
          ],
        },
        {
          id: 'alg-0c', title: 'Operaciones entre conjuntos',
          // Video «Tres luces, ocho colores» (video/conjunto-cosmos-3, corte con audio de 191.4 s) en Bunny desde el
          // 2026-11-17; antes el zoom (video/conjunto-zoom-3, 099c6af5-…, 120 s). Las escenas son el respaldo, con los
          // ejemplos del video (las tres luces de un píxel y sus ocho colores).
          clip: { bunny: 'fa037ef4-0e95-493e-898b-ed0456c26714', duration: 191.4, scenes: [
            sc(7, 'Cada píxel de una pantalla tiene solo tres luces: roja, verde y azul (Maxwell proyectó así la primera foto en color, en Londres, 1861). Con cada luz prendida o apagada salen ocho colores: ese es el **universo** $U$. En el **diagrama de Venn**, $R$ son los colores que llevan luz roja y $G$ los que llevan luz verde.', { steps: ['$R = \\{\\text{rojo}, \\text{amarillo}, \\text{magenta}, \\text{blanco}\\}$', '$G = \\{\\text{verde}, \\text{amarillo}, \\text{cian}, \\text{blanco}\\}$'] }),
            sc(6, '**Unión** («o»): lo que está en $R$ o en $G$, incluidos los que están en los dos. **Intersección** («y»): lo que está en $R$ y también en $G$. Ahí está el amarillo: luz roja y verde a la vez.', { steps: ['$R \\cup G$: seis colores', '$R \\cap G = \\{\\text{amarillo}, \\text{blanco}\\}$'] }),
            sc(7, '**Diferencia**: lo que está en $R$ pero no en $G$; el orden importa. **Complemento**: lo que está en $U$ pero no en $R$, y depende del universo. **Diferencia simétrica**: lo que está en uno solo de los dos.', { steps: ['$R - G = \\{\\text{rojo}, \\text{magenta}\\}$', '$R^c = U - R = \\{\\text{negro}, \\text{verde}, \\text{azul}, \\text{cian}\\}$', '$R \\,\\triangle\\, G = (R - G) \\cup (G - R)$'] }),
            sc(6, 'Para contar la unión, los del cruce se contaron dos veces: se resta la intersección. Con la tercera luz, los tres círculos hacen ocho zonas, y en el centro está el blanco.', { title: '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$', steps: ['$4 + 4 - 2 = 6$', '$R \\cap G \\cap B = \\{\\text{blanco}\\}$'] }),
          ] },
          ex: [
            play('reparte-venn', 'Pon cada elemento de $U$ en su zona del diagrama de Venn', {
              rounds: [
                { U: ['Luis', 'Sara', 'Tomás', 'Vera', 'Iván', 'Rosa', 'Nico'], A: ['Luis', 'Sara', 'Tomás', 'Vera'], B: ['Sara', 'Vera', 'Iván'] },
                { U: ['mango', 'uva', 'pera', 'kiwi', 'limón', 'coco'], A: ['mango', 'uva', 'kiwi'], B: ['kiwi', 'limón'] },
              ],
            }, 'Lo que está en los dos conjuntos va en el centro ($A \\cap B$): Sara y Vera, y el kiwi. Lo que está en uno solo va en su luna, y lo que no está en ninguno queda fuera de los círculos, pero dentro de $U$: Rosa y Nico, y la pera y el coco.',
              { hint: 'Empieza por los elementos que aparecen en las dos listas: van donde se cruzan los círculos. Después reparte los demás, y los que no estén en ninguna lista déjalos afuera.' }),
            play('atrapa-elementos', 'Escribe el resultado de cada operación tocando sus elementos', {
              rounds: [
                { expr: 'A ∪ B', given: ['A = {rojo, azul, verde, negro}', 'B = {verde, blanco, negro}'], pool: ['rojo', 'azul', 'verde', 'negro', 'blanco', 'gris'], members: ['rojo', 'azul', 'verde', 'negro', 'blanco'] },
                { expr: 'A ∩ B', given: ['A = {rojo, azul, verde, negro}', 'B = {verde, blanco, negro}'], pool: ['rojo', 'azul', 'verde', 'negro', 'blanco', 'gris'], members: ['verde', 'negro'] },
                { expr: 'A − B', given: ['A = {rojo, azul, verde, negro}', 'B = {verde, blanco, negro}'], pool: ['rojo', 'azul', 'verde', 'negro', 'blanco', 'gris'], members: ['rojo', 'azul'] },
                { expr: 'Bᶜ', given: ['U = {rojo, azul, verde, negro, blanco, gris}', 'B = {verde, blanco, negro}'], pool: ['rojo', 'azul', 'verde', 'negro', 'blanco', 'gris'], members: ['rojo', 'azul', 'gris'] },
              ],
            }, 'La unión junta las dos listas sin repetir: $\\{\\text{rojo}, \\text{azul}, \\text{verde}, \\text{negro}, \\text{blanco}\\}$. La intersección deja lo común: verde y negro. $A - B$ quita de $A$ lo que también está en $B$: rojo y azul. Y el complemento de $B$ es lo del universo que no está en $B$: rojo, azul y gris.',
              { hint: 'Traduce el símbolo a palabras: ∪ es «está en A o en B», ∩ es «está en los dos», − es «está en A pero no en B» y ᶜ es «no está». Revisa ficha por ficha.' }),
            play('pinta-venn', 'Pinta las zonas de cada operación', {
              rounds: [
                { text: 'B − A', n: 2, f: (a, b) => b && !a },
                { text: '(A ∪ B)ᶜ', n: 2, f: (a, b) => !(a || b) },
                { text: 'A △ B', n: 2, f: (a, b) => a !== b },
                { text: 'Bᶜ', n: 2, f: (a, b) => !b },
              ],
            }, '$B - A$ es solo la luna de $B$. $(A \\cup B)^c$ es lo de afuera de los dos círculos. $A \\,\\triangle\\, B$ son las dos lunas (lo que está en uno solo). Y $B^c$ es todo lo que no está en $B$: la luna de $A$ y lo de afuera.',
              { hint: 'Piensa en cada zona por separado y pregúntate: ¿esta zona está en A?, ¿está en B? Luego mira si cumple la operación.' }),
            play('pinta-venn', 'Ahora con tres conjuntos: pinta las zonas de cada operación', {
              rounds: [
                { text: 'A ∩ B ∩ C', n: 3, f: (a, b, c) => a && b && c },
                { text: 'A ∩ (B ∪ C)', n: 3, f: (a, b, c) => a && (b || c) },
                { text: 'A − (B ∪ C)', n: 3, f: (a, b, c) => a && !b && !c },
                { text: '(A ∩ B) ∪ C', n: 3, f: (a, b, c) => (a && b) || c },
              ],
            }, '$A \\cap B \\cap C$ es la zona del centro, común a los tres. $A \\cap (B \\cup C)$ es lo de $A$ que también toca a $B$ o a $C$. $A - (B \\cup C)$ es la parte de $A$ que no toca a nadie. Y $(A \\cap B) \\cup C$ es todo el círculo $C$ más lo común de $A$ y $B$.',
              { hint: 'Resuelve primero lo de los paréntesis y piensa qué zonas lo cumplen; después aplica la operación de afuera.' }),
            play('encuesta-venn', 'Reparte a las personas de la encuesta en las zonas del diagrama', {
              rounds: [
                { text: 'En un grupo de 30 amigos, 18 tienen perro, 12 tienen gato y 5 tienen los dos.', labels: ['perro', 'gato'], total: 30, a: 18, b: 12, both: 5 },
                { text: 'En un curso de 40 estudiantes, a 22 les gusta leer, a 18 dibujar y a 7 las dos cosas.', labels: ['leer', 'dibujar'], total: 40, a: 22, b: 18, both: 7 },
              ],
            }, 'Se empieza por el centro: los que están en los dos. Solo perro: $18 - 5 = 13$; solo gato: $12 - 5 = 7$; así van $13 + 5 + 7 = 25$ y quedan $30 - 25 = 5$ sin ninguna mascota. En el curso: 15 solo leen, 7 hacen las dos, 11 solo dibujan y 7 ninguna.',
              { hint: 'Llena primero la zona del centro. Después, a cada grupo réstale esa cantidad para saber cuántos están solo en él. Lo que falte para el total no está en ninguno.' }),
            // Juego final de la lección (spec 2026-11-26-conjuntos-lamina): leer una zona del diagrama como operación.
            play('descifra-zona', 'Arma la operación que pinta **justo** la zona rayada', {
              rounds: [
                { title: 'Ronda 1 · Una operación', items: [{ zones: [3] }, { zones: [1] }, { zones: [1, 2] }] },
                { title: 'Ronda 2 · Con complementos', items: [{ zones: [0] }, { zones: [0, 1, 3] }, { zones: [0, 1, 2] }] },
              ],
            }, 'Donde se cruzan los círculos es $A \\cap B$. La luna de $A$ es $A - B$, y las dos lunas juntas son $A \\,\\triangle\\, B$. Lo de afuera de los dos círculos es $A^c \\cap B^c$, que es lo mismo que $(A \\cup B)^c$. Todo menos la luna de $B$ es $A \\cup B^c$. Y todo menos el centro es $A^c \\cup B^c$, lo mismo que $(A \\cap B)^c$.',
              { hint: 'Mira la zona rayada por partes: ¿incluye la luna de $A$?, ¿la de $B$?, ¿el centro?, ¿lo de afuera? Si incluye lo de afuera, vas a necesitar algún complemento. Cambia una rueda a la vez y fíjate qué se pinta.' }),
          ],
        },
      ],
    },
    {
      world: 'numeros', title: 'Sistemas numéricos y axiomas',
      lessons: [
        {
          id: 'alg-11', title: 'Los números naturales y los enteros',
          // Parte 1 de sistemas numéricos (spec 2026-11-11-sistemas-numericos-desde-cero): video N1
          // (video/clase_alg_u1_n1_naturales), en Bunny; las escenas son el respaldo. Libro UdeA §1.1.
          clip: { bunny: 'a05c46b4-a0b6-4ee8-8103-b775378e43c4', duration: 118, scenes: [
            sc(6, 'Los números también forman **conjuntos**, con letras de doble trazo. Los **naturales** sirven para contar.', { title: '$\\mathbb{N} = \\{1, 2, 3, \\dots\\}$', steps: ['$5 \\in \\mathbb{N}$, $\\;-2 \\notin \\mathbb{N}$, $\\;\\tfrac12 \\notin \\mathbb{N}$'] }),
            sc(6, 'Sumar o multiplicar naturales da otro natural; restar no siempre: $2 - 5$ no es natural.', { title: '$2 - 5 = -3$' }),
            sc(6, 'Los **enteros** agregan el cero y los negativos. Cada entero tiene su **opuesto**, al otro lado del cero.', { title: '$\\mathbb{Z} = \\{\\dots, -2, -1, 0, 1, 2, \\dots\\}$', steps: ['$4 + (-4) = 0$'] }),
            sc(6, 'Todo natural es entero: $\\mathbb{N} \\subseteq \\mathbb{Z}$. Lo que sobra es $\\mathbb{Z} - \\mathbb{N} = \\{\\dots, -2, -1, 0\\}$.', { title: '$\\mathbb{N} \\subseteq \\mathbb{Z}$' }),
          ] },
          ex: [
            play('atrapa-elementos', 'Escribe el resultado de cada operación tocando sus elementos', {
              rounds: [
                { expr: 'A ∩ ℕ', given: ['A = {−3, 0, 2, 7, −1, 5}', 'ℕ = {1, 2, 3, …}'], pool: ['−3', '0', '2', '7', '−1', '5'], members: ['2', '7', '5'] },
                { expr: 'A − ℕ', given: ['A = {−3, 0, 2, 7, −1, 5}', 'ℕ = {1, 2, 3, …}'], pool: ['−3', '0', '2', '7', '−1', '5'], members: ['−3', '0', '−1'] },
              ],
            }, 'Como en la unidad de conjuntos: $A \\cap \\mathbb{N}$ deja los elementos de $A$ que también son naturales, $\\{2, 7, 5\\}$. $A - \\mathbb{N}$ quita de $A$ los naturales y quedan $\\{-3, 0, -1\\}$: los negativos y el cero, que no sirven para contar.',
              { hint: 'Revisa cada número de A: ¿sirve para contar objetos (uno, dos, tres…)? ¿Qué pasa con el cero: cuántos objetos cuenta?' }),
            play('ascensor', 'Lleva el ascensor al piso donde termina cada viaje', {
              min: -5, max: 6,
              rounds: [
                { start: 2, move: -6, text: 'Estás en el piso 2 y bajas 6 pisos' },
                { start: -3, move: 3, text: 'Estás en el sótano 3 y subes 3 pisos' },
                { start: -1, move: -4, text: 'Estás en el sótano 1 y bajas 4 pisos más' },
              ],
            }, 'Subir es sumar y bajar es restar: $2 - 6 = -4$ (pasas por la calle y llegas al sótano 4), $-3 + 3 = 0$ (un número y su opuesto suman cero: vuelves a la calle) y $-1 - 4 = -5$.',
              { hint: 'Cuenta piso por piso desde la banderita. La calle es el 0: al bajar de ella entras a los sótanos, que llevan signo menos. Subir desde un sótano te acerca a la calle.' }),
            play('recta-espejo', 'Pon en la recta el número que describe cada ronda', {
              min: -6, max: 6,
              rounds: [
                { text: 'el opuesto de 5', value: -5 },
                { text: '−(−3)', value: 3 },
                { text: 'el número que sumado con 6 da 0', value: -6 },
                { text: 'el opuesto del opuesto de −1', value: -1 },
                { text: '−(−(−2))', value: -2 },
              ],
            }, 'El opuesto de un número es su reflejo al otro lado del cero: el de $5$ es $-5$. El signo menos delante de un paréntesis también pide el opuesto: $-(-3) = 3$. El número que sumado con $6$ da $0$ es $-6$, porque $6 + (-6) = 0$. Sacar dos veces el opuesto te devuelve al número: $-1$. Y con tres signos menos: $-(-(-2)) = -(2) = -2$.',
              { hint: 'Piensa en el espejo del cero: el opuesto queda a la misma distancia, del otro lado. Un signo menos delante significa «el opuesto de lo que sigue». Con varios signos, resuélvelos de adentro hacia afuera.' }),
            play('pasaporte-numeros', 'Sella el pasaporte de cada número con **todas** las familias donde puede entrar', {
              sets: ['N', 'Z'],
              numbers: [
                { label: '9', in: ['N', 'Z'] }, { label: '−4', in: ['Z'] }, { label: '0', in: ['Z'] },
                { label: '−(−7)', in: ['N', 'Z'] }, { label: '−15', in: ['Z'] }, { label: '1', in: ['N', 'Z'] },
              ],
            }, 'Como $\\mathbb{N} \\subseteq \\mathbb{Z}$, todo natural lleva los dos sellos: $9$, $1$ y $-(-7) = 7$. Los negativos y el cero solo son enteros: $-4$, $-15$ y $0$.',
              { hint: 'Pregunta primero: ¿sirve para contar (1, 2, 3…)? Si sí, lleva los dos sellos, porque todo natural es entero. Resuelve primero los signos dobles.' }),
            play('fuga-de-familia', 'Mete dos fichas a la máquina para que el resultado **se escape** de los naturales', {
              rounds: [
                { set: 'N', op: '−', tiles: [{ label: '6', r: 6, k: 0 }, { label: '2', r: 2, k: 0 }, { label: '11', r: 11, k: 0 }, { label: '9', r: 9, k: 0 }] },
                { set: 'N', op: '−', tiles: [{ label: '8', r: 8, k: 0 }, { label: '3', r: 3, k: 0 }, { label: '1', r: 1, k: 0 }, { label: '13', r: 13, k: 0 }] },
              ],
            }, 'Restar dos naturales no siempre da un natural: si al primero le quitas uno más grande, el resultado es negativo. Por ejemplo, $2 - 11 = -9$ y $1 - 8 = -7$. Por eso hacían falta los enteros.',
              { hint: 'Con la resta, ¿qué pasa si al número de la izquierda le quitas uno más grande? Prueba las fichas en ese orden.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-valle).
            play('buzo-enteros', 'Alinea la sonda con el resultado y suelta para acercar las perlas', {
              min: -6, max: 6,
              rounds: [
                { title: 'Sube y baja', items: [
                  { text: 'Estás en 3 y bajas 5', value: -2, traps: [2, -5] },
                  { text: 'Estás en −4 y subes 6', value: 2, traps: [-2, 6] },
                  { text: 'Estás en −1 y bajas 3', value: -4, traps: [2, -3] },
                  { text: 'Estás en 5 y bajas 5', value: 0, traps: [5, -5] },
                ] },
                { title: 'Opuestos', items: [
                  { text: 'El opuesto de 5', value: -5, traps: [5, 0] },
                  { text: 'El opuesto de −2', value: 2, traps: [-2, 0] },
                  { text: '−(−6)', value: 6, traps: [-6, 0] },
                  { text: 'El opuesto de −3', value: 3, traps: [-3, 0] },
                ] },
                { title: 'Restas', items: [
                  { text: '1 − 4', value: -3, traps: [3, 5] },
                  { text: '−2 − 3', value: -5, traps: [1, -1] },
                  { text: '3 − 9', value: -6, traps: [6, -3] },
                  { text: '0 − 2', value: -2, traps: [2, 0] },
                ] },
              ],
            }, 'En la recta, sumar es subir y restar es bajar: desde $3$, bajar $5$ deja en $-2$, bajo el nivel del mar. El opuesto de un número queda a la misma distancia del $0$, del otro lado: el de $5$ es $-5$ y el de $-2$ es $2$; por eso $-(-6) = 6$. Y una resta en la que se quita más de lo que hay da un entero negativo: $1 - 4 = -3$.',
              { hint: 'Cuenta los pasos en la recta de la izquierda: subir es hacia arriba y bajar es hacia abajo, pasando por el nivel del mar. El opuesto está a la misma distancia del nivel del mar, del otro lado.' }),
          ],
        },
        {
          id: 'alg-11b', title: 'Los números racionales: fracciones y decimales',
          // Parte 2 de sistemas numéricos: video N2 (video/clase_alg_u1_n2_racionales), en Bunny; las escenas son el respaldo.
          clip: { bunny: '154c9a1f-bfd0-4034-9efa-33c8b146512a', duration: 128, scenes: [
            sc(6, 'Repartir no siempre da un entero: 3 panes entre 4 personas. Las **fracciones** forman los **racionales**.', { title: '$\\mathbb{Q} = \\left\\{\\tfrac{m}{n} : m, n \\in \\mathbb{Z},\\ n \\neq 0\\right\\}$' }),
            sc(6, 'Una fracción tiene muchos nombres: $\\tfrac12 = \\tfrac24 = \\tfrac36$. Y todo entero es racional: $-3 = \\tfrac{-3}{1}$.', { title: '$\\mathbb{Z} \\subseteq \\mathbb{Q}$' }),
            sc(6, 'El decimal de una fracción **termina** o **se repite**: la rayita marca el período.', { steps: ['$\\tfrac34 = 0.75$', '$\\tfrac{2}{11} = 0.\\overline{18}$'] }),
            sc(6, 'Un periódico se vuelve fracción alineando las colas y restando.', { steps: ['$x = 0.\\overline{7}$', '$10x - x = 7$', '$x = \\tfrac79$'] }),
          ] },
          ex: [
            play('pizzeria', 'Sirve cada pedido: corta la pizza y marca las porciones que pide', {
              maxSlices: 12,
              orders: [
                { label: '0.6', num: 3, den: 5 },
                { label: '0.666…', num: 2, den: 3 },
                { label: '25 %', num: 1, den: 4 },
                { label: 'tres octavos', num: 3, den: 8 },
              ],
            }, 'La misma cantidad se puede escribir como fracción, decimal, porcentaje o con palabras: $0.6 = \\tfrac35 = \\tfrac{6}{10}$, $0.\\overline{6} = \\tfrac23 = \\tfrac{4}{6}$, $25\\,\\% = \\tfrac14 = \\tfrac{3}{12}$ y tres octavos es $\\tfrac38$. Cortar en más porciones no cambia cuánto es: son fracciones **equivalentes**.',
              { hint: 'Pasa cada pedido a fracción: 0.6 son seis décimas, un porcentaje es «de cada 100» y las palabras ya dicen la fracción. Corta la pizza en tantas porciones como diga el denominador (o en un múltiplo) y marca las del numerador.' }),
            play('pasaporte-numeros', 'Sella el pasaporte de cada número con **todas** las familias donde puede entrar', {
              sets: ['N', 'Z', 'Q'],
              numbers: [
                { label: '9', in: ['N', 'Z', 'Q'] }, { label: '−4', in: ['Z', 'Q'] }, { label: '0', in: ['Z', 'Q'] },
                { label: '3/5', in: ['Q'] }, { label: '−1.5', in: ['Q'] }, { label: '12/4', in: ['N', 'Z', 'Q'] },
              ],
            }, 'Las familias están anidadas, $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q}$: quien entra a ℕ entra también a ℤ y a ℚ. $9$ y $\\tfrac{12}{4} = 3$ llevan los tres sellos; $-4$ y $0$ son enteros (y racionales), pero no naturales; $\\tfrac35$ y $-1.5 = -\\tfrac32$ solo son racionales.',
              { hint: 'Un número puede llevar varios sellos. Pregunta en orden: ¿sirve para contar (ℕ)? ¿es un número sin partes, aunque sea negativo o el 0 (ℤ)? ¿se puede escribir como fracción (ℚ)? Simplifica primero las fracciones que parecen raras.' }),
            play('fuga-de-familia', 'Mete dos fichas a la máquina para que el resultado **se escape** de los enteros', {
              rounds: [
                { set: 'Z', op: '÷', tiles: [{ label: '12', r: 12, k: 0 }, { label: '−4', r: -4, k: 0 }, { label: '5', r: 5, k: 0 }, { label: '−6', r: -6, k: 0 }] },
                { set: 'Z', op: '÷', tiles: [{ label: '15', r: 15, k: 0 }, { label: '−3', r: -3, k: 0 }, { label: '4', r: 4, k: 0 }, { label: '−5', r: -5, k: 0 }] },
              ],
            }, 'Dividir enteros no siempre da un entero: $5 \\div 12 = \\tfrac{5}{12}$ y $15 \\div 4 = 3.75$ ya no son enteros. Así nacen los racionales: todos los cocientes de enteros (con divisor distinto de cero).',
              { hint: 'Busca una división que no sea exacta: un número que no quepa un número entero de veces en el otro.' }),
            play('candado-fraccion', 'Gira las ruedas hasta que la fracción abra el candado', {
              rounds: [
                { dec: '0.35', num: 7, den: 20 }, { dec: '0.555…', num: 5, den: 9 }, { dec: '0.12', num: 3, den: 25 },
                { dec: '1.333…', num: 4, den: 3 }, { dec: '2.625', num: 21, den: 8 },
              ],
            }, 'Un decimal que termina se escribe sobre 10, 100, 1000 y se simplifica: $0.35 = \\tfrac{35}{100} = \\tfrac{7}{20}$, $0.12 = \\tfrac{12}{100} = \\tfrac{3}{25}$ y $2.625 = \\tfrac{2625}{1000} = \\tfrac{21}{8}$. Una cifra que se repite para siempre va sobre 9: $0.\\overline{5} = \\tfrac59$ y $1.\\overline{3} = 1 + \\tfrac39 = \\tfrac43$. Cualquier fracción equivalente también abre.',
              { hint: 'Si el decimal termina, escríbelo sobre 10, 100 o 1000 según sus cifras y simplifica. Si una cifra se repite sin fin, esa cifra va sobre 9, y si hay parte entera se suma aparte. El visor te muestra el decimal de lo que armas.' }),
            play('pon-la-rayita', 'Pon la rayita sobre el bloque que se repite para siempre', {
              rounds: [{ num: 5, den: 11 }, { num: 1, den: 6 }, { num: 23, den: 12 }, { num: 3, den: 7 }],
            }, 'La rayita cubre solo el bloque que se repite, desde donde empieza a repetirse: $\\tfrac{5}{11} = 0.\\overline{45}$, $\\tfrac16 = 0.1\\overline{6}$, $\\tfrac{23}{12} = 1.91\\overline{6}$ y $\\tfrac37 = 0.\\overline{428571}$. Los residuos lo delatan: cuando un residuo vuelve a salir, las cifras vuelven a salir en el mismo orden.',
              { hint: 'Toca una cifra y mira su residuo debajo: las cifras con el mismo residuo se iluminan. Donde un residuo aparece por segunda vez, ahí empieza a repetirse todo. Las cifras de antes quedan sin rayita.' }),
            play('ordena-terminos', 'Ordena los pasos para escribir $0.\\overline{45}$ como fracción', { tex: 'x = 0.\\overline{45}', chips: ['100x = 45.4545…', '100x − x = 45', '99x = 45', 'x = 45/99 = 5/11', '10x = 4.5454…', 'x = 45/100'], order: [0, 1, 2, 3], sep: '⇒' },
              'El período tiene dos cifras, así que se multiplica por $100$: $100x = 45.\\overline{45}$. Al restar $x$ desaparece la cola: $99x = 45$ y $x = \\tfrac{45}{99} = \\tfrac{5}{11}$. Multiplicar por $10$ no alinea el período, y $\\tfrac{45}{100}$ sería $0.45$ sin la rayita.',
              { hint: 'Cuenta cuántas cifras tiene el bloque que se repite: si es una, multiplica por 10; si son dos, por 100. Luego resta $x$ para que la cola infinita desaparezca y despeja.' }),
            play('atrapa-elementos', 'Escribe el resultado de cada operación tocando sus elementos', {
              rounds: [
                { expr: 'B − ℤ', given: ['B = {−2, 5/8, 0.4, 7, −1.25, 9/3}', 'ℤ = {…, −2, −1, 0, 1, 2, …}'], pool: ['−2', '5/8', '0.4', '7', '−1.25', '9/3'], members: ['5/8', '0.4', '−1.25'] },
                { expr: 'B ∩ ℕ', given: ['B = {−2, 5/8, 0.4, 7, −1.25, 9/3}', 'ℕ = {1, 2, 3, …}'], pool: ['−2', '5/8', '0.4', '7', '−1.25', '9/3'], members: ['7', '9/3'] },
              ],
            }, 'Todos los elementos de $B$ son racionales. $B - \\mathbb{Z}$ deja los que no son enteros: $\\tfrac58$, $0.4$ y $-1.25$. Cuidado con $\\tfrac93$: vale $3$, así que es entero y además natural; por eso $B \\cap \\mathbb{N} = \\{7, \\tfrac93\\}$.',
              { hint: 'Antes de decidir, simplifica: una fracción puede ser un entero disfrazado. Luego revisa si el número tiene parte decimal o no.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-valle).
            play('carrera-fracciones', 'Un mismo número tiene muchos nombres. Toca una puerta para **medirla** en la regla y pasa por la que mide lo mismo que el número de arriba', {
              rounds: [
                { title: 'De fracción a decimal', items: [
                  { ask: '1/2', options: ['0.5', '0.2', '1.2'], answer: 0 },
                  { ask: '1/4', options: ['0.25', '0.4', '1.4'], answer: 0 },
                  { ask: '3/5', options: ['0.6', '0.35', '3.5'], answer: 0 },
                  { ask: '7/10', options: ['0.7', '7.1', '0.07'], answer: 0 },
                ] },
                { title: 'De decimal a fracción', items: [
                  { ask: '0.2', options: ['1/5', '2/1', '1/2'], answer: 0 },
                  { ask: '0.9', options: ['9/10', '1/9', '9/100'], answer: 0 },
                  { ask: '1.5', options: ['3/2', '1/5', '15/100'], answer: 0 },
                  { ask: '0.125', options: ['1/8', '1/25', '12/5'], answer: 0 },
                ] },
                { title: 'Fracciones equivalentes', items: [
                  { ask: '2/3', options: ['4/6', '3/2', '2/6'], answer: 0 },
                  { ask: '4/10', options: ['2/5', '4/5', '10/4'], answer: 0 },
                  { ask: '5/20', options: ['1/4', '5/2', '4/1'], answer: 0 },
                  { ask: '12/18', options: ['2/3', '18/12', '1/6'], answer: 0 },
                ] },
                { title: 'Enteros disfrazados', items: [
                  { ask: '8/2', options: ['4', '6', '3'], answer: 0 },
                  { ask: '−6/3', options: ['−2', '2', '−3'], answer: 0 },
                  { ask: '0/5', options: ['0', '5', '1/5'], answer: 0 },
                  { ask: '7/7', options: ['1', '7', '0'], answer: 0 },
                ] },
              ],
            }, 'Una fracción es una división: $\\tfrac14 = 1 \\div 4 = 0.25$ y $\\tfrac35 = 0.6$. Para pasar un decimal a fracción se lee su último lugar: $0.9$ son nueve décimos, $\\tfrac{9}{10}$, y $0.125$ son $125$ milésimos, que se simplifican a $\\tfrac18$. Dos fracciones son equivalentes si una sale de la otra multiplicando o dividiendo arriba y abajo por el mismo número: $\\tfrac{12}{18} = \\tfrac23$. Y cuando la división es exacta, la fracción es un entero: $\\tfrac82 = 4$.',
              { hint: 'No hay prisa: la fila de puertas te espera. Mira en cuántas partes corta la unidad cada nombre y hasta dónde llega su barra. Si las dos barras terminan en el mismo punto, son el mismo número.' }),
          ],
        },
        {
          id: 'alg-11c', title: 'Los irracionales y los números reales',
          // Parte 3 de sistemas numéricos: video N3 (video/clase_alg_u1_n3_reales), en Bunny; las escenas son el respaldo.
          clip: { bunny: 'c4c0e903-a41b-40ab-b66a-89f82a504728', duration: 138, scenes: [
            sc(6, 'El lado de un cuadrado de área 2 no es ninguna fracción: es $\\sqrt2$, un número **irracional**. Su decimal nunca termina ni se repite.', { title: '$\\sqrt2 = 1.41421356\\dots$' }),
            sc(6, 'Los racionales y los irracionales juntos forman los **reales**, y no comparten ningún número.', { title: '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I} \\qquad \\mathbb{Q} \\cap \\mathbb{I} = \\varnothing$' }),
            sc(6, 'Cada familia vive dentro de la siguiente.', { title: '$\\mathbb{N} \\subseteq \\mathbb{Z} \\subseteq \\mathbb{Q} \\subseteq \\mathbb{R}$' }),
            sc(6, 'Los reales llenan la **recta**: cada punto es un número, y entre dos números siempre hay otro.', { steps: ['$\\pi = 3.14159\\dots$'] }),
          ] },
          ex: [
            play('acorrala-raiz', 'Acorrala la raíz: cada vez en un tramo más pequeño', {
              rounds: [{ n: 5 }, { n: 10 }], levels: 3,
            }, 'Como $2.2^2 = 4.84 < 5 < 5.29 = 2.3^2$, la raíz de 5 está entre $2.2$ y $2.3$; acercándose más, $2.236 < \\sqrt5 < 2.237$, y lo mismo $3.162 < \\sqrt{10} < 3.163$. Puedes seguir para siempre: las cifras de una raíz no exacta nunca terminan ni se repiten. Por eso es **irracional**.',
              { hint: 'Fíjate en los colores: azul si el número al cuadrado da menos que el de adentro de la raíz, coral si da más. La raíz está justo donde el azul se vuelve coral: toca ese tramo y la lupa lo abre en la siguiente línea.' }),
            play('compas-raiz', 'Elige los lados del rectángulo para que el compás caiga en la banderita', {
              rounds: [{ n: 5 }, { n: 13 }, { n: 8 }, { n: 17 }], max: 4,
            }, 'La diagonal de un rectángulo de lados $a$ y $b$ mide $\\sqrt{a^2 + b^2}$ (Pitágoras), y el compás la acuesta sobre la recta sin cambiar su largo: $1^2 + 2^2 = 5$, $2^2 + 3^2 = 13$, $2^2 + 2^2 = 8$ y $1^2 + 4^2 = 17$. Así se ubica un irracional **exacto** en la recta, aunque su decimal nunca termine.',
              { hint: 'La diagonal al cuadrado es $a^2 + b^2$. Busca dos cuadrados (1, 4, 9, 16) que sumen el número de adentro de la raíz.' }),
            play('atrapa-elementos', 'Escribe el resultado de cada operación tocando sus elementos', {
              rounds: [
                { expr: 'C ∩ 𝕀', given: ['C = {−3, 1/2, √7, 0, π, 0.333…, √9}', '𝕀: los irracionales'], pool: ['−3', '1/2', '√7', '0', 'π', '0.333…', '√9'], members: ['√7', 'π'] },
                { expr: 'C ∩ ℤ', given: ['C = {−3, 1/2, √7, 0, π, 0.333…, √9}', 'ℤ = {…, −2, −1, 0, 1, 2, …}'], pool: ['−3', '1/2', '√7', '0', 'π', '0.333…', '√9'], members: ['−3', '0', '√9'] },
                { expr: 'C ∩ ℚ', given: ['C = {−3, 1/2, √7, 0, π, 0.333…, √9}', 'ℚ: las fracciones de enteros'], pool: ['−3', '1/2', '√7', '0', 'π', '0.333…', '√9'], members: ['−3', '1/2', '0', '0.333…', '√9'] },
              ],
            }, 'Los irracionales de $C$ son $\\sqrt7$ y $\\pi$: sus decimales no terminan ni se repiten. $\\sqrt9 = 3$ es entero, igual que $-3$ y $0$. Y todo lo que no es irracional es racional: $C \\cap \\mathbb{Q} = \\{-3, \\tfrac12, 0, 0.\\overline{3}, \\sqrt9\\}$. Como $\\mathbb{Q} \\cap \\mathbb{I} = \\varnothing$, cada número está en una sola de las dos.',
              { hint: 'Primero simplifica las raíces exactas. Luego pregúntate de cada número: ¿se puede escribir como fracción de enteros? Si su decimal termina o se repite, sí.' }),
            play('cajas-numericas', 'Arrastra cada número a la caja **más pequeña** donde vive', {
              cards: [
                { label: '12', tex: '12', set: 'N' }, { label: '−3', tex: '-3', set: 'Z' }, { label: '0', tex: '0', set: 'Z' },
                { label: '2/5', tex: '\\tfrac25', set: 'Q' }, { label: '0.444…', tex: '0.\\overline{4}', set: 'Q' }, { label: '√49', tex: '\\sqrt{49}', set: 'N' },
                { label: '√5', tex: '\\sqrt5', set: 'I' }, { label: '√6', tex: '\\sqrt6', set: 'I' }, { label: '−8/2', tex: '-\\tfrac82', set: 'Z' },
              ],
            }, 'Cada familia vive dentro de la siguiente: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, y la caja más pequeña es la que mejor describe al número. $\\sqrt{49} = 7$ y $-\\tfrac82 = -4$ se simplifican antes de decidir; $0.\\overline{4} = \\tfrac49$ es una fracción disfrazada; $\\sqrt5$ y $\\sqrt6$ son raíces no exactas: no son fracciones. Una caja más grande (naranja) no está mal, pero no es la más pequeña.',
              { hint: 'Primero simplifica lo que se pueda: raíces exactas y fracciones que dan un entero. Luego prueba de la caja más pequeña a la más grande: ℕ, ℤ, ℚ. Si no se puede escribir como fracción, va en 𝕀.' }),
            play('lupa-densidad', 'Acerca la lupa y suelta un punto **entre** las dos banderitas', {
              rounds: [
                { a: { label: '√5', value: Math.sqrt(5) }, b: { label: '2.24', value: 2.24 }, view: [2, 3] },
                { a: { label: '0.66', value: 0.66 }, b: { label: '2/3', value: 2 / 3 }, view: [0, 1] },
                { a: { label: 'π', value: Math.PI }, b: { label: '22/7', value: 22 / 7 }, view: [3, 4] },
              ],
            }, 'De lejos parecen el mismo punto, pero son distintos y entre ellos cabe otro: $\\sqrt5 = 2.2360\\ldots < 2.238 < 2.24$, $0.66 < 0.663 < 0.\\overline{6}$ y $\\pi = 3.14159\\ldots < 3.142 < 3.142857\\ldots = \\tfrac{22}{7}$. Por eso $\\tfrac{22}{7}$ no es $\\pi$: solo se le parece. Entre dos reales distintos siempre hay otro (por ejemplo, su promedio): por más que acerques la lupa, nunca quedan pegados.',
              { hint: 'Escribe los dos números con varios decimales y compáralos cifra por cifra: la primera cifra en que se diferencian te dice dónde abrir la lupa. Acerca hasta que las banderitas se separen.' }),
            play('ubica-en-recta', 'Suelta cada número en su lugar de la recta', {
              min: -3, max: 4, tol: 0.15,
              points: [
                { label: '−7/4', tex: '-\\tfrac74', value: -1.75 }, { label: '1/3', tex: '\\tfrac13', value: 0.3333 },
                { label: '√8', tex: '\\sqrt8', value: 2.8284 }, { label: '5/2', tex: '\\tfrac52', value: 2.5 }, { label: '−0.5', tex: '-0.5', value: -0.5 },
              ],
            }, 'Primero conviértelos: $-\\tfrac74 = -1.75$, $\\tfrac13 \\approx 0.33$, $\\sqrt8 \\approx 2.83$ (porque $2.83^2 \\approx 8$), $\\tfrac52 = 2.5$ y $-0.5$ está a medio paso del cero, a la izquierda.',
              { hint: 'Pasa cada número a decimal antes de soltarlo; mientras arrastras, la ficha te dice el valor donde caería. Para una raíz, busca qué decimal multiplicado por sí mismo se acerca al número de adentro.' }),
            play('fuga-de-familia', 'Los irracionales tampoco se cierran: mete dos fichas para que el resultado **se escape**', {
              rounds: [
                { set: 'I', op: '+', tiles: [{ label: '√2', r: 0, k: 1 }, { label: '2√2', r: 0, k: 2 }, { label: '5 − √2', r: 5, k: -1 }, { label: '1 + √2', r: 1, k: 1 }] },
                { set: 'I', op: '×', tiles: [{ label: '√2', r: 0, k: 1 }, { label: '1 + √2', r: 1, k: 1 }, { label: '3√2', r: 0, k: 3 }, { label: '2 + √2', r: 2, k: 1 }] },
              ],
            }, 'Sumar o multiplicar dos irracionales puede dar un racional: $\\sqrt2 + (5 - \\sqrt2) = 5$ y $\\sqrt2 \\cdot 3\\sqrt2 = 6$. Las raíces se cancelan o se multiplican por sí mismas. Por eso 𝕀 no es una familia «cerrada»: los reales son el conjunto completo.',
              { hint: 'Junta fichas cuyas raíces se cancelen al sumar, o que al multiplicarse den $\\sqrt2 \\cdot \\sqrt2 = 2$.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-valle).
            play('frena-aguja', 'Construye cada número irracional: arrastra el punto hasta que el cuadrado tenga el **área** pedida (o la rueda dé **una vuelta**)', {
              rounds: [
                { title: 'Raíces', min: 0, max: 4, tol: 0.22, items: [
                  { label: '√2', value: 1.414, why: '1² = 1 y 2² = 4: √2 queda entre 1 y 2, un poco antes de la mitad.' },
                  { label: '√7', value: 2.646, why: '2² = 4 y 3² = 9: √7 queda entre 2 y 3, más cerca del 3.' },
                  { label: '√10', value: 3.162, why: '3² = 9: √10 es apenas un poco más que 3.' },
                ] },
                { title: 'Más fino', min: 0, max: 4, tol: 0.16, items: [
                  { label: '√8', value: 2.828, why: '√9 = 3: √8 queda un poco antes del 3.' },
                  { label: 'π', value: 3.1416, why: 'π es un poco más que 3.' },
                  { label: '√13', value: 3.606, why: '3² = 9 y 4² = 16: √13 queda entre 3 y 4, un poco después de la mitad.' },
                ] },
                { title: 'Con negativos', min: -4, max: 4, tol: 0.2, items: [
                  { label: '−√5', value: -2.236, why: '√5 queda entre 2 y 3, cerca del 2; −√5 es su opuesto: el mismo lugar, a la izquierda del 0.' },
                  { label: '√6', value: 2.449, why: '2² = 4 y 3² = 9: √6 queda entre 2 y 3, hacia la mitad.' },
                  { label: '−π', value: -3.1416, why: 'π es un poco más que 3; −π queda un poco a la izquierda del −3.' },
                ] },
              ],
            }, 'Un irracional no se puede escribir con todas sus cifras, pero sí tiene un lugar exacto en la recta. Para ubicar una raíz se encierra entre cuadrados conocidos: como $2^2 = 4$ y $3^2 = 9$, $\\sqrt7$ está entre $2$ y $3$, más cerca del $3$ ($\\sqrt7 \\approx 2.65$). $\\pi \\approx 3.14$ queda un poco después del $3$, y los negativos quedan en el lugar opuesto, a la izquierda del $0$.',
              { hint: 'El lado del cuadrado es el número que buscas: mira cómo cambia el área al mover el punto y acércate de a poco con los botones − y +. Con la rueda, fíjate en la marca roja: una vuelta termina cuando vuelve a tocar el suelo.' }),
          ],
        },
        {
          id: 'alg-12b', title: 'Axiomas de campo: las reglas de la suma y el producto',
          // Parte 1 de axiomas (spec 2026-11-11-axiomas-desde-cero): video F1 (video/clase_alg_u1_f1_campo), en Bunny;
          // las escenas son el respaldo. Libro UdeA §1.2.
          clip: { bunny: '73a333b3-2302-4d39-b3f2-b25ae6460d14', duration: 129, scenes: [
            sc(6, 'Un **axioma** es una regla que se acepta sin demostrar, como las reglas de un juego. Las letras representan **cualquier** número real.', { title: '$\\forall\\, a, b \\in \\mathbb{R}$', steps: ['«para todo $a$ y $b$ que pertenecen a los reales»'] }),
            sc(6, 'El orden y los paréntesis no cambian una suma ni un producto: **conmutativa** y **asociativa**. La resta no es conmutativa.', { steps: ['$a + b = b + a \\qquad ab = ba$', '$(a + b) + c = a + (b + c) \\qquad (ab)c = a(bc)$'] }),
            sc(6, 'Los **neutros** no cambian nada; los **inversos** llevan al neutro. El $0$ no tiene recíproco.', { steps: ['$a + 0 = a \\qquad a \\cdot 1 = a$', '$a + (-a) = 0 \\qquad a \\cdot \\tfrac{1}{a} = 1\\ \\ (a \\neq 0)$'] }),
            sc(6, 'La **distributiva** reparte un factor sobre una suma: es partir un rectángulo en dos.', { title: '$a(b + c) = ab + ac$' }),
          ] },
          ex: [
            play('inversos-gemelos', 'Arma el **opuesto** de cada número: la suma debe dar el neutro $0$', {
              op: '+',
              rounds: [
                { label: '−7', v: -7, sol: '7' }, { label: '5/3', v: 5 / 3, sol: '−5/3' },
                { label: '−0.25', v: -0.25, sol: '1/4 = 0.25' }, { label: '√6', v: Math.sqrt(6), sol: '−√6' },
              ],
            }, 'El opuesto de $a$ es $-a$: su reflejo al otro lado del cero, y $a + (-a) = 0$. Así, $-7 + 7 = 0$, $\\tfrac53 + (-\\tfrac53) = 0$, $-0.25 + 0.25 = 0$ (y $0.25 = \\tfrac14$) y $\\sqrt6 + (-\\sqrt6) = 0$. Solo cambia el signo.',
              { hint: 'Piensa en el espejo del cero: el opuesto está a la misma distancia, del otro lado. ¿Qué cambia y qué se queda igual? Un decimal se puede escribir antes como fracción.' }),
            play('inversos-gemelos', 'Arma el **recíproco** de cada número: el producto debe dar el neutro $1$', {
              op: '×',
              rounds: [
                { label: '3/8', v: 3 / 8, sol: '8/3' }, { label: '−6', v: -6, sol: '−1/6' }, { label: '0.2', v: 0.2, sol: '5' },
                { label: '1', v: 1, sol: '1' }, { label: '0', v: 0, sol: 'no tiene' },
              ],
            }, 'El recíproco de $a$ es $\\tfrac1a$, y $a \\cdot \\tfrac1a = 1$: se **voltea** la fracción. $\\tfrac38 \\cdot \\tfrac83 = 1$; $-6 = -\\tfrac61$, así que su recíproco es $-\\tfrac16$ (el signo se queda); $0.2 = \\tfrac15$ y su recíproco es $5$; el $1$ es su propio recíproco. El $0$ no tiene: $0$ por cualquier número da $0$, nunca $1$.',
              { hint: 'Escribe el número como fracción (un entero va sobre 1, un decimal en décimas) y voltéala. El signo se queda igual: compruébalo en la máquina. ¿Existe algo que multiplicado por 0 dé 1?' }),
            play('corta-rectangulo', 'Usa la distributiva: corta cada rectángulo para que la cuenta salga de cabeza', {
              rounds: [{ h: 8, w: 14, piece: 80 }, { h: 7, w: 23, piece: 140 }, { h: 9, w: 12, piece: 90 }],
            }, 'Cortar el rectángulo es repartir el factor: $8 \\cdot 14 = 8 \\cdot (10 + 4) = 8 \\cdot 10 + 8 \\cdot 4 = 80 + 32 = 112$. Igual $7 \\cdot 23 = 7 \\cdot 20 + 7 \\cdot 3 = 140 + 21 = 161$ y $9 \\cdot 12 = 9 \\cdot 10 + 9 \\cdot 2 = 90 + 18 = 108$. Es la distributiva: $a(b + c) = ab + ac$.',
              { hint: 'El área de una pieza es alto × ancho. ¿Cuántas columnas de cuadritos necesitas para que la pieza tenga el área pedida? Las decenas hacen fácil la cuenta.' }),
            play('atajo-axiomas', 'Llega a la meta reescribiendo con axiomas: toca la regla que quieres usar', {
              rounds: [
                { start: '(4 + a) + (−4)', target: 'a', states: {
                  '(4 + a) + (−4)': { Conmutativa: '(a + 4) + (−4)', Asociativa: '4 + (a + (−4))' },
                  '(a + 4) + (−4)': { Asociativa: 'a + (4 + (−4))', Conmutativa: '(−4) + (a + 4)' },
                  '(−4) + (a + 4)': { Conmutativa: '(a + 4) + (−4)' },
                  'a + (4 + (−4))': { Inverso: 'a + 0' },
                  'a + 0': { Neutro: 'a' },
                  '4 + (a + (−4))': { Conmutativa: '4 + ((−4) + a)' },
                  '4 + ((−4) + a)': { Asociativa: '(4 + (−4)) + a' },
                  '(4 + (−4)) + a': { Inverso: '0 + a' },
                  '0 + a': { Neutro: 'a' },
                } },
                { start: '(1/3) · (3 · b)', target: 'b', states: {
                  '(1/3) · (3 · b)': { Asociativa: '((1/3) · 3) · b', Conmutativa: '(3 · b) · (1/3)' },
                  '(3 · b) · (1/3)': { Conmutativa: '(1/3) · (3 · b)' },
                  '((1/3) · 3) · b': { Inverso: '1 · b' },
                  '1 · b': { Neutro: 'b' },
                } },
                { start: '2(x + 5) + (−10)', target: '2x', states: {
                  '2(x + 5) + (−10)': { Distributiva: '(2x + 10) + (−10)' },
                  '(2x + 10) + (−10)': { Asociativa: '2x + (10 + (−10))', Conmutativa: '(10 + 2x) + (−10)' },
                  '(10 + 2x) + (−10)': { Conmutativa: '(2x + 10) + (−10)' },
                  '2x + (10 + (−10))': { Inverso: '2x + 0' },
                  '2x + 0': { Neutro: '2x' },
                } },
              ],
            }, 'Cada paso del álgebra es un axioma: la **conmutativa** cambia el orden, la **asociativa** mueve los paréntesis, la **distributiva** reparte el factor, el **inverso** convierte $4 + (-4)$ en $0$ y $\\tfrac13 \\cdot 3$ en $1$, y el **neutro** borra el $+\\,0$ y el $1 \\cdot$. Por ejemplo: $(4 + a) + (-4) = (a + 4) + (-4) = a + (4 + (-4)) = a + 0 = a$.',
              { hint: 'Busca juntar cada número con su opuesto (o con su recíproco): primero cambia el orden o los paréntesis hasta que queden vecinos, después usa el inverso para volverlos 0 (o 1) y al final el neutro para borrarlo. Si hay un número por un paréntesis, empieza repartiéndolo.' }),
            num('Calcula de cabeza, sin calculadora: $4 \\cdot 19 \\cdot 25$', 1900,
              'Con la **conmutativa** se cambia el orden y con la **asociativa** se agrupa: $4 \\cdot 19 \\cdot 25 = 19 \\cdot (4 \\cdot 25) = 19 \\cdot 100 = 1900$.',
              { tol: 0.5, hint: 'No tienes que multiplicar en el orden en que aparecen. ¿Qué dos factores, juntos, dan un número redondo?' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-valle).
            play('dispara-inverso', 'Apunta y dispara cada ficha a su pareja', {
              rounds: [
                { kind: 'sum', title: 'Opuestos', mission: 'Suma 0: dispárale a su opuesto', items: [
                  { ball: '7', targets: ['−7', '1/7', '7', '0'], answer: 0, say: '7 + (−7) = 0' },
                  { ball: '−3', targets: ['1/3', '3', '−3', '1'], answer: 1, say: '−3 + 3 = 0' },
                  { ball: '1/2', targets: ['2', '1/2', '−1/2', '0'], answer: 2, say: '1/2 + (−1/2) = 0' },
                ] },
                { kind: 'prod', title: 'Recíprocos', mission: 'Producto 1: dispárale a su recíproco', items: [
                  { ball: '4', targets: ['−4', '1/4', '4', '0'], answer: 1, say: '4 · 1/4 = 1' },
                  { ball: '2/5', targets: ['5/2', '−2/5', '2/5', '1'], answer: 0, say: '2/5 · 5/2 = 1' },
                  { ball: '1/6', targets: ['−1/6', '−6', '1', '6'], answer: 3, say: '1/6 · 6 = 1' },
                ] },
                { kind: 'neutro', title: 'Neutros', mission: 'Dispárale al número que la deja igual', items: [
                  { ball: '9 + ?', targets: ['0', '1', '−9', '9'], answer: 0, say: '9 + 0 = 9' },
                  { ball: '9 · ?', targets: ['0', '1', '1/9', '9'], answer: 1, say: '9 · 1 = 9' },
                  { ball: '? · 12', targets: ['12', '0', '1', '−12'], answer: 2, say: '1 · 12 = 12' },
                ] },
              ],
            }, 'Cada número real tiene un opuesto, con el que suma $0$: $7 + (-7) = 0$. Y todo número distinto de $0$ tiene un recíproco, con el que da producto $1$: $\\tfrac25 \\cdot \\tfrac52 = 1$. Los neutros no cambian nada: sumar $0$ deja el número igual, y multiplicar por $1$ también.',
              { hint: 'Lee la misión de la ronda antes de disparar: ¿busca que la suma dé 0 o que el producto dé 1? El opuesto cambia el signo; el recíproco voltea la fracción. Las burbujas se mueven: apunta un poco adelante.' }),
          ],
        },
        {
          id: 'alg-12c', title: 'Consecuencias de los axiomas: restar, dividir y los signos',
          // Parte 2 de axiomas: video F2 (video/clase_alg_u1_f2_consecuencias), en Bunny; las escenas son el respaldo.
          clip: { bunny: '12b7467f-eb22-4107-80f9-73b90497a18c', duration: 141, scenes: [
            sc(6, 'Restar es sumar el **opuesto**; dividir es multiplicar por el **recíproco**. Por eso no se divide entre $0$.', { steps: ['$a - b = a + (-b)$', '$a \\div b = a \\cdot \\tfrac1b \\quad (b \\neq 0)$'] }),
            sc(6, 'Cualquier número por cero da cero, y la ley de los signos sale de los axiomas.', { steps: ['$a \\cdot 0 = 0$', '$(-a)b = -(ab) \\qquad (-a)(-b) = ab$'] }),
            sc(6, 'La **ley cancelativa**: lo mismo a los dos lados se puede quitar (si multiplica, que no sea $0$).', { steps: ['$a + b = a + c \\Rightarrow b = c$', '$ab = ac,\\ a \\neq 0 \\Rightarrow b = c$'] }),
          ] },
          ex: [
            play('arma-producto', 'Mete fichas a la máquina hasta que el producto dé la meta', {
              tiles: [-2, 5, -1, 3, -4, 0],
              rounds: [{ target: 8 }, { target: -30 }, { target: 60 }],
            }, 'El signo de un producto depende de cuántos factores negativos tiene: una cantidad par da positivo y una impar, negativo. Por ejemplo $(-2)(-4) = 8$ (dos negativos), $(-2) \\cdot 5 \\cdot 3 = -30$ (uno) y $5 \\cdot 3 \\cdot (-4)(-1) = 60$ (dos). Y el $0$ anula todo: $a \\cdot 0 = 0$.',
              { hint: 'Primero decide el signo: para un resultado positivo necesitas una cantidad par de fichas negativas; para uno negativo, impar. Después ajusta el tamaño con los valores. Ojo con el 0: si entra a la máquina, todo da 0.' }),
            play('cancela-balanza', 'Deja la $x$ sola: quita de los dos platillos fichas iguales', {
              rounds: [
                { op: '+', left: ['x', '8', '−3'], right: ['−3', '15', '8'], ans: 'x = 15' },
                { op: '·', left: ['−2', 'x', '5'], right: ['5', '−7', '−2'], ans: 'x = −7' },
                { op: '+', left: ['√2', 'x', '1/4'], right: ['1/4', '√2', '−6'], ans: 'x = −6' },
              ],
            }, 'Es la **ley cancelativa**: si $a + b = a + c$, entonces $b = c$; y si $ab = ac$ con $a \\neq 0$, también $b = c$. De $x + 8 + (-3) = -3 + 15 + 8$ se quitan el $8$ y el $-3$ y queda $x = 15$. De $(-2) \\cdot x \\cdot 5 = 5 \\cdot (-7) \\cdot (-2)$ queda $x = -7$. Con raíces y fracciones funciona igual: $x = -6$.',
              { hint: 'Busca la misma ficha en los dos platillos: quitar lo mismo de los dos lados no rompe el equilibrio. Toca primero la de la izquierda y luego su gemela de la derecha. El orden de las fichas no importa (conmutativa).' }),
            play('ordena-terminos', 'Ordena los pasos que demuestran que $(-1) \\cdot a$ es el opuesto de $a$', {
              tex: 'a + (-1) \\cdot a = 0',
              chips: ['a + (−1) · a', '1 · a + (−1) · a', '(1 + (−1)) · a', '0 · a', '0', '(1 − 1) + a', '−a · a'],
              order: [0, 1, 2, 3, 4], sep: '=',
            }, 'Se escribe $a$ como $1 \\cdot a$ (neutro), se saca el factor $a$ (distributiva), $1 + (-1) = 0$ (inverso) y $0 \\cdot a = 0$. Como $a + (-1)a = 0$, el número $(-1)a$ es el opuesto de $a$: $(-1) \\cdot a = -a$. Multiplicar por $-1$ refleja en el espejo del cero.',
              { hint: 'Empieza por la expresión de la izquierda y en cada paso usa un solo axioma: primero el neutro del producto, luego la distributiva al revés (sacar factor común), después el inverso y al final lo que pasa al multiplicar por cero.' }),
            num('Divide multiplicando por el recíproco: $\\tfrac56 \\div \\tfrac{10}{9}$ (escribe una fracción o un decimal)', 0.75,
              'Dividir es multiplicar por el recíproco: $\\tfrac56 \\div \\tfrac{10}{9} = \\tfrac56 \\cdot \\tfrac{9}{10} = \\tfrac{45}{60} = \\tfrac34 = 0.75$.',
              { tol: 0.001, answerText: '3/4', hint: 'Voltea la segunda fracción y multiplica numerador con numerador y denominador con denominador. Al final simplifica.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-valle).
            play('salta-signos', 'Salta las fichas del signo que dice la misión y atrapa las demás corriendo', {
              rounds: [
                { title: 'Productos', mission: 'neg', items: [
                  { text: '(−3)(−4)', sign: 1 }, { text: '(−2)(5)', sign: -1 }, { text: '(6)(−1)', sign: -1 },
                  { text: '(−7)(−2)', sign: 1 }, { text: '(3)(8)', sign: 1 }, { text: '(−5)(4)', sign: -1 },
                ] },
                { title: 'Cocientes y opuestos', mission: 'pos', items: [
                  { text: '−(−8)', sign: 1 }, { text: '10 ÷ (−2)', sign: -1 }, { text: '(−9) ÷ (−3)', sign: 1 },
                  { text: '−(6)', sign: -1 }, { text: '(−8) ÷ 4', sign: -1 }, { text: '−20 ÷ (−5)', sign: 1 },
                ] },
                { title: 'Restas', mission: 'neg', items: [
                  { text: '3 − 8', sign: -1 }, { text: '−2 − (−6)', sign: 1 }, { text: '5 − (−1)', sign: 1 },
                  { text: '−4 − 3', sign: -1 }, { text: '1 − 7', sign: -1 }, { text: '−1 − (−9)', sign: 1 },
                ] },
              ],
            }, 'Al multiplicar o dividir, signos iguales dan positivo y signos distintos dan negativo: $(-3)(-4) = 12$ y $(-2)(5) = -10$. El opuesto del opuesto es el mismo número: $-(-8) = 8$. Y restar es sumar el opuesto: $-2 - (-6) = -2 + 6 = 4$, mientras que $3 - 8 = 3 + (-8) = -5$.',
              { hint: 'No hace falta hacer la cuenta completa: solo decide el signo. En productos y cocientes, cuenta los signos menos. En las restas, cámbialas por «sumar el opuesto» y mira cuál de los dos números pesa más.' }),
          ],
        },
        {
          id: 'alg-12d', title: 'Axiomas de orden y valor absoluto',
          // Parte 3 de axiomas: video F3 (video/clase_alg_u1_f3_orden), en Bunny; las escenas son el respaldo. Libro UdeA §1.3.
          clip: { bunny: 'c3c304fc-66d9-4eef-9693-b91e816d3fc1', duration: 124, scenes: [
            sc(6, 'Todo real es **positivo**, **cero** o **negativo** (tricotomía). $a < b$ quiere decir que $b - a$ es positivo: $b$ está más a la derecha.', { steps: ['$a < b \\iff b - a > 0$', '$\\le$: «menor o igual»'] }),
            sc(6, 'Sumar conserva el orden; multiplicar por un positivo también; por un **negativo** lo **voltea**.', { steps: ['$a < b,\\ c > 0 \\Rightarrow ac < bc$', '$a < b,\\ c < 0 \\Rightarrow ac > bc$'] }),
            sc(6, 'El **valor absoluto** es la distancia al cero: nunca es negativo. $|b - a|$ es la distancia entre $a$ y $b$.', { title: '$|a| = a$ si $a \\ge 0$, $\\;|a| = -a$ si $a < 0$' }),
          ] },
          ex: [
            play('tren-ordenado', 'Ordena cada tren de menor a mayor', {
              rounds: [
                { items: [{ label: '3', v: 3 }, { label: '−7', v: -7 }, { label: '0', v: 0 }, { label: '−2', v: -2 }, { label: '−10', v: -10 }] },
                { items: [{ label: '0.6', v: 0.6 }, { label: '2/3', v: 2 / 3 }, { label: '−1/2', v: -0.5 }, { label: '5/8', v: 0.625 }, { label: '−0.45', v: -0.45 }] },
                { items: [{ label: '√5', v: Math.sqrt(5) }, { label: '9/4', v: 2.25 }, { label: '2.2', v: 2.2 }, { label: '7/3', v: 7 / 3 }, { label: 'π − 1', v: Math.PI - 1 }] },
              ],
            }, '$a < b$ quiere decir que $b - a$ es positivo: $b$ queda a la derecha. Entre negativos, el más lejano del cero es el menor: $-10 < -7 < -2 < 0 < 3$. Con fracciones conviene pasar a decimal: $-\\tfrac12 < -0.45 < 0.6 < \\tfrac58 = 0.625 < \\tfrac23 = 0.\\overline{6}$. Y con irracionales: $\\pi - 1 \\approx 2.14 < 2.2 < \\sqrt5 \\approx 2.236 < \\tfrac94 = 2.25 < \\tfrac73 \\approx 2.33$.',
              { hint: 'Imagina cada número en la recta: el menor va a la izquierda. Con negativos, el que está más lejos del cero es el más pequeño. Pasa fracciones y raíces a decimal y compara cifra por cifra.' }),
            play('voltea-desigualdad', 'Sigue los puntos en la recta y elige el signo correcto tras cada operación', { a: -1, b: 2, steps: [{ op: '+', k: 3 }, { op: '×', k: 2 }, { op: '×', k: -1 }, { op: '+', k: -4 }] },
              'Sumar o restar lo mismo a los dos lados **conserva** el orden; multiplicar por un positivo también. Multiplicar por un negativo **refleja** la recta y voltea el signo: de $4 < 10$ se pasa a $-4 > -10$.', { hint: 'Sumar o restar el mismo número a los dos lados no cambia el signo, y multiplicar por un positivo tampoco. Solo multiplicar por un negativo voltea la desigualdad.' }),
            play('dobla-la-recta', 'Dobla la recta por el cero: ¿dónde cae el valor absoluto?', {
              min: -3, max: 3, tol: 0.1,
              points: [
                { label: '|−2.5|', insideLabel: '−2.5', inside: -2.5, tex: '|-2.5|', sol: '2.5' },
                { label: '|3 − √5|', insideLabel: '3 − √5', inside: 0.7639, tex: '|3 - \\sqrt5|', sol: '3 - \\sqrt5 \\approx 0.76' },
                { label: '|√3 − 2|', insideLabel: '√3 − 2', inside: -0.2679, tex: '|\\sqrt3 - 2|', sol: '2 - \\sqrt3 \\approx 0.27' },
                { label: '|1 − π|', insideLabel: '1 − π', inside: -2.1416, tex: '|1 - \\pi|', sol: '\\pi - 1 \\approx 2.14' },
              ],
            }, 'El valor absoluto es la distancia al cero: si lo de adentro es positivo se queda donde está ($|3 - \\sqrt5| = 3 - \\sqrt5$, porque $\\sqrt5 \\approx 2.24 < 3$); si es negativo, pasa al otro lado del cero como en un espejo ($|\\sqrt3 - 2| = 2 - \\sqrt3$ y $|1 - \\pi| = \\pi - 1$). Nunca da un número negativo.',
              { hint: 'Mira de qué lado del cero está el punto de adentro. Si está a la derecha, el valor absoluto es el mismo número; si está a la izquierda, dobla la recta por el cero y pon la marca al otro lado, a la misma distancia.' }),
            play('distancia-justa', 'Coloca $b$ a la distancia justa de $a$', { min: -10, max: 6, a: -3, d: 5 },
              '$|b - a|$ es la distancia entre $a$ y $b$. Desde $-3$, a 5 unidades hay dos puntos: $-3 + 5 = 2$ y $-3 - 5 = -8$.', { hint: '$|b - a|$ es cuántos pasos hay entre $a$ y $b$. Desde $a$ puedes caminar hacia la derecha o hacia la izquierda: hay dos lugares posibles.' }),
            play('dibuja-intervalo', 'Dibuja en la recta los números que cumplen $|x - 2| \\le 3$', { min: -4, max: 8, a: -1, b: 5, aClosed: true, bClosed: true, set: '|x − 2| ≤ 3' },
              '$|x - 2| \\le 3$ son los números a distancia **a lo sumo 3** del 2: desde $2 - 3 = -1$ hasta $2 + 3 = 5$, con los extremos incluidos: $[-1, 5]$.', { hint: 'Lee $|x - 2|$ como la distancia de $x$ al número 2. ¿Hasta dónde puedes alejarte del 2 hacia cada lado? El signo ≤ te dice si los extremos entran.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-valle).
            play('serpiente-orden', 'Desliza para avanzar una casilla y come las fichas de menor a mayor', {
              rounds: [
                { title: 'Enteros', items: [{ label: '−5', value: -5 }, { label: '2', value: 2 }, { label: '−1', value: -1 }, { label: '4', value: 4 }, { label: '0', value: 0 }] },
                { title: 'Fracciones y decimales', items: [{ label: '−1/2', value: -0.5 }, { label: '0.3', value: 0.3 }, { label: '−2', value: -2 }, { label: '3/2', value: 1.5 }, { label: '1', value: 1 }] },
                { title: 'Con valor absoluto', items: [{ label: '|−4|', value: 4 }, { label: '−3', value: -3 }, { label: '|2|', value: 2 }, { label: '−|−1|', value: -1 }, { label: '|−7|', value: 7 }] },
              ],
            }, 'En la recta, un número es menor que otro si queda más a la izquierda: todo negativo es menor que $0$ y que cualquier positivo, y entre dos negativos es menor el que está más lejos del $0$ ($-5 < -1$). El valor absoluto es la distancia al $0$, así que nunca es negativo: $|-4| = 4$ y $|-7| = 7$, pero $-|-1| = -1$.',
              { hint: 'Antes de moverte, calcula los valores absolutos y ordena los números con la mirada: primero los negativos (el más lejano del 0 va primero), luego el 0 y luego los positivos. Rodea las fichas que todavía no tocan.' }),
          ],
        },
      ],
    },
    {
      world: 'razones', title: 'Razones, proporciones y porcentajes',
      // Spec 2026-11-11-razones-desde-cero: razones (R1), proporciones (R2) y regla de tres (R3), y porcentajes.
      lessons: [
        {
          id: 'alg-12', title: 'Razones: comparar dividiendo',
          // Parte 1 de razones y proporciones (spec 2026-11-11-razones-desde-cero): video R1
          // (video/clase_alg_u2_r1_razones). Escenas de respaldo hasta tener su ID de Bunny. Reemplaza a la Clase 2, A3 y E3.
          clip: { bunny: '0ef9a94d-cd4c-400e-9e07-672775506036', duration: 123, scenes: [
            sc(6, 'Dos cantidades se comparan **restando** (cuánto más hay) o **dividiendo** (cuántas veces cabe una en la otra). La **razón** compara dividiendo.', { title: '$a : b = \\dfrac{a}{b}$', steps: ['12 y 4: $12 - 4 = 8$ de diferencia, pero $\\tfrac{12}{4} = 3$ veces'] }),
            sc(6, '$a : b$ se lee «$a$ es a $b$». El orden importa (la división no conmuta) y $b$ no puede ser 0.', { steps: ['18 niñas y 12 niños: $18 : 12 = 3 : 2$', 'Por cada 3 niñas hay 2 niños'] }),
            sc(6, 'Razones **equivalentes**: se multiplican o se dividen los dos términos por el mismo número, como las fracciones. Sumar lo mismo a los dos **cambia** la razón.', { steps: ['$3 : 2 = 6 : 4$, pero $3 : 2 \\ne 4 : 3$'] }),
            sc(6, 'Con $3 : 2$ las niñas son $\\tfrac35 = 0.6$ del grupo (parte al todo). Con unidades distintas la razón da rapidez o precio por unidad; la **escala** compara el mapa con la realidad.', { steps: ['180 km en 3 h: 60 km/h', 'Escala $1 : 100\\,000$: 1 cm del mapa es 1 km real'] }),
          ] },
          ex: [
            play('limonada', 'Prepara una jarra grande que sepa **igual** que el modelo', { base: [2, 3], minLemons: 4, maxEach: 12 },
              'Una **razón** compara dos cantidades por cociente: $2 : 3$ limones por vasos. Toda mezcla con la misma razón ($4 : 6$, $6 : 9$, …) sabe igual: son razones **equivalentes**.',
              { hint: 'Para que sepa igual, limones y vasos se multiplican por el mismo número: si duplicas los limones, duplica también los vasos.' }),
            play('bolsa-razon', 'Llena la bolsa con las bolas que pide cada ronda', {
              max: 20,
              rounds: [
                { text: 'Por cada 4 rojas hay 3 azules, y hay 12 rojas', red: 12, blue: 9 },
                { text: 'rojas : azules = 2 : 3, con 20 bolas en total', red: 8, blue: 12 },
                { text: '1 de cada 4 bolas es roja, y hay 6 azules', red: 2, blue: 6 },
                { text: 'Hay el doble de azules que de rojas, y 15 bolas en total', red: 5, blue: 10 },
              ],
            }, '**Parte a parte**: $4 : 3$ con 12 rojas es multiplicar por 3, así que hay $3 \\cdot 3 = 9$ azules. $2 : 3$ reparte la bolsa en $2 + 3 = 5$ partes; $20 \\div 5 = 4$ por parte: 8 rojas y 12 azules. **Parte al todo**: «1 de cada 4» es roja, así que por cada roja hay 3 azules; con 6 azules hay 2 rojas. El doble de azules es $1 : 2$, tres partes de $15 \\div 3 = 5$: 5 rojas y 10 azules.',
              { hint: 'Fíjate si la razón compara rojas con azules (parte a parte) o una parte con toda la bolsa (parte al todo). Luego busca por cuánto se multiplica cada término de la razón.' }),
            play('estira-foto', 'Amplía cada foto al ancho pedido **sin deformarla**', {
              step: 0.5, max: 12,
              rounds: [{ w0: 4, h0: 5, w: 8, h: 10 }, { w0: 6, h0: 4, w: 9, h: 6 }, { w0: 2, h0: 5, w: 3, h: 7.5 }],
            }, 'La foto no se deforma si ancho : alto sigue siendo la misma razón: $4 : 5 = 8 : 10$ (los dos por 2), $6 : 4 = 9 : 6$ (los dos por 1.5) y $2 : 5 = 3 : 7.5$ (los dos por 1.5). Sumarle al alto lo mismo que al ancho (de 4 a 8 y de 5 a 9) deja la foto alargada.',
              { hint: 'No mires cuánto le sumaron al ancho sino **por cuánto se multiplicó**. El alto se multiplica por ese mismo número; mira si el círculo sigue redondo.' }),
            num('En un mapa a escala $1 : 200\\,000$ dos pueblos están a 7 cm. ¿A cuántos kilómetros están en la realidad?', 14,
              '$1 : 200\\,000$ quiere decir que 1 cm del mapa son $200\\,000$ cm reales, es decir $2\\,000$ m o 2 km. Entonces 7 cm del mapa son $7 \\cdot 2 = 14$ km.',
              { suffix: 'km', hint: 'Averigua cuántos kilómetros reales representa 1 cm del mapa (1 m tiene 100 cm y 1 km tiene 1000 m). Luego multiplica por la distancia medida en el mapa.' }),
            num('Una bolsa de 5 kg de fríjol cuesta 13 500 pesos y una de 2 kg cuesta 5 600. ¿Cuánto cuesta un kilo en la bolsa que sale más barata por kilo?', 2700,
              'El precio por kilo es una razón con unidades (pesos/kg): $13\\,500 \\div 5 = 2\\,700$ y $5\\,600 \\div 2 = 2\\,800$. La bolsa grande sale más barata por kilo: 2 700 pesos.',
              { suffix: 'pesos', hint: 'Para comparar bolsas de distinto tamaño, compara lo mismo: divide el precio de cada bolsa entre sus kilos.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-razones).
            play('sirve-la-razon', 'Mantén presionado para servir y suelta cuando se mantenga la razón de la receta', {
              rounds: [
                { title: 'Limonada', a: 'limón', b: 'agua', items: [{ p: 1, q: 2, have: 3, max: 8 }, { p: 1, q: 3, have: 2, max: 8 }, { p: 2, q: 1, have: 6, max: 8 }] },
                { title: 'Pintura', a: 'azul', b: 'blanco', items: [{ p: 2, q: 3, have: 4, max: 8 }, { p: 3, q: 4, have: 6, max: 10 }, { p: 5, q: 2, have: 10, max: 10 }] },
                { title: 'Recetas grandes', a: 'harina', b: 'leche', items: [{ p: 2, q: 5, have: 4, max: 12 }, { p: 4, q: 3, have: 8, max: 10 }, { p: 3, q: 5, have: 6, max: 12 }] },
              ],
            }, 'Mantener una razón es multiplicar las dos cantidades por lo mismo. Si la receta dice «por cada $2$ de azul, $3$ de blanco» y ya hay $4$ de azul, el azul se duplicó, así que el blanco también: $3 \\cdot 2 = 6$. Con $6$ de azul y la receta $3$ a $4$, el azul también se duplicó: hacen falta $8$ de blanco.',
              { hint: 'Mira cuántas veces cabe el primer número de la receta en lo que ya hay en el primer vaso. El segundo número se multiplica por esas mismas veces: esa es la marca donde debes soltar.' }),
          ],
        },
        {
          id: 'alg-12e', title: 'Proporciones y magnitudes proporcionales',
          // Parte 2 (spec 2026-11-11-razones-desde-cero): video R2 (video/clase_alg_u2_r2_proporciones). Escenas de respaldo.
          clip: { bunny: '3ef56e47-d0c4-45da-b464-5b59d09b840b', duration: 129, scenes: [
            sc(6, 'Una **proporción** es la igualdad de dos razones: «$a$ es a $b$ como $c$ es a $d$». $a$ y $d$ son los **extremos**; $b$ y $c$, los **medios**.', { title: '$\\dfrac{a}{b} = \\dfrac{c}{d}$', steps: ['$\\dfrac{4}{6} = \\dfrac{10}{15}$: las dos valen $\\tfrac23$'] }),
            sc(6, 'Propiedad fundamental: producto de extremos = producto de medios. Con ella se halla un término desconocido.', { title: '$\\dfrac{a}{b} = \\dfrac{c}{d} \\iff ad = bc$', steps: ['$\\dfrac{x}{8} = \\dfrac{9}{12} \\Rightarrow 12x = 72 \\Rightarrow x = 6$'] }),
            sc(6, '**Directamente proporcionales**: el cociente $y/x$ es constante y la gráfica es una recta por el origen. **Inversamente**: el producto $xy$ es constante y la gráfica es una curva.', { steps: ['$y = kx \\qquad xy = k$'] }),
            sc(6, '**Reparto proporcional**: se suman las partes y el total se reparte en esa razón.', { steps: ['45 000 en $2 : 3 : 4$: 9 partes de 5 000', '10 000, 15 000 y 20 000'] }),
          ] },
          ex: [
            play('balanza-proporcion', 'Encuentra $x$ para que la balanza quede en equilibrio', { a: 3, b: 5, d: 20, min: 0, max: 30 },
              'Una **proporción** es la igualdad de dos razones: $\\dfrac{a}{b} = \\dfrac{c}{d}$ si y solo si $ad = bc$. Aquí $3 \\cdot 20 = 5x$, así que $x = 12$.',
              { hint: 'En una proporción los productos cruzados son iguales: multiplica en cruz y despeja $x$. También puedes ver por cuánto se multiplicó el 5 para llegar al 20.' }),
            play('sombra-arbol', 'Halla la altura del árbol con la sombra de un palo', {
              step: 0.5, max: 12,
              rounds: [{ stick: 2, shadow: 3, treeShadow: 12, tree: 8 }, { stick: 1.5, shadow: 2, treeShadow: 10, tree: 7.5 }, { stick: 2.5, shadow: 1, treeShadow: 4, tree: 10 }],
            }, 'A la misma hora los rayos del sol llegan paralelos, así que altura y sombra forman la misma razón: $\\dfrac{2}{3} = \\dfrac{h}{12} \\Rightarrow 3h = 24,\\ h = 8$; $\\dfrac{1.5}{2} = \\dfrac{h}{10} \\Rightarrow 2h = 15,\\ h = 7.5$; $\\dfrac{2.5}{1} = \\dfrac{h}{4} \\Rightarrow h = 10$.',
              { hint: 'Escribe la proporción «altura del palo es a su sombra como altura del árbol es a su sombra» y usa los productos cruzados. Si la sombra del árbol es varias veces la del palo, su altura también.' }),
            play('cuadrado-media', 'Encuentra el lado del cuadrado con la misma área que el rectángulo $4 \\times 25$', { w: 4, h: 25, tol: 0.2 },
              'La **media proporcional** entre 4 y 25 es el $x$ con $\\dfrac{4}{x} = \\dfrac{x}{25}$: $x^2 = 100$, $x = 10$. Geométricamente, es el lado del cuadrado con la misma área que el rectángulo $4 \\times 25$.',
              { hint: 'Calcula el área del rectángulo. El cuadrado debe tener esa misma área, así que su lado es el número que multiplicado por sí mismo la da.' }),
            play('duplica-magnitud', 'Una magnitud cambió: sube o baja la barra de la otra hasta su nuevo valor', {
              rounds: [
                { text: 'Con 3 llaves iguales un tanque se llena en 12 horas. Ahora se abren 6 llaves.', nx: 'llaves', ny: 'horas', uy: 'horas', x0: 3, y0: 12, x1: 6, y1: 6, step: 1, ymax: 24 },
                { text: '4 m de tela cuestan 30 mil pesos. Ahora se compran 12 m.', nx: 'metros', ny: 'miles de pesos', uy: 'mil pesos', x0: 4, y0: 30, x1: 12, y1: 90, step: 5, ymax: 120 },
                { text: 'Un cuadrado de 2 cm de lado tiene 4 cm² de área. Ahora el lado mide 6 cm.', nx: 'lado', ny: 'área', uy: 'cm²', x0: 2, y0: 4, x1: 6, y1: 36, step: 2, ymax: 48 },
                { text: 'A 40 km/h el viaje dura 3 horas. Ahora se va a 120 km/h.', nx: 'velocidad', ny: 'horas', uy: 'horas', x0: 40, y0: 3, x1: 120, y1: 1, step: 0.25, ymax: 4 },
              ],
            }, '**Directa**: si una se multiplica por 3, la otra también (12 m de tela cuestan $30 \\cdot 3 = 90$ mil). **Inversa**: si una se multiplica, la otra se divide por lo mismo (el doble de llaves, la mitad de horas: 6; el triple de velocidad, la tercera parte del tiempo: 1 hora). El área del cuadrado es $l^2$: el lado $\\times 3$ hace el área $\\times 9$, así que $4 \\cdot 9 = 36$ y la relación **no es ninguna** de las dos.',
              { hint: 'Pregúntate primero: si esta magnitud crece, ¿la otra crece o decrece? Luego mira por cuánto se multiplicó (la flecha te lo dice) y aplica el mismo cambio, o el contrario. Con áreas, piensa en lado por lado.' }),
            play('grafica-relacion', 'Mueve los puntos para que la relación sea **directa**', { kind: 'directa', k: 1.5, given: [[2, 3]], xs: [4, 6, 8], tol: 0.25, xmax: 10, ymax: 14 },
              'En una relación directa $y = kx$: con $(2, 3)$ la constante es $k = \\tfrac32 = 1.5$, y los puntos quedan sobre la recta que pasa por el origen: $(4, 6)$, $(6, 9)$, $(8, 12)$.',
              { hint: 'En una relación directa el cociente $y/x$ es siempre el mismo: calcúlalo con el punto que ya está y úsalo para los demás. Todos quedan en una recta que pasa por el origen.' }),
            play('grafica-relacion', 'Mueve los puntos para que la relación sea **inversa**', { kind: 'inversa', k: 12, given: [[2, 6]], xs: [3, 4, 6], tol: 0.25, xmax: 8, ymax: 8 },
              'En una relación inversa $xy = k$: con $(2, 6)$ la constante es $k = 12$, y los puntos quedan sobre la curva $y = \\tfrac{12}{x}$: $(3, 4)$, $(4, 3)$, $(6, 2)$.',
              { hint: 'En una relación inversa el producto $x \\cdot y$ es siempre el mismo. Calcúlalo con el punto dado y busca para cada $x$ el $y$ que da ese producto.' }),
            play('reparto', 'Reparte 1 200 000 en partes proporcionales a 2, 3 y 5', { total: 1200000, parts: [2, 3, 5], tol: 0.02 },
              '**Reparto proporcional**: $2 + 3 + 5 = 10$ partes, cada una vale $1\\,200\\,000 \\div 10 = 120\\,000$. Las partes son $240\\,000$, $360\\,000$ y $600\\,000$.',
              { hint: 'Suma los números de la proporción para saber en cuántas partes iguales se corta el total. Luego cada persona se lleva tantas partes como diga su número.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-razones).
            play('corta-proporciones', 'Corta con el dedo solo las fracciones que forman proporción con la de arriba', {
              rounds: [
                { title: 'Mitades', ref: '1/2', items: [{ label: '2/4' }, { label: '3/6' }, { label: '5/10' }, { label: '4/8' }], traps: ['2/3', '3/5', '4/6', '1/3'] },
                { title: 'Dos tercios', ref: '2/3', items: [{ label: '4/6' }, { label: '6/9' }, { label: '8/12' }, { label: '12/18' }], traps: ['3/4', '4/9', '6/8', '2/6'] },
                { title: 'Tres cuartos', ref: '3/4', items: [{ label: '6/8' }, { label: '9/12' }, { label: '15/20' }, { label: '12/16' }], traps: ['4/3', '6/9', '8/10', '3/8'] },
              ],
            }, 'Dos fracciones forman proporción cuando valen lo mismo, y eso se comprueba con los productos cruzados: $\\tfrac23$ y $\\tfrac{8}{12}$ sí, porque $2 \\cdot 12 = 3 \\cdot 8$. En cambio $\\tfrac23$ y $\\tfrac68$ no: $2 \\cdot 8 = 16$ pero $3 \\cdot 6 = 18$. Ojo con $\\tfrac43$: tiene los mismos números que $\\tfrac34$, pero al revés.',
              { hint: 'Multiplica en cruz antes de cortar: el de arriba de una por el de abajo de la otra. Si los dos productos dan lo mismo, forman proporción. También sirve simplificar la ficha y ver si queda la de arriba.' }),
          ],
        },
        {
          id: 'alg-12f', title: 'Regla de tres simple y compuesta',
          // Parte 3 (spec 2026-11-11-razones-desde-cero): video R3 (video/clase_alg_u2_r3_regla_tres). Escenas de respaldo.
          clip: { bunny: 'd7dcc920-e7a7-4a4e-8120-18afe4820519', duration: 135, scenes: [
            sc(6, 'La **regla de tres** resuelve una proporción con tres datos conocidos. Se arma una tabla: una columna por magnitud y una fila por situación.', { steps: ['4 kg cuestan 10 000; ¿cuánto cuestan 7 kg?'] }),
            sc(6, '**Directa**: si una magnitud crece, la otra también. Se reduce a la unidad o se igualan los cocientes.', { steps: ['1 kg: $10\\,000 \\div 4 = 2\\,500$', '7 kg: $7 \\cdot 2\\,500 = 17\\,500$'] }),
            sc(6, '**Inversa**: si una crece, la otra decrece; lo que se conserva es el **producto**.', { steps: ['Comida para 8 personas 15 días: $8 \\cdot 15 = 120$', '12 personas: $12x = 120 \\Rightarrow x = 10$ días'] }),
            sc(6, '**Compuesta**: con varias magnitudes se cambia una a la vez y cada una decide si es directa o inversa.', { steps: ['3 impresoras, 900 hojas, 5 min', '5 impresoras, 1 800 hojas: $5 \\cdot \\tfrac35 \\cdot 2 = 6$ min'] }),
          ] },
          ex: [
            play('arma-regla', 'Arma la regla de tres de cada problema', {
              problems: [
                { text: 'Un ciclista recorre 150 km en 5 horas. ¿Cuántos km recorre en 7 horas?', kind: 'directa',
                  chips: [{ label: '150 km', mag: 0, row: 0 }, { label: '5 h', mag: 1, row: 0 }, { label: 'x', mag: 0, row: 1 }, { label: '7 h', mag: 1, row: 1 }] },
                { text: '10 pintores pintan un colegio en 18 días. ¿Cuántos días tardan 12 pintores?', kind: 'inversa',
                  chips: [{ label: '10 pintores', mag: 0, row: 0 }, { label: '18 días', mag: 1, row: 0 }, { label: '12 pintores', mag: 0, row: 1 }, { label: 'x', mag: 1, row: 1 }] },
              ],
            }, 'La **regla de tres** busca el cuarto término de una proporción. Cada columna lleva una magnitud y cada fila una situación. Es **directa** si al duplicar una magnitud la otra también se duplica (se conserva el cociente; flechas paralelas): $\\dfrac{150}{x} = \\dfrac{5}{7}$. Es **inversa** si al duplicar una la otra se reduce a la mitad (se conserva el producto; flechas cruzadas): $10 \\cdot 18 = 12\\,x$, así que $x = 15$ días.',
              { hint: 'Pon cada magnitud en su columna (km con km, horas con horas) y cada situación en su fila. Para el tipo, imagina que una magnitud se duplica: ¿la otra se duplica o se reduce a la mitad?' }),
            play('bascula', 'Fija el precio de 5 kg de manzanas', { knownKg: 3, knownPrice: 12000, askKg: 5, max: 40000, step: 500, tol: 200 },
              'Kilos y precio son directamente proporcionales: $\\dfrac{3}{5} = \\dfrac{12\\,000}{x}$, así que $x = \\dfrac{12\\,000 \\cdot 5}{3} = 20\\,000$. Cada kilo cuesta 4 000.',
              { hint: 'Averigua primero cuánto cuesta un solo kilo y luego multiplica por los kilos que se piden.' }),
            play('la-obra', 'Deja en la obra los obreros justos para terminar en 24 días', { workers: 12, days: 30, askDays: 24, max: 40 },
              'Obreros y días son inversamente proporcionales: el producto se conserva. $12 \\cdot 30 = 360 = x \\cdot 24$, así que $x = 15$. Más obreros, menos días.',
              { hint: 'La obra completa mide «obreros × días» (jornadas de trabajo). Calcula esas jornadas y repártelas en los días nuevos.' }),
            play('engranajes', 'Completa la rueda B para que los engranajes encajen', {
              rounds: [
                { A: [12, 10], B: [30, null], min: 1, max: 20 },
                { A: [18, 5], B: [null, 9], min: 6, max: 36 },
                { A: [40, 3], B: [24, null], min: 1, max: 12 },
              ],
            }, 'Por el punto de contacto pasan los mismos dientes de las dos ruedas, así que **dientes × vueltas** es igual en ambas: dientes y vueltas son **inversamente proporcionales**. $12 \\cdot 10 = 30 \\cdot 4$, $18 \\cdot 5 = 10 \\cdot 9$ y $40 \\cdot 3 = 24 \\cdot 5$. La rueda más chica es la que da más vueltas.',
              { hint: 'Cuenta cuántos dientes pasan por el punto donde se tocan las ruedas: los de A son dientes × vueltas. Los de B tienen que ser los mismos.' }),
            play('cadena-razones', 'Voltea las razones que haga falta para que la cadena dé los días', { base: 28, unit: 'días', factors: [{ label: 'hombres', a: 9, b: 7, inverse: true }, { label: 'horas/día', a: 6, b: 8, inverse: true }], answer: 27 },
              'En la **regla de tres compuesta** cada magnitud aporta una razón: si es inversa, la razón va al revés del cambio. Menos hombres (de 9 a 7) → más días: $\\tfrac{9}{7}$. Más horas por día (de 6 a 8) → menos días: $\\tfrac{6}{8}$. $x = 28 \\cdot \\tfrac{9}{7} \\cdot \\tfrac{6}{8} = 27$ días.',
              { hint: 'Mira cada magnitud por separado: ¿con menos hombres se tardan más o menos días? ¿Y con más horas al día? Si los días deben crecer, la razón tiene que ser mayor que 1.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-razones).
            play('resortera-tres', 'Estira la resortera lo justo para que la piedra caiga en la bandera', {
              rounds: [
                { title: 'Liga suave', ref: [2, 6], items: [{ target: 12 }, { target: 18 }, { target: 9 }] },
                { title: 'Liga fuerte', ref: [3, 15], items: [{ target: 25 }, { target: 10 }, { target: 35 }] },
                { title: 'Medios estirones', ref: [2, 8], items: [{ target: 10 }, { target: 22 }, { target: 18 }] },
              ],
            }, 'El estirón y la distancia son directamente proporcionales, así que sirve la regla de tres. Si con $2$ de estirón llega a $6$ m, cada unidad de estirón son $3$ m: para $12$ m hacen falta $12 \\div 3 = 4$. Con la liga fuerte, $15 \\div 3 = 5$ m por unidad: para $35$ m, $7$ de estirón. Y con la última, $8 \\div 2 = 4$ m por unidad: para $10$ m, $10 \\div 4 = 2.5$.',
              { hint: 'Con el tiro de muestra, averigua cuántos metros avanza la piedra por cada unidad de estirón (divide). Luego divide la distancia de la bandera entre ese número. El estirón se ve mientras arrastras.' }),
          ],
        },
        {
          id: 'alg-13', title: 'Porcentajes: qué son y cómo se calculan',
          // Parte 1 de porcentajes (spec 2026-11-11-porcentajes-desde-cero): video C1 (video/clase_alg_u2_c1_porcentajes).
          // Escenas de respaldo hasta tener su ID de Bunny. Reemplaza a los dos videos viejos de porcentajes y descuentos.
          clip: { bunny: 'a0e8be95-b8d7-4d9b-99ed-dc2af4c1f630', duration: 123, scenes: [
            sc(6, '«Por ciento» quiere decir **de cada 100**. Un porcentaje es una fracción con denominador 100.', { title: '$35\\% = \\dfrac{35}{100} = 0.35$', steps: ['$\\tfrac12 = 50\\%,\\ \\tfrac14 = 25\\%,\\ \\tfrac15 = 20\\%,\\ \\tfrac1{10} = 10\\%$'] }),
            sc(6, 'Es una razón parte : todo escalada para que el todo sea 100.', { steps: ['9 de 25 usan gafas: $\\dfrac{9}{25} = \\dfrac{36}{100} = 36\\%$'] }),
            sc(6, 'La proporción $\\dfrac{\\text{parte}}{\\text{todo}} = \\dfrac{p}{100}$ responde las tres preguntas.', { steps: ['15 % de 80: $80 \\cdot 0.15 = 12$', '18 de 72: $\\tfrac{18}{72} = 0.25 = 25\\%$', '30 es el 40 % de $30 \\div 0.4 = 75$'] }),
            sc(5, 'Hay porcentajes mayores que 100 y menores que 1.', { steps: ['150 % de 40 = 60', '0.5 % de 2 000 = 10'] }),
          ] },
          ex: [
            play('pinta-personas', 'Pinta a las personas que pide cada ronda', {
              rounds: [
                { total: 20, pct: 35, what: 'van en bicicleta' },
                { total: 25, pct: 12, what: 'tienen perro' },
                { total: 40, pct: 75, what: 'desayunaron' },
                { total: 8, pct: 12.5, what: 'son zurdos' },
              ],
            }, 'El porcentaje es de cada 100, así que se pasa al total del grupo: parte $= \\text{total} \\cdot \\tfrac{p}{100}$. $20 \\cdot 0.35 = 7$, $25 \\cdot 0.12 = 3$, $40 \\cdot 0.75 = 30$ y $8 \\cdot 0.125 = 1$.',
              { hint: 'Pasa el porcentaje a decimal (o a fracción) y multiplícalo por las personas del grupo. Con 25 personas, cada persona es el 4 %; con 20, cada una es el 5 %.' }),
            play('cuadricula-cien', 'Pinta en la cuadrícula el porcentaje que pide cada ronda', { rounds: [{ ask: '42 %', count: 42 }, { ask: '2/5', count: 40 }, { ask: '0.06', count: 6 }] },
              'Por ciento es «de cada 100»: $42\\%$ son 42 casillas de 100. Las fracciones y los decimales se pasan a centésimas: $\\tfrac25 = \\tfrac{40}{100} = 40\\%$ y $0.06 = \\tfrac{6}{100} = 6\\%$.',
              { hint: 'La cuadrícula tiene 100 casillas: cada una es el 1 %. Pasa fracciones y decimales a «de cada 100» antes de pintar.' }),
            play('rueda-porcentaje', 'Gira la aguja hasta cubrir la parte pedida y lee el porcentaje', { rounds: [{ part: 51, whole: 170 }, { part: 63, whole: 180 }, { part: 26.4, whole: 240 }], tol: 1 },
              'Qué porcentaje es $B$ de $C$: $p = \\dfrac{100 \\cdot B}{C}$. Así, $\\dfrac{100 \\cdot 51}{170} = 30\\%$, $\\dfrac{100 \\cdot 63}{180} = 35\\%$ y $\\dfrac{100 \\cdot 26.4}{240} = 11\\%$.',
              { hint: 'Divide la parte entre el total y multiplica por 100. Mientras giras, compara la parte cubierta con la que pide la ronda.' }),
            play('cruz-porcentaje', 'Arma la cruz del porcentaje de cada problema', {
              problems: [
                { text: 'Halla el 12 % de 8 000 pesos', chips: [{ label: '12', cell: 'p' }, { label: '8 000', cell: 'C' }, { label: '?', cell: 'B' }] },
                { text: '¿De qué número es 48 el 8 %?', chips: [{ label: '8', cell: 'p' }, { label: '48', cell: 'B' }, { label: '?', cell: 'C' }] },
                { text: '¿De qué número es 45 el 125 %?', chips: [{ label: '125', cell: 'p' }, { label: '45', cell: 'B' }, { label: '?', cell: 'C' }, { label: '25', cell: null }] },
              ],
            }, 'La cruz es la regla de tres $\\dfrac{100}{C} = \\dfrac{p}{B}$: $p$ es el porcentaje, $C$ el total y $B$ la parte. El 12 % de 8 000 es $B = \\dfrac{12 \\cdot 8\\,000}{100} = 960$; si 48 es el 8 %, $C = \\dfrac{100 \\cdot 48}{8} = 600$; y si 45 es el $125\\%$, $C = \\dfrac{100 \\cdot 45}{125} = 36$ (la parte es mayor que el total porque pasa del 100 %).',
              { hint: 'El total siempre va con el 100 % y la parte con su porcentaje. Si dice «el p % más», el número dado ya es más que el total: su porcentaje es 100 + p.' }),
            play('mezcla', 'Añade agua hasta que el alcohol sea el 20 % de la mezcla', { solute: 40, target: 20, step: 10, max: 400 },
              'Los 40 g de alcohol son el $20\\%$ de la mezcla, así que la mezcla pesa $C = \\dfrac{100 \\cdot 40}{20} = 200$ g; el agua es lo que falta: $200 - 40 = 160$ g.',
              { hint: 'El alcohol no cambia: solo agregas agua. Pregúntate de qué peso total son 40 g el 20 % (la quinta parte), y el agua es lo que falta para llegar.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-razones).
            play('caja-veloz', 'Atiende la caja: escribe el resultado de cada cuenta antes de que se acabe la paciencia', {
              rounds: [
                { title: 'Porcentajes fáciles', items: [{ ask: '50 % de 60', answer: 30 }, { ask: '10 % de 90', answer: 9 }, { ask: '25 % de 80', answer: 20 }, { ask: '20 % de 45', answer: 9 }] },
                { title: 'Un poco más', items: [{ ask: '30 % de 50', answer: 15 }, { ask: '75 % de 40', answer: 30 }, { ask: '5 % de 200', answer: 10 }, { ask: '60 % de 25', answer: 15 }] },
                { title: '¿Qué porcentaje es?', items: [{ ask: '¿Qué % es 12 de 48?', answer: 25 }, { ask: '¿Qué % es 9 de 90?', answer: 10 }, { ask: '¿Qué % es 30 de 60?', answer: 50 }, { ask: '¿Qué % es 6 de 30?', answer: 20 }] },
              ],
            }, 'Los porcentajes amigos se hacen de cabeza: el $50\\%$ es la mitad, el $25\\%$ la cuarta parte, el $10\\%$ la décima parte y el $20\\%$ la quinta parte. Los demás se arman con esos: el $30\\%$ de $50$ es tres veces su $10\\%$, $3 \\cdot 5 = 15$; el $75\\%$ es tres cuartas partes. Para saber qué porcentaje es una parte, se divide entre el total: $12 \\div 48 = 0.25$, es decir, el $25\\%$.',
              { hint: 'Empieza por el 10 % (dividir entre 10) o por una fracción amiga: mitad, cuarta parte, quinta parte. Para «¿qué % es?», piensa qué fracción del total es la parte.' }),
          ],
        },
        {
          id: 'alg-13c', title: 'Aumentos y descuentos',
          // Parte 2 (spec 2026-11-11-porcentajes-desde-cero): video C2 (video/clase_alg_u2_c2_aumentos). Escenas de respaldo.
          clip: { bunny: '280b42b6-7fdb-4fe0-a6c4-e1b0f3de9158', duration: 134, scenes: [
            sc(6, 'Un descuento del 25 % deja pagar el 75 %: se multiplica por el **factor** $0.75$ (distributiva).', { title: '$60\\,000 \\cdot (1 - 0.25) = 45\\,000$' }),
            sc(6, 'Aumentar $r\\%$ es multiplicar por $1 + \\tfrac{r}{100}$; descontar, por $1 - \\tfrac{r}{100}$.', { steps: ['IVA del 19 %: $50\\,000 \\cdot 1.19 = 59\\,500$'] }),
            sc(6, 'Para volver al precio de antes se **divide** entre el factor, no se resta el porcentaje.', { steps: ['$71\\,400 \\div 1.19 = 60\\,000$'] }),
            sc(6, 'El cambio porcentual se mide sobre el valor de antes.', { title: '$\\dfrac{\\text{nuevo} - \\text{viejo}}{\\text{viejo}} \\cdot 100$', steps: ['$2\\,500 \\to 3\\,000$: $+20\\%$; de vuelta: $-16.7\\%$'] }),
          ] },
          ex: [
            play('porcentaje-cambio', 'Fija en qué porcentaje cambió cada cantidad', {
              rounds: [{ from: 40, to: 50, unit: 'personas' }, { from: 50, to: 40, unit: 'personas' }, { from: 80, to: 200, unit: 'kg' }, { from: 120, to: 90, unit: 'minutos' }],
            }, 'El cambio se mide sobre el valor de antes: $\\tfrac{50 - 40}{40} = 0.25$ es $+25\\%$, pero $\\tfrac{40 - 50}{50} = -0.2$ es $-20\\%$ (no es simétrico). $\\tfrac{200 - 80}{80} = 1.5$ es $+150\\%$ y $\\tfrac{90 - 120}{120} = -0.25$ es $-25\\%$.',
              { hint: 'Resta lo nuevo menos lo viejo y divide entre lo viejo, que es el 100 %. Si bajó, el cambio es negativo.' }),
            play('estira-barra', 'Estira o encoge la barra hasta lo que pide cada ronda', {
              max: 200,
              rounds: [
                { base: 250, text: 'El 60 % más de 250', pct: 160 },
                { base: 400, text: 'El 15 % menos de 400', pct: 85 },
                { base: 90, text: 'El 40 % más de 90', pct: 140 },
                { base: 300, text: 'Lo que queda de 300 si se le quita el 35 %', pct: 65 },
              ],
            }, 'La cantidad original es el $100\\%$. «El $60\\%$ más» la estira al $160\\%$ ($250 \\cdot 1.6 = 400$); «el $15\\%$ menos» la deja en el $85\\%$ ($340$); «el $40\\%$ más» de 90 es el $140\\%$ ($126$), y quitar el $35\\%$ deja el $65\\%$ ($195$).',
              { hint: 'La barra punteada es el 100 %. Si la ronda dice «más», la barra crece por encima de 100; si dice «menos» o «quita», queda por debajo. Una fracción como un cuarto o un quinto se pasa a «de cada 100».' }),
            play('tragamonedas', 'Gira los rodillos hasta formar el factor de cada cambio', {
              rounds: [{ change: 35 }, { change: -12 }, { change: 150 }, { change: -0.5 }, { change: 7 }],
            }, 'Aumentar un $r\\%$ es multiplicar por $1 + \\tfrac{r}{100}$ y descontar, por $1 - \\tfrac{r}{100}$: $+35\\% \\Rightarrow \\times 1.35$, $-12\\% \\Rightarrow \\times 0.88$, $+150\\% \\Rightarrow \\times 2.5$ (dos veces y media), $-0.5\\% \\Rightarrow \\times 0.995$ y $+7\\% \\Rightarrow \\times 1.07$, no $1.7$.',
              { hint: 'Empieza en $\\times 1.000$, que deja el precio igual. Un aumento suma su porcentaje en centésimas; un descuento lo resta. Mira el billete de 100: debe salir convertido en 100 más o menos el porcentaje.' }),
            play('etiqueta-rebaja', 'Pega en cada etiqueta el sticker del precio final', {
              items: [{ name: 'Tenis', price: 45000, change: -20 }, { name: 'Audífonos', price: 80000, change: -15 }, { name: 'Bicicleta', price: 70000, change: 30 }],
              stickers: [36000, 9000, 68000, 12000, 91000, 49000],
            }, 'El precio final es el precio de lista por el factor: $45\\,000 \\cdot 0.8 = 36\\,000$ (9 000 es el descuento, no el precio), $80\\,000 \\cdot 0.85 = 68\\,000$ y, como la bicicleta **sube** $30\\%$, $70\\,000 \\cdot 1.3 = 91\\,000$ (49 000 sería bajarla).',
              { hint: 'Multiplica el precio por el factor del cambio. Cuidado: algunos stickers son solo el descuento, no el precio final, y no todo baja.' }),
            play('bodegas', 'Reparte los 2 000 sacos para que, tras el viaje del 20 %, queden iguales', { total: 2000, move: 20, step: 50 },
              'Si en A hay $x$ sacos, en B hay $2\\,000 - x$. Tras llevar el $20\\%$ de A: $0.8x = 2\\,000 - x + 0.2x$, es decir $1.6x = 2\\,000$ y $x = 1\\,250$. Había 1 250 sacos en A y 750 en B.',
              { hint: 'Llama $x$ a los sacos de A. Escribe cuántos quedan en A y cuántos llegan a B después del viaje, e iguala las dos bodegas.' }),
            num('Un celular cuesta 476 000 pesos con el IVA del 19 % incluido. ¿Cuánto cuesta sin IVA?', 400000,
              'Con IVA se paga el $119\\%$: precio $\\cdot 1.19 = 476\\,000$, así que el precio sin IVA es $476\\,000 \\div 1.19 = 400\\,000$. Restar el 19 % de 476 000 daría 385 560, que está mal: el 19 % se calculó sobre el precio sin IVA.',
              { prefix: '$', hint: 'El precio con IVA es el precio sin IVA multiplicado por un factor. Para deshacer una multiplicación, divide entre ese mismo factor.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-razones).
            play('vuela-precios', 'Vuela a toques y pasa por el aro del resultado', {
              rounds: [
                { title: 'Descuentos', items: [
                  { ask: '200 con 10 % de descuento', options: ['180', '190', '20'], answer: 0 },
                  { ask: '80 con 25 % de descuento', options: ['60', '55', '20'], answer: 0 },
                  { ask: '500 con 20 % de descuento', options: ['400', '480', '100'], answer: 0 },
                ] },
                { title: 'Aumentos', items: [
                  { ask: '200 más el 10 %', options: ['220', '210', '20'], answer: 0 },
                  { ask: '40 más el 50 %', options: ['60', '90', '20'], answer: 0 },
                  { ask: '300 más el 5 %', options: ['315', '305', '350'], answer: 0 },
                ] },
                { title: 'El factor', items: [
                  { ask: 'Subir 20 % es multiplicar por', options: ['1.2', '0.2', '1.02'], answer: 0 },
                  { ask: 'Bajar 30 % es multiplicar por', options: ['0.7', '0.3', '1.3'], answer: 0 },
                  { ask: 'Bajar 5 % es multiplicar por', options: ['0.95', '0.5', '1.05'], answer: 0 },
                ] },
              ],
            }, 'Un descuento se resta del precio: el $10\\%$ de $200$ es $20$, así que queda en $180$ (el $20$ es lo que se ahorra, no el precio). Un aumento se suma: $200$ más su $10\\%$ da $220$. Y todo se puede hacer de un solo paso con el factor: subir $20\\%$ es multiplicar por $1.2$, y bajar $30\\%$ es multiplicar por $0.7$, porque queda el $70\\%$.',
              { hint: 'Calcula primero cuánto es el porcentaje y luego decide: ¿se resta (descuento) o se suma (aumento)? Ojo: a veces un aro trae solo lo que se descuenta o se aumenta, no el precio final. Los aros salen en un orden distinto cada vez.' }),
          ],
        },
        {
          id: 'alg-13d', title: 'Cambios sucesivos',
          // Parte 3 (spec 2026-11-11-porcentajes-desde-cero): video C3 (video/clase_alg_u2_c3_sucesivos). Escenas de respaldo.
          clip: { bunny: '8be7aaf7-3780-49a9-a74c-7b088c31682a', duration: 129, scenes: [
            sc(6, 'Dos descuentos seguidos **se multiplican**, no se suman. El orden no importa.', { steps: ['20 % y luego 10 %: $0.8 \\cdot 0.9 = 0.72$', 'descuento único del 28 %, no del 30 %'] }),
            sc(6, 'Subir y bajar el mismo porcentaje no deja el precio igual.', { steps: ['$+50\\%$ y $-50\\%$: $1.5 \\cdot 0.5 = 0.75$', 'tras $-20\\%$ hay que subir $25\\%$ para volver'] }),
            sc(6, 'Crecer el mismo porcentaje varias veces es una potencia del factor.', { steps: ['10 % tres años: $1.1^3 = 1.331$, es decir $+33.1\\%$'] }),
          ] },
          ex: [
            play('cascada', 'Pega los dos descuentos y fija el descuento único equivalente', { price: 100000, changes: [-30, -20], step: 1 },
              'Cada descuento multiplica el precio: $100\\,000 \\cdot 0.7 = 70\\,000$ y $70\\,000 \\cdot 0.8 = 56\\,000$. El factor total es $0.7 \\cdot 0.8 = 0.56$, así que el descuento único es $1 - 0.56 = 44\\%$, no $50\\%$. El orden no importa.',
              { hint: 'El segundo descuento se aplica sobre el precio ya rebajado. Sigue el precio paso a paso y compara el final con el original.' }),
            play('mejor-oferta', 'Lleva el carrito a la tienda donde el producto sale más barato', {
              rounds: [
                { price: 100000, a: { label: '30 % y luego 20 % de descuento', changes: [-30, -20] }, b: { label: '45 % de descuento de una vez', changes: [-45] } },
                { price: 90000, a: { label: 'Sube 20 % y luego baja 20 %', changes: [20, -20] }, b: { label: 'Precio de lista', changes: [] } },
                { price: 50000, a: { label: '10 % de descuento', changes: [-10] }, b: { label: '6 000 de rebaja', off: 6000 } },
              ],
            }, 'Se comparan los precios finales. Ronda 1: $0.7 \\cdot 0.8 = 0.56$ ($56\\,000$) contra $0.55$ ($55\\,000$): gana el 45 %. Ronda 2: $1.2 \\cdot 0.8 = 0.96$: subir y bajar el mismo porcentaje deja el precio en $86\\,400$, más barato que la lista. Ronda 3: el $10\\%$ de $50\\,000$ son $5\\,000$, menos que la rebaja fija de $6\\,000$.',
              { hint: 'Calcula el precio final de cada tienda paso a paso, aplicando cada cambio sobre el precio que va quedando, y compara.' }),
            play('cadena-cambios', 'Pon dos sellos para que el precio cambie lo que pide cada ronda', {
              stamps: [10, -10, -10, 20, 20, -20, 50, -25],
              rounds: [
                { goal: 1.44, text: 'Que el precio suba 44 % en total' },
                { goal: 0.81, text: 'Que el precio quede en el 81 % del original' },
                { goal: 0.99, text: 'Que el precio baje solo 1 % en total' },
                { goal: 1.08, text: 'Que el precio suba 8 % en total' },
              ],
            }, 'Los cambios sucesivos **se multiplican**, no se suman: $1.2 \\cdot 1.2 = 1.44$ (dos subidas del $20\\%$ dan $44\\%$), $0.9 \\cdot 0.9 = 0.81$ (dos bajadas del $10\\%$ dejan el $81\\%$), $0.9 \\cdot 1.1 = 0.99$ y $1.2 \\cdot 0.9 = 1.08$. Por eso subir y bajar el mismo porcentaje nunca deja el precio igual.',
              { hint: 'Cada sello multiplica el precio: +20 % es ×1.2 y −10 % es ×0.9. Multiplica los dos factores y compara con lo que pide la ronda. Mira cómo cambia la etiqueta de 100 tras cada sello.' }),
            play('rebote', 'Sube el precio rebajado hasta volver exactamente al original', { base: 100, drop: 10, max: 30, step: 0.1, tol: 0.06 },
              'Tras rebajar $10\\%$ el precio queda en 90. Para volver a 100 hay que subir 10 sobre 90: $\\dfrac{10}{90} = 11.1\\%$. La subida se calcula sobre el precio rebajado, por eso no basta con $10\\%$.',
              { hint: 'Después de la rebaja el precio es menor. La subida se calcula sobre ese precio rebajado: ¿qué porcentaje de él falta para volver al original?' }),
            play('dos-etapas', 'Gira la perilla hasta que la máquina produzca 8 840', { changes: [30, -20], output: 8840, max: 20000, step: 20 },
              'Subir $30\\%$ es $\\times 1.3$ y bajar $20\\%$ es $\\times 0.8$: en total $\\times 1.04$. Entonces $1.04x = 8\\,840$ y $x = 8\\,500$.',
              { hint: 'Junta los dos cambios en un solo factor multiplicando $1.3 \\cdot 0.8$. Luego busca qué número, multiplicado por ese factor, da 8 840.' }),
            // Juego dinámico de la lección (spec 2026-11-13-juegos-dinamicos-razones).
            play('rompe-cambios', 'Mueve la paleta y manda la pelota al ladrillo del resultado', {
              rounds: [
                { title: 'Dos descuentos', items: [
                  { ask: '100 → −10 % → −10 %', options: ['81', '80', '90'], answer: 0 },
                  { ask: '200 → −50 % → −10 %', options: ['90', '80', '100'], answer: 0 },
                  { ask: '100 → −20 % → −25 %', options: ['60', '55', '65'], answer: 0 },
                ] },
                { title: 'Sube y baja', items: [
                  { ask: '100 → +10 % → −10 %', options: ['99', '100', '101'], answer: 0 },
                  { ask: '100 → +20 % → −20 %', options: ['96', '100', '104'], answer: 0 },
                  { ask: '200 → +50 % → −50 %', options: ['150', '200', '100'], answer: 0 },
                ] },
                { title: 'Dos aumentos', items: [
                  { ask: '100 → +10 % → +10 %', options: ['121', '120', '110'], answer: 0 },
                  { ask: '100 → +20 % → +50 %', options: ['180', '170', '150'], answer: 0 },
                  { ask: '50 → +100 % → +10 %', options: ['110', '105', '160'], answer: 0 },
                ] },
              ],
            }, 'El segundo cambio se aplica sobre lo que dejó el primero, no sobre el valor original: por eso los porcentajes no se suman, los factores se multiplican. $100$ con $-10\\%$ queda en $90$, y el $10\\%$ de $90$ es $9$: termina en $81$, no en $80$. Subir $10\\%$ y luego bajar $10\\%$ no deja igual: $100 \\to 110 \\to 99$.',
              { hint: 'Haz los cambios uno por uno: aplica el primero, anota cuánto queda y calcula el segundo porcentaje sobre ese nuevo valor. La trampa es sumar los dos porcentajes. Los ladrillos salen en un orden distinto cada vez.' }),
          ],
        },
      ],
    },
    {
      world: 'potencias', title: 'Potenciación y radicación',
      lessons: [
        {
          id: 'alg-21a', title: 'Potencias y exponentes',
          // Video «potencias» (video/valle-zoom, Torres de Potencias en zoom); escenas de respaldo con sus mismos ejemplos.
          clip: { bunny: '38d0baa7-e9ef-4ce7-9328-b4d3b98a7abd', duration: 130, scenes: [
            sc(6, 'Caro cuenta un secreto a 3 vecinos, y cada uno lo cuenta a otros 3. Cada día se **multiplica por 3**. Una potencia es una multiplicación repetida: la **base** se repite y el **exponente** dice cuántas veces.', { title: '$3^4 = 3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$', steps: ['$3,\\; 9,\\; 27,\\; 81$'] }),
            sc(5, 'Cuidado con el signo: sin paréntesis, el exponente solo toca al 3. Con base negativa, exponente par da positivo e impar da negativo.', { steps: ['$(-3)^2 = 9$', '$-3^2 = -(3^2) = -9$'] }),
            sc(5, 'Bajar un escalón de la escalera de potencias es **dividir entre 3**. Así se llega al exponente cero: $3^0 = 1$, no 0.', { steps: ['$81 \\to 27 \\to 9 \\to 3 \\to 1$', '$a^0 = 1 \\quad (a \\neq 0)$'] }),
            sc(5, 'Por debajo del cero se sigue dividiendo: el exponente negativo manda la potencia abajo.', { steps: ['$3^{-2} = \\dfrac{1}{9}$', '$10^{-2} = 0.01$ (un centímetro es la centésima de un metro)'] }),
          ] },
          ex: [
            play('arbol-potencia', 'Haz crecer el árbol: elige cuántas **ramas** salen de cada nudo y cuántos **niveles** tiene', { rounds: [{ target: 32 }, { target: 64 }, { target: 125 }] },
              'Cada nivel multiplica las puntas por el número de ramas: con $b$ ramas y $n$ niveles hay $b^n$ hojas. $32 = 2^5$, $125 = 5^3$ y $64$ sale de tres formas: $2^6 = 4^3 = 8^2$. La base es lo que se repite y el exponente cuántas veces.',
              { hint: 'Prueba con pocas ramas y ve subiendo niveles: mira cómo cambia el número de hojas en cada nivel. Si te pasas, cambia las ramas por nudo.' }),
            play('torre-producto', 'Dobla la hoja hasta tener exactamente 512 capas', { kind: 'ratio', start: 1, r: 2, target: 512, max: 12, unit: 'capas', period: 'doblez' },
              'Cada doblez duplica las capas: tras $n$ dobleces hay $2^n$. Como $512 = 2^9$, son 9 dobleces. Con 10 ya serían 1024: lo exponencial se dispara.', { hint: 'Cada doblez duplica las capas: 1, 2, 4, 8… ¿Cuántas veces hay que duplicar para llegar a 512? Cuenta los dobleces.' }),
            play('pares-negativos', 'Empareja los factores **negativos** de cada potencia y decide su signo', {
              rounds: [{ base: 2, n: 4, paren: true, outer: false }, { base: 2, n: 5, paren: true, outer: false }, { base: 2, n: 4, paren: false, outer: true }, { base: 2, n: 3, paren: true, outer: true }],
            }, 'Con paréntesis el signo se repite con la base: $(-2)^4$ tiene cuatro negativos (dos parejas, positivo) y $(-2)^5$ deja uno suelto (negativo). Sin paréntesis, $-2^4 = -(2^4)$: hay un solo negativo, el de afuera. En $-(-2)^3$ hay cuatro: los tres de adentro y el de afuera.',
              { hint: 'Mira si el signo menos está dentro del paréntesis: solo así se repite con cada factor. Empareja los negativos de dos en dos y fíjate si sobra alguno.' }),
            play('une-parejas', 'Une cada potencia con su valor', {
              left: ['4⁻²', '2⁻⁵', '(1/2)⁻³', '7⁰', '10⁻⁴'],
              right: ['1/16', '1/32', '8', '1', '0.0001', '−16', '0', '−8'],
              pairs: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
            }, 'Un exponente negativo manda la potencia al denominador: $4^{-2} = \\tfrac{1}{16}$, $2^{-5} = \\tfrac{1}{32}$ y $10^{-4} = 0.0001$. Si la base ya es una fracción, se voltea: $\\left(\\tfrac12\\right)^{-3} = 2^3 = 8$. Y toda base distinta de cero elevada a $0$ da $1$. Ninguna da un número negativo ni cero.',
              { hint: 'El exponente negativo no pone un signo menos: indica cuántas veces se divide entre la base. Empieza por las que conoces y deja las trampas para el final.' }),
            play('torre-pisos', 'Reparte los paquetes: cada número vive en el **piso** de su exponente', {
              rounds: [
                { title: 'Torre del 2', base: 2, lo: -3, hi: 4, items: [{ exp: 4 }, { exp: -2 }, { exp: 0 }] },
                { title: 'Torre del 5', base: 5, lo: -2, hi: 3, items: [{ exp: 2 }, { exp: -1 }, { exp: -2 }] },
                { title: 'Torre del 10', base: 10, lo: -3, hi: 3, items: [{ exp: 3 }, { exp: -1 }, { exp: -3 }] },
              ],
            }, 'El piso es el exponente. En la planta baja vive el $1$ porque $a^0 = 1$. Subir un piso multiplica por la base y bajar uno divide, así que en los sótanos viven fracciones: $2^{-2} = \\tfrac14$, $5^{-2} = \\tfrac{1}{25}$, $10^{-3} = 0.001$. Un exponente negativo nunca da un número negativo.',
              { hint: 'Empieza en la planta baja, donde vive el 1, y cuenta piso por piso: cada piso hacia arriba multiplica por la base y cada piso hacia abajo divide. Las ventanas solo se abren al entregar.' }),
          ],
        },
        {
          id: 'alg-21b', title: 'Leyes de los exponentes',
          // Video «leyes» (video/valle-zoom, Torres de Potencias en zoom); escenas de respaldo con sus mismos ejemplos.
          clip: { bunny: 'd6177a51-0618-4cd2-ad35-1a06d3167926', duration: 131, scenes: [
            sc(5, 'Beto junta una torre de tres doses con otra de cuatro: quedan siete doses. Con la misma base, al multiplicar **se suman** los exponentes.', { steps: ['$2^3 \\cdot 2^4 = 2^7 = 128$', '$a^m \\cdot a^n = a^{m+n}$'] }),
            sc(5, 'Al dividir se cancelan por parejas: **se restan** los exponentes. Si abajo hay más, la resta da negativa.', { steps: ['$\\dfrac{5^6}{5^2} = 5^4$', '$\\dfrac{5^2}{5^2} = 5^0 = 1$', '$5^{-3} = \\dfrac{1}{125}$'] }),
            sc(5, 'Potencia de una potencia: **se multiplican**. Con un producto el exponente va a cada factor, pero **no** se reparte en una suma.', { steps: ['$(2^3)^2 = 2^6$', '$(2 \\cdot 5)^3 = 8 \\cdot 125 = 1000$', '$(1 + 2)^2 = 9 \\neq 1^2 + 2^2$'] }),
            sc(5, 'La **notación científica**: el exponente cuenta los saltos del punto decimal.', { steps: ['$150\\,000\\,000 \\text{ km} = 1.5 \\times 10^8$', '$0.000002 \\text{ m} = 2 \\times 10^{-6}$'] }),
          ] },
          ex: [
            play('cuenta-factores', 'Las leyes salen de **contar**: mira las x y escribe el exponente del resultado', {
              rounds: [{ kind: 'prod', m: 5, n: 2 }, { kind: 'quot', m: 7, n: 3 }, { kind: 'pow', m: 2, n: 4 }, { kind: 'quot', m: 2, n: 5 }],
            }, 'Al multiplicar se juntan los factores: $x^5 \\cdot x^2 = x^7$ (se suman). Al dividir, cada $x$ de abajo cancela una de arriba: $x^7 \\div x^3 = x^4$ (se restan); si sobran abajo, el exponente queda negativo: $x^2 \\div x^5 = x^{-3}$. Y una potencia de potencia repite el grupo: $(x^2)^4 = x^8$ (se multiplican).',
              { hint: 'No uses ninguna fórmula: cuenta las x del dibujo. Fíjate si las filas se juntan, si se tachan por parejas o si un mismo grupo aparece varias veces.' }),
            play('une-parejas', 'Une cada expresión con su forma simplificada', {
              left: ['x⁴ · x⁶', '(x³)⁴', 'x⁷ / x²', '(3x)²', 'x⁻³'],
              right: ['x¹⁰', 'x¹²', 'x⁵', '9x²', '1/x³', 'x²⁴', '3x²'],
              pairs: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
            }, 'Multiplicar suma exponentes ($x^{10}$), potencia de potencia los multiplica ($x^{12}$), dividir los resta ($x^5$), el exponente de un producto va a cada factor ($9x^2$) y el negativo cambia de piso ($\\tfrac{1}{x^3}$). $x^{24}$ y $3x^2$ son las trampas.', { hint: 'Misma base al multiplicar: se suman exponentes; potencia de potencia: se multiplican; al dividir: se restan. En $(3x)^2$ el exponente va al 3 y a la $x$, y un exponente negativo cambia de piso.' }),
            play('cambia-de-piso', 'Deja la fracción **sin exponentes negativos**: toca una potencia para cambiarla de piso', {
              rounds: [
                { top: [{ b: 'a', e: -3 }, { b: 'b', e: 2 }], bottom: [{ b: 'c', e: -1 }] },
                { top: [{ b: 'x', e: -2 }, { b: 'y', e: 1 }], bottom: [{ b: 'z', e: -4 }, { b: 'w', e: 3 }] },
                { top: [{ b: '2', e: -1 }, { b: 'm', e: -5 }], bottom: [{ b: 'n', e: -2 }] },
              ],
            }, 'Un exponente negativo es un cambio de piso: $a^{-n} = \\dfrac{1}{a^n}$ y $\\dfrac{1}{a^{-n}} = a^n$. Por eso $\\dfrac{a^{-3}b^2}{c^{-1}} = \\dfrac{b^2c}{a^3}$. Las potencias que ya tenían exponente positivo se quedan donde están: si las mueves, se vuelven negativas.',
              { hint: 'Solo hay que mover las potencias con exponente negativo (las de color coral). Al cruzar la raya su exponente cambia de signo; las demás déjalas quietas.' }),
            play('ordena-terminos', 'Ordena los pasos para simplificar $(3x^{-2}y^3)^{-2}$', { tex: '(3x^{-2}y^3)^{-2}', chips: ['3⁻²x⁴y⁻⁶', 'x⁴ / (3²y⁶)', 'x⁴ / (9y⁶)', '3⁻²x⁻⁴y⁻⁶', '9x⁴ / y⁶'], order: [0, 1, 2], sep: '=' },
              'Primero el paréntesis: cada exponente se multiplica por $-2$ ($3^{-2}x^{4}y^{-6}$). Luego los negativos cambian de piso: $\\dfrac{x^4}{3^2y^6}$, y $3^2 = 9$. Las fichas $3^{-2}x^{-4}y^{-6}$ (signo mal) y $\\dfrac{9x^4}{y^6}$ (pisos al revés) sobran.', { hint: 'Primero reparte el exponente de afuera: multiplica cada exponente por $-2$, sin olvidar el del 3. Después manda los exponentes negativos al otro piso y calcula la potencia del 3.' }),
            play('salta-la-coma', 'Corre el **punto decimal** y mira cómo la potencia de 10 lo compensa', {
              rounds: [{ digits: '384000', point: 6, goal: 'sci' }, { digits: '000072', point: 1, goal: 'sci' }, { digits: '6100', point: 1, exp: 3, goal: 'std' }, { digits: '0025', point: 3, exp: -2, goal: 'std' }],
            }, 'En notación científica el número de adelante queda entre $1$ y $10$: $384\\,000 = 3.84 \\times 10^5$ (el punto saltó 5 lugares a la izquierda) y $0.00072 = 7.2 \\times 10^{-4}$ (4 a la derecha). Al revés: $6.1 \\times 10^3 = 6\\,100$ y $2.5 \\times 10^{-2} = 0.025$. Cada salto del punto cambia el exponente en uno y el valor no cambia.',
              { hint: 'Cada vez que corres el punto un lugar, el exponente de 10 cambia en uno para que el número siga valiendo lo mismo. Mira el exponente mientras mueves el punto.' }),
            play('escala-leyes', 'Lleva al escalador a la bandera usando **todas** las tarjetas: el orden importa', {
              rounds: [
                { title: 'Dos tarjetas', items: [
                  { start: 2, cards: [{ op: 'mul', k: 1 }, { op: 'pow', k: 3 }], target: 7 },
                  { start: 3, cards: [{ op: 'pow', k: 2 }, { op: 'div', k: 1 }], target: 4 },
                ] },
                { title: 'Tres tarjetas', items: [
                  { start: 2, cards: [{ op: 'pow', k: 2 }, { op: 'div', k: 4 }, { op: 'mul', k: 3 }], target: 6 },
                  { start: 1, cards: [{ op: 'div', k: 5 }, { op: 'mul', k: 2 }, { op: 'pow', k: 3 }], target: 4 },
                ] },
                { title: 'Con exponentes negativos', items: [
                  { start: -1, cards: [{ op: 'pow', k: 2 }, { op: 'mul', k: 4 }, { op: 'div', k: 2 }], target: 4 },
                  { start: 3, cards: [{ op: 'pow', k: 3 }, { op: 'div', k: 5 }, { op: 'mul', k: 1 }], target: -3 },
                ] },
              ],
            }, 'El exponente es el piso. Multiplicar por $x^k$ suma $k$ pisos ($x^m \\cdot x^k = x^{m+k}$), dividir los resta ($x^m \\div x^k = x^{m-k}$) y elevar a la $k$ multiplica el piso en que estés ($(x^m)^k = x^{mk}$). Por eso el orden importa: $(x^3 \\cdot x)^2 = x^8$ pero $(x^3)^2 \\cdot x = x^7$.',
              { hint: 'Antes de tocar, piensa qué tarjeta conviene usar cuando el piso es grande y cuál cuando es pequeño: elevar multiplica lo que ya llevas. Si no llegas, usa «Deshacer» y cambia el orden.' }),
          ],
        },
        {
          id: 'alg-22a', title: 'Raíces y exponentes racionales',
          // Video «raices» (video/valle-zoom, Torres de Potencias en zoom); escenas de respaldo con sus mismos ejemplos.
          clip: { bunny: '11dc3023-ff97-453a-bb4b-3ce39a20d647', duration: 131, scenes: [
            sc(5, 'El terreno cuadrado de Ana mide 25 m². ¿Qué número por sí mismo da 25? La raíz cuadrada **deshace** el cuadrado y da la positiva.', { steps: ['$\\sqrt{25} = 5$', '$(-5)^2 = 25$, pero $\\sqrt{25} = 5$'] }),
            sc(5, 'Una caja cúbica de 216 cm³: la raíz cúbica. Con índice impar acepta negativos; con índice par, no.', { steps: ['$\\sqrt[3]{216} = 6$', '$\\sqrt[3]{-1000} = -10$', '$\\sqrt{-16}$ no es un número real'] }),
            sc(5, 'Un exponente fracción es una raíz: el denominador es el índice y el numerador la potencia. Conviene sacar la raíz primero.', { title: '$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m$', steps: ['$16^{1/2} = 4$', '$16^{3/4} = \\left(\\sqrt[4]{16}\\right)^3 = 2^3 = 8$'] }),
            sc(5, 'Dos trampas: la raíz de un cuadrado es el **valor absoluto**, y la raíz **no** se reparte en una suma.', { steps: ['$\\sqrt{x^2} = |x|$: si $x = -5$ da $5$', '$\\sqrt{81 + 144} = 15 \\neq 9 + 12$'] }),
          ] },
          ex: [
            play('lado-del-cuadrado', 'Estira el cuadrado hasta que su área sea la pedida: su lado es la raíz cuadrada', { rounds: [{ area: 36 }, { area: 12.25 }, { area: 3 }], max: 10, step: 0.05, tol: 0.05 },
              'La raíz cuadrada es el lado del cuadrado con esa área: $\\sqrt{36} = 6$, $\\sqrt{12.25} = 3.5$ y $\\sqrt{3} \\approx 1.73$, un número que no termina ni se repite pero es un lado perfectamente real.', { hint: 'El área de un cuadrado es lado por lado. Busca un número que multiplicado por sí mismo dé el área pedida; si no es exacto, ajusta fino con − y +.' }),
            play('reparte-factores', 'El exponente fracción da dos órdenes: **repartir** en grupos iguales y **tomar** algunos', { rounds: [{ n: 64, num: 2, den: 3 }, { n: 81, num: 3, den: 4 }, { n: 1000, num: 2, den: 3 }] },
              'En $a^{m/n}$ el denominador reparte los factores en $n$ grupos iguales (la raíz $n$-ésima) y el numerador dice cuántos grupos se toman (la potencia). $64 = 2^6$: tres grupos de $2 \\cdot 2$, se toman dos, $4^2 = 16$. $81 = 3^4$: cuatro grupos de $3$, se toman tres, $3^3 = 27$. $1000 = 2^3 \\cdot 5^3$: tres grupos de $2 \\cdot 5$, se toman dos, $10^2 = 100$.',
              { hint: 'Mira la fracción del exponente: el número de abajo dice en cuántos grupos iguales repartir y el de arriba cuántos de esos grupos tomar. Si no se reparten parejo, prueba con otro número de grupos.' }),
            play('une-parejas', 'Une cada potencia de exponente fraccionario con su valor', {
              left: ['27^(1/3)', '32^(3/5)', '49^(−1/2)', '(−8)^(1/3)', '9^(3/2)'],
              right: ['3', '8', '1/7', '−2', '27', '1/49', '6'],
              pairs: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
            }, 'El denominador es el índice y el numerador la potencia: $\\sqrt[3]{27} = 3$, $(\\sqrt[5]{32})^3 = 2^3 = 8$, $49^{-1/2} = \\tfrac{1}{\\sqrt{49}} = \\tfrac17$, $\\sqrt[3]{-8} = -2$ y $(\\sqrt9)^3 = 27$.', { hint: 'En $a^{m/n}$ el denominador $n$ es el índice de la raíz y el numerador $m$ la potencia: saca primero la raíz y después eleva. Un exponente negativo pone el resultado en el denominador.' }),
            num('Calcula $\\sqrt{64 + 36}$', 10, 'Primero se suma lo de adentro: $\\sqrt{100} = 10$. Si repartieras la raíz saldría $8 + 6 = 14$, que no es lo mismo: la raíz no se reparte en una suma.',
              { hint: 'La raíz cubre toda la suma: resuelve primero lo que está adentro y saca la raíz al final. No saques la raíz de cada sumando por separado.' }),
            play('siembra-raices', 'Elige en la recta los números que cumplen y **siembra** para comprobarlo', {
              rounds: [
                { title: 'Deshacer el cuadrado', items: [{ kind: 'eq', n: 2, a: 36 }, { kind: 'root', n: 2, a: 36 }, { kind: 'eq', n: 2, a: -9 }] },
                { title: 'Deshacer el cubo', items: [{ kind: 'eq', n: 3, a: -64 }, { kind: 'root', n: 3, a: 125 }, { kind: 'root', n: 3, a: -1 }] },
                { title: 'Mezcla', items: [{ kind: 'eq', n: 4, a: 81 }, { kind: 'root', n: 4, a: 81 }, { kind: 'root', n: 2, a: -25 }] },
              ],
            }, 'Si $x^2 = 36$, hay dos números: $6$ y $-6$. Pero $\\sqrt{36}$ es un solo número, el positivo: $6$. Por eso $\\sqrt{x^2} = |x|$. Con índice par no hay raíz real de un negativo, porque ningún número elevado a una potencia par da negativo. Con índice impar siempre hay exactamente una: $\\sqrt[3]{-64} = -4$.',
              { hint: 'Imagina cada semilla creciendo hasta su potencia: los negativos elevados a un exponente par suben, y a uno impar bajan. Fíjate si la pregunta es una ecuación (pueden ser varios) o una raíz (es uno solo).' }),
          ],
        },
        {
          id: 'alg-22b', title: 'Simplificar y racionalizar',
          // Video «radicales» (video/valle-zoom, Torres de Potencias en zoom); escenas de respaldo con sus mismos ejemplos.
          clip: { bunny: '9774d070-4f10-49dc-8074-b9ff5b369601', duration: 130, scenes: [
            sc(5, 'La diagonal de la baldosa de Beto mide $\\sqrt{72}$. Se busca un cuadrado escondido: $72 = 36 \\cdot 2$.', { steps: ['$\\sqrt{72} = \\sqrt{36}\\,\\sqrt{2} = 6\\sqrt{2} \\approx 8.49$'] }),
            sc(5, 'Los radicales **semejantes** se suman como manzanas; los distintos, no. A veces hay que simplificar primero.', { steps: ['$2\\sqrt3 + 5\\sqrt3 = 7\\sqrt3$', '$\\sqrt2 + \\sqrt3 \\neq \\sqrt5$', '$\\sqrt8 + \\sqrt{18} = 5\\sqrt2$'] }),
            sc(5, '**Racionalizar**: multiplicar por un uno disfrazado para quitar la raíz de abajo.', { steps: ['$\\dfrac{1}{\\sqrt2} \\cdot \\dfrac{\\sqrt2}{\\sqrt2} = \\dfrac{\\sqrt2}{2} \\approx 0.707$'] }),
            sc(6, 'Con un binomio abajo se usa el **conjugado**: suma por diferencia da cuadrado menos cuadrado.', { steps: ['$\\dfrac{9}{4 + \\sqrt5} \\cdot \\dfrac{4 - \\sqrt5}{4 - \\sqrt5}$', '$= \\dfrac{9(4 - \\sqrt5)}{16 - 5} = \\dfrac{9(4 - \\sqrt5)}{11}$'] }),
          ] },
          ex: [
            play('saca-del-radical', 'Saca del radical las parejas (o tríos) de primos iguales', { rounds: [{ index: 2, n: 98 }, { index: 2, n: 75 }, { index: 3, n: 250 }] },
              'Cada pareja de primos iguales sale de la raíz cuadrada como un solo factor: $\\sqrt{98} = \\sqrt{2 \\cdot 7 \\cdot 7} = 7\\sqrt2$ y $\\sqrt{75} = \\sqrt{3 \\cdot 5 \\cdot 5} = 5\\sqrt3$. En la raíz cúbica salen los tríos: $\\sqrt[3]{250} = \\sqrt[3]{2 \\cdot 5^3} = 5\\sqrt[3]{2}$.', { hint: 'Las fichas ya son los factores primos. En raíz cuadrada sale un factor por cada pareja igual; en raíz cúbica, uno por cada trío.' }),
            play('parte-baldosa', 'Parte la baldosa para sacar de la raíz el **cuadrado escondido**', { rounds: [{ n: 48 }, { n: 20 }, { n: 63 }, { n: 200 }] },
              'Una baldosa de área $48$ se parte en $4 \\times 4$ baldosas de área $3$: su lado es cuatro veces el de una pequeña, $\\sqrt{48} = 4\\sqrt3$. Igual $\\sqrt{20} = 2\\sqrt5$, $\\sqrt{63} = 3\\sqrt7$ y $\\sqrt{200} = 10\\sqrt2$. Con $2 \\times 2$ la de $48$ daría $2\\sqrt{12}$: sirve, pero todavía esconde un cuadrado.',
              { hint: 'Busca la cuadrícula con más baldosas por lado en la que el área de cada baldosa pequeña siga siendo un número entero. Sube de a una y mira el área de la pequeña.' }),
            num('Si $\\sqrt{20} + \\sqrt{80} = k\\sqrt{5}$, ¿cuánto vale $k$?', 6, 'Primero se simplifica cada raíz: $\\sqrt{20} = 2\\sqrt5$ y $\\sqrt{80} = 4\\sqrt5$. Ya son semejantes y se suman contando: $2\\sqrt5 + 4\\sqrt5 = 6\\sqrt5$.',
              { hint: 'Saca de cada raíz su cuadrado escondido para que las dos queden con la misma raíz. Después suma los números que quedaron adelante.' }),
            play('tabla-conjugado', 'Elige por cuál multiplicar el denominador para que **la raíz desaparezca**', {
              rounds: [
                { den: [{ c: 1, r: 7 }], options: [[{ c: 1, r: 7 }], [{ c: 7, r: 1 }], [{ c: 1, r: 1 }, { c: 1, r: 7 }], [{ c: 1, r: 7 }, { c: -1, r: 1 }]] },
                { den: [{ c: 2, r: 1 }, { c: 1, r: 3 }], options: [[{ c: 1, r: 3 }], [{ c: 2, r: 1 }, { c: 1, r: 3 }], [{ c: 2, r: 1 }, { c: -1, r: 3 }], [{ c: 3, r: 1 }, { c: -1, r: 2 }]] },
                { den: [{ c: 1, r: 6 }, { c: -1, r: 2 }], options: [[{ c: 1, r: 6 }, { c: -1, r: 2 }], [{ c: 1, r: 2 }], [{ c: 1, r: 12 }], [{ c: 1, r: 6 }, { c: 1, r: 2 }]] },
                { den: [{ c: 5, r: 1 }, { c: 2, r: 3 }], options: [[{ c: 2, r: 3 }], [{ c: 5, r: 1 }, { c: -2, r: 3 }], [{ c: 5, r: 1 }, { c: 2, r: 3 }], [{ c: 5, r: 1 }, { c: -1, r: 3 }]] },
              ],
            }, 'Una raíz sola se quita multiplicando por ella misma: $\\sqrt7 \\cdot \\sqrt7 = 7$. Con un binomio no basta: hay que usar el **conjugado**, el mismo binomio con el signo del medio cambiado. En la tabla, las dos casillas del medio salen opuestas y se cancelan: $(2 + \\sqrt3)(2 - \\sqrt3) = 4 - 3 = 1$, $(\\sqrt6 - \\sqrt2)(\\sqrt6 + \\sqrt2) = 6 - 2 = 4$ y $(5 + 2\\sqrt3)(5 - 2\\sqrt3) = 25 - 12 = 13$.',
              { hint: 'Prueba cada opción y mira la tabla: buscas que las casillas con raíz se cancelen entre sí o que no aparezca ninguna. Con dos términos, fíjate en los signos de las casillas del medio.' }),
            play('une-parejas', 'Une cada fracción con su forma racionalizada', {
              left: ['1/√3', '4/√2', '5/(1 + √2)', '2/(3 − √5)'],
              right: ['√3 / 3', '2√2', '5(√2 − 1)', '(3 + √5) / 2', '5(√2 + 1)', '(3 − √5) / 2'],
              pairs: [[0, 0], [1, 1], [2, 2], [3, 3]],
            }, 'Con un radical solo se multiplica por él: $\\tfrac{1}{\\sqrt3} = \\tfrac{\\sqrt3}{3}$ y $\\tfrac{4}{\\sqrt2} = \\tfrac{4\\sqrt2}{2} = 2\\sqrt2$. Con un binomio, por el conjugado: $\\tfrac{5(\\sqrt2 - 1)}{2 - 1} = 5(\\sqrt2 - 1)$ y $\\tfrac{2(3 + \\sqrt5)}{9 - 5} = \\tfrac{3 + \\sqrt5}{2}$. Las dos fichas sobrantes tienen el conjugado al revés.', { hint: 'Si abajo hay una raíz sola, multiplica por ella. Si hay una suma o resta con raíz, multiplica por el conjugado (signo cambiado) y usa $(a + b)(a - b) = a^2 - b^2$.' }),
            play('ordena-terminos', 'Ordena los pasos para racionalizar $\\dfrac{6}{3 + \\sqrt7}$', { tex: '\\dfrac{6}{3 + \\sqrt7}', chips: ['6(3−√7)/(3²−(√7)²)', '6(3−√7)/2', '3(3−√7)', '6(3+√7)/(3²+(√7)²)', '6(3+√7)/2'], order: [0, 1, 2], sep: '=' },
              'Se multiplica arriba y abajo por el conjugado $3 - \\sqrt7$; abajo, suma por diferencia: $3^2 - (\\sqrt7)^2 = 9 - 7 = 2$, y $\\tfrac{6}{2} = 3$. Las fichas con $3 + \\sqrt7$ arriba o con $+$ abajo son las trampas.', { hint: 'El conjugado de $3 + \\sqrt7$ tiene el signo del medio cambiado. Abajo queda $3^2 - (\\sqrt7)^2$; después simplifica el 6 de arriba con lo que dé abajo.' }),
            play('muro-radicales', 'Arma filas de ladrillos que midan lo pedido: solo se juntan los del **mismo tipo**', {
              rounds: [
                { title: 'Ladrillos simples', items: [{ target: { c: 3, r: 2 }, bricks: [2, 3, 2, 5, 2] }, { target: { c: 2, r: 5 }, bricks: [3, 5, 2, 5] }] },
                { title: 'Con costuras', items: [{ target: { c: 4, r: 3 }, bricks: [27, 2, 12, 3, 8] }, { target: { c: 5, r: 5 }, bricks: [20, 12, 45, 18, 5] }] },
                { title: 'Filas largas', items: [{ target: { c: 7, r: 2 }, bricks: [32, 12, 18, 2, 27] }, { target: { c: 7, r: 3 }, bricks: [48, 20, 27, 3, 12] }] },
              ],
            }, 'Cada radical se simplifica primero: $\\sqrt{27} = 3\\sqrt3$, $\\sqrt{12} = 2\\sqrt3$, $\\sqrt{20} = 2\\sqrt5$, $\\sqrt{45} = 3\\sqrt5$. Los que quedan con la misma raíz son **semejantes** y se suman contando: $\\sqrt{27} + \\sqrt3 = 4\\sqrt3$ y $\\sqrt{20} + \\sqrt{45} = 5\\sqrt5$. Los de raíz distinta no se juntan: $\\sqrt2 + \\sqrt5$ se queda así, no hay nada que sumar.',
              { hint: 'Mira las costuras: un ladrillo con costuras son varios ladrillos pequeños pegados. Elige solo ladrillos que, al partirlos, queden del mismo tipo que la meta, y cuenta cuántos pequeños llevas.' }),
          ],
        },
      ],
    },
    {
      world: 'progresiones', title: 'Progresiones y sumatoria',
      lessons: [
        {
          id: 'alg-14', title: 'Sucesiones y progresiones aritméticas',
          // Parte 1 de progresiones (spec 2026-11-11-progresiones-desde-cero): video P1 (video/clase_alg_u3_p1_aritmeticas).
          // Escenas de respaldo hasta tener su ID de Bunny. Reemplaza a la Clase 5 (video/clase_progresiones).
          clip: { bunny: '0d886620-5ca3-4ac0-bd9c-87a40abe9104', duration: 130, scenes: [
            sc(6, 'Una **sucesión** es una lista ordenada de números. Cada uno tiene su puesto $n = 1, 2, 3, \\dots$ (un natural) y se escribe $a_n$.', { title: '$a_1, a_2, a_3, \\dots, a_n, \\dots$', steps: ['Cuadrados: $1, 4, 9, 16, \\dots$, $a_n = n^2$'] }),
            sc(6, 'En una progresión **aritmética** se suma siempre la misma **diferencia** $d$ (positiva, negativa o cero).', { steps: ['$20, 25, 30, 35, \\dots$: $d = 5$', '$30, 28, 26, \\dots$: $d = -2$'] }),
            sc(6, 'Del primer término al término $n$ hay $n - 1$ saltos de tamaño $d$.', { title: '$a_n = a_1 + (n - 1)\\,d$', steps: ['$7, 11, 15, \\dots$: $a_{20} = 7 + 19 \\cdot 4 = 83$'] }),
            sc(6, 'Con dos términos se halla todo: $a_8 - a_3 = 5d$. Los **medios aritméticos** son los términos que van entre dos dados.', { steps: ['$a_3 = 10,\\ a_8 = 25 \\Rightarrow d = 3,\\ a_1 = 4$', 'Entre 2 y 18, tres medios: $6, 10, 14$'] }),
          ] },
          ex: [
            play('pisa-huellas', 'Elige el primer paso y el salto para que las huellas pisen las banderas', {
              rounds: [
                { known: [[3, 13], [7, 25]], a1: 7, d: 3 },
                { known: [[2, 18], [6, 6]], a1: 21, d: -3 },
                { known: [[4, 5], [9, 15]], a1: -1, d: 2 },
              ],
            }, 'Entre dos pasos conocidos hay tantos saltos como la resta de sus números: del paso 3 al 7 hay 4 saltos y $25 - 13 = 12$, así que $d = 3$; para llegar al paso 3 se dieron 2 saltos desde el primero: $a_1 = 13 - 2 \\cdot 3 = 7$. En la ronda 2 la distancia baja: $6 - 18 = -12$ en 4 saltos, $d = -3$ y $a_1 = 21$. En la 3, $10$ en 5 saltos: $d = 2$ y $a_1 = 5 - 3 \\cdot 2 = -1$.',
              { hint: 'Cuenta cuántos saltos hay entre los dos pasos conocidos y reparte entre ellos la distancia de una bandera a la otra. Luego retrocede desde una bandera hasta el paso 1.' }),
            play('escalera-aritmetica', 'Ajusta la escalera para que el décimo peldaño mida 42', { a1: 6, n: 10, target: 42, step: 1, max: 10 },
              'El peldaño $n$ mide $a_n = a_1 + (n - 1)d$. Con $a_1 = 6$ y $n = 10$: $6 + 9d = 42$, así que $9d = 36$ y $d = 4$.',
              { hint: 'Del primer peldaño al décimo hay 9 subidas iguales. ¿Cuánto hay que subir en total y cuánto toca a cada subida?' }),
            play('rellena-medios', 'Rellena los tres medios aritméticos entre 10 y 26', { first: 10, last: 26, k: 3, kind: 'aritmetica', chips: [13, 14, 18, 20, 22, 24] },
              'Con 3 medios hay 5 términos y 4 saltos: $26 = 10 + 4d$, así que $d = 4$ y los medios son $14, 18, 22$.',
              { hint: 'Si metes 3 números entre los extremos, ¿cuántos saltos iguales quedan? Reparte la distancia de 10 a 26 entre esos saltos.' }),
            play('cuenta-saltos', 'Del primer término al término $n$ hay **saltos**, no términos: da los justos', {
              rounds: [{ kind: 'arit', mode: 'value', a1: 4, step: 5, n: 12 }, { kind: 'arit', mode: 'value', a1: 20, step: -3, n: 9 }, { kind: 'arit', mode: 'value', a1: -5, step: 4, n: 10 }],
            }, 'Del término 1 al término $n$ hay $n - 1$ saltos, no $n$: el primero ya está puesto. Por eso $a_n = a_1 + (n - 1)d$. En $4, 9, 14, \\dots$ el término 12 es $4 + 11 \\cdot 5 = 59$; en $20, 17, 14, \\dots$ el noveno es $20 + 8 \\cdot (-3) = -4$.',
              { hint: 'Mira los postes: el primer término no necesita ningún salto. Cuenta cuántos saltos hay entre el primer poste y el que te piden.' }),
            play('traza-progresion', 'Traza el camino: pasa el dedo por los términos de la progresión, **en orden**, sin tocar los demás puntos', {
              rounds: [
                { title: 'Sumando', items: [{ a1: 4, d: 3, len: 5, traps: [8, 12, 14] }, { a1: 2, d: 5, len: 5, traps: [10, 15, 20] }] },
                { title: 'Restando', items: [{ a1: 30, d: -4, len: 5, traps: [24, 20, 28] }, { a1: 9, d: -3, len: 6, traps: [5, 1, 7] }] },
                { title: 'Saltos grandes', items: [{ a1: 5, d: 11, len: 5, traps: [15, 25, 37] }, { a1: -7, d: 6, len: 6, traps: [0, 6, 12] }] },
              ],
            }, 'Los dos primeros términos dan la diferencia: $d = a_2 - a_1$. De ahí en adelante cada término es el anterior más $d$ (si $d$ es negativa, la progresión baja). Los otros puntos no están a un salto exacto del término anterior.',
              { hint: 'Resta el primer término del segundo para saber el salto, y antes de mover el dedo calcula el número que sigue.' }),
          ],
        },
        {
          id: 'alg-14b', title: 'La suma de una progresión aritmética',
          // Parte 2 (spec 2026-11-11-progresiones-desde-cero): video P2 (video/clase_alg_u3_p2_suma_aritmetica). Escenas de respaldo.
          clip: { bunny: '251a81df-bada-43e9-8404-b88bf4a0346c', duration: 130, scenes: [
            sc(6, 'Gauss sumó del 1 al 100 escribiendo la suma al derecho y al revés: cada columna suma lo mismo.', { title: '$1 + 2 + \\dots + 100 = \\dfrac{100 \\cdot 101}{2} = 5050$' }),
            sc(6, 'Dos escaleras iguales forman un rectángulo de $n$ por $a_1 + a_n$: cada escalera es la mitad.', { title: '$S_n = \\dfrac{n\\,(a_1 + a_n)}{2}$', steps: ['$3 + 5 + 7 + 9 + 11 = \\dfrac{5 \\cdot 14}{2} = 35$'] }),
            sc(6, 'Los impares forman cuadrados.', { title: '$1 + 3 + 5 + \\dots + (2n - 1) = n^2$' }),
          ] },
          ex: [
            play('dos-escaleras', 'Sube o baja la tapa hasta que las dos escaleras encajen', {
              max: 20,
              rounds: [{ a1: 2, d: 3, n: 5 }, { a1: 2, d: 2, n: 6 }, { a1: 4, d: 1, n: 7 }],
            }, 'Las escaleras encajan cuando la tapa está a $a_1 + a_n$: $2 + 14 = 16$, $2 + 12 = 14$ y $4 + 10 = 14$. El rectángulo mide $n(a_1 + a_n)$ y cada escalera es la mitad: $\\dfrac{5 \\cdot 16}{2} = 40$, $\\dfrac{6 \\cdot 14}{2} = 42$ y $\\dfrac{7 \\cdot 14}{2} = 49$.',
              { hint: 'Mira la primera columna: abajo está el escalón más bajo y arriba cuelga el más alto. ¿Qué altura debe tener la tapa para que justo se toquen?' }),
            play('parejas-gauss', 'Une las parejas de Gauss y descubre cuánto suma la progresión', { terms: [3, 7, 11, 15, 19, 23, 27, 31, 35, 39, 43] },
              'Extremos emparejados: $3 + 43 = 7 + 39 = \\dots = 46$. Son 5 parejas de 46 más el 23 del centro: $5 \\cdot 46 + 23 = 253$, igual que $S_{11} = \\dfrac{11 (3 + 43)}{2} = 253$.',
              { hint: 'Empieza por los extremos: el primero con el último. ¿Cuánto suman? Busca las otras parejas que sumen lo mismo; con un número impar de fichas, una queda sola.' }),
            play('suma-filas', 'Añade filas al teatro hasta tener exactamente 170 sillas', { first: 8, d: 2, target: 170, max: 14, item: 'sillas' },
              'Las sillas por fila son $8, 10, 12, \\dots$ y con $n$ filas el total es $S_n = \\dfrac{n(2 \\cdot 8 + (n - 1) 2)}{2} = n(n + 7)$. Con $n = 10$: $10 \\cdot 17 = 170$.',
              { hint: 'Suma con la fórmula de Gauss: número de filas por (primera fila + última fila) entre 2. Prueba con distintas cantidades de filas.' }),
            play('cuenta-saltos', 'Para sumar hay que saber **cuántos términos** hay: cuenta los saltos y luego los postes', {
              rounds: [{ kind: 'arit', mode: 'count', a1: 5, step: 4, last: 41 }, { kind: 'arit', mode: 'count', a1: 3, step: 6, last: 63 }, { kind: 'arit', mode: 'count', a1: 50, step: -5, last: 5 }],
            }, 'Entre el primero y el último hay $\\dfrac{a_n - a_1}{d}$ saltos, y los términos son uno más. De $5$ a $41$ de $4$ en $4$: $36 \\div 4 = 9$ saltos y $10$ términos; su suma es $\\dfrac{10 \\cdot (5 + 41)}{2} = 230$.',
              { hint: 'Primero llega con los saltos hasta el último número. Después piensa en una cerca: entre dos postes hay un salto, así que los postes son uno más que los saltos.' }),
            play('encesta-suma', 'Lanza el balón a la canasta que tiene la **suma**: desliza el dedo hacia ella y suelta', {
              rounds: [
                { title: 'Sumas de corrido', items: [
                  { ask: '2 + 4 + 6 + 8 + 10', sum: [2, 2, 5], options: ['30', '40', '28'], answer: 0 },
                  { ask: '5 + 10 + 15 + 20', sum: [5, 5, 4], options: ['50', '45', '55'], answer: 0 },
                  { ask: '1 + 4 + 7 + 10 + 13', sum: [1, 3, 5], options: ['35', '34', '38'], answer: 0 },
                ] },
                { title: 'Con la fórmula', items: [
                  { ask: 'Del 1 al 20, de uno en uno', sum: [1, 1, 20], options: ['210', '200', '400'], answer: 0 },
                  { ask: 'Los pares del 2 al 40', sum: [2, 2, 20], options: ['420', '400', '840'], answer: 0 },
                  { ask: '4 + 8 + 12 + … + 40', sum: [4, 4, 10], options: ['220', '200', '440'], answer: 0 },
                ] },
                { title: 'Términos y suma', items: [
                  { ask: '10 términos, de 3 a 30', sum: [3, 3, 10], options: ['165', '330', '150'], answer: 0 },
                  { ask: '8 términos, de 5 a 40', sum: [5, 5, 8], options: ['180', '360', '160'], answer: 0 },
                  { ask: '6 términos, de 10 a 60', sum: [10, 10, 6], options: ['210', '420', '200'], answer: 0 },
                ] },
              ],
            }, 'La suma de una progresión aritmética es $S_n = \\dfrac{n(a_1 + a_n)}{2}$: el primero más el último, por la cantidad de términos, y la mitad. Olvidar la mitad da el doble, y contar mal los términos cambia todo.',
              { hint: 'Suma el primero con el último, multiplica por cuántos términos hay y saca la mitad. Tienes tiempo para calcular antes de lanzar: apunta con calma.' }),
          ],
        },
        {
          id: 'alg-14c', title: 'Progresiones geométricas',
          // Parte 3 (spec 2026-11-11-progresiones-desde-cero): video P3 (video/clase_alg_u3_p3_geometricas), en Bunny (3:37).
          clip: { bunny: 'c4f32f4e-e22f-44da-a13c-d0332c3906c7', duration: 130, scenes: [
            sc(6, 'En una progresión **geométrica** se multiplica siempre por la misma **razón** $r$: el cociente de dos términos seguidos.', { steps: ['$1, 3, 9, 27, \\dots$: $r = 3$', '$800, 400, 200, \\dots$: $r = \\tfrac12$', '$1, -2, 4, -8, \\dots$: $r = -2$'] }),
            sc(6, 'Del primer término al término $n$ hay $n - 1$ multiplicaciones por $r$: una potencia.', { title: '$a_n = a_1\\,r^{\\,n-1}$', steps: ['$3, 6, 12, \\dots$: $a_7 = 3 \\cdot 2^6 = 192$'] }),
            sc(6, 'Sumar crece en línea recta; multiplicar crece cada vez más rápido. Los **medios geométricos** van entre dos términos dados.', { steps: ['Entre 2 y 162, tres medios: $r^4 = 81$, $r = \\pm 3$: $6, 18, 54$ o $-6, 18, -54$'] }),
          ] },
          ex: [
            play('rebota-pelota', 'Ajusta la altura de los tres primeros rebotes', {
              max: 130,
              rounds: [{ h0: 81, r: 2 / 3, rTex: '2/3' }, { h0: 64, r: 3 / 4, rTex: '3/4' }, { h0: 125, r: 2 / 5, rTex: '2/5' }],
            }, 'Cada rebote es el anterior por $r$: $81 \\cdot \\tfrac23 = 54$, $54 \\cdot \\tfrac23 = 36$, $36 \\cdot \\tfrac23 = 24$; $64 \\to 48 \\to 36 \\to 27$ con $r = \\tfrac34$; y $125 \\to 50 \\to 20 \\to 8$ con $r = \\tfrac25$. La pelota pierde cada vez menos altura: no se resta lo mismo, se multiplica por lo mismo.',
              { hint: 'Toma la altura anterior, pártela en tantas partes iguales como diga el denominador y quédate con las que diga el numerador. Repite con el rebote que acabas de calcular.' }),
            play('torre-producto', 'Duplica las bacterias hora a hora hasta llegar exactamente a 6 400', { kind: 'ratio', start: 50, r: 2, target: 6400, max: 10, unit: 'bacterias', period: 'hora' },
              'Es una progresión geométrica con $a_1 = 50$ y $r = 2$: tras $n$ horas hay $50 \\cdot 2^n$. Como $6\\,400 / 50 = 128 = 2^7$, son 7 horas.',
              { hint: 'Divide la meta entre las bacterias del comienzo: ese número debe ser una potencia de 2. ¿Cuántas veces se duplicó?' }),
            play('rellena-medios', 'Rellena los tres medios geométricos **positivos** entre 2 y 512', { first: 2, last: 512, k: 3, kind: 'geometrica', chips: [6, 8, 16, 32, 64, 128] },
              'Con 3 medios hay 5 términos y 4 multiplicaciones: $512 = 2 r^4$, así que $r^4 = 256$ y $r = 4$: los medios son $8, 32, 128$. Con $r = -4$ saldrían $-8, 32, -128$, que no son todos positivos.',
              { hint: 'Entre los extremos hay 4 multiplicaciones por la misma razón. ¿Por cuánto se multiplicó el 2 en total para llegar a 512? Busca el número que elevado a la 4 da eso.' }),
            play('cuenta-saltos', 'Del primer término al término $n$ hay **multiplicaciones**, no términos: da las justas', {
              rounds: [{ kind: 'geo', mode: 'value', a1: 3, step: 4, n: 6 }, { kind: 'geo', mode: 'value', a1: 5, step: 2, n: 8 }, { kind: 'geo', mode: 'value', a1: 64, step: 0.5, n: 7 }],
            }, 'Para llegar al término $n$ se multiplica $n - 1$ veces por la razón: $a_n = a_1 \\cdot r^{\\,n-1}$. En $3, 12, 48, \\dots$ el sexto es $3 \\cdot 4^5 = 3\\,072$; en $64, 32, 16, \\dots$ el séptimo es $64 \\cdot \\left(\\tfrac12\\right)^6 = 1$.',
              { hint: 'El primer término ya está: no se multiplica para llegar a él. Cuenta cuántas veces hay que multiplicar por la razón para ir del primer poste al que te piden.' }),
            play('dobla-fichas', 'Desliza el tablero: dos fichas iguales que chocan se funden en **el doble**. Arma el término que se pide', {
              rounds: [
                { title: 'Desde 1', base: 1, n: 4 },
                { title: 'Desde 5', base: 5, n: 5 },
                { title: 'Desde 7', base: 7, n: 5 },
              ],
            }, 'Cada fusión multiplica por 2, la razón de la progresión: desde $a_1$ se llega a $a_n = a_1 \\cdot 2^{\\,n-1}$. Para armar el quinto término hacen falta cuatro duplicaciones seguidas, y por eso los términos crecen tan rápido.',
              { hint: 'Deja las fichas grandes en una esquina y junta las iguales al lado. Arriba ves los términos de la progresión: ¿cuántas veces hay que duplicar el primero para llegar al último?' }),
          ],
        },
        {
          id: 'alg-14d', title: 'Suma geométrica y suma infinita',
          // Parte 4 (spec 2026-11-11-progresiones-desde-cero): video P4 (video/clase_alg_u3_p4_suma_geometrica). Escenas de respaldo.
          clip: { bunny: 'fd578978-f16e-45a2-b24c-cdae0c4c47ca', duration: 130, scenes: [
            sc(6, 'Para sumar una geométrica se multiplica por $r$ y se resta: casi todo se cancela.', { title: '$S_n = a_1\\,\\dfrac{r^n - 1}{r - 1}$', steps: ['$1 + 2 + 4 + \\dots + 2^9 = 2^{10} - 1 = 1023$'] }),
            sc(6, 'Si $|r| < 1$ los términos se achican tanto que la suma infinita se acerca a un número.', { title: '$S_\\infty = \\dfrac{a_1}{1 - r}$', steps: ['$\\tfrac12 + \\tfrac14 + \\tfrac18 + \\dots = 1$', '$0.333\\ldots = \\tfrac{3}{10} + \\tfrac{3}{100} + \\dots = \\tfrac13$'] }),
            sc(5, 'Si $|r| \\ge 1$ la suma no se estabiliza: **diverge**.', { steps: ['$1 + 2 + 4 + \\dots$ crece sin parar', '$1 - 1 + 1 - 1 + \\dots$ salta entre 1 y 0'] }),
          ] },
          ex: [
            play('resta-corrida', 'Multiplica la suma por la razón y **resta**: tacha lo que se repite', { rounds: [{ a1: 5, r: 2, n: 6 }, { a1: 4, r: 3, n: 4 }, { a1: 1, r: 4, n: 4 }] },
              'Al multiplicar $S$ por la razón sale la misma lista corrida un lugar. Al restar se cancela todo menos el último de arriba y el primero de abajo: $2S - S = 320 - 5$, así que $S = 315$. Con razón $3$: $3S - S = 324 - 4$, o sea $2S = 320$ y $S = 160$. De ahí sale $S_n = \\dfrac{a_1(r^n - 1)}{r - 1}$.',
              { hint: 'Busca los números que aparecen en las dos filas: al restar se van. Fíjate en cuáles dos no tienen pareja y en por cuánto queda multiplicada la S.' }),
            play('limite-serie', 'Suma términos y lleva el marcador al valor al que se acerca 9 + 3 + 1 + …', { a1: 9, r: 1 / 3, rTex: '\\tfrac13', max: 20, step: 0.5, tol: 0.26 },
              'La razón es $\\tfrac13$, menor que 1, así que la suma converge: $S_\\infty = \\dfrac{a_1}{1 - r} = \\dfrac{9}{1 - \\frac13} = \\dfrac{9}{2/3} = 13.5$. Las sumas parciales $9, 12, 13, 13.33, \\dots$ se acercan sin pasarse.',
              { hint: 'Mira cómo se achican los saltos: cada uno es la tercera parte del anterior. La suma se acerca a primer término entre (1 menos la razón).' }),
            play('limite-serie', 'Suma términos y lleva el marcador al valor al que se acerca 12 + 3 + 0.75 + …', { a1: 12, r: 1 / 4, rTex: '\\tfrac14', max: 20, step: 0.5, tol: 0.26 },
              'Cada término es la cuarta parte del anterior: $r = \\tfrac14$, así que converge a $S_\\infty = \\dfrac{12}{1 - \\frac14} = \\dfrac{12}{3/4} = 16$. Las sumas parciales $12, 15, 15.75, 15.94, \\dots$ se acercan a 16 sin pasarse.',
              { hint: 'Halla la razón dividiendo dos términos seguidos. La suma infinita es el primer término entre (1 menos la razón).' }),
            num('Una pelota cae desde 6 m y cada rebote sube la mitad del anterior. Si rebotara para siempre, ¿cuántos metros recorrería en total, subiendo y bajando?', 18,
              'Baja 6 m y luego cada rebote sube y baja: $2(3 + 1.5 + 0.75 + \\dots) = 2 \\cdot \\dfrac{3}{1 - \\frac12} = 12$. En total $6 + 12 = 18$ m: una distancia finita aunque los rebotes no terminen.',
              { hint: 'Separa la primera caída de los rebotes. Cada rebote se recorre dos veces (subida y bajada), y sus alturas forman una geométrica de razón un medio.' }),
            play('rana-zenon', 'Cada salto del marcador es el anterior multiplicado por una misma razón. Toca el estanque para saltar y luego la **bandera** de la respuesta', {
              rounds: [
                { title: 'Sumas cortas', items: [
                  { a1: 8, r: [1, 2], n: 3, flags: ['14', '15', '16'], answer: 0, max: 18 },
                  { a1: 9, r: [1, 3], n: 3, flags: ['13', '12', '13.5'], answer: 0, max: 15 },
                  { a1: 1, r: [2, 1], n: 4, flags: ['15', '16', '8'], answer: 0, max: 18 },
                ] },
                { title: 'Suma infinita', items: [
                  { a1: 8, r: [1, 2], flags: ['16', '15', '20'], answer: 0, max: 22 },
                  { a1: 9, r: [1, 3], flags: ['13.5', '13', '18'], answer: 0, max: 20 },
                  { a1: 6, r: [1, 2], flags: ['12', '11', '18'], answer: 0, max: 20 },
                ] },
                { title: 'Mezcla', items: [
                  { a1: 12, r: [1, 4], flags: ['16', '15', '24'], answer: 0, max: 26 },
                  { a1: 10, r: [1, 5], n: 2, flags: ['12', '12.5', '11'], answer: 0, max: 14 },
                  { a1: 10, r: [1, 5], flags: ['12.5', '12', '15'], answer: 0, max: 17 },
                ] },
              ],
            }, 'Con una cantidad fija de saltos se suman esos términos y ya. Sin parar, si la razón está entre $-1$ y $1$, la suma se acerca a $S = \\dfrac{a_1}{1 - r}$ y nunca lo pasa: cada salto cubre solo una parte de lo que falta.',
              { hint: 'Fíjate en cuánto le falta al marcador para cada bandera después de cada salto: a una se le acerca cada vez más sin tocarla.' }),
          ],
        },
        {
          id: 'alg-15', title: 'Sumatoria y productoria',
          // Clase 6 (video/clase_sumatoria): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { bunny: '5b36dd19-2ee0-47e1-a0cc-e44539a79d17', duration: 130, scenes: [
            sc(6, 'La letra griega $\\Sigma$ abrevia sumas largas: índice, límites y término general.', { title: '$\\displaystyle\\sum_{k=1}^{n} a_k = a_1 + a_2 + \\cdots + a_n$', steps: ['$\\displaystyle\\sum_{k=1}^{5} 2k = 2 + 4 + 6 + 8 + 10 = 30$'] }),
            sc(6, 'Es **lineal**: las constantes salen y las sumas se separan. Y hay sumas notables.', { steps: ['$\\displaystyle\\sum (c\\,a_k + b_k) = c\\sum a_k + \\sum b_k \\qquad \\sum_{k=1}^{n} c = nc$', '$\\displaystyle\\sum_{k=1}^{n} k = \\dfrac{n(n + 1)}{2} \\qquad \\sum_{k=1}^{n} k^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$'] }),
            sc(6, '$\\Pi$ abrevia productos. El más famoso es el **factorial**.', { title: '$\\displaystyle\\prod_{k=1}^{n} k = n!$', steps: ['$\\displaystyle\\prod_{k=1}^{4} 2k = 2 \\cdot 4 \\cdot 6 \\cdot 8 = 384$', '$4! = 24 \\quad 5! = 120 \\quad 6! = 720$'] }),
          ] },
          ex: [
            play('arma-sigma', 'Arma la sigma de cada suma con las fichas', {
              rounds: [
                { text: '3 + 6 + 9 + … + 30', chips: [{ label: 'k = 1', cell: 'lower' }, { label: '10', cell: 'upper' }, { label: '3k', cell: 'term' }, { label: 'k = 0', cell: null }, { label: '30', cell: null }, { label: 'k + 3', cell: null }] },
                { text: '5 + 7 + 9 + … + 21', chips: [{ label: 'k = 1', cell: 'lower' }, { label: '9', cell: 'upper' }, { label: '2k + 3', cell: 'term' }, { label: '21', cell: null }, { label: '2k + 1', cell: null }] },
                { text: '1 + 4 + 9 + … + 64', chips: [{ label: 'k = 1', cell: 'lower' }, { label: '8', cell: 'upper' }, { label: 'k²', cell: 'term' }, { label: '64', cell: null }, { label: '2k', cell: null }] },
              ],
            }, 'El límite superior es el **número de términos**, no el último valor: $3 + 6 + \\cdots + 30$ tiene 10 términos, $\\sum_{k=1}^{10} 3k$ (desde $k = 0$ se colaría un término $0$ y serían 11). En $5 + 7 + \\cdots + 21$ el término es $2k + 3$ (con $k = 1$ da 5) y hay 9 términos. Los cuadrados $1, 4, \\dots, 64 = 8^2$ son $\\sum_{k=1}^{8} k^2$.', { hint: 'El número de abajo es donde empieza k y el de arriba donde termina. Para la fórmula, mira cómo sale cada término a partir de su posición.' }),
            play('ordena-terminos', 'Despliega la sigma: pon los términos en orden', { tex: '\\sum_{k=2}^{5} (k^2 - 1)', chips: ['3', '8', '15', '24', '0', '35'], order: [0, 1, 2, 3], result: '50' },
              'El índice empieza en $k = 2$, no en 1: los términos son $2^2 - 1 = 3$, $3^2 - 1 = 8$, $4^2 - 1 = 15$ y $5^2 - 1 = 24$. La suma es $3 + 8 + 15 + 24 = 50$; el 0 ($k = 1$) y el 35 ($k = 6$) quedan fuera.', { hint: 'Reemplaza k por cada entero, desde el número de abajo hasta el de arriba, y escribe los resultados en ese orden.' }),
            play('parte-sigma', 'Separa cada sigma en sus dos partes: las que crecen con $k$ y las que **se repiten**', { rounds: [{ c: 2, d: 3, hi: 4 }, { c: 3, d: 1, hi: 5 }, { c: 0, d: 7, hi: 5 }, { c: 1, d: 5, hi: 6 }] },
              'Una suma se reparte en dos sigmas y un número que multiplica sale afuera: $\\sum (2k + 3) = 2\\sum k + \\sum 3$. La constante se suma una vez por cada $k$: con $k$ de $1$ a $4$, $\\sum 3 = 3 \\cdot 4 = 12$, no $3$. Por eso $\\sum_{k=1}^{5} 7 = 35$.',
              { hint: 'Cuenta las piezas amarillas de una columna y luego cuántas columnas hay. Las azules crecen como 1, 2, 3…: ¿cuántas veces esa escalera?' }),
            play('suma-filas', 'Apila filas de puntos (1, 2, 3, …) hasta tener exactamente 78', { first: 1, d: 1, target: 78, max: 15, item: 'puntos' },
              'Las filas suman $1 + 2 + \\cdots + n = \\dfrac{n(n + 1)}{2}$. Con $n = 12$: $\\dfrac{12 \\cdot 13}{2} = 78$. Es la suma de Gauss hecha pirámide.', { hint: 'Cada fila tiene un punto más que la anterior. Ve apilando y mira el total: la suma de 1 hasta n crece cada vez más rápido.' }),
            play('ordena-terminos', 'Arma la cadena telescópica en orden y mira qué se cancela', { tex: '\\sum_{k=1}^{5} \\left(\\dfrac{1}{k} - \\dfrac{1}{k + 1}\\right)', chips: ['1 − 1/2', '1/2 − 1/3', '1/3 − 1/4', '1/4 − 1/5', '1/5 − 1/6', '1/2 − 1/4', '1/6 − 1/7'], order: [0, 1, 2, 3, 4], result: '5/6' },
              'Al poner las restas en fila, cada $-\\tfrac1{k+1}$ se cancela con el $+\\tfrac1{k+1}$ del siguiente término: solo quedan el primero y el último, $1 - \\tfrac16 = \\tfrac56$. Las fichas $\\tfrac12 - \\tfrac14$ y $\\tfrac16 - \\tfrac17$ no pertenecen a la cadena.', { hint: 'Escribe la resta de cada k, una tras otra, y busca los números que aparecen una vez con más y otra con menos.' }),
            play('torre-producto', 'Multiplica 1 · 2 · 3 · … hasta llegar exactamente a 5.040', { kind: 'factorial', target: 5040, max: 9, unit: '', period: 'paso' },
              'El factorial multiplica los enteros desde 1: $7! = 1 \\cdot 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6 \\cdot 7 = 5\\,040$. Cada paso es el anterior por el siguiente número: $6! = 720$ y $7 \\cdot 720 = 5\\,040$.', { hint: 'Cada paso multiplica lo que llevas por el número siguiente: 1, 2, 6, 24… Sigue hasta llegar justo al número pedido.' }),
            play('maquina-sigma', 'Alimenta la máquina: arrastra desde la bandeja el término que toca para cada **k**, en orden', {
              rounds: [
                { title: 'Primeras sumas', kind: 'sum', items: [
                  { expr: '3k', lo: 1, hi: 4, f: k => 3 * k, traps: [4, 10, 15] },
                  { expr: 'k²', lo: 1, hi: 4, f: k => k * k, traps: [2, 8, 12] },
                  { expr: '2k − 1', lo: 1, hi: 5, f: k => 2 * k - 1, traps: [2, 4, 11] },
                ] },
                { title: 'Índices que no empiezan en 1', kind: 'sum', items: [
                  { expr: 'k + 1', lo: 2, hi: 5, f: k => k + 1, traps: [2, 7, 1] },
                  { expr: '2k', lo: 3, hi: 6, f: k => 2 * k, traps: [2, 4, 14] },
                  { expr: 'k³', lo: 2, hi: 4, f: k => k ** 3, traps: [3, 9, 6] },
                ] },
                { title: 'Productos', kind: 'prod', items: [
                  { expr: 'k', lo: 1, hi: 4, f: k => k, traps: [0, 5, 6] },
                  { expr: 'k + 2', lo: 1, hi: 3, f: k => k + 2, traps: [2, 6, 1] },
                  { expr: '2k', lo: 2, hi: 4, f: k => 2 * k, traps: [2, 10, 3] },
                ] },
              ],
            }, 'El índice $k$ recorre los enteros desde el número de abajo hasta el de arriba; en cada paso se reemplaza $k$ en la fórmula y sale un término. $\\Sigma$ suma esos términos y $\\Pi$ los multiplica. Si el índice empieza en 3, el primer término se calcula con $k = 3$, no con 1.',
              { hint: 'Mira el número de abajo del símbolo: ese es el primer valor de k. Reemplázalo en la fórmula, busca ese resultado en la bandeja y sube k de uno en uno hasta el número de arriba.' }),
          ],
        },
      ],
    },
    {
      world: 'polinomios', title: 'Polinomios: productos notables y factorización',
      lessons: [
        {
          id: 'alg-23a', title: 'Grado y operaciones',
          clip: { scenes: [
            sc(5, 'Un **polinomio** es una suma de términos $a_k x^k$. El **grado** es el mayor exponente.', { title: '$P(x) = 3x^3 - 2x + 5$', steps: ['grado 3', 'coeficiente principal 3', 'término independiente 5'] }),
            sc(5, 'Para sumar o restar, agrupa los términos semejantes.', { steps: ['$(3x^3 - 2x + 5) - 2(x^2 - 4x + 1)$', '$= 3x^3 - 2x^2 - 2x + 8x + 5 - 2$', '$= 3x^3 - 2x^2 + 6x + 3$'] }),
            sc(5, 'Al multiplicar, los grados **se suman**.', { title: '$\\operatorname{gr}(PQ) = \\operatorname{gr}P + \\operatorname{gr}Q$', steps: ['$(x + 2)(x^2 - 1) = x^3 + 2x^2 - x - 2$'] }),
          ] },
          ex: [
            num('Grado de $P(x) = 4x^5 - 2x^3 + 7$', 5, 'El mayor exponente es 5.'),
            mc('Si $P = 3x^3 - 2x + 5$ y $Q = x^2 - 4x + 1$, ¿cuánto es $P - 2Q$?', ['$3x^3 - 2x^2 + 6x + 3$', '$3x^3 - 2x^2 - 10x + 7$', '$3x^3 + 2x^2 + 6x + 3$', '$x^3 - 2x^2 + 6x + 3$'], 0, '$-2Q = -2x^2 + 8x - 2$; suma término a término.'),
            num('Si $\\operatorname{gr}P = 3$ y $\\operatorname{gr}Q = 2$, ¿cuál es el grado de $PQ$?', 5, 'Los grados se suman: $3 + 2 = 5$.'),
            num('Valor numérico de $x^2 - 3x + 2$ en $x = 4$', 6, '$16 - 12 + 2 = 6$.'),
          ],
        },
        {
          id: 'alg-3', title: 'Productos notables',
          clip: { scenes: [
            sc(4, '¿Cuánto es $(a + b)^2$? Dibujémoslo como un área.', { title: '$(a + b)^2 = \\;?$', viz: { type: 'areaSquare' } }),
            sc(5, 'Un cuadrado de lado $a + b$ se parte en 4 piezas.', { viz: { type: 'areaSquare' } }),
            sc(5, 'Suma las áreas: hay dos rectángulos iguales $ab$.', { title: '$(a + b)^2 = a^2 + 2ab + b^2$', viz: { type: 'areaSquare', full: true } }),
            sc(5, 'Otros productos que conviene reconocer a simple vista:', { steps: ['$(a + b)(a - b) = a^2 - b^2$', '$(x + a)(x + b) = x^2 + (a + b)x + ab$', '$(a \\pm b)^3 = a^3 \\pm 3a^2b + 3ab^2 \\pm b^3$'] }),
          ] },
          ex: [
            mc('Expande $(x + 3)^2$', ['$x^2 + 6x + 9$', '$x^2 + 9$', '$x^2 + 3x + 9$', '$2x + 6$'], 0, '$(x + 3)^2 = x^2 + 2 \\cdot 3x + 3^2$.'),
            mc('Expande $(x - 5)(x + 5)$', ['$x^2 - 25$', '$x^2 + 25$', '$x^2 - 10x - 25$', '$x^2 - 10$'], 0, 'Diferencia de cuadrados: $a^2 - b^2$.'),
            num('Si $(x + k)^2 = x^2 + 10x + 25$, ¿cuánto vale $k$?', 5, '$2k = 10 \\Rightarrow k = 5$ (y $k^2 = 25$ ✓).', { prefix: '$k =$' }),
            mc('Expande $(x + 2)(x + 5)$', ['$x^2 + 7x + 10$', '$x^2 + 10x + 7$', '$x^2 + 7x + 7$', '$x^2 + 10$'], 0, 'Término común: $x^2 + (2 + 5)x + 2 \\cdot 5$.'),
          ],
        },
        {
          id: 'alg-24c', title: 'Binomio de Newton',
          clip: { scenes: [
            sc(5, 'Los coeficientes de $(a + b)^n$ forman el **triángulo de Pascal**: cada número es la suma de los dos de arriba.', { steps: ['$1$', '$1 \\quad 1$', '$1 \\quad 2 \\quad 1$', '$1 \\quad 3 \\quad 3 \\quad 1$', '$1 \\quad 4 \\quad 6 \\quad 4 \\quad 1$'] }),
            sc(5, 'Por eso:', { steps: ['$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$', '$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$'] }),
            sc(6, 'En general, el término $k$ usa el número combinatorio $\\binom{n}{k}$.', { title: '$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$', steps: ['En $(2x - 1)^6$, el término con $x^4$:', '$\\binom{6}{2}(2x)^4(-1)^2 = 15 \\cdot 16\\,x^4 = 240x^4$'] }),
          ] },
          ex: [
            mc('Fila 5 del triángulo de Pascal (coeficientes de $(a + b)^5$)', ['$1, 5, 10, 10, 5, 1$', '$1, 4, 6, 4, 1$', '$1, 5, 5, 5, 5, 1$', '$1, 5, 10, 5, 1$'], 0, 'Suma los vecinos de la fila $1, 4, 6, 4, 1$.'),
            mc('Expande $(x + 1)^3$', ['$x^3 + 3x^2 + 3x + 1$', '$x^3 + 1$', '$x^3 + 3x + 1$', '$x^3 + x^2 + x + 1$'], 0, 'Coeficientes $1, 3, 3, 1$.'),
            num('Coeficiente del término en $x^4$ en $(2x - 1)^6$', 240, '$\\binom{6}{2} \\cdot 2^4 \\cdot (-1)^2 = 15 \\cdot 16 = 240$.'),
            num('$\\binom{5}{2} = \\;?$', 10, '$\\dfrac{5 \\cdot 4}{2 \\cdot 1} = 10$.'),
          ],
        },
        {
          id: 'alg-24b', title: 'Factorización',
          clip: { scenes: [
            sc(5, 'Factorizar es lo contrario de expandir: escribir como **producto**. Empieza siempre por el factor común.', { steps: ['$6x^3 - 9x^2 = 3x^2(2x - 3)$'] }),
            sc(5, 'Diferencia de cuadrados y suma o diferencia de cubos:', { steps: ['$x^4 - 81 = (x^2 + 9)(x^2 - 9)$', '$= (x^2 + 9)(x - 3)(x + 3)$', '$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$'] }),
            sc(5, 'Trinomio $ax^2 + bx + c$: busca dos números que multipliquen $ac$ y sumen $b$.', { steps: ['$6x^2 + 7x - 20$', '$= 6x^2 + 15x - 8x - 20$', '$= (2x + 5)(3x - 4)$'] }),
            sc(5, '**Completar el cuadrado** convierte un trinomio en un cuadrado más una constante.', { title: '$x^2 + bx + c = \\left(x + \\tfrac{b}{2}\\right)^2 + c - \\tfrac{b^2}{4}$', steps: ['$x^2 + 6x + 13 = (x + 3)^2 + 4$'] }),
          ] },
          ex: [
            mc('Factoriza completamente $x^4 - 81$', ['$(x^2 + 9)(x - 3)(x + 3)$', '$(x^2 - 9)^2$', '$(x - 3)^4$', '$(x^2 + 9)^2$'], 0, 'Dos veces diferencia de cuadrados; $x^2 + 9$ no se factoriza en $\\mathbb{R}$.'),
            mc('Factoriza $6x^2 + 7x - 20$', ['$(2x + 5)(3x - 4)$', '$(2x - 5)(3x + 4)$', '$(6x - 5)(x + 4)$', '$(3x + 5)(2x - 4)$'], 0, 'Comprueba: $6x^2 - 8x + 15x - 20$.'),
            mc('Factoriza $a^3 + 27b^3$', ['$(a + 3b)(a^2 - 3ab + 9b^2)$', '$(a + 3b)^3$', '$(a + 3b)(a^2 + 3ab + 9b^2)$', '$(a - 3b)(a^2 + 3ab + 9b^2)$'], 0, 'Suma de cubos con $b \\to 3b$.'),
            ord('Ordena los pasos para completar el cuadrado de $x^2 + 6x + 13$', ['$x^2 + 6x + 13$', '$x^2 + 6x + 9 + 4$', '$(x + 3)^2 + 4$'], 'La mitad de 6 es 3 y $3^2 = 9$; lo que sobra es $13 - 9 = 4$.'),
          ],
        },
      ],
    },
    {
      world: 'cuadraticas', title: 'Números complejos y ecuaciones cuadráticas',
      lessons: [
        {
          id: 'alg-23c', title: 'Números complejos',
          // Libro UdeA §2.3. Pendiente: video y juegos p5.
          clip: { scenes: [
            sc(6, 'La **unidad imaginaria** $i$ es el número cuyo cuadrado es $-1$. Un **complejo** es $z = a + bi$: parte real $a$ y parte imaginaria $b$.', { title: '$i^2 = -1$', steps: ['$\\sqrt{-r} = \\sqrt{r}\\,i$ para $r > 0$', '$\\sqrt{-9} = 3i \\qquad i^3 = -i \\qquad i^4 = 1$'] }),
            sc(6, 'Se suman y restan por partes; se multiplican como binomios recordando que $i^2 = -1$.', { steps: ['$(a + bi) + (c + di) = (a + c) + (b + d)i$', '$(a + bi)(c + di) = (ac - bd) + (ad + bc)i$'] }),
            sc(6, 'El **conjugado** $\\bar z = a - bi$ y el **módulo** $|z| = \\sqrt{a^2 + b^2}$. Para dividir se multiplica arriba y abajo por el conjugado del divisor.', { steps: ['$z \\bar z = a^2 + b^2 = |z|^2$', '$\\dfrac{1 + 4i}{5 - 12i} = \\dfrac{(1 + 4i)(5 + 12i)}{169} = -\\dfrac{43}{169} + \\dfrac{32}{169}i$'] }),
            sc(5, 'En el **plano complejo** la parte real va en el eje horizontal y la imaginaria en el vertical: $2 + 3i$ es el punto $(2, 3)$.', { steps: ['Los reales viven en el eje horizontal', '$i$ es el punto $(0, 1)$'] }),
          ] },
          ex: [
            mc('Sean $z = x + 3i$ y $w = -1 + yi$. Si $z - w = 5 + 6i$, entonces', ['$x = 4,\\ y = -3$', '$x = -4,\\ y = -3$', '$x = 3,\\ y = -4$', '$x = 3,\\ y = 4$'], 0, '$z - w = (x + 1) + (3 - y)i$. Igualando partes: $x + 1 = 5$ y $3 - y = 6$, así que $x = 4$ y $y = -3$.'),
            mc('El módulo del complejo $z = \\sqrt2 - \\sqrt3\\,i$ es', ['$\\sqrt5$', '$5$', '$13$', '$\\sqrt{13}$'], 0, '$|z| = \\sqrt{(\\sqrt2)^2 + (\\sqrt3)^2} = \\sqrt{2 + 3} = \\sqrt5$.'),
            mc('La forma estándar de $z = \\dfrac{1 + 3i}{1 - i}$ es', ['$-1 + 2i$', '$1 - 2i$', '$2 - i$', '$-2 + i$'], 0, 'Se multiplica por el conjugado $1 + i$: $\\dfrac{(1 + 3i)(1 + i)}{1 + 1} = \\dfrac{1 + i + 3i + 3i^2}{2} = \\dfrac{-2 + 4i}{2} = -1 + 2i$.'),
            num('$(2 + 5i)(2 - 5i) = \\;?$', 29, 'Un complejo por su conjugado da el módulo al cuadrado: $2^2 + 5^2 = 29$. También: $4 - 25i^2 = 4 + 25$.'),
            mc('Si $z = -\\sqrt3 + i$, el valor de $z^2$ es', ['$2 - 2\\sqrt3\\,i$', '$4 - 2\\sqrt3\\,i$', '$2 + 2\\sqrt3\\,i$', '$4 + 2\\sqrt3\\,i$'], 0, '$(-\\sqrt3 + i)^2 = 3 - 2\\sqrt3\\,i + i^2 = 3 - 1 - 2\\sqrt3\\,i = 2 - 2\\sqrt3\\,i$.'),
            mc('La forma estándar de $\\left(\\dfrac{\\sqrt{-16}\\,\\sqrt{-9}}{\\sqrt{-36}}\\right)^3$ es', ['$-8i$', '$8i$', '$-8$', '$8$'], 0, '$\\sqrt{-16}\\sqrt{-9} = (4i)(3i) = -12$ y $\\sqrt{-36} = 6i$: el cociente es $\\dfrac{-12}{6i} = \\dfrac{-2}{i} = 2i$. Entonces $(2i)^3 = 8i^3 = -8i$.'),
            play('verdadero-falso', 'Desliza cada tarjeta: ¿**verdadero** o **falso**?', {
              cards: [
                { text: 'i⁴ = 1', truth: true, why: 'i⁴ = (i²)² = (−1)² = 1.' },
                { text: 'El conjugado de 3 − 2i es −3 + 2i', truth: false, why: 'Solo cambia el signo de la parte imaginaria: 3 + 2i.' },
                { text: '|z| es siempre un número real no negativo', truth: true, why: 'Es la raíz cuadrada de a² + b².' },
                { text: '√(−9) = 3i', truth: true, why: '(3i)² = 9i² = −9.' },
                { text: '(a + bi)(a − bi) = a² − b²', truth: false, why: 'Da a² + b²: el −b²i² se vuelve +b².' },
              ],
            }, 'Las potencias de $i$ se repiten cada cuatro: $i, -1, -i, 1$. El conjugado cambia el signo de la parte imaginaria y $z \\bar z = a^2 + b^2 = |z|^2 \\ge 0$.'),
          ],
        },
        {
          id: 'alg-1', title: 'Ecuaciones lineales',
          clip: { scenes: [
            sc(4, 'Una ecuación es una **balanza**: ambos lados pesan lo mismo.', { title: '$2x + 3 = 11$', viz: { type: 'balance', l: '2x + 3', r: '11' } }),
            sc(5, 'Lo que hagas a un lado, hazlo también al otro. Resta 3:', { steps: ['$2x + 3 = 11$', '$2x + 3 - 3 = 11 - 3$', '$2x = 8$'] }),
            sc(4, 'Ahora divide ambos lados entre 2:', { steps: ['$2x = 8$', '$\\dfrac{2x}{2} = \\dfrac{8}{2}$', '$x = 4$'] }),
            sc(4, 'Comprueba siempre: sustituye y verifica.', { title: '$2(4) + 3 = 11$ ✓', viz: { type: 'balance', l: '2·4 + 3', r: '11' } }),
          ] },
          ex: [
            mc('Resuelve $x + 5 = 12$', ['$x = 7$', '$x = 17$', '$x = 5$', '$x = -7$'], 0, 'Resta 5 en ambos lados: $x = 12 - 5 = 7$.'),
            num('Resuelve $2x - 4 = 10$', 7, 'Suma 4: $2x = 14$. Divide entre 2: $x = 7$.', { prefix: '$x =$' }),
            ord('Ordena los pasos para resolver $5x + 2 = 17$', ['$5x + 2 = 17$', '$5x = 15$', '$x = 3$'], 'Primero quitas el término independiente y luego el coeficiente.'),
            num('Resuelve $3(x - 2) - \\dfrac{2x + 1}{4} = 5$', 4.5, 'Multiplica todo por 4: $12x - 24 - 2x - 1 = 20 \\Rightarrow 10x = 45 \\Rightarrow x = 4.5$.', { prefix: '$x =$' }),
          ],
        },
        {
          id: 'alg-4a', title: 'Polinomio cuadrático y parábola',
          // Cronograma 2026-2, clase 10 (libro UdeA, polinomio cuadrático). Video: video/clase_cuadratico
          // (Clase 12), entregado; falta su ID de Bunny (clip.bunny + duration).
          // Spec: docs/superpowers/specs/2026-11-07-cuadratico-y-ecuaciones-exp-log-design.md
          clip: { scenes: [
            sc(6, 'Un **polinomio cuadrático** es $ax^2 + bx + c$ con $a \\ne 0$. Su gráfica es una **parábola**: una curva simétrica que da la vuelta en un solo punto, el **vértice**.', { title: '$y = x^2$', viz: { type: 'graph', xr: [-4, 4], yr: [-2, 8], f: sq, points: [[0, 0, 'vértice']] } }),
            sc(6, 'Mover la parábola es fácil si se escribe así: $(x - h)^2$ la corre $h$ hacia la derecha y el $+k$ la sube $k$. El vértice queda en $(h, k)$.', { title: '$y = (x - h)^2 - 1$', viz: { type: 'graph', xr: [-5, 5], yr: [-2, 7], f: (x, h) => (x - h) ** 2 - 1, anim: [-2, 2], label: h => `h = ${fmt(h)}` } }),
            sc(7, '**Completar el cuadrado** con fichas: $x^2 + 4x$ es un cuadrado $x^2$ y cuatro tiras $x$. Dos tiras a la derecha y dos abajo dejan un hueco en la esquina de $2 \\times 2 = 4$ cuadritos.', { steps: ['$x^2 + 4x = (x^2 + 4x + 4) - 4 = (x + 2)^2 - 4$', 'Se suma y se resta $\\left(\\tfrac{b}{2}\\right)^2$: la mitad del coeficiente de $x$, al cuadrado'] }),
            sc(7, 'Así se llega a la **forma canónica** $y = a(x - h)^2 + k$, que muestra el vértice y el **eje de simetría** $x = h$.', { title: '$y = x^2 - 6x + 5 = (x - 3)^2 - 4$', viz: { type: 'graph', xr: [-1, 7], yr: [-5, 6], f: x => x * x - 6 * x + 5, points: [[3, -4, 'V(3, −4)'], [1, 0, '1'], [5, 0, '5']] } }),
            sc(7, 'Atajo: $h = -\\dfrac{b}{2a}$ y $k$ es el valor del polinomio en $h$. Si $a > 0$ abre hacia arriba y el vértice es un **mínimo**; si $a < 0$ abre hacia abajo y es un **máximo**.', { steps: ['$y = -2x^2 + 4x + 1$: $h = -\\tfrac{4}{2(-2)} = 1$', '$k = -2 + 4 + 1 = 3$: el punto más alto es $(1, 3)$'] }),
          ] },
          ex: [
            play('completa-cuadrado', 'Pasa cuadritos de la bandeja a la esquina hasta **completar el cuadrado**', {
              rounds: [{ b: 6, c: 5 }, { b: 8, c: 20 }, { b: 2, c: 1 }, { b: 10, c: 16 }],
            }, 'La esquina que falta siempre tiene $\\left(\\tfrac{b}{2}\\right)^2$ cuadritos: $x^2 + 6x + 5 = (x + 3)^2 - 4$, $x^2 + 8x + 20 = (x + 4)^2 + 4$, $x^2 + 2x + 1 = (x + 1)^2$ y $x^2 + 10x + 16 = (x + 5)^2 - 9$.',
            { hint: 'Las tiras se reparten mitad a la derecha y mitad abajo, así que la esquina es un cuadrado cuyo lado es la mitad del coeficiente de x. Lo que quede en la bandeja (o lo prestado) es el número que acompaña al paréntesis.' }),
            play('mueve-parabola', 'Pon el **vértice** y la **abertura** para que tu parábola sea la de la ecuación', {
              rounds: [{ a: 1, b: -4, c: 1 }, { a: -1, b: -2, c: 3 }, { a: 2, b: 8, c: 5 }, { a: 0.5, b: 1, c: -3.5 }],
            }, 'Con $h = -\\tfrac{b}{2a}$ y $k$ el valor en $h$: $x^2 - 4x + 1 = (x - 2)^2 - 3$, $-x^2 - 2x + 3 = -(x + 1)^2 + 4$, $2x^2 + 8x + 5 = 2(x + 2)^2 - 3$ y $0.5x^2 + x - 3.5 = 0.5(x + 1)^2 - 4$.',
            { hint: 'El número que acompaña a x² es la abertura a, la misma en las dos formas. La primera coordenada del vértice es −b dividido entre 2a; la segunda sale de evaluar la ecuación en ese valor.' }),
            play('une-parejas', 'Une cada polinomio con su **forma canónica**', {
              left: ['x² + 10x + 21', 'x² − 2x − 8', '−x² + 6x − 5', '3x² − 6x + 7'],
              right: ['(x + 5)² − 4', '(x − 1)² − 9', '−(x − 3)² + 4', '3(x − 1)² + 4', '(x + 5)² + 4', '−(x + 3)² + 4'],
              pairs: [[0, 0], [1, 1], [2, 2], [3, 3]],
            }, 'Al completar el cuadrado: $x^2 + 10x + 21 = (x + 5)^2 - 4$, $x^2 - 2x - 8 = (x - 1)^2 - 9$, $-x^2 + 6x - 5 = -(x - 3)^2 + 4$ y $3x^2 - 6x + 7 = 3(x - 1)^2 + 4$. Las trampas tienen mal el signo de $h$ o de $k$.',
            { hint: 'El número dentro del paréntesis es la mitad del coeficiente de x (después de sacar a como factor). Para revisar una pareja, desarrolla el cuadrado y compara el término independiente.' }),
            num('Una pelota se lanza hacia arriba y su altura en metros a los $t$ segundos es $h(t) = -5t^2 + 30t + 1$. ¿Cuál es su **altura máxima**?', 46,
              'El vértice está en $t = -\\tfrac{30}{2(-5)} = 3$ s y $h(3) = -45 + 90 + 1 = 46$ m. Como $a = -5 < 0$, el vértice es el punto más alto.',
              { suffix: 'm', hint: 'La altura máxima está en el vértice: busca primero el tiempo con −b/(2a) y luego evalúa h en ese tiempo.' }),
            num('Dos números suman 30. ¿Cuál es el **mayor producto** que pueden dar?', 225,
              'Si uno es $x$, el otro es $30 - x$ y el producto es $P = x(30 - x) = -x^2 + 30x = -(x - 15)^2 + 225$. El máximo es $225$, con $x = 15$.',
              { hint: 'Llama x a uno de los números; el otro es 30 − x. El producto es un polinomio cuadrático que abre hacia abajo: su vértice da el máximo.' }),
          ],
        },
        {
          id: 'alg-4', title: 'Ecuaciones cuadráticas',
          clip: { scenes: [
            sc(4, 'Las cuadráticas $ax^2 + bx + c = 0$ se relacionan con **parábolas**.', { title: '$y = ax^2$', viz: { type: 'graph', xr: [-4, 4], yr: [-2, 8], f: sq, draw: true } }),
            sc(5, 'El signo de $a$ decide si abre hacia arriba o hacia abajo.', { viz: { type: 'graph', xr: [-4, 4], yr: [-6, 6], f: (x, a) => a * x * x, anim: [2, -2], label: a => `a = ${fmt(a)}` } }),
            sc(5, 'Las **raíces** son donde la parábola toca el eje $x$. Factorizar es el camino más rápido.', { title: '$x^2 - 5x + 6 = (x - 2)(x - 3) = 0$', viz: { type: 'graph', xr: [-1, 6], yr: [-2, 6], f: x => x * x - 5 * x + 6, points: [[2, 0, 'x = 2'], [3, 0, 'x = 3']] } }),
            sc(6, 'Si no factoriza fácil, usa la fórmula general. El discriminante te dice cuántas raíces hay:', { title: '$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', steps: ['$b^2 - 4ac > 0$: dos raíces', '$b^2 - 4ac = 0$: una raíz', '$b^2 - 4ac < 0$: ninguna real'] }),
          ] },
          ex: [
            sld('Ajusta $a$ para que $y = ax^2$ pase por el punto $(2, 2)$', {
              viz: { type: 'graph', xr: [-3, 3], yr: [-4, 5], f: (x, a) => a * x * x, points: [[2, 2, '(2, 2)']] },
              min: -2, max: 2, step: 0.25, init: 1, readout: v => `$a = ${v}$`,
              check: v => near(v, 0.5), answerText: '$a = 0.5$', explain: '$2 = a \\cdot 2^2 \\Rightarrow a = \\tfrac{1}{2}$.',
            }),
            num('¿Cuál es la raíz **mayor** de $x^2 - 5x + 6 = 0$?', 3, 'Factoriza: $(x - 2)(x - 3) = 0$. Raíces 2 y 3.', { prefix: '$x =$' }),
            mc('Discriminante $b^2 - 4ac$ de $x^2 + 2x + 5$', ['$-16$', '$24$', '$16$', '$-4$'], 0, '$2^2 - 4(1)(5) = 4 - 20 = -16$: no tiene raíces reales.'),
            num('El producto de dos números impares consecutivos es 143. ¿Cuál es el menor (positivo)?', 11, '$n(n + 2) = 143 \\Rightarrow n^2 + 2n - 143 = 0 \\Rightarrow (n - 11)(n + 13) = 0$.'),
          ],
        },
      ],
    },
    {
      world: 'grado-superior', title: 'Polinomios de grado superior',
      lessons: [
        {
          id: 'alg-23b', title: 'División e igualdad de polinomios',
          clip: { scenes: [
            sc(5, 'Dividir polinomios es como dividir números: hay cociente y residuo.', { title: '$P(x) = D(x)\\,Q(x) + R(x)$', steps: ['$\\operatorname{gr}R < \\operatorname{gr}D$ o $R = 0$'] }),
            sc(6, 'Ejemplo: $(x^2 + 3x + 5) \\div (x + 1)$', { steps: ['$x^2 + 3x + 5 = (x + 1)(x + 2) + 3$', 'cociente $x + 2$', 'residuo $3$'] }),
            sc(5, 'Dos polinomios son **iguales** si tienen los mismos coeficientes.', { steps: ['$(a + 1)x^2 + (b - 2)x + 3 = 4x^2 + 3$', '$a + 1 = 4 \\Rightarrow a = 3$', '$b - 2 = 0 \\Rightarrow b = 2$'] }),
          ] },
          ex: [
            mc('Cociente de $(x^2 + 5x + 6) \\div (x + 2)$', ['$x + 3$', '$x + 2$', '$x - 3$', '$x + 6$'], 0, '$(x + 2)(x + 3) = x^2 + 5x + 6$, residuo 0.'),
            num('Residuo de $(x^2 + 3x + 5) \\div (x + 1)$', 3, '$(x + 1)(x + 2) = x^2 + 3x + 2$; faltan 3.'),
            num('Si $(a + 1)x^2 + (b - 2)x + 3 = 4x^2 + 3$ para todo $x$, ¿cuánto vale $a$?', 3, 'Compara los coeficientes de $x^2$: $a + 1 = 4$.', { prefix: '$a =$' }),
            num('…¿y cuánto vale $b$?', 2, 'No hay término en $x$ a la derecha: $b - 2 = 0$.', { prefix: '$b =$' }),
          ],
        },
        {
          id: 'alg-92', title: 'Residuo, factor y división sintética',
          // Libro UdeA §9.2–9.3. Pendiente: video y juegos p5.
          clip: { scenes: [
            sc(6, '**Algoritmo de la división**: $f(x) = g(x)\\,q(x) + r(x)$, con $r = 0$ o grado de $r$ menor que el de $g$.', { steps: ['$3x^4 + 2x^3 - x^2 - x - 6 = (x^2 + 1)(3x^2 + 2x - 4) - 3x - 2$'] }),
            sc(6, '**Teorema del residuo**: al dividir $f(x)$ entre $x - c$, el residuo es $f(c)$. No hace falta dividir.', { steps: ['$f(x) = x^4 + 5x^3 + 5x^2 - 4x - 7$ entre $x + 3$: $r = f(-3) = -4$'] }),
            sc(6, '**Teorema del factor**: $x - c$ es factor de $f(x)$ si y solo si $f(c) = 0$.', { steps: ['$f(x) = x^3 - 8x^2 + 19x - 20$: $f(5) = 0 \\Rightarrow x - 5$ es factor'] }),
            sc(7, '**División sintética** entre $x - c$: se bajan los coeficientes, se multiplica por $c$ y se suma; la última casilla es el residuo.', { steps: ['$3x^3 - 4x^2 - 2x - 7$ entre $x - 2$: $3 \\;\\; 2 \\;\\; 2 \\;\\; | -3$', 'cociente $3x^2 + 2x + 2$, residuo $-3$'] }),
          ] },
          ex: [
            mc('¿Cuál es el residuo de dividir $P(x) = x^3 - 2x + 4$ entre $x - 1$?', ['$3$', '$2$', '$4$', '$-1$'], 0, 'Teorema del residuo: $P(1) = 1 - 2 + 4 = 3$.'),
            num('¿Cuál es el residuo de dividir $P(x) = 2x^3 - x + 5$ entre $x - 1$?', 6, '$P(1) = 2 - 1 + 5 = 6$.'),
            mc('Si el residuo de dividir $P(x)$ entre $x - 4$ es 0, ¿qué podemos concluir?', ['$P(x)$ tiene una raíz en $x = 4$', '$P(x)$ tiene una raíz en $x = 0$', '$P(x)$ no tiene raíces', 'No se puede concluir nada'], 0, 'Residuo cero significa $P(4) = 0$: $x - 4$ es factor y $4$ es raíz.'),
            mc('¿Cuál es el cociente de dividir $x^3 + 3x^2 + 3x + 1$ entre $x + 1$ por división sintética?', ['$x^2 + 2x + 1$', '$x^2 + 3x$', '$x^2 + 3x + 3$', '$x + 1$'], 0, 'Con $c = -1$: coeficientes $1, 3, 3, 1 \\to 1, 2, 1, 0$. Cociente $x^2 + 2x + 1$ y residuo $0$: es $(x + 1)^3$.'),
            mc('Al dividir $2x^3 - 3x^2 + x - 4$ entre $x - 2$, el cociente y el residuo son', ['$2x^2 + x + 3$ y $2$', '$2x^2 - x + 3$ y $-2$', '$2x^2 + x - 3$ y $2$', '$2x^2 + 7x + 15$ y $26$'], 0, 'Sintética con $c = 2$: $2 \\to 2$; $-3 + 4 = 1$; $1 + 2 = 3$; $-4 + 6 = 2$. Cociente $2x^2 + x + 3$, residuo $2$.'),
            mc('El valor de $k$ para el cual $x + 1$ es factor de $P(x) = 2x^3 + (2 - k)x^2 - (k - 2)$ es', ['$k = 1$', '$k = -1$', '$k = 0$', '$k = 2$'], 0, 'Debe ser $P(-1) = 0$: $-2 + (2 - k) - (k - 2) = 2 - 2k = 0$, luego $k = 1$.'),
            num('Sin dividir, halla el residuo de $x^4 + 5x^3 + 5x^2 - 4x - 7$ entre $x + 3$', -4, '$f(-3) = 81 - 135 + 45 + 12 - 7 = -4$.'),
          ],
        },
        {
          id: 'alg-93', title: 'Ceros de un polinomio',
          // Libro UdeA §9.4–9.5. Pendiente: video y juegos p5.
          clip: { scenes: [
            sc(6, '**Teorema fundamental del álgebra**: todo polinomio de grado $n \\ge 1$ tiene exactamente $n$ ceros complejos, contando **multiplicidades**.', { steps: ['$f(x) = x(x - 1)^2(x - 4)^3$: ceros $0$, $1$ (doble), $4$ (triple)'] }),
            sc(6, '**Ceros racionales**: si $\\tfrac{c}{d}$ es cero de un polinomio con coeficientes enteros, $c$ divide al término independiente y $d$ al coeficiente principal.', { steps: ['$x^3 + 2x^2 - 9x - 4$: candidatos $\\pm1, \\pm2, \\pm4$', '$f(-4) = 0 \\Rightarrow (x + 4)(x^2 - 2x - 1)$'] }),
            sc(6, '**Regla de los signos de Descartes**: los ceros reales positivos son tantos como los cambios de signo de $f(x)$, o ese número menos un par.', { steps: ['$3x^5 - 2x^4 + 5x^2 + 3x - 1$: 3 cambios $\\Rightarrow$ 3 o 1 positivos'] }),
            sc(6, 'Los ceros **irracionales** $s \\pm t\\sqrt{u}$ y los **complejos** $a \\pm bi$ vienen en parejas conjugadas cuando los coeficientes son reales (o enteros).', { steps: ['Si $3 + i$ es cero, $3 - i$ también', '$x^3 - x^2 + 4x - 4 = (x - 1)(x - \\sqrt2 i)(x + \\sqrt2 i)$'] }),
          ] },
          ex: [
            mc('Las raíces del polinomio $f(x) = x^3 - x^2 - 10x - 8$ son', ['$-2, -1, 4$', '$-1, 5, 8$', '$-4, -2, -1$', '$-2, -i, i$'], 0, '$f(-1) = -1 - 1 + 10 - 8 = 0$; dividiendo: $(x + 1)(x^2 - 2x - 8) = (x + 1)(x - 4)(x + 2)$.'),
            mc('Según la regla de los signos de Descartes, ¿cuál es el número máximo de raíces positivas de $f(x) = x^4 - 3x^3 + 2x^2 - 5x + 1$?', ['$4$', '$1$', '$3$', '$2$'], 0, 'Los signos son $+\\,-\\,+\\,-\\,+$: cuatro cambios, así que hay 4, 2 o 0 raíces positivas; el máximo es 4.'),
            mc('¿Cuál de estos valores NO puede ser cero racional de $f(x) = 2x^3 - 3x^2 + x - 6$?', ['$\\tfrac14$', '$\\tfrac12$', '$3$', '$-6$'], 0, 'Los candidatos son $\\tfrac{c}{d}$ con $c \\mid 6$ y $d \\mid 2$: $\\pm1, \\pm2, \\pm3, \\pm6, \\pm\\tfrac12, \\pm\\tfrac32$. El denominador 4 no divide al coeficiente principal 2.'),
            mc('El grado mínimo de un polinomio con coeficientes enteros que tiene como ceros a $1$, $-3$, $2 - \\sqrt7$ y $3 + i$ es', ['$6$', '$3$', '$4$', '$5$'], 0, 'Con coeficientes enteros, $2 + \\sqrt7$ y $3 - i$ también son ceros: en total seis ceros, grado mínimo 6.'),
            mc('Si el polinomio $f(x) = x^3 - x$ tiene un cero en $x = 0$, ¿qué otros ceros tiene?', ['$\\pm1$', '$\\pm i$', '$\\pm 2i$', '$\\pm\\sqrt2$'], 0, '$x^3 - x = x(x^2 - 1) = x(x - 1)(x + 1)$.'),
            mc('En $f(x) = x(x - 1)^2(x - 4)^3$, la multiplicidad del cero $4$ es', ['$3$', '$1$', '$2$', '$6$'], 0, 'El factor $(x - 4)$ aparece tres veces: multiplicidad 3. En total hay $1 + 2 + 3 = 6$ ceros, el grado.'),
            mc('Para $f(x) = x^2 - 4$ se sabe que $f(-3) = 5$ y $f(3) = 5$. ¿Garantiza el teorema del valor intermedio una raíz en $(-3, 3)$?', ['No, porque $f(-3)$ y $f(3)$ no tienen signos opuestos', 'Sí, porque el polinomio es continuo', 'Sí, porque el polinomio tiene grado 2', 'No, porque el valor intermedio debe ser cero'], 0, 'El teorema asegura una raíz solo cuando hay cambio de signo. Aquí las raíces $\\pm2$ existen, pero el teorema no es quien lo garantiza.'),
          ],
        },
      ],
    },
    {
      world: 'racionales', title: 'Expresiones racionales y fracciones parciales',
      lessons: [
        {
          id: 'alg-25a', title: 'Dominio y simplificación',
          clip: { scenes: [
            sc(5, 'Una expresión racional es un cociente de polinomios. Su dominio excluye los valores que anulan el denominador.', { title: '$\\dfrac{x^2 - 9}{x^2 + x - 6}$', steps: ['$x^2 + x - 6 = (x + 3)(x - 2)$', '$x \\neq -3, \\; x \\neq 2$'] }),
            sc(5, 'Para simplificar, factoriza y cancela **factores** comunes.', { steps: ['$\\dfrac{(x - 3)(x + 3)}{(x + 3)(x - 2)}$', '$= \\dfrac{x - 3}{x - 2}, \\quad x \\neq -3$'] }),
            sc(5, 'En la gráfica, el factor cancelado deja un **hueco** en $x = -3$.', { viz: { type: 'graph', xr: [-6, 6], yr: [-4, 6], f: x => (x - 3) / (x - 2), holes: [[-3, 1.2]], draw: true } }),
            sc(4, 'Error típico: cancelar **términos** en lugar de factores.', { steps: ['$\\dfrac{x + 2}{x} \\neq 2$', '$\\dfrac{x + 2}{x} = 1 + \\dfrac{2}{x}$'] }),
          ] },
          ex: [
            mc('Simplifica $\\dfrac{x^2 - 9}{x^2 + x - 6}$', ['$\\dfrac{x - 3}{x - 2}$', '$\\dfrac{x + 3}{x - 2}$', '$\\dfrac{-9}{x - 6}$', '$\\dfrac{3}{2}$'], 0, 'Factoriza arriba y abajo y cancela $x + 3$.'),
            mc('¿Qué valores quedan excluidos del dominio de esa expresión?', ['$x = -3$ y $x = 2$', 'Solo $x = 3$', 'Solo $x = 2$', 'Ninguno'], 0, 'Los que anulan el denominador original $(x + 3)(x - 2)$.'),
            mc('¿Es correcto que $\\dfrac{x + 2}{x} = 2$?', ['No: solo se cancelan factores, no términos', 'Sí, siempre', 'Sí, si $x \\neq 0$', 'Solo si $x = 2$'], 0, 'Con $x = 1$: $\\tfrac{3}{1} = 3 \\neq 2$.'),
            mc('Simplifica $\\dfrac{2x + 4}{x^2 - 4}$', ['$\\dfrac{2}{x - 2}$', '$\\dfrac{2}{x + 2}$', '$\\dfrac{2x}{x^2}$', '$\\dfrac{1}{x - 2}$'], 0, '$\\dfrac{2(x + 2)}{(x + 2)(x - 2)}$.'),
          ],
        },
        {
          id: 'alg-25b', title: 'Operaciones con fracciones algebraicas',
          clip: { scenes: [
            sc(5, 'Multiplicar y dividir: factoriza todo y cancela.', { steps: ['$\\dfrac{P}{Q} \\cdot \\dfrac{R}{S} = \\dfrac{PR}{QS}$', '$\\dfrac{P/Q}{R/S} = \\dfrac{PS}{QR}$'] }),
            sc(6, 'Sumar y restar: usa el **mínimo común denominador**.', { steps: ['$\\dfrac{2}{x - 1} - \\dfrac{3}{x + 1} + \\dfrac{6}{x^2 - 1}$', '$= \\dfrac{2(x + 1) - 3(x - 1) + 6}{x^2 - 1}$', '$= \\dfrac{11 - x}{x^2 - 1}$'] }),
            sc(5, '**Fracción compleja**: multiplica arriba y abajo por el MCD de las fracciones pequeñas.', { steps: ['$\\dfrac{\\frac{1}{x} - \\frac{1}{a}}{x - a} = \\dfrac{a - x}{ax(x - a)}$', '$= -\\dfrac{1}{ax}$'] }),
          ] },
          ex: [
            mc('Efectúa $\\dfrac{2}{x - 1} - \\dfrac{3}{x + 1} + \\dfrac{6}{x^2 - 1}$', ['$\\dfrac{11 - x}{x^2 - 1}$', '$\\dfrac{5}{x^2 - 1}$', '$\\dfrac{x + 11}{x^2 - 1}$', '$\\dfrac{5}{x - 1}$'], 0, 'Numerador: $2x + 2 - 3x + 3 + 6 = 11 - x$.'),
            mc('$\\dfrac{x}{x + 1} \\cdot \\dfrac{x + 1}{x^2} = \\;?$', ['$\\dfrac{1}{x}$', '$x$', '$\\dfrac{x + 1}{x}$', '$1$'], 0, 'Se cancelan $x + 1$ y una $x$.'),
            mc('Simplifica $\\dfrac{\\frac{1}{x} - \\frac{1}{a}}{x - a}$', ['$-\\dfrac{1}{ax}$', '$\\dfrac{1}{ax}$', '$\\dfrac{a - x}{x - a}$', '$ax$'], 0, '$\\dfrac{a - x}{ax} \\cdot \\dfrac{1}{x - a} = -\\dfrac{1}{ax}$.'),
            mc('MCD de $\\dfrac{1}{x^2 - 4}$ y $\\dfrac{1}{x + 2}$', ['$(x - 2)(x + 2)$', '$(x + 2)^2$', '$(x^2 - 4)(x + 2)$', '$x - 2$'], 0, '$x^2 - 4 = (x - 2)(x + 2)$ ya contiene a $x + 2$.'),
          ],
        },
        {
          id: 'alg-101', title: 'Sistemas de ecuaciones lineales',
          // Libro UdeA §10.1–10.2. Pendiente: video y juegos p5.
          clip: { scenes: [
            sc(6, 'Un **sistema lineal** son varias ecuaciones de primer grado con las mismas incógnitas. Resolverlo es hallar los valores que cumplen **todas** a la vez.', { steps: ['$x + y = 4,\\quad 3x - 2y = 7$'] }),
            sc(7, 'Tres métodos para $2 \\times 2$: **sustitución** (despeja una incógnita y reemplaza), **igualación** (despeja la misma en ambas) y **reducción** (suma múltiplos para eliminar una).', { steps: ['Sustitución: $x = 4 - y \\Rightarrow 3(4 - y) - 2y = 7 \\Rightarrow y = 1,\\ x = 3$', 'Reducción: $5x + 6y = 20$ y $8x - 6y = -46$ se suman $\\Rightarrow 13x = -26$'] }),
            sc(6, 'Dos rectas pueden cortarse en **un punto** (solución única), ser **paralelas** (sin solución) o ser **la misma** (infinitas soluciones).', { steps: ['Sistemas equivalentes: intercambiar, multiplicar por $k \\ne 0$, sumar un múltiplo de otra'] }),
          ] },
          ex: [
            mc('La solución del sistema $x + y = 5$, $2x - y = 1$ es', ['$x = 2,\\ y = 3$', '$x = 1,\\ y = 4$', '$x = 3,\\ y = 2$', '$x = 4,\\ y = 1$'], 0, 'Sumando las ecuaciones se elimina $y$: $3x = 6$, $x = 2$, y entonces $y = 3$.'),
            mc('¿Cuál es el valor de $x$ en el sistema $5x + 4y = 10$, $2x - 2y = 4$?', ['$x = 2$', '$x = 1$', '$x = 0$', '$x = 3$'], 0, 'De la segunda, $x = y + 2$. Sustituyendo: $5(y + 2) + 4y = 10 \\Rightarrow 9y = 0$, así que $y = 0$ y $x = 2$.'),
            mc('¿Cuál sistema tiene como solución $x = 2$ y $y = 3$?', ['$x + y = 5,\\ 2x - y = 1$', '$x + y = 5,\\ 2x - y = 4$', '$x + y = 4,\\ 2x - y = 1$', '$x + y = 6,\\ 2x - y = 2$'], 0, 'Se reemplaza: $2 + 3 = 5$ y $2(2) - 3 = 1$. Las otras fallan en al menos una ecuación.'),
            num('Si $x + y = 10$ y $x - y = 4$, ¿cuánto vale $x$?', 7, 'Sumando: $2x = 14$, $x = 7$ (y $y = 3$).'),
            mc('La solución del sistema $x + y + z = 6$, $2x - y + z = 3$, $x + 2y - z = 2$ es', ['$x = 1,\\ y = 2,\\ z = 3$', '$x = 2,\\ y = 0,\\ z = 4$', '$x = 3,\\ y = 1,\\ z = 2$', '$x = 1,\\ y = 3,\\ z = 2$'], 0, 'Sumando la segunda y la tercera: $3x + y = 5$; de la primera, $z = 6 - x - y$, que en la segunda da $x - 2y = -3$. Resolviendo: $x = 1$, $y = 2$, $z = 3$.'),
            mc('Al resolver el sistema $x + 2y = 8$, $3x - 4y = 4$, su solución representa', ['Un punto', 'La misma recta', 'Dos rectas paralelas', 'Ninguna de las otras opciones'], 0, 'Las pendientes son distintas ($-\\tfrac12$ y $\\tfrac34$): las rectas se cortan en un único punto, $(4, 2)$.'),
            mc('Del sistema $x - y + 2z = 3$, $x + 2y - z = -3$, $2y - 2z = 1$ podemos afirmar que', ['no tiene soluciones', 'tiene solución única $x = 2, y = 3, z = 1$', 'tiene infinitas soluciones', 'tiene solución única $x = 0, y = -1, z = 1$'], 0, 'De la tercera, $y = z + \\tfrac12$; con la primera, $x = \\tfrac72 - z$. Al sustituir en la segunda queda $\\tfrac92 = -3$, imposible: el sistema es inconsistente.'),
          ],
        },
        {
          id: 'alg-102', title: 'Sistemas no lineales y fracciones parciales',
          // Libro UdeA §10.3–10.4. Pendiente: video y juegos p5.
          clip: { scenes: [
            sc(6, 'Un sistema **no lineal** $y = f(x)$, $y = g(x)$ se resuelve igualando: las soluciones son los **puntos de corte** de las dos gráficas.', { title: '$y = x^2$ y $y = 3x + 4$', viz: { type: 'graph', xr: [-3, 6], yr: [0, 20], f: x => x * x, points: [[4, 16, '(4, 16)'], [-1, 1, '(−1, 1)']] }, steps: ['$x^2 = 3x + 4 \\Rightarrow (x - 4)(x + 1) = 0$'] }),
            sc(6, 'Una fracción racional es **propia** si el grado del numerador es menor que el del denominador; si no, primero se divide.', { steps: ['$\\dfrac{x + 7}{x^2 - x - 6}$ es propia · $\\dfrac{x^3 - 6x^2 + 5x - 3}{x^2 - 1}$ no'] }),
            sc(7, '**Fracciones parciales**: se factoriza el denominador y se pone una constante por cada factor lineal (y $Bx + C$ por cada cuadrático irreducible); los factores repetidos llevan una fracción por cada potencia.', { steps: ['$\\dfrac{5x - 1}{(x + 1)(x - 2)} = \\dfrac{A}{x + 1} + \\dfrac{B}{x - 2}$', '$5x - 1 = A(x - 2) + B(x + 1) \\Rightarrow A = 2,\\ B = 3$'] }),
            sc(6, 'Con un factor cuadrático: $\\dfrac{x^2 + 1}{(x + 1)(x^2 + x + 1)} = \\dfrac{A}{x + 1} + \\dfrac{Bx + C}{x^2 + x + 1}$ y se iguala coeficiente a coeficiente.', { steps: ['$A + B = 1,\\ A + B + C = 0,\\ A + C = 1 \\Rightarrow A = 2,\\ B = -1,\\ C = -1$'] }),
          ] },
          ex: [
            mc('Las soluciones del sistema $y = x^2$, $y = x + 6$ son', ['$\\{(3, 9), (-2, 4)\\}$', '$\\{(3, 9)\\}$', '$\\{(2, 4), (-3, 9)\\}$', '$\\{(6, 36), (0, 0)\\}$'], 0, 'Igualando: $x^2 - x - 6 = 0 = (x - 3)(x + 2)$. Con $x = 3$, $y = 9$; con $x = -2$, $y = 4$.'),
            mc('¿Cuál es la descomposición en fracciones parciales de $\\dfrac{1}{(x - 1)(x + 2)}$?', ['$\\dfrac{A}{x - 1} + \\dfrac{B}{x + 2}$', '$\\dfrac{A}{x + 1} + \\dfrac{B}{x + 2}$', '$\\dfrac{A}{x - 1} + \\dfrac{B}{x - 2}$', '$\\dfrac{A}{x + 1} + \\dfrac{B}{x - 1}$'], 0, 'Cada factor lineal distinto del denominador aporta una fracción con constante arriba.'),
            mc('La descomposición de $\\dfrac{5}{(x - 2)(x + 3)}$ es', ['$\\dfrac{1}{x - 2} - \\dfrac{1}{x + 3}$', '$\\dfrac{1}{x - 2} + \\dfrac{1}{x + 3}$', '$\\dfrac{2}{x - 2} - \\dfrac{1}{x + 3}$', '$\\dfrac{5}{x - 2} - \\dfrac{5}{x + 3}$'], 0, '$5 = A(x + 3) + B(x - 2)$. Con $x = 2$: $5 = 5A$, $A = 1$; con $x = -3$: $5 = -5B$, $B = -1$.'),
            mc('¿Cómo se descompone $\\dfrac{5x^2 + 7x + 2}{(x + 1)(x^2 + 1)}$ en fracciones parciales?', ['$\\dfrac{A}{x + 1} + \\dfrac{Bx + C}{x^2 + 1}$', '$\\dfrac{A}{x + 1} + \\dfrac{B}{x^2 + 1}$', '$\\dfrac{A}{x + 1} + \\dfrac{B}{x + 1} + \\dfrac{C}{x^2 + 1}$', '$\\dfrac{A}{x^2 + 1} + \\dfrac{Bx}{x + 1}$'], 0, 'El factor $x^2 + 1$ es cuadrático irreducible: su numerador es de la forma $Bx + C$, no una constante.'),
            mc('Al descomponer en fracciones parciales $\\dfrac{x^2 - 11x + 6}{(x^3 - 2x^2 - 4x)^2}$, el número de constantes a determinar es', ['$6$', '$3$', '$4$', '$5$'], 0, 'El denominador es $x^2 (x^2 - 2x - 4)^2$: $x^2$ aporta 2 constantes y el cuadrático al cuadrado aporta $2 + 2 = 4$. Total 6.'),
            mc('Si el área y el perímetro de un triángulo rectángulo miden 30 cada una, sus lados son', ['$5, 12$ y $13$', '$3, 20$ y $7$', '$10, 6$ y $14$', '$9, 10$ y $11$'], 0, 'Los únicos que cumplen las dos: $\\tfrac{5 \\cdot 12}{2} = 30$ y $5 + 12 + 13 = 30$, con $5^2 + 12^2 = 13^2$.'),
            mc('Al descomponer $\\dfrac{1}{(x + k)(x - 1)} = \\dfrac{A}{x + k} + \\dfrac{B}{x - 1}$, los valores de $A$ y $B$ en función de $k$ son', ['$A = \\dfrac{-1}{k + 1},\\ B = \\dfrac{1}{k + 1}$', '$A = \\dfrac{1}{k + 1},\\ B = \\dfrac{1}{k + 1}$', '$A = \\dfrac{-1}{1 - k},\\ B = \\dfrac{1}{1 - k}$', '$A = 1 - k,\\ B = \\dfrac{1 - k}{k}$'], 0, '$1 = A(x - 1) + B(x + k)$. Con $x = 1$: $B = \\tfrac{1}{1 + k}$; con $x = -k$: $A = \\tfrac{1}{-k - 1} = \\tfrac{-1}{k + 1}$.'),
          ],
        },
      ],
    },
    {
      world: 'exp-log', title: 'Funciones exponenciales y logarítmicas',
      lessons: [
        {
          id: 'alg-71', title: 'Función exponencial',
          // Libro UdeA §7.1–7.2. Pendiente: video y juegos p5.
          clip: { scenes: [
            sc(6, 'La **función exponencial** $f(x) = a^x$ ($a > 0$, $a \\ne 1$) tiene dominio $\\mathbb{R}$ y rango $(0, \\infty)$: nunca toca el eje $x$.', { title: '$f(x) = 2^x$', viz: { type: 'graph', xr: [-3, 3], yr: [0, 8], f: x => 2 ** x, points: [[0, 1, '(0, 1)'], [2, 4, '(2, 4)'], [-1, 0.5, '(−1, 0.5)']] } }),
            sc(6, 'Si $a > 1$ **crece**; si $0 < a < 1$ **decrece**. El eje $x$ es una **asíntota horizontal**.', { steps: ['$2^x$: $\\tfrac18, \\tfrac14, \\tfrac12, 1, 2, 4, 8$', '$(\\tfrac12)^x$: la misma lista al revés'] }),
            sc(6, 'El número $e \\approx 2.71828$ es el límite de $(1 + \\tfrac1n)^n$. $f(x) = e^x$ es la exponencial **natural**, la de los crecimientos continuos.', { steps: ['$P(t) = P_0\\,e^{kt}$ modela poblaciones y desintegración'] }),
            sc(6, 'Como la exponencial es biunívoca, para resolver $a^p = a^q$ basta igualar exponentes.', { steps: ['$3^{2x} = 81 = 3^4 \\Rightarrow 2x = 4 \\Rightarrow x = 2$', '$4^{x + 1} = 64 = 4^3 \\Rightarrow x = 2$'] }),
          ] },
          ex: [
            num('Si $f(x) = 3^x$, ¿cuál es el valor de $f(2)$?', 9, '$3^2 = 9$.'),
            mc('¿Cuál es el dominio de la función exponencial $f(x) = e^x$?', ['$(-\\infty, \\infty)$', '$(0, \\infty)$', '$(-\\infty, 0)$', '$[0, \\infty)$'], 0, 'Se puede elevar $e$ a cualquier real, positivo, negativo o cero.'),
            mc('¿Cuál es el rango de la función $f(x) = 2^x$?', ['$(0, \\infty)$', '$(-\\infty, \\infty)$', '$[0, 1]$', '$[-1, 1]$'], 0, 'Una potencia de base positiva siempre es positiva y puede ser tan grande o tan cercana a 0 como se quiera, pero nunca 0.'),
            mc('Resuelve la ecuación exponencial $3^{2x} = 81$', ['$x = 2$', '$x = 1$', '$x = 4$', '$x = 3$'], 0, '$81 = 3^4$, así que $2x = 4$ y $x = 2$.'),
            num('Resuelve $2^{x - 1} = 8$', 4, '$8 = 2^3$, entonces $x - 1 = 3$ y $x = 4$.'),
            mc('Resuelve la ecuación $4^{x + 1} = 64$', ['$x = 2$', '$x = 1$', '$x = 3$', '$x = 4$'], 0, '$64 = 4^3$: $x + 1 = 3$, $x = 2$.'),
            mc('Una población de hormigas era de 3000 en el año 2000 y crece de forma continua al 6 % anual, $P(t) = 3000\\,e^{0.06t}$. ¿Cuántas había en 2018?', ['$\\approx 8834$', '$\\approx 1833$', '$\\approx 32400$', '$\\approx 18834$'], 0, 'Con $t = 18$: $e^{0.06 \\cdot 18} = e^{1.08} \\approx 2.945$ y $3000 \\cdot 2.945 \\approx 8834$.'),
          ],
        },
        {
          id: 'alg-13b', title: 'Interés simple y compuesto',
          // Tras la función exponencial (spec 2026-11-11-razones-desde-cero): M = C(1 + r)^n es una exponencial en n.
          // Clase 4 (video/clase_interes_sc): escenas de respaldo hasta enlazar el video de Bunny (bunny + duration).
          clip: { scenes: [
            sc(6, 'El **interés** es lo que gana el dinero prestado; el **monto** es capital más interés.', { title: '$M = C + I$', steps: ['$C$ capital · $r$ tasa por periodo · $t$ periodos', '500.000 al 2 % mensual: $I_{\\text{mes}} = 500\\,000 \\cdot 0.02 = 10\\,000$'] }),
            sc(6, 'Interés **simple**: siempre sobre el capital inicial, cada periodo paga lo mismo. Crece en línea recta.', { title: '$I = C\\,r\\,t \\qquad M = C\\,(1 + r\\,t)$', steps: ['1.200.000 al 1.5 % mensual, 8 meses: $I = 144\\,000$', '$M = 1\\,200\\,000 \\cdot 1.12 = 1\\,344\\,000$'] }),
            sc(7, 'Interés **compuesto**: el interés se suma al capital y también gana interés. Crece en curva.', { title: '$M = C\\,(1 + r)^n$', steps: ['500.000 al 2 % mensual, 3 meses: $500\\,000 \\cdot 1.02^3 = 530\\,604$', '1.000.000 al 10 % anual, 10 años: simple 2.000.000 · compuesto 2.593.742'], viz: { type: 'graph', xr: [0, 10], yr: [0, 1.8], f: t => 1.1 ** t - 1, points: [[10, 1.59, 'compuesto 1.59']] } }),
          ] },
          ex: [
            play('cobra-intereses', 'Cobra mes a mes hasta juntar 180.000 pesos de interés', { capital: 1500000, rate: 0.01, target: 180000, months: 18 },
              'Con interés simple cada mes paga lo mismo: $1\\,500\\,000 \\cdot 0.01 = 15\\,000$. Para juntar $180\\,000$ hacen falta $180\\,000 / 15\\,000 = 12$ meses: $I = C\\,r\\,t$.',
              { hint: 'Con interés simple cada mes paga lo mismo. Calcula cuánto paga un mes y cuántos meses hacen falta para juntar la meta.' }),
            play('crece-planta', 'Haz crecer las plantas de los meses 2 y 3 según el tipo de interés', {
              rounds: [
                { kind: 'simple', C: 400, M1: 430, step: 1 }, { kind: 'compuesto', C: 500, M1: 600, step: 1 },
                { kind: 'compuesto', C: 1000, M1: 1100, step: 1 }, { kind: 'simple', C: 250, M1: 270, step: 1 },
              ],
            }, 'Con interés **simple** el monto sube siempre lo mismo (lo del primer mes): $400 \\to 430 \\to 460 \\to 490$. Con **compuesto** se multiplica siempre por el mismo factor: de 500 a 600 es $\\times 1.2$, así que $600 \\cdot 1.2 = 720$ y $720 \\cdot 1.2 = 864$; de 1.000 a 1.100 es $\\times 1.1$: $1\\,210$ y $1\\,331$. El compuesto crece cada vez más porque el interés también gana interés.',
              { hint: 'Mira cuánto creció la planta del mes 0 al mes 1. Si el interés es simple, súmale eso mismo cada mes. Si es compuesto, averigua por cuánto se multiplicó y multiplica otra vez por ese número.' }),
            play('carrera-interes', 'Encuentra el primer mes en que el compuesto le saca más de 120.000 al simple', { capital: 3000000, rate: 0.02, months: 24, gap: 120000 },
              'Simple: $M = 3\\,000\\,000(1 + 0.02n)$. Compuesto: $M = 3\\,000\\,000(1.02)^n$. La ventaja crece cada mes: en el 14 es $\\approx 118\\,400$ y en el 15 ya es $\\approx 137\\,600$.',
              { hint: 'Calcula los dos montos mes a mes y réstalos. La diferencia empieza en 0 y crece cada mes: busca el primer mes en que pasa de 120.000.' }),
            play('ajusta-capital', 'Fija el capital que, al 3 % mensual compuesto, deja 1.125.509 en 4 meses', { rate: 0.03, periods: 4, target: 1125509, step: 50000, max: 2000000, tol: 1 },
              'Se despeja el capital de $M = C(1 + r)^n$: $C = \\dfrac{1\\,125\\,509}{1.03^4} = \\dfrac{1\\,125\\,509}{1.12551} \\approx 1\\,000\\,000$.',
              { hint: 'Despeja $C$ de $M = C(1 + r)^n$: divide el monto entre el factor elevado al número de meses.' }),
            play('mejor-oferta', 'Lleva el carrito al banco donde el millón queda convertido en más dinero', {
              prefer: 'high', noun: 'Banco',
              rounds: [
                { price: 1000000, a: { label: '1.2 % mensual simple, 10 meses', changes: [12] }, b: { label: '1 % mensual compuesto, 10 meses', changes: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] } },
                { price: 1000000, a: { label: '8 % anual simple, 5 años', changes: [40] }, b: { label: '7 % anual compuesto, 5 años', changes: [7, 7, 7, 7, 7] } },
                { price: 1000000, a: { label: '2 % mensual compuesto, 6 meses', changes: [2, 2, 2, 2, 2, 2] }, b: { label: '12.5 % semestral simple', changes: [12.5] } },
              ],
            }, 'Se comparan los montos. Ronda 1: simple $1.12 \\Rightarrow 1\\,120\\,000$ contra $1.01^{10} = 1.1046 \\Rightarrow 1\\,104\\,622$: gana el simple. Ronda 2: $1.40 \\Rightarrow 1\\,400\\,000$ contra $1.07^5 = 1.4026 \\Rightarrow 1\\,402\\,552$: gana el compuesto. Ronda 3: $1.02^6 = 1.1262 \\Rightarrow 1\\,126\\,162$ contra $1\\,125\\,000$: gana el compuesto por poco. La tasa y el plazo pesan más que el tipo de interés.',
              { hint: 'Calcula el monto final de cada banco: el simple suma tasa × periodos una sola vez; el compuesto multiplica por el factor cada periodo. A veces gana el simple, si su tasa es bastante más alta.' }),
            play('alcancias-gemelas', 'Elige la tasa simple que llena la alcancía igual que el compuesto', {
              tol: 0.06, max: 40,
              rounds: [{ C: 1000, r: 10, n: 2 }, { C: 1000, r: 20, n: 2 }, { C: 2000, r: 10, n: 3 }],
            }, 'Con la misma tasa el compuesto siempre gana desde el segundo periodo, porque el interés también gana interés. Para empatar, la tasa simple debe ser mayor: $\\dfrac{(1 + r)^n - 1}{n}$. Al $10\\%$ en 2 periodos, $1.1^2 = 1.21$: hace falta $10.5\\%$ simple. Al $20\\%$, $1.2^2 = 1.44$: hace falta $22\\%$ (duplicar la tasa no duplicó la ganancia: de $21\\%$ pasó a $44\\%$). Al $10\\%$ en 3 periodos, $1.1^3 = 1.331$: unos $11.03\\%$.',
              { hint: 'Calcula cuánto gana en total la alcancía compuesta (multiplicando por el factor cada periodo) y reparte esa ganancia en partes iguales entre los periodos: eso es lo que debe ganar la simple en cada uno.' }),
          ],
        },
        {
          id: 'alg-72', title: 'Logaritmos y sus propiedades',
          // Libro UdeA §7.3–7.4. Pendiente: video y juegos p5.
          clip: { scenes: [
            sc(6, 'El **logaritmo** es la inversa de la exponencial: $y = \\log_a x$ si y solo si $x = a^y$. Pregunta «¿a qué exponente elevo $a$ para obtener $x$?».', { steps: ['$\\log_2 8 = 3$ porque $2^3 = 8$', 'Dominio $(0, \\infty)$ · rango $\\mathbb{R}$'] }),
            sc(6, '**Propiedades**: el logaritmo convierte productos en sumas, cocientes en restas y potencias en productos.', { steps: ['$\\log_a(xy) = \\log_a x + \\log_a y \\qquad \\log_a \\tfrac{x}{y} = \\log_a x - \\log_a y$', '$\\log_a x^b = b \\log_a x \\qquad \\log_a 1 = 0 \\qquad \\log_a a = 1$'] }),
            sc(5, 'Dos bases famosas: $\\ln x = \\log_e x$ (natural) y $\\log x = \\log_{10} x$ (común). Cambio de base: $\\log_a x = \\dfrac{\\log_c x}{\\log_c a}$.', { steps: ['$\\log_3 x + \\log_4 x = 4 \\Rightarrow \\ln x\\left(\\tfrac{1}{\\ln 3} + \\tfrac{1}{\\ln 4}\\right) = 4$'] }),
            sc(6, 'Para resolver ecuaciones: junta los logaritmos en uno solo y pasa a forma exponencial. **Comprueba** que las soluciones estén en el dominio.', { steps: ['$\\log x + \\log(x + 15) = 2 \\Rightarrow x(x + 15) = 100 \\Rightarrow x = 5$ (el $-20$ no sirve)'] }),
          ] },
          ex: [
            mc('¿Cuál es el dominio de la función $f(x) = \\log(x)$?', ['$(0, \\infty)$', '$(-\\infty, 0)$', '$[0, \\infty)$', '$(-\\infty, \\infty)$'], 0, 'Solo los positivos tienen logaritmo: ninguna potencia de 10 da 0 ni un negativo.'),
            num('Si $f(x) = \\log_2(x)$, ¿cuál es el valor de $f(8)$?', 3, '$2^3 = 8$, así que $\\log_2 8 = 3$.'),
            mc('Si $\\log_a(b) = c$, ¿cómo se expresa en forma exponencial?', ['$a^c = b$', '$a = b^c$', '$b^a = c$', '$c = a^b$'], 0, 'El logaritmo es el exponente: la base $a$ elevada al resultado $c$ da el argumento $b$.'),
            num('Resuelve $\\log_2(x) = 3$', 8, 'En forma exponencial: $x = 2^3 = 8$.'),
            mc('Resuelve $\\log_3(x) + \\log_3(4) = 2$', ['$x = \\tfrac94$', '$x = 5$', '$x = 8$', '$x = 3$'], 0, 'Se juntan: $\\log_3(4x) = 2$, luego $4x = 9$ y $x = \\tfrac94$.'),
            num('Si $\\log_5(a) = 2$, ¿cuál es el valor de $\\log_5(a^3)$?', 6, 'La potencia sale como factor: $\\log_5 a^3 = 3 \\log_5 a = 3 \\cdot 2 = 6$.'),
            mc('Si $\\log_b(x) = p$, ¿cuál es $\\log_b\\!\\left(\\dfrac1x\\right)$?', ['$-p$', '$p$', '$\\tfrac1p$', '$p + 1$'], 0, '$\\log_b x^{-1} = -\\log_b x = -p$.'),
            mc('Una sustancia radiactiva tiene vida media de 40 minutos. Si hay 30 mg al inicio, a los 50 minutos quedan', ['$\\approx 12.613$ mg', '$\\approx 17.65$ mg', '$\\approx 10.56$ mg', '$\\approx 22.021$ mg'], 0, 'Cada 40 min se reduce a la mitad: $30 \\cdot (\\tfrac12)^{50/40} = 30 \\cdot 2^{-1.25} \\approx 30 \\cdot 0.4204 \\approx 12.613$ mg.'),
          ],
        },
        {
          id: 'alg-73', title: 'Ecuaciones exponenciales y logarítmicas',
          // Cronograma 2026-2, clase 19 (libro UdeA §7.5). Video: video/clase_ecuaciones_exp_log (Clase 13),
          // entregado; falta su ID de Bunny (clip.bunny + duration).
          // Spec: docs/superpowers/specs/2026-11-07-cuadratico-y-ecuaciones-exp-log-design.md
          clip: { scenes: [
            sc(6, 'Una **ecuación exponencial** tiene la incógnita en el exponente. Si los dos lados se escriben con la **misma base**, basta igualar los exponentes.', { steps: ['$2^{x+3} = 4^{x} = 2^{2x}$', '$x + 3 = 2x \\Rightarrow x = 3$'] }),
            sc(6, 'Si las bases no se pueden igualar, se **toma logaritmo** a los dos lados: el exponente baja como factor.', { steps: ['$5^x = 12 \\Rightarrow x \\ln 5 = \\ln 12$', '$x = \\dfrac{\\ln 12}{\\ln 5} \\approx 1.544$'] }),
            sc(6, 'En una **ecuación logarítmica** se juntan los logaritmos en uno solo con las propiedades y se pasa a forma exponencial.', { steps: ['$\\log_6 x + \\log_6(x + 5) = 2 \\Rightarrow \\log_6[x(x + 5)] = 2$', '$x^2 + 5x = 6^2 \\Rightarrow (x + 9)(x - 4) = 0$'] }),
            sc(6, '**Comprueba siempre** el dominio: el logaritmo solo acepta números positivos. Con $x = -9$ aparece $\\log_6(-9)$, que no existe: es una **solución extraña**. La única solución es $x = 4$.', { steps: ['$x = 4$: $\\log_6 4 + \\log_6 9 = \\log_6 36 = 2$ ✓'] }),
            sc(5, 'Aplicación: con interés continuo $A = Pe^{rt}$. Para saber cuándo se triplica un capital: $e^{rt} = 3 \\Rightarrow t = \\dfrac{\\ln 3}{r}$.', { steps: ['Al 5 %: $t = \\tfrac{\\ln 3}{0.05} \\approx 22$ años'] }),
          ] },
          ex: [
            play('balanza-exponencial', 'Mueve $x$ hasta que la balanza quede en **equilibrio**', {
              rounds: [
                { tex: '9^{x} = 27^{x-1}', txt: '9ˣ = 27ˣ⁻¹', L: x => 9 ** x, R: x => 27 ** (x - 1), x: 3 },
                { tex: '(\\tfrac12)^{x} = 4^{x-3}', txt: '(½)ˣ = 4ˣ⁻³', L: x => 0.5 ** x, R: x => 4 ** (x - 3), x: 2 },
                { tex: '4^{x} = 8', txt: '4ˣ = 8', L: x => 4 ** x, R: () => 8, x: 1.5 },
              ],
            }, '$9^x = 27^{x-1}$ es $3^{2x} = 3^{3x-3}$: $x = 3$. $(\\tfrac12)^x = 4^{x-3}$ es $2^{-x} = 2^{2x-6}$: $x = 2$. $4^x = 8$ es $2^{2x} = 2^3$: $x = \\tfrac32$.',
            { hint: 'Escribe los dos lados como potencias de la misma base (9 y 27 son potencias de 3; ½, 4 y 8 son potencias de 2) e iguala los exponentes. La balanza te dice qué lado pesa más.' }),
            play('balanza-exponencial', 'Equilibra la balanza. Ojo: para algunos $x$ un platillo **no existe**', {
              rounds: [
                { tex: '\\log_2(x + 6) = \\log_2 x + 2', txt: 'log₂(x + 6) = log₂x + 2', L: x => Math.log2(x + 6), R: x => Math.log2(x) + 2, x: 2 },
                { tex: '\\log_3 x + \\log_3(x - 8) = 2', txt: 'log₃x + log₃(x − 8) = 2', L: x => (Math.log(x) + Math.log(x - 8)) / Math.log(3), R: () => 2, x: 9, extra: -1, min: -4, max: 12, step: 1 },
                { tex: '\\log(x + 3) + \\log x = 1', txt: 'log(x + 3) + log x = 1', L: x => Math.log10(x + 3) + Math.log10(x), R: () => 1, x: 2, extra: -5, min: -6 },
              ],
            }, '$\\log_2\\tfrac{x + 6}{x} = 2 \\Rightarrow x + 6 = 4x \\Rightarrow x = 2$. $\\log_3[x(x - 8)] = 2 \\Rightarrow x^2 - 8x - 9 = 0$: $x = 9$ o $x = -1$, pero $\\log_3(-1)$ no existe. $\\log[x(x + 3)] = 1 \\Rightarrow x^2 + 3x - 10 = 0$: $x = 2$; el $-5$ es extraño.',
            { hint: 'Junta los logaritmos en uno solo, pasa a forma exponencial y resuelve. Antes de aceptar un valor, revisa que lo que está dentro de cada logaritmo sea positivo: si no, la balanza se pone roja.' }),
            play('ordena-terminos', 'Ordena los pasos para resolver $3 \\cdot 2^{x} - 5 = 43$', { tex: '3 \\cdot 2^{x} - 5 = 43', chips: ['3 · 2ˣ = 48', '2ˣ = 16', '2ˣ = 2⁴', 'x = 4', '6ˣ = 48', '2ˣ = 38/3'], order: [0, 1, 2, 3], sep: '⇒' },
              'Se despeja la potencia: sumar 5 da $3 \\cdot 2^x = 48$, dividir entre 3 da $2^x = 16 = 2^4$, y $x = 4$. Pegar el 3 a la base ($6^x$) es un error: el 3 multiplica a la potencia, no a la base.',
              { hint: 'Primero despeja la potencia como si fuera una incógnita cualquiera: deshaz la resta y después la multiplicación. El 3 no se puede pegar a la base 2.' }),
            num('Resuelve $4^x = 30$ con logaritmos (redondea a dos decimales)', 2.45,
              '$x \\ln 4 = \\ln 30 \\Rightarrow x = \\dfrac{\\ln 30}{\\ln 4} \\approx \\dfrac{3.401}{1.386} \\approx 2.45$. Tiene sentido: $4^2 = 16$ y $4^3 = 64$.',
              { tol: 0.01, prefix: '$x \\approx$', hint: 'Toma logaritmo natural a los dos lados para que el exponente baje como factor, y despeja x dividiendo.' }),
            num('Un capital crece con interés continuo del 4 % anual: $A = Pe^{0.04t}$. ¿En cuántos años se **duplica**? (dos decimales)', 17.33,
              'Duplicarse es $A = 2P$: $e^{0.04t} = 2 \\Rightarrow 0.04t = \\ln 2 \\Rightarrow t = \\dfrac{0.6931}{0.04} \\approx 17.33$ años.',
              { tol: 0.05, suffix: 'años', hint: 'Duplicarse significa que A = 2P, así que el capital P se cancela. Toma ln a los dos lados y despeja t.' }),
          ],
        },
      ],
    },
  ],
};

// ---------- Evaluaciones de fin de unidad (spec 2026-11-12-evaluaciones-algebra-u1-u3) ----------
// Cada pregunta dice qué lección evalúa (lesson) y qué repasar si se falla (review). Juegos propios de las
// evaluaciones: laberinto-valor, domino-equivalencias, piramide-numerica y detective-pasos.
(() => {
  const unit = w => COURSE_ALGEBRA.units.find(u => u.world === w);
  const cells = list => list.map(([t, ok]) => ({ t, ok }));
  const tile = (a, av, b, bv) => ({ a, av, b, bv });
  const k = (t, v) => ({ t, v });

  // Jefe final de la Pradera de Venn (spec 2026-11-14-jefe-final-pradera): un nodo propio al final del camino, antes de
  // la evaluación. No es una lección (no cuenta en el avance del mundo): es una batalla por turnos, sin reloj, con lo
  // visto en alg-0a (pertenencia y notación), alg-0b (tipos y relaciones) y alg-0c (operaciones).
  unit('conjuntos').boss = {
    id: 'jefe-alg-0', title: 'El Guardián de los Conjuntos',
    clip: { scenes: [
      sc(5, 'Al cierre del mundo espera el **Guardián de los Conjuntos**. Solo deja pasar a quien hable su idioma: pertenencia, relaciones y operaciones.', { title: 'Jefe final' }),
      sc(5, 'Aquí no gana el más rápido, sino el que **piensa**: arma el conjunto que pide y ataca. Tienes todo el tiempo. Los dos puntos se leen «tal que».', { steps: ['Fase 1: pertenencia', 'Fase 2: relaciones', 'Fase 3: operaciones'] }),
    ] },
    ex: [
      play('jefe-venn', 'Vence al Guardián: en cada turno arma en el diagrama **el conjunto que pide** y toca «¡Atacar!»', {
        rounds: [
          { title: 'Fase 1 · Pertenencia', mode: 'pick', zones: { a: [1, 2], ab: [4], b: [3, 6], out: [5] }, orders: [
            { say: '{ x : x ∈ A }', pick: (x, a) => a, yes: 'Los que están dentro del círculo A' },
            { say: '{ x ∈ U : x ∉ B }', pick: (x, a, b) => !b, yes: 'Todo lo del universo que queda fuera de B' },
            { say: '{ x ∈ U : x es par y x > 2 }', pick: x => x % 2 === 0 && x > 2, yes: 'Manda la condición, no los círculos' },
          ] },
          { title: 'Fase 2 · Relaciones', mode: 'move', zones: { a: [1, 2], ab: [3], b: [4, 5], out: [6] }, orders: [
            { say: 'A y B sean disjuntos (ninguno vacío)', check: (A, B) => A.length > 0 && B.length > 0 && !A.some(x => B.includes(x)),
              sample: { a: [1, 2], ab: [], b: [4, 5, 3], out: [6] }, no: (A, B) => (A.length && B.length ? 'Disjuntos: no comparten ningún elemento' : 'Ninguno de los dos puede quedar vacío'), yes: 'Nada en común: A ∩ B = ∅' },
            { say: 'A ⊆ B, con A no vacío', check: (A, B) => A.length > 0 && A.every(x => B.includes(x)),
              sample: { a: [], ab: [3, 1, 2], b: [4, 5], out: [6] }, no: A => (A.length ? 'Subconjunto: todo elemento de A debe estar en B' : 'A no puede quedar vacío'), yes: 'Todo lo de A está también en B' },
            { say: 'A = B, con dos elementos', check: (A, B) => A.length === 2 && B.length === 2 && A.every(x => B.includes(x)),
              sample: { a: [], ab: [3, 1], b: [], out: [6, 2, 4, 5] }, no: 'Iguales: los mismos elementos, y que sean dos', yes: 'Mismos elementos: son el mismo conjunto' },
            { say: 'A sea unitario y B sea vacío', check: (A, B) => A.length === 1 && B.length === 0,
              sample: { a: [1], ab: [], b: [], out: [6, 2, 3, 4, 5] }, no: 'Unitario: un solo elemento. Vacío: ninguno', yes: 'A tiene un elemento y B ninguno: B = ∅' },
          ] },
          { title: 'Fase 3 · Operaciones', mode: 'pick', zones: { a: [1, 5], ab: [2, 6], b: [3], out: [4] }, orders: [
            { say: 'A ∩ B', pick: (x, a, b) => a && b, yes: 'Lo común: están en A y en B' },
            { say: 'A − B', pick: (x, a, b) => a && !b, yes: 'Los de A, pero no los de B' },
            { say: '(A ∪ B)ᶜ', pick: (x, a, b) => !(a || b), yes: 'Lo que no está ni en A ni en B' },
            { say: '(A − B) ∩ B', pick: (x, a, b) => a && !b && b, yes: 'A − B no tiene nada de B: la intersección es ∅' },
          ] },
        ],
      }, 'El Guardián pide de todo lo del mundo: **pertenencia** ($x \\in A$, $x \\notin B$ y conjuntos por comprensión), **relaciones** (disjuntos si $A \\cap B = \\varnothing$; $A \\subseteq B$ si todo elemento de $A$ está en $B$; iguales si tienen los mismos elementos; unitario y vacío) y **operaciones** ($A \\cap B$, $A - B$, el complemento). Cuando ningún elemento cumple, la respuesta es $\\varnothing$: se ataca sin elegir ninguno.',
        { hint: 'No hay reloj: lee la orden símbolo por símbolo. En las fases de tocar, pregúntate por cada número si cumple la condición. En la de arrastrar, piensa primero qué debe pasar con la zona del medio. Y recuerda que un conjunto puede no tener elementos.' }),
    ],
  };

  unit('conjuntos').exam = {
    id: 'exam-alg-0', title: 'Conjuntos', minutes: 10,
    items: [
      { lesson: 'alg-0a', review: 'Un elemento pertenece ($\\in$) al conjunto; $\\{M\\}$ es un conjunto, no un elemento. El orden no cambia un conjunto, y $n(A)$ cuenta sus elementos.',
        ex: play('laberinto-valor', 'Sea $A = \\{M, A, R\\}$, las letras de MAR. Cruza el laberinto pisando solo **afirmaciones verdaderas**.', { rule: 'Pisa solo lo verdadero (A = {M, A, R})', rounds: [{ cols: 3, start: 0, end: 11, cells: cells([
          ['M ∈ A', true], ['O ∈ A', false], ['n(A) = 4', false],
          ['R ∈ A', true], ['E ∉ A', true], ['A = {A, R, M}', true],
          ['{M} ∈ A', false], ['R ∉ A', false], ['n(A) = 3', true],
          ['A = {M, R}', false], ['A ∈ A', true], ['A = {R, M, A}', true]]) }] },
        'Son verdaderas: $M \\in A$, $R \\in A$, $E \\notin A$, la letra $A \\in A$, $n(A) = 3$ y que $A$ es igual a $\\{A, R, M\\}$ y a $\\{R, M, A\\}$: el orden no importa. $\\{M\\} \\in A$ es falsa porque $\\{M\\}$ es un conjunto, no una letra de $A$.',
        { hint: 'Antes de cada casilla, mira si habla de un elemento (una letra) o de un conjunto (entre llaves).' }) },
      { lesson: 'alg-0a', review: 'Un conjunto se puede escribir por comprensión (una descripción) o por extensión (la lista de sus elementos, sin repetir).',
        ex: play('domino-equivalencias', 'Encadena fichas uniendo una **descripción** del conjunto con su **lista de elementos** (o al revés): cada ficha empieza con el mismo conjunto con que terminó la anterior.', { rounds: [{
          start: k('Vocales', 'V'), end: k('Letras de PERA', 'PERA'), need: 3, tiles: [
            tile('{A, E, I, O, U}', 'V', 'Letras de LUNA', 'LUNA'), tile('{L, U, N, A}', 'LUNA', 'Letras de NATA', 'NAT'),
            tile('{N, A, T}', 'NAT', '{P, E, R, A}', 'PERA'), tile('{S, O, L}', 'SOL', '{N, A}', 'NA'),
            tile('{A, E, I}', 'AEI', 'Letras de TAN', 'NAT')] }] },
        'Las vocales son $\\{A, E, I, O, U\\}$; las letras de LUNA son $\\{L, U, N, A\\}$; las de NATA son $\\{N, A, T\\}$ (la $A$ no se repite) y las de PERA, $\\{P, E, R, A\\}$. Trampas: $\\{N, A\\}$ no son todas las letras de NATA, y $\\{A, E, I\\}$ no son todas las vocales.',
        { hint: 'Para cada palabra, escribe sus letras sin repetir; el orden no importa.' }) },
      { lesson: 'alg-0b', review: '$X \\subseteq B$ si **todos** los elementos de $X$ están en $B$. El vacío y el mismo $B$ también son subconjuntos; una letra suelta no es un conjunto.',
        ex: play('laberinto-valor', 'Sea $B = \\{a, b, c, d\\}$. Cruza pisando solo los **subconjuntos de $B$**.', { rule: 'Pisa solo subconjuntos de B = {a, b, c, d}', rounds: [{ cols: 4, start: 0, end: 15, cells: cells([
          ['{a}', true], ['∅', true], ['{e}', false], ['{a, e}', false],
          ['a', false], ['{a, b}', true], ['{{a}}', false], ['{c}', true],
          ['{a, b, c, d, e}', false], ['B', true], ['{b, d}', true], ['{x}', false],
          ['{f, a}', false], ['{d, c}', true], ['{b, c, d}', true], ['{d}', true]]) }] },
        'Un camino posible: $\\{a\\}$, $\\varnothing$, $\\{a, b\\}$, $B$, $\\{b, d\\}$ (o $\\{d, c\\}$), $\\{b, c, d\\}$ y $\\{d\\}$: todos sus elementos están en $B$. Trampas: $a$ es un elemento (no un conjunto), $\\{\\{a\\}\\}$ tiene como elemento al conjunto $\\{a\\}$, y los que traen $e$, $f$ o $x$ se salen de $B$.',
        { hint: 'Revisa cada casilla elemento por elemento: basta uno que no esté en $B$ para que no sea subconjunto.' }) },
      { lesson: 'alg-0b', review: 'Cada elemento nuevo duplica la cantidad de subconjuntos, porque puede estar o no estar en cada uno de los que ya había.',
        ex: num('¿Cuántos subconjuntos tiene el conjunto de las letras de la palabra PLATO (contando el vacío y el conjunto completo)?', 32,
          'Las letras de PLATO son $\\{P, L, A, T, O\\}$: $5$ elementos. Cada uno puede estar o no estar, así que cada elemento duplica la cuenta: $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$ subconjuntos.',
          { hint: 'Primero arma el conjunto sin letras repetidas y cuenta sus elementos; cada elemento puede estar o no estar en un subconjunto.' }) },
      { lesson: 'alg-0c', review: '$A - B$ deja lo que está en $A$ y **no** en $B$. Y para contar $A \\cup B$ hay que restar los del medio: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.',
        ex: play('detective-pasos', 'Cada solución tiene **un paso equivocado**. Encuéntralo y corrígelo.', { rounds: [
          { title: 'A = {p, q, r, s}, B = {r, s, t, u}', steps: ['A ∪ B = {p, q, r, s, t, u}', 'A ∩ B = {r, s}', 'A − B = {p, q, t, u}', 'n(A − B) = 4'], wrong: 2,
            fixes: ['A − B = {p, q}', 'A − B = {t, u}', 'A − B = {p, q, t, u}', 'A − B = {r, s}'], fix: 0 },
          { title: '15 leen, 11 dibujan y 4 hacen las dos cosas', steps: ['n(L) = 15, n(D) = 11', 'n(L ∩ D) = 4', 'n(L ∪ D) = 15 + 11', 'n(L ∪ D) = 26 personas'], wrong: 2,
            fixes: ['n(L ∪ D) = 15 + 11 − 4', 'n(L ∪ D) = 15 − 11 + 4', 'n(L ∪ D) = 15 + 11 + 4', 'n(L ∪ D) = 15 · 11'], fix: 0 }] },
        'En la primera, $t$ y $u$ no están en $A$, así que $A - B = \\{p, q\\}$ y $n(A - B) = 2$. En la segunda, los $4$ que hacen las dos cosas se contaron dos veces: $n(L \\cup D) = 15 + 11 - 4 = 22$.',
        { hint: 'Comprueba cada línea con la definición de la operación, y en los conteos pregúntate si alguien quedó contado dos veces.' }) },
      { lesson: 'alg-0c', review: 'Unión: lo de los dos; intersección: lo común; diferencia $A - B$: lo de $A$ que no está en $B$; diferencia simétrica: lo que está en uno solo; complemento: lo de $U$ que falta.',
        ex: play('domino-equivalencias', 'Con $U = \\{a, b, c, d, e\\}$, $A = \\{a, b, c\\}$ y $B = \\{b, c, d\\}$: encadena cada **operación** con su **resultado**.', { rounds: [{
          start: k('A ∩ B', 'bc'), end: k('{d, e}', 'de'), need: 3, tiles: [
            tile('{b, c}', 'bc', 'A − B', 'a'), tile('{a}', 'a', 'A △ B', 'ad'), tile('{a, d}', 'ad', 'Aᶜ', 'de'),
            tile('{b, c, d}', 'bcd', 'B − A', 'd'), tile('{a, b, c, d}', 'abcd', 'Bᶜ', 'ae')] }] },
        '$A \\cap B = \\{b, c\\}$, $A - B = \\{a\\}$, $A \\,\\triangle\\, B = \\{a, d\\}$ (lo que está en uno solo) y $A^c = \\{d, e\\}$ (lo que le falta a $A$ para ser $U$).',
        { hint: 'Calcula cada operación aparte, con los elementos de $A$, $B$ y $U$ a la vista, y luego busca la ficha que empieza con ese resultado.' }) },
    ],
  };

  unit('numeros').exam = {
    id: 'exam-alg-1', title: 'Sistemas numéricos y axiomas', minutes: 15,
    items: [
      { lesson: 'alg-11', review: 'Un entero no tiene parte decimal ni fraccionaria, aunque esté escrito como fracción ($\\tfrac{12}{4} = 3$) o con signos ($-(-5) = 5$).',
        ex: play('laberinto-valor', 'Cruza el laberinto pisando solo **números enteros** ($\\mathbb{Z}$).', { rule: 'Pisa solo números enteros', rounds: [{ cols: 4, start: 0, end: 15, cells: cells([
          ['−7', true], ['3/2', false], ['0', true], ['−0.5', false],
          ['12/4', true], ['√2', false], ['−(−5)', true], ['1/3', false],
          ['−10/5', true], ['√9', true], ['4.5', false], ['−8', true],
          ['0.1', false], ['−1', true], ['−3', true], ['100', true]]) }] },
        'El camino pasa por $-7$, $\\tfrac{12}{4} = 3$, $\\tfrac{-10}{5} = -2$, $\\sqrt9 = 3$, $-1$, $-3$ y $100$: todos enteros. $\\tfrac32$, $-0.5$, $4.5$ y $0.1$ tienen parte decimal y $\\sqrt2$ ni siquiera es racional.',
        { hint: 'Antes de decidir, simplifica: una fracción o una raíz puede ser un entero disfrazado.' }) },
      { lesson: 'alg-11b', review: 'Para pasar de fracción a decimal se divide el numerador entre el denominador; un decimal periódico como $0.333\\ldots$ también es una fracción ($\\tfrac13$).',
        ex: play('domino-equivalencias', 'Arma la cadena de dominó: cada ficha debe empezar con **el mismo número** con que terminó la anterior, escrito de otra forma.', { rounds: [{
          start: k('0.25', 0.25), end: k('7/8', 0.875), need: 4, tiles: [
            tile('1/4', 0.25, '0.6', 0.6), tile('3/5', 0.6, '1.5', 1.5), tile('3/2', 1.5, '0.333…', 1 / 3),
            tile('1/3', 1 / 3, '0.875', 0.875), tile('2/5', 0.4, '0.75', 0.75), tile('5/4', 1.25, '0.3', 0.3)] }] },
        '$0.25 = \\tfrac14$, $0.6 = \\tfrac35$, $1.5 = \\tfrac32$, $0.333\\ldots = \\tfrac13$ y $0.875 = \\tfrac78$. Las trampas: $0.3$ no es $\\tfrac13$ y $\\tfrac54$ no es $0.25$.',
        { hint: 'Convierte cada cara a decimal dividiendo: así comparas números escritos de formas distintas.' }) },
      { lesson: 'alg-11c', review: 'Un número es irracional si su decimal es infinito y no periódico, como $\\pi$ o $\\sqrt2$. Las raíces exactas ($\\sqrt{16}$) y los decimales finitos o periódicos son racionales.',
        ex: play('laberinto-valor', 'Cruza el laberinto pisando solo **números irracionales**.', { rule: 'Pisa solo irracionales', rounds: [{ cols: 4, start: 0, end: 15, cells: cells([
          ['√2', true], ['π', true], ['√16', false], ['22/7', false],
          ['1.4142', false], ['−√7', true], ['1 + √5', true], ['0.111…', false],
          ['√(4/9)', false], ['3.14', false], ['2π', true], ['√50', true],
          ['√0.25', false], ['√8/√2', false], ['√3/2', true], ['√11', true]]) }] },
        'Son irracionales $\\sqrt2$, $\\pi$, $-\\sqrt7$, $1 + \\sqrt5$, $2\\pi$, $\\tfrac{\\sqrt3}{2}$ y $\\sqrt{11}$. Las trampas son racionales: $\\sqrt{16} = 4$, $\\sqrt{4/9} = \\tfrac23$, $\\sqrt{0.25} = 0.5$, $\\tfrac{\\sqrt8}{\\sqrt2} = 2$, y $3.14$ o $1.4142$ son solo aproximaciones con decimales finitos.',
        { hint: 'Calcula lo que se pueda: si la raíz es exacta, o el decimal termina o se repite, el número es racional.' }) },
      { lesson: 'alg-12b', review: 'La distributiva reparte el factor a **cada** sumando: $a(b + c) = ab + ac$. Y un número más su opuesto da el neutro $0$, no $1$.',
        ex: play('detective-pasos', 'Cada solución tiene **un paso equivocado**. Encuéntralo y elige cómo debía quedar.', { rounds: [
          { title: 'Calcular 7·(10 + 3) con los axiomas', steps: ['7·(10 + 3)', '= 7·10 + 3', '= 70 + 3', '= 73'], wrong: 1,
            fixes: ['= 7·10 + 7·3', '= 7·10 + 3·10', '= (7 + 10)·3', '= 7 + 10·3'], fix: 0 },
          { title: 'Despejar x en x + 5 = 12', steps: ['x + 5 = 12', '(x + 5) + (−5) = 12 + (−5)', 'x + (5 + (−5)) = 7', 'x + 1 = 7', 'x = 6'], wrong: 3,
            fixes: ['x + 0 = 7', 'x · 0 = 7', 'x + 1 = 7', 'x − 5 = 7'], fix: 0 }] },
        'En la primera, la distributiva da $7 \\cdot 10 + 7 \\cdot 3 = 91$. En la segunda, $5 + (-5) = 0$ (inverso aditivo) y $x + 0 = x$ (neutro), así que $x = 7$.',
        { hint: 'Revisa cada paso preguntándote qué axioma lo justifica: el error es el primer paso que ninguno justifica.' }) },
      { lesson: 'alg-12c', review: 'Ley de los signos: el producto de dos números de igual signo es positivo y el de signos distintos es negativo.',
        ex: play('piramide-numerica', 'Completa la pirámide: cada bloque es el **producto** de los dos que lo sostienen.', { op: 'prod',
          rows: [[k('−1', -1), k('2', 2), null, k('−3', -3)], [k('−2', -2), null, null], [k('4', 4), null], [k('−24', -24)]],
          tokens: [k('−1', -1), k('−2', -2), k('3', 3), k('−6', -6), k('1', 1), k('2', 2), k('−3', -3), k('6', 6)] },
        'Como $(-2) \\cdot (-2) = 4$, el bloque de en medio es $-2 = 2 \\cdot (-1)$. Luego $(-1)(-3) = 3$, $(-2) \\cdot 3 = -6$ y la cima $4 \\cdot (-6) = -24$.',
        { hint: 'Empieza por un bloque al que ya le conoces el resultado y uno de sus factores; cuida el signo con la ley de los signos.' }) },
      { lesson: 'alg-12d', review: 'Multiplicar por un negativo voltea la desigualdad, y el valor absoluto es una distancia: nunca es negativo.',
        ex: play('laberinto-valor', 'Cruza el laberinto pisando solo **afirmaciones verdaderas**.', { rule: 'Pisa solo lo verdadero', rounds: [{ cols: 3, start: 0, end: 11, cells: cells([
          ['|−4| = 4', true], ['−3 < −5', false], ['|−2| = −2', false],
          ['−1 > −2', true], ['−2·3 < −2·1', true], ['|x| ≥ 0', true],
          ['√2 < 1.4', false], ['|5 − 9| = −4', false], ['3 < 5 ⇒ −3 > −5', true],
          ['1/2 < 1/3', false], ['−0.5 < −0.4', true], ['|−3| + |3| = 6', true]]) }] },
        'Son falsas $-3 < -5$ (en realidad $-3 > -5$), $|-2| = -2$ (vale $2$), $\\sqrt2 < 1.4$ (pues $\\sqrt2 \\approx 1.414$), $|5 - 9| = -4$ (vale $4$) y $\\tfrac12 < \\tfrac13$. Es verdadera $-2 \\cdot 3 < -2 \\cdot 1$ ($-6 < -2$), y al multiplicar $3 < 5$ por $-1$ el orden se voltea.',
        { hint: 'Ubica los números en la recta: el que está más a la derecha es el mayor, aunque sea negativo.' }) },
      { lesson: 'alg-12d', review: 'La distancia entre $a$ y $b$ en la recta es $|a - b|$: se restan y se toma el valor absoluto.',
        ex: num('En la recta real, ¿cuál es la **distancia** entre $-3.5$ y $2.25$?', 5.75,
          '$|2.25 - (-3.5)| = |2.25 + 3.5| = 5.75$.',
          { hint: 'La distancia es el valor absoluto de la diferencia de los dos números, en cualquier orden.' }) },
    ],
  };

  unit('razones').exam = {
    id: 'exam-alg-2', title: 'Razones, proporciones y porcentajes', minutes: 12,
    items: [
      { lesson: 'alg-12', review: 'Dos razones son equivalentes si al dividir dan lo mismo: $4 : 6 = \\tfrac46 = \\tfrac23$.',
        ex: play('domino-equivalencias', 'Encadena fichas uniendo **razones equivalentes**: cada ficha empieza con una razón igual a la que terminó la anterior.', { rounds: [{
          start: k('2 : 3', 2 / 3), end: k('3 : 2', 1.5), need: 3, tiles: [
            tile('4 : 6', 4 / 6, '10 : 4', 2.5), tile('5 : 2', 2.5, '9 : 12', 0.75), tile('3 : 4', 0.75, '1.5', 1.5),
            tile('6 : 9', 6 / 9, '4 : 10', 0.4), tile('2 : 5', 0.4, '8 : 6', 8 / 6)] }] },
        '$2 : 3 = 4 : 6$, $10 : 4 = 5 : 2$, $9 : 12 = 3 : 4$ y $1.5 = 3 : 2$. La ficha $6 : 9$ también empieza bien, pero su camino no llega a $3 : 2$.',
        { hint: 'Escribe cada razón como una división: dos razones son iguales si dan el mismo cociente.' }) },
      { lesson: 'alg-12e', review: 'En una proporción los dos términos se multiplican (o dividen) por el mismo número; sumarles lo mismo no la conserva: $3 : 5 \\neq 13 : 15$.',
        ex: play('laberinto-valor', 'Cruza pisando solo las razones **proporcionales a $3 : 5$**.', { rule: 'Pisa solo lo proporcional a 3 : 5', rounds: [{ cols: 4, start: 0, end: 15, cells: cells([
          ['6 : 10', true], ['9 : 15', true], ['5 : 3', false], ['4 : 6', false],
          ['3 : 8', false], ['12 : 20', true], ['13 : 15', false], ['0.3 : 0.5', true],
          ['5 : 7', false], ['1.5 : 2.5', true], ['30 : 50', true], ['8 : 10', false],
          ['4 : 5', false], ['6 : 8', false], ['21 : 35', true], ['15 : 25', true]]) }] },
        'Cada razón del camino es $3 : 5$ multiplicada por un número ($\\times 2$, $\\times 3$, $\\times 4$, $\\times 0.5$, $\\times 10$, $\\times 7$, $\\times 5$). Las trampas suman lo mismo arriba y abajo ($13 : 15$, $5 : 7$) o voltean la razón ($5 : 3$).',
        { hint: 'Divide cada razón: es proporcional si da lo mismo que $3 \\div 5$.' }) },
      { lesson: 'alg-12f', review: 'En la regla de tres inversa (más obreros, menos días) el producto se conserva: $4 \\cdot 6 = 3 \\cdot x$.',
        ex: play('detective-pasos', 'Esta regla de tres tiene **un paso equivocado**. Encuéntralo y corrígelo.', { rounds: [
          { title: '4 obreros tardan 6 días; ¿y 3 obreros?', steps: ['4 obreros → 6 días', '3 obreros → x días', 'Menos obreros, más días: es inversa', 'x = 6·3/4', 'x = 4.5 días'], wrong: 3,
            fixes: ['x = 6·4/3', 'x = 6·3/4', 'x = 4·3/6', 'x = 6 + 4 − 3'], fix: 0 }] },
        'Si es inversa, el trabajo total se conserva: $4 \\cdot 6 = 3 \\cdot x$, así que $x = \\tfrac{6 \\cdot 4}{3} = 8$ días. Con $4.5$ días, menos obreros terminarían antes, lo que no tiene sentido.',
        { hint: 'Comprueba si el resultado tiene sentido: con menos obreros, ¿deberían tardar más o menos días?' }) },
      { lesson: 'alg-13d', review: 'Bajar un $20\\%$ es multiplicar por $0.8$ (lo que queda), no por $0.2$ (lo que se quita).',
        ex: play('detective-pasos', 'Encuentra el **paso equivocado** en esta cuenta de precios y corrígelo.', { rounds: [
          { title: 'Una chaqueta sube 20 % y luego baja 20 %', steps: ['Precio: $80 000', 'Sube 20 %: 80 000 · 1.2 = 96 000', 'Baja 20 %: 96 000 · 0.2 = 19 200', 'Precio final: $19 200'], wrong: 2,
            fixes: ['Baja 20 %: 96 000 · 0.8 = 76 800', 'Baja 20 %: 80 000 · 0.8 = 64 000', 'Baja 20 %: 96 000 − 20 = 95 980', 'Baja 20 %: 96 000 · 1.2 = 115 200'], fix: 0 }] },
        'Al bajar un $20\\%$ queda el $80\\%$: $96\\,000 \\cdot 0.8 = 76\\,800$. Por eso subir y bajar el mismo porcentaje no deja el precio igual.',
        { hint: 'Piensa en qué porcentaje del precio sigue pagando el cliente después de una rebaja.' }) },
      { lesson: 'alg-13', review: 'Un porcentaje es una fracción de 100: $25\\% = \\tfrac{25}{100} = \\tfrac14 = 0.25$.',
        ex: play('laberinto-valor', 'Cruza pisando solo lo que **vale $25\\%$**.', { rule: 'Pisa solo lo que vale 25 %', rounds: [{ cols: 4, start: 0, end: 15, cells: cells([
          ['1/4', true], ['2.5', false], ['0.025', false], ['4 %', false],
          ['0.25', true], ['25/100', true], ['1 de cada 4', true], ['50/200', true],
          ['1/25', false], ['0.52', false], ['5/20', true], ['3/12', true],
          ['2/5', false], ['0.4', false], ['1/5', false], ['10 de 40', true]]) }] },
        'Valen $25\\%$: $\\tfrac14$, $0.25$, $\\tfrac{25}{100}$, «1 de cada 4», $\\tfrac{50}{200}$, $\\tfrac{5}{20}$, $\\tfrac{3}{12}$ y «10 de 40». Trampas: $2.5$ es $250\\%$, $0.025$ es $2.5\\%$ y $\\tfrac1{25}$ es $4\\%$.',
        { hint: 'Pasa todo a fracción de 100 (o a decimal): $25\\%$ es la cuarta parte.' }) },
      { lesson: 'alg-13c', review: 'Un descuento del $r\\%$ deja pagar el $(100 - r)\\%$: se multiplica por $1 - \\tfrac{r}{100}$.',
        ex: play('detective-pasos', 'Encuentra el **paso equivocado** en este descuento y corrígelo.', { rounds: [
          { title: 'Un pantalón de $90 000 con 30 % de descuento', steps: ['Precio: $90 000', 'Con 30 % de descuento se paga el 30 %', 'Factor: 0.7', 'Precio final: 90 000 · 0.7 = 63 000'], wrong: 1,
            fixes: ['Con 30 % de descuento se paga el 70 %', 'Con 30 % de descuento se paga el 130 %', 'Con 30 % de descuento se paga el 3 %', 'Con 30 % de descuento no se paga nada'], fix: 0 }] },
        'Si se descuenta el $30\\%$, el cliente paga lo que queda: el $70\\%$. Por eso el factor es $0.7$ y el precio final $90\\,000 \\cdot 0.7 = 63\\,000$.',
        { hint: 'Piensa en qué parte del precio sigue pagando el cliente después del descuento.' }) },
      { lesson: 'alg-12e', review: 'En magnitudes directamente proporcionales el cociente es constante: halla cuánto vale una unidad y multiplica.',
        ex: num('En un mapa, $2$ cm representan $15$ km. ¿Cuántos km representan $7$ cm?', 52.5,
          'Cada centímetro son $15 \\div 2 = 7.5$ km, así que $7$ cm son $7 \\cdot 7.5 = 52.5$ km.',
          { suffix: 'km', hint: 'Las distancias del mapa y las reales son directamente proporcionales: busca cuántos km representa 1 cm.' }) },
    ],
  };

  unit('potencias').exam = {
    id: 'exam-alg-3', title: 'Potenciación y radicación', minutes: 12,
    items: [
      { lesson: 'alg-21a', review: 'El exponente afecta solo a lo que tiene pegado: $-8^2 = -64$, pero $(-8)^2 = 64$. Y todo número (no cero) a la $0$ da $1$.',
        ex: play('laberinto-valor', 'Cruza pisando solo lo que **vale $64$**.', { rule: 'Pisa solo lo que vale 64', rounds: [{ cols: 4, start: 0, end: 15, cells: cells([
          ['2⁶', true], ['4³', true], ['8²', true], ['6²', false],
          ['−8²', false], ['2⁵', false], ['(−8)²', true], ['4²', false],
          ['8·8·8', false], ['(−4)³', false], ['(2³)²', true], ['2³·2³', true],
          ['64⁰', false], ['3⁴', false], ['2⁸/2²', true], ['4·4·4', true]]) }] },
        'Valen $64$: $2^6$, $4^3$, $8^2$, $(-8)^2$, $(2^3)^2$, $2^3 \\cdot 2^3$, $\\tfrac{2^8}{2^2}$ y $4 \\cdot 4 \\cdot 4$. Trampas: $-8^2 = -64$, $(-4)^3 = -64$, $64^0 = 1$ y $8 \\cdot 8 \\cdot 8 = 512$.',
        { hint: 'Fíjate en los paréntesis y en el signo: el exponente solo afecta a lo que tiene pegado.' }) },
      { lesson: 'alg-21b', review: 'Al multiplicar potencias de la misma base se suman los exponentes: $2^a \\cdot 2^b = 2^{a + b}$.',
        ex: play('piramide-numerica', 'Completa la pirámide de potencias: cada bloque es el **producto** de los dos que lo sostienen.', { op: 'prod',
          rows: [[k('2¹', 2), k('2²', 4), null, k('2³', 8)], [k('2³', 8), null, null], [k('2⁵', 32), null], [k('2¹⁰', 1024)]],
          tokens: [k('2⁰', 1), k('2²', 4), k('2³', 8), k('2⁵', 32), k('0', 0), k('2⁶', 64), k('2¹', 2), k('2⁴', 16)] },
        'Los exponentes se suman: $2^5 = 2^3 \\cdot 2^2$, así que el de en medio es $2^2 = 2^2 \\cdot 2^0$; luego $2^0 \\cdot 2^3 = 2^3$, $2^2 \\cdot 2^3 = 2^5$ y $2^5 \\cdot 2^5 = 2^{10}$. Ojo: $2^0 = 1$, no $0$.',
        { hint: 'Trabaja con los exponentes: en un producto de la misma base se suman. ¿Qué exponente le falta a cada bloque?' }) },
      { lesson: 'alg-21b', review: 'Potencia de un producto: cada factor se eleva, $(ab)^n = a^n b^n$; potencia de una potencia: se multiplican los exponentes.',
        ex: play('detective-pasos', 'Cada simplificación tiene **un paso equivocado**. Encuéntralo y corrígelo.', { rounds: [
          { title: 'Simplificar (2x³)²', steps: ['(2x³)²', '= 2·x⁶', '= 2x⁶'], wrong: 1, fixes: ['= 2²·(x³)²', '= 2·(x³)²', '= 2²·x⁵', '= 4·x⁵'], fix: 0 },
          { title: 'Simplificar (x²)³ · x', steps: ['(x²)³ · x', '= x⁵ · x', '= x⁶'], wrong: 1, fixes: ['= x⁶ · x', '= x⁸ · x', '= x⁵ · x', '= x⁹'], fix: 0 }] },
        '$(2x^3)^2 = 2^2 (x^3)^2 = 4x^6$: el $2$ también se eleva. Y $(x^2)^3 = x^{6}$ (se multiplican los exponentes), así que $(x^2)^3 \\cdot x = x^7$.',
        { hint: 'Revisa qué ley usa cada paso: ¿se elevó cada factor? ¿se sumaron o se multiplicaron los exponentes?' }) },
      { lesson: 'alg-22a', review: 'Un exponente fraccionario es una raíz: $a^{m/n} = (\\sqrt[n]{a})^m$. Primero la raíz, luego la potencia.',
        ex: play('domino-equivalencias', 'Encadena fichas uniendo **raíces y exponentes fraccionarios** que valen lo mismo.', { rounds: [{
          start: k('√9', 3), end: k('⁴√16', 2), need: 3, tiles: [
            tile('27^⅓', 3, '8^⅔', 4), tile('√16', 4, '125^⅓', 5), tile('√25', 5, '32^⅕', 2),
            tile('9^½', 3, '4^(3/2)', 8), tile('16^½', 4, '27^⅔', 9)] }] },
        '$\\sqrt9 = 27^{1/3} = 3$, $8^{2/3} = 2^2 = 4 = \\sqrt{16}$, $125^{1/3} = 5 = \\sqrt{25}$ y $32^{1/5} = 2 = \\sqrt[4]{16}$. Trampas: $9^{1/2}$ encaja al principio y $16^{1/2}$ después de $8^{2/3}$, pero llevan a $8$ y $9$, que no siguen.',
        { hint: 'Calcula el valor de cada cara: el denominador del exponente es la raíz y el numerador, la potencia.' }) },
      { lesson: 'alg-22b', review: 'La raíz de un producto es el producto de las raíces, pero la raíz de una suma no se separa. Y $\\sqrt3 \\cdot \\sqrt3 = 3$.',
        ex: play('detective-pasos', 'Encuentra el **paso equivocado** de cada cuenta con radicales y corrígelo.', { rounds: [
          { title: 'Simplificar √72', steps: ['√72', '= √(36·2)', '= √36 + √2', '= 6 + √2'], wrong: 2, fixes: ['= √36 · √2', '= 36 · √2', '= √36 + √2', '= √(36 + 2)'], fix: 0 },
          { title: 'Racionalizar 6/√3', steps: ['6/√3', '= 6·√3 / (√3·√3)', '= 6√3 / 9', '= 2√3 / 3'], wrong: 2, fixes: ['= 6√3 / 3', '= 6√3 / 9', '= 6 / 3', '= 18 / 3'], fix: 0 }] },
        '$\\sqrt{72} = \\sqrt{36} \\cdot \\sqrt2 = 6\\sqrt2$. Y $\\sqrt3 \\cdot \\sqrt3 = 3$, así que $\\tfrac{6}{\\sqrt3} = \\tfrac{6\\sqrt3}{3} = 2\\sqrt3$.',
        { hint: 'Recuerda qué operaciones se pueden separar dentro de una raíz y cuánto da una raíz por sí misma.' }) },
      { lesson: 'alg-22a', review: 'Para $a^{m/n}$ saca primero la raíz $n$-ésima (sale un número más pequeño) y después eleva a la $m$.',
        ex: num('¿Cuánto vale $16^{3/4}$?', 8,
          '$16^{3/4} = (\\sqrt[4]{16})^3 = 2^3 = 8$.',
          { hint: 'En un exponente fraccionario, el denominador dice qué raíz sacar y el numerador a qué potencia elevar.' }) },
    ],
  };
})();
;
//#archivo js/courses/mundos-altos.js
// Mundos altos de Álgebra (spec 2026-11-19-mundos-altos): Taller de los Bloques (`polinomios`), Fuente de la Parábola
// (`cuadraticas`), Cordillera Cúbica (`grado-superior`), Río de Asíntotas (`racionales`) y Selva Exponencial (`exp-log`).
// Este archivo va después de `algebra.js` y pone a esos mundos sus ejercicios nuevos (sin opción múltiple, sin teclear,
// todos con pista), su jefe final (`jefe-ruta`) y su evaluación. Las lecciones `alg-4a`, `alg-13b` y `alg-73` ya eran
// juegos y se quedan como están en `algebra.js`; las demás lecciones de estos mundos toman sus ejercicios de AQUÍ.

(() => {
  const P = (game, q, params, explain, hint) => play(game, q, params, explain, { hint });
  const cuenta = (q, sol, traps, explain, hint, unit) => {
    const s = sol.split(' '), v = GAMES['arma-la-cuenta'].evaluate(s);
    return P('arma-la-cuenta', q, { rounds: [{ sol: s, traps, answer: v, tol: 1e-9 * Math.max(1, Math.abs(v)), ...(unit ? { unit } : {}) }] }, explain, hint);
  };
  const escala = (q, levels, explain, hint) => P('escala-solucion', q, { rounds: [{ levels }] }, explain, hint);
  const parejas = (q, left, right, explain, hint) => P('une-parejas', q, { left, right, pairs: left.map((_, i) => [i, i]) }, explain, hint);
  const U = w => COURSE_ALGEBRA.units.find(u => u.world === w);
  const EX = {}, BOSS = {}, EXAM = {};

  // ====================== Taller de los Bloques ======================
  EX['alg-23a'] = [
    escala('Halla el **grado** de $P(x) = 7x^2 - 3x^5 + x - 9$',
      [['Ordena: −3x⁵ + 7x² + x − 9', 'El primer término manda: 7x²'], ['El grado es el mayor exponente: 5', 'El grado es el mayor coeficiente: 7', 'El grado es el número de términos: 4'], ['grado 5', 'grado 7', 'grado 4']],
      'El grado es el mayor exponente de la variable, sin importar en qué orden estén escritos los términos ni qué coeficientes tengan: aquí es 5.',
      'No mires los números que multiplican ni cuántos términos hay: busca la potencia más alta de x.'),
    parejas('Une cada operación con su resultado',
      ['(3x² + 2x) + (x² − 5x)', '(3x² + 2x) − (x² − 5x)', '2x · (x² − 5x)', '(x + 2)(x − 5)'],
      ['4x² − 3x', '2x² + 7x', '2x³ − 10x²', 'x² − 3x − 10', '2x² − 3x', 'x² − 7x − 10'],
      'Se suman y se restan términos semejantes (al restar, el signo cambia a **todo** el paréntesis). Al multiplicar, cada término multiplica a cada término y los exponentes se suman.',
      'En la resta, cambia el signo de los dos términos del segundo paréntesis antes de juntar. En los productos, reparte término por término.'),
    cuenta('Si $\\operatorname{gr}P = 4$ y $\\operatorname{gr}Q = 3$, ¿cuál es el grado del producto $P \\cdot Q$?', '4 + 3', ['12', '1'],
      'Al multiplicar, los términos de mayor grado se multiplican entre sí y sus exponentes se **suman**: $x^4 \\cdot x^3 = x^7$.',
      'Piensa en los términos más altos de cada uno, x⁴ y x³: ¿qué le pasa a los exponentes al multiplicar potencias de la misma base?'),
    cuenta('Valor numérico de $2x^2 - 5x + 1$ en $x = 3$', '2 * 3 ^ 2 - 5 * 3 + 1', [],
      'Se reemplaza $x$ por 3 en cada lugar: $2 \\cdot 9 - 15 + 1 = 4$.',
      'Cambia cada x por 3 y respeta el orden: primero la potencia, luego los productos y al final sumas y restas.'),
    escala('Con $P = 2x^3 - x + 4$ y $Q = x^2 + 3x - 1$, calcula $P - 2Q$',
      [['−2Q = −2x² − 6x + 2', '−2Q = −2x² + 6x − 2', '−2Q = −2x² − 6x − 2'], ['2x³ − 2x² − 7x + 6', '2x³ − 2x² − 5x + 6', '2x³ − 2x² − 7x + 2']],
      'El $-2$ multiplica a cada término de $Q$ y le cambia el signo: $-2x^2 - 6x + 2$. Luego se juntan semejantes con $P$: $-x - 6x = -7x$ y $4 + 2 = 6$.',
      'Reparte el −2 a los tres términos de Q, uno por uno, antes de juntar con P. El último término de Q es negativo: ¿qué signo le queda?'),
  ];
  EX['alg-3'] = [
    P('bloques-area', 'Cada producto es un rectángulo. Di cuántas **barras** $x$ y cuántos **cuadritos** tiene', { rounds: [{ mode: 'expand', a: 2, b: 5 }, { mode: 'expand', a: 3, b: 3 }, { mode: 'expand', a: 1, b: 7 }] },
      '$(x + a)(x + b) = x^2 + (a + b)x + ab$: las barras son $a + b$ y los cuadritos de la esquina son $a \\cdot b$. Con $a = b = 3$ sale un cuadrado perfecto: $x^2 + 6x + 9$.',
      'Las barras se reparten a la derecha y abajo del cuadrado grande; los cuadritos llenan la esquina, que es un rectángulo pequeño de a por b.'),
    parejas('Une cada producto notable con su desarrollo',
      ['(x + 5)²', '(x − 5)²', '(x + 5)(x − 5)', '(2x + 3)²'],
      ['x² + 10x + 25', 'x² − 10x + 25', 'x² − 25', '4x² + 12x + 9', 'x² + 25', '4x² + 9'],
      'Cuadrado de un binomio: los dos cuadrados **más el doble producto**. Suma por diferencia: diferencia de cuadrados, sin término del medio.',
      'El cuadrado de un binomio siempre tiene tres términos. Solo la suma por la diferencia deja dos.'),
    escala('Desarrolla $(x - 6)^2$',
      [['(a − b)² = a² − 2ab + b²', '(a − b)² = a² − b²', '(a − b)² = a² + 2ab + b²'], ['x² − 2·x·6 + 6²', 'x² − 6²'], ['x² − 12x + 36', 'x² − 36', 'x² − 6x + 36']],
      'El doble producto es $2 \\cdot x \\cdot 6 = 12x$ y lleva el signo del binomio; el último término es un cuadrado, así que es positivo.',
      'Elevar al cuadrado es multiplicar el binomio por sí mismo: salen dos productos cruzados iguales, no ninguno.'),
    cuenta('Si $(x + k)^2 = x^2 + 14x + 49$, ¿cuánto vale $k$?', '14 / 2', ['49'],
      'El término del medio es el doble producto $2kx = 14x$, así que $k = 7$ (y en efecto $7^2 = 49$).',
      'El 14 que acompaña a x no es k: es el doble de k.'),
    cuenta('Calcula $103 \\cdot 97$ **sin multiplicar directo**: es $(100 + 3)(100 - 3)$', '100 ^ 2 - 3 ^ 2', ['6'],
      'Suma por diferencia: $100^2 - 3^2 = 10\\,000 - 9 = 9991$.',
      'Una suma por una diferencia de los mismos números es una resta de cuadrados.'),
  ];
  EX['alg-24c'] = [
    cuenta('Calcula el número combinatorio $\\binom{6}{2}$', '6 * 5 / 2', ['3', '4'],
      '$\\binom{6}{2} = \\dfrac{6 \\cdot 5}{2 \\cdot 1} = 15$: es el tercer número de la fila 6 del triángulo de Pascal.',
      'Arriba van dos factores que bajan desde 6; abajo, los dos factores de 2 · 1.'),
    escala('Construye la **fila 5** del triángulo de Pascal',
      [['Cada número: suma de los dos de arriba', 'Cada número: producto de los dos de arriba'], ['Fila 4: 1, 4, 6, 4, 1', 'Fila 4: 1, 4, 4, 4, 1'], ['Fila 5: 1, 5, 10, 10, 5, 1', 'Fila 5: 1, 5, 6, 6, 5, 1', 'Fila 5: 1, 5, 10, 5, 1']],
      'Los bordes son 1 y cada número de adentro es la suma de los dos que tiene encima: $1 + 4 = 5$, $4 + 6 = 10$, $6 + 4 = 10$, $4 + 1 = 5$.',
      'Empieza y termina con 1. Una fila n tiene n + 1 números; cada uno de adentro sale de sumar la pareja que tiene encima.'),
    parejas('Une cada potencia de un binomio con su desarrollo',
      ['(x + 1)³', '(x − 1)³', '(x + 2)³', '(x + 1)⁴'],
      ['x³ + 3x² + 3x + 1', 'x³ − 3x² + 3x − 1', 'x³ + 6x² + 12x + 8', 'x⁴ + 4x³ + 6x² + 4x + 1', 'x³ + 1', 'x³ + 2x² + 4x + 8'],
      'Los coeficientes salen de Pascal (1, 3, 3, 1 y 1, 4, 6, 4, 1). Con resta, los signos se alternan; con $+2$, cada término lleva además una potencia de 2: $3 \\cdot 2 = 6$, $3 \\cdot 4 = 12$, $8$.',
      'Cuenta los términos: una potencia n tiene n + 1. Luego mira los signos y el último término, que es el segundo número elevado a n.'),
    cuenta('Coeficiente de $x^2$ en $(x + 3)^4$', '6 * 3 ^ 2', ['4', '12'],
      'El término con $x^2$ es $\\binom{4}{2}x^2 \\cdot 3^2 = 6 \\cdot 9\\,x^2 = 54x^2$.',
      'El término con x² usa el número del centro de la fila 4 de Pascal (1, 4, 6, 4, 1); el 3 también va elevado a una potencia, y los dos exponentes suman 4.'),
    cuenta('¿Cuánto suman todos los coeficientes de $(a + b)^5$?', '2 ^ 5', ['10', '6'],
      'Con $a = b = 1$ el desarrollo es justo la suma de los coeficientes: $(1 + 1)^5 = 32$. Cada fila de Pascal suma el doble de la anterior.',
      'Prueba con las primeras filas: 1 + 1, luego 1 + 2 + 1, luego 1 + 3 + 3 + 1. ¿Qué patrón siguen esas sumas?'),
  ];
  EX['alg-24b'] = [
    P('bloques-area', 'Factorizar es encontrar los **lados** del rectángulo. Elige $a$ y $b$ para armar cada área', { rounds: [{ mode: 'factor', a: 1, b: 5 }, { mode: 'factor', a: 2, b: 4 }, { mode: 'factor', a: 3, b: 3 }, { mode: 'factor', a: 2, b: 7 }] },
      'Se buscan dos números que **sumen** el coeficiente de $x$ y **multipliquen** el término independiente: $x^2 + 6x + 5 = (x + 1)(x + 5)$, $x^2 + 6x + 8 = (x + 2)(x + 4)$ (los mismos 6 de barras, otros cuadritos), $x^2 + 6x + 9 = (x + 3)^2$ y $x^2 + 9x + 14 = (x + 2)(x + 7)$.',
      'Empieza por los cuadritos: ¿de qué maneras se puede armar ese número como un rectángulo de a por b? Quédate con la que además da las barras.'),
    escala('Factoriza **por completo** $x^4 - 16$',
      [['(x² − 4)(x² + 4)', '(x² − 4)²', '(x² − 8)(x² + 8)'], ['(x − 2)(x + 2)(x² + 4)', '(x − 2)(x + 2)(x − 2)(x + 2)'], ['x² + 4 ya no se parte en los reales', 'x² + 4 = (x + 2)²']],
      'Es una diferencia de cuadrados dos veces: $x^4 - 16 = (x^2 - 4)(x^2 + 4)$ y $x^2 - 4 = (x - 2)(x + 2)$. La suma de cuadrados $x^2 + 4$ no se factoriza con números reales.',
      'x⁴ es el cuadrado de x² y 16 es el cuadrado de 4. Después revisa si alguno de los factores todavía es una diferencia de cuadrados.'),
    parejas('Une cada polinomio con su factorización',
      ['x² − 49', 'x² − 14x + 49', 'x³ − 8', 'x² + 5x − 14', '3x² + 6x'],
      ['(x − 7)(x + 7)', '(x − 7)²', '(x − 2)(x² + 2x + 4)', '(x + 7)(x − 2)', '3x(x + 2)', '(x − 2)³', '(x − 7)(x + 2)'],
      'Diferencia de cuadrados, trinomio cuadrado perfecto, diferencia de cubos ($a^3 - b^3 = (a - b)(a^2 + ab + b^2)$), trinomio $x^2 + sx + p$ y factor común.',
      'Cuenta los términos y mira los signos: dos términos con resta de cuadrados o de cubos; tres términos, trinomio. Si todos comparten un factor, sácalo primero.'),
    escala('Factoriza $3x^2 + 7x + 2$',
      [['Dos números: producto 6, suma 7', 'Dos números: producto 2, suma 7'], ['3x² + 6x + x + 2', '3x² + 6x + 2x + 2'], ['3x(x + 2) + (x + 2)', '3x(x + 2) + 2'], ['(3x + 1)(x + 2)', '(3x + 2)(x + 1)']],
      'Con coeficiente principal 3 se buscan dos números de producto $3 \\cdot 2 = 6$ y suma 7: son 6 y 1. Se parte el término del medio, se agrupa y sale el factor común $(x + 2)$.',
      'Cuando x² lleva un número, el producto que buscas es ese número por el término independiente. Comprueba al final multiplicando los dos factores.'),
    P('completa-cuadrado', 'Pasa cuadritos a la esquina hasta **completar el cuadrado** de cada polinomio', { rounds: [{ b: 6, c: 13 }, { b: 4, c: 1 }, { b: 8, c: 10 }] },
      'La esquina necesita $(b/2)^2$ cuadritos: $x^2 + 6x + 13 = (x + 3)^2 + 4$, $x^2 + 4x + 1 = (x + 2)^2 - 3$ y $x^2 + 8x + 10 = (x + 4)^2 - 6$.',
      'La mitad de las barras va a cada lado del cuadrado; el hueco de la esquina mide esa mitad por esa mitad. Lo que sobre o falte queda afuera.'),
  ];
  BOSS.polinomios = { id: 'jefe-alg-polinomios', name: 'el Maestro de los Polinomios', color: 'sky', title: 'El Maestro de los Polinomios',
    intro: ['Al cierre del mundo espera el **Maestro de los Polinomios**. Solo deja pasar a quien sepa armarlos y desarmarlos: productos notables, binomio y factorización.', 'No gana el más rápido: arma la ruta de pasos, de abajo hacia arriba, y ataca. Un paso falso te cuesta un corazón.'],
    phases: [
      ['Fase 1 · Productos notables', [
        ['(x + 3)(x − 3) − x²', [['x² − 9 − x²', 'x² + 9 − x²', 'x² − 6x + 9 − x²'], ['−9', '9', '−6x + 9']]],
        ['(x + 2)² − (x − 2)²', [['x² + 4x + 4 − (x² − 4x + 4)', 'x² + 4 − (x² − 4)', 'x² + 4x + 4 − (x² + 4x + 4)'], ['8x', '8', '0']]],
      ]],
      ['Fase 2 · Binomio de Newton', [
        ['Coeficiente de x³ en (x + 2)⁵', [['El término es C(5, 2) · x³ · 2²', 'El término es C(5, 3) · x³ · 2³', 'El término es 5 · x³ · 2'], ['10 · 4', '10 · 8'], ['40', '80', '10']]],
        ['Desarrolla (x − 1)⁴', [['Coeficientes 1, 4, 6, 4, 1', 'Coeficientes 1, 4, 4, 4, 1'], ['Los signos se alternan: + − + − +', 'Todos los signos son −', 'Todos los signos son +'], ['x⁴ − 4x³ + 6x² − 4x + 1', 'x⁴ − 4x³ − 6x² − 4x − 1', 'x⁴ + 4x³ + 6x² + 4x + 1']]],
      ]],
      ['Fase 3 · Factorización', [
        ['Factoriza x² − 2x − 15', [['Dos números: producto −15, suma −2', 'Dos números: producto −15, suma 2', 'Dos números: producto 15, suma −2'], ['−5 y 3', '5 y −3'], ['(x − 5)(x + 3)', '(x + 5)(x − 3)']]],
        ['Factoriza 3x³ − 12x', [['Factor común: 3x(x² − 4)', 'Factor común: 3(x³ − 4)', 'Factor común: x(3x² − 12x)'], ['3x(x − 2)(x + 2)', '3x(x − 2)²']]],
      ]],
    ] };
  EXAM.polinomios = { id: 'exam-alg-polinomios', title: 'Polinomios: productos notables y factorización', items: [
    ['alg-23a', 'El valor numérico sale de reemplazar la variable; un número negativo se eleva con su paréntesis.',
      cuenta('Valor numérico de $x^2 - 4x + 7$ en $x = -2$', '( -2 ) ^ 2 - 4 * -2 + 7', [], '$(-2)^2 - 4(-2) + 7 = 4 + 8 + 7 = 19$.', 'Al reemplazar un negativo, ponlo entre paréntesis: su cuadrado es positivo y menos por menos da más.')],
    ['alg-3', 'El cuadrado de un binomio tiene tres términos: los dos cuadrados y el doble producto.',
      escala('Desarrolla $(3x - 2)^2$', [['(3x)² − 2·3x·2 + 2²', '(3x)² − 2²', '3x² − 2·3x·2 + 2²'], ['9x² − 12x + 4', '9x² − 4', '3x² − 12x + 4']], '$(3x)^2 = 9x^2$, el doble producto es $12x$ con signo menos y $2^2 = 4$.', 'El cuadrado alcanza también al 3 de 3x. Y no olvides el término del medio.')],
    ['alg-24c', 'Los coeficientes del binomio son los números combinatorios, que forman el triángulo de Pascal.',
      cuenta('Calcula $\\binom{7}{2}$', '7 * 6 / 2', ['5', '14'], '$\\binom{7}{2} = \\dfrac{7 \\cdot 6}{2} = 21$.', 'Dos factores que bajan desde 7, divididos entre 2 · 1.')],
    ['alg-24b', 'Para factorizar $x^2 + sx + p$ se buscan dos números de suma $s$ y producto $p$.',
      P('bloques-area', 'Elige $a$ y $b$ para armar el rectángulo del polinomio', { rounds: [{ mode: 'factor', a: 4, b: 5 }] }, '$x^2 + 9x + 20 = (x + 4)(x + 5)$: $4 + 5 = 9$ y $4 \\cdot 5 = 20$.', 'Piensa en las parejas de números que multiplicadas dan los cuadritos y elige la que suma las barras.')],
    ['alg-24b', 'Suma de cubos: $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$; el signo del medio es el contrario.',
      escala('Factoriza $x^3 + 27$', [['Suma de cubos con a = x y b = 3', 'Diferencia de cubos con a = x y b = 3', 'Cubo de una suma: (x + 3)³'], ['(x + 3)(x² − 3x + 9)', '(x + 3)(x² + 3x + 9)', '(x + 3)(x² + 9)']], '$27 = 3^3$, y $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$: $(x + 3)(x^2 - 3x + 9)$.', 'El primer factor lleva el mismo signo del polinomio; en el segundo, el término del medio lleva el contrario.')],
  ] };

  // ====================== Fuente de la Parábola ======================
  EX['alg-23c'] = [
    cuenta('Calcula $(5 + 2i)(5 - 2i)$', '5 ^ 2 + 2 ^ 2', ['10', '21'],
      'Un complejo por su conjugado da la suma de los cuadrados: $25 - 4i^2 = 25 + 4 = 29$, porque $i^2 = -1$.',
      'Es una suma por una diferencia: a² − (bi)². Recuerda qué vale i² y qué le hace al signo.'),
    escala('Multiplica $(2 + 3i)(1 - i)$',
      [['2 − 2i + 3i − 3i²', '2 − 2i + 3i + 3i²'], ['i² = −1', 'i² = 1'], ['5 + i', '−1 + i', '5 − i']],
      'Se reparte como con binomios: $2 - 2i + 3i - 3i^2$. Como $i^2 = -1$, el último término vale $+3$: queda $5 + i$.',
      'Reparte cada término y fíjate en el signo de 3i por −i. Luego cambia i² por su valor.'),
    cuenta('Módulo del complejo $z = 6 - 8i$', 'r ( 6 ^ 2 + ( -8 ) ^ 2 )', ['14'],
      '$|z| = \\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10$: es la distancia del punto $(6, -8)$ al origen.',
      'El complejo es un punto del plano: su módulo es la hipotenusa del triángulo que forman sus dos partes.'),
    escala('Escribe en forma estándar $\\dfrac{4 + 2i}{1 + i}$',
      [['Multiplica arriba y abajo por 1 − i', 'Multiplica arriba y abajo por 1 + i', 'Divide parte real e imaginaria por separado'], ['(6 − 2i) ÷ 2', '(2 + 6i) ÷ 2', '(6 − 2i) ÷ 0'], ['3 − i', '1 + 3i', '6 − 2i']],
      'Se multiplica por el conjugado del denominador: abajo queda $1 + 1 = 2$ y arriba $(4 + 2i)(1 - i) = 6 - 2i$. Al dividir entre 2: $3 - i$.',
      'Para quitar la i del denominador se usa su conjugado: el mismo número con el signo de la parte imaginaria cambiado.'),
    parejas('Une cada expresión con su valor',
      ['i²', 'i³', 'i⁴', 'i⁹', '√(−16)'], ['−1', '−i', '1', 'i', '4i', '−4', '16i'],
      'Las potencias de $i$ se repiten de cuatro en cuatro: $i, -1, -i, 1$. Como $9 = 8 + 1$, $i^9 = i$. Y $\\sqrt{-16} = \\sqrt{16}\\,\\sqrt{-1} = 4i$.',
      'Cada vez que juntas cuatro i obtienes 1. Divide el exponente entre 4 y mira lo que sobra.'),
  ];
  EX['alg-1'] = [
    escala('Resuelve $3x - 7 = 11$',
      [['3x = 11 + 7', '3x = 11 − 7'], ['x = 18 ÷ 3', 'x = 18 − 3', 'x = 4 ÷ 3'], ['x = 6', 'x = 15']],
      'Para dejar sola a $x$ se deshace cada operación con su contraria, en los dos lados: se suma 7 y luego se divide entre 3.',
      'Deshaz la resta sumando 7 en los dos lados. Después, el 3 no está restando: está multiplicando.'),
    escala('Resuelve $4(x - 1) = 2x + 10$',
      [['4x − 4 = 2x + 10', '4x − 1 = 2x + 10'], ['2x = 14', '2x = 6', '6x = 14'], ['x = 7', 'x = 3']],
      'El 4 multiplica a los dos términos del paréntesis. Luego se juntan las $x$ a un lado ($4x - 2x$) y los números al otro ($10 + 4$).',
      'Primero quita el paréntesis repartiendo el 4 a todo. Después lleva las x a un lado restando 2x en los dos.'),
    P('balanza-exponencial', 'Mueve $x$ hasta que los dos lados de la ecuación **pesen lo mismo**', { rounds: [
      { tex: '2x + 3 = x + 8', txt: '2x + 3 = x + 8', L: x => 2 * x + 3, R: x => x + 8, x: 5 },
      { tex: '5 - x = 2x - 4', txt: '5 − x = 2x − 4', L: x => 5 - x, R: x => 2 * x - 4, x: 3 },
      { tex: '\\tfrac{x}{2} + 1 = 4', txt: 'x/2 + 1 = 4', L: x => x / 2 + 1, R: () => 4, x: 6 },
    ] }, 'Resolver una ecuación es hallar el valor que equilibra los dos lados: $x = 5$, $x = 3$ y $x = 6$.',
      'Mira hacia qué lado cae la balanza: si pesa más el lado que crece más rápido con x, baja x; si no, súbela. Luego comprueba despejando.'),
    escala('Un número, más su doble, más 6, da 30. ¿Qué número es?',
      [['x + 2x + 6 = 30', 'x + 2 + 6 = 30', '2x + 6 = 30'], ['3x = 24', '3x = 36'], ['x = 8', 'x = 12']],
      'El doble del número es $2x$: $x + 2x + 6 = 30$, luego $3x = 24$ y $x = 8$. Se comprueba: $8 + 16 + 6 = 30$.',
      'Llama x al número y traduce frase por frase: «su doble» es dos veces x, no el número 2.'),
    cuenta('Ana tiene 3 años más que Beto y entre los dos suman 21. ¿Cuántos años tiene **Beto**?', '( 21 - 3 ) / 2', ['12'],
      'Si Beto tiene $x$, Ana tiene $x + 3$: $2x + 3 = 21$, así que $x = 9$.',
      'Quita primero los 3 años de ventaja de Ana: lo que queda se reparte por igual entre los dos.', 'años'),
  ];
  EX['alg-4'] = [
    P('raices-imanes', 'Pon los imanes en las **raíces** de cada parábola y ajusta $a$ para calcarla', { rounds: [
      { roots: [1, 4], a: 1, xr: [-2, 7], yr: [-4, 6], mark: [0, 4] },
      { roots: [-3, 1], a: -1, xr: [-5, 3], yr: [-3, 6], mark: [0, 3] },
      { roots: [2, 2], a: 1, xr: [-1, 5], yr: [-2, 6], mark: [0, 4] },
    ] }, '1) $y = (x - 1)(x - 4)$. 2) $y = -(x + 3)(x - 1)$, que abre hacia abajo. 3) $y = (x - 2)^2$: toca el eje en un solo punto, una raíz doble.',
      'Las raíces son los cortes con el eje x; cada una da un factor (x − r). Si la curva solo toca el eje y se devuelve, la raíz va dos veces.'),
    cuenta('Discriminante $b^2 - 4ac$ de $x^2 + 4x + 7$', '4 ^ 2 - 4 * 1 * 7', ['2'],
      '$\\Delta = 16 - 28 = -12$. Como es negativo, la ecuación $x^2 + 4x + 7 = 0$ no tiene raíces reales.',
      'Identifica a, b y c en orden: el número de x², el de x y el que va solo.'),
    escala('¿Cuántas raíces reales tiene $2x^2 - 3x + 5 = 0$?',
      [['Δ = (−3)² − 4·2·5', 'Δ = −3² − 4·2·5', 'Δ = (−3)² + 4·2·5'], ['Δ = −31', 'Δ = 49', 'Δ = −49'], ['No hay raíces reales', 'Dos raíces reales distintas', 'Una raíz doble']],
      '$\\Delta = 9 - 40 = -31 < 0$: la parábola no toca el eje $x$, así que no hay raíces reales (son dos complejas conjugadas).',
      'El signo del discriminante decide: positivo, dos raíces; cero, una doble; negativo, ninguna real. Ojo con el cuadrado de −3.'),
    escala('Resuelve $x^2 - 6x + 4 = 0$ con la fórmula general',
      [['x = (6 ± √(36 − 16)) ÷ 2', 'x = (−6 ± √(36 − 16)) ÷ 2', 'x = (6 ± √(36 + 16)) ÷ 2'], ['x = (6 ± 2√5) ÷ 2', 'x = (6 ± √20) ÷ 4'], ['x = 3 ± √5', 'x = 3 ± 2√5', 'x = 6 ± √5']],
      'Con $a = 1$, $b = -6$, $c = 4$: $x = \\dfrac{6 \\pm \\sqrt{20}}{2}$. Como $\\sqrt{20} = 2\\sqrt5$, al dividir todo entre 2 queda $3 \\pm \\sqrt5$.',
      'En la fórmula va −b, y b ya es negativo. Al simplificar, el 2 de abajo divide a los dos términos de arriba.'),
    escala('Un rectángulo tiene área 40 y su largo mide 3 más que su ancho. ¿Cuánto miden?',
      [['x(x + 3) = 40', 'x + (x + 3) = 40', 'x · 3x = 40'], ['x² + 3x − 40 = 0', 'x² + 3x + 40 = 0'], ['(x + 8)(x − 5) = 0', '(x − 8)(x + 5) = 0'], ['ancho 5 y largo 8', 'ancho 8 y largo 11']],
      'Si el ancho es $x$, el largo es $x + 3$ y el área $x(x + 3) = 40$. La ecuación da $x = 5$ o $x = -8$; una medida no puede ser negativa.',
      'El área es ancho por largo, no la suma. Al final descarta la solución que no puede ser una medida.'),
  ];
  BOSS.cuadraticas = { id: 'jefe-alg-cuadraticas', name: 'el Guardián de la Parábola', color: 'mint', title: 'El Guardián de la Parábola',
    intro: ['Al cierre del mundo espera el **Guardián de la Parábola**. Para pasar hay que dominar los complejos, las rectas y las ecuaciones cuadráticas.', 'Arma cada respuesta paso a paso y ataca cuando la ruta esté completa. Aquí se piensa, no se corre.'],
    phases: [
      ['Fase 1 · Números complejos', [
        ['(1 + i)²', [['1 + 2i + i²', '1 + i²', '1 + 2i − i²'], ['2i', '0', '2 + 2i']]],
        ['Raíces de x² + 9 = 0', [['x² = −9', 'x² = 9'], ['x = ±3i', 'x = ±3', 'x = ±9i']]],
      ]],
      ['Fase 2 · Rectas y parábolas', [
        ['Vértice de y = x² − 6x + 5', [['h = −b ÷ 2a = 3', 'h = b ÷ 2a = −3', 'h = −b ÷ a = 6'], ['k = 9 − 18 + 5 = −4', 'k = 9 + 18 + 5 = 32'], ['V(3, −4)', 'V(−3, 32)', 'V(3, 4)']]],
        ['Resuelve 5 − 2(x + 1) = 9', [['5 − 2x − 2 = 9', '5 − 2x + 2 = 9', '3(x + 1) = 9'], ['−2x = 6', '−2x = 2', '2x = 6'], ['x = −3', 'x = 3', 'x = −1']]],
      ]],
      ['Fase 3 · Ecuaciones cuadráticas', [
        ['Resuelve x² − x − 12 = 0', [['(x − 4)(x + 3) = 0', '(x + 4)(x − 3) = 0', '(x − 6)(x + 2) = 0'], ['x = 4  o  x = −3', 'x = −4  o  x = 3']]],
        ['¿Cuántas raíces reales tiene x² + 2x + 1 = 0?', [['Δ = 4 − 4 = 0', 'Δ = 4 + 4 = 8', 'Δ = 2 − 4 = −2'], ['Una raíz doble: x = −1', 'Dos raíces distintas', 'Ninguna raíz real']]],
      ]],
    ] };
  EXAM.cuadraticas = { id: 'exam-alg-cuadraticas', title: 'Números complejos y ecuaciones cuadráticas', items: [
    ['alg-23c', 'Un complejo por su conjugado da $a^2 + b^2$, porque $i^2 = -1$.',
      cuenta('Calcula $(2 - i)(2 + i)$', '2 ^ 2 + 1 ^ 2', ['3'], 'Suma por diferencia: $4 - i^2 = 4 + 1 = 5$.', 'Suma por diferencia, y luego el valor de i² cambia el signo.')],
    ['alg-1', 'Para despejar se hace la misma operación en los dos lados; un número que multiplica a un paréntesis se reparte a todos sus términos.',
      escala('Resuelve $2(x + 3) = x - 4$', [['2x + 6 = x − 4', '2x + 3 = x − 4'], ['x = −10', 'x = −7', 'x = 2']], '$2x + 6 = x - 4$, así que $x = -10$.', 'Reparte el 2 a los dos términos del paréntesis antes de juntar las x.')],
    ['alg-4a', 'El vértice de $y = ax^2 + bx + c$ está en $h = -\\tfrac{b}{2a}$ y $k$ es el valor de la función en $h$.',
      P('mueve-parabola', 'Pon el vértice y la abertura para que tu parábola sea la de la ecuación', { rounds: [{ a: 1, b: -6, c: 8 }] }, '$x^2 - 6x + 8 = (x - 3)^2 - 1$: vértice $(3, -1)$ y abertura 1.', 'La primera coordenada del vértice es −b entre 2a; la segunda sale de evaluar ahí.')],
    ['alg-4', 'El discriminante $b^2 - 4ac$ dice cuántas raíces reales hay.',
      cuenta('Discriminante de $3x^2 - 2x - 1$', '( -2 ) ^ 2 - 4 * 3 * -1', [], '$4 + 12 = 16$: positivo, dos raíces reales.', 'Cuida los signos: b es negativo y c también.')],
    ['alg-4', 'Si un producto es cero, alguno de los factores es cero.',
      escala('Resuelve $x^2 + 2x - 8 = 0$', [['(x + 4)(x − 2) = 0', '(x − 4)(x + 2) = 0'], ['x = −4  o  x = 2', 'x = 4  o  x = −2']], 'Dos números de producto $-8$ y suma $2$: $4$ y $-2$. Cada factor igualado a cero da una raíz.', 'La raíz tiene el signo contrario al número del factor.')],
  ] };

  // ====================== Cordillera Cúbica ======================
  EX['alg-23b'] = [
    escala('Divide $(x^2 + 7x + 12) \\div (x + 3)$',
      [['x² + 7x + 12 = (x + 3)(x + 4)', 'x² + 7x + 12 = (x + 3)(x + 9)', 'x² + 7x + 12 = (x + 6)(x + 2)'], ['Cociente x + 4, residuo 0', 'Cociente x + 9, residuo 0', 'Cociente x + 4, residuo 3']],
      'Como $x^2 + 7x + 12 = (x + 3)(x + 4)$, la división es exacta: cociente $x + 4$ y residuo 0.',
      'Dividir es deshacer una multiplicación: ¿por qué hay que multiplicar a x + 3 para obtener el polinomio?'),
    parejas('Une cada división con su cociente y su residuo',
      ['(x² + 5x + 7) ÷ (x + 2)', '(x² − 1) ÷ (x − 1)', '(x² + 4x + 5) ÷ (x + 1)', '(2x² + 3x) ÷ x'],
      ['x + 3, residuo 1', 'x + 1, residuo 0', 'x + 3, residuo 2', '2x + 3, residuo 0', 'x + 3, residuo 0', 'x − 1, residuo 0'],
      'Siempre se cumple dividendo = divisor · cociente + residuo. Por ejemplo $(x + 2)(x + 3) = x^2 + 5x + 6$, y falta 1 para llegar a $x^2 + 5x + 7$.',
      'Multiplica el divisor por el cociente que creas y mira cuánto falta para llegar al dividendo: eso es el residuo.'),
    cuenta('Si $(a - 2)x^2 + 5x = 3x^2 + 5x$ para todo $x$, ¿cuánto vale $a$?', '3 + 2', ['1', '6'],
      'Dos polinomios son iguales cuando sus coeficientes coinciden uno a uno: $a - 2 = 3$, así que $a = 5$.',
      'Compara solo los números que acompañan a x² en los dos lados.'),
    escala('Halla $a$, $b$ y $c$ si $(a + 1)x^2 + (b - 3)x + c = 2x^2 + 4$ para todo $x$',
      [['Iguala coeficiente a coeficiente', 'Reemplaza x = 0 y nada más'], ['a + 1 = 2,  b − 3 = 0,  c = 4', 'a + 1 = 2,  b − 3 = 4,  c = 0'], ['a = 1, b = 3, c = 4', 'a = 1, b = 7, c = 0', 'a = 3, b = 3, c = 4']],
      'A la derecha no hay término en $x$: su coeficiente es 0. Entonces $a + 1 = 2$, $b - 3 = 0$ y $c = 4$.',
      'Un término que no aparece tiene coeficiente cero. Escribe la derecha como 2x² + 0x + 4 y compara.'),
    cuenta('Se divide un polinomio de grado 5 entre uno de grado 2. ¿Qué grado tiene el **cociente**?', '5 - 2', ['10', '7'],
      'Al dividir potencias se restan los exponentes: el término principal del cociente es $x^5 \\div x^2 = x^3$.',
      'Mira solo los términos más altos de cada polinomio y divídelos.'),
  ];
  EX['alg-92'] = [
    P('division-sintetica', 'Elige el número $r$ que deja **residuo 0**: entonces $x - r$ es un factor', { rounds: [{ coef: [1, -1, -10, -8], goal: 'zero' }, { coef: [1, 0, -7, 6], goal: 'zero' }, { coef: [2, 1, -5, 2], goal: 'zero' }] },
      'El residuo de dividir entre $x - r$ es $P(r)$. Por eso las raíces dejan residuo 0: $x^3 - x^2 - 10x - 8 = (x + 1)(x + 2)(x - 4)$, $x^3 - 7x + 6 = (x - 1)(x - 2)(x + 3)$ y $2x^3 + x^2 - 5x + 2$ se anula en $x = 1$ y en $x = -2$.',
      'Solo tienes cuatro divisiones por ronda. Los candidatos enteros son los divisores del último número; y si dos residuos tienen signos contrarios, entre esos dos valores hay una raíz.'),
    P('division-sintetica', 'Ahora busca el $r$ que deja el residuo pedido', { rounds: [{ coef: [1, 1, -4, 2], goal: 'value', value: 26 }, { coef: [1, -3, 0, 5], goal: 'value', value: 1 }] },
      'El residuo es el valor del polinomio en $r$: $P(3) = 27 + 9 - 12 + 2 = 26$, y en el segundo $P(2) = 8 - 12 + 5 = 1$ (también $P(-1) = 1$).',
      'Tienes pocas divisiones: no las gastes a ciegas. Mira si el residuo que te salió se pasa o se queda corto y decide hacia dónde mover r.'),
    cuenta('Sin dividir: residuo de $x^3 + 2x^2 - 5$ entre $x - 2$', '2 ^ 3 + 2 * 2 ^ 2 - 5', [],
      'Teorema del residuo: es $P(2) = 8 + 8 - 5 = 11$.',
      'El divisor x − 2 se anula en x = 2: evalúa el polinomio ahí.'),
    escala('¿Para qué $k$ es $x - 1$ un factor de $x^3 + kx - 4$?',
      [['P(1) = 0', 'P(−1) = 0', 'P(0) = 0'], ['1 + k − 4 = 0', '−1 − k − 4 = 0'], ['k = 3', 'k = −5', 'k = 4']],
      'Teorema del factor: $x - 1$ es factor justo cuando $P(1) = 0$. Entonces $1 + k - 4 = 0$ y $k = 3$.',
      'Ser factor quiere decir dejar residuo cero. ¿En qué valor de x se anula x − 1?'),
    escala('Lee la división sintética de $x^3 - 4x^2 + x + 6$ entre $x - 2$',
      [['Baja el 1; 1 · 2 = 2; −4 + 2 = −2', 'Baja el 1; 1 · 2 = 2; −4 − 2 = −6'], ['−2 · 2 = −4; 1 − 4 = −3', '−2 · 2 = −4; 1 + 4 = 5'], ['Cociente x² − 2x − 3, residuo 0', 'Cociente x² − 2x − 3, residuo 6', 'Cociente x³ − 2x² − 3x']],
      'La fila de abajo es $1, -2, -3, 0$: los tres primeros son los coeficientes del cociente, un grado menor, y el último es el residuo.',
      'En cada columna se SUMA lo de arriba con el producto. El cociente tiene un grado menos que el polinomio.'),
  ];
  EX['alg-93'] = [
    P('raices-imanes', 'Pon los imanes en los **ceros** de cada polinomio y ajusta $a$', { rounds: [
      { roots: [-3, 1, 2], a: 1, xr: [-5, 4], yr: [-8, 14], mark: [0, 6] },
      { roots: [-1, -1, 2], a: 1, xr: [-4, 4], yr: [-6, 6], mark: [0, -2] },
    ] }, '1) $y = (x + 3)(x - 1)(x - 2)$, que en $x = 0$ vale 6. 2) $y = (x + 1)^2(x - 2)$: en $-1$ la curva rebota porque el cero es doble.',
      'Cada corte con el eje es un cero. Donde la curva toca el eje y se devuelve, el cero cuenta dos veces: pon dos imanes ahí.'),
    escala('¿Qué número **no** puede ser cero racional de $2x^3 - 3x^2 + x - 6$?',
      [['p divide a 6 y q divide a 2', 'p divide a 2 y q divide a 6'], ['±1, ±2, ±3, ±6, ±½, ±3/2', '±1, ±2, ±½, ±⅓, ±⅙, ±⅔'], ['¼ no puede ser cero racional', '3/2 no puede ser cero racional']],
      'Un cero racional $\\tfrac{p}{q}$ tiene $p$ divisor del término independiente (6) y $q$ divisor del coeficiente principal (2). Un denominador 4 es imposible.',
      'El numerador sale del último número y el denominador del primero. Mira qué denominadores son posibles.'),
    escala('Regla de los signos de Descartes para $f(x) = x^3 - 2x^2 - x + 2$',
      [['Signos: +, −, −, +', 'Signos: +, −, +, +'], ['2 cambios de signo', '3 cambios de signo', '1 cambio de signo'], ['2 o 0 raíces positivas', 'Exactamente 3 raíces positivas', '1 raíz positiva']],
      'De $+$ a $-$ hay un cambio, de $-$ a $-$ ninguno y de $-$ a $+$ otro: 2 cambios. El número de raíces positivas es ese o baja de dos en dos.',
      'Recorre los coeficientes en orden y cuenta cada vez que el signo cambia respecto al anterior.'),
    cuenta('Un polinomio con coeficientes racionales tiene como ceros a $2$, $-1$ y $3 + \\sqrt2$. ¿Cuál es su **grado mínimo**?', '1 + 1 + 2', ['3'],
      'Con coeficientes racionales, los ceros con raíz vienen en parejas conjugadas: si $3 + \\sqrt2$ es cero, también $3 - \\sqrt2$. Son 4 ceros.',
      'El cero con raíz no puede venir solo: trae a su conjugado.'),
    escala('Multiplicidad de los ceros de $f(x) = x^2(x - 3)(x + 1)^3$',
      [['El exponente de cada factor es su multiplicidad', 'El número dentro del factor es su multiplicidad'], ['0 es doble, 3 es simple, −1 es triple', '0 es simple, 3 es triple, −1 es simple'], ['En 0 rebota; en 3 y en −1 cruza', 'En 0 cruza; en 3 rebota']],
      'La multiplicidad es cuántas veces aparece el factor. Con multiplicidad par la gráfica toca el eje y rebota; con impar, lo cruza.',
      'El cero sale de igualar el factor a cero; la multiplicidad es el exponente que lleva ese factor.'),
  ];
  BOSS['grado-superior'] = { id: 'jefe-alg-grado-superior', name: 'el Guardián de las Raíces', color: 'coral', title: 'El Guardián de las Raíces',
    intro: ['Al cierre del mundo espera el **Guardián de las Raíces**. Sus retos son de división, residuos y ceros de polinomios.', 'Cada reto se responde con una ruta de pasos. Elige con calma: un paso que no se justifica cuesta un corazón.'],
    phases: [
      ['Fase 1 · División', [
        ['Residuo de x³ − 3x + 1 entre x − 2', [['Es P(2)', 'Es P(−2)'], ['8 − 6 + 1', '−8 + 6 + 1', '8 + 6 + 1'], ['3', '−1', '15']]],
        ['(x² + x − 6) ÷ (x − 2)', [['x² + x − 6 = (x − 2)(x + 3)', 'x² + x − 6 = (x + 2)(x − 3)'], ['Cociente x + 3, residuo 0', 'Cociente x − 3, residuo 0', 'Cociente x + 3, residuo 6']]],
      ]],
      ['Fase 2 · Teorema del factor', [
        ['¿x + 1 es factor de x³ + x² − x − 1?', [['Evalúa P(−1)', 'Evalúa P(1)', 'Evalúa P(0)'], ['−1 + 1 + 1 − 1 = 0', '−1 − 1 − 1 − 1 = −4'], ['Sí: el residuo es 0', 'No: el residuo es −4']]],
        ['k para que x − 2 sea factor de x² + kx − 6', [['P(2) = 0', 'P(−2) = 0'], ['4 + 2k − 6 = 0', '4 − 2k − 6 = 0'], ['k = 1', 'k = −1', 'k = 5']]],
      ]],
      ['Fase 3 · Ceros', [
        ['Ceros de x³ − 4x', [['x(x² − 4)', 'x(x² + 4)', 'x²(x − 4)'], ['x(x − 2)(x + 2)', 'x(x − 2)²'], ['0, 2 y −2', '0 y 2', '0 y 4']]],
        ['Ceros de (x − 1)²(x + 5)', [['1 es doble y −5 es simple', '1 es simple y −5 es doble', '−1 es doble y 5 es simple'], ['La curva rebota en 1 y cruza en −5', 'La curva cruza en 1 y rebota en −5']]],
      ]],
    ] };
  EXAM['grado-superior'] = { id: 'exam-alg-grado-superior', title: 'Polinomios de grado superior', items: [
    ['alg-23b', 'Dividendo = divisor · cociente + residuo.',
      escala('Divide $(x^2 + 2x - 3) \\div (x - 1)$', [['x² + 2x − 3 = (x − 1)(x + 3)', 'x² + 2x − 3 = (x + 1)(x − 3)'], ['Cociente x + 3, residuo 0', 'Cociente x − 3, residuo 0', 'Cociente x + 3, residuo −3']], '$x^2 + 2x - 3 = (x - 1)(x + 3)$: cociente $x + 3$ y residuo 0.', 'Busca por qué hay que multiplicar a x − 1 para obtener el polinomio.')],
    ['alg-92', 'Si $P(r) = 0$, entonces $x - r$ es factor de $P$.',
      P('division-sintetica', 'Elige un $r$ que deje residuo 0', { rounds: [{ coef: [1, -4, 1, 6], goal: 'zero' }] }, '$x^3 - 4x^2 + x + 6 = (x + 1)(x - 2)(x - 3)$: sirven $-1$, $2$ y $3$.', 'Los candidatos son los divisores de 6, positivos y negativos; el signo de cada residuo te dice entre cuáles está la raíz.')],
    ['alg-92', 'El residuo de dividir $P(x)$ entre $x - r$ es $P(r)$.',
      cuenta('Sin dividir: residuo de $2x^3 - x + 5$ entre $x + 1$', '2 * ( -1 ) ^ 3 - -1 + 5', [], 'Teorema del residuo: $P(-1) = -2 + 1 + 5 = 4$.', 'x + 1 se anula en x = −1: evalúa ahí, con cuidado con los signos.')],
    ['alg-93', 'Cada cero $r$ aporta un factor $(x - r)$.',
      P('raices-imanes', 'Pon los imanes en los ceros y ajusta $a$', { rounds: [{ roots: [-3, 0, 2], a: 1, xr: [-5, 4], yr: [-8, 10], mark: [1, -4] }] }, '$y = x(x + 3)(x - 2)$, que en $x = 1$ vale $1 \\cdot 4 \\cdot (-1) = -4$.', 'Cada corte con el eje x es un cero.')],
    ['alg-93', 'Descartes: el número de raíces positivas es el de cambios de signo, o menor en un número par.',
      escala('¿Cuántas raíces **positivas** puede tener $x^3 + 2x^2 + x + 3$?', [['Signos: +, +, +, +', 'Signos: +, −, +, −'], ['0 cambios de signo', '3 cambios de signo'], ['Ninguna raíz positiva', '3 o 1 raíces positivas']], 'Todos los coeficientes son positivos: no hay cambios de signo y por eso no hay raíces positivas.', 'Cuenta los cambios de signo entre coeficientes seguidos.')],
  ] };

  // ====================== Río de Asíntotas ======================
  EX['alg-25a'] = [
    P('cancela-factores', '**Simplifica** cada fracción cancelando factores iguales. Cuidado: los términos que se suman no se cancelan', { rounds: [
      { top: ['x − 4', 'x + 1'], bottom: ['x + 1', 'x − 6'] }, { top: ['2', 'x + 2'], bottom: ['x + 2', 'x − 2'] }, { top: ['x', '3'], bottom: ['x'], sumTop: true }, { top: ['x', 'x − 1'], bottom: ['x − 1', 'x', 'x + 4'] },
    ] }, '$\\dfrac{(x - 4)(x + 1)}{(x + 1)(x - 6)} = \\dfrac{x - 4}{x - 6}$ y $\\dfrac{2(x + 2)}{(x + 2)(x - 2)} = \\dfrac{2}{x - 2}$. En $\\dfrac{x + 3}{x}$ la $x$ de arriba está sumando: no es un factor y no se cancela. En la última queda $\\dfrac{1}{x + 4}$.',
      'Solo se cancela lo que multiplica a TODO el piso. Si arriba hay una suma, sus pedazos no son factores.'),
    escala('¿Qué valores quedan fuera del **dominio** de $\\dfrac{x + 1}{x^2 - 4}$?',
      [['El denominador no puede ser 0', 'El numerador no puede ser 0'], ['x² − 4 = 0', 'x + 1 = 0'], ['x ≠ 2 y x ≠ −2', 'x ≠ −1', 'x ≠ 4']],
      'No se puede dividir entre cero: se excluyen los valores que anulan el denominador, $x^2 - 4 = (x - 2)(x + 2) = 0$.',
      'El numerador sí puede valer cero (la fracción da 0). Lo prohibido es el cero abajo.'),
    escala('Simplifica $\\dfrac{x^2 - 25}{x^2 + 5x}$ y di para qué $x$ vale',
      [['Factoriza arriba y abajo', 'Cancela x² arriba y abajo'], ['(x − 5) ÷ x', '−25 ÷ 5x', '(x − 5) ÷ (x + 5)'], ['Vale si x ≠ 0 y x ≠ −5', 'Vale si x ≠ 0', 'Vale para todo x']],
      'Primero se factoriza y luego se cancela el factor común $(x + 5)$. El valor $x = -5$ sigue excluido aunque el factor ya no se vea.',
      'x² no es un factor del numerador: está restando con 25. Factoriza antes de cancelar, y no olvides lo que cancelaste al dar el dominio.'),
    P('cruz-asintotas', 'Lleva la **cruz de asíntotas** a su lugar en cada función racional', { rounds: [{ p: 2, q: 1, h: 3, xr: [-6, 8], yr: [-6, 8] }, { p: -1, q: 4, h: -2, xr: [-7, 5], yr: [-6, 6] }] },
      'La asíntota vertical está donde el denominador vale cero y la horizontal es el cociente de los coeficientes de $x$: 1) $x = 3$, $y = 2$. 2) $x = -2$, $y = -1$.',
      'La vertical va donde se anula el denominador. Para la horizontal piensa en x enorme: los números sueltos dejan de pesar.'),
    cuenta('Valor de $\\dfrac{x^2 - 9}{x - 3}$ en $x = 5$ (simplifica antes)', '5 + 3', ['9', '2'],
      '$\\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$ para $x \\ne 3$; en $x = 5$ vale 8.',
      'El numerador es una diferencia de cuadrados: uno de sus factores es igual al denominador.'),
  ];
  EX['alg-25b'] = [
    escala('Suma $\\dfrac{1}{x} + \\dfrac{1}{x + 1}$',
      [['Denominador común: x(x + 1)', 'Denominador común: 2x + 1', 'Denominador común: x + (x + 1)'], ['(x + 1 + x) sobre x(x + 1)', '(1 + 1) sobre x(x + 1)'], ['(2x + 1) ÷ (x² + x)', '2 ÷ (x² + x)', '2 ÷ (2x + 1)']],
      'El denominador común es el producto $x(x + 1)$. Cada fracción se amplifica por lo que le falta: $\\dfrac{x + 1}{x(x + 1)} + \\dfrac{x}{x(x + 1)} = \\dfrac{2x + 1}{x^2 + x}$.',
      'Igual que con números: el denominador común se arma multiplicando, y cada numerador se multiplica por el factor que le faltaba a su denominador.'),
    P('cancela-factores', 'Multiplica y **simplifica**: cancela los factores que estén arriba y abajo', { rounds: [
      { top: ['x', 'x + 1'], bottom: ['x + 1', 'x', 'x'] }, { top: ['x − 2', 'x + 5'], bottom: ['x + 5', 'x − 2', 'x + 1'] }, { top: ['x', '1'], bottom: ['x', '3'], sumTop: true, sumBottom: true },
    ] }, '$\\dfrac{x}{x + 1} \\cdot \\dfrac{x + 1}{x^2} = \\dfrac{1}{x}$ y $\\dfrac{(x - 2)(x + 5)}{(x + 5)(x - 2)(x + 1)} = \\dfrac{1}{x + 1}$. En $\\dfrac{x + 1}{x + 3}$ no hay factores: nada se cancela.',
      'Al multiplicar fracciones todo lo de arriba queda multiplicando y todo lo de abajo también: ahí sí se cancelan parejas iguales.'),
    escala('Divide $\\dfrac{x}{3} \\div \\dfrac{x^2}{6}$',
      [['Por el recíproco: x/3 · 6/x²', 'Arriba con arriba: x ÷ x²'], ['6x ÷ 3x²', 'x³ ÷ 18'], ['2 ÷ x', '2x', 'x ÷ 2']],
      'Dividir es multiplicar por el recíproco: $\\dfrac{x}{3} \\cdot \\dfrac{6}{x^2} = \\dfrac{6x}{3x^2} = \\dfrac{2}{x}$.',
      'Voltea la segunda fracción y multiplica. Luego simplifica números con números y x con x.'),
    escala('Simplifica la fracción compleja $\\dfrac{\\frac{1}{x} - \\frac{1}{2}}{x - 2}$',
      [['Arriba: (2 − x) ÷ 2x', 'Arriba: (x − 2) ÷ 2x', 'Arriba: 1 ÷ (x − 2)'], ['2 − x = −(x − 2)', '2 − x = x − 2'], ['−1 ÷ 2x', '1 ÷ 2x', '−1 ÷ (x − 2)']],
      'Arriba, con denominador común $2x$: $\\dfrac{2 - x}{2x}$. Como $2 - x = -(x - 2)$, se cancela con el $x - 2$ de abajo y queda $-\\dfrac{1}{2x}$.',
      'Resuelve primero la resta de arriba. Después fíjate en que 2 − x y x − 2 son opuestos, no iguales.'),
    escala('Mínimo común denominador de $\\dfrac{1}{x^2 - 9}$ y $\\dfrac{1}{x^2 + 3x}$',
      [['x² − 9 = (x − 3)(x + 3)', 'x² − 9 = (x − 3)²'], ['x² + 3x = x(x + 3)', 'x² + 3x = 3x(x + 1)'], ['x(x − 3)(x + 3)', 'x(x − 3)(x + 3)²', '(x − 3)(x + 3)']],
      'Se factoriza cada denominador y se toma cada factor una vez con su mayor exponente: $x$, $(x - 3)$ y $(x + 3)$.',
      'El factor que comparten no se repite: basta una copia. Los que no comparten sí van todos.'),
  ];
  EX['alg-101'] = [
    P('afina-sistema', 'Mueve los coeficientes para cumplir la **meta** de cada ronda y mira qué les pasa a las rectas', { rounds: [
      { e1: [1, 1, 0], e2: [1, -1, 0], free: [[0, 2], [1, 2]], goal: 'punto', P: [3, 1] },
      { e1: [1, 2, 4], e2: [2, 1, 6], free: [[1, 1]], goal: 'ninguna' },
      { e1: [2, 1, 4], e2: [4, 1, 5], free: [[1, 1], [1, 2]], goal: 'infinitas' },
    ] }, 'Con solución $(3, 1)$: $x + y = 4$ y $x - y = 2$. Sin solución: $2x + 4y = 6$ es paralela a $x + 2y = 4$. Infinitas: $4x + 2y = 8$ es el doble de $2x + y = 4$, la misma recta.',
      'Resolver un sistema es buscar el punto donde se cruzan las rectas. Paralelas: mismos coeficientes de x y de y en proporción, pero otro número a la derecha.'),
    P('combina-vectores', 'Ronda 1: $x + y = 5,\\; x - y = 1$. Ronda 2: $2x + y = 4,\\; x - 2y = -3$. ¿Cuántas veces va cada **columna** para llegar al lado derecho?', { rounds: [
      { u: [1, 1], v: [1, -1], target: [5, 1], names: ['c₁', 'c₂'] }, { u: [2, 1], v: [1, -2], target: [4, -3], names: ['c₁', 'c₂'] },
    ] }, 'El primero da $x = 3$, $y = 2$ y el segundo $x = 1$, $y = 2$: son las veces que entra cada columna de coeficientes.',
      'La primera columna son los coeficientes de x y la segunda los de y. Acércate con una perilla y corrige con la otra.'),
    escala('Resuelve por sustitución: $y = 2x - 1$ y $3x + y = 9$',
      [['3x + (2x − 1) = 9', '3x + 2x = 9', '3(2x − 1) + y = 9'], ['5x = 10', '5x = 8'], ['x = 2, y = 3', 'x = 2, y = 5', 'x = 8/5, y = 11/5']],
      'Se cambia $y$ por $2x - 1$ en la segunda ecuación: $5x - 1 = 9$, $x = 2$. Luego $y = 2 \\cdot 2 - 1 = 3$.',
      'Sustituir es cambiar la y completa por lo que vale, con su −1 incluido. Al final vuelve a la primera ecuación para hallar y.'),
    escala('Resuelve de abajo hacia arriba: $x + y + z = 6$, $\\;y + z = 5$, $\\;z = 3$',
      [['z = 3', 'z = 5'], ['y = 5 − 3 = 2', 'y = 5 + 3 = 8'], ['x = 6 − 2 − 3 = 1', 'x = 6 − 8 − 3 = −5', 'x = 6 − 2 + 3 = 7']],
      'El sistema ya está escalonado: la última ecuación da $z$, con ella la segunda da $y$ y con las dos la primera da $x$.',
      'Empieza por la ecuación que tiene una sola incógnita y ve reemplazando hacia arriba.'),
    escala('Dos cuadernos y un lápiz cuestan 11 mil; un cuaderno y un lápiz, 7 mil. ¿Cuánto vale cada cosa?',
      [['Resta las ecuaciones: un cuaderno vale 4', 'Suma las ecuaciones: tres cuadernos valen 18', 'Resta las ecuaciones: un lápiz vale 4'], ['Lápiz: 7 − 4 = 3', 'Lápiz: 11 − 4 = 7'], ['Cuaderno 4 mil y lápiz 3 mil', 'Cuaderno 6 mil y lápiz 1 mil', 'Cuaderno 4 mil y lápiz 7 mil']],
      'Las dos compras solo se diferencian en un cuaderno, y la diferencia de precio es $11 - 7 = 4$. Con eso, el lápiz vale $7 - 4 = 3$.',
      'Compara las dos compras: ¿qué tiene de más la primera, y cuánto más cuesta?'),
  ];
  EX['alg-102'] = [
    escala('Halla los puntos donde se cortan $y = x^2$ y $y = x + 6$',
      [['x² = x + 6', 'x² + x + 6 = 0'], ['(x − 3)(x + 2) = 0', '(x + 3)(x − 2) = 0'], ['(3, 9) y (−2, 4)', '(−3, 9) y (2, 4)', '(3, 9) y (−2, −4)']],
      'En los cortes las dos $y$ son iguales: $x^2 - x - 6 = 0$, con raíces $3$ y $-2$. Cada $x$ se lleva a $y = x^2$: $9$ y $4$.',
      'Iguala las dos expresiones de y. Cuando tengas las x, calcula su y con cualquiera de las dos ecuaciones.'),
    escala('Descompón $\\dfrac{5x + 1}{(x - 1)(x + 2)}$ en fracciones parciales',
      [['A/(x − 1) + B/(x + 2)', 'A/(x − 1) + B/(x − 2)', '(Ax + B)/(x − 1)(x + 2)'], ['5x + 1 = A(x + 2) + B(x − 1)', '5x + 1 = A(x − 1) + B(x + 2)'], ['Con x = 1: A = 2. Con x = −2: B = 3', 'Con x = 1: A = 3. Con x = −2: B = 2']],
      'Cada factor lineal distinto da una fracción con una constante arriba. Al quitar denominadores: $5x + 1 = A(x + 2) + B(x - 1)$. Con $x = 1$, $6 = 3A$; con $x = -2$, $-9 = -3B$.',
      'A queda multiplicada por el factor del OTRO denominador. Para hallarlas, usa los valores de x que anulan cada factor.'),
    parejas('Une cada fracción con la **forma** de su descomposición',
      ['1/((x − 1)(x + 4))', '1/(x − 1)²', '1/((x − 1)(x² + 1))', '1/(x²(x + 2))'],
      ['A/(x − 1) + B/(x + 4)', 'A/(x − 1) + B/(x − 1)²', 'A/(x − 1) + (Bx + C)/(x² + 1)', 'A/x + B/x² + C/(x + 2)', 'A/(x − 1) + B/(x² + 1)', 'A/x² + B/(x + 2)'],
      'Un factor lineal da una constante; un factor repetido da una fracción por cada potencia; un factor cuadrático que no se parte lleva arriba $Bx + C$.',
      'Mira cada factor del denominador: ¿es lineal o cuadrático? ¿Está repetido? Un factor al cuadrado necesita dos fracciones.'),
    cuenta('¿Cuántas **constantes** hay que hallar al descomponer $\\dfrac{1}{(x - 1)^2(x^2 + 4)}$?', '2 + 2', ['3', '1'],
      'El factor $(x - 1)^2$ aporta dos fracciones con una constante cada una; el factor cuadrático $x^2 + 4$ aporta una fracción con dos ($Bx + C$). En total 4.',
      'Cuenta por factor: uno lineal repetido dos veces y uno cuadrático que no se puede factorizar.'),
    escala('Dos números suman 7 y su producto es 12. ¿Cuáles son?',
      [['y = 7 − x', 'y = 12 − x'], ['x(7 − x) = 12', 'x + (7 − x) = 12'], ['x² − 7x + 12 = 0', 'x² + 7x + 12 = 0'], ['3 y 4', '−3 y −4', '2 y 6']],
      'De $x + y = 7$ sale $y = 7 - x$; al sustituir en $xy = 12$ queda $x^2 - 7x + 12 = 0 = (x - 3)(x - 4)$.',
      'Despeja una incógnita de la ecuación más sencilla y reemplázala en la otra: queda una cuadrática.'),
  ];
  BOSS.racionales = { id: 'jefe-alg-racionales', name: 'el Guardián de las Fracciones', color: 'sky', title: 'El Guardián de las Fracciones',
    intro: ['Al cierre del mundo espera el **Guardián de las Fracciones**. No deja pasar a quien divida entre cero.', 'Arma la ruta de cada respuesta, de abajo hacia arriba, y ataca. Tienes todo el tiempo para pensar.'],
    phases: [
      ['Fase 1 · Simplificar y asíntotas', [
        ['(x² − 4) ÷ (x² − 2x)', [['(x − 2)(x + 2) sobre x(x − 2)', '(x − 2)² sobre x(x − 2)', 'Cancela x² arriba y abajo'], ['(x + 2) ÷ x', '(x − 2) ÷ x', '−4 ÷ (−2x)'], ['con x ≠ 0 y x ≠ 2', 'con x ≠ 0', 'con x ≠ 2']]],
        ['Asíntotas de y = (3x + 1) ÷ (x − 4)', [['Vertical: x = 4', 'Vertical: x = −4', 'Vertical: x = −⅓'], ['Horizontal: y = 3', 'Horizontal: y = 0', 'Horizontal: y = ¼']]],
      ]],
      ['Fase 2 · Operaciones', [
        ['2/x − 1/(x + 1)', [['Común: x(x + 1)', 'Común: x + 1'], ['(2(x + 1) − x) sobre x(x + 1)', '(2 − 1) sobre x(x + 1)', '(2x − (x + 1)) sobre x(x + 1)'], ['(x + 2) ÷ (x² + x)', '1 ÷ (x² + x)', '(x − 1) ÷ (x² + x)']]],
        ['(x/4) ÷ (x/2)', [['x/4 · 2/x', 'x/4 · x/2'], ['2x ÷ 4x', 'x² ÷ 8'], ['½', 'x²/8', '2']]],
      ]],
      ['Fase 3 · Sistemas y fracciones parciales', [
        ['x + y = 9  y  x − y = 3', [['Suma: 2x = 12', 'Suma: 2x = 6', 'Resta: 2x = 12'], ['x = 6', 'x = 3'], ['y = 3', 'y = 6', 'y = −3']]],
        ['4 ÷ ((x − 1)(x + 3)) en fracciones parciales', [['A/(x − 1) + B/(x + 3)', 'A/(x + 1) + B/(x − 3)'], ['4 = A(x + 3) + B(x − 1)', '4 = A(x − 1) + B(x + 3)'], ['A = 1 y B = −1', 'A = −1 y B = 1', 'A = 1 y B = 1']]],
      ]],
    ] };
  EXAM.racionales = { id: 'exam-alg-racionales', title: 'Expresiones racionales y fracciones parciales', items: [
    ['alg-25a', 'Solo se cancelan factores (lo que multiplica a todo), nunca términos que se suman.',
      P('cancela-factores', 'Simplifica cada fracción', { rounds: [{ top: ['x + 1', 'x − 4'], bottom: ['x − 4', 'x + 6'] }, { top: ['x', '5'], bottom: ['5'], sumTop: true }] }, '$\\dfrac{(x + 1)(x - 4)}{(x - 4)(x + 6)} = \\dfrac{x + 1}{x + 6}$. En $\\dfrac{x + 5}{5}$ el 5 de arriba está sumando: no se cancela.', 'Pregúntate si la ficha multiplica a todo su piso o solo es un sumando.')],
    ['alg-25a', 'La asíntota vertical está donde el denominador se anula; la horizontal, en el cociente de los coeficientes principales.',
      P('cruz-asintotas', 'Lleva la cruz de asíntotas a su lugar', { rounds: [{ p: 1, q: 3, h: 2, xr: [-6, 8], yr: [-6, 8] }] }, 'En $y = \\dfrac{x + 3}{x - 2}$: vertical $x = 2$ y horizontal $y = 1$.', 'La vertical va donde el denominador vale cero.')],
    ['alg-25b', 'Para sumar fracciones algebraicas se busca el mínimo común denominador.',
      escala('Suma $\\dfrac{3}{x} + \\dfrac{2}{x^2}$', [['Común: x²', 'Común: x³', 'Común: 2x'], ['(3x + 2) ÷ x²', '5 ÷ x²', '(3 + 2x) ÷ x²']], 'El común es $x^2$: la primera fracción se amplifica por $x$ y queda $\\dfrac{3x + 2}{x^2}$.', 'x² ya contiene a x: no hace falta multiplicar los dos denominadores.')],
    ['alg-101', 'La solución de un sistema dice cuántas veces entra cada columna de coeficientes.',
      P('combina-vectores', 'Resuelve $x + 2y = 4,\\; 2x - y = 3$ mirándolo por columnas', { rounds: [{ u: [1, 2], v: [2, -1], target: [4, 3], names: ['c₁', 'c₂'] }] }, '$x = 2$ y $y = 1$: $2 + 2 = 4$ y $4 - 1 = 3$.', 'La primera columna son los coeficientes de x; la segunda, los de y.')],
    ['alg-102', 'En los puntos de corte las dos expresiones de $y$ valen lo mismo.',
      escala('¿Dónde se cortan $y = x^2$ y $y = x + 2$?', [['x² − x − 2 = 0', 'x² + x + 2 = 0'], ['(x − 2)(x + 1) = 0', '(x + 2)(x − 1) = 0'], ['(2, 4) y (−1, 1)', '(−2, 4) y (1, 1)']], '$x^2 = x + 2$ da $x = 2$ y $x = -1$; sus alturas son $4$ y $1$.', 'Iguala las dos y, pasa todo a un lado y factoriza.')],
  ] };

  // ====================== Selva Exponencial ======================
  EX['alg-71'] = [
    P('balanza-exponencial', 'Mueve $x$ hasta que la balanza quede en **equilibrio**', { rounds: [
      { tex: '2^{x} = 32', txt: '2ˣ = 32', L: x => 2 ** x, R: () => 32, x: 5 },
      { tex: '3^{x+1} = 27', txt: '3ˣ⁺¹ = 27', L: x => 3 ** (x + 1), R: () => 27, x: 2 },
      { tex: '5^{2x} = 25^{3}', txt: '5²ˣ = 25³', L: x => 5 ** (2 * x), R: () => 25 ** 3, x: 3 },
    ] }, '$32 = 2^5$, así que $x = 5$. $27 = 3^3$: $x + 1 = 3$ y $x = 2$. $25^3 = 5^6$: $2x = 6$ y $x = 3$.',
      'Escribe el número de la derecha como potencia de la misma base de la izquierda e iguala los exponentes.'),
    P('proyector-sombras', 'Marca el **dominio** y el **rango** de cada función exponencial', { rounds: [
      { f: x => 2 ** x - 2, xr: [-5, 4], yr: [-4, 6], dom: [null, null, false, false], ran: [-2, null, false, false] },
      { f: x => 3 - 2 ** x, xr: [-5, 3], yr: [-5, 5], dom: [null, null, false, false], ran: [null, 3, false, false] },
    ] }, '$2^x - 2$ existe para todo $x$; restar 2 baja la asíntota: la curva se acerca a $-2$ sin tocarlo. Dominio $(-\\infty, \\infty)$, rango $(-2, \\infty)$. En $3 - 2^x$ la gráfica se voltea y sube 3: rango $(-\\infty, 3)$.',
      'La exponencial se acerca a su asíntota sin tocarla: ese extremo del rango va abierto. A lo ancho no tiene fin por ningún lado.'),
    escala('Resuelve $9^x = 27$',
      [['3^(2x) = 3³', '3^(x²) = 3³', '9x = 27'], ['2x = 3', 'x² = 3'], ['x = 3/2', 'x = √3', 'x = 3']],
      '$9 = 3^2$ y $27 = 3^3$: $(3^2)^x = 3^{2x} = 3^3$, así que $2x = 3$.',
      '9 y 27 no son potencias una de la otra, pero las dos son potencias de 3. Potencia de potencia: los exponentes se multiplican.'),
    cuenta('Un cultivo de 500 bacterias se **duplica** cada hora. ¿Cuántas hay después de 4 horas?', '500 * 2 ^ 4', ['8'],
      'Cada hora se multiplica por 2: $500 \\cdot 2^4 = 8000$. Crecer exponencialmente es multiplicar siempre por lo mismo.',
      'No se suman 500 cada hora: se multiplica por 2 una vez por cada hora que pasa.', 'bacterias'),
    escala('Describe la gráfica de $f(x) = \\left(\\tfrac13\\right)^x$',
      [['La base ⅓ está entre 0 y 1', 'La base ⅓ es negativa'], ['La función decrece', 'La función crece'], ['Pasa por (0, 1) y se acerca a y = 0', 'Pasa por (0, 0) y se acerca a y = 1', 'Pasa por (1, 0)']],
      'Con base entre 0 y 1 cada paso a la derecha multiplica por un número menor que 1: la función decrece. Toda exponencial $b^x$ pasa por $(0, 1)$ y tiene asíntota $y = 0$.',
      'Calcula dos valores, f(0) y f(1), y mira si sube o baja.'),
  ];
  EX['alg-72'] = [
    parejas('Une cada logaritmo con la potencia que dice lo mismo',
      ['log₂ 8 = 3', 'log₅ 25 = 2', 'log₁₀ 0.01 = −2', 'log₃ 1 = 0'], ['2³ = 8', '5² = 25', '10⁻² = 0.01', '3⁰ = 1', '3² = 9', '2⁵ = 32'],
      '$\\log_b a = c$ quiere decir $b^c = a$: el logaritmo **es el exponente** al que hay que elevar la base.',
      'La base del logaritmo es la base de la potencia, y lo que el logaritmo vale es el exponente.'),
    P('espejo-diagonal', 'Refleja los puntos de $f(x) = 2^{x+1}$ en el espejo $y = x$ para dibujar su inversa', { rounds: [
      { f: x => 2 ** (x + 1), fTxt: '2ˣ⁺¹', pts: [[-1, 1], [0, 2], [1, 4]], t: [-5, 1.3], range: [-5, 5] },
    ] }, 'Se intercambian las coordenadas: $(1, -1)$, $(2, 0)$ y $(4, 1)$. La inversa de una exponencial es un logaritmo: aquí $y = \\log_2 x - 1$.',
      'Reflejar en y = x es intercambiar las dos coordenadas de cada punto. Un punto que está sobre el espejo no se mueve.'),
    cuenta('Calcula $\\log_2 8 + \\log_2 4$', '3 + 2', ['6', '32'],
      '$\\log_2 8 = 3$ y $\\log_2 4 = 2$: suman 5, que es $\\log_2 32$. Sumar logaritmos es multiplicar los números: $8 \\cdot 4 = 32 = 2^5$.',
      'Cada logaritmo es un exponente: ¿a qué hay que elevar 2 para obtener 8, y para obtener 4?'),
    escala('Resuelve $\\log_3(x) + \\log_3(2) = 2$',
      [['log₃(2x) = 2', 'log₃(x + 2) = 2', 'log₃(x²) = 2'], ['2x = 3²', '2x = 2³'], ['x = 9/2', 'x = 4', 'x = 7']],
      'La suma de logaritmos es el logaritmo del producto: $\\log_3(2x) = 2$. En forma exponencial, $2x = 3^2 = 9$.',
      'Junta primero los dos logaritmos en uno solo y después pásalo a forma de potencia: la base es 3.'),
    escala('Si $\\log x = 3$ y $\\log y = 1$, halla $\\log(x^2 y)$',
      [['log(x²) + log(y)', 'log(x²) · log(y)'], ['2·log x + log y', '(log x)² + log y'], ['2 · 3 + 1 = 7', '3² + 1 = 10', '2 · 3 · 1 = 6']],
      'El logaritmo de un producto es la suma de los logaritmos, y el exponente baja multiplicando: $2\\log x + \\log y = 7$.',
      'Un producto dentro del logaritmo se vuelve suma afuera; una potencia adentro baja como factor.'),
  ];
  BOSS['exp-log'] = { id: 'jefe-alg-exp-log', name: 'el Guardián del Crecimiento', color: 'mint', title: 'El Guardián del Crecimiento',
    intro: ['Al cierre del mundo espera el **Guardián del Crecimiento**: todo lo que toca crece multiplicándose.', 'Responde cada reto con una ruta de pasos y ataca. El logaritmo es tu mejor arma: es el exponente que buscas.'],
    phases: [
      ['Fase 1 · Exponenciales', [
        ['Resuelve 4^x = 32', [['2^(2x) = 2⁵', '4^x = 4⁸', '2^(x + 2) = 2⁵'], ['2x = 5', 'x = 8', 'x + 2 = 5'], ['x = 5/2', 'x = 8', 'x = 3']]],
        ['Una inversión se triplica cada 5 años. ¿Por cuánto se multiplica en 15?', [['Son 3 periodos de 5 años', 'Son 15 periodos'], ['3 · 3 · 3', '3 + 3 + 3', '3 · 15'], ['27', '9', '45']]],
      ]],
      ['Fase 2 · Logaritmos', [
        ['log₂(1/8)', [['¿2 elevado a qué da 1/8?', '¿8 elevado a qué da 2?'], ['2⁻³ = 1/8', '2³ = 1/8'], ['−3', '3', '1/3']]],
        ['log 50 + log 2', [['log(50 · 2)', 'log(50 + 2)', 'log 50 · log 2'], ['log 100', 'log 52'], ['2', '100', '10']]],
      ]],
      ['Fase 3 · Ecuaciones', [
        ['Resuelve 2^x = 10', [['x = log 10 ÷ log 2', 'x = log 2 ÷ log 10', 'x = 10 ÷ 2'], ['x ≈ 3.32', 'x ≈ 0.30', 'x = 5']]],
        ['Resuelve log₂(x − 1) = 3', [['x − 1 = 2³', 'x − 1 = 3²', 'x − 1 = 3 · 2'], ['x = 9', 'x = 10', 'x = 7'], ['Sirve: x − 1 = 8 es positivo', 'No sirve: da un logaritmo negativo']]],
      ]],
    ] };
  EXAM['exp-log'] = { id: 'exam-alg-exp-log', title: 'Funciones exponenciales y logarítmicas', items: [
    ['alg-71', 'Para resolver una ecuación exponencial se escriben los dos lados con la misma base y se igualan los exponentes.',
      P('balanza-exponencial', 'Equilibra la balanza', { rounds: [{ tex: '2^{x-1} = 16', txt: '2ˣ⁻¹ = 16', L: x => 2 ** (x - 1), R: () => 16, x: 5 }] }, '$16 = 2^4$: $x - 1 = 4$ y $x = 5$.', 'Escribe 16 como potencia de 2.')],
    ['alg-13b', 'Interés simple: cada periodo se gana lo mismo, capital por tasa.',
      cuenta('Se prestan 200 000 pesos al 2 % mensual de interés **simple**. ¿Cuánto interés se paga en 6 meses?', '200000 * 0.02 * 6', ['12'], 'Cada mes se pagan $200\\,000 \\cdot 0.02 = 4000$; en 6 meses, $24\\,000$.', 'El 2 % es 0.02. En interés simple, cada mes se cobra lo mismo.', 'pesos')],
    ['alg-72', 'El logaritmo es el exponente: $\\log_b a = c$ quiere decir $b^c = a$.',
      escala('Calcula $\\log_4 64$', [['¿4 elevado a qué da 64?', '¿64 elevado a qué da 4?'], ['4³ = 64', '4⁴ = 64'], ['3', '4', '16']], '$4^3 = 64$, así que $\\log_4 64 = 3$.', 'Multiplica 4 por sí mismo hasta llegar a 64 y cuenta las veces.')],
    ['alg-72', 'La suma de logaritmos de la misma base es el logaritmo del producto.',
      cuenta('Calcula $\\log_3 9 + \\log_3 27$', '2 + 3', ['6', '36'], '$\\log_3 9 = 2$ y $\\log_3 27 = 3$: suman 5, que es $\\log_3 243$.', 'Cada logaritmo es un exponente de 3.')],
    ['alg-73', 'Cuando las bases no coinciden, se toma logaritmo en los dos lados.',
      escala('Resuelve $5^x = 20$', [['x = log 20 ÷ log 5', 'x = log 5 ÷ log 20', 'x = 20 ÷ 5'], ['x ≈ 1.86', 'x ≈ 0.54', 'x = 4']], 'Tomando logaritmos, $x \\log 5 = \\log 20$, así que $x = \\dfrac{\\log 20}{\\log 5} \\approx 1.86$ (entre 1 y 2, porque $5^1 = 5$ y $5^2 = 25$).', 'El exponente baja multiplicando al tomar logaritmo. Comprueba con el sentido común: 20 está entre 5 y 25.')],
  ] };

  // ====================== Jefes de los mundos anteriores (spec 2026-11-20-jefes-valle-a-escalera) ======================
  BOSS.numeros = { id: 'jefe-alg-numeros', name: 'el Guardián de la Recta Real', color: 'mint', title: 'El Guardián de la Recta Real',
    intro: ['Al cierre del mundo espera el **Guardián de la Recta Real**. Conoce todas las familias: enteros, racionales, irracionales.', 'Arma la ruta de pasos de cada reto, de abajo hacia arriba, y ataca. No hay prisa: aquí gana el que piensa.'],
    phases: [
      ['Fase 1 · Enteros y racionales', [
        ['3 − 8 + (−2)', [['3 − 8 = −5', '3 − 8 = 5'], ['−5 + (−2) = −7', '−5 + (−2) = −3'], ['−7', '−3', '7']]],
        ['0.85 como fracción irreducible', [['0.85 = 85/100', '0.85 = 85/10', '0.85 = 8/5'], ['Simplifica: ÷ 5 arriba y abajo', 'Simplifica: − 5 arriba y abajo'], ['17/20', '20/17', '80/95']]],
      ]],
      ['Fase 2 · Reales y axiomas de campo', [
        ['¿√50 es racional o irracional?', [['7² = 49 y 8² = 64', '7² = 50', '√50 = 25'], ['No es cuadrado perfecto', 'Es cuadrado perfecto'], ['Irracional: no es una fracción', 'Racional: es una fracción', 'Racional: es un entero']]],
        ['Recíproco de −2/5', [['Producto con él: 1', 'Suma con él: 0'], ['−5/2', '2/5', '5/2']]],
      ]],
      ['Fase 3 · Signos, orden y valor absoluto', [
        ['(−6)(−2) − 18 ÷ (−3)', [['(−6)(−2) = 12', '(−6)(−2) = −12'], ['18 ÷ (−3) = −6', '18 ÷ (−3) = 6'], ['12 − (−6) = 18', '12 − (−6) = 6', '12 + (−6) = 18']]],
        ['Resuelve |x + 1| = 4', [['x está a 4 pasos del −1', 'x está a 4 pasos del 1', 'x está a 4 pasos del 0'], ['x = −1 + 4  o  x = −1 − 4', 'x = −1 + 4 solamente'], ['x = 3  o  x = −5', 'x = 3', 'x = 5  o  x = −3']]],
      ]],
    ] };
  BOSS.razones = { id: 'jefe-alg-razones', name: 'el Guardián de las Proporciones', color: 'sky', title: 'El Guardián de las Proporciones',
    intro: ['Al cierre del mundo espera el **Guardián de las Proporciones**. Nadie le hace trampa con una razón ni con un porcentaje.', 'Responde cada reto con una ruta de pasos y ataca. Un paso que no se justifica cuesta un corazón.'],
    phases: [
      ['Fase 1 · Razones y proporciones', [
        ['Hay 10 rojas y 4 azules: razón de rojas a azules', [['10 : 4', '4 : 10', '10 : 14'], ['Divide los dos entre 2', 'Resta 2 a los dos'], ['5 : 2', '2 : 5', '8 : 2']]],
        ['4/10 = x/25', [['10 · x = 4 · 25', '4 · x = 10 · 25', 'x = 25 − 10 + 4'], ['x = 100 ÷ 10', 'x = 250 ÷ 4'], ['x = 10', 'x = 62.5', 'x = 19']]],
      ]],
      ['Fase 2 · Regla de tres y porcentajes', [
        ['6 obreros tardan 10 días. ¿Cuánto tardan 4?', [['Menos obreros, más días: inversa', 'Menos obreros, menos días: directa'], ['6 · 10 = 4 · x', '6/10 = 4/x'], ['15 días', '6.7 días', '8 días']]],
        ['¿Qué porcentaje es 27 de 60?', [['27 ÷ 60', '60 ÷ 27', '60 − 27'], ['0.45', '≈ 2.22', '33'], ['45 %', '4.5 %', '33 %']]],
      ]],
      ['Fase 3 · Aumentos y cambios sucesivos', [
        ['Un precio de 120 sube 35 %', [['Factor 1.35', 'Factor 0.35', 'Factor 0.65'], ['120 · 1.35 = 162', '120 + 35 = 155', '120 · 1.35 = 120.35']]],
        ['Bajar 30 % y luego subir 30 %', [['Factores 0.7 y 1.3', 'Factores 0.3 y 1.3', 'Los cambios se cancelan'], ['0.7 · 1.3 = 0.91', '0.7 · 1.3 = 1', '0.7 · 1.3 = 1.09'], ['Queda 9 % por debajo', 'Queda igual', 'Queda 9 % por encima']]],
      ]],
    ] };
  BOSS.potencias = { id: 'jefe-alg-potencias', name: 'el Guardián de los Exponentes', color: 'coral', title: 'El Guardián de los Exponentes',
    intro: ['Al cierre del mundo espera el **Guardián de los Exponentes**: sube y baja exponentes sin equivocarse nunca.', 'Arma la ruta de cada reto y ataca. Lee con cuidado los paréntesis y los signos.'],
    phases: [
      ['Fase 1 · Potencias', [
        ['(−1)⁷ + (−2)²', [['(−1)⁷ = −1', '(−1)⁷ = 1', '(−1)⁷ = −7'], ['(−2)² = 4', '(−2)² = −4'], ['3', '5', '−5']]],
        ['Calcula 2⁻³', [['2⁻³ = 1 ÷ 2³', '2⁻³ = −2³', '2⁻³ = 2 · (−3)'], ['1/8', '−8', '−6']]],
      ]],
      ['Fase 2 · Leyes de los exponentes', [
        ['x⁶ · x³ ÷ x⁴', [['x⁶ · x³ = x⁹', 'x⁶ · x³ = x¹⁸'], ['x⁹ ÷ x⁴ = x⁵', 'x⁹ ÷ x⁴ = x¹³', 'x⁹ ÷ x⁴ = x³⁶']]],
        ['(2x³)²', [['Va al 2 y a x³', 'Solo va a x³'], ['2² · x⁶', '2 · x⁶', '2² · x⁵'], ['4x⁶', '2x⁶', '4x⁵']]],
      ]],
      ['Fase 3 · Raíces y radicales', [
        ['√50 + √8', [['√50 = 5√2', '√50 = 2√5', '√50 = 25√2'], ['√8 = 2√2', '√8 = 4√2'], ['7√2', '√58', '9√2']]],
        ['Racionaliza 6 ÷ √3', [['Por √3 arriba y abajo', 'Por √3 solo abajo', 'Eleva todo al cuadrado'], ['6√3 ÷ 3', '6 ÷ 3'], ['2√3', '2', '6√3']]],
      ]],
    ] };
  BOSS.progresiones = { id: 'jefe-alg-progresiones', name: 'el Guardián de las Series', color: 'mint', title: 'El Guardián de las Series',
    intro: ['Al cierre del mundo espera el **Guardián de las Series**. Cuenta saltos, no términos.', 'Cada reto se responde con una ruta de pasos. Elige con calma y ataca cuando la ruta esté completa.'],
    phases: [
      ['Fase 1 · Progresiones aritméticas', [
        ['Término 10 de 3, 7, 11, …', [['d = 4', 'd = 3'], ['Del 1 al 10: 9 saltos', 'Del 1 al 10: 10 saltos'], ['a₁₀ = 3 + 9 · 4 = 39', 'a₁₀ = 3 + 10 · 4 = 43', 'a₁₀ = 3 + 9 · 3 = 30']]],
        ['1 + 2 + 3 + … + 40', [['Parejas que suman 41', 'Parejas que suman 40'], ['Hay 20 parejas', 'Hay 40 parejas'], ['820', '1640', '800']]],
      ]],
      ['Fase 2 · Progresiones geométricas', [
        ['Término 4 de 2, 10, 50, …', [['r = 5', 'r = 8'], ['3 multiplicaciones por r', '4 multiplicaciones por r'], ['a₄ = 2 · 5³ = 250', 'a₄ = 2 · 5⁴ = 1250', 'a₄ = 2 · 8³ = 1024']]],
        ['Suma infinita 12 + 6 + 3 + …', [['r = ½', 'r = 2'], ['S = a₁ ÷ (1 − r)', 'S = a₁ ÷ (1 + r)', 'S = a₁ · r'], ['S = 12 ÷ (1 − ½) = 24', 'S = 12 ÷ (1 + ½) = 8', 'S = 12 · ½ = 6']]],
      ]],
      ['Fase 3 · Sumatoria', [
        ['Σ (2k + 1), con k de 1 a 4', [['3 + 5 + 7 + 9', '2 + 4 + 6 + 8 + 1', '1 + 3 + 5 + 7'], ['24', '21', '16']]],
        ['Σ 8, con k de 1 a 7', [['Un 8 por cada k', 'Un solo 8 en total'], ['8 · 7', '8 + 7', '8 · 1'], ['56', '15', '8']]],
      ]],
    ] };
  EXAM.progresiones = { id: 'exam-alg-progresiones', title: 'Progresiones y sumatoria', items: [
    ['alg-14', 'Del término 1 al término $n$ hay $n - 1$ saltos: $a_n = a_1 + (n - 1)d$.',
      cuenta('Término 12 de la progresión aritmética $5, 8, 11, \\dots$', '5 + 11 * 3', ['12'], 'La diferencia es 3 y del término 1 al 12 hay 11 saltos: $5 + 11 \\cdot 3 = 38$.', 'Cuenta los saltos, no los términos: para llegar al término 12 no se dan 12 saltos.')],
    ['alg-14b', 'Suma aritmética: $S_n = \\dfrac{n(a_1 + a_n)}{2}$, la mitad del rectángulo que forman dos escaleras.',
      escala('Suma de los primeros 10 términos de $2, 4, 6, \\dots$', [['a₁₀ = 2 + 9 · 2 = 20', 'a₁₀ = 2 + 10 · 2 = 22'], ['S = 10 · (2 + 20) ÷ 2', 'S = 10 · (2 + 20)'], ['110', '220', '100']], 'El décimo término es 20 y la suma es $\\dfrac{10 \\cdot 22}{2} = 110$.', 'Primero el último término (9 saltos de 2). Después, las parejas de extremos suman lo mismo y hay la mitad de parejas que de términos.')],
    ['alg-14c', 'En una progresión geométrica cada término es el anterior por la razón: es una multiplicación repetida.',
      cuenta('Una bacteria se parte en dos cada hora. Si empieza una sola, ¿cuántas hay a las 6 horas?', '2 ^ 6', ['12', '7'], 'Cada hora se duplica lo que había: de la hora 0 a la 6 hay seis multiplicaciones por 2, $2^6 = 64$.', 'No se suman 2 por hora: cada hora se duplica lo que ya había.', 'bacterias')],
    ['alg-14d', 'Para sumar una geométrica se multiplica la suma por la razón y se resta: casi todo se cancela.',
      P('resta-corrida', 'Tacha las parejas iguales para sumar $3 + 6 + 12 + 24 + 48$', { rounds: [{ a1: 3, r: 2, n: 5 }] }, '$2S - S = 96 - 3$, así que $S = 93$.', 'Al multiplicar por la razón, la lista se corre un lugar: busca los números que quedan repetidos arriba y abajo.')],
    ['alg-15', 'La sumatoria se reparte: $\\sum (ck + d) = c\\sum k + d \\cdot n$; la constante se suma una vez por cada $k$.',
      P('parte-sigma', 'Separa $\\sum (2k + 4)$, con $k$ de 1 a 6, en azules y amarillas', { rounds: [{ c: 2, d: 4, hi: 6 }] }, '$2\\sum k + 4 \\cdot 6 = 2 \\cdot 21 + 24 = 66$.', 'Las amarillas aparecen en todas las columnas: cuéntalas en total, no solo en una.')],
  ] };

  // ====================== Escenas de respaldo (spec 2026-11-21-dinamicos-mundos-altos) ======================
  // Lo que se ve si el video no carga: la misma historia y los mismos ejemplos del video zoom de cada lección
  // (`video/valle-zoom/films/<nombre>.js`, FILM.NARR). [segundos, texto, { title, steps }]
  const SC = {
    'alg-23a': [   // polinomios
      [5, 'Caro tiene una caja de bloques: **cuadrados** de lado $x$, **barras** de $x$ por 1 y **cuadritos** de 1 por 1. ¿Cómo anotarla sin dibujarla?', { title: 'La caja de Caro' }],
      [6, 'Dos cuadrados, tres barras y cuatro cuadritos se escriben $2x^2 + 3x + 4$. La $x$ es la variable y el número que la multiplica, el coeficiente.', { title: '$2x^2 + 3x + 4$' }],
      [6, 'El **grado** es el mayor exponente, aunque no esté de primero. Un cubo de lado $x$ es $x^3$; un número solo, distinto de cero, tiene grado 0.', { steps: ['Mayor exponente 3: grado 3', 'El término sin $x$ es el independiente'] }],
      [6, 'Para sumar se juntan piezas iguales: cuadrados con cuadrados, barras con barras. Una barra y una barra roja (negativa) se anulan. Un cuadrado y una barra no se juntan.', { title: 'Términos semejantes' }],
      [6, 'Multiplicar es armar un rectángulo: con lados $x + 1$ y $x + 4$ lo llenan un cuadrado, cinco barras y cuatro cuadritos. Los grados se suman.', { title: '$(x + 1)(x + 4) = x^2 + 5x + 4$' }],
      [5, 'Y la sorpresa: con $x = 10$, la caja de Caro se lee $234$. Sus cifras son los coeficientes.', { title: '$2 \\cdot 10^2 + 3 \\cdot 10 + 4 = 234$' }],
    ],
    'alg-3': [   // notables
      [5, 'Beto tiene una mesa cuadrada de lado $x$ y la agranda 4 por cada lado. Calcula $x^2 + 16$… pero al armarla le faltan dos tablas.', { title: 'La mesa de Beto' }],
      [6, 'Faltaban dos rectángulos de $4$ por $x$. Al elevar una suma al cuadrado aparece el **doble producto**.', { title: '$(x + 4)^2 = x^2 + 8x + 16$' }],
      [6, 'Con una resta, el doble producto resta: $99^2 = (100 - 1)^2 = 10\\,000 - 200 + 1 = 9801$.', { title: '$(a - b)^2 = a^2 - 2ab + b^2$' }],
      [6, 'A un cuadrado de lado $a$ se le quita una esquina $b$ y la tira se pasa abajo: queda un rectángulo. Así, $21 \\cdot 19 = 20^2 - 1 = 399$.', { title: '$(a + b)(a - b) = a^2 - b^2$' }],
      [6, 'Si los dos binomios comparten la $x$: un cuadrado, ocho barras y doce cuadritos. Ocho es $6 + 2$; doce, $6 \\cdot 2$.', { title: '$(x + 6)(x + 2) = x^2 + 8x + 12$' }],
    ],
    'alg-24c': [   // binomio
      [5, 'Ana debe desarrollar $(a + b)^4$. Son cuatro paréntesis y una letra de cada uno: **dieciséis productos**. ¿Hay un atajo?', { title: '$(a + b)^4$' }],
      [6, 'Los números de las potencias pequeñas forman un triángulo: el de **Pascal**. Cada número suma los dos de arriba.', { steps: ['$1 \\quad 2 \\quad 1$', '$1 \\quad 3 \\quad 3 \\quad 1$', '$1 \\quad 4 \\quad 6 \\quad 4 \\quad 1$'] }],
      [6, 'La fila $1, 4, 6, 4, 1$ suma 16: los dieciséis productos de Ana, agrupados en cinco términos.', { title: '$1 + 4 + 6 + 4 + 1 = 16$' }],
      [6, 'Los exponentes de $a$ bajan de 4 a 0 y los de $b$ suben de 0 a 4: en cada término suman 4.', { title: '$a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$' }],
      [6, '¿Por qué el del medio lleva un 6? Para $a^2b^2$, dos de los cuatro paréntesis dan $b$: hay 6 maneras de elegirlos. En $(x + 2)^4$ ese término es $6 \\cdot x^2 \\cdot 2^2$.', { title: '$\\binom{4}{2} = 6$' }],
    ],
    'alg-24b': [   // factorizacion
      [5, 'Caro tiene un montón de bloques: un cuadrado, cinco barras y seis cuadritos. ¿Puede armar con todos un **rectángulo**?', { title: '$x^2 + 5x + 6$' }],
      [6, 'Armar el rectángulo es hallar sus lados: eso es **factorizar**, convertir una suma en producto. Lo más fácil es el factor común: tres filas de $x + 2$.', { title: '$3x + 6 = 3(x + 2)$' }],
      [6, 'A un cuadrado de lado $x$ se le quita una esquina de 4 por 4 y la tira se pasa abajo: sale un rectángulo.', { title: '$x^2 - 16 = (x + 4)(x - 4)$' }],
      [6, 'El montón de Caro: tres barras a un lado, dos al otro, y los seis cuadritos llenan el hueco. $2 \\cdot 3 = 6$ y $2 + 3 = 5$.', { title: '$x^2 + 5x + 6 = (x + 2)(x + 3)$' }],
      [6, 'No todo montón se arma: con siete cuadritos, uno sobra. Entonces se **completa el cuadrado**: de $x^2 + 8x + 20$, las barras se reparten cuatro y cuatro y la esquina pide 16.', { title: '$x^2 + 8x + 20 = (x + 4)^2 + 4$' }],
    ],
    'alg-23c': [   // complejos
      [5, 'El acertijo de Beto: un número cuyo cuadrado sea $-1$. En la recta no hay ninguno: $3^2 = 9$ y $(-3)^2 = 9$. Ningún cuadrado cae del lado negativo.', { title: '$x^2 = -1$' }],
      [5, 'Inventemos uno: $i$, con $i^2 = -1$. Entonces $\\sqrt{-25} = 5i$. Pero ¿dónde vive $i$?', { title: '$i^2 = -1$' }],
      [6, 'Multiplicar por $-1$ es dar media vuelta. Multiplicar por $i$ es un **cuarto de vuelta**: dos cuartos hacen media vuelta, y por eso $i \\cdot i = -1$.', { title: 'Girar' }],
      [6, 'Los complejos forman un plano: $2 + 3i$ es 2 al ancho y 3 hacia arriba. Se suman real con real e imaginaria con imaginaria, y se multiplican como binomios.', { title: '$a + bi$' }],
      [6, 'El **conjugado** de $3 + 4i$ es su reflejo, $3 - 4i$. Su distancia al origen, el módulo, es 5, y su producto da 25: con eso se divide.', { title: '$(3 + 4i)(3 - 4i) = 25$' }],
    ],
    'alg-1': [   // lineales
      [5, 'Ana compra baldosas. Tres cajas cerradas iguales y cuatro sueltas pesan lo mismo que 25 baldosas. ¿Cuántas trae cada caja?', { title: '$3x + 4 = 25$' }],
      [6, 'La regla de la balanza: lo que se hace en un lado, se hace en el otro. Se quitan las 4 sueltas de los dos lados y se reparte entre las 3 cajas.', { steps: ['$3x = 21$', '$x = 7$'] }],
      [6, 'Con cajas en los dos lados, primero se quita una caja de cada lado y luego las sueltas.', { title: '$4x + 3 = x + 15$', steps: ['$3x + 3 = 15$', '$3x = 12$', '$x = 4$'] }],
      [5, 'Con paréntesis, primero se reparte. Una fracción se quita multiplicando todo por su denominador.', { title: 'Despejar es deshacer en orden inverso' }],
      [5, 'Hay balanzas que nunca se equilibran: si sale $1 = 3$, no hay solución. Si sale $0 = 0$, todas las $x$ sirven.', { steps: ['$1 = 3$: sin solución', '$0 = 0$: infinitas'] }],
    ],
    'alg-4a': [   // parabola
      [5, 'Caro diseña una fuente. ¿Qué tan alto subirá el chorro? La curva más sencilla es $y = x^2$: da la vuelta en un punto, el **vértice**, y es simétrica.', { title: '$y = x^2$' }],
      [6, 'Para moverla: $x - 4$ la corre 4 a la derecha y el $+1$ la sube 1. En la forma canónica el vértice se lee: $(h, k)$.', { title: '$y = (x - 4)^2 + 1$' }],
      [6, 'Si la fórmula viene sin armar, se **completa el cuadrado**: las 4 barras se reparten dos y dos, la esquina pide 4 y de los 7 sobran 3.', { title: '$x^2 + 4x + 7 = (x + 2)^2 + 3$' }],
      [5, 'El vértice es $(-2, 3)$, y como abre hacia arriba, 3 es el mínimo. Atajo: $h = -\\dfrac{b}{2a}$.', { title: '$h = -\\dfrac{b}{2a}$' }],
      [6, 'El chorro de Caro: $y = -x^2 + 4x + 1$. Con $a$ negativo abre hacia abajo. $h = 2$ y $k = 5$: sube 5 metros, a 2 metros de la boquilla.', { title: 'Vértice $(2, 5)$' }],
    ],
    'alg-4': [   // cuadraticas
      [5, 'El chorro de Caro sube 5 metros. ¿Dónde cae el agua? Donde la altura vale cero: en las **raíces**.', { title: '$y = 0$' }],
      [6, 'Si un producto da cero, algún factor es cero. Dos números de producto $-6$ y suma $-1$: $-3$ y $2$.', { title: '$x^2 - x - 6 = (x - 3)(x + 2) = 0$', steps: ['$x = 3$', '$x = -2$'] }],
      [6, 'Si no se deja factorizar, la **fórmula general** sirve para cualquiera. Sale de completar el cuadrado.', { title: '$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$' }],
      [6, 'En la fuente, $-x^2 + 4x + 1 = 0$ da $x = 2 \\pm \\sqrt5$. El agua cae en $2 + \\sqrt5 \\approx 4.24$ m; la otra raíz queda detrás de la boquilla y no sirve.', { title: '$x = 2 \\pm \\sqrt5$' }],
      [6, 'Lo de adentro de la raíz cuenta las raíces: positivo, la parábola cruza dos veces; cero, toca una; negativo, ninguna (son complejas).', { title: '$b^2 - 4ac$' }],
    ],
    'alg-23b': [   // division
      [5, 'Ana dibuja el perfil de una cordillera: un polinomio de grado 3. La vía del tren va a altura cero y uno de sus cruces es $x = 1$.', { title: '$P(x) = x^3 - 2x^2 - 5x + 6$' }],
      [6, 'Se divide como con números: 47 caramelos en bolsas de 5 dan 9 bolsas y sobran 2. Lo que sobra es menor que una bolsa.', { title: '$47 = 5 \\cdot 9 + 2$' }],
      [6, 'Con polinomios igual: dividendo = divisor · cociente + residuo, y el residuo tiene grado menor que el divisor.', { title: '$P = D \\cdot Q + R$' }],
      [6, 'Al dividir la cordillera entre $x - 1$ por pasos, el residuo es 0: $x - 1$ cabe justo, es un **factor**.', { title: '$P(x) = (x - 1)(x^2 - x - 6)$' }],
      [6, 'Y un camino sin dividir: escribir $(x - 1)(x^2 + ax + b) + r$, multiplicar y comparar. Dos polinomios iguales tienen los mismos coeficientes.', { steps: ['$a = -1$', '$b = -6$', '$r = 0$'] }],
    ],
    'alg-92': [   // residuo
      [5, 'Beto ve la cordillera de Ana entre la niebla y apuesta: la vía también cruza en $x = 2$. Para saberlo habría que dividir entre $x - 2$…', { title: '¿Cruza en 2?' }],
      [6, 'Pero el residuo tiene un secreto. En $P(x) = (x - 2)\\,Q(x) + R$, al poner $x = 2$ el primer pedazo desaparece: **el residuo es $P(2)$**.', { title: 'Teorema del residuo' }],
      [6, '$P(2) = 8 - 8 - 10 + 6 = -4$: Beto pierde. En cambio $P(3) = 27 - 18 - 15 + 6 = 0$: ahí sí cruza.', { steps: ['$P(2) = -4$', '$P(3) = 0$'] }],
      [5, '**Teorema del factor**: si $P(c) = 0$, entonces $x - c$ es un factor de $P$. Y al revés.', { title: '$P(c) = 0 \\iff (x - c)$ es factor' }],
      [6, 'La **división sintética** divide sin escribir las $x$: los coeficientes en fila y el 3 al lado. Baja el 1; por 3 y se suma, hasta el final. La última casilla es el residuo.', { title: '$1 \\;\\; -2 \\;\\; -5 \\;\\; 6 \\;\\to\\; 1 \\;\\; 1 \\;\\; -2 \\;\\; 0$' }],
    ],
    'alg-93': [   // ceros
      [5, 'La cordillera de Caro también es de grado 3, pero cruza la vía una sola vez, en $x = 1$. Y un teorema dice: grado 3, **tres ceros**. ¿Dónde están los otros dos?', { title: 'Teorema fundamental del álgebra' }],
      [6, 'Una montaña con un factor repetido cruza en $-1$ y en $2$ toca la vía y se devuelve: es un cero **doble** y cuenta dos veces. Repetido impar cruza; par, rebota.', { title: '$(x + 1)(x - 2)^2$' }],
      [6, 'Con coeficientes enteros, un cero racional $\\tfrac{c}{d}$ tiene $c$ divisor del último coeficiente y $d$ divisor del primero. Quedan pocos candidatos.', { title: 'Ceros racionales' }],
      [6, 'Los signos de los coeficientes cambian tres veces: tres ceros positivos, o uno. Con $-x$ no cambian: ningún cero negativo.', { title: 'Regla de los signos de Descartes' }],
      [6, 'Al dividir entre $x - 1$ queda una parábola con discriminante negativo: sus ceros son $1 + i$ y $1 - i$. Con coeficientes reales, los complejos llegan en pareja.', { title: '$1,\\; 1 + i,\\; 1 - i$' }],
    ],
    'alg-25a': [   // dominio
      [5, 'Beto camina por un sendero junto al río. El sendero sigue una fracción de polinomios: una **expresión racional**. Pero en dos puntos la fórmula falla.', { title: '$\\dfrac{x^2 - 1}{x^2 + 2x - 3}$' }],
      [6, 'En $-3$ y en $1$ el denominador da cero, y dividir entre cero no se puede: 6 entre 0, ¿cuántos grupos de cero? Ninguna cantidad sirve.', { title: 'El denominador no puede ser 0' }],
      [6, 'Cerca de cero, $\\tfrac{1}{x}$ se dispara: 10, 100, 1000… Sube pegada a una recta que nunca toca: una **asíntota**.', { title: '$y = \\dfrac{1}{x}$' }],
      [6, 'Se factoriza arriba y abajo y aparece $x - 1$ en los dos: se cancela. Ojo: solo se cancelan **factores**; en $x + 5$, el 5 no es un factor.', { title: '$\\dfrac{(x - 1)(x + 1)}{(x - 1)(x + 3)} = \\dfrac{x + 1}{x + 3}$' }],
      [6, 'El dominio se mira en la fracción original: todos los reales menos $-3$ y $1$. En $-3$ hay un río (asíntota); en $1$, solo un hueco.', { steps: ['$x = -3$: asíntota', '$x = 1$: un hueco'] }],
    ],
    'alg-25b': [   // fracciones
      [5, 'Ana sola llena el estanque en 3 horas; Beto solo, en 6. ¿Cuánto tardan juntos? No es el promedio: con ayuda, Ana tardaría menos de 3.', { title: '¿Juntos?' }],
      [6, 'Hay que pensar en cuánto llenan **por hora**: un tercio y un sexto. Se pasan a sextos, el denominador común.', { title: '$\\dfrac13 + \\dfrac16 = \\dfrac26 + \\dfrac16 = \\dfrac12$' }],
      [5, 'Medio estanque por hora. Para llenar uno entero: 1 entre $\\tfrac12$. Se voltea: **2 horas**.', { title: '$1 \\div \\dfrac12 = 2$' }],
      [6, 'Con letras es igual: si Ana tarda $x$ horas y Beto 3 más, el denominador común es $x(x + 3)$ y cada fracción se completa con lo que le falta.', { title: '$\\dfrac1x + \\dfrac1{x + 3} = \\dfrac{2x + 3}{x(x + 3)}$' }],
      [6, 'El tiempo de los dos es 1 entre esa suma: una fracción dentro de otra. Se voltea. Con $x = 3$ da 2, como con números.', { title: '$\\dfrac{x(x + 3)}{2x + 3}$' }],
    ],
    'alg-101': [   // sistemas
      [5, 'Caro navega por el río. A favor de la corriente va a 15 km/h; en contra, solo a 9. ¿Cuánto pone el bote y cuánto el río?', { title: '$v + c = 15, \\quad v - c = 9$' }],
      [6, 'Con una sola pista no alcanza: $v + c = 15$ tiene muchas soluciones, y todas forman una recta. La segunda pista es otra recta; la solución es donde se **cortan**.', { title: '$v = 12, \\; c = 3$' }],
      [6, 'Tres caminos sin dibujar: **reducción** (se suman y $c$ desaparece: $2v = 24$), **sustitución** ($v = 15 - c$) e **igualación**.', { steps: ['Reducción', 'Sustitución', 'Igualación'] }],
      [5, 'Si las rectas son paralelas, no hay solución. Si son la misma recta, hay infinitas.', { title: '¿Cuántas soluciones?' }],
      [6, 'Con tres incógnitas se arma una escalera: abajo queda $z = 2$; un escalón arriba, $y = 3$; y arriba, $x = 4$.', { title: 'Escalonar' }],
    ],
    'alg-102': [   // parciales
      [5, 'Beto dibuja el mapa del río: una curva enredada entre dos ríos, en $x = 1$ y $x = -1$. Esa curva esconde un secreto.', { title: '$\\dfrac{3x + 1}{x^2 - 1}$' }],
      [6, 'Antes: ¿dónde se cortan una orilla curva, $y = x^2$, y un puente recto, $y = 2x + 3$? Donde las alturas son iguales.', { title: '$x^2 = 2x + 3$', steps: ['$(x - 3)(x + 1) = 0$', '$(3, 9)$ y $(-1, 1)$'] }],
      [6, 'Igualar también sirve para partir fracciones. Se factoriza el denominador y cada factor lineal pone una fracción con una letra.', { title: '$\\dfrac{3x + 1}{(x - 1)(x + 1)} = \\dfrac{A}{x - 1} + \\dfrac{B}{x + 1}$' }],
      [6, 'Un factor cuadrático pide $Bx + C$ arriba; uno repetido, una fracción por cada potencia. Y la fracción debe ser propia: si no, se divide antes.', { title: 'La forma de cada pedazo' }],
      [6, 'Se igualan los numeradores: $A + B = 3$ y $A - B = 1$, así que $A = 2$ y $B = 1$. La curva enredada es dos fracciones simples.', { title: '$\\dfrac{2}{x - 1} + \\dfrac{1}{x + 1}$' }],
    ],
    'alg-71': [   // lirios
      [5, 'En la laguna flota un lirio y cada día los lirios se **duplican**: 1, 2, 4, 8, 16… El día 10 cubren toda la laguna. ¿Qué día estaba medio llena?', { title: 'Los lirios de Caro' }],
      [6, 'La fórmula es $y = 2^x$: cada paso a la derecha, el doble; hacia atrás, la mitad. Se acerca a cero y nunca llega: el eje $x$ es una asíntota.', { title: '$y = 2^x$' }],
      [6, '$x$ puede ser cualquier real; $y$ siempre es positiva. Con base mayor que 1 la curva sube; con base $\\tfrac12$ es su espejo y decrece.', { steps: ['Dominio: todos los reales', 'Rango: $(0, \\infty)$'] }],
      [5, 'Hay una base muy especial: $e \\approx 2.72$, a la que se acerca $\\left(1 + \\tfrac1n\\right)^n$. $e^x$ es el crecimiento continuo.', { title: '$e \\approx 2.72$' }],
      [6, 'Para hallar un exponente se igualan las bases. Medio llena son 512 lirios, y $512 = 2^9$: fue el **día 9**, no el 5. Un día después, llena.', { title: '$2^x = 2^9 \\Rightarrow x = 9$' }],
    ],
    'alg-13b': [   // interes
      [5, 'Beto tiene 2 millones y quiere duplicarlos. Dos bancos le ofrecen el 6 % anual: uno con interés **simple** y otro **compuesto**. El primer año pagan igual: 120 000.', { title: '¿Da lo mismo?' }],
      [6, 'Interés simple: siempre sobre el capital inicial. Cada año, los mismos 120 000. El monto crece en línea recta y llega a 4 millones en el año 17.', { title: '$I = C \\cdot i \\cdot t$' }],
      [6, 'Interés compuesto: el interés se suma al capital. El segundo año paga sobre lo que ya creció: 7200 más. El interés también gana interés.', { title: '$M = C(1 + i)^n$' }],
      [5, 'Cada año se multiplica por 1.06: es una función exponencial del tiempo. La curva se despega de la recta y pasa los 4 millones en el año 12.', { title: '$\\times 1.06$ cada año' }],
      [6, 'Y al revés: para tener una meta, se divide entre el factor de todos los años. Si la tasa es mensual, $n$ cuenta meses.', { title: '$C = \\dfrac{M}{(1 + i)^n}$' }],
    ],
    'alg-72': [   // logaritmos
      [5, 'Caro recibe un pedido de mil lirios. ¿Qué día tendrá la laguna mil? $2^9 = 512$ es poco y $2^{10} = 1024$ se pasa: está entre 9 y 10.', { title: '$2^x = 1000$' }],
      [6, 'La pregunta va al revés, y para eso está el **logaritmo**: $\\log_2 32$ pregunta «¿2 a qué da 32?». A 5. El logaritmo es un exponente.', { title: '$\\log_2 32 = 5$' }],
      [6, 'Su gráfica es el espejo de la exponencial: solo acepta números positivos, y el logaritmo de 1 es 0.', { steps: ['Dominio: $(0, \\infty)$', '$\\log_b 1 = 0$'] }],
      [6, 'Como $4 \\cdot 16 = 64$ es $2 + 4 = 6$ en exponentes: el logaritmo de un producto es una suma; el de un cociente, una resta; y una potencia sale adelante. El de una suma no se parte.', { title: '$\\log(ab) = \\log a + \\log b$' }],
      [6, 'Para otra base se divide entre el logaritmo de la base: $\\log_2 1000 = \\dfrac{3}{0.301} \\approx 9.97$. El pedido está listo casi al final del día 9.', { title: 'Cambio de base' }],
    ],
    'alg-73': [   // ecuaciones
      [5, 'Beto ahora quiere **triplicar** sus 2 millones al 6 % anual compuesto. La incógnita queda arriba, en el exponente.', { title: '$1.06^{\\,t} = 3$' }],
      [6, 'El camino fácil: igualar bases. 8 y 4 son potencias de 2; con la misma base se igualan los exponentes.', { title: '$8^x = 4^{x + 1}$', steps: ['$2^{3x} = 2^{2x + 2}$', '$3x = 2x + 2$', '$x = 2$'] }],
      [6, 'Pero 1.06 y 3 no se dejan escribir con la misma base. Se toma logaritmo a los dos lados y el exponente baja como factor.', { title: '$t = \\dfrac{\\ln 3}{\\ln 1.06} \\approx 18.85$' }],
      [6, 'Las ecuaciones con logaritmos van al revés: se juntan y se pasa a potencia. $\\log_2 x + \\log_2(x - 2) = 3$ da $x(x - 2) = 8$.', { steps: ['$x = 4$', '$x = -2$'] }],
      [5, 'La trampa: $-2$ no tiene logaritmo. Hay que mirar el dominio; solo sirve $x = 4$.', { title: 'Cuidado con las soluciones extrañas' }],
    ],
  };

  // ====================== Juego dinámico de cada lección (spec 2026-11-21-dinamicos-mundos-altos) ======================
  // Va de último en la lección, ligado a la historia de su video y con una mecánica distinta en cada una. Sin reloj.
  const DYN = {
    'alg-23a': P('torre-grados', 'Apila los términos **de mayor a menor exponente**: el primero dice el grado', { rounds: [
      { title: 'Ordena y di el grado', items: [{ terms: [[3, 1], [-2, 4], [7, 0], [1, 2]] }, { terms: [[9, 0], [1, 3], [-5, 1]] }] },
      { title: 'Ojo con los coeficientes grandes', items: [{ terms: [[12, 1], [-1, 5], [8, 2], [-3, 0]] }, { terms: [[20, 0], [6, 2], [1, 6], [-4, 3], [2, 1]] }] },
    ] }, 'El grado es el mayor exponente de la variable, aunque ese término no esté de primero ni tenga el coeficiente más grande. El número solo es el término de grado 0.',
      'No mires el número que multiplica: mira el pequeño número de arriba de la x. Una x sola tiene exponente 1 y un número sin x, exponente 0.'),
    'alg-3': P('arma-la-mesa', 'Completa cada mesa: elige las piezas que le faltan y toca «Listo»', { rounds: [
      { title: 'La mesa crece por los dos lados', items: [{ a: 3, pieces: ['3x', '9', '3x', '6', 'x', '3'] }, { a: 7, pieces: ['49', '7x', '14', '7x', '7', '2x'] }] },
      { title: 'Más mesas', items: [{ a: 2, pieces: ['2x', '4', '2', '2x', 'x', '8'] }, { a: 6, pieces: ['36', '6x', '12', '6x', '6', '3x'] }] },
    ] }, 'Al crecer $a$ por lado, a la mesa $x^2$ le hacen falta **dos** tablas de $a$ por $x$ y la esquina de $a$ por $a$: $(x + a)^2 = x^2 + 2ax + a^2$.',
      'La esquina sola no alcanza: a la derecha y abajo quedan dos huecos largos, tan largos como el lado de la mesa.'),
    'alg-24c': P('camino-pascal', 'Traza **todos** los caminos desde la punta hasta la estrella, bajando casilla por casilla', { rounds: [
      { title: 'Pocos caminos', items: [{ row: 2, k: 1 }, { row: 3, k: 1 }] },
      { title: 'Cuenta con orden', items: [{ row: 3, k: 2 }, { row: 4, k: 1 }] },
    ] }, 'A cada casilla se llega desde las dos de arriba, así que sus caminos son la suma de los de esas dos: por eso cada número de Pascal suma los dos de encima, y por eso cuenta maneras de elegir.',
      'Para no repetir ni olvidar, decide en qué fila das el paso a la derecha: primero lo más arriba posible, luego una fila más abajo, y así.'),
    'alg-24b': P('reparte-barras', 'Reparte las barras a los dos lados para **armar el rectángulo**. Si ningún reparto sirve, dilo', { rounds: [
      { title: 'Montones que se arman', items: [{ s: 7, p: 10 }, { s: 8, p: 15 }] },
      { title: 'No todo montón se arma', items: [{ s: 6, p: 7 }, { s: 9, p: 20 }, { s: 5, p: 5 }] },
    ] }, '$x^2 + 7x + 10 = (x + 2)(x + 5)$ y $x^2 + 8x + 15 = (x + 3)(x + 5)$. Con 6 barras los huecos posibles piden 5, 8 o 9 cuadritos, nunca 7; con 5 barras piden 4 o 6, nunca 5. $x^2 + 9x + 20 = (x + 4)(x + 5)$.',
      'El hueco mide un lado por el otro. Ve pasando barras de una en una y mira cómo cambia lo que pide; si te pasas de largo sin dar justo, no se arma.'),
    'alg-23c': P('gira-complejos', 'Lleva el complejo a la **estrella** girando o reflejando, sin pasarte de movimientos', { rounds: [
      { title: 'Un solo movimiento', items: [{ z: [3, 1], w: [-1, 3], max: 1 }, { z: [2, -3], w: [2, 3], max: 1 }, { z: [1, 4], w: [-1, -4], max: 1 }] },
      { title: 'Combina movimientos', items: [{ z: [4, 2], w: [2, -4], max: 2 }, { z: [3, 2], w: [-2, -3], max: 2 }] },
    ] }, 'Multiplicar por $i$ gira un cuarto de vuelta: $(a + bi)\\,i = -b + ai$. Por $-1$, media vuelta. El conjugado refleja en el eje real: cambia el signo de la parte imaginaria.',
      'Mira en qué cuadrante está la estrella: un cuarto de vuelta, media vuelta o un reflejo hacia abajo. Dos cuartos de vuelta hacen media.'),
    'alg-1': P('balanza-cajas', 'Deja **una caja sola** para saber cuántas baldosas trae: quita lo mismo de los dos lados', { rounds: [
      { title: 'Cajas en un solo lado', items: [{ a: 2, b: 3, c: 0, d: 11 }, { a: 4, b: 1, c: 0, d: 13 }] },
      { title: 'Cajas en los dos lados', items: [{ a: 4, b: 1, c: 2, d: 7 }, { a: 5, b: 4, c: 2, d: 19 }, { a: 3, b: 6, c: 1, d: 10 }] },
    ] }, 'Quitar lo mismo de los dos platillos mantiene el equilibrio. Primero se van las sueltas del lado de las cajas, luego las cajas del otro lado, y al final se reparte: $2x + 3 = 11$ da $x = 4$; $4x + 1 = 2x + 7$ da $x = 3$.',
      'No puedes quitar de un lado lo que el otro no tiene. Busca dejar cajas solas en un platillo y sueltas solas en el otro antes de repartir.'),
    'alg-4a': P('apunta-chorro', 'Toca el punto donde el chorro **da la vuelta** (el vértice) y lánzalo', { rounds: [
      { title: 'Fórmula armada', items: [{ a: -1, h: -1, k: 6 }, { a: 1, h: 3, k: 2 }] },
      { title: 'Fórmula sin armar', items: [{ a: -1, h: 3, k: 7, std: true }, { a: 1, h: -2, k: 1, std: true }, { a: -2, h: 1, k: 8, std: true }] },
    ] }, 'En $y = a(x - h)^2 + k$ el vértice es $(h, k)$: ojo, $(x + 1)^2$ es $h = -1$. Sin armar, $h = -\\dfrac{b}{2a}$ y $k$ es el valor en $h$: $-x^2 + 6x - 2$ tiene $h = 3$ y $k = -9 + 18 - 2 = 7$.',
      'En la forma armada el signo de adentro del paréntesis va al revés. En la otra, calcula primero h con −b entre 2a y luego reemplázalo para hallar la altura.'),
    'alg-4': P('donde-cae', 'La altura del chorro vale cero donde **cae el agua**. Pon un balde ahí (solo cae adelante de la boquilla) y abre la llave', { rounds: [
      { title: 'Raíces a la vista', items: [{ eq: '-x^2 + 4x + 5 = 0', roots: [5, -1] }, { eq: '-x^2 + 2x + 8 = 0', roots: [4, -2] }] },
      { title: 'Una, ninguna o detrás', items: [{ eq: '-x^2 + 6x - 9 = 0', roots: [3, 3] }, { eq: '-x^2 + 2x - 3 = 0', roots: [] }, { eq: '-x^2 - 3x = 0', roots: [0, -3] }] },
    ] }, 'El agua toca el suelo en las raíces. $-x^2 + 4x + 5 = -(x - 5)(x + 1)$ da 5 y $-1$, pero $-1$ queda detrás. $-x^2 + 2x + 8 = -(x - 4)(x + 2)$ da 4 y $-2$. $-x^2 + 6x - 9 = -(x - 3)^2$ tiene una sola raíz, doble. $-x^2 + 2x - 3 = 0$ no tiene raíces reales: el discriminante es $4 - 12 < 0$. $-x^2 - 3x = -x(x + 3)$ da 0 y $-3$: ninguna adelante.',
      'Resuelve la ecuación y luego mira cada raíz: ¿está adelante de la boquilla? Si el discriminante es negativo, el agua nunca toca el suelo.'),
    'alg-23b': P('empaca-filas', 'Empaca los bloques en **filas del ancho del divisor**. Lo que no alcance para otra fila es el residuo', { rounds: [
      { title: 'Empaca y mira qué sobra', items: [{ a: 3, s: 5, p: 7 }, { a: 1, s: 4, p: 5 }] },
      { title: 'A veces no sobra nada', items: [{ a: 2, s: 6, p: 8 }, { a: 4, s: 6, p: 11 }] },
    ] }, '$(x^2 + 5x + 7) \\div (x + 3)$: una fila de alto $x$ y dos de alto 1, cociente $x + 2$, y sobra 1. $(x^2 + 6x + 8) \\div (x + 2)$ es exacta: cociente $x + 4$, residuo 0, así que $x + 2$ es un factor.',
      'Empieza por la pieza más grande. Cada fila de alto 1 se lleva una barra y tantos cuadritos como dice el divisor.'),
    'alg-92': P('sondea-niebla', 'Hay niebla. Alumbra pocos puntos y pon una **bandera en cada cruce** con la vía', { rounds: [
      { title: 'Dos cruces', items: [{ roots: [-1, 3], a: 1 }, { roots: [-3, 2], a: -1 }] },
      { title: 'Tres cruces', items: [{ roots: [-3, 0, 2], a: 1 }, { roots: [-2, 1, 4], a: -1 }, { roots: [-4, -1, 3], a: 1 }] },
    ] }, 'La altura en $x = c$ es $P(c)$, el residuo de dividir entre $x - c$. Si es 0, ahí hay un cruce y $x - c$ es un factor. Y si en un punto el terreno está arriba y en otro abajo, entre los dos tiene que cruzar.',
      'No gastes las linternas en puntos seguidos: alumbra salteado y fíjate dónde la altura cambia de arriba a abajo de la vía.'),
    'alg-93': P('cruza-o-rebota', 'Decide en cada cero si la montaña **cruza** la vía o **rebota**, y dibújala', { rounds: [
      { title: 'Mira los exponentes', items: [{ a: 1, factors: [[-2, 1], [1, 2]] }, { a: -1, factors: [[-3, 2], [0, 1], [2, 1]] }] },
      { title: 'Exponentes más altos', items: [{ a: 1, factors: [[-1, 3], [3, 2]] }, { a: 1, factors: [[-4, 1], [-1, 2], [2, 3]] }] },
    ] }, 'La multiplicidad de un cero es el exponente de su factor. Si es impar (1, 3…), la gráfica cruza el eje; si es par (2, 4…), lo toca y se devuelve.',
      'Busca el exponente de cada paréntesis; si no se ve ninguno, es 1. Impar cruza, par rebota.'),
    'alg-25a': P('rio-o-hueco', 'Guía a Beto por el sendero: en cada paso decide si **camina**, **salta un hueco** o hay un **río**', { rounds: [
      { title: 'Un hueco y un río', items: [{ top: [2, -1], bottom: [2, 4], from: 0, to: 5 }, { top: [1], bottom: [-1], from: -3, to: 1 }] },
      { title: 'Mira arriba y abajo', items: [{ top: [0, 3], bottom: [0, 3, 5], from: -1, to: 5 }, { top: [-2, 1], bottom: [1], from: -3, to: 3 }] },
    ] }, 'Donde solo se anula el denominador, la expresión se dispara: es una asíntota (el río). Donde se anulan los dos, el factor común se cancela y solo falta un punto (un hueco). Los dos quedan fuera del dominio.',
      'Reemplaza el siguiente x en el denominador. Si da cero, mira si arriba hay el mismo factor: si lo hay, es un hueco; si no, un río.'),
    'alg-25b': P('llena-estanque', 'Dos llaves llenan el estanque. Parte el estanque en partes que sirvan a las dos y deja pasar las horas', { rounds: [
      { title: 'Busca el denominador común', items: [{ p: 4, q: 12 }, { p: 6, q: 12 }] },
      { title: 'Denominadores más grandes', items: [{ p: 10, q: 15 }, { p: 12, q: 24 }] },
    ] }, 'Se suman los ritmos por hora: $\\tfrac14 + \\tfrac1{12} = \\tfrac{3}{12} + \\tfrac{1}{12} = \\tfrac{4}{12}$, un tercio por hora, así que juntas tardan 3 horas. Con 10 y 15: $\\tfrac{3}{30} + \\tfrac{2}{30} = \\tfrac{5}{30}$, 6 horas.',
      'El número de partes tiene que poder dividirse entre las horas de cada llave. El más pequeño que sirve a las dos es el denominador común.'),
    'alg-101': P('bote-corriente', 'Halla la **corriente** y la velocidad del **bote** con las dos pistas, y zarpa', { rounds: [
      { title: 'Dos pistas, dos incógnitas', items: [{ down: 14, up: 6 }, { down: 11, up: 5 }] },
      { title: 'Más ríos', items: [{ down: 20, up: 8 }, { down: 9, up: 9 }, { down: 17, up: 3 }] },
    ] }, 'Si $v + c = 14$ y $v - c = 6$, al restar queda $2c = 8$: la corriente es 4 y el bote va a 10. Si las dos velocidades son iguales, no hay corriente.',
      'La diferencia entre ir a favor y en contra es dos veces la corriente: una vez porque deja de ayudar y otra porque empieza a frenar.'),
    'alg-102': P('cruce-curvas', 'Hay niebla. Mueve la mira y **marca los puntos** donde la orilla y el puente tienen la misma altura', { rounds: [
      { title: 'Dos cruces', items: [{ m: -1, b: 2 }, { m: 0, b: 4 }] },
      { title: 'Uno, dos o ninguno', items: [{ m: 2, b: -1 }, { m: -1, b: 6 }, { m: 1, b: -3 }] },
    ] }, 'Las curvas se cortan donde $x^2 = mx + b$. Con $y = -x + 2$: $x^2 + x - 2 = 0$, en $x = 1$ y $x = -2$. Con $y = 2x - 1$: $(x - 1)^2 = 0$, un solo punto (el puente apenas toca). Con $y = x - 3$ no hay solución real: no se cortan.',
      'Iguala las dos fórmulas y resuelve la cuadrática; el discriminante te dice cuántos cruces buscar.'),
    'alg-71': P('lirios-laguna', 'Los lirios se duplican cada día. Retrocede en el calendario hasta el día que te piden', { rounds: [
      { title: 'Antes de llenarse', items: [{ full: 12, ask: 'half' }, { full: 8, ask: 'quarter' }] },
      { title: 'Cuenta lirios', items: [{ full: 6, ask: 8 }, { full: 7, ask: 'eighth' }, { full: 6, ask: 32 }] },
    ] }, 'Si cada día hay el doble, el día anterior había la mitad: medio llena un día antes, a la cuarta parte dos días antes. Y $2^x = 8$ pasa el día 3, porque $8 = 2^3$.',
      'No busques a mitad del calendario: piensa cuántas veces hay que partir por la mitad para llegar a lo que te piden.'),
    'alg-13b': P('dos-bancos', 'Apuesta en qué año el ahorro **llega a la meta** y corre los años para verlo', { rounds: [
      { title: 'Al 20 % anual', items: [{ kind: 'simple', rate: 20, goal: 2 }, { kind: 'comp', rate: 20, goal: 2 }] },
      { title: 'Otras tasas', items: [{ kind: 'simple', rate: 10, goal: 2 }, { kind: 'comp', rate: 10, goal: 2 }, { kind: 'comp', rate: 50, goal: 3 }] },
    ] }, 'Con interés simple del 20 % cada año suma 0.20: se duplica en el año 5. Con compuesto cada año multiplica por 1.2: $1.2^4 \\approx 2.07$, se duplica en el año 4. Al 10 %: año 10 con simple y año 8 con compuesto ($1.1^8 \\approx 2.14$).',
      'Con simple, divide lo que falta entre lo que suma cada año. Con compuesto, sigue multiplicando: cada año el salto es más grande que el anterior.'),
    'alg-72': P('regla-de-calculo', 'Multiplica y divide **sumando distancias** en la regla: corre la de arriba y toca el resultado abajo', { rounds: [
      { title: 'Multiplicar es sumar exponentes', items: [{ base: 2, a: 2, b: 16 }, { base: 2, a: 8, b: 8 }] },
      { title: 'Otra base, y dividir', items: [{ base: 3, a: 3, b: 81 }, { base: 2, a: 64, b: 8, div: true }, { base: 3, a: 81, b: 9, div: true }] },
    ] }, 'En la regla cada paso es un exponente más. $2 \\times 16$: exponentes $1 + 4 = 5$, y $2^5 = 32$. Eso es $\\log(ab) = \\log a + \\log b$. Al dividir se restan: $64 \\div 8$ es $6 - 3 = 3$, y $2^3 = 8$.',
      'Mira los exponentes de abajo: el del resultado es la suma (o la resta) de los exponentes de los dos números.'),
    'alg-73': P('piedras-selva', 'Cruza el río pisando **todas las soluciones que sí sirven** y ninguna de las falsas', { rounds: [
      { title: 'Candidatas tramposas', items: [
        { eq: '\\log_2 x + \\log_2(x - 6) = 4', stones: [{ x: '8', ok: true }, { x: '-2', ok: false, why: 'Un logaritmo no acepta números negativos' }, { x: '4', ok: false, why: 'Con 4, x − 6 es negativo' }] },
        { eq: '2^{x^2} = 16', stones: [{ x: '2', ok: true }, { x: '4', ok: false, why: '2 elevado a 16 no es 16' }, { x: '-2', ok: true }] },
      ] },
      { title: 'Revisa el dominio', items: [
        { eq: '\\log x + \\log(x - 3) = 1', stones: [{ x: '-2', ok: false, why: 'El logaritmo de −2 no existe' }, { x: '5', ok: true }, { x: '10', ok: false, why: 'Con 10 el producto es 70, no 10' }] },
        { eq: '\\log_3(x^2) = 2', stones: [{ x: '3', ok: true }, { x: '9', ok: false, why: 'Con 9, x² es 81 y el logaritmo da 4' }, { x: '-3', ok: true }] },
        { eq: '\\ln(x - 5) = 0', stones: [{ x: '5', ok: false, why: 'ln 0 no existe' }, { x: '6', ok: true }, { x: '0', ok: false, why: 'Con 0, x − 5 es negativo' }] },
      ] },
    ] }, '$\\log_2 x + \\log_2(x - 6) = 4$ da $x(x - 6) = 16$, con candidatas 8 y $-2$; $-2$ no tiene logaritmo. En cambio en $\\log_3(x^2) = 2$ sirven 3 y $-3$, porque lo que entra al logaritmo es $x^2 = 9$, positivo. Siempre se revisa lo de adentro del logaritmo.',
      'Resuelve la ecuación y luego prueba cada candidata en la ecuación ORIGINAL: lo que queda dentro de cada logaritmo tiene que ser positivo.'),
  };

  // ====================== Se montan en el curso ======================
  for (const u of COURSE_ALGEBRA.units) for (const l of u.lessons) if (SC[l.id]) l.clip = { ...l.clip, scenes: SC[l.id].map(([d, text, o]) => sc(d, text, o)) };
  for (const u of COURSE_ALGEBRA.units) for (const l of u.lessons) if (EX[l.id]) { l.ex = EX[l.id]; delete l.more; }
  // El juego dinámico va de último (también en las lecciones que conservan sus ejercicios de algebra.js).
  for (const u of COURSE_ALGEBRA.units) for (const l of u.lessons) if (DYN[l.id]) l.ex = [...l.ex, DYN[l.id]];
  for (const [w, b] of Object.entries(BOSS)) {
    U(w).boss = { id: b.id, title: b.title,
      clip: { scenes: [sc(5, b.intro[0], { title: 'Jefe final' }), sc(5, b.intro[1], { steps: b.phases.map(f => f[0]) })] },
      ex: [P('jefe-ruta', `Vence ${("a " + b.name).replace(/^a el /, "al ")}: arma la **ruta de pasos** de cada reto y toca «¡Atacar!»`,
        { name: b.name, color: b.color, rounds: b.phases.map(([title, attacks]) => ({ title, attacks: attacks.map(([say, levels]) => ({ say, levels })) })) },
        'Cada reto se resuelve paso a paso; el Guardián cae cuando todos los pasos de la ruta se justifican.',
        'Lee el reto y sube nivel por nivel: en cada uno solo un paso es válido. Si fallas, el juego te dice en qué nivel repensar.')] };
  }
  for (const [w, e] of Object.entries(EXAM)) U(w).exam = { id: e.id, title: e.title, minutes: 12, items: e.items.map(([lesson, review, ex]) => ({ lesson, review, ex })) };
})();
;
//#archivo js/courses/aritmetica-base.js
// Curso de Aritmética, mundos propios (spec 2026-12-01-aritmetica-mundos): operaciones, divisibilidad, signos, fracciones,
// decimales, logaritmos y medidas. Cada mundo vive en js/courses/aritmetica-<mundo>.js y hace ARI_MUNDOS.push(ARI.mundo(…));
// js/curso-aritmetica.js los pone en el curso junto a los cuatro que salieron de Álgebra. Va después de preicfes-base.js:
// los ejercicios se escriben con los mismos ayudantes (x, guion, leccion). ARI_HECHOS lista los mundos terminados.
const ARI_MUNDOS = [];
const ARI_HECHOS = [];
// Temario de los mundos propios: [mundo, título, [lecciones]]. Los ids de lección son <mundo>-1, -2…
const ARI_TEMARIO = [
  ['ari-operar', 'Operaciones con Naturales', ['El sistema decimal y el redondeo', 'Sumar y restar', 'Multiplicar', 'Dividir: cociente y residuo', 'El orden de las operaciones']],
  ['ari-divisibilidad', 'Divisibilidad y Primos', ['Múltiplos y divisores', 'Criterios de divisibilidad', 'Números primos y factorización', 'Máximo común divisor', 'Mínimo común múltiplo']],
  ['ari-signos', 'Números con Signo', ['Negativos, orden y valor absoluto', 'Sumar y restar con signos', 'Multiplicar y dividir con signos']],
  ['ari-fracciones', 'Fracciones', ['Qué es una fracción', 'Equivalentes, simplificar y comparar', 'Sumar y restar fracciones', 'Multiplicar y dividir fracciones', 'Problemas con fracciones']],
  ['ari-decimales', 'Decimales', ['Décimas, centésimas y milésimas', 'Sumar y restar decimales', 'Multiplicar y dividir decimales', 'Fracciones, decimales y notación científica']],
  ['ari-logaritmos', 'Logaritmos desde Cero', ['Qué es un logaritmo', 'Leyes de los logaritmos', 'Potencias, raíces y logaritmos juntos']],
  ['ari-medidas', 'Magnitudes y Medidas', ['Longitud, masa y capacidad', 'Área y volumen', 'Tiempo y velocidad']],
];
const ARI = (() => {
  const KIND = 'Aritmética';
  // Mundo con su evaluación: items = [[lección, nota de repaso, ejercicio]]; 1.5 minutos por pregunta.
  const mundo = (world, lessons, items) => {
    const fila = ARI_TEMARIO.find(t => t[0] === world), order = lessons.map(l => l.id);
    const exam = { id: `exam-${world}`, title: `Evaluación · ${fila[1]}`, minutes: 0, items: items.map(([lesson, review, ex]) => ({ lesson, review,
      ex: { ...ex, kind: ex.kind || KIND, canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } })) };
    exam.items.sort((a, b) => order.indexOf(a.lesson) - order.indexOf(b.lesson));
    exam.minutes = Math.max(8, Math.ceil(exam.items.length * 1.5));
    ARI_HECHOS.push(world);
    return { world, title: fila[1], lessons, exam };
  };
  return { ...ICF, mundo, KIND };
})();
;
//#archivo js/courses/aritmetica-operar.js
// Aritmética · mundo «Operaciones con Naturales» (spec 2026-12-01-aritmetica-mundos): el sistema decimal y el redondeo, las
// cuatro operaciones entendidas con bloques, rectángulos y repartos, y el orden en que se hacen. Contextos y números propios.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  const l1 = leccion('ari-operar-1', 'El sistema decimal y el redondeo', guion(
    ['Paquetes de diez', 'Contamos con diez cifras, del 0 al 9. Cuando se juntan diez de algo, se amarran en un paquete: diez unidades son una decena y diez decenas, una centena.'],
    ['El puesto manda', 'La misma cifra vale distinto según su puesto. En 5 555 los cincos valen, de izquierda a derecha, 5 000, 500, 50 y 5. El cero guarda el puesto vacío.'],
    ['Leer y ordenar', 'Los números grandes se leen en grupos de tres cifras. Entre dos naturales es mayor el que tiene más cifras; si empatan, se compara desde la izquierda.'],
    ['Redondear', 'Redondear es cambiar un número por la marca redonda más cercana. Si queda justo en la mitad, se sube: $250 \\approx 300$.']), [
    x('op-bloques-arma', 'En una papelería hay **2** cajas de 100 clips, **15** paquetes de 10 y **7** clips sueltos. Arma esa cantidad con **máximo 9** piezas de cada clase.',
      { n: 357, trampas: { 257: 'Se perdió una caja de cien: de los 15 paquetes de diez salen una placa más y 5 barras.' } },
      'Los 15 paquetes de 10 son 150: diez de ellos forman otra caja de 100 y quedan 5. En total $200 + 150 + 7 = 357$, o sea 3 centenas, 5 decenas y 7 unidades.',
      'Diez barras de diez forman una placa de cien. Cambia primero las barras que pasan de nueve y mira cuántas placas quedan.'),
    x('op-toca-valor', 'Toca **todos** los números en los que la cifra **6** vale **600**.', { cifra: 6, vale: 600, nums: [640, 4608, 1062, 6305, 2761, 5600] },
      'El 6 vale 600 solo cuando está en las centenas, el tercer puesto contando desde la derecha: pasa en $640$, $4\\,608$ y $5\\,600$.',
      'Cuenta los puestos desde la derecha: unidades, decenas, centenas, miles. Pregúntate en cuál puesto una cifra vale cientos.'),
    x('op-escribe-numero', 'Escribe con cifras el número que dice la escena: pon una cifra en cada puesto.', { frase: ['cuarenta mil', 'trescientos ocho'], metas: ['4', '0', '3', '0', '8'], fichas: ['4', '0', '3', '0', '8', '1', '5'],
      mira: ['Cuarenta mil son 4 decenas de mil.', 'Cuarenta mil no trae miles sueltos: ese puesto se guarda con un cero.', 'Trescientos son 3 centenas.', 'No se nombran decenas: ese puesto lleva un cero.', 'Ocho son 8 unidades.'], ok: 'Se escribe 40 308: los ceros guardan los puestos que no se nombran.' },
      'Cuarenta mil son $40\\,000$, trescientos son $300$ y ocho son $8$: juntos, $40\\,308$. Donde no se nombra nada va un cero.',
      'Primero llena los puestos que la frase sí nombra. Los que queden sin nombrar no pueden quedar vacíos.'),
    x('op-signo-orden', 'Pon entre cada pareja el signo que corresponde: **<** (menor que), **>** (mayor que) o **=**.', { pares: [['3 098', '3 980'], ['10 000', '9 999'], ['5 400', '5 040']], metas: ['<', '>', '>'], fichas: ['<', '>', '>', '<', '='],
      mira: ['Empatan en los miles: compara las centenas.', 'Cuenta cuántas cifras tiene cada uno.', 'Empatan en los miles: compara las centenas, no las últimas cifras.'], ok: 'La boca abierta del signo mira siempre al número mayor.' },
      '$3\\,098 < 3\\,980$ porque gana en las centenas; $10\\,000 > 9\\,999$ porque tiene una cifra más; $5\\,400 > 5\\,040$ porque 4 centenas son más que 0.',
      'Primero cuenta las cifras. Si los dos tienen las mismas, compara de izquierda a derecha hasta la primera que sea distinta.'),
    x('op-ubica-numero', 'Un recorrido en bicicleta va marcado del metro **6 000** al **7 000**. Arrastra el punto hasta el metro **6 400**.', { n: 6400, min: 6000, max: 7000, paso: 100 },
      'Entre $6\\,000$ y $7\\,000$ hay 1 000 repartidos en 10 marcas: cada una vale 100. El $6\\,400$ está cuatro marcas después del comienzo.',
      'Cuenta en cuántos pasos iguales está partida la recta y reparte entre ellos la diferencia de los dos extremos.'),
    x('op-redondea-marca', 'El peaje contó **2 370** carros. Redondea a la **centena**: lleva el punto a la marca más cercana.', { n: 2370, a: 100, min: 2100, max: 2600 },
      '$2\\,370$ está entre $2\\,300$ y $2\\,400$. Hasta $2\\,400$ hay 30 y hasta $2\\,300$ hay 70, así que $2\\,370 \\approx 2\\,400$.',
      'Encierra el número entre dos marcas vecinas y mide cuánto le falta para cada una. Gana la distancia más corta.'),
    x('op-se-redondea', 'Toca **todos** los precios que, redondeados a la **centena**, quedan en **800**.', { a: 100, r: 800, nums: [749, 751, 800, 849, 850, 783] },
      'Se redondean a 800 los que van de $750$ a $849$: aquí $751$, $800$, $849$ y $783$. El $749$ baja a 700 y el $850$ sube a 900.',
      'Piensa dónde está la mitad entre 800 y la marca de antes, y la mitad entre 800 y la de después. Lo que cae justo en una mitad sube.'),
    x('op-lanza-redondeo', 'Redondea cada número y lanza la bola a la marca correcta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Redondea **463** a la **decena**', n: 463, a: 10, base: 400 },
      { q: 'Redondea **5 820** a la **centena**', n: 5820, a: 100, base: 5000 },
      { q: 'Redondea **7 648** a los **miles**', n: 7648, a: 1000, base: 0 }] },
      '$463 \\approx 460$ porque el 3 no llega a la mitad; $5\\,820 \\approx 5\\,800$ porque 20 es menos de 50; $7\\,648 \\approx 8\\,000$ porque 648 pasa de 500.',
      'Mira solo la cifra que sigue al puesto donde redondeas: de 0 a 4 se queda abajo, de 5 a 9 sube a la marca siguiente.'),
  ]);

  const l2 = leccion('ari-operar-2', 'Sumar y restar', guion(
    ['Juntar y quitar', 'Sumar es juntar cantidades; restar es quitar, o averiguar cuánto falta o cuánto sobra.'],
    ['Llevar', 'Cuando en un puesto se juntan diez o más, diez de ellos se cambian por una pieza del puesto de la izquierda.'],
    ['Prestar', 'Si en un puesto no alcanza para quitar, se rompe una pieza del puesto de la izquierda en diez más pequeñas. La cantidad no cambia.'],
    ['Una deshace la otra', 'Como $46 + 37 = 83$, entonces $83 - 37 = 46$. Así se comprueba una resta y se inventan atajos: $+199$ es $+200$ y $-1$.']), [
    x('op-junta-bloques', 'En una huerta se recogieron **47** limones en la mañana y **38** en la tarde. Arma el total **sin dejar 10 o más** cuadritos sueltos.', { a: 47, b: 38 },
      'Los sueltos son $7 + 8 = 15$: diez forman una barra y quedan 5. Las barras son $4 + 3 + 1 = 8$. Total, $47 + 38 = 85$.',
      'Junta primero los cuadritos sueltos. Si pasan de nueve, cambia diez por una barra y cuenta esa barra con las demás.'),
    x('op-columna-suma', 'Completa la suma **368 + 475**: arriba lo que **se lleva** y abajo el resultado.', { a: 368, b: 475, metas: ['1', '1', '8', '4', '3'], fichas: ['1', '1', '8', '4', '3', '0', '13', '7'],
      mira: ['De las unidades salen 13: ¿cuántas decenas se llevan?', 'En las decenas se juntan 6, 7 y la que venía: ¿cuántas centenas se llevan?', 'En las centenas falta sumar la que se llevó.', 'En las decenas falta sumar la que venía de las unidades.', 'De los 13 solo se escribe lo que no forma decena.'], ok: '368 + 475 = 843: cada paquete de diez pasó al puesto de la izquierda.' },
      'Unidades: $8 + 5 = 13$, se escribe 3 y se lleva 1. Decenas: $6 + 7 + 1 = 14$, se escribe 4 y se lleva 1. Centenas: $3 + 4 + 1 = 8$. Da $843$.',
      'Empieza por las unidades. En cada puesto escribe una sola cifra y manda el paquete de diez a la columna de la izquierda.'),
    x('op-quita-bloques', 'Una modista tenía **63** botones y usó **28**. Arma lo que **queda**, sin dejar 10 o más sueltos.', { a: 63, b: 28 },
      'No se pueden quitar 8 sueltos de 3: se rompe una barra y quedan 13. $13 - 8 = 5$ sueltos y $5 - 2 = 3$ barras. $63 - 28 = 35$.',
      'Si los sueltos no alcanzan, rompe una barra en diez cuadritos. Después quita primero los sueltos y luego las barras.'),
    x('op-columna-resta', 'Completa la resta **524 − 267**: cómo **queda arriba** después de prestar y cuál es el resultado.', { a: 524, b: 267, metas: ['4', '11', '14', '2', '5', '7'], fichas: ['4', '11', '14', '2', '5', '7', '12', '3'],
      mira: ['Las centenas prestaron una a las decenas.', 'Las decenas prestaron una y luego recibieron diez.', 'Las unidades recibieron diez prestadas.', 'Resta las centenas que quedaron.', 'Resta las decenas que quedaron.', 'Resta las unidades que quedaron.'], ok: '524 es lo mismo que 4 centenas, 11 decenas y 14 unidades.' },
      '524 se reparte como 4 centenas, 11 decenas y 14 unidades. Entonces $4 - 2 = 2$, $11 - 6 = 5$ y $14 - 7 = 7$: da $257$.',
      'Prepara primero el número de arriba, de derecha a izquierda: si una cifra no alcanza, pide una al puesto de la izquierda, que vale diez.'),
    x('op-familia-cuentas', 'Si **83 − 29 = 54**, toca **todas** las cuentas que también son ciertas.', { da: ['83 − 29 = 54'], casos: [
      { t: '54 + 29 = 83', si: true }, { t: '83 + 29 = 54', no: '83 más otra cantidad no puede dar menos que 83.' }, { t: '29 + 54 = 83', si: true },
      { t: '83 − 54 = 29', si: true }, { t: '54 − 29 = 83', no: 'Si a 54 se le quita algo, queda menos de 54, no 83.' }], falta: 'Falta otra: las tres cantidades forman un todo y dos partes.', ok: 'Un todo, 83, y dos partes, 54 y 29: sumar junta las partes y restar quita una.' },
      '83 es el todo y 54 y 29 son las partes: $54 + 29 = 83$, $29 + 54 = 83$ y $83 - 54 = 29$. La suma deshace la resta.',
      'Busca cuál de los tres números es el más grande: es el todo. Sumar las dos partes debe devolverlo.'),
    x('op-ajusta-salto', 'Calcula **364 + 298** con un atajo: ya saltaste **300**. Mueve el punto hasta donde cae la suma de verdad.', { a: 364, b: 298, r: 300 },
      '298 es 2 menos que 300: se salta 300 y se devuelven 2. $364 + 300 - 2 = 662$.',
      'Compara el número que querías sumar con el redondo que sumaste. ¿Te pasaste o te quedaste corto, y por cuánto?'),
    x('op-saltos-completar', 'Averigua cuánto hay de **637** a **1 000** saltando por números redondos. Pon cada salto y el total.', { pts: [637, 640, 700, 1000], metas: ['3', '60', '300', '363'], fichas: ['3', '60', '300', '363', '463', '70', '400'],
      mira: ['De 637 a la decena siguiente.', 'De 640 hasta 700.', 'De 700 hasta 1 000.', 'Suma los tres saltos.'], ok: 'Restar también es contar cuánto falta.' },
      '$637 + 3 = 640$, $640 + 60 = 700$ y $700 + 300 = 1\\,000$. En total faltan $3 + 60 + 300 = 363$, así que $1\\,000 - 637 = 363$.',
      'Cada salto va de un punto al siguiente: pregúntate cuánto hay que sumarle al de la izquierda para llegar al de la derecha.'),
    x('op-cuanto-falta', 'Estira cuánto falta para llegar a la bandera. Puedes fallar **una** vez.', { tiros: [
      { q: 'Del **36** al **71**', de: 36, a: 71, e: { 45: 'Restaste las cifras al revés en las unidades: sube desde 36 hasta 71.' } },
      { q: 'Del **58** al **100**', de: 58, a: 100, e: { 52: 'Cuidado: después de llegar a 60 solo faltan 40.' } },
      { q: 'Del **127** al **180**', de: 127, a: 180 }] },
      'Subiendo por redondos: $71 - 36 = 35$, $100 - 58 = 42$ y $180 - 127 = 53$.',
      'Salta primero hasta la decena siguiente y después hasta la meta. Junta los dos saltos antes de estirar.'),
  ]);

  const l3 = leccion('ari-operar-3', 'Multiplicar', guion(
    ['Grupos iguales', 'Multiplicar es juntar grupos del mismo tamaño: $3 \\times 5$ son 3 grupos de 5, o sea $5 + 5 + 5 = 15$.'],
    ['El rectángulo', 'Filas por columnas cuenta los cuadros de un rectángulo. Girarlo no cambia la cantidad: $3 \\times 5 = 5 \\times 3$.'],
    ['Repartir', 'Un rectángulo se puede cortar en partes: $6 \\times 14 = 6 \\times 10 + 6 \\times 4$.'],
    ['Dos cifras', 'Se multiplica por las unidades, luego por las decenas y se suman los dos resultados.']), [
    x('op-rectangulo', 'Un jardinero siembra **42** matas en un rectángulo con **más matas en cada fila que filas**, y máximo 10 en cada una. Arma el rectángulo.', { n: 42 },
      'Con máximo 10 filas y 10 por fila, 42 sale como $6 \\times 7$ o $7 \\times 6$. Con más en cada fila que filas: 6 filas de 7.',
      'Busca dos números que multiplicados den la cantidad de matas y que quepan en la cuadrícula. Después decide cuál va en las filas.'),
    x('op-misma-cantidad', 'Toca **todas** las cuentas que valen lo mismo que **4 × 6**.', { da: ['4 × 6'], casos: [
      { t: '6 × 4', si: true }, { t: '4 + 6', no: 'Eso junta un 4 y un 6, no 4 grupos de 6.' }, { t: '6 + 6 + 6 + 6', si: true },
      { t: '4 × 4 × 4 × 4 × 4 × 4', no: 'Eso multiplica el 4 seis veces: crece muchísimo más.' }, { t: '4 + 4 + 4 + 4 + 4 + 4', si: true }], falta: 'Falta otra: piensa en grupos iguales y en el rectángulo girado.', ok: 'El mismo rectángulo contado de varias maneras: 24 cuadros.' },
      '$4 \\times 6$ son 4 grupos de 6, que es $6+6+6+6$. Girando el rectángulo son 6 grupos de 4: $6 \\times 4$ y $4+4+4+4+4+4$. Todas dan 24.',
      'Dibuja en la cabeza un rectángulo de 4 filas y 6 columnas. ¿Qué cuentas recorren todos sus cuadros una sola vez?'),
    x('op-parte-rectangulo', 'Para calcular **7 × 13**, el rectángulo se cortó en 10 y 3. Pon cuánto vale cada parte y el total.', { a: 7, corte: [10, 3], metas: ['70', '21', '91'], fichas: ['70', '21', '91', '73', '17', '13', '100'],
      mira: ['La parte grande tiene 7 filas de 10.', 'La parte pequeña tiene 7 filas de 3: el 7 también la multiplica.', 'Junta las dos partes.'], ok: '7 × 13 = 70 + 21 = 91.' },
      'La parte grande es $7 \\times 10 = 70$ y la pequeña $7 \\times 3 = 21$. Juntas: $70 + 21 = 91$.',
      'Cada parte es un rectángulo más pequeño: tiene las mismas filas que el grande y solo un pedazo de las columnas.'),
    x('op-cuadros-cuatro', 'Para calcular **23 × 14**, llena los cuatro pedazos del rectángulo y súmalos.', { a: [20, 3], b: [10, 4], metas: ['200', '30', '80', '12', '322'], fichas: ['200', '30', '80', '12', '322', '7', '230', '20'],
      mira: ['Es el cruce de 20 y 10.', 'Es el cruce de 3 y 10.', 'Es el cruce de 20 y 4.', 'Es el cruce de 3 y 4: se multiplican, no se suman.', 'Suma los cuatro pedazos.'], ok: 'Cuatro rectángulos pequeños arman el grande.' },
      '$20 \\times 10 = 200$, $3 \\times 10 = 30$, $20 \\times 4 = 80$ y $3 \\times 4 = 12$. La suma es $322$.',
      'En cada pedazo multiplica el número que está encima por el que está a la izquierda. Al final junta los cuatro.'),
    x('op-corre-lugares', 'Una caja trae **47** cientos de puntillas: son **47 × 100**. Corre las cifras los puestos que tocan.', { n: 47, por: 100 },
      'Multiplicar por 100 hace que cada cifra valga cien veces más: sube dos puestos y los huecos se llenan con ceros. $47 \\times 100 = 4\\,700$.',
      'Por 10 cada cifra sube un puesto, porque diez de un puesto forman uno del siguiente. Piensa cuántas veces diez es 100.'),
    x('op-columna-producto', 'Completa **46 × 37**: primero por las unidades, luego por las decenas y al final el total.', { a: 46, b: 37, metas: ['322', '1 380', '1 702'], fichas: ['322', '1 380', '1 702', '138', '460', '1 502'],
      mira: ['Multiplica 46 por el 7.', 'Ese 3 vale 30: el resultado es diez veces más grande que 46 × 3.', 'Suma los dos renglones.'], ok: '46 × 37 = 46 × 7 + 46 × 30.' },
      '$46 \\times 7 = 322$ y $46 \\times 30 = 1\\,380$. Sumados dan $1\\,702$.',
      'El 37 es 30 y 7. Multiplica 46 por cada uno por separado: el segundo renglón es de decenas, termina en cero.'),
    x('op-pareja-facil', 'Calcula **25 × 17 × 4** sin sufrir: elige la pareja que conviene juntar primero.', { nums: [25, 17, 4], et: ['pareja', 'vale', 'total'], metas: ['25 × 4', '100', '1 700'], fichas: ['25 × 4', '25 × 17', '100', '1 700', '425', '29', '117'],
      mira: ['Busca dos números que juntos den un número redondo.', 'Calcula la pareja que elegiste.', 'Falta multiplicar por el número que quedó solo.'], ok: 'Se puede cambiar el orden de los factores: 100 × 17 = 1 700.' },
      'En una multiplicación el orden no cambia el resultado: $25 \\times 4 = 100$ y $100 \\times 17 = 1\\,700$.',
      'Antes de multiplicar en orden, mira si dos de los tres números forman un redondo cómodo, como 10 o 100.'),
    x('op-tiro-total', 'Estira hasta el total de sillas. Puedes fallar **una** vez.', { tiros: [
      { q: '**6** filas de **40** sillas', f: 6, c: 40, e: { 200: 'Esas son 5 filas: falta una.' } },
      { q: '**7** filas de **30** sillas', f: 7, c: 30, e: { 140: 'Con 140 solo cabrían filas de 20: cada una tiene 30.' } },
      { q: '**4** filas de **90** sillas', f: 4, c: 90 }] },
      '$6 \\times 40 = 240$, $7 \\times 30 = 210$ y $4 \\times 90 = 360$: se multiplican las cifras y se agrega el cero.',
      'Cuarenta son cuatro decenas. Calcula cuántas decenas hay en todas las filas y después pásalas a unidades.'),
  ]);

  const l4 = leccion('ari-operar-4', 'Dividir: cociente y residuo', guion(
    ['Repartir y agrupar', 'Dividir es repartir en partes iguales, o averiguar cuántos grupos del mismo tamaño se arman.'],
    ['Cociente y residuo', 'El cociente dice cuántos tocan; el residuo, lo que sobra. El residuo siempre es menor que el divisor.'],
    ['La comprobación', 'Dividendo igual a divisor por cociente más residuo: $38 = 5 \\times 7 + 3$.'],
    ['Qué hacer con lo que sobra', 'Según la pregunta se ignora, se pide un grupo más o es justo la respuesta.']), [
    x('op-reparte-platos', 'Reparte **29** mandarinas entre **4** platos: la misma cantidad en cada uno y **la mayor posible**.', { total: 29, n: 4, cosa: 'mandarinas' },
      'Con 7 en cada plato se usan $4 \\times 7 = 28$ y sobra 1. Con 8 se necesitarían 32, más de las que hay.',
      'Cada vez que subes uno, gastas una vuelta completa: tantas frutas como platos. Para cuando ya no alcance otra vuelta.'),
    x('op-llena-cajas', 'Se empacan **47** huevos en cajas de **6**. ¿Cuántas cajas quedan **llenas**?', { total: 47, caja: 6, cosa: 'huevos' },
      '7 cajas usan $7 \\times 6 = 42$ huevos y sobran 5, que no alcanzan para otra. $47 = 6 \\times 7 + 5$.',
      'Cuenta de seis en seis hasta acercarte a la cantidad sin pasarte. Cada vez que sumas seis llenas una caja.'),
    x('op-arma-igualdad', 'Al dividir **53** entre **8** da 6 y sobra 5. Arma la cuenta que lo **comprueba**.', { total: 53, d: 8, metas: ['53', '8', '6', '5'], fichas: ['53', '8', '6', '5', '13', '48', '4'],
      mira: ['Primero va todo lo que se repartió.', 'Aquí va el tamaño de cada grupo.', 'Aquí, cuántos grupos salieron.', 'Al final, lo que no alcanzó para otro grupo.'], ok: '8 × 6 + 5 = 53: no se perdió nada en el reparto.' },
      'Lo repartido es 53. Salieron 6 grupos de 8, que son 48, y sobran 5: $53 = 8 \\times 6 + 5$.',
      'La cuenta junta otra vez todo: los grupos que se armaron más lo que quedó por fuera deben devolver la cantidad del principio.'),
    x('op-residuos-valen', 'Se reparten canicas en bolsas de **7**. Toca **todas** las cantidades que **pueden sobrar**.', { d: 7, nums: [0, 4, 7, 6, 9, 12] },
      'Lo que sobra es menor que 7: puede ser 0, 4 o 6. Si sobraran 7, 9 o 12, todavía se llenaría otra bolsa.',
      'Piensa qué harías si después de repartir te sobraran muchas canicas: ¿cuándo todavía puedes armar otra bolsa?'),
    x('op-numero-escondido', 'Un número dividido entre **6** da **8** y sobra **4**. Mueve el punto hasta ese número.', { d: 6, c: 8, r: 4, max: 60 },
      'Se deshace el reparto: 8 grupos de 6 son 48, más los 4 que sobraron, $6 \\times 8 + 4 = 52$.',
      'Arma de nuevo la cantidad: junta los grupos completos y no olvides lo que quedó suelto.'),
    x('op-division-larga', 'Divide **936 ÷ 4** puesto por puesto: lo que se reparte, lo que toca a cada uno y lo que sobra.', { D: 936, d: 4, metas: ['2', '1', '13', '3', '1', '16', '4', '0'], fichas: ['2', '1', '13', '3', '1', '16', '4', '0', '31', '3', '6'],
      mira: ['De 9 centenas, ¿cuántas tocan a cada uno de los 4?', '¿Cuántas centenas sobran después de repartir?', 'La centena que sobra vale 10 decenas: júntalas con las 3 que había.', '¿Cuántas decenas tocan a cada uno?', '¿Cuántas decenas sobran?', 'La decena que sobra vale 10 unidades: júntalas con las 6.', '¿Cuántas unidades tocan a cada uno?', '¿Queda algo sin repartir?'], ok: '936 ÷ 4 = 234 y no sobra nada.' },
      'Centenas: $9 = 4 \\times 2 + 1$. Decenas: $13 = 4 \\times 3 + 1$. Unidades: $16 = 4 \\times 4 + 0$. El cociente es $234$.',
      'Reparte primero las centenas. Lo que sobre se cambia por diez piezas del puesto siguiente y se junta con las que ya estaban.'),
    x('op-que-sobra', 'La misma división contesta preguntas distintas. Pon la respuesta de cada situación.', { et: ['Buses: 47 viajeros, 15 por bus', 'Cajas llenas: 50 huevos, de 12', 'Sueltos: 50 huevos, de 12'], metas: ['4', '4', '2'], fichas: ['4', '4', '2', '3', '5', '12'],
      mira: ['Si se piden solo 3 buses, quedan personas sin subir.', 'Cuenta únicamente las cajas que se completan.', 'La pregunta es por los huevos que no completan una caja.'], trampas: { '0:3': 'Con 3 buses viajan 45: faltan 2 personas, que necesitan otro bus.', '1:5': 'La quinta caja no se llena: solo tendría 2 huevos.' }, ok: 'Según la pregunta, lo que sobra pide un bus más, se ignora o es la respuesta.' },
      '$47 = 15 \\times 3 + 2$: hacen falta 4 buses. $50 = 12 \\times 4 + 2$: se llenan 4 cajas y quedan 2 huevos sueltos.',
      'Haz la división y antes de contestar vuelve a leer: ¿te piden grupos completos, grupos para que nadie quede fuera, o lo que sobra?'),
    x('op-saltos-resto', 'Estira **cuántos saltos** caben sin pasarte de la bandera. Puedes fallar **una** vez.', { tiros: [
      { q: 'Saltos de **8** hasta **59**', D: 59, d: 8 }, { q: 'Saltos de **4** hasta **38**', D: 38, d: 4 }, { q: 'Saltos de **11** hasta **66**', D: 66, d: 11 }] },
      '$59 = 8 \\times 7 + 3$, $38 = 4 \\times 9 + 2$ y $66 = 11 \\times 6 + 0$: los saltos son el cociente y lo que falta, el residuo.',
      'Recuerda la tabla del tamaño del salto y busca el resultado más grande que no pase de la bandera.'),
  ]);

  const l5 = leccion('ari-operar-5', 'El orden de las operaciones', guion(
    ['Un solo resultado', 'Para que todos obtengan lo mismo de una cuenta hay un orden acordado.'],
    ['Paréntesis y potencias', 'Primero lo que está entre paréntesis; después las potencias, como $3^2 = 3 \\times 3$.'],
    ['Por y entre', 'Luego multiplicaciones y divisiones, de izquierda a derecha.'],
    ['Más y menos', 'Al final sumas y restas, también de izquierda a derecha.']), [
    x('op-primero-toca', 'En esta cuenta, toca el **signo** de la operación que se hace **primero**.', { expr: '30 − 8 ÷ 4 × 3 + 5', va: [1], mira: ['La resta espera: antes van las multiplicaciones y divisiones.', '', 'La división y la multiplicación valen igual: gana la que está más a la izquierda.', 'La suma va al final, con la resta.'], ok: 'Entre ÷ y ×, la que aparece primero leyendo de izquierda a derecha.' },
      'No hay paréntesis ni potencias. Van primero ÷ y ×, de izquierda a derecha: $8 \\div 4$ es lo primero. La cuenta termina en $30 - 6 + 5 = 29$.',
      'Recorre la lista: paréntesis, potencias, por y entre, más y menos. Si hay dos del mismo nivel, lee de izquierda a derecha.'),
    x('op-por-capas', 'Resuelve la cuenta **un paso por renglón**: cada renglón hace una sola operación.', { expr: '5 + 4 × (9 − 6) ÷ 2', et: ['paso 1', 'paso 2', 'paso 3', 'paso 4'],
      metas: ['5 + 4 × 3 ÷ 2', '5 + 12 ÷ 2', '5 + 6', '11'], fichas: ['5 + 4 × 3 ÷ 2', '5 + 12 ÷ 2', '5 + 6', '11', '9 × 3 ÷ 2', '17 ÷ 2'],
      mira: ['Lo primero es lo que está dentro del paréntesis.', 'Sigue la multiplicación, que está antes que la división.', 'Ahora la división.', 'Solo queda sumar.'], trampas: { '1:9 × 3 ÷ 2': 'La suma 5 + 4 no se hace primero: el 4 está multiplicando.' }, ok: 'Paréntesis, por, entre y al final la suma.' },
      '$(9 - 6) = 3$; luego $4 \\times 3 = 12$; después $12 \\div 2 = 6$ y por último $5 + 6 = 11$.',
      'En cada renglón cambia una sola operación por su resultado y copia lo demás igual. Empieza por el paréntesis.'),
    x('parentesis-justo', 'A esta cuenta se le borró el paréntesis. Vuelve a ponerlo para que dé **12**.', { expr: '30 - 4 + 2 * 3', meta: 12 },
      '$30 - (4 + 2) \\times 3 = 30 - 6 \\times 3 = 30 - 18 = 12$. Sin paréntesis daría $30 - 4 + 6 = 32$.',
      'El paréntesis obliga a hacer algo antes de tiempo. Prueba cuál suma o resta, hecha primero, cambia lo que se multiplica por 3.'),
    x('op-signos-recibo', 'Marta compra **3** empanadas de **2 000** pesos y un jugo de **3 000**. Paga con **20 000**. Pon los signos de la cuenta de la devuelta.', { paga: 20000, n: 3, precio: 2000, extra: 3000, metas: ['−', '×', '+'], fichas: ['−', '×', '+', '+', '÷'],
      mira: ['La devuelta es lo que queda de lo que pagó al quitar lo que compró.', 'Son 3 empanadas del mismo precio: grupos iguales.', 'El jugo se junta con lo que valen las empanadas.'], ok: '20 000 − (6 000 + 3 000) = 11 000.' },
      'Las empanadas valen $3 \\times 2\\,000 = 6\\,000$; con el jugo son 9 000. La devuelta: $20\\,000 - 9\\,000 = 11\\,000$.',
      'Dentro del paréntesis arma lo que costó toda la compra. Afuera decide qué se hace con la plata que entregó.'),
    x('op-baldosas-potencia', 'Un patio **cuadrado** debe usar justo las baldosas que dice la cuenta **4 + 5 × 3²**. Elige el lado.', { cuenta: '4 + 5 × 3²', tex: '4 + 5 \\times 3^2', n: 49,
      trampas: { 9: 'Con lado 9 van 81 baldosas: eso sale al sumar 4 + 5 primero. La potencia y la multiplicación van antes.' } },
      'Primero la potencia: $3^2 = 9$. Luego $5 \\times 9 = 45$ y $4 + 45 = 49$. Un cuadrado de 49 baldosas tiene lado 7, porque $7 \\times 7 = 49$.',
      'La potencia va antes que la multiplicación y solo acompaña al número que la lleva. Cuando tengas el total, busca qué número por sí mismo lo da.'),
    x('op-pon-signos', 'Completa con signos para que la cuenta dé **22**.', { nums: [6, 3, 8, 2], meta: 22, metas: ['×', '+', '÷'], fichas: ['×', '+', '÷', '−', '+'] },
      '$6 \\times 3 + 8 \\div 2 = 18 + 4 = 22$: la multiplicación y la división se hacen antes de sumar.',
      'Prueba formar dos pedazos, uno con por o entre a cada lado, y júntalos al final. Recuerda no calcular de corrido.'),
    x('op-mismo-valor', 'Toca **todas** las cuentas que valen **14**.', { da: ['¿Cuáles valen 14?'], casos: [
      { t: '2 + 3 × 4', si: true }, { t: '(2 + 3) × 4', no: 'Con el paréntesis se suma primero: 5 × 4 es 20.' }, { t: '20 − 12 ÷ 2', si: true },
      { t: '2 × 3² − 4', si: true }, { t: '(20 − 12) ÷ 2', no: 'Primero 20 − 12 es 8, y 8 entre 2 es 4.' }], falta: 'Falta otra: resuelve cada una respetando el orden.', ok: 'Mismos números, distinto orden, distinto resultado.' },
      '$2 + 3 \\times 4 = 2 + 12$, $20 - 12 \\div 2 = 20 - 6$ y $2 \\times 3^2 - 4 = 18 - 4$: las tres dan 14.',
      'Resuelve una por una. Antes de cada cuenta mira si tiene paréntesis, potencia o alguna multiplicación o división.'),
    x('op-tiro-orden', 'Calcula en orden y lanza la bola al resultado. Puedes fallar **una** vez.', { tiros: [
      { q: 'Primero piensa: ¿qué va antes?', e: '4 + 3 × 5', tex: '4 + 3 \\times 5', r: 19, err: { 35: 'Sumaste primero: la multiplicación va antes.' } },
      { q: 'Ojo con el paréntesis', e: '(8 + 6) ÷ 2', tex: '(8 + 6) \\div 2', r: 7, err: { 11: 'Dividiste solo el 6: el paréntesis se resuelve completo primero.' } },
      { q: 'Hay una potencia', e: '40 − 2³ × 4', tex: '40 - 2^3 \\times 4', r: 8, err: { 32: 'Esa es 40 − 8: antes falta multiplicar el 8 por 4.', 16: 'Potencia no es multiplicar la base por el exponente: 2³ son tres doses.' } }] },
      '$4 + 3 \\times 5 = 19$; $(8 + 6) \\div 2 = 7$; $40 - 2^3 \\times 4 = 40 - 32 = 8$.',
      'En cada cuenta busca en orden: paréntesis, potencias, por y entre, y de último más y menos.'),
  ]);

  return mundo('ari-operar', [l1, l2, l3, l4, l5], [
    ['ari-operar-1', 'Diez piezas de un puesto se cambian por una del puesto de la izquierda.', x('op-bloques-arma', 'En una bodega hay **4** cajas de 100 tornillos, **12** bolsas de 10 y **4** sueltos. Arma la cantidad con **máximo 9** piezas de cada clase.',
      { n: 524 }, '$400 + 120 + 4 = 524$: 5 centenas, 2 decenas y 4 unidades.', 'Diez bolsas de diez forman otra caja de cien.')],
    ['ari-operar-1', 'Para redondear a los miles se mira cuál marca de mil queda más cerca.', x('op-estima-compra', 'Redondea cada precio a los **miles** y calcula cuánto cuesta aproximadamente el mercado.', { precios: [['arroz', '4 850'], ['aceite', '7 920'], ['jabón', '2 180']], et: ['arroz', 'aceite', 'jabón', 'total'], ops: ['+', '+', '='],
      metas: ['5 000', '8 000', '2 000', '15 000'], fichas: ['5 000', '8 000', '2 000', '15 000', '4 000', '7 000', '3 000', '14 000'],
      mira: ['4 850 está más cerca de 5 000.', '7 920 está más cerca de 8 000.', '2 180 está más cerca de 2 000.', 'Suma los tres precios redondeados.'], ok: 'Cerca de 15 000 pesos: una cuenta rápida para saber si alcanza.' },
      '$4\\,850 \\approx 5\\,000$, $7\\,920 \\approx 8\\,000$ y $2\\,180 \\approx 2\\,000$. Suman $15\\,000$.', 'Mira las centenas de cada precio para decidir si sube o baja.')],
    ['ari-operar-2', 'Antes de restar, prepara el número de arriba pidiendo prestado al puesto de la izquierda.', x('op-columna-resta', 'Completa la resta **842 − 365**: cómo **queda arriba** después de prestar y cuál es el resultado.', { a: 842, b: 365, metas: ['7', '13', '12', '4', '7', '7'], fichas: ['7', '13', '12', '4', '7', '7', '3', '2'],
      mira: ['Las centenas prestaron una.', 'Las decenas prestaron una y recibieron diez.', 'Las unidades recibieron diez.', 'Resta las centenas.', 'Resta las decenas.', 'Resta las unidades.'], ok: '842 es 7 centenas, 13 decenas y 12 unidades.' },
      '$7 - 3 = 4$, $13 - 6 = 7$ y $12 - 5 = 7$: da $477$.', 'Si arriba no alcanza, pide una pieza al puesto de la izquierda.')],
    ['ari-operar-2', 'Se suma el número redondo y después se corrige lo que sobró o faltó.', x('op-ajusta-salto', 'Calcula **527 + 403** con un atajo: ya saltaste **400**. Mueve el punto hasta donde cae la suma.', { a: 527, b: 403, r: 400 },
      '403 es 3 más que 400: $527 + 400 + 3 = 930$.', 'Compara lo que querías sumar con lo que ya sumaste.')],
    ['ari-operar-3', 'Cada número se parte en decenas y unidades y se multiplican todos los cruces.', x('op-cuadros-cuatro', 'Para calcular **32 × 15**, llena los cuatro pedazos del rectángulo y súmalos.', { a: [30, 2], b: [10, 5], metas: ['300', '20', '150', '10', '480'], fichas: ['300', '20', '150', '10', '480', '7', '320', '32'],
      mira: ['Es 30 por 10.', 'Es 2 por 10.', 'Es 30 por 5.', 'Es 2 por 5.', 'Suma los cuatro.'], ok: '32 × 15 = 480.' },
      '$300 + 20 + 150 + 10 = 480$.', 'Multiplica el de encima por el de la izquierda en cada pedazo.')],
    ['ari-operar-3', 'Filas por la cantidad de cada fila da el total del rectángulo.', x('op-rectangulo', 'Se acomodan **56** sillas en un rectángulo con **más sillas en cada fila que filas**, máximo 10 por fila. Ármalo.', { n: 56 },
      '$7 \\times 8 = 56$: 7 filas de 8 sillas.', 'Busca en las tablas dos números que den la cantidad.')],
    ['ari-operar-4', 'Lee la pregunta: a veces el residuo pide un grupo más y a veces es la respuesta.', x('op-que-sobra', 'Pon la respuesta de cada situación.', { et: ['Carros: 22 niños, 5 por carro', 'Bolsas llenas: 65 panes, de 8', 'Sueltos: 65 panes, de 8'], metas: ['5', '8', '1'], fichas: ['5', '8', '1', '4', '9', '7'],
      mira: ['Nadie puede quedarse sin carro.', 'Cuenta solo las bolsas completas.', 'Es lo que no completa una bolsa.'], ok: 'La pregunta decide qué se hace con lo que sobra.' },
      '$22 = 5 \\times 4 + 2$: hacen falta 5 carros. $65 = 8 \\times 8 + 1$: 8 bolsas y 1 pan suelto.', 'Divide y vuelve a leer qué se pregunta.')],
    ['ari-operar-4', 'La cantidad repartida es divisor por cociente más residuo.', x('op-numero-escondido', 'Un número dividido entre **7** da **6** y sobra **5**. Mueve el punto hasta ese número.', { d: 7, c: 6, r: 5, max: 60 },
      '$7 \\times 6 + 5 = 47$.', 'Junta los grupos completos y lo que sobró.')],
    ['ari-operar-5', 'El paréntesis se resuelve antes que todo lo demás.', x('parentesis-justo', 'Pon el paréntesis para que la cuenta dé **12**.', { expr: '5 * 8 - 6 + 2', meta: 12 },
      '$5 \\times (8 - 6) + 2 = 5 \\times 2 + 2 = 12$.', 'Busca qué resta o suma, hecha primero, achica lo que se multiplica.')],
    ['ari-operar-5', 'Primero la potencia, luego la multiplicación y al final la suma.', x('op-baldosas-potencia', 'Un piso **cuadrado** usa justo las baldosas de la cuenta **4² + 4 × 5**. Elige el lado.', { cuenta: '4² + 4 × 5', tex: '4^2 + 4 \\times 5', n: 36, trampas: { 10: 'Con lado 10 van 100 baldosas: eso sale al sumar 16 + 4 antes de multiplicar por 5.' } },
      '$4^2 = 16$ y $4 \\times 5 = 20$: son 36 baldosas, un cuadrado de lado 6.', 'Calcula primero la potencia y la multiplicación, cada una por su lado.')],
  ]);
})());
;
//#archivo js/courses/aritmetica-divisibilidad.js
// Lecciones y evaluación del mundo ari-divisibilidad de Aritmética (spec 2026-12-01-aritmetica-mundos): «Divisibilidad y
// Primos». Juegos propios en js/games/ari-escena-divisibilidad.js (prefijo dv-) y algunos de numeros-escena.js con datos nuevos.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  const l1 = leccion('ari-divisibilidad-1', 'Múltiplos y divisores', guion(
    ['Repartir exacto', 'Repartir en filas iguales sin que sobre nada es una **división exacta**: $12 = 3 \\cdot 4$. Lo que sobra cuando no alcanza para otra fila es el **residuo**.'],
    ['Divisor', 'Un **divisor** de un número es otro que cabe justo en él. Los divisores de 18 son 1, 2, 3, 6, 9 y 18, y salen en parejas que multiplican 18.'],
    ['Múltiplo', 'Un **múltiplo** de 5 es lo que se obtiene al multiplicar 5 por 0, 1, 2, 3…: son los lugares donde cae una rana que salta de 5 en 5.'],
    ['La misma relación', 'Como $24 = 3 \\cdot 8$, el 8 es divisor de 24 y el 24 es múltiplo de 8. El que reparte es el pequeño; el repartido, su múltiplo.']), [
    x('dv-sobrantes', 'En una finca hay **47 mangos** y cada caja lleva **6**. Quita **lo menos posible** para que los demás queden en cajas completas, sin que sobre ninguno.', { n: 47, k: 6, max: 11, obj: 'mangos' },
      'En 47 caben 7 cajas de 6, que son 42 mangos: sobran $47 - 42 = 5$. Hay que quitar esos 5.',
      'Piensa en cuántas cajas completas se pueden llenar y qué queda por fuera. Quitar de más no sirve.'),
    x('dv-rectangulos', 'Con **28 baldosas** se arma un rectángulo. Mueve cuántas van en cada fila para que **no sobre ninguna** y cada fila tenga **entre 5 y 10**.', { n: 28, lo: 5, hi: 10, max: 14 },
      'Los divisores de 28 son 1, 2, 4, 7, 14 y 28. El único entre 5 y 10 es el 7: 4 filas de 7.',
      'Busca números que caben justo en 28 y después revisa cuál queda dentro de los límites de la fila.'),
    x('dv-parejas', 'Los divisores van en **parejas** que multiplican **42**. Lleva a cada número su compañero.', { n: 42, chicos: [1, 2, 3, 6], metas: ['42', '21', '14', '7'], fichas: ['42', '21', '14', '7', '12', '40', '8'],
      mira: ['El 1 se empareja con el número completo.', 'Busca el número que multiplicado por 2 da 42.', 'Busca el número que multiplicado por 3 da 42.', 'Busca el número que multiplicado por 6 da 42.'], ok: 'Cada arco une dos divisores que multiplican 42.' },
      '$1 \\cdot 42$, $2 \\cdot 21$, $3 \\cdot 14$ y $6 \\cdot 7$: los ocho divisores de 42 salen en cuatro parejas.',
      'Para hallar el compañero de un divisor, divide 42 entre ese divisor.'),
    x('dv-primer-multiplo', 'Una rana salta de **8 en 8** desde el 0. Mueve cuántos saltos da para caer en el **primer** múltiplo de 8 que está **después del muro del 45**.', { a: 8, muro: 45, max: 9 },
      'Con 5 saltos llega a 40, que no pasa el 45. Con 6 saltos cae en $6 \\cdot 8 = 48$.',
      'Multiplica 8 por distintos números de saltos y mira cuál es el primero que supera al muro.'),
    x('dv-toca-multiplos', 'En esta fila de casas, del **30** al **49**, toca todos los números que son **múltiplos de 7**.', { desde: 30, k: 7, ok: 'De 7 en 7: 35, 42 y 49.' },
      'Los múltiplos de 7 van de 7 en 7: $7 \\cdot 5 = 35$, $7 \\cdot 6 = 42$ y $7 \\cdot 7 = 49$.',
      'Encuentra un primer múltiplo dentro de la fila usando la tabla del 7 y avanza desde ahí.'),
    x('dv-palabras-division', 'El rectángulo muestra $4 \\cdot 9 = 36$. Completa cada frase con **divisor** o **múltiplo**.', { a: 4, b: 9, lineas: [['4 es', 'de 36'], ['36 es', 'de 4'], ['9 es', 'de 36'], ['36 es', 'de 9']],
      metas: ['divisor', 'múltiplo', 'divisor', 'múltiplo'], fichas: ['divisor', 'divisor', 'múltiplo', 'múltiplo', 'residuo'],
      mira: ['El 4 cabe justo dentro del 36: ¿cómo se le llama?', 'El 36 sale de repetir el 4: ¿cómo se le llama?', 'El 9 cabe justo dentro del 36: ¿cómo se le llama?', 'El 36 sale de repetir el 9: ¿cómo se le llama?'], ok: 'El pequeño es divisor; el grande, múltiplo.' },
      'Como $36 = 4 \\cdot 9$, el 4 y el 9 son divisores de 36, y 36 es múltiplo de 4 y de 9.',
      'Pregúntate en cada frase cuál número cabe dentro del otro y cuál se arma repitiendo.'),
    x('dv-numero-secreto', 'En la caja hay un número **entre 25 y 40** que es **múltiplo de 6** y a la vez **divisor de 90**. ¿Cuál es?', { min: 25, max: 40, conds: [['multiplo', 6], ['divide', 90]] },
      'Entre 25 y 40 los múltiplos de 6 son 30 y 36. De ellos solo el 30 divide a 90: $90 = 30 \\cdot 3$.',
      'Haz primero la lista corta con una pista y después prueba cada candidato con la otra.'),
    x('dv-rana-salta', 'Lanza la rana al número que pide cada pregunta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Salta de **6 en 6**. ¿Cuál es el **último** número en que cae **antes del 50**?', k: 6, muro: 50, r: 48, c: '48 = 6 \\cdot 8' },
      { q: 'Salta de **9 en 9**. ¿Cuál es el **primer** número en que cae **después del 30**?', k: 9, muro: 30, r: 36, c: '36 = 9 \\cdot 4' },
      { q: 'Salta de **8 en 8**. ¿En qué número cae al dar **7 saltos**?', k: 8, r: 56, c: '56 = 8 \\cdot 7' }] },
      '$6 \\cdot 8 = 48$ es el último antes de 50; $9 \\cdot 4 = 36$ es el primero después de 30; $8 \\cdot 7 = 56$.',
      'Cada lugar donde cae la rana es un múltiplo del largo del salto: usa la tabla de multiplicar.'),
  ]);

  const l2 = leccion('ari-divisibilidad-2', 'Criterios de divisibilidad', guion(
    ['Atajos', 'Un número es **divisible** entre otro si la división es exacta. Los **criterios** lo dicen mirando sus cifras, sin hacer la división.'],
    ['La última cifra', 'Las decenas y las centenas se reparten solas entre 2, 5 y 10: basta la última cifra. Entre 4 se miran las dos últimas, porque $100 = 4 \\cdot 25$.'],
    ['Sumar las cifras', 'Cada decena y cada centena dejan 1 al armar grupos de 9. Por eso para 3 y para 9 se suman las cifras: en 351 suman 9.'],
    ['Dos puertas', 'Para ser divisible entre 6 hay que serlo entre 2 y entre 3. Para 11 se suman las cifras en lugares alternos y se restan las dos sumas.']), [
    x('tabla-criterios', 'Sin dividir: toca las casillas en las que la división es **exacta**.', { f: [370, 485, 912], c: [2, 5, 10], ok: 'La última cifra decide para el 2, el 5 y el 10.' },
      '370 termina en 0: sirve entre 2, 5 y 10. 485 termina en 5: solo entre 5. 912 termina en 2: solo entre 2.',
      'Mira solo la última cifra de cada número y recuerda qué finales acepta cada divisor.'),
    x('dv-sobras-nueve', 'Parte **472** en centenas, decenas y sueltas. Al armar grupos de **9**, ¿cuántos puntos **sobran** de cada parte y cuántos en total?', { n: '472', metas: ['4', '7', '2', '13'], fichas: ['4', '7', '2', '13', '400', '70', '9'],
      mira: ['De cada centena, al armar grupos de 9, sobra un punto.', 'De cada decena, al armar grupos de 9, sobra un punto.', 'Las sueltas no alcanzan para armar un grupo.', 'Junta lo que sobra de las tres partes.'], trampas: { '0:400': 'Casi todo cada cien se reparte en grupos de 9: sobra muy poco.', '1:70': 'Casi todo cada diez se reparte en grupos de 9: sobra muy poco.', '3:9': 'Suma lo que sobró en las tres columnas.' }, ok: '4 + 7 + 2 = 13: la suma de las cifras.' },
      'De cada centena y de cada decena sobra 1: en total sobran $4 + 7 + 2 = 13$, que es la suma de las cifras. Como 13 deja residuo 4, 472 no es divisible entre 9.',
      '100 es 99 y uno más; 10 es 9 y uno más. ¿Cuántos «uno más» hay en total?'),
    x('dv-cifra-hueco', 'A este número le falta una cifra. Muévela para que sea **divisible entre 9**.', { a: '58', b: '2', por: 9 },
      'Las cifras conocidas suman $5 + 8 + 2 = 15$. Falta 3 para llegar a 18, múltiplo de 9: el número es 5832.',
      'Suma las cifras que ya ves y piensa cuánto les falta para llegar a un múltiplo de 9.'),
    x('dv-parte-cien', 'Para saber si **1 728** es divisible entre **4**, mira cómo se parte en cientos. Completa.', { n: '1 728', c: 17, r: 28, metas: ['0', '28', '7'], fichas: ['0', '28', '7', '17', '25', '8'],
      mira: ['Cien se reparte exacto entre 4: ¿cuánto sobra?', 'Quita los cientos y mira lo que queda.', 'Divide lo que queda entre 4.'], trampas: { '1:17': 'El 17 cuenta los cientos, y esos ya se reparten solos.', '2:25': 'El 25 es cuántas veces cabe el 4 en cien.' }, ok: 'Las dos últimas cifras deciden: 28 es divisible entre 4.' },
      'Cada ciento es $4 \\cdot 25$, así que no deja sobrante. Solo queda 28, que es $4 \\cdot 7$: 1 728 es divisible entre 4.',
      'Como cien se reparte entre 4 sin sobrar, concéntrate en lo que queda al quitar los cientos.'),
    x('dv-dos-puertas', 'Un número es divisible entre **6** si pasa las dos puertas: la del **2** y la del **3**. Toca todos los que pasan.', { nums: [132, 154, 210, 243, 308, 414], ok: 'Pares y con suma de cifras múltiplo de 3.' },
      '132 (suma 6), 210 (suma 3) y 414 (suma 9) son pares. 154 y 308 suman 10 y 11; 243 es impar.',
      'Revisa dos cosas en cada uno: cómo termina y cuánto suman sus cifras.'),
    x('dv-odometro', 'El contador marca **232 km**. Avanza hasta el **primer** número que sea divisible entre **5** y entre **3** a la vez.', { n: 232, por: [5, 3], max: 20 },
      'Debe terminar en 0 o 5 y sus cifras sumar un múltiplo de 3. El primero es $232 + 8 = 240$: termina en 0 y suma 6.',
      'Busca primero los números que cumplen con el 5 y, entre ellos, el que también pasa la prueba del 3.'),
    x('dv-once-zigzag', 'Prueba del **11** con **2728**: suma las cifras en lugares alternos (contados desde la derecha) y resta.', { n: '2728', metas: ['15', '4', '11'], fichas: ['15', '4', '11', '19', '9', '0'],
      mira: ['Suma las cifras que están en los lugares 1º y 3º.', 'Suma las cifras que están en los lugares 2º y 4º.', 'Resta la suma menor de la suma mayor.'], trampas: { '0:19': 'Ese es el total de las cuatro cifras: aquí van de dos en dos.', '2:19': 'Las dos sumas se restan, no se suman.' }, ok: 'La diferencia es 11: 2728 es divisible entre 11.' },
      'Lugares 1º y 3º: $8 + 7 = 15$. Lugares 2º y 4º: $2 + 2 = 4$. La diferencia $15 - 4 = 11$ dice que 2728 es divisible entre 11.',
      'Las casillas del mismo color van juntas. Primero haz las dos sumas y al final compáralas.'),
    x('dv-falta-sumar', 'Lanza **lo menos** que hay que sumar para que la división sea exacta. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuánto sumar a **1 237** para que sea divisible entre **5**?', n: 1237, d: 5, r: 3, c: '1237 + 3 = 1240' },
      { q: '¿Cuánto sumar a **2 605** para que sea divisible entre **9**?', n: 2605, d: 9, r: 5, c: '2605 + 5 = 2610' },
      { q: '¿Cuánto sumar a **7 314** para que sea divisible entre **4**?', n: 7314, d: 4, r: 2, c: '7314 + 2 = 7316' }] },
      '1240 termina en 0; las cifras de 2610 suman 9; las dos últimas de 7316 forman 16, que es $4 \\cdot 4$.',
      'Usa el criterio de cada divisor: mira qué parte del número hay que cambiar y avanza de a uno.'),
  ]);

  const l3 = leccion('ari-divisibilidad-3', 'Números primos y factorización', guion(
    ['Primos y compuestos', 'Un número **primo** tiene solo dos divisores: 1 y él mismo, como 7. Un **compuesto** tiene más y forma un rectángulo, como $8 = 2 \\cdot 4$. El 1 no es ninguno de los dos.'],
    ['La criba', 'Para hallar primos se tachan los múltiplos de 2, 3, 5, 7…: lo que sobrevive es primo. Para probar un número basta llegar hasta que $p \\cdot p$ lo pase.'],
    ['El árbol de factores', 'Se abre el número en dos factores hasta que solo queden primos: $48 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 3$.'],
    ['Siempre los mismos', 'Por cualquier camino salen los mismos primos. Sirven como ladrillos: un número divide a otro si se arma con los ladrillos de ese otro.']), [
    x('toca-primos', '¿Cuáles de estos números son **primos**? Tócalos todos.', { nums: [1, 2, 15, 23, 39, 47], ok: 'Cada uno tiene exactamente dos divisores: 1 y él.' },
      'El 2, el 23 y el 47 solo se acomodan en una fila. $15 = 3 \\cdot 5$, $39 = 3 \\cdot 13$ y el 1 tiene un solo divisor.',
      'Prueba si cada número se deja repartir entre 2, 3, 5 o 7 sin que sobre. Cuidado con el 1.'),
    x('dv-criba', 'En esta criba quedan los impares del **3** al **37**. Es el turno del **3**: toca los números que él **tacha**.', { desde: 3, hasta: 37, k: 3, ok: 'El 3 tacha 9, 15, 21, 27 y 33, pero no se tacha él mismo.' },
      'El 3 tacha sus múltiplos mayores que él: 9, 15, 21, 27 y 33. El propio 3 se queda porque es primo.',
      'Avanza de tres en tres desde el 3 y marca los que caigan en la rejilla, sin incluir al que tacha.'),
    x('dv-hasta-raiz', '¿Es primo el **97**? Mueve hasta el **último primo** que hace falta probar como divisor.', { n: 97, primos: [2, 3, 5, 7, 11, 13] },
      '$7 \\cdot 7 = 49$ no pasa de 97, pero $11 \\cdot 11 = 121$ sí. Basta probar 2, 3, 5 y 7; como ninguno divide, 97 es primo.',
      'Multiplica cada primo por sí mismo y compara con 97: el momento en que se pasa marca el final.'),
    x('arbol-primos', 'Descompón el **140** dividiendo siempre entre el primo **más pequeño** que se pueda: a la izquierda el primo y a la derecha lo que queda.', { n: '140', metas: ['2', '70', '2', '35', '5', '7'], fichas: ['2', '70', '2', '35', '5', '7', '10', '14', '4'],
      mira: ['140 es par.', 'Divide 140 entre el primo que pusiste.', 'Lo que queda vuelve a ser par.', 'Divide otra vez.', 'Ya no es par: prueba con el 3 y luego con el 5.', 'Divide por última vez: debe quedar un primo.'], trampas: { '0:5': 'El 5 divide, pero hay un primo más pequeño.', '0:10': 'El 10 no es primo.', '0:4': 'El 4 no es primo.', '1:14': 'Eso es 140 entre 10.', '4:14': 'El 14 no es primo.' }, ok: '140 = 2 · 2 · 5 · 7.' },
      '$140 = 2 \\cdot 70$, $70 = 2 \\cdot 35$ y $35 = 5 \\cdot 7$. Entonces $140 = 2^2 \\cdot 5 \\cdot 7$.',
      'Empieza con el 2; cuando ya no se pueda, sigue con 3, 5 y 7 en ese orden.'),
    x('dv-dos-caminos', 'El árbol de la izquierda muestra los primos de **126**. Completa el otro camino, con el **menor primero** en cada rama.', { metas: ['2', '3', '3', '7'], fichas: ['2', '3', '3', '7', '6', '9', '5'],
      mira: ['Abre el 6 en dos primos: primero el menor.', 'Abre el 6 en dos primos: este es el mayor.', 'Abre el 21 en dos primos: primero el menor.', 'Abre el 21 en dos primos: este es el mayor.'], ok: 'Los dos caminos terminan en los mismos primos.' },
      '$6 = 2 \\cdot 3$ y $21 = 3 \\cdot 7$. Los dos caminos dan $126 = 2 \\cdot 3 \\cdot 3 \\cdot 7$.',
      'Cada rama es una multiplicación: busca dos primos que den el número de arriba.'),
    x('dv-ladrillos', 'Arma el **360** poniendo ladrillos de **2**, de **3** y de **5**: cuántas veces va cada primo.', { n: 360, primos: [2, 3, 5], max: 4 },
      '$360 = 2 \\cdot 180 = 2 \\cdot 2 \\cdot 90 = 2 \\cdot 2 \\cdot 2 \\cdot 45$ y $45 = 3 \\cdot 3 \\cdot 5$: tres doses, dos treses y un cinco.',
      'Divide 360 entre 2 mientras se pueda, luego entre 3 y por último entre 5, y cuenta cuántas veces.'),
    x('dv-quien-divide', 'Estos son los ladrillos primos del **84**. Toca **sin dividir** todos los números que lo **dividen**.', { bloques: [2, 2, 3, 7], nums: [4, 6, 8, 9, 14, 21], ok: '4, 6, 14 y 21 se arman con los ladrillos del 84.' },
      '$4 = 2 \\cdot 2$, $6 = 2 \\cdot 3$, $14 = 2 \\cdot 7$ y $21 = 3 \\cdot 7$ salen de los ladrillos. El 8 pide tres doses y el 9, dos treses: no alcanza.',
      'Abre cada número en primos y revisa si todos esos ladrillos, repetidos incluidos, están arriba.'),
    x('dv-torre-factores', 'Lanza cuántas veces está el primo dentro de cada número. Puedes fallar **una** vez.', { tiros: [
      { q: '¿Cuántas veces aparece el **2** al factorizar **80**?', n: 80, p: 2, r: 4, c: '80 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 5' },
      { q: '¿Cuántas veces aparece el **5** al factorizar **200**?', n: 200, p: 5, r: 2, c: '200 = 5 \\cdot 5 \\cdot 8' },
      { q: '¿Cuántas veces aparece el **3** al factorizar **54**?', n: 54, p: 3, r: 3, c: '54 = 3 \\cdot 3 \\cdot 3 \\cdot 2' }] },
      '80 se divide cuatro veces entre 2 y queda 5; 200 se divide dos veces entre 5 y queda 8; 54 se divide tres veces entre 3 y queda 2.',
      'Divide el número entre ese primo una y otra vez, y cuenta hasta que la división deje de ser exacta.'),
  ]);

  const l4 = leccion('ari-divisibilidad-4', 'Máximo común divisor', guion(
    ['Trozos iguales', 'Para cortar dos cintas en trozos del mismo largo sin sobrar, el largo debe ser **divisor** de las dos medidas.'],
    ['Divisores comunes', 'Los de 20 son 1, 2, 4, 5, 10 y 20; los de 32 son 1, 2, 4, 8, 16 y 32. Comunes: 1, 2 y 4. El mayor, 4, es el **máximo común divisor** (MCD).'],
    ['Con primos', 'Se multiplican los primos que se pueden emparejar entre los dos: $50 = 2 \\cdot 5 \\cdot 5$ y $70 = 2 \\cdot 5 \\cdot 7$ dan $2 \\cdot 5 = 10$.'],
    ['Primos entre sí', 'Si el MCD de dos números es 1, no comparten nada más: se llaman **primos entre sí**, como 9 y 10.']), [
    x('dv-comunes', 'Toca todos los **divisores comunes** de **24** y **30**: los que caben justo en los dos.', { a: 24, b: 30, nums: [1, 2, 3, 4, 5, 6, 8, 10], ok: 'Comunes: 1, 2, 3 y 6.' },
      '1, 2, 3 y 6 dividen a 24 y a 30. El 4 y el 8 solo dividen a 24; el 5 y el 10, solo a 30.',
      'Prueba cada tarjeta con los dos números: basta que falle con uno para descartarla.'),
    x('baldosa-mayor', 'Un piso de **18 × 30** se cubre con baldosas cuadradas iguales, sin cortar ninguna. Mueve el lado hasta la **más grande** posible.', { a: 18, b: 30, max: 12 },
      'El lado debe dividir a 18 y a 30: sirven 1, 2, 3 y 6. El mayor es 6, y se usan $5 \\cdot 3 = 15$ baldosas.',
      'Busca los divisores que 18 y 30 tienen en común y quédate con el más grande.'),
    x('dv-bolsas', 'Hay **24 lápices** y **40 borradores**. Arma la **mayor** cantidad de bolsas **iguales** sin que sobre nada.', { a: 24, b: 40, max: 12, na: 'lápices', nb: 'borradores' },
      'El MCD de 24 y 40 es 8: salen 8 bolsas con $24 \\div 8 = 3$ lápices y $40 \\div 8 = 5$ borradores cada una.',
      'El número de bolsas tiene que repartir exacto las dos cantidades. Busca el más grande que lo logre.'),
    x('dv-venn-primos', '$60 = 2 \\cdot 2 \\cdot 3 \\cdot 5$ y $42 = 2 \\cdot 3 \\cdot 7$. Pon en el centro los primos que **comparten**, a cada lado los que **sobran** y al final el MCD.', { na: 60, nb: 42, izq: ['2', '5'], med: ['2', '3'], der: ['7'], mcd: '6', fichas: ['2', '2', '3', '5', '7', '6', '12'] },
      'Se emparejan un 2 y un 3: quedan en el centro. A 60 le sobran un 2 y un 5; a 42, un 7. El MCD es $2 \\cdot 3 = 6$.',
      'Busca en las dos listas los primos que se pueden emparejar uno a uno; lo demás va a su lado.'),
    x('dv-cuadrados-euclides', 'En un rectángulo de **48 × 18** corta los **cuadrados más grandes** que quepan; en lo que sobre, haz lo mismo hasta llenarlo.', { A: 48, B: 18, metas: ['2', '12', '6'], fichas: ['2', '12', '6', '3', '30', '18'],
      mira: ['¿Cuántas veces cabe 18 dentro de 48?', 'A 48 quítale lo que ocupan esos cuadrados.', 'Llena la franja con cuadrados y mira el lado del más pequeño que cierra exacto.'], trampas: { '0:3': 'Tres cuadrados de 18 miden 54 y no caben en 48.', '1:30': 'Quita todos los cuadrados grandes que quepan, no solo uno.', '2:12': 'El cuadrado de 12 deja todavía un pedazo sin llenar.' }, ok: 'El último cuadrado mide 6: es el MCD de 48 y 18.' },
      'Caben 2 cuadrados de 18 y sobra una franja de $48 - 36 = 12$. Luego uno de 12 y dos de 6, sin sobrar nada: MCD $= 6$.',
      'Haz un paso cada vez: el cuadrado más grande posible tiene el lado igual al ancho menor.'),
    x('dv-primos-entre-si', 'Toca las parejas de números que son **primos entre sí**: su único divisor común es el 1.', { pares: [[8, 15], [9, 12], [14, 25], [21, 28], [10, 27], [16, 24]], ok: 'En esas parejas el MCD es 1.' },
      '8 y 15, 14 y 25, y 10 y 27 solo comparten el 1. 9 y 12 comparten el 3; 21 y 28, el 7; 16 y 24, el 8.',
      'Abre cada número en primos: si aparece un primo repetido en los dos, la pareja no sirve.'),
    x('dv-reparte-trozos', 'Dos varillas de **45** y **60 cm** se cortan en trozos iguales, **lo más largos** posible y sin sobrar. Completa.', { a: 45, b: 60, s: 15, et: ['cada trozo', 'de 45', 'de 60', 'en total'], ops: ['', '+', '='], metas: ['15', '3', '4', '7'], fichas: ['15', '3', '4', '7', '5', '9', '12'],
      mira: ['El largo debe dividir a 45 y a 60, y ser el mayor.', 'Divide 45 entre el largo del trozo.', 'Divide 60 entre el largo del trozo.', 'Junta los trozos de las dos varillas.'], trampas: { '0:5': 'Con 5 no sobra, pero hay un trozo más largo.', '0:3': 'Con 3 no sobra, pero hay un trozo más largo.' }, ok: '15 · 3 = 45 y 15 · 4 = 60.' },
      'El MCD de 45 y 60 es 15. Salen $45 \\div 15 = 3$ trozos y $60 \\div 15 = 4$: 7 en total.',
      'Primero encuentra el largo más grande que sirve para ambas; después cuenta cuántas veces cabe en cada una.'),
    x('dv-corta-cinta', 'Lanza el largo **más grande** que corta las dos cintas sin que sobre. Puedes fallar **una** vez.', { tiros: [
      { q: 'Cintas de **16** y **40 cm**.', a: 16, b: 40, r: 8, c: '16 = 8 \\cdot 2,\\quad 40 = 8 \\cdot 5' },
      { q: 'Cintas de **27** y **45 cm**.', a: 27, b: 45, r: 9, c: '27 = 9 \\cdot 3,\\quad 45 = 9 \\cdot 5' },
      { q: 'Cintas de **28** y **42 cm**.', a: 28, b: 42, r: 14, c: '28 = 14 \\cdot 2,\\quad 42 = 14 \\cdot 3' }] },
      'Son los máximos comunes divisores: 8 para 16 y 40, 9 para 27 y 45, y 14 para 28 y 42.',
      'Lista los divisores de la cinta corta, de mayor a menor, y quédate con el primero que corte la otra.'),
  ]);

  const l5 = leccion('ari-divisibilidad-5', 'Mínimo común múltiplo', guion(
    ['Ciclos', 'Algo que se repite cada 4 minutos ocurre en los **múltiplos** de 4: 4, 8, 12, 16, 20…'],
    ['Coincidir', 'Si otra cosa se repite cada 10, coinciden en los múltiplos de ambos: 20, 40, 60… El primero, 20, es el **mínimo común múltiplo** (MCM).'],
    ['Con primos', 'Se toman todos los primos de los dos, cada uno la mayor cantidad de veces que aparece: $18 = 2 \\cdot 3 \\cdot 3$ y $30 = 2 \\cdot 3 \\cdot 5$ dan 90.'],
    ['MCD y MCM', 'El producto de dos números es igual al MCD por el MCM. Partir o repartir pide MCD; volver a coincidir pide MCM.']), [
    x('saltos-cada-una', 'Dos ranas salen juntas: una avanza **6** por salto y la otra **8**. Mueve los saltos de cada una hasta el **primer** lugar en que las dos coinciden.', { a: 6, b: 8, max: 10 },
      'El primer múltiplo común de 6 y 8 es 24: 4 saltos de 6 y 3 saltos de 8.',
      'El lugar debe ser múltiplo de las dos medidas. Recorre los múltiplos de la mayor.'),
    x('dv-multiplos-comunes', 'Toca los números que son **múltiplos de 4** y **también de 6**.', { a: 4, b: 6, nums: [8, 12, 16, 18, 24, 30, 36, 40], ok: 'Comunes: 12, 24 y 36, de 12 en 12.' },
      '12, 24 y 36 están en la lista del 4 y en la del 6. El 8, el 16 y el 40 solo son del 4; el 18 y el 30, solo del 6.',
      'Revisa cada número con las dos tablas: tiene que estar en ambas para marcarlo.'),
    x('dv-engranajes', 'Una rueda de **8 dientes** mueve otra de **12**. Las marcas rojas empiezan arriba. ¿Cuántas vueltas de la pequeña hacen que vuelvan a estar arriba **por primera vez**?', { a: 8, b: 12, max: 8 },
      'Deben pasar dientes que sean múltiplo de 8 y de 12. El primero es 24: $24 \\div 8 = 3$ vueltas de la pequeña y 2 de la grande.',
      'Cuenta cuántos dientes pasan con cada vuelta y busca la primera cantidad que complete vueltas en ambas.'),
    x('exponentes-mcd', 'Con las factorizaciones, pon los exponentes del **MCD** y del **MCM**. El exponente dice cuántas veces va el primo.', { n: ['24 = 2³ · 3', '36 = 2² · 3²'], r: '', metas: ['2', '1', '3', '2'], fichas: ['2', '2', '1', '3', '5', '0'],
      mira: ['El MCD lleva solo los doses que se emparejan.', 'El MCD lleva solo los treses que se emparejan.', 'El MCM lleva los doses del que más tiene.', 'El MCM lleva los treses del que más tiene.'], trampas: { '0:3': 'El 36 no tiene tantos doses.', '1:2': 'El 24 tiene un solo 3.', '2:5': 'No se suman: basta con los del que más tiene.' }, ok: 'MCD con el menor exponente; MCM con el mayor.' },
      'MCD $= 2^2 \\cdot 3 = 12$ y MCM $= 2^3 \\cdot 3^2 = 72$.',
      'Para el MCD mira cuál de los dos tiene menos de cada primo; para el MCM, cuál tiene más.'),
    x('dv-balanza-mcm', 'El MCD de **12** y **20** es **4**. Usa que el producto de los números es igual al MCD por el MCM y mueve el MCM hasta **equilibrar** la balanza.', { a: 12, b: 20, g: 4, paso: 4, max: 80 },
      '$12 \\cdot 20 = 240$ y $240 \\div 4 = 60$: el MCM de 12 y 20 es 60.',
      'Calcula cuánto pesa el plato de la izquierda y piensa qué número, multiplicado por el MCD, da eso.'),
    x('dv-calendario', 'En una huerta **riegan cada 3 días** y **abonan cada 5 días**. Hoy, día 0, hicieron las dos cosas. Marca el **próximo** día en que coinciden.', { a: 3, b: 5, max: 30, na: 'regar', nb: 'abonar' },
      'Regar toca en 3, 6, 9, 12, 15… y abonar en 5, 10, 15… El primer día común es el 15.',
      'Anota los días de cada tarea y busca el primer número que está en las dos listas.'),
    x('hora-del-cruce', 'Dos buses salen juntos a las **6:00**: uno cada **12** minutos y otro cada **18**. ¿Cada cuántos minutos coinciden, a qué hora vuelven a hacerlo y cuántas salidas hizo el de 12 **después de las 6:00**?', { a: 'cada 12', b: 'cada 18', et: ['minutos', 'hora', 'salidas'], metas: ['36', '6:36', '3'], fichas: ['36', '6:36', '3', '30', '6:30', '216', '2'],
      mira: ['Busca el primer múltiplo común de 12 y 18.', 'Suma esos minutos a las 6:00.', '¿Cuántas veces cabe el 12 en ese tiempo?'], trampas: { '0:30': 'Se sumaron: 30 no es múltiplo de 12 ni de 18.', '0:216': 'Es múltiplo común, pero no el primero.', '2:2': 'Esas son las salidas del de 18.' }, ok: '3 · 12 = 36 y 2 · 18 = 36.' },
      'MCM(12, 18) = 36 minutos: vuelven a salir juntos a las 6:36. El de 12 hace $36 \\div 12 = 3$ salidas después de las 6:00.',
      'Coincidir es mirar hacia adelante: escribe los múltiplos del mayor hasta que uno sirva al otro.'),
    x('dv-luces-juntas', 'Lanza el **segundo** en que las dos luces vuelven a encender juntas **por primera vez**. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una luz cada **4** s y otra cada **10** s.', a: 4, b: 10, r: 20, c: '20 = 4 \\cdot 5 = 10 \\cdot 2' },
      { q: 'Una luz cada **6** s y otra cada **9** s.', a: 6, b: 9, r: 18, c: '18 = 6 \\cdot 3 = 9 \\cdot 2' },
      { q: 'Una luz cada **10** s y otra cada **15** s.', a: 10, b: 15, r: 30, c: '30 = 10 \\cdot 3 = 15 \\cdot 2' }] },
      'Son los mínimos comunes múltiplos: 20, 18 y 30 segundos.',
      'Cuenta de a saltos del número mayor y detente en el primero que también sirva al menor.'),
  ]);

  const items = [
    ['ari-divisibilidad-1', 'Divisores: los números que caben justo, en parejas.',
      x('dv-rectangulos', 'Con **45 baldosas** se arma un rectángulo sin que sobre ninguna, con filas de **entre 6 y 12**. ¿Cuántas van en cada fila?', { n: 45, lo: 6, hi: 12, max: 14 },
        'Los divisores de 45 son 1, 3, 5, 9, 15 y 45. Entre 6 y 12 solo está el 9: 5 filas de 9.', 'Busca los números que caben justo en 45 y revisa cuál respeta los límites.')],
    ['ari-divisibilidad-1', 'Múltiplos: saltos iguales desde el cero.',
      x('dv-toca-multiplos', 'Entre las casas del **50** al **69**, toca los **múltiplos de 9**.', { desde: 50, k: 9, ok: 'De 9 en 9: 54 y 63.' },
        '$9 \\cdot 6 = 54$ y $9 \\cdot 7 = 63$; el siguiente, 72, ya no está en la fila.', 'Usa la tabla del 9 para encontrar el primero dentro de la fila.')],
    ['ari-divisibilidad-2', 'Para 9 se suman las cifras.',
      x('dv-cifra-hueco', 'Completa la cifra para que el número sea **divisible entre 9**.', { a: '27', b: '5', por: 9 },
        '$2 + 7 + 5 = 14$ y faltan 4 para llegar a 18: el número es 2745.', 'Suma lo que ya ves y mira cuánto falta para un múltiplo de 9.')],
    ['ari-divisibilidad-2', 'Entre 6: que sea par y que la suma de cifras sea de 3.',
      x('dv-dos-puertas', 'Toca los números **divisibles entre 6**: pasan la puerta del 2 y la del 3.', { nums: [114, 128, 222, 345, 456, 500], ok: 'Pares y con suma de cifras múltiplo de 3.' },
        '114, 222 y 456 son pares y sus cifras suman 6, 6 y 15. 128 y 500 suman 11 y 5; 345 es impar.', 'Revisa el final del número y la suma de sus cifras.')],
    ['ari-divisibilidad-3', 'Un número divide a otro si se arma con sus ladrillos primos.',
      x('dv-quien-divide', 'Estos son los ladrillos del **90**. Toca los números que lo **dividen**.', { bloques: [2, 3, 3, 5], nums: [4, 6, 9, 10, 12, 15], ok: '6, 9, 10 y 15 se arman con los ladrillos del 90.' },
        '$6 = 2 \\cdot 3$, $9 = 3 \\cdot 3$, $10 = 2 \\cdot 5$ y $15 = 3 \\cdot 5$. El 4 y el 12 piden dos doses.', 'Abre cada número en primos y busca esos ladrillos arriba.')],
    ['ari-divisibilidad-3', 'Factorizar: dividir entre primos hasta llegar a 1.',
      x('dv-ladrillos', 'Arma el **600** con ladrillos de **2**, **3** y **5**.', { n: 600, primos: [2, 3, 5], max: 4 },
        '$600 = 2 \\cdot 2 \\cdot 2 \\cdot 75$ y $75 = 3 \\cdot 5 \\cdot 5$: tres doses, un tres y dos cincos.', 'Divide 600 entre 2 mientras se pueda y sigue con los otros primos.')],
    ['ari-divisibilidad-4', 'El MCD reparte en la mayor cantidad de grupos iguales.',
      x('dv-bolsas', 'Con **36 panes** y **54 quesos** arma la **mayor** cantidad de bolsas iguales sin que sobre nada.', { a: 36, b: 54, max: 20, na: 'panes', nb: 'quesos' },
        'MCD(36, 54) = 18: salen 18 bolsas con 2 panes y 3 quesos.', 'Busca el mayor número que divide exacto las dos cantidades.')],
    ['ari-divisibilidad-4', 'Con primos, el MCD usa solo los que se emparejan.',
      x('dv-venn-primos', '$90 = 2 \\cdot 3 \\cdot 3 \\cdot 5$ y $84 = 2 \\cdot 2 \\cdot 3 \\cdot 7$. Reparte los primos y escribe el MCD.', { na: 90, nb: 84, izq: ['3', '5'], med: ['2', '3'], der: ['2', '7'], mcd: '6', fichas: ['3', '5', '2', '3', '2', '7', '6', '12', '4'] },
        'Se emparejan un 2 y un 3. A 90 le sobran 3 y 5; a 84, 2 y 7. El MCD es $2 \\cdot 3 = 6$.', 'Empareja uno a uno los primos repetidos en las dos listas.')],
    ['ari-divisibilidad-5', 'El MCM es el primer momento en que dos ciclos coinciden.',
      x('dv-calendario', 'En una casa **barren cada 4 días** y **trapean cada 6**. Hoy hicieron las dos. Marca el próximo día en que coinciden.', { a: 4, b: 6, max: 30, na: 'barrer', nb: 'trapear' },
        'Los múltiplos de 6 son 6, 12… y el 12 también es múltiplo de 4.', 'Recorre los días de la tarea menos frecuente hasta hallar uno que sirva a la otra.')],
    ['ari-divisibilidad-5', 'MCD por MCM es igual al producto de los números.',
      x('dv-balanza-mcm', 'El MCD de **18** y **24** es **6**. Mueve el MCM hasta equilibrar la balanza.', { a: 18, b: 24, g: 6, paso: 6, max: 96 },
        '$18 \\cdot 24 = 432$ y $432 \\div 6 = 72$.', 'Calcula el producto de la izquierda y repártelo según el MCD.')],
  ];

  return mundo('ari-divisibilidad', [l1, l2, l3, l4, l5], items);
})());
;
//#archivo js/courses/aritmetica-signos.js
// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): tres lecciones. Orden y valor absoluto, sumar y
// restar, multiplicar y dividir. Ocho ejercicios con escena por lección, el último en movimiento, y la evaluación del mundo.
// Juegos propios en js/games/ari-escena-signos.js; explicaciones en js/explora-ari-signos.js. Números y contextos propios.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  const l1 = leccion('ari-signos-1', 'Negativos, orden y valor absoluto', guion(
    ['Bajo cero', 'Un número con signo menos está del otro lado del cero: un grado bajo cero, un sótano, una deuda. Sin signo o con +, está del lado de arriba.'],
    ['La recta', 'En la recta numérica los positivos van a la derecha del 0 y los negativos a la izquierda. El que está más a la izquierda es el menor: $-6 < -1$.'],
    ['El opuesto', 'El opuesto de un número está a la misma distancia del 0, al otro lado. El de $4$ es $-4$, y $-(-4) = 4$.'],
    ['Valor absoluto', 'El valor absoluto es la distancia al 0: $|{-4}| = 4$ y $|4| = 4$. Una distancia nunca es negativa.']), [
    x('sg-altura', 'En un muelle, el agua es el **0**. Una gaviota vuela **6 m** por encima, un pez nada **3 m** por debajo y un ancla está **8 m** por debajo. Pon cada uno en su altura.',
      { cero: 'agua', cosas: [{ n: 'gaviota', el: 'La gaviota', v: 6 }, { n: 'pez', el: 'El pez', v: -3 }, { n: 'ancla', el: 'El ancla', v: -8 }] },
      'La gaviota está sobre el agua: $+6$. El pez y el ancla están por debajo: $-3$ y $-8$. El ancla queda más abajo porque está más lejos del 0.',
      'Primero decide de qué lado del agua va cada uno y luego cuenta las marcas desde el 0, una por cada metro.'),
    x('recta-muda', 'En esta recta solo quedaron escritos el 0 y el 5. Cuelga cada número en su lugar.', { min: -10, max: 10, rotulos: [0, 5], fichas: [
      { t: '-8', v: -8 }, { t: '-3', v: -3 }, { t: '6', v: 6 }, { t: '2', v: 2 }] },
      '$-8$ está 8 pasos a la izquierda del 0 y $-3$ solo 3. $2$ está 2 pasos a la derecha del 0 y $6$, un paso a la derecha del 5.',
      'Cuenta las marcas desde el 0: a la derecha van los positivos y a la izquierda los negativos. El 5 también sirve de guía.'),
    x('sg-orden', 'Cuatro neveras de una heladería marcan **−7**, **3**, **−2** y **−9** grados. Ordénalas: la más fría abajo y la más caliente arriba.',
      { nums: [-7, 3, -2, -9], extra: [9] },
      '$-9 < -7 < -2 < 3$. Entre los negativos, el más frío es el que está más lejos del 0, y cualquier positivo es mayor que todos ellos.',
      'Imagina un termómetro: ¿cuál de las temperaturas bajo cero queda más abajo? Ojo con el signo de cada número.'),
    x('sg-espejo', 'Cada signo menos delante de un paréntesis pide **el opuesto**. Lleva el punto hasta el valor de **−(−(−6))**.',
      { expr: '−(−(−6))', a: 6, veces: 3, min: -9, max: 9 },
      'El opuesto de 6 es $-6$; el opuesto de $-6$ es $6$; y el opuesto de $6$ es $-6$. Tres vueltas dejan el número del otro lado: $-(-(-6)) = -6$.',
      'Empieza en el 6 y aplica un opuesto a la vez, de adentro hacia afuera. Cada uno cambia de lado sin cambiar la distancia al 0.'),
    x('sg-gemelos', 'Pon los **dos** números cuyo **valor absoluto** es **7**.', { d: 7, min: -9, max: 9 },
      '$|{-7}| = 7$ y $|7| = 7$: los dos están a 7 pasos del 0, uno a la izquierda y otro a la derecha.',
      'El valor absoluto es la distancia al 0. Cuenta esa cantidad de pasos y recuerda que se puede caminar hacia dos lados.'),
    x('sg-pasos-entre', 'En un edificio, el parqueadero está en el piso **−6** y la terraza en el piso **5**. ¿Cuántos pisos separan uno del otro?',
      { a: -6, b: 5, na: 'parqueadero', nb: 'terraza', min: -9, max: 9 },
      'De $-6$ al 0 hay 6 pisos y del 0 al 5 hay otros 5: en total $6 + 5 = 11$.',
      'Parte el camino en dos tramos: del parqueadero al cero y del cero a la terraza. Después junta los dos.'),
    x('dos-radares', 'Dos radares de un puerto dicen a qué **distancia** está una lancha, pero no de qué lado. Pon la lancha donde los dos tienen razón.',
      { min: -9, max: 9, desde: 1, radares: [{ v: -2, d: 5 }, { v: 6, d: 3 }] },
      'A 5 pasos de $-2$ están $-7$ y $3$; a 3 pasos de $6$ están $3$ y $9$. Solo el $3$ aparece en las dos parejas.',
      'Cada radar permite dos lugares, uno a cada lado. Halla las dos parejas y busca el número que se repite.'),
    x('sg-sonar', 'Manda la señal del sonar al número que se pide. Puedes fallar **una** vez.', { tiros: [
      { q: 'El número $-(-8)$', r: 8, c: '-(-8) = 8' },
      { q: 'El **menor** entre $-3$, $-6$ y $2$', r: -6, c: '-6 < -3 < 2' },
      { q: 'El número **negativo** cuyo valor absoluto es **5**', r: -5, c: '|{-5}| = 5' }] },
      '$-(-8) = 8$; el menor de la lista es $-6$, el que está más a la izquierda; y el negativo a 5 pasos del 0 es $-5$.',
      'Piensa cada pregunta en la recta: un opuesto cambia de lado, el menor está más a la izquierda y el valor absoluto cuenta pasos.'),
  ]);

  const l2 = leccion('ari-signos-2', 'Sumar y restar con signos', guion(
    ['Fichas que se cancelan', 'Una ficha de $+1$ y una de $-1$ juntas valen 0. Por eso $6 + (-2) = 4$: dos parejas se cancelan y sobran cuatro.'],
    ['Caminar en la recta', 'Sumar un positivo es caminar a la derecha y sumar un negativo, a la izquierda: $-6 + 4 = -2$.'],
    ['Restar es sumar el opuesto', 'Quitar una deuda es ganar: $2 - (-4) = 2 + 4 = 6$. Y $5 - 9 = 5 + (-9) = -4$.'],
    ['Cuentas largas', 'Se puede juntar todo lo positivo y todo lo negativo y al final sumar los dos grupos.']), [
    x('sg-neutros', 'Pon en la mesa **11 fichas** en total, unas de **+1** y otras de **−1**, de modo que juntas valgan **−3**.', { r: -3, n: 11 },
      'Con 4 fichas de $+1$ y 7 de $-1$ son 11 fichas; se cancelan 4 parejas y sobran 3 de $-1$: $4 + (-7) = -3$.',
      'Cada pareja de fichas distintas vale 0. Piensa cuántas deben sobrar y de qué clase, y completa las 11 con parejas.'),
    x('termometro-cambio', 'En la cima de un nevado hace **4 °C** al mediodía. Por la tarde la temperatura **baja 9 °C** y al amanecer siguiente **sube 3 °C**. ¿En cuánto queda?',
      { desde: 4, cambios: [-9, 3], min: -10, max: 10 },
      '$4 - 9 = -5$ y después $-5 + 3 = -2$ °C. Bajar es caminar a la izquierda y subir, a la derecha, pasando por el cero.',
      'Haz un solo cambio a la vez, empezando en 4. Al pasar el cero sigue contando del otro lado.'),
    x('sg-salto-falta', 'Una cuenta tiene **5** mil pesos y termina el día en **−3** mil. ¿Qué **número se le sumó**?',
      { de: 5, a: -3, na: 'empieza', nb: 'termina', min: -9, max: 9 },
      'De $5$ a $-3$ hay que bajar 8: cinco pasos hasta el 0 y tres más. Se sumó $-8$, porque $5 + (-8) = -3$.',
      'Mira primero hacia qué lado hay que moverse y después cuenta los pasos. El sentido del movimiento decide el signo.'),
    x('sg-opuesto-suma', 'Cambia cada **resta** por la **suma del opuesto** y escribe el resultado.', {
      filas: [{ izq: '1 − 7', base: '1', m: ['−7', '−6'] }, { izq: '−4 − (−9)', base: '−4', m: ['9', '5'] }],
      fichas: ['−7', '−6', '9', '5', '7', '−9', '8', '−13'] },
      '$1 - 7 = 1 + (-7) = -6$. Y $-4 - (-9) = -4 + 9 = 5$: el primer número no cambia, cambian la resta y el signo del segundo.',
      'En el primer casillero va el opuesto del número que se resta. Luego haz esa suma caminando en la recta.'),
    x('arma-viaje', 'El saldo de un monedero virtual está en **3** mil y debe quedar en **−2** mil. Elige **dos** movimientos que lo logren.', { min: -9, max: 9, desde: 3, meta: -2, cartas: [
      { t: '+ (-9)', d: -9 }, { t: '- (-4)', d: 4 }, { t: '- 3', d: -3 }, { t: '+ 6', d: 6 }, { t: '- (-1)', d: 1 }, { t: '+ (-4)', d: -4 }] },
      'De $3$ a $-2$ hay que bajar 5 en total: $3 + (-9) - (-4) = 3 - 9 + 4 = -2$. Restar $-4$ es sumar 4.',
      'Calcula cuánto debe cambiar el saldo en total. Después convierte cada carta en subir o bajar y busca la pareja.'),
    x('sg-magico', 'Es un cuadro mágico: cada fila, columna y diagonal suma **−3**. Completa las cuatro casillas.', {
      celdas: ['−4', '1', '0', '3', '−1', '−5', '−2', '−3', '2'], huecos: [0, 4, 5, 7], extra: ['4', '1', '5'], suma: '−3' },
      'Fila de arriba: $-4 + 1 + 0 = -3$. Columna derecha: $0 + (-5) + 2 = -3$. Fila del medio: $3 + (-1) + (-5) = -3$. Columna central: $1 + (-1) + (-3) = -3$.',
      'Empieza por una línea a la que solo le falte un número. Suma los dos que ya están y piensa cuánto falta para la meta.'),
    x('sg-piramide', 'En la pirámide, cada ladrillo es la **suma de los dos de abajo**. Completa los tres que faltan.', {
      filas: [['−13'], ['−2', '−11'], ['6', '−8', '−3']], huecos: [[2, 1], [1, 1], [0, 0]], extra: ['8', '−5', '9', '−9'],
      mira: ['Piensa qué número sumado con 6 da −2: hay que bajar.', 'Suma los dos de abajo: el que acabas de hallar y −3.', 'La punta suma los dos ladrillos del medio, y los dos son negativos.'] },
      'Abajo: $6 + (-8) = -2$. Luego $-8 + (-3) = -11$. Y arriba $-2 + (-11) = -13$.',
      'Empieza abajo: busca qué número, sumado con su vecino, da el ladrillo que está encima de los dos.'),
    x('sg-ascensor', 'Manda el ascensor al piso que da cada cuenta. Puedes fallar **una** vez.', { tiros: [
      { q: '$-6 + 10$', r: 4, c: '-6 + 10 = 4' },
      { q: '$4 - 11$', r: -7, c: '4 - 11 = -7' },
      { q: '$-2 - (-8) - 11$', r: -5, c: '-2 - (-8) - 11 = -5' }] },
      '$-6 + 10 = 4$; $4 - 11 = -7$; y $-2 - (-8) - 11 = -2 + 8 - 11 = -5$.',
      'Cambia primero las restas por sumas del opuesto y camina un movimiento a la vez desde el primer número.'),
  ]);

  const l3 = leccion('ari-signos-3', 'Multiplicar y dividir con signos', guion(
    ['Repetir deudas', 'Tres deudas de 4 son una deuda de 12: $3 \\cdot (-4) = -12$. Positivo por negativo da negativo.'],
    ['Menos por menos', 'En la columna $2 \\cdot (-5), 1 \\cdot (-5), 0 \\cdot (-5)$ el resultado sube 5 en cada renglón; el siguiente, $(-1)(-5)$, tiene que ser $5$.'],
    ['Dividir', 'Dividir es buscar el factor que falta: $20 \\div (-4) = -5$ porque $(-4)(-5) = 20$. Signos iguales, positivo; distintos, negativo.'],
    ['El orden', 'Primero paréntesis, luego potencias, después multiplicaciones y divisiones y al final sumas y restas.']), [
    x('sg-patron', 'La columna va quitando una repetición en cada renglón. Sigue el patrón y completa los tres resultados.', {
      n: -6, veces: [2, 1, 0, -1, -2], dadas: 2, fichas: ['0', '6', '12', '−6', '−12', '−18'] },
      'De $-12$ a $-6$ el resultado sube 6. Siguiendo igual: $0 \\cdot (-6) = 0$, $(-1)(-6) = 6$ y $(-2)(-6) = 12$.',
      'Compara los dos renglones que ya están: cuánto cambia el resultado y hacia dónde. Repite ese mismo paso.'),
    x('sg-pelicula', 'Una ciclista rueda hacia la **izquierda** a **3 metros** por segundo y ahora pasa por el metro 0. ¿En qué metro estaba **hace 4 segundos**?',
      { vel: -3, t: -4, min: -15, max: 15 },
      'La velocidad es $-3$ y «hace 4 segundos» es el tiempo $-4$: $(-3)(-4) = 12$. Si hoy va hacia la izquierda, antes estaba a la derecha.',
      'Rebobina la escena: si avanza hacia la izquierda, piensa de qué lado venía y cuántos metros recorre en cada segundo.'),
    x('taller-saltos', 'Ajusta el salto y las veces para caer en **15**, con la cadena **dando la vuelta** en el 0 (las veces son negativas).', { min: -16, max: 16, cada: 5, tope: 6, meta: 15 },
      'Para caer en el lado positivo con veces negativas, el salto también debe ser negativo: $(-5)(-3) = 15$ o $(-3)(-5) = 15$.',
      'Las veces negativas voltean la cadena hacia el otro lado del 0. Piensa de qué lado deben ir los saltos antes de voltearse.'),
    x('signos-condiciones', 'Cambia los signos de 2, 3, 5 y 7 para que el **producto** sea positivo y la **suma** negativa, dejando **al menos uno** positivo.', { factores: [2, 3, 5, 7] },
      'El producto pide una cantidad par de signos menos; la suma pide que los negativos pesen más. Con $-5$ y $-7$: el producto es $210$ y la suma, $2 + 3 - 5 - 7 = -7$.',
      'Decide primero cuántos signos menos deja positivo al producto. Después elige a cuáles números ponérselos para que la suma baje de 0.'),
    x('sg-reparte', 'Calcula **28 ÷ (−4)**: busca cuántas veces hay que repetir el salto **−4** para caer en 28.', { d: -4, n: 28, L: 40 },
      '$(-4)(-7) = 28$, así que $28 \\div (-4) = -7$. Para caer en el lado positivo con saltos negativos, las veces tienen que ser negativas.',
      'Dividir es buscar el factor que falta. Halla primero el tamaño y después decide el signo mirando de qué lado está el aro.'),
    x('sg-potencias', 'Pon el valor de cada potencia. Mira bien si el signo menos está **dentro** o **fuera** del paréntesis.', {
      filas: [
        { e: '(−3)²', m: '9', abre: '(−3)(−3)', mira: 'En la primera el menos está dentro: se repite dos veces y los signos se compensan.' },
        { e: '−3²', m: '−9', abre: '−(3·3)', mira: 'En la segunda el cuadrado solo toca al 3: el menos queda afuera.' },
        { e: '(−2)³', m: '−8', abre: '(−2)(−2)(−2)', mira: 'En la tercera son tres factores negativos: cuenta si es par o impar.' },
        { e: '−(−5)²', m: '−25', abre: '−(−5)(−5)', mira: 'En la cuarta calcula primero el cuadrado y después aplica el menos de afuera.' }],
      extra: ['8', '25', '6', '−6'] },
      '$(-3)^2 = 9$; $-3^2 = -9$; $(-2)^3 = -8$; y $-(-5)^2 = -(25) = -25$.',
      'Escribe en tu mente los factores que se repiten. Solo se repite lo que está pegado al exponente; después cuenta los menos.'),
    x('sg-orden-pasos', 'Resuelve **7 − 5 · (4 − 6)²** por capas: pon el resultado de cada paso.', {
      va: ['7 − 5 · (4 − 6)²', '7 − 5 · (−2)²', '7 − 5 · 4', '7 − 20', '−13'], et: ['el paréntesis', 'la potencia', 'la multiplicación', 'la resta'],
      metas: ['−2', '4', '20', '−13'], fichas: ['−2', '4', '20', '−13', '2', '−4', '−20', '13'],
      mira: ['Dentro del paréntesis: a 4 se le quitan 6, así que queda bajo cero.', 'El cuadrado repite el número del paréntesis, con su signo incluido.', 'Multiplica el 5 por el resultado de la potencia.', 'A 7 se le quita ese producto: queda en el lado negativo.'],
      ok: 'Paréntesis, potencia, producto y resta: ese es el orden.' },
      '$4 - 6 = -2$; $(-2)^2 = 4$; $5 \\cdot 4 = 20$; y $7 - 20 = -13$.',
      'Sigue el orden: paréntesis, potencias, multiplicaciones y al final restas. Cada renglón usa el resultado del anterior.'),
    x('sg-voltea', 'Lanza la ficha al resultado de cada cuenta. Puedes fallar **una** vez.', { tiros: [
      { q: '$(-7) \\cdot (-2)$', r: 14, c: '(-7)(-2) = 14', e: { '-9': 'Eso es sumar los dos números: aquí se multiplican.' } },
      { q: '$(-36) \\div 4$', r: -9, c: '(-36) \\div 4 = -9' },
      { q: '$5 + (-3) \\cdot 4$', r: -7, c: '5 + (-3) \\cdot 4 = -7', e: { 8: 'Primero va la multiplicación y la suma queda de última.' } }] },
      '$(-7)(-2) = 14$; $(-36) \\div 4 = -9$; y $5 + (-3) \\cdot 4 = 5 - 12 = -7$.',
      'Cuenta los signos menos de cada producto o división. Si hay sumas y productos juntos, mira cuál va primero.'),
  ]);

  return mundo('ari-signos', [l1, l2, l3], [
    ['ari-signos-1', 'Cada «opuesto de» cambia de lado sin cambiar la distancia al 0.', x('sg-espejo', 'Lleva el punto hasta el valor de **−(−(−(−5)))**.',
      { expr: '−(−(−(−5)))', a: 5, veces: 4, min: -9, max: 9 },
      'Son cuatro opuestos seguidos: $5 \\to -5 \\to 5 \\to -5 \\to 5$. Con una cantidad par de vueltas se vuelve al número del comienzo.',
      'Cuenta los signos menos y aplica un opuesto a la vez.')],
    ['ari-signos-1', 'Entre dos negativos es menor el que está más lejos del 0.', x('sg-orden', 'Cuatro cuartos fríos marcan **−5**, **1**, **−1** y **−8** grados. Ordénalos: el más frío abajo.',
      { nums: [-5, 1, -1, -8], extra: [8] },
      '$-8 < -5 < -1 < 1$: de abajo hacia arriba la temperatura sube.', 'Imagina los números en la recta y lee de izquierda a derecha.')],
    ['ari-signos-2', 'Cada pareja de +1 y −1 vale 0; lo que sobra es el resultado.', x('sg-neutros', 'Pon **12 fichas** en total, de **+1** y de **−1**, que juntas valgan **−2**.', { r: -2, n: 12 },
      'Con 5 fichas de $+1$ y 7 de $-1$: se cancelan 5 parejas y sobran 2 de $-1$, porque $5 + (-7) = -2$.', 'Piensa cuántas fichas deben sobrar y completa las demás en parejas.')],
    ['ari-signos-2', 'El número que se suma es el camino de la salida a la meta, con su sentido.', x('sg-salto-falta', 'Un buzo está en **−6** metros y sube hasta **5** metros sobre un trampolín. ¿Qué número se sumó a su altura?',
      { de: -6, a: 5, na: 'sale', nb: 'llega', min: -9, max: 9 },
      'De $-6$ al 0 hay 6 y del 0 al 5 hay 5: se sumó $11$, porque $-6 + 11 = 5$.', 'Decide hacia qué lado se mueve y cuenta los pasos pasando por el cero.')],
    ['ari-signos-3', 'Dividir es buscar el factor que falta y decidir su signo.', x('sg-reparte', 'Calcula **−48 ÷ 6**: cuántas veces hay que repetir el salto **6** para caer en −48.', { d: 6, n: -48, L: 60 },
      '$6 \\cdot (-8) = -48$, así que $-48 \\div 6 = -8$.', 'Halla el tamaño del cociente y mira de qué lado del cero está el aro.')],
    ['ari-signos-3', 'El menos solo se repite si está dentro del paréntesis.', x('sg-potencias', 'Pon el valor de cada potencia.', {
      filas: [
        { e: '(−9)²', m: '81', abre: '(−9)(−9)', mira: 'En la primera el menos se repite dos veces.' },
        { e: '−2⁴', m: '−16', abre: '−(2·2·2·2)', mira: 'En la segunda la potencia solo toca al 2.' },
        { e: '(−1)⁵', m: '−1', abre: 'cinco veces −1', mira: 'En la tercera hay cinco signos menos: una cantidad impar.' },
        { e: '−(−3)³', m: '27', abre: '−(−27)', mira: 'En la cuarta primero va el cubo y después el menos de afuera.' }],
      extra: ['−81', '8', '1', '−8'] },
      '$(-9)^2 = 81$; $-2^4 = -16$; $(-1)^5 = -1$; y $-(-3)^3 = -(-27) = 27$.', 'Mira qué queda pegado al exponente y cuenta los signos menos.')],
  ]);
})());
;
//#archivo js/courses/aritmetica-fracciones.js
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
;
//#archivo js/courses/aritmetica-decimales.js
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
;
//#archivo js/courses/aritmetica-logaritmos.js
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
;
//#archivo js/courses/aritmetica-medidas.js
// Aritmética · mundo «Magnitudes y Medidas» (spec 2026-12-01-aritmetica-mundos): longitud, masa y capacidad; área y volumen;
// tiempo y velocidad. Sistema Internacional, contextos y números propios. Juegos en js/games/ari-escena-medidas.js.
ARI_MUNDOS.push((() => {
  const { leccion, mundo, x, guion } = ARI;

  // -------------------------------------------------------------------------------------------------- longitud, masa y capacidad
  const l1 = leccion('ari-medidas-1', 'Longitud, masa y capacidad', guion(
    ['Medir es comparar', 'Medir es contar cuántas veces cabe una unidad en lo que se mide.'],
    ['Tres magnitudes', 'La longitud se mide en metros, la masa en gramos y la capacidad en litros.'],
    ['Los prefijos', 'Kilo es mil veces la unidad; centi, la centésima parte; mili, la milésima.'],
    ['La escalera', 'Bajar a una unidad pequeña multiplica; subir a una grande divide.'],
    ['Antes de sumar', 'Dos medidas se suman o se comparan cuando están en la misma unidad.']), [
    x('regla-mide', 'La crayola no empieza en el cero. Deja la perilla en su **largo** en centímetros.', { a: 20, b: 83, max: 100, et: 'una crayola' },
      'Empieza en la marca 2 y termina en 8.3: $8.3 - 2 = 6.3$ cm.', 'Mira la marca donde empieza y la marca donde termina: el largo es lo que hay entre las dos.'),
    x('md-que-unidad', 'Cada medida perdió su unidad. Arrastra a cada renglón la que tiene sentido.', {
      cosas: [['puerta', 'Alto de una puerta: 2'], ['huevo', 'Masa de un huevo: 60'], ['cuchara', 'Frasco de jarabe: 120'], ['via', 'De un pueblo a otro: 18']],
      fichas: ['m', 'g', 'mL', 'km', 'kg', 'cm', 'L'], metas: ['m', 'g', 'mL', 'km'],
      mira: ['Una puerta es un poco más alta que una persona.', 'Un huevo pesa muy poco: se cuenta en una unidad pequeña de masa.', 'Un frasco pequeño guarda poco líquido: más que una cuchara, mucho menos que un litro.', 'Entre dos pueblos hay una distancia muy larga.'],
      trampas: { '0:cm': 'Una puerta de 2 centímetros sería más baja que un dedo.', '1:kg': 'Sesenta kilos es la masa de una persona, no de un huevo.', '2:L': 'Ciento veinte litros no caben en un frasco de jarabe.' },
      ok: 'Cada medida quedó con una unidad de su tamaño.' },
      'Puerta: 2 m. Huevo: 60 g. Cucharadita: 5 mL. De un pueblo a otro: 18 km.', 'Primero decide qué se mide (largo, masa o líquido) y después qué tan grande es la unidad.'),
    x('convierte-unidades', 'Arrastra a cada igualdad la medida que vale **lo mismo**.', {
      et: ['3 km =', '45 cm =', '250 mg =', '4 hL ='], metas: ['3 000 m', '0.45 m', '0.25 g', '400 L'], fichas: ['3 000 m', '0.45 m', '0.25 g', '400 L', '300 m', '4.5 m', '2.5 g', '40 L'],
      mira: ['Kilo quiere decir mil: cada kilómetro trae mil metros.', 'Centi es la centésima parte: hacen falta 100 cm para un metro.', 'Mili es la milésima parte: hacen falta 1 000 mg para un gramo.', 'Hecto quiere decir cien: cada hectolitro trae cien litros.'],
      trampas: { '1:4.5 m': 'Entre centímetro y metro hay dos escalones: se divide entre 100.', '2:2.5 g': 'Entre miligramo y gramo hay tres escalones: se divide entre 1 000.' },
      ok: 'El prefijo dice por cuánto se multiplica o se divide.' },
      '$3 \\cdot 1\\,000 = 3\\,000$ m; $45 \\div 100 = 0.45$ m; $250 \\div 1\\,000 = 0.25$ g; $4 \\cdot 100 = 400$ L.', 'Lee el prefijo: te dice cuántas veces la unidad base (o qué parte de ella) es esa medida.'),
    x('md-tabla-punto', 'En la tabla está escrito **2.75 km**. Corre el punto para leer esa medida en **metros**.', { n: '2.75', de: 'km', a: 'm', us: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] },
      'De km a m se bajan tres escalones: $2.75 \\cdot 1\\,000 = 2\\,750$ m.', 'El punto siempre queda justo después de la columna de la unidad en la que quieres leer.'),
    x('md-balanza-bolsas', 'Un bulto de arroz de **2 kg** está en un plato. Pon bolsas de **250 g** hasta equilibrarlo.', { total: 2000, bolsa: 250, max: 12, et: '2 kg', cada: '250 g', que: 'arroz' },
      '$2$ kg son $2\\,000$ g y $2\\,000 \\div 250 = 8$ bolsas.', 'Las dos masas tienen que estar en la misma unidad antes de ver cuántas veces cabe la bolsa.'),
    x('md-jarra-mezcla', 'Un jugo lleva **1.2 L** de agua y **350 mL** de pulpa. Deja la jarra en la cantidad que resulta.', { partes: [['agua', '1.2 L', 1200], ['pulpa', '350 mL', 350]], max: 2000, paso: 50 },
      '$1.2$ L son $1\\,200$ mL y $1\\,200 + 350 = 1\\,550$ mL.', 'La jarra está marcada en mililitros: escribe en esa unidad lo que venga en litros.'),
    x('md-pasa-de', 'Toca todas las medidas que son **más largas que un metro**.', { marca: '1 m', casos: [
      { t: '1 050 mm', si: true }, { t: '98 cm', si: false, no: '98 cm no completan los 100 cm de un metro.' }, { t: '0.002 km', si: true },
      { t: '100 cm', si: false, no: '100 cm miden exactamente un metro: no son más largos.' }, { t: '12 dm', si: true }, { t: '900 mm', si: false, no: '900 mm no completan los 1 000 mm de un metro.' }],
      falta: 'Falta al menos una: pasa cada medida a metros y compárala con 1.', ok: 'En la misma unidad, comparar es mirar cuál número es mayor.' },
      '$1\\,050$ mm $= 1.05$ m; $0.002$ km $= 2$ m; $12$ dm $= 1.2$ m. Las tres pasan de un metro.', 'Un número grande no gana si su unidad es pequeña: convierte todo a metros antes de decidir.'),
    x('md-lanza-cinta', 'Convierte cada medida y estira la cinta hasta el número. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un salón mide **3.5 m** de ancho. ¿Cuántos **centímetros**?', r: 350, paso: 10, max: 900, u: 'cm', c: '3.5 \\cdot 100 = 350 \\text{ cm}' },
      { q: 'Un frasco guarda **0.75 L**. ¿Cuántos **mililitros**?', r: 750, paso: 10, max: 900, u: 'mL', c: '0.75 \\cdot 1\\,000 = 750 \\text{ mL}' },
      { q: 'Una bolsa de café tiene **0.4 kg**. ¿Cuántos **gramos**?', r: 400, paso: 10, max: 900, u: 'g', c: '0.4 \\cdot 1\\,000 = 400 \\text{ g}', e: { 40: 'Un kilogramo son 1 000 gramos, no 100.' } }] },
      '$3.5 \\cdot 100 = 350$ cm, $0.75 \\cdot 1\\,000 = 750$ mL y $0.4 \\cdot 1\\,000 = 400$ g.', 'Pasas a una unidad más pequeña: cabrá más veces. Cuenta los escalones y multiplica por 10 en cada uno.'),
  ]);

  // ------------------------------------------------------------------------------------------------------------- área y volumen
  const l2 = leccion('ari-medidas-2', 'Área y volumen', guion(
    ['Cubrir y rodear', 'El área cuenta cuadrados que cubren; el borde mide la orilla.'],
    ['El salto de 100', 'Un cuadrado de 1 m tiene 10 filas de 10 cuadros de 1 dm: son 100.'],
    ['La hectárea', 'Es el área de un cuadrado de 100 m de lado: 10 000 metros cuadrados.'],
    ['El salto de 1 000', 'Un cubo de 1 m de arista tiene 10 capas de 100 cubos de 1 dm.'],
    ['El litro', 'Un litro es lo que cabe en un cubo de 1 dm de arista.']), [
    x('md-lote', 'Arma un corral rectangular de **24 m²**, con **20 m** de borde y más largo que ancho.', { area: 24, borde: 20 },
      '$6 \\cdot 4 = 24$ m² y el borde es $6 + 4 + 6 + 4 = 20$ m.', 'Busca dos números que multiplicados den los metros cuadrados y mira cuánto mide su orilla.'),
    x('md-pinta-dm', 'El piso del dibujo mide 1 m². Pinta **0.45 m²** en baldosas de 1 dm².', { m2: '0.45', k: 45 },
      '$1$ m² $= 100$ dm², así que $0.45 \\cdot 100 = 45$ dm².', 'Cuenta cuántas baldosas pequeñas forman el piso entero y toma de ellas la parte pedida.'),
    x('md-hectarea', 'Un lote tiene **80 m** de ancho. Estira su largo hasta que mida **una hectárea**.', { ancho: 80, max: 200, paso: 5 },
      'Una hectárea son $10\\,000$ m² y $10\\,000 \\div 80 = 125$ m.', 'Recuerda cuántos metros cuadrados tiene una hectárea y mira cuántos metros de largo faltan con ese ancho.'),
    x('md-escalera-saltos', 'Arrastra a cada flecha por cuánto se multiplica al **bajar** un escalón.', {
      filas: [['m²', 'dm²', 'cm²'], ['m³', 'dm³', 'cm³']], fichas: ['× 100', '× 100', '× 1 000', '× 1 000', '× 10', '× 10'], metas: ['× 100', '× 100', '× 1 000', '× 1 000'],
      mira: ['En área el cambio se ve en un cuadrado: 10 de largo por 10 de ancho.', 'En área el cambio se ve en un cuadrado: 10 de largo por 10 de ancho.', 'En volumen es un cubo: 10 de largo, 10 de ancho y 10 de alto.', 'En volumen es un cubo: 10 de largo, 10 de ancho y 10 de alto.'],
      trampas: { '0:× 10': 'Por 10 es en longitud. En área se multiplican el largo y el ancho.', '2:× 100': 'Por 100 es en área. Un cubo tiene además altura.' },
      ok: 'Área: por 100 en cada escalón. Volumen: por 1 000.' },
      'Área: $10 \\cdot 10 = 100$. Volumen: $10 \\cdot 10 \\cdot 10 = 1\\,000$.', 'Piensa en cuántas direcciones se parte en diez: una línea, un cuadrado o un cubo.'),
    x('md-envases-litro', 'Las medidas de cada envase están en centímetros. Toca los que guardan **exactamente 1 L**.', { meta: 1000, pide: '1 litro justo',
      casos: [[10, 10, 10], [10, 10, 1], [20, 10, 5], [20, 20, 5], [25, 8, 5], [50, 4, 2]], falta: 'Falta al menos uno: multiplica las tres medidas de cada envase.', ok: 'Formas distintas pueden guardar el mismo litro.' },
      '$10 \\cdot 10 \\cdot 10$, $20 \\cdot 10 \\cdot 5$ y $25 \\cdot 8 \\cdot 5$ dan $1\\,000$ cm³, que es 1 L.', 'Multiplica las tres medidas: un litro son tantos centímetros cúbicos como mililitros tiene.'),
    x('md-litros-cubos', 'Arrastra a cada cubo cuánta agua guarda.', {
      cuerpos: [['1 m³', 14], ['1 dm³', 10], ['1 cm³', 6], ['3 m³', 14]], metas: ['1 000 L', '1 L', '1 mL', '3 000 L'], fichas: ['1 000 L', '1 L', '1 mL', '3 000 L', '100 L', '10 mL', '300 L'],
      mira: ['En un metro cúbico caben 10 · 10 · 10 cubos de 1 dm de arista.', 'Un cubo de 1 dm de arista es la definición del litro.', 'Un litro tiene 1 000 de estos cubitos.', 'Son tres cubos de un metro cúbico.'],
      trampas: { '0:100 L': 'Cien es el salto del área; el volumen salta de mil en mil.', '3:300 L': 'Cada metro cúbico trae mil litros, no cien.' },
      ok: 'dm³ y litro son lo mismo; cm³ y mililitro, también.' },
      '$1$ m³ $= 1\\,000$ L, $1$ dm³ $= 1$ L, $1$ cm³ $= 1$ mL y $3$ m³ $= 3\\,000$ L.', 'Parte del cubo de un decímetro, que guarda un litro, y mira cuántos de esos caben en los otros.'),
    x('md-tanque-litros', 'El fondo del tanque mide 5 dm por 4 dm. Sube el agua hasta que haya **120 L**.', { a: 5, b: 4, litros: 120, max: 10 },
      'Cada decímetro de altura son $5 \\cdot 4 = 20$ L y $120 \\div 20 = 6$ dm.', 'Averigua cuántos litros pone una capa de un decímetro de alto y cuántas capas necesitas.'),
    x('md-lanza-agua', 'Calcula cuánto cabe y suelta justo esa cantidad. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una caja de **4 dm × 3 dm × 5 dm**. ¿Cuántos **litros**?', r: 60, paso: 1, max: 80, u: 'L', c: '4 \\cdot 3 \\cdot 5 = 60 \\text{ L}', e: { 12: 'Esa es el área del fondo: falta multiplicar por la altura.' } },
      { q: 'Una alberca guarda **0.35 m³**. ¿Cuántos **litros**?', r: 350, paso: 10, max: 500, u: 'L', c: '0.35 \\cdot 1\\,000 = 350 \\text{ L}' },
      { q: 'Un envase de **8 cm × 5 cm × 10 cm**. ¿Cuántos **mililitros**?', r: 400, paso: 10, max: 500, u: 'mL', c: '8 \\cdot 5 \\cdot 10 = 400 \\text{ mL}', e: { 40: 'Falta multiplicar por la tercera medida.' } }] },
      '$4 \\cdot 3 \\cdot 5 = 60$ L, $0.35 \\cdot 1\\,000 = 350$ L y $8 \\cdot 5 \\cdot 10 = 400$ mL.', 'En decímetros el volumen sale en litros; en centímetros sale en mililitros.'),
  ]);

  // ---------------------------------------------------------------------------------------------------------- tiempo y velocidad
  const l3 = leccion('ari-medidas-3', 'Tiempo y velocidad', guion(
    ['De 60 en 60', 'Un minuto tiene 60 segundos y una hora tiene 60 minutos.'],
    ['Horas con decimales', 'Media hora se escribe 0.5 h y son 30 minutos, no 50.'],
    ['Sumar y restar', 'Cada 60 minutos juntos se cambian por una hora; si faltan, se pide una hora.'],
    ['Rapidez', 'Es cuánto se avanza en cada unidad de tiempo: distancia dividida entre tiempo.'],
    ['Dos unidades', 'Para pasar de km/h a m/s se divide entre 3.6; al revés se multiplica.']), [
    x('md-bloques-hora', 'Una película dura **200 minutos**. Ármala con horas completas y minutos que sobran.', { total: 200 },
      '$200 \\div 60 = 3$ y sobran $20$: son 3 h 20 min.', 'Mira cuántos grupos de sesenta caben y deja aparte lo que no alcanza para otro grupo.'),
    x('md-dial-hora', 'La clase de natación dura **0.4 horas**. Pinta en el reloj esos minutos.', { h: '0.4', m: 24 },
      'Una hora son 60 minutos, así que $0.4 \\cdot 60 = 24$ minutos.', 'Una hora completa es la vuelta entera: toma de sus minutos la parte que dice el decimal.'),
    x('md-linea-llegada', 'Un bus sale a las **7:45** y tarda **2 h 35 min**. Pon la bandera en la hora de llegada.', { sale: 465, dura: [2, 35], desde: 420, hasta: 720 },
      '$7{:}45$ más 2 h son las $9{:}45$; con 15 minutos llegas a las $10{:}00$ y los 20 que faltan dan las $10{:}20$.', 'Suma primero las horas. Después avanza los minutos hasta la siguiente hora en punto y pon lo que sobre.'),
    x('md-reloj-antes', 'Un partido terminó a las **6:10** y duró **1 h 45 min**. Pon el reloj a la hora en que empezó.', { fin: [6, 10], dura: [1, 45] },
      'Una hora antes de las $6{:}10$ son las $5{:}10$; 45 minutos antes son las $4{:}25$.', 'Retrocede primero la hora y después los minutos; si no alcanzan, pasa por la hora en punto anterior.'),
    x('md-rapidez-hora', 'Un ciclista hace **54 km** en **3 horas**, siempre al mismo ritmo. ¿Cuántos km avanza en cada hora?', { d: 54, t: 3, max: 30 },
      'Se reparte el camino entre las horas: $54 \\div 3 = 18$, o sea 18 km/h.','Si cada hora avanza lo mismo, el camino entero se reparte en partes iguales, una por hora.'),
    x('md-puente-vel', 'Pasa **72 km/h** a metros por segundo, paso a paso.', { v: 72, metas: ['72 000', '3 600', '20'], fichas: ['72 000', '3 600', '20', '7 200', '60', '259'],
      mira: ['Un kilómetro tiene 1 000 metros.', 'Una hora tiene 60 minutos y cada minuto, 60 segundos.', 'Reparte los metros entre los segundos.'],
      trampas: { '1:60': 'Esos son los minutos de una hora: falta pasarlos a segundos.', '2:259': 'Se multiplicó por 3.6: para llegar a m/s hay que dividir.', '0:7 200': 'Cada kilómetro trae mil metros, no cien.' },
      ok: '72 km/h y 20 m/s son la misma rapidez.' },
      'Son 72 000 metros en 3 600 segundos: $72\\,000 \\div 3\\,600 = 20$ m/s.', 'Convierte por separado la distancia a metros y el tiempo a segundos, y luego divide.'),
    x('md-mas-rapido', 'Toca todos los recorridos que van a **más de 50 km/h**.', { limite: 50, casos: [
      { t: '120 km en 2 h', v: 60 }, { t: '20 km en 30 min', v: 40, no: 'En media hora hace 20 km; en una hora entera haría 40.' }, { t: '15 m/s', v: 54 },
      { t: '200 km en 5 h', v: 40, no: '200 repartidos en 5 horas dan 40 km por hora.' }, { t: '1 km en 1 min', v: 60 }, { t: '12 m/s', v: 43.2, no: '12 m/s por 3.6 son 43.2 km/h.' }],
      falta: 'Falta al menos uno: calcula cuántos km haría cada uno en una hora.', ok: 'Para comparar rapideces hay que ponerlas en la misma unidad.' },
      'En km/h son 60, 40, 54, 40, 60 y 43.2: pasan de 50 los de 60, 54 y 60.', 'Pregúntate cuántos kilómetros haría cada uno en una hora completa.'),
    x('md-lanza-carro', 'Calcula cada respuesta y suelta el carro. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un tren hace **150 km** en **2 horas**. ¿A cuántos **km/h** va?', r: 75, paso: 5, max: 120, u: 'km/h', c: '150 \\div 2 = 75 \\text{ km/h}' },
      { q: 'Un carro va a **90 km/h**. ¿Cuántos **m/s** son?', r: 25, paso: 1, max: 40, u: 'm/s', c: '90 \\div 3.6 = 25 \\text{ m/s}' },
      { q: 'Una atleta corre **100 m** en **20 s**. ¿A cuántos **m/s** va?', r: 5, paso: 1, max: 12, u: 'm/s', c: '100 \\div 20 = 5 \\text{ m/s}' }] },
      '$150 \\div 2 = 75$ km/h, $90 \\div 3.6 = 25$ m/s y $100 \\div 20 = 5$ m/s.', 'La rapidez es distancia entre tiempo; entre las dos unidades del carro se usa el número 3.6.'),
  ]);

  // Evaluación: dos preguntas por lección, con juegos que ya se conocen y datos nuevos.
  return mundo('ari-medidas', [l1, l2, l3], [
    ['ari-medidas-1', 'Convierte a la misma unidad antes de repartir.', x('md-balanza-bolsas', 'Equilibra una caja de **1.5 kg** de panela con paquetes de **300 g**.', { total: 1500, bolsa: 300, max: 10, et: '1.5 kg', cada: '300 g', que: 'panela', uno: 'paquete' },
      '$1\\,500 \\div 300 = 5$ paquetes.', 'Escribe la masa de la caja en gramos antes de repartir.')],
    ['ari-medidas-1', 'Cada escalón de la tabla multiplica o divide por 10.', x('md-tabla-punto', 'En la tabla está escrito **4 200 mm**. Corre el punto para leerlo en **metros**.', { n: '4200', de: 'mm', a: 'm', us: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'] },
      '$4\\,200 \\div 1\\,000 = 4.2$ m.', 'El punto queda después de la columna de la unidad pedida.')],
    ['ari-medidas-2', 'Un metro cuadrado son 100 decímetros cuadrados.', x('md-pinta-dm', 'Pinta **0.8 m²** del piso de 1 m² en baldosas de 1 dm².', { m2: '0.8', k: 80 },
      '$0.8 \\cdot 100 = 80$ dm².', 'Un metro cuadrado entero tiene cien baldosas.')],
    ['ari-medidas-2', 'Un decímetro cúbico es un litro.', x('md-tanque-litros', 'El fondo mide 6 dm por 5 dm. Sube el agua hasta tener **210 L**.', { a: 6, b: 5, litros: 210, max: 10 },
      'Cada decímetro son $30$ L y $210 \\div 30 = 7$ dm.', 'Cuenta cuántos litros pone cada capa de un decímetro.')],
    ['ari-medidas-3', 'Cada 60 minutos forman una hora.', x('md-linea-llegada', 'Un vuelo sale a las **13:50** y dura **1 h 25 min**. Pon la bandera en la llegada.', { sale: 830, dura: [1, 25], desde: 780, hasta: 1080 },
      '$13{:}50 + 1$ h son las $14{:}50$; con 25 minutos más, las $15{:}15$.', 'Suma las horas y luego los minutos, cambiando 60 por una hora.')],
    ['ari-medidas-3', 'Distancia a metros, tiempo a segundos y se divide.', x('md-puente-vel', 'Pasa **36 km/h** a metros por segundo.', { v: 36, metas: ['36 000', '3 600', '10'], fichas: ['36 000', '3 600', '10', '7 200', '60', '129.6'],
      mira: ['Cada kilómetro son mil metros.', 'Una hora son 60 · 60 segundos.', 'Divide los metros entre los segundos.'], trampas: { '2:129.6': 'Para pasar a m/s se divide entre 3.6.' }, ok: '36 km/h son 10 m/s.' },
      '$36\\,000 \\div 3\\,600 = 10$ m/s.', 'Cambia las dos unidades por separado y divide.')],
  ]);
})());
;
const COURSES = [COURSE_ALGEBRA];
;
//#archivo js/courses/sin-escribir.js
// Sin escribir (spec 2026-11-17-sin-escribir): ningún ejercicio pide teclear un número. Cada ejercicio `num(...)` de los
// cursos se cambia aquí, al cargar, por un juego: «Arma la cuenta» (el estudiante plantea la operación con fichas y el
// juego la calcula) o «Escala la solución» (elige el paso válido en cada nivel del razonamiento). El enunciado, la
// explicación y la pista del ejercicio original se conservan.
// La tabla va por `lección#posición` (las evaluaciones: `exam-<mundo>#posición`). Si alguien mueve un ejercicio y la
// ficha deja de dar su respuesta, el cambio no se aplica (queda el ejercicio de escribir) y `tests/sin-escribir.test.js` avisa.
//   C('7 * 200000 / 100000', ['1000'])  → Arma la cuenta: una cuenta correcta y las fichas que sobran.
//   E([paso válido, falso, falso], …)   → Escala la solución: un nivel por paso; el válido va primero.

const SIN_ESCRIBIR = (() => {
  const C = (sol, traps = []) => ({ game: 'arma-la-cuenta', sol: sol.split(' '), traps });
  const E = (...levels) => ({ game: 'escala-solucion', levels });
  return {
    // ---------- Álgebra ----------
    'alg-0a#4': C('7 - 2', ['3', '1']),
    'alg-0b#3': C('2 ^ 4', ['1', '6', '8']),
    'exam-conjuntos#3': C('2 ^ 5', ['10', '4']),
    'alg-12b#4': E(['Junta 4 · 25 = 100', 'Junta 4 · 19 = 100', 'Junta 4 · 25 = 29'], ['19 · 100 = 1900', '19 · 100 = 190', '19 + 100 = 119']),
    'alg-12c#3': C('5/6 * 9/10', ['6/5']),
    'exam-numeros#6': C('2.25 - -3.5', ['3.5']),
    'alg-12#3': C('7 * 200000 / 100000', ['1000', '100']),
    'alg-12#4': C('13500 / 5', ['5600', '2']),
    'alg-13c#5': C('476000 / 1.19', ['0.19', '0.81']),
    'exam-razones#6': C('7 * 15 / 2', ['100']),
    'alg-22a#3': C('r ( 64 + 36 )', ['8', '6']),
    'alg-22b#2': C('2 + 4', ['20', '80', '5']),
    'exam-potencias#5': C('( r r 16 ) ^ 3', ['4', '12']),
    'alg-14d#3': C('6 + 2 * 6', ['12', '3']),
    'alg-4a#3': C('-5 * 3 ^ 2 + 30 * 3 + 1', ['6']),
    'alg-4a#4': C('15 * 15', ['30', '2']),
    'alg-73#3': C('ln(30) / ln(4)', ['30', '4']),
    'alg-73#4': C('ln(2) / 0.04', ['2', '4']),
    // ---------- Trigonometría ----------
    'trig-41a#2': C('180 / π', ['360', '2']),
    'trig-41b#2': C('50 * 120 * π / 180', ['360']),
    'trig-1#1': C('10 * 3/5', ['5/3', '4/5']),
    'trig-2#1': C('10 * sen(60°)', ['cos(60°)', 'tan(60°)']),
    'trig-42c#2': C('2000 / sen(30°)', ['cos(30°)', 'tan(30°)']),
    'trig-3#1': C('-12 / r ( 5 ^ 2 + 12 ^ 2 )', ['13', '17']),
    'trig-43b#2': C('360 - 315', ['180', '270']),
    'trig-44a#1': E(['La amplitud es |a|', 'La amplitud es a', 'La amplitud es 2π ÷ |a|'], ['4', '−4', 'π/2']),
    'trig-44b#1': C('π / 4', ['2', '8']),
    'trig-45#2': C('360 - 210', ['180', '30']),
    'trig-45#3': E(['sen θ = 5/6', 'cos θ = 5/6', 'tan θ = 5/6'], ['θ = sen⁻¹(5/6)', 'θ = cos⁻¹(5/6)', 'θ = tan⁻¹(5/6)'], ['θ ≈ 56.4°', 'θ ≈ 33.6°', 'θ ≈ 39.8°']),
    'trig-4#1': C('-1 * r ( 1 + 2 ^ 2 )'),
    'trig-47b#2': E(['1 − cos²x = sen²x', '1 − cos²x = −sen²x'], ['1 + cot²x = csc²x', '1 + cot²x = sec²x'], ['sen²x · csc²x = 1', 'sen²x · csc²x = sen⁴x', 'sen²x · csc²x = 0']),
    'trig-48a#1': C('3/5 * -5/13 + 4/5 * 12/13', ['-4/5', '-12/13']),
    'trig-48b#2': C('2 * 5/13 * -12/13', ['12/13']),
    'trig-49#2': E(['3x = π/4 + kπ', '3x = π/4 + kπ/2'], ['x = π/12 + kπ/3', 'x = π/12 + kπ/6'], ['k = 0, 1, 2: tres soluciones', 'k = 0 a 5: seis soluciones', 'k = 0: una solución']),
    'trig-46a#1': C('10 * sen(45°) / sen(30°)', ['cos(30°)']),
    'trig-46b#1': E(['c² = 5² + 8² − 2·5·8·cos 60°', 'c² = 5² + 8² + 2·5·8·cos 60°', 'c² = 5² + 8² − 2·5·8'], ['c² = 89 − 40 = 49', 'c² = 89 + 40 = 129', 'c² = 89 − 80 = 9'], ['c = √49 = 7', 'c = √129 ≈ 11.36', 'c = √9 = 3']),
    'trig-151#2': C('r ( 6 ^ 2 + 8 ^ 2 )', ['14']),
    'trig-151#3': C('180 + 45', ['360', '90']),
    'trig-152#3': E(['z = √2 cis 135°', 'z = √2 cis 45°', 'z = 2 cis 135°'], ['z⁴ = (√2)⁴ cis (4 · 135°)', 'z⁴ = 4 · √2 cis (135° + 4°)'], ['4 cis 540° = 4 cis 180°', '4 cis 540° = 4 cis 0°'], ['−4', '4']),
    'trig-153#3': C('90 / 3', ['8', '360', '2']),
    // ---------- Cálculo ----------
    'alg-32#4': E(['15 > 5x', '15 < 5x', '−1 > 5x'], ['x < 3', 'x > 3', 'x ≤ 3'], ['mayor entero: 2', 'mayor entero: 3', 'mayor entero: 4']),
    'alg-26c#3': C('75 - 0.4', ['2']),
    'alg-26c#4': C('7 * -2', ['2', '-7', '9', '5']),
    'alg-51#3': C('6 + 8 + r ( 6 * 6 + 8 * 8 )', ['0']),
    'alg-51#4': C('2 * -1 - 4', ['3']),
    'calc-recta#3': C('12 / 3', ['2', '-2']),
    'calc-recta#4': C('-1 / -1/4 + 1', ['1/4']),
    'alg-52#3': C('( -2 ) ^ 2 - 3 * -2'),
    'alg-52#4': C('6 / 2', ['-6', '1']),
    'calc-tipos#3': C('5 - 3', ['11', '1']),
    'calc-tipos#4': C('24 / 2 ^ 3', ['6']),
    'alg-53#3': E(['Primero g: g(1) = 1', 'Primero f: f(1) = 2'], ['Luego f(1) = 1² + 1', 'Luego g(2) = 3 · 2 − 2'], ['2', '4']),
    'alg-53#4': E(['Primero f: f(2) = 5', 'Primero g: g(2) = 4'], ['Luego g(5) = 3 · 5 − 2', 'Luego f(4) = 4² + 1'], ['13', '17']),
    'calc-tramos#3': C('6 + 1.5 * ( 6 - 2 )'),
    'calc-tramos#4': C('5 - 3', ['-5', '7']),
    'alg-61#3': C('3 * 5 - 4', ['2']),
    'alg-61#4': C('1 - 3', ['6']),
    'alg-62#3': C('( 13 + 7 ) / 4'),
    'alg-62#4': C('( 29 - 2 ) ^ 1/3'),
    'calc-1#0': C('3 * 2 + 1'),
    'calc-1#1': E(['(x − 1)(x + 1) ÷ (x − 1)', '(x − 1)² ÷ (x − 1)'], ['x + 1, con x → 1', 'x − 1, con x → 1'], ['2', '0']),
    'calc-2#0': E(['Divide todo entre x²', 'Reemplaza x por ∞ y resta'], ['3 + 1/x²', '3x² + 1'], ['3', '∞']),
    'calc-3#1': C('2 * 3', ['9']),
    'calc-4#1': C('6 * 1 + 2', ['3']),
    'calc-5#1': C('6 / 2', ['-6', '1']),
    // ---------- Física, Cálculo integral, Álgebra lineal ----------
    'fis-1#0': C('20 * 5', ['2']),
    'fis-1#1': C('2 * 6', ['0']),
    'fis-1#2': C('2 * 6 ^ 2 / 2'),
    'fis-2#2': C('r ( 2 * 20 / 10 )'),
    'fis-3#0': C('5 * 3', ['2']),
    'fis-3#2': C('10 * 9.8'),
    'fis-4#1': C('10 * sen(30°)', ['cos(30°)']),
    'fis-5#0': C('2 * 3 ^ 2 / 2'),
    'fis-5#1': C('1 * 10 * 5'),
    'fis-5#2': C('r ( 2 * 10 * 5 )'),
    'int-1#0': C('2 * 4 / 2'),
    'int-2#1': C('3 ^ 3 / 3', ['2']),
    'lin-1#1': C('r ( 3 ^ 2 + 4 ^ 2 )', ['7']),
    'lin-1#2': C('1 * 3 + 2 * 4'),
    'lin-2#1': C('2 * 3 - 1 * 1'),
  };
})();

// Cambia en los cursos cada ejercicio de escribir por su juego. Devuelve cuántos cambió y cuáles no pudo.
function sinEscribir(courses, table = SIN_ESCRIBIR) {
  const out = { done: 0, missing: [], mismatch: [], unused: new Set(Object.keys(table)) };
  const swap = (list, id) => (list || []).forEach((ex, i) => {
    if (!ex || ex.type !== 'input') return;
    const key = `${id}#${i}`, t = table[key];
    if (!t) { out.missing.push(key); return; }
    out.unused.delete(key);
    const { type, answer, tol, prefix, suffix, answerText, ...rest } = ex;
    let params;
    if (t.game === 'arma-la-cuenta') {
      const v = GAMES['arma-la-cuenta']?.evaluate(t.sol), lim = tol ?? 1e-6 * Math.max(1, Math.abs(answer));
      if (!(Math.abs(v - answer) <= lim)) { out.mismatch.push(key); return; }   // la ficha ya no es de este ejercicio: se deja como estaba
      // El juego calcula exacto: vale la cuenta de la ficha, no el redondeo que se aceptaba al escribir (con ese margen
      // pasaban cuentas falsas). La tolerancia vieja solo dice cuántos decimales mostrar.
      const round = { sol: t.sol, traps: t.traps, answer: v, tol: 1e-9 * Math.max(1, Math.abs(v)), ...(tol != null ? { digits: tol } : {}), ...(suffix ? { unit: suffix } : {}) };
      params = { rounds: [round] };
    } else params = { rounds: [{ levels: t.levels }] };
    list[i] = { ...rest, type: 'play', game: t.game, params };
    out.done++;
  });
  for (const c of courses) for (const u of c.units || []) {
    for (const l of u.lessons || []) swap(l.ex, l.id);
    if (u.exam) { const exs = u.exam.items.map(it => it.ex); swap(exs, `exam-${u.world}`); exs.forEach((ex, i) => { u.exam.items[i].ex = ex; }); }
    if (u.boss) swap(u.boss.ex, u.boss.id);
  }
  out.unused = [...out.unused];
  return out;
}
if (typeof COURSES !== 'undefined') {
  const r = sinEscribir(COURSES);
  if ((r.missing.length || r.mismatch.length) && typeof console !== 'undefined') console.warn('sin-escribir: quedan ejercicios de escribir', r.missing, r.mismatch);
}
;
//#archivo js/courses/algebra-taller.js
// Práctica final del curso. Los id de las lecciones, el progreso y los medios se conservan.
(() => {
  const algebra = COURSE_ALGEBRA.units.flatMap(u => u.lessons);
  const lessons = new Map(algebra.map(l => [l.id, l]));
  const tex = s => '$' + s + '$';
  const n = x => +x.toFixed(5);
  const grid = (size, fn) => Array.from({ length: size }, (_, i) => fn(i));
  const pick = (size, fn) => grid(size, i => i).filter(fn);
  const xy = v => tex('(' + v.join(',') + ')');
  const line = (a, b) => x => a * x + b;
  const par = (a, h, k) => x => a * (x - h) ** 2 + k;
  const format = (v, symbol = 'x') => tex(symbol + '=' + n(v));
  const lab = (mode, q, r, hint, explain, motion = false) => play('taller-' + mode, q,
    { rounds: [r], ...(motion ? { motion: true } : {}) },
    explain || hint + ' ' + (r.solution || r.read(r.goal)), { hint, canvasGuide: true, ...(motion ? { motion: true } : {}) });
  const rail = (q, [lo, hi, start, goal, step], read, hint, more = {}) =>
    lab(more.loads ? 'balanza' : 'barra', q, { lo, hi, start, goal, step, read, ...more }, hint, more.explain, more.motion);
  const rect = (q, max, goal, hint, { start = [1, 2], read = ([a, b]) => tex(`${a}\\cdot ${b}=${a * b}`), valid, explain } = {}) =>
    lab('area', q, { max, start, goal, read, valid }, hint, explain);
  const point = (q, bounds, start, goal, curves, hint, more = {}) =>
    lab('plano', q, { bounds, start, goal, curves, read: xy, ...more }, hint, more.explain, more.motion);
  const probe = (q, bounds, start, goal, fn, hint, more = {}) => lab('sonda', q,
    { bounds, start, goal, curves: [fn, ...(more.other || [])],
      read: x => Number.isFinite(fn(x)) ? tex(`f(${x})=${n(fn(x))}`) : `Sin valor en ${x}`,
      ...more }, hint, more.explain, more.motion);
  const dial = (q, values, goal, read, hint, more = {}) =>
    lab('giro', q, { values, goal, start: more.start ?? 0, read: i => read(values[i], i), ...more }, hint, more.explain, more.motion);
  const tiles = (q, cols, values, goal, hint, more = {}) => lab('mosaico', q,
    { tiles: values, cols, start: [], goal, read: v => 'Celdas pintadas · ' + v.length, ...more }, hint, more.explain);
  const groups = (q, regions, values, goal, hint, more = {}) => lab('membrana', q,
    { regions, tiles: values, start: values.map(() => -1), goal,
      read: v => regions.map((label, i) => label + ' ' + v.filter(x => x === i).length).join('  ·  '),
      solution: regions.map((label, i) => label + ' → ' + values.filter((_, j) => goal[j] === i).join(', ')).join(' · '),
      ...more }, hint, more.explain, more.motion);
  const bridges = (q, fractions, den, cards, goal, hint, explain) => lab('puentes', q,
    { fractions: fractions.map(([a, b]) => tex('\\frac{' + a + '}{' + b + '}')), tiles: cards.map(tex), start: [-1, -1], goal,
      read: v => tex(v.map((j, i) => j < 0 ? den[i] : '(' + den[i] + ')(' + cards[j] + ')').join('\\quad | \\quad')),
      solution: explain }, hint, explain);
  function route(q, labels, goal, hint, more = {}) {
    const nodes = [[.5, .07, labels[0]], [.22, .38, labels[1]], [.78, .38, labels[2]],
      [.22, .68, labels[3]], [.78, .68, labels[4]], [.5, .94, labels[5]]];
    const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5]];
    const read = v => v.map(i => labels[i]).join(' → ');
    return lab('trazo', q, { nodes, edges, start: [0], goal: [0, ...goal, 5], minLength: 4, read, ...more }, hint, more.explain, more.motion);
  }
  function tune(id, keep, additions, close) {
    const l = lessons.get(id), previous = l.ex;
    const selected = keep.map(g => {
      const e = previous.find(e => e.game === g);
      if (!e) throw new Error(id + ' no contiene el juego ' + g);
      return { ...e, canvasGuide: true };
    });
    const ending = close || previous.at(-1);
    l.ex = [...selected, ...additions, { ...ending, canvasGuide: true, motion: true }];
  }

  // Teoría de Conjuntos
  tune('alg-0a', ['cumple-notacion', 'tacha-repetidos', 'atrapa-elementos'], [
    groups('Separa las letras de SOL del resto del universo.', ['En SOL', 'Fuera'], ['S', 'M', 'O', 'L', 'R'], [0, 1, 0, 0, 1], 'Cada letra cuenta una vez. Busca las que puedes señalar en SOL.', { explain: 'El conjunto de letras de SOL es $\\{S,O,L\\}$. M y R quedan fuera.' }),
    tiles('Pinta todas las palabras que terminan en «a».', 3, ['mesa', 'sol', 'nube', 'silla', 'papel', 'tiza'], [0, 3, 5], 'Comprueba la última letra de cada palabra.', { read: v => 'Elementos elegidos · ' + v.length, explain: 'Mesa, silla y tiza comparten la propiedad de terminar en «a».' }),
    rail('Ajusta la cardinalidad del conjunto de letras de ARENA.', [0, 7, 1, 4], v => tex('n(A)=' + v), 'Las dos apariciones de A representan el mismo elemento.', { input: v => v + ' elementos', bars: v => [['Letras distintas', v]], explain: '$A=\\{A,R,E,N\\}$ contiene cuatro elementos.' }),
  ]);
  tune('alg-0b', ['arma-conjunto', 'mueve-circulos', 'cubo-partes'], [
    groups('Construye dos conjuntos disjuntos. Pon las vocales en A y las consonantes en B.', ['A', 'B'], ['A', 'R', 'U', 'S', 'I', 'T'], [0, 1, 0, 1, 0, 1], 'Si los conjuntos son disjuntos, ningún elemento puede pertenecer a ambos.', { explain: '$A\\cap B=\\varnothing$. Ninguna letra de A está en B.' }),
    tiles('Pinta dos elementos del conjunto $B=\\{A,C,E\\}$.', 3, ['A', 'b', 'C', 'd', 'E', 'f'], [0, 2], 'Elige dos de las letras mayúsculas. Cualquier pareja de ellas sirve.', { valid: v => v.length === 2 && v.every(i => i % 2 === 0), explain: 'Cualquier pareja tomada de $B=\\{A,C,E\\}$ es un subconjunto de dos elementos.' }),
    rail('Cuenta los subconjuntos de un conjunto con tres elementos, incluido el vacío.', [0, 12, 3, 8], v => tex('n(\\mathcal P(A))=' + v), 'Haz dos elecciones por elemento: incluirlo o dejarlo fuera.', { bars: v => [['Subconjuntos', v]], explain: 'Hay $2^3=8$ combinaciones de incluir o excluir elementos.' }),
  ]);
  tune('alg-0c', ['reparte-venn', 'pinta-venn', 'encuesta-venn'], [
    tiles('Pinta la intersección. M marca múltiplos de 2 y T marca múltiplos de 3.', 4,
      ['2M', '3T', '4M', '6MT', '7', '8M', '9T', '12MT'], [3, 7], 'La intersección conserva cada elemento que cumple las dos condiciones.', { explain: 'Los únicos números que pertenecen a las dos familias de la escena son 6 y 12.' }),
    groups('Construye A menos B. A contiene las letras de CASTOR y B las de CARTA.', ['$A-B$', 'Resto'], ['A', 'S', 'T', 'O', 'R', 'C'], [1, 0, 1, 0, 1, 1], 'Parte de las letras de CASTOR y retira las que también se usan en CARTA.', { explain: '$A-B=\\{S,O\\}$.' }),
    rail('Entre 18 personas, 10 usan bus, 11 usan metro y 6 usan ambos. Ajusta cuántas usan al menos uno.', [0, 18, 7, 15], v => tex('n(B\\cup M)=' + v), 'Entre las dos listas, las seis personas en común aparecen dos veces.', { bars: v => [['Al menos uno', v], ['Ninguno', 18 - v]], explain: '$10+11-6=15$ personas usan al menos uno. Tres no usan ninguno.' }),
  ]);

  // La Recta Real
  tune('alg-11', ['ascensor', 'recta-espejo', 'fuga-de-familia'], [
    point('Marca en el eje horizontal dónde terminas después de avanzar 4 desde −7.', [-8, 8, -2, 2], [0, 0], [-3, 0], [], 'Cada avance es un paso hacia la derecha. Conserva la altura cero.', { explain: '$-7+4=-3$.' }),
    groups('Distribuye los enteros según queden antes o después de cero.', ['Negativos', 'Cero', 'Positivos'], ['$-7$', '$0$', '$4$', '$-3$', '$9$'], [0, 1, 2, 0, 2], 'Usa la posición respecto del cero. El cero queda en su propia región.'),
    rail('Eleva una sonda que parte de la cota −9 hasta la cota 2.', [0, 15, 3, 11], v => tex('(-9)+' + v + '=' + (v - 9)),
      'Cuenta los pasos hasta la cota cero y luego añade los que faltan.', { bars: v => [['Distancia al cero', 9], ['Tramo recorrido', v]] }),
  ]);
  tune('alg-11b', ['pizzeria', 'candado-fraccion', 'pon-la-rayita', 'fuga-de-familia'], [
    tiles('Cubre con un color exactamente tres octavos del tablero.', 4, grid(8, () => ''), [0, 1, 2], 'El tablero tiene ocho partes del mismo tamaño. El numerador cuenta las que se cubren.', { valid: v => v.length === 3, read: v => tex('\\frac{' + v.length + '}{8}'), explain: 'Tres celdas de ocho representan $\\tfrac38$ sin importar su ubicación.' }),
    rect('Construye 18 casillas organizadas en 3 filas iguales.', [9, 6], [6, 3], 'Reparte las 18 unidades entre las tres filas. Cada fila es un tercio del total.', { read: ([a, b]) => tex(a + '\\cdot' + b + '=' + (a * b)) }),
    point('Pon el punto en el eje horizontal donde están $\\tfrac54$ y 1.25.', [0, 2, -1, 1], [.25, 0], [1.25, 0], [], 'Completa primero una unidad de cuatro cuartos. Mira cuánto sobra.', { dx: .25, explain: '$\\tfrac54=1+\\tfrac14=1.25$.' }),
  ]);
  tune('alg-11c', ['cajas-numericas', 'lupa-densidad', 'ubica-en-recta', 'compas-raiz', 'acorrala-raiz'], [
    dial('Gira hasta una marca situada entre $\\sqrt{19}$ y $\\sqrt{27}$.', [3, 4, 5, 6, 7, 8], 2, v => tex(v + '^2=' + v * v), 'Eleva al cuadrado las marcas positivas para compararlas con 19 y 27.', { explain: '$19<25<27$, de modo que $5$ queda entre las dos raíces.' }),
    point('Busca en el eje horizontal un racional estrictamente entre 1.41 y 1.42.', [1.405, 1.425, -1, 1], [1.405, 0], [1.415, 0], [], 'Mira las milésimas que hay entre las dos centésimas dadas.', { dx: .001, valid: ([x, y]) => y === 0 && x > 1.41 && x < 1.42, explain: '$1.415$ es una de varias opciones racionales dentro del intervalo.' }),
  ]);
  tune('alg-12b', ['corta-rectangulo', 'inversos-gemelos'], [
    rect('Reagrupa el área de $4(2+3)$ en dos filas iguales.', [10, 6], [10, 2], 'La distributiva conserva las 20 unidades de área. Cambia la forma sin cambiar la cantidad.'),
    rail('Iguala $4(3+x)$ con 32.', [0, 9, 2, 5], x => tex('4(3+' + x + ')=' + (4 * (3 + x))), 'Divide 32 entre los cuatro grupos y mira qué parte de cada grupo ya está fija.', { loads: x => [4 * (3 + x), 32] }),
    tiles('Pinta el rectángulo de 3 filas que forman las columnas B, C y D.', 5, grid(15, i => 'ABCDE'[i % 5]), [1, 2, 3, 6, 7, 8, 11, 12, 13], 'El área de cada columna suma lo mismo. Tres columnas por tres filas forman nueve celdas.', { read: v => tex('A=' + v.length), explain: 'Puedes repartir el cálculo como $3(1+2)=3+6=9$.' }),
    route('Desde 1, recorre las estaciones aplicando primero ×4 y después +3.', ['1', '4', '5', '7', '8', 'fin'], [1, 3], 'Multiplica primero lo que hay en la estación de salida. Suma después.'),
  ], probe('Lleva la sonda al valor que deja $3x+12$ en cero y suéltala.', [-7, 6, -10, 32], 1, -4, line(3, 12), 'Busca el opuesto aditivo de 12 antes de dividir entre 3.', { motion: true }));
  tune('alg-12c', ['arma-producto', 'cancela-balanza'], [
    rail('Mueve el contrapeso hasta que $(-3)x$ sea 18.', [-8, 8, 2, -6], x => tex('(-3)(' + x + ')=' + (-3 * x)), 'Con un factor negativo, ¿qué signo necesita el otro para que el producto sea positivo?', { loads: x => [-3 * x, 18] }),
    point('Representa en el eje horizontal el resultado de $-3-(-5)$.', [-7, 7, -3, 3], [0, 0], [2, 0], [], 'Restar un negativo equivale a sumar su opuesto.'),
    tiles('Pinta los productos de signo negativo.', 3, ['$(-2)(-5)$', '$3(-4)$', '$(-7)2$', '$2(6)$', '$0(-4)$', '$(-6)(-1)$'], [1, 2], 'Un producto de dos factores distintos de cero es negativo cuando exactamente uno de ellos lo es.', { explain: 'Los productos negativos son $3(-4)$ y $(-7)2$.' }),
    groups('Lleva cada cociente a la región de su signo.', ['$+$', '$-$'], ['$8/2$', '$-6/3$', '$-9/-3$', '$9/-3$'], [0, 1, 0, 1], 'Los signos iguales dan cociente positivo. Los distintos dan negativo.'),
  ], route('Traza la ruta que aplica ×(−2) dos veces desde 3. Suelta para recorrerla.', ['3', '6', '$-6$', '$-12$', '12', 'fin'], [2, 4], 'Cada multiplicación por un negativo invierte el signo.', { motion: true, explain: '$3\\to -6\\to12$.' }));
  tune('alg-12d', ['tren-ordenado', 'dobla-la-recta', 'distancia-justa', 'dibuja-intervalo'], [
    point('En el eje horizontal, marca el punto a cuatro unidades de −2 que queda a su izquierda.', [-8, 8, -2, 2], [0, 0], [-6, 0], [], 'La distancia admite dos direcciones. La consigna fija la que necesitas.', { marks: [[-2, 0]], explain: '$|-6-(-2)|=4$ y $-6<-2$.' }),
    rail('Iguala la distancia de $x$ a 3 con la distancia de $x$ a −5.', [-8, 8, 2, -1], x => tex('|' + x + '-3|=' + Math.abs(x - 3) + '\\quad |' + x + '+5|=' + Math.abs(x + 5)), 'El punto medio de dos marcas queda a la misma distancia de ambas.', { loads: x => [Math.abs(x - 3), Math.abs(x + 5)] }),
  ]);

  // Escalas y Proporciones
  tune('alg-12', ['limonada', 'estira-foto'], [
    rect('Haz un panel de 12 celdas cuyo ancho sea tres veces su alto.', [10, 5], [6, 2], 'Si cada fila es tres veces el alto, prueba con alturas pequeñas y compara las áreas.', { read: ([a, b]) => tex(a + ':' + b + '\\qquad A=' + a * b) }),
    tiles('Pinta exactamente dos celdas por cada tres que dejes sin pintar.', 5, grid(10, () => ''), [0, 1, 2, 3], 'Una copia de la razón ocupa cinco celdas. El tablero admite dos copias.', { valid: v => v.length === 4, read: v => tex(v.length + ':' + (10 - v.length)), explain: '$4:6$ y $2:3$ representan la misma razón.' }),
    point('Coloca en el plano una mezcla de 9 vasos con razón limón a agua de 1:2. El eje horizontal mide limón.', [0, 9, 0, 9], [1, 2], [3, 6], [line(2, 0)], 'Cada grupo completo tiene un vaso de limón y dos de agua.', { read: ([x, y]) => tex(x + ':' + y + '\\qquad ' + x + '+' + y + '=' + (x + y)) }),
    rail('Ajusta el número de tandas para servir 20 porciones, con 5 por tanda.', [0, 8, 1, 4], x => tex('5\\cdot' + x + '=' + 5 * x), 'Cada tanda añade el mismo volumen.', { bars: x => [['Porciones servidas', 5 * x]], scale: 40 }),
  ], dial('Ajusta el brazo de la válvula para servir 15 medidas en razón jarabe a agua de 2:3. Suelta para verter.', [0, 1, 2, 3, 4, 5], 3,
    k => tex(2 * k + ':' + 3 * k + '\\qquad V=' + 5 * k), 'Una vuelta a otra marca selecciona cuántos lotes de cinco medidas sirves.', { motion: true }));
  tune('alg-12e', ['balanza-proporcion', 'sombra-arbol', 'cuadrado-media', 'duplica-magnitud', 'grafica-relacion', 'reparto'], [],
    lab('fraccion', 'Ajusta la segunda cinta hasta representar la misma fracción que la primera.',
      { parts: 5, filled: 3, lo: 0, hi: 10, start: 2, goal: 6, read: v => tex('\\frac35\\qquad\\frac{' + v + '}{10}') },
      'Cada quinto ocupa exactamente dos décimos. Compara las dos longitudes.', '$\\frac35=\\frac6{10}$.', true));
  tune('alg-12f', ['arma-regla', 'bascula', 'la-obra', 'engranajes'], [
    probe('Tres bombas llenan un tanque en 20 minutos. Sitúa la sonda en cinco bombas para leer el tiempo.', [1, 8, 0, 30], 3, 5, x => 60 / x,
      'Duplica el número de bombas y el tiempo se reduce a la mitad. El producto se conserva.',
      { read: x => tex('t=' + (60 % x ? '\\frac{60}{' + x + '}' : 60 / x) + '\\ \\mathrm{min}'), explain: 'Con cinco bombas tarda $60/5=12$ minutos.' }),
    rect('Ocho personas hacen un trabajo en seis turnos. Organiza la misma carga en cuatro turnos.', [14, 8], [12, 4], 'Conserva las 48 unidades persona-turno. Déjalas en cuatro filas.', { explain: 'Se necesitan $48/4=12$ personas a ese ritmo.' }),
  ]);
  tune('alg-13', ['cuadricula-cien', 'rueda-porcentaje', 'cruz-porcentaje', 'mezcla'], [
    rect('Forma 20 casillas en 5 filas. La primera fila será exactamente el 20 % del rectángulo.', [8, 7], [4, 5], 'Cinco filas iguales hacen que cada fila sea la quinta parte.', { read: ([x, y]) => tex(x + '\\cdot' + y + '=' + x * y + '\\qquad \\frac{1}{' + y + '}') }),
    point('Marca la compra de 80 mil pesos con un ahorro del 30 %. El eje horizontal es el precio, el vertical es el ahorro.', [0, 100, 0, 40], [20, 6], [80, 24], [line(.3, 0)], 'Por cada diez mil pesos de precio ahorras tres mil.', { dx: 10, dy: 1 }),
  ], rail('Desliza la banda del precio para cobrar el 35 % de $80 mil. Suelta para aplicar el cobro.', [0, 100, 15, 35, 5],
    p => tex('\\frac{' + p + '}{100}\\cdot 80=' + n(.8 * p)), 'El precio completo representa el 100 %. Busca qué parte del total te piden cobrar.',
    { input: p => p + ' %', bars: p => [['Precio completo', 80], ['Cobro · ' + n(.8 * p) + ' mil', .8 * p]], scale: 80, motion: true }));
  tune('alg-13c', ['estira-barra', 'etiqueta-rebaja', 'bodegas'], [
    rail('Halla el descuento para que 150 mil pesos se conviertan en 120 mil.', [0, 50, 10, 20, 5], p => tex('150(1-' + p + '/100)=' + n(150 * (1 - p / 100))), 'Compara el ahorro con los 150 mil iniciales.', { input: p => p + ' %', bars: p => [['Antes', 150], ['Después', 150 * (1 - p / 100)]], scale: 150 }),
    tiles('Un artículo pierde una cuarta parte de su valor. Pinta el valor que conserva.', 4, grid(12, () => ''), grid(9, i => i), 'El descuento ocupa una de cuatro partes iguales. Pinta las restantes.', { valid: v => v.length === 9, read: v => tex('100\\%\\cdot\\frac{' + v.length + '}{12}=' + n(v.length * 100 / 12) + '\\%'), explain: 'Conserva el 75 % del valor inicial.' }),
    point('Marca en la gráfica la pareja de precios antes y después de aumentar 25 % a 48 mil pesos.', [0, 80, 0, 100], [16, 20], [48, 60], [line(1.25, 0)], 'El precio original sigue allí y se suma una cuarta parte.', { dx: 4, dy: 5 }),
  ], lab('recibo', 'Recorta el precio de 72 mil para que vuelva a 60 mil.',
    { price: 72, lo: 0, hi: 12, start: 0, goal: 2, read: v => tex('72\\cdot\\frac{' + (12 - v) + '}{12}=' + (72 - 6 * v)) },
    'La rebaja se mide sobre 72. Cada división de la banda descuenta seis mil.',
    'La rebaja exacta es $\\tfrac16$ del precio vigente, es decir, $16\\tfrac23\\%$.', true));
  tune('alg-13d', ['cascada', 'mejor-oferta', 'rebote', 'dos-etapas'], [
    rail('Después de un aumento del 25 %, ajusta el descuento que devuelve un precio al valor inicial.', [0, 50, 10, 20, 5],
      p => tex('1.25(1-' + p + '/100)=' + n(1.25 * (1 - p / 100))), 'El descuento se aplica sobre un total mayor que el original.', { input: v => v + ' %', loads: v => [1.25 * (1 - v / 100), 1] }),
    point('Marca el par de precios de un artículo de 50 mil tras descuentos del 10 % y del 20 %.', [0, 70, 0, 70], [20, 14], [50, 36], [line(.72, 0)], 'Multiplica los factores de lo que queda: 90 % y 80 %.', { dx: 2, dy: 1 }),
  ], lab('cascada', 'Aplica a 100 mil una rebaja del 30 % y luego un aumento del 20 %.',
    { price: 100, start: [0, 0], goal: [-30, 20], read: ([a, b]) => tex('100(' + (1 + a / 100) + ')(' + (1 + b / 100) + ')=' + n(100 * (1 + a / 100) * (1 + b / 100))) },
    'El segundo porcentaje se calcula sobre el resultado de la primera etapa.', 'Primero quedan 70 mil. Al aumentar ese valor un 20 %, quedan 84 mil.', true));

  // Exponentes y Radicales
  tune('alg-21a', ['arbol-potencia', 'torre-producto', 'pares-negativos'], [
    rail('Ajusta el exponente de base 3 para producir 243.', [0, 6, 1, 5], x => tex('3^{' + x + '}=' + 3 ** x), 'Cada paso multiplica otra vez por 3.', { bars: x => [['Cantidad producida', 3 ** x]], scale: 3 ** 6 }),
    tiles('Identifica las potencias de base negativa que dan un valor positivo.', 3, ['$(-3)^2$', '$(-3)^3$', '$(-2)^4$', '$(-2)^5$', '$(-5)^6$', '$(-5)^7$'], [0, 2, 4], 'Agrupa los signos negativos en pares. Cuando sobra uno, el resultado queda negativo.', { explain: 'Los exponentes 2, 4 y 6 forman pares completos de signos.' }),
    dial('Gira al exponente que produce $\\tfrac{1}{8}$ con base 2.', [-4, -3, -2, -1, 0, 1], 1, v => tex('2^{' + v + '}=' + n(2 ** v)), 'Un exponente negativo da el recíproco de la potencia con exponente positivo.'),
  ]);
  tune('alg-21b', ['cuenta-factores', 'cambia-de-piso', 'salta-la-coma'], [
    rail('Ajusta el exponente de $2^x$ para que $2^5\\cdot 2^x=2^9$.', [-5, 7, 1, 4], x => tex('2^5\\cdot2^{' + x + '}=2^{' + (5 + x) + '}'), 'Al unir las dos cadenas se cuentan juntos todos los factores.'),
    rect('Representa los factores de $(a^4)^3$ como tres filas iguales de factores $a$.', [7, 6], [4, 3], 'Cada fila representa una copia completa de $a^4$.', { read: ([x, y]) => tex('(a^{' + x + '})^{' + y + '}=a^{' + x * y + '}') }),
    groups('Distribuye las potencias según el signo de su exponente tras simplificarlas.', ['Negativo', 'Cero', 'Positivo'], ['$a^2/a^5$', '$a^2a^3$', '$a^4/a^4$', '$(a^{-1})^3$'], [0, 2, 1, 0],
      'En un cociente de la misma base, elimina los factores que están en ambos lados.', { explain: 'Los exponentes finales son −3, 5, 0 y −3, respectivamente.' }),
  ], lab('factores', 'Simplifica $a^6/a^3$ arrastrando los factores de abajo sobre sus copias de arriba.',
    { top: 6, bottom: 3, factor: '$a$', start: 0, goal: 3,
      read: k => tex('\\frac{a^{' + (6 - k) + '}}{a^{' + (3 - k) + '}}' + (k === 3 ? '=a^3' : '')) },
    'Cada pareja cancelada reduce en uno los dos exponentes.', '$a^6/a^3=a^{6-3}=a^3$ para $a\\ne0$.', true));
  tune('alg-22a', ['lado-del-cuadrado', 'reparte-factores'], [
    rail('Mueve el lado del cuadrado hasta que su área sea 49.', [0, 10, 3, 7], x => tex(x + '^2=' + x * x), 'La raíz cuadrada principal mide una longitud y es no negativa.', { loads: x => [x * x, 49] }),
    groups('Agrupa los radicandos según si tienen raíz cuadrada entera.', ['Entera', 'No entera'], ['16', '18', '25', '27', '36', '38'], [0, 1, 0, 1, 0, 1], 'Busca los números que aparecen al cuadrar un entero.', { explain: '$16=4^2$, $25=5^2$ y $36=6^2$.' }),
    probe('Mueve la sonda de $x^3$ hasta la altura −27.', [-4, 4, -30, 30], 2, -3, x => x ** 3, 'Una potencia impar conserva el signo de la base.'),
    dial('Ajusta el exponente de 64 que equivale a sacar la raíz cúbica y luego elevar al cuadrado.', ['$0$', '$1/3$', '$1/2$', '$2/3$', '$3/2$', '$2$'], 3,
      (v, i) => tex('64^{' + ['0', '1/3', '1/2', '2/3', '3/2', '2'][i] + '}=' + n(64 ** [0, 1 / 3, 1 / 2, 2 / 3, 3 / 2, 2][i])), 'El índice de la raíz queda en el denominador y la potencia en el numerador.'),
  ]);
  tune('alg-22b', ['saca-del-radical', 'parte-baldosa', 'tabla-conjugado'], [
    groups('Agrupa las longitudes radicales por su parte irracional simplificada.', ['$\\sqrt2$', '$\\sqrt3$'],
      ['$\\sqrt8$', '$\\sqrt{12}$', '$\\sqrt{18}$', '$\\sqrt{27}$'], [0, 1, 0, 1], 'Separa primero un factor cuadrado perfecto de cada radicando.', { explain: '$2\\sqrt2,2\\sqrt3,3\\sqrt2,3\\sqrt3$.' }),
    rect('Construye una baldosa de área 24 con base cuadrada perfecta 4.', [8, 8], [4, 6], 'Extraer la raíz de 4 solo deja el otro factor dentro del radical.',
      { read: ([a, b]) => tex('\\sqrt{' + (a * b) + '}=\\sqrt{' + a + '}\\sqrt{' + b + '}'), explain: '$\\sqrt{24}=2\\sqrt6$.' }),
    rail('Ajusta el multiplicador entero de $\\sqrt3$ para igualar $\\sqrt{75}$.', [1, 9, 2, 5], x => tex('(' + x + '\\sqrt3)^2=' + 3 * x * x), 'Busca el cuadrado perfecto que acompaña al 3 dentro de 75.', { loads: x => [3 * x * x, 75], explain: '$\\sqrt{75}=5\\sqrt3$.' }),
  ]);

  // Sucesiones y Series
  tune('alg-14', ['pisa-huellas', 'escalera-aritmetica', 'rellena-medios', 'cuenta-saltos'], [
    point('Ubica el quinto término de la secuencia 4, 7, 10, … . El eje horizontal es el índice.', [0, 7, 0, 25], [1, 4], [5, 16], [line(3, 1)], 'Desde la primera posición hasta la quinta hay cuatro saltos.'),
    rail('Ajusta la diferencia para que una progresión que empieza en 24 tenga cuarto término 9.', [-8, 6, 1, -5], d => tex('a_4=24+3(' + d + ')=' + (24 + 3 * d)), 'Hay tres saltos y el total disminuye 15 unidades.', { bars: d => [['Primer término', 24], ['Cuarto término', 24 + 3 * d]], scale: 42 }),
  ]);
  tune('alg-14b', ['dos-escaleras', 'parejas-gauss', 'suma-filas'], [
    rect('Construye el rectángulo formado por dos escaleras de cinco peldaños, con extremos 4 y 12.', [7, 18], [5, 16], 'Los extremos de las escaleras se emparejan para producir la altura de cada columna.', { explain: 'El rectángulo tiene cinco columnas de altura 16. Cada escalera tiene área 40.' }),
    rail('Ajusta el número de términos de 3, 6, 9, … cuya suma sea 63.', [1, 10, 3, 6], x => tex('S_{' + x + '}=' + (3 * x * (x + 1) / 2)), 'La suma es la media del primer y último término por el número de términos.', { bars: x => [['Suma', 3 * x * (x + 1) / 2]], scale: 165 }),
    tiles('Pinta las parejas que permiten sumar 5, 8, 11, 14, 17 por los extremos.', 3, ['$5+17$', '$5+14$', '$8+14$', '$8+17$', '$11+11$', '$11+14$'], [0, 2, 4],
      'Cada término emparejado con su reflejo en la lista suma lo mismo. El central se empareja consigo al duplicar la lista.', { explain: 'Las parejas valen 22. Para calcular una sola suma, divides en dos la suma de la lista duplicada.' }),
  ]);
  tune('alg-14c', ['rebota-pelota', 'torre-producto', 'rellena-medios'], [
    probe('Una pelota parte de 64 cm y conserva la mitad de la altura en cada rebote. Busca cuándo queda en 8 cm.', [0, 6, 0, 64], 1, 3, x => 64 * .5 ** x,
      'Cada rebote multiplica la altura anterior por la misma razón.'),
    dial('Gira a la razón que transforma 5 en 20 después de dos pasos.', ['$1/2$', '$1$', '$2$', '$3$', '$4$', '$5$'], 2,
      (_, i) => tex('a_3=' + n(5 * [.5, 1, 2, 3, 4, 5][i] ** 2)), 'La misma razón debe aplicarse dos veces para que el resultado se cuadruplique.'),
    point('Ubica el cuarto término de 3, 6, 12, … en el plano índice–valor.', [0, 6, 0, 32], [1, 3], [4, 24], [x => 3 * 2 ** (x - 1)], 'Al pasar del índice 1 al 4 aplicas tres veces la razón.', { dy: 1 }),
  ]);
  tune('alg-14d', ['resta-corrida', 'limite-serie'], [
    tiles('En un mosaico de 16 celdas pinta lo que cubren las tres primeras capas: mitad, cuarto y octavo.', 4, grid(16, () => ''), grid(14, i => i), 'Parte de la mitad. Cada nueva contribución ocupa la mitad de la anterior.', { valid: v => v.length === 14, read: v => tex('\\frac{' + v.length + '}{16}'), explain: '$\\frac12+\\frac14+\\frac18=\\frac{14}{16}$.' }),
    rail('Ajusta cuántos términos de $12+6+3+\\cdots$ suman 21.', [1, 8, 1, 3], x => tex('S_{' + x + '}=' + n(24 * (1 - .5 ** x))), 'Al agregar un término, se suma la mitad del último que ya tienes.', { bars: x => [['Suma acumulada', 24 * (1 - .5 ** x)], ['Distancia a 24', 24 * .5 ** x]], scale: 24 }),
    point('Ubica el punto que muestra cuánto falta para 2 después de sumar $1+\\tfrac12+\\tfrac14$. El eje horizontal cuenta términos.', [0, 6, 0, 2], [1, 1], [3, .25], [x => 2 * .5 ** x], 'Resta la suma parcial al límite. La distancia restante va disminuyendo.', { dy: .125 }),
    dial('Ajusta la razón de una serie geométrica cuyo primer término es 8 y cuya suma infinita es 16.', ['$0$', '$1/4$', '$1/3$', '$1/2$', '$3/4$', '$7/8$'], 3,
      (_, i) => tex('S_\\infty=' + n(8 / (1 - [0, .25, 1 / 3, .5, .75, .875][i]))), 'Si la suma es el doble del primer término, compara cuánto queda al quitar la primera contribución.'),
  ]);
  tune('alg-15', ['arma-sigma', 'parte-sigma', 'suma-filas', 'torre-producto'], [
    groups('Lleva a la región de suma los términos que intervienen en $\\sum_{k=2}^{4}(2k+1)$.', ['Suma', 'Fuera'], ['3', '5', '7', '9', '11'], [1, 0, 0, 0, 1],
      'Los índices de 2 a 4 se incluyen en ambos extremos.', { explain: 'Los términos son 5, 7 y 9. El total es 21.' }),
    rail('Ajusta el último índice para que $\\prod_{k=2}^{m}k=120$.', [2, 7, 3, 5],
      m => tex('\\prod_{k=2}^{' + m + '}k=' + grid(m - 1, i => i + 2).reduce((a, b) => a * b, 1)), 'Cada nuevo índice aporta un factor y el producto anterior se conserva como factor parcial.'),
  ]);

  // Álgebra de Polinomios
  tune('alg-23a', [], [
    groups('Agrupa los términos por su grado para ver cuáles se pueden sumar.', ['$x^2$', '$x$', 'Constante'],
      ['$-5x$', '$7$', '$-x^2$', '$4x^2$', '$3x$', '$-2$'], [1, 2, 0, 0, 1, 2], 'El coeficiente puede variar. Los términos semejantes conservan la misma potencia de x.'),
    tiles('En la expresión $7x^5-5x^5-2x^5+4x^2+x-3$, pinta los términos de grado 5 que se cancelan.', 3,
      ['$7x^5$', '$-5x^5$', '$-2x^5$', '$4x^2$', '$x$', '$-3$'], [0, 1, 2], 'Suma los coeficientes de la potencia mayor antes de leer el grado.', { explain: 'Los términos de grado 5 suman cero. El polinomio resultante tiene grado 2.' }),
    probe('Evalúa $2x^2-x+3$ en $x=-2$ con la sonda.', [-4, 4, 0, 32], 1, -2, x => 2 * x ** 2 - x + 3, 'Sustituye el número negativo entre paréntesis antes de elevarlo.'),
    rail('Ajusta $k$ para que $kx^3-6x^3+2x^2$ tenga grado 2.', [0, 10, 2, 6], x => tex('(' + (x - 6) + ')x^3+2x^2'),
      'El grado baja cuando el coeficiente del término cúbico se vuelve cero.'),
    rect('Construye la malla de cruces al multiplicar un polinomio de tres términos por uno de cuatro.', [6, 6], [4, 3],
      'Cada término de un polinomio se multiplica por cada término del otro.', { valid: ([a, b]) => a * b === 12 && Math.min(a, b) === 3, explain: 'Se calculan 12 productos antes de reunir términos semejantes.' }),
    point('Marca el intercepto vertical de $x^2+2x-3$.', [-5, 5, -6, 10], [1, 0], [0, -3], [x => x * x + 2 * x - 3],
      'En el eje vertical, la entrada es cero y solo queda el término constante.'),
  ]);
  tune('alg-3', ['bloques-area'], [
    rect('Arma el cuadrado que representa $(3+4)^2$.', [9, 9], [7, 7], 'El lado tiene las dos partes juntas. El cuadrado incluye también los dos rectángulos mixtos.',
      { explain: '$7^2=3^2+2\\cdot3\\cdot4+4^2=49$.' }),
    rail('Equilibra $(x+3)^2$ con $x^2+6x+9$ y llévalos juntos a 64.', [0, 8, 1, 5],
      x => tex('(' + x + '+3)^2=' + (x + 3) ** 2), 'La expansión da el mismo valor para todo x. Busca primero qué lado positivo tiene área 64.',
      { loads: x => [(x + 3) ** 2, 64], explain: 'El lado mide 8. Por eso $x=5$ y ambas escrituras valen 64.' }),
    tiles('Pinta las piezas que quedan al repartir $(x+3)(x-3)$.', 2, ['$x^2$', '$3x$', '$-3x$', '$-9$'], [0, 3],
      'Los dos productos mixtos tienen el mismo tamaño y signos opuestos.', { explain: 'Se cancelan $3x$ y $-3x$. Queda $x^2-9$.' }),
    probe('Usa la sonda de $(x-4)^2$ para encontrar dónde vale cero.', [-1, 8, 0, 30], 1, 4, par(1, 4, 0),
      'Un cuadrado es cero cuando la cantidad que se eleva es cero.'),
    groups('Separa por tipo las piezas del área de $(x+2)(x+5)$.', ['$x^2$', 'Término lineal', 'Constante'],
      ['$x^2$', '$2x$', '$5x$', '$10$'], [0, 1, 1, 2], 'Las bandas mixtas llevan una sola x y se pueden juntar.', { explain: 'El área total es $x^2+7x+10$.' }),
  ]);
  tune('alg-24c', [], [
    rail('Ajusta el coeficiente central en $(a+b)^4$.', [0, 10, 2, 6], v => tex(v + 'a^2b^2'),
      'Cuenta cuántas formas hay de escoger dos de los cuatro factores para tomar b.', { bars: v => [['Término central', v]] }),
    tiles('Para obtener $a^2b^3$ en $(a+b)^5$, pinta tres factores de los que tomas $b$.', 5,
      ['1', '2', '3', '4', '5'], [0, 2, 4], 'Cada casilla pintada representa un factor del que tomas b.', { valid: v => v.length === 3,
        read: v => tex('a^{' + (5 - v.length) + '}b^{' + v.length + '}'), explain: 'Hay $\\binom53=10$ maneras de pintar tres de las cinco posiciones.' }),
    groups('Agrupa los términos de $(a-b)^4$ según el signo de su coeficiente.', ['Positivos', 'Negativos'],
      ['$a^4$', '$a^3b$', '$a^2b^2$', '$ab^3$', '$b^4$'], [0, 1, 0, 1, 0], 'Cada b viene de elegir un factor −b. Cuenta cuántos signos negativos se multiplican.'),
    rect('En $(a+b)^3$ dibuja tres columnas con dos opciones por columna.', [6, 6], [3, 2],
      'Cada columna representa un factor, y sus dos celdas son las opciones a y b.', { read: ([x, y]) => tex(y + '^{' + x + '}=' + y ** x), explain: 'Hay 8 productos antes de reunirlos en los términos de la expansión.' }),
    dial('Gira hasta el exponente de b del término con coeficiente 5 que tiene menor exponente de a en $(a+b)^5$.', [0, 1, 2, 3, 4, 5], 4,
      (k, i) => tex([1, 5, 10, 10, 5, 1][i] + 'a^{' + (5 - k) + '}b^{' + k + '}'), 'Hay dos coeficientes 5. Compara en cuál el exponente de a queda más pequeño.'),
    route('Sigue la potencia de a al avanzar dos términos desde el primer término de $(a+b)^5$.', ['5', '4', '6', '3', '2', 'fin'], [1, 3],
      'En cada paso, cambias una elección de a por una de b.'),
  ]);
  tune('alg-24b', ['bloques-area', 'completa-cuadrado'], [
    rect('Encuentra dos factores positivos de 24 que sumen 11.', [12, 10], [8, 3],
      'El área representa el producto y la suma de los dos lados representa el término lineal.', { valid: ([a, b]) => a * b === 24 && a + b === 11,
        read: ([a, b]) => tex('u+v=' + (a + b) + '\\quad uv=' + a * b), explain: '$x^2+11x+24=(x+3)(x+8)$.' }),
    rail('Ajusta el factor común de $18x^3+12x^2$ para que el factor restante tenga coeficientes 3 y 2.', [1, 18, 3, 6],
      v => tex(v + 'x^2\\left(\\frac{18}{' + v + '}x+\\frac{12}{' + v + '}\\right)'), 'El número debe dividir ambos coeficientes. Usa además la menor potencia común de x.'),
    probe('Encuentra el cero negativo de $x^2-25$ sobre la curva.', [-7, 7, -27, 26], 1, -5, x => x * x - 25,
      'Factoriza como diferencia de cuadrados. Busca el cruce que está a la izquierda del origen.'),
    groups('Separa los factores de $x^2+x-20$ de las otras expresiones.', ['Factores', 'Fuera'], ['$x+5$', '$x-4$', '$x+4$', '$x-5$'], [0, 0, 1, 1],
      'Los dos números deben sumar 1 y multiplicar −20.', { explain: '$x^2+x-20=(x+5)(x-4)$.' }),
  ]);

  // Parábolas y Complejos
  tune('alg-23c', [], [
    point('Arrastra el punto hasta representar $-3+2i$.', [-5, 5, -5, 5], [1, 1], [-3, 2], [],
      'El eje horizontal mide la parte real y el vertical la parte imaginaria.'),
    dial('Gira el brazo desde $i^0$ hasta la quinta multiplicación por $i$.', [0, 1, 2, 3, 4, 5, 6, 7], 5,
      k => tex('i^{' + k + '}=' + ['1', 'i', '-1', '-i'][k % 4]), 'Cada paso multiplica por i. Cuatro pasos completan una vuelta.'),
    rail('Ajusta la parte imaginaria de $3+bi$ hasta que el módulo sea 5. Usa un b positivo.', [0, 7, 2, 4],
      b => tex('|3+' + b + 'i|=\\sqrt{' + (9 + b * b) + '}'), 'Las partes real e imaginaria son catetos de un triángulo rectángulo.',
      { bars: b => [['Cuadrado de la parte real', 9], ['Cuadrado de la parte imaginaria', b * b]], scale: 49 }),
    groups('Mueve cada complejo a su lado del eje real.', ['Arriba', 'Abajo', 'En el eje'], ['$5-2i$', '$-i$', '$2i$', '$-3$', '$2+i$'],
      [1, 1, 0, 2, 0], 'Solo el coeficiente de i decide la altura.'),
    tiles('Pinta las operaciones que dejan un número real.', 2, ['$i^2$', '$i^3$', '$(2+i)(2-i)$', '$2+i$'], [0, 2],
      'Busca productos de conjugados y potencias pares de i.', { explain: '$i^2=-1$ y $(2+i)(2-i)=5$ son reales.' }),
    route('Parte de $1+i$ y multiplica por i dos veces.', ['$1+i$', '$-1+i$', '$1-i$', '$-1-i$', '$1+i$', 'fin'], [1, 3],
      'Multiplicar por i gira el vector 90° en sentido antihorario.'),
  ]);
  tune('alg-1', ['balanza-exponencial'], [
    rail('Quita la misma cantidad a ambos lados de $3x+7=19$ hasta aislar $3x$.', [0, 14, 0, 7],
      v => tex('3x+' + (7 - v) + '=' + (19 - v)), 'El 7 debe quedar en cero y los dos miembros deben recibir el mismo cambio.', { explain: 'Quitar 7 deja $3x=12$ y luego $x=4$.' }),
    rect('Construye tres filas de fichas iguales para representar $3x=21$.', [10, 7], [7, 3],
      'El total se reparte en tres filas iguales. La fila representa una copia de x.', { explain: '$x=7$.' }),
    point('Coloca el punto donde $y=2x-1$ y $y=7$ tienen el mismo valor.', [-4, 8, -5, 12], [1, 1], [4, 7], [line(2, -1), line(0, 7)],
      'El punto de intersección debe tener la misma altura en las dos rectas.'),
    tiles('Pinta las ecuaciones cuyo único valor solución sea 3.', 2, ['$2x=6$', '$x+2=6$', '$5x-7=8$', '$3x=12$'], [0, 2],
      'Sustituye x por 3 y compara los miembros de cada igualdad.', { explain: 'Tres cumple $2x=6$ y $5x-7=8$.' }),
    route('Traza las cantidades correctas al resolver $4x-5=23$: primero elimina el −5 y luego despeja.', ['23', '$4x=28$', '$4x=18$', '$x=7$', '$x=4$', 'fin'],
      [1, 3], 'Suma 5 a ambos lados. Después divide ambos lados entre 4.'),
  ]);
  tune('alg-4a', ['completa-cuadrado', 'mueve-parabola'], [
    point('Marca el vértice de $y=2(x+1)^2-3$.', [-5, 5, -6, 12], [1, 2], [-1, -3], [par(2, -1, -3)],
      'El vértice aparece donde se anula la parte al cuadrado.'),
    probe('Busca en $f(x)=-(x-2)^2+7$ el máximo de la altura.', [-3, 7, -11, 9], -1, 2, par(-1, 2, 7), 'El término cuadrático se resta. La altura es mayor cuando ese término es cero.'),
    rail('Ajusta el coeficiente $a$ para que $y=ax^2+1$ pase por $(2,13)$.', [-4, 7, 1, 3], a => tex('y(2)=4(' + a + ')+1=' + (4 * a + 1)),
      'Sustituye el valor horizontal en el cuadrado y compara la altura resultante con 13.', { loads: a => [4 * a + 1, 13] }),
    groups('Mueve cada parábola al lado que indica su abertura.', ['Hacia arriba', 'Hacia abajo'],
      ['$2x^2$', '$-x^2+4$', '$(x-2)^2$', '$-3(x+1)^2$'], [0, 1, 0, 1], 'El signo del factor que multiplica el cuadrado controla la abertura.'),
  ]);
  tune('alg-4', ['raices-imanes'], [
    point('Marca la raíz positiva de $y=x^2-9$.', [-6, 6, -10, 12], [1, 3], [3, 0], [par(1, 0, -9)], 'Una raíz es un cruce con la altura cero. La raíz positiva queda a la derecha.'),
    rail('Ajusta $c$ para que el discriminante de $x^2-6x+c=0$ sea cero.', [0, 14, 5, 9], c => tex('\\Delta=36-4(' + c + ')=' + (36 - 4 * c)),
      'Iguala el cuadrado del coeficiente lineal con cuatro veces el independiente.', { loads: c => [36, 4 * c] }),
    groups('Separa las ecuaciones por la cantidad de raíces reales distintas.', ['Ninguna', 'Una', 'Dos'],
      ['$x^2+1=0$', '$x^2-4=0$', '$(x-2)^2=0$', '$x^2+9=0$'], [0, 2, 1, 0],
      'Compara lo que tendría que valer el cuadrado con cero.'),
    tiles('Pinta todas las raíces enteras de $x^2-3x-10=0$.', 3, ['$-5$', '$-2$', '$0$', '$2$', '$3$', '$5$'], [1, 5],
      'Busca dos números cuyo producto sea −10 y cuya suma sea 3 para leer las raíces.', { explain: 'Los cruces son $-2$ y $5$, pues $(x+2)(x-5)=0$.' }),
    route('Empieza en $x^2-10x=-21$ y sigue hasta la raíz mayor por completar el cuadrado.', ['$x^2-10x$', 'suma 25', 'suma 10', '$5+2$', '$5-2$', 'fin'],
      [1, 3], 'La mitad de −10 se eleva al cuadrado. Luego usa el signo que produce la raíz mayor.'),
  ]);

  // Raíces de Polinomios
  tune('alg-23b', [], [
    rect('Empaca 32 unidades como cuatro filas de ocho para representar una división exacta en el arreglo.', [10, 8], [8, 4],
      'Cada fila tiene el tamaño del divisor. El número de filas es el cociente.', { explain: '$32=8\\cdot4+0$.' }),
    rail('Ajusta el coeficiente de $x^2$ para que $kx^2+5x+6=(x+2)(x+3)$.', [0, 8, 4, 1],
      k => tex(k + 'x^2+5x+6'), 'El coeficiente del término de mayor grado se obtiene multiplicando los dos términos x.'),
    groups('Pon los términos del dividendo en su columna y detecta qué grado falta.', ['Grado 3', 'Grado 2', 'Grado 1'],
      ['$2x^3$', '$0x$', '$-4x^2$', '$0x^2$'], [0, 2, 1, 1],
      'Un término con coeficiente cero sirve como marcador de posición en una columna.', { explain: 'El polinomio $2x^3-4x^2$ tiene coeficiente lineal cero.' }),
    probe('Sondea $x^2+2x+7$ en $x=2$ para medir el residuo al dividir por $x-2$.', [-4, 4, 0, 30], 0, 2, x => x * x + 2 * x + 7,
      'La identidad del dividendo se simplifica cuando el divisor se vuelve cero.'),
    tiles('Pinta las divisiones cuyo cociente, si la división es exacta, tiene grado 2.', 2,
      ['$x^5/x^3$', '$x^4/x^3$', '$x^6/x^4$', '$x^3/x^3$'], [0, 2], 'Resta el grado del divisor al grado del dividendo.',
      { explain: 'Las diferencias $5-3$ y $6-4$ valen 2.' }),
    route('Parte del grado 7. Divide por un polinomio de grado 3 y luego divide el cociente por otro de grado 2.',
      ['7', '4', '10', '2', '6', 'fin'], [1, 3], 'En cada división, resta el grado del divisor al del dividendo.'),
  ]);
  tune('alg-92', ['division-sintetica'], [
    probe('Mide el residuo de dividir $x^3-2x+5$ por $x+2$.', [-4, 4, -14, 18], 0, -2, x => x ** 3 - 2 * x + 5,
      'Busca primero el valor que hace que el divisor valga cero.'),
    point('Marca el punto que da el residuo de dividir $x^2-3x+4$ por $x-4$.', [-2, 6, 0, 22], [1, 3], [4, 8],
      [x => x * x - 3 * x + 4], 'El dato horizontal viene del divisor. El vertical es el valor del polinomio en ese punto.'),
    tiles('Pinta los valores de r que hacen de $x-r$ un factor de $(x-1)(x+3)(x-4)$.', 3, ['$-4$', '$-3$', '$-1$', '$0$', '$1$', '$4$'],
      [1, 4, 5], 'Para cada factor, encuentra qué valor de x lo hace cero.', { explain: '$r=-3,1,4$.' }),
    rail('Ajusta $k$ para que $x-3$ sea factor de $x^2+kx-15$.', [-5, 6, 0, 2],
      k => tex('P(3)=9+3(' + k + ')-15=' + (3 * k - 6)), 'Si el divisor es un factor, el residuo de evaluar en 3 debe ser cero.', { loads: k => [9 + 3 * k, 15] }),
    groups('Agrupa divisores de $P(x)=x^2-4$ según produzcan división exacta o residuo.', ['Exacta', 'Con residuo'],
      ['$x-2$', '$x+1$', '$x+2$', '$x-3$'], [0, 1, 0, 1], 'El divisor es factor cuando el polinomio se anula en su raíz.'),
  ]);
  tune('alg-93', ['raices-imanes'], [
    tiles('Marca las raíces en las que la gráfica de $(x+3)(x-1)^2(x-4)^3$ cruza el eje.', 3, ['$-3$', '$1$', '$4$'],
      [0, 2], 'Un factor de potencia impar cambia de signo al pasar por su cero.', { explain: 'Cruza en −3 y 4. En 1 toca el eje y rebota.' }),
    probe('Alumbra la raíz negativa de $(x+2)^2(x-3)$.', [-4, 5, -30, 24], 0, -2, x => (x + 2) ** 2 * (x - 3),
      'Un cero doble toca el eje aunque la gráfica no cambie de lado.'),
    groups('Coloca cada potencia en su región. Mira el comportamiento de la curva en 2.', ['Cruza', 'Toca y vuelve'],
      ['$(x-2)^2$', '$(x-2)^3$', '$(x-2)^4$', '$x-2$'], [1, 0, 1, 0], 'Los exponentes pares mantienen el signo alrededor de la raíz.'),
    point('Marca la altura de $y=-(x+2)(x-4)$ en $x=0$.', [-5, 6, -12, 10], [1, 1], [0, 8],
      [x => -(x + 2) * (x - 4)], 'Sustituye cero y observa los signos de los dos factores.'),
    rail('Ajusta la multiplicidad del primer cero para que $(x+1)^m(x-4)^2$ tenga grado 7.', [1, 8, 2, 5],
      m => tex('\\deg P=' + m + '+2=' + (m + 2)), 'Cada copia de un factor lineal aporta uno al grado total.'),
  ]);

  // Fracciones Algebraicas
  tune('alg-25a', ['cancela-factores', 'cruz-asintotas'], [
    point('Marca el hueco que queda al simplificar $(x^2-9)/(x-3)$.', [-5, 6, -4, 11], [1, 4], [3, 6], [line(1, 3)],
      'La recta simplificada da la altura. La coordenada horizontal se excluye por el denominador original.', { explain: 'El hueco queda en $(3,6)$ porque la expresión original excluye $x=3$.' }),
    tiles('Pinta todos los valores que deja fuera $\\dfrac{x+5}{(x-2)(x+3)}$.', 3, ['$-5$', '$-3$', '$-2$', '$0$', '$2$', '$3$'],
      [1, 4], 'Se excluyen los ceros del denominador original, incluso si otro factor pudiera cancelarse.', { explain: 'Se excluyen $x=-3$ y $x=2$.' }),
    groups('Para $\\dfrac{(x-1)(x+4)}{(x-1)(x+2)}$, separa hueco, asíntota y valor permitido.', ['Hueco', 'Asíntota', 'Permitido'],
      ['$1$', '$-2$', '$-4$', '$0$'], [0, 1, 2, 2], 'Un cero de un factor cancelado deja un hueco. Si el factor sigue en el denominador, hay asíntota.'),
    probe('Sigue la gráfica de $\\dfrac{x^2-4}{x-2}$ y busca dónde llega a 7.', [-5, 8, -4, 12], 0, 5, x => x === 2 ? NaN : x + 2,
      'El factor compartido deja $x+2$ en todos los puntos permitidos.', { holes: [[2, 4]] }),
  ]);
  tune('alg-25b', ['cancela-factores'], [
    bridges('Amplía las dos fracciones hasta construir el mismo denominador.', [['1', 'x-2'], ['2', 'x+3']], ['x-2', 'x+3'],
      ['x+3', 'x-2', 'x+2', 'x-3'], [0, 1], 'Cada fracción necesita el factor que ya aparece en la otra.',
      'Las dos fracciones quedan sobre $(x-2)(x+3)$. La suma es $\\frac{3x-1}{(x-2)(x+3)}$, con $x\\ne2,-3$.'),
    tiles('Para $1/(x-2)+1/(x+3)$, pinta los factores que deben estar en el denominador común.', 2,
      ['$x-2$', '$x+3$', '$x-3$', '$x+2$'], [0, 1], 'Cada factor original debe poder dividir al denominador común sin residuo.',
      { explain: 'El denominador común más corto es $(x-2)(x+3)$.' }),
    groups('Construye el numerador de $\\frac{2}{x}+\\frac{3}{x+1}$ sobre $x(x+1)$ llevando cada pieza a su lugar.',
      ['Primer sumando', 'Segundo sumando', 'Sobra'], ['$2x$', '$2$', '$3x$', '$3$'], [0, 0, 1, 2],
      'Multiplica cada numerador por el factor que le falta a su denominador.', { explain: '$2(x+1)+3x=5x+2$.' }),
    probe('Sondea en $x=3$ la suma $\\dfrac1x+\\dfrac1{x+1}$.', [1, 7, 0, 2], 1, 3, x => 1 / x + 1 / (x + 1),
      'Al sustituir 3, compara los dos denominadores para convertirlos a doceavos.', { explain: '$\\frac13+\\frac14=\\frac7{12}$.' }),
    route('Traza los factores al convertir $\\dfrac{x}{x-1}\\div\\dfrac{x+2}{x-1}$ en un producto y simplificar.',
      ['inicio', '$\\times\\frac{x-1}{x+2}$', '$\\times\\frac{x+2}{x-1}$', '$\\frac{x}{x+2}$', '$\\frac{x+2}{x}$', 'fin'],
      [1, 3], 'Invierte solo el divisor. Conserva las restricciones de la operación original.',
      { explain: 'El resultado es $x/(x+2)$ con $x\\ne1$ y $x\\ne-2$.' }),
  ]);
  tune('alg-101', ['afina-sistema', 'combina-vectores'], [
    point('Encuentra la intersección de $y=x+2$ y $y=8-x$.', [-3, 9, -2, 11], [1, 3], [3, 5], [line(1, 2), line(-1, 8)],
      'Una solución debe quedar sobre las dos rectas al mismo tiempo.'),
    groups('Distribuye los puntos según si cumplen $x+y=5$.', ['En la recta', 'Fuera'], ['$(1,4)$', '$(2,4)$', '$(5,0)$', '$(-1,6)$'], [0, 1, 0, 0],
      'Suma las dos coordenadas de cada punto para comprobar la ecuación.'),
    rail('Ajusta el multiplicador de $x-2y$ para sumarlo a $3x+6y$ y eliminar y.', [-5, 7, 1, 3],
      m => tex((3 + m) + 'x+(' + (6 - 2 * m) + ')y'), 'Busca qué múltiplo de −2 cancela el coeficiente +6.', { loads: m => [2 * m, 6] }),
    tiles('Pinta las ecuaciones de rectas paralelas a $y=2x+1$ que no coinciden con ella.', 2,
      ['$y=2x-4$', '$y=-2x+1$', '$y=2x+1$', '$y=2x+5$'], [0, 3], 'Las rectas paralelas tienen la misma pendiente. Compara sus interceptos.',
      { explain: 'Los interceptos −4 y 5 son distintos de 1, y ambas pendientes valen 2.' }),
  ]);
  tune('alg-102', [], [
    point('Encuentra la intersección positiva de $y=x^2$ y $y=4$.', [-4, 4, -2, 10], [1, 1], [2, 4], [par(1, 0, 0), line(0, 4)],
      'Compara la rama derecha de la parábola con la altura de la recta.'),
    probe('Sigue $y=x^2-1$ hasta su intersección de abscisa negativa con $y=2x+2$.', [-4, 5, -7, 15], 0, -1, x => x * x - 1,
      'Iguala las dos alturas y conserva la candidata que queda a la izquierda del cero.', { other: [line(2, 2)] }),
    tiles('Pinta las parejas que resuelven simultáneamente $x+y=5$ y $xy=6$.', 2, ['$(2,3)$', '$(1,4)$', '$(3,2)$', '$(0,5)$'],
      [0, 2], 'Cada pareja debe pasar las dos pruebas. Cambiar el orden puede dejar las dos relaciones intactas.', { explain: 'Las parejas $(2,3)$ y $(3,2)$ tienen suma 5 y producto 6.' }),
    rail('En $A/(x-1)+2/(x+1)$, ajusta $A$ para que el numerador común contenga $5x$.', [-4, 8, 1, 3],
      a => tex((a + 2) + 'x+(' + (a - 2) + ')'), 'Al expandir el numerador, el coeficiente de x reúne una copia de A y una de 2.'),
    groups('Al eliminar los denominadores de $A/(x-2)+B/(x+3)$, asigna a cada letra su factor.', ['Multiplica A', 'Multiplica B', 'Fuera'],
      ['$x-2$', '$x+3$', '$x$', '$x+2$'], [1, 0, 2, 2], 'Completa cada denominador con el factor del otro término.'),
    route('En $\\dfrac{7x-1}{(x-1)(x+2)}$, usa $x=1$ para despejar $A$.',
      ['inicio', '$6=3A$', '$6=3B$', '$A=2$', '$A=3$', 'fin'], [1, 3],
      'A acompaña a $1/(x-1)$. Tras multiplicar por el denominador común, el término con $x-1$ desaparece al sustituir 1.'),
  ]);

  // Crecimiento Exponencial
  tune('alg-71', ['balanza-exponencial', 'proyector-sombras'], [
    probe('Sigue la gráfica de $3^x$ hasta la altura 27.', [-3, 4, 0, 30], 0, 3, x => 3 ** x,
      'La curva sube multiplicando por 3 con cada paso de una unidad.'),
    point('Marca el intercepto vertical de $f(x)=2\\cdot4^x$.', [-3, 3, 0, 16], [1, 2], [0, 2], [x => 2 * 4 ** x],
      'En el eje vertical el exponente vale cero.'),
    groups('Separa las funciones según aumenten o disminuyan al mover x hacia la derecha.', ['Crecen', 'Decrecen'],
      ['$2^x$', '$(1/3)^x$', '$4^x$', '$(3/4)^x$'], [0, 1, 0, 1], 'Una base entre 0 y 1 reduce la altura de cada paso siguiente.'),
    rail('Ajusta la cantidad inicial para que, después de triplicarse dos veces, queden 54 unidades.', [1, 10, 2, 6],
      v => tex(v + '\\cdot3^2=' + v * 9), 'Deshaz las dos multiplicaciones por 3.', { bars: v => [['Inicio', v], ['Tras dos etapas', v * 9]], scale: 90 }),
  ]);
  tune('alg-13b', ['crece-planta', 'carrera-interes', 'ajusta-capital', 'mejor-oferta', 'alcancias-gemelas'], [
    rail('Ajusta los periodos hasta duplicar un capital de 100 con interés simple de 20 % por periodo.', [0, 9, 1, 5],
      t => tex('M=100(1+0.2\\cdot' + t + ')=' + n(100 * (1 + .2 * t))), 'Cada vez se añaden 20 unidades calculadas sobre el capital inicial.',
      { bars: t => [['Capital', 100], ['Monto acumulado', 100 + 20 * t]], scale: 280 }),
    point('Marca en la curva el monto de 200 tras tres periodos al 10 % compuesto.',
      [0, 5, 210, 300], [1, 220], [3, 266], [t => 200 * 1.1 ** t],
      'Cada crecimiento se aplica al monto completo del periodo anterior.',
      { valid: ([x, y]) => x === 3 && Math.abs(y - 266.2) <= 1.25, explain: '$200\\cdot1.1^3=266.2$.' }),
  ]);
  tune('alg-72', ['espejo-diagonal'], [
    point('Refleja $(3,8)$ de $y=2^x$ sobre $y=x$.', [0, 9, 0, 9], [3, 8], [8, 3],
      [x => 2 ** x, x => Math.log2(x), x => x], 'La entrada de la exponencial se vuelve la salida del logaritmo.', { explain: '$2^3=8$ equivale a $\\log_2(8)=3$.' }),
    rail('Ajusta el argumento $b$ para que $\\log_2 4 + \\log_2 b=\\log_2 32$.', [1, 12, 2, 8],
      b => tex('\\log_2(4\\cdot' + b + ')=\\log_2(' + (4 * b) + ')'), 'Sumar logaritmos de la misma base corresponde a multiplicar los argumentos.', { loads: b => [4 * b, 32] }),
    dial('Gira hasta el exponente de 5 que produce $1/25$.', [-3, -2, -1, 0, 1, 2], 1,
      v => tex('5^{' + v + '}=' + n(5 ** v)), 'El exponente que buscas es el logaritmo en base 5 de esa fracción.'),
    groups('Agrupa los argumentos de $\\log_3 x$ por el signo del resultado.', ['Negativo', 'Cero', 'Positivo'],
      ['$1/3$', '$1$', '$9$', '$1/9$', '$3$'], [0, 1, 2, 0, 2], 'Para una base mayor que 1, las potencias de exponente negativo quedan entre 0 y 1.'),
    tiles('Pinta los argumentos que admite $\\ln(x-2)$.', 3, ['$-3$', '$0$', '$1$', '$2$', '$3$', '$8$'], [4, 5],
      'El argumento completo, x menos 2, debe quedar estrictamente positivo.', { explain: 'El dominio es $x>2$. De la lista sirven 3 y 8.' }),
  ]);
  tune('alg-73', ['balanza-exponencial'], [
    point('Marca el punto donde $2^x$ iguala a 16.', [-2, 6, 0, 22], [1, 2], [4, 16], [x => 2 ** x, line(0, 16)],
      'Busca qué potencia de 2 da la altura de la recta horizontal.'),
    probe('Sondea $\\log_2(x-1)$ hasta que la altura sea 3.', [2, 12, 0, 4], 3, 9, x => Math.log2(x - 1),
      'Convierte la igualdad a forma exponencial y añade el desplazamiento de una unidad.'),
    groups('Clasifica los valores para resolver $\\log_2(x-1)+\\log_2(x+1)=3$.', ['Solución', 'Admitido', 'Fuera del dominio'],
      ['$-3$', '$1$', '$2$', '$3$', '$5$'], [2, 2, 1, 0, 1], 'Primero exige que ambos argumentos sean positivos. Luego prueba el producto en la ecuación.',
      { explain: '$x^2-1=8$ produce las candidatas −3 y 3. La única válida es 3.' }),
    tiles('Pinta las ecuaciones que tienen $x=2$ como solución.', 2, ['$3^x=9$', '$2^x=2$', '$\\log_2(x+2)=2$', '$\\ln(x-2)=0$'],
      [0, 2], 'Sustituye 2 en cada caso. Para evaluar un logaritmo, verifica antes el dominio.',
      { explain: '$3^2=9$ y $\\log_2(2+2)=2$.' }),
    route('Despeja $x$ en $3^{2x-1}=27$ aumentando de estación cuando la igualdad sea equivalente.', ['inicio', '$2x-1=3$', '$2x-1=9$', '$x=2$', '$x=5$', 'fin'],
      [1, 3], 'Expresa 27 como potencia de 3. Luego iguala exponentes.'),
  ]);

  // Sin jefes (spec 2026-11-18-algebra-revision): la evaluación conserva sus preguntas, suma las variantes y los retos
  // que eran del jefe (cada uno ligado a la lección que repasa) y el nodo del jefe desaparece del mundo.
  function assess(world, boss, replacements, bossLessons) {
    const u = COURSE_ALGEBRA.units.find(u => u.world === world);
    const item = (lesson, ex, review) => ({ lesson, review: review || ((ex.hint || '') + ' ' + (ex.explain || '')).trim(),
      ex: { ...ex, canvasGuide: true, exam: true, motion: false, params: { ...ex.params, motion: false, autoDemo: false } } });
    // Las preguntas de escoger o de armar con fichas de tocar no siguen: el usuario las descartó.
    const dull = ['escala-solucion', 'arma-la-cuenta', 'une-parejas', 'clasifica-cartas', 'ordena-terminos', 'verdadero-falso'];
    const items = u.exam.items.filter(it => !dull.includes(it.ex.game)).map(it => item(it.lesson, it.ex, it.review));
    for (const [i, ex] of Object.entries(replacements)) items.push(item(u.exam.items[i].lesson, ex));
    boss.forEach((ex, i) => items.push(item(bossLessons[i], ex)));
    // Orden del mundo: primero las preguntas de la primera lección.
    const order = u.lessons.map(l => l.id);
    u.exam.items = items.map((it, k) => [it, k]).sort((a, b) => order.indexOf(a[0].lesson) - order.indexOf(b[0].lesson) || a[1] - b[1]).map(([it]) => it);
    u.exam.minutes = Math.max(12, Math.round(u.exam.items.length * 1.5));
    delete u.boss;
  }

  assess('conjuntos', [
    groups('El universo son las letras de CLIMA. Separa las que pertenecen también a MAR.', ['En común', 'Solo en CLIMA'],
      ['C', 'L', 'I', 'M', 'A'], [1, 1, 1, 0, 0], 'Un elemento en común aparece en las dos palabras.'),
    tiles('Colorea el complemento de $A=\\{2,4,6\\}$ en $U=\\{1,2,3,4,5,6\\}$.', 3,
      ['1', '2', '3', '4', '5', '6'], [0, 2, 4], 'Parte de U y excluye los elementos que aparecen en A.', { explain: '$A^c=\\{1,3,5\\}$.' }),
    route('Traza las cardinalidades. Parte de 3 elementos, añade uno nuevo y luego añade dos que ya estaban.', ['3', '4', '5', '4', '6', 'fin'],
      [1, 3], 'Añadir una copia de un elemento no cambia la cardinalidad.', { motion: true }),
  ], {
    3: rail('Ajusta el número de subconjuntos de $\\{P,L,A,T,O\\}$.', [0, 40, 10, 32], v => tex('n(\\mathcal P(A))=' + v),
      'Incluye o deja fuera cada uno de los cinco elementos.', { explain: '$2^5=32$ subconjuntos, incluido el vacío.' }),
  }, ['alg-0c', 'alg-0c', 'alg-0a']);
  assess('numeros', [
    play('ubica-en-recta', 'Suelta cada número en su lugar de la recta', { min: -3, max: 3, tol: 0.15, points: [
      { label: '−7/4', tex: '-\\tfrac74', value: -1.75 }, { label: '2/3', tex: '\\tfrac23', value: 0.6667 }, { label: '−√2', tex: '-\\sqrt2', value: -1.4142 }, { label: '2.25', tex: '2.25', value: 2.25 },
    ] }, 'Siete cuartos son una unidad y tres cuartos, a la izquierda del cero; $-\\sqrt2 \\approx -1.41$ queda un poco a su derecha, y $\\tfrac23$ y $2.25$ a la derecha del cero.',
      { hint: 'Antes de soltar, convierte cada número a decimal: así ves entre qué enteros cae y de qué lado del cero está.' }),
    groups('Pon cada valor en la familia más pequeña que lo contiene.', ['Enteros', 'Racionales no enteros', 'Irracionales'],
      ['$-3$', '$1/7$', '$\\sqrt5$', '$\\sqrt{16}$', '$0.25$'], [0, 1, 2, 0, 1],
      'Reduce una raíz cuadrada exacta antes de clasificarla.'),
    probe('Desplaza la sonda de $y=|x+2|$ hasta la rama izquierda con altura 3 y suéltala.', [-7, 5, 0, 7], 0, -5, x => Math.abs(x + 2),
      'Busca el punto que se aleja tres unidades hacia la izquierda de −2.', { motion: true }),
  ], {
    6: rail('Ajusta la distancia entre $-3.5$ y $2.25$.', [0, 8, 3, 5.75, .25], v => format(v, 'd'),
      'Mide cada tramo hasta cero y suma las longitudes.', { explain: '$|2.25-(-3.5)|=5.75$.' }),
  }, ['alg-11b', 'alg-11c', 'alg-12d']);
  assess('razones', [
    rect('Construye un rectángulo de 24 unidades cuya razón ancho a alto sea 3:2.', [10, 8], [6, 4],
      'Multiplica los lados del modelo por el mismo número y comprueba el área.', { read: ([a, b]) => tex(a + ':' + b + '\\quad A=' + a * b) }),
    point('Marca cuánto cuesta comprar seis unidades si cuatro cuestan 18 mil pesos.', [0, 10, 0, 40], [2, 9], [6, 27], [line(4.5, 0)],
      'Dos unidades cuestan la mitad del precio conocido.'),
    route('Desde 200 mil, aplica una rebaja de 25 % y después un aumento de 10 %.', ['200', '150', '175', '165', '160', 'fin'], [1, 3],
      'El segundo cambio toma como base el precio tras la rebaja.', { motion: true }),
  ], {
    6: probe('En un mapa, 2 cm representan 15 km. Pon la sonda en la distancia que representan 7 cm.',
      [0, 8, 0, 64], 2, 7, line(7.5, 0), 'Un centímetro representa la mitad de 15 km.', { explain: '$7\\cdot7.5=52.5$ km.' }),
  }, ['alg-12', 'alg-12f', 'alg-13d']);
  assess('potencias', [
    rect('Empaca $(2^3)^2$ como dos filas de tres factores 2. Muestra cuántos factores hay en total.', [6, 5], [3, 2],
      'Cada fila repite completa la potencia de adentro.', { read: ([x, y]) => tex('(2^{' + x + '})^{' + y + '}=2^{' + x * y + '}') }),
    rail('Equilibra $k\\sqrt5$ con $\\sqrt{180}$ usando un entero positivo.', [1, 9, 3, 6], k => tex('(' + k + '\\sqrt5)^2=' + 5 * k * k),
      'Factoriza 180 como cinco veces un cuadrado perfecto.', { loads: k => [5 * k * k, 180], explain: '$\\sqrt{180}=6\\sqrt5$.' }),
    probe('Lleva la sonda a $x=-3$ en $y=4^x$ y sigue el cambio de escala.', [-4, 2, 0, 5], 0, -3, x => 4 ** x,
      'Un paso hacia la izquierda divide la altura entre 4.', { motion: true, explain: '$4^{-3}=\\tfrac1{64}$.' }),
  ], {
    5: dial('En la rueda de potencias de 81, identifica el exponente que saca la raíz cuarta y luego eleva al cubo.',
      ['$1/4$', '$1/3$', '$3/4$', '$4/3$', '$2$', '$3$'], 2, (v, i) => tex('81^{' + v.slice(1, -1) + '}=' + n(81 ** [.25, 1 / 3, .75, 4 / 3, 2, 3][i])),
      'El índice de la raíz es el denominador de la potencia fraccionaria.', { explain: '$81^{3/4}=3^3=27$.' }),
  }, ['alg-21b', 'alg-22b', 'alg-21a']);
  assess('progresiones', [
    point('Marca en la gráfica el séptimo término de 2, 6, 10, … .', [0, 8, 0, 35], [1, 2], [7, 26], [line(4, -2)],
      'Entre los términos 1 y 7 hay seis saltos de la misma longitud.'),
    tiles('Pinta cuatro capas sobre 32 celdas: mitad, cuarto, octavo y dieciseisavo.', 8, grid(32, () => ''), grid(30, i => i),
      'La primera capa usa 16 celdas. Cada capa posterior usa la mitad de la anterior.', { valid: v => v.length === 30, read: v => tex('\\frac{' + v.length + '}{32}'), explain: '$16+8+4+2=30$ celdas.' }),
    probe('Busca cuántas etapas necesita un acumulado de $1+2+4+\\cdots$ para llegar a 31.', [0, 6, 0, 65], 1, 5, x => 2 ** x - 1,
      'Al duplicar la suma y restar la original, queda la siguiente potencia menos uno.', { motion: true }),
  ], {
    0: point('Marca el término 12 de $5,8,11,\\ldots$.', [0, 14, 0, 48], [2, 8], [12, 38], [line(3, 2)], 'Cuenta los saltos que separan el término 1 del 12.'),
    1: rect('Forma un rectángulo de diez columnas con dos copias de la suma $2+4+\\cdots+20$.', [12, 24], [10, 22],
      'Los términos se emparejan por los extremos. Cada pareja suma lo mismo.', { explain: 'El rectángulo tiene 220 unidades. Una copia de la suma vale 110.' }),
    2: probe('Sondea el número de bacterias tras seis horas, si empieza una y la cantidad se duplica cada hora.', [0, 7, 0, 130], 2, 6, x => 2 ** x,
      'El número de duplicaciones es el número de horas.'),
  }, ['alg-14', 'alg-14d', 'alg-14d']);
  assess('polinomios', [
    groups('Reúne las piezas semejantes de $(x+2)(x+7)$ para construir el polinomio.', ['Cuadrado', 'Lineales', 'Constante'],
      ['$7x$', '$x^2$', '$14$', '$2x$'], [1, 0, 2, 1], 'Solo las dos piezas lineales comparten la misma potencia de x.', { explain: '$x^2+9x+14$.' }),
    tiles('Para el término $a^3b^2$ de $(a+b)^5$, marca exactamente las dos posiciones que aportan b.', 5,
      ['1', '2', '3', '4', '5'], [1, 3], 'Puedes elegir cualquier par de las cinco posiciones.', { valid: v => v.length === 2, explain: 'Hay diez pares. El término completo es $10a^3b^2$.' }),
    probe('Lleva la sonda al cero positivo de $y=x^2-2x-15$ y suéltala.', [-6, 7, -18, 20], 0, 5, x => x * x - 2 * x - 15,
      'El factor que corresponde a la raíz positiva se anula en la rama derecha.', { motion: true }),
  ], {
    0: probe('Evalúa $x^2-4x+7$ en $x=-2$.', [-4, 5, 0, 42], 1, -2, x => x * x - 4 * x + 7, 'Sustituye con paréntesis en los dos términos variables.'),
    1: tiles('Pinta los tres términos que quedan al desarrollar $(3x-2)^2$.', 3,
      ['$9x^2$', '$-12x$', '$9x$', '$4$', '$-4x$', '$-4$'], [0, 1, 3],
      'La parte de grado 1 suma los productos mixtos.', { explain: 'Al desarrollar sale $9x^2-12x+4$.' }),
    2: rect('Construye una tabla de parejas ordenadas de siete objetos, sin repetir un objeto consigo mismo.', [9, 8], [7, 6],
      'Una primera elección deja seis posibilidades para la segunda. Cada pareja sin orden aparece dos veces.',
      { explain: '$\\binom72=7\\cdot6/2=21$.' }),
    4: tiles('Pinta los dos factores que recomponen $x^3+27$.', 2,
      ['$x+3$', '$x^2-3x+9$', '$x-3$', '$x^2+3x+9$'], [0, 1],
      'Es una suma de cubos. Al multiplicar, los términos mixtos se cancelan.', { explain: '$x^3+27=(x+3)(x^2-3x+9)$.' }),
  }, ['alg-3', 'alg-24c', 'alg-24b']);
  assess('cuadraticas', [
    point('Coloca el conjugado de $-2+3i$ en el plano complejo.', [-5, 5, -5, 5], [1, 0], [-2, -3], [],
      'Refleja sobre el eje real. La parte real queda fija y la imaginaria cambia de signo.'),
    rail('Equilibra la ecuación $5x-8=2x+7$.', [0, 10, 2, 5], x => tex(5 * x - 8 + '\\quad\\text{y}\\quad' + (2 * x + 7)),
      'Junta las copias de x en un miembro y las constantes en el otro.', { loads: x => [5 * x - 8, 2 * x + 7] }),
    probe('Encuentra la abscisa del máximo de $y=-(x-3)^2+8$.', [-2, 8, -9, 10], 0, 3, par(-1, 3, 8),
      'El término que se resta es un cuadrado y puede valer cero.', { motion: true }),
  ], {
    0: rail('Ajusta el valor real del producto $(2-i)(2+i)$.', [0, 10, 2, 5], v => format(v),
      'Multiplica como una diferencia de cuadrados y usa $i^2=-1$.', { explain: 'El producto es $4-i^2=5$.' }),
    1: point('Marca la intersección de $y=2(x+3)$ y $y=x-4$.', [-12, 2, -17, 10], [-3, 0], [-10, -14], [line(2, 6), line(1, -4)],
      'Simplifica primero la distributiva. El punto debe estar en las dos rectas.'),
    3: rail('Desliza hasta indicar el discriminante de $3x^2-2x-1$.', [-12, 24, 0, 16], v => format(v, '\\Delta'),
      'Eleva b al cuadrado y resta $4ac$, conservando el signo del término independiente.', { explain: '$(-2)^2-4\\cdot3(-1)=16$.' }),
    4: tiles('Marca en el tablero las raíces de $x^2+2x-8=0$.', 3, ['$-4$', '$-2$', '$0$', '$2$', '$4$', '$8$'],
      [0, 3], 'Dos factores lineales con constantes de producto −8 y suma 2 dejan ver las raíces.', { explain: 'Los factores son $(x+4)(x-2)$.' }),
  }, ['alg-23c', 'alg-1', 'alg-4a']);
  assess('grado-superior', [
    tiles('Pinta los puntos donde cruza el eje $y=(x+1)^2(x-2)(x-4)^3$.', 3, ['$-1$', '$2$', '$4$'],
      [1, 2], 'Solo la multiplicidad impar cambia el signo de la gráfica.', { explain: 'Cruza en 2 y 4. Rebota en −1.' }),
    rail('Ajusta el coeficiente de $x$ para que $x+2$ sea factor de $x^2+kx+6$.', [-2, 9, 1, 5],
      k => tex('P(-2)=10-2(' + k + ')=' + (10 - 2 * k)), 'El residuo que se obtiene al evaluar en −2 debe valer cero.', { loads: k => [10, 2 * k] }),
    probe('Lleva la sonda al valor que da el residuo de dividir $x^3-2x+1$ por $x+3$.', [-5, 5, -45, 45], 0, -3, x => x ** 3 - 2 * x + 1,
      'Para un divisor de la forma $x-r$, el residuo es $P(r)$.', { motion: true }),
  ], {
    0: groups('Reconstruye el cociente de $(x^2+2x-3)/(x-1)$ arrastrando las piezas que contiene.', ['Cociente', 'Fuera'], ['$x$', '$3$', '$-3$', '$x^2$'],
      [0, 0, 1, 1], 'Factoriza el dividendo y retira el factor que coincide con el divisor.', { explain: '$x^2+2x-3=(x-1)(x+3)$.' }),
    2: probe('Marca el valor de entrada que revela el residuo de dividir $2x^3-x+5$ entre $x+1$.', [-4, 4, -16, 22], 1, -1, x => 2 * x ** 3 - x + 5,
      'Evalúa donde el divisor es cero.'),
    4: tiles('Para $x^3-3x^2+2x+5$, pinta cada coeficiente que cambia de signo con respecto al anterior.', 4,
      ['1', '$-3$', '2', '5'], [1, 2], 'Recorre los coeficientes en orden descendente de grado.',
      { explain: 'Hay dos cambios de signo. Por la regla de Descartes puede haber dos raíces positivas o ninguna.' }),
  }, ['alg-93', 'alg-92', 'alg-92']);
  assess('racionales', [
    bridges('Construye el denominador común para sumar las dos expresiones.',
      [['3', 'x+1'], ['1', 'x-4']], ['x+1', 'x-4'], ['x+1', 'x-4', 'x-1', 'x+4'], [1, 0],
      'Cada expresión necesita el factor que le falta.', 'Queda $\\frac{4x-11}{(x+1)(x-4)}$, con $x\\ne-1,4$.'),
    groups('Clasifica los valores para $\\dfrac{(x+2)(x-5)}{(x+2)(x-1)}$.', ['Hueco', 'Asíntota', 'Permitido'],
      ['$-2$', '$1$', '$5$', '$0$'], [0, 1, 2, 2], 'Conserva todas las restricciones del denominador original.'),
    point('Encuentra la intersección con $x>0$ de $y=x^2-4$ y $y=2x+4$. Suelta para recorrer el plano.', [-5, 6, -6, 14],
      [0, 1], [4, 12], [par(1, 0, -4), line(2, 4)], 'Iguala las alturas y conserva la solución positiva.', { motion: true }),
  ], {
    2: bridges('Amplía lo necesario para sumar $\\frac3x+\\frac2{x^2}$.', [['3', 'x'], ['2', 'x^2']], ['x', 'x^2'],
      ['x', '1', 'x^2', 'x+1'], [0, 1], 'Solo falta un factor de x a la primera fracción.',
      '$\\frac3x+\\frac2{x^2}=\\frac{3x+2}{x^2}$, con $x\\ne0$.'),
    4: point('Encuentra el punto de corte de $y=x^2$ y $y=x+2$ que tiene abscisa negativa.', [-4, 4, -2, 12], [1, 1], [-1, 1],
      [par(1, 0, 0), line(1, 2)], 'Las dos curvas pueden tener más de un punto en común. Usa el que queda a la izquierda del eje vertical.'),
  }, ['alg-25b', 'alg-25a', 'alg-102']);
  assess('exp-log', [
    point('Marca en $y=2^x$ la altura que corresponde a dos pasos a la izquierda de cero.', [-4, 5, 0, 8], [1, 2], [-2, .25],
      [x => 2 ** x], 'Cada paso a la izquierda divide la altura anterior por 2.', { dy: .25 }),
    tiles('Pinta los argumentos que hacen que $\\log_2(x-4)$ sea positivo.', 3, ['$2$', '$4$', '$5$', '$6$', '$8$', '$3$'],
      [3, 4], 'Para un logaritmo en base mayor que 1, la salida positiva pide un argumento estrictamente mayor que 1.',
      { explain: '$x-4>1$, así que sirven 6 y 8.' }),
    probe('Encuentra el valor que hace $\\log_2(x+2)=4$. Suelta para recorrer la curva.', [-1, 20, 0, 5], 2, 14, x => Math.log2(x + 2),
      'Vuelve a la forma exponencial. Luego deshaz el desplazamiento de dos unidades.', { motion: true }),
  ], {
    1: rail('Ajusta el interés simple en miles que generan 200 mil pesos durante seis meses al 2 % mensual.',
      [0, 42, 10, 24], v => format(v, 'I'), 'Cada mes se añaden 4 mil pesos sobre el capital original.', { explain: '$200\\cdot0.02\\cdot6=24$ mil pesos.' }),
    2: dial('Elige en la rueda el exponente de base 4 que produce 64.', [0, 1, 2, 3, 4, 5], 3, v => tex('4^{' + v + '}=' + 4 ** v),
      'Parte de la unidad y cuenta las multiplicaciones por 4.'),
    3: probe('Sondea $3^x$ hasta alcanzar el producto $9\\cdot27$ que corresponde a la suma de logaritmos.', [0, 6, 0, 300], 2, 5, x => 3 ** x,
      'La suma de logaritmos de la misma base se convierte en el logaritmo de un producto.'),
    4: probe('Busca el valor aproximado de x que hace que $5^x$ llegue a 20.', [1, 2, 0, 26], 1, 1.86, x => 5 ** x,
      'La solución queda entre 1 y 2. Acerca la sonda a la altura dada.',
      { dx: .01, valid: x => Math.abs(5 ** x - 20) < .2, explain: '$x=\\log_5 20\\approx1.861$.' }),
  }, ['alg-71', 'alg-72', 'alg-73']);
})();
;
//#archivo js/courses/algebra-revision.js
// Revisión de la práctica de Álgebra (spec 2026-11-18-algebra-revision). Va después de algebra-taller.js. Rehace, mundo
// por mundo, las lecciones ya revisadas: sin los motores genéricos del taller, sin juegos repetidos en el curso y con
// una escena propia por idea; y su evaluación, con al menos dos preguntas por lección hechas con juegos de sus lecciones.
// ALG_REVISADOS lista los mundos terminados (las pruebas los revisan con las reglas nuevas).
const ALG_REVISADOS = [];
// Mecánicas que el usuario descartó (escoger, tarjetas, armar con fichas de solo tocar).
const ALG_ABURRIDOS = ['escala-solucion', 'arma-la-cuenta', 'une-parejas', 'clasifica-cartas', 'ordena-terminos', 'verdadero-falso'];
(() => {
  const units = COURSE_ALGEBRA.units, lessons = units.flatMap(u => u.lessons);
  const L = id => lessons.find(l => l.id === id);
  // Un ejercicio que la lección ya tenía.
  const keep = (id, game) => { const e = L(id).ex.find(e => e.game === game); if (!e) throw new Error(`${id} no tiene ${game}`); return e; };
  const setLesson = (id, list) => { L(id).ex = list.map((e, i) => ({ ...e, canvasGuide: true, motion: i === list.length - 1 })); };
  // Evaluación: lo que tenía (sin motores del taller) más las preguntas nuevas, en el orden de las lecciones.
  function setExam(world, extra) {
    const u = units.find(u => u.world === world), order = u.lessons.map(l => l.id);
    const old = u.exam.items.filter(it => !String(it.ex.game).startsWith('taller-') && !ALG_ABURRIDOS.includes(it.ex.game));
    // La pista de una pregunta corta se completa con la idea que repasa (orienta sin dar el resultado).
    const items = [...old, ...extra.map(([lesson, review, ex]) => ({ lesson, review: review.length > 30 ? review : `${review} ${ex.explain}`, ex: { ...ex, hint: ex.hint.length >= 30 ? ex.hint : `${ex.hint} ${review}`, canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } }))];
    u.exam.items = items.map((it, k) => [it, k]).sort((a, b) => order.indexOf(a[0].lesson) - order.indexOf(b[0].lesson) || a[1] - b[1]).map(([it]) => it);
    u.exam.minutes = Math.max(12, Math.round(u.exam.items.length * 1.5));
    ALG_REVISADOS.push(world);
  }

  // ───────── Mundo 1 · Teoría de Conjuntos ─────────
  {
    const a = ['cumple-notacion', 'tacha-repetidos', 'atrapa-elementos', 'lazo-conjunto'].map(g => keep('alg-0a', g));
    setLesson('alg-0a', [a[0], a[1],
      play('tamiz-rango', 'De la regla a la lista: deja adentro solo lo que cumple', { rounds: [
        { name: 'A', text: 'los días después del martes y antes del sábado', labels: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], lo: 2, hi: 4 },
        { name: 'B', text: 'los días desde el viernes hasta el domingo', labels: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], lo: 4, hi: 6 },
        { name: 'C', text: 'las letras desde la c hasta la g', labels: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'], lo: 2, hi: 6 },
        { name: 'D', text: 'los días que hay entre el lunes y el martes', labels: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], lo: 1, hi: 0 },
      ] }, 'Por comprensión se da la regla; por extensión se escriben los elementos. «Después del martes y antes del sábado» deja por fuera al martes y al sábado: $A = \\{\\text{mié}, \\text{jue}, \\text{vie}\\}$. «Desde… hasta» incluye los dos extremos: $B$ tiene tres días y $C$ cinco letras. Entre el lunes y el martes no hay ningún día: $D = \\varnothing$.',
      { hint: '«Después de» y «antes de» dejan por fuera lo que nombran; «desde» y «hasta» lo incluyen. Si nada cumple, junta los corchetes.' }),
      play('cajas-anidadas', 'Un conjunto puede guardar conjuntos: arma cada uno', { rounds: [
        { name: 'A', target: ['1', '{2, 3}'], tray: ['1', '2', '3', '{2, 3}', '{1}'] },
        { name: 'B', target: ['{a}', 'b'], tray: ['a', 'b', '{a}', '{b}', '{a, b}'] },
        { name: 'C', target: ['{x, y}'], tray: ['x', 'y', '{x}', '{y}', '{x, y}'] },
        { name: 'D', target: ['{1}', '{1, 2}'], tray: ['1', '2', '{1}', '{2}', '{1, 2}'] },
      ] }, '$A = \\{1, \\{2, 3\\}\\}$ tiene dos elementos: el 1 y la bolsa $\\{2, 3\\}$; el 2 y el 3 sueltos no son elementos de A. $B = \\{\\{a\\}, b\\}$ tiene dos. $C = \\{\\{x, y\\}\\}$ tiene un solo elemento, aunque dentro de la bolsa haya dos. Y $D = \\{\\{1\\}, \\{1, 2\\}\\}$ tiene dos elementos, los dos conjuntos.',
      { hint: 'Lee la notación por capas: cada coma de afuera separa un elemento. Una llave dentro de otra es una bolsa que entra entera, tenga lo que tenga.' }),
      a[2],
      play('gemelos', 'Cada hilo une elementos iguales. Deja A = B sin sacar de más', { rounds: [
        { goal: '=', A: ['t', 'e', 'l', 'a', 's'], B: ['l', 'a', 't', 'e', 'e'] },
        { goal: '=', A: ['m', 'a', 'r'], B: ['r', 'a', 'm', 'o'] },
        { goal: '=', A: ['c', 'a', 's', 'o'], B: ['s', 'a', 'c', 'a', 'r'] },
        { goal: '=', A: ['1', '3', '5', '7'], B: ['7', '5', '9', '1', '3', '3'] },
      ] }, 'Dos conjuntos son iguales si tienen los mismos elementos: el orden y las repeticiones no cuentan. Por eso la e repetida no estorba y solo sobra la s; luego sobra la o de B; en la tercera sobran la o de A y la r de B; en la última, el 3 repetido no estorba y sobra el 9.',
      { hint: 'Sigue los hilos: un elemento sin hilo no tiene gemelo al otro lado y no deja que los conjuntos sean iguales. Los repetidos sí tienen hilo.' }),
      a[3]]);

    const b = ['arma-conjunto', 'mueve-circulos', 'cubo-partes', 'orbita-conjuntos'].map(g => keep('alg-0b', g));
    setLesson('alg-0b', [b[0], b[1],
      play('escalera-inclusion', 'Muñecas de conjuntos: cada uno envuelve al de adentro', { rounds: [
        { sets: [['a', 'b', 'c'], [], ['a'], ['a', 'c'], ['b', 'd']] },
        { sets: [['1', '2'], ['1', '2', '3', '4'], ['2'], ['1', '2', '4'], ['3']] },
        { sets: [['x'], ['x', 'y', 'z'], [], ['y'], ['x', 'y']] },
      ] }, 'Cada conjunto de la cadena tiene todos los elementos del anterior y alguno más. El vacío está contenido en cualquier conjunto, así que va en el centro cuando aparece. $\\{b, d\\}$ no cabe en la cadena de $\\{a, c\\}$ porque no contiene a $a$. En la tercera hay dos cadenas igual de largas: por $\\{x\\}$ o por $\\{y\\}$.',
      { hint: 'Empieza por el conjunto con menos elementos. Antes de soltar uno nuevo, revisa que tenga todos los elementos del que ya está adentro.' }),
      b[2],
      play('arbol-partes', 'El árbol de los subconjuntos: cada elemento parte las ramas en dos', { rounds: [
        { target: 8, pool: ['p', 'q', 'r', 's', 't'] },
        { target: 1, pool: ['p', 'q', 'r'] },
        { target: 16, pool: ['p', 'q', 'r', 's', 't'] },
        { target: 32, pool: ['p', 'q', 'r', 's', 't'] },
      ] }, 'Cada elemento nuevo parte cada hoja en dos: sin él y con él. Por eso las hojas se duplican: $2, 4, 8, 16, 32$. Un conjunto de $n$ elementos tiene $2^n$ subconjuntos, y el vacío tiene uno solo, él mismo: $2^0 = 1$.',
      { hint: 'Mira cuánto cambia el número de hojas cada vez que agregas un elemento. ¿Cuántas veces hay que duplicar para llegar a la meta?' }),
      b[3],
      play('anillos-subconjunto', 'Aros de subconjuntos: el aro solo encaja si la estaca lo contiene', { rounds: [
        { title: 'Encaja el aro', items: [
          { ring: ['a', 'c'], pegs: [['a', 'b'], ['a', 'b', 'c'], ['c', 'd']] },
          { ring: ['1', '2'], pegs: [['2', '3'], ['1', '3', '4'], ['1', '2', '5']] },
          { ring: ['m'], pegs: [['n', 'o'], ['l', 'm'], ['p']] }] },
        { title: 'Casos especiales', items: [
          { ring: [], pegs: [['a'], ['b'], ['c']] },
          { ring: ['x', 'y', 'z'], pegs: [['x', 'y'], ['x', 'y', 'z'], ['y', 'z', 'w']] },
          { ring: ['2', '4'], pegs: [['4'], ['1', '2', '3'], ['2', '4', '6']] }] },
      ] }, '$X \\subseteq Y$ cuando cada elemento de X está en Y. El vacío encaja en cualquier estaca, y todo conjunto es subconjunto de sí mismo: $\\{x, y, z\\} \\subseteq \\{x, y, z\\}$.',
      { hint: 'Antes de lanzar, busca cada elemento del aro en la estaca. Basta que falte uno para que no encaje.' })]);

    const c = ['reparte-venn', 'pinta-venn', 'encuesta-venn', 'descifra-zona'].map(g => keep('alg-0c', g));
    setLesson('alg-0c', [c[0], c[1],
      play('solapa-cardinal', 'Solapa B sobre A hasta que la unión tenga el total', { rounds: [
        { a: 12, b: 9, total: 17, A: 'leen', B: 'escuchan pódcast' },
        { a: 15, b: 10, total: 15, A: 'usan bici', B: 'usan casco' },
        { a: 7, b: 8, total: 15, A: 'estudian de día', B: 'de noche' },
        { a: 20, b: 14, total: 26, A: 'toman café', B: 'toman té' },
      ] }, 'Al sumar $n(A) + n(B)$, los que están en los dos se cuentan dos veces; por eso se resta una vez la intersección: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. $12 + 9 - 17 = 4$; $15 + 10 - 15 = 10$ (todos los del casco usan bici: $B \\subseteq A$); $7 + 8 - 15 = 0$ (disjuntos); $20 + 14 - 26 = 8$.',
      { hint: 'Suma los dos grupos y compara con el total: lo que sobra son personas contadas dos veces.' }),
      play('goma-diferencia', 'Borra lo que la operación deja por fuera', { rounds: [
        { op: 'A-B', U: ['1', '2', '3', '4', '5', '6', '7', '8'], A: ['1', '2', '3', '4', '6'], B: ['2', '4', '5', '7'] },
        { op: 'Ac', U: ['a', 'b', 'c', 'd', 'e', 'f', 'g'], A: ['a', 'c', 'e'], B: ['e', 'f'] },
        { op: 'B-A', U: ['m', 'a', 'r', 'i', 'o', 's'], A: ['m', 'a', 'r'], B: ['r', 'i', 'o', 'm'] },
        { op: 'AdB', U: ['1', '2', '3', '4', '5', '6', '7'], A: ['1', '2', '3', '4'], B: ['3', '4', '5', '6'] },
      ] }, '$A - B$ deja lo de A que no está en B: $\\{1, 3, 6\\}$. El complemento deja lo de U que no está en A: $\\{b, d, f, g\\}$. $B - A = \\{i, o\\}$: no es lo mismo que $A - B$. Y la diferencia simétrica quita de la unión lo que es común: $\\{1, 2, 5, 6\\}$.',
      { hint: 'Antes de borrar, busca en el diagrama la zona de cada elemento: solo se borra lo que cae en la parte que la operación excluye.' }),
      c[2],
      play('busca-b', 'Las operaciones al revés: encuentra el conjunto B', { rounds: [
        { U: ['1', '2', '3', '4', '5', '6'], A: ['1', '2', '3'], conds: [['union', ['1', '2', '3', '4', '5']], ['inter', ['2']]] },
        { U: ['a', 'e', 'i', 'o', 'u', 'y'], A: ['a', 'e', 'i'], conds: [['union', ['a', 'e', 'i', 'o', 'u']], ['inter', []]] },
        { U: ['1', '2', '3', '4', '5', '6', '7', '8'], A: ['2', '4', '6', '8'], conds: [['inter', ['4', '8']], ['BmA', ['1']]] },
        { U: ['w', 'x', 'y', 'z'], A: ['x', 'y'], conds: [['union', ['w', 'x', 'y', 'z']], ['inter', ['x', 'y']]] },
      ] }, 'La intersección dice qué elementos de A están en B, y la unión, qué más puede tener B. En la primera, B tiene el 2 (lo común) y el 4 y el 5 (lo que la unión agrega): $B = \\{2, 4, 5\\}$. Luego $B = \\{o, u\\}$, $B = \\{1, 4, 8\\}$ y $B = \\{w, x, y, z\\}$, que contiene a A.',
      { hint: 'Empieza por la pista de la intersección: eso de A va en B. Luego mira qué agrega la otra pista y qué elementos no pueden estar.' }),
      c[3]]);

    setExam('conjuntos', [
      ['alg-0a', 'Por comprensión se da la regla y por extensión se escriben los elementos; «desde» y «hasta» incluyen los extremos, «antes de» y «después de» no.',
        play('tamiz-rango', 'Deja adentro solo lo que cumple', { rounds: [
          { name: 'P', text: 'las vocales que van después de la e', labels: ['a', 'e', 'i', 'o', 'u'], lo: 2, hi: 4 },
          { name: 'Q', text: 'los días antes del jueves', labels: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], lo: 0, hi: 2 }] },
        '$P = \\{i, o, u\\}$ y $Q = \\{\\text{lun}, \\text{mar}, \\text{mié}\\}$.', { hint: 'Revisa los extremos uno por uno.' })],
      ['alg-0a', 'Una bolsa dentro de un conjunto es un solo elemento, tenga lo que tenga.',
        play('cajas-anidadas', 'Arma el conjunto', { rounds: [{ name: 'E', target: ['a', '{b, c}'], tray: ['a', 'b', 'c', '{b, c}', '{a}'] }] },
        '$E = \\{a, \\{b, c\\}\\}$ tiene dos elementos.', { hint: 'Cada coma de afuera separa un elemento.' })],
      ['alg-0a', 'Dos conjuntos son iguales si tienen los mismos elementos; el orden y las repeticiones no cuentan.',
        play('gemelos', 'Deja A = B sin sacar de más', { rounds: [{ goal: '=', A: ['c', 'a', 'm', 'p', 'o'], B: ['m', 'o', 'c', 'a', 'a'] }] },
        'Sobra la p: $\\{m, o, c, a, a\\} = \\{c, a, m, o\\}$.', { hint: 'Busca el elemento sin hilo.' })],
      ['alg-0b', 'El vacío no tiene elementos; $\\{\\varnothing\\}$ tiene uno, y 0 no es el vacío.',
        play('cajas-anidadas', 'Arma cada conjunto', { rounds: [
          { name: 'F', target: ['∅'], tray: ['∅', '{∅}', '0', '{0}'] },
          { name: 'H', target: ['0', '∅'], tray: ['0', '∅', '{0}', '{∅}', '1'] }] },
        '$F = \\{\\varnothing\\}$ tiene un elemento, el vacío. $H = \\{0, \\varnothing\\}$ tiene dos: el número 0 y el conjunto vacío.', { hint: 'Una bolsa vacía también es una pieza.' })],
      ['alg-0b', '$A \\subseteq B$ pide que todo elemento de A esté en B; disjuntos es no compartir nada.',
        play('gemelos', 'Logra la relación sin sacar de más', { rounds: [
          { goal: 'sub', A: ['3', '6', '9'], B: ['1', '3', '6', '12'] },
          { goal: 'disj', A: ['p', 'e', 'z'], B: ['p', 'a', 'z', 'o'] }] },
        'Para $A \\subseteq B$ sobra el 9. Para que sean disjuntos salen de B la p y la z.', { hint: 'Mira qué elementos tienen hilo.' })],
      ['alg-0b', 'En una cadena de inclusión cada conjunto contiene al anterior; el vacío está contenido en todos.',
        play('escalera-inclusion', 'Arma la cadena más larga', { rounds: [{ sets: [['m', 'n'], [], ['m', 'n', 'o'], ['n'], ['o', 'p']] }] },
        '$\\varnothing \\subseteq \\{n\\} \\subseteq \\{m, n\\} \\subseteq \\{m, n, o\\}$.', { hint: 'Empieza por el más pequeño.' })],
      ['alg-0b', 'Un conjunto de $n$ elementos tiene $2^n$ subconjuntos: cada elemento duplica las posibilidades.',
        play('arbol-partes', 'Haz crecer el árbol', { rounds: [{ target: 4, pool: ['a', 'b', 'c', 'd'] }] },
        '$2^2 = 4$: dos elementos.', { hint: 'Cada elemento duplica las hojas.' })],
      ['alg-0c', 'La intersección es lo común. A − B quita de A lo que también está en B.',
        play('goma-diferencia', 'Borra lo que la operación deja por fuera', { rounds: [
          { op: 'A-B', U: ['C', 'L', 'I', 'M', 'A', 'R'], A: ['C', 'L', 'I', 'M', 'A'], B: ['M', 'A', 'R'] },
          { op: 'Ac', U: ['1', '2', '3', '4', '5', '6'], A: ['2', '4', '6'], B: ['1', '2'] }] },
        'Las letras de CLIMA que no están en MAR son $\\{C, L, I\\}$. El complemento de $\\{2, 4, 6\\}$ en $\\{1, \\dots, 6\\}$ es $\\{1, 3, 5\\}$.', { hint: 'Ubica cada elemento en su zona.' })],
      ['alg-0c', 'Lo común de A va en B; lo que la unión agrega fuera de A también; nada más.',
        play('busca-b', 'Encuentra el conjunto B', { rounds: [{ U: ['1', '2', '3', '4', '5', '6'], A: ['1', '2', '4'], conds: [['union', ['1', '2', '3', '4']], ['inter', ['1']]] }] },
        '$B = \\{1, 3\\}$.', { hint: 'Empieza por la intersección.' })],
      ['alg-0c', 'Al sumar dos grupos, los que están en ambos se cuentan dos veces.',
        play('solapa-cardinal', 'Solapa B sobre A', { rounds: [{ a: 9, b: 6, total: 11, A: 'hablan inglés', B: 'hablan francés' }] },
        '$9 + 6 - 11 = 4$ hablan los dos idiomas.', { hint: 'Suma y compara con el total.' })],
    ]);
  }
  // ───────── Mundo 2 · La Recta Real ─────────
  {
    const n11 = ['ascensor', 'recta-espejo', 'fuga-de-familia', 'buzo-enteros'].map(g => keep('alg-11', g));
    setLesson('alg-11', [n11[0], n11[1],
      play('globo-lastre', 'Lleva el canasto a la altura de la bandera', { rounds: [
        { g: 3, s: 7, act: 'addG', target: -1 }, { g: 5, s: 2, act: 'addS', target: -2 }, { g: 4, s: 4, act: 'remS', target: 3 }, { g: 6, s: 1, act: 'remG', target: -1 },
      ] }, 'Cada globo vale $+1$ y cada saco $-1$: la altura es globos menos sacos. Amarrar globos es sumar positivos y colgar sacos es sumar negativos. Soltar un globo es restar un positivo: baja. Soltar un saco es restar un negativo: **sube**. Por eso $0 - (-3) = 3$.',
        { hint: 'Calcula primero a qué altura está el canasto y cuántos niveles le faltan hasta la bandera. Luego piensa qué le hace a la altura cada cosa que permite la ronda.' }),
      play('pares-cero', 'Suma y resta enteros con fichas + y −', { rounds: [
        { op: '+', a: 5, b: -8 }, { op: '+', a: -4, b: 6 }, { op: '-', a: 3, b: -4 }, { op: '-', a: -2, b: 5 },
      ] }, 'Una ficha $+$ y una $-$ juntas valen 0: se anulan. $5 + (-8)$: se anulan cinco parejas y quedan tres $-$, o sea $-3$. Para restar se quitan fichas: en $3 - (-4)$ no hay fichas $-$ que quitar, así que se agregan cuatro pares cero (no cambian el valor) y se quitan las cuatro $-$: quedan siete $+$. Igual, $-2 - 5 = -7$.',
        { hint: 'Restar es quitar. Si en la mesa no hay fichas del signo que hay que quitar, agrega pares cero: un par + y − vale 0, así que no cambia nada.' }),
      n11[2],
      play('flecha-resta', 'Pon la flecha del cambio: de antes a después', { min: -9, max: 9, rounds: [
        { text: 'La temperatura pasa de −3 °C a 5 °C', from: -3, to: 5 }, { text: 'Un dron baja de 4 m a 6 m bajo el agua', from: 4, to: -6 },
        { text: 'Un buzo sube de −8 m a −2 m', from: -8, to: -2 }, { text: 'La temperatura baja de 7 °C a 0 °C', from: 7, to: 0 },
      ] }, 'El cambio es después menos antes, y la flecha lo dibuja: $5 - (-3) = 8$ (sube 8 grados), $-6 - 4 = -10$ (el dron baja 10 metros), $-2 - (-8) = 6$ (el buzo sube 6 metros) y $0 - 7 = -7$.',
        { hint: 'La cola de la flecha va en el valor de antes y la punta en el de después. Si la flecha va hacia la izquierda, el cambio es negativo.' }),
      n11[3]]);

    const n11b = ['pizzeria', 'candado-fraccion', 'pon-la-rayita', 'carrera-fracciones'].map(g => keep('alg-11b', g));
    setLesson('alg-11b', [n11b[0], n11b[1],
      play('tableta-fraccion', 'Corta la tableta y toma la fracción que pide cada ronda', { rounds: [
        { total: 24, cols: 6, num: 3, den: 4, what: 'galletas' }, { total: 30, cols: 6, num: 2, den: 5, what: 'galletas' },
        { total: 42, cols: 7, num: 5, den: 6, what: 'galletas' }, { total: 20, cols: 5, num: 3, den: 10, what: 'galletas' },
      ] }, 'La fracción de una cantidad se reparte en tantas partes iguales como dice el denominador y se toman las del numerador. $\\tfrac34$ de 24: cuatro partes de 6, se toman tres, $18$. $\\tfrac25$ de 30 es $12$; $\\tfrac56$ de 42, $35$; y $\\tfrac{3}{10}$ de 20, $6$.',
        { hint: 'El número de abajo dice en cuántas partes iguales cortar; el de arriba, cuántas de esas partes tomar.' }),
      play('agrupa-fraccion', 'Simplifica agrupando las partes de la barra', { rounds: [
        { num: 6, den: 8 }, { num: 9, den: 12 }, { num: 10, den: 15 }, { num: 12, den: 18 },
      ] }, 'Simplificar es juntar las partes en grupos iguales sin cortar ninguno: el grupo tiene que repartir justo las partes pintadas y las de toda la barra. El grupo más grande que sirve es el máximo común divisor: $\\tfrac68 = \\tfrac34$ (de a 2), $\\tfrac{9}{12} = \\tfrac34$ (de a 3), $\\tfrac{10}{15} = \\tfrac23$ (de a 5) y $\\tfrac{12}{18} = \\tfrac23$ (de a 6).',
        { hint: 'Un grupo sirve si cabe un número exacto de veces en las partes pintadas y también en toda la barra. Prueba grupos cada vez más grandes.' }),
      play('corta-igual', 'Recorta las barras en pedacitos del mismo tamaño para poder operar', { rounds: [
        { a: [1, 4], b: [2, 3] }, { a: [5, 6], b: [1, 4] }, { a: [3, 5], b: [1, 2], op: '-' }, { a: [7, 8], b: [1, 6], op: '-' },
      ] }, 'Solo se suman o restan pedazos del mismo tamaño: por eso se busca un denominador común. $\\tfrac14 + \\tfrac23 = \\tfrac{3}{12} + \\tfrac{8}{12} = \\tfrac{11}{12}$, $\\tfrac56 + \\tfrac14 = \\tfrac{13}{12}$, $\\tfrac35 - \\tfrac12 = \\tfrac{1}{10}$ y $\\tfrac78 - \\tfrac16 = \\tfrac{17}{24}$.',
        { hint: 'Busca un número de pedacitos que se pueda repartir en los cortes de la primera barra y también en los de la segunda: un múltiplo de los dos denominadores.' }),
      n11b[2], n11b[3]]);

    const n11c = ['cajas-numericas', 'lupa-densidad', 'ubica-en-recta', 'compas-raiz', 'acorrala-raiz', 'frena-aguja'].map(g => keep('alg-11c', g));
    setLesson('alg-11c', [n11c[0], n11c[1], n11c[2], n11c[3],
      play('espiral-teodoro', 'Arma la espiral de las raíces', { rounds: [{ n: 5 }, { n: 3 }, { n: 7 }, { n: 10 }] },
        'Cada triángulo tiene un cateto de 1 y otro igual a la hipotenusa anterior. Por Pitágoras, si la anterior mide $\\sqrt{k}$, la nueva mide $\\sqrt{k + 1}$: con 4 triángulos se llega a $\\sqrt5 \\approx 2.236$, con 2 a $\\sqrt3$, con 6 a $\\sqrt7$ y con 9 a $\\sqrt{10}$. En la recta quedan entre dos enteros: no son fracciones.',
        { hint: 'Mira la hipotenusa que tienes y cuánto aumenta lo de adentro de la raíz con cada triángulo nuevo.' }),
      n11c[4], n11c[5]]);

    const n12b = ['corta-rectangulo', 'inversos-gemelos'].map(g => keep('alg-12b', g));
    setLesson('alg-12b', [n12b[0],
      play('agrupa-amigos', 'Reagrupa la suma en parejas redondas', { rounds: [
        { nums: [17, 38, 83, 62], unit: 100 }, { nums: [26, 45, 74, 55], unit: 100 }, { nums: [8, 13, 92, 87], unit: 100 }, { nums: [36, 19, 64, 81], unit: 100 },
      ] }, 'Por la conmutativa y la asociativa se puede sumar en cualquier orden y agrupar como se quiera. $(17 + 83) + (38 + 62) = 100 + 100 = 200$; $(26 + 74) + (45 + 55) = 200$; $(8 + 92) + (13 + 87) = 200$ y $(36 + 64) + (19 + 81) = 200$.',
        { hint: 'Mira las unidades: busca parejas cuyas unidades sumen 10, y luego revisa si las decenas completan la centena.' }),
      play('multiplica-primero', 'Multiplica primero la pareja que da una cifra redonda', { rounds: [
        { nums: [25, 13, 4] }, { nums: [2, 37, 5] }, { nums: [17, 20, 5] }, { nums: [125, 3, 8] },
      ] }, 'En un producto el orden y los paréntesis tampoco cambian el resultado: $(25 \\cdot 4) \\cdot 13 = 1300$, $(2 \\cdot 5) \\cdot 37 = 370$, $17 \\cdot (20 \\cdot 5) = 1700$ y $(125 \\cdot 8) \\cdot 3 = 3000$. Elegir bien la primera pareja vuelve la cuenta fácil.',
        { hint: 'Busca dos factores que juntos den 10, 100 o 1000: 2 y 5, 4 y 25, 8 y 125.' }),
      n12b[1],
      play('une-rectangulos', 'Factor común: junta los rectángulos que comparten el alto', { rounds: [
        { base: [6, 7], others: [[6, 3], [4, 3]] }, { base: [4, 9], others: [[3, 9], [4, 6]] },
        { base: [5, 8], others: [[5, 2], [8, 5]] }, { base: [7, 4], others: [[7, 3], [2, 4], [7, 3]] },
      ] }, 'La distributiva leída al revés: si dos productos comparten un factor, sus rectángulos tienen el mismo alto y se pegan en uno solo. $6 \\cdot 7 + 6 \\cdot 3 = 6 \\cdot 10 = 60$; $4 \\cdot 9 + 4 \\cdot 6 = 4 \\cdot 15$; $5 \\cdot 8 + 5 \\cdot 2 = 5 \\cdot 10$; $7 \\cdot 4 + 7 \\cdot 3 + 7 \\cdot 3 = 7 \\cdot 10$. Un $8 \\cdot 5$ tiene alto 8: no comparte el 5 como alto.',
        { hint: 'Fíjate solo en el alto de cada rectángulo, el primer número: tiene que ser igual al de la base.' }),
      play('deshaz-camino', 'Regresa al número de partida deshaciendo los pasos', { rounds: [
        { x: 2, ops: [['×', 4], ['+', 3]], cards: [['+', -3], ['×', 0.25], ['+', 3], ['×', 4], ['×', -0.25]] },
        { x: -5, ops: [['+', 6], ['×', -2]], cards: [['×', -0.5], ['+', -6], ['×', 2], ['+', 6], ['×', 0.5]] },
        { x: 3, ops: [['×', 1 / 3], ['+', 4]], cards: [['+', -4], ['×', 3], ['+', 4], ['×', 1 / 3], ['×', -3]] },
      ] }, 'Sumar el opuesto deshace una suma y multiplicar por el recíproco deshace un producto, porque llevan al neutro: $a + (-a) = 0$ y $a \\cdot \\tfrac1a = 1$. Y se deshace al revés: lo último que se hizo es lo primero que se quita. $2 \\to 8 \\to 11$, y de regreso $11 - 3 = 8$, $8 \\cdot \\tfrac14 = 2$.',
        { hint: 'Empieza por la última puerta de la ida. ¿Qué número la deshace: el opuesto o el recíproco?' }),
      play('vagon-inverso', 'Inversos: lleva el vagón al 0 y la liga al largo 1', { rounds: [
        { title: 'Opuestos', items: [{ kind: '+', a: 5 }, { kind: '+', a: -3 }, { kind: '+', a: -6 }] },
        { title: 'Recíprocos', items: [{ kind: '×', a: [3, 1] }, { kind: '×', a: [2, 3] }, { kind: '×', a: [1, 4] }] },
      ] }, 'El opuesto lleva al neutro de la suma: $5 + (-5) = 0$. El recíproco lleva al neutro del producto: $3 \\cdot \\tfrac13 = 1$, $\\tfrac23 \\cdot \\tfrac32 = 1$ y $\\tfrac14 \\cdot 4 = 1$. El 0 no tendría recíproco: ninguna liga de largo 0 se estira hasta 1.',
        { hint: 'Para el vagón, suma lo mismo que está lejos del 0 pero hacia el otro lado. Para la liga, voltea la fracción.' })]);

    const n12c = ['arma-producto', 'cancela-balanza'].map(g => keep('alg-12c', g));
    setLesson('alg-12c', [n12c[0],
      play('resta-opuesto', 'Resta sumando el opuesto, con flechas', { min: -12, max: 12, rounds: [
        { a: 5, b: 8 }, { a: -3, b: -6 }, { a: 2, b: -4 }, { a: -1, b: 5 },
      ] }, 'Restar $b$ es sumar su opuesto: $a - b = a + (-b)$. Se voltea la flecha de $b$ y se pega a la de $a$: $5 - 8 = 5 + (-8) = -3$; $-3 - (-6) = -3 + 6 = 3$; $2 - (-4) = 6$; $-1 - 5 = -6$.',
        { hint: 'Primero voltea la flecha de abajo: el opuesto apunta al otro lado. Después pega su cola en la punta de la flecha de arriba.' }),
      play('voltea-flecha', 'Estira y voltea la flecha hasta el aro', { rounds: [
        { a: 3, target: -9 }, { a: -2, target: 8 }, { a: -6, target: -12 }, { a: 4, target: -16 },
      ] }, 'El multiplicador repite la flecha y, si es negativo, la refleja en el 0: $3 \\cdot (-3) = -9$, $(-2)(-4) = 8$, $(-6) \\cdot 2 = -12$ y $4 \\cdot (-4) = -16$. Dos negativos dan positivo porque voltear dos veces deja la flecha como estaba.',
        { hint: 'Decide cuántas copias de la flecha caben hasta el aro y mira de qué lado del 0 está el aro: así sabes si hay que voltear.' }),
      play('parte-flecha', 'Divide partiendo la flecha y volteando si hace falta', { min: -18, max: 18, rounds: [
        { a: -12, b: 3 }, { a: 15, b: -5 }, { a: -18, b: -6 }, { a: 7, b: 2 },
      ] }, 'Dividir es multiplicar por el recíproco: $a \\div b = a \\cdot \\tfrac1b$. Partir en 3 es tomar $\\tfrac13$: $(-12) \\div 3 = -4$. Si el divisor es negativo se voltea además: $15 \\div (-5) = -3$ y $(-18) \\div (-6) = 3$. Y $7 \\div 2 = 3.5$.',
        { hint: 'El número de pedazos es el valor del divisor sin signo. El signo del divisor dice si hay que voltear el pedazo.' }),
      n12c[1],
      play('capas-operacion', 'Resuelve capa por capa, cuidando los signos', { rounds: [
        { title: 'Con signos', items: [{ expr: '-3 * ( 4 - 6 ) + 5' }, { expr: '12 / -4 - 2 * -3' }, { expr: '-8 - ( 2 - 7 ) * 2' }] },
      ] }, 'Primero los paréntesis, luego × y ÷ de izquierda a derecha, y al final + y −, con la ley de los signos en cada paso: $-3(4 - 6) + 5 = -3(-2) + 5 = 11$; $12 \\div (-4) - 2(-3) = -3 + 6 = 3$; $-8 - (-5) \\cdot 2 = -8 + 10 = 2$.',
        { hint: 'Antes de operar dos números, mira sus signos: dos iguales dan positivo y dos distintos, negativo.' }),
      play('rebote-signos', 'Saltos con signo: cada salto multiplica por un negativo', { rounds: [
        { title: 'Saltos con signo', items: [{ f: -2, n: 2, target: 12 }, { f: -2, n: 3, target: 24 }, { f: -3, n: 2, target: -18 }] },
        { title: 'Pares e impares', items: [{ f: -1, n: 5, target: 4 }, { f: -2, n: 1, target: -10 }, { f: -2, n: 4, target: -16 }] },
      ] }, 'Cada salto multiplica por un negativo y cambia de lado del 0. Con un número par de saltos el signo vuelve a ser el del comienzo; con un número impar, cambia: $3 \\cdot (-2)^2 = 12$, $-3 \\cdot (-2)^3 = 24$, $-2 \\cdot (-3)^2 = -18$, $-4 \\cdot (-1)^5 = 4$.',
        { hint: 'Calcula primero cuánto multiplican todos los saltos juntos y con qué signo; después busca de dónde hay que salir.' })]);

    const n12d = ['tren-ordenado', 'dobla-la-recta', 'distancia-justa', 'dibuja-intervalo', 'serpiente-orden'].map(g => keep('alg-12d', g));
    setLesson('alg-12d', [n12d[0], n12d[1],
      play('espejo-desigualdad', 'Mira qué le pasa al orden al sumar o multiplicar', { rounds: [
        { op: '×', a: 2, b: 5, target: -6 }, { op: '+', a: -3, b: 1, target: 2 }, { op: '×', a: -4, b: 2, target: 2 }, { op: '×', a: 1, b: 3, target: 2 },
      ] }, 'Sumar el mismo número corre los dos puntos igual: el orden se conserva ($-3 < 1 \\Rightarrow 2 < 6$). Multiplicar por un positivo también lo conserva ($1 < 3 \\Rightarrow 2 < 6$). Multiplicar por un negativo refleja la recta en el 0 y el orden **se voltea**: $2 < 5 \\Rightarrow -6 > -15$ y $-4 < 2 \\Rightarrow 2 > -1$.',
        { hint: 'Busca el número que lleva a a la bandera. Luego compara: ¿b quedó a la derecha o a la izquierda de a?' }),
      n12d[2], n12d[3],
      play('correa-del-perro', 'Pon el poste, la correa y la zona de cada desigualdad', { min: -8, max: 8, rounds: [
        { txt: '|x − 3| > 2', c: 3, r: 2, out: true, closed: false }, { txt: '|x + 2| ≥ 4', c: -2, r: 4, out: true, closed: true }, { txt: '|x| < 5', c: 0, r: 5, out: false, closed: false },
      ] }, '$|x - c|$ es la distancia de $x$ al poste $c$. «Menor que» es lo que alcanza la correa; «mayor que» es lo que queda fuera de su alcance, a los dos lados. $|x - 3| > 2$: $x < 1$ o $x > 5$. $|x + 2| \\ge 4$: $x \\le -6$ o $x \\ge 2$ (el poste está en $-2$). $|x| < 5$: $-5 < x < 5$.',
        { hint: 'Escribe la desigualdad como distancia: |x + 2| es la distancia de x a −2. Luego decide si la zona es adentro o afuera del alcance.' }),
      n12d[4]]);

    setExam('numeros', [
      ['alg-11', 'Restar es quitar fichas; si no hay de las que hay que quitar, se agregan pares cero.',
        play('pares-cero', 'Calcula con fichas', { rounds: [{ op: '-', a: -1, b: -3 }, { op: '+', a: 4, b: -7 }] }, '$-1 - (-3) = 2$ y $4 + (-7) = -3$.', { hint: 'Un par + y − vale cero.' })],
      ['alg-11', 'El cambio es después menos antes, con su signo.',
        play('flecha-resta', 'Pon la flecha del cambio', { min: -9, max: 9, rounds: [{ text: 'La temperatura sube de −6 °C a −1 °C', from: -6, to: -1 }] }, '$-1 - (-6) = 5$.', { hint: 'Cola en el antes, punta en el después.' })],
      ['alg-11b', 'Simplificar es agrupar partes sin cortar ninguna: el grupo más grande es el máximo común divisor.',
        play('agrupa-fraccion', 'Simplifica agrupando', { rounds: [{ num: 8, den: 12 }] }, '$\\tfrac{8}{12} = \\tfrac23$, de a 4.', { hint: 'Prueba grupos cada vez más grandes.' })],
      ['alg-11b', 'Para sumar fracciones hace falta un denominador común.',
        play('corta-igual', 'Recorta en pedacitos iguales', { rounds: [{ a: [2, 5], b: [1, 3] }] }, '$\\tfrac25 + \\tfrac13 = \\tfrac{6}{15} + \\tfrac{5}{15} = \\tfrac{11}{15}$.', { hint: 'Busca un múltiplo de los dos denominadores.' })],
      ['alg-11c', 'Cada triángulo de la espiral suma uno bajo la raíz: $\\sqrt{k} \\to \\sqrt{k + 1}$.',
        play('espiral-teodoro', 'Arma la espiral', { rounds: [{ n: 6 }] }, 'Con 5 triángulos se llega a $\\sqrt6 \\approx 2.449$.', { hint: 'Cuenta los triángulos desde $\\sqrt2$.' })],
      ['alg-11c', 'La diagonal de un rectángulo de lados a y b mide $\\sqrt{a^2 + b^2}$.',
        play('compas-raiz', 'Elige los lados del rectángulo para que el compás caiga en la banderita', { rounds: [{ n: 13 }], max: 4 }, '$2^2 + 3^2 = 13$: la diagonal mide $\\sqrt{13}$.', { hint: 'Busca dos cuadrados que sumen 13.' })],
      ['alg-12b', 'El opuesto deshace una suma y el recíproco un producto; se deshace en orden contrario.',
        play('deshaz-camino', 'Regresa al número de partida', { rounds: [{ x: 4, ops: [['+', -7], ['×', 2]], cards: [['×', 0.5], ['+', 7], ['×', 2], ['+', -7]] }] }, '$4 \\to -3 \\to -6$; de regreso $-6 \\cdot \\tfrac12 = -3$ y $-3 + 7 = 4$.', { hint: 'Empieza por la última puerta.' })],
      ['alg-12b', 'La conmutativa y la asociativa permiten sumar en el orden más cómodo.',
        play('agrupa-amigos', 'Suma en parejas redondas', { rounds: [{ nums: [47, 29, 53, 71], unit: 100 }] }, '$(47 + 53) + (29 + 71) = 200$.', { hint: 'Mira las unidades.' })],
      ['alg-12c', 'Restar es sumar el opuesto.',
        play('resta-opuesto', 'Resta sumando el opuesto', { min: -12, max: 12, rounds: [{ a: -4, b: 3 }] }, '$-4 - 3 = -4 + (-3) = -7$.', { hint: 'Voltea y pega.' })],
      ['alg-12c', 'Dividir es multiplicar por el recíproco; el signo sigue la ley de los signos.',
        play('parte-flecha', 'Divide partiendo la flecha', { min: -18, max: 18, rounds: [{ a: -15, b: -3 }] }, '$(-15) \\div (-3) = 5$.', { hint: 'Tres pedazos y voltear.' })],
      ['alg-12d', 'Multiplicar por un negativo voltea el orden.',
        play('espejo-desigualdad', 'Mira qué le pasa al orden', { rounds: [{ op: '×', a: -3, b: 1, target: 6 }] }, 'Por $-2$: $-3 < 1 \\Rightarrow 6 > -2$.', { hint: 'Busca el factor que lleva a a la bandera.' })],
      ['alg-12d', '$|x - c| > r$ son los puntos a más de r del poste c, a los dos lados.',
        play('correa-del-perro', 'Pon el poste, la correa y la zona', { min: -8, max: 8, rounds: [{ txt: '|x + 1| > 3', c: -1, r: 3, out: true, closed: false }] }, '$x < -4$ o $x > 2$.', { hint: 'El poste está en −1.' })],
    ]);
  }
  // ───────── Mundo 3 · Escalas y Proporciones ─────────
  {
    const r12 = ['limonada', 'estira-foto'].map(g => keep('alg-12', g));
    setLesson('alg-12', [r12[0],
      play('barra-razon', 'Parte la cinta en la razón pedida', { rounds: [
        { T: 35, p: 2, q: 5, A: 'jugo', B: 'agua' }, { T: 24, p: 5, q: 3, A: 'rojas', B: 'azules' },
        { T: 36, p: 4, q: 5, A: 'niños', B: 'adultos' }, { T: 30, p: 1, q: 4, A: 'vinagre', B: 'aceite' },
      ] }, 'En $p : q$ el todo tiene $p + q$ partes iguales. En 35 con $2 : 5$ hay 7 partes de 5: quedan $10$ y $25$. Con $5 : 3$ en 24, 8 partes de 3: $15$ y $9$. Con $4 : 5$ en 36, partes de 4: $16$ y $20$. Con $1 : 4$ en 30, partes de 6: $6$ y $24$.',
        { hint: 'Suma los dos números de la razón: así sabes en cuántas partes iguales se reparte la cinta. Luego mira cuánto vale cada parte.' }),
      r12[1],
      play('rejilla-razon', 'Pinta las baldosas en la razón pedida', { rounds: [
        { rows: 3, cols: 5, p: 2, q: 3 }, { rows: 4, cols: 6, p: 1, q: 2 }, { rows: 3, cols: 6, p: 5, q: 1 }, { rows: 4, cols: 5, p: 3, q: 7 },
      ] }, 'Razones equivalentes: multiplicar los dos términos por el mismo número no cambia la razón. En 15 baldosas $2 : 3$ es $6 : 9$; en 24, $1 : 2$ es $8 : 16$; en 18, $5 : 1$ es $15 : 3$; en 20, $3 : 7$ es $6 : 14$.',
        { hint: 'El total de baldosas tiene que repartirse en p + q partes iguales: pinta p de esas partes.' }),
      play('receta-escala', 'Agranda o achica la receta', { rounds: [
        { base: 4, items: [['harina', 300, 'g'], ['leche', 200, 'mL'], ['azúcar', 80, 'g']], goal: [0, 450] },
        { base: 6, items: [['arroz', 450, 'g'], ['agua', 900, 'mL']], goal: [1, 300] },
        { base: 2, items: [['avena', 60, 'g'], ['leche', 250, 'mL']], goal: [1, 1250] },
      ] }, 'La razón entre ingredientes y porciones se conserva: si la harina pasa de 300 g a 450 g, se multiplicó por $\\tfrac32$, y las porciones también: $4 \\cdot \\tfrac32 = 6$. Con 300 mL de agua en lugar de 900 se divide entre 3: $2$ porciones. Y $1250$ mL de leche son 5 veces 250: $10$ porciones.',
        { hint: 'Compara la cantidad pedida con la de la receta: ¿por cuánto se multiplicó? Multiplica por lo mismo las porciones.' }),
      play('bici-cambios', 'Elige el piñón para llegar a la bandera', { rounds: [
        { title: 'Cambios', items: [{ front: 48, cogs: [16, 12, 24], turns: 3, target: 12 }, { front: 36, cogs: [12, 24, 18], turns: 4, target: 8 }, { front: 40, cogs: [10, 20, 16], turns: 2, target: 5 }] },
      ] }, 'Por cada pedalada la rueda da plato : piñón vueltas. $48 : 12 = 4$, y 3 pedaladas dan 12 vueltas. $36 : 18 = 2$, por 4 son 8. $40 : 16 = 2.5$, por 2 son 5.',
        { hint: 'Divide las vueltas de la meta entre las pedaladas: eso debe dar el plato dividido entre el piñón.' })]);

    const r12e = ['balanza-proporcion', 'sombra-arbol', 'cuadrado-media', 'duplica-magnitud', 'grafica-relacion', 'reparto'].map(g => keep('alg-12e', g));
    setLesson('alg-12e', [...r12e,
      play('llaves-tanque', 'Proporción inversa: llena el tanque a tiempo', { rounds: [
        { title: 'Más llaves, menos tiempo', items: [{ taps: 2, hours: 6, target: 3 }, { taps: 3, hours: 8, target: 6 }, { taps: 4, hours: 3, target: 2 }] },
      ] }, 'Llaves y horas son inversamente proporcionales: el producto se conserva. $2 \\cdot 6 = 12$, así que en 3 horas hacen falta $12 \\div 3 = 4$ llaves; $3 \\cdot 8 = 24$ da 4 llaves para 6 horas; $4 \\cdot 3 = 12$ da 6 llaves para 2 horas.',
        { hint: 'Multiplica las llaves por las horas del dato: ese producto se mantiene. Divide entre las horas de la meta.' })]);

    const r12f = ['arma-regla', 'bascula', 'la-obra', 'engranajes', 'resortera-tres'].map(g => keep('alg-12f', g));
    setLesson('alg-12f', [r12f[0], r12f[1], r12f[2],
      play('mapa-escala', 'Ubica el pueblo a la distancia real', { rounds: [
        { cm: 1, km: 25, real: 150 }, { cm: 2, km: 15, real: 60 }, { cm: 1, km: 40, real: 100 }, { cm: 4, km: 50, real: 75 },
      ] }, 'Es una regla de tres directa: más kilómetros, más centímetros. $150 \\div 25 = 6$ cm; $60$ km son 4 veces 15, así que $4 \\cdot 2 = 8$ cm; $100 \\div 40 = 2.5$ cm; y 75 km son $\\tfrac32$ de 50: $6$ cm.',
        { hint: 'Busca cuántos km vale un solo centímetro (reducir a la unidad) y cuántos de esos caben en la distancia real.' }),
      r12f[3], r12f[4]]);

    const r13 = ['cuadricula-cien', 'rueda-porcentaje', 'cruz-porcentaje', 'mezcla'].map(g => keep('alg-13', g));
    setLesson('alg-13', [r13[0], r13[1],
      play('pinta-personas', 'Pinta a las personas que pide cada ronda', { rounds: [
        { total: 20, pct: 45, what: 'usan gafas' }, { total: 40, pct: 15, what: 'trotan' }, { total: 25, pct: 68, what: 'leen' }, { total: 8, pct: 75, what: 'cantan' },
      ] }, 'El por ciento es de cada 100: en un grupo de 20, cada persona es el 5 %, así que el 45 % son 9. En 40, cada una es 2.5 %: el 15 % son 6. En 25, cada una es 4 %: el 68 % son 17. En 8, el 75 % son tres cuartos: 6.',
        { hint: 'Averigua qué porcentaje vale una sola persona del grupo (100 entre el total) y cuántas hacen falta.' }),
      r13[2], r13[3],
      play('tanque-porcentaje', 'Llena el tanque al porcentaje pedido', { rounds: [
        { title: 'Litros', items: [{ cap: 80, pct: 35, step: 2 }, { cap: 60, pct: 15, step: 3 }, { cap: 200, pct: 12, step: 4 }] },
        { title: 'Más finos', items: [{ cap: 50, pct: 8, step: 2 }, { cap: 120, pct: 75, step: 6 }, { cap: 40, pct: 5, step: 1 }] },
      ] }, 'El $p\\,\\%$ de una capacidad es $\\tfrac{p}{100}$ de ella: $0.35 \\cdot 80 = 28$ L, $0.15 \\cdot 60 = 9$ L, $0.12 \\cdot 200 = 24$ L, $0.08 \\cdot 50 = 4$ L, $\\tfrac34$ de 120 son 90 L y el 5 % de 40 son 2 L.',
        { hint: 'Calcula primero el 1 % o el 10 % del tanque y luego junta las veces que haga falta.' })]);

    const r13c = ['estira-barra', 'etiqueta-rebaja', 'bodegas'].map(g => keep('alg-13c', g));
    setLesson('alg-13c', [r13c[0], r13c[1],
      play('factor-cambio', 'Encuentra el factor del cambio', { rounds: [
        { from: 80, to: 92 }, { from: 120, to: 90 }, { from: 40, to: 50 }, { from: 50, to: 40 },
      ] }, 'Cambiar un $r\\,\\%$ es multiplicar por $1 \\pm \\tfrac{r}{100}$, y el porcentaje se mide sobre el valor de antes: $80 \\cdot 1.15 = 92$ (+15 %), $120 \\cdot 0.75 = 90$ (−25 %). De 40 a 50 es $\\times 1.25$ (+25 %), pero de 50 a 40 es $\\times 0.8$ (−20 %): no es simétrico.',
        { hint: 'Divide el valor de después entre el de antes: ese es el factor. Si es mayor que 1 aumentó; si es menor, bajó.' }),
      r13c[2],
      play('precio-original', 'Encuentra el precio de antes', { rounds: [
        { r: -20, now: 48, step: 5, max: 100 }, { r: -25, now: 90, step: 5, max: 160 }, { r: 15, now: 69, step: 5, max: 100 }, { r: -40, now: 27, step: 5, max: 60 },
      ] }, 'Para volver se divide entre el factor: $48 \\div 0.8 = 60$, $90 \\div 0.75 = 120$, $69 \\div 1.15 = 60$, $27 \\div 0.6 = 45$. Sumar el 20 % a 48 daría 57.6, no 60: el porcentaje se calculó sobre el precio de antes.',
        { hint: 'El precio de ahora es el de antes por el factor. Prueba un precio de antes y mira si al aplicar el cambio sale la etiqueta.' }),
      play('rampa-precio', 'Elige el sello para que la etiqueta llegue con su precio', { rounds: [
        { title: 'Descuentos', items: [{ from: 200, to: 170 }, { from: 80, to: 60 }, { from: 50, to: 45 }] },
        { title: 'Aumentos', items: [{ from: 120, to: 150 }, { from: 40, to: 46 }, { from: 300, to: 345 }] },
      ] }, 'El porcentaje es el cambio dividido entre el precio de arriba: de 200 a 170 bajan 30, que es el 15 % de 200; de 80 a 60, el 25 %; de 50 a 45, el 10 %. De 120 a 150 sube 30: el 25 %; de 40 a 46 y de 300 a 345, el 15 %.',
        { hint: 'Mira cuánto cambió el precio y qué parte es eso del precio de arriba.' })]);

    const r13d = ['cascada', 'rebote', 'dos-etapas'].map(g => keep('alg-13d', g));
    setLesson('alg-13d', [r13d[0], r13d[1],
      play('semanas-rebaja', 'Cambios repetidos: ¿en qué semana cruza la línea?', { rounds: [
        { r: -10, line: 50 }, { r: -20, line: 30 }, { r: 5, line: 150 }, { r: -30, line: 10 },
      ] }, 'Repetir un cambio es multiplicar otra vez por el mismo factor: $100 \\cdot 0.9^n$. $0.9^6 \\approx 0.53$ y $0.9^7 \\approx 0.48$: la semana 7. $0.8^6 \\approx 0.26$: la 6. $1.05^9 \\approx 1.55$: la 9. $0.7^7 \\approx 0.08$: la 7. No basta con multiplicar el porcentaje por las semanas.',
        { hint: 'Cada semana se multiplica por el mismo factor. Mira las barras: ¿cuál es la primera que cruza la línea?' }),
      r13d[2],
      play('sube-y-baja', 'Sube y baja el mismo porcentaje', { rounds: [{ end: 91 }, { end: 84 }, { end: 96 }, { end: 75 }] },
        'Subir $x$ y bajar $x$ multiplica por $(1 + x)(1 - x) = 1 - x^2$: siempre queda por debajo. Con 30 % queda $100(1 - 0.09) = 91$; con 40 %, 84; con 20 %, 96; con 50 %, 75.',
        { hint: 'Después de subir, el porcentaje de bajada se calcula sobre un precio más grande. Mira cuánto se pierde con cada porcentaje.' }),
      play('rompe-cambios', 'Mueve la paleta y manda la pelota al ladrillo del resultado', { rounds: [
        { title: 'Dos cambios', items: [
          { ask: '100 → −20 % → −10 %', options: ['72', '70', '80'], answer: 0 },
          { ask: '200 → +10 % → +10 %', options: ['240', '220', '242'], answer: 2 },
          { ask: '50 → −50 % → +50 %', options: ['50', '37.5', '25'], answer: 1 }] },
      ] }, 'Los cambios seguidos se multiplican: $100 \\cdot 0.8 \\cdot 0.9 = 72$; $200 \\cdot 1.1 \\cdot 1.1 = 242$; $50 \\cdot 0.5 \\cdot 1.5 = 37.5$. Sumar los porcentajes daría otra cosa.',
        { hint: 'Aplica el primer cambio, y el segundo sobre lo que resultó.' })]);

    setExam('razones', [
      ['alg-12', 'En $p : q$ el todo tiene $p + q$ partes iguales.',
        play('barra-razon', 'Parte la cinta', { rounds: [{ T: 28, p: 3, q: 4, A: 'té', B: 'leche' }] }, '$12$ de té y $16$ de leche.', { hint: 'Siete partes de 4.' })],
      ['alg-12', 'Las razones equivalentes multiplican los dos términos por lo mismo.',
        play('rejilla-razon', 'Pinta en la razón', { rounds: [{ rows: 2, cols: 6, p: 1, q: 3 }] }, '$3 : 9 = 1 : 3$.', { hint: 'Cuatro partes de 3.' })],
      ['alg-12e', 'En el reparto proporcional se suman las partes y el total se divide en esa razón.',
        play('barra-razon', 'Reparte la cinta', { rounds: [{ T: 45, p: 4, q: 5, A: 'Ana', B: 'Beto' }] }, 'Nueve partes de 5: 20 y 25.', { hint: 'Suma 4 + 5.' })],
      ['alg-12e', 'En una proporción directa el cociente se conserva.',
        play('receta-escala', 'Ajusta la receta', { rounds: [{ base: 3, items: [['tomate', 6, 'u'], ['cebolla', 2, 'u']], goal: [0, 14] }] }, 'Dos tomates por porción: 7 porciones.', { hint: 'Reduce a una porción.' })],
      ['alg-12f', 'Con una escala se arma una regla de tres directa.',
        play('mapa-escala', 'Ubica el pueblo', { rounds: [{ cm: 1, km: 30, real: 105 }, { cm: 3, km: 20, real: 50 }] }, '$105 \\div 30 = 3.5$ cm y $50 \\cdot 3 \\div 20 = 7.5$ cm.', { hint: 'Reduce a la unidad.' })],
      ['alg-12f', 'En la proporción inversa lo que se conserva es el producto.',
        play('la-obra', 'Deja en la obra los obreros justos', { workers: 6, days: 20, askDays: 15, max: 12 }, '$6 \\cdot 20 = 120$ jornadas: en 15 días hacen falta 8 obreros.', { hint: 'Obreros × días se mantiene.' })],
      ['alg-13', 'El $p\\,\\%$ es $p$ de cada 100.',
        play('pinta-personas', 'Pinta a las personas', { rounds: [{ total: 20, pct: 65, what: 'votaron' }] }, 'Cada persona es el 5 %: 13.', { hint: '100 entre 20.' })],
      ['alg-13', 'Un porcentaje es una razón parte : todo con el todo en 100.',
        play('cuadricula-cien', 'Pinta en la cuadrícula el porcentaje', { rounds: [{ ask: '3 de cada 4', count: 75 }] }, '$\\tfrac34 = \\tfrac{75}{100}$.', { hint: 'Lleva el denominador a 100.' })],
      ['alg-13c', 'Un cambio porcentual es un factor sobre el valor de antes.',
        play('factor-cambio', 'Encuentra el factor', { rounds: [{ from: 60, to: 45 }] }, '$\\times 0.75$: −25 %.', { hint: 'Divide después entre antes.' })],
      ['alg-13c', 'Para recuperar el precio de antes se divide entre el factor.',
        play('precio-original', 'Encuentra el precio de antes', { rounds: [{ r: -30, now: 56, step: 5, max: 120 }] }, '$56 \\div 0.7 = 80$.', { hint: 'Prueba precios y aplica el cambio.' })],
      ['alg-13d', 'Un cambio repetido es una potencia del factor.',
        play('semanas-rebaja', '¿En qué semana cruza la línea?', { rounds: [{ r: -15, line: 50 }] }, '$0.85^4 \\approx 0.52$ y $0.85^5 \\approx 0.44$: la semana 5.', { hint: 'Mira las barras.' })],
      ['alg-13d', 'Subir y bajar el mismo porcentaje deja el precio por debajo: $(1 + x)(1 - x) = 1 - x^2$.',
        play('sube-y-baja', 'Sube y baja el mismo porcentaje', { rounds: [{ end: 99 }] }, 'Con 10 %: $100 \\cdot 0.99 = 99$.', { hint: '$1 - x^2$.' })],
    ]);
  }
  // ───────── Mundo 4 · Exponentes y Radicales ─────────
  {
    const p21a = ['arbol-potencia', 'torre-producto', 'pares-negativos', 'torre-pisos'].map(g => keep('alg-21a', g));
    setLesson('alg-21a', [p21a[0], p21a[1],
      play('escalera-potencias', 'Sube y baja por la escalera de potencias', { rounds: [
        { base: 2, num: 1, den: 8 }, { base: 5, num: 1, den: 1 }, { base: 10, num: 1, den: 100 }, { base: 4, num: 64, den: 1 },
      ] }, 'Bajar un escalón es dividir entre la base. Por eso $5^0 = 5 \\div 5 = 1$ (no 0), y por debajo del cero salen fracciones: $2^{-3} = \\tfrac18$ y $10^{-2} = \\tfrac{1}{100}$. Y $4^3 = 64$.',
        { hint: 'Desde $b^1 = b$, cada escalón hacia abajo divide entre la base y cada uno hacia arriba multiplica.' }),
      p21a[2],
      play('cubo-bloques', 'Arma el cubo con los bloques pedidos', { rounds: [{ vol: 27 }, { vol: 64 }, { vol: 8 }, { vol: 125 }] },
        'El cubo de un número es el volumen de un cubo de esa arista: $3^3 = 27$, $4^3 = 64$, $2^3 = 8$ y $5^3 = 125$. Al doblar la arista el volumen se multiplica por 8.',
        { hint: 'Multiplica la arista por sí misma tres veces: largo por ancho por alto.' }),
      p21a[3]]);

    const p21b = ['cuenta-factores', 'cambia-de-piso', 'salta-la-coma'].map(g => keep('alg-21b', g));
    setLesson('alg-21b', [p21b[0],
      play('cancela-pisos', 'Divide potencias cancelando por parejas', { rounds: [
        { a: 7, b: 3, v: 'x' }, { a: 2, b: 5, v: 'y' }, { a: 4, b: 4, v: 'a' }, { a: 6, b: 1, v: 'm' },
      ] }, 'Cada pareja $\\tfrac{x}{x}$ vale 1, así que se restan los exponentes: $\\tfrac{x^7}{x^3} = x^4$. Si abajo hay más, sobran abajo: $\\tfrac{y^2}{y^5} = \\tfrac{1}{y^3} = y^{-3}$. Con los mismos, todo se cancela: $\\tfrac{a^4}{a^4} = a^0 = 1$.',
        { hint: 'Cancela de a una pareja: una de arriba con una de abajo. Al final cuenta cuántas quedan y dónde.' }),
      p21b[1],
      play('copias-potencia', 'Potencia de una potencia: copia la caja', { rounds: [
        { a: 3, total: 12, v: 'x' }, { a: 2, total: 10, v: 'y' }, { a: 4, total: 8, v: 'a' }, { a: 5, total: 15, v: 'b' },
      ] }, 'Elevar $x^a$ a la $b$ es poner $b$ copias de la caja, y cada caja trae $a$ factores: $(x^a)^b = x^{ab}$. $(x^3)^4 = x^{12}$, $(y^2)^5 = y^{10}$, $(a^4)^2 = a^8$, $(b^5)^3 = b^{15}$.',
        { hint: 'Cada copia trae los mismos factores. ¿Cuántas cajas iguales hacen falta para juntar todos los pedidos?' }),
      p21b[2],
      play('escala-leyes', 'Lleva al escalador a la bandera usando **todas** las tarjetas: el orden importa', { rounds: [
        { title: 'Dos tarjetas', items: [{ start: 2, cards: [{ op: 'mul', k: 1 }, { op: 'pow', k: 3 }], target: 7 }, { start: 3, cards: [{ op: 'pow', k: 2 }, { op: 'div', k: 1 }], target: 4 }] },
        { title: 'Tres tarjetas', items: [{ start: 2, cards: [{ op: 'pow', k: 2 }, { op: 'div', k: 4 }, { op: 'mul', k: 3 }], target: 6 }, { start: 1, cards: [{ op: 'div', k: 5 }, { op: 'mul', k: 2 }, { op: 'pow', k: 3 }], target: 4 }] },
      ] }, 'Multiplicar por $x^k$ suma $k$ al exponente, dividir lo resta y elevar a la $k$ lo multiplica. Como elevar multiplica todo lo que se lleva, el orden cambia el resultado: desde $x^2$, primero $(\\;)^3$ y luego $\\cdot x$ deja $x^7$; al revés daría $x^9$.',
        { hint: 'Fíjate cuándo te conviene elevar: multiplica todo lo que llevas hasta ese momento.' })]);

    const p22a = ['lado-del-cuadrado', 'reparte-factores', 'siembra-raices'].map(g => keep('alg-22a', g));
    setLesson('alg-22a', [p22a[0], p22a[1],
      play('fraccion-exponente', 'El exponente fraccionario: raíz y potencia', { rounds: [
        { a: 27, target: 9 }, { a: 16, target: 8 }, { a: 64, target: 16 }, { a: 81, target: 27 },
      ] }, 'En $a^{m/n}$ el denominador es el índice de la raíz y el numerador la potencia: $27^{2/3} = (\\sqrt[3]{27})^2 = 3^2 = 9$, $16^{3/4} = 2^3 = 8$, $64^{2/3} = 4^2 = 16$ y $81^{3/4} = 3^3 = 27$.',
        { hint: 'Busca primero una raíz que deje un número entero pequeño; después mira a qué potencia hay que elevarlo.' }),
      play('absoluto-raiz', 'La raíz de un cuadrado es el valor absoluto', { rounds: [
        { kind: 'eq', v: 4, neg: true }, { kind: 'neq' }, { kind: 'eq', v: 3, neg: false }, { kind: 'eq', v: 6, neg: true },
      ] }, 'Al elevar al cuadrado se pierde el signo y la raíz devuelve el positivo: $\\sqrt{(-4)^2} = \\sqrt{16} = 4 = |-4|$. Por eso $\\sqrt{x^2} = |x|$, que es distinto de $x$ cuando $x$ es negativo.',
        { hint: 'Prueba con un número negativo: ¿qué queda después de elevarlo al cuadrado y sacarle raíz?' }),
      play('suma-raices', 'La raíz no se reparte en una suma', { rounds: [{ a: 9, b: 16 }, { a: 36, b: 64 }, { a: 1, b: 3 }, { a: 4, b: 5 }] },
        'El cuadrado nuevo tiene el área de los dos: $\\sqrt{9 + 16} = \\sqrt{25} = 5$, pero $\\sqrt9 + \\sqrt{16} = 7$. Igual $\\sqrt{100} = 10 \\ne 14$, $\\sqrt4 = 2 \\ne 1 + \\sqrt3$ y $\\sqrt9 = 3 \\ne 2 + \\sqrt5$.',
        { hint: 'Suma primero las dos áreas y busca el lado de un cuadrado con esa área.' }),
      p22a[2]]);

    const p22b = ['saca-del-radical', 'parte-baldosa', 'tabla-conjugado', 'muro-radicales'].map(g => keep('alg-22b', g));
    setLesson('alg-22b', [p22b[0], p22b[1],
      play('copias-raiz', 'Mete el coeficiente al radical', { rounds: [{ k: 3, n: 5 }, { k: 2, n: 7 }, { k: 4, n: 2 }, { k: 5, n: 3 }] },
        '$k\\sqrt n$ son $k$ segmentos de $\\sqrt n$, y miden lo mismo que $\\sqrt{k^2 n}$: $3\\sqrt5 = \\sqrt{45}$, $2\\sqrt7 = \\sqrt{28}$, $4\\sqrt2 = \\sqrt{32}$ y $5\\sqrt3 = \\sqrt{75}$. Al revés, sacar del radical es encontrar ese cuadrado escondido.',
        { hint: 'Para entrar a la raíz, el coeficiente entra elevado al cuadrado.' }),
      play('racionaliza-uno', 'Racionaliza con un uno disfrazado', { rounds: [
        { k: 6, n: 3, cards: [2, 3, -3, 6] }, { k: 5, n: 2, cards: [-2, 5, 2, 3] }, { k: 10, n: 5, cards: [5, 10, -5, 2] },
      ] }, 'Multiplicar por $\\tfrac{\\sqrt n}{\\sqrt n}$ es multiplicar por 1, y abajo queda $\\sqrt n \\cdot \\sqrt n = n$: $\\tfrac{6}{\\sqrt3} = \\tfrac{6\\sqrt3}{3} = 2\\sqrt3$, $\\tfrac{5}{\\sqrt2} = \\tfrac{5\\sqrt2}{2}$, $\\tfrac{10}{\\sqrt5} = 2\\sqrt5$. Otro uno deja la raíz abajo.',
        { hint: '¿Qué hay que multiplicar por la raíz de abajo para que deje de ser raíz?' }),
      p22b[2], p22b[3]]);

    setExam('potencias', [
      ['alg-21a', 'Bajar un escalón divide entre la base: $b^0 = 1$ y $b^{-n} = \\tfrac{1}{b^n}$.',
        play('escalera-potencias', 'Busca el exponente', { rounds: [{ base: 2, num: 1, den: 4 }, { base: 10, num: 1000, den: 1 }] }, '$2^{-2} = \\tfrac14$ y $10^3 = 1000$.', { hint: 'Cuenta escalones desde $b^1$.' })],
      ['alg-21b', 'Al dividir potencias de la misma base se restan los exponentes.',
        play('cancela-pisos', 'Cancela por parejas', { rounds: [{ a: 9, b: 4, v: 'z' }] }, '$\\tfrac{z^9}{z^4} = z^5$.', { hint: 'Cada pareja vale 1.' })],
      ['alg-21b', 'Potencia de una potencia: se multiplican los exponentes.',
        play('copias-potencia', 'Copia la caja', { rounds: [{ a: 2, total: 12, v: 'x' }] }, '$(x^2)^6 = x^{12}$.', { hint: 'Cada caja trae 2 factores.' })],
      ['alg-22a', '$a^{m/n} = (\\sqrt[n]{a})^m$.',
        play('fraccion-exponente', 'Raíz y potencia', { rounds: [{ a: 125, target: 25 }] }, '$125^{2/3} = 5^2 = 25$.', { hint: 'Saca primero la raíz.' })],
      ['alg-22a', 'La raíz no se reparte en una suma.',
        play('suma-raices', 'Arma el cuadrado', { rounds: [{ a: 64, b: 36 }] }, '$\\sqrt{100} = 10 \\ne 8 + 6$.', { hint: 'Suma las áreas.' })],
      ['alg-22b', '$k\\sqrt n = \\sqrt{k^2 n}$.',
        play('copias-raiz', 'Una sola raíz', { rounds: [{ k: 3, n: 7 }] }, '$3\\sqrt7 = \\sqrt{63}$.', { hint: 'El 3 entra como 9.' })],
      ['alg-22b', 'Racionalizar es multiplicar por un uno que quita la raíz de abajo.',
        play('racionaliza-uno', 'Quita la raíz de abajo', { rounds: [{ k: 4, n: 7, cards: [7, -7, 2] }] }, '$\\tfrac{4}{\\sqrt7} = \\tfrac{4\\sqrt7}{7}$.', { hint: 'La misma raíz arriba y abajo.' })],
    ]);
  }
  // ───────── Mundo 5 · Sucesiones y Series ─────────
  {
    const s14 = ['pisa-huellas', 'escalera-aritmetica', 'cuenta-saltos', 'traza-progresion'].map(g => keep('alg-14', g));
    setLesson('alg-14', [s14[0], s14[1],
      play('goteo-tanque', 'El tanque que gotea: una progresión que baja', { rounds: [
        { a1: 60, d: -4, target: 36 }, { a1: 90, d: -8, target: 34 }, { a1: 75, d: -6, target: 9 },
      ] }, 'Con diferencia negativa la progresión baja: $a_n = a_1 + (n - 1)d$. $60 - 4(n - 1) = 36$ da $n - 1 = 6$: la medición 7. $90 - 8 \\cdot 7 = 34$: la 8. $75 - 6 \\cdot 11 = 9$: la 12.',
        { hint: 'Calcula cuánto tiene que bajar y cuántas horas tarda en bajar eso; la medición es una más que las horas.' }),
      s14[2],
      play('poste-cerca', 'Los postes de la cerca: términos y saltos', { rounds: [
        { L: 24, d: 3 }, { L: 50, d: 5 }, { L: 18, d: 2 }, { L: 36, d: 4 },
      ] }, 'Entre el primer poste y el último hay un tramo menos que postes, igual que entre $a_1$ y $a_n$ hay $n - 1$ saltos: $24 \\div 3 = 8$ tramos, 9 postes; $50 \\div 5 = 10$ tramos, 11 postes; 9 tramos, 10 postes; 9 tramos, 10 postes.',
        { hint: 'Cuenta primero los tramos que caben en la cerca; los postes son uno más, porque las dos puntas llevan poste.' }),
      s14[3]]);

    const s14b = ['dos-escaleras', 'parejas-gauss', 'suma-filas', 'encesta-suma'].map(g => keep('alg-14b', g));
    setLesson('alg-14b', [s14b[0], s14b[1],
      play('nivela-barras', 'Nivela las barras: la suma es n por el promedio', { rounds: [
        { a1: 3, d: 2, n: 6 }, { a1: 2, d: 3, n: 5 }, { a1: 5, d: 4, n: 4 }, { a1: 1, d: 1, n: 8 },
      ] }, 'En una progresión aritmética lo que sobra a un lado del promedio llena lo que falta al otro: todas las barras quedan a la altura $\\tfrac{a_1 + a_n}{2}$. Por eso $S_n = n \\cdot \\tfrac{a_1 + a_n}{2}$: $6 \\cdot 8 = 48$, $5 \\cdot 8 = 40$, $4 \\cdot 11 = 44$ y $8 \\cdot 4.5 = 36$.',
        { hint: 'La línea queda justo entre la primera y la última barra: promedia esas dos alturas.' }),
      s14b[2],
      play('alcancia-semanas', 'La alcancía: ahorra un poco más cada semana', { rounds: [
        { a1: 2, d: 1, goal: 27 }, { a1: 4, d: 4, goal: 40 }, { a1: 2, d: 2, goal: 56 }, { a1: 5, d: 2, goal: 60 },
      ] }, 'El total es la suma de la progresión: $S_n = \\tfrac{n(a_1 + a_n)}{2}$. $2 + 3 + \\cdots + 7 = 27$ en 6 semanas; $4 + 8 + 12 + 16 = 40$ en 4; $2 + 4 + \\cdots + 14 = 56$ en 7; $5 + 7 + \\cdots + 15 = 60$ en 6.',
        { hint: 'Ve sumando semana a semana, o usa n por el promedio de la primera y la última semana.' }),
      s14b[3]]);

    const s14c = ['rebota-pelota', 'rellena-medios', 'dobla-fichas'].map(g => keep('alg-14c', g));
    setLesson('alg-14c', [s14c[0],
      play('razon-terminos', 'Halla la razón con dos términos', { rounds: [
        { i: 2, ai: 3, j: 5, aj: 81 }, { i: 1, ai: 64, j: 4, aj: 8 }, { i: 3, ai: 2, j: 5, aj: 50 }, { i: 1, ai: 5, j: 3, aj: 45 },
      ] }, 'Entre $a_i$ y $a_j$ hay $j - i$ multiplicaciones por $r$: $r^{j - i} = \\tfrac{a_j}{a_i}$. $r^3 = 27$ da $r = 3$; $r^3 = \\tfrac18$ da $r = \\tfrac12$; $r^2 = 25$ da $r = 5$ (o $-5$); $r^2 = 9$ da $r = 3$ o $r = -3$: con un número par de pasos, el signo no se ve.',
        { hint: 'Divide el término de adelante entre el de atrás y cuenta cuántas veces se multiplicó.' }),
      s14c[1],
      play('carrera-crecimiento', 'Sumar o multiplicar: ¿cuándo gana la geométrica?', { rounds: [
        { a: 10, d: 5, g: 1, r: 2 }, { a: 20, d: 10, g: 2, r: 3 }, { a: 50, d: 20, g: 1, r: 3 },
      ] }, 'La aritmética suma siempre lo mismo y la geométrica multiplica: al principio la primera va adelante, pero la segunda termina pasándola. $2^6 = 64 > 40$ en el término 7; $2 \\cdot 3^3 = 54 > 50$ en el 4; $3^5 = 243 > 150$ en el 6.',
        { hint: 'Compara las dos barras puesto por puesto y busca la primera vez que la coral es más alta.' }),
      play('cultivo-celulas', 'El cultivo: ¿qué generación tiene tantas células?', { rounds: [
        { a1: 3, r: 2, target: 96 }, { a1: 1, r: 3, target: 243 }, { a1: 5, r: 4, target: 320 }, { a1: 2, r: 5, target: 250 },
      ] }, '$a_n = a_1 \\cdot r^{n - 1}$: $3 \\cdot 2^5 = 96$ (generación 6), $3^5 = 243$ (6), $5 \\cdot 4^3 = 320$ (4) y $2 \\cdot 5^3 = 250$ (4).',
        { hint: 'Divide la meta entre lo del comienzo y busca qué potencia de la razón da eso.' }),
      s14c[2]]);

    const s14d = ['resta-corrida', 'limite-serie', 'rana-zenon'].map(g => keep('alg-14d', g));
    setLesson('alg-14d', [s14d[0],
      play('torre-geometrica', 'Apila términos de una geométrica', { rounds: [
        { a: 3, r: 2, target: 45 }, { a: 1, r: 3, target: 121 }, { a: 5, r: 2, target: 155 }, { a: 2, r: 4, target: 42 },
      ] }, '$S_n = \\tfrac{a(r^n - 1)}{r - 1}$: $3 + 6 + 12 + 24 = 3(2^4 - 1) = 45$; $1 + 3 + 9 + 27 + 81 = \\tfrac{3^5 - 1}{2} = 121$; $5(2^5 - 1) = 155$; $\\tfrac{2(4^3 - 1)}{3} = 42$.',
        { hint: 'Suma de a un bloque y mira cuánto falta; o usa la fórmula con varios n.' }),
      s14d[1],
      play('cuadrado-mitades', 'Pinta un cuadrado por capas que se achican', { rounds: [
        { r: [1, 2], target: [15, 16] }, { r: [1, 3], target: [26, 27] }, { r: [1, 2], target: [63, 64] }, { r: [1, 4], target: [63, 64] },
      ] }, 'Cada capa pinta una parte de lo que falta, así que lo que falta se multiplica por $r$ en cada capa: después de $n$ capas falta $r^n$ y está pintado $1 - r^n$. $1 - (\\tfrac12)^4 = \\tfrac{15}{16}$, $1 - (\\tfrac13)^3 = \\tfrac{26}{27}$, $1 - (\\tfrac12)^6 = \\tfrac{63}{64}$ y $1 - (\\tfrac14)^3 = \\tfrac{63}{64}$. Nunca se llena: la suma infinita es 1.',
        { hint: 'Fíjate en lo que falta por pintar: ¿qué fracción queda después de cada capa?' }),
      play('ajusta-razon', 'Elige la razón de la suma infinita', { rounds: [
        { a: 6, S: 12 }, { a: 3, S: 12 }, { a: 8, S: 40 }, { a: 5, S: 4 },
      ] }, 'Con $|r| < 1$ la suma infinita es $S = \\tfrac{a}{1 - r}$: $\\tfrac{6}{1 - 0.5} = 12$, $\\tfrac{3}{0.25} = 12$, $\\tfrac{8}{0.2} = 40$ y $\\tfrac{5}{1.25} = 4$ con $r = -0.25$. Con $r = 1$ o más los puntos se escapan: diverge.',
        { hint: 'Despeja: $1 - r = \\tfrac{a}{S}$.' }),
      s14d[2]]);

    const s15 = ['arma-sigma', 'parte-sigma', 'maquina-sigma'].map(g => keep('alg-15', g));
    setLesson('alg-15', [s15[0],
      play('sigma-indices', 'Pon los límites de la sigma', { rounds: [
        { f: '2k', vals: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], lo: 2, hi: 6 },
        { f: 'k^2', vals: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100], lo: 3, hi: 7 },
        { f: '(3k - 1)', vals: [2, 5, 8, 11, 14, 17, 20, 23, 26, 29], lo: 1, hi: 5 },
        { f: '(k + 4)', vals: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14], lo: 4, hi: 9 },
      ] }, 'El índice $k$ va del límite de abajo al de arriba, y cada valor de $k$ da un término: $4 + 6 + \\cdots + 12 = \\sum_{k=2}^{6} 2k$, $9 + 16 + \\cdots + 49 = \\sum_{k=3}^{7} k^2$, $2 + 5 + 8 + 11 + 14 = \\sum_{k=1}^{5}(3k - 1)$ y $8 + \\cdots + 13 = \\sum_{k=4}^{9}(k + 4)$.',
        { hint: 'Busca en la fila qué k da el primer término de la suma y cuál da el último.' }),
      s15[1],
      play('cambia-indice', 'Corre el índice de la sigma', { rounds: [
        { lo: 1, hi: 5, add: 2 }, { lo: 0, hi: 4, add: 3 }, { lo: 2, hi: 6, add: 1 }, { lo: 1, hi: 4, add: 5 },
      ] }, 'Con $j = k + c$ los términos son los mismos y solo cambian los límites: $\\sum_{k=1}^{5}(k + 2) = \\sum_{j=3}^{7} j$, $\\sum_{k=0}^{4}(k + 3) = \\sum_{j=3}^{7} j$, $\\sum_{k=2}^{6}(k + 1) = \\sum_{j=3}^{7} j$ y $\\sum_{k=1}^{4}(k + 5) = \\sum_{j=6}^{9} j$.',
        { hint: 'El primer término de arriba tiene que quedar sobre el primero de abajo.' }),
      play('factorial-cajas', 'El factorial: ¿cuántos objetos en fila?', { rounds: [{ target: 120 }, { target: 24 }, { target: 720 }, { target: 6 }] },
        'Para la primera casilla hay $n$ opciones, para la segunda $n - 1$, y así: $n! = n(n - 1)\\cdots 1$. $5! = 120$, $4! = 24$, $6! = 720$ y $3! = 6$.',
        { hint: 'Multiplica las opciones de cada casilla: cada una tiene una menos que la anterior.' }),
      s15[2]]);

    setExam('progresiones', [
      ['alg-14', 'En una progresión aritmética del primer término al n-ésimo hay $n - 1$ saltos.',
        play('goteo-tanque', 'El tanque que gotea', { rounds: [{ a1: 40, d: -3, target: 16 }] }, '$40 - 3 \\cdot 8 = 16$: la medición 9.', { hint: 'Cuenta horas.' })],
      ['alg-14', 'Entre el primer término y el n-ésimo hay n − 1 saltos.',
        play('poste-cerca', 'Los postes de la cerca', { rounds: [{ L: 42, d: 6 }] }, '7 tramos, 8 postes.', { hint: 'Cuenta los tramos y suma uno.' })],
      ['alg-14b', 'La suma de una progresión aritmética es n por el promedio de los extremos.',
        play('nivela-barras', 'Nivela las barras', { rounds: [{ a1: 4, d: 3, n: 5 }] }, 'Promedio 10: $S = 50$.', { hint: 'Promedia la primera y la última.' })],
      ['alg-14b', '$S_n = \\tfrac{n(a_1 + a_n)}{2}$.',
        play('alcancia-semanas', 'La alcancía', { rounds: [{ a1: 3, d: 3, goal: 45 }] }, '$3 + 6 + 9 + 12 + 15 = 45$.', { hint: 'Suma semana a semana.' })],
      ['alg-14c', '$r^{j - i} = \\tfrac{a_j}{a_i}$.',
        play('razon-terminos', 'Halla la razón', { rounds: [{ i: 1, ai: 2, j: 4, aj: 54 }] }, '$r^3 = 27$: $r = 3$.', { hint: 'Divide y cuenta pasos.' })],
      ['alg-14c', '$a_n = a_1 r^{n - 1}$.',
        play('cultivo-celulas', 'El cultivo', { rounds: [{ a1: 4, r: 3, target: 324 }] }, '$4 \\cdot 3^4 = 324$: generación 5.', { hint: 'Divide entre 4.' })],
      ['alg-14d', '$S_n = \\tfrac{a(r^n - 1)}{r - 1}$.',
        play('torre-geometrica', 'Apila términos', { rounds: [{ a: 4, r: 3, target: 52 }] }, '$4 + 12 + 36 = 52$.', { hint: 'Suma bloque a bloque.' })],
      ['alg-14d', 'Con $|r| < 1$ la suma infinita es $\\tfrac{a}{1 - r}$.',
        play('ajusta-razon', 'Elige la razón', { rounds: [{ a: 9, S: 12 }] }, '$\\tfrac{9}{1 - 0.25} = 12$.', { hint: '$1 - r = a/S$.' })],
      ['alg-15', 'En Σ el índice recorre de un límite a otro.',
        play('sigma-indices', 'Pon los límites', { rounds: [{ f: '3k', vals: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30], lo: 2, hi: 5 }] }, '$6 + 9 + 12 + 15 = \\sum_{k=2}^{5} 3k$.', { hint: '¿Qué k da el 6?' })],
      ['alg-15', '$n! = n(n - 1)\\cdots 1$ cuenta las filas posibles.',
        play('factorial-cajas', 'El factorial', { rounds: [{ target: 5040 }] }, '$7! = 5040$.', { hint: 'Multiplica las opciones.' })],
    ]);
  }
  // ───────── Mundo 6 · Álgebra de Polinomios ─────────
  {
    setLesson('alg-23a', [
      play('bloques-polinomio', 'Arma y suma polinomios con bloques', { rounds: [
        { mode: 'arma', target: [1, -2, 3] }, { mode: 'arma', target: [-2, 1, -1] }, { mode: 'suma', P: [1, 2, -1], Q: [1, -3, 2] }, { mode: 'suma', P: [2, 0, 3], Q: [-1, 1, -3] },
      ] }, 'Cada término es un tipo de bloque: los cuadrados son $x^2$, las barras $x$ y los cuadritos 1; el signo menos es el color rojo. Para sumar se juntan bloques del mismo tipo y un bloque con su opuesto se anula: $(x^2 + 2x - 1) + (x^2 - 3x + 2) = 2x^2 - x + 1$.',
        { hint: 'Cuenta cuántos bloques de cada tipo pide el polinomio y de qué color. Al sumar, las barras rojas se comen las azules.' }),
      play('reduce-semejantes', 'Reduce: anula los bloques opuestos', { rounds: [
        { tiles: [[2, 0], [1, 0], [1, 1], [0, 0], [1, 0], [0, 1], [0, 1]] },
        { tiles: [[2, 0], [2, 1], [2, 0], [1, 1], [1, 1], [0, 0], [0, 0], [0, 1]] },
        { tiles: [[1, 0], [1, 0], [1, 1], [1, 1], [1, 1], [0, 1], [0, 0]] },
      ] }, 'Solo se anulan piezas iguales de signo contrario: una barra con una barra roja, un cuadrito con uno rojo. Un cuadrado y una barra no son semejantes. Quedan $x^2 + x - 1$, $x^2 - 2x + 1$ y $-x$.',
        { hint: 'Busca parejas del mismo tipo y distinto color. Lo que queda sin pareja es el resultado.' }),
      play('resta-voltea', 'Resta polinomios volteando los bloques', { rounds: [
        { P: [1, 3, 2], Q: [0, 1, 4] }, { P: [2, -1, 0], Q: [1, -2, 3] }, { P: [0, 2, 5], Q: [1, 2, -1] },
      ] }, 'Restar Q es sumar su opuesto: se voltean todos sus bloques. $(x^2 + 3x + 2) - (x + 4) = x^2 + 2x - 2$; $(2x^2 - x) - (x^2 - 2x + 3) = x^2 + x - 3$; $(2x + 5) - (x^2 + 2x - 1) = -x^2 + 6$.',
        { hint: 'Antes de llevar un bloque de Q a la mesa, pásalo por el volteador: restar es sumar el opuesto.' }),
      play('evalua-polinomio', 'Evalúa el polinomio con bloques', { rounds: [
        { c: [1, -2, 3], target: 11 }, { c: [2, 1, -1], target: 14 }, { c: [-1, 0, 10], target: 1 }, { c: [1, 3, 0], target: -2 },
      ] }, 'Evaluar es poner el número en lugar de $x$, con paréntesis: $4^2 - 2\\cdot4 + 3 = 11$ (también sirve $x = -2$). $2(-3)^2 + (-3) - 1 = 14$. $-3^2$ no es lo mismo que $-(3)^2$… y aquí $-(\\pm3)^2 + 10 = 1$. $(-1)^2 + 3(-1) = -2$.',
        { hint: 'Mueve x y mira cómo cambia cada término. El cuadrado de un negativo es positivo.' }),
      play('llena-rectangulo', 'Multiplica llenando el rectángulo', { rounds: [{ a: 2, b: 3 }, { a: 3, b: 4 }, { a: 2, b: 5 }, { a: 1, b: 3 }] },
        'Multiplicar es llenar el rectángulo de lados $(x + a)$ y $(x + b)$: un cuadrado $x^2$, $a + b$ barras y $a\\cdot b$ cuadritos. $(x + 2)(x + 3) = x^2 + 5x + 6$; $(x + 3)(x + 4) = x^2 + 7x + 12$; $(x + 2)(x + 5) = x^2 + 7x + 10$; $(x + 1)(x + 3) = x^2 + 4x + 3$.',
        { hint: 'Mira el marco: la esquina grande es x por x, las franjas son x por 1 y la esquina chica es a por b.' }),
      keep('alg-23a', 'torre-grados')]);

    setLesson('alg-3', [keep('alg-3', 'bloques-area'),
      play('parte-cuadrado', 'El cuadrado de un binomio, de cabeza', { rounds: [{ N: 23 }, { N: 41 }, { N: 58 }, { N: 72 }] },
        '$(a + b)^2 = a^2 + 2ab + b^2$: el cuadrado se parte en $a^2$, dos rectángulos $ab$ y $b^2$. Con un corte en la decena se calcula de cabeza: $23^2 = 400 + 120 + 9 = 529$, $41^2 = 1600 + 80 + 1 = 1681$, $58^2 = 2500 + 800 + 64 = 3364$, $72^2 = 4900 + 280 + 4 = 5184$.',
        { hint: 'Corta el lado en la decena: los cuadrados y el rectángulo de la decena son fáciles de calcular.' }),
      play('diferencia-cuadrados', 'Suma por diferencia: mueve la esquina', { rounds: [{ p: 32, q: 28 }, { p: 43, q: 37 }, { p: 55, q: 45 }, { p: 26, q: 14 }] },
        '$(a + b)(a - b) = a^2 - b^2$: $a$ es el punto medio y $b$ la distancia a él. $32 \\cdot 28 = 30^2 - 2^2 = 896$; $43 \\cdot 37 = 40^2 - 3^2 = 1591$; $55 \\cdot 45 = 50^2 - 5^2 = 2475$; $26 \\cdot 14 = 20^2 - 6^2 = 364$.',
        { hint: 'a queda justo en la mitad de los dos factores y b es cuánto se aleja cada uno de esa mitad.' }),
      play('binomios-comun', 'Dos binomios con x: suma y producto', { rounds: [{ s: 7, p: 10 }, { s: 9, p: 20 }, { s: 6, p: 5 }, { s: 10, p: 21 }] },
        'En $(x + a)(x + b)$ las barras son $a + b$ y los cuadritos $a\\cdot b$: $x^2 + 7x + 10 = (x + 2)(x + 5)$, $x^2 + 9x + 20 = (x + 4)(x + 5)$, $x^2 + 6x + 5 = (x + 1)(x + 5)$, $x^2 + 10x + 21 = (x + 3)(x + 7)$.',
        { hint: 'Busca dos números que multiplicados den los cuadritos y sumados den las barras.' }),
      play('marco-cuadro', 'El marco del cuadro', { rounds: [{ w: 1, area: 44 }, { w: 2, area: 64 }, { w: 3, area: 84 }, { w: 1, area: 20 }] },
        'El marco es el cuadrado grande menos el cuadro: $(x + 2w)^2 - x^2 = 4wx + 4w^2$. Con $w = 1$: $4x + 4 = 44$, $x = 10$. Con $w = 2$: $8x + 16 = 64$, $x = 6$. Con $w = 3$: $12x + 36 = 84$, $x = 4$. Y $4x + 4 = 20$ da $x = 4$.',
        { hint: 'Desarrolla el cuadrado grande: los $x^2$ se cancelan y queda algo que crece de a poco con x.' }),
      keep('alg-3', 'arma-la-mesa')]);

    setLesson('alg-24c', [
      play('triangulo-pascal', 'Completa la fila del triángulo de Pascal', { rounds: [{ n: 3, extra: [2, 4] }, { n: 5, extra: [6, 8] }, { n: 6, extra: [12, 18] }] },
        'Cada número es la suma de los dos de arriba: la fila 3 es $1, 3, 3, 1$; la 5, $1, 5, 10, 10, 5, 1$; la 6, $1, 6, 15, 20, 15, 6, 1$. Son los coeficientes de $(a + b)^n$.',
        { hint: 'Para cada casilla vacía suma los dos números que tiene justo encima.' }),
      play('elige-parentesis', '¿De cuántas maneras sale el término?', { rounds: [{ n: 3, k: 2 }, { n: 4, k: 1 }, { n: 5, k: 2 }] },
        'Cada término sale de elegir a o b en cada paréntesis. $a b^2$ en $(a + b)^3$ sale de 3 maneras (bba, bab, abb); $a^3b$ en $(a + b)^4$, de 4; $a^3b^2$ en $(a + b)^5$, de 10. Ese número es el coeficiente: $\\binom{n}{k}$.',
        { hint: 'Cambia una ficha a la vez de paréntesis para no repetir maneras. Piensa en qué paréntesis van las b.' }),
      play('exponentes-binomio', 'Busca el término con la potencia pedida', { rounds: [{ n: 5, c: 2, p: 3 }, { n: 6, c: 1, p: 4 }, { n: 4, c: 3, p: 1 }, { n: 7, c: 1, p: 2 }] },
        'En $(x + c)^n$ el término $k$ es $\\binom{n}{k} x^{n - k} c^k$: los exponentes de $x$ bajan y los de $c$ suben. $10 \\cdot 2^2 x^3 = 40x^3$; $15x^4$; $4 \\cdot 27x = 108x$; $21x^2$.',
        { hint: 'El exponente de x más el del número siempre suman n.' }),
      play('fila-potencia', 'Cada fila suma una potencia de 2', { rounds: [{ total: 32 }, { total: 8 }, { total: 128 }, { total: 1 }] },
        'La fila $n$ cuenta todas las maneras de elegir a o b en $n$ paréntesis, que son $2^n$: $2^5 = 32$, $2^3 = 8$, $2^7 = 128$ y la fila 0, que es solo un 1, suma $2^0 = 1$.',
        { hint: 'Mira cuánto suma cada fila al pasar a la siguiente: se duplica.' }),
      play('once-potencias', 'Las potencias de 11 y Pascal', { rounds: [{ value: 1331 }, { value: 121 }, { value: 14641 }, { value: 161051 }] },
        '$11^n = (10 + 1)^n$ y sus cifras son la fila $n$ de Pascal: $11^2 = 121$, $11^3 = 1331$, $11^4 = 14641$. En la fila 5 hay un 10, que se lleva: $1, 5, 10, 10, 5, 1$ da $161051 = 11^5$.',
        { hint: 'Compara las cifras del número con las filas del triángulo.' }),
      keep('alg-24c', 'camino-pascal')]);

    setLesson('alg-24b', [
      play('factor-comun-bloques', 'Factor común: reparte en filas iguales', { rounds: [{ p: 6, q: 9 }, { p: 4, q: 10 }, { p: 12, q: 18 }, { p: 5, q: 15 }] },
        'Sacar factor común es acomodar los bloques en filas iguales: $6x + 9 = 3(2x + 3)$, $4x + 10 = 2(2x + 5)$, $12x + 18 = 6(2x + 3)$, $5x + 15 = 5(x + 3)$. El mayor número de filas que reparte justo es el máximo común divisor.',
        { hint: 'Busca el número más grande que divide tanto a las barras como a los cuadritos.' }),
      play('diferencia-esquina', 'Diferencia de cuadrados: quita una esquina', { rounds: [{ c: 9 }, { c: 25 }, { c: 36 }, { c: 4 }] },
        'Si $c = b^2$, se quita una esquina de $b$ por $b$ y la tira se pasa abajo: $x^2 - 9 = (x + 3)(x - 3)$, $x^2 - 25 = (x + 5)(x - 5)$, $x^2 - 36 = (x + 6)(x - 6)$, $x^2 - 4 = (x + 2)(x - 2)$.',
        { hint: '¿Qué número al cuadrado da lo que se resta?' }),
      play('suma-producto', 'Factoriza con suma y producto', { rounds: [{ s: -1, p: -12 }, { s: 7, p: 12 }, { s: -8, p: 15 }, { s: 2, p: -15 }] },
        '$x^2 + sx + p = (x + m)(x + n)$ con $m + n = s$ y $mn = p$: $x^2 - x - 12 = (x - 4)(x + 3)$, $x^2 + 7x + 12 = (x + 3)(x + 4)$, $x^2 - 8x + 15 = (x - 3)(x - 5)$, $x^2 + 2x - 15 = (x + 5)(x - 3)$.',
        { hint: 'Si el producto es negativo, un número es positivo y el otro negativo; si es positivo, tienen el mismo signo que la suma.' }),
      play('agrupa-terminos', 'Factoriza agrupando de a dos', { rounds: [
        { terms: ['x^3', '2x^2', '3x', '6'], groups: { '0,1': ['x^2', 'x + 2'], '2,3': ['3', 'x + 2'], '0,2': ['x', 'x^2 + 3'], '1,3': ['2', 'x^2 + 3'] }, goods: [['0,1', '2,3'], ['0,2', '1,3']], result: '(x + 2)(x^2 + 3)' },
        { terms: ['ax', 'ay', 'bx', 'by'], groups: { '0,1': ['a', 'x + y'], '2,3': ['b', 'x + y'], '0,2': ['x', 'a + b'], '1,3': ['y', 'a + b'] }, goods: [['0,1', '2,3'], ['0,2', '1,3']], result: '(a + b)(x + y)' },
        { terms: ['2x^2', '6x', '5x', '15'], groups: { '0,1': ['2x', 'x + 3'], '2,3': ['5', 'x + 3'], '0,2': ['x', '2x + 5'], '1,3': ['3', '2x + 5'] }, goods: [['0,1', '2,3'], ['0,2', '1,3']], result: '(x + 3)(2x + 5)' },
      ] }, 'Se agrupan de a dos para que cada grupo tenga un factor común y deje el mismo paréntesis: $x^2(x + 2) + 3(x + 2) = (x + 2)(x^2 + 3)$. Otra agrupación puede servir igual; otras no dejan el mismo paréntesis.',
        { hint: 'En cada caja saca el factor común. Si los dos paréntesis salen iguales, ya está.' }),
      keep('alg-24b', 'completa-cuadrado'), keep('alg-24b', 'reparte-barras')]);

    setExam('polinomios', [
      ['alg-23a', 'Un polinomio se arma con bloques de cada grado; el signo menos es el color contrario.',
        play('bloques-polinomio', 'Arma el polinomio', { rounds: [{ mode: 'arma', target: [2, -3, 1] }] }, '$2x^2 - 3x + 1$: dos cuadrados, tres barras rojas y un cuadrito.', { hint: 'Cuenta los bloques de cada tipo y su color.' })],
      ['alg-23a', 'Restar un polinomio es sumar su opuesto.',
        play('resta-voltea', 'Resta volteando', { rounds: [{ P: [1, 0, 4], Q: [1, -2, 1] }] }, '$(x^2 + 4) - (x^2 - 2x + 1) = 2x + 3$.', { hint: 'Voltea todo Q antes de sumarlo.' })],
      ['alg-3', '$(x + a)(x + b) = x^2 + (a + b)x + ab$.',
        play('binomios-comun', 'Dos binomios con x', { rounds: [{ s: 8, p: 15 }] }, '$(x + 3)(x + 5)$.', { hint: 'Suma 8 y producto 15.' })],
      ['alg-3', '$(a + b)(a - b) = a^2 - b^2$.',
        play('diferencia-cuadrados', 'Mueve la esquina', { rounds: [{ p: 62, q: 58 }] }, '$62 \\cdot 58 = 60^2 - 2^2 = 3596$.', { hint: 'a está en la mitad.' })],
      ['alg-24c', 'El término $k$ de $(x + c)^n$ es $\\binom{n}{k}x^{n - k}c^k$.',
        play('exponentes-binomio', 'Busca el término', { rounds: [{ n: 6, c: 2, p: 4 }] }, '$\\binom62 x^4 \\cdot 2^2 = 60x^4$.', { hint: 'Los exponentes suman 6.' })],
      ['alg-24c', 'Cada número del triángulo de Pascal suma los dos de arriba.',
        play('triangulo-pascal', 'Completa la fila', { rounds: [{ n: 7, extra: [14, 28] }] }, 'Fila 7: $1, 7, 21, 35, 35, 21, 7, 1$.', { hint: 'Suma los dos de arriba.' })],
      ['alg-24b', 'Factorizar un trinomio es buscar dos números con esa suma y ese producto.',
        play('suma-producto', 'Factoriza', { rounds: [{ s: 2, p: -8 }] }, '$x^2 + 2x - 8 = (x + 4)(x - 2)$.', { hint: 'Producto negativo: signos distintos.' })],
      ['alg-24b', '$x^2 - b^2 = (x + b)(x - b)$.',
        play('diferencia-esquina', 'Quita una esquina', { rounds: [{ c: 49 }] }, '$x^2 - 49 = (x + 7)(x - 7)$.', { hint: '¿Qué número al cuadrado da 49?' })],
    ]);
  }
  // ───────── Mundo 7 · Parábolas y Complejos ─────────
  {
    setLesson('alg-23c', [
      play('plano-complejo', 'Ubica cada complejo en su plano', { rounds: [{ a: -1, b: 4 }, { a: 3, b: -2 }, { a: -2, b: -3 }, { a: 0, b: 4 }] },
        'El complejo $a + bi$ es el punto que está $a$ a lo ancho y $b$ a lo alto: $-1 + 4i$ va a la izquierda y arriba; $3 - 2i$, a la derecha y abajo. $4i$ no tiene parte real: vive en el eje vertical.',
        { hint: 'La parte real se mide a lo ancho (eje horizontal) y la imaginaria a lo alto.' }),
      play('vueltas-i', 'Las potencias de i dan cuartos de vuelta', { rounds: [{ n: 7 }, { n: 10 }, { n: 16 }, { n: 11 }] },
        'Multiplicar por $i$ es un cuarto de vuelta y cuatro cuartos vuelven al 1, así que solo importa el residuo de dividir entre 4: $i^7 = i^3 = -i$, $i^{10} = i^2 = -1$, $i^{16} = 1$, $i^{11} = -i$.',
        { hint: 'Quita todas las vueltas completas (de 4 en 4) y mira cuántos cuartos sobran.' }),
      play('suma-complejos', 'Suma complejos flecha tras flecha', { rounds: [
        { z1: [2, 1], target: [5, -1] }, { z1: [-3, 2], target: [1, 4] }, { z1: [1, -4], target: [-2, -1] },
      ] }, 'Se suma real con real e imaginaria con imaginaria: $z_2 = \\text{meta} - z_1$. $(5 - i) - (2 + i) = 3 - 2i$; $(1 + 4i) - (-3 + 2i) = 4 + 2i$; $(-2 - i) - (1 - 4i) = -3 + 3i$.',
        { hint: 'Cuenta cuánto le falta a la punta de z₁ para llegar a la estrella, a lo ancho y a lo alto.' }),
      play('conjugado-espejo', 'El conjugado es el reflejo en el eje real', { rounds: [{ a: 2, b: 5 }, { a: -3, b: 1 }, { a: 4, b: -2 }] },
        'El conjugado cambia el signo de la parte imaginaria: es el reflejo en el eje real. Y $z \\cdot \\bar z = a^2 + b^2$ siempre es real: $(2 + 5i)(2 - 5i) = 29$, $(-3 + i)(-3 - i) = 10$, $(4 - 2i)(4 + 2i) = 20$.',
        { hint: 'La parte real no cambia; la imaginaria queda igual de lejos del eje, del otro lado.' }),
      play('modulo-circulo', 'El módulo es la distancia al origen', { rounds: [{ a: 6, b: 8 }, { a: 5, b: 12 }, { a: -8, b: 6 }, { a: 0, b: -7 }] },
        '$|a + bi| = \\sqrt{a^2 + b^2}$, por Pitágoras con catetos $|a|$ y $|b|$: $|6 + 8i| = 10$, $|5 + 12i| = 13$, $|-8 + 6i| = 10$, $|-7i| = 7$.',
        { hint: 'Arma el triángulo con la parte real y la imaginaria como catetos: el módulo es la hipotenusa.' }),
      keep('alg-23c', 'gira-complejos')]);

    setLesson('alg-1', [
      play('despeja-x', 'Despeja x aplicando lo mismo a los dos lados', { rounds: [
        { a: 4, b: -5, c: 23, cards: [['+', 5], ['+', -5], ['×', 0.25], ['×', 4]] },
        { a: 3, b: 7, c: -2, cards: [['+', -7], ['+', 7], ['×', 1 / 3], ['×', 3]] },
        { a: 5, div: true, b: 2, c: 6, cards: [['+', -2], ['+', 2], ['×', 5], ['×', 0.2]] },
        { a: -2, b: 3, c: 11, cards: [['+', -3], ['×', -0.5], ['×', 0.5], ['+', 3]] },
      ] }, 'Se deshace primero lo que se sumó y luego lo que multiplica, con la misma operación a los dos lados: $4x - 5 = 23 \\Rightarrow 4x = 28 \\Rightarrow x = 7$; $3x = -9$, $x = -3$; $\\tfrac{x}{5} = 4$, $x = 20$; $-2x = 8$, $x = -4$.',
        { hint: 'Primero quita el número que se suma o resta; después lo que multiplica a x, multiplicando por su recíproco.' }),
      play('encuentro-caminantes', '¿Cuándo se encuentran?', { rounds: [
        { A: [60, 0], B: [40, 300], max: 20 }, { A: [80, 100], B: [50, 400], max: 14 }, { A: [90, 0], B: [60, 240], max: 12 },
      ] }, 'Se encuentran cuando sus posiciones son iguales: $60t = 40t + 300$ da $20t = 300$, $t = 15$; $80t + 100 = 50t + 400$ da $t = 10$; $90t = 60t + 240$ da $t = 8$.',
        { hint: 'El de atrás descuenta cada minuto la diferencia de velocidades. ¿Cuántos minutos tarda en descontar la ventaja?' }),
      play('consecutivos', 'Números seguidos que suman', { rounds: [{ k: 3, d: 1, S: 72 }, { k: 4, d: 1, S: 90 }, { k: 3, d: 2, S: 51 }, { k: 5, d: 1, S: 115 }] },
        'Si el primero es $x$, los siguientes son $x + 1$, $x + 2$…: $3x + 3 = 72$ da $x = 23$; $4x + 6 = 90$ da $x = 21$; de dos en dos, $3x + 6 = 51$ da $x = 15$; $5x + 10 = 115$ da $x = 21$.',
        { hint: 'Escribe todos con x: el primero es x y cada uno suma lo mismo al anterior. Junta las x y los números.' }),
      play('sin-o-infinitas', 'Ninguna o infinitas soluciones', { rounds: [
        { a: 2, b: 3, c: 2, want: 'infinitas' }, { a: 3, b: -1, c: 3, want: 'ninguna' }, { a: -2, b: 5, c: -2, want: 'infinitas' }, { a: 4, b: 0, c: 4, want: 'ninguna' },
      ] }, 'Con la misma $x$ a los dos lados, al restar se va la $x$. Si quedan iguales ($0 = 0$) toda $x$ sirve: las rectas son la misma. Si quedan distintas ($3 = 5$) ninguna sirve: las rectas son paralelas.',
        { hint: 'Resta lo mismo a los dos lados: ¿queda una igualdad cierta o una falsa?' }),
      play('perimetro-x', 'El rectángulo de perímetro dado', { rounds: [{ m: 3, P: 26 }, { k: 2, P: 36 }, { m: 5, P: 50 }, { k: 3, P: 48 }] },
        'El perímetro es dos veces ancho más largo: $2(x + x + 3) = 26$ da $4x + 6 = 26$, $x = 5$; $2(x + 2x) = 36$ da $x = 6$; $2(2x + 5) = 50$ da $x = 10$; $2(x + 3x) = 48$ da $x = 6$.',
        { hint: 'Escribe el largo con x y suma los cuatro lados.' }),
      keep('alg-1', 'balanza-cajas')]);

    setLesson('alg-4a', [keep('alg-4a', 'mueve-parabola'),
      play('simetria-parabola', 'Encuentra el eje de simetría', { rounds: [
        { a: 1, h: 2, k: -3, x1: -1 }, { a: -1, h: -1, k: 4, x1: 1 }, { a: 0.5, h: 0.5, k: -2, x1: 3 }, { a: 2, h: -2, k: 1, x1: -3 },
      ] }, 'Dos puntos de la parábola a la misma altura están a igual distancia del eje: el eje pasa por el punto medio. Entre $-1$ y $5$ el medio es 2; entre 1 y $-3$, $-1$; entre 3 y $-2$, $0.5$; entre $-3$ y $-1$, $-2$.',
        { hint: 'Suma las dos x y divide entre 2.' }),
      play('abertura-a', 'Ajusta la abertura de la parábola', { rounds: [
        { h: 1, k: -2, pt: [3, 6] }, { h: -2, k: 5, pt: [0, 1] }, { h: 0, k: -4, pt: [4, 0] }, { h: 2, k: 3, pt: [4, 1] },
      ] }, 'Con el vértice fijo, $a$ se halla con un punto: $a \\cdot 2^2 - 2 = 6$ da $a = 2$; $a \\cdot 2^2 + 5 = 1$ da $a = -1$; $16a - 4 = 0$ da $a = \\tfrac14$; $4a + 3 = 1$ da $a = -\\tfrac12$.',
        { hint: 'Si el punto está más abajo que el vértice, a es negativo. Cuenta cuánto sube o baja desde el vértice y a qué distancia horizontal.' }),
      play('forma-canonica', 'Pasa a la forma canónica', { rounds: [{ b: -4, c: 1 }, { b: 6, c: 5 }, { b: 2, c: -3 }, { b: -6, c: 8 }] },
        'Se completa el cuadrado: $x^2 - 4x + 1 = (x - 2)^2 - 3$, $x^2 + 6x + 5 = (x + 3)^2 - 4$, $x^2 + 2x - 3 = (x + 1)^2 - 4$, $x^2 - 6x + 8 = (x - 3)^2 - 1$. El vértice queda a la vista: $h = -\\tfrac{b}{2}$.',
        { hint: 'h es la mitad del número que acompaña a x, con el signo cambiado. Para k, mira qué le falta o le sobra al cuadrado.' }),
      play('ingreso-maximo', 'El precio del mayor ingreso', { rounds: [{ base: 40, drop: 2 }, { base: 60, drop: 3 }, { base: 30, drop: 1 }, { base: 48, drop: 4 }] },
        'El ingreso es precio por ventas, $I = p(b - dp)$: una parábola que abre hacia abajo con ceros en $0$ y en $\\tfrac{b}{d}$. Su vértice está en la mitad: $p = 10$ (ingreso 200), $p = 10$ (300), $p = 15$ (225) y $p = 6$ (144). Subir más el precio hace vender tan poco que el ingreso baja.',
        { hint: 'El ingreso vale cero si el precio es 0 y también si ya no se vende nada. El mejor precio está a medio camino.' }),
      keep('alg-4a', 'apunta-chorro')]);

    setLesson('alg-4', [keep('alg-4', 'raices-imanes'),
      play('producto-cero', 'Si un producto es cero, algún factor es cero', { rounds: [{ p: 3, q: -2 }, { p: -4, q: -1 }, { p: 5, q: 0 }, { p: 2, q: 2 }] },
        'Un producto vale cero solo si algún factor vale cero: $(x - 3)(x + 2) = 0$ da $x = 3$ o $x = -2$. Si un factor es $x$ solo, una raíz es 0. Y $(x - 2)^2 = 0$ tiene una raíz doble: $x = 2$ dos veces.',
        { hint: 'Busca para qué x cada paréntesis vale cero: el signo dentro del paréntesis es el contrario de la raíz.' }),
      play('discriminante-traslada', '¿Cuántas veces corta el eje?', { rounds: [{ b: 4, want: 1 }, { b: -6, want: 0 }, { b: 2, want: 2 }, { b: -4, want: 1 }] },
        'Subir la parábola cambia $\\Delta = b^2 - 4c$: si es positivo hay dos cortes, si es cero toca una vez y si es negativo no corta. Con $b = 4$, toca cuando $c = 4$; con $b = -6$, no corta si $c > 9$; con $b = 2$, corta dos veces si $c < 1$.',
        { hint: 'Calcula para qué c el discriminante vale cero; arriba de eso no corta y abajo corta dos veces.' }),
      play('raices-simetricas', 'Las raíces a los dos lados del eje', { rounds: [{ a: 1, b: -2, c: -8 }, { a: 1, b: 4, c: -5 }, { a: 2, b: -4, c: -6 }, { a: -1, b: 2, c: 3 }] },
        'La fórmula general es $x = h \\pm d$ con $h = -\\tfrac{b}{2a}$ y $d = \\tfrac{\\sqrt{\\Delta}}{2|a|}$: $1 \\pm 3$; $-2 \\pm 3$; $1 \\pm \\tfrac{\\sqrt{64}}{4} = 1 \\pm 2$; $1 \\pm \\tfrac{\\sqrt{16}}{2} = 1 \\pm 2$.',
        { hint: 'Las dos raíces están a la misma distancia del eje. Calcula el discriminante y divide su raíz entre 2a.' }),
      play('area-ecuacion', 'El terreno de área dada', { rounds: [{ m: 3, area: 40 }, { m: 2, area: 63 }, { m: 5, area: 84 }, { m: 4, area: 96 }] },
        '$x(x + 3) = 40$ es $x^2 + 3x - 40 = 0 = (x + 8)(x - 5)$: sirve $x = 5$; la raíz $-8$ no es una medida. Igual $x = 7$ ($7\\cdot9 = 63$), $x = 7$ ($7 \\cdot 12 = 84$) y $x = 8$ ($8 \\cdot 12 = 96$).',
        { hint: 'Prueba anchos y multiplica por el largo; o factoriza la ecuación y quédate con la raíz positiva.' }),
      keep('alg-4', 'donde-cae')]);

    setExam('cuadraticas', [
      ['alg-23c', 'Los complejos se suman parte por parte: es poner una flecha después de la otra.',
        play('suma-complejos', 'Suma complejos', { rounds: [{ z1: [-1, 3], target: [2, 1] }] }, '$z_2 = 3 - 2i$.', { hint: 'Meta menos z₁.' })],
      ['alg-23c', '$|a + bi| = \\sqrt{a^2 + b^2}$.',
        play('modulo-circulo', 'El módulo', { rounds: [{ a: 9, b: 12 }] }, '$\\sqrt{81 + 144} = 15$.', { hint: 'Catetos 9 y 12.' })],
      ['alg-1', 'Para despejar se aplica la misma operación a los dos lados.',
        play('despeja-x', 'Despeja x', { rounds: [{ a: 6, b: -4, c: 20, cards: [['+', 4], ['+', -4], ['×', 1 / 6], ['×', 6]] }] }, '$6x = 24$, $x = 4$.', { hint: 'Primero el −4.' })],
      ['alg-1', 'Plantear es escribir lo desconocido con una letra.',
        play('consecutivos', 'Números seguidos', { rounds: [{ k: 3, d: 1, S: 48 }] }, '$3x + 3 = 48$: 15, 16 y 17.', { hint: 'x, x + 1 y x + 2.' })],
      ['alg-4a', 'Completar el cuadrado deja el vértice a la vista.',
        play('forma-canonica', 'Forma canónica', { rounds: [{ b: -8, c: 10 }] }, '$(x - 4)^2 - 6$.', { hint: 'h es la mitad de −8 cambiada de signo.' })],
      ['alg-4a', 'El eje de la parábola pasa por el punto medio de dos puntos a la misma altura.',
        play('simetria-parabola', 'El eje de simetría', { rounds: [{ a: 1, h: -3, k: -5, x1: 0 }] }, 'Entre 0 y −6: $x = -3$.', { hint: 'Promedia las x.' })],
      ['alg-4', 'Si un producto vale cero, algún factor vale cero.',
        play('producto-cero', 'Producto cero', { rounds: [{ p: -3, q: 6 }] }, '$x = -3$ o $x = 6$.', { hint: 'Cada paréntesis por separado.' })],
      ['alg-4', 'El discriminante cuenta los cortes con el eje.',
        play('discriminante-traslada', '¿Cuántos cortes?', { rounds: [{ b: -2, want: 1 }] }, 'Toca una vez con $c = 1$.', { hint: '$\\Delta = 0$.' })],
    ]);
  }
  // ───────── Mundo 8 · Raíces de Polinomios ─────────
  {
    setLesson('alg-23b', [
      play('bolsas-residuo', 'Empaca y mira lo que sobra', { rounds: [{ N: 53, d: 6 }, { N: 40, d: 7 }, { N: 62, d: 9 }, { N: 35, d: 5 }] },
        'Dividir es empacar: $53 = 6 \\cdot 8 + 5$, $40 = 7 \\cdot 5 + 5$, $62 = 9 \\cdot 6 + 8$ y $35 = 5 \\cdot 7 + 0$. El residuo siempre es menor que el divisor; si alcanza para otra bolsa, se empaca. Con polinomios pasa igual: el residuo tiene grado menor que el divisor.',
        { hint: 'Llena bolsas mientras alcance para una completa. Lo que queda suelto, si es menos que una bolsa, es el residuo.' }),
      play('grado-cociente', 'Los grados en la división', { rounds: [{ n: 5, m: 2 }, { n: 4, m: 1 }, { n: 3, m: 1 }, { n: 6, m: 4 }] },
        'Si $P = D \\cdot Q + R$, al multiplicar $D \\cdot Q$ se suman los grados: el grado de $Q$ es el de $P$ menos el de $D$. Grado 5 entre grado 2 da cociente de grado 3; 4 entre 1, grado 3; 3 entre 1, grado 2; 6 entre 4, grado 2.',
        { hint: 'Al multiplicar dos polinomios, el término de mayor grado sale de multiplicar los dos de mayor grado: los exponentes se suman.' }),
      play('lado-faltante', 'Divide buscando el lado que falta', { rounds: [{ a: 2, s: 7, p: 13 }, { a: 3, s: 5, p: 6 }, { a: 1, s: 6, p: 8 }, { a: 4, s: 7, p: 15 }] },
        'Dividir entre $x + a$ es armar un rectángulo con ese lado: el otro lado es el cociente y lo que no cabe, el residuo. $x^2 + 7x + 13 = (x + 2)(x + 5) + 3$; $x^2 + 5x + 6 = (x + 3)(x + 2)$, exacta; $x^2 + 6x + 8 = (x + 1)(x + 5) + 3$; $x^2 + 7x + 15 = (x + 4)(x + 3) + 3$.',
        { hint: 'Las barras deben cuadrar: a + b tiene que ser el número de barras. Después mira cuántos cuadritos sobran.' }),
      play('completa-identidad', 'La prueba de la división', { rounds: [
        { P: [1, 5, 9], d: 2, Q: [1, 3] }, { P: [1, 1, -4], d: -3, Q: [1, 4] }, { P: [2, 7, 10], d: 1, Q: [2, 5] }, { P: [1, -6, 7], d: -2, Q: [1, -4] },
      ] }, 'Dividendo = divisor · cociente + residuo: $(x + 2)(x + 3) = x^2 + 5x + 6$, así que el residuo es $9 - 6 = 3$. Igual: $8$, $5$ y $-1$.',
        { hint: 'Multiplica el divisor por el cociente y compara con el dividendo: lo que le falta es el residuo.' }),
      play('iguala-coeficientes', 'Polinomios iguales, coeficientes iguales', { rounds: [
        { c: 2, P: [1, -3, -4, 12] }, { c: -1, P: [1, 4, 5, 2] }, { c: 3, P: [1, -1, -5, -3] }, { c: -2, P: [1, 2, -3, -6] },
      ] }, 'Dos polinomios son iguales si tienen los mismos coeficientes. Al desarrollar $(x - c)(x^2 + ax + b)$ sale $x^3 + (a - c)x^2 + (b - ca)x - cb$: se iguala término a término. $(x - 2)(x^2 - x - 6)$, $(x + 1)(x^2 + 3x + 2)$, $(x - 3)(x^2 + 2x + 1)$, $(x + 2)(x^2 - 3)$.',
        { hint: 'Empieza por el coeficiente de x²: solo depende de a. Luego busca b con el de x.' }),
      keep('alg-23b', 'empaca-filas')]);

    setLesson('alg-92', [keep('alg-92', 'division-sintetica'),
      play('signo-divisor', 'El residuo es P(c): ojo con el signo', { rounds: [
        { P: [1, 0, -3, 2], c: -2 }, { P: [2, -1, 0, 5], c: 1 }, { P: [1, 2, -5], c: 3 }, { P: [1, 0, 1], c: -3 },
      ] }, 'Al dividir entre $x - c$ el residuo es $P(c)$, y $x + 2$ es $x - (-2)$: se evalúa en $-2$. $P(-2) = -8 + 6 + 2 = 0$ (división exacta); $P(1) = 6$; $P(3) = 10$; $P(-3) = 10$.',
        { hint: 'El número que va en lugar de x es el que anula el divisor: si el divisor es x + 3, es −3.' }),
      play('llena-sintetica', 'Completa la división sintética', { rounds: [
        { coef: [1, -4, 1, 6], c: 3, extra: [2, -6] }, { coef: [2, 3, -5, 1], c: -2, extra: [4, 5] }, { coef: [1, 0, -7, 6], c: 2, extra: [-1, 5] },
      ] }, 'Se baja el primer coeficiente; luego se multiplica por $c$ y se suma en la columna siguiente. Entre $x - 3$: $1, -1, -2, 0$ (exacta). Entre $x + 2$: $2, -1, -3, 7$ (residuo 7). Entre $x - 2$: $1, 2, -3, 0$.',
        { hint: 'Cada número de abajo es el de arriba más c por el de abajo de la columna anterior.' }),
      play('factor-k', 'Ajusta k para que haya un factor', { rounds: [
        { P: [1, null, -4, 4], c: 2 }, { P: [1, 3, null, 6], c: -1 }, { P: [1, null, -6], c: 2 },
      ] }, 'Por el teorema del factor, $x - c$ es factor si $P(c) = 0$: $8 + 4k - 8 + 4 = 0$ da $k = -1$; $-1 + 3 - k + 6 = 0$ da $k = 8$; $4 + 2k - 6 = 0$ da $k = 1$.',
        { hint: 'Evalúa el polinomio en c con k como letra e iguala a cero.' }),
      play('arma-factores', 'De los ceros a los factores', { rounds: [
        { roots: [-2, 1, 3], chips: [-3, -2, -1, 1, 2, 3] }, { roots: [0, 4], chips: [-4, 0, 2, 4] }, { roots: [-3, -1, 2], chips: [-3, -2, -1, 1, 2, 3] },
      ] }, 'Si $c$ es un cero, $x - c$ es un factor: el número dentro del factor tiene el signo contrario al cero. Ceros $-2, 1, 3$: $(x + 2)(x - 1)(x - 3)$. Un cero en 0 da el factor $x$.',
        { hint: 'En cada casilla pon el número que hace cero ese paréntesis: es el cero de la gráfica.' }),
      keep('alg-92', 'sondea-niebla')]);

    setLesson('alg-93', [
      play('tramo-signo', 'El signo del polinomio en cada tramo', { rounds: [
        { zeros: [-2, 3], want: -1 }, { zeros: [-1, 1, 4], want: 1 }, { zeros: [0, 2], want: 1, a: -1 }, { zeros: [-3, 2], want: 1 },
      ] }, 'Entre dos ceros seguidos el polinomio no cambia de signo, y en un cero simple cambia. Cada factor $x - c$ es negativo a la izquierda de $c$ y positivo a la derecha; el signo del producto sale de contar los negativos.',
        { hint: 'Mira cuántos factores son negativos en el tramo: si son pares, el producto es positivo.' }),
      play('multiplicidad', 'Cruza o rebota: la multiplicidad', { rounds: [
        { zeros: [-3, 1], want: ['cruza', 'rebota'], deg: 3 }, { zeros: [-2, 1], want: ['rebota', 'cruza'], deg: 5 }, { zeros: [0, 3], want: ['cruza', 'cruza'], deg: 4 }, { zeros: [-1, 2], want: ['rebota', 'rebota'], deg: 4 },
      ] }, 'Con exponente impar la gráfica cruza el eje; con exponente par, lo toca y se devuelve. El grado es la suma de los exponentes: $(x + 3)(x - 1)^2$ tiene grado 3; $(x + 2)^2(x - 1)^3$, grado 5; $x(x - 3)^3$ o $x^3(x - 3)$, grado 4; $(x + 1)^2(x - 2)^2$, grado 4.',
        { hint: 'Elige primero exponentes con la paridad correcta y luego ajústalos para que sumen el grado.' }),
      play('prueba-candidatos', 'Prueba los candidatos a cero', { rounds: [
        { P: [1, 0, -7, 6], cands: [-6, -3, -2, -1, 1, 2, 3, 6] }, { P: [1, 2, -1, -2], cands: [-2, -1, 1, 2] }, { P: [1, -1, -4, 4], cands: [-4, -2, -1, 1, 2, 4] },
      ] }, 'Un cero entero debe dividir al término independiente. $x^3 - 7x + 6$ tiene ceros $1, 2, -3$; $x^3 + 2x^2 - x - 2$, ceros $-2, -1, 1$; $x^3 - x^2 - 4x + 4$, ceros $1, 2, -2$.',
        { hint: 'Prueba cada candidato: si P(c) da cero, es un cero. Un cúbico tiene a lo más tres.' }),
      play('arma-ceros', 'Pon los ceros con su multiplicidad', { rounds: [
        { zeros: [[-2, 1], [1, 2]] }, { zeros: [[-1, 2], [3, 1]] }, { zeros: [[0, 1], [2, 1], [-3, 1]] },
      ] }, 'Un polinomio de grado $n$ tiene $n$ ceros contando los repetidos: donde la gráfica rebota hay un cero doble. $(x + 2)(x - 1)^2$; $(x + 1)^2(x - 3)$; $x(x - 2)(x + 3)$.',
        { hint: 'Donde la curva cruza el eje pon un cero; donde lo toca y se devuelve, pon dos en el mismo lugar.' }),
      play('factoriza-cubica', 'Del cúbico a la parábola', { rounds: [
        { P: [1, -1, -4, 4], c: 1 }, { P: [1, 0, 0, -8], c: 2 }, { P: [1, -1, 1, -1], c: 1 }, { P: [1, 4, 1, -6], c: 1 },
      ] }, 'Con un cero $c$ se divide entre $x - c$ y queda una parábola. $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$, cuyos otros ceros son complejos: $-1 \\pm \\sqrt3\\, i$. $x^3 - x^2 + x - 1 = (x - 1)(x^2 + 1)$ tiene $\\pm i$. Los ceros complejos llegan en parejas conjugadas.',
        { hint: 'Prueba los divisores del último coeficiente hasta que P(c) dé cero.' }),
      keep('alg-93', 'cruza-o-rebota')]);

    setExam('grado-superior', [
      ['alg-23b', 'Dividendo = divisor · cociente + residuo, con residuo menor que el divisor.',
        play('bolsas-residuo', 'Empaca', { rounds: [{ N: 71, d: 8 }] }, '$71 = 8 \\cdot 8 + 7$.', { hint: 'El residuo es menor que 8.' })],
      ['alg-23b', 'Dos polinomios iguales tienen los mismos coeficientes.',
        play('iguala-coeficientes', 'Iguala coeficientes', { rounds: [{ c: 1, P: [1, 1, -5, 3] }] }, '$(x - 1)(x^2 + 2x - 3)$.', { hint: 'Empieza por x².' })],
      ['alg-92', 'La división sintética baja, multiplica y suma.',
        play('llena-sintetica', 'Completa la tabla', { rounds: [{ coef: [1, -3, 0, 4], c: 2, extra: [1, 6] }] }, 'Abajo: $1, -1, -2, 0$.', { hint: 'Baja el primero.' })],
      ['alg-92', 'x − c es factor si P(c) = 0.',
        play('factor-k', 'Ajusta k', { rounds: [{ P: [1, null, 2, -8], c: 2 }] }, '$8 + 4k + 4 - 8 = 0$: $k = -1$.', { hint: 'Evalúa en 2.' })],
      ['alg-93', 'Los ceros enteros dividen al término independiente.',
        play('prueba-candidatos', 'Prueba candidatos', { rounds: [{ P: [1, -6, 11, -6], cands: [-3, -2, -1, 1, 2, 3, 6] }] }, 'Ceros $1, 2, 3$.', { hint: 'Divisores de 6.' })],
      ['alg-93', 'Entre dos ceros seguidos el polinomio no cambia de signo.',
        play('tramo-signo', 'El signo en cada tramo', { rounds: [{ zeros: [-1, 2, 5], want: -1 }] }, 'Negativo antes de −1 y entre 2 y 5.', { hint: 'Cuenta factores negativos.' })],
    ]);
  }
  // ───────── Mundo 9 · Fracciones Algebraicas ─────────
  {
    setLesson('alg-25a', [
      play('prohibidos', 'Los valores prohibidos: donde el denominador vale cero', { rounds: [
        { tex: '\\dfrac{x + 3}{(x - 2)(x + 4)}', bad: [2, -4] }, { tex: '\\dfrac{5}{x^2 - 16}', bad: [4, -4] },
        { tex: '\\dfrac{x - 6}{x^2 + 2x}', bad: [0, -2] }, { tex: '\\dfrac{2x}{x^2 - 5x + 6}', bad: [2, 3] },
      ] }, 'No se puede dividir entre cero: se excluyen los valores que anulan el denominador. $(x - 2)(x + 4) = 0$ en $2$ y $-4$; $x^2 - 16 = (x - 4)(x + 4)$; $x^2 + 2x = x(x + 2)$; $x^2 - 5x + 6 = (x - 2)(x - 3)$. El numerador no importa: si vale cero, la fracción vale 0 y existe.',
        { hint: 'Factoriza el denominador y busca qué número anula cada factor. Lo de arriba puede valer cero sin problema.' }),
      keep('alg-25a', 'cancela-factores'),
      play('evalua-racional', 'Evalúa la fracción: busca el x que da la meta', { rounds: [
        { n: [1, 4], d: [1, -2], target: 3 }, { n: [2, 1], d: [1, 1], target: 3 }, { n: [1, -6], d: [1, 2], target: 0 }, { n: [3, 0], d: [1, -3], target: 2 },
      ] }, 'El valor de la fracción es numerador entre denominador. $\\dfrac{5 + 4}{5 - 2} = 3$; $\\dfrac{2(-2) + 1}{-2 + 1} = 3$; la fracción vale 0 donde el numerador es 0 (en $x = 6$); $\\dfrac{3(-6)}{-6 - 3} = 2$. Donde el denominador vale 0 la fracción no existe.',
        { hint: 'Mira las dos barras: la fracción vale la meta cuando el numerador es la meta veces el denominador.' }),
      play('cerca-asintota', 'Acércate al valor prohibido', { rounds: [
        { k: 1, a: 2, side: 1, target: 30 }, { k: 2, a: -3, side: -1, target: 15 }, { k: 3, a: 1, side: 1, target: 1000 },
      ] }, 'Cerca del valor que anula el denominador, se divide entre un número muy pequeño y la fracción se dispara: $\\dfrac{1}{0.02} = 50$, $\\dfrac{2}{-0.1} = -20$, $\\dfrac{3}{0.001} = 3000$. Por eso la gráfica sube (o baja) sin fin junto a la asíntota vertical.',
        { hint: 'Dividir entre 0.1 es multiplicar por 10; entre 0.01, por 100. Cuanto más cerca, más grande el resultado.' }),
      play('cruz-asintotas', 'Lleva la cruz de asíntotas a su lugar', { rounds: [
        { p: 3, q: -1, h: -1, xr: [-7, 6], yr: [-4, 9] }, { p: -2, q: 5, h: 4, xr: [-4, 9], yr: [-7, 5] },
      ] }, 'En $y = \\dfrac{3x - 1}{x + 1}$ la vertical está en $x = -1$ (ahí se anula el denominador) y la horizontal en $y = 3$, el cociente de los coeficientes de $x$. En $y = \\dfrac{-2x + 5}{x - 4}$: $x = 4$ y $y = -2$.',
        { hint: 'La vertical va donde se anula el denominador. Para la horizontal piensa en x enorme: los números sueltos dejan de pesar.' }),
      keep('alg-25a', 'rio-o-hueco')]);

    setLesson('alg-25b', [
      play('denominador-comun', 'Arma el mínimo común denominador', { rounds: [
        { d1: ['x', 'x-3'], d2: ['x-3', 'x+2'], chips: ['x', 'x-3', 'x+2', 'x-2', 'x^2'] },
        { d1: ['x', 'x'], d2: ['x', 'x+1'], chips: ['x', 'x', 'x', 'x+1', 'x-1'] },
        { d1: ['x+1', 'x-1'], d2: ['x+1', 'x+1'], chips: ['x+1', 'x+1', 'x+1', 'x-1', 'x'] },
        { d1: ['x-2'], d2: ['x+5', 'x-2'], chips: ['x-2', 'x-2', 'x+5', 'x+2'] },
      ] }, 'Cada factor entra con la mayor potencia que aparece, y un factor que comparten no se repite: $x(x - 3)(x + 2)$; $x^2(x + 1)$; $(x + 1)^2(x - 1)$; y $(x - 2)(x + 5)$, porque el primer denominador ya está dentro del segundo.',
        { hint: 'Factor por factor: ¿cuántas veces aparece como máximo en un mismo denominador? Esa es la cantidad de copias.' }),
      play('amplifica-fraccion', 'Completa cada fracción al común denominador', { rounds: [
        { f1: ['3', ['x']], f2: ['2', ['x+4']], chips: ['x', 'x+4', 'x-4', '4'], sum: '\\dfrac{3(x + 4) + 2x}{x(x + 4)} = \\dfrac{5x + 12}{x(x + 4)}' },
        { f1: ['5', ['x+2']], f2: ['1', ['x-2']], chips: ['x-2', 'x+2', 'x', '2'], sum: '\\dfrac{5(x - 2) + (x + 2)}{(x + 2)(x - 2)} = \\dfrac{6x - 8}{x^2 - 4}' },
        { f1: ['x', ['x+1', 'x-1']], f2: ['2', ['x+1']], chips: ['x-1', 'x+1', 'x'], sum: '\\dfrac{x + 2(x - 1)}{(x + 1)(x - 1)} = \\dfrac{3x - 2}{x^2 - 1}' },
      ] }, 'Se multiplica arriba y abajo por el factor que le falta a cada denominador: eso es multiplicar por 1 y la fracción no cambia. Si una fracción ya tiene el común denominador, no se toca. Luego se suman los numeradores.',
        { hint: 'Compara cada denominador con el común: el factor que le falta es el que va arriba y abajo.' }),
      play('resta-fracciones', 'El menos de la resta va a todo el numerador', { rounds: [
        { A: ['3x', '+1'], B: ['x', '-4'], den: 'x + 2' }, { A: ['x^2'], B: ['x', '-6'], C: ['2x', '-1'], den: 'x - 3' }, { A: ['4x', '-2'], B: ['-x', '+5'], C: ['x'], den: '2x' },
      ] }, 'Al restar una fracción, el signo menos multiplica a todo su numerador; la que se suma queda igual: $3x + 1 - (x - 4) = 2x + 5$; $x^2 - (x - 6) + (2x - 1) = x^2 + x + 5$; $4x - 2 - (-x + 5) + x = 6x - 7$. Olvidar un término es el error más común.',
        { hint: 'Mira qué signo hay delante de cada paréntesis: solo el menos cambia los signos, y los cambia todos.' }),
      play('multiplica-cancela', 'Multiplica y cancela cruzado', { rounds: [
        { top: ['x', 'x+5'], bottom: ['x+5', '3', 'x'] }, { top: ['x-4', 'x+1'], bottom: ['x+1', 'x+4', 'x-4'] }, { top: ['x', 'x', 'x-3'], bottom: ['x-3', 'x', '5'] },
      ] }, 'Al multiplicar fracciones todo lo de arriba queda multiplicando, y todo lo de abajo también: un factor de un numerador se cancela con uno igual de cualquier denominador. Quedan $\\dfrac{1}{3}$, $\\dfrac{1}{x + 4}$ y $\\dfrac{x}{5}$.',
        { hint: 'Busca parejas iguales: una arriba y otra abajo, sin importar de qué fracción venga cada una.' }),
      play('voltea-divide', 'Dividir es multiplicar por la recíproca', { rounds: [
        { a: ['x + 1', '4'], b: ['x + 1', '8'], res: '\\dfrac{(x + 1) \\cdot 8}{4 (x + 1)} = 2', wrong: '\\tfrac12' },
        { a: ['x^2', 'x - 2'], b: ['x', 'x - 2'], res: '\\dfrac{x^2 (x - 2)}{(x - 2)\\, x} = x', wrong: '\\tfrac1x' },
        { a: ['3', 'x + 5'], b: ['6', 'x(x + 5)'], res: '\\dfrac{3 \\cdot x(x + 5)}{(x + 5) \\cdot 6} = \\dfrac{x}{2}', wrong: '\\tfrac2x' },
        { a: ['x^2 - 1', '3'], b: ['x - 1', '1'], res: '\\dfrac{(x - 1)(x + 1)}{3 (x - 1)} = \\dfrac{x + 1}{3}', wrong: '\\tfrac{3}{x + 1}' },
      ] }, 'Dividir entre una fracción es multiplicar por la fracción volteada: $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\cdot \\dfrac{d}{c}$; se voltea solo el divisor. Una expresión sola es una fracción con 1 abajo: $x - 1 = \\tfrac{x - 1}{1}$. Después se cancelan los factores comunes.',
        { hint: 'Pregúntate cuál es el divisor: la fracción que va después del signo ÷. Solo esa cambia.' }),
      keep('alg-25b', 'llena-estanque')]);

    setLesson('alg-101', [
      play('dos-rectas', 'La solución es el punto de las dos rectas', { rounds: [
        { e1: [1, 1, 3], e2: [1, -1, -1] }, { e1: [2, 1, 1], e2: [1, -1, 5] }, { e1: [1, 2, -4], e2: [3, -1, 2] }, { e1: [1, 0, -3], e2: [1, 1, 1] },
      ] }, 'Cada ecuación es una recta: sus puntos la cumplen. El punto que cumple las dos está en las dos rectas, en su cruce: $(1, 2)$, $(2, -3)$, $(0, -2)$ y $(-3, 4)$. La ecuación $x = -3$ es una recta vertical.',
        { hint: 'Pon el punto sobre una de las rectas y deslízalo por ella hasta que la otra ecuación también se encienda.' }),
      keep('alg-101', 'afina-sistema'),
      play('elimina-variable', 'Suma las ecuaciones para que se vaya la y', { rounds: [
        { e1: [3, 2, 12], e2: [1, 1, 5] }, { e1: [2, -3, 1], e2: [1, 1, 3] }, { e1: [1, 4, 7], e2: [3, -2, 7] },
      ] }, 'Sumar a una ecuación otra multiplicada por un número no cambia la solución. Con $k = -2$, $3x + 2y - 2(x + y) = 12 - 10$ da $x = 2$; con $k = 3$, $5x = 10$; con $k = 2$, $7x = 21$ y $x = 3$.',
        { hint: 'La y se va cuando su coeficiente de la fila 1 y k veces el de la fila 2 son opuestos.' }),
      play('dos-compras', 'Dos recibos, los mismos precios', { rounds: [
        { names: ['cuaderno', 'lápiz'], e1: [2, 1, 11], e2: [1, 1, 7], max: 8 },
        { names: ['empanada', 'jugo'], e1: [3, 2, 12], e2: [1, 1, 5], max: 8 },
        { names: ['boleta', 'crispeta'], e1: [2, 3, 34], e2: [1, 2, 20], max: 10 },
      ] }, 'Cada recibo es una ecuación y los dos se cumplen a la vez. Entre $2a + b = 11$ y $a + b = 7$ la única diferencia es un cuaderno, que cuesta 4; el lápiz, 3. Luego empanada 2 y jugo 3; boleta 8 y crispeta 6.',
        { hint: 'Compara los dos recibos: ¿qué tiene de más uno que el otro, y cuánto más cuesta?' }),
      keep('alg-101', 'combina-vectores'),
      keep('alg-101', 'bote-corriente')]);

    setLesson('alg-102', [
      play('corte-parabola-recta', 'La recta que corta a la parábola', { rounds: [
        { a: 1, m: -1, x0: -3 }, { a: 1, m: -2, x0: 1 }, { a: 2, m: 2, x0: -1 }, { a: 1, m: 0, x0: 2 },
      ] }, 'En un corte las dos expresiones de $y$ valen lo mismo: al igualarlas queda una cuadrática. $x^2 = -x + 6$ da $x^2 + x - 6 = 0$, con cortes $-3$ y $2$; $x^2 = -2x + 3$, cortes $1$ y $-3$; $2x^2 = 2x + 4$, cortes $-1$ y $2$; $x^2 = 4$, cortes $\\pm 2$.',
        { hint: 'La recta debe pasar por el punto de la parábola en la línea punteada: su altura es a por x al cuadrado.' }),
      play('circulo-recta', 'Dos, uno o ningún corte', { rounds: [
        { R: 5, m: 0, want: 1 }, { R: 4, m: 0.75, want: 1 }, { R: 3, m: 1, want: 0 }, { R: 5, m: -0.75, want: 2 },
      ] }, 'Al sustituir la recta en el círculo queda una cuadrática: si su discriminante es positivo hay dos cortes, si es cero la recta solo toca el círculo y si es negativo no lo corta. La horizontal $y = 5$ toca a $x^2 + y^2 = 25$ en $(0, 5)$.',
        { hint: 'Mira el discriminante abajo: un solo corte es exactamente cero, cuando la recta apenas roza el círculo.' }),
      play('rectangulo-pa', 'Perímetro y área a la vez', { rounds: [{ P: 18, A: 20, max: 9 }, { P: 20, A: 21, max: 9 }, { P: 16, A: 15, max: 8 }] },
        'Pedir perímetro y área es un sistema no lineal: $x + y = 9$ y $xy = 20$ dan $x^2 - 9x + 20 = 0$, lados 4 y 5. Igual: 3 y 7; 3 y 5. Muchos rectángulos tienen el perímetro pedido, pero solo uno tiene además el área.',
        { hint: 'Primero consigue el perímetro; luego desliza la esquina sin cambiarlo (lo que gana un lado lo pierde el otro) hasta el área.' }),
      play('parciales-tapar', 'Fracciones parciales: iguala los numeradores', { rounds: [{ p: 2, q: -1, c: 2, d: 5 }, { p: 3, q: -2, c: 1, d: 7 }, { p: 1, q: 4, c: 2, d: 1 }] },
        'Al juntar $\\dfrac{A}{x - p} + \\dfrac{B}{x - q}$ el numerador es $A(x - q) + B(x - p)$. Igualar el coeficiente de $x$ y el número suelto da un sistema: $A = 3$, $B = -1$; $A = 2$, $B = -1$; $A = -1$, $B = 3$.',
        { hint: 'La barra de x pide A + B; la del número depende de los dos de otra manera. Ajusta uno y corrige con el otro.' }),
      play('tapa-evalua', 'Tapa un factor y evalúa', { rounds: [
        { num: [1, 9], ps: [3, -3] }, { num: [3, 9], ps: [-1, -4] }, { num: [1, -4], ps: [0, 1, -2] },
      ] }, 'Para hallar el numerador de $\\dfrac{A}{x - p}$ se tapa $x - p$ en la fracción original y lo que queda se evalúa en $x = p$: $\\dfrac{3 + 9}{3 + 3} = 2$. Funciona porque, al multiplicar todo por $x - p$ y poner $x = p$, las demás fracciones se anulan.',
        { hint: 'Cada factor se tapa con el número que lo vuelve cero: cuidado con el signo dentro del paréntesis.' }),
      keep('alg-102', 'cruce-curvas')]);

    setExam('racionales', [
      ['alg-25a', 'Los valores prohibidos son los que anulan el denominador.',
        play('prohibidos', 'Tacha los valores prohibidos', { rounds: [{ tex: '\\dfrac{x + 1}{x^2 - 25}', bad: [5, -5] }] }, '$x^2 - 25 = (x - 5)(x + 5)$: se excluyen $5$ y $-5$.', { hint: 'Factoriza el denominador.' })],
      ['alg-25a', 'La fracción vale la meta cuando el numerador es la meta veces el denominador.',
        play('evalua-racional', 'Busca el x', { rounds: [{ n: [1, 1], d: [1, -3], target: 3 }] }, '$\\dfrac{5 + 1}{5 - 3} = 3$.', { hint: 'Compara las barras.' })],
      ['alg-25b', 'El común denominador lleva cada factor con su mayor potencia.',
        play('denominador-comun', 'Arma el común denominador', { rounds: [{ d1: ['x', 'x+6'], d2: ['x+6', 'x-5'], chips: ['x', 'x+6', 'x-5', 'x-6'] }] }, '$x(x + 6)(x - 5)$.', { hint: 'El factor compartido va una vez.' })],
      ['alg-25b', 'Al restar, el menos cambia el signo de todo el numerador.',
        play('resta-fracciones', 'Resta y suma', { rounds: [{ A: ['2x'], B: ['x', '-3'], C: ['-x', '+4'], den: 'x + 1' }] }, '$2x - (x - 3) + (-x + 4) = 7$.', { hint: 'Solo el menos cambia signos.' })],
      ['alg-101', 'La solución de un sistema está en el cruce de las rectas.',
        play('dos-rectas', 'Busca el cruce', { rounds: [{ e1: [1, 1, 4], e2: [2, -1, 5] }] }, 'El punto $(3, 1)$ cumple las dos.', { hint: 'Desliza el punto por una recta.' })],
      ['alg-101', 'Sumando un múltiplo de una ecuación se elimina una incógnita.',
        play('elimina-variable', 'Elimina la y', { rounds: [{ e1: [4, 3, 10], e2: [1, 1, 3] }] }, 'Con $k = -3$: $x = 1$, y luego $y = 2$.', { hint: 'Coeficientes de y opuestos.' })],
      ['alg-102', 'En los cortes de dos curvas las dos expresiones de y son iguales.',
        play('corte-parabola-recta', 'Corta la parábola', { rounds: [{ a: 1, m: 1, x0: -2 }] }, '$x^2 = x + 6$: cortes en $-2$ y $3$.', { hint: 'Pasa por el punto marcado.' })],
      ['alg-102', 'Cada fracción parcial sale de igualar los numeradores.',
        play('parciales-tapar', 'Halla A y B', { rounds: [{ p: 4, q: -1, c: 3, d: -2 }] }, '$A = 2$, $B = 1$.', { hint: 'La barra de x pide A + B.' })],
    ]);
  }
  // ───────── Mundo 10 · Crecimiento Exponencial ─────────
  {
    setLesson('alg-71', [
      play('ajusta-exponencial', 'La curva exponencial por dos puntos', { rounds: [
        { a: 2, b: 3, pts: [[0, 2], [1, 6]] }, { a: 5, b: 0.5, pts: [[0, 5], [1, 2.5]] }, { a: 3, b: 2, pts: [[1, 6], [2, 12]] }, { a: 4, b: 0.25, pts: [[-1, 16], [0, 4]] },
      ] }, 'En $y = a \\cdot b^x$, $a$ es la altura en $x = 0$ y $b$ es el factor por el que se multiplica la altura en cada paso a la derecha: de 2 a 6 se multiplica por 3; de 5 a 2.5, por $\\tfrac12$. Si no está el punto de $x = 0$, se retrocede un paso dividiendo: $6 \\div 2 = 3$.',
        { hint: 'Divide la altura de un punto entre la del punto anterior: ese cociente es b. La altura en x = 0 es a.' }),
      keep('alg-71', 'proyector-sombras'),
      play('mueve-asintota', 'Corre la exponencial y su asíntota', { rounds: [
        { b: 2, h: 1, k: -3 }, { b: 2, h: -2, k: 2 }, { b: 0.5, h: 0, k: 1 }, { b: 3, h: 1, k: -4 },
      ] }, '$y = b^{x - h} + k$ es $b^x$ corrida $h$ a la derecha y $k$ hacia arriba. Su asíntota horizontal sube con ella: queda en $y = k$. El punto $(0, 1)$ de $b^x$ pasa a $(h, k + 1)$.',
        { hint: 'Primero sube o baja hasta que la curva tenga la forma de los puntos; luego córrela a los lados.' }),
      play('mitad-espejo', 'Base menor que 1: el reflejo', { rounds: [{ b: 2, target: 8 }, { b: 3, target: 9 }, { b: 2, target: 0.25 }, { b: 2, target: 32 }] },
        '$\\left(\\tfrac1b\\right)^x = b^{-x}$: la curva de base $\\tfrac1b$ es el reflejo de $b^x$ en el eje $y$ y decrece. Para pasar de 1 hay que ir a la izquierda: $\\left(\\tfrac12\\right)^{-3} = 2^3 = 8$, $\\left(\\tfrac13\\right)^{-2} = 9$; en cambio $\\left(\\tfrac12\\right)^{2} = \\tfrac14$.',
        { hint: 'Un exponente negativo voltea la fracción. Mira la curva clara: su reflejo te dice dónde está la altura pedida.' }),
      play('hacia-e', 'Repartir el interés: el número e', { rounds: [{ target: 2.5 }, { target: 2.65 }, { target: 2.7 }] },
        'Con el 100 % anual pagado en $n$ partes, un peso se vuelve $\\left(1 + \\tfrac1n\\right)^n$: 2 con un pago, 2.25 con dos, 2.59 con diez, 2.705 con cien. Crece, pero cada vez menos, y nunca pasa de $e \\approx 2.718$.',
        { hint: 'Desliza n y mira cómo se frena la barra: entre más pagos, menos gana cada pago nuevo.' }),
      keep('alg-71', 'lirios-laguna')]);

    setLesson('alg-13b', ['crece-planta', 'carrera-interes', 'ajusta-capital', 'mejor-oferta', 'alcancias-gemelas', 'dos-bancos'].map(g => keep('alg-13b', g)));

    setLesson('alg-72', [
      play('exponente-buscado', 'El logaritmo es un exponente', { rounds: [{ b: 2, N: 64 }, { b: 3, N: 81 }, { b: 10, N: 0.001 }, { b: 5, N: 1 }] },
        '$\\log_b N$ es cuántas veces hay que multiplicar por $b$ para pasar de 1 a $N$: $2^6 = 64$, $3^4 = 81$. Si $N$ es menor que 1 hay que dividir: $10^{-3} = 0.001$. Y $\\log_5 1 = 0$, porque sin multiplicar se queda en 1.',
        { hint: 'Empieza en 1 y multiplica por la base hasta llegar al número; si el número es menor que 1, divide.' }),
      keep('alg-72', 'espejo-diagonal'),
      play('entre-potencias10', 'El logaritmo decimal cuenta cifras', { rounds: [
        { N: 1024, tex: '2^{10}' }, { N: 16807, tex: '7^{5}' }, { N: 0.05, tex: '0.05' }, { N: 1048576, tex: '2^{20}' },
      ] }, 'Si $10^k \\le N < 10^{k + 1}$, el logaritmo de $N$ está entre $k$ y $k + 1$, y $N$ tiene $k + 1$ cifras antes de la coma: $2^{10} = 1024$ (4 cifras, $\\log \\approx 3.01$); $7^5 = 16\\,807$; $0.05$ está entre $10^{-2}$ y $10^{-1}$; $2^{20}$ pasa del millón.',
        { hint: 'Cuenta las cifras del número antes de la coma; para un decimal, mira cuántas posiciones tiene detrás.' }),
      play('expande-log', 'Abre el logaritmo en una suma', { rounds: [
        { tex: '\\log \\dfrac{x^2 y}{z}', parts: [['x', 2], ['y', 1], ['z', -1]], tray: [-2, -1, 0.5, 1, 2, 3] },
        { tex: '\\log \\dfrac{\\sqrt{x}}{y^3}', parts: [['x', 0.5], ['y', -3]], tray: [-3, -0.5, 0.5, 1, 3] },
        { tex: '\\log_2 (8x^4)', base: 2, parts: [['8', 1], ['x', 4]], tray: [1, 2, 3, 4, 8] },
        { tex: '\\log \\dfrac{1}{x\\,y^2}', parts: [['x', -1], ['y', -2]], tray: [-2, -1, 0.5, 1, 2] },
      ] }, 'El logaritmo de un producto es la suma de los logaritmos; el de un cociente, la resta; y un exponente baja como factor: $\\log \\dfrac{x^2 y}{z} = 2\\log x + \\log y - \\log z$. Una raíz cuadrada es el exponente $\\tfrac12$. Y $\\log_2 8 = 3$.',
        { hint: 'Lo que está abajo de la fracción entra restando; el exponente de cada letra pasa a multiplicar.' }),
      play('cabe-barra', 'Cambio de base: cuántas veces cabe', { rounds: [{ b: 4, a: 64 }, { b: 9, a: 27 }, { b: 2, a: 32 }, { b: 25, a: 5 }] },
        '$\\log_b a = \\dfrac{\\log a}{\\log b}$: cuántas barras de $\\log b$ caben en la de $\\log a$. $\\log_4 64 = 3$; $\\log_9 27 = \\tfrac32$, porque $9^{1.5} = 27$; $\\log_{25} 5 = \\tfrac12$, porque $\\sqrt{25} = 5$. Así se calcula cualquier base con la tecla log.',
        { hint: 'Pon copias de la barra de abajo hasta igualar el largo de la de arriba; puede caber media barra.' }),
      keep('alg-72', 'regla-de-calculo')]);

    setLesson('alg-73', [keep('alg-73', 'balanza-exponencial'),
      play('baja-con-log', 'Cuando las bases no coinciden: logaritmo', { rounds: [{ b: 5, N: 20, max: 4 }, { b: 2, N: 10, max: 6 }, { b: 1.05, N: 2, max: 20 }] },
        'Si no se puede escribir con la misma base, se toma logaritmo a los dos lados: $x \\log b = \\log N$, y se divide entre $\\log b$. $5^x = 20$ da $x \\approx 1.86$; $2^x = 10$, $x \\approx 3.32$; y al 5 % el dinero se duplica en $x \\approx 14.2$ periodos.',
        { hint: 'Con logaritmos la potencia se vuelve un producto: busca la x donde la barra que crece alcanza a la fija.' }),
      play('sube-al-exponente', 'Del logaritmo a la potencia', { rounds: [{ b: 2, k: -1, c: 3 }, { b: 3, k: 4, c: 2 }, { b: 5, k: -5, c: 1 }, { b: 2, k: 3, c: -1 }] },
        '$\\log_b(x + k) = c$ quiere decir $x + k = b^c$: $x - 1 = 8$, $x = 9$; $x + 4 = 9$, $x = 5$; $x - 5 = 5$, $x = 10$; $x + 3 = \\tfrac12$, $x = -2.5$. La solución debe dejar positivo lo de adentro del logaritmo.',
        { hint: 'Escribe la ecuación como potencia: la base del logaritmo elevada al otro lado es lo de adentro.' }),
      play('media-vida', 'La vida media', { rounds: [
        { A0: 200, T: 5, target: 25, thing: 'cafeína', unit: 'mg' }, { A0: 80, T: 8, target: 5, thing: 'un medicamento', unit: 'mg' }, { A0: 1000, T: 2, target: 62.5, thing: 'cloro', unit: 'g' },
      ] }, 'Cada vida media la cantidad se divide entre 2: $200 \\to 100 \\to 50 \\to 25$ en 3 vidas medias, 15 horas. En general $A_0\\left(\\tfrac12\\right)^{t/T} = A$ da $t = T \\log_2 \\tfrac{A_0}{A}$.',
        { hint: 'Cuenta cuántas veces hay que partir por la mitad la cantidad inicial para llegar a la pedida.' }),
      play('cambio-u', 'La incógnita escondida: u = aˣ', { rounds: [{ a: 2, p: -6, q: 8 }, { a: 3, p: -4, q: 3 }, { a: 2, p: -1, q: -2 }] },
        'Con $u = a^x$ la ecuación queda $u^2 + pu + q = 0$. $u^2 - 6u + 8 = 0$ da $u = 2$ y $u = 4$: $x = 1$ y $x = 2$. $u^2 - 4u + 3 = 0$: $u = 1$ ($x = 0$) y $u = 3$ ($x = 1$). En $u^2 - u - 2 = 0$ el cero $u = -1$ no sirve: $2^x$ nunca es negativo.',
        { hint: 'Busca dónde la parábola corta el eje u, pero recuerda que una potencia de base positiva nunca es negativa.' }),
      keep('alg-73', 'piedras-selva')]);

    setExam('exp-log', [
      ['alg-71', 'En y = a·bˣ, a es la altura en x = 0 y b el factor de cada paso.',
        play('ajusta-exponencial', 'Curva por dos puntos', { rounds: [{ a: 2, b: 4, pts: [[0, 2], [1, 8]] }] }, '$y = 2 \\cdot 4^x$.', { hint: 'Divide las alturas.' })],
      ['alg-71', 'Una base menor que 1 refleja la curva: (1/b)ˣ = b⁻ˣ.',
        play('mitad-espejo', 'Base menor que 1', { rounds: [{ b: 3, target: 27 }] }, '$\\left(\\tfrac13\\right)^{-3} = 27$.', { hint: 'Exponente negativo.' })],
      ['alg-13b', 'En el interés compuesto cada periodo gana sobre lo ya ganado.',
        play('crece-planta', 'Haz crecer la planta', { rounds: [{ kind: 'compuesto', C: 800, M1: 880, step: 1 }] }, 'Cada mes se multiplica por 1.1: $880$, $968$, $1064.8$.', { hint: 'Compuesto multiplica.' })],
      ['alg-13b', 'Una tasa simple que iguale a la compuesta debe ser mayor.',
        play('alcancias-gemelas', 'Alcancías gemelas', { tol: 0.06, max: 40, rounds: [{ C: 1000, r: 30, n: 2 }] }, '$1000 \\cdot 1.3^2 = 1690$: la simple necesita $34.5\\,\\%$.', { hint: 'Mayor que 30 %.' })],
      ['alg-72', 'El logaritmo es el exponente que lleva la base al número.',
        play('exponente-buscado', 'Busca el exponente', { rounds: [{ b: 4, N: 0.0625 }] }, '$4^{-2} = \\tfrac{1}{16}$.', { hint: 'Divide entre 4.' })],
      ['alg-72', 'Productos se vuelven sumas y exponentes, factores.',
        play('expande-log', 'Abre el logaritmo', { rounds: [{ tex: '\\log (x^3 y)', parts: [['x', 3], ['y', 1]], tray: [-1, 1, 2, 3] }] }, '$3\\log x + \\log y$.', { hint: 'El exponente baja.' })],
      ['alg-73', 'log_b(x + k) = c quiere decir x + k = bᶜ.',
        play('sube-al-exponente', 'Del logaritmo a la potencia', { rounds: [{ b: 3, k: -2, c: 2 }] }, '$x - 2 = 9$: $x = 11$.', { hint: 'Pasa a potencia.' })],
      ['alg-73', 'Con bases distintas se toma logaritmo a los dos lados.',
        play('baja-con-log', 'Resuelve', { rounds: [{ b: 3, N: 50, max: 5 }] }, '$x = \\dfrac{\\log 50}{\\log 3} \\approx 3.56$.', { hint: 'Iguala las barras.' })],
    ]);
  }
  // ───────── Séptimo juego de las lecciones que tenían seis (pedido del 2026-11-18) ─────────
  {
    // Entra antes del juego en movimiento, que sigue siendo el último.
    const add7 = (id, ex) => { const l = L(id); l.ex.splice(l.ex.length - 1, 0, { ...ex, canvasGuide: true, motion: false }); };
    add7('alg-12', play('tasa-unitaria', 'Compara precios por unidad', { rounds: [
      { names: ['paquete A', 'paquete B'], packs: [[6, 9000], [4, 7200]], step: 100, max: 2500 },
      { names: ['paquete A', 'paquete B'], packs: [[12, 18000], [8, 10400]], step: 100, max: 2500 },
      { names: ['paquete A', 'paquete B'], packs: [[3, 4500], [5, 8000]], step: 100, max: 2500 },
    ] }, 'Para comparar paquetes de distinto tamaño se divide: precio ÷ unidades. $9000 \\div 6 = 1500$ frente a $7200 \\div 4 = 1800$; $18\\,000 \\div 12 = 1500$ frente a $10\\,400 \\div 8 = 1300$; $1500$ frente a $1600$. El paquete más grande no siempre es el más barato.',
      { hint: 'Las copias del precio unitario deben llenar la barra del paquete exactamente: ni sobra ni falta.' }));
    add7('alg-12f', play('tabla-compuesta', 'Regla de tres compuesta: reduce a la unidad', { rounds: [
      { who: 'hornos', what: 'panes', m1: 2, h1: 3, c1: 1200, m2: 3, h2: 5, step: 50, max: 500 },
      { who: 'pintores', what: 'paredes', m1: 4, h1: 2, c1: 16, m2: 6, h2: 3, step: 1, max: 10 },
      { who: 'bombas', what: 'litros', m1: 5, h1: 2, c1: 3000, m2: 2, h2: 7, step: 50, max: 500 },
    ] }, 'Si el resultado es proporcional a dos magnitudes, se busca lo que hace una unidad de cada una: $1200 \\div (2 \\cdot 3) = 200$ panes por horno y hora, y $200 \\cdot 3 \\cdot 5 = 3000$. Luego $16 \\div 8 = 2$ y $2 \\cdot 18 = 36$; $3000 \\div 10 = 300$ y $300 \\cdot 14 = 4200$.',
      { hint: 'Cada casilla es un trabajador durante una hora; reparte el total conocido entre todas las casillas.' }));
    add7('alg-13', play('estira-todo', '¿De qué número es ese porcentaje?', { rounds: [
      { part: 15, p: 25, step: 5, max: 150 }, { part: 9, p: 12, step: 5, max: 150 }, { part: 36, p: 120, step: 5, max: 150 }, { part: 14, p: 35, step: 5, max: 150 },
    ] }, 'Si la parte es el $p\\,\\%$ del total, el total es parte $\\div p \\cdot 100$: $15 \\div 25 \\cdot 100 = 60$, $9 \\div 12 \\cdot 100 = 75$, $36 \\div 120 \\cdot 100 = 30$ y $14 \\div 35 \\cdot 100 = 40$. Si el porcentaje pasa de 100, la parte es mayor que el total.',
      { hint: 'Estira el total hasta que la marca del porcentaje caiga sobre la parte: la barra entera es el 100 %.' }));
    add7('alg-13c', play('oferta-lleve', '«Lleve tantos, pague menos» en porcentaje', { rounds: [{ take: 5, pay: 4 }, { take: 4, pay: 3 }, { take: 2, pay: 1 }, { take: 10, pay: 7 }] },
      'En «lleve $n$, pague $m$» se regalan $n - m$ de cada $n$: el descuento es $\\tfrac{n - m}{n}$. Lleve 5 pague 4: $\\tfrac15 = 20\\,\\%$; 4 por 3: $25\\,\\%$; 2 por 1: $50\\,\\%$; 10 por 7: $30\\,\\%$.',
      { hint: 'El descuento es la parte que no se paga comparada con todo lo que te llevas.' }));
    add7('alg-13d', play('puntos-o-porciento', 'Puntos porcentuales o por ciento', { rounds: [
      { what: 'El desempleo', from: 20, to: 25 }, { what: 'La humedad', from: 40, to: 30 }, { what: 'La aprobación', from: 10, to: 15 }, { what: 'La tasa', from: 50, to: 60 },
    ] }, 'La diferencia entre dos porcentajes se mide en puntos; el cambio relativo, sobre el valor de antes: de 20 % a 25 % son 5 puntos, pero $\\tfrac{5}{20} = 25\\,\\%$ de aumento. De 40 a 30: $-25\\,\\%$; de 10 a 15: $+50\\,\\%$; de 50 a 60: $+20\\,\\%$.',
      { hint: 'Compara la diferencia con el valor de antes, no con 100.' }));

    add7('alg-21a', play('ubica-potencias', 'Ubica las potencias en la recta', { rounds: [
      { chips: [['2^5', 32], ['3^3', 27], ['5^2', 25], ['4^3', 64]], max: 70, snap: 1 },
      { chips: [['2^{-1}', 0.5], ['3^0', 1], ['10^{-1}', 0.1], ['2^1', 2]], max: 2.5, snap: 0.1 },
    ] }, 'Para comparar potencias hay que calcularlas: $2^5 = 32$ pasa a $5^2 = 25$ aunque su base sea menor, y $4^3 = 64$ queda lejos. Un exponente 0 da 1 y uno negativo da una fracción: $2^{-1} = \\tfrac12$, $10^{-1} = 0.1$.',
      { hint: 'Calcula cada potencia multiplicando la base tantas veces como dice el exponente; un exponente negativo divide.' }));
    add7('alg-21b', play('reparte-exponente', 'El exponente le llega a cada factor', { rounds: [{ a: 2, b: 5, n: 3 }, { a: 3, b: 2, n: 2 }, { a: 6, b: 2, n: 3, div: true }, { a: 2, b: 3, n: 4 }] },
      '$(a \\cdot b)^n = a^n \\cdot b^n$ porque al repetir el producto $n$ veces cada factor aparece $n$ veces: $(2 \\cdot 5)^3 = 2^3 \\cdot 5^3 = 1000$. Con un cociente pasa igual: $(6 \\div 2)^3 = 6^3 \\div 2^3 = 27$.',
      { hint: 'Escribe la potencia como el producto repetido y cuenta cuántas veces aparece cada factor.' }));
    add7('alg-22a', play('lado-cubo', 'La raíz cúbica es el lado del cubo', { rounds: [{ V: 27 }, { V: 125 }, { V: 64 }, { V: 8 }] },
      '$\\sqrt[3]{V}$ es el lado del cubo de volumen $V$: $3^3 = 27$, $5^3 = 125$, $4^3 = 64$ y $2^3 = 8$.',
      { hint: 'Cuenta los cubitos de una capa y multiplícalos por el número de capas.' }));
    add7('alg-22b', play('indice-radical', 'Simplifica el índice', { rounds: [{ n0: 6, m0: 8, n: 2, m: 2 }, { n0: 4, m0: 9, n: 2, m: 3 }, { n0: 6, m0: 25, n: 3, m: 5 }, { n0: 9, m0: 27, n: 3, m: 3 }] },
      'Si el radicando es una potencia, índice y exponente se dividen entre lo mismo: $\\sqrt[6]{8} = \\sqrt[6]{2^3} = 2^{3/6} = \\sqrt{2}$; $\\sqrt[4]{9} = \\sqrt[4]{3^2} = \\sqrt3$; $\\sqrt[6]{25} = \\sqrt[3]{5}$; $\\sqrt[9]{27} = \\sqrt[3]{3}$.',
      { hint: 'Escribe el radicando como potencia de un número primo y simplifica la fracción exponente.' }));

    add7('alg-14', play('arregla-termino', 'Un término rompe la progresión', { rounds: [
      { terms: [3, 7, 11, 16, 19], fix: [3, 15] }, { terms: [20, 17, 13, 11, 8], fix: [2, 14] }, { terms: [-5, -2, 1, 4, 8], fix: [4, 7] }, { terms: [2, 8, 10, 14, 18], fix: [1, 6] },
    ] }, 'En una progresión aritmética la diferencia es constante. En $3, 7, 11, 16, 19$ casi todas son $+4$: el cuarto debía ser 15. Luego $-3$ pide 14; $+3$ pide 7; y $+4$ pide 6 en el segundo lugar.',
      { hint: 'Busca la diferencia que más se repite; el término mal es el que tiene diferencias raras a sus dos lados.' }));
    add7('alg-14b', play('suma-impares', 'La suma de los impares es un cuadrado', { rounds: [{ S: 49 }, { S: 36 }, { S: 81 }, { S: 100 }] },
      'Cada impar es una escuadra que agranda el cuadrado: $1 + 3 + \\dots + (2n - 1) = n^2$. Con 7 impares la suma es 49; con 6, 36; con 9, 81; con 10, 100. Es la suma aritmética: $n \\cdot \\tfrac{1 + (2n - 1)}{2} = n^2$.',
      { hint: 'Mira la forma: con n escuadras tienes un cuadrado de lado n.' }));
    add7('alg-14c', play('zigzag-razon', 'Razón negativa o menor que 1', { rounds: [{ a: 1, r: -2 }, { a: 8, r: -0.5 }, { a: 2, r: -1 }, { a: 1, r: 3 }] },
      'La razón es cada término dividido entre el anterior: $-2 \\div 1 = -2$ (los signos se alternan), $-4 \\div 8 = -\\tfrac12$ (se alternan y se achican), $-2 \\div 2 = -1$ (vaivén) y $3 \\div 1 = 3$.',
      { hint: 'Divide un término entre el anterior; el signo del cociente dice si la cadena hace zigzag.' }));
    add7('alg-14d', play('periodico-serie', 'El decimal periódico es una serie', { rounds: [{ block: '3' }, { block: '45' }, { block: '12' }, { block: '6' }] },
      '$0.\\overline{45} = \\tfrac{45}{100} + \\tfrac{45}{100^2} + \\dots$ es geométrica de razón $\\tfrac1{100}$: suma $\\tfrac{45/100}{1 - 1/100} = \\tfrac{45}{99} = \\tfrac{5}{11}$. Igual: $0.\\overline3 = \\tfrac13$, $0.\\overline{12} = \\tfrac{4}{33}$, $0.\\overline6 = \\tfrac23$.',
      { hint: 'El bloque que se repite va sobre tantos nueves como cifras tenga; luego simplifica.' }));
    add7('alg-15', play('producto-telescopico', 'Productoria telescópica', { rounds: [{ kind: 'up', target: 6 }, { kind: 'down', target: 0.125 }, { kind: 'up', target: 11 }] },
      'En $\\prod \\tfrac{k + 1}{k}$ cada numerador se cancela con el denominador siguiente y quedan los extremos: $\\tfrac{n + 1}{1}$. En $\\prod_{k = 2}^{n} \\tfrac{k - 1}{k}$ queda $\\tfrac1n$.',
      { hint: 'Escribe los primeros factores y tacha lo que se repite arriba y abajo: ¿qué sobrevive?' }));

    add7('alg-23a', play('monomio-area', 'El producto de monomios es un área', { rounds: [{ f: [[3, 1], [2, 2]] }, { f: [[4, 2], [5, 1]] }, { f: [[2, 3], [4, 2]] }, { f: [[3, 1], [3, 1]] }] },
      'Los números se multiplican y los exponentes de la misma letra se suman: $3x \\cdot 2x^2 = 6x^3$, $4x^2 \\cdot 5x = 20x^3$, $2x^3 \\cdot 4x^2 = 8x^5$, $3x \\cdot 3x = 9x^2$.',
      { hint: 'Separa: primero el producto de los números, después cuántas x quedan multiplicándose en total.' }));
    add7('alg-3', play('cubo-del-binomio', 'El cubo de un binomio', { rounds: [{ b: 1 }, { b: 2 }, { b: 3 }] },
      'El cubo de arista $x + b$ se parte en un cubo $x^3$, tres losas $b x^2$, tres barras $b^2 x$ y un cubito $b^3$: $(x + 2)^3 = x^3 + 6x^2 + 12x + 8$.',
      { hint: 'Hay tres losas iguales y tres barras iguales: cada coeficiente es 3 por el área o el largo de una pieza.' }));
    add7('alg-24c', play('elige-comite', 'Comités: los números de Pascal', { rounds: [{ n: 4, ways: 6 }, { n: 5, ways: 10 }, { n: 6, ways: 15 }, { n: 7, ways: 35 }] },
      'Cada persona es un paréntesis $(1 + x)$: entra al comité (se toma la $x$) o no. Las maneras de escoger $k$ entre $n$ son $\\binom{n}{k}$, un número de la fila $n$ de Pascal: $\\binom42 = 6$, $\\binom52 = 10$, $\\binom62 = 15$, $\\binom73 = 35$. Escoger a $k$ es lo mismo que dejar por fuera a $n - k$.',
      { hint: 'Busca el número en la fila del triángulo de Pascal que corresponde al número de personas.' }));
    add7('alg-24b', play('parte-medio', 'Parte el término del medio', { rounds: [{ a: 2, b: 7, c: 3 }, { a: 3, b: -1, c: -2 }, { a: 6, b: 5, c: 1 }, { a: 2, b: -5, c: 2 }] },
      'Se buscan $m$ y $n$ con $m + n = b$ y $mn = ac$: $2x^2 + 7x + 3$ pide $6$ y $1$, y $2x^2 + 6x + x + 3 = (2x + 1)(x + 3)$. Luego $-3, 2$; $3, 2$; $-4, -1$.',
      { hint: 'Primero multiplica a por c; luego busca entre los divisores de ese número dos que sumen b.' }));

    add7('alg-23c', play('cuadrado-complejo', 'La raíz cuadrada de un complejo', { rounds: [{ t: [-4, 0] }, { t: [0, 2] }, { t: [3, 4] }, { t: [-5, 12] }] },
      'Al elevar $a + bi$ al cuadrado sale $a^2 - b^2 + 2ab\\,i$: el ángulo se duplica y el módulo se eleva al cuadrado. Así $(2i)^2 = -4$, $(1 + i)^2 = 2i$, $(2 + i)^2 = 3 + 4i$ y $(2 + 3i)^2 = -5 + 12i$. El opuesto también sirve.',
      { hint: 'El módulo de z debe ser la raíz del módulo de la estrella, y su ángulo la mitad.' }));
    add7('alg-1', play('edades-barras', 'Un problema de edades', { rounds: [{ k1: 3, L: 10, k2: 2 }, { k1: 4, L: 6, k2: 2 }, { k1: 5, L: 4, k2: 3 }, { k1: 3, L: 12, k2: 2 }] },
      'Con $x$ la edad del hijo: $3x + 10 = 2(x + 10)$ da $x = 10$. Luego $4x + 6 = 2(x + 6)$, $x = 3$; $5x + 4 = 3(x + 4)$, $x = 4$; $3x + 12 = 2(x + 12)$, $x = 12$. Los dos envejecen lo mismo.',
      { hint: 'La primera condición ya la cumple la barra; mueve la edad hasta que también se cumpla la segunda.' }));
    add7('alg-4a', play('tres-puntos', 'La parábola por tres puntos', { rounds: [{ a: 1, b: -2, c: -3, xs: [-1, 0, 3] }, { a: -1, b: 2, c: 3, xs: [0, 1, 3] }, { a: 2, b: 0, c: -4, xs: [0, 1, 2] }] },
      'Tres puntos con $x$ distintas fijan una sola parábola. El punto con $x = 0$ da $c$ directamente; los otros dos dan un sistema para $a$ y $b$: $y = x^2 - 2x - 3$, $y = -x^2 + 2x + 3$ y $y = 2x^2 - 4$.',
      { hint: 'Empieza por c: es la altura del punto que está sobre el eje y.' }));
    add7('alg-4', play('vieta-raices', 'Suma y producto de las raíces', { rounds: [{ S: 5, P: 6 }, { S: -1, P: -6 }, { S: 0, P: -9 }, { S: -4, P: 4 }] },
      'Si $x^2 - Sx + P = (x - r_1)(x - r_2)$, entonces $r_1 + r_2 = S$ y $r_1 r_2 = P$: raíces 2 y 3; $-3$ y 2; $3$ y $-3$; y $-2$ doble.',
      { hint: 'Con producto negativo las raíces tienen signos distintos; con suma cero son opuestas.' }));

    add7('alg-23b', play('reparte-terminos', 'Divide término a término', { rounds: [
      { terms: ['6x^3', '+4x^2', '-2x'], d: '2x', ans: ['3x^2', '+2x', '-1'], tray: ['3x^2', '+2x', '-1', '3x^3', '+2x^2', '-x'] },
      { terms: ['9x^4', '-3x^2'], d: '3x^2', ans: ['3x^2', '-1'], tray: ['3x^2', '-1', '6x^2', '-x', '3x^6'] },
      { terms: ['10x^5', '+5x^3', '+15x'], d: '5x', ans: ['2x^4', '+x^2', '+3'], tray: ['2x^4', '+x^2', '+3', '2x^5', '+x^3', '+3x'] },
    ] }, 'Un divisor monomio reparte: cada término se divide por separado, números entre números y exponentes que se restan: $\\tfrac{6x^3}{2x} = 3x^2$, $\\tfrac{-2x}{2x} = -1$. Un término igual al divisor da 1, no 0.',
      { hint: 'En cada término: divide los números y resta el exponente del divisor al del término.' }));
    add7('alg-92', play('divisor-fraccion', 'Dividir entre ax − b', { rounds: [{ P: [2, -1, 3, -1], a: 2, b: 1 }, { P: [4, 0, -1, 5], a: 2, b: -1 }, { P: [1, 2, 0, -3], a: 1, b: 2 }] },
      'El residuo de dividir entre $ax - b$ es $P\\left(\\tfrac ba\\right)$: el número que anula el divisor. Entre $2x - 1$ se evalúa en $\\tfrac12$ y el residuo es $0.5$; entre $2x + 1$, en $-\\tfrac12$ (residuo 5); entre $x - 2$, en 2 (residuo 13).',
      { hint: 'Busca el valor de x que hace cero al divisor completo, con su coeficiente incluido.' }));
    add7('alg-93', play('ceros-fraccion', 'Ceros que son fracciones', { rounds: [{ P: [2, -3, -3, 2], zeros: [-1, 0.5, 2] }, { P: [2, -1, -1], zeros: [-0.5, 1] }, { P: [4, 0, -1], zeros: [-0.5, 0.5] }] },
      'Un cero racional $\\tfrac pq$ tiene $p$ divisor del término independiente y $q$ divisor del coeficiente principal; por eso con 2 o 4 adelante aparecen mitades: $2x^3 - 3x^2 - 3x + 2 = (x + 1)(2x - 1)(x - 2)$.',
      { hint: 'Prueba enteros y mitades: si el primer coeficiente es 2 o 4, los ceros pueden ser medios.' }));

    add7('alg-25a', play('signo-afuera', 'Factores opuestos', { rounds: [
      { top: ['2-x'], bottom: ['x-2'], pairs: [[0, 0]], res: '-1' },
      { top: ['x+3', '5-x'], bottom: ['x-5', 'x'], pairs: [[1, 0]], res: '-\\dfrac{x+3}{x}' },
      { top: ['x-4'], bottom: ['4-x', 'x+1'], pairs: [[0, 0]], res: '-\\dfrac{1}{x+1}' },
      { top: ['3-x', 'x+2'], bottom: ['x+2', 'x-3'], pairs: [[0, 1]], res: '-1' },
    ] }, '$a - b$ y $b - a$ son opuestos: $2 - x = -(x - 2)$. Se saca el signo de uno, los factores iguales se cancelan y queda un $-1$: $\\tfrac{2 - x}{x - 2} = -1$. Un factor como $x + 3$ no tiene opuesto aquí.',
      { hint: 'Busca parejas que tengan los mismos números pero restados al revés; basta voltear uno de los dos.' }));
    add7('alg-25b', play('fraccion-compuesta', 'Simplifica la fracción compuesta', { rounds: [
      { tex: '\\dfrac{\\frac1x + \\frac12}{x + 2}', chips: ['x', '2', '2x', 'x^2'], good: 2, res: '\\dfrac{2 + x}{2x(x + 2)} = \\dfrac{1}{2x}', why: ['queda el 1/2 adentro', 'queda el 1/x adentro', '', 'queda el 1/2 adentro'] },
      { tex: '\\dfrac{1 - \\frac1x}{1 - \\frac{1}{x^2}}', chips: ['x', 'x^2', 'x - 1', '2x'], good: 1, res: '\\dfrac{x^2 - x}{x^2 - 1} = \\dfrac{x}{x + 1}', why: ['queda el 1/x² adentro', '', 'no quita ninguna fracción', 'queda el 1/x² adentro'] },
      { tex: '\\dfrac{\\frac3x}{\\frac{6}{x^2}}', chips: ['3', 'x', 'x^2', '6'], good: 2, res: '\\dfrac{3x}{6} = \\dfrac{x}{2}', why: ['quedan las dos fracciones', 'queda el 6/x² como 6/x', '', 'quedan las dos fracciones'] },
    ] }, 'Se multiplica arriba y abajo por el común denominador de las fracciones de adentro; así todas desaparecen a la vez: con $2x$, $\\tfrac{\\frac1x + \\frac12}{x + 2} = \\tfrac{2 + x}{2x(x + 2)} = \\tfrac1{2x}$.',
      { hint: 'Mira los denominadores pequeños de adentro: el multiplicador debe ser múltiplo de todos.' }));
    add7('alg-101', play('escalera-sistema', 'Tres ecuaciones en escalera', { rounds: [
      { eqs: [[1, 2, -1, -6], [0, 1, 1, 1], [0, 0, 2, 6]], sol: [1, -2, 3] },
      { eqs: [[1, -1, 3, -2], [0, 2, 1, 1], [0, 0, 1, -1]], sol: [2, 1, -1] },
      { eqs: [[1, 1, 1, -1], [0, 1, -2, -4], [0, 0, 3, 6]], sol: [-3, 0, 2] },
    ] }, 'En un sistema escalonado la última ecuación tiene una sola incógnita: $2z = 6$ da $z = 3$; con ella, $y + 3 = 1$ da $y = -2$; y con las dos, $x - 4 - 3 = -6$ da $x = 1$.',
      { hint: 'Empieza por la ecuación de abajo, que solo tiene z; cada valor hallado sirve para la de arriba.' }));
    add7('alg-102', play('parciales-repetido', 'Fracciones parciales con factor repetido', { rounds: [{ p: 1, c: 2, d: -1 }, { p: -2, c: 3, d: 5 }, { p: 3, c: 1, d: 4 }, { p: -1, c: -1, d: 3 }] },
      'Un factor al cuadrado pide dos fracciones: $\\tfrac{A}{x - p} + \\tfrac{B}{(x - p)^2}$, cuyo numerador común es $A(x - p) + B$. El coeficiente de $x$ da $A$ y el número suelto da $B$: $\\tfrac{2x - 1}{(x - 1)^2} = \\tfrac{2}{x - 1} + \\tfrac{1}{(x - 1)^2}$.',
      { hint: 'Solo A acompaña a la x: empieza por A con la barra de x y luego ajusta B con la del número.' }));

    add7('alg-71', play('cruce-potencias', 'Exponencial contra polinomio', { rounds: [{ b: 2, g: 'sq', zeros: [2, 4] }, { b: 2, g: 'lin', zeros: [1, 2] }, { b: 2, g: 'plus1', zeros: [0, 1] }] },
      '$2^x$ y $x^2$ valen lo mismo en $x = 2$ y $x = 4$; después la exponencial gana para siempre: $2^5 = 32 > 25$. Con $2x$ se cruzan en 1 y 2; con $x + 1$, en 0 y 1. Multiplicar siempre por lo mismo termina superando a cualquier polinomio.',
      { hint: 'Compara las dos tablas de valores en x = 0, 1, 2, …: busca dónde dan el mismo número.' }));
    add7('alg-13b', play('regla-del-72', 'La regla del 72', { rounds: [{ r: 8 }, { r: 12 }, { r: 9 }, { r: 24 }] },
      'Al $r\\,\\%$ compuesto el dinero se duplica en unos $72 \\div r$ periodos: al 8 % la regla dice 9 años y $1.08^9 \\approx 1.999$, así que se duplica al décimo. Al 12 %: regla 6, real 7; al 9 %: regla 8, real 9; al 24 %: regla 3, real 4.',
      { hint: 'La barra debe pasar la marca de 2 pesos; la regla del 72 te da un buen punto de partida.' }));
    add7('alg-72', play('escala-sonido', 'Los decibeles son un logaritmo', { rounds: [{ tex: '10^{3}', db: 30 }, { tex: '1\\,000\\,000', db: 60 }, { tex: '1', db: 0 }, { tex: '10^{11}', db: 110 }] },
      'El nivel en decibeles es $10 \\log \\tfrac{I}{I_0}$: diez veces el exponente de la intensidad relativa. $10^3$ da 30 dB; $1\\,000\\,000 = 10^6$ da 60; $1 = 10^0$ da 0 (el umbral); $10^{11}$ da 110. Cada 10 dB más es diez veces más intensidad.',
      { hint: 'Escribe la intensidad como potencia de 10 y multiplica su exponente por 10.' }));
    add7('alg-73', play('dos-ciudades', '¿Cuándo una ciudad alcanza a la otra?', { rounds: [
      { names: ['Villa Sol', 'Río Claro'], A: 50000, a: 2, B: 40000, b: 5 },
      { names: ['El Alto', 'La Vega'], A: 90000, a: 1, B: 60000, b: 4 },
      { names: ['Norte', 'Sur'], A: 30000, a: 3, B: 20000, b: 8 },
    ] }, 'Con tasas $a\\,\\%$ y $b\\,\\%$ se iguala $A\\left(1 + \\tfrac{a}{100}\\right)^t = B\\left(1 + \\tfrac{b}{100}\\right)^t$ y se toma logaritmo: $t = \\dfrac{\\log(A/B)}{\\log\\frac{1 + b/100}{1 + a/100}}$. Para la primera, $t \\approx 7.7$: el pueblo de abajo pasa en el año 8.',
      { hint: 'Compara las barras año tras año: la de crecimiento rápido acorta la distancia cada vez más.' }));
  }
})();
;
//#archivo js/alg-practica.js
// Ejercicios de Álgebra con las escenas de la explicación (spec 2026-11-25-explora-algebra-trigonometria). Va después de guia.js y
// antes de alg-practica-*.js, que traen los datos. Cada lección tiene siete: dos que se mueven (M), dos de fichas (F), uno de tocar
// los que cumplen (T), uno de frases ciertas (S) y uno en movimiento (V). AP.leccion(id, tiro, [...]) registra los juegos de la
// lección (id-m1, id-f1…) y reemplaza sus ejercicios. La evaluación del mundo conserva los juegos de la revisión anterior.
const AP = (() => {
  const N = x => String(Math.round(x * 100) / 100).replace('-', '−'), R = Math.round, K0 = () => XPK;
  const SUP = n => String(n).split('').map(c => ({ '-': '⁻', '−': '⁻' })[c] || '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  // ------------------------------------------------------------------------------------------------------- escenas
  // cada una: [alto, (v, K, p, f) → SVG]. v: perillas (o los datos, en las de fichas); p: datos; f: 0 al responder, 1 al comprobar.
  const P = (K, p, H, o) => { const [a, b, c, d] = p.ej || [-6, 6, -5, 7]; return XM.plano(K, a, b, c, d, { H, g: 1, gy: p.gy || 1, ...o }); };
  const rayo = (K, p) => (p.cap ? K.t(170, 24, p.cap, 'b ta') : '');
  const ESC = {
    texto: [64, (v, K, p) => K.r(20, 8, 300, 50, 'fc', 10) + K.t(170, 39, p.cap || '', 'b')],
    venn: [156, (v, K, p) => K.r(14, 6, 312, 144, 'fc', 10) + K.c(130, 80, 58, 'fa') + K.c(210, 80, 58, 'fg') + K.t(62, 28, p.A || 'A', 'ta') + K.t(278, 28, p.B || 'B', 'tg') + (p.z || []).map((t, i) => K.t([100, 170, 240, 170][i], [86, 86, 86, 146][i], t, 's')).join('')],
    solape: [140, (v, K, p, f) => { const u = 280 / (p.a + p.b); return K.r(30, 30, p.a * u, 34, 'fa') + K.t(38, 52, `A: ${p.a}`, 's', 'start') + K.r(30 + (p.a - v.i) * u, 72, p.b * u, 34, 'fg') + K.t(38 + (p.a - v.i) * u, 94, `B: ${p.b}`, 's', 'start') + K.f(f, K.t(170, 132, `unión ${p.a + p.b - v.i}`, 'ta')); }],
    partes: [140, (v, K, p, f) => { const n = R(v.n), T = 2 ** n, w = Math.min(38, 300 / Math.min(T, 8)); return K.t(170, 20, `${n} elementos`, 'ta') + K.f(f, Array.from({ length: T }, (_, i) => K.r(170 + (i % 8 - Math.min(T, 8) / 2) * w, 30 + Math.floor(i / 8) * Math.min(13, 104 / Math.ceil(T / 8)), w - 3, Math.min(10, 80 / Math.ceil(T / 8)), 'fa', 3)).join('')); }],
    recta: [110, (v, K, p, f) => { const [a, b] = p.r || [-10, 10], L = XM.linea(K, a, b, 70, { p: p.paso || 2 }); return rayo(K, p) + L.s + (p.pts || []).map((x, i) => K.c(L.X(x), 70, 6, ['fG', 'fF'][i % 2])).join('') + (v.x != null ? (p.de != null ? K.f(f, K.ar(L.X(p.de), 46, L.X(v.x), 46, 'la gr')) : '') + K.c(L.X(v.x), 70, 8, 'fA') : '') + (p.espejo && v.x != null ? K.f(f, K.c(L.X(-v.x), 70, 8, 'fF')) : ''); }],
    tramo: [110, (v, K, p, f) => { const L = XM.linea(K, -10, 10, 70, { p: 2 }); return L.s + K.r(L.X(Math.max(-10, v.c - v.r)), 64, L.X(Math.min(10, v.c + v.r)) - L.X(Math.max(-10, v.c - v.r)), 12, 'fa') + K.c(L.X(v.c), 70, 5, 'fF') + K.f(f, K.t(170, 34, `de ${N(v.c - v.r)} a ${N(v.c + v.r)}`, 'ta')); }],
    fraccion: [120, (v, K, p, f) => { const d = Math.max(1, R(v.d ?? p.d)), n = R(v.n ?? p.n); return Array.from({ length: d }, (_, i) => K.r(20 + i * 300 / d, 30, 300 / d, 40, i < n ? 'fa' : 'fc')).join('') + (p.guia ? XM.barra(K, 82, [[p.guia[0], '', 'fg'], [p.guia[1] - p.guia[0], '', 'fc']], { h: 26 }) : ''); }],
    reja: [150, (v, K, p, f) => { const a = R(v.a ?? p.a), b = R(v.b ?? p.b), u = Math.min(24, 124 / b, 280 / a); return XM.reja(K, 170 - a * u / 2, 10, a, b, u, 'fa') + K.f(f, K.t(170, 148, `${a} · ${b} = ${a * b}`, 's')); }],
    dosreja: [140, (v, K, p, f) => { const a = p.a, b = p.b, c = R(v.c ?? p.c), u = Math.min(22, 280 / (b + c + 1)); return XM.reja(K, 30, 14, b, a, u, 'fa') + XM.reja(K, 30 + (b + (f ? 1 - f : 1) * 0.8) * u, 14, c, a, u, 'fg'); }],
    barra: [96, (v, K, p) => rayo(K, p) + XM.barra(K, 40, p.segs || [[1, '', 'fa']], { h: 40, ...(p.T ? { T: p.T } : {}) })],
    dobleBarra: [130, (v, K, p, f) => XM.barra(K, 20, [[p.base, p.r1 || N(p.base), 'fa']], { T: p.T, h: 36 }) + XM.barra(K, 78, [[v.x, '', 'fg']], { T: p.T, h: 36 }) + K.f(f, K.t(170, 128, p.unir ? p.unir(v) : N(v.x), 's'))],
    bolas: [110, (v, K, p) => XM.bolas(K, 34, 34, v.a ?? p.a, 'fa', Math.min(26, 270 / (p.M || 10)), 9) + XM.bolas(K, 34, 78, v.b ?? p.b, 'fg', Math.min(26, 270 / (p.M || 10)), 9)],
    cien: [160, (v, K, p, f) => { let h = ''; for (let i = 0; i < 100; i++) h += K.r(80 + (i % 10) * 18, 8 + Math.floor(i / 10) * 14, 16, 12, i < R(v.k ?? p.k ?? 0) ? 'fa' : 'fc', 2); return h; }],
    cascada: [150, (v, K, p, f) => { const f1 = v.f1 ?? p.f1, f2 = v.f2 ?? p.f2, xs = [100, 100 * f1, 100 * f1 * f2], u = 120 / Math.max(160, ...xs); return xs.map((x, i) => (i >= (p.ve || 2) && !f ? K.r(50 + i * 92, 140 - 100 * u, 66, 100 * u, 'fn d') + K.t(83 + i * 92, 90, '?', 'b') : K.r(50 + i * 92, 140 - x * u, 66, x * u, ['fa', 'fg', 'ff'][i]) + K.t(83 + i * 92, 132 - x * u, N(x), 's'))).join(''); }],
    torre: [150, (v, K, p, f) => { const b = p.b, e = R(v.e ?? p.e), T = Math.min(256, b ** e), c = T > 128 ? 24 : T > 40 ? 16 : Math.max(1, Math.ceil(Math.sqrt(T))), u = Math.min(22, 300 / c, 110 / Math.ceil(T / c)); return K.t(170, 20, `${b}${SUP(e)}`, 'b ta') + K.f(f, Array.from({ length: T }, (_, i) => K.r(170 - c * u / 2 + (i % c) * u, 32 + Math.floor(i / c) * u, u - 2, u - 2, 'fa', 2)).join('')); }],
    cuadrado: [180, (v, K, p, f) => { const s = R(v.s ?? p.s), u = Math.min(20, 150 / s); return XM.reja(K, 170 - s * u / 2, 10, s, s, u, 'fa') + K.f(f, K.t(330, 24, `área ${s * s}`, 's', 'end')); }],
    factores: [100, (v, K, p) => { const l = p.l || [], u = Math.min(38, 300 / l.length); return rayo(K, p) + l.map((t, i) => K.r(170 - l.length * u / 2 + i * u, 42, u - 4, 34, i < (p.k ?? l.length) ? 'fa' : 'fg', 5) + K.t(168 - l.length * u / 2 + (i + 0.5) * u, 64, t, 's')).join(''); }],
    escalera: [150, (v, K, p, f) => { const n = p.n, xs = Array.from({ length: n }, (_, i) => (p.geo ? (v.a ?? p.a) * (v.d ?? p.d) ** i : (v.a ?? p.a) + (v.d ?? p.d) * i)), top = p.top || Math.max(...xs), w = 290 / n; return xs.map((x, i) => { const h = Math.max(2, Math.min(116, x / top * 112)); return K.r(25 + i * w, 142 - h, w - 6, h, 'fa') + (f || (p.ver || [0]).includes(i) ? K.t(25 + i * w + (w - 6) / 2, 136 - h, N(x), 's') : ''); }).join(''); }],
    cinta: [110, (v, K, p, f) => { let x = 20, w = 300 * (1 - p.r), h = ''; for (let i = 0; i < 7; i++) { h += K.r(x, 34, w, 46, ['fa', 'fg', 'ff', 'fo'][i % 4]); x += w; w *= p.r; } return rayo(K, p) + h + K.r(20, 34, 300, 46, 'fn'); }],
    tiles: [170, (v, K, p) => Array.from({ length: R(v.a ?? p.a ?? 0) }, (_, i) => K.r(20 + i * 56, 8, 50, 50, 'fa') + K.t(45 + i * 56, 38, 'x²', 's')).join('') + Array.from({ length: R(v.b ?? p.b ?? 0) }, (_, i) => K.r(20 + i * 24, 66, 18, 50, 'fg')).join('') + Array.from({ length: R(v.c ?? p.c ?? 0) }, (_, i) => K.r(20 + i * 24, 126, 18, 18, 'ff')).join('')],
    rect: [200, (v, K, p, f) => { const a = R(v.p), b = R(v.q); return K.r(60, 12, 76, 76, 'fa') + K.t(98, 56, 'x²', 'b') + Array.from({ length: a }, (_, i) => K.r(136 + i * 17, 12, 17, 76, 'fg')).join('') + Array.from({ length: b }, (_, i) => K.r(60, 88 + i * 17, 76, 17, 'fg')).join('') + XM.reja(K, 136, 88, a, b, 17, 'ff') + K.f(f, K.t(330, 194, `${a + b} barras, ${a * b} unidades`, 's', 'end')); }],
    area4: [130, (v, K, p) => K.r(80, 12, 100, 62, 'fa') + K.r(184, 12, 66, 62, 'fg') + K.r(80, 78, 100, 40, 'fg') + K.r(184, 78, 66, 40, 'ff') + (p.t || []).map((t, i) => K.t([130, 217, 130, 217][i], [48, 48, 103, 103][i], t, 's')).join('') + (p.lados || []).map((t, i) => K.t([70, 130, 217, 70][i], [48, 10, 10, 103][i], t, 's tm', i % 3 ? 'middle' : 'end')).join('')],
    pascal: [160, (v, K, p) => { let h = ''; for (let i = 0; i < (p.f || 5); i++) { let c = 1; for (let j = 0; j <= i; j++) { h += K.c(170 + (j - i / 2) * 42, 18 + i * 28, 12, 'fa') + K.t(170 + (j - i / 2) * 42, 23 + i * 28, c, 's'); c = c * (i - j) / (j + 1); } } return h; }],
    balanza: [150, (v, K, p) => K.l(40, 110, 300, 110, 'gr') + K.p([[170, 110], [152, 142], [188, 142]], 'fk') + XM.bolas(K, 58, 92, p.x, 'fa', 28, 12) + XM.bolas(K, 58, 66, p.u, 'fg', 18, 7) + XM.bolas(K, 200, 92, p.y, 'fa', 28, 12) + XM.bolas(K, 200, 66, Math.min(6, p.w), 'fg', 18, 7) + XM.bolas(K, 200, 48, Math.max(0, p.w - 6), 'fg', 18, 7)],
    balanzaX: [150, (v, K, p, f) => { const iz = p.x * v.n + p.u, de = p.y * v.n + p.w, g = f * Math.max(-12, Math.min(12, (de - iz))); return K.l(40, 100 - g, 300, 100 + g, 'gr') + K.p([[170, 100], [152, 140], [188, 140]], 'fk') + K.t(90, 84 - g, p.izq, 'ta') + K.t(250, 84 + g, p.der, 'tg') + K.f(f, K.t(90, 60 - g, N(iz), 's') + K.t(250, 60 + g, N(de), 's')); }],
    linea2: [190, (v, K, p, f) => { const q = P(K, p, 186); return q.s + XM.curva(K, q, x => (v.m ?? p.m) * x + (v.b ?? p.b)) + (p.o ? XM.curva(K, q, x => p.o[0] * x + p.o[1], 'lf gr') : ''); }],
    cruce: [190, (v, K, p, f) => { const q = P(K, { ej: [-1, 9, -1, 9], ...p }, 186); return q.s + p.l.map(([m, b], i) => XM.curva(K, q, x => m * x + b, i ? 'lf gr' : 'la gr')).join('') + K.c(q.X(v.x), q.Y(v.y), 6, 'fG'); }],
    parab: [190, (v, K, p, f) => { const q = P(K, p, 186), o = { a: 1, h: 0, k: 0, ...p.b0, ...v }; return q.s + (p.sombra ? XM.curva(K, q, x => p.sombra[0] * (x - p.sombra[1]) ** 2 + p.sombra[2], 'lm d') : '') + XM.curva(K, q, x => o.a * (x - o.h) ** 2 + o.k) + K.c(q.X(o.h), q.Y(Math.max(q.c, Math.min(q.d, o.k))), 5, 'fF'); }],
    raices: [190, (v, K, p, f) => { const q = P(K, { ej: [-6, 6, -8, 8], gy: 2, ...p }, 186), k = p.k || 1; return q.s + XM.curva(K, q, x => k * (x - v.r) * (x - v.s)) + K.c(q.X(v.r), q.Y(0), 6, 'fA') + K.c(q.X(v.s), q.Y(0), 6, 'fA'); }],
    curva: [170, (v, K, p) => { const q = P(K, p, 166); return q.s + XM.curva(K, q, x => p.fx(x)) + (p.pts || []).map(([x, y]) => K.c(q.X(x), q.Y(y), 5, 'fG')).join('') + (p.as != null ? K.l(q.X(p.as), 8, q.X(p.as), 158, 'lf d') : ''); }],
    sonda: [190, (v, K, p, f) => { const q = P(K, p, 186); const y = Math.max(q.c, Math.min(q.d, p.fx(v.x))); return q.s + K.l(q.X(v.x), 8, q.X(v.x), 178, 'lm d') + K.f(f, XM.curva(K, q, p.fx) + K.c(q.X(v.x), q.Y(y), 6, 'fF')); }],
    corta: [190, (v, K, p, f) => { const q = P(K, p, 186); return q.s + XM.curva(K, q, p.fx) + XM.curva(K, q, x => p.m * x + v.b, 'lf gr'); }],
    complejo: [200, (v, K, p, f) => { const q = XM.plano(K, -8.7, 8.7, -5, 5, { H: 190 }); return q.s + (p.z ? K.ar(q.X(0), q.Y(0), q.X(p.z[0]), q.Y(p.z[1]), 'lg gr') : '') + K.ar(q.X(0), q.Y(0), q.X(v.x), q.Y(v.y), 'la gr') + K.f(f, K.c(q.X(v.x), q.Y(v.y), 6, 'fA')); }],
    rio: [190, (v, K, p, f) => { const q = P(K, { ej: [-6, 6, -6, 6], gy: 2, ...p }, 186); return q.s + K.l(q.X(v.q), 8, q.X(v.q), 178, 'lf d') + K.f(f, XM.curva(K, q, x => (Math.abs(x - v.q) < 0.07 ? NaN : 2 / (x - v.q)))); }],
    expo: [190, (v, K, p, f) => { const q = P(K, { ej: [-4, 4, -2, 12], gy: 2, ...p }, 186), o = { a: 1, k: 0, ...p.b0, ...v }; return q.s + (p.sombra ? XM.curva(K, q, x => p.sombra[0] * p.base ** x + p.sombra[1], 'lm d') : '') + XM.curva(K, q, x => o.a * (v.base ?? p.base) ** x + o.k) + K.l(18, q.Y(o.k), 322, q.Y(o.k), 'lf d'); }],
    logv: [190, (v, K, p, f) => { const q = XM.plano(K, -1, 17, -3, 5, { H: 186, g: 2, gy: 1 }), L = x => (x > 0.02 ? Math.log(x) / Math.log(p.base) : NaN); return q.s + K.f(f, XM.curva(K, q, L)) + K.l(q.X(p.x), 8, q.X(p.x), 178, 'lm d') + K.c(q.X(p.x), q.Y(v.y), 6, 'fF'); }],
    cubica: [170, (v, K, p) => { const q = P(K, { ej: [-5, 5, -12, 12], gy: 4, ...p }, 166); return q.s + XM.curva(K, q, p.fx); }],
    ahorro: [150, (v, K, p, f) => Array.from({ length: 5 }, (_, i) => { const s = p.C * (1 + p.i * i), c = p.C * (1 + p.i) ** i, u = 110 / (p.C * (1 + p.i) ** 4); return K.r(30 + i * 60, 142 - s * u, 22, s * u, 'fa') + K.r(54 + i * 60, 142 - c * u, 22, c * u, 'fg'); }).join('')],
  };
  const esc = p => ESC[p.esc] || ESC.texto;

  // --------------------------------------------------------------------------------------------------------- juegos
  const man = p => p.ks.map(([k, min, max, et, paso]) => ({ k, min, max, et, paso: paso || 1 }));
  const mueve = name => XG.figura(name, {
    ini: p => ({ ...p.v }), manijas: man, sol: p => ({ ...p.v, ...p.meta }),
    ok: (v, p) => (p.vale ? !!p.vale(v) : Object.entries(p.meta).every(([k, x]) => Math.abs(v[k] - x) < 1e-6)),
    texto: p => p.ks.filter(([k]) => p.meta[k] != null).map(([k, , , et]) => `${et}: ${N(p.meta[k])}`).join('; '), alto: p => esc(p)[0] + 44 * p.ks.length + 6, ms: 1100, pie: 'Mueve la perilla. Al comprobar la escena responde.',
    dib: (v, K, p, f) => esc(p)[1](v, K, p, f || 0), aviso: (v, p) => p.mira, bien: (v, p) => p.ok,
  });
  const X = (p, i) => 170 + (i - (p.et.length - 1) / 2) * (324 / p.et.length);
  const cuenta = name => XG.rotula(name, {
    slots: p => p.et.map((_, i) => ({ x: R(X(p, i)), y: esc(p)[0] + 24, w: R(Math.min(96, 324 / p.et.length - 14)), h: 38 })), fichas: p => p.fichas, metas: p => p.metas, alto: p => esc(p)[0] + 66,
    texto: p => p.metas.map((m, i) => `${p.et[i]}: ${m}`).join('; '),
    fondo: (K, p, f) => esc(p)[1](p, K, p, f || 0) + p.et.map((t, i) => K.t(X(p, i), esc(p)[0] + 60, t, 's tm')).join(''),
    aviso: (q, p) => p.mira, bien: p => p.ok,
  });
  const si = p => p.casos.map((_, i) => i).filter(i => p.casos[i][1]);
  const dice = (on, p) => { const s = si(p); return on.some((x, i) => x && !s.includes(i)) ? 'Alguna de las marcadas no cumple. ' + p.mira : 'Falta alguna por marcar. ' + p.mira; };
  const toca = name => XG.marca(name, {
    sitios: p => p.casos.map((_, i) => ({ x: 92 + (i % 2) * 156, y: 30 + Math.floor(i / 2) * 54, w: 146, h: 44 })), cara: (K, p, i) => K.t(92 + (i % 2) * 156, 35 + Math.floor(i / 2) * 54, p.casos[i][0], p.casos[i][0].length > 13 ? 's' : ''), alto: p => Math.ceil(p.casos.length / 2) * 54 + 8,
    sol: si, aviso: dice, bien: p => p.ok, texto: p => si(p).map(i => p.casos[i][0]).join('; '), pie: 'Toca todas las que cumplen.',
  });
  const frases = name => XG.marca(name, {
    sitios: p => p.casos.map((_, i) => ({ x: 170, y: 26 + i * 46, w: 324, h: 40 })), cara: (K, p, i) => K.t(170, 31 + i * 46, p.casos[i][0], 's'), alto: p => p.casos.length * 46 + 8,
    sol: si, aviso: dice, bien: p => p.ok, texto: p => si(p).map(i => p.casos[i][0]).join('; '), pie: 'Toca todas las que cumplen.',
  });
  // En movimiento: se fija un valor y la escena lo lanza; con el valor justo llega a la meta.
  // Si el recorrido es muy largo, cada tiro lleva una ventana de 30 pasos que contiene su respuesta (sin quedar siempre en la mitad).
  const VAL = (t, k, p) => t.a + (k - 1) * p.paso;
  const TIRO = {
    globo: (K, q) => K.l(40, 30, 300, 30, 'lg d') + K.t(306, 34, 'meta', 's tm', 'start') + K.c(170, 130 - 100 * q + 4, 18, 'fa') + K.l(170, 152 - 100 * q, 170, 164 - 100 * q, 'lm'),
    rana: (K, q) => { const L = XM.linea(K, 0, 10, 130, { n: 0 }); return L.s + K.l(L.X(8), 96, L.X(8), 130, 'lg gr') + K.p([[L.X(8), 96], [L.X(8) + 22, 103], [L.X(8), 110]], 'fg') + K.c(L.X(8 * q), 116 - 50 * Math.abs(Math.sin(q * Math.PI * 3)), 10, 'fA'); },
    tanque: (K, q) => K.r(110, 20, 120, 120, 'fc') + K.r(110, 140 - 84 * q, 120, 84 * q, 'fa') + K.l(100, 56, 240, 56, 'lg d gr'),
    puente: (K, q) => K.r(10, 100, 60, 46, 'fc') + K.r(258, 100, 70, 46, 'fc') + K.r(70, 92, 188 * q, 9, 'fa') + K.c(70 + 188 * Math.min(q, 1) * 0.98, 80, 9, 'fA'),
    tren: (K, q) => K.l(14, 130, 326, 130, 'lm') + K.l(266, 96, 266, 130, 'lg gr') + [0, 1, 2].map(i => K.r(20 + 188 * q - i * 4 + i * 22 - 20 + 20, 108, 18, 18, ['fa', 'fa', 'fA'][i])).join(''),
    cohete: (K, q) => K.c(290, 34, 16, 'fg') + (([x, y]) => K.p([[x, y - 12], [x - 8, y + 10], [x + 8, y + 10]], 'fA'))([50 + 240 * q, 130 - 96 * q]),
    bola: (K, q) => K.pl([[20, 40], [120, 120], [320, 120]], 'lm') + K.c(250, 124, 14, 'fk') + (q < 0.34 ? K.c(20 + 100 * q / 0.34, 30 + 80 * q / 0.34, 10, 'fA') : K.c(120 + 130 * (q - 0.34) / 0.66, 110, 10, 'fA')),
    arco: (K, q) => K.l(14, 140, 326, 140, 'lm') + K.l(240, 112, 290, 112, 'lg gr') + K.c(40 + 225 * q, 140 - 400 * q * (1.07 - q) - 4, 9, 'fA'),
    bote: (K, q) => K.r(10, 60, 320, 70, 'fa') + K.l(270, 50, 270, 140, 'lg gr') + (x => K.p([[x - 22, 92], [x + 22, 92], [x + 12, 108], [x - 12, 108]], 'fA'))(40 + 230 * q),
    planta: (K, q) => K.l(40, 140, 300, 140, 'lm') + K.l(170, 140, 170, 140 - 90 * q, 'lo gr') + [0.3, 0.55, 0.8].filter(t => t < q + 0.01).map((t, i) => K.c(170 + (i % 2 ? -14 : 14), 140 - 90 * t, 8, 'fo')).join('') + K.l(100, 50, 240, 50, 'lg d'),
  };
  const vuela = (name, tipo) => XG.tiros(name, {
    perilla: (t, p) => ({ et: 'Tu valor', min: 0, max: R((t.b - t.a) / p.paso) + 1, cara: k => (k ? N(VAL(t, k, p)) : '·'), lee: k => N(VAL(t, k, p)) }), meta: (t, p) => R((t.r - t.a) / p.paso) + 1, alto: 160, ms: 1600,
    dib(t, k, K, p, f) { const m = R((t.r - t.a) / p.paso) + 1, q = k == null ? 0 : (k === m ? 1 : k < m ? 0.66 : 1.24) * f; return TIRO[tipo](K, q); },
    falla: (t, k, p) => (VAL(t, k, p) < t.r ? 'Se quedó corto. ' : 'Se pasó. ') + (t.e || p.mira), cuenta: t => `$${t.c}$`, pie: 'Estira hasta tu valor y suelta.',
  });

  // ------------------------------------------------------------------------------------------------- escribir ejercicios
  const base = (q, hint, explain) => ({ mira: hint, ok: 'Esa era la idea.' });
  const E = (tipo, q, params, explain, hint) => ({ tipo, q, params: { ...base(q, hint), ...params }, explain, hint });
  const M = (q, escena, ks, v, meta, explain, hint, x = {}) => E('m', q, { esc: escena, ks, v, meta, ...x }, explain, hint);
  const F = (q, escena, et, metas, sobra, explain, hint, x = {}) => E('f', q, { esc: escena, et, metas, fichas: [...metas, ...sobra], ...x }, explain, hint);
  const T = (q, casos, explain, hint) => E('t', q, { casos }, explain, hint);
  const S = (q, casos, explain, hint) => E('s', q, { casos }, explain, hint);
  const V = (q, min, max, tiros, explain, hint, paso = 1) => E('v', q, { min, max, paso, tiros: tiros.map(([q, r, c, e]) => { const n = (max - min) / paso, a = n <= 40 ? min : Math.max(min, Math.min(max - 30 * paso, r - paso * (3 + Math.abs(r * 7 + q.length) % 24))); return { q, r, c, e, a, b: n <= 40 ? max : a + 30 * paso }; }) }, explain, hint);
  const HACE = { m: mueve, f: cuenta, t: toca, s: frases };
  const GUIA = { m: [['slide', 'Mueve la perilla hasta tu respuesta y comprueba.', { label: 'valor' }]], f: [['drag', 'Arrastra cada ficha a su lugar.', { tile: '7', slot: 'lugar' }]], t: [['tap', 'Toca todas las que cumplen y comprueba.', { items: ['A', 'B', 'C'], pick: [0, 2] }]], s: [['tap', 'Toca las frases ciertas y comprueba.', { items: ['A', 'B', 'C'], pick: [0, 2] }]], v: [['slide', 'Estira hasta tu valor y suelta: la escena lo lanza.', { label: 'valor' }]] };
  const hechas = [];
  function leccion(id, tiro, list) {
    const l = COURSE_ALGEBRA.units.flatMap(u => u.lessons).find(x => x.id === id), n = {};
    l.ex = list.map((e, i) => {
      const k = n[e.tipo] = (n[e.tipo] || 0) + 1, name = `${id}-${e.tipo}${k}`;
      e.tipo === 'v' ? vuela(name, tiro) : HACE[e.tipo](name);
      if (typeof GUIDES !== 'undefined') GUIDES[name] = GUIA[e.tipo];
      return { ...play(name, e.q, e.params, e.explain, { hint: e.hint }), motion: i === list.length - 1 };
    });
    hechas.push(id);
  }
  return { M, F, T, S, V, leccion, hechas, ESC, TIRO };
})();
;
//#archivo js/alg-practica-1.js
// Ejercicios de Álgebra, mundos 1 (Teoría de Conjuntos), 2 (La Recta Real) y 3 (Escalas y Proporciones). Ver alg-practica.js.
{
  const { M, F, T, S, V, leccion } = AP;
  // ============================================================================================= 1 · Conjuntos
  leccion('alg-0a', 'globo', [
    T('A es el conjunto de las letras de **MANZANA**. Toca sus elementos, una vez cada uno.', [['m', 1], ['e', 0], ['a', 1], ['n', 1], ['z', 1], ['o', 0]], 'Repetir no agrega: $A = \\{m, a, n, z\\}$.', 'Recorre la palabra letra por letra. Las que se repiten cuentan una sola vez.'),
    S('¿Cuáles descripciones forman un conjunto **bien definido**?', [['los días de la semana', 1], ['las películas más divertidas', 0], ['las vocales de la palabra «sol»', 1], ['los ríos bastante largos', 0]], 'Ante cualquier objeto hay que poder decir, sin discutir, si entra o no.', 'Piensa si dos personas podrían discutir sobre qué entra.'),
    F('D es el conjunto de los puntos cardinales. Pon el símbolo que va en cada casilla.', 'texto', ['sur □ D', 'arriba □ D', 'oeste □ D'], ['∈', '∉', '∈'], ['∉', '='], 'El sur y el oeste son puntos cardinales; arriba, no.', 'Pregunta de cada palabra si está en la lista de D.', { cap: 'D = {norte, sur, este, oeste}' }),
    F('Pasa de la regla a la lista: **los meses que empiezan por «a»**. Ponlos en el orden del año.', 'texto', ['primero', 'segundo'], ['abril', 'agosto'], ['marzo', 'enero'], 'Solo abril y agosto cumplen la regla.', 'Recorre los doce meses y fíjate en la primera letra.', { cap: 'meses que empiezan por a' }),
    T('B = {sol, {luna}}. ¿Cuáles son **elementos** de B?', [['sol', 1], ['luna', 0], ['{luna}', 1], ['{sol}', 0]], 'La luna está dentro de una bolsa: el elemento es la bolsa $\\{\\text{luna}\\}$.', 'Cada coma de afuera separa un elemento. Lo que está entre llaves entra con sus llaves.'),
    S('¿Cuáles son **iguales** al conjunto {r, e, d}?', [['{d, r, e}', 1], ['{r, e, d, e}', 1], ['{r, e}', 0], ['{r, e, d, o}', 0]], 'Ni el orden ni las repeticiones cambian un conjunto; sacar o agregar, sí.', 'Revisa que tengan los mismos elementos, sin mirar el orden.'),
    V('¿Cuántos elementos tiene cada conjunto? Infla el globo con ese número.', 0, 8, [['letras de CASA', 3, 'n(\\{c, a, s\\}) = 3'], ['letras de AMOR', 4, 'n(\\{a, m, o, r\\}) = 4'], ['{x, {y, z}}', 2, 'n(\\{x, \\{y, z\\}\\}) = 2']], 'El cardinal cuenta elementos distintos, y una bolsa cuenta como uno.', 'No cuentes dos veces una letra repetida. Una bolsa con llaves es un solo elemento.'),
  ]);
  leccion('alg-0b', 'globo', [
    F('A = {2, 4}, B = {1, 2, 3, 4}. Pon el símbolo que va en cada casilla.', 'texto', ['A □ B', '4 □ B', '{4} □ B'], ['⊂', '∈', '⊂'], ['∈', '=', '∉'], 'A y {4} son conjuntos contenidos en B; el 4 es un elemento.', 'Un conjunto se compara con ⊂; un elemento suelto, con ∈.', { cap: 'A = {2, 4} ; B = {1, 2, 3, 4}' }),
    T('¿Cuáles son **subconjuntos** de {p, q, r}?', [['{q}', 1], ['{p, s}', 0], ['∅', 1], ['{r, q, p}', 1], ['{{p}}', 0], ['{p, r}', 1]], 'Todo lo que hay en el subconjunto debe estar en el grande; el vacío siempre cumple.', 'Busca si alguno tiene algo que no está en {p, q, r}. ¿El vacío tiene algo que se salga?'),
    M('Un conjunto tiene **64** subconjuntos. Mueve cuántos elementos tiene.', 'partes', [['n', 0, 7, 'elementos']], { n: 0 }, { n: 6 }, '$2^6 = 64$: cada elemento duplica.', 'Con uno hay dos subconjuntos. Duplica por cada elemento nuevo.'),
    S('¿Cuáles afirmaciones son **ciertas**?', [['∅ ⊆ {5, 6}', 1], ['{5} ∈ {5, 6}', 0], ['{5, 6} ⊆ {5, 6}', 1], ['∅ = {∅}', 0]], 'El vacío está contenido en todos y cada conjunto está contenido en sí mismo.', 'Distingue un elemento de un conjunto con ese elemento.'),
    F('Clasifica cada conjunto.', 'texto', ['meses de 40 días', 'capital de Perú', 'números pares'], ['vacío', 'unitario', 'infinito'], ['finito de 12', 'disjunto'], 'Ningún mes tiene 40 días, hay una sola capital y los pares no se acaban.', 'Pregunta cuántos elementos hay: ninguno, uno, o sin fin.', { cap: '¿cuántos elementos?' }),
    M('Sin contar el vacío ni el propio conjunto, {a, b, c, d} tiene **14** subconjuntos. ¿Cuántos elementos hacen falta para que sean **30**?', 'partes', [['n', 0, 6, 'elementos']], { n: 1 }, { n: 5 }, '$2^5 - 2 = 30$.', 'Al número de todos los subconjuntos le faltan dos. ¿Qué potencia de dos es?'),
    V('¿Cuántos subconjuntos tiene cada conjunto? Infla el globo.', 0, 20, [['{m, n}', 4, '2^2 = 4'], ['∅', 1, '2^0 = 1'], ['letras de CALA', 8, '2^3 = 8']], 'Son $2^n$, con n el número de elementos distintos.', 'Cuenta primero los elementos distintos y duplica tantas veces.'),
  ]);
  leccion('alg-0c', 'globo', [
    F('A = {1, 2, 3, 6}, B = {2, 4, 6}. Pon cuántos números van en cada zona.', 'venn', ['solo A', 'los dos', 'solo B'], ['2', '2', '1'], ['3', '4'], 'En común están el 2 y el 6.', 'Empieza por los que están en los dos conjuntos.'),
    T('Con A = {0, 2, 5, 7} y B = {2, 3, 7, 8}, toca los elementos de **A − B**.', [['0', 1], ['2', 0], ['3', 0], ['5', 1], ['7', 0], ['8', 0]], 'Se parte de A y se quita lo que también está en B.', 'Recorre solo A. ¿Cuáles de esos no están en B?'),
    M('A tiene **12** elementos, B tiene **10** y su unión **15**. Mueve cuántos comparten.', 'solape', [['i', 0, 10, 'comparten']], { i: 0 }, { i: 7 }, '$12 + 10 - 7 = 15$.', 'La suma se pasa de 15: lo que sobra se contó dos veces.', { a: 12, b: 10 }),
    S('¿Cuáles son ciertas **para cualquier** A y B?', [['A ∩ B ⊆ A', 1], ['A − B = B − A', 0], ['A ⊆ A ∪ B', 1], ['A ∪ ∅ = ∅', 0]], 'Lo común está en A, y A está en la unión.', 'Imagina dos círculos que se cruzan y busca si alguna falla.'),
    F('U = {1, …, 10}; A son los pares y B los múltiplos de 5. ¿Cuántos elementos?', 'venn', ['A ∪ B', 'A ∩ B', "(A ∪ B)'"], ['6', '1', '4'], ['7', '5', '2'], 'Los pares son cinco y B agrega el 5; el 10 está en los dos.', 'Haz las listas: pares y múltiplos de 5 hasta 10.'),
    F('De 50 turistas, 30 visitan el museo, 24 el parque y 9 los dos. Pon cada número.', 'venn', ['solo museo', 'solo parque', 'ninguno'], ['21', '15', '5'], ['30', '24', '9'], '$21 + 9 + 15 = 45$ y faltan 5.', 'Quita los 9 a cada total; lo que falte para 50 no visita nada.', { A: 'museo', B: 'parque', z: ['', '9', '', ''] }),
    V('Infla el globo con la respuesta: n(A) = 7, n(B) = 5.', 0, 14, [['si A ∩ B tiene 2, ¿n(A ∪ B)?', 10, '7 + 5 - 2 = 10'], ['si son disjuntos, ¿n(A ∪ B)?', 12, '7 + 5 = 12'], ['si B ⊂ A, ¿n(A ∪ B)?', 7, 'A \\cup B = A']], 'Se suma y se quita una vez lo común.', 'Suma los dos y quita lo que se contó dos veces. ¿Cuántos comparten en cada caso?'),
  ]);

  // ============================================================================================= 2 · Recta real
  const E = [-10, 10];
  leccion('alg-11', 'rana', [
    M('Una cometa está **6** m más arriba que el borde de un muro y baja **9** m. Lleva el punto a su altura respecto del borde.', 'recta', [['x', -10, 10, 'altura']], { x: 6 }, { x: -3 }, '$6 - 9 = -3$: tres metros por debajo.', 'Camina nueve pasos a la izquierda desde 6.', { de: 6 }),
    F('Pon el resultado de cada cuenta.', 'recta', ['−7 + 4', '−2 − 5', '3 − (−6)'], ['−3', '−7', '9'], ['−11', '3', '−9'], 'Restar un negativo es sumar.', 'Suma: a la derecha. Resta: a la izquierda. Restar un negativo cambia de sentido.'),
    T('¿Cuáles números son **enteros**?', [['−8', 1], ['1/2', 0], ['0', 1], ['2.5', 0], ['15', 1], ['−6/3', 1]], 'El cero y los negativos son enteros; $-\\tfrac63 = -2$ también.', 'Calcula las divisiones: ¿da un número sin partes?'),
    M('Pon el punto de modo que su **opuesto** quede en **−8**.', 'recta', [['x', -10, 10, 'punto']], { x: 0 }, { x: 8 }, 'El opuesto de 8 es $-8$.', 'El opuesto está al otro lado del cero, a la misma distancia.', { espejo: 1 }),
    S('¿Cuáles son ciertas?', [['todo natural es entero', 1], ['−(−9) = −9', 0], ['a + (−a) = 0', 1], ['0 es mayor que −1', 1], ['−10 es mayor que −2', 0]], 'Opuestos suman cero, y a la derecha se es mayor.', 'Ubica los números en la recta antes de decidir.'),
    F('Un submarino está a −120 m, sube 45 y baja 60. Pon cada profundidad.', 'recta', ['sube', 'baja'], ['−75', '−135'], ['−165', '75', '−15'], '$-120 + 45 = -75$ y $-75 - 60 = -135$.', 'Sube: menos profundo. Luego baja desde ahí.', { r: [-150, 0], paso: 30, pts: [-120] }),
    V('Haz que la rana salte justo a la meta: calcula.', -10, 10, [['$-5 + 8$', 3, '-5 + 8 = 3'], ['$2 - 9$', -7, '2 - 9 = -7'], ['$-1 - (-7)$', 6, '-1 + 7 = 6']], 'Restar es sumar el opuesto.', 'Cambia cada resta por la suma del opuesto.'),
  ]);
  leccion('alg-11b', 'rana', [
    M('Arma $\\tfrac{5}{8}$ de la cinta.', 'fraccion', [['d', 2, 10, 'partes'], ['n', 0, 10, 'tomadas']], { d: 3, n: 1 }, { d: 8, n: 5 }, 'Ocho partes iguales y cinco tomadas.', 'El de abajo dice en cuántas partes se corta.'),
    M('Con **15** partes, toma lo mismo que la barra de abajo, que es $\\tfrac45$.', 'fraccion', [['n', 0, 15, 'tomadas']], { n: 1 }, { n: 12 }, '$\\tfrac45 = \\tfrac{12}{15}$.', 'Reparte las quince partes en cinco grupos iguales: ¿cuántas van en cada uno?', { d: 15, guia: [4, 5] }),
    F('Simplifica cada fracción hasta donde se pueda.', 'texto', ['18/24', '35/45', '50/20'], ['3/4', '7/9', '5/2'], ['9/12', '5/9', '2/5'], 'Se divide arriba y abajo por el mayor divisor común.', 'Busca el mayor número que divide a los dos.', { cap: 'hasta que no se pueda más' }),
    T('¿Cuáles valen lo mismo que **0.6**?', [['3/5', 1], ['6/100', 0], ['60/100', 1], ['9/15', 1], ['6/5', 0], ['12/20', 1]], 'Todas las que se simplifican a $\\tfrac35$.', 'Seis décimos se simplifican. ¿Cuáles llegan a lo mismo?'),
    F('Pon el resultado de cada cuenta.', 'texto', ['1/2 + 1/3', '3/4 − 1/6', '2/3 · 9/4'], ['5/6', '7/12', '3/2'], ['2/5', '2/2', '11/7'], 'Sumar y restar pide el mismo denominador; multiplicar, no.', 'Usa sextos y doceavos. En el producto simplifica antes.', { cap: 'partes del mismo tamaño' }),
    S('¿Cuáles son ciertas?', [['1/3 = 0.333…', 1], ['0.4545… es racional', 1], ['7/0 = 0', 0], ['−5 es racional', 1], ['0.25 = 1/25', 0]], 'Un decimal que termina o se repite es racional, y no se divide entre cero.', 'Intenta escribir cada número como división de enteros.'),
    V('Salta hasta el numerador que falta.', 0, 24, [['$\\tfrac{3}{4} = \\tfrac{\\square}{20}$', 15, '\\tfrac34 = \\tfrac{15}{20}'], ['$\\tfrac{2}{7} = \\tfrac{\\square}{21}$', 6, '\\tfrac27 = \\tfrac{6}{21}'], ['$1.5 = \\tfrac{\\square}{8}$', 12, '\\tfrac32 = \\tfrac{12}{8}']], 'Arriba y abajo se multiplican por lo mismo.', 'Mira por cuánto se multiplicó abajo y haz lo mismo arriba.'),
  ]);
  leccion('alg-11c', 'rana', [
    T('¿Cuáles números son **irracionales**?', [['√3', 1], ['√16', 0], ['π', 1], ['0.777…', 0], ['√10', 1], ['22/7', 0]], 'Las raíces no exactas y π no se pueden escribir como fracción.', 'Descarta los que son fracción, decimal periódico o raíz exacta.'),
    M('Lleva el punto al **entero** que está justo antes de $\\sqrt{40}$.', 'recta', [['x', 0, 10, 'entero']], { x: 0 }, { x: 6 }, '$6^2 = 36 < 40 < 49 = 7^2$.', 'Busca el mayor entero cuyo cuadrado no pasa de 40.', { r: [0, 10], paso: 1 }),
    F('Pon cada número en su familia **más pequeña**.', 'texto', ['−√25', '0.1212…', '√11'], ['entero', 'racional', 'irracional'], ['natural', 'real'], '$-\\sqrt{25} = -5$; el periódico es fracción; $\\sqrt{11}$ no es exacta.', 'Calcula las raíces exactas antes de decidir.', { cap: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ' }),
    F('Ordena de menor a mayor.', 'recta', ['1.º', '2.º', '3.º'], ['1.7', '√3', '7/4'], [], '$\\sqrt3 \\approx 1.732$ y $\\tfrac74 = 1.75$.', 'Eleva cada uno al cuadrado y compara.', { r: [1, 2], paso: 1 }),
    S('¿Cuáles son ciertas?', [['entre dos racionales distintos hay otro', 1], ['√2 + √2 es irracional', 1], ['todo real es racional', 0], ['√2 · √2 es irracional', 0], ['π está entre 3 y 4', 1]], '$\\sqrt2 \\cdot \\sqrt2 = 2$ es racional; $2\\sqrt2$ no.', 'Haz la cuenta antes de decidir: ¿desaparece la raíz?'),
    M('La diagonal de un rectángulo de lados 1 y **2** mide $\\sqrt{\\square}$. Mueve el número.', 'recta', [['x', 1, 9, 'dentro de la raíz']], { x: 1 }, { x: 5 }, '$1^2 + 2^2 = 5$.', 'Pitágoras: suma los cuadrados de los lados.', { r: [0, 10], paso: 1 }),
    V('Salta al entero más **cercano** a cada número.', 0, 12, [['$\\sqrt{50}$', 7, '7^2 = 49'], ['$\\sqrt{80}$', 9, '9^2 = 81'], ['$\\pi$', 3, '\\pi \\approx 3.14']], 'El cuadrado más próximo dice el entero.', 'Busca el cuadrado perfecto que queda más cerca.'),
  ]);
  leccion('alg-12b', 'rana', [
    M('Con **6** columnas en el primer bloque y 3 filas, agrega columnas hasta tener **30** cuadros.', 'dosreja', [['c', 1, 7, 'columnas']], { c: 1 }, { c: 4 }, '$3(6 + 4) = 30$.', '¿Cuántas columnas de 3 hacen 30? Ya hay seis.', { a: 3, b: 6 }),
    F('Agrupa para calcular fácil: $4 \\cdot 37 \\cdot 25$. Pon la pareja y el resultado.', 'factores', ['4 · 25', 'por 37'], ['100', '3700'], ['148', '925', '137'], '$(4 \\cdot 25) \\cdot 37 = 3700$.', 'Cambia el orden y multiplica primero los que dan cien.', { l: ['4', '37', '25'] }),
    T('¿Cuáles cuentas dan lo mismo si se **cambia el orden**?', [['9 + 4', 1], ['9 − 4', 0], ['9 · 4', 1], ['12 ÷ 4', 0]], 'Suma y producto son conmutativos; resta y división, no.', 'Escríbelas al revés y calcula.'),
    F('Pon lo que **deshace** cada operación.', 'texto', ['+ 9', '· 4/7', '· (−3)'], ['− 9', '· 7/4', '· (−1/3)'], ['· 9', '· 3', '− 4/7'], 'A una suma la deshace el opuesto y a un producto, el recíproco.', 'El recíproco voltea la fracción y conserva el signo.', { cap: 'inversos' }),
    F('Usa la distributiva: $6 \\cdot 98 = 6(100 - 2)$. Pon los dos productos y el resultado.', 'texto', ['6 · 100', '6 · 2', 'resultado'], ['600', '12', '588'], ['598', '606', '612'], '$600 - 12 = 588$.', 'El 6 multiplica a los dos; después se resta.', { cap: '6 · 100 − 6 · 2' }),
    S('¿Cuáles son ciertas?', [['a + 0 = a', 1], ['0 tiene recíproco', 0], ['a · 1 = a', 1], ['a(b + c) = ab + c', 0], ['(a + b) + c = a + (b + c)', 1]], 'Neutros, asociativa… y la distributiva llega a los dos términos.', 'Prueba con números pequeños, como 2, 3 y 4.'),
    V('Salta al número que falta.', -10, 10, [['$5 + \\square = 0$', -5, '5 + (-5) = 0'], ['$4(x + 2) = 4x + \\square$', 8, '4 \\cdot 2 = 8'], ['$\\tfrac16 \\cdot \\square = 1$', 6, '\\tfrac16 \\cdot 6 = 1']], 'Opuesto, distributiva y recíproco.', 'Piensa qué deja 0 en la suma y qué deja 1 en el producto.'),
  ]);
  leccion('alg-12c', 'rana', [
    M('Lleva el punto a $(-3)(-3)$.', 'recta', [['x', -10, 10, 'resultado']], { x: -3 }, { x: 9 }, 'Dos vueltas dejan la flecha en positivo.', 'Cada factor negativo voltea la flecha una vez.', { de: 0 }),
    F('Pon el resultado con su signo.', 'texto', ['−12 ÷ 3', '(−5)(4)', '−18 ÷ (−6)'], ['−4', '−20', '3'], ['4', '20', '−3'], 'Signos iguales, positivo; distintos, negativo.', 'Mira cuántos signos menos hay en cada cuenta.', { cap: 'signos' }),
    F('Cambia cada división por un producto y calcula.', 'texto', ['10 ÷ 1/3', '9 ÷ 3/2', '1/2 ÷ 4'], ['30', '6', '1/8'], ['10/3', '27/2', '2'], 'Se multiplica por el recíproco.', 'Voltea el segundo número y multiplica.', { cap: 'a ÷ b = a · 1/b' }),
    T('¿Cuáles productos son **negativos**?', [['(−1)(−4)', 0], ['(−2)(7)', 1], ['(−1)³', 1], ['(−3)(0)', 0], ['5 · (−6)', 1], ['(−2)(−2)(−2)', 1]], 'Con una cantidad impar de negativos, y sin cero.', 'Cuenta los factores negativos y cuidado con el cero.'),
    F('$(x + 4)(x - 9) = 0$. Pon las soluciones, la menor primero.', 'recta', ['menor', 'mayor'], ['−4', '9'], ['4', '−9', '0'], 'Un producto es 0 si algún factor lo es.', 'Iguala cada paréntesis a cero.'),
    S('¿Cuáles pasos son válidos?', [['de 5x = 5y se sigue x = y', 1], ['de 0x = 0y se sigue x = y', 0], ['de ab = 0 se sigue a = 0 o b = 0', 1], ['a − b = a + (−b)', 1]], 'Se cancela lo que no es cero.', 'Prueba con x = 2 y y = 7 en el que tiene ceros.'),
    V('Salta al resultado de cada cuenta.', -12, 12, [['$(-4)(3) + 5$', -7, '-12 + 5 = -7'], ['$-8 \\div (-2)$', 4, '-8 \\div (-2) = 4'], ['$-2(1 - 6)$', 10, '-2 \\cdot (-5) = 10']], 'Primero los productos y los paréntesis.', 'Resuelve el paréntesis o el producto antes de sumar.'),
  ]);
  leccion('alg-12d', 'rana', [
    M('Arma $|x - 1| \\le 6$: pon centro y distancia.', 'tramo', [['c', -5, 5, 'centro'], ['r', 1, 8, 'distancia']], { c: 0, r: 1 }, { c: 1, r: 6 }, 'De $-5$ a $7$.', 'El centro es lo que se resta a x; la distancia, el otro número.'),
    F('Pon el signo que va entre los dos.', 'recta', ['−9 □ −4', '−2(−9) □ −2(−4)', '−9 + 5 □ −4 + 5'], ['<', '>', '<'], ['=', '>'], 'Multiplicar por un negativo voltea; sumar, no.', 'Calcula los dos lados y ubícalos en la recta.', { pts: [-9, -4] }),
    T('¿Cuáles números cumplen $-2x < 6$?', [['−5', 0], ['0', 1], ['−3', 0], ['4', 1], ['−2', 1]], '$x > -3$: se volteó al dividir entre $-2$.', 'Prueba cada número en la desigualdad.'),
    F('Pon cada valor absoluto.', 'recta', ['|−6|', '|4 − 9|', '−|3|'], ['6', '5', '−3'], ['−6', '−5', '3'], 'El valor absoluto es una distancia; el menos de afuera se queda.', 'Calcula adentro, toma la distancia y después mira lo de afuera.'),
    M('Los números que están a lo más a distancia **r** de $-2$ van de **−9** a **5**. Mueve r.', 'tramo', [['r', 1, 8, 'distancia']], { c: -2, r: 1 }, { r: 7 }, 'De $-2$ a 5 hay siete.', 'Cuenta desde el centro hasta cualquiera de los bordes.'),
    S('¿Cuáles son ciertas?', [['|x| = 4 tiene dos soluciones', 1], ['|x| = −4 tiene dos soluciones', 0], ['si a < b entonces −a > −b', 1], ['|a − b| = |b − a|', 1]], 'Una distancia no es negativa y no depende del orden.', 'Piensa en distancias sobre la recta.'),
    V('Salta a la solución o al borde que se pide.', -10, 12, [['$|x - 3| = 5$, la mayor', 8, '3 + 5 = 8'], ['$|x + 1| = 6$, la menor', -7, '-1 - 6 = -7'], ['$3x - 4 > 11$: x es mayor que', 5, '3x > 15']], 'Centro más o menos la distancia.', 'Ubica el centro y camina la distancia a cada lado.'),
  ]);

  // ============================================================================================= 3 · Proporciones
  leccion('alg-12', 'tanque', [
    M('Una limonada lleva 12 vasos de agua. La razón agua a limón es **4 : 1**. Pon el limón.', 'bolas', [['b', 1, 10, 'limón']], { b: 1 }, { b: 3 }, '$12 : 3 = 4 : 1$.', '¿Cuántas veces cabe el 4 en 12?', { a: 12, M: 13 }),
    F('La razón de niñas a niños es **4 : 3** y hay **35** en total. Completa.', 'barra', ['una parte', 'niñas', 'niños'], ['5', '20', '15'], ['7', '28', '12'], 'Siete partes de 5.', 'Suma las partes y reparte el total.', { segs: [[4, 'niñas', 'fa'], [3, 'niños', 'fg']] }),
    T('¿Cuáles razones equivalen a **6 : 9**?', [['2 : 3', 1], ['9 : 6', 0], ['10 : 15', 1], ['12 : 15', 0], ['4 : 6', 1], ['7 : 10', 0]], 'Todas las que se simplifican a 2 : 3.', 'Simplifica dividiendo los dos por lo mismo. Sumar no conserva la razón.'),
    F('¿Qué fracción **del total** es cada parte si la razón es **5 : 2**?', 'barra', ['primera', 'segunda'], ['5/7', '2/7'], ['5/2', '2/5', '1/7'], 'El total son siete partes.', 'Compara con todas las partes, no con la otra.', { segs: [[5, '5', 'fa'], [2, '2', 'fg']] }),
    F('Un grifo da **84 litros** en 12 minutos. Pon los litros por minuto y en 5 minutos.', 'barra', ['por minuto', 'en 5 min'], ['7', '35'], ['72', '420', '12'], '$84 \\div 12 = 7$.', 'Reparte los litros entre los minutos.', { segs: Array.from({ length: 12 }, () => [1, '', 'fa']) }),
    S('¿Cuáles son ciertas si la razón de A a B es 3 : 4?', [['A es 3/4 de B', 1], ['A es 3/4 del total', 0], ['B es 4/7 del total', 1], ['A y B se diferencian siempre en 1', 0]], 'De la razón salen dos comparaciones: entre partes y con el total.', 'Imagina 30 y 40. ¿Cuáles fallan?'),
    V('Llena el tanque hasta la marca con la respuesta.', 0, 40, [['5 : 8 = 15 : □', 24, '8 \\cdot 3 = 24'], ['2 : 3, total 25. ¿La menor?', 10, '25 \\div 5 \\cdot 2 = 10'], ['90 km en 3 h: km por hora', 30, '90 \\div 3 = 30']], 'Busca cuánto vale una parte.', 'Multiplica los dos por lo mismo, o halla una parte.'),
  ]);
  leccion('alg-12e', 'tanque', [
    F('Completa: $\\tfrac{8}{12} = \\tfrac{x}{27}$.', 'texto', ['8 · 27', 'x'], ['216', '18'], ['96', '23', '36'], '$x = \\tfrac{216}{12} = 18$.', 'Multiplica en cruz y divide entre 12.', { cap: '8 · 27 = 12 · x' }),
    M('Mueve la pendiente: con **4** cajas se pagan **10** miles.', 'linea2', [['m', 0.5, 3, 'miles por caja', 0.5]], { m: 0.5 }, { m: 2.5 }, '$10 \\div 4 = 2.5$ por caja.', 'Divide lo que se paga entre las cajas.', { b: 0, ej: [0, 8, 0, 12], gy: 2 }),
    T('¿Cuáles son **inversas** (más de una, menos de la otra)?', [['obreros y días', 1], ['kilos y precio', 0], ['velocidad y tiempo', 1], ['lado y perímetro', 0], ['grifos y minutos', 1]], 'En las inversas el producto no cambia.', 'Pregunta: si una se duplica, ¿qué le pasa a la otra?'),
    M('El trabajo son **36** horas. Mueve las columnas (personas) hasta que tarden **4** horas.', 'reja', [['a', 1, 12, 'personas']], { a: 1 }, { a: 9 }, '$9 \\cdot 4 = 36$.', 'El producto de personas por horas no cambia.', { b: 4 }),
    F('Un árbol da **15 m** de sombra; a la misma hora, una vara de 2 m da **3 m**. Pon la razón de altura a sombra y la altura del árbol (m).', 'barra', ['razón', 'altura'], ['2/3', '10'], ['3/2', '22.5', '14'], '$\\tfrac23 \\cdot 15 = 10$.', 'La vara y su sombra dan la razón; el árbol conserva la misma.', { segs: [[2, 'vara', 'fa'], [3, 'sombra', 'fg']] }),
    S('y es directamente proporcional a x. ¿Cuáles son ciertas?', [['y/x no cambia', 1], ['x · y no cambia', 0], ['si x se triplica, y también', 1], ['la gráfica pasa por el origen', 1]], 'Cociente constante y recta por el origen.', 'Prueba con y = 5x y unos valores.'),
    V('Llena el tanque con la respuesta.', 0, 40, [['$\\tfrac{5}{6} = \\tfrac{x}{30}$', 25, '\\tfrac56 = \\tfrac{25}{30}'], ['6 grifos, 10 h. ¿Con 4 grifos?', 15, '60 \\div 4 = 15'], ['3 m valen 12. ¿8 m?', 32, '4 \\cdot 8 = 32']], 'Directa conserva el cociente; inversa, el producto.', 'Decide primero si al aumentar una sube o baja la otra.'),
  ]);
  leccion('alg-12f', 'tanque', [
    F('**9** cuadernos valen **54** mil. Pon lo que vale 1 y lo que valen 14 (miles).', 'barra', ['1', '14'], ['6', '84'], ['5', '59', '70'], '$54 \\div 9 = 6$ y $6 \\cdot 14 = 84$.', 'Primero cuánto vale uno.', { segs: Array.from({ length: 9 }, () => [1, '', 'fa']) }),
    F('**6** pintores tardan **10** días. Pon los días de uno y los de 4.', 'reja', ['1 pintor', '4 pintores'], ['60', '15'], ['40', '6.7', '24'], 'Son 60 días de trabajo.', 'Con menos pintores se demoran más.', { a: 6, b: 10 }),
    T('¿En cuáles se **multiplica primero** (regla de tres inversa)?', [['obreros y días', 1], ['litros y costo', 0], ['raciones y días', 1], ['copias y minutos', 0]], 'Cuando más de una trae menos de la otra.', 'Pregunta qué pasa con la otra si una aumenta.'),
    F('**5** máquinas en **6** horas hacen **240** piezas. Pon las de una en 1 h, y las de 3 en 4 h.', 'texto', ['una en 1 h', '3 en 4 h'], ['8', '96'], ['48', '40', '192'], '$240 \\div 30 = 8$ y $8 \\cdot 12 = 96$.', 'Cuenta primero cuántas horas de máquina son.', { cap: '5 · 6 = 30 horas de máquina' }),
    M('En un mapa **1 cm** son **4 km**. Mueve los centímetros para **28 km**.', 'recta', [['x', 0, 10, 'centímetros']], { x: 0 }, { x: 7 }, '$28 \\div 4 = 7$.', '¿Cuántas veces cabe 4 en 28?', { r: [0, 10], paso: 1 }),
    S('3 gatos comen 3 sobres en 3 días. ¿Cuáles son ciertas?', [['1 gato come 1 sobre en 3 días', 1], ['1 gato come 1 sobre en 1 día', 0], ['6 gatos comen 6 sobres en 3 días', 1], ['3 gatos comen 6 sobres en 6 días', 1]], 'Cada gato come un sobre en tres días.', 'Halla lo que come un gato y arma lo demás.'),
    V('Llena el tanque con la respuesta.', 0, 60, [['4 panes valen 10. ¿12 panes?', 30, '3 \\cdot 10 = 30'], ['8 obreros, 6 días. ¿3 obreros?', 16, '48 \\div 3 = 16'], ['2 llaves en 3 h dan 12. ¿5 en 4 h?', 40, '2 \\cdot 20 = 40']], 'Lleva todo a uno y vuelve a armar.', 'Halla lo que hace uno en una unidad de tiempo.'),
  ]);
  leccion('alg-13', 'tanque', [
    M('Pinta el porcentaje que vale $\\tfrac{9}{25}$.', 'cien', [['k', 0, 100, 'por ciento', 2]], { k: 0 }, { k: 36 }, '$\\tfrac{9}{25} = \\tfrac{36}{100}$.', 'Lleva la fracción a denominador cien.'),
    F('De **120** sillas. Pon cada parte.', 'barra', ['10 %', '5 %', '45 %'], ['12', '6', '54'], ['24', '45', '60'], '45 % son cuatro veces 12 y una de 6.', 'El 10 % es la décima parte; el 5 %, su mitad.', { segs: Array.from({ length: 10 }, () => [1, '', 'fa']) }),
    T('¿Cuáles equivalen al **75 %**?', [['3/4', 1], ['0.75', 1], ['7.5', 0], ['15/20', 1], ['75/10', 0], ['30 de 40', 1]], 'Todas son tres cuartos.', 'Pasa cada una a fracción de cien.'),
    M('**24** es el 60 % de un total. Mueve la barra del total.', 'dobleBarra', [['x', 20, 60, 'total', 5]], { x: 20 }, { x: 40 }, '$24 \\div 0.6 = 40$.', 'Si 24 es el 60 %, halla el 10 % primero.', { base: 24, T: 60, r1: '60 %: 24' }),
    F('**21** de **84** plantas florecieron. Pon la fracción y el porcentaje.', 'barra', ['fracción', 'por ciento'], ['1/4', '25 %'], ['1/3', '21 %', '63 %'], '$\\tfrac{21}{84} = \\tfrac14$.', 'Simplifica la fracción antes de pasarla a cien.', { segs: [[21, '21', 'fa'], [63, '', 'fc']] }),
    S('¿Cuáles son ciertas?', [['el 20 % de 50 es igual al 50 % de 20', 1], ['el 100 % de 8 es 100', 0], ['el 200 % de 6 es 12', 1], ['1 % es 1/10', 0]], 'Porcentaje es multiplicar: el orden no importa.', 'Calcula cada uno con cuidado.'),
    V('Llena el tanque con la respuesta.', 0, 60, [['15 % de 80', 12, '8 + 4 = 12'], ['¿qué % es 18 de 60?', 30, '\\tfrac{18}{60} = 30\\,\\%'], ['9 es el 18 % de…', 50, '9 \\div 0.18 = 50']], 'Parte, porcentaje o todo: se busca el que falta.', 'Usa el 10 % y el 5 %, o halla el 1 %.'),
  ]);
  leccion('alg-13c', 'tanque', [
    M('Un precio de **80** sube **25 %**. Mueve la barra del nuevo.', 'dobleBarra', [['x', 60, 120, 'nuevo', 5]], { x: 60 }, { x: 100 }, '$80 \\cdot 1.25 = 100$.', 'La cuarta parte de 80 se agrega.', { base: 80, T: 120 }),
    F('Pon el factor de cada cambio.', 'texto', ['sube 8 %', 'baja 45 %', 'baja 5 %'], ['1.08', '0.55', '0.95'], ['0.45', '1.8', '0.05'], 'El factor dice cuánto queda de cada uno.', 'Suma o resta al 100 % y pasa a decimal.', { cap: 'lo que queda' }),
    F('Pasó de **60** a **75**. Pon cuánto subió y el porcentaje.', 'barra', ['subió', 'por ciento'], ['15', '25 %'], ['20 %', '75', '15 %'], '$\\tfrac{15}{60} = 25\\,\\%$.', 'Compara el cambio con lo de antes.', { segs: [[60, '60', 'fa'], [15, '', 'fg']] }),
    T('¿Cuáles factores son de **descuento**?', [['0.7', 1], ['1.3', 0], ['0.99', 1], ['1.01', 0], ['0.5', 1]], 'Los menores que 1 dejan menos que antes.', 'Compara con 1: ¿queda más o menos?'),
    F('Tras bajar **20 %**, una camisa vale **72** mil. Pon el factor y el precio de antes.', 'texto', ['factor', 'antes'], ['0.8', '90'], ['0.2', '86.4', '92'], '$72 \\div 0.8 = 90$.', '72 es el 80 %, no el 100 %.', { cap: 'antes · factor = 72' }),
    S('¿Cuáles son ciertas?', [['subir 50 % es multiplicar por 1.5', 1], ['bajar 100 % deja 0', 1], ['de 40 a 50 sube 20 %', 0], ['pagar el 70 % es ahorrar 30 %', 1]], 'De 40 a 50 sube la cuarta parte: 25 %.', 'Mira contra qué número se compara.'),
    V('Llena el tanque con el precio final.', 0, 100, [['50 sube 30 %', 65, '50 \\cdot 1.3 = 65'], ['80 baja 25 %', 60, '80 \\cdot 0.75 = 60'], ['antes, si con −50 % quedó en 45', 90, '45 \\div 0.5 = 90']], 'Multiplica por el factor; hacia atrás, divide.', 'Escribe el factor de cada cambio.', 5),
  ]);
  leccion('alg-13d', 'tanque', [
    M('Primero baja a la mitad (50). Mueve el segundo factor para terminar en **60**.', 'cascada', [['f2', 0.5, 1.5, 'segundo factor', 0.1]], { f2: 1 }, { f2: 1.2 }, '$50 \\cdot 1.2 = 60$.', '¿Por cuánto se multiplica 50 para dar 60?', { f1: 0.5 }),
    F('De 100: sube **10 %** y luego sube **20 %**. Pon cada valor.', 'cascada', ['primero', 'segundo'], ['110', '132'], ['130', '120', '112'], '$110 \\cdot 1.2 = 132$, no 130.', 'El segundo aumento es sobre 110.', { f1: 1.1, f2: 1.2, ve: 1 }),
    F('Sube **40 %** y baja **40 %**. Pon el factor total y el cambio.', 'texto', ['factor', 'cambio'], ['0.84', '−16 %'], ['1', '0 %', '1.16'], '$1.4 \\cdot 0.6 = 0.84$.', 'Multiplica los dos factores.', { cap: '1.4 · 0.6' }),
    T('¿Cuáles dejan **menos** que al comienzo?', [['+15 % y −15 %', 1], ['−50 % y +100 %', 0], ['−20 % y +20 %', 1], ['+100 % y −50 %', 0], ['+25 % y −20 %', 0]], 'Se comparan los productos de factores con 1.', 'Multiplica los factores de cada pareja.'),
    M('Un valor se triplica en cada paso desde **1**. ¿En cuántos pasos llega a **81**?', 'torre', [['e', 0, 5, 'pasos']], { e: 0 }, { e: 4 }, '$3^4 = 81$.', 'Multiplica por tres una y otra vez.', { b: 3 }),
    S('¿Cuáles son ciertas?', [['−30 % y −30 % es −60 %', 0], ['−30 % y −30 % es −51 %', 1], ['el orden de los cambios no importa', 1], ['+20 % dos veces es +44 %', 1]], '$0.7 \\cdot 0.7 = 0.49$ y $1.2 \\cdot 1.2 = 1.44$.', 'Multiplica los factores y compara con 1.'),
    V('De 100, llena con lo que queda.', 0, 100, [['−40 % y −50 %', 30, '0.6 \\cdot 0.5 = 0.3'], ['+50 % y −50 %', 75, '1.5 \\cdot 0.5 = 0.75'], ['−10 % y −10 %', 81, '0.9 \\cdot 0.9 = 0.81']], 'Multiplica los factores.', 'El segundo cambio es sobre lo que dejó el primero.', 1),
  ]);
}
;
//#archivo js/alg-practica-2.js
// Ejercicios de Álgebra, mundos 4 (Exponentes y Radicales), 5 (Sucesiones y Series) y 6 (Álgebra de Polinomios). Ver alg-practica.js.
{
  const { M, F, T, S, V, leccion } = AP;
  // ============================================================================================= 4 · Potencias y raíces
  leccion('alg-21a', 'cohete', [
    M('¿Qué exponente hace que la torre de **4** llegue a **64**?', 'torre', [['e', 0, 4, 'exponente']], { e: 0 }, { e: 3 }, '$4 \\cdot 4 \\cdot 4 = 64$.', 'Multiplica por cuatro una y otra vez.', { b: 4 }),
    F('Pon el resultado de cada potencia.', 'factores', ['5³', '(−6)²', '−6²'], ['125', '36', '−36'], ['15', '−12', '12'], 'El paréntesis mete el signo en la potencia.', 'Escribe los factores uno por uno.', { l: ['5', '5', '5'] }),
    T('¿Cuáles potencias son **negativas**?', [['(−2)⁵', 1], ['(−7)²', 0], ['−3⁴', 1], ['(−1)¹⁰', 0], ['(−4)³', 1], ['5⁻²', 0]], 'Impar con base negativa, o el menos afuera.', 'Cuenta los factores negativos; el exponente negativo no cambia el signo.'),
    F('Pon cada potencia como fracción o entero.', 'texto', ['3⁻²', '8⁰', '(2/5)⁻¹'], ['1/9', '1', '5/2'], ['−9', '0', '2/5'], 'El exponente negativo invierte; el cero da 1.', 'Voltea la base cuando el exponente es negativo.', { cap: 'a⁻ⁿ = 1/aⁿ' }),
    M('Una bacteria se duplica cada hora. Desde **1**, ¿en cuántas horas hay **32**?', 'torre', [['e', 0, 6, 'horas']], { e: 1 }, { e: 5 }, 'Cinco duplicaciones: $2^5 = 32$.', 'Duplica contando las horas.', { b: 2 }),
    S('¿Cuáles igualdades con potencias son ciertas?', [['2⁴ = 4²', 1], ['3² = 2³', 0], ['10⁻³ = 0.001', 1], ['(−6)⁰ = −1', 0], ['1⁵⁰ = 50', 0]], '$2^4 = 16 = 4^2$.', 'Calcula los dos lados de cada una.'),
    V('Lanza el cohete con el **exponente** que falta.', -4, 8, [['$2^{\\square} = 128$', 7, '2^7 = 128'], ['$4^{\\square} = \\tfrac{1}{16}$', -2, '4^{-2} = \\tfrac{1}{16}'], ['$7^{\\square} = 1$', 0, '7^0 = 1']], 'El exponente cuenta factores; si divide, es negativo.', 'Pregunta cuántas veces se multiplica la base.'),
  ]);
  leccion('alg-21b', 'cohete', [
    F('Pon el exponente que queda.', 'factores', ['x⁵ · x²', 'x¹¹ ÷ x⁴', '(x⁵)²'], ['7', '7', '10'], ['25', '15', '3'], 'Juntar suma, quitar resta y repetir multiplica.', 'Escribe los factores y cuéntalos.', { l: ['x', 'x', 'x', 'x', 'x', 'x', 'x'], k: 5 }),
    F('$(3x^2y)^3$: pon el número y los exponentes.', 'factores', ['número', 'x a la', 'y a la'], ['27', '6', '3'], ['9', '5', '1'], 'El 3 entra a cada factor.', 'Repite el paquete tres veces y cuenta.', { l: ['3', 'x²', 'y'] }),
    T('¿Cuáles son iguales a $x^6$?', [['x² · x³', 0], ['(x³)²', 1], ['x⁹ ÷ x³', 1], ['x³ + x³', 0], ['x⁻² · x⁸', 1], ['(x²)⁴', 0]], 'Se comparan los exponentes: suma, producto o resta.', 'Suma al juntar, multiplica al repetir.'),
    F('Escribe cada número en notación científica: pon el exponente del 10.', 'texto', ['48 000', '0.0009', '3.1 millones'], ['4', '−4', '6'], ['5', '−3', '3'], '$4.8 \\cdot 10^4$, $9 \\cdot 10^{-4}$ y $3.1 \\cdot 10^6$.', 'Cuenta los puestos que corre la coma.', { cap: 'a · 10 a la …' }),
    M('Un cubo de arista $2^2$. ¿A qué potencia de 2 equivale su **volumen**?', 'torre', [['e', 0, 7, 'exponente']], { e: 2 }, { e: 6 }, '$(2^2)^3 = 2^6$.', 'La arista se multiplica tres veces.', { b: 2 }),
    S('¿Cuáles leyes están bien aplicadas?', [['(a + b)² = a² + b²', 0], ['(ab)³ = a³b³', 1], ['a² · b² = (ab)⁴', 0], ['a⁵/a⁵ = 1', 1], ['(a/b)² = a²/b²', 1]], 'El exponente entra a productos y cocientes, no a sumas.', 'Prueba con a = 2 y b = 3.'),
    V('Lanza con el exponente que falta.', -6, 12, [['$x^8 \\cdot x^{\\square} = x^3$', -5, '8 - 5 = 3'], ['$(x^{\\square})^4 = x^{12}$', 3, '3 \\cdot 4 = 12'], ['$\\tfrac{x^2}{x^{-5}} = x^{\\square}$', 7, '2 + 5 = 7']], 'Plantea la suma, la resta o el producto de exponentes.', 'Restar un exponente negativo es sumar.'),
  ]);
  leccion('alg-22a', 'cohete', [
    M('Un tablero cuadrado tiene **64** casillas. Mueve el lado.', 'cuadrado', [['s', 1, 10, 'lado']], { s: 1 }, { s: 8 }, '$8 \\cdot 8 = 64$.', 'Busca el número que por sí mismo da 64.'),
    F('Pon el valor de cada raíz.', 'texto', ['√144', '∜16', '³√−64'], ['12', '2', '−4'], ['72', '4', '8'], '$12^2$, $2^4$ y $(-4)^3$.', 'Pregunta qué número elevado al índice da el de adentro.', { cap: '¿qué número elevado?' }),
    F('Pon el resultado de cada exponente fraccionario.', 'texto', ['25^½', '64^⅔', '32^⅖'], ['5', '16', '4'], ['12.5', '8', '64'], 'Abajo va el índice y arriba la potencia.', 'Saca primero la raíz y después eleva.', { cap: 'raíz y luego potencia' }),
    T('¿Cuáles **no existen** en los reales?', [['√−9', 1], ['³√−27', 0], ['√0', 0], ['∜−16', 1], ['−√9', 0]], 'Índice par con número negativo adentro.', 'Mira el índice y el signo de adentro.'),
    S('¿Cuáles igualdades con raíces son ciertas?', [['√(9 · 49) = 3 · 7', 1], ['√(25 + 144) = 5 + 12', 0], ['√(x²) = |x|', 1], ['√(25/4) = 5/2', 1]], 'La raíz se reparte en productos y cocientes, no en sumas.', 'Calcula los dos lados por separado.'),
    M('Un cubo tiene volumen **216**. La escena dibuja una de sus caras: mueve la arista.', 'cuadrado', [['s', 1, 9, 'arista']], { s: 2 }, { s: 6 }, '$6^3 = 216$.', 'Busca el número que tres veces como factor da 216.'),
    V('Lanza con el resultado.', -6, 20, [['$\\sqrt{9 \\cdot 16}$', 12, '3 \\cdot 4 = 12'], ['$\\sqrt{25 - 9}$', 4, '\\sqrt{16} = 4'], ['$\\sqrt[3]{-125}$', -5, '(-5)^3 = -125']], 'Con sumas o restas, primero lo de adentro.', 'Solo los productos se pueden separar.'),
  ]);
  leccion('alg-22b', 'cohete', [
    F('$\\sqrt{75}$ simplificada al máximo: pon lo de afuera y lo de adentro.', 'factores', ['afuera', 'adentro'], ['5', '3'], ['25', '15'], '$\\sqrt{25 \\cdot 3} = 5\\sqrt3$.', 'De cada pareja de factores iguales sale uno.', { l: ['3', '5', '5'] }),
    F('$\\sqrt{45} + \\sqrt{20}$: simplifica cada una y suma.', 'texto', ['√45', '√20', 'suma'], ['3√5', '2√5', '5√5'], ['√65', '9√5', '5√10'], 'Tres y dos de $\\sqrt5$.', 'Busca el cuadrado que divide a cada número.', { cap: 'las mismas por dentro' }),
    T('¿Cuáles ya están **simplificadas**?', [['√15', 1], ['√28', 0], ['2√7', 1], ['√49', 0], ['3√8', 0], ['√30', 1]], 'Sin parejas de factores adentro.', 'Descompón cada una: ¿hay algún factor repetido?'),
    F('Racionaliza $\\tfrac{10}{\\sqrt5}$: pon el denominador que queda al multiplicar y el resultado.', 'texto', ['abajo', 'resultado'], ['5', '2√5'], ['25', '10√5', '√2'], '$\\tfrac{10\\sqrt5}{5} = 2\\sqrt5$.', 'Multiplica arriba y abajo por la misma raíz.', { cap: '10/√5 · √5/√5' }),
    F('Racionaliza $\\tfrac{6}{\\sqrt7 - 1}$: pon el conjugado, el denominador y el resultado.', 'texto', ['conjugado', 'abajo', 'resultado'], ['√7 + 1', '6', '√7 + 1'], ['√7 − 1', '8', '√8'], '$(\\sqrt7)^2 - 1^2 = 6$.', 'El conjugado cambia el signo de en medio.', { cap: 'diferencia de cuadrados' }),
    S('¿Cuáles pasos con radicales son válidos?', [['2√3 + 4√3 = 6√3', 1], ['√2 + √5 = √7', 0], ['√6 · √6 = 6', 1], ['4√3 = √48', 1]], 'Se suman iguales; los productos se juntan.', 'Para meter un número a la raíz, elévalo al cuadrado.'),
    V('Lanza con el número que falta.', 0, 20, [['$\\sqrt{18} = \\square\\sqrt2$', 3, '\\sqrt{9 \\cdot 2} = 3\\sqrt2'], ['$7\\sqrt3 - 2\\sqrt3 = \\square\\sqrt3$', 5, '7 - 2 = 5'], ['$(\\sqrt{10} + 1)(\\sqrt{10} - 1)$', 9, '10 - 1 = 9']], 'Saca parejas, resta iguales y usa el conjugado.', 'Busca el cuadrado escondido en cada raíz.'),
  ]);

  // ============================================================================================= 5 · Sucesiones
  leccion('alg-14', 'puente', [
    M('El primero es **2** y suma siempre lo mismo. Mueve la diferencia para que el **sexto** sea **27**.', 'escalera', [['d', 1, 8, 'diferencia']], { d: 1 }, { d: 5 }, '$2 + 5 \\cdot 5 = 27$.', 'De la primera a la sexta hay cinco saltos.', { a: 2, n: 6, top: 42 }),
    F('En 8, 14, 20, 26… pon la diferencia y el término **15**.', 'escalera', ['diferencia', 'término 15'], ['6', '92'], ['98', '90', '14'], '$8 + 14 \\cdot 6 = 92$.', 'Un salto menos que el puesto.', { a: 8, d: 6, n: 4, ver: [0, 1, 2, 3] }),
    T('¿Cuáles son **aritméticas**?', [['3, 7, 11, 15', 1], ['2, 4, 8, 16', 0], ['9, 5, 1, −3', 1], ['1, 4, 9, 16', 0], ['½, 1, 1½, 2', 1]], 'Entre vecinos se suma siempre lo mismo.', 'Resta cada término del que sigue.'),
    F('El tercero es 10 y el séptimo, 34. Pon los saltos, la diferencia y el primero.', 'recta', ['saltos', 'd', 'primero'], ['4', '6', '−2'], ['24', '7', '2'], '$24 \\div 4 = 6$ y $10 - 12 = -2$.', 'Del tercero al séptimo; luego dos saltos hacia atrás.', { r: [1, 9], paso: 1, pts: [3, 7] }),
    F('¿En qué puesto está el **60** en 4, 11, 18, …? Pon los saltos y el puesto.', 'escalera', ['saltos', 'puesto'], ['8', '9'], ['7', '56', '10'], 'Faltan 56, de a siete.', 'Cuenta los saltos y recuerda el primero.', { a: 4, d: 7, n: 4, ver: [0, 1, 2] }),
    S('Para $a_n = 5n - 2$, ¿cuáles son ciertas?', [['a₁ = 3', 1], ['la diferencia es −2', 0], ['a₁₀ = 48', 1], ['el 20 está en la lista', 0]], 'La diferencia es 5; $5n - 2 = 20$ no da entero.', 'Cambia n por cada puesto.'),
    V('Extiende el puente con la respuesta.', -10, 50, [['$a_1 = 3$, $d = 4$: ¿$a_{10}$?', 39, '3 + 9 \\cdot 4 = 39'], ['20, 17, 14, …: ¿$a_{9}$?', -4, '20 - 8 \\cdot 3 = -4'], ['$a_5 = 22$, $d = 3$: ¿$a_1$?', 10, '22 - 12 = 10']], 'Primero más los saltos.', 'Cuenta saltos, no términos.'),
  ]);
  leccion('alg-14b', 'puente', [
    F('$4 + 9 + 14 + \\cdots + 49$ tiene 10 términos. Pon primero más último y la suma.', 'escalera', ['1.º + último', 'suma'], ['53', '265'], ['530', '45', '490'], '$\\tfrac{10 \\cdot 53}{2} = 265$.', 'Diez columnas de ese alto, y la mitad.', { a: 4, d: 5, n: 6, ver: [0, 1, 2] }),
    F('$12 + 15 + \\cdots + 60$. Pon los saltos, los términos y la suma.', 'texto', ['saltos', 'términos', 'suma'], ['16', '17', '612'], ['15', '576', '48'], '$\\tfrac{17 \\cdot 72}{2} = 612$.', 'De 12 a 60 de a tres; hay un término más que saltos.', { cap: '12, 15, 18, …, 60' }),
    M('Siete términos en progresión aritmética van de **3** a **27**. Mueve la diferencia.', 'escalera', [['d', 1, 8, 'diferencia']], { d: 1 }, { d: 4 }, '$24 \\div 6 = 4$; y suman $7 \\cdot 15 = 105$.', 'Siete términos tienen seis saltos.', { a: 3, n: 7, top: 51 }),
    T('¿Cuáles sumas dan **más de 100**?', [['1 + 2 + … + 14', 1], ['2 + 4 + … + 18', 0], ['10 con promedio 11', 1], ['1 + 3 + … + 19', 0]], 'La primera es 105; la tercera, 110.', 'Multiplica la cantidad por el promedio.'),
    F('Los primeros **n** impares suman $n^2$. Pon cada suma.', 'cuadrado', ['1+3+5+7', 'primeros 9'], ['16', '81'], ['18', '17', '90'], '$4^2$ y $9^2$.', 'Cuenta cuántos impares son y eleva al cuadrado.', { s: 3 }),
    S('¿Cuáles son ciertas sobre sumas aritméticas?', [['1 + 2 + … + 100 = 5050', 1], ['suma = promedio · cantidad', 1], ['de 5 a 25 de 5 en 5 hay 4 términos', 0], ['si d = 0, la suma es n · a₁', 1]], 'De 5 a 25 de cinco en cinco hay cinco.', 'Cuenta los términos con cuidado.'),
    V('Extiende con la suma.', 0, 100, [['$1 + 2 + \\cdots + 12$', 78, '\\tfrac{12 \\cdot 13}{2} = 78'], ['$5 + 10 + 15 + 20 + 25$', 75, '5 \\cdot 15 = 75'], ['8 términos, de 2 a 16', 72, '\\tfrac{8 \\cdot 18}{2} = 72']], 'Cantidad por la suma de las puntas, a la mitad.', 'Suma el primero y el último.', 1),
  ]);
  leccion('alg-14c', 'puente', [
    M('Empieza en **4** y el **tercero** es **100**. Mueve la razón.', 'escalera', [['d', 1, 6, 'razón']], { d: 1 }, { d: 5 }, '$4 \\cdot 5^2 = 100$.', 'Divide 100 entre 4: es la razón al cuadrado.', { geo: 1, a: 4, n: 3, top: 110 }),
    F('En 3, 12, 48… pon la razón y el quinto término.', 'escalera', ['razón', 'quinto'], ['4', '768'], ['9', '192', '84'], '$3 \\cdot 4^4 = 768$.', 'Cuatro saltos hasta el quinto.', { geo: 1, a: 3, d: 4, n: 3, ver: [0, 1, 2] }),
    T('¿Cuáles son **geométricas**?', [['5, 10, 20, 40', 1], ['5, 10, 15, 20', 0], ['81, 27, 9, 3', 1], ['2, −6, 18, −54', 1], ['1, 4, 9, 16', 0]], 'El cociente entre vecinos no cambia.', 'Divide cada término entre el anterior.'),
    F('El segundo es 15 y el quinto, 405. Pon $r^3$, r y el primero.', 'recta', ['r³', 'r', 'primero'], ['27', '3', '5'], ['390', '9', '45'], '$405 \\div 15 = 27$.', 'Tres saltos multiplicando.', { r: [1, 6], paso: 1, pts: [2, 5] }),
    F('Pon dos términos entre **7** y **56** para que la lista sea geométrica.', 'escalera', ['segundo', 'tercero'], ['14', '28'], ['21', '23', '39'], '$r^3 = 8$: razón 2.', 'De 7 a 56 se multiplica tres veces por lo mismo.', { geo: 1, a: 7, d: 2, n: 4, top: 60, ver: [0, 3] }),
    S('¿Cuáles son ciertas en una geométrica?', [['con r = 1 todos son iguales', 1], ['con r negativa alternan de signo', 1], ['con 0 < r < 1 crecen', 0], ['aₙ = a₁ · rⁿ', 0]], 'El exponente es $n - 1$ y entre 0 y 1 se encogen.', 'Prueba con 8 y razón un medio.'),
    V('Extiende con la respuesta.', -30, 70, [['$a_1 = 1$, $r = 4$: ¿$a_4$?', 64, '4^3 = 64'], ['$a_1 = 48$, $r = \\tfrac12$: ¿$a_5$?', 3, '48 \\div 16 = 3'], ['$a_1 = -3$, $r = -2$: ¿$a_4$?', 24, '-3 \\cdot (-8) = 24']], 'El primero por la razón a los saltos.', 'Multiplica un salto a la vez.'),
  ]);
  leccion('alg-14d', 'puente', [
    F('$S = 5 + 10 + 20 + 40$. Multiplica por 2 y resta: pon el que sobra y S.', 'escalera', ['sobra', 'S'], ['80', '75'], ['40', '70', '150'], '$2S - S = 80 - 5$.', 'El siguiente sería 80; quita el primero.', { geo: 1, a: 5, d: 2, n: 4, ver: [0, 1, 2, 3] }),
    F('$20 + 10 + 5 + \\cdots$ infinita. Pon r, $1 - r$ y la suma.', 'cinta', ['r', '1 − r', 'suma'], ['1/2', '1/2', '40'], ['2', '35', '30'], '$20 \\div \\tfrac12 = 40$.', 'El primero entre lo que le falta a r para 1.', { r: 0.5 }),
    T('¿Cuáles series infinitas **tienen suma**?', [['9 + 3 + 1 + …', 1], ['1 + 2 + 4 + …', 0], ['8 − 4 + 2 − …', 1], ['5 + 5 + 5 + …', 0], ['1 + 0.1 + 0.01 + …', 1]], 'Cuando la razón está entre −1 y 1.', 'Halla la razón de cada una.'),
    F('Pon cada decimal como fracción simplificada.', 'texto', ['0.777…', '0.1515…'], ['7/9', '5/33'], ['7/10', '15/100', '1/9'], '$\\tfrac{15}{99} = \\tfrac{5}{33}$.', 'El período sobre tantos nueves como cifras.', { cap: 'tantos nueves como cifras' }),
    M('La suma infinita $a_1 + \\tfrac{a_1}{3} + \\cdots$ es **18**. Mueve el primero.', 'escalera', [['a', 1, 18, 'primero']], { a: 1 }, { a: 12 }, '$12 \\div \\tfrac23 = 18$.', 'La suma es el primero entre lo que le falta a la razón para llegar a 1.', { geo: 1, d: 1 / 3, n: 5, top: 18, ver: [] }),
    S('¿Cuáles son ciertas sobre sumas geométricas?', [['1 + 2 + 4 + 8 = 15', 1], ['0.999… = 1', 1], ['si r = 1 la suma infinita es 1', 0], ['1/3 + 1/9 + 1/27 + … = 1/2', 1]], 'Con $r = 1$ los términos no se encogen: no hay suma.', 'En las infinitas, divide el primero entre 1 menos la razón.'),
    V('Extiende con la suma.', 0, 64, [['$1 + 3 + 9 + 27$', 40, '\\tfrac{81 - 1}{2} = 40'], ['$12 + 6 + 3 + \\cdots$', 24, '12 \\div \\tfrac12 = 24'], ['$1 + 2 + 4 + \\cdots + 32$', 63, '64 - 1 = 63']], 'Multiplica y resta, o divide entre $1 - r$.', 'Piensa cuál sería el siguiente término.'),
  ]);
  leccion('alg-15', 'puente', [
    F('$\\sum_{k=1}^{3}(5k - 2)$: pon los términos y la suma.', 'texto', ['k = 1', 'k = 2', 'k = 3', 'suma'], ['3', '8', '13', '24'], ['5', '30', '10'], '$3 + 8 + 13 = 24$.', 'Cambia k por cada número y suma.', { cap: 'Σ (5k − 2),  k de 1 a 3' }),
    F('$\\sum_{k=1}^{20}(2k + 3)$. La suma de 1 a 20 es 210. Pon cada parte y el total.', 'texto', ['2 Σ k', 'Σ 3', 'total'], ['420', '60', '480'], ['210', '3', '423'], '$2 \\cdot 210 + 20 \\cdot 3$.', 'El 3 se suma veinte veces.', { cap: '2 Σ k + Σ 3' }),
    T('¿Cuáles valen lo mismo que **2 + 4 + 6 + 8**?', [['Σ 2k, k de 1 a 4', 1], ['2 Σ k, k de 1 a 4', 1], ['Σ 2k, k de 0 a 4', 1], ['Σ k, k de 2 a 8', 0], ['Σ 2k, k de 1 a 8', 0]], 'Empezar en 0 solo agrega un cero.', 'Escribe los términos de cada una.'),
    F('$\\sum_{k=1}^{6}\\left(\\tfrac1k - \\tfrac1{k+1}\\right)$: pon el que queda al principio, lo que se resta y la suma.', 'texto', ['queda', 'se resta', 'suma'], ['1', '1/7', '6/7'], ['1/6', '5/6', '0'], 'Los de en medio se cancelan.', 'Escribe los primeros términos y mira qué se cancela.', { cap: 'telescópica' }),
    F('Pon cada factorial o producto.', 'texto', ['4!', '6!/5!', 'Π 2, 5 veces'], ['24', '6', '32'], ['10', '30', '120'], '$6! = 6 \\cdot 5!$ y $2^5 = 32$.', 'El factorial multiplica de 1 hasta el número.', { cap: 'Π multiplica' }),
    S('¿Cuáles reglas de la sumatoria son ciertas?', [['Σ (aₖ + bₖ) = Σ aₖ + Σ bₖ', 1], ['Σ 5, k de 1 a 10, es 5', 0], ['Σ 3aₖ = 3 Σ aₖ', 1], ['Σ aₖbₖ = Σ aₖ · Σ bₖ', 0]], 'La suma se parte y el número sale; el producto no se parte.', 'Prueba con dos términos.'),
    V('Extiende con el resultado.', 0, 60, [['$\\sum_{k=1}^{5} k$', 15, '\\tfrac{5 \\cdot 6}{2} = 15'], ['$\\sum_{k=1}^{4} k^2$', 30, '1 + 4 + 9 + 16 = 30'], ['$\\sum_{k=1}^{7} 8$', 56, '7 \\cdot 8 = 56']], 'Escribe los términos y suma.', 'Una constante se suma tantas veces como términos haya.'),
  ]);

  // ============================================================================================= 6 · Polinomios
  leccion('alg-23a', 'tren', [
    M('Arma $(2x^2 + x) + (x^2 + 4x)$ con baldosas.', 'tiles', [['a', 0, 5, 'cuadrados'], ['b', 0, 8, 'barras']], { a: 1, b: 1 }, { a: 3, b: 5 }, '$3x^2 + 5x$.', 'Cuadrados con cuadrados y barras con barras.'),
    F('$(6x^2 - 2x + 5) - (2x^2 + 3x - 4)$: pon los coeficientes.', 'texto', ['x²', 'x', 'número'], ['4', '−5', '9'], ['8', '1', '−9'], 'El menos cambia los tres signos.', 'Cambia todos los signos del segundo y junta.', { cap: 'el menos entra a todos' }),
    T('¿Cuáles son **semejantes** a $5x^2$?', [['−x²', 1], ['5x', 0], ['2x³', 0], ['x²/3', 1], ['7x²', 1], ['5', 0]], 'La misma letra con el mismo exponente.', 'El número de adelante no importa.'),
    F('$(x + 5)(x + 7)$: pon lo que falta en el área.', 'area4', ['de x', 'número'], ['12', '35'], ['2', '57', '24'], '$x^2 + 12x + 35$.', 'Junta las dos barras; la esquina es un producto.', { t: ['x²', '', '', ''], lados: ['x', 'x', '7', '5'] }),
    F('$(2x - 3)(x + 4)$: pon los tres coeficientes.', 'texto', ['x²', 'x', 'número'], ['2', '5', '−12'], ['−5', '1', '12'], '$2x^2 + 8x - 3x - 12$.', 'Todos con todos, con sus signos.', { cap: 'todos con todos' }),
    S('¿Cuáles son ciertas sobre el grado?', [['x³ · x⁴ tiene grado 7', 1], ['x³ + x⁴ tiene grado 7', 0], ['el grado de 5 es 0', 1], ['(x² + 1)³ tiene grado 6', 1]], 'Al multiplicar se suman; al sumar, queda el mayor.', 'Busca el exponente más grande después de operar.'),
    V('Engancha el tren con el número que falta.', -15, 30, [['$(x + 3)(x + 8)$: número', 24, '3 \\cdot 8 = 24'], ['$(x - 6)(x + 2)$: de x', -4, '2 - 6 = -4'], ['si $P(x) = x^2 - 3x$, $P(5)$', 10, '25 - 15 = 10']], 'Suma para la x, producto para el número.', 'Llena el rectángulo o reemplaza con cuidado.'),
  ]);
  leccion('alg-3', 'tren', [
    F('$(x + 7)^2$: pon lo que falta.', 'area4', ['de x', 'número'], ['14', '49'], ['7', '28', '77'], '$x^2 + 14x + 49$.', 'Hay dos rectángulos iguales y una esquina.', { t: ['x²', '', '', ''], lados: ['x', 'x', '7', '7'] }),
    F('$(3x - 2)^2$: pon los tres coeficientes.', 'texto', ['x²', 'x', 'número'], ['9', '−12', '4'], ['3', '−6', '−4'], '$9x^2 - 12x + 4$.', 'El 3 también se eleva; los rectángulos se quitan.', { cap: '(a − b)² = a² − 2ab + b²' }),
    F('Calcula con diferencia de cuadrados: $41 \\cdot 39$.', 'texto', ['40²', '1²', 'resultado'], ['1600', '1', '1599'], ['1601', '80', '1560'], '$(40 + 1)(40 - 1)$.', 'Eleva al cuadrado el número del medio y réstale el cuadrado de lo que se alejan.', { cap: '(40 + 1)(40 − 1)' }),
    T('¿Cuáles son **cuadrados perfectos**?', [['x² + 6x + 9', 1], ['x² + 5x + 25', 0], ['x² − 8x + 16', 1], ['x² + 36', 0], ['4x² + 4x + 1', 1]], 'El término de la mitad es el doble del producto.', 'Saca las raíces de las puntas y duplica su producto.'),
    F('$(x + 2)^3$: pon los coeficientes que siguen a $x^3$.', 'texto', ['x²', 'x', 'número'], ['6', '12', '8'], ['2', '4', '3'], '$3 \\cdot 2$, $3 \\cdot 4$ y $2^3$.', 'Uno, tres, tres, uno con potencias de 2.', { cap: '1, 3, 3, 1' }),
    S('¿Cuáles identidades son ciertas?', [['(a − b)(a + b) = a² − b²', 1], ['(a + b)² = a² + b²', 0], ['(a − b)² = (b − a)²', 1], ['(x + 1)³ = x³ + 1', 0]], 'El cuadrado borra el signo, pero no los rectángulos.', 'Prueba con números pequeños.'),
    V('Engancha con el número que falta.', -40, 40, [['$(x - 5)^2$: de x', -10, '-2 \\cdot 5 = -10'], ['$(x + 6)(x - 6)$: número', -36, '-6^2 = -36'], ['$(x + \\square)^2 = x^2 + 16x + 64$', 8, '2 \\cdot 8 = 16']], 'Doble producto y cuadrados.', 'Mira si es cuadrado de suma, de resta o diferencia.'),
  ]);
  leccion('alg-24c', 'tren', [
    F('La fila 6 es 1, 6, 15, 20, 15, 6, 1. Pon los tres primeros de la fila **7**.', 'pascal', ['1.º', '2.º', '3.º'], ['1', '7', '21'], ['6', '15', '35'], 'Cada uno es suma de los dos de arriba: $1 + 6$ y $6 + 15$.', 'Empieza en 1; después suma vecinos de la fila 6.', { f: 5 }),
    F('Pon cada combinación.', 'pascal', ['C(3, 1)', 'C(4, 3)', 'C(4, 4)'], ['3', '4', '1'], ['6', '2', '12'], 'Están en las dos últimas filas dibujadas.', 'La punta es la fila 0, y en cada fila el puesto también se cuenta desde 0.', { f: 5 }),
    F('En $(x + 5)^3$, pon las maneras y el coeficiente de x.', 'texto', ['maneras', 'coeficiente'], ['3', '75'], ['15', '25', '125'], '$3 \\cdot 5^2 = 75$.', 'Para quedar una x, el 5 se escoge dos veces.', { cap: '(x + 5)³' }),
    T('¿Cuáles son iguales a **C(9, 2)**?', [['36', 1], ['18', 0], ['C(9, 7)', 1], ['72', 0], ['9 · 8 / 2', 1]], 'Escoger dos es dejar siete.', 'Multiplica dos números y divide entre dos.'),
    F('Escoge comités: de **10** personas, ¿cuántos de 2 y cuántos de 3?', 'texto', ['de 2', 'de 3'], ['45', '120'], ['90', '20', '720'], '$\\tfrac{10 \\cdot 9}{2}$ y $\\tfrac{10 \\cdot 9 \\cdot 8}{6}$.', 'Sin orden: divide por las maneras de ordenar el grupo.', { cap: 'sin importar el orden' }),
    S('¿Cuáles son ciertas sobre $(a + b)^n$?', [['tiene n + 1 términos', 1], ['los coeficientes suman 2ⁿ', 1], ['los exponentes de cada término suman n', 1], ['el coeficiente del medio es n', 0]], 'En a = b = 1 se suman los coeficientes.', 'Míralo en las filas de Pascal.'),
    V('Engancha con el coeficiente.', -30, 60, [['$(x + 1)^6$: de $x^5$', 6, '\\binom61 = 6'], ['$(x + 3)^4$: de $x^3$', 12, '4 \\cdot 3 = 12'], ['$(x - 2)^4$: de $x^2$', 24, '6 \\cdot 4 = 24']], 'Maneras por la potencia del número.', 'El signo de −2 al cuadrado se borra.'),
  ]);
  leccion('alg-24b', 'tren', [
    M('Factoriza $x^2 + 9x + 20$ repartiendo las barras (más al lado).', 'rect', [['p', 1, 8, 'al lado'], ['q', 1, 4, 'abajo']], { p: 1, q: 1 }, { p: 5, q: 4 }, '$(x + 5)(x + 4)$.', 'Dos números que sumen 9 y multipliquen 20.'),
    F('$12x^2 - 18x = \\square(\\square x - \\square)$: saca el mayor factor común y pon las piezas.', 'texto', ['afuera', 'de x', 'número'], ['6x', '2', '3'], ['6', '12', '18'], '$6x(2x - 3)$.', 'Busca el mayor número y la mayor potencia que comparten.', { cap: '12x² − 18x' }),
    T('¿Cuáles tienen a **(x − 4)** como factor?', [['x² − 16', 1], ['x² + 16', 0], ['x² − 4x', 1], ['x² − 8x + 16', 1], ['x² + 4x', 0]], 'En 4 valen cero.', 'Factoriza o reemplaza x por 4.'),
    F('$x^2 - 3x - 10$: pon los dos números, el mayor primero.', 'texto', ['mayor', 'menor'], ['2', '−5'], ['5', '−2', '10'], '$(x + 2)(x - 5)$.', 'Multiplican −10 y suman −3: signos distintos.', { cap: '(x + □)(x + □)' }),
    F('$x^3 + 3x^2 + 4x + 12$ por agrupación: pon los dos factores.', 'texto', ['grado 1', 'grado 2'], ['x + 3', 'x² + 4'], ['x + 4', 'x² + 3'], '$x^2(x + 3) + 4(x + 3)$.', 'Agrupa de a dos y saca lo que se repite.', { cap: 'agrupa de a dos' }),
    S('¿Cuáles factorizaciones son correctas?', [['x² + 2x = x(x + 2)', 1], ['x² + 9 = (x + 3)²', 0], ['2x² − 8 = 2(x − 2)(x + 2)', 1], ['x² − x − 6 = (x − 3)(x + 2)', 1]], 'Se comprueba multiplicando de vuelta.', 'Multiplica los factores y compara.'),
    V('Engancha con el número que falta.', -15, 15, [['$x^2 + 7x + 12 = (x + 3)(x + \\square)$', 4, '3 \\cdot 4 = 12'], ['$x^2 - 81 = (x + 9)(x + \\square)$', -9, '9 \\cdot (-9) = -81'], ['$x^2 - 11x = x(x + \\square)$', -11, 'x(x - 11) = x^2 - 11x']], 'Suma y producto.', 'Multiplica de vuelta para comprobar.'),
  ]);
}
;
//#archivo js/alg-practica-3.js
// Ejercicios de Álgebra, mundos 7 (Parábolas y Complejos), 8 (Raíces de Polinomios), 9 (Fracciones Algebraicas) y 10 (Crecimiento
// Exponencial). Ver alg-practica.js.
{
  const { M, F, T, S, V, leccion } = AP;
  // ============================================================================================= 7 · Parábolas y complejos
  leccion('alg-23c', 'arco', [
    M('Lleva la flecha morada a $(3 + i) + (2 + 3i)$.', 'complejo', [['x', -8, 8, 'real'], ['y', -5, 5, 'imaginaria']], { x: 0, y: 1 }, { x: 5, y: 4 }, 'Real con real e imaginaria con imaginaria.', 'Suma por separado las dos partes.', { z: [3, 1] }),
    F('Pon cada potencia de i.', 'texto', ['i⁹', 'i¹⁴', 'i⁴⁰'], ['i', '−1', '1'], ['−i', '0'], 'Se repiten cada cuatro: residuos 1, 2 y 0.', 'Divide el exponente entre 4 y mira el residuo.', { cap: 'i, −1, −i, 1, …' }),
    M('La flecha amarilla es $4 - 2i$. Lleva la otra a su **conjugado**.', 'complejo', [['x', -8, 8, 'real'], ['y', -5, 5, 'imaginaria']], { x: 1, y: 1 }, { x: 4, y: 2 }, 'El conjugado refleja sobre el eje real.', 'Cambia solo el signo de la parte imaginaria.', { z: [4, -2] }),
    F('$(2 + 3i)(1 - 2i)$: pon la parte real y la imaginaria.', 'texto', ['real', 'imaginaria'], ['8', '−1'], ['2', '−6', '−4'], '$2 - 4i + 3i - 6i^2 = 8 - i$.', 'Multiplica todos con todos y cambia i² por −1.', { cap: 'i² = −1' }),
    T('¿Cuáles tienen módulo **5**?', [['3 + 4i', 1], ['5i', 1], ['2 + 3i', 0], ['−4 + 3i', 1], ['5 + 5i', 0]], 'Pitágoras con las dos partes.', 'Suma los cuadrados: debe dar 25.'),
    S('¿Cuáles son ciertas sobre los complejos?', [['z por su conjugado es real', 1], ['i³ = i', 0], ['todo real es complejo', 1], ['√−9 = 3i', 1]], '$z\\bar z = a^2 + b^2$.', 'Escribe z = a + bi y calcula.'),
    V('Lanza el balón con el número.', -12, 30, [['$|6 + 8i|$', 10, '\\sqrt{36 + 64} = 10'], ['$(5 + 2i)(5 - 2i)$', 29, '25 + 4 = 29'], ['parte real de $(1 + 3i)^2$', -8, '1 - 9 = -8']], 'Pitágoras y $i^2 = -1$.', 'Desarrolla con calma y cambia i² por −1.'),
  ]);
  leccion('alg-1', 'arco', [
    F('La balanza muestra $3x + 2 = x + 10$. Pon lo que queda en cada paso.', 'balanza', ['2x =', 'x ='], ['8', '4'], ['12', '6', '3'], 'Se quitan una caja y dos bolitas de cada lado.', 'Quita lo mismo de los dos lados.', { x: 3, u: 2, y: 1, w: 10 }),
    M('Prueba valores hasta equilibrar $4x - 5 = 2x + 9$.', 'balanzaX', [['n', 0, 10, 'x']], { n: 1 }, { n: 7 }, '$28 - 5 = 23 = 14 + 9$.', 'Quita 2x de los dos lados y después suma 5.', { x: 4, u: -5, y: 2, w: 9, izq: '4x − 5', der: '2x + 9' }),
    F('$\\tfrac{x}{3} + \\tfrac{x}{5} = 16$: pon el mcm, las x juntas y x.', 'texto', ['mcm', '? · x = 240', 'x'], ['15', '8', '30'], ['5', '2', '20'], '$5x + 3x = 240$.', 'Multiplica todos los términos por el mcm de 3 y 5.', { cap: 'por el mcm' }),
    T('¿Cuáles tienen solución **x = 2**?', [['3x = 6', 1], ['x + 5 = 8', 0], ['2(x − 1) = 2', 1], ['4x = 10', 0], ['7 − x = 5', 1]], 'Al poner 2 se cumple la igualdad.', 'Reemplaza x por 2 en cada una.'),
    F('¿Cuántas soluciones tiene cada ecuación?', 'texto', ['5x = 5x + 1', '3(x+2) = 3x+6', '2x = x'], ['ninguna', 'todas', 'una'], ['dos'], 'Queda 0 = 1; 6 = 6; y x = 0.', 'Quita las x iguales y mira lo que queda.', { cap: '¿una, ninguna o todas?' }),
    S('¿Cuáles pasos **no cambian las soluciones** de una ecuación?', [['restar 4 a los dos lados', 1], ['multiplicar un solo lado por 2', 0], ['dividir los dos entre 3', 1], ['multiplicar los dos por 0', 0]], 'Por cero se borraría todo.', 'Piensa si del resultado se puede volver.'),
    V('Lanza con el valor de x.', -10, 20, [['$2x + 7 = 31$', 12, '2x = 24'], ['$5 - x = 11$', -6, 'x = 5 - 11'], ['tres seguidos suman 45: el menor', 14, '14 + 15 + 16 = 45']], 'Deja sola la x.', 'Deshaz la última operación primero.'),
  ]);
  leccion('alg-4a', 'arco', [
    M('Lleva la parábola sobre la punteada.', 'parab', [['h', -4, 4, 'h'], ['k', -4, 5, 'k']], { h: 0, k: 0 }, { h: -2, k: -3 }, '$y = (x + 2)^2 - 3$.', 'Mira dónde está el vértice de la punteada.', { sombra: [1, -2, -3] }),
    M('Cambia **a** hasta cubrir la punteada.', 'parab', [['a', -2, 2, 'a', 0.5]], { a: 1 }, { a: -0.5 }, 'Está volteada y más abierta: $a = -\\tfrac12$.', 'Si abre hacia abajo, a es negativa. Más abierta: menor que 1.', { b0: { h: 1, k: 5 }, sombra: [-0.5, 1, 5] }),
    F('$y = x^2 + 10x + 18$: pon h y k.', 'texto', ['h', 'k'], ['−5', '−7'], ['5', '18', '7'], '$(x + 5)^2 - 7$.', 'La mitad de 10, con signo contrario; luego evalúa.', { cap: 'h = −b / 2a' }),
    T('¿Cuáles parábolas tienen **máximo**?', [['y = −x² + 3', 1], ['y = 2x² − 5', 0], ['y = 4x − x²', 1], ['y = (x − 1)²', 0], ['y = −3(x + 2)²', 1]], 'Las que abren hacia abajo.', 'Mira el signo del término con x².'),
    F('Lee la parábola: pon las raíces y el eje. (Cada cuadro vale 1.)', 'curva', ['menor', 'mayor', 'eje x ='], ['−1', '3', '1'], ['−3', '2', '−4'], 'El eje está en la mitad de las raíces.', 'Mira dónde corta el eje horizontal y toma la mitad.', { fx: x => x * x - 2 * x - 3, ej: [-5, 5, -5, 5] }),
    S('Para $y = (x - 4)^2 + 1$, ¿cuáles son ciertas?', [['el vértice es (4, 1)', 1], ['corta el eje x dos veces', 0], ['el mínimo es 1', 1], ['es simétrica respecto a x = −4', 0]], 'Está por encima del eje: no lo corta.', 'Dibuja el vértice y mira hacia dónde abre.'),
    V('Lanza con el valor pedido.', -10, 30, [['eje de $y = x^2 - 12x$', 6, '\\tfrac{12}{2} = 6'], ['máximo de $x(6 - x)$', 9, '3 \\cdot 3 = 9'], ['mínimo de $(x + 3)^2 - 8$', -8, 'k = -8']], 'El vértice manda.', 'El eje es la mitad de las raíces.'),
  ]);
  leccion('alg-4', 'arco', [
    M('Lleva los cortes a las soluciones de $x^2 + 2x - 8 = 0$ (la menor primero).', 'raices', [['r', -5, 0, 'menor'], ['s', 0, 5, 'mayor']], { r: -1, s: 1 }, { r: -4, s: 2 }, '$(x + 4)(x - 2) = 0$.', 'Dos números que multipliquen −8 y sumen 2; las raíces llevan el signo contrario.', { ej: [-6, 6, -10, 8] }),
    F('$x^2 - 6x + 7 = 0$: pon el discriminante y cuántas reales hay.', 'texto', ['b² − 4ac', 'reales'], ['8', '2'], ['64', '1', '−8'], '$36 - 28 = 8 > 0$.', 'Calcula y mira el signo.', { cap: 'b² − 4ac' }),
    T('¿Cuáles tienen **dos** soluciones reales?', [['x² = 9', 1], ['x² + 4 = 0', 0], ['x² − 10x + 25 = 0', 0], ['x² = 5x', 1], ['x² + x − 1 = 0', 1]], 'El discriminante es positivo.', 'Factoriza o calcula el discriminante.'),
    F('$3x^2 + 5x - 2 = 0$: pon el discriminante y las raíces, la menor primero.', 'texto', ['b² − 4ac', 'menor', 'mayor'], ['49', '−2', '1/3'], ['1', '2', '−1/3'], '$x = \\tfrac{-5 \\pm 7}{6}$.', 'Cuidado: −4 por 3 por −2 es positivo.', { cap: '3x² + 5x − 2 = 0' }),
    F('Las raíces de $x^2 - 9x + 14$: pon su suma, su producto y la mayor.', 'curva', ['suma', 'producto', 'mayor'], ['9', '14', '7'], ['−9', '2', '5'], 'Suma 9 y producto 14: 2 y 7.', 'La suma es el opuesto del de x; el producto, el número.', { fx: x => x * x - 9 * x + 14, ej: [0, 10, -8, 8] }),
    S('¿Cuáles son ciertas sobre cuadráticas?', [['si una raíz es 0, c = 0', 1], ['toda cuadrática tiene dos reales', 0], ['x² = 16 da solo x = 4', 0], ['b² = 4ac da una sola raíz', 1]], '$x^2 = 16$ también da −4.', 'Piensa en dónde corta la parábola el eje.'),
    V('Lanza con la solución **positiva**.', 0, 20, [['$x^2 - 3x = 40$', 8, '64 - 24 = 40'], ['$x(x + 4) = 60$', 6, '6 \\cdot 10 = 60'], ['$x^2 = 121$', 11, '11^2 = 121']], 'Factoriza y descarta la negativa.', 'Busca dos números con ese producto.'),
  ]);

  // ============================================================================================= 8 · Raíces de polinomios
  leccion('alg-23b', 'bola', [
    F('$x^2 + 8x + 17$ entre $x + 3$: el cociente es $x + \\square$. Pon el número y el residuo.', 'texto', ['x + ?', 'residuo'], ['5', '2'], ['8', '11', '14'], '$(x + 3)(x + 5) + 2$.', 'Quita 3x de 8x; luego 3 por lo que pusiste.', { cap: 'divisor · cociente + residuo' }),
    F('Se divide un polinomio de grado **9** entre uno de grado **4**. Pon el grado del cociente y el mayor grado posible del residuo.', 'texto', ['cociente', 'residuo'], ['5', '3'], ['13', '4', '36'], '$9 - 4 = 5$ y el residuo tiene grado menor que 4.', 'Resta los grados; el residuo queda por debajo del divisor.', { cap: 'se restan los grados' }),
    T('¿Cuáles divisiones son **exactas**?', [['(x² − 9) ÷ (x + 3)', 1], ['(x² + 9) ÷ (x + 3)', 0], ['(x² + 5x) ÷ x', 1], ['(x² + 1) ÷ x', 0], ['(x³ − 1) ÷ (x − 1)', 1]], 'No sobra residuo.', 'Evalúa en el número que anula al divisor.'),
    F('$(x + 4)(x + k) = x^2 + 11x + m$. Pon k y m.', 'area4', ['k', 'm'], ['7', '28'], ['15', '44', '11'], '$4 + k = 11$ y $m = 4 \\cdot 7$.', 'Compara el coeficiente de x y después el número.', { t: ['x²', 'kx', '4x', 'm'], lados: ['x', 'x', 'k', '4'] }),
    F('$ax^2 + bx + 8 = 5x^2 - 3x + c$ para toda x. Pon a, b y c.', 'texto', ['a', 'b', 'c'], ['5', '−3', '8'], ['3', '−5', '0'], 'Coeficiente a coeficiente.', 'Los de x² con los de x², y así cada uno.', { cap: 'los mismos coeficientes' }),
    S('En la división $P = D \\cdot Q + R$, ¿cuáles son ciertas?', [['R tiene menos grado que D', 1], ['si R = 0, D es factor de P', 1], ['el grado de Q es grado P − grado D', 1], ['R siempre es un número', 0]], 'El residuo es número solo si el divisor es de grado uno.', 'Piensa en un divisor de grado dos.'),
    V('Echa la bola con el número.', -10, 20, [['$x^2 + 6x + 8$ entre $x + 2$: $x + \\square$', 4, '2 \\cdot 4 = 8'], ['residuo de $x^2 + 5$ entre $x - 1$', 6, '1 + 5 = 6'], ['residuo de $2x + 1$ entre $x + 3$', -5, '-6 + 1 = -5']], 'El residuo es el valor en el número que anula al divisor.', 'Reemplaza x por ese número.'),
  ]);
  const p92 = x => x ** 3 - x * x - 10 * x - 8;
  leccion('alg-92', 'bola', [
    M('$P(x) = x^3 - x^2 - 10x - 8$. Mueve la sonda a la raíz **positiva**.', 'sonda', [['x', -4, 5, 'x']], { x: 0 }, { x: 4 }, '$64 - 16 - 40 - 8 = 0$.', 'Prueba los divisores positivos de 8.', { fx: p92, ej: [-5, 6, -20, 20], gy: 5 }),
    F('$P(x) = x^3 - 5x + 1$. Pon el residuo de dividir entre cada uno.', 'texto', ['x − 2', 'x + 1', 'x'], ['−1', '5', '1'], ['3', '−3', '0'], 'Se evalúa en 2, en −1 y en 0.', 'Usa el número que anula al divisor.', { cap: 'residuo = P(c)' }),
    F('Divide $x^3 - 6x^2 + 11x - 6$ entre $x - 1$: completa la fila de abajo.', 'texto', ['1.º', '2.º', '3.º', 'residuo'], ['1', '−5', '6', '0'], ['−7', '5', '−6'], '$x^2 - 5x + 6$, exacto.', 'Baja, multiplica por 1 y suma.', { cap: '1, −6, 11, −6' }),
    T('¿Cuáles son **factores** de $x^3 - 4x$?', [['x', 1], ['x − 2', 1], ['x + 2', 1], ['x − 4', 0], ['x + 1', 0]], '$x(x - 2)(x + 2)$.', 'Reemplaza el número que anula a cada uno.'),
    F('$x - 3$ es factor de $x^2 + kx - 12$. Pon $9 - 12$ y k.', 'texto', ['sin k', 'k'], ['−3', '1'], ['3', '−1', '4'], '$9 + 3k - 12 = 0$.', 'Reemplaza x por 3 e iguala a cero.', { cap: 'P(3) = 0' }),
    S('¿Cuáles son ciertas sobre residuos y factores?', [['si P(5) = 0, x − 5 es factor', 1], ['para x + 2 se evalúa en 2', 0], ['si falta una potencia se pone 0', 1], ['el residuo entre x es el término suelto', 1]], 'Para $x + 2$ se usa −2.', 'Mira qué número anula al divisor.'),
    V('Echa la bola con el residuo.', -20, 20, [['$x^2 - 3x$ entre $x - 5$', 10, '25 - 15 = 10'], ['$x^3 + 1$ entre $x + 2$', -7, '-8 + 1 = -7'], ['$2x^2 - 8$ entre $x - 2$', 0, '8 - 8 = 0']], 'Evalúa el polinomio.', 'Reemplaza x por el número que anula al divisor.'),
  ]);
  leccion('alg-93', 'bola', [
    F('Lee las raíces de la curva, de menor a mayor. (Cada columna vale 1.)', 'cubica', ['1.ª', '2.ª', '3.ª'], ['−3', '1', '2'], ['−1', '0', '3'], 'Cruza el eje en −3, 1 y 2.', 'El eje vertical es el 0: cuenta columnas desde ahí.', { fx: x => (x + 3) * (x - 1) * (x - 2), ej: [-5, 5, -16, 16] }),
    F('$x^2(x - 2)^3(x + 6)^2$: pon el grado y qué hace en 0 y en 2.', 'texto', ['grado', 'en 0', 'en 2'], ['7', 'rebota', 'cruza'], ['12', 'nada'], 'Impar cruza y par rebota.', 'Suma los exponentes y mira si cada uno es par.', { cap: 'x² (x − 2)³ (x + 6)²' }),
    T('¿Cuáles son **candidatas** a raíz entera de $x^3 + x - 10$?', [['2', 1], ['3', 0], ['−5', 1], ['10', 1], ['4', 0], ['−1', 1]], 'Los divisores de 10, con los dos signos.', 'Una raíz entera divide al término suelto.'),
    F('$x^3 - 7x + 6$ tiene la raíz 1. Al bajar de grado queda $x^2 + x - 6$. Pon las otras dos, la menor primero.', 'texto', ['menor', 'mayor'], ['−3', '2'], ['3', '−2', '6'], '$(x + 3)(x - 2)$.', 'Factoriza la cuadrática que quedó.', { cap: 'x² + x − 6 = 0' }),
    F('Un polinomio real de grado 4 tiene raíces 2, $-1$ y $4 + 3i$. Pon la que falta y el producto de las complejas.', 'texto', ['falta', 'producto'], ['4 − 3i', '25'], ['−4 − 3i', '7', '1'], '$16 + 9 = 25$.', 'Las complejas vienen en pareja con su conjugada.', { cap: 'coeficientes reales' }),
    S('¿Cuáles son ciertas sobre raíces?', [['grado 5 real tiene al menos una real', 1], ['grado 4 siempre tiene una real', 0], ['las complejas vienen en parejas', 1], ['en una raíz doble la curva rebota', 1]], '$x^4 + 1$ no tiene raíces reales.', 'Piensa en los extremos de la gráfica.'),
    V('Echa la bola con la raíz **entera positiva**.', 0, 12, [['$x^3 - 27$', 3, '3^3 = 27'], ['$x^3 - 5x^2$', 5, 'x^2(x - 5)'], ['$(x + 1)(x^2 - 8x + 16)$', 4, '(x - 4)^2']], 'Factoriza o prueba divisores.', 'Iguala a cero y busca el número que cumple.'),
  ]);

  // ============================================================================================= 9 · Fracciones algebraicas
  leccion('alg-25a', 'bote', [
    M('Mueve el río hasta el valor prohibido de $\\tfrac{2}{x + 4}$.', 'rio', [['q', -5, 5, 'prohibido']], { q: 0 }, { q: -4 }, '$x + 4 = 0$ en $x = -4$.', 'Iguala el denominador a cero.'),
    F('Prohibidos de $\\tfrac{x}{x^2 - 7x + 10}$, el menor primero.', 'texto', ['menor', 'mayor'], ['2', '5'], ['−2', '−5', '10'], '$(x - 2)(x - 5) = 0$.', 'Factoriza el denominador.', { cap: 'denominador = 0' }),
    F('$\\tfrac{x^2 - 36}{x + 6}$ simplificada, y su prohibido.', 'texto', ['queda', 'x ≠'], ['x − 6', '−6'], ['x + 6', '6', 'x'], 'Se cancela $x + 6$, pero −6 sigue prohibido.', 'Arriba hay una diferencia de cuadrados.', { cap: '(x² − 36) / (x + 6)' }),
    T('¿En cuáles se puede **cancelar** la x?', [['5x / 2x', 1], ['(x + 3) / x', 0], ['x² / x', 1], ['(x − 1) / (x + 1)', 0], ['x(x + 2) / 4x', 1]], 'Solo si es factor de todo arriba y de todo abajo.', 'Pregunta si la x multiplica a todo.'),
    F('$\\tfrac{(x + 1)(x - 3)}{(x - 3)(x + 8)}$: di qué hay en cada prohibido.', 'texto', ['en 3', 'en −8'], ['hueco', 'río'], ['nada'], 'El factor de 3 se cancela; el de −8 queda.', 'Mira cuál factor del denominador desaparece.', { cap: 'hueco o río' }),
    S('¿Cuáles son ciertas sobre fracciones algebraicas?', [['x/x = 1 para x ≠ 0', 1], ['(x + 2)/2 = x', 0], ['(3 − x)/(x − 3) = −1', 1], ['1/(x² + 1) no tiene prohibidos', 1]], '$x^2 + 1$ nunca es cero.', 'Prueba cada una con un número.'),
    V('Rema hasta el valor prohibido (el mayor si hay dos).', -10, 12, [['$\\tfrac{1}{2x - 14}$', 7, '2x = 14'], ['$\\tfrac{x}{x^2 - 16}$', 4, 'x = \\pm4'], ['$\\tfrac{3}{x + 9}$', -9, 'x = -9']], 'Donde el denominador es cero.', 'Iguala a cero y despeja.'),
  ]);
  leccion('alg-25b', 'bote', [
    F('$\\tfrac{3}{x} + \\tfrac{4}{x + 1}$ sobre $x(x + 1)$: arriba queda $\\square x + \\square$.', 'texto', ['de x', 'número'], ['7', '3'], ['4', '12', '1'], '$3(x + 1) + 4x$.', 'A cada una le falta el denominador de la otra.', { cap: '3/x + 4/(x + 1)' }),
    F('$\\tfrac{9x + 1}{x - 2} - \\tfrac{4x - 6}{x - 2}$: arriba queda $\\square x + \\square$.', 'texto', ['de x', 'número'], ['5', '7'], ['−5', '13', '−7'], '$9x + 1 - 4x + 6$.', 'El menos entra a los dos términos.', { cap: 'la raya es un paréntesis' }),
    F('$\\tfrac{x}{8} \\div \\tfrac{x^3}{12}$: pon arriba y abajo, simplificado.', 'texto', ['arriba', 'abajo'], ['3', '2x²'], ['x', '3x²', '2'], '$\\tfrac{12x}{8x^3}$.', 'Voltea la segunda y cancela.', { cap: 'voltea y multiplica' }),
    T('¿Cuáles son **denominador común** de $\\tfrac1x$ y $\\tfrac1{x-5}$?', [['x(x − 5)', 1], ['x − 5', 0], ['2x(x − 5)', 1], ['2x − 5', 0], ['x²(x − 5)', 1]], 'Los que se dividen entre los dos; el primero es el menor.', 'Tiene que ser múltiplo de x y de x − 5.'),
    F('$\\dfrac{1 + \\tfrac1x}{\\tfrac1x}$ por $\\tfrac{x}{x}$: pon arriba y abajo.', 'texto', ['arriba', 'abajo'], ['x + 1', '1'], ['x', '1 + x²', '0'], 'Cada término se multiplica por x.', 'Multiplica arriba y abajo por x para borrar las fracciones.', { cap: 'por x/x' }),
    S('¿Cuáles operaciones están bien?', [['a/b · c/d = ac/bd', 1], ['a/b + c/b = (a + c)/2b', 0], ['a/b ÷ c = a/(bc)', 1], ['1/a + 1/b = 2/(a + b)', 0]], 'El tamaño de las partes no se suma.', 'Prueba con 1, 2, 3 y 4.'),
    V('Rema hasta el número que falta.', -10, 20, [['$\\tfrac2x + \\tfrac5x = \\tfrac{\\square}{x}$', 7, '2 + 5 = 7'], ['$\\tfrac{x}{4} \\cdot \\tfrac{12}{x} = \\square$', 3, '\\tfrac{12}{4} = 3'], ['$\\tfrac{1}{x} - \\tfrac{4}{x} = \\tfrac{\\square}{x}$', -3, '1 - 4 = -3']], 'Mismo tamaño: se suman los de arriba.', 'Cancela antes de multiplicar.'),
  ]);
  leccion('alg-101', 'bote', [
    M('Lleva el punto al cruce de $y = x + 1$ y $y = -2x + 10$.', 'cruce', [['x', 0, 8, 'x'], ['y', 0, 8, 'y']], { x: 1, y: 1 }, { x: 3, y: 4 }, '$x + 1 = -2x + 10$.', 'Debe cumplir las dos ecuaciones.', { l: [[1, 1], [-2, 10]] }),
    F('$4x + y = 22$ y $x - y = 3$. Pon 5x, x, y.', 'texto', ['5x =', 'x', 'y'], ['25', '5', '2'], ['19', '4', '8'], 'Al sumar se va la y.', 'Suma las ecuaciones y vuelve con x.', { cap: 'suma las dos' }),
    F('$y = 3x - 4$ y $2x + y = 16$. Pon 5x, x, y.', 'texto', ['5x =', 'x', 'y'], ['20', '4', '8'], ['12', '6', '16'], '$2x + (3x - 4) = 16$.', 'Reemplaza y por su paquete.', { cap: 'reemplaza el paquete' }),
    T('¿Cuáles puntos cumplen **las dos**: x + y = 7 y x − y = 1?', [['(4, 3)', 1], ['(5, 2)', 0], ['(3, 4)', 0], ['(6, 1)', 0]], 'Solo uno está en las dos rectas.', 'Prueba cada punto en las dos ecuaciones.'),
    M('Mueve la pendiente para que el sistema con la roja **no tenga** solución.', 'linea2', [['m', -2, 2, 'pendiente', 0.5]], { m: -1 }, { m: 0.5 }, 'Paralelas: la misma pendiente y distinta altura.', 'Dos rectas no se cruzan si tienen la misma inclinación.', { b: 3, o: [0.5, -1], ej: [-5, 5, -5, 6] }),
    S('¿Cuáles son ciertas sobre sistemas?', [['si al eliminar queda 0 = 5, no hay solución', 1], ['si queda 0 = 0, hay infinitas', 1], ['dos rectas se cortan en dos puntos', 0], ['se puede multiplicar una ecuación por 3', 1]], 'Dos rectas distintas se cortan a lo más una vez.', 'Piensa en dos rectas dibujadas.'),
    V('Rema hasta el valor de x.', -10, 20, [['$x + y = 20$, $x - y = 4$', 12, '2x = 24'], ['$y = 2x$, $x + y = 18$', 6, '3x = 18'], ['$3x + y = 1$, $y = 10$', -3, '3x = -9']], 'Elimina o sustituye.', 'Suma las ecuaciones o reemplaza y.'),
  ]);
  leccion('alg-102', 'bote', [
    M('Sube la recta $y = 2x + b$ hasta que uno de sus cruces con $y = x^2$ sea **(3, 9)**.', 'corta', [['b', -2, 5, 'b']], { b: -1 }, { b: 3 }, '$9 = 6 + 3$.', 'El punto debe cumplir la ecuación de la recta.', { fx: x => x * x, m: 2, ej: [-4, 5, -3, 12], gy: 2 }),
    F('$y = x^2$ con $y = x + 12$: pon las x de los cruces, la menor primero.', 'curva', ['menor', 'mayor'], ['−3', '4'], ['3', '−4', '12'], '$x^2 - x - 12 = 0$.', 'Iguala las dos y factoriza.', { fx: x => x * x, ej: [-5, 5, -2, 18], gy: 2 }),
    F('$\\tfrac{9x + 3}{x(x + 3)} = \\tfrac{A}{x} + \\tfrac{B}{x + 3}$. Pon A y B.', 'texto', ['A', 'B'], ['1', '8'], ['3', '9', '−8'], 'En 0: $3 = 3A$. En −3: $-24 = -3B$.', 'Escoge el valor que apaga una letra.', { cap: 'A/x + B/(x + 3)' }),
    T('¿Cuáles puntos están en la circunferencia **x² + y² = 25**?', [['(3, 4)', 1], ['(5, 5)', 0], ['(0, −5)', 1], ['(−4, 3)', 1], ['(2, 3)', 0]], 'Los cuadrados suman 25.', 'Eleva cada coordenada y suma.'),
    F('$\\tfrac{6x + 5}{(x - 1)^2} = \\tfrac{A}{x - 1} + \\tfrac{B}{(x - 1)^2}$. Pon A y B.', 'texto', ['A', 'B'], ['6', '11'], ['5', '1', '−6'], '$6(x - 1) + 11$.', 'A sale de los de x; B, evaluando en 1.', { cap: 'una por cada potencia' }),
    S('¿Cuáles son ciertas sobre cruces y fracciones parciales?', [['recta y parábola: a lo más 2 cruces', 1], ['(x − 2)² pide una sola fracción', 0], ['x² + 1 abajo pide Bx + C arriba', 1], ['dos circunferencias: hasta 2 cruces', 1]], 'Un factor repetido pide una por cada potencia.', 'Imagina las curvas dibujadas.'),
    V('Rema hasta el número pedido.', -10, 15, [['números con suma 13 y producto 40: el mayor', 8, '8 \\cdot 5 = 40'], ['$y = x^2$, $y = 4x$: la x que no es 0', 4, 'x^2 = 4x'], ['$\\tfrac{5x}{x(x+2)}$: A de $\\tfrac{A}{x+2}$', 5, '\\tfrac{5}{x + 2}']], 'Iguala y resuelve, o cancela.', 'Convierte cada caso en una ecuación.'),
  ]);

  // ============================================================================================= 10 · Exponenciales
  leccion('alg-71', 'planta', [
    M('Mueve **a** hasta cubrir la punteada $y = a \\cdot 2^x$.', 'expo', [['a', 1, 8, 'a']], { a: 1 }, { a: 5 }, 'En 0 la curva vale a: 5.', 'Mira dónde corta la punteada el eje vertical.', { base: 2, sombra: [5, 0] }),
    M('Mueve el **piso** hasta cubrir la punteada $y = 2^x + k$.', 'expo', [['k', -1, 5, 'k']], { k: 0 }, { k: 2 }, 'El piso está en 2.', '¿A qué altura se acerca la punteada por la izquierda?', { base: 2, sombra: [1, 2] }),
    F('$y = 4 \\cdot 3^x$: pon cada valor.', 'texto', ['x = 0', 'x = 2', 'x = −1'], ['4', '36', '4/3'], ['12', '144', '0'], 'Primero la potencia y después por 4.', 'Calcula la potencia antes de multiplicar.', { cap: 'y = 4 · 3ˣ' }),
    T('¿Cuáles funciones **crecen**?', [['3ˣ', 1], ['(1/4)ˣ', 0], ['2⁻ˣ', 0], ['1.02ˣ', 1], ['(5/3)ˣ', 1], ['0.9ˣ', 0]], 'Las de base mayor que 1.', 'Escribe $2^{-x}$ como $(\\tfrac12)^x$.'),
    F('Un café se enfría según $T = 60 \\cdot 0.5^t + 20$ (°C). Pon T en 0, en 1 y el piso.', 'texto', ['t = 0', 't = 1', 'piso'], ['80', '50', '20'], ['60', '40', '0'], '$60 \\cdot 0.5 + 20 = 50$.', 'Reemplaza t; el piso es lo que se suma.', { cap: 'T = 60 · 0.5ᵗ + 20' }),
    S('Sobre $y = b^x$, ¿cuáles son ciertas?', [['pasa por (0, 1)', 1], ['corta el eje x', 0], ['b puede ser negativa', 0], ['bˣ⁺¹ = b · bˣ', 1]], 'Nunca vale cero y la base es positiva.', 'Piensa en la gráfica de $2^x$.'),
    V('Haz crecer la planta con el valor.', 0, 100, [['$2 \\cdot 3^3$', 54, '2 \\cdot 27 = 54'], ['$96 \\cdot (\\tfrac12)^4$', 6, '96 \\div 16 = 6'], ['$5 \\cdot 2^4$', 80, '5 \\cdot 16 = 80']], 'Potencia primero.', 'Multiplica o parte un paso a la vez.', 1),
  ]);
  leccion('alg-13b', 'planta', [
    F('**200** mil al **6 %** anual **simple**. Pon lo que gana por año y el monto a los 5 años (miles).', 'ahorro', ['por año', '5 años'], ['12', '260'], ['6', '268', '230'], '$12 \\cdot 5 = 60$.', 'Cada año gana la misma cantidad.', { C: 200, i: 0.06 }),
    F('**800** mil al **5 %** anual **compuesto**. Pon el monto tras 1 y tras 2 años (miles).', 'ahorro', ['1 año', '2 años'], ['840', '882'], ['880', '805', '900'], '$840 \\cdot 1.05 = 882$.', 'El segundo año gana sobre 840.', { C: 800, i: 0.05 }),
    F('**18 %** nominal anual, capitaliza **mensual**, 3 años. Pon la tasa del mes y los períodos.', 'texto', ['tasa', 'períodos'], ['1.5 %', '36'], ['6 %', '3', '54 %'], '$18 \\div 12$ y $3 \\cdot 12$.', 'Reparte la tasa y cuenta los meses.', { cap: 'por mes' }),
    T('¿Cuáles son interés **compuesto**?', [['100, 110, 121', 1], ['100, 110, 120', 0], ['50, 100, 200', 1], ['80, 100, 120', 0]], 'Se multiplica siempre por lo mismo.', 'Divide cada monto entre el anterior.'),
    M('Con interés simple, un ahorro de **20** sube **3** por año. ¿En cuántos años llega a **41**?', 'recta', [['x', 0, 10, 'años']], { x: 0 }, { x: 7 }, '$21 \\div 3 = 7$.', '¿Cuánto le falta? ¿Cuántas veces cabe el 3?', { r: [0, 10], paso: 1 }),
    S('¿Cuáles son ciertas sobre intereses?', [['el primer año simple y compuesto son iguales', 1], ['a largo plazo gana el compuesto', 1], ['al 10 % compuesto se duplica en 10 años justos', 0], ['M = C(1 + i)ᵗ es compuesto', 1]], 'Al 10 % se duplica en poco más de 7 años.', 'Compara los primeros años.'),
    V('Haz crecer hasta el monto (en miles).', 0, 100, [['50 al 10 % simple, 4 años', 70, '50 + 20 = 70'], ['40 al 50 % compuesto, 2 años', 90, '40 \\cdot 2.25 = 90'], ['interés de 60 al 20 % en 1 año', 12, '60 \\cdot 0.2 = 12']], 'Simple suma, compuesto multiplica.', 'Escribe el factor o lo que gana por año.', 1),
  ]);
  leccion('alg-72', 'planta', [
    M('Lleva el punto a la altura de $\\log_2 16$.', 'logv', [['y', -3, 5, 'log']], { y: 0 }, { y: 4 }, '$2^4 = 16$.', '¿A qué exponente va el 2?', { base: 2, x: 16 }),
    F('Pon el valor de cada logaritmo.', 'texto', ['log₃ 27', 'log₂ 1/8', 'log₇ 1'], ['3', '−3', '0'], ['9', '−4', '1'], '$3^3$, $2^{-3}$ y $7^0$.', 'Pregunta siempre por el exponente.', { cap: '¿a qué exponente?' }),
    F('Si $\\log 2 = a$ y $\\log 5 = b$, pon cada uno.', 'texto', ['log 10', 'log 25', 'log 2/5'], ['a + b', '2b', 'a − b'], ['ab', 'b²', 'b − a'], 'Producto suma, potencia multiplica, cociente resta.', 'Escribe cada número con 2 y 5.', { cap: 'log 2 = a ; log 5 = b' }),
    T('¿Cuáles **existen**?', [['log₂ 5', 1], ['log₃ 0', 0], ['log₂ (−4)', 0], ['log₅ 0.2', 1], ['log₁₀ 1', 1]], 'Solo hay logaritmos de números positivos.', 'Mira si el de adentro es positivo.'),
    F('$\\log_4 32$ en base 2: pon arriba, abajo y el resultado.', 'texto', ['log₂ 32', 'log₂ 4', 'resultado'], ['5', '2', '5/2'], ['8', '3', '16'], '$4^{5/2} = 2^5$.', 'Escribe 32 y 4 como potencias de 2.', { cap: 'cambio de base' }),
    S('¿Cuáles reglas de logaritmos son ciertas?', [['log x² = 2 log x (x > 0)', 1], ['log (x + y) = log x + log y', 0], ['log (xy) = log x + log y', 1], ['log x / log y = log (x/y)', 0]], 'La suma es del producto, no de la suma.', 'Prueba con x = 10 y y = 100.'),
    V('Haz crecer hasta el valor.', -5, 12, [['$\\log_2 64$', 6, '2^6 = 64'], ['$\\log_{10} 0.001$', -3, '10^{-3}'], ['$\\log_2 8 + \\log_2 32$', 8, '3 + 5 = 8']], 'El logaritmo es un exponente.', 'Suma exponentes cuando hay producto.'),
  ]);
  leccion('alg-73', 'planta', [
    F('$8^{x} = 32$: pon el exponente de 2 a cada lado y x.', 'texto', ['izquierda', 'derecha', 'x'], ['3x', '5', '5/3'], ['x³', '4', '3/5'], '$2^{3x} = 2^5$.', 'Escribe 8 y 32 como potencias de 2.', { cap: 'misma base' }),
    M('Mueve x hasta que $3^x$ llegue a **27**.', 'torre', [['e', 0, 4, 'x']], { e: 0 }, { e: 3 }, '$3^3 = 27$.', 'Multiplica por tres contando.', { b: 3 }),
    F('$2^x = 50$: ¿entre qué enteros seguidos está x?', 'texto', ['más que', 'menos que'], ['5', '6'], ['25', '4', '7'], '$32 < 50 < 64$.', 'Escribe las potencias de 2 hasta pasar de 50.', { cap: '2ˣ = 50' }),
    T('¿Cuáles ecuaciones tienen solución **3**?', [['2ˣ = 8', 1], ['5ˣ = 15', 0], ['log₃ x = 1', 1], ['4ˣ⁻¹ = 16', 1], ['log₂ x = 3', 0]], 'Al poner 3 se cumple.', 'Reemplaza x por 3 en cada una.'),
    F('$\\log_6 x + \\log_6 (x - 5) = 2$: pon $x(x - 5)$, x y la que se descarta.', 'texto', ['x(x−5)', 'x', 'se descarta'], ['36', '9', '−4'], ['12', '4', '−9'], '$x^2 - 5x - 36 = (x - 9)(x + 4)$.', 'Junta en un solo logaritmo; no acepta negativos.', { cap: 'log₆ x(x − 5) = 2' }),
    S('¿Cuáles pasos son válidos al resolver?', [['2ˣ = 2⁵ da x = 5', 1], ['log x = 2 da x = 100', 1], ['3ˣ = 12 da x = 4', 0], ['5ˣ = −5 no tiene solución', 1]], '3 a la x no es 3 por x.', 'Una potencia de base positiva nunca es negativa.'),
    V('Haz crecer la planta hasta x.', -5, 30, [['$2^{x-1} = 32$', 6, 'x - 1 = 5'], ['$\\log_5 x = 2$', 25, '5^2 = 25'], ['$9^x = \\tfrac{1}{81}$', -2, '9^{-2}']], 'Iguala exponentes o sube el logaritmo.', 'Busca primero una base común.'),
  ]);
}
;
//#archivo js/curso-aritmetica.js
// Curso de Aritmética (specs 2026-12-01-curso-aritmetica y 2026-12-01-aritmetica-mundos): los mundos de números que salen
// de Álgebra y los mundos propios.
// Va después del último archivo que modifica Álgebra (alg-practica-3.js): todo se sigue escribiendo en los archivos de
// Álgebra y aquí solo se reparten los mundos, con los mismos objetos y sin cambiar ningún id (así se conserva el avance).
// Quién abre este curso: ver INCLUIDOS en js/acceso.js.

const COURSE_ARITMETICA = {
  id: 'aritmetica', level: 'Fundamentos', name: 'Aritmética', icon: '½', color: '#00b4d8',
  tagline: 'Los números desde cero: operaciones, fracciones, decimales, porcentajes y medidas.',
  units: [],
};

(() => {
  const MUNDOS = ['conjuntos', 'numeros', 'razones', 'potencias'];
  // El camino del curso: los mundos que vinieron de Álgebra y los propios (js/courses/aritmetica-*.js).
  const ORDEN = ['conjuntos', 'ari-operar', 'ari-divisibilidad', 'ari-signos', 'ari-fracciones', 'ari-decimales', 'numeros', 'razones', 'potencias', 'ari-logaritmos', 'ari-medidas'];
  const todos = COURSE_ALGEBRA.units;
  const mios = [...todos.filter(u => MUNDOS.includes(u.world)), ...(typeof ARI_MUNDOS === 'undefined' ? [] : ARI_MUNDOS)];
  COURSE_ARITMETICA.units = ORDEN.map(w => mios.find(u => u.world === w)).filter(Boolean);
  COURSE_ALGEBRA.units = todos.filter(u => !MUNDOS.includes(u.world));
  COURSE_ALGEBRA.tagline = 'El lenguaje de las matemáticas: ecuaciones, polinomios y funciones para describir el mundo.';
  COURSES.splice(COURSES.indexOf(COURSE_ALGEBRA), 0, COURSE_ARITMETICA);
})();
;
ZUKA_DATOS(COURSES);
})();
ZUKA_EXTRA(JSON.parse('{"GYM_RETOS":[{"id":"gym-concreto","after":["alg-12","alg-12e"],"level":2,"title":"Concreto para la losa","strategy":"Partes iguales y después el factor","problem":"Para una losa se mezclan cemento, arena y grava en la razón $1 : 3 : 4$ y se preparan 480 kg. El ingeniero pide un 25 % más de mezcla, con la misma receta. ¿Cuánta arena habrá en total?","steps":[{"title":"Cuenta las partes","coach":"Una razón de tres números parte el total en partes iguales. Súmalas, mira cuánto pesa una sola y reparte.","ex":{"type":"play","game":"reparto","q":"Reparte los 480 kg en la razón 1 : 3 : 4","params":{"total":480,"parts":[1,3,4],"tol":0.02},"explain":"Son $1 + 3 + 4 = 8$ partes de 60 kg: 60 de cemento, 180 de arena y 240 de grava.","hint":"¿En cuántas partes iguales se corta la barra?"},"hints":["Suma los números de la razón: así sabes en cuántas partes iguales se corta la barra.","Cada parte pesa 480 ÷ 8. La arena se lleva tres de esas partes."],"note":"Una parte: 480 ÷ 8 = 60 kg. Cemento 60, arena 180, grava 240","concept":"razon-en-partes"},{"title":"Aplica el aumento","coach":"Un aumento del 25 % no se suma a ojo: es quedarse con el 100 % y agregarle su cuarta parte. Estira la barra de la arena.","ex":{"type":"play","game":"estira-barra","q":"Estira la arena un 25 % más","params":{"max":200,"rounds":[{"base":180,"text":"La arena con 25 % más","pct":125}]},"explain":"Un 25 % más es el 125 %: $180 \\\\cdot 1.25 = 225$ kg.","hint":"Más del 100 %: el 100 % es lo que ya había."},"hints":["La barra punteada es el 100 %. ¿Hasta qué porcentaje llega si le sumas un 25 %?","Lleva la barra al 125 %: el factor es 1.25."],"note":"Arena con 25 % más: 180 · 1.25 = 225 kg","concept":"aumento-como-factor"},{"title":"Comprueba por otro camino","coach":"Un buen hábito: verificar con otra ruta. Ahora el aumento va primero, sobre toda la mezcla, y después se reparte con la misma receta: la arena debe dar lo mismo.","ex":{"type":"play","game":"reparto","q":"Reparte la mezcla completa (480 kg + 25 %) en 1 : 3 : 4","params":{"total":600,"parts":[1,3,4],"tol":0.02},"explain":"480 kg con 25 % más son 600 kg; en 8 partes de 75 kg: 75, 225 y 300. La arena coincide.","hint":"El total nuevo es 480 · 1.25."},"hints":["Reparte el total nuevo en las mismas 8 partes de la receta.","Son 600 kg: cada parte pesa 75 kg y la arena se lleva tres."],"note":"Comprobación: 600 ÷ 8 = 75; la arena es 3 · 75 = 225 kg"}],"answer":"Habrá 225 kg de arena.","wrap":"Con una razón de varios números: primero las partes iguales (total ÷ suma de la razón), luego cada cantidad. Un cambio porcentual se aplica como un factor, y da igual hacerlo antes o después de repartir."},{"id":"gym-obra","after":["alg-12f"],"level":3,"title":"La obra que se adelanta","strategy":"Contar el trabajo en obreros·día","problem":"6 obreros harían una obra en 30 días. Después de 10 días de trabajo, el dueño pide entregarla 8 días antes de lo previsto. ¿Cuántos obreros hay que contratar además de los que hay?","steps":[{"title":"Separa lo hecho de lo que falta","coach":"No mezcles todo el problema a la vez: parte la obra en lo que ya se hizo y lo que falta. Los días pasados son una parte de los 30.","ex":{"type":"play","game":"barra-razon","q":"Parte los 30 días: hechos y por hacer","params":{"rounds":[{"T":30,"p":1,"q":2,"A":"días hechos","B":"días que faltan"}]},"explain":"Pasaron 10 de 30 días: $10 : 20 = 1 : 2$. A los 6 obreros les faltan 20 días de trabajo.","hint":"Ya pasaron 10 días."},"hints":["Ya pasaron 10 días del plan. Deja ese tramo a un lado de la manija.","Corta la cinta en 10: quedan 10 hechos y 20 por hacer."],"note":"Faltan 20 días de 6 obreros: 6 · 20 = 120 obreros·día"},{"title":"Ajusta al nuevo plazo","coach":"El trabajo que falta no cambia: se mide en obreros·día. Con menos días hacen falta más obreros, de modo que el producto se mantenga. El juego ya muestra el plazo nuevo: comprueba que sea lo que faltaba menos lo que se adelanta.","ex":{"type":"play","game":"la-obra","q":"Deja los obreros justos para el trabajo que falta","params":{"workers":6,"days":20,"askDays":12,"max":20},"explain":"Quedan $20 - 8 = 12$ días: $120 \\\\div 12 = 10$ obreros.","hint":"Al plazo de 20 días le quitan 8."},"hints":["El producto obreros × días debe seguir igual al trabajo que falta.","Quedan 12 días: divide los 120 obreros·día entre 12."],"note":"En 12 días: 120 ÷ 12 = 10 obreros","concept":"inversa-constante"}],"answer":"Hacen falta 10 obreros: hay que contratar 10 − 6 = 4 más.","wrap":"Cuando cambian los trabajadores o el plazo a mitad del camino, mide el trabajo en una unidad que no cambie (obreros·día), separa lo hecho de lo que falta y reparte solo lo que falta. Al final, relee qué se pregunta: aquí, los que hay que contratar además."},{"id":"gym-bus","after":["alg-12f"],"level":2,"title":"Alcanzar al bus","strategy":"Ventaja ÷ diferencia de velocidades","problem":"Un bus sale de Medellín a 60 km/h. Hora y media después sale un carro por la misma vía a 90 km/h. ¿Cuánto tarda el carro en alcanzarlo y a cuántos kilómetros de Medellín?","steps":[{"title":"Mide la ventaja","coach":"Antes de que salga el carro, el bus ya avanzó. Esa ventaja es lo que el carro debe descontar. A velocidad fija, distancia y tiempo son directamente proporcionales.","ex":{"type":"play","game":"duplica-magnitud","q":"La ventaja del bus","params":{"rounds":[{"text":"El bus va a 60 km/h. ¿Cuánto avanza en la hora y media que le lleva al carro?","nx":"horas","ny":"km","uy":"km","x0":1,"y0":60,"x1":1.5,"y1":90,"step":5,"ymax":120}]},"explain":"En 1.5 h el bus recorre $60 \\\\cdot 1.5 = 90$ km.","hint":"En una hora son 60 km."},"hints":["Si en una hora avanza 60 km, en media hora avanza la mitad de eso.","Hora y media es una hora más media: 60 + 30."],"note":"Ventaja del bus: 60 · 1.5 = 90 km"},{"title":"Descuenta la diferencia","coach":"No hace falta seguir a los dos por separado: cada hora el carro le quita al bus la diferencia de velocidades. ¿Cuántas horas tarda en borrar la ventaja? (En el juego, el bus es el carro que va adelante.)","ex":{"type":"play","game":"persecucion","q":"¿Cuándo lo alcanza?","params":{"rounds":[{"head":90,"v1":60,"v2":90}]},"explain":"Se acerca $90 - 60 = 30$ km por hora: $90 \\\\div 30 = 3$ h.","hint":"Resta las velocidades."},"hints":["Cada hora la distancia entre ellos baja lo que el carro va más rápido que el bus.","Se acercan 30 km por hora y la ventaja es de 90 km."],"note":"Se acercan 90 − 60 = 30 km/h: lo alcanza en 90 ÷ 30 = 3 h","concept":"alcance"},{"title":"Ubica el encuentro","coach":"Ya sabes cuánto viaja el carro. Su distancia a Medellín sale de su velocidad y ese tiempo. Comprueba con el bus: él lleva hora y media más de viaje.","ex":{"type":"play","game":"duplica-magnitud","q":"¿Dónde lo alcanza?","params":{"rounds":[{"text":"El carro va a 90 km/h durante las horas que tarda en alcanzar al bus.","nx":"horas","ny":"km","uy":"km","x0":1,"y0":90,"x1":3,"y1":270,"step":10,"ymax":300}]},"explain":"$90 \\\\cdot 3 = 270$ km. El bus lleva $4.5$ h: $60 \\\\cdot 4.5 = 270$ km. Coinciden.","hint":"Usa el tiempo del paso anterior."},"hints":["Multiplica la velocidad del carro por las horas que encontraste en el paso anterior.","Son 3 horas a 90 km/h."],"note":"Encuentro: 90 · 3 = 270 km (el bus: 60 · 4.5 = 270 km)"}],"answer":"Lo alcanza 3 horas después de salir, a 270 km de Medellín.","wrap":"En una persecución: calcula la ventaja, divídela entre la diferencia de velocidades y obtienes el tiempo. La posición sale de cualquiera de los dos; calcularla con los dos es la mejor comprobación."},{"id":"gym-muro","after":["alg-12f"],"level":3,"title":"Pintar a dos manos","strategy":"Sumar rapideces, no tiempos","problem":"Ana pinta un muro sola en 6 horas y Beto en 3 horas. Pintan juntos durante una hora y luego Beto se va. ¿Cuánto tarda Ana en terminar sola?","steps":[{"title":"Mide la rapidez del equipo","coach":"La trampa es sumar las horas. Lo que se suma es lo que hace cada uno en una hora. Prueba cuánto tardarían juntos el muro completo.","ex":{"type":"play","game":"trabajo-conjunto","q":"Juntos se suman las rapideces","params":{"rounds":[{"who":["Ana","Beto"],"a":6,"b":3}]},"explain":"En una hora: $\\\\tfrac16 + \\\\tfrac13 = \\\\tfrac12$ del muro. Juntos tardarían 2 h.","hint":"Cada hora, Ana hace 1/6 y Beto 1/3."},"hints":["En una hora Ana pinta 1/6 del muro y Beto 1/3. Súmalos: eso hacen juntos por hora.","Juntos hacen la mitad del muro por hora."],"note":"Juntos: 1/6 + 1/3 = 1/2 del muro por hora (todo en 2 h)","concept":"trabajo-por-hora"},{"title":"Lo que dejan pintado","coach":"Piensa el muro en franjas iguales para no pelear con fracciones: con 6 franjas, Ana pinta 1 por hora y Beto 2. Reparte lo que pintan en la hora juntos según lo que aporta cada uno y cuenta cuántas quedan sin pintar.","ex":{"type":"play","game":"barra-razon","q":"Lo que pintan en la hora juntos: Ana frente a Beto","params":{"rounds":[{"T":3,"p":1,"q":2,"A":"Ana","B":"Beto"}]},"explain":"En la hora juntos pintan $1 + 2 = 3$ de las 6 franjas: Ana 1 y Beto 2. Quedan 3 sin pintar.","hint":"Beto va al doble de rápido que Ana."},"hints":["Beto pinta el doble que Ana en el mismo tiempo: su tramo de la cinta debe ser el doble.","Ana 1 franja y Beto 2."],"note":"Tras 1 h juntos: 3 de 6 franjas pintadas; faltan 3"},{"title":"Ana termina sola","coach":"Ahora solo trabaja Ana, a su ritmo. Más franjas, más tiempo, en la misma proporción.","ex":{"type":"play","game":"duplica-magnitud","q":"Ana termina sola","params":{"rounds":[{"text":"Ana sola pinta 1 franja por hora. ¿Cuántas horas para las franjas que faltan?","nx":"franjas","ny":"horas","uy":"h","x0":1,"y0":1,"x1":3,"y1":3,"step":0.5,"ymax":6}]},"explain":"Ana pinta 1 franja por hora: las 3 que faltan le toman 3 h.","hint":"Directa: el doble de franjas, el doble de horas."},"hints":["Mira cuántas franjas faltan y cuántas pinta Ana en una hora.","Le faltan 3 franjas y pinta una por hora."],"note":"Ana sola: 3 franjas a 1 por hora = 3 h"}],"answer":"Ana tarda 3 horas más (4 horas en total desde que empezaron).","wrap":"En trabajo conjunto se suman las rapideces (lo hecho en una hora). Si el equipo cambia a mitad del trabajo, parte el trabajo en unidades iguales, cuenta lo hecho y reparte lo que falta con la rapidez del nuevo equipo."},{"id":"gym-tele","after":["alg-13c","alg-13d"],"level":2,"title":"Sube y luego rebaja","strategy":"Encadenar factores","problem":"Una tienda sube un 20 % el precio de un televisor de 1 500 000 pesos y una semana después lo anuncia con 20 % de descuento. ¿Quedó al precio de antes? ¿Cuál fue el cambio total?","steps":[{"title":"Convierte el aumento en factor","coach":"Cada cambio porcentual es una multiplicación: subir un porcentaje es tomar más del 100 % del precio que había en ese momento.","ex":{"type":"play","game":"estira-barra","q":"El precio con el aumento","params":{"max":200,"rounds":[{"base":1500000,"text":"El televisor con 20 % más","pct":120}]},"explain":"Un 20 % más es el 120 %: $1\\\\,500\\\\,000 \\\\cdot 1.2 = 1\\\\,800\\\\,000$.","hint":"Más del 100 %."},"hints":["La barra punteada es el 100 % del precio. Súmale el 20 %.","Lleva la barra al 120 %: el factor es 1.2."],"note":"Con el aumento: 1 500 000 · 1.2 = 1 800 000"},{"title":"Encadena el descuento","coach":"El descuento se calcula sobre el precio nuevo, no sobre el de antes: por eso los porcentajes no se cancelan. Pega los dos cambios y busca el cambio único que los reemplaza.","ex":{"type":"play","game":"cascada","q":"Aplica los dos cambios y halla el cambio único","params":{"price":1500000,"changes":[20,-20],"step":1},"explain":"Los factores se multiplican: $1.2 \\\\cdot 0.8 = 0.96$, un descuento único del 4 %.","hint":"Multiplica los dos factores."},"hints":["Escribe cada cambio como factor (subir 20 % y bajar 20 %) y multiplícalos.","El producto da 0.96: ¿cuánto le falta para el 100 %?"],"note":"Factores: 1.2 · 0.8 = 0.96 → descuento único del 4 %","concept":"cambios-en-cadena"},{"title":"Comprueba deshaciendo","coach":"Para comprobar, haz el camino de vuelta: si solo vieras el precio final con el descuento, ¿podrías recuperar el precio inflado? Deshacer un porcentaje es dividir por su factor, no sumar el porcentaje.","ex":{"type":"play","game":"precio-original","q":"Recupera el precio antes del descuento","params":{"rounds":[{"r":-20,"now":1440,"step":100,"max":2400}]},"explain":"El precio final es $1\\\\,500\\\\,000 \\\\cdot 0.96 = 1\\\\,440\\\\,000$, y $1\\\\,440 \\\\div 0.8 = 1\\\\,800$ mil: el precio inflado.","hint":"Divide entre el factor del descuento."},"hints":["Con 20 % de descuento se paga el 80 %: el precio final es el 80 % del de antes.","Divide 1 440 entre 0.8."],"note":"Vuelta: 1 440 000 ÷ 0.8 = 1 800 000"}],"answer":"No: queda en 1 440 000 pesos, un 4 % menos que al principio.","wrap":"Varios cambios porcentuales seguidos se encadenan multiplicando sus factores (1 + p/100). Por eso subir y bajar el mismo porcentaje nunca deja el precio igual. Para deshacer un cambio se divide por su factor."},{"id":"gym-chaqueta","after":["alg-13c"],"level":3,"title":"La chaqueta con impuesto y rebaja","strategy":"Deshacer los cambios en reversa","problem":"A una chaqueta le sumaron un 25 % de impuesto y después, en temporada de rebajas, le quitaron un 30 %. Pagaste 70 mil pesos. ¿Cuál era su precio sin impuesto?","steps":[{"title":"Deshaz el último cambio","coach":"Como al quitarse la ropa: lo último que se puso sale primero. El último cambio fue la rebaja; el 30 % se calculó sobre el precio con impuesto, así que no basta con sumarlo a 70.","ex":{"type":"play","game":"precio-original","q":"Quita la rebaja","params":{"rounds":[{"r":-30,"now":70,"step":5,"max":150}]},"explain":"Pagaste el 70 %: $70 \\\\div 0.7 = 100$ mil con impuesto.","hint":"Con la rebaja pagaste el 70 % del precio."},"hints":["Con un 30 % de descuento pagas el 70 % de lo que costaba. Divide entre ese factor.","70 es el 70 % de cuánto: 70 ÷ 0.7."],"note":"Sin la rebaja: 70 ÷ 0.7 = 100 mil","concept":"deshacer-porcentaje"},{"title":"Deshaz el impuesto","coach":"Ahora el impuesto. Ese precio es el 125 % del precio base: vuelve a dividir por el factor, no restes el porcentaje.","ex":{"type":"play","game":"precio-original","q":"Quita el impuesto","params":{"rounds":[{"r":25,"now":100,"step":5,"max":150}]},"explain":"Con impuesto es el 125 %: $100 \\\\div 1.25 = 80$ mil.","hint":"Restarle el 25 % no sirve."},"hints":["El precio con impuesto es el 125 % del base. Divide entre el factor de ese aumento.","Divide 100 entre 1.25."],"note":"Sin el impuesto: 100 ÷ 1.25 = 80 mil"}],"answer":"El precio sin impuesto era 80 mil pesos (80 · 1.25 · 0.7 = 70).","wrap":"Para volver al principio de una cadena de cambios porcentuales, deshazlos en orden inverso y dividiendo por cada factor. Restar o sumar el porcentaje al final da otro número, porque cada porcentaje se calculó sobre un precio distinto."},{"id":"gym-hermanas","after":["alg-1"],"level":2,"title":"Las tres hermanas","strategy":"Una sola incógnita para todo","problem":"Sara tiene 4 años más que Lina, y Eva tiene el doble de la edad de Lina. Entre las tres suman 48 años. ¿Qué edad tiene cada una? ¿Dentro de cuántos años sumarán 72?","steps":[{"title":"Escribe todo con una x","coach":"Toma como x a la que sirve de referencia: las otras dos se describen a partir de Lina, así queda una sola incógnita. La cinta ya pone a Lina como x y a las otras a partir de ella: desliza x hasta llenarla justo.","ex":{"type":"play","game":"cinta-ecuacion","q":"La cinta de las tres edades","params":{"rounds":[{"say":"Lina: x · Sara: 4 más · Eva: el doble de Lina. Suman 48","parts":[[1,0,"Lina"],[1,4,"Sara"],[2,0,"Eva"]],"total":48,"lo":0,"hi":20}]},"explain":"$x + (x + 4) + 2x = 4x + 4 = 48$: $x = 11$. Lina tiene 11, Sara 15 y Eva 22.","hint":"Junta todas las x y todos los números sueltos."},"hints":["Junta las x (hay 1 + 1 + 2 de ellas) y aparte los años sueltos.","Cuatro x más 4 deben dar 48: cuatro x son 44."],"note":"Lina x, Sara x + 4, Eva 2x: 4x + 4 = 48 → Lina 11, Sara 15, Eva 22","concept":"todo-con-una-x"},{"title":"Despeja el futuro","coach":"Cada año que pasa, cada una cumple uno: la suma de las tres crece de a tres por año. El juego trae la suma dentro de t años ya planteada (llama x a la t): compruébala y despeja deshaciendo en orden inverso.","ex":{"type":"play","game":"despeja-x","q":"Despeja los años que faltan","params":{"rounds":[{"a":3,"b":48,"c":72,"cards":[["+",-48],["+",48],["×",0.3333333333333333],["×",3]]}]},"explain":"$48 + 3t = 72$: se quita 48 a los dos lados, $3t = 24$, y se divide entre 3: $t = 8$.","hint":"Primero quita lo que se suma."},"hints":["Lo último que le pasó a la incógnita fue sumarle 48: eso se deshace primero.","Resta 48 a los dos lados y luego multiplica por 1/3."],"note":"Dentro de t años: 48 + 3t = 72 → 3t = 24 → t = 8"}],"answer":"Lina tiene 11 años, Sara 15 y Eva 22. Dentro de 8 años sumarán 72 (19 + 23 + 30).","wrap":"Con varias cantidades relacionadas, nombra x a la que sirve de referencia y escribe las demás con ella: queda una sola ecuación. Se despeja deshaciendo en orden inverso y se comprueba sumando."},{"id":"gym-madre","after":["alg-1"],"level":3,"title":"La madre y el hijo","strategy":"El tiempo pasa igual para todos","problem":"Una madre tiene el triple de la edad de su hijo. Dentro de 12 años tendrá el doble. ¿Qué edades tienen hoy? ¿Hace cuántos años la madre tenía cinco veces la edad del hijo?","steps":[{"title":"Plantea con barras","coach":"Dibuja las edades como barras: el hijo es x y la madre, una barra tres veces más larga. La trampa: dentro de 12 años a los dos se les suma lo mismo; el doble se toma de las edades futuras.","ex":{"type":"play","game":"edades-barras","q":"Las edades hoy y dentro de 12 años","params":{"rounds":[{"k1":3,"L":12,"k2":2}]},"explain":"$3x + 12 = 2(x + 12)$ da $x = 12$: el hijo tiene 12 y la madre 36.","hint":"Dentro de 12 años, los dos tienen 12 años más."},"hints":["Dentro de 12 años la madre tiene 3x + 12 y el hijo x + 12. La madre debe tener el doble del hijo.","3x + 12 = 2x + 24: quita 2x y 12 de los dos lados."],"note":"Hoy: 3x + 12 = 2(x + 12) → hijo 12, madre 36","concept":"edades-tiempo"},{"title":"Mira hacia atrás","coach":"Hace t años los dos tenían t años menos. Plantea «madre = 5 · hijo», abre el paréntesis y pasa las t al lado donde queden sumando. El juego te deja la ecuación ya ordenada (llama x a la t): compruébala y despeja.","ex":{"type":"play","game":"despeja-x","q":"Despeja los años hacia atrás","params":{"rounds":[{"a":4,"b":36,"c":60,"cards":[["+",-36],["+",36],["×",0.25],["×",4]]}]},"explain":"$36 - t = 5(12 - t)$ es $36 - t = 60 - 5t$; sumando $5t$ a los dos lados: $4t + 36 = 60$, así que $t = 6$. Hace 6 años tenían 30 y 6.","hint":"Primero quita el número que se suma."},"hints":["Abre el paréntesis: 5(12 − t) = 60 − 5t. Al sumar 5t a los dos lados queda 4t + 36 = 60.","Resta 36 y luego multiplica por 1/4."],"note":"Hace t años: 36 − t = 5(12 − t) → 4t + 36 = 60 → t = 6 (madre 30, hijo 6)"}],"answer":"Hoy el hijo tiene 12 años y la madre 36. Hace 6 años tenían 6 y 30: cinco veces.","wrap":"En problemas de edades el tiempo pasa igual para todos: se suma (o se resta) el mismo número a cada edad, y la diferencia entre ellas nunca cambia. Escribe cada edad «en ese momento» antes de plantear la relación."},{"id":"gym-recibos","after":["alg-101"],"level":2,"title":"Los dos recibos","strategy":"Comparar para eliminar","problem":"En una panadería, 3 panes y 2 jugos cuestan 12 mil pesos; 1 pan y 2 jugos cuestan 8 mil. ¿Cuánto vale un pan y cuánto un jugo?","steps":[{"title":"Compara los recibos","coach":"Los dos recibos tienen los mismos jugos. Si a un recibo le restas el otro, los jugos se van y queda una ecuación con una sola incógnita (x es el pan, y el jugo).","ex":{"type":"play","game":"elimina-variable","q":"Borra los jugos","params":{"rounds":[{"e1":[3,2,12],"e2":[1,2,8]}]},"explain":"Restar el segundo recibo del primero ($k = -1$) borra los jugos: $2x = 4$, el pan vale 2 mil.","hint":"Busca el número que borra la y."},"hints":["Multiplica el segundo recibo por un número y súmalo al primero: la y debe desaparecer.","Con k = −1 los jugos se cancelan."],"note":"Restando: (3x + 2y) − (x + 2y) = 12 − 8 → 2x = 4 → pan a 2 mil","concept":"eliminar"},{"title":"Sustituye","coach":"Con el precio del pan, el recibo más corto te da el del jugo. Ajusta los dos precios hasta que los dos recibos cuadren (en el juego, a es el pan y b el jugo).","ex":{"type":"play","game":"dos-compras","q":"Los dos precios","params":{"rounds":[{"names":["pan","jugo"],"e1":[3,2,12],"e2":[1,2,8],"max":8}]},"explain":"Con el pan a 2 mil: $2 + 2y = 8$, el jugo vale 3 mil. Revisa: $3 \\\\cdot 2 + 2 \\\\cdot 3 = 12$.","hint":"Empieza por el pan."},"hints":["Pon el pan en el precio que hallaste: en el segundo recibo, los 2 jugos cuestan lo que falta para 8.","Dos jugos valen 6 mil."],"note":"Sustituyendo: 2 + 2y = 8 → jugo a 3 mil"},{"title":"Comprueba en el plano","coach":"Cada recibo es una recta de precios posibles. Si tus precios están bien, el punto (pan, jugo) cae justo en el cruce de las dos rectas.","ex":{"type":"play","game":"dos-rectas","q":"El cruce de los dos recibos","params":{"rounds":[{"e1":[3,2,12],"e2":[1,2,8]}]},"explain":"El único punto que cumple los dos recibos es el cruce $(2, 3)$.","hint":"Cada recibo es una recta: busca dónde se cruzan."},"hints":["Lleva el punto hasta una de las rectas y muévelo a lo largo de ella hasta que también quede sobre la otra.","Es el punto con x = precio del pan y y = precio del jugo."],"note":"Cruce de las rectas: (2, 3)"}],"answer":"El pan vale 2 mil pesos y el jugo 3 mil.","wrap":"Con dos incógnitas y dos datos, compara las ecuaciones: si una incógnita aparece igual en las dos, al restarlas desaparece. El valor hallado se sustituye en la ecuación más sencilla, y el cruce de las rectas confirma la respuesta."},{"id":"gym-m-conjuntos-1","after":["alg-0b","alg-0c"],"level":2,"title":"Pasaportes y maletas","strategy":"Empieza por lo común","problem":"De 60 viajeros, 38 llevan maleta, 27 morral y 11 las dos cosas. ¿Cuántos llevan solo una y cuántos, ninguna?","answer":"43 llevan solo una, 11 las dos y 6 ninguna.","wrap":"Primero el centro; lo demás se calcula quitándolo.","steps":[{"title":"Las tres zonas","coach":"Lo común está contado en los dos grupos. Réstalo a cada uno.","ex":{"type":"play","game":"fichas-venn","q":"De **60** viajeros, **38** llevan maleta (A), **27** morral (B) y **11** las dos. Llena.","params":{"mira":["Quita los 11 a cada total.","Quita los 11 a cada total.","Quita los 11 a cada total."],"trampas":{},"ok":"Así se arma.","fichas":["27","16","6","38","11","22"],"et":["solo A","solo B","ninguna"],"metas":["27","16","6"],"sobra":["38","11","22"],"z":["","11","",""]},"explain":"$38 - 11 = 27$, $27 - 11 = 16$ y $60 - 54 = 6$.","hint":"Quita los 11 a cada total."},"hints":["Quita los 11 a cada total.","Suma las tres zonas y compara con los 60."],"note":"solo A 38 − 11, solo B 27 − 11, afuera: lo que falta = 6"},{"title":"Solo una","coach":"Solo una cosa junta las dos puntas, sin el centro.","ex":{"type":"play","game":"fichas-venn","q":"¿Cuántos llevan **exactamente una** cosa y cuántos **alguna**?","params":{"mira":["Suma las dos puntas.","Suma las dos puntas."],"trampas":{},"ok":"Así se arma.","fichas":["43","54","65","11","49"],"et":["una","alguna"],"metas":["43","54"],"sobra":["65","11","49"],"z":["27","11","16","6"]},"explain":"$27 + 16 = 43$ y $43 + 11 = 54$.","hint":"Suma las dos puntas."},"hints":["Suma las dos puntas.","Para «alguna» agrega el centro."],"note":"una: puntas; alguna: puntas y centro = 54"}]},{"id":"gym-m-conjuntos-2","after":["alg-0b","alg-0c"],"level":3,"title":"El solape y los subconjuntos","strategy":"Mueve hasta que cuadre","problem":"La unión de A (14) y B (9) tiene 18 elementos. ¿Cuántos comparten, y cuántos subconjuntos tiene lo común?","answer":"Comparten 5 y hay 32 subconjuntos.","wrap":"Suma, quita lo repetido; y por cada elemento, duplica.","steps":[{"title":"El solape","coach":"Si no compartieran nada, la unión sería la suma. Corre B hasta que cuadre.","ex":{"type":"play","game":"solapa-conjuntos","q":"A tiene **14** y B **9**; la unión tiene **18**. Mueve cuántos comparten.","params":{"mira":"La suma se pasa de 18: lo que sobra se contó dos veces.","ok":"Esa era la posición.","a":14,"b":9,"ks":[["i",0,9,"comparten"]],"v":{"i":0},"meta":{"i":5}},"explain":"$14 + 9 - 5 = 18$.","hint":"La suma se pasa de 18: lo que sobra se contó dos veces."},"hints":["La suma se pasa de 18: lo que sobra se contó dos veces.","Suma los dos y compara con 18."],"note":"14 + 9 − unión = 5"},{"title":"Las partes","coach":"Cada elemento puede ir o no ir.","ex":{"type":"play","game":"fichas-torre","q":"El común tiene **5** elementos. Pon cuántos subconjuntos tiene y cuántos **no vacíos**.","params":{"mira":["Dos opciones por elemento.","Dos opciones por elemento."],"trampas":{},"ok":"Así se arma.","fichas":["32","31","10","25","16"],"et":["todos","no vacíos"],"metas":["32","31"],"sobra":["10","25","16"],"n":5,"b":"2","cap":"ir o no ir"},"explain":"$2^5 = 32$ y se quita el vacío.","hint":"Dos opciones por elemento."},"hints":["Dos opciones por elemento.","Multiplica cinco veces por 2."],"note":"2⁵ y uno menos = 31"}]},{"id":"gym-m-recta-1","after":["alg-11","alg-12c"],"level":2,"title":"El ascensor del hotel","strategy":"Un movimiento a la vez","problem":"Un ascensor está en el −3, sube 8 y baja 11. ¿Dónde queda? Y si baja 4 pisos por minuto, ¿dónde estaba hace 3 minutos?","answer":"Queda en el −6; hace tres minutos estaba en el 6.","wrap":"Dos negativos se voltean dos veces.","steps":[{"title":"Sube y baja","coach":"Sigue cada movimiento desde donde quedó.","ex":{"type":"play","game":"fichas-recta","q":"Desde **−3**, sube **8** y luego baja **11**. Pon los dos pisos.","params":{"mira":["Ocho pasos a la derecha desde −3.","Ocho pasos a la derecha desde −3."],"trampas":{},"ok":"Así se arma.","fichas":["5","−6","11","−5","6"],"et":["sube","baja"],"metas":["5","−6"],"sobra":["11","−5","6"],"pts":[-3]},"explain":"$-3 + 8 = 5$ y $5 - 11 = -6$.","hint":"Ocho pasos a la derecha desde −3."},"hints":["Ocho pasos a la derecha desde −3.","Desde ahí, once a la izquierda: cruza el cero."],"note":"−3 + 8 y luego − 11 = −6"},{"title":"Hacia atrás","coach":"Bajar es velocidad negativa; hace 3 minutos es tiempo negativo.","ex":{"type":"play","game":"fichas-recta","q":"Baja **4** pisos por minuto y ahora está en **−6**. ¿Cuánto más arriba estaba hace **3** minutos y en qué piso?","params":{"mira":["Negativo por negativo.","Negativo por negativo."],"trampas":{},"ok":"Así se arma.","fichas":["12","6","−12","−18","7"],"et":["más arriba","piso"],"metas":["12","6"],"sobra":["−12","−18","7"],"pts":[-6]},"explain":"$(-4)(-3) = 12$ y $-6 + 12 = 6$.","hint":"Negativo por negativo."},"hints":["Negativo por negativo.","Suma ese número al piso de ahora."],"note":"(−4)(−3), y −6 más eso = 6"}]},{"id":"gym-m-recta-2","after":["alg-12d"],"level":3,"title":"Tolerancias","strategy":"Centro y distancia","problem":"Una pieza sirve entre −7 y 3. Escríbelo como distancia y luego resuelve una desigualdad que se voltea.","answer":"La pieza cumple |x + 2| ≤ 5; y x > −5.","wrap":"Tramo: centro y distancia. Negativo: se voltea.","steps":[{"title":"Centro y radio","coach":"El centro está en la mitad de los bordes.","ex":{"type":"play","game":"tramo-recta","q":"Arma el tramo de **−7** a **3**: pon centro y distancia.","params":{"mira":"Promedia los dos bordes.","ok":"Esa era la posición.","ks":[["c",-4,4,"centro"],["r",1,6,"distancia"]],"v":{"c":0,"r":1},"meta":{"c":-2,"r":5}},"explain":"El medio es $-2$ y cada borde está a 5.","hint":"Promedia los dos bordes."},"hints":["Promedia los dos bordes.","Cuenta del centro a un borde."],"note":"|x + 2| ≤ la distancia = 5"},{"title":"Se voltea","coach":"Al dividir entre un negativo cambia el sentido.","ex":{"type":"play","game":"fichas-recta","q":"Resuelve $-3x + 4 < 19$. Pon a cuánto es menor $-3x$ y de qué es **mayor** x.","params":{"mira":["Primero quita el 4.","Primero quita el 4."],"trampas":{},"ok":"Así se arma.","fichas":["15","−5","23","5","−15"],"et":["−3x <","x >"],"metas":["15","−5"],"sobra":["23","5","−15"],"pts":[]},"explain":"$-3x < 15$, entonces $x > -5$.","hint":"Primero quita el 4."},"hints":["Primero quita el 4.","Divide entre −3 y voltea el signo."],"note":"−3x < 15, x > lo que da = −5"}]},{"id":"gym-m-escalas-1","after":["alg-12","alg-12e"],"level":2,"title":"La receta para la fiesta","strategy":"Cuánto vale una parte","problem":"Un jugo lleva mora y agua 2 : 7. Para 45 vasos, ¿cuántos de cada uno? ¿Y cuánta agua para 14 de mora?","answer":"10 de mora y 35 de agua; con 14, 49.","wrap":"Halla una parte y vuelve a armar.","steps":[{"title":"Las partes","coach":"Junta las partes y reparte el total.","ex":{"type":"play","game":"fichas-barra","q":"Mora y agua **2 : 7**, **45** vasos. Completa.","params":{"mira":["¿Cuántas partes iguales hay?","¿Cuántas partes iguales hay?","¿Cuántas partes iguales hay?"],"trampas":{},"ok":"Así se arma.","fichas":["5","10","35","9","14","7"],"et":["una parte","mora","agua"],"metas":["5","10","35"],"sobra":["9","14","7"],"segs":[[2,"mora","fa"],[7,"agua","fg"]]},"explain":"Nueve partes de 5 vasos.","hint":"¿Cuántas partes iguales hay?"},"hints":["¿Cuántas partes iguales hay?","Reparte 45 entre ellas."],"note":"45 ÷ 9 vasos por parte; agua = 35"},{"title":"Otra cantidad","coach":"La razón se conserva: lo que multiplica a una, multiplica a la otra.","ex":{"type":"play","game":"fichas-barra","q":"Con **14** de mora, ¿por cuánto se multiplicó y cuánta agua va?","params":{"mira":["¿Cuántas veces cabe el 2 en 14?","¿Cuántas veces cabe el 2 en 14?"],"trampas":{},"ok":"Así se arma.","fichas":["7","49","12","19","28"],"et":["veces","agua"],"metas":["7","49"],"sobra":["12","19","28"],"segs":[[2,"14","fa"],[7,"?","fg"]]},"explain":"$14 \\\\div 2 = 7$ y $7 \\\\cdot 7 = 49$.","hint":"¿Cuántas veces cabe el 2 en 14?"},"hints":["¿Cuántas veces cabe el 2 en 14?","Multiplica el 7 por eso."],"note":"14 ÷ 2 veces; agua = 49"}]},{"id":"gym-m-escalas-2","after":["alg-13c","alg-13d"],"level":3,"title":"El precio de vuelta","strategy":"Factor y división","problem":"Una bici sube 25 % y después baja 20 %. ¿Cuánto cambió? Y si otra quedó en 84 tras bajar 30 %, ¿cuánto valía?","answer":"Queda igual; y la otra valía 120.","wrap":"Adelante se multiplica; atrás se divide.","steps":[{"title":"En cadena","coach":"Cada cambio es un factor. Multiplícalos.","ex":{"type":"play","game":"fichas-barra","q":"De 100: sube **25 %** y baja **20 %**. Pon cada valor.","params":{"mira":["Primero 100 por 1.25.","Primero 100 por 1.25."],"trampas":{},"ok":"Así se arma.","fichas":["125","100","105","95","120"],"et":["tras subir","al final"],"metas":["125","100"],"sobra":["105","95","120"],"segs":[[100,"100","fa"]]},"explain":"$1.25 \\\\cdot 0.8 = 1$: vuelve al comienzo.","hint":"Primero 100 por 1.25."},"hints":["Primero 100 por 1.25.","Toma el 80 % de eso."],"note":"1.25 por 0.8 vuelve al comienzo"},{"title":"Hacia atrás","coach":"84 no es el 100 %: es lo que quedó.","ex":{"type":"play","game":"barra-factor","q":"El precio nuevo es **84** y es el **70 %** del viejo. Mueve el viejo en la barra de abajo.","params":{"mira":"El 10 % es 84 entre 7.","ok":"Esa era la posición.","base":84,"rb":"queda","T":150,"ks":[["x",80,150,"precio viejo",5]],"v":{"x":80},"meta":{"x":120}},"explain":"$84 \\\\div 0.7 = 120$.","hint":"El 10 % es 84 entre 7."},"hints":["El 10 % es 84 entre 7.","Diez veces ese 10 %."],"note":"84 ÷ 0.7 = 120"}]},{"id":"gym-m-potencias-1","after":["alg-21a","alg-21b"],"level":2,"title":"Cajas dentro de cajas","strategy":"Cuenta factores","problem":"Simplifica una expresión con potencias contando factores.","answer":"Quedan x a la 10, x a la −3 y 8x².","wrap":"Las leyes solo cuentan factores.","steps":[{"title":"Juntar","coach":"Juntar suma exponentes; un paquete repetido los multiplica.","ex":{"type":"play","game":"fichas-torre","q":"$(x^3)^2 \\\\cdot x^4$: pon el exponente del paquete y el total.","params":{"mira":["Dos paquetes de tres.","Dos paquetes de tres."],"trampas":{},"ok":"Así se arma.","fichas":["6","10","5","9","24"],"et":["(x³)²","total"],"metas":["6","10"],"sobra":["5","9","24"],"n":4,"cap":"paquetes"},"explain":"$3 \\\\cdot 2 = 6$ y $6 + 4 = 10$.","hint":"Dos paquetes de tres."},"hints":["Dos paquetes de tres.","Suma los cuatro que faltan."],"note":"x⁶ · x⁴: exponente = 10"},{"title":"Quitar","coach":"Dividir quita factores; si faltan, quedan abajo.","ex":{"type":"play","game":"fichas-torre","q":"$\\\\tfrac{x^{10}}{x^{13}}$ y $\\\\tfrac{(2x)^3}{x}$: pon el exponente de la primera, y el número y el exponente de la segunda.","params":{"mira":["Resta los exponentes en orden.","Resta los exponentes en orden.","Resta los exponentes en orden."],"trampas":{},"ok":"Así se arma.","fichas":["−3","8","2","3","6","4"],"et":["1.ª","número","x a la"],"metas":["−3","8","2"],"sobra":["3","6","4"],"n":3,"cap":"se cancelan"},"explain":"$10 - 13 = -3$; $8x^3 \\\\div x = 8x^2$.","hint":"Resta los exponentes en orden."},"hints":["Resta los exponentes en orden.","El 3 también entra al 2."],"note":"x⁻³; y 8x al exponente = 2"}]},{"id":"gym-m-potencias-2","after":["alg-22a","alg-22b"],"level":3,"title":"El lote y los radicales","strategy":"Saca parejas","problem":"Un lote cuadrado usa 81 losas: ¿cuánto mide su lado? ¿Y cuánto da √98 − √32?","answer":"El lado es 9 y la resta, 3√2.","wrap":"Parejas afuera; se suman raíces iguales.","steps":[{"title":"El lado","coach":"El lado es el número que al cuadrado da el área.","ex":{"type":"play","game":"lado-area","q":"Un lote cuadrado usa **81** losas. Mueve el lado.","params":{"mira":"Busca un número por sí mismo.","ok":"Esa era la posición.","ks":[["s",1,10,"lado"]],"v":{"s":2},"meta":{"s":9}},"explain":"$9^2 = 81$.","hint":"Busca un número por sí mismo."},"hints":["Busca un número por sí mismo.","Prueba con 8: ¿se queda corto?"],"note":"raíz de 81 = 9"},{"title":"Simplificar","coach":"De cada pareja de factores iguales sale uno.","ex":{"type":"play","game":"fichas-torre","q":"$\\\\sqrt{98} - \\\\sqrt{32}$: simplifica al máximo cada una y resta.","params":{"mira":["98 es 49 por 2 y 32 es 16 por 2.","98 es 49 por 2 y 32 es 16 por 2.","98 es 49 por 2 y 32 es 16 por 2."],"trampas":{},"ok":"Así se arma.","fichas":["7√2","4√2","3√2","√66","2√8","11√2"],"et":["√98","√32","resta"],"metas":["7√2","4√2","3√2"],"sobra":["√66","2√8","11√2"],"n":2,"b":"7","cap":"98 = 2 · 7 · 7"},"explain":"$7\\\\sqrt2 - 4\\\\sqrt2 = 3\\\\sqrt2$.","hint":"98 es 49 por 2 y 32 es 16 por 2."},"hints":["98 es 49 por 2 y 32 es 16 por 2.","Resta los números de afuera."],"note":"las dos en veces de √2: 7 − 4"}]},{"id":"gym-m-sucesiones-1","after":["alg-14","alg-14b"],"level":2,"title":"Las graderías","strategy":"Un salto menos","problem":"Una gradería empieza con 9 sillas y suma 4 por fila. ¿Cuántas hay en la fila 12 y en total?","answer":"La fila 12 tiene 53 y en total son 372.","wrap":"Saltos para el término; puntas para la suma.","steps":[{"title":"La fila","coach":"De la primera a la doce hay once saltos.","ex":{"type":"play","game":"fichas-escalera","q":"Empieza en **9** y suma **4**. Pon los saltos y la fila **12**.","params":{"mira":["Un salto menos que filas.","Un salto menos que filas."],"trampas":{},"ok":"Así se arma.","fichas":["11","53","12","57","48"],"et":["saltos","fila 12"],"metas":["11","53"],"sobra":["12","57","48"],"xs":[9,13,17,21,25]},"explain":"$9 + 11 \\\\cdot 4 = 53$.","hint":"Un salto menos que filas."},"hints":["Un salto menos que filas.","Los saltos por 4, más la primera."],"note":"9 + 11 · 4 = 53"},{"title":"El total","coach":"Dos escaleras hacen un rectángulo.","ex":{"type":"play","game":"fichas-escalera","q":"De 9 a 53, **12** filas. Pon primera más última y el total.","params":{"mira":["Suma las puntas.","Suma las puntas."],"trampas":{},"ok":"Así se arma.","fichas":["62","372","44","744","636"],"et":["1.ª + última","total"],"metas":["62","372"],"sobra":["44","744","636"],"xs":[9,13,17,21,25]},"explain":"$\\\\tfrac{12 \\\\cdot 62}{2} = 372$.","hint":"Suma las puntas."},"hints":["Suma las puntas.","Por doce y a la mitad."],"note":"12 · 62 ÷ 2 = 372"}]},{"id":"gym-m-sucesiones-2","after":["alg-14c","alg-14d","alg-15"],"level":3,"title":"La pelota que rebota","strategy":"La razón manda","problem":"Encuentra la razón y la suma de infinitos rebotes.","answer":"La razón es 3; y los rebotes suman 25.","wrap":"Razón entre vecinos; con |r| < 1 hay suma.","steps":[{"title":"La razón","coach":"Cada paso multiplica por lo mismo.","ex":{"type":"play","game":"escalera-salto","q":"Empieza en **2** y el **cuarto** término es **54**. Mueve la razón.","params":{"mira":"¿Cuántas veces cabe 2 en 54?","ok":"Esa era la posición.","geo":1,"a":2,"n":4,"top":60,"ks":[["d",1,4,"razón"]],"v":{"d":1},"meta":{"d":3}},"explain":"$2 \\\\cdot 3^3 = 54$.","hint":"¿Cuántas veces cabe 2 en 54?"},"hints":["¿Cuántas veces cabe 2 en 54?","Eso es la razón multiplicada tres veces."],"note":"54 ÷ 2 = 27; razón = 3"},{"title":"Infinitos","coach":"Si cada rebote se encoge, la suma no crece sin fin.","ex":{"type":"play","game":"fichas-escalera","q":"Rebotes de **15**, **6**, **2.4**… Pon la razón, $1 - r$ y la suma.","params":{"mira":["Divide 6 entre 15.","Divide 6 entre 15.","Divide 6 entre 15."],"trampas":{},"ok":"Así se arma.","fichas":["0.4","0.6","25","2.5","9","37.5"],"et":["r","1 − r","suma"],"metas":["0.4","0.6","25"],"sobra":["2.5","9","37.5"],"xs":[15,6,2.4]},"explain":"$15 \\\\div 0.6 = 25$.","hint":"Divide 6 entre 15."},"hints":["Divide 6 entre 15.","El primero entre lo que le falta a r para 1."],"note":"15 ÷ 0.6 = 25"}]},{"id":"gym-m-polinomios-1","after":["alg-23a","alg-3"],"level":2,"title":"El mural","strategy":"Llena el rectángulo","problem":"Un mural mide x + 8 por x + 3. Halla su área. Luego desarrolla el cuadrado de 2x − 5.","answer":"x² + 11x + 24 y 4x² − 20x + 25.","wrap":"Todos con todos; y dos barras iguales.","steps":[{"title":"El área","coach":"Cuatro pedazos: todos con todos.","ex":{"type":"play","game":"fichas-area","q":"$(x + 8)(x + 3)$: pon el coeficiente de x y el número.","params":{"mira":["Junta las dos barras.","Junta las dos barras."],"trampas":{},"ok":"Así se arma.","fichas":["11","24","5","83","16"],"et":["de x","número"],"metas":["11","24"],"sobra":["5","83","16"],"t":["x²","8x","3x","?"]},"explain":"$x^2 + 11x + 24$.","hint":"Junta las dos barras."},"hints":["Junta las dos barras.","La esquina es 8 por 3."],"note":"8x + 3x; esquina = 24"},{"title":"El cuadrado","coach":"En un cuadrado las dos barras son iguales.","ex":{"type":"play","game":"fichas-area","q":"$(2x - 5)^2$: pon los tres coeficientes.","params":{"mira":["El 2 también se eleva.","El 2 también se eleva.","El 2 también se eleva."],"trampas":{},"ok":"Así se arma.","fichas":["4","−20","25","2","−10","−25"],"et":["x²","x","número"],"metas":["4","−20","25"],"sobra":["2","−10","−25"]},"explain":"$4x^2 - 20x + 25$.","hint":"El 2 también se eleva."},"hints":["El 2 también se eleva.","Dos veces 2x por 5, con su signo."],"note":"4x² − 20x + lo de la esquina = 25"}]},{"id":"gym-m-polinomios-2","after":["alg-24b","alg-24c"],"level":3,"title":"De vuelta a los lados","strategy":"Suma y producto","problem":"Factoriza repartiendo barras y halla un término de Newton.","answer":"(x + 7)(x + 2) y 60x⁴.","wrap":"Suma y producto; maneras por potencia.","steps":[{"title":"Los lados","coach":"Reparte las barras hasta que la esquina cierre.","ex":{"type":"play","game":"rectangulo-barras","q":"$x^2 + 9x + 14$: reparte 9 barras (más al lado).","params":{"mira":"Las barras son la suma; la esquina, el producto.","ok":"Esa era la posición.","ks":[["p",1,8,"al lado"],["q",1,5,"abajo"]],"v":{"p":1,"q":1},"meta":{"p":7,"q":2}},"explain":"$(x + 7)(x + 2)$.","hint":"Las barras son la suma; la esquina, el producto."},"hints":["Las barras son la suma; la esquina, el producto.","Prueba los divisores de 14."],"note":"7 + 2 y 7 · 2 = 14"},{"title":"Newton","coach":"El coeficiente cuenta maneras; no olvides la potencia del 2.","ex":{"type":"play","game":"fichas-fraccion","q":"En $(x + 2)^6$, el término con $x^4$: pon las maneras y el coeficiente.","params":{"mira":["Dos de seis: 6 · 5 entre 2.","Dos de seis: 6 · 5 entre 2."],"trampas":{},"ok":"Así se arma.","fichas":["15","60","6","30","20"],"et":["maneras","coeficiente"],"metas":["15","60"],"sobra":["6","30","20"],"cap":"(x + 2)⁶"},"explain":"$\\\\binom62 \\\\cdot 4 = 60$.","hint":"Dos de seis: 6 · 5 entre 2."},"hints":["Dos de seis: 6 · 5 entre 2.","Por 2 al cuadrado."],"note":"C(6, 2) · 2² = 60"}]},{"id":"gym-m-parabolas-1","after":["alg-4a","alg-1"],"level":2,"title":"El arco del puente","strategy":"Vértice primero","problem":"Ubica una parábola por su vértice y lee sus coeficientes.","answer":"Vértices (3, −2) y (2, 5).","wrap":"El vértice ubica toda la parábola.","steps":[{"title":"El vértice","coach":"Mueve hasta cubrir la sombra.","ex":{"type":"play","game":"vertice-mueve","q":"Lleva la parábola sobre la **punteada**.","params":{"mira":"Mira el punto más bajo de la sombra.","ok":"Esa era la posición.","a":0.5,"ks":[["h",-4,4,"h"],["k",-4,4,"k"]],"v":{"h":0,"k":0},"meta":{"h":3,"k":-2}},"explain":"Vértice $(3, -2)$: $y = \\\\tfrac12(x - 3)^2 - 2$.","hint":"Mira el punto más bajo de la sombra."},"hints":["Mira el punto más bajo de la sombra.","h es a la derecha; k, hacia abajo."],"note":"vértice en x = 3 y en y = −2"},{"title":"Desde la fórmula","coach":"El eje está en menos b sobre dos a.","ex":{"type":"play","game":"fichas-parabola","q":"$y = -x^2 + 4x + 1$: pon h y k.","params":{"mira":["Divide −4 entre −2.","Divide −4 entre −2."],"trampas":{},"ok":"Así se arma.","fichas":["2","5","−2","4","1"],"et":["h","k"],"metas":["2","5"],"sobra":["−2","4","1"],"f":[-1,4,1]},"explain":"$h = 2$ y $-4 + 8 + 1 = 5$.","hint":"Divide −4 entre −2."},"hints":["Divide −4 entre −2.","Evalúa la función ahí."],"note":"h = 2; al evaluar, k = 5"}]},{"id":"gym-m-parabolas-2","after":["alg-4","alg-23c"],"level":3,"title":"Raíces que se ven y que no","strategy":"El discriminante decide","problem":"Una ecuación corta el eje y la otra no. Halla todas sus raíces.","answer":"−1 y 3; y 2 ± i.","wrap":"El discriminante dice si hay cortes.","steps":[{"title":"Cortes","coach":"Factoriza o usa la fórmula.","ex":{"type":"play","game":"fichas-parabola","q":"$x^2 - 2x - 3 = 0$: pon el discriminante y las raíces, la menor primero.","params":{"mira":["Cuidado con el signo de −4ac.","Cuidado con el signo de −4ac.","Cuidado con el signo de −4ac."],"trampas":{},"ok":"Así se arma.","fichas":["16","−1","3","−8","1","−3"],"et":["b²−4ac","menor","mayor"],"metas":["16","−1","3"],"sobra":["−8","1","−3"],"f":[1,-2,-3]},"explain":"$4 + 12 = 16$: $x = \\\\tfrac{2 \\\\pm 4}{2}$.","hint":"Cuidado con el signo de −4ac."},"hints":["Cuidado con el signo de −4ac.","La raíz de 16 es 4."],"note":"x = (2 ± 4) ÷ 2: mayor = 3"},{"title":"Sin cortes","coach":"Negativo: las raíces son complejas y van en pareja.","ex":{"type":"play","game":"fichas-parabola","q":"$x^2 - 4x + 5 = 0$: pon el discriminante y, en $a \\\\pm bi$, a y b.","params":{"mira":["16 menos 20.","16 menos 20.","16 menos 20."],"trampas":{},"ok":"Así se arma.","fichas":["−4","2","1","36","4","5"],"et":["b²−4ac","a","b"],"metas":["−4","2","1"],"sobra":["36","4","5"],"f":[1,-4,5]},"explain":"$\\\\tfrac{4 \\\\pm 2i}{2} = 2 \\\\pm i$.","hint":"16 menos 20."},"hints":["16 menos 20.","La raíz de −4 es 2i; todo entre 2."],"note":"(4 ± 2i) ÷ 2; a = 2, b = 1"}]},{"id":"gym-m-raices-1","after":["alg-92","alg-23b"],"level":2,"title":"El residuo sin dividir","strategy":"Evalúa","problem":"Usa el valor del polinomio para hallar residuos y raíces.","answer":"La raíz mayor es 3 y el cociente, x² − x − 2.","wrap":"P(c) es el residuo.","steps":[{"title":"La raíz","coach":"Un factor x − c da cero en c.","ex":{"type":"play","game":"toca-raiz","q":"$P(x) = x^3 - 4x^2 + x + 6$. Mueve x a la raíz **mayor**.","params":{"mira":"Prueba los divisores de 6.","ok":"Esa era la posición.","c":[1,-4,1,6],"ks":[["x",-3,4,"x"]],"v":{"x":0},"meta":{"x":3}},"explain":"$27 - 36 + 3 + 6 = 0$.","hint":"Prueba los divisores de 6."},"hints":["Prueba los divisores de 6.","La mayor es positiva y menor que 4."],"note":"P en x da cero cuando x = 3"},{"title":"El cociente","coach":"La sintética baja, multiplica y suma.","ex":{"type":"play","game":"fichas-cubica","q":"Divide $x^3 - 4x^2 + x + 6$ entre $x - 3$: pon la fila de abajo.","params":{"mira":["Baja el 1 y multiplica por 3.","Baja el 1 y multiplica por 3.","Baja el 1 y multiplica por 3.","Baja el 1 y multiplica por 3."],"trampas":{},"ok":"Así se arma.","fichas":["1","−1","−2","0","3","−7","2"],"et":["1.º","2.º","3.º","residuo"],"metas":["1","−1","−2","0"],"sobra":["3","−7","2"],"r":[-1,2,3]},"explain":"$x^2 - x - 2$, exacto.","hint":"Baja el 1 y multiplica por 3."},"hints":["Baja el 1 y multiplica por 3.","−4 + 3; 1 − 3; 6 − 6."],"note":"1, −1, −2 y residuo = 0"}]},{"id":"gym-m-raices-2","after":["alg-93"],"level":3,"title":"Armar el polinomio","strategy":"Raíces y multiplicidad","problem":"De una gráfica a sus factores.","answer":"Cortes −2, 0 y 3; grado 9.","wrap":"La multiplicidad dice si cruza o rebota.","steps":[{"title":"Leer","coach":"Donde cruza hay una raíz.","ex":{"type":"play","game":"fichas-cubica","q":"La curva corta en tres enteros. Ponlos de menor a mayor. (Cada columna vale 1.)","params":{"mira":["El eje vertical es el 0.","El eje vertical es el 0.","El eje vertical es el 0."],"trampas":{},"ok":"Así se arma.","fichas":["−2","0","3","2","−3","1"],"et":["1.º","2.º","3.º"],"metas":["−2","0","3"],"sobra":["2","−3","1"],"r":[-2,0,3],"k":0.8},"explain":"Cruza en −2, 0 y 3.","hint":"El eje vertical es el 0."},"hints":["El eje vertical es el 0.","Cuenta columnas desde el centro."],"note":"cortes: −2, 0 y = 3"},{"title":"Contar","coach":"Par rebota; impar cruza; suman el grado.","ex":{"type":"play","game":"fichas-fraccion","q":"$x^2(x - 5)^3(x + 2)^4$: pon el grado, cuántas raíces distintas hay y en cuántas rebota.","params":{"mira":["Suma los exponentes.","Suma los exponentes.","Suma los exponentes."],"trampas":{},"ok":"Así se arma.","fichas":["9","3","2","24","4","1"],"et":["grado","distintas","rebota"],"metas":["9","3","2"],"sobra":["24","4","1"],"cap":"x² (x − 5)³ (x + 2)⁴"},"explain":"$2 + 3 + 4 = 9$; pares en 0 y −2.","hint":"Suma los exponentes."},"hints":["Suma los exponentes.","Rebota donde el exponente es par."],"note":"grado 9; rebota en dos raíces = 2"}]},{"id":"gym-m-fracciones-1","after":["alg-25a","alg-25b"],"level":2,"title":"Cancelar y sumar","strategy":"Factoriza primero","problem":"Simplifica una fracción algebraica y suma otras dos.","answer":"(x + 4)/x y (5x − 3)/(x(x − 1)).","wrap":"Factoriza, cancela y busca el común.","steps":[{"title":"Cancelar","coach":"Solo se cancelan factores.","ex":{"type":"play","game":"fichas-fraccion","q":"$\\\\tfrac{x^2 - 16}{x^2 - 4x}$ simplificada: pon arriba y abajo.","params":{"mira":["Arriba, diferencia de cuadrados.","Arriba, diferencia de cuadrados."],"trampas":{},"ok":"Así se arma.","fichas":["x + 4","x","x − 4","4","4x"],"et":["arriba","abajo"],"metas":["x + 4","x"],"sobra":["x − 4","4","4x"],"cap":"(x² − 16) / (x² − 4x)"},"explain":"$\\\\tfrac{(x-4)(x+4)}{x(x-4)}$.","hint":"Arriba, diferencia de cuadrados."},"hints":["Arriba, diferencia de cuadrados.","Abajo, factor común x."],"note":"(x + 4) sobre x"},{"title":"Sumar","coach":"Lo que le falta a cada una, arriba y abajo.","ex":{"type":"play","game":"fichas-fraccion","q":"$\\\\tfrac{3}{x} + \\\\tfrac{2}{x - 1}$ sobre $x(x - 1)$: arriba queda $\\\\square x - \\\\square$.","params":{"mira":["El numerador multiplica a todo x − 1.","El numerador multiplica a todo x − 1."],"trampas":{},"ok":"Así se arma.","fichas":["5","3","6","1","2"],"et":["de x","se resta"],"metas":["5","3"],"sobra":["6","1","2"],"cap":"3/x + 2/(x − 1)"},"explain":"$3(x - 1) + 2x = 5x - 3$.","hint":"El numerador multiplica a todo x − 1."},"hints":["El numerador multiplica a todo x − 1.","Junta 3x y 2x."],"note":"3x − 3 + 2x; se resta = 3"}]},{"id":"gym-m-fracciones-2","after":["alg-101","alg-102"],"level":3,"title":"El cruce","strategy":"Cumplir las dos","problem":"Encuentra el punto común y desarma una fracción.","answer":"(3, 5); A = 1 y B = 7.","wrap":"Iguala; y apaga letras.","steps":[{"title":"El punto","coach":"El punto debe estar en las dos rectas.","ex":{"type":"play","game":"cruce-rectas","q":"Lleva el punto al cruce de $y = 2x - 1$ y $y = -x + 8$.","params":{"mira":"Iguala las dos expresiones.","ok":"Esa era la posición.","m":2,"b":-1,"n":-1,"d":8,"ks":[["x",0,8,"x"],["y",0,8,"y"]],"v":{"x":1,"y":1},"meta":{"x":3,"y":5}},"explain":"$2x - 1 = 8 - x$: $x = 3$, $y = 5$.","hint":"Iguala las dos expresiones."},"hints":["Iguala las dos expresiones.","Vuelve por la y con cualquiera."],"note":"3x = 9; x = 3, y = 5"},{"title":"Desarmar","coach":"Escoge x que apague una letra.","ex":{"type":"play","game":"fichas-fraccion","q":"$\\\\tfrac{8x + 1}{(x + 1)(x - 6)} = \\\\tfrac{A}{x + 1} + \\\\tfrac{B}{x - 6}$. Pon A y B.","params":{"mira":["Con x = 6 se apaga A.","Con x = 6 se apaga A."],"trampas":{},"ok":"Así se arma.","fichas":["1","7","−7","8","49"],"et":["A","B"],"metas":["1","7"],"sobra":["−7","8","49"],"cap":"A/(x + 1) + B/(x − 6)"},"explain":"En $x = -1$: $-7 = -7A$; en $x = 6$: $49 = 7B$.","hint":"Con x = 6 se apaga A."},"hints":["Con x = 6 se apaga A.","Con x = −1 se apaga B."],"note":"49 = 7B, −7 = −7A; B = 7"}]},{"id":"gym-m-expo-1","after":["alg-71","alg-13b"],"level":2,"title":"La laguna y el ahorro","strategy":"Multiplica cada paso","problem":"Un alga se duplica y un ahorro gana interés compuesto.","answer":"a = 3 y el ahorro llega a 441 mil.","wrap":"Cada paso multiplica por el mismo factor.","steps":[{"title":"La curva","coach":"En x = 0 la curva vale a.","ex":{"type":"play","game":"curva-crece","q":"Lleva $y = a \\\\cdot 2^x$ sobre la **punteada**.","params":{"mira":"Mira dónde corta la punteada el eje vertical.","ok":"Esa era la posición.","b":2,"ks":[["a",1,6,"a"]],"v":{"a":1},"meta":{"a":3}},"explain":"Corta el eje en 3: $a = 3$.","hint":"Mira dónde corta la punteada el eje vertical."},"hints":["Mira dónde corta la punteada el eje vertical.","Cada cuadro vale 2 hacia arriba."],"note":"en x = 0 vale a = 3"},{"title":"El ahorro","coach":"Cada año multiplica por lo mismo.","ex":{"type":"play","game":"fichas-crece","q":"400 mil al **5 %** anual compuesto. Pon el factor, y el monto al año y a los dos años (miles).","params":{"mira":["Sumar 5 % es multiplicar por un factor mayor que 1.","Sumar 5 % es multiplicar por un factor mayor que 1.","Sumar 5 % es multiplicar por un factor mayor que 1."],"trampas":{},"ok":"Así se arma.","fichas":["1.05","420","441","0.05","440","405"],"et":["factor","1 año","2 años"],"metas":["1.05","420","441"],"sobra":["0.05","440","405"],"xs":[400]},"explain":"$400 \\\\cdot 1.05 = 420$ y $420 \\\\cdot 1.05 = 441$.","hint":"Sumar 5 % es multiplicar por un factor mayor que 1."},"hints":["Sumar 5 % es multiplicar por un factor mayor que 1.","El segundo 5 % es de 420."],"note":"400 · 1.05 · 1.05 = 441"}]},{"id":"gym-m-expo-2","after":["alg-72","alg-73"],"level":3,"title":"La pregunta del exponente","strategy":"Misma base o logaritmo","problem":"Resuelve con logaritmos y con bases iguales.","answer":"5, 3/2 y −2; y x = 2.","wrap":"Pregunta el exponente; revisa el dominio.","steps":[{"title":"Logaritmos","coach":"¿A qué exponente?","ex":{"type":"play","game":"fichas-crece","q":"Pon cada logaritmo.","params":{"mira":["Escribe cada número como potencia.","Escribe cada número como potencia.","Escribe cada número como potencia."],"trampas":{},"ok":"Así se arma.","fichas":["5","3/2","−2","16","2","1/2"],"et":["log₂ 32","log₄ 8","log₃ 1/9"],"metas":["5","3/2","−2"],"sobra":["16","2","1/2"],"xs":[2,4,8,16,32]},"explain":"$2^5$; $4^{3/2} = 8$; $3^{-2}$.","hint":"Escribe cada número como potencia."},"hints":["Escribe cada número como potencia.","4 y 8 son potencias de 2."],"note":"5; 3/2; y para 1/9 = −2"},{"title":"La ecuación","coach":"Junta en un solo logaritmo y descarta lo que no exista.","ex":{"type":"play","game":"fichas-fraccion","q":"$\\\\log_2 x + \\\\log_2 (x + 6) = 4$: pon a qué es igual $x(x + 6)$, x, y la raíz que se descarta.","params":{"mira":["Dos a la cuarta.","Dos a la cuarta.","Dos a la cuarta."],"trampas":{},"ok":"Así se arma.","fichas":["16","2","−8","4","8","−2"],"et":["x(x+6)","x","se descarta"],"metas":["16","2","−8"],"sobra":["4","8","−2"],"cap":"log₂ x(x + 6) = 4"},"explain":"$x^2 + 6x - 16 = (x + 8)(x - 2)$.","hint":"Dos a la cuarta."},"hints":["Dos a la cuarta.","Un logaritmo no acepta negativos."],"note":"x² + 6x = 16; se descarta = −8"}]},{"id":"gym-a-operar-1","after":["ari-operar-1","ari-operar-2"],"level":2,"title":"La salida a la laguna","strategy":"Redondear y contar lo que falta","problem":"Un grupo calcula cuánto cuesta un paseo y cuánto le falta por reunir.","answer":"El paseo cuesta cerca de 43 000 pesos y faltan 14 400.","wrap":"Redondear sirve para planear; restar contando saltos sirve para saber lo que falta.","steps":[{"title":"La cuenta rápida","coach":"Antes de sumar, cambia cada precio por el mil más cercano.","ex":{"type":"play","game":"op-estima-compra","q":"Redondea cada gasto a los **miles** y calcula cuánto cuesta aproximadamente el paseo.","params":{"precios":[["bus","18 700"],["almuerzo","14 200"],["lancha","9 850"]],"et":["bus","almuerzo","lancha","total"],"ops":["+","+","="],"metas":["19 000","14 000","10 000","43 000"],"fichas":["19 000","14 000","10 000","43 000","18 000","15 000","9 000","42 000"],"mira":["Mira las centenas del precio del bus.","Mira las centenas del almuerzo.","Mira las centenas de la lancha.","Suma los tres precios ya redondeados."],"ok":"Con esa cifra ya se sabe cuánto hay que reunir."},"explain":"$18\\\\,700 \\\\approx 19\\\\,000$, $14\\\\,200 \\\\approx 14\\\\,000$ y $9\\\\,850 \\\\approx 10\\\\,000$. La suma es $43\\\\,000$.","hint":"La cifra de las centenas decide si cada precio sube o se queda en su mil."},"hints":["La cifra de las centenas decide si cada precio sube o se queda en su mil.","Redondea de a uno y suma solamente al final."],"note":"19 000 + 14 000 + 10 000 = 43 000"},{"title":"Lo que falta","coach":"Sube desde lo que ya hay hasta la meta, saltando por números redondos.","ex":{"type":"play","game":"op-saltos-completar","q":"Ya reunieron **28 600** pesos. Pon cada salto y cuánto les **falta** para llegar a **43 000**.","params":{"pts":[28600,29000,30000,43000],"metas":["400","1 000","13 000","14 400"],"fichas":["400","1 000","13 000","14 400","600","14 000","15 400"],"mira":["De 28 600 al mil siguiente.","De 29 000 a 30 000.","De 30 000 a la meta.","Junta los tres saltos."],"ok":"Saltar por redondos es restar sin enredos."},"explain":"$400 + 1\\\\,000 + 13\\\\,000 = 14\\\\,400$: eso es $43\\\\,000 - 28\\\\,600$.","hint":"Cada salto va de un punto al siguiente de la recta."},"hints":["Cada salto va de un punto al siguiente de la recta.","Primero completa el mil, después ve hasta la decena de mil y por último hasta la meta."],"note":"400 + 1 000 + 13 000 = 14 400"}]},{"id":"gym-a-operar-2","after":["ari-operar-3","ari-operar-4"],"level":2,"title":"Las sillas del grado","strategy":"Partir en pedazos","problem":"En la ceremonia se arman filas de sillas y luego se reparten entre dos salones.","answer":"Son 336 sillas y cada salón recibe 168.","wrap":"Multiplicar junta grupos iguales y dividir los vuelve a separar.","steps":[{"title":"Cuántas sillas","coach":"Parte cada número en decenas y unidades y llena los cuatro pedazos.","ex":{"type":"play","game":"op-cuadros-cuatro","q":"Hay **24** filas de **14** sillas. Llena los cuatro pedazos del rectángulo y súmalos.","params":{"a":[20,4],"b":[10,4],"metas":["200","40","80","16","336"],"fichas":["200","40","80","16","336","8","240","28"],"mira":["Cruce de 20 y 10.","Cruce de 4 y 10.","Cruce de 20 y 4.","Cruce de 4 y 4: se multiplican.","Junta los cuatro."],"ok":"El rectángulo grande es la suma de sus cuatro pedazos."},"explain":"$200 + 40 + 80 + 16 = 336$ sillas.","hint":"Cada pedazo es el número de arriba por el de la izquierda."},"hints":["Cada pedazo es el número de arriba por el de la izquierda.","Suma primero los dos pedazos grandes y luego los pequeños."],"note":"200 + 40 + 80 + 16 = 336"},{"title":"Dos salones","coach":"Reparte primero las centenas y pasa lo que sobre al puesto siguiente.","ex":{"type":"play","game":"op-division-larga","q":"Las **336** sillas se reparten por igual entre **2** salones. Divide puesto por puesto.","params":{"D":336,"d":2,"metas":["1","1","13","6","1","16","8","0"],"fichas":["1","1","13","6","1","16","8","0","3","7","31"],"mira":["De 3 centenas, ¿cuántas le tocan a cada salón?","¿Cuántas centenas sobran?","La centena que sobra son 10 decenas: júntalas con las 3.","¿Cuántas decenas a cada salón?","¿Cuántas decenas sobran?","La decena que sobra son 10 unidades: júntalas con las 6.","¿Cuántas unidades a cada salón?","¿Queda algo?"],"ok":"Cada salón recibe la misma cantidad y no sobra nada."},"explain":"Centenas: 1 y sobra 1. Decenas: 13 da 6 y sobra 1. Unidades: 16 da 8. $336 \\\\div 2 = 168$.","hint":"Lo que sobra en un puesto vale diez en el puesto siguiente."},"hints":["Lo que sobra en un puesto vale diez en el puesto siguiente.","Ve de izquierda a derecha, un puesto a la vez."],"note":"336 ÷ 2 = 168"}]},{"id":"gym-a-operar-3","after":["ari-operar-2","ari-operar-3","ari-operar-4"],"level":3,"title":"La panadería del barrio","strategy":"Multiplicar, restar y repartir","problem":"Se hornea pan, se vende una parte y lo que queda se empaca.","answer":"Salen 918 panes, quedan 559 y se necesitan 94 bolsas.","wrap":"En un problema largo cada resultado alimenta el paso siguiente.","steps":[{"title":"El horneado","coach":"Parte el 34 en 4 unidades y 3 decenas y multiplica 27 por cada parte.","ex":{"type":"play","game":"op-columna-producto","q":"Salen **34** latas con **27** panes cada una. Completa **27 × 34**.","params":{"a":27,"b":34,"metas":["108","810","918"],"fichas":["108","810","918","81","189","1 188"],"mira":["Multiplica 27 por las 4 unidades.","El 3 vale 30: el segundo renglón termina en cero.","Suma los dos renglones."],"ok":"Dos renglones: unidades y decenas."},"explain":"$27 \\\\times 4 = 108$ y $27 \\\\times 30 = 810$: $108 + 810 = 918$ panes.","hint":"El segundo renglón es de decenas, así que termina en cero."},"hints":["El segundo renglón es de decenas, así que termina en cero.","Calcula cada renglón por separado antes de sumar."],"note":"108 + 810 = 918"},{"title":"Las ventas","coach":"Prepara el número de arriba pidiendo prestado y luego resta puesto por puesto.","ex":{"type":"play","game":"op-columna-resta","q":"De los **918** panes se vendieron **359**. Completa la resta.","params":{"a":918,"b":359,"metas":["8","10","18","5","5","9"],"fichas":["8","10","18","5","5","9","1","7"],"mira":["Las centenas prestaron una.","Las decenas prestaron una y recibieron diez.","Las unidades recibieron diez.","Resta las centenas.","Resta las decenas.","Resta las unidades."],"ok":"918 es 8 centenas, 10 decenas y 18 unidades."},"explain":"$8 - 3 = 5$, $10 - 5 = 5$ y $18 - 9 = 9$: quedan $559$ panes.","hint":"Las unidades de arriba no alcanzan: pide una decena."},"hints":["Las unidades de arriba no alcanzan: pide una decena.","Después de prestar, las decenas tampoco alcanzan: pide una centena."],"note":"918 − 359 = 559"},{"title":"Las bolsas","coach":"Divide una sola vez y lee qué se pregunta en cada renglón.","ex":{"type":"play","game":"op-que-sobra","q":"Los **559** panes se empacan en bolsas de **6**. Contesta cada pregunta.","params":{"et":["Bolsas llenas","Panes que sobran","Bolsas para guardar todo"],"metas":["93","1","94"],"fichas":["93","1","94","92","7","90"],"mira":["Cuenta solo las bolsas completas.","Es lo que no completa una bolsa.","Lo que sobra también necesita bolsa."],"ok":"Una misma división, tres respuestas."},"explain":"$559 = 6 \\\\times 93 + 1$: 93 bolsas llenas, sobra 1 pan y con una bolsa más van 94.","hint":"Reparte primero las decenas de 559 entre 6 y sigue con las unidades."},"hints":["Reparte primero las decenas de 559 entre 6 y sigue con las unidades.","La tercera respuesta cuenta también la bolsa a medio llenar."],"note":"93 llenas y una más = 94"}]},{"id":"gym-a-operar-4","after":["ari-operar-3","ari-operar-4","ari-operar-5"],"level":3,"title":"El torneo del barrio","strategy":"Orden y reparto","problem":"El equipo hace compras, empaca bebidas y revisa las cuentas de la jornada.","answer":"La devuelta es 19 000, se llenan 7 canastas y el marcador cierra en 6, 20 y 18.","wrap":"Las reglas de orden y la división con residuo se usan juntas en un problema real.","steps":[{"title":"La devuelta","coach":"Primero se junta toda la compra y eso se quita de lo que se pagó.","ex":{"type":"play","game":"op-signos-recibo","q":"Se compran **6** jugos de **4 000** y un inflador de **7 000**. Se paga con **50 000**. Pon los signos.","params":{"paga":50000,"n":6,"precio":4000,"extra":7000,"metas":["−","×","+"],"fichas":["−","×","+","÷","×"],"mira":["La devuelta quita la compra de lo que se pagó.","Los jugos son grupos iguales.","El inflador se agrega a la compra."],"ok":"50 000 − (24 000 + 7 000) = 19 000."},"explain":"$6 \\\\times 4\\\\,000 = 24\\\\,000$, con el inflador son 31 000 y la devuelta es $19\\\\,000$.","hint":"Dentro del paréntesis va todo lo que se compró."},"hints":["Dentro del paréntesis va todo lo que se compró.","Piensa qué pasa con la plata que se entrega: se le quita la compra."],"note":"50 000 − 31 000 = 19 000"},{"title":"Las canastas","coach":"Busca cuántos grupos completos caben sin pasarte.","ex":{"type":"play","game":"op-llena-cajas","q":"Hay **58** botellas y cada canasta lleva **8**. ¿Cuántas canastas quedan **llenas**?","params":{"total":58,"caja":8,"cosa":"botellas"},"explain":"$58 = 8 \\\\times 7 + 2$: 7 canastas llenas.","hint":"Recorre la tabla del ocho hasta acercarte a la cantidad de botellas."},"hints":["Recorre la tabla del ocho hasta acercarte a la cantidad de botellas.","Cuando lo que queda suelto no completa otra canasta, ya terminaste."],"note":"58 = 8 × 7 + 2, llenas → 7"},{"title":"El marcador","coach":"Respeta el orden: paréntesis, potencias, por y entre, más y menos.","ex":{"type":"play","game":"op-tiro-orden","q":"Calcula cada cuenta del marcador y lanza la bola a su resultado.","params":{"tiros":[{"q":"Primer partido","e":"(9 + 15) ÷ 4","tex":"(9 + 15) \\\\div 4","r":6},{"q":"Segundo partido","e":"5 + 4² − 1","tex":"5 + 4^2 - 1","r":20,"err":{"12":"La potencia no es 4 por 2: son 4 veces 4."}},{"q":"La final","e":"36 ÷ 6 × 3","tex":"36 \\\\div 6 \\\\times 3","r":18,"err":{"2":"Va de izquierda a derecha: primero 36 entre 6."}}]},"explain":"$(9 + 15) \\\\div 4 = 6$, $5 + 16 - 1 = 20$ y $36 \\\\div 6 \\\\times 3 = 18$.","hint":"Antes de calcular, nombra cuál operación va primero."},"hints":["Antes de calcular, nombra cuál operación va primero.","En la última, las dos operaciones son del mismo nivel: avanza desde la izquierda."],"note":"36 ÷ 6 × 3 = 18"}]},{"id":"gym-a-divisibilidad-1","after":["ari-divisibilidad-1","ari-divisibilidad-2"],"level":2,"title":"El candado doble","strategy":"Un criterio a la vez","problem":"Un candado tiene la clave 4_6, que es divisible entre 9. El segundo candado se abre con el primer número, desde esa clave en adelante, que sea divisible entre 4 y entre 5.","answer":"La primera clave es 486 y la segunda es 500.","wrap":"Cada criterio mira algo distinto: la suma, el final o las dos últimas cifras.","steps":[{"title":"La cifra que falta","coach":"Empieza por el criterio del 9: lo que decide es la suma de las cifras.","ex":{"type":"play","game":"dv-cifra-hueco","q":"Completa la clave **4_6** para que sea divisible entre **9**.","params":{"a":"4","b":"6","por":9},"explain":"Las cifras visibles suman 10 y faltan 8 para llegar a un múltiplo de 9: la clave es 486.","hint":"Suma las dos cifras que se ven y mira cuánto falta para un múltiplo de 9."},"hints":["Suma las dos cifras que se ven y mira cuánto falta para un múltiplo de 9.","El primer múltiplo de 9 que pasa de 10 te dice cuánto debe aportar el hueco."],"note":"4 + 8 + 6 = 18"},{"title":"El segundo candado","coach":"Ahora dos condiciones a la vez: primero filtra con la más exigente.","ex":{"type":"play","game":"dv-odometro","q":"Avanza desde **486** hasta el primer número divisible entre **4** y entre **5**.","params":{"n":486,"por":[4,5],"max":20},"explain":"Para cumplir ambas debe ser múltiplo de 20; desde 486 el primero está 14 pasos más adelante.","hint":"Para el 5 debe terminar en 0 o en 5; para el 4 mira las dos últimas cifras."},"hints":["Para el 5 debe terminar en 0 o en 5; para el 4 mira las dos últimas cifras.","Prueba los finales en 0 que vienen después de la clave y revisa cuál sirve para el 4."],"note":"486 + 14 = 500"}]},{"id":"gym-a-divisibilidad-2","after":["ari-divisibilidad-3","ari-divisibilidad-4"],"level":2,"title":"Las cintas de la fiesta","strategy":"Primos y después reparto","problem":"Dos rollos de cinta miden 110 cm y 154 cm. Se quieren trozos iguales, lo más largos posible, sin que sobre nada. ¿Cuántos trozos salen?","answer":"Salen 12 trozos de 22 cm.","wrap":"Para repartir al máximo: primos comunes, MCD y luego una división por cada cantidad.","steps":[{"title":"Los ladrillos de cada rollo","coach":"Abre las dos medidas en primos y empareja los que se repiten.","ex":{"type":"play","game":"dv-venn-primos","q":"$110 = 2 \\\\cdot 5 \\\\cdot 11$ y $154 = 2 \\\\cdot 7 \\\\cdot 11$. Reparte los primos y escribe el MCD.","params":{"na":110,"nb":154,"izq":["5"],"med":["2","11"],"der":["7"],"mcd":"22","fichas":["5","2","11","7","22","13","2"]},"explain":"Se emparejan el 2 y el 11: su producto es 22, el máximo común divisor.","hint":"En el centro van únicamente los primos que aparecen en las dos multiplicaciones."},"hints":["En el centro van únicamente los primos que aparecen en las dos multiplicaciones.","Cuando tengas el centro, multiplica esos primos entre sí."],"note":"2 · 11 = 22"},{"title":"Cortar","coach":"Con el largo listo, cuenta cuántas veces cabe en cada rollo.","ex":{"type":"play","game":"dv-reparte-trozos","q":"Corta los rollos de **110** y **154 cm** en trozos del largo máximo. Completa.","params":{"a":110,"b":154,"s":22,"et":["cada trozo","de 110","de 154","en total"],"ops":["","+","="],"metas":["22","5","7","12"],"fichas":["22","5","7","12","11","2","14"],"mira":["El largo es el máximo común divisor que acabas de hallar.","Divide 110 entre el largo del trozo.","Divide 154 entre el largo del trozo.","Junta los trozos de los dos rollos."],"ok":"Cada rollo queda cortado exacto."},"explain":"Del primero salen 5 trozos y del segundo 7: son 12 en total.","hint":"Divide cada medida entre el largo del trozo."},"hints":["Divide cada medida entre el largo del trozo.","Al final reúne lo que salió de los dos rollos."],"note":"5 + 7 = 12"}]},{"id":"gym-a-divisibilidad-3","after":["ari-divisibilidad-4","ari-divisibilidad-5"],"level":3,"title":"La feria del colegio","strategy":"Partir y luego juntar","problem":"En la feria se arman bolsas iguales con 48 dulces y 60 galletas, las más posibles. Además, un juego tiene una rueda de 15 dientes que mueve otra de 20, y se gana cuando las dos marcas vuelven a su sitio.","answer":"12 bolsas, y las marcas se juntan tras 4 vueltas de la rueda pequeña.","wrap":"Primero decide si la pregunta parte o junta: de ahí sale si es MCD o MCM.","steps":[{"title":"Las bolsas","coach":"Repartir en la mayor cantidad de grupos iguales: busca el divisor común más grande.","ex":{"type":"play","game":"dv-bolsas","q":"Arma la **mayor** cantidad de bolsas iguales con **48 dulces** y **60 galletas**.","params":{"a":48,"b":60,"max":15,"na":"dulces","nb":"galletas"},"explain":"El máximo común divisor de 48 y 60 es 12: cada bolsa lleva 4 dulces y 5 galletas.","hint":"El número de bolsas debe dividir exacto las dos cantidades."},"hints":["El número de bolsas debe dividir exacto las dos cantidades.","Prueba desde los números grandes hacia abajo hasta que no sobre nada."],"note":"MCD(48, 60) = 12"},{"title":"La rueda","coach":"Ahora no se parte nada: se espera un encuentro.","ex":{"type":"play","game":"dv-engranajes","q":"Rueda pequeña de **15** dientes y grande de **20**. ¿Cuántas vueltas de la pequeña juntan las marcas por primera vez?","params":{"a":15,"b":20,"max":10},"explain":"El primer múltiplo común de 15 y 20 es 60, así que la pequeña da 4 vueltas y la grande, 3.","hint":"Los dientes que pasan deben ser múltiplo de las dos medidas."},"hints":["Los dientes que pasan deben ser múltiplo de las dos medidas.","Recorre los múltiplos de la rueda grande y mira cuál sirve a la pequeña."],"note":"15 · 4 = 60"},{"title":"La comprobación","coach":"Revisa tu encuentro con la relación entre MCD y MCM.","ex":{"type":"play","game":"dv-balanza-mcm","q":"El MCD de **15** y **20** es **5**. Equilibra la balanza con su MCM.","params":{"a":15,"b":20,"g":5,"paso":5,"max":100},"explain":"$15 \\\\cdot 20 = 300$ y $300 \\\\div 5 = 60$: coincide con los dientes que pasaron.","hint":"El producto de los dos números pesa lo mismo que el MCD por el MCM."},"hints":["El producto de los dos números pesa lo mismo que el MCD por el MCM.","Calcula el plato izquierdo y divídelo entre el MCD."],"note":"15 · 20 ÷ 5 = 60"}]},{"id":"gym-a-divisibilidad-4","after":["ari-divisibilidad-1","ari-divisibilidad-3","ari-divisibilidad-5"],"level":3,"title":"Las filas del coro","strategy":"De las pistas al número","problem":"Un coro tiene entre 60 y 100 voces. En filas de 6 sobran 5, y en filas de 8 también sobran 5. ¿Cómo se puede formar en filas completas?","answer":"Son 77 voces: 7 filas de 11.","wrap":"Si sobra lo mismo con dos tamaños, quita el sobrante, usa múltiplos comunes y devuélvelo.","steps":[{"title":"Los encuentros","coach":"Quita por un momento las 5 voces que sobran: lo que queda cabe exacto en ambas filas.","ex":{"type":"play","game":"dv-multiplos-comunes","q":"Toca los **múltiplos comunes** de **6** y **8**.","params":{"a":6,"b":8,"nums":[32,48,54,60,72,80,84,96],"ok":"Van de 24 en 24."},"explain":"Son múltiplos de 24: 48, 72 y 96.","hint":"Cada número debe estar en la tabla del 6 y en la del 8."},"hints":["Cada número debe estar en la tabla del 6 y en la del 8.","Halla primero el MCM y avanza desde él."],"note":"24 · 4 = 96"},{"title":"El número del coro","coach":"Devuelve las voces que sobran y respeta los límites.","ex":{"type":"play","game":"dv-numero-secreto","q":"Busca el número **entre 60 y 100** que deja **5** al dividir entre 6 y entre 8.","params":{"min":60,"max":100,"conds":[["sobra",6,5],["sobra",8,5]]},"explain":"A un múltiplo común se le suman las 5 que sobran; el único dentro de los límites es 77.","hint":"Toma un múltiplo común de 6 y 8 y agrégale lo que sobra."},"hints":["Toma un múltiplo común de 6 y 8 y agrégale lo que sobra.","Revisa que el resultado no se salga de los límites del enunciado."],"note":"72 + 5 = 77"},{"title":"Las filas completas","coach":"Ahora busca un divisor de ese número.","ex":{"type":"play","game":"dv-rectangulos","q":"Forma las **77 voces** en filas completas de **entre 8 y 14**.","params":{"n":77,"lo":8,"hi":14,"max":16},"explain":"Los divisores de 77 son 1, 7, 11 y 77: con filas de 11 salen 7 filas.","hint":"Descompón el número en primos para ver qué filas son posibles."},"hints":["Descompón el número en primos para ver qué filas son posibles.","Entre los divisores, solo uno queda dentro de los límites de la fila."],"note":"77 ÷ 11 = 7"}]},{"id":"gym-a-signos-1","after":["ari-signos-1","ari-signos-2"],"level":2,"title":"La libreta del fiado","strategy":"Primero el cambio total","problem":"Un cliente de la tienda amaneció debiendo 4 mil y anocheció debiendo solo 1 mil. Después quiere dejar plata a favor.","answer":"El saldo subió 3 mil en el día y faltan 7 mil para la meta.","wrap":"El cambio de un saldo es el final menos el inicial, con su signo.","steps":[{"title":"Dos anotaciones","coach":"Antes de mirar las cartas, averigua cuánto cambió el saldo en el día.","ex":{"type":"play","game":"arma-viaje","q":"El saldo pasó de **−4** mil a **−1** mil. ¿Cuáles **dos** anotaciones de la libreta lo explican?","params":{"min":-10,"max":9,"desde":-4,"meta":-1,"cartas":[{"t":"+ 7","d":7},{"t":"+ (-4)","d":-4},{"t":"- (-5)","d":5},{"t":"- 6","d":-6},{"t":"+ 1","d":1},{"t":"+ (-3)","d":-3}]},"explain":"El saldo subió 3: $-4 + 7 + (-4) = -1$.","hint":"Halla cuánto hay que subir o bajar para ir de la mañana a la noche."},"hints":["Halla cuánto hay que subir o bajar para ir de la mañana a la noche.","Busca una anotación que suba bastante y otra que baje, de modo que juntas den ese cambio."],"note":"cambio = +7 + (−4) = 3"},{"title":"A favor","coach":"Cuenta desde la deuda hasta lo que quiere tener, pasando por el cero.","ex":{"type":"play","game":"sg-salto-falta","q":"El cliente está en **−1** mil y quiere terminar con **6** mil a favor. ¿Qué número hay que sumar a su saldo?","params":{"de":-1,"a":6,"na":"está","nb":"quiere","min":-9,"max":9},"explain":"$-1 + 7 = 6$: un paso para llegar al cero y seis más.","hint":"Primero llega al cero y después sigue hasta lo que quiere tener."},"hints":["Primero llega al cero y después sigue hasta lo que quiere tener.","Junta lo que falta para quedar en cero con lo que quiere a favor."],"note":"se suma 6 − (−1) = 7"}]},{"id":"gym-a-signos-2","after":["ari-signos-1","ari-signos-2"],"level":2,"title":"Desde el muelle","strategy":"Ubica antes de medir","problem":"Desde un muelle se ve una cometa 5 m sobre el agua, un buzo 4 m por debajo y un coral 3 m más abajo que el buzo.","answer":"El coral está en −7 m y lo separan 12 m de la cometa.","wrap":"Estar más abajo es restar; la distancia entre lados distintos junta los dos tramos.","steps":[{"title":"Cada uno en su altura","coach":"El coral no trae su altura directa: sácala a partir del buzo.","ex":{"type":"play","game":"sg-altura","q":"Pon la **cometa** (5 m arriba), el **buzo** (4 m abajo) y el **coral** (3 m más abajo que el buzo).","params":{"cero":"agua","cosas":[{"n":"cometa","el":"La cometa","v":5},{"n":"buzo","el":"El buzo","v":-4},{"n":"coral","el":"El coral","v":-7}]},"explain":"La cometa en $5$, el buzo en $-4$ y el coral en $-4 - 3 = -7$.","hint":"Ubica primero el buzo y desde él baja los metros que dice el coral."},"hints":["Ubica primero el buzo y desde él baja los metros que dice el coral.","Más abajo significa restar: parte de la altura del buzo, no del agua."],"note":"coral: −4 − 3 = −7"},{"title":"De punta a punta","coach":"Parte el camino en lo que está sobre el agua y lo que está debajo.","ex":{"type":"play","game":"sg-pasos-entre","q":"¿Cuántos metros de altura separan la **cometa** del **coral**?","params":{"a":5,"b":-7,"na":"cometa","nb":"coral","min":-9,"max":9},"explain":"De la cometa al agua hay 5 y del agua al coral, 7: $5 - (-7) = 12$.","hint":"Cuenta de la cometa al agua y luego del agua al coral."},"hints":["Cuenta de la cometa al agua y luego del agua al coral.","Como están en lados distintos del cero, los dos tramos se juntan."],"note":"distancia = 5 − (−7) = 12"}]},{"id":"gym-a-signos-3","after":["ari-signos-2","ari-signos-3"],"level":3,"title":"El robot de la bodega","strategy":"Antes y después","problem":"Un robot rueda hacia la izquierda 3 metros cada segundo, sin frenar, y en este momento cruza la puerta, que es el metro 0.","answer":"Hace 5 segundos estaba en el metro 15 y llega al −24 a los 8 segundos.","wrap":"Multiplicar dice dónde está; dividir, cuánto tiempo pasa. El signo del tiempo separa antes y después.","steps":[{"title":"Rebobinar","coach":"Antes de llegar a la puerta venía del otro lado.","ex":{"type":"play","game":"sg-pelicula","q":"¿En qué metro estaba el robot **hace 5 segundos**?","params":{"vel":-3,"t":-5,"min":-15,"max":15},"explain":"Velocidad $-3$ y tiempo $-5$: $(-3)(-5) = 15$, a la derecha de la puerta.","hint":"Multiplica la velocidad con su signo por el tiempo, negativo porque ya pasó."},"hints":["Multiplica la velocidad con su signo por el tiempo, negativo porque ya pasó.","Dos signos menos dan una posición a la derecha de la puerta."],"note":"posición = (−3)(−5) = 15"},{"title":"Cuánto falta","coach":"Ahora falta el tiempo: busca el factor que completa el producto.","ex":{"type":"play","game":"sg-reparte","q":"Si sigue igual, ¿cuántos segundos después de cruzar la puerta estará en el metro **−24**? Calcula **−24 ÷ (−3)**.","params":{"d":-3,"n":-24,"L":30},"explain":"$(-3) \\\\cdot 8 = -24$: llega 8 segundos después de cruzar la puerta.","hint":"Pregunta qué número, multiplicado por la velocidad, da la posición."},"hints":["Pregunta qué número, multiplicado por la velocidad, da la posición.","Si la posición y la velocidad tienen el mismo signo, el tiempo es positivo: es futuro."],"note":"t = (−24) ÷ (−3) = 8"}]},{"id":"gym-a-signos-4","after":["ari-signos-2","ari-signos-3"],"level":3,"title":"El concurso","strategy":"Cada parte por separado","problem":"En un concurso cada acierto suma 5 puntos, cada error resta 3 y cada pregunta en blanco resta 1.","answer":"La primera queda en 0, el segundo falló 9 y la tercera necesita 10 puntos, o sea 2 aciertos.","wrap":"Con signos, cada grupo se multiplica aparte y después se junta.","steps":[{"title":"El puntaje","coach":"Calcula lo que aporta cada tipo de respuesta y al final júntalo.","ex":{"type":"play","game":"sg-orden-pasos","q":"Una jugadora tiene **4** aciertos, **6** errores y **2** en blanco. Pon lo que aporta cada grupo y el total.","params":{"va":["4·5 + 6·(−3) + 2·(−1)","20 + 6·(−3) + 2·(−1)","20 − 18 + 2·(−1)","20 − 18 − 2","0"],"et":["aciertos","errores","en blanco","total"],"metas":["20","−18","−2","0"],"fichas":["20","−18","−2","0","18","2","−20","4"],"mira":["Cada acierto suma cinco puntos y hay cuatro.","Cada error resta: es un número positivo de veces por uno negativo.","Cada pregunta en blanco quita un punto.","Junta lo que suma con todo lo que resta."],"ok":"Lo ganado y lo perdido se cancelan."},"explain":"$4 \\\\cdot 5 = 20$, $6 \\\\cdot (-3) = -18$ y $2 \\\\cdot (-1) = -2$: el total es $20 - 18 - 2 = 0$.","hint":"Multiplica cada cantidad de respuestas por los puntos que vale, con su signo."},"hints":["Multiplica cada cantidad de respuestas por los puntos que vale, con su signo.","Los productos van primero; la suma de los tres grupos es lo último."],"note":"total = 20 − 18 − 2 = 0"},{"title":"Solo errores","coach":"Cada error aporta lo mismo: pregunta cuántas veces se repitió.","ex":{"type":"play","game":"sg-reparte","q":"Un jugador solo tiene errores y quedó en **−27** puntos. ¿Cuántos fueron? Calcula **−27 ÷ (−3)**.","params":{"d":-3,"n":-27,"L":30},"explain":"$(-3) \\\\cdot 9 = -27$: fueron 9 errores.","hint":"Pregunta qué número de veces, por lo que resta un error, da ese puntaje."},"hints":["Pregunta qué número de veces, por lo que resta un error, da ese puntaje.","Divide el puntaje entre lo que vale cada error y revisa el signo."],"note":"errores = (−27) ÷ (−3) = 9"},{"title":"Remontar","coach":"Primero halla los puntos que faltan; después piensa en aciertos.","ex":{"type":"play","game":"sg-salto-falta","q":"Otra jugadora va en **−3** puntos y quiere llegar a **7**. ¿Cuántos puntos tiene que sumar?","params":{"de":-3,"a":7,"na":"va en","nb":"quiere","min":-9,"max":9},"explain":"$7 - (-3) = 10$ puntos, que se consiguen con dos aciertos.","hint":"Cuenta los puntos desde donde va hasta la meta, pasando por el cero."},"hints":["Cuenta los puntos desde donde va hasta la meta, pasando por el cero.","Junta lo que le falta para quedar en cero con lo que quiere tener."],"note":"puntos = 7 − (−3) = 10"}]},{"id":"gym-a-recta-3","after":["alg-11b","alg-11c"],"level":2,"title":"Los cortes del carpintero","strategy":"Una sola forma para comparar","problem":"Un carpintero marca cortes en una tabla de un metro: unos los anota en fracciones y otros en decimales.","answer":"Los cortes quedan en 0.15, 0.25, 0.7 y 0.9 de metro, y en medio de los límites cabe, por ejemplo, 2/3.","wrap":"Para comparar números, escríbelos de la misma forma.","steps":[{"title":"Las marcas","coach":"Pasa todas las medidas a la misma forma antes de colgarlas.","ex":{"type":"play","game":"cuelga-decimales","q":"La recta va de **0** a **1** metro y cada marca vale **0.05**. Cuelga cada corte donde va.","params":{"min":0,"max":20,"den":20,"rotulos":[0,10,20],"pie":"De una marca a la siguiente hay 0.05.","fichas":[{"t":"\\\\tfrac14","v":5},{"t":"0.7","v":14},{"t":"\\\\tfrac{9}{10}","v":18},{"t":"0.15","v":3}]},"explain":"$\\\\tfrac14 = 0.25$ y $\\\\tfrac{9}{10} = 0.9$: en orden quedan 0.15, 0.25, 0.7 y 0.9.","hint":"Convierte cada fracción en decimal dividiendo el de arriba entre el de abajo."},"hints":["Convierte cada fracción en decimal dividiendo el de arriba entre el de abajo.","Cuenta cuántas marcas de cinco centésimas caben en cada medida."],"note":"orden: 0.15, 0.25, 0.7 y 0.9"},{"title":"En medio","coach":"Entre dos fracciones siempre hay otra: usa pedazos más pequeños.","ex":{"type":"play","game":"entre-fracciones","q":"Falta un corte **entre** $\\\\tfrac35$ y $\\\\tfrac34$ de metro. Arma una fracción que quede en medio.","params":{"lo":[3,5],"hi":[3,4],"max":12},"explain":"$\\\\tfrac35 = 0.6$ y $\\\\tfrac34 = 0.75$; sirve $\\\\tfrac23 \\\\approx 0.67$.","hint":"Escribe los dos límites como decimales para ver el espacio que dejan."},"hints":["Escribe los dos límites como decimales para ver el espacio que dejan.","Prueba distintas cantidades de partes hasta que una fracción caiga dentro de ese espacio."],"note":"sirve 2/3"}]},{"id":"gym-a-recta-4","after":["alg-12b","alg-12c","alg-12d"],"level":3,"title":"Distancias, signos y paréntesis","strategy":"Una condición a la vez","problem":"Hay que ubicar un punto con dos distancias, repartir signos y ordenar una cuenta.","answer":"La lancha está en 3, dos menos bien puestos cumplen y el paréntesis encierra la última resta.","wrap":"Distancias, signos y orden: cada regla se aplica en su turno.","steps":[{"title":"Dos distancias","coach":"Cada igualdad permite dos lugares: halla el que se repite.","ex":{"type":"play","game":"dos-radares","q":"Una lancha en la posición x cumple $|x + 3| = 6$ y $|x - 5| = 2$. Ponla en la recta.","params":{"min":-9,"max":9,"desde":0,"radares":[{"v":-3,"d":6},{"v":5,"d":2}]},"explain":"La primera permite $-9$ o $3$ y la segunda, $3$ o $7$: la común es $x = 3$.","hint":"Lee cada igualdad como una distancia a un centro y busca sus dos lugares."},"hints":["Lee cada igualdad como una distancia a un centro y busca sus dos lugares.","El punto buscado es el que aparece en las dos listas."],"note":"posición: x = 3"},{"title":"El reparto de signos","coach":"Decide primero cuántos signos menos necesita el producto.","ex":{"type":"play","game":"signos-condiciones","q":"Cambia los signos de 1, 3, 4 y 6 para que el **producto** sea positivo y la **suma** negativa, con **al menos uno** positivo.","params":{"factores":[1,3,4,6]},"explain":"Con $-4$ y $-6$ el producto es $72$ y la suma, $1 + 3 - 4 - 6 = -6$.","hint":"El producto solo mira si la cantidad de signos menos es par o impar."},"hints":["El producto solo mira si la cantidad de signos menos es par o impar.","Para que la suma baje de cero, los negativos deben pesar más que los positivos."],"note":"ejemplo: 1 + 3 − 4 − 6 = −6"},{"title":"La cuenta","coach":"Prueba qué operación tendría que ir primero para que el resultado crezca.","ex":{"type":"play","game":"parentesis-justo","q":"Pon el paréntesis para que la cuenta dé **17**.","params":{"expr":"7 - 2 * 3 - 8","meta":17},"explain":"$7 - 2 \\\\cdot (3 - 8) = 7 - 2 \\\\cdot (-5) = 17$.","hint":"Para que salga algo mayor que el primer número, algún trozo tiene que volverse negativo."},"hints":["Para que salga algo mayor que el primer número, algún trozo tiene que volverse negativo.","Restar un producto negativo hace subir el resultado."],"note":"valor: 7 − 2 · (−5) = 17"}]},{"id":"gym-a-fracciones-1","after":["ari-fracciones-1","ari-fracciones-2"],"level":2,"title":"La torta de la panadería","strategy":"Armar enteros y simplificar","problem":"Una panadería guarda porciones sueltas de torta y quiere contar cuántas tortas tiene.","answer":"Hay dos tortas completas y cinco sextos de otra.","wrap":"Un número mixto se arma agrupando; simplificar muestra la misma parte con pedazos más grandes.","steps":[{"title":"Enteras y sueltas","coach":"Forma grupos del tamaño de una torta y mira qué sobra.","ex":{"type":"play","game":"fr-mixto","q":"Hay $\\\\tfrac{17}{6}$ de torta: porciones de un sexto. Arma las tortas **completas** y las porciones **sueltas**.","params":{"n":17,"d":6,"maxE":3},"explain":"$17 = 2 \\\\cdot 6 + 5$: dos tortas completas y cinco sextos sueltos.","hint":"Cada torta completa gasta seis porciones de un sexto."},"hints":["Cada torta completa gasta seis porciones de un sexto.","Cuenta de seis en seis hasta pasar lo que hay y quédate con el grupo anterior."],"note":"17/6 = 2 · 6 + las sueltas = 2 y 5/6"},{"title":"La torta empezada","coach":"Ahora cambia el tamaño del pedazo sin cambiar la cantidad.","ex":{"type":"play","game":"fr-simplifica","q":"La torta empezada se cortó en 24 trocitos y quedan 20. Agrúpalos en bloques del **mayor tamaño** posible.","params":{"n":20,"d":24},"explain":"Con bloques de 4, $\\\\tfrac{20}{24} = \\\\tfrac{5}{6}$: es la misma parte suelta.","hint":"El bloque debe dividir exacto a los trocitos que quedan y a todos los que tiene la torta."},"hints":["El bloque debe dividir exacto a los trocitos que quedan y a todos los que tiene la torta.","Prueba tamaños grandes primero y quédate con el mayor que no deje bloques mezclados."],"note":"20/24 = 5/6"}]},{"id":"gym-a-fracciones-2","after":["ari-fracciones-2","ari-fracciones-3"],"level":2,"title":"La receta del arequipe","strategy":"Igualar el tamaño y juntar","problem":"Para un dulce se mezclan dos tercios de taza de leche y un quinto de taza de crema.","answer":"La receta usa trece quinceavos de taza de líquido.","wrap":"Solo se suman pedazos del mismo tamaño.","steps":[{"title":"El tamaño común","coach":"Busca el pedazo que sirve para las dos medidas.","ex":{"type":"play","game":"fr-comun","q":"Busca el número **más pequeño** de pedazos que sirve para $\\\\tfrac{2}{3}$ y para $\\\\tfrac{1}{5}$.","params":{"a":[2,3],"b":[1,5],"max":30},"explain":"El primer número que se divide entre 3 y entre 5 es 15.","hint":"Ese número se debe poder dividir exacto entre 3 y entre 5."},"hints":["Ese número se debe poder dividir exacto entre 3 y entre 5.","Escribe los múltiplos de 5 y mira cuál es el primero que también se divide entre 3."],"note":"múltiplo común de 3 y 5 = 15"},{"title":"Juntar las medidas","coach":"Cambia las dos fracciones al tamaño común y después suma.","ex":{"type":"play","game":"fr-suma-arma","q":"Cambia $\\\\tfrac{2}{3}$ y $\\\\tfrac{1}{5}$ al tamaño común y escribe cuánto líquido hay.","params":{"a":[2,3],"b":[1,5],"d":15,"metas":["10/15","3/15","13/15"],"fichas":["10/15","3/15","13/15","3/8","2/15","12/15"],"mira":["Por cuánto se multiplica 3 para llegar a ese tamaño: hazlo arriba también.","Por cuánto se multiplica 5 para llegar a ese tamaño: hazlo arriba también.","Junta los dos primeros."],"trampas":{"2:3/8":"Sumaste también los de abajo."},"ok":"La receta usa trece quinceavos de taza."},"explain":"$\\\\tfrac{2}{3} = \\\\tfrac{10}{15}$ y $\\\\tfrac{1}{5} = \\\\tfrac{3}{15}$; juntos, $\\\\tfrac{13}{15}$.","hint":"Cambia primero cada fracción al tamaño común multiplicando arriba y abajo por el mismo número."},"hints":["Cambia primero cada fracción al tamaño común multiplicando arriba y abajo por el mismo número.","Cuando los pedazos sean del mismo tamaño, solo se suman los de arriba."],"note":"10/15 + 3/15 = 13/15"}]},{"id":"gym-a-fracciones-3","after":["ari-fracciones-3","ari-fracciones-4"],"level":3,"title":"El jugo de la fiesta","strategy":"Repetir, quitar y ver cuántas veces cabe","problem":"Para una fiesta se preparan tres jarras de jugo y una parte se derrama antes de servir.","answer":"Se sirven seis vasos de jugo.","wrap":"Multiplicar repite, restar quita y dividir cuenta cuántas veces cabe.","steps":[{"title":"Todo lo preparado","coach":"Cada jarra aporta la misma cantidad.","ex":{"type":"play","game":"fr-veces","q":"Se preparan **3** jarras de $\\\\tfrac{3}{4}$ de litro. Mueve la perilla hasta tener **todo** el jugo, en cuartos de litro.","params":{"a":[3,4],"m":3},"explain":"$3 \\\\cdot \\\\tfrac{3}{4} = \\\\tfrac{9}{4}$ de litro.","hint":"Repite la cantidad de una jarra tantas veces como jarras haya."},"hints":["Repite la cantidad de una jarra tantas veces como jarras haya.","Cuenta cuántos cuartos aporta cada jarra y multiplícalos por las jarras."],"note":"3 · 3/4 = 9/4"},{"title":"Servir lo que queda","coach":"Quita lo derramado antes de contar los vasos.","ex":{"type":"play","game":"fr-cabe","q":"Se derraman $\\\\tfrac{3}{4}$ de litro. Con lo que queda, ¿cuántos vasos de $\\\\tfrac{1}{4}$ de litro se llenan?","params":{"a":[3,2],"b":[1,4],"max":10,"oculta":true},"explain":"Quedan $\\\\tfrac{9}{4} - \\\\tfrac{3}{4} = \\\\tfrac{3}{2}$ de litro, y en él caben $\\\\tfrac{3}{2} \\\\div \\\\tfrac{1}{4} = 6$ vasos.","hint":"Primero averigua cuántos cuartos de litro quedan."},"hints":["Primero averigua cuántos cuartos de litro quedan.","Cada vaso gasta un cuarto de litro: cuenta cuántos cuartos hay."],"note":"9/4 − 3/4 = 3/2 y 3/2 ÷ 1/4 = 6"}]},{"id":"gym-a-fracciones-4","after":["ari-fracciones-4","ari-fracciones-5"],"level":3,"title":"El primer sueldo","strategy":"Parte del todo, parte de lo que queda y total","problem":"Camila reparte 80 mil pesos entre arriendo y mercado, y con lo que sobra ahorra para una bicicleta.","answer":"Ahorra 12 mil, que son dos novenos de una cuota de 54 mil.","wrap":"Cambiar de todo en cada paso es lo que decide la cuenta.","steps":[{"title":"Arriendo y mercado","coach":"Cada parte sale del total; la segunda cerca va donde terminó la primera.","ex":{"type":"play","game":"fr-reparto","q":"De **80** mil, $\\\\tfrac{1}{4}$ es arriendo y $\\\\tfrac{3}{8}$ es mercado; el resto queda libre. Pon las dos cercas.","params":{"total":80,"f1":[1,4],"f2":[3,8],"paso":5,"na":"arriendo","nb":"mercado","nc":"libre","u":"mil"},"explain":"Arriendo 20 y mercado 30: las cercas van en 20 y en 50, y quedan 30 mil libres.","hint":"Las dos fracciones se calculan sobre los 80 mil."},"hints":["Las dos fracciones se calculan sobre los 80 mil.","La primera cerca es la parte del arriendo; la segunda suma además la del mercado."],"note":"80 − 20 − 30 = 30"},{"title":"Lo que ahorra","coach":"Ahora el todo es lo que quedó libre.","ex":{"type":"play","game":"fr-de-cantidad","q":"De la plata libre, que son **30** mil, ahorra $\\\\tfrac{2}{5}$. Marca cuánto ahorra.","params":{"total":30,"f":[2,5],"paso":1,"u":" mil"},"explain":"$30 \\\\div 5 = 6$ y $2 \\\\cdot 6 = 12$ mil.","hint":"El nuevo todo es la plata que quedó libre, no el sueldo."},"hints":["El nuevo todo es la plata que quedó libre, no el sueldo.","Parte esa plata en cinco partes iguales y toma dos."],"note":"2/5 de 30 = 12"},{"title":"El precio de la bicicleta","coach":"Del pedazo al total: halla un solo pedazo.","ex":{"type":"play","game":"total-escondido","q":"Esos 12 mil son $\\\\tfrac{2}{9}$ de la cuota inicial de la bicicleta. Reconstruye la cuota completa (en miles).","params":{"frac":[2,9],"vale":12},"explain":"$12 \\\\div 2 = 6$ y $9 \\\\cdot 6 = 54$ mil.","hint":"Primero cuánto vale un solo noveno, repartiendo lo que ahorró."},"hints":["Primero cuánto vale un solo noveno, repartiendo lo que ahorró.","Después cuenta cuántos novenos tiene la cuota completa."],"note":"9 · 6 = 54"}]},{"id":"gym-a-decimales-1","after":["ari-decimales-1","ari-decimales-2"],"level":2,"title":"La compra en la plaza","strategy":"Primero el peso, después la plata","problem":"Doña Rosa pesa su compra en la plaza y revisa el tiquete antes de irse.","answer":"La balanza marca 3.5 kg con 6 bolsas pequeñas y 1 grande; la compra vale 18.85 mil y la vuelta es 1.15 mil.","wrap":"Con el punto en columna, sumar y restar decimales es tan seguro como con enteros.","steps":[{"title":"El peso exacto","coach":"Elige una cantidad de las bolsas grandes y mira si el resto se completa con las pequeñas.","ex":{"type":"play","game":"de-balanza-bolsas","q":"Hay bolsas de fríjol de **0.45 kg** y de arroz de **0.8 kg**. Pon en la balanza **3.5 kg** justos.","params":{"pa":45,"pb":80,"meta":350,"max":6},"explain":"$6 \\\\times 0.45 = 2.7$ kg y $1 \\\\times 0.8 = 0.8$ kg: $2.7 + 0.8 = 3.5$ kg.","hint":"Empieza por las bolsas de 0.8 kg: una, dos o tres, y mira cuánto falta."},"hints":["Empieza por las bolsas de 0.8 kg: una, dos o tres, y mira cuánto falta.","Lo que falta debe poder repartirse exacto en bolsas de 0.45 kg."],"note":"6 · 0.45 + 0.8 = 3.5"},{"title":"El tiquete","coach":"Punto bajo punto para el total y luego la resta para la vuelta.","ex":{"type":"play","game":"de-tiquete-tienda","q":"Completa el tiquete de doña Rosa: **total** y **vuelta** si paga con 20 mil (precios en miles).","params":{"items":[["Queso","9.8"],["Bocadillo","3.45"],["Arepas","5.6"]],"paga":20,"extra":["1.85","18.15","2.15"]},"explain":"$9.80 + 3.45 + 5.60 = 18.85$ y $20.00 - 18.85 = 1.15$ mil.","hint":"Escribe los tres precios con dos cifras decimales y súmalos."},"hints":["Escribe los tres precios con dos cifras decimales y súmalos.","La vuelta es 20.00 menos el total."],"note":"20 − 18.85 = 1.15"}]},{"id":"gym-a-decimales-2","after":["ari-decimales-2","ari-decimales-3"],"level":2,"title":"El jugo de la fiesta","strategy":"Repartir y después cobrar","problem":"En una fiesta se sirve jugo en vasos iguales y luego se hacen las cuentas.","answer":"Salen 15 vasos y la vuelta es 7.6 mil.","wrap":"La división dice cuántos salen; la resta, contada hacia arriba, cuánto sobra de la plata.","steps":[{"title":"Cuántos vasos","coach":"Dividir es preguntar cuántas veces cabe el vaso en la olla.","ex":{"type":"play","game":"de-cuantas-caben","q":"Una olla tiene **4.5 L** de jugo y cada vaso lleva **0.3 L**. ¿Cuántos vasos salen justos?","params":{"total":450,"pieza":30,"u":"L","que":"vasos","max":20},"explain":"$4.5 \\\\div 0.3 = 45 \\\\div 3 = 15$ vasos.","hint":"Multiplica los dos números por 10 para que queden enteros."},"hints":["Multiplica los dos números por 10 para que queden enteros.","Comprueba multiplicando los vasos por 0.3."],"note":"4.5 ÷ 0.3 = 15"},{"title":"La vuelta","coach":"Cuenta hacia arriba desde el precio hasta el billete.","ex":{"type":"play","game":"de-vuelta-saltos","q":"Un invitado lleva dos vasos: paga **2.4 mil** con un billete de **10 mil**. Cuenta la vuelta con dos saltos.","params":{"precio":24,"billete":10},"explain":"De $2.4$ a $3$ hay $0.6$ y de $3$ a $10$ hay $7$: $7.6$ mil.","hint":"El primer salto llega al número entero que sigue a 2.4."},"hints":["El primer salto llega al número entero que sigue a 2.4.","El segundo salto cuenta los miles enteros hasta 10."],"note":"0.6 + 7 = 7.6"}]},{"id":"gym-a-decimales-3","after":["ari-decimales-1","ari-decimales-3"],"level":3,"title":"La huerta del colegio","strategy":"Del área a la cuenta y de la cuenta al redondeo","problem":"Un curso siembra una huerta y mide, reparte y pesa lo que cosecha.","answer":"El alto es 0.7, se riegan 70 plantas y el peso redondeado es 2.3 kg.","wrap":"Un problema largo se resuelve con una operación decimal a la vez.","steps":[{"title":"El lote","coach":"Cada cuadrito vale una centésima del terreno completo.","ex":{"type":"play","game":"de-area-decimal","q":"El terreno es un cuadrado de **1 por 1**. La huerta tiene **0.8** de ancho y ocupa **0.56** del terreno. ¿Qué alto tiene?","params":{"w":8,"area":56},"explain":"$0.8 \\\\times 0.7 = 0.56$.","hint":"Piensa en 56 cuadritos puestos en filas de 8."},"hints":["Piensa en 56 cuadritos puestos en filas de 8.","Busca el número que multiplicado por 8 da 56."],"note":"0.8 · 0.7 = 0.56"},{"title":"Los surcos","coach":"Convierte la división en una de enteros.","ex":{"type":"play","game":"de-corre-los-dos","q":"Se riegan **5.6 L** de agua, **0.08 L** en cada planta. ¿Cuántas plantas se riegan? Conviértela en división de enteros.","params":{"a":"5.6","b":"0.08","extra":["56","0.8","7"]},"explain":"$5.6 \\\\div 0.08 = 560 \\\\div 8 = 70$ plantas.","hint":"El divisor tiene dos cifras decimales: multiplica los dos por 100."},"hints":["El divisor tiene dos cifras decimales: multiplica los dos por 100.","Después divide 560 entre 8."],"note":"560 ÷ 8 = 70"},{"title":"La cosecha","coach":"Redondear es buscar la marca más cercana.","ex":{"type":"play","game":"de-redondea-marca","q":"La primera cosecha de tomate pesó **2.347 kg**. Redondea ese peso **a las décimas**.","params":{"n":2347,"dec":3,"a":2000,"paso":100,"a2":"a las décimas"},"explain":"$2.347$ está entre $2.3$ y $2.4$, más cerca de $2.3$.","hint":"Mira las centésimas: dicen de qué lado de la mitad cae."},"hints":["Mira las centésimas: dicen de qué lado de la mitad cae.","Compara las centésimas que sobran con cinco: la mitad del tramo."],"note":"2.347 ≈ 2.3"}]},{"id":"gym-a-decimales-4","after":["ari-decimales-3","ari-decimales-4"],"level":3,"title":"El laboratorio escolar","strategy":"Cambiar de forma sin cambiar de valor","problem":"En el laboratorio anotan medidas diminutas y las escriben de distintas maneras.","answer":"0.00042 = 4.2 × 10⁻⁴; tres cuentas dan 0.042; y 9/40 = 0.225.","wrap":"Fracciones, decimales y potencias de 10 son tres maneras de escribir la misma medida.","steps":[{"title":"La mota de polvo","coach":"El número es menor que 1: piensa en el signo del exponente.","ex":{"type":"play","game":"de-exponente-diez","q":"Una mota de polvo mide **0.00042** m. Escríbela como **4.2** por una potencia de 10.","params":{"n":"0.00042","m":"4.2","e":-4,"lo":-6,"hi":6},"explain":"$0.00042 = 4.2 \\\\times 10^{-4}$: el punto corre 4 lugares a la izquierda.","hint":"Cuenta cuántos lugares separan el punto de 4.2 del punto del número."},"hints":["Cuenta cuántos lugares separan el punto de 4.2 del punto del número.","Menor que 1: exponente negativo."],"note":"4.2 · 10⁻⁴"},{"title":"La misma cantidad","coach":"Cada cuenta corre el punto; mira dónde termina.","ex":{"type":"play","game":"de-cuentas-iguales","q":"La balanza marcó **0.042** g. Toca todas las cuentas que dan ese valor.","params":{"meta":"0.042","casos":[["4.2","÷","100"],["42","×","0.001"],["0.42","×","10"],["420","÷","1000"],["0.0042","×","10"],["4.2","×","0.1"]]},"explain":"$4.2 \\\\div 100$, $42 \\\\times 0.001$ y $0.0042 \\\\times 10$ dan $0.042$.","hint":"Dividir entre 100 corre el punto dos lugares a la izquierda."},"hints":["Dividir entre 100 corre el punto dos lugares a la izquierda.","Por 0.001 es lo mismo que entre 1000."],"note":"El punto corre y las cifras no cambian"},{"title":"La mezcla","coach":"Busca por cuánto multiplicar para llegar a 1000.","ex":{"type":"play","game":"de-amplifica-cien","q":"Una mezcla tiene $\\\\tfrac{9}{40}$ de colorante. Llévala a una fracción con **1000** abajo.","params":{"n":9,"d":40,"den":1000,"max":40},"explain":"$40 \\\\times 25 = 1000$, así que $\\\\tfrac{9}{40} = \\\\tfrac{225}{1000} = 0.225$.","hint":"¿Cuántas veces cabe 40 en 1000?"},"hints":["¿Cuántas veces cabe 40 en 1000?","El número de arriba se multiplica por lo mismo."],"note":"9/40 = 0.225"}]},{"id":"gym-a-logaritmos-1","after":["ari-logaritmos-1"],"level":2,"title":"La colonia del frasco","strategy":"Contar duplicaciones","problem":"En un laboratorio hay colonias de bacterias que se duplican cada hora.","answer":"La primera tardó 6 horas; la segunda llegó a 90 entre la hora 6 y la 7.","wrap":"Un logaritmo cuenta duplicaciones, aunque la cuenta no salga exacta.","steps":[{"title":"La primera colonia","coach":"Primero averigua por cuánto se multiplicó; después cuenta duplicaciones.","ex":{"type":"play","game":"crece-factor","q":"La primera colonia pasó de **5** a **320** bacterias: se multiplicó por **64**. Cada ronda es una hora y duplica. Mueve las rondas.","params":{"base":2,"meta":64,"max":9},"explain":"$320 \\\\div 5 = 64$ y $64 = 2^6$: pasaron 6 horas, que es $\\\\log_2 64$.","hint":"Empieza en 1 y duplica una y otra vez hasta llegar a 64."},"hints":["Empieza en 1 y duplica una y otra vez hasta llegar a 64.","Escribe la cadena de duplicaciones y cuenta las flechas, no los números."],"note":"320 ÷ 5 = 64 y log₂ 64 = 6"},{"title":"La que no sale exacta","coach":"Cuando el número no es una potencia, enciérralo entre dos que sí lo sean.","ex":{"type":"play","game":"lg-entre-dos","q":"Otra colonia empezó con **1** bacteria y ya tiene **90**. Pon la ventana entre las dos horas en las que pasó por ese número.","params":{"b":2,"x":90,"max":9},"explain":"$2^6 = 64$ todavía no llega a 90 y $2^7 = 128$ ya se pasa: $\\\\log_2 90$ está entre 6 y 7.","hint":"Duplica hasta que te pases de 90 y mira el paso anterior."},"hints":["Duplica hasta que te pases de 90 y mira el paso anterior.","Necesitas la última potencia de 2 que se queda corta y la primera que se pasa."],"note":"64 < 90 < 128 → entre 6 y 7"}]},{"id":"gym-a-logaritmos-2","after":["ari-logaritmos-1","ari-logaritmos-2"],"level":2,"title":"Las vistas del video","strategy":"Potencias de diez","problem":"Los videos del barrio tienen vistas muy distintas y se comparan con logaritmos.","answer":"El video del equipo tiene logaritmo entre 3 y 4. En la comparación sale 4: un video tiene 10 000 veces las vistas del otro.","wrap":"Con logaritmos, los números enormes se comparan sin escribir tantos ceros.","steps":[{"title":"El video del equipo","coach":"En base diez, busca las dos potencias de diez que rodean la cantidad.","ex":{"type":"play","game":"lg-entre-dos","q":"El video del equipo tiene **4 000** vistas. Pon la ventana entre los dos enteros donde queda su logaritmo en base 10.","params":{"b":10,"x":4000,"max":5},"explain":"$10^3 = 1\\\\,000$ se queda corto y $10^4 = 10\\\\,000$ se pasa: $\\\\log 4\\\\,000$ está entre 3 y 4.","hint":"Multiplica por diez desde uno hasta pasarte de las vistas."},"hints":["Multiplica por diez desde uno hasta pasarte de las vistas.","Necesitas la última potencia de diez que se queda corta y la primera que se pasa."],"note":"1 000 < 4 000 < 10 000 → entre 3 y 4"},{"title":"Cuántas veces más","coach":"Dividir las vistas es restar los logaritmos.","ex":{"type":"play","game":"lg-tacha-factores","q":"Un video tiene **1 000 000** de vistas y otro **100**. Halla $\\\\log (1\\\\,000\\\\,000 \\\\div 100)$.","params":{"b":10,"m":6,"n":2,"max":10},"explain":"$\\\\log 1\\\\,000\\\\,000 - \\\\log 100 = 6 - 2 = 4$: el primero tiene $10^4 = 10\\\\,000$ veces más vistas.","hint":"Cuenta los dieces de cada número."},"hints":["Cuenta los dieces de cada número.","Cada diez de abajo tacha un diez de arriba."],"note":"6 − 2 = 4"}]},{"id":"gym-a-logaritmos-3","after":["ari-logaritmos-2"],"level":3,"title":"Todo con un solo dato","strategy":"Separar en factores","problem":"Sin calculadora hay que abrir un logaritmo largo y estimar otro con un solo dato.","answer":"El logaritmo se abre en 3 log 5 − log 2 + log 9, y log 80 vale cerca de 1.9.","wrap":"Las leyes convierten un número difícil en piezas conocidas.","steps":[{"title":"Abrir el logaritmo","coach":"Lee las operaciones de izquierda a derecha y aplica una ley a cada una.","ex":{"type":"play","game":"lg-expande","q":"Separa $\\\\log (5^3 \\\\div 2 \\\\cdot 9)$ con las tres leyes.","params":{"ex":"log (5³ ÷ 2 · 9)","t":["log 5","log 2","log 9"],"metas":["3","−","+"],"fichas":["3","−","+","×","5","÷"],"mira":["El exponente del 5 baja a multiplicar.","El 2 está dividiendo: su logaritmo se resta.","El 9 está multiplicando: su logaritmo se suma."],"ok":"Una ley por cada operación."},"explain":"$\\\\log(5^3 \\\\div 2 \\\\cdot 9) = 3 \\\\log 5 - \\\\log 2 + \\\\log 9$.","hint":"Mira qué número está elevado, cuál divide y cuál multiplica."},"hints":["Mira qué número está elevado, cuál divide y cuál multiplica.","La potencia baja, la división resta y la multiplicación suma."],"note":"la potencia baja, el cociente resta y el producto suma"},{"title":"Estimar en la regla","coach":"Rompe el número en un diez y varios doses.","ex":{"type":"play","game":"lg-regla-dato","q":"Con $\\\\log 2 \\\\approx 0.3$, pon la marca donde queda $\\\\log 80$.","params":{"x":80,"d":19,"saltos":[[10,"×10"],[3,"×2"],[3,"×2"],[3,"×2"]],"trampas":{"9":"Ahí cae el 8: falta el factor 10.","16":"Ahí cae el 40: en 80 hay un factor 2 más."}},"explain":"$80 = 10 \\\\cdot 2^3$: $\\\\log 80 \\\\approx 1 + 3 \\\\cdot 0.3 = 1.9$.","hint":"Escribe 80 como diez por un número, y ese número como doses."},"hints":["Escribe 80 como diez por un número, y ese número como doses.","El diez salta una unidad entera y cada dos salta tres décimas."],"note":"1 + 0.3 + 0.3 + 0.3 = 1.9"}]},{"id":"gym-a-logaritmos-4","after":["ari-logaritmos-2","ari-logaritmos-3"],"level":3,"title":"El candado de tres números","strategy":"Una capa a la vez","problem":"Un candado pide tres números y cada uno está escondido en una cuenta.","answer":"El candado abre con 3, 128 y 51.","wrap":"Una cuenta larga son varias cortas hechas en orden.","steps":[{"title":"El primer número","coach":"Empieza por lo más escondido y avanza hacia afuera.","ex":{"type":"play","game":"lg-dentro-primero","q":"¿Cuánto vale $\\\\sqrt{\\\\log_2 (256 \\\\cdot 2)}$?","params":{"capas":[["√ ( … )","3"],["log₂ ( … )","9"],["256 · 2","512"]],"r":3,"max":15,"trampas":{"9":"Ese es el logaritmo: todavía falta la raíz."}},"explain":"$256 \\\\cdot 2 = 512$, $\\\\log_2 512 = 9$ y $\\\\sqrt9 = 3$.","hint":"Haz primero la multiplicación de adentro."},"hints":["Haz primero la multiplicación de adentro.","Después del logaritmo todavía queda una raíz."],"note":"√9 = 3"},{"title":"El segundo número","coach":"Calcula lo conocido y deshaz el logaritmo que falta.","ex":{"type":"play","game":"lg-hueco-justo","q":"Escoge el número del hueco para que $\\\\log_2 \\\\square + \\\\sqrt[3]{125}$ valga **12**.","params":{"f":"log2","opciones":[4,8,16,32,64,128,256],"k":["∛125",5],"op":"+","T":12},"explain":"$\\\\sqrt[3]{125} = 5$, así que $\\\\log_2 \\\\square = 12 - 5 = 7$ y el número es $2^7 = 128$.","hint":"Halla la raíz cúbica y mira cuánto le falta para la meta."},"hints":["Halla la raíz cúbica y mira cuánto le falta para la meta.","Cuando sepas cuánto vale el logaritmo, duplica desde 1 esa cantidad de veces."],"note":"2⁷ = 128"},{"title":"El tercer número","coach":"Primero las tres piezas, después el producto y al final la suma.","ex":{"type":"play","game":"lg-capas","q":"Resuelve $\\\\sqrt{121} + \\\\log_3 243 \\\\cdot 2^3$ por capas.","params":{"partes":["√121","log₃ 243","2³"],"metas":["11","5","8","40","51"],"fichas":["11","5","8","40","51","128","81"],"mira":["La raíz de 121 es el número que por sí mismo da 121.","Pregunta a qué exponente va el 3 para dar 243.","2³ son tres factores de 2.","Multiplica el logaritmo por la potencia.","Suma la raíz con el producto."],"ok":"Cada capa en su orden."},"explain":"$11 + 5 \\\\cdot 8 = 11 + 40 = 51$.","hint":"Resuelve la raíz, el logaritmo y la potencia por separado."},"hints":["Resuelve la raíz, el logaritmo y la potencia por separado.","La suma se hace de última, cuando el producto ya está listo."],"note":"11 + 40 = 51"}]},{"id":"gym-a-potencias-3","after":["alg-21a","alg-21b"],"level":2,"title":"La bodega de tornillos","strategy":"Mismas piezas, otro empaque","problem":"Una ferretería empaca tornillos en cajas dentro de cajas y quiere contarlos con potencias.","answer":"729 es 3 a la 6 y 9 a la 3; la estantería se arma, por ejemplo, con 4, 3 y 2.","wrap":"Una potencia cuenta factores: cambiar el empaque cambia el exponente.","steps":[{"title":"Dos maneras de empacar","coach":"El mismo número se puede escribir con factores pequeños o grandes.","ex":{"type":"play","game":"misma-potencia","q":"En la bodega hay **729** tornillos. Escríbelos como potencia de **3** y como potencia de **9**.","params":{"meta":729,"bases":[3,9],"max":8},"explain":"$729 = 3^6 = 9^3$: cada factor 9 son dos factores 3.","hint":"Multiplica cada base una y otra vez hasta llegar a la cantidad."},"hints":["Multiplica cada base una y otra vez hasta llegar a la cantidad.","Cada caja grande de nueve vale por dos factores pequeños."],"note":"cada nueve son dos treses"},{"title":"La estantería","coach":"Un grupo repetido multiplica exponentes; juntar potencias los suma.","ex":{"type":"play","game":"exponentes-justos","q":"Pon tres tarjetas distintas para que $(3^{\\\\square})^{\\\\square} \\\\cdot 3^{\\\\square}$ dé $3^{14}$.","params":{"base":3,"cartas":[2,3,4,5],"meta":14},"explain":"Por ejemplo, $(3^4)^3 \\\\cdot 3^2 = 3^{12} \\\\cdot 3^2 = 3^{14}$.","hint":"Los dos primeros huecos se multiplican y el tercero se suma."},"hints":["Los dos primeros huecos se multiplican y el tercero se suma.","Prueba un producto cercano a la meta y completa con la tarjeta que sobra."],"note":"se multiplican dos tarjetas y se suma la tercera: 4 · 3 + 2 = 14"}]},{"id":"gym-a-potencias-4","after":["alg-22a","alg-22b"],"level":3,"title":"La terraza cuadrada","strategy":"Del área al lado","problem":"Un maestro de obra enchapa una terraza y necesita medir lados a partir de áreas.","answer":"14 baldosas por lado, 21 m la ampliación y cerca de 8.4 m la jardinera.","wrap":"La raíz convierte un área en un lado.","steps":[{"title":"El enchape","coach":"El lado es el número que multiplicado por sí mismo da el total.","ex":{"type":"play","game":"patio-cuadrado","q":"Con **196** baldosas se arma un cuadrado sin que sobre ninguna. ¿Cuántas van por lado?","params":{"n":196,"max":18,"et":"baldosas"},"explain":"$14 \\\\cdot 14 = 196$, así que $\\\\sqrt{196} = 14$.","hint":"Prueba con diez por lado y mira cuántas faltan."},"hints":["Prueba con diez por lado y mira cuántas faltan.","La última cifra de 196 limita en qué puede terminar el lado."],"note":"√196 = 14"},{"title":"La ampliación","coach":"Si el área crece unas veces, el lado crece la raíz de esas veces.","ex":{"type":"play","game":"cuadrado-justo","q":"Un cuadrado mide **7 m** de lado. La ampliación debe tener **9 veces** su área. Mueve el lado nuevo.","params":{"veces":9,"max":8,"lado":7},"explain":"El lado se multiplica por $\\\\sqrt9 = 3$: $7 \\\\cdot 3 = 21$ m, y $21^2 = 441 = 9 \\\\cdot 49$.","hint":"No multipliques el lado por las veces del área."},"hints":["No multipliques el lado por las veces del área.","Piensa en el número que al cuadrado da nueve y úsalo en el lado."],"note":"7 · 3 = 21"},{"title":"El lado de la jardinera","coach":"Una raíz que no es exacta se encierra entre dos enteros y se afina.","ex":{"type":"play","game":"raiz-bandera","q":"Una jardinera cuadrada tiene **70 m²**. Marca en la recta cuánto mide su lado, en décimas.","params":{"n":70,"min":6,"max":10,"tol":0.06},"explain":"$8^2 = 64$ y $9^2 = 81$; $8.4^2 = 70.56$ es lo más cercano: $\\\\sqrt{70} \\\\approx 8.4$.","hint":"Busca entre qué cuadrados exactos queda 70."},"hints":["Busca entre qué cuadrados exactos queda 70.","Está más cerca de uno de esos dos cuadrados: afina hacia ese lado probando décimas."],"note":"√70 ≈ 8.4"}]},{"id":"gym-a-medidas-1","after":["ari-medidas-1","ari-medidas-2"],"level":2,"title":"La pecera del salón","strategy":"Un litro, un decímetro cúbico y un kilo","problem":"Una pecera tiene el fondo de 5 dm por 3 dm y debe quedar con 60 L. El agua se lleva en baldes, y un litro de agua tiene 1 kg de masa.","answer":"El agua sube 4 dm y hacen falta 12 baldes.","wrap":"En decímetros el volumen da litros, y cada litro de agua pesa un kilo.","steps":[{"title":"La altura del agua","coach":"Cada decímetro de altura es una capa. Mira cuántos litros trae una sola.","ex":{"type":"play","game":"md-tanque-litros","q":"El fondo mide **5 dm por 3 dm**. Sube el agua hasta que haya **60 L**.","params":{"a":5,"b":3,"litros":60,"max":8},"explain":"$5 \\\\cdot 3 = 15$ L por capa y $60 \\\\div 15 = 4$ dm.","hint":"Calcula los litros de una capa de un decímetro."},"hints":["Calcula los litros de una capa de un decímetro.","Reparte los litros pedidos en capas iguales."],"note":"60 ÷ 15 litros por capa = 4"},{"title":"Los baldes","coach":"Primero piensa la masa de toda el agua y escríbela en gramos, como los baldes.","ex":{"type":"play","game":"md-balanza-bolsas","q":"Los 60 L de agua tienen **60 kg** de masa. Pon baldes de agua de **5 kg** hasta equilibrar.","params":{"total":60000,"bolsa":5000,"max":15,"et":"60 kg","cada":"5 kg","que":"toda el agua","uno":"balde"},"explain":"$60 \\\\div 5 = 12$ baldes.","hint":"La masa total y la de un balde ya están en kilos."},"hints":["La masa total y la de un balde ya están en kilos.","Mira cuántas veces cabe la masa de un balde en el total."],"note":"60 kg ÷ 5 kg por balde = 12"}]},{"id":"gym-a-medidas-2","after":["ari-medidas-1","ari-medidas-3"],"level":2,"title":"La caminata al mirador","strategy":"Convierte, reparte y suma","problem":"Un grupo camina 8 000 metros hasta un mirador. Anda dos horas a ritmo parejo y además descansa 25 minutos.","answer":"Son 8 km, a 4 km por hora, y llegan a las 11:15.","wrap":"Primero una sola unidad; luego se reparte y se suma el tiempo de 60 en 60.","steps":[{"title":"En kilómetros","coach":"Del metro al kilómetro se suben tres escalones de la tabla.","ex":{"type":"play","game":"md-tabla-punto","q":"En la tabla están los **8 000 m** del camino. Corre el punto para leerlos en **kilómetros**.","params":{"n":"8000","de":"m","a":"km","us":["km","hm","dam","m","dm","cm","mm"]},"explain":"$8\\\\,000 \\\\div 1\\\\,000 = 8$ km.","hint":"El punto va justo después de la columna del kilómetro."},"hints":["El punto va justo después de la columna del kilómetro.","Mil metros forman un kilómetro."],"note":"8 000 m ÷ 1 000 = 8"},{"title":"El ritmo","coach":"La distancia se reparte por igual entre las horas caminadas.","ex":{"type":"play","game":"md-rapidez-hora","q":"Caminan **8 km** en **2 horas**. ¿Cuántos kilómetros hacen en cada hora?","params":{"d":8,"t":2,"max":12},"explain":"$8 \\\\div 2 = 4$ km/h.","hint":"Divide la distancia entre el tiempo."},"hints":["Divide la distancia entre el tiempo.","Las dos horas avanzan exactamente lo mismo."],"note":"distancia ÷ tiempo = 4"},{"title":"La llegada","coach":"Al tiempo de caminar súmale el descanso antes de mirar la hora.","ex":{"type":"play","game":"md-linea-llegada","q":"Salen a las **8:50**, caminan 2 h y descansan 25 min. Pon la bandera en la hora de llegada.","params":{"sale":530,"dura":[2,25],"desde":480,"hasta":780},"explain":"$8{:}50 + 2$ h son las $10{:}50$; con 25 minutos más, las $11{:}15$.","hint":"Suma primero las horas completas."},"hints":["Suma primero las horas completas.","Después avanza hasta la hora en punto y pon el resto de los minutos."],"note":"10:50 y 25 minutos más → las once y cuarto"}]},{"id":"gym-a-medidas-3","after":["ari-medidas-2","ari-medidas-1"],"level":3,"title":"La huerta de la vereda","strategy":"Del terreno al agua","problem":"Una huerta ocupa una hectárea y tiene 40 m de ancho. En cada riego, cada metro cuadrado recibe 2 litros de agua.","answer":"La huerta mide 250 m de largo y tres riegos gastan 60 m³.","wrap":"El área dice cuántas veces se repite el gasto; mil litros son un metro cúbico.","steps":[{"title":"El largo","coach":"Escribe la hectárea en metros cuadrados y repártela entre el ancho.","ex":{"type":"play","game":"md-hectarea","q":"La huerta tiene **40 m** de ancho. Estira su largo hasta completar **una hectárea**.","params":{"ancho":40,"max":300,"paso":10},"explain":"$10\\\\,000 \\\\div 40 = 250$ m.","hint":"Una hectárea es el área de un cuadrado de cien metros de lado."},"hints":["Una hectárea es el área de un cuadrado de cien metros de lado.","Largo por ancho debe dar toda el área."],"note":"10 000 ÷ 40 = 250"},{"title":"El agua","coach":"Multiplica el área por los litros de cada metro y después sube de litros a metros cúbicos.","ex":{"type":"play","game":"convierte-unidades","q":"Cada metro cuadrado recibe **2 L**. Completa el agua de la huerta.","params":{"et":["Litros en un riego","Eso mismo en m³","Tres riegos, en m³"],"metas":["20 000 L","20 m³","60 m³"],"fichas":["20 000 L","20 m³","60 m³","2 000 L","200 m³","6 m³"],"mira":["Son diez mil metros cuadrados y cada uno recibe dos litros.","Mil litros hacen un metro cúbico.","Es el agua de un riego, tres veces."],"trampas":{},"ok":"Área por litros, y de mil en mil hasta metros cúbicos."},"explain":"$10\\\\,000 \\\\cdot 2 = 20\\\\,000$ L, que son $20$ m³; tres riegos son $60$ m³.","hint":"La huerta entera tiene diez mil metros cuadrados."},"hints":["La huerta entera tiene diez mil metros cuadrados.","Para pasar de litros a metros cúbicos divide entre mil."],"note":"20 m³ por riego, por tres = 60"}]},{"id":"gym-a-medidas-4","after":["ari-medidas-3","ari-medidas-1"],"level":3,"title":"El domicilio en moto","strategy":"Una sola unidad para todo","problem":"Una moto de reparto va a 54 km/h en un tramo recto y mantiene ese ritmo. Hay que saber distancias y tiempos cortos.","answer":"15 m/s: 300 m en 20 s, 600 m en 40 s y 2.7 km en 3 min.","wrap":"Con todo en metros y segundos, la cuenta es una sola multiplicación o división.","steps":[{"title":"En metros por segundo","coach":"Cambia por separado los kilómetros a metros y la hora a segundos.","ex":{"type":"play","game":"md-puente-vel","q":"Pasa los **54 km/h** de la moto a metros por segundo.","params":{"v":54,"metas":["54 000","3 600","15"],"fichas":["54 000","3 600","15","5 400","60","194"],"mira":["Cada kilómetro tiene mil metros.","Una hora son 60 minutos de 60 segundos.","Reparte los metros entre los segundos."],"trampas":{"2:194":"Se multiplicó por 3.6: para llegar a m/s se divide."},"ok":"Ya sabes cuántos metros avanza en cada segundo."},"explain":"$54\\\\,000 \\\\div 3\\\\,600 = 15$ m/s.","hint":"Halla los metros y los segundos de una hora de viaje."},"hints":["Halla los metros y los segundos de una hora de viaje.","Divide los metros entre los segundos."],"note":"54 000 ÷ 3 600 = 15"},{"title":"Distancias y tiempos","coach":"Usa los metros por segundo: para la distancia se multiplica y para el tiempo se divide.","ex":{"type":"play","game":"md-lanza-carro","q":"La moto va a **15 m/s**. Responde cada tiro. Puedes fallar **una** vez.","params":{"tiros":[{"q":"En **20 segundos**, ¿cuántos **metros** avanza?","r":300,"paso":10,"max":400,"u":"m","c":"15 \\\\cdot 20 = 300 \\\\text{ m}"},{"q":"¿En cuántos **segundos** recorre **600 m**?","r":40,"paso":1,"max":60,"u":"s","c":"600 \\\\div 15 = 40 \\\\text{ s}"},{"q":"¿En cuántos **minutos** recorre **2.7 km**?","r":3,"paso":1,"max":10,"u":"min","c":"2\\\\,700 \\\\div 15 = 180 \\\\text{ s} = 3 \\\\text{ min}","e":{"5":"Pasa los kilómetros a metros, divide y cambia los segundos a minutos."}}]},"explain":"$15 \\\\cdot 20 = 300$ m, $600 \\\\div 15 = 40$ s y $2\\\\,700 \\\\div 15 = 180$ s, que son 3 minutos.","hint":"Distancia: lo de un segundo repetido. Tiempo: la distancia repartida."},"hints":["Distancia: lo de un segundo repetido. Tiempo: la distancia repartida.","En el último tiro cambia primero los kilómetros a metros."],"note":"180 segundos ÷ 60 = 3"}]},{"id":"gym-a-conjuntos-3","after":["alg-0a","alg-0c"],"level":2,"title":"Las balotas de la rifa","strategy":"Dos preguntas por elemento","problem":"En una rifa del barrio se separan balotas en dos grupos: las de número par y las de número mayor que 6.","answer":"En A − B queda solo la balota 4.","wrap":"Para la diferencia se parte de un conjunto y se quita lo que comparte con el otro.","steps":[{"title":"Cada balota en su sitio","coach":"A cada número hazle las dos preguntas antes de moverlo.","ex":{"type":"play","game":"ubica-cada","q":"Un círculo reúne los **pares** y el otro los **mayores que 6**. Arrastra cada balota a su zona.","params":{"a":"pares","b":"mayores que 6","els":[{"t":"3","z":3},{"t":"4","z":0},{"t":"9","z":2},{"t":"12","z":1}],"pr":"pregunta si es par y si pasa de seis."},"explain":"El 3 queda afuera, el 4 es solo par, el 9 solo pasa de 6 y el 12 cumple las dos cosas.","hint":"Un número que cumple las dos va donde los círculos se cruzan."},"hints":["Un número que cumple las dos va donde los círculos se cruzan.","El que no cumple ninguna también tiene lugar: fuera de los círculos."],"note":"cada balota en una sola zona"},{"title":"La diferencia","coach":"La diferencia empieza en el primer grupo y le quita lo que también esté en el segundo.","ex":{"type":"play","game":"pinta-operacion","q":"A son los pares y B los mayores que 6. Pinta en el dibujo la zona de **A − B**: la que usarías para premiar.","params":{"zonas":["a"],"mira":{"o":"Afuera no hay ningún elemento de A: la diferencia parte de A.","a":"Falta la parte de A que no toca a B.","i":"El cruce también está en B, y eso se quita.","b":"Esa zona es de B sin A: la diferencia parte de A."},"ok":"Solo la parte de A que no toca a B.","texto":"la zona de A que queda fuera de B"},"explain":"A − B es lo de A que no está en B. De las balotas movidas, solo la 4 es par sin pasar de 6.","hint":"Parte del círculo A y descarta lo que comparte."},"hints":["Parte del círculo A y descarta lo que comparte.","Una balota que cumple las dos cosas no entra en la diferencia."],"note":"lo de A sin lo de B: queda la balota 4"}]},{"id":"gym-a-conjuntos-4","after":["alg-0b","alg-0c"],"level":3,"title":"Los tres talleres","strategy":"Del centro hacia afuera","problem":"En una casa de la cultura, 20 personas van a danza, 18 a coro y 15 a teatro. Van a danza y coro 8; a danza y teatro 7; a coro y teatro 5; a los tres, 3.","answer":"11 van a dos talleres, 22 a uno solo y 36 a alguno.","wrap":"Cuando se llenan las zonas desde el centro, cualquier pregunta es una suma de zonas.","steps":[{"title":"Las zonas","coach":"Parte de quienes van a los tres. A cada pareja quítale ese centro y deja los totales para el final.","ex":{"type":"play","game":"tres-circulos","q":"Danza **20**, Coro **18**, Teatro **15**; en parejas **8**, **7** y **5**; los tres, **3**. Llena cada zona.","params":{"e":["Danza","Coro","Teatro"],"c":"3","metas":["5","4","2","8","8","6"],"fichas":["5","4","2","8","8","6","7","20","11"],"mira":["Los que van a danza y coro incluyen a los del centro.","Los que van a danza y teatro incluyen a los del centro.","Los que van a coro y teatro incluyen a los del centro.","A danza quítale las otras tres zonas de su círculo.","A coro quítale las otras tres zonas de su círculo.","A teatro quítale las otras tres zonas de su círculo."],"ok":"Cada persona quedó contada una sola vez."},"explain":"Parejas sin el centro: 5, 4 y 2. Solo danza $20 - 5 - 4 - 3 = 8$, solo coro 8 y solo teatro 6.","hint":"A cada pareja réstale los tres del centro."},"hints":["A cada pareja réstale los tres del centro.","Cada círculo suma su total: resta las tres zonas ya llenas."],"note":"del centro a las puntas: cada zona una vez"},{"title":"Las cuentas","coach":"Cada pregunta junta algunas zonas: decide cuáles antes de sumar.","ex":{"type":"play","game":"sube-union","q":"Usa tus zonas: parejas **5, 4, 2**; solos **8, 8, 6**; centro **3**. Responde cada tiro.","params":{"tiros":[{"q":"¿Cuántos van a exactamente dos talleres?","r":11,"c":"5 + 4 + 2","e":{"20":"Esas son las parejas con el centro incluido en cada una."}},{"q":"¿Cuántos van a exactamente un taller?","r":22,"c":"8 + 8 + 6"},{"q":"¿Cuántas personas van al menos a un taller?","r":36,"c":"22 + 11 + 3","e":{"33":"Quitaste las tres parejas completas: el centro quedó sin contar."}}]},"explain":"$5 + 4 + 2 = 11$, $8 + 8 + 6 = 22$ y $22 + 11 + 3 = 36$.","hint":"Exactamente dos son las zonas de dos círculos, sin la del centro."},"hints":["Exactamente dos son las zonas de dos círculos, sin la del centro.","Al menos uno es todo lo que está dentro de algún círculo."],"note":"solos, parejas y centro juntos = 36"}]}],"CONCEPTOS":{"razon-en-partes":{"title":"Una razón son partes iguales","scene":{"type":"barra","bars":[{"label":"razón 1 : 3 : 4","b":0,"segs":[{"w":0.125,"t":"1","c":"a"},{"w":0.375,"t":"3","c":"g"},{"w":0.5,"t":"4","c":"f"}]},{"label":"8 partes iguales de 60","b":1,"segs":[{"w":0.125,"t":"60","c":"mute","dim":1},{"w":0.125,"t":"60","c":"mute","dim":1},{"w":0.125,"t":"60","c":"mute","dim":1},{"w":0.125,"t":"60","c":"mute","dim":1},{"w":0.125,"t":"60","c":"mute","dim":1},{"w":0.125,"t":"60","c":"mute","dim":1},{"w":0.125,"t":"60","c":"mute","dim":1},{"w":0.125,"t":"60","c":"mute","dim":1}]},{"label":"cada cantidad","b":2,"segs":[{"w":0.125,"t":"60","c":"a"},{"w":0.375,"t":"180","c":"g"},{"w":0.5,"t":"240","c":"f"}]}]},"beats":["Una razón $1 : 3 : 4$ corta el total en $1 + 3 + 4 = 8$ partes iguales.","Cada parte vale el total entre 8: $480 \\\\div 8 = 60$.","Cada cantidad es su número de partes: 60, 180 y 240."]},"aumento-como-factor":{"title":"Un aumento es un factor","scene":{"type":"barra","bars":[{"label":"antes","b":0,"segs":[{"w":0.64,"t":"100 %","c":"a"}]},{"label":"se le suma su cuarta parte","b":1,"segs":[{"w":0.64,"t":"100 %","c":"a"},{"w":0.16,"t":"+25 %","c":"g"}]},{"label":"después","b":2,"segs":[{"w":0.8,"t":"125 %  →  × 1.25","c":"ok"}]}]},"beats":["El valor de antes es siempre el 100 %.","Aumentar un 25 % es agregarle su cuarta parte.","Queda el 125 %: multiplicar por 1.25. Un descuento del 25 % sería por 0.75."]},"inversa-constante":{"title":"Obreros por días no cambia","scene":{"type":"pasos","lines":["6 obreros · 20 días = 120","menos días  →  más obreros","120 ÷ 12 días = 10 obreros"]},"beats":["El trabajo que falta se mide en obreros por días: ese producto no cambia.","Si el plazo se acorta, el mismo trabajo se reparte entre más obreros.","Divide el trabajo entre los días que quedan."]},"alcance":{"title":"Alcanzar es cerrar la ventaja","scene":{"type":"recta","min":0,"max":270,"ticks":[0,90,180,270],"dots":[{"v":0,"t":"carro","c":"a","b":0},{"v":90,"t":"bus","c":"g","b":0},{"v":270,"t":"km 270","c":"ok","b":2}],"hops":[{"from":0,"to":90,"t":"carro +90","c":"a","b":1},{"from":90,"to":150,"t":"bus +60","c":"g","b":1}]},"beats":["Cuando el carro arranca, el bus ya lleva 90 km de ventaja.","Cada hora el carro avanza 90 y el bus 60: la ventaja se achica 30 km.","La ventaja de 90 se acaba en $90 \\\\div 30 = 3$ horas, en el kilómetro 270."]},"trabajo-por-hora":{"title":"Se suma lo que hacen por hora","scene":{"type":"barra","bars":[{"label":"el muro completo","b":0,"segs":[{"w":1,"t":"1 muro","c":"mute","dim":1}]},{"label":"en una hora","b":1,"segs":[{"w":0.2,"t":"Ana","c":"a"},{"w":0.05,"t":"","c":"g"},{"w":0.75,"t":"","c":"mute","dim":1}]},{"label":"juntos","b":2,"segs":[{"w":0.25,"t":"1/4 por hora","c":"ok"}]}]},"beats":["No se suman los tiempos: se suma lo que hace cada uno en una hora.","Si Ana tarda 5 horas y Beto 20, en una hora Ana pinta $\\\\tfrac15$ y Beto $\\\\tfrac{1}{20}$.","Juntos pintan $\\\\tfrac15 + \\\\tfrac{1}{20} = \\\\tfrac14$ del muro cada hora: 4 horas."]},"cambios-en-cadena":{"title":"Dos cambios seguidos","scene":{"type":"barra","bars":[{"label":"precio inicial","b":0,"segs":[{"w":0.66,"t":"100","c":"a"}]},{"label":"sube el 20 % de 100","b":1,"segs":[{"w":0.792,"t":"120","c":"g"}]},{"label":"baja el 20 % de 120","b":2,"segs":[{"w":0.634,"t":"96","c":"ok"},{"w":0.158,"t":"−24","c":"bad","dim":1}]}]},"beats":["Empieza con 100: así los porcentajes se leen directo.","El aumento del 20 % se calcula sobre 100: sube a 120.","El descuento del 20 % se calcula sobre 120: baja 24, no 20. Queda en 96."]},"deshacer-porcentaje":{"title":"Deshacer un porcentaje","scene":{"type":"pasos","lines":["precio · 0.70 = 70","se deshace dividiendo","70 ÷ 0.70 = 100"]},"beats":["Quitar el 30 % fue multiplicar el precio por 0.70.","Para volver atrás se hace la operación contraria: dividir entre el mismo factor.","Sumarle el 30 % al precio final no sirve: ese 30 % era de otro número."]},"todo-con-una-x":{"title":"Todo con una sola x","scene":{"type":"barra","bars":[{"label":"Lina","b":0,"segs":[{"w":0.3,"t":"x","c":"a"}]},{"label":"Sara: 4 más","b":1,"segs":[{"w":0.3,"t":"x","c":"a"},{"w":0.12,"t":"4","c":"g"}]},{"label":"Eva: el doble","b":2,"segs":[{"w":0.3,"t":"x","c":"a"},{"w":0.3,"t":"x","c":"a"}]}]},"beats":["Elige como $x$ la cantidad de la que dependen las demás: la edad de Lina.","Sara tiene 4 más: su barra es $x + 4$.","Eva tiene el doble: $2x$. Las tres barras juntas suman 48."]},"edades-tiempo":{"title":"Edades: hoy y después","scene":{"type":"tabla","hw":52,"cols":["hoy","después"],"rows":["hijo","madre"],"cells":[[{"t":"x","b":0},{"t":"x + 12","b":1}],[{"t":"3x","b":0},{"t":"3x + 12","b":1}]],"hl":[{"r":0,"c":1,"rs":2,"col":"ok","b":2}],"foot":{"t":"3x + 12 = 2(x + 12)","b":2}},"beats":["Hoy: el hijo tiene $x$ años y la madre, el triple.","El tiempo pasa igual para los dos: a cada edad se le suman 12.","La condición del futuro se escribe con las edades del futuro."]},"eliminar":{"title":"Restar para eliminar","scene":{"type":"pasos","lines":["3 panes + 2 jugos = 12","1 pan + 2 jugos = 8","se restan: 2 panes = 4"]},"beats":["Dos recibos con las mismas cosas, en cantidades distintas.","Los dos recibos tienen la misma cantidad de jugos.","Al restar los recibos, los jugos desaparecen y queda una sola incógnita."]},"porcentaje-por-pedazos":{"title":"Un porcentaje por pedazos","scene":{"type":"barra","bars":[{"label":"40 personas","b":0,"segs":[{"w":1,"t":"100 %  →  40","c":"a"}]},{"label":"la décima parte","b":1,"segs":[{"w":0.1,"t":"4","c":"g"},{"w":0.1,"t":"4","c":"g"},{"w":0.1,"t":"4","c":"g"},{"w":0.05,"t":"2","c":"f","b":2}]},{"label":"30 % + 5 %","b":3,"segs":[{"w":0.35,"t":"35 %  →  14","c":"ok"}]}]},"beats":["El 100 % son las 40 personas.","El 10 % es la décima parte: 4. Tres pedazos de esos son el 30 %.","El 5 % es la mitad del 10 %: 2 personas.","$35\\\\,\\\\% = 30\\\\,\\\\% + 5\\\\,\\\\%$: $12 + 2 = 14$ personas."]},"complemento":{"title":"Al menos uno, por resta","scene":{"type":"barra","bars":[{"label":"todos los casos","b":0,"segs":[{"w":1,"t":"todos","c":"a"}]},{"label":"los que NO sirven","b":1,"segs":[{"w":0.3,"t":"ninguno","c":"bad"},{"w":0.7,"t":"","c":"mute","dim":1}]},{"label":"los que sirven","b":2,"segs":[{"w":0.3,"t":"","c":"mute","dim":1},{"w":0.7,"t":"todos − ninguno","c":"ok"}]}]},"beats":["Contar «al menos uno» caso por caso es largo: hay muchos casos.","Lo contrario es un solo caso fácil: «ninguno».","Al menos uno = todos menos ninguno."]},"repetidas-dividen":{"title":"Las letras repetidas dividen","scene":{"type":"pasos","lines":["A₁ A₂  =  A₂ A₁","cada palabra se contó 2! veces","n! ÷ repeticiones"]},"beats":["Si las letras repetidas fueran distintas, cada palabra saldría varias veces.","Dos letras iguales se cambian entre sí de $2!$ maneras sin que la palabra cambie.","Por eso se divide $n!$ entre el factorial de cada repetición."]},"fraccion-del-resto":{"title":"Una fracción de lo que queda","scene":{"type":"barra","bars":[{"label":"la prima completa","b":0,"segs":[{"w":1,"t":"1","c":"a"}]},{"label":"gasta 1/5 del total","b":1,"segs":[{"w":0.2,"t":"1/5","c":"bad","dim":1},{"w":0.8,"t":"queda 4/5","c":"a"}]},{"label":"gasta 1/2 de lo que queda","b":2,"segs":[{"w":0.2,"t":"","c":"mute","dim":1},{"w":0.4,"t":"1/2 del resto","c":"bad","dim":1},{"w":0.4,"t":"2/5","c":"ok"}]}]},"beats":["La barra completa es la prima.","El primer gasto se quita del total: quedan $\\\\tfrac45$.","El segundo gasto es una fracción de lo que queda, no del total: sobrevive $\\\\tfrac12$ de $\\\\tfrac45$, que es $\\\\tfrac25$."]},"promedio-suma":{"title":"Todo promedio esconde una suma","scene":{"type":"pasos","lines":["promedio · cantidad = suma","3.7 · 5 = 18.5","falta: 18.5 − 14 = 4.5"]},"beats":["Todo promedio esconde una suma: el promedio por la cantidad de datos.","Para el promedio que se quiere, calcula la suma que hace falta.","El dato que falta es esa suma menos lo que ya se lleva."]},"mezcla-valor":{"title":"En una mezcla se suman valores","scene":{"type":"pasos","lines":["valor = kilos · precio",{"t":"12x + 8(20 − x) = 9 · 20","s":15},"se suman valores, no precios"]},"beats":["Cada café aporta su valor: sus kilos por su precio.","El valor de la mezcla es la suma de los dos valores.","Nunca se promedian los precios sin mirar los kilos de cada uno."]},"contar-contrario":{"title":"Contar lo contrario","scene":{"type":"pasos","lines":[{"t":"todos los resultados, igual de probables","s":13},{"t":"si lo contrario es más corto, cuéntalo","s":13},"P = 1 − P(lo contrario)"]},"beats":["Primero el total de resultados, todos igual de probables.","A veces lo que NO sirve es una lista mucho más corta.","La probabilidad buscada es 1 menos la de lo contrario."]}},"PI_SIMULACROS":[]}'));
