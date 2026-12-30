// Aritmética · «Potenciación y radicación» (spec 2026-12-03-aritmetica-revision): el mundo heredado de Álgebra rehecho al
// estándar de los mundos propios. Mismos ids, títulos, videos y evaluación (exam-alg-3); ocho ejercicios dibujados por
// lección, todos distintos y el último en movimiento. Números y contextos propios.
(() => {
  const { leccion, x, guion } = ARI;

  const l1 = leccion('alg-21a', 'Potencias y exponentes', guion(
    ['Multiplicar repetido', 'Una potencia abrevia una multiplicación de factores iguales: $5^3 = 5 \\cdot 5 \\cdot 5 = 125$. La base es el factor y el exponente cuenta cuántas veces se repite.'],
    ['Cuadrados y cubos', 'Un cuadrado de lado 6 tiene $6^2 = 36$ baldosas; un cubo de arista 3 tiene $3^3 = 27$ cubitos. Por eso se dice «al cuadrado» y «al cubo».'],
    ['El signo y los paréntesis', '$(-2)^4 = 16$ porque el exponente toca al $-2$; en cambio $-2^4 = -16$, porque el exponente toca solo al 2.'],
    ['Exponente 1 y 0', 'Bajando la escalera de potencias se divide entre la base: $2^1 = 2$ y $2^0 = 1$. Todo número distinto de cero elevado a 0 da 1.'],
    ['Exponente negativo', 'Seguir bajando da recíprocos: $2^{-1} = \\tfrac12$, $2^{-2} = \\tfrac14$, $2^{-3} = \\tfrac18$. Negativo no significa resultado negativo.']), [
    x('pt-doblar', 'Una hoja de papel se dobla por la mitad una y otra vez. ¿Cuántos **dobleces** hacen falta para que tenga **64** capas?', { capas: 64, max: 8 },
      'Cada doblez duplica las capas: 2, 4, 8, 16, 32 y 64. Son 6 dobleces, porque $2^6 = 64$.',
      'Empieza con una capa y multiplica por 2 en cada doblez. Cuenta cuántas veces multiplicaste hasta llegar a las capas pedidas.'),
    x('pt-base-exp', 'En una bodega hay **4** estantes; en cada estante, **4** cajas; en cada caja, **4** paquetes de café. Escribe el total de paquetes como potencia: arrastra la **base**, el **exponente** y el **total**.', {
      k: 4, n: 3, et: ['estantes', 'cajas', 'paquetes'], metas: ['4', '3', '64'], fichas: ['4', '3', '64', '12', '7', '81'],
      mira: ['La base es el número que se repite en cada nivel: cuántos caben en cada lugar.', 'El exponente cuenta los niveles: estantes, cajas y paquetes.', 'Multiplica la base por sí misma tantas veces como diga el exponente.'],
      trampas: { '2:12': 'Eso es 4 · 3: el exponente no multiplica a la base, dice cuántas veces se repite.', '2:81': '81 es 3⁴: base y exponente quedaron al revés.', '2:7': '7 es 4 + 3: una potencia multiplica, no suma.' }, ok: 'Tres niveles de 4: 4 · 4 · 4 = 4³ = 64.' },
      'En cada nivel se repite el 4 y hay tres niveles: $4^3 = 4 \\cdot 4 \\cdot 4 = 64$ paquetes.',
      'Recorre la bodega de afuera hacia adentro: el número que se repite es la base y cuántas veces aparece es el exponente.'),
    x('pt-lado-area-vol', 'Un patio cuadrado mide **7** baldosas de lado y una caja cúbica tiene **5** cubitos por arista. Arrastra cuántas **baldosas** cubren el patio y cuántos **cubitos** llenan la caja.', {
      a: 7, b: 5, metas: ['49', '125'], fichas: ['49', '125', '14', '15', '25', '35'],
      mira: ['El área de un cuadrado es lado por lado: 7 · 7.', 'El volumen de un cubo es arista por arista por arista: 5 · 5 · 5.'],
      trampas: { '0:14': '14 es 7 · 2: el cuadrado de 7 es 7 · 7.', '1:15': '15 es 5 · 3: el cubo de 5 es 5 · 5 · 5.', '1:25': '25 cubitos es solo una capa: el cubo tiene 5 capas.' }, ok: 'Área: 7² = 49. Volumen: 5³ = 125.' },
      'El patio tiene 7 filas de 7: $7^2 = 49$ baldosas. La caja tiene 5 capas de $5 \\cdot 5 = 25$: $5^3 = 125$ cubitos.',
      'Un cuadrado repite el lado dos veces como factor; un cubo, tres veces. No multipliques el lado por 2 ni por 3.'),
    x('pt-signo', 'Mira bien dónde están los paréntesis. Arrastra el **valor** de cada potencia.', {
      filas: [{ e: '(−3)⁴', x: '(−3)(−3)(−3)(−3)' }, { e: '−3⁴', x: '−(3 · 3 · 3 · 3)' }, { e: '(−2)⁵', x: 'cinco factores −2' }, { e: '−5²', x: '−(5 · 5)' }],
      metas: ['81', '−81', '−32', '−25'], fichas: ['81', '−81', '−32', '−25', '32', '25'],
      mira: ['Con paréntesis, el −3 entero se multiplica cuatro veces: los signos se cancelan de dos en dos.', 'Sin paréntesis, el exponente toca solo al 3 y el menos queda afuera.', 'Cinco factores negativos: cuenta si los signos menos son pares o impares.', 'El menos está afuera: primero 5 · 5 y después el signo.'],
      trampas: { '1:81': 'Sin paréntesis el exponente toca solo al 3; el signo menos queda afuera.', '2:32': 'Cinco factores negativos: un número impar de signos menos da negativo.', '3:25': 'El menos no está dentro del paréntesis: primero 5², después el signo.' }, ok: 'Con paréntesis se eleva el negativo; sin paréntesis, solo el número.' },
      '$(-3)^4 = 81$ (cuatro signos menos se cancelan), $-3^4 = -81$, $(-2)^5 = -32$ (cinco signos, queda uno) y $-5^2 = -25$.',
      'Pregúntate a quién toca el exponente: si el menos está dentro del paréntesis, también se repite; si está afuera, se pone al final.'),
    x('pt-escalera', 'En esta escalera, cada escalón hacia abajo **divide entre 3**. Lleva el ascensor al escalón que vale $\\tfrac{1}{9}$.', { b: 3, hi: 4, lo: -3, meta: -2, pide: '1/9' },
      'Bajando: $3^1 = 3$, $3^0 = 1$, $3^{-1} = \\tfrac13$ y $3^{-2} = \\tfrac19$. El escalón es el de exponente $-2$.',
      'Desde el escalón que vale 3, sigue dividiendo entre 3 un escalón a la vez y mira qué exponente tiene cada uno.'),
    x('pt-recorte', 'Una cinta de **1 m** se corta en pedazos iguales. Elige en cuántos pedazos hay que cortarla para que **un** pedazo mida $2^{-4}$ m.', { b: 2, e: 4, max: 20, cosa: 'cinta' },
      '$2^{-4} = \\tfrac{1}{2^4} = \\tfrac{1}{16}$: la cinta se corta en 16 pedazos iguales y uno de ellos mide $2^{-4}$ m.',
      'Un exponente negativo pide el recíproco: calcula primero la potencia con el exponente positivo y pon ese número abajo.'),
    x('pt-valen-igual', 'Toca **todas** las potencias que valen **1**.', { meta: 1, fichas: [
      { t: '7⁰', v: 1 }, { t: '1⁸', v: 1 }, { t: '(−1)⁶', v: 1 }, { t: '(−1)⁵', v: -1 }, { t: '−1⁴', v: -1 }, { t: '0³', v: 0 }, { t: '10⁰', v: 1 }, { t: '5¹', v: 5 }, { t: '6⁰', v: 1 }] },
      'Valen 1: $7^0$, $10^0$ y $6^0$ (exponente 0), $1^8$ y $(-1)^6$ (seis signos menos se cancelan). En cambio $(-1)^5 = -1$, $-1^4 = -1$, $0^3 = 0$ y $5^1 = 5$.',
      'Recuerda qué hace el exponente 0, qué hace el exponente 1 y cuenta los signos menos cuando hay paréntesis.'),
    x('pt-arbol-tiro', 'El árbol se ramifica: cada rama se abre en ramas nuevas en cada nivel. Estira hasta las **frutas** justas para dejar **una en cada punta**. Puedes fallar **una** vez.', { tiros: [
      { q: 'Cada rama se abre en **2** y el árbol tiene **5** niveles.', k: 2, n: 5, c: '2^{5} = 32' },
      { q: 'Cada rama se abre en **3** y el árbol tiene **3** niveles.', k: 3, n: 3, c: '3^{3} = 27' },
      { q: 'Cada rama se abre en **6** y el árbol tiene **2** niveles.', k: 6, n: 2, c: '6^{2} = 36' }] },
      'Las puntas se multiplican en cada nivel: $2^5 = 32$, $3^3 = 27$ y $6^2 = 36$.',
      'En cada nivel las puntas se multiplican por el número de ramas: la base es ese número y el exponente, los niveles.'),
  ]);

  const l2 = leccion('alg-21b', 'Leyes de los exponentes', guion(
    ['Producto de igual base', 'Juntar factores suma los exponentes: $7^2 \\cdot 7^3 = 7^5$, porque son $2 + 3$ sietes.'],
    ['Cociente de igual base', 'Dividir cancela factores: $\\tfrac{6^5}{6^2} = 6^3$. Si se cancelan todos queda $6^0 = 1$; si sobran abajo, el exponente queda negativo.'],
    ['Potencia de potencia', '$(5^2)^3$ son tres paquetes de dos cincos: $5^{2 \\cdot 3} = 5^6$.'],
    ['Producto y cociente', 'El exponente reparte entre factores: $(3a)^2 = 9a^2$ y $\\left(\\tfrac{2}{7}\\right)^2 = \\tfrac{4}{49}$.'],
    ['Errores comunes', '$2^3 \\cdot 2^4$ no es $4^7$ y $(a + b)^2$ no es $a^2 + b^2$: le faltan los dos rectángulos $2ab$.']), [
    x('pt-tren', 'Completa el tren de factores: $x^4 \\cdot x^{\\square} = x^{12}$. Mueve el **exponente** del segundo vagón.', { b: 'x', a: 4, m: 12, max: 14 },
      'Al juntar factores de igual base los exponentes se suman: $4 + 8 = 12$, así que $x^4 \\cdot x^8 = x^{12}$.',
      'El primer tren ya trae algunos factores x. Piensa cuántos más se necesitan para completar los de la meta.'),
    x('pt-cociente', 'Cancela factores iguales arriba y abajo. Arrastra el **exponente** que queda en cada división.', {
      filas: [{ b: 'x', a: 9, c: 4 }, { b: '10', a: 6, c: 6 }, { b: '2', a: 3, c: 5 }], metas: ['5', '0', '−2'], fichas: ['5', '0', '−2', '13', '1', '2'],
      mira: ['Cada factor de abajo se cancela con uno de arriba: cuenta los que sobran arriba.', 'Si arriba y abajo hay los mismos, se cancelan todos: queda 1, que es la potencia de exponente 0.', 'Si sobran abajo, el exponente es arriba menos abajo y queda negativo.'],
      trampas: { '0:13': 'Al dividir se restan los exponentes, no se suman.', '1:1': '10¹ sería la base sola; aquí no sobra ningún factor: el exponente es 0.', '2:2': 'Arriba menos abajo: 3 − 5 da negativo, porque sobran factores abajo.' }, ok: 'Dividir resta exponentes: arriba menos abajo.' },
      '$\\tfrac{x^9}{x^4} = x^{9 - 4} = x^5$; $\\tfrac{10^6}{10^6} = 10^0 = 1$; $\\tfrac{2^3}{2^5} = 2^{-2} = \\tfrac14$.',
      'Tacha un factor de arriba por cada uno de abajo. El exponente que queda es arriba menos abajo, aunque dé cero o negativo.'),
    x('pt-paquetes', 'Hay **4** paquetes y cada uno trae $2^3$. Escribe todo como **una sola** potencia de 2: $(2^3)^4 = 2^{\\square}$.', { b: 2, a: 3, c: 4, max: 16 },
      'Cuatro paquetes de tres factores 2: $3 \\cdot 4 = 12$ factores. $(2^3)^4 = 2^{12}$.',
      'Abre cada paquete: ¿cuántos factores 2 trae uno? Ahora junta los de todos los paquetes.'),
    x('pt-reparte-exp', 'El exponente se reparte entre los factores de adentro. Arrastra lo que falta en cada igualdad.', {
      a: 2, e: 3, b: [3, 5], f: 2, metas: ['8', '3', '9/25'], fichas: ['8', '3', '9/25', '6', '9/5', '2'],
      mira: ['El 2 también está dentro del paréntesis: se multiplica tres veces.', 'La x se repite tres veces: su exponente es el del paréntesis.', 'El exponente toca arriba y abajo de la fracción.'],
      trampas: { '0:6': '2 · 3 = 6, pero el 2 se eleva al cubo: 2 · 2 · 2.', '0:2': 'El 2 está dentro del paréntesis: también se eleva al cubo.', '2:9/5': 'El exponente reparte arriba y abajo: también el 5 va al cuadrado.' }, ok: 'Todo lo de adentro del paréntesis recibe el exponente.' },
      '$(2x)^3 = 2^3 \\cdot x^3 = 8x^3$ y $\\left(\\tfrac35\\right)^2 = \\tfrac{3^2}{5^2} = \\tfrac{9}{25}$.',
      'Escribe el paréntesis repetido como multiplicación y reagrupa: los números con los números y las letras con las letras.'),
    x('pt-balanza', 'Equilibra la balanza: $9^2 \\cdot 3^{\\square} = 3^9$. Antes de sumar exponentes, la base tiene que ser la misma.', { b: 3, a: 2, m: 9, max: 10 },
      '$9 = 3^2$, así que $9^2 = (3^2)^2 = 3^4$. Para llegar a $3^9$ faltan $9 - 4 = 5$ factores: $3^5$.',
      'Escribe el 9 como una potencia de 3 y cuenta cuántos factores 3 trae el $9^2$.'),
    x('pt-escalones-ley', 'Simplifica $(x^2)^3 \\cdot x \\div x^4$ en tres escalones: primero el paréntesis, luego juntar y al final dividir.', {
      ini: '(x²)³ · x ÷ x⁴', et: ['paréntesis', 'juntar', 'dividir'], metas: ['x⁶', 'x⁷', 'x³'], fichas: ['x⁶', 'x⁷', 'x³', 'x⁵', 'x²⁸', 'x¹⁰'], fin: 'x⁶ · x = x⁷;  x⁷ ÷ x⁴ = x³',
      mira: ['Potencia de potencia: se multiplican los exponentes.', 'La x sola es x¹: al juntar, súmale 1 al exponente.', 'Al dividir, se resta el exponente de abajo.'],
      trampas: { '0:x⁵': 'Sumaste 2 + 3: en un paréntesis elevado los exponentes se multiplican.', '2:x²⁸': 'Multiplicaste 7 · 4: al dividir los exponentes se restan.', '1:x⁶': 'La x que se suma también cuenta: es x¹.' }, ok: 'Paréntesis, juntar y dividir: x³.' },
      '$(x^2)^3 = x^6$; $x^6 \\cdot x^1 = x^7$; $x^7 \\div x^4 = x^3$.',
      'Una ley en cada escalón. Recuerda que una letra sin exponente escrito tiene exponente 1.'),
    x('pt-binomio-area', 'El cuadrado de lado $5 + 3$ se armó con baldosas: el cuadrado de 5, el de 3 y dos rectángulos. ¿Cuántas baldosas hay entre los **dos rectángulos**?', { a: 5, b: 3, max: 40 },
      '$(5 + 3)^2 = 64$ baldosas. Los cuadrados tienen $25 + 9 = 34$; los rectángulos, $2 \\cdot 5 \\cdot 3 = 30$. Por eso $(a + b)^2$ no es $a^2 + b^2$.',
      'El cuadrado grande tiene lado 8. Resta lo que ya ocupan los dos cuadrados de colores, o cuenta cada rectángulo por filas.'),
    x('pt-tiro-leyes', 'Estira hasta el **exponente** que da cada ley. La escena arma la torre de factores. Puedes fallar **una** vez.', { tiros: [
      { q: '$a^3 \\cdot a^6 = a^{\\square}$', g: [3, 6], c: 'a^{3} \\cdot a^{6} = a^{9}' },
      { q: '$(a^2)^5 = a^{\\square}$', g: [2, 2, 2, 2, 2], c: '(a^{2})^{5} = a^{10}' },
      { q: '$a^{11} \\div a^4 = a^{\\square}$', g: [11], quita: 4, c: 'a^{11} \\div a^{4} = a^{7}' }] },
      'Juntar suma: $3 + 6 = 9$. Paquetes: $2 \\cdot 5 = 10$. Dividir resta: $11 - 4 = 7$.',
      'Antes de estirar, decide qué ley usa cada cuenta: juntar suma, paquetes multiplican y dividir resta.'),
  ]);

  const l3 = leccion('alg-22a', 'Raíces y exponentes racionales', guion(
    ['Deshacer la potencia', 'La raíz cuadrada pregunta qué número multiplicado por sí mismo da el radicando: $\\sqrt{49} = 7$ porque $7^2 = 49$. La cúbica busca tres factores iguales: $\\sqrt[3]{27} = 3$.'],
    ['Lado y área', 'Un lote cuadrado de 100 m² tiene lado $\\sqrt{100} = 10$ m: la raíz convierte un área en un lado.'],
    ['Raíces que no son exactas', '$\\sqrt{20}$ no es entera: como $4^2 = 16$ y $5^2 = 25$, queda entre 4 y 5.'],
    ['Índice par y negativos', 'Ningún número real multiplicado por sí mismo da negativo: $\\sqrt{-4}$ no existe en los reales. Pero $\\sqrt[3]{-8} = -2$.'],
    ['Exponente fraccionario', '$a^{m/n}$ es la raíz n-ésima de $a$, elevada a la $m$: $8^{2/3} = (\\sqrt[3]{8})^2 = 4$.']), [
    x('pt-lote', 'Un lote cuadrado tiene **169 m²** de área. Mueve el **lado** del lote hasta que tenga justo esa área.', { area: 169, max: 16, u: 'm' },
      '$13 \\cdot 13 = 169$, así que el lado mide $\\sqrt{169} = 13$ m.',
      'Busca un número que multiplicado por sí mismo dé el área. Prueba con 10 y mira si te quedas corto o te pasas.'),
    x('pt-cubo-raiz', 'Con **343** cubitos iguales se armó un cubo macizo, sin que sobre ninguno. Mueve cuántos cubitos van por **arista**.', { n: 343, max: 10 },
      '$7 \\cdot 7 \\cdot 7 = 343$: la arista tiene 7 cubitos, porque $\\sqrt[3]{343} = 7$.',
      'Un cubo tiene tantas capas como cubitos por arista, y cada capa es un cuadrado. Prueba aristas y multiplica tres veces.'),
    x('pt-deshace', 'Cada raíz deshace una potencia. Arrastra el **resultado** de cada raíz.', {
      filas: [{ e: '√144', x: '12 · 12 = 144' }, { e: '∛64', x: '4 · 4 · 4 = 64' }, { e: '⁴√16', x: '2 · 2 · 2 · 2 = 16' }], metas: ['12', '4', '2'], fichas: ['12', '4', '2', '72', '8', '21'],
      mira: ['La raíz cuadrada busca un número que multiplicado por sí mismo dé 144.', 'La raíz cúbica pide tres factores iguales que den 64.', 'El índice 4 pide cuatro factores iguales que den 16.'],
      trampas: { '0:72': 'Eso es la mitad de 144: la raíz no divide entre 2.', '1:8': '8 · 8 = 64 son dos factores; la raíz cúbica pide tres.', '1:21': 'Dividiste 64 entre 3: la raíz busca factores iguales, no partes.', '2:4': '4 · 4 = 16 son dos factores; el índice 4 pide cuatro.' }, ok: 'El índice dice cuántos factores iguales se buscan.' },
      '$\\sqrt{144} = 12$ porque $12^2 = 144$; $\\sqrt[3]{64} = 4$ porque $4^3 = 64$; $\\sqrt[4]{16} = 2$ porque $2^4 = 16$.',
      'El numerito de la raíz (índice) dice cuántas veces se repite el factor. Comprueba multiplicando.'),
    x('pt-acota', 'La raíz de **40** no es exacta. Arrastra el tramo de la recta donde cae $\\sqrt{40}$: entre qué dos enteros seguidos está.', { n: 40, hi: 10 },
      '$6^2 = 36 < 40 < 49 = 7^2$, así que $\\sqrt{40}$ está entre 6 y 7.',
      'Busca los cuadrados perfectos más cercanos a 40: uno por debajo y otro por encima.'),
    x('pt-raiz-signo', 'Algunas raíces de números negativos existen y otras no. Arrastra el resultado de cada una, o **no existe**.', {
      filas: [{ e: '∛(−125)', x: '(−5) · (−5) · (−5) = −125' }, { e: '√(−9)', x: 'ningún real por sí mismo da −9' }, { e: '⁵√(−1)', x: '(−1)⁵ = −1' }],
      metas: ['−5', 'no existe', '−1'], fichas: ['−5', 'no existe', '−1', '5', '−3', '1'],
      mira: ['Tres factores negativos dan negativo: la raíz cúbica de un negativo es negativa.', 'Un número por sí mismo da siempre positivo o cero: el índice 2 no admite negativos.', 'Cinco factores −1 dan −1: con índice impar, el signo se conserva.'],
      trampas: { '0:5': '5 · 5 · 5 = 125, positivo: hace falta un factor negativo.', '1:−3': '(−3)(−3) = 9, positivo: ningún real al cuadrado da −9.', '2:1': '1 elevado a la 5 da 1, positivo: el resultado debe ser negativo.' }, ok: 'Índice impar: el signo se conserva. Índice par: sin raíz real para negativos.' },
      '$\\sqrt[3]{-125} = -5$; $\\sqrt{-9}$ no existe en los reales, porque todo número al cuadrado es positivo o cero; $\\sqrt[5]{-1} = -1$.',
      'Mira si el índice es par o impar. Con índice par, un número negativo adentro no tiene raíz real.'),
    x('pt-fraccion-exp', 'Un exponente fraccionario se hace en dos pasos: el de **abajo** dice la raíz y el de **arriba**, la potencia. Arrastra cada paso.', {
      filas: [{ b: 27, m: 2, n: 3 }, { b: 16, m: 3, n: 4 }], metas: ['3', '9', '2', '8'], fichas: ['3', '9', '2', '8', '18', '12', '6'],
      mira: ['El 3 de abajo pide la raíz cúbica de 27.', 'Ahora eleva ese resultado al cuadrado.', 'El 4 de abajo pide la raíz cuarta de 16.', 'Eleva ese resultado al cubo.'],
      trampas: { '1:18': 'Multiplicaste 27 por 2/3: el exponente fraccionario no multiplica, pide raíz y potencia.', '1:6': '3 · 2 = 6: el 2 de arriba es un exponente, no un factor.', '3:12': 'Multiplicaste 16 por 3/4: se saca la raíz y después se eleva.', '3:6': '2 · 3 = 6: el 3 de arriba es un exponente.' }, ok: 'Abajo la raíz, arriba la potencia.' },
      '$27^{2/3} = (\\sqrt[3]{27})^2 = 3^2 = 9$ y $16^{3/4} = (\\sqrt[4]{16})^3 = 2^3 = 8$.',
      'Primero la raíz que indica el denominador; con ese número pequeño, haz la potencia que indica el numerador.'),
    x('pt-junta-cuadrados', 'Hay un cuadrado de **36** baldosas y otro de **64**. Con todas juntas se arma un solo cuadrado. Mueve su **lado**.', { a: 6, b: 8, max: 15 },
      '$36 + 64 = 100$ baldosas y $10^2 = 100$: el lado es 10. No es $6 + 8 = 14$, porque $\\sqrt{36 + 64}$ no es $\\sqrt{36} + \\sqrt{64}$.',
      'Primero junta las baldosas y después busca el lado del cuadrado que forman. No sumes los lados de los dos cuadrados.'),
    x('pt-tiro-raiz', 'Estira hasta el **lado** justo y toca **Probar**: la escena arma el tapete o el cubo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Un tapete cuadrado tiene **121** cuadritos. ¿Cuántos van por lado?', n: 121, i: 2, c: '\\sqrt{121} = 11' },
      { q: 'Un cubo se armó con **216** cubitos. ¿Cuántos van por arista?', n: 216, i: 3, c: '\\sqrt[3]{216} = 6' },
      { q: 'Un piso cuadrado usa **324** baldosas. ¿Cuántas van por lado?', n: 324, i: 2, c: '\\sqrt{324} = 18' }] },
      '$11^2 = 121$, $6^3 = 216$ y $18^2 = 324$.',
      'En el cuadrado busca un número que por sí mismo dé el total; en el cubo, tres factores iguales.'),
  ]);

  const l4 = leccion('alg-22b', 'Simplificar y racionalizar', guion(
    ['Sacar factores', 'De cada pareja de factores iguales sale uno: $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt2$.'],
    ['Radicales semejantes', 'Se suman como objetos iguales: $3\\sqrt5 + 4\\sqrt5 = 7\\sqrt5$. En cambio $\\sqrt2 + \\sqrt3$ no se junta.'],
    ['Multiplicar y dividir', 'Se opera por dentro: $\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4$ y $\\sqrt{45} \\div \\sqrt{5} = \\sqrt{9} = 3$.'],
    ['Racionalizar', 'Para quitar la raíz de abajo se multiplica arriba y abajo por ella: $\\tfrac{4}{\\sqrt2} = \\tfrac{4\\sqrt2}{2} = 2\\sqrt2$.'],
    ['El conjugado', 'Con dos términos se usa el conjugado: $(\\sqrt5 - \\sqrt2)(\\sqrt5 + \\sqrt2) = 5 - 2 = 3$.']), [
    x('pt-saca-parejas', 'Simplifica $\\sqrt{180}$ **al máximo**: mueve el número que sale de la raíz.', { n: 180, max: 12 },
      '$180 = 2 \\cdot 2 \\cdot 3 \\cdot 3 \\cdot 5$: salen un 2 y un 3, y adentro queda el 5. $\\sqrt{180} = 6\\sqrt5$.',
      'Descompón 180 en factores primos y busca parejas de factores iguales: de cada pareja sale un solo factor.'),
    x('pt-ladrillos', 'Cada ladrillo mide $\\sqrt3$ de largo. ¿Cuántos ladrillos puestos en fila miden **lo mismo** que una viga de $\\sqrt{48}$?', { r: 3, n: 48, max: 10 },
      '$\\sqrt{48} = \\sqrt{16 \\cdot 3} = 4\\sqrt3$: cuatro ladrillos de $\\sqrt3$.',
      'Escribe 48 como un cuadrado perfecto por 3. El número que sale de la raíz cuenta los ladrillos.'),
    x('pt-semejantes', 'Suma $\\sqrt{12} + \\sqrt{27}$: simplifica cada raíz para que queden en «ladrillos» de $\\sqrt3$ y súmalas.', {
      a: 12, b: 27, r: 3, metas: ['2√3', '3√3', '5√3'], fichas: ['2√3', '3√3', '5√3', '√39', '5√6', '4√3'],
      mira: ['12 = 4 · 3: de la pareja de doses sale un 2.', '27 = 9 · 3: de la pareja de treses sale un 3.', 'Se suman los números de afuera; la √3 se queda igual.'],
      trampas: { '2:√39': 'Las raíces no se suman por dentro: √12 + √27 no es √39.', '2:5√6': 'Se suman los números de afuera; la raíz √3 no cambia.', '0:4√3': 'De √4 sale 2, no 4.' }, ok: '2√3 + 3√3 = 5√3.' },
      '$\\sqrt{12} = 2\\sqrt3$ y $\\sqrt{27} = 3\\sqrt3$; juntas, $5\\sqrt3$.',
      'Busca en cada número un cuadrado perfecto que lo divida. Cuando las dos queden con √3, suma como objetos iguales.'),
    x('pt-producto-raiz', 'Multiplica y divide radicales operando **por dentro**. Arrastra lo que falta.', {
      a: 6, b: 15, c: 50, d: 2, metas: ['√90', '3√10', '5'], fichas: ['√90', '3√10', '5', '√21', '9√10', '25'],
      mira: ['Multiplica los números de adentro: 6 · 15.', '90 = 9 · 10: de 9 sale un 3.', 'Divide por dentro: 50 ÷ 2 y saca la raíz.'],
      trampas: { '0:√21': 'Al multiplicar raíces se multiplican los de adentro, no se suman.', '1:9√10': '√90 = √(9 · 10): de 9 sale 3, no 9.', '2:25': '√50 ÷ √2 = √25, y la raíz de 25 es 5.' }, ok: 'Por dentro se multiplica y se divide.' },
      '$\\sqrt6 \\cdot \\sqrt{15} = \\sqrt{90} = \\sqrt{9 \\cdot 10} = 3\\sqrt{10}$ y $\\sqrt{50} \\div \\sqrt2 = \\sqrt{25} = 5$.',
      'Junta todo bajo una sola raíz y después simplifica buscando un cuadrado perfecto.'),
    x('pt-racionaliza', 'Quita la raíz de abajo en $\\tfrac{6}{\\sqrt3}$: arrastra por qué se multiplica **arriba** y **abajo** y el resultado simplificado.', {
      a: 6, r: 3, metas: ['√3', '√3', '2√3'], fichas: ['√3', '√3', '2√3', '3', '6√3', '√6'], fin: '6√3 / (√3 · √3) = 6√3 / 3 = 2√3',
      mira: ['Se multiplica por la misma raíz que está abajo.', 'Arriba y abajo por lo mismo: así la fracción no cambia de valor.', 'Abajo queda √3 · √3 = 3; divide el 6 entre 3.'],
      trampas: { '0:3': 'Multiplicar por 3 no quita la raíz de abajo: hace falta √3 · √3 = 3.', '1:3': 'Multiplicar por 3 no quita la raíz de abajo: hace falta √3 · √3 = 3.', '2:6√3': 'Falta dividir entre el 3 que quedó abajo: 6√3 ÷ 3 = 2√3.' }, ok: 'Abajo queda un número entero: 3.' },
      '$\\tfrac{6}{\\sqrt3} \\cdot \\tfrac{\\sqrt3}{\\sqrt3} = \\tfrac{6\\sqrt3}{3} = 2\\sqrt3$.',
      'Una raíz por sí misma da el número de adentro. Multiplica arriba y abajo por lo mismo para no cambiar el valor.'),
    x('pt-conjugado', 'Para racionalizar $\\tfrac{2}{\\sqrt7 - \\sqrt3}$ se multiplica arriba y abajo por $\\sqrt7 + \\sqrt3$. ¿Qué número **entero** queda abajo?', { a: 7, b: 3, max: 14 },
      '$(\\sqrt7 - \\sqrt3)(\\sqrt7 + \\sqrt3) = 7 - 3 = 4$: los productos cruzados se cancelan. Queda $\\tfrac{2(\\sqrt7 + \\sqrt3)}{4} = \\tfrac{\\sqrt7 + \\sqrt3}{2}$.',
      'Multiplica término a término: cada raíz por sí misma da su número y los dos productos cruzados tienen signos opuestos.'),
    x('pt-mide-suma', 'Pon los palos de $\\sqrt3$ y $\\sqrt5$ uno tras otro. Arrastra la marca de la regla hasta **cuánto miden juntos**, en décimas.', { a: 3, b: 5 },
      '$\\sqrt3 \\approx 1.73$ y $\\sqrt5 \\approx 2.24$: juntos miden cerca de $3.97$, casi 4. No es $\\sqrt8 \\approx 2.83$.',
      'Acota cada raíz entre dos enteros y afina en décimas. No sumes los números de adentro.'),
    x('pt-tiro-saca', 'Estira hasta el número que **sale** de cada raíz al simplificarla al máximo. Puedes fallar **una** vez.', { tiros: [
      { q: '$\\sqrt{28} = \\square\\sqrt{7}$', n: 28, c: '\\sqrt{28} = 2\\sqrt{7}' },
      { q: '$\\sqrt{200}$: ¿qué número sale?', n: 200, c: '\\sqrt{200} = 10\\sqrt{2}' },
      { q: '$\\sqrt{63}$: ¿qué número sale?', n: 63, c: '\\sqrt{63} = 3\\sqrt{7}' }] },
      '$28 = 4 \\cdot 7$, sale 2; $200 = 100 \\cdot 2$, sale 10; $63 = 9 \\cdot 7$, sale 3.',
      'Busca el cuadrado perfecto más grande que divide al número. Su raíz es lo que sale.'),
  ]);

  ARI.rehace('potencias', [l1, l2, l3, l4], [
    ['alg-21a', 'Cada doblez multiplica por 2: el exponente cuenta los dobleces.', x('pt-doblar', 'Una servilleta se dobla por la mitad varias veces. ¿Cuántos **dobleces** dan **128** capas?', { capas: 128, max: 9 },
      '$2^7 = 128$: son 7 dobleces.', 'Duplica desde 1 y cuenta cuántas veces multiplicaste por 2.')],
    ['alg-21a', 'Con paréntesis se eleva el negativo; sin paréntesis, solo el número.', x('pt-valen-igual', 'Toca **todas** las expresiones que valen **−8**.', { meta: -8, fichas: [
      { t: '(−2)³', v: -8 }, { t: '−2³', v: -8 }, { t: '(−8)¹', v: -8 }, { t: '2³', v: 8 }, { t: '(−2)⁴', v: 16 }, { t: '−2⁴', v: -16 }, { t: '8⁰', v: 1 }, { t: '(−1)⁸', v: 1 }, { t: '−(2³)', v: -8 }] },
      'Valen −8: $(-2)^3$, $-2^3$, $(-8)^1$ y $-(2^3)$. Las demás dan 8, 16, −16 o 1.', 'Cuenta los signos menos y mira a quién toca cada exponente.')],
    ['alg-21b', 'Juntar factores de igual base suma los exponentes.', x('pt-tren', 'Completa el tren: $y^7 \\cdot y^{\\square} = y^{10}$.', { b: 'y', a: 7, m: 10, max: 14 },
      '$7 + 3 = 10$: $y^7 \\cdot y^3 = y^{10}$.', 'Cuenta cuántos factores faltan para llegar a los de la meta.')],
    ['alg-21b', 'Potencia de potencia: se multiplican los exponentes.', x('pt-paquetes', 'Escribe como una sola potencia: $(5^2)^3 = 5^{\\square}$.', { b: 5, a: 2, c: 3, max: 12 },
      'Tres paquetes de dos cincos: $2 \\cdot 3 = 6$, $5^6$.', 'Abre los paquetes y cuenta todos los factores.')],
    ['alg-22a', 'El lado de un cuadrado es la raíz de su área.', x('pt-lote', 'Una cancha cuadrada tiene **225 m²**. Mueve su lado.', { area: 225, max: 18, u: 'm' },
      '$15 \\cdot 15 = 225$: el lado mide 15 m.', 'Busca el número que por sí mismo da 225; termina en 5.')],
    ['alg-22a', 'Una raíz inexacta se encierra entre dos cuadrados perfectos.', x('pt-acota', 'Arrastra el tramo donde cae $\\sqrt{75}$.', { n: 75, hi: 10 },
      '$8^2 = 64 < 75 < 81 = 9^2$: está entre 8 y 9.', 'Busca los cuadrados perfectos que rodean a 75.')],
    ['alg-22b', 'Para simplificar se saca la raíz del cuadrado perfecto más grande.', x('pt-saca-parejas', 'Simplifica $\\sqrt{300}$ al máximo.', { n: 300, max: 12 },
      '$300 = 100 \\cdot 3$: $\\sqrt{300} = 10\\sqrt3$.', 'Busca el mayor cuadrado perfecto que divide a 300.')],
    ['alg-22b', 'Racionalizar: arriba y abajo por la raíz de abajo.', x('pt-racionaliza', 'Quita la raíz de abajo en $\\tfrac{10}{\\sqrt5}$.', {
      a: 10, r: 5, metas: ['√5', '√5', '2√5'], fichas: ['√5', '√5', '2√5', '5', '10√5', '√10'], fin: '10√5 / (√5 · √5) = 10√5 / 5 = 2√5',
      mira: ['Se multiplica por la raíz que está abajo.', 'Abajo también: arriba y abajo por lo mismo.', 'Abajo queda 5: divide el 10 entre 5.'], trampas: { '2:10√5': 'Falta dividir entre el 5 de abajo.' }, ok: '10√5 ÷ 5 = 2√5.' },
      '$\\tfrac{10}{\\sqrt5} \\cdot \\tfrac{\\sqrt5}{\\sqrt5} = \\tfrac{10\\sqrt5}{5} = 2\\sqrt5$.', 'Multiplica arriba y abajo por √5 y simplifica.')],
  ]);
})();

// Calentamiento del gimnasio (spec 2026-12-28-gimnasio-aritmetica): dos ejercicios amables por lección.
ARI.calienta('alg-21a', [
  ARI.x('pt-doblar', 'Un mapa de papel se dobla por la mitad varias veces. ¿Cuántos **dobleces** hacen falta para que tenga **16** capas?', { capas: 16, max: 6 },
    'Cada doblez duplica las capas: 2, 4, 8, 16. Son 4 dobleces, porque $2^4 = 16$.', 'Ve duplicando desde 1 y cuenta cuántas veces duplicaste.'),
  ARI.x('pt-valen-igual', 'Toca **todas** las expresiones que valen **9**.', { meta: 9, fichas: [{ t: '3²', v: 9 }, { t: '(−3)²', v: 9 }, { t: '−3²', v: -9 }, { t: '9¹', v: 9 }, { t: '2³', v: 8 }, { t: '9⁰', v: 1 }] },
    '$3^2$, $(-3)^2$ y $9^1$ valen 9. En $-3^2$ el menos queda por fuera de la potencia y da $-9$.', 'Desarma cada potencia en su multiplicación y mira si el menos está dentro del paréntesis.'),
]);
ARI.calienta('alg-21b', [
  ARI.x('pt-tren', 'Completa el tren de factores: $a^3 \\cdot a^{\\square} = a^8$.', { b: 'a', a: 3, m: 8, max: 10 },
    'Los exponentes se suman: $3 + 5 = 8$, así que faltan 5 factores.', 'El primer tren ya trae 3 vagones: cuenta los que faltan para la meta.'),
  ARI.x('pt-paquetes', 'Escribe como **una sola** potencia: $(10^3)^2 = 10^{\\square}$.', { b: 10, a: 3, c: 2, max: 10 },
    'Son 2 paquetes de 3 factores: $(10^3)^2 = 10^{3 \\cdot 2} = 10^6$, un millón.', 'Abre los dos paquetes y cuenta todos los factores 10 de adentro.'),
]);
ARI.calienta('alg-22a', [
  ARI.x('pt-lote', 'Un salón cuadrado tiene **49 m²** de piso. Mueve su **lado**.', { area: 49, max: 12, u: 'm' },
    '$7 \\cdot 7 = 49$, así que $\\sqrt{49} = 7$ m.', 'Busca un número que multiplicado por sí mismo dé 49.'),
  ARI.x('pt-acota', 'Arrastra el tramo donde cae $\\sqrt{20}$: entre qué dos **enteros** seguidos está.', { n: 20, hi: 7 },
    '$4^2 = 16 < 20 < 25 = 5^2$: $\\sqrt{20}$ está entre 4 y 5.', 'Escribe los cuadrados 1, 4, 9, 16, 25, 36 y mira entre cuáles queda el 20.'),
]);
ARI.calienta('alg-22b', [
  ARI.x('pt-ladrillos', 'Cada ladrillo mide $\\sqrt2$ de largo. ¿Cuántos ladrillos en fila miden **lo mismo** que una viga de $\\sqrt{18}$?', { r: 2, n: 18, max: 6 },
    '$\\sqrt{18} = \\sqrt{9 \\cdot 2} = 3\\sqrt2$: caben 3 ladrillos.', 'Escribe 18 como un cuadrado perfecto por 2 y saca la raíz de ese cuadrado.'),
  ARI.x('pt-saca-parejas', 'Simplifica $\\sqrt{12}$ **al máximo**: mueve el número que sale de la raíz.', { n: 12, max: 6 },
    '$12 = 2 \\cdot 2 \\cdot 3$: de la pareja de doses sale un 2 y queda $\\sqrt{12} = 2\\sqrt3$.', 'Busca en los factores de 12 una pareja de números iguales.'),
]);
