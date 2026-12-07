// Generado por tools/empaquetar.js: no editar a mano.
(function () {
;
//#archivo js/courses/integral-base.js
// Cálculo Integral (spec 2026-12-07-curso-calculo-integral). Curso universitario de segundo semestre: integral definida, teorema
// fundamental, técnicas, impropias, aplicaciones geométricas y físicas, paramétricas y polares, sucesiones, series y Taylor.
// Temario armado con las notas de clase del curso (28 clases) y con los temas de un texto universitario de cálculo integral y
// series; todo enunciado, número y contexto es propio. Cada lección vive en js/courses/integral-int-N.js y hace INT.leccion(…);
// después de data.js, js/courses/integral.js pone en el mapa los mundos completos (con su evaluación) y deja los demás en
// «En preparación». Va después de vectorial-base.js: los ejercicios se escriben con los ayudantes de ICF (x, sol, err, opc, guion).
const INT_LEC = {};
const INT_HECHOS = [];
// Temario: [mundo, nombre en el mapa, [[id, título], …]], en el orden del curso.
const INT_TEMARIO = [
  ['integral', 'Acumulación y Área', [
    ['int-1', 'Notación sigma y sumas'], ['int-2', 'El área con rectángulos'], ['int-3', 'La integral definida'],
    ['int-4', 'Propiedades y valor medio']]],
  ['int-tfc', 'El Teorema Fundamental', [
    ['int-5', 'Antiderivadas'], ['int-6', 'Condiciones iniciales y movimiento'], ['int-7', 'La función área'],
    ['int-8', 'Evaluar con primitivas y cambio neto'], ['int-9', 'Sustitución y simetría']]],
  ['int-tecnicas', 'Técnicas de Integración', [
    ['int-10', 'Integración por partes'], ['int-11', 'Potencias trigonométricas'], ['int-12', 'Sustitución trigonométrica'],
    ['int-13', 'Fracciones parciales'], ['int-14', 'Trapecio y Simpson']]],
  ['int-impropias', 'Integrales Impropias', [
    ['int-15', 'Intervalos infinitos'], ['int-16', 'Discontinuidades y comparación']]],
  ['int-volumen', 'Áreas y Sólidos', [
    ['int-17', 'Área entre curvas'], ['int-18', 'Secciones transversales y discos'], ['int-19', 'Arandelas'],
    ['int-20', 'Cascarones cilíndricos']]],
  ['int-curvas', 'Paramétricas y Polares', [
    ['int-21', 'Curvas paramétricas'], ['int-22', 'Longitud de arco y superficie'], ['int-23', 'Coordenadas polares'],
    ['int-24', 'Área y longitud en polares']]],
  ['int-fisica', 'Trabajo, Presión y Masa', [
    ['int-25', 'Trabajo y resortes'], ['int-26', 'Bombear líquidos'], ['int-27', 'Presión de líquidos'],
    ['int-28', 'Centro de masa y Pappus']]],
  ['int-sucesiones', 'Sucesiones', [
    ['int-29', 'Sucesiones y su límite'], ['int-30', 'Monotonía y recurrencias']]],
  ['int-series', 'Series y Convergencia', [
    ['int-31', 'Series geométricas y telescópicas'], ['int-32', 'Divergencia y prueba de la integral'], ['int-33', 'Pruebas de comparación'],
    ['int-34', 'Series alternantes'], ['int-35', 'Razón y raíz']]],
  ['int-taylor', 'Series de Taylor', [
    ['int-36', 'Radio e intervalo de convergencia'], ['int-37', 'Funciones como series'], ['int-38', 'Taylor y Maclaurin'],
    ['int-39', 'Aproximar con polinomios']]],
];
// El curso: integral.js le pone los mundos completos (units) y los que faltan (soon).
const COURSE_INT = {
  id: 'int', level: 'Semestre 2', name: 'Cálculo Integral', icon: '∫', color: '#00b386',
  tagline: 'Sumar lo infinitamente pequeño: áreas, volúmenes, trabajo y series.',
  units: [], soon: [],
};
const INT = (() => {
  const KIND = 'Cálculo Integral';
  // scenes: escenas de respaldo (guion); ex: ejercicios; items: [[nota de repaso, ejercicio]] para la evaluación del mundo.
  const leccion = (id, scenes, ex, items) => { INT_LEC[id] = { scenes, ex, items }; };
  return { ...ICF, leccion, KIND };
})();
;
//#archivo js/courses/integral-int-1.js
// Cálculo Integral · lección int-1 «Notación sigma y sumas» (spec 2026-12-07-curso-calculo-integral).
// Juegos en js/games/int-escena-1.js; explicación en js/explora-int-1.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-1', guion(
    ['Una receta para sumar', 'La sigma $\\sum_{i=m}^{n} a_i$ dice: el índice $i$ arranca en $m$, sube de uno en uno hasta $n$, y en cada paso se suma el término $a_i$. Hay $n - m + 1$ términos.'],
    ['Propiedades', 'Una constante se suma $n$ veces: $\\sum_{i=1}^{n} c = nc$. Lo que no depende de $i$ sale de la sigma y la sigma de una suma se separa: $\\sum (a_i + b_i) = \\sum a_i + \\sum b_i$.'],
    ['La escalera de Gauss', 'Dos escaleras $1 + 2 + \\cdots + n$ forman un rectángulo $n \\times (n+1)$: $\\sum i = \\tfrac{n(n+1)}{2}$. También $\\sum i^2 = \\tfrac{n(n+1)(2n+1)}{6}$ y $\\sum i^3 = \\left(\\tfrac{n(n+1)}{2}\\right)^2$.'],
    ['Sumas telescópicas', 'En $\\sum (b_i - b_{i+1})$ cada término cancela parte del siguiente: solo quedan el primero y el último, $b_m - b_{n+1}$.'],
    ['El límite de una suma', 'Si los términos se achican pero cada vez hay más, la suma puede acercarse a un número: se cambia la sigma por su fórmula y se hace $n \\to \\infty$. Así se calculará el área.']), [
    x('sigma-arranca-termina', 'La suma desplegada es $16 + 25 + 36 + 49 + 64$. Mueve los límites **m** y **n** para que $\\sum_{i=m}^{n} i^2$ diga exactamente esa suma.',
      { term: 'cuad', m: 4, n: 8, m0: 1, n0: 3, ok: 'De $i = 4$ a $i = 8$ hay cinco términos: los límites cuentan el índice, no los valores.' },
      'Cada número es un cuadrado: $16 = 4^2$ y $64 = 8^2$. El índice va de $i = 4$ a $i = 8$, con $8 - 4 + 1 = 5$ términos, y la suma vale $190$.',
      'Cada número de la meta es un cuadrado. Pregúntate de qué valor de i sale el primero y de cuál sale el último.'),
    x('sigma-termino-general', 'Un técnico anota los tramos de una tubería: $5 + 8 + 11 + 14 + 17 + 20$ metros. Escríbelos como $\\sum_{i=1}^{6} (ai + b)$: mueve **a** y **b** hasta que cada término coincida.',
      { vals: [5, 8, 11, 14, 17, 20], a: 3, b: 2, a0: 1, b0: 0,
        trampa: 'Con $b = 5$ el término de $i = 1$ ya vale $3 + 5 = 8$: el primer número de la suma no es la constante, porque $i$ arranca en 1.',
        ok: 'El término general $3i + 2$ produce los seis tramos: $i = 1$ da 5 e $i = 6$ da 20.' },
      'Los términos crecen de 3 en 3, así que $a = 3$. Con $i = 1$ debe salir 5: $3 + b = 5$ y $b = 2$. La suma es $\\sum_{i=1}^{6} (3i + 2) = 75$ metros.',
      'Lo que multiplica a i es cuánto crece la suma de un término al siguiente. Después ajusta b mirando el término de i = 1.'),
    x('sigma-separa-cuenta', 'Un panel produce $4i + 3$ vatios-hora en la hora $i$. La energía de 20 horas es $\\sum_{i=1}^{20} (4i + 3)$. Sepárala y arrastra el valor de $\\sum i$, el de $\\sum 3$ y el **total**.',
      { n: 20, a: 4, c: 3, ok: 'Separar y sacar la constante deja dos sigmas con fórmula conocida: 900 vatios-hora.' },
      '$\\sum_{i=1}^{20} i = \\tfrac{20 \\cdot 21}{2} = 210$ y $\\sum_{i=1}^{20} 3 = 20 \\cdot 3 = 60$. El total es $4 \\cdot 210 + 60 = 900$.',
      'La sigma de una suma es la suma de las sigmas y el 4 sale afuera. Cuidado: el 3 aparece en cada uno de los términos.'),
    x('suma-gauss-escalera', 'Para un muro en escalera se usaron **78** bloques: la primera columna lleva 1, la segunda 2, y así, una más cada vez. Arrastra **n** hasta el número de columnas.',
      { T: 78, n: 12, n0: 5, trampa: 'Con 13 columnas hay $\\tfrac{13 \\cdot 14}{2} = 91$: la fórmula es $\\tfrac{n(n+1)}{2}$, no $\\tfrac{n(n-1)}{2}$.',
        ok: 'Doce columnas: dos escaleras iguales llenan un rectángulo de $12 \\times 13 = 156$, el doble de 78.' },
      '$1 + 2 + \\cdots + n = \\tfrac{n(n+1)}{2} = 78$ da $n(n+1) = 156 = 12 \\cdot 13$, así que $n = 12$.',
      'Imagina otra escalera igual, girada, encima de esta: juntas forman un rectángulo. ¿Qué dos números seguidos multiplicados dan el doble de 78?'),
    x('suma-telescopica-tira', 'Una varilla se corta en piezas de largo $\\tfrac{1}{i} - \\tfrac{1}{i+1}$ metros, para $i = 1, \\ldots, 9$. Sin sumarlas una a una, marca en la regla cuánto miden **juntas**.',
      { m: 1, n: 9, s0: 0, ok: 'Todo se cancela menos el primer término y el último: $1 - \\tfrac{1}{10}$.' },
      'Desplegada: $(1 - \\tfrac{1}{2}) + (\\tfrac{1}{2} - \\tfrac{1}{3}) + \\cdots + (\\tfrac{1}{9} - \\tfrac{1}{10})$. Cada resta cancela la suma siguiente y queda $1 - \\tfrac{1}{10} = 0.9$ metros.',
      'Despliega los dos primeros términos y los dos últimos. ¿Qué le pasa al $-\\tfrac{1}{2}$ del primero cuando llega el segundo?'),
    x('sigma-limite-nivel', 'Con $S_n = \\sum_{i=1}^{n} \\tfrac{6i^2}{n^3}$, los puntos muestran $S_1, S_2, \\ldots, S_{12}$. Arrastra la línea **L** al valor al que se acerca $S_n$ cuando $n \\to \\infty$.',
      { k: 'c6', L0: 5, ok: 'Los términos se achican, pero hay cada vez más: la suma se acerca a 2.' },
      '$S_n = \\tfrac{6}{n^3} \\cdot \\tfrac{n(n+1)(2n+1)}{6} = \\tfrac{(n+1)(2n+1)}{n^2} = (1 + \\tfrac{1}{n})(2 + \\tfrac{1}{n})$, que tiende a $1 \\cdot 2 = 2$.',
      'Saca $\\tfrac{6}{n^3}$ de la sigma (no depende de i) y usa la fórmula de $\\sum i^2$. Luego mira qué pasa con lo que lleva $\\tfrac{1}{n}$.'),
    x('sigma-llena-tanque', 'Cada tanque recibe un término de la suma por cada hora, minuto o día. Fija **n** y suelta: el tanque debe quedar justo en la marca. Puedes fallar **una** vez.', { tiros: [
      { q: 'Una bomba entrega 1 m³ la primera hora, 3 la segunda, 5 la tercera: $2i - 1$ en la hora $i$. ¿Cuántas horas para **81** m³?', term: 'impar', T: 81, n: 9, et: 'Horas n', u: 'h' },
      { q: 'En un tanque entran $4i$ litros en el minuto $i$: 4, 8, 12… ¿Cuántos minutos para **144** litros?', term: 'cuatro', T: 144, n: 8, et: 'Minutos n', u: 'min' },
      { q: 'Un silo recibe $i^2$ toneladas el día $i$: 1, 4, 9… ¿En cuántos días llega a **140** toneladas?', term: 'cuad', T: 140, n: 7, et: 'Días n', u: 'días' }] },
      '$\\sum_{i=1}^{9} (2i - 1) = 9^2 = 81$; $\\sum_{i=1}^{8} 4i = 4 \\cdot 36 = 144$; $\\sum_{i=1}^{7} i^2 = \\tfrac{7 \\cdot 8 \\cdot 15}{6} = 140$.',
      'Usa las fórmulas: los impares seguidos suman un cuadrado, $\\sum i = \\tfrac{n(n+1)}{2}$ y $\\sum i^2 = \\tfrac{n(n+1)(2n+1)}{6}$.'),
    sol('Calcula $\\sum_{i=1}^{10} (3i^2 - 2i)$ con las propiedades de la sigma y las fórmulas.',
      ['Se separa y salen las constantes: $3\\sum i^2 - 2\\sum i$', 'Con $n = 10$: $\\sum i^2 =$ [[385]]', 'Y $\\sum i =$ [[55]]', 'Entonces $3 \\cdot 385 - 2 \\cdot 55 =$ [[1045]]'], ['100', '45', '1155'],
      '$\\sum_{i=1}^{10} i^2 = \\tfrac{10 \\cdot 11 \\cdot 21}{6} = 385$ y $\\sum_{i=1}^{10} i = \\tfrac{10 \\cdot 11}{2} = 55$. Total: $1155 - 110 = 1045$.',
      'Primero separa en dos sigmas y saca el 3 y el 2. Después usa una fórmula para cada una, con n = 10.'),
    err('Se calcula $\\sum_{i=1}^{15} (i + 6)$ separando la sigma. Uno de los pasos está mal.',
      ['Se separa: $\\sum_{i=1}^{15} i + \\sum_{i=1}^{15} 6$', '$\\sum_{i=1}^{15} i = \\tfrac{15 \\cdot 16}{2} = 120$', '$\\sum_{i=1}^{15} 6 = 6$', 'La suma tiene $15$ términos: va de $7$ a $21$'], 2,
      ['$\\sum_{i=1}^{15} 6 = 90$', '$\\sum_{i=1}^{15} 6 = 96$', '$\\sum_{i=1}^{15} 6 = 21$'],
      '$\\sum_{i=1}^{15} 6$ suma quince seises: $15 \\cdot 6 = 90$. El total es $120 + 90 = 210$, lo mismo que $7 + 8 + \\cdots + 21$.',
      'Despliega $\\sum_{i=1}^{15} 6$: ¿cuántos términos tiene y cuánto vale cada uno?'),
    opc('La suma de los primeros seis cubos, $\\sum_{i=1}^{6} i^3$, es igual a:', ['$441$', '$91$', '$216$', '$1296$'], 0,
      '$\\sum_{i=1}^{n} i^3 = \\left(\\tfrac{n(n+1)}{2}\\right)^2$: con $n = 6$ es $21^2 = 441$. $91$ es $\\sum i^2$, $216$ es solo el último cubo y $1296 = 6^4$.',
      'La suma de los cubos es el cuadrado de la suma de Gauss con el mismo n.'),
  ], [
    ['Los límites de una sigma cuentan el índice: de m a n hay n − m + 1 términos.',
      x('sigma-arranca-termina', 'La suma desplegada es $5 + 7 + 9 + 11 + 13 + 15 + 17$. Mueve **m** y **n** para que $\\sum_{i=m}^{n} (2i - 1)$ diga esa suma.',
        { term: 'impar', m: 3, n: 9, m0: 0, n0: 2, ok: 'De $i = 3$ a $i = 9$: siete términos impares.' },
        '$2i - 1 = 5$ da $i = 3$ y $2i - 1 = 17$ da $i = 9$: siete términos, de $i = 3$ a $i = 9$. La suma vale $77$.',
        'Pregúntate qué valor de i hace que $2i - 1$ sea el primer número de la meta, y cuál hace que sea el último.')],
    ['Dos escaleras iguales forman un rectángulo: 1 + 2 + … + n = n(n + 1)/2.',
      x('suma-gauss-escalera', 'En una bodega se apilaron **120** cajas en columnas de 1, 2, 3… cajas, una más cada vez. Arrastra **n** hasta el número de columnas.',
        { T: 120, n: 15, n0: 6, trampa: 'Con 16 columnas hay $\\tfrac{16 \\cdot 17}{2} = 136$: la fórmula es $\\tfrac{n(n+1)}{2}$, no $\\tfrac{n(n-1)}{2}$.',
          ok: 'Quince columnas: el rectángulo de $15 \\times 16 = 240$ es el doble de 120.' },
        '$\\tfrac{n(n+1)}{2} = 120$ da $n(n+1) = 240 = 15 \\cdot 16$, así que $n = 15$.',
        'Busca dos números seguidos cuyo producto sea el doble de las cajas.')],
    ['Un término que no depende de i se suma tantas veces como términos hay.',
      opc('La suma $\\sum_{i=3}^{8} 5$, donde el término no depende de $i$, vale:', ['$5$', '$40$', '$30$', '$25$'], 2,
        'De $i = 3$ a $i = 8$ hay $8 - 3 + 1 = 6$ términos, todos iguales a 5: $6 \\cdot 5 = 30$.',
        'Cuenta cuántos valores toma i entre 3 y 8, incluidos los dos extremos.')],
  ]);
})();
;
//#archivo js/courses/integral-int-2.js
// Cálculo Integral · lección int-2 «El área con rectángulos» (spec 2026-12-07-curso-calculo-integral). Juegos en
// js/games/int-escena-2.js; explicación en js/explora-int-2.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-2', guion(
    ['El problema del área', 'No hay fórmula de colegio para el área bajo una curva. Lo que sí sabemos medir son rectángulos: base por altura. La idea es llenar la región con ellos.'],
    ['Franjas iguales', 'Se parte $[a, b]$ en $n$ franjas de ancho $\\Delta x = \\tfrac{b - a}{n}$; los cortes son $x_i = a + i\\,\\Delta x$, desde $x_0 = a$ hasta $x_n = b$.'],
    ['Tres reglas', 'Cada franja se cambia por un rectángulo con la altura de la curva en su extremo izquierdo ($L_n$), en el derecho ($R_n$) o en el punto medio ($M_n$). Si $f$ crece, $L_n \\le A \\le R_n$; si decrece, al revés.'],
    ['Más franjas, mejor', 'La diferencia $R_n - L_n$ son tiras que, apiladas, forman una columna de alto $|f(b) - f(a)|$ y ancho $\\Delta x$. Si $n$ crece, $\\Delta x \\to 0$ y el área es el límite de las sumas.'],
    ['Distancia', 'Si la velocidad cambia, cada tramo de una tabla aporta velocidad × tiempo: la distancia se estima con rectángulos bajo la gráfica de la velocidad.']), [
    x('franjas-punto-muestra', 'El intervalo $[2, 5]$ se parte en **6 franjas** iguales. Arrastra el punto hasta el **extremo derecho** de la **franja 4**, el punto que usa $R_6$.',
      { c: [1, 0, 0.2], et: 'f(x) = 1 + x²/5', a: 2, b: 5, n: 6, i: 4, modo: 'der', B: { x0: 0, x1: 6, y0: 0, y1: 8 },
        mira: { izq: 'Ese es el extremo izquierdo de la franja 4, que es $x_3$. El derecho es el borde de la franja que está más lejos de $a$.',
          medio: 'Ese es el punto medio de la franja 4: lo usa $M_6$, no $R_6$.', der: '', dentro: 'Estás dentro de la franja 4, pero ni en su borde ni en su centro: muévete a su borde derecho.',
          otro: 'Ese punto no está en la franja 4. Cada franja mide $\\Delta x = \\tfrac{5 - 2}{6} = 0.5$; cuenta 4 franjas desde $a = 2$.' },
        ok: 'El extremo derecho de la franja 4 es $x_4 = a + 4\\,\\Delta x = 4$: ahí se mide la altura del cuarto rectángulo de $R_6$.' },
      'Cada franja mide $\\Delta x = \\tfrac{5 - 2}{6} = 0.5$. La franja 4 va de $x_3 = 3.5$ a $x_4 = 2 + 4 \\cdot 0.5 = 4$; su extremo derecho es $x = 4$.',
      'Primero halla el ancho de cada franja. La franja número $i$ termina en $x_i = a + i\\,\\Delta x$.'),
    x('riemann-tapas', 'Sobre $[0, 6]$ con **3 franjas**, cada rectángulo debe tener la altura de la curva en el **punto medio** de su franja. Sube o baja cada tapa hasta esa altura.',
      { c: [1, 0, 0.25], et: 'f(x) = 1 + x²/4', a: 0, b: 6, n: 3, modo: 'medio', B: { x0: 0, x1: 6.4, y0: 0, y1: 10 }, dx: 1, dy: 2, ph: 0.25, h0: 4,
        mira: { izq: 'Esas alturas son las de los extremos izquierdos ($L_3$). La regla pide el centro de cada franja.',
          der: 'Esas alturas son las de los extremos derechos ($R_3$). La regla pide el centro de cada franja.', medio: '',
          otro: 'Alguna tapa no está a la altura de la curva en el centro de su franja.' },
        ok: 'Con los puntos medios 1, 3 y 5: $M_3 = 2 \\cdot (1.25 + 3.25 + 7.25) = 23.5$.' },
      'Las franjas miden $\\Delta x = 2$ y sus centros son $1, 3, 5$. Las alturas son $f(1) = 1.25$, $f(3) = 3.25$, $f(5) = 7.25$, y $M_3 = 2 \\cdot 11.75 = 23.5$.',
      'Ubica el centro de cada franja y evalúa ahí la función: esa es la altura de su rectángulo.'),
    x('riemann-encierra', 'En cada fila, pon la suma de **extremos izquierdos** y la de **extremos derechos** donde va: la que queda **por debajo** del área $A$ y la que queda **por encima**.',
      { filas: [{ c: [1, 0, 0.125], a: 0, b: 4, n: 4, B: { x0: 0, x1: 4.3, y0: 0, y1: 3.4 }, et: 'f' }, { c: [3, -0.5], a: 0, b: 4, n: 4, B: { x0: 0, x1: 4.3, y0: 0, y1: 3.4 }, et: 'g' }],
        metas: ['L₄(f)', 'R₄(f)', 'R₄(g)', 'L₄(g)'], fichas: ['L₄(f)', 'R₄(f)', 'L₄(g)', 'R₄(g)', 'M₄(f)'],
        mira: ['f sube: el rectángulo de cada franja que queda bajo la curva es el que toma la altura más baja, la del borde izquierdo.', 'f sube: la altura del borde derecho es la mayor de la franja, y ese rectángulo se pasa de la curva.',
          'g baja: en cada franja la altura más baja está en el borde derecho, así que esa suma queda por debajo.', 'g baja: la altura del borde izquierdo es la mayor de cada franja, y esa suma queda por encima.'],
        trampas: { '0:R₄(f)': 'Para f, que sube, $R_4$ se pasa: va arriba, no abajo.', '2:L₄(g)': 'g baja: aquí la izquierda queda encima. No siempre $L$ va abajo.', '3:R₄(g)': 'g baja: la suma de la derecha queda debajo del área, no encima.',
          '0:M₄(f)': 'Aquí se piden solo las sumas de extremos izquierdos y derechos.', '1:M₄(f)': 'Aquí se piden solo las sumas de extremos izquierdos y derechos.' },
        ok: 'Si la función crece, $L_n \\le A \\le R_n$; si decrece, $R_n \\le A \\le L_n$.' },
      'f crece: $L_4 = 5.75 \\le A \\le R_4 = 7.75$. g decrece: $R_4 = 7 \\le A \\le L_4 = 9$. Lo que manda es si la función sube o baja.',
      'En cada franja, ¿en qué borde está la altura más baja? Ese rectángulo queda dentro de la región.'),
    x('riemann-pila-franjas', 'Para $f(x) = 2 + \\tfrac{x^2}{8}$ en $[0, 4]$, la diferencia $R_n - L_n$ son las tiras que sobresalen. Elige el **menor** $n$ con el que $R_n - L_n$ sea **a lo sumo 0.5**.',
      { c: [2, 0, 0.125], et: 'f(x) = 2 + x²/8', a: 0, b: 4, tope: 0.5, B: { x0: 0, x1: 5.2, y0: 0, y1: 4.4 }, n0: 2, nmax: 20,
        mira: { poco: 'Todavía son pocas franjas: las tiras apiladas pasan de 0.5.', mas: 'Con ese n sí se cumple, pero hay uno más pequeño que también sirve.' },
        ok: 'Las tiras apiladas miden $f(4) - f(0) = 2$ de alto y $\\Delta x$ de ancho: $2 \\cdot \\tfrac{4}{16} = 0.5$.' },
      'Las tiras se apilan en una columna de alto $f(4) - f(0) = 4 - 2 = 2$ y ancho $\\Delta x = \\tfrac{4}{n}$: $R_n - L_n = \\tfrac{8}{n} \\le 0.5$ pide $n \\ge 16$. El menor es $n = 16$.',
      'Corre todas las tiras a la derecha: se apilan. ¿Qué alto tiene la pila y cuánto mide de ancho?'),
    x('riemann-sigma-arma', 'Escribe $R_6$ para $f(x) = x^2 + 1$ en $[1, 4]$ con sigma: dónde **empieza** y **termina** $i$, el punto $x_i$ y el ancho $\\Delta x$.',
      { c: [1, 0, 1], et: 'f(x) = x² + 1 en [1, 4]', a: 1, b: 4, n: 6, B: { x0: 0, x1: 4.4, y0: 0, y1: 18 }, letra: 'R',
        metas: ['6', '1', '1 + 0.5i', '0.5'], fichas: ['6', '1', '1 + 0.5i', '0.5', '0', '5', '1 + i', '0.5i'],
        mira: ['Hay 6 franjas, una por cada valor de i: el último es 6.', 'Con extremos derechos, la primera altura es la de $x_1$: i empieza en 1.',
          'El punto es $x_i = a + i\\,\\Delta x$, con $a = 1$ y $\\Delta x = 0.5$.', 'El ancho es $\\Delta x = \\tfrac{4 - 1}{6}$.'],
        trampas: { '1:0': 'Con i = 0 tomarías $x_0 = 1$, el extremo izquierdo: eso es $L_6$, no $R_6$.', '0:5': 'Terminar en 5 deja por fuera la última franja (eso con i desde 0 sería $L_6$).',
          '2:1 + i': 'Los cortes no avanzan de 1 en 1: avanzan $\\Delta x = 0.5$.', '2:0.5i': 'Falta el punto de partida $a = 1$: los cortes empiezan en 1, no en 0.' },
        ok: '$R_6 = \\sum_{i=1}^{6} f(1 + 0.5i) \\cdot 0.5$: seis rectángulos, cada uno con la altura de su borde derecho.' },
      'Con $\\Delta x = \\tfrac{4 - 1}{6} = 0.5$ los cortes son $x_i = 1 + 0.5i$. Los extremos derechos son $x_1, \\dots, x_6$, así que $R_6 = \\sum_{i=1}^{6} f(1 + 0.5i) \\cdot 0.5$.',
      'Halla primero $\\Delta x$ y escribe los cortes $x_i = a + i\\,\\Delta x$. ¿Qué valores de i dan los bordes derechos?'),
    x('riemann-odometro', 'Un tren ligero arranca y su velocímetro se lee cada 10 s (tabla). Estima la distancia que recorre en los 50 s con los **extremos izquierdos**: lleva el odómetro a ese valor.',
      { t: [0, 10, 20, 30, 40, 50], v: [6, 9, 12, 14, 15, 16], modo: 'izq', min: 400, max: 800, paso: 20, d0: 400, B: { x0: 0, x1: 54, y0: 0, y1: 18 }, dy: 6, et: 'distancia estimada (m)',
        mira: { otra: 'Esa es la estimación con los extremos derechos. Con los izquierdos, cada tramo usa la velocidad del comienzo.',
          todos: 'Sumaste las seis lecturas: hay solo cinco tramos, y la última lectura no empieza ninguno.',
          otro: 'Cada tramo aporta velocidad × 10 s. Suma las velocidades del comienzo de cada tramo y multiplica.' },
        ok: 'Con extremos izquierdos: $(6 + 9 + 12 + 14 + 15) \\cdot 10 = 560$ m.' },
      'Hay cinco tramos de 10 s. Con la velocidad del comienzo de cada uno: $(6 + 9 + 12 + 14 + 15) \\cdot 10 = 56 \\cdot 10 = 560$ m.',
      'Cada tramo es un rectángulo de base 10 s. ¿Qué lectura usa cada tramo si se toma su comienzo?'),
    x('franjas-tanque', 'Un caudalímetro mide cuántos litros por minuto entran a un tanque. Estima el volumen con la regla de cada tiro: fija los litros y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Lecturas cada 2 min: 10, 15, 18, 22 y 25 L/min. Estima los litros de los 8 minutos con los **extremos izquierdos**.', t: [0, 2, 4, 6, 8], r: [10, 15, 18, 22, 25],
        barras: [[0, 2, 10], [2, 4, 15], [4, 6, 18], [6, 8, 22]], regla: 'extremos izquierdos', max: 20, ymax: 30, et: 'Volumen estimado' },
      { q: 'Otra llave entrega cada vez menos: 30, 26, 20 y 12 L/min cada 5 min. Estima los litros de los 15 minutos con los **extremos derechos**.', t: [0, 5, 10, 15], r: [30, 26, 20, 12],
        barras: [[0, 5, 26], [5, 10, 20], [10, 15, 12]], regla: 'extremos derechos', max: 40, ymax: 36, et: 'Volumen estimado' },
      { q: 'Lecturas cada 3 min: 8, 12, 17, 23 y 30 L/min. Con **2 tramos de 6 minutos** y sus **puntos medios**, estima los litros de los 12 minutos.', t: [0, 3, 6, 9, 12], r: [8, 12, 17, 23, 30],
        barras: [[0, 6, 12], [6, 12, 23]], regla: 'puntos medios', max: 30, ymax: 32, et: 'Volumen estimado' }] },
      'Izquierdos: $(10 + 15 + 18 + 22) \\cdot 2 = 130$ L. Derechos: $(26 + 20 + 12) \\cdot 5 = 290$ L. Puntos medios de $[0, 6]$ y $[6, 12]$ (en 3 y 9 min): $(12 + 23) \\cdot 6 = 210$ L.',
      'Cada tramo aporta caudal × duración. Mira qué lectura toca a cada tramo según la regla, y cuántos minutos dura.'),
    sol('Estima el área bajo $f(x) = 2x + 1$ en $[0, 4]$ con $R_4$ y compárala con el área verdadera.',
      ['Cada franja mide $\\Delta x = \\tfrac{4 - 0}{4} =$ [[1]]', 'Con extremos derechos las alturas son $f(1), f(2), f(3)$ y [[f(4)]]', 'Esas alturas valen 3, 5, 7 y [[9]]',
        'La suma es $R_4 = (3 + 5 + 7 + 9) \\cdot 1 =$ [[24]]', 'Como $f$ crece, el área verdadera es [[menor]] que $R_4$'], ['f(0)', '16', 'mayor', '2'],
      '$\\Delta x = 1$ y los extremos derechos son 1, 2, 3, 4: $R_4 = 3 + 5 + 7 + 9 = 24$. Como $f$ crece, cada rectángulo se pasa de la curva, así que $A < 24$ (de hecho, el trapecio da $A = 20$).',
      'Los extremos derechos de 4 franjas de ancho 1 empiezan en $x = 1$. Si la función sube, ¿el rectángulo del borde derecho queda arriba o abajo de la curva?'),
    err('Se estima el área bajo $f(x) = x^2$ en $[0, 6]$ con $M_3$, los puntos medios de 3 franjas. Uno de los pasos está mal.',
      ['Cada franja mide $\\Delta x = 2$', 'Los puntos medios son $1, 3$ y $5$', 'Las alturas son $f(1) = 1$, $f(3) = 9$ y $f(5) = 25$', 'Entonces $M_3 = 1 + 9 + 25 = 35$'], 3,
      ['Entonces $M_3 = (1 + 9 + 25) \\cdot 2 = 70$', 'Entonces $M_3 = (1 + 9 + 25) \\cdot 3 = 105$', 'Entonces $M_3 = (0 + 4 + 16) \\cdot 2 = 40$'],
      'Cada rectángulo es altura × base, y la base es $\\Delta x = 2$: $M_3 = (1 + 9 + 25) \\cdot 2 = 70$. Sumar solo las alturas olvida el ancho.',
      'Revisa la última cuenta: ¿qué es el área de un rectángulo? Mira si se usó el ancho de las franjas.'),
    opc('Si $f$ es positiva y **decreciente** en $[a, b]$ y $A$ es el área bajo su gráfica, para cualquier número de franjas $n$ se cumple:',
      ['$L_n \\le A \\le R_n$', '$R_n \\le A \\le L_n$', '$L_n = R_n = A$', '$A \\le L_n$ y $A \\le R_n$'], 1,
      'Si $f$ baja, en cada franja la altura menor está en el borde derecho: los rectángulos de $R_n$ quedan bajo la curva y los de $L_n$ la sobrepasan. Por eso $R_n \\le A \\le L_n$.',
      'Dibuja una curva que baja y una franja: ¿en qué borde la altura es menor?'),
  ], [
    ['Con extremos derechos, la tapa de cada rectángulo toca la curva en el borde derecho de su franja.',
      x('riemann-tapas', 'Sobre $[0, 4]$ con **4 franjas**, cada rectángulo debe tener la altura de la curva en el **extremo derecho** de su franja. Ajusta las cuatro tapas.',
        { c: [8, 0, -0.5], et: 'f(x) = 8 − x²/2', a: 0, b: 4, n: 4, modo: 'der', B: { x0: 0, x1: 4.3, y0: 0, y1: 8 }, dx: 1, dy: 2, ph: 0.5, h0: 2,
          mira: { izq: 'Esas son las alturas de los extremos izquierdos. La regla pide el borde derecho de cada franja.', der: '',
            medio: 'Esas son las alturas de los puntos medios. La regla pide el borde derecho de cada franja.',
            otro: 'Alguna tapa no está a la altura de la curva en el borde derecho de su franja.' },
          ok: '$R_4 = 1 \\cdot (7.5 + 6 + 3.5 + 0) = 17$.' },
        'Las franjas miden 1 y sus bordes derechos son 1, 2, 3, 4: $f = 7.5, 6, 3.5, 0$. Así $R_4 = 17$; como $f$ baja, queda por debajo del área.',
        'El borde derecho de la franja $i$ es $x_i = i$. Evalúa ahí la función.')],
    ['La distancia se estima sumando velocidad × tiempo en cada tramo de la tabla.',
      x('riemann-odometro', 'Un carro frena y su velocidad se lee cada 2 s (tabla). Estima la distancia de frenado en los 8 s con los **extremos derechos**: lleva el odómetro a ese valor.',
        { t: [0, 2, 4, 6, 8], v: [20, 18, 15, 11, 6], modo: 'der', min: 60, max: 160, paso: 4, d0: 60, B: { x0: 0, x1: 8.6, y0: 0, y1: 22 }, dy: 10, et: 'distancia estimada (m)',
          mira: { otra: 'Esa es la estimación con los extremos izquierdos. Con los derechos, cada tramo usa la velocidad del final.',
            todos: 'Sumaste las cinco lecturas: solo hay cuatro tramos, y la primera lectura no termina ninguno.',
            otro: 'Cada tramo aporta velocidad × 2 s. Suma las velocidades del final de cada tramo y multiplica.' },
          ok: 'Con extremos derechos: $(18 + 15 + 11 + 6) \\cdot 2 = 100$ m.' },
        'Cuatro tramos de 2 s, con la velocidad del final de cada uno: $(18 + 15 + 11 + 6) \\cdot 2 = 50 \\cdot 2 = 100$ m.',
        'El final de cada tramo es la lectura siguiente. Multiplica cada una por los 2 segundos del tramo.')],
    ['Para estimar con extremos derechos se usan las lecturas del final de cada tramo, y cada una se multiplica por la duración del tramo.',
      opc('Un auto registra su velocidad en $t = 0, 4, 8, 12$ s: 10, 14, 17 y 19 m/s. La estimación de la distancia de los 12 s con **extremos derechos** es:',
        ['$(10 + 14 + 17) \\cdot 4 = 164$ m', '$(10 + 14 + 17 + 19) \\cdot 4 = 240$ m', '$14 + 17 + 19 = 50$ m', '$(14 + 17 + 19) \\cdot 4 = 200$ m'], 3,
        'Hay tres tramos de 4 s; con el final de cada uno: $(14 + 17 + 19) \\cdot 4 = 200$ m. La primera opción usa los extremos izquierdos y la tercera olvida el ancho de 4 s.',
        'Cuenta los tramos y mira qué lectura toca a cada uno si se toma el final.')],
  ]);
})();
;
//#archivo js/courses/integral-int-3.js
// Cálculo Integral · lección int-3 «La integral definida» (spec 2026-12-07-curso-calculo-integral). Juegos en
// js/games/int-escena-3.js; explicación en js/explora-int-3.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-3', guion(
    ['Del límite a la integral', 'Las sumas de Riemann $\\sum f(x_i^*)\\,\\Delta x$ se acercan a un número cuando $n$ crece: ese número es $\\int_a^b f(x)\\,dx$. $f$ es el integrando; $a$ y $b$, los límites.'],
    ['Variable muda', 'La letra de adentro no importa: $\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt$. La integral definida es un número, no una función de $x$.'],
    ['Área neta', 'Donde $f$ es negativa, $f(x_i)\\,\\Delta x$ es negativo: el área de arriba del eje suma y la de abajo resta. La integral es el área neta.'],
    ['Con geometría', 'Si la región es un triángulo, un trapecio o un semicírculo, su área con signo da la integral sin calcular ningún límite.'],
    ['Por definición', 'Con $\\Delta x = \\tfrac{b - a}{n}$ y $x_i = a + i\\,\\Delta x$ se escribe $R_n$, se simplifica con las fórmulas de $\\sum i$ y $\\sum i^2$ y se toma el límite.']), [
    x('riemann-con-signo', 'La gráfica es $f(x) = 3 - x$ en $[0, 6]$, con **6** rectángulos y extremos derechos. Arrastra cuánto suman los de **arriba**, los de **abajo** y el total $R_6$.',
      { c: [3, -1], a: 0, b: 6, n: 6, B: { x0: 0, x1: 6.5, y0: -3.5, y1: 3.5 }, et: ['suman los de arriba', 'suman los de abajo', 'R₆, todos'],
        metas: ['3', '−6', '−3'], fichas: ['3', '−6', '−3', '9', '6', '0'], exacta: 0,
        mira: ['Arriba quedan los rectángulos con $f(x_i) > 0$: alturas 2 y 1, cada uno de ancho 1.', 'Abajo quedan los de $f(x_i) < 0$: alturas $-1$, $-2$ y $-3$; esos productos son negativos.', '$R_6$ junta todos los rectángulos con su signo: lo de arriba más lo de abajo.'],
        trampas: { '1:6': 'Los de abajo tienen altura negativa: su producto $f(x_i)\\,\\Delta x$ es negativo.', '2:9': 'Sumaste tamaños: en una suma de Riemann lo de abajo resta.', '2:0': 'Cero es la integral exacta, no $R_6$: con seis rectángulos la suma todavía se equivoca.' },
        ok: 'Arriba 3, abajo −6: R₆ = −3. La integral exacta vale 0; los rectángulos aún no la alcanzan.' },
      'Con $\\Delta x = 1$ y $x_i = 1, 2, \\dots, 6$ las alturas son $2, 1, 0, -1, -2, -3$. Arriba suman $3$, abajo $-6$ y $R_6 = -3$. La integral exacta es $0$ (dos triángulos de área $4.5$, uno arriba y otro abajo).',
      'Cada rectángulo vale $f(x_i)\\,\\Delta x$, con $x_i$ el extremo derecho de su franja. Si $f(x_i)$ es negativo, ese producto también lo es.'),
    x('limite-suma-integral', 'Este límite de sumas de Riemann es una integral definida $\\int_a^b f(x)\\,dx$. Arrastra **a**, **b** y el integrando **f(x)**.',
      { suma: 'Σ (1 + 3i/n)² · 3/n', metas: ['1', '4', 'x²'], fichas: ['1', '4', 'x²', '0', '3', 'x', '3x²'],
        dx: 'Δx = 3/n = (4 − 1)/n', xi: 'xᵢ = 1 + 3i/n va de 1 + 3/n hasta 1 + 3 = 4',
        mira: ['Con $i = 0$ el punto sería $1 + 0$: ahí empieza el intervalo.', 'El último punto, con $i = n$, es $1 + \\tfrac{3n}{n}$.', 'La altura de cada rectángulo es el paréntesis al cuadrado, $x_i^2$.'],
        trampas: { '0:0': 'Si empezara en 0, los puntos serían $\\tfrac{3i}{n}$, sin el 1 delante.', '1:3': '3 es el ancho $b - a$, no el final: el intervalo arranca en 1.', '2:3x²': 'El $\\tfrac{3}{n}$ es $\\Delta x$, el ancho: no va dentro de la altura.', '2:x': 'Falta el cuadrado: la altura es $\\left(1 + \\tfrac{3i}{n}\\right)^2$, o sea $x_i^2$.' },
        ok: 'Δx = 3/n y xᵢ = 1 + 3i/n: es la integral de x² de 1 a 4.' },
      'El factor $\\tfrac{3}{n}$ es $\\Delta x = \\tfrac{b - a}{n}$ y $x_i = 1 + \\tfrac{3i}{n}$ arranca en $a = 1$; con $i = n$ llega a $b = 4$. La altura es $x_i^2$, así que el límite es $\\int_1^4 x^2\\,dx$.',
      'Busca tres cosas: el ancho $\\Delta x$ (lo que multiplica afuera), el punto $x_i$ (lo que va dentro de $f$) y qué le hace $f$ a ese punto.'),
    x('integral-por-definicion', 'Ya está escrita $R_n$ para $\\int_0^2 (x^2 + 1)\\,dx$ con extremos derechos. Arrastra el punto de la recta al valor de $\\lim_{n \\to \\infty} R_n$.',
      { c: [1, 0, 1], a: 0, b: 2, B: { x0: 0, x1: 2.2, y0: 0, y1: 5.5 }, L: 14, den: 3, max: 18, L0: 0,
        lineas: ['∫ de 0 a 2 de (x² + 1) dx', 'Δx = 2/n,  xᵢ = 2i/n', 'Rₙ = Σ [(2i/n)² + 1] · (2/n)', '    = (8/n³) · Σ i² + (2/n) · Σ 1', '    = (4/3)(n + 1)(2n + 1)/n² + 2'],
        trampas: { 8: '$\\tfrac{8}{3}$ es solo la parte de $\\sum i^2$: falta el 2 que deja $\\tfrac{2}{n} \\sum 1$.', 6: '2 es solo la parte constante: la otra, $\\tfrac{4}{3} \\cdot \\tfrac{(n+1)(2n+1)}{n^2}$, no se va a cero.',
          10: '$\\tfrac{(n+1)(2n+1)}{n^2}$ se acerca a 2, no a 1: el $2n$ del segundo factor deja un 2.', 4: '$\\tfrac{4}{3}$ es solo el número de adelante: falta el límite de la fracción con $n$ y el $+2$.' },
        mira: 'Toma el límite de cada parte: $\\tfrac{n+1}{n} \\to 1$ y $\\tfrac{2n+1}{n} \\to 2$; después suma el 2.',
        ok: 'R₄ = 5.75, R₁₀ = 5.08, R₁₀₀ ≈ 4.71: se acercan a 14/3.' },
      '$\\tfrac{(n+1)(2n+1)}{n^2} = \\tfrac{n+1}{n} \\cdot \\tfrac{2n+1}{n} \\to 1 \\cdot 2 = 2$, así que $R_n \\to \\tfrac{4}{3} \\cdot 2 + 2 = \\tfrac{14}{3} \\approx 4.67$.',
      'Separa $R_n$ en sus dos partes y mira a qué se acerca cada fracción cuando $n$ es enorme: divide cada factor entre $n$.'),
    x('integral-por-piezas', 'La gráfica de $f$ en $[0, 6]$ va por tramos: un triángulo de 0 a 2 y, de 2 a 6, medio círculo de radio 2 (en $x = 2$ da un salto). Arrastra el valor de cada **integral**, con su signo.',
      { piezas: [{ a: 0, b: 2, ya: 0, yb: 2 }, { c: 4, r: 2, s: -1 }], B: { x0: 0, x1: 6.3, y0: -2.5, y1: 2.5 },
        et: ['∫₀² f(x) dx', '∫₂⁶ f(x) dx', '∫₀⁶ f(x) dx'], metas: ['2', '−2π', '2 − 2π'], fichas: ['2', '−2π', '2 − 2π', '2π', '4', '2 + 2π', '−4π'], valores: ['2', '−2π'],
        mira: ['De 0 a 2 hay un triángulo de base 2 y altura 2, sobre el eje.', 'De 2 a 6 hay medio círculo de radio 2 bajo el eje: mide $\\tfrac{\\pi r^2}{2}$ y cuenta negativo.', 'La integral de 0 a 6 junta las dos partes, cada una con su signo.'],
        trampas: { '0:4': 'El triángulo mide base por altura entre 2: $\\tfrac{2 \\cdot 2}{2}$.', '1:2π': 'Esa región está bajo el eje: su integral es negativa.', '1:−4π': '$\\pi \\cdot 2^2 = 4\\pi$ es el círculo entero; aquí hay solo la mitad.', '2:2 + 2π': 'Sumaste áreas sin signo: el semicírculo de abajo resta.' },
        ok: 'Triángulo 2 arriba, semicírculo 2π abajo: la integral es 2 − 2π ≈ −4.28.' },
      'Triángulo: $\\tfrac{2 \\cdot 2}{2} = 2$. Semicírculo de radio 2 bajo el eje: $-\\tfrac{\\pi \\cdot 2^2}{2} = -2\\pi$. En total, $\\int_0^6 f = 2 - 2\\pi \\approx -4.28$: pesa más lo de abajo.',
      'Mide cada región con su fórmula de área y ponle signo: positivo si está sobre el eje, negativo si está debajo.'),
    x('area-neta-trapecio', 'La recta sale de $(0, 1)$ y llega a $(4, h)$. Arrastra su final hasta que $\\int_0^4 f(x)\\,dx = -2$.',
      { L: 4, y0: 1, meta: -2, hmin: -4, hmax: 5, h0: 3, B: { x0: 0, x1: 4.5, y0: -4.5, y1: 5.5 },
        sin2: 'Así $(1 + h) \\cdot 4$ da $-2$, pero el trapecio mide la semisuma de sus lados: falta dividir entre 2.',
        positiva: 'Así la integral da $+2$: la región quedó sobre todo arriba del eje. Una integral de $-2$ necesita más región abajo.',
        ok: 'Un triángulo pequeño arriba y uno mayor abajo: (1 + (−2))/2 · 4 = −2.' },
      'Para una recta, la integral es la semisuma de las alturas de los extremos por el ancho, aunque cruce el eje: $\\tfrac{1 + h}{2} \\cdot 4 = -2$ da $1 + h = -1$ y $h = -2$.',
      'Con una recta, el área con signo es un trapecio: promedio de las dos alturas por el ancho. Las alturas negativas restan solas.'),
    x('area-neta-limite', 'La recta es $f(x) = x - 2$. Arrastra el límite **b** hasta que $\\int_0^b f(x)\\,dx = 0$ (con $b > 0$).',
      { m: 1, c: -2, B: { x0: 0, x1: 6.3, y0: -2.5, y1: 4.5 }, bmax: 6, b0: 1, funi: 'x − 2', ftex: 'x - 2',
        trampa: 'En $b = 2$ solo está la parte de abajo: la integral vale $-2$. Sigue hasta que lo de arriba la compense.',
        ok: 'Los dos triángulos miden 2: uno resta y otro suma, y la integral neta es 0.' },
      'De 0 a 2 hay un triángulo bajo el eje de área 2 (cuenta $-2$). Pasado el 2, el triángulo de arriba tiene base $b - 2$ y altura $b - 2$: con $b = 4$ mide 2 y compensa. $\\int_0^4 (x - 2)\\,dx = 8 - 8 = 0$.',
      'Lo de abajo del eje resta. Busca el $b$ en que el triángulo de arriba mide lo mismo que el de abajo.'),
    x('dron-area-neta', 'Un dron vuela en vertical con la velocidad de la gráfica: positiva sube, negativa baja. Fija la **altura final** y suéltalo. Puedes fallar **una** vez.', { tiros: [
      { q: 'Parte del suelo con $v(t) = 6 - t$ m/s durante 8 s. ¿A qué altura termina?', pts: [[0, 6], [8, -2]], r: 16, dist: 20, c: '$\\int_0^8 (6 - t)\\,dt = 18 - 2 = 16$ m' },
      { q: 'Parte del suelo, sube con un triángulo de velocidad (pico de 5 m/s, 4 s) y luego baja a 3 m/s durante 2 s. ¿Altura final?', pts: [[0, 0], [2, 5], [4, 0], [4, -3], [6, -3]], r: 4, dist: 16, c: '$\\tfrac{4 \\cdot 5}{2} - 3 \\cdot 2 = 10 - 6 = 4$ m' },
      { q: 'Parte del suelo; la velocidad pasa de 2 a 4 m/s en 2 s y luego baja en línea recta hasta $-4$ m/s en $t = 6$. ¿Altura final?', pts: [[0, 2], [2, 4], [6, -4]], r: 6, dist: 14, c: '$6 + 4 - 4 = 6$ m' }] },
      'La altura final es el área neta bajo $v(t)$: $18 - 2 = 16$; $10 - 6 = 4$; trapecio $\\tfrac{2 + 4}{2} \\cdot 2 = 6$, más un triángulo de 4 arriba y otro de 4 abajo: $6$.',
      'Parte la gráfica donde cruza el eje. Cada región es un triángulo o un trapecio: la de arriba sube, la de abajo baja.'),
    sol('Calcula por definición $\\int_0^3 2x\\,dx$ con extremos derechos.',
      ['El ancho de cada franja es $\\Delta x =$ [[3/n]]', 'El extremo derecho es $x_i =$ [[3i/n]], con altura $f(x_i) = \\tfrac{6i}{n}$', 'Así $R_n = \\tfrac{18}{n^2} \\sum i = \\tfrac{18}{n^2} \\cdot \\tfrac{n(n+1)}{2} = 9 \\cdot \\tfrac{n+1}{n}$, y su límite es [[9]]', 'Lo confirma el triángulo de base 3 y altura [[6]]'],
      ['1/n', '18', '3'],
      '$\\Delta x = \\tfrac{3}{n}$, $x_i = \\tfrac{3i}{n}$ y $R_n = 9 \\cdot \\tfrac{n+1}{n} \\to 9$. El triángulo bajo $y = 2x$ de 0 a 3 tiene base 3 y altura 6: $\\tfrac{3 \\cdot 6}{2} = 9$.',
      'El ancho es $\\tfrac{b - a}{n}$ y el punto $i$-ésimo avanza $i$ anchos desde $a$. Para el límite, mira a qué se acerca $\\tfrac{n+1}{n}$.'),
    err('Se calcula $\\int_{-1}^{3} (x - 1)\\,dx$ con áreas. Uno de los pasos está mal.',
      ['La recta corta el eje en $x = 1$', 'De $-1$ a $1$ queda un triángulo bajo el eje, de área $2$', 'De $1$ a $3$ queda un triángulo sobre el eje, de área $2$', 'La integral es $2 + 2 = 4$'], 3,
      ['La integral es $-2 + 2 = 0$', 'La integral es $2 \\cdot 2 = 4$', 'La integral es $\\tfrac{2 + 2}{2} = 2$'],
      'El triángulo de abajo cuenta negativo: $\\int_{-1}^{3} (x - 1)\\,dx = -2 + 2 = 0$. Lo que da 4 es el área total sin signo, otra cosa.',
      'Repasa qué pasa con las regiones que están bajo el eje cuando se calcula una integral.'),
    opc('El valor de $\\int_{-5}^{5} \\sqrt{25 - x^2}\\,dx$ es:', ['$25\\pi$', '$\\tfrac{25\\pi}{4}$', '$\\tfrac{25\\pi}{2}$', '$10\\pi$'], 2,
      '$y = \\sqrt{25 - x^2}$ es la mitad de arriba del círculo $x^2 + y^2 = 25$, de radio 5. De $-5$ a $5$ la región es el semicírculo completo: $\\tfrac{\\pi \\cdot 5^2}{2} = \\tfrac{25\\pi}{2}$.',
      'Eleva al cuadrado $y = \\sqrt{25 - x^2}$: ¿qué figura conocida aparece? Mira qué parte de ella cubre el intervalo.'),
  ], [
    ['El área bajo el eje resta: el límite b es donde las dos partes se compensan.',
      x('area-neta-limite', 'La recta es $f(x) = 3 - x$. Arrastra el límite **b** hasta que $\\int_0^b f(x)\\,dx = 0$ (con $b > 0$).',
        { m: -1, c: 3, B: { x0: 0, x1: 7.3, y0: -4.5, y1: 3.5 }, bmax: 7, b0: 1, funi: '3 − x', ftex: '3 - x',
          trampa: 'En $b = 3$ solo está la parte de arriba: la integral vale $4.5$. Sigue hasta que lo de abajo la compense.',
          ok: 'Arriba un triángulo de 4.5, abajo otro de 4.5: la integral neta es 0.' },
        'De 0 a 3 hay un triángulo sobre el eje de área $4.5$. Pasado el 3 el de abajo tiene base y altura $b - 3$: con $b = 6$ mide $4.5$. $\\int_0^6 (3 - x)\\,dx = 18 - 18 = 0$.',
        'Lo de abajo del eje resta. Busca el $b$ en que el triángulo de abajo mide lo mismo que el de arriba.')],
    ['Cada región conocida se mide con su fórmula y lleva el signo de su lado del eje.',
      x('integral-por-piezas', 'La gráfica de $f$ en $[0, 6]$ es medio círculo de radio 2 y un triángulo. Arrastra el valor de cada **integral**, con su signo.',
        { piezas: [{ c: 2, r: 2, s: 1 }, { a: 4, b: 6, ya: 0, yb: -3 }], B: { x0: 0, x1: 7, y0: -3.3, y1: 2.2 },
          et: ['∫₀⁴ f(x) dx', '∫₄⁶ f(x) dx', '∫₀⁶ f(x) dx'], metas: ['2π', '−3', '2π − 3'], fichas: ['2π', '−3', '2π − 3', '4π', '3', '2π + 3', '−6'], valores: ['2π', '−3'],
          mira: ['De 0 a 4 hay medio círculo de radio 2 sobre el eje: $\\tfrac{\\pi r^2}{2}$.', 'De 4 a 6 hay un triángulo de base 2 y altura 3 bajo el eje: cuenta negativo.', 'La integral de 0 a 6 junta las dos partes, cada una con su signo.'],
          trampas: { '0:4π': '$4\\pi$ es el círculo entero; aquí solo está la mitad.', '1:3': 'Ese triángulo está bajo el eje: su integral es negativa.', '1:−6': 'Base por altura entre 2: $\\tfrac{2 \\cdot 3}{2}$.', '2:2π + 3': 'Sumaste áreas sin signo: el triángulo de abajo resta.' },
          ok: 'Semicírculo 2π arriba, triángulo 3 abajo: la integral es 2π − 3 ≈ 3.28.' },
        'Semicírculo: $\\tfrac{\\pi \\cdot 2^2}{2} = 2\\pi$. Triángulo bajo el eje: $-\\tfrac{2 \\cdot 3}{2} = -3$. En total $2\\pi - 3 \\approx 3.28$.',
        'Mide cada región con su fórmula de área y ponle el signo de su lado del eje.')],
    ['El factor de afuera es Δx = (b − a)/n y lo que va dentro de f es xᵢ = a + iΔx.',
      opc('El límite $\\lim_{n \\to \\infty} \\sum_{i=1}^{n} \\left(2 + \\tfrac{5i}{n}\\right)^3 \\tfrac{5}{n}$ es igual a:', ['$\\int_2^7 x^3\\,dx$', '$\\int_0^5 x^3\\,dx$', '$\\int_2^5 x^3\\,dx$', '$\\int_0^7 x^3\\,dx$'], 0,
        'El factor $\\tfrac{5}{n}$ es $\\Delta x = \\tfrac{b - a}{n}$ y $x_i = 2 + \\tfrac{5i}{n}$ arranca en $a = 2$; con $i = n$ llega a $b = 7$. La altura es $x_i^3$.',
        'Identifica $\\Delta x$ y $x_i$: el intervalo empieza donde $x_i$ vale con $i = 0$ y termina donde vale con $i = n$.')],
  ]);
})();
;
//#archivo js/courses/integral-int-4.js
// Cálculo Integral · lección int-4 «Propiedades y valor medio» (spec 2026-12-07-curso-calculo-integral). Juegos en
// js/games/int-escena-4.js; explicación en js/explora-int-4.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-4', guion(
    ['Reglas de la integral', 'Las integrales se escalan y se suman como las áreas: $\\int (af + bg) = a\\int f + b\\int g$. Además $\\int_a^a f = 0$ e invertir los límites cambia el signo: $\\int_b^a f = -\\int_a^b f$.'],
    ['Partir el intervalo', 'Una pared en $c$ parte la región en dos piezas: $\\int_a^b f = \\int_a^c f + \\int_c^b f$.'],
    ['Comparar y acotar', 'Si $f \\le g$ en $[a, b]$, entonces $\\int_a^b f \\le \\int_a^b g$. Con el mínimo $m$ y el máximo $M$ de $f$ en el intervalo: $m(b-a) \\le \\int_a^b f \\le M(b-a)$.'],
    ['Nivelar la montaña', 'El valor promedio $\\tfrac{1}{b-a}\\int_a^b f(x)\\,dx$ es la altura del rectángulo que tiene la misma área que la región: lo que sobra arriba llena los huecos de abajo.'],
    ['El punto c', 'Si $f$ es continua, toma su valor promedio en algún $c$ de $[a, b]$: $\\int_a^b f(x)\\,dx = f(c)(b-a)$. Es el teorema del valor medio para integrales.']), [
    x('integral-trozos-reglas', 'Se sabe que $\\int_0^5 f = 9$, $\\int_0^2 f = 4$ y $\\int_0^5 g = -3$. Usa las **reglas** de la integral y arrastra el valor de cada una.',
      { datos: ['∫₀⁵ f dx = 9', '∫₀² f dx = 4', '∫₀⁵ g dx = −3'], filas: ['∫₂⁵ f(x) dx', '∫₅² f(x) dx', '∫₀⁵ (2f − g) dx', '∫₃³ g(x) dx'],
        cuentas: ['∫₀⁵ − ∫₀² = 9 − 4', 'límites al revés: −∫₂⁵ f', '2·9 − (−3) = 18 + 3', 'mismo límite: sin ancho'],
        metas: ['5', '−5', '21', '0'], fichas: ['5', '−5', '21', '0', '13', '15', '−21'],
        mira: ['$\\int_0^5$ es la pieza de 0 a 2 más la de 2 a 5: despeja la de 2 a 5.', 'Los límites van de 5 a 2, al revés que en la anterior.', 'Saca las constantes: dos veces la de f, menos la de g. Cuida el signo de $-3$.', 'Cuando los dos límites son iguales no hay franja.'],
        trampas: { '0:13': 'Sumaste las dos, pero $\\int_0^5$ ya contiene a $\\int_0^2$: para quedarte con la pieza de 2 a 5 hay que restar.', '0:−5': 'Ese es el valor con los límites al revés; aquí van de 2 a 5, en el orden de siempre.',
          '1:5': 'Los límites van de 5 a 2: invertirlos cambia el signo de la integral.', '2:15': 'Restar $\\int g = -3$ es sumar 3: $18 - (-3) = 21$, no $18 - 3$.', '2:−21': 'Ese signo sobra: $2 \\cdot 9$ es positivo y restar $-3$ suma.' },
        ok: 'Piezas que se suman, límites al revés que cambian el signo, constantes que salen y un intervalo sin ancho que da cero.' },
      '$\\int_2^5 f = 9 - 4 = 5$; $\\int_5^2 f = -5$; $\\int_0^5 (2f - g) = 2 \\cdot 9 - (-3) = 21$; $\\int_3^3 g = 0$ porque no hay ancho.',
      'Piensa en áreas: $\\int_0^5$ se parte en la pieza de 0 a 2 y la de 2 a 5. Recorrer al revés cambia el signo, y las constantes salen de la integral.'),
    x('integral-parte-intervalo', 'El caudal que entra a un tanque crece como $f(t) = t$ litros por minuto. En 8 minutos entran $\\int_0^8 t\\,dt = 32$ litros. Arrastra la pared **c** para que **de c a 8** entren **14** litros.',
      { m: 1, q: 0, a: 0, b: 8, der: 14, c: 6, c0: 1, y1: 9,
        mira: ['A la derecha de la pared todavía queda demasiada área: córrela hacia la derecha.', 'A la derecha de la pared quedó muy poca área: córrela hacia la izquierda.'],
        ok: 'Las dos piezas suman el total: $18 + 14 = 32$. Partir el intervalo no cambia el área, solo la reparte.' },
      'Si $\\int_c^8 t\\,dt = 14$, la pieza de la izquierda es $\\int_0^c t\\,dt = 32 - 14 = 18$. Es un triángulo de base $c$ y altura $c$: $\\tfrac{c^2}{2} = 18$, así que $c = 6$.',
      'Usa $\\int_0^8 = \\int_0^c + \\int_c^8$: primero averigua cuánta área debe quedar a la izquierda, y esa pieza es un triángulo.'),
    x('integral-compara-curvas', 'Sin calcular las integrales, compara cada pareja mirando cuál curva va **por encima** en el intervalo. Arrastra **<**, **>** o **=**. Ojo con el orden de los límites.',
      { filas: [{ a: 0, b: 1, f: 'x3', g: 'x', vf: '1/4', vg: '1/2' }, { a: 0, b: 4, f: 'rx', g: 'x2m', vf: '16/3', vg: '4' }, { a: 3, b: 1, f: 'x2', g: 'x', vf: '−26/3', vg: '−4' }],
        metas: ['<', '>', '<'], fichas: ['<', '>', '<', '='],
        mira: ['Entre 0 y 1, al elevar al cubo un número se achica: $0.5^3 = 0.125$.', 'Entre 0 y 4 la raíz va por encima de la recta $\\tfrac{x}{2}$: solo se tocan en los extremos.', 'Entre 1 y 3 la parábola va por encima, pero estos límites van de 3 a 1.'],
        trampas: { '2:>': 'Entre 1 y 3, $x^2 \\ge x$, pero los límites van de 3 a 1: invertirlos cambia el signo de las dos integrales y voltea la desigualdad.', '0:=': 'Solo se tocan en 0 y en 1; entre medio $x^3$ va por debajo, así que su área es menor.', '1:=': 'Solo se tocan en 0 y en 4; entre medio la raíz va arriba, así que su área es mayor.' },
        ok: 'La curva de arriba encierra más área; y si los límites van al revés, las dos áreas cambian de signo y la desigualdad se voltea.' },
      'En $[0, 1]$: $x^3 \\le x$, así que $\\tfrac{1}{4} < \\tfrac{1}{2}$. En $[0, 4]$: $\\sqrt{x} \\ge \\tfrac{x}{2}$, así que $\\tfrac{16}{3} > 4$. En $[1, 3]$, $x^2 \\ge x$, pero de 3 a 1 queda $-\\tfrac{26}{3} < -4$.',
      'Mira el dibujo de cada renglón: la curva que va por encima en todo el intervalo encierra más área. Después revisa si los límites van de menor a mayor.'),
    x('cota-alturas-min-max', 'La gráfica es $f(x) = x^2 - 4x + 7$ en $[1, 5]$. Arrastra la recta **m** a la altura del **mínimo** de f y la **M** a la del **máximo** en ese intervalo: así quedan las cotas de $\\int_1^5 f(x)\\,dx$.',
      { cs: [7, -4, 1], a: 1, b: 5, x1: 6, y1: 13, m: 3, M: 12, m0: 0, M0: 13,
        ok: 'Con $m = 3$ y $M = 12$ el área queda atrapada: $12 \\le \\int_1^5 f \\le 48$. (Vale $\\tfrac{64}{3} \\approx 21.3$.)' },
      'El mínimo está en el vértice: $f(2) = 4 - 8 + 7 = 3$. El máximo, en el extremo derecho: $f(5) = 25 - 20 + 7 = 12$. Las cotas son $3 \\cdot 4 = 12$ y $12 \\cdot 4 = 48$.',
      'No basta con mirar las puntas: la parábola tiene su punto más bajo adentro del intervalo. Busca el vértice y compara con los extremos.'),
    x('valor-medio-nivela', 'El perfil de un montón de arena sobre un cajón de 6 m tiene las alturas del dibujo (en dm). Si se **aplana sin sacar ni meter** arena, ¿a qué altura queda? Arrastra la línea **h**.',
      { pts: [[0, 1], [1, 9], [3, 1], [6, 5]], h: 4, h0: 0, y1: 10, ok: 'El nivel 4 conserva la arena: el rectángulo de $4 \\times 6 = 24$ tiene la misma área que la montaña.' },
      'Por trapecios, el área es $\\tfrac{1 + 9}{2} \\cdot 1 + \\tfrac{9 + 1}{2} \\cdot 2 + \\tfrac{1 + 5}{2} \\cdot 3 = 5 + 10 + 9 = 24$. El valor promedio es $\\tfrac{24}{6} = 4$ dm.',
      'Mide el área de la montaña por trozos (son trapecios) y repártela en todo el ancho: la altura del rectángulo es área entre ancho.'),
    x('valor-medio-punto-c', 'Se sabe que $\\int_1^4 \\tfrac{8}{x^2}\\,dx = 6$. Mueve **c** hasta el punto del **teorema del valor medio**: el rectángulo de altura $f(c)$ sobre $[1, 4]$ debe tener la **misma área**.',
      { k: 8, a: 1, b: 4, I: 6, c: 2, c0: 1, paso: 0.25, y1: 9, dy: 2, ok: 'En $c = 2$, $f(2) = 2$ es el promedio: $2 \\cdot 3 = 6$, el área de la región.' },
      'El promedio es $\\tfrac{6}{4 - 1} = 2$. Se busca $c$ con $\\tfrac{8}{c^2} = 2$: $c^2 = 4$ y $c = 2$, que está en $[1, 4]$.',
      'Primero el valor promedio: la integral entre el ancho del intervalo. Luego busca dónde la curva tiene exactamente esa altura.'),
    x('valor-medio-bomba', 'Una manguera echa un caudal que cambia; una bomba echa siempre lo mismo. Fija el **caudal constante** que llena lo mismo en el mismo tiempo y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'La manguera echa $Q(t) = 2 + t$ litros por minuto durante **6** minutos. ¿Qué caudal constante llena lo mismo?', pts: [[0, 2], [6, 8]], r: 5 },
      { q: 'El caudal sube de 0 a 8 L/min en 4 minutos y se queda en 8 otros 4 minutos. ¿Qué caudal constante iguala el agua de esos 8 minutos?', pts: [[0, 0], [4, 8], [8, 8]], r: 6 },
      { q: 'El caudal sube de 1 a 13 L/min en 3 minutos y baja a 1 en los 2 siguientes. ¿Qué caudal constante llena lo mismo en 5 minutos?', pts: [[0, 1], [3, 13], [5, 1]], r: 7 }] },
      'El caudal medio es el volumen entre el tiempo. Primero: $\\tfrac{30}{6} = 5$. Segundo: $\\tfrac{16 + 32}{8} = 6$. Tercero: $\\tfrac{21 + 14}{5} = 7$ L/min.',
      'El agua que entra es el área bajo $Q(t)$: mídela con triángulos y trapecios y repártela en todos los minutos.'),
    sol('Halla el valor promedio de $f(x) = 6 - 2x$ en $[0, 3]$ y el punto $c$ del teorema del valor medio.',
      ['$\\int_0^3 (6 - 2x)\\,dx$ es un triángulo de base 3 y altura 6: vale [[9]]', 'El valor promedio es $\\tfrac{9}{3 - 0} =$ [[3]]', 'Se resuelve $6 - 2c = 3$: $c =$ [[1.5]]'], ['18', '4.5', '6'],
      'El triángulo tiene área $\\tfrac{3 \\cdot 6}{2} = 9$; el promedio es $\\tfrac{9}{3} = 3$ y $f(c) = 3$ da $2c = 3$, $c = 1.5$, que está en $[0, 3]$.',
      'Mide el área con la figura que forma la recta con los ejes, divídela entre el ancho y busca dónde f vale eso.'),
    err('Con $\\int_1^4 f(x)\\,dx = 5$ y $\\int_1^4 g(x)\\,dx = -2$ se calcula $\\int_4^1 (3f - 2g)\\,dx$. Uno de los pasos está mal.',
      ['$\\int_1^4 (3f - 2g)\\,dx = 3\\int_1^4 f\\,dx - 2\\int_1^4 g\\,dx$', '$= 3 \\cdot 5 - 2 \\cdot (-2) = 19$', '$\\int_4^1 (3f - 2g)\\,dx = 19$: es el mismo intervalo recorrido al revés'], 2,
      ['$\\int_4^1 (3f - 2g)\\,dx = -19$: invertir los límites cambia el signo', '$\\int_4^1 (3f - 2g)\\,dx = 0$: se va y se vuelve por el mismo intervalo', '$\\int_4^1 (3f - 2g)\\,dx = \\tfrac{1}{19}$: invertir los límites invierte el valor'],
      'La linealidad da $\\int_1^4 (3f - 2g) = 15 + 4 = 19$. Al ir de 4 a 1 la integral cambia de signo: $\\int_4^1 (3f - 2g)\\,dx = -19$.',
      'Revisa cada paso con las reglas: las constantes salen, y fíjate en qué orden van los límites de la última integral.'),
    opc('Si $2 \\le f(x) \\le 5$ para todo $x$ en $[1, 7]$, entonces $\\int_1^7 f(x)\\,dx$:', ['puede valer 40', 'vale exactamente 21', 'es menor que 10', 'está entre 12 y 30'], 3,
      'El ancho es $7 - 1 = 6$, así que $2 \\cdot 6 \\le \\int_1^7 f \\le 5 \\cdot 6$: está entre 12 y 30. No tiene por qué valer 21; 40 y menos de 10 son imposibles.',
      'Multiplica la cota de abajo y la de arriba por el ancho del intervalo.'),
  ], [
    ['El valor promedio es el área entre el ancho: la altura que nivela la región sin sacar ni meter.',
      x('valor-medio-nivela', 'El perfil de una duna sobre una franja de 6 m tiene las alturas del dibujo (en dm). Si el viento la deja **plana** sin perder arena, ¿a qué altura queda? Arrastra **h**.',
        { pts: [[0, 3], [1, 8], [3, 3], [6, 6]], h: 5, h0: 0, y1: 10, ok: 'El nivel 5 conserva la arena: $5 \\times 6 = 30$, el área de la duna.' },
        'Por trapecios: $\\tfrac{3 + 8}{2} \\cdot 1 + \\tfrac{8 + 3}{2} \\cdot 2 + \\tfrac{3 + 6}{2} \\cdot 3 = 5.5 + 11 + 13.5 = 30$. El promedio es $\\tfrac{30}{6} = 5$.',
        'Calcula el área por trapecios y divídela entre el ancho de la franja.')],
    ['El c del teorema del valor medio es donde f vale su promedio: $f(c)(b - a) = \\int_a^b f$.',
      x('valor-medio-punto-c', 'Se sabe que $\\int_2^8 \\tfrac{8}{x^2}\\,dx = 3$. Mueve **c** hasta el punto donde el rectángulo de altura $f(c)$ sobre $[2, 8]$ tiene **la misma área**.',
        { k: 8, a: 2, b: 8, I: 3, c: 4, c0: 2, paso: 0.5, y1: 2.5, dy: 0.5, ok: 'En $c = 4$, $f(4) = 0.5$ es el promedio: $0.5 \\cdot 6 = 3$.' },
        'El promedio es $\\tfrac{3}{8 - 2} = 0.5$ y $\\tfrac{8}{c^2} = 0.5$ da $c^2 = 16$, $c = 4$.',
        'Divide la integral entre el ancho y busca dónde la curva tiene esa altura.')],
    ['Invertir los límites cambia el signo; las constantes salen de la integral.',
      opc('Si $\\int_2^6 f(x)\\,dx = 7$, ¿cuánto vale $\\int_6^2 3f(x)\\,dx$?', ['$21$', '$-21$', '$-7$', '$\\tfrac{7}{3}$'], 1,
        'La constante sale: $\\int_2^6 3f = 21$; con los límites al revés cambia el signo: $\\int_6^2 3f = -21$.',
        'Primero saca el 3; después mira en qué orden van los límites.')],
  ]);
})();
;
//#archivo js/courses/integral-int-5.js
// Cálculo Integral · lección int-5 «Antiderivadas» (spec 2026-12-07-curso-calculo-integral). Juegos en js/games/int-escena-5.js;
// explicación en js/explora-int-5.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-5', guion(
    ['Derivar al revés', 'Una primitiva de $f$ es una función $F$ con $F\'(x) = f(x)$: en cada $x$, la pendiente de $F$ es lo que vale $f$. Por ejemplo, $x^2$ es una primitiva de $2x$.'],
    ['Toda una familia', 'Si $F$ es una primitiva, $F + C$ también: subir o bajar la curva no cambia su pendiente. La integral indefinida $\\int f(x)\\,dx = F(x) + C$ es esa familia; la definida es un número.'],
    ['La tabla básica', '$\\int x^r\\,dx = \\tfrac{x^{r+1}}{r+1} + C$ si $r \\neq -1$; $\\int \\tfrac{1}{x}\\,dx = \\ln|x| + C$; $\\int e^x\\,dx = e^x + C$; $\\int \\cos x\\,dx = \\operatorname{sen} x + C$; $\\int \\operatorname{sen} x\\,dx = -\\cos x + C$; $\\int \\sec^2 x\\,dx = \\tan x + C$.'],
    ['Término a término', 'Las constantes salen y las sumas se integran parte por parte. Un producto o un cociente se simplifica antes: $\\int f g \\neq \\int f \\cdot \\int g$.'],
    ['Se comprueba derivando', 'Si al derivar la respuesta vuelve el integrando, está bien. Dos respuestas que se ven distintas pueden ser correctas: difieren en una constante.']), [
    x('primitiva-por-pendientes', 'Arriba está $f$, que vale una constante en cada tramo. Abajo, $F$ empieza en $F(0) = 0$. Arrastra $F(1)$, $F(2)$ y $F(3)$ para que $F$ sea una **primitiva** de $f$: $F\'(x) = f(x)$ en cada tramo.',
      { f: [2, 1, -1], F0: 0, trampa: 'Pusiste las alturas de F iguales a los valores de f. f no es la altura de F: es su pendiente, lo que F sube o baja en cada tramo.',
        ok: 'En cada tramo F sube o baja lo que vale f: su pendiente es f, así que F es una primitiva.' },
      'En $[0, 1]$ la pendiente es 2: $F(1) = 0 + 2 = 2$. En $[1, 2]$ es 1: $F(2) = 3$. En $[2, 3]$ es $-1$: $F(3) = 2$. $F\'= f$ quiere decir que $f$ dice cuánto cambia $F$ por cada unidad de $x$.',
      'f no te da la altura de F sino su inclinación: en un tramo de ancho 1, F cambia exactamente lo que vale f ahí.'),
    x('familia-copia-paralela', 'La curva verde es $F(x) = \\tfrac{x^2}{2} - 2x$, una primitiva de $f(x) = x - 2$. Mueve las dos manijas de la curva **G** para que sea **otra** primitiva de la misma $f$, distinta de $F$.',
      { cF: [0, -2, 0.5], fe: 'f(x) = x − 2', Fe: 'F(x) = x²/2 − 2x', B: { x0: 0, x1: 4, y0: -5, y1: 4 }, dy: 2, xa: 1, xb: 3, ini: [2, -1],
        recta: 'Tu curva G se inclinó respecto a F: entre las manijas su pendiente ya no es la de F, así que G′ no es f. Una primitiva de f se sube o se baja entera.',
        misma: 'Así G es la misma F. Hace falta otra primitiva: súbela o bájala, pero entera.',
        ok: 'G es F subida o bajada una constante: en cada x tiene la misma pendiente, x − 2. Toda la familia es F + C.' },
      'Dos primitivas de la misma $f$ tienen la misma derivada en cada $x$, así que su diferencia tiene derivada 0: es una constante. $G = F + C$ con las dos manijas a la misma distancia de $F$, por ejemplo $C = 2$.',
      'Si G tiene en cada x la misma pendiente que F, la distancia vertical entre las dos curvas no cambia. Pon las dos manijas a la misma distancia de F.'),
    x('primitiva-sube-exponente', 'Busca una primitiva de $f(x) = 6x^2$ de la forma $F(x) = a\\,x^n$: ajusta el coeficiente $a$ y el exponente $n$. Al comprobar se dibuja $F\'$ sobre $f$.',
      { k: 6, r: 2, x1: 2, ymax: 24, dy: 8, ok: 'F(x) = 2x³: al derivar, el 3 baja y multiplica al 2, y vuelve 6x².' },
      'El exponente sube de 2 a 3 y se divide entre 3: $\\int 6x^2\\,dx = 6 \\cdot \\tfrac{x^3}{3} = 2x^3 + C$. Comprobación: $(2x^3)\' = 6x^2$.',
      'Al derivar $x^n$ el exponente baja uno y aparece multiplicando. Al integrar haz lo contrario y luego revisa derivando.'),
    x('tabla-de-primitivas', 'Arrastra a cada integral su **primitiva**. Al comprobar, se deriva cada una para confirmarla.',
      { filas: ['∫ cos x dx', '∫ 1/x dx', '∫ eˣ dx', '∫ sec² x dx'], metas: ['sen x + C', 'ln|x| + C', 'eˣ + C', 'tan x + C'],
        fichas: ['sen x + C', 'ln|x| + C', 'eˣ + C', 'tan x + C', '−sen x + C', 'x⁰/0 + C', 'eˣ⁺¹/(x+1) + C', 'sec³x/3 + C'],
        deriva: ['(sen x)′ = cos x', '(ln|x|)′ = 1/x', '(eˣ)′ = eˣ', '(tan x)′ = sec² x'],
        mira: ['Piensa qué función tiene derivada cos x.', 'Piensa qué función tiene derivada 1/x, también para x negativo.', 'Piensa qué función es su propia derivada.', 'Piensa qué función trigonométrica tiene derivada sec² x.'],
        trampas: { '0:−sen x + C': 'Signo cambiado: la derivada de −sen x es −cos x, no cos x.', '1:x⁰/0 + C': 'Con r = −1 la regla de la potencia divide entre cero: no sirve. Para 1/x la primitiva es ln|x|.',
          '2:eˣ⁺¹/(x+1) + C': 'eˣ no es una potencia de x: la variable está en el exponente. Su derivada es ella misma.', '3:sec³x/3 + C': 'sec² x no se integra como potencia: la derivada de sec³x/3 no es sec² x. Busca qué función tiene derivada sec² x.' },
        ok: 'Es la tabla de derivadas leída al revés: cada primitiva derivada devuelve su integrando.' },
      '$(\\operatorname{sen} x)\' = \\cos x$, $(\\ln|x|)\' = \\tfrac{1}{x}$ (también para $x < 0$), $(e^x)\' = e^x$ y $(\\tan x)\' = \\sec^2 x$. Por eso cada una es la primitiva de su integrando.',
      'Lee la tabla de derivadas al revés: busca qué función, al derivarla, da el integrando. Cuidado con los signos.'),
    x('simplifica-y-primitiva', 'Ninguna de estas se integra tal como está. **Simplifica** cada integrando (multiplica, divide o desarrolla) y arrastra su primitiva.',
      { filas: ['∫ x(x + 4) dx', '∫ (x³ − 6x)/x dx', '∫ (2x + 1)² dx'], simple: ['= ∫ (x² + 4x) dx', '= ∫ (x² − 6) dx', '= ∫ (4x² + 4x + 1) dx'],
        metas: ['x³/3 + 2x² + C', 'x³/3 − 6x + C', '4x³/3 + 2x² + x + C'],
        fichas: ['x³/3 + 2x² + C', 'x³/3 − 6x + C', '4x³/3 + 2x² + x + C', 'x²/2·(x²/2 + 4x) + C', 'x⁴/4 − 3x² + C', '(2x + 1)³/3 + C'],
        mira: ['Multiplica primero: x(x + 4) = x² + 4x, y luego integra término a término.', 'Divide primero cada término entre x y luego integra término a término.', 'Desarrolla el cuadrado y luego integra término a término.'],
        trampas: { '0:x²/2·(x²/2 + 4x) + C': 'Integraste cada factor por separado: ∫f·g no es ∫f·∫g. Multiplica primero y luego integra.',
          '1:x⁴/4 − 3x² + C': 'Integraste solo el numerador, sin la división entre x. Primero divide: x³/x = x² y 6x/x = 6.',
          '2:(2x + 1)³/3 + C': 'Deriva tu respuesta: (2x + 1)³/3 da 2(2x + 1)², el doble del integrando. Desarrolla el cuadrado primero.' },
        ok: 'Primero se simplifica y después se integra término a término; derivar cada respuesta devuelve el integrando.' },
      '$x(x + 4) = x^2 + 4x$ da $\\tfrac{x^3}{3} + 2x^2 + C$; $\\tfrac{x^3 - 6x}{x} = x^2 - 6$ da $\\tfrac{x^3}{3} - 6x + C$; $(2x + 1)^2 = 4x^2 + 4x + 1$ da $\\tfrac{4x^3}{3} + 2x^2 + x + C$.',
      'No hay regla para un producto ni para un cociente: conviértelos primero en una suma de potencias de x.'),
    x('dos-respuestas-una-familia', 'Dos personas integraron $\\int 2\\operatorname{sen} x\\cos x\\,dx$: una obtuvo $\\operatorname{sen}^2 x$ y la otra $-\\cos^2 x$. Las dos derivan bien. Sube o baja la segunda curva, $-\\cos^2 x + C$, hasta que se **encime** con la primera.',
      { c0: 0, cero: 'Con C = 0 las curvas no se enciman, pero las dos son primitivas: entre ellas hay la misma distancia en todo x. Súbela esa distancia.',
        mira: 'Mira la distancia vertical entre las dos curvas: es la misma en todas partes.', ok: 'Con C = 1 se enciman: sen²x = −cos²x + 1. Las dos respuestas eran de la misma familia.' },
      'Como $\\operatorname{sen}^2 x + \\cos^2 x = 1$, se tiene $\\operatorname{sen}^2 x = -\\cos^2 x + 1$: las dos primitivas difieren en la constante 1. Por eso a las dos se les escribe $+ C$.',
      'Dos primitivas de la misma función siempre están a una distancia vertical fija. Usa la identidad que relaciona $\\operatorname{sen}^2 x$ y $\\cos^2 x$.'),
    x('carrito-sobre-primitiva', 'Un carrito recorre la gráfica de $F$; su pendiente tiene que ser $f$ en cada punto. Fija el coeficiente $k$ y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Fija $k$ para que $F(x) = k\\,x^3$ sea una primitiva de $f(x) = 12x^2$.', g: 'pot3', r: 4 },
      { q: 'Fija $k$ para que $F(x) = k\\ln x$ sea una primitiva de $f(x) = \\tfrac{6}{x}$ (con $x > 0$).', g: 'ln', r: 6 },
      { q: 'Fija $k$ para que $F(x) = k\\arctan x$ sea una primitiva de $f(x) = \\tfrac{5}{1 + x^2}$.', g: 'at', r: 5 }] },
      '$(4x^3)\' = 12x^2$, así que $k = 4$; $(6\\ln x)\' = \\tfrac{6}{x}$, así que $k = 6$; $(5\\arctan x)\' = \\tfrac{5}{1 + x^2}$, así que $k = 5$. La constante que multiplica sale de la integral.',
      'Deriva $F$ con la $k$ dentro y compárala con $f$: la $k$ sale multiplicando, como en la tabla de derivadas.'),
    sol('Calcula $\\int (6x^2 - 4x + 3)\\,dx$ término a término y compruébalo derivando.',
      ['Por la regla de la potencia, $\\int 6x^2\\,dx$ da [[2x³]]', 'y $\\int 4x\\,dx$ da [[2x²]]; la constante da $3x$', 'Resultado: $2x^3 - 2x^2 + 3x$ más [[C]]', 'Al derivar sale $6x^2 - 4x + 3$: [[coincide]] con el integrando'],
      ['6x³', '4x²', '3', 'no coincide'],
      'Linealidad: $6 \\cdot \\tfrac{x^3}{3} - 4 \\cdot \\tfrac{x^2}{2} + 3x + C = 2x^3 - 2x^2 + 3x + C$. Derivando: $6x^2 - 4x + 3$, el integrando.',
      'En cada término sube el exponente en uno y divide entre el nuevo exponente. No olvides la constante del final.'),
    err('Se calcula $\\int \\frac{x^2 + 1}{x}\\,dx$. Uno de los pasos está mal.',
      ['Se divide: $\\frac{x^2 + 1}{x} = x + x^{-1}$', '$\\int x\\,dx = \\tfrac{x^2}{2} + C$', '$\\int x^{-1}\\,dx = \\tfrac{x^{0}}{0} + C$, por la regla de la potencia', 'Se comprueba derivando cada parte'], 2,
      ['$\\int x^{-1}\\,dx = \\ln|x| + C$: con $r = -1$ la regla de la potencia no sirve', '$\\int x^{-1}\\,dx = -x^{-2} + C$, por la regla de la potencia', '$\\int x^{-1}\\,dx = \\tfrac{x^{-2}}{-2} + C$, por la regla de la potencia'],
      'La regla $\\tfrac{x^{r+1}}{r+1}$ exige $r \\neq -1$: con $r = -1$ dividiría entre 0. La primitiva de $\\tfrac{1}{x}$ es $\\ln|x|$, así que el resultado es $\\tfrac{x^2}{2} + \\ln|x| + C$.',
      'Revisa qué paso usa una regla fuera de donde vale: deriva cada resultado y mira si vuelve lo que se integró.'),
    opc('Si $F\'(x) = G\'(x)$ para todo $x$ de un intervalo, entonces en ese intervalo:', ['$F$ y $G$ difieren en una constante', '$F = G$ siempre', '$F$ y $G$ difieren en un múltiplo de $x$', 'el producto $F \\cdot G$ es constante'], 0,
      'La diferencia $F - G$ tiene derivada $0$ en todo el intervalo, así que es constante: $F = G + C$. Por ejemplo, $x^2$ y $x^2 + 5$ tienen la misma derivada y no son iguales.',
      'Piensa en la función $F - G$: ¿cuál es su derivada y qué funciones tienen esa derivada?'),
  ], [
    ['Para integrar $k\\,x^r$ (con $r \\neq -1$) el exponente sube a $r + 1$ y se divide entre $r + 1$; se comprueba derivando.',
      x('primitiva-sube-exponente', 'Busca una primitiva de $f(x) = 20x^3$ de la forma $F(x) = a\\,x^n$: ajusta el coeficiente $a$ y el exponente $n$.',
        { k: 20, r: 3, x1: 1.5, ymax: 70, dy: 20, ok: 'F(x) = 5x⁴: al derivar, el 4 baja y multiplica al 5, y vuelve 20x³.' },
        'El exponente sube de 3 a 4 y se divide entre 4: $20 \\cdot \\tfrac{x^4}{4} = 5x^4$. Comprobación: $(5x^4)\' = 20x^3$.',
        'Sube el exponente en uno y divide entre el exponente nuevo. Luego deriva para revisar.')],
    ['Dos primitivas de la misma función tienen la misma pendiente en cada $x$: una es la otra subida o bajada una constante.',
      x('familia-copia-paralela', 'La curva verde es $F(x) = 3x - \\tfrac{x^2}{2}$, una primitiva de $f(x) = 3 - x$. Mueve las manijas de **G** para que sea **otra** primitiva de la misma $f$.',
        { cF: [0, 3, -0.5], fe: 'f(x) = 3 − x', Fe: 'F(x) = 3x − x²/2', B: { x0: 0, x1: 4, y0: -4, y1: 8 }, dy: 2, xa: 1, xb: 3, ini: [-2, 1],
          recta: 'Tu curva G se inclinó respecto a F: su pendiente ya no es la de F en cada x. Una primitiva de f se sube o se baja entera.',
          misma: 'Así G es la misma F. Hace falta otra: súbela o bájala, pero entera.',
          ok: 'G = F + C: la misma pendiente, 3 − x, en cada punto.' },
        'Si $G\' = F\' = f$, entonces $(G - F)\' = 0$ y $G - F$ es constante: las dos manijas van a la misma distancia de $F$, por ejemplo $C = -2$.',
        'La distancia vertical entre dos primitivas de la misma función no cambia de un punto a otro.')],
    ['La integral indefinida es una familia de funciones ($F + C$); la definida, con sus límites, es un número.',
      opc('Sobre $\\int (3x^2 + 2)\\,dx$ y $\\int_0^1 (3x^2 + 2)\\,dx$, en ese orden, se puede decir que son:', ['dos números: $3$ y $3$', 'un número y una familia de funciones', 'dos familias de funciones', 'la familia $x^3 + 2x + C$ y el número $3$'], 3,
        'La indefinida es la familia de primitivas $x^3 + 2x + C$. La definida es un solo número: el área bajo $3x^2 + 2$ entre 0 y 1, que vale 3.',
        'Una integral sin límites pide todas las primitivas; con límites pide un valor.')],
  ]);
})();
;
//#archivo js/courses/integral-int-6.js
// Cálculo Integral · lección int-6 «Condiciones iniciales y movimiento» (spec 2026-12-07-curso-calculo-integral). Juegos en
// js/games/int-escena-6.js; explicación en js/explora-int-6.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-6', guion(
    ['Una familia de soluciones', 'La ecuación $\\tfrac{dy}{dx} = f(x)$ pide una función cuya pendiente sea $f$. Todas las primitivas $F(x) + C$ sirven: son copias de una misma curva, unas encima de otras.'],
    ['La condición inicial escoge una', 'Si además la curva debe pasar por $(x_0, y_0)$, solo una copia sirve: $y_0 = F(x_0) + C$ fija la constante. Esa es la solución particular.'],
    ['Dos derivadas, dos constantes', 'Con $f\'\'$ dada se integra dos veces: aparece $C_1$ al hallar $f\'$ y $C_2$ al hallar $f$. Hacen falta dos condiciones, una para cada constante.'],
    ['De la aceleración a la posición', 'En línea recta $v\' = a$ y $s\' = v$. Con $a = -g$ constante: $v(t) = v_0 - gt$ y $s(t) = s_0 + v_0 t - \\tfrac{1}{2}gt^2$; las constantes son la velocidad y la posición de partida.'],
    ['Cima y suelo', 'La altura máxima llega cuando $v = 0$. El instante en que toca el suelo sale de $s(t) = 0$: de las dos raíces se descarta la negativa, que es anterior al lanzamiento.']), [
    x('inicial-sube-familia', 'Las soluciones de $\\tfrac{dy}{dx} = 2x - 4$ son $y = x^2 - 4x + C$. Arrastra la curva por su corte $C$ con el eje y hasta la que **pasa por** $P(3, 2)$.',
      { d: [-4, 2], P: [3, 2], B: { x0: -1, x1: 6, y0: -6, y1: 10 }, C0: 0,
        mira: 'La curva todavía no pasa por P: pon x = 3 en la primitiva y mira cuánto le falta a la constante.',
        trampa: 'Pusiste C igual a la y del punto, pero en x = 3 la curva vale F(3) + C, no C. La constante es lo que falta: 2 − F(3).',
        ok: 'Una sola copia de la familia pasa por P: la condición inicial fijó la constante.' },
      'En $x = 3$: $F(3) = 9 - 12 = -3$. Para que $y(3) = 2$ hace falta $-3 + C = 2$, es decir $C = 5$, y la solución particular es $y = x^2 - 4x + 5$.',
      'El corte con el eje y es el valor en $x = 0$, no en $x = 3$. Calcula primero cuánto vale $x^2 - 4x$ en $x = 3$.'),
    x('tanque-condicion-inicial', 'A un tanque que ya tiene **10 L** le entra agua con caudal $Q(t) = 2t + 3$ (L/min). Arrastra el nivel hasta el volumen que hay a los **4 minutos**.',
      { Q: [3, 2], V0: 10, T: 4, max: 60, paso: 2, u: 'L', ut: 'min', mira: 'El volumen cumple $V\' = Q$ y $V(0) = 10$: integra el caudal y usa la condición inicial.', ok: 'El agua que entró es el área bajo el caudal, y se suma a la que ya había.' },
      '$V\'(t) = 2t + 3$ da $V(t) = t^2 + 3t + C$; como $V(0) = 10$, $C = 10$. A los 4 minutos: $V(4) = 16 + 12 + 10 = 38$ L.',
      'El caudal dice qué tan rápido cambia el volumen. Busca una función cuya derivada sea $2t + 3$ y no olvides lo que había al empezar.'),
    x('inicial-dos-constantes', "Se sabe que $y'' = 6x - 2$, $y'(1) = 3$ e $y(1) = 4$. Arrastra la **primera derivada** y la **función** a su renglón.",
      { dato: ['y″ = 6x − 2', 'y′(1) = 3    y(1) = 4'], et: ['y′(x) =', 'y(x) ='],
        metas: ['3x² − 2x + 2', 'x³ − x² + 2x + 2'],
        fichas: ['3x² − 2x + 2', 'x³ − x² + 2x + 2', '3x² − 2x + 3', 'x³ − x² + 2x + 4', 'x³ − x² + 2', '3x² − 2x'],
        cuenta: ['y′(1) = 3 − 2 + 2 = 3 ✓', 'y(1) = 1 − 1 + 2 + 2 = 4 ✓'],
        mira: ['Integra $6x - 2$ y usa $y\'(1) = 3$ para hallar la primera constante.', 'Integra la $y\'$ que encontraste (también su constante) y usa $y(1) = 4$.'],
        trampas: {
          '0:3x² − 2x + 3': 'Pusiste C₁ = 3, el valor de y′(1). Pero y′(1) = 3 − 2 + C₁: la constante es lo que falta para llegar a 3.',
          '0:3x² − 2x': 'Falta la constante: al integrar y″ aparece C₁, y la condición y′(1) = 3 la fija.',
          '1:x³ − x² + 2x + 4': 'Pusiste C₂ = 4, el valor de y(1). Pero y(1) = 1 − 1 + 2 + C₂: la constante es lo que falta.',
          '1:x³ − x² + 2': 'La constante C₁ = 2 también se integra: su primitiva es 2x, no 2.' },
        ok: 'Dos integrales, dos constantes y dos condiciones: cada condición fija una.' },
      "Integrando: $y' = 3x^2 - 2x + C_1$ y $y'(1) = 1 + C_1 = 3$ da $C_1 = 2$. Otra vez: $y = x^3 - x^2 + 2x + C_2$ y $y(1) = 2 + C_2 = 4$ da $C_2 = 2$.",
      'Ve paso a paso: primero solo la primera derivada con su condición; después integra ese resultado completo, constante incluida.'),
    x('frena-en-la-raya', 'Un carro frena con aceleración constante $a = -5$ m/s² y debe detenerse **justo en la raya**, a 40 m. Arrastra su velocidad inicial $v_0$ (la punta de la recta).',
      { a: 5, D: 40, vmax: 30, paso: 2, v0: 10, mira: 'Integra dos veces: $v = v_0 - 5t$ se anula en $t = v_0/5$, y ahí $s$ debe valer 40.', ok: 'La distancia de frenado es el área bajo la recta de velocidad hasta que se anula.' },
      'Con $v(t) = v_0 - 5t$ y $s(t) = v_0 t - 2.5t^2$, el carro para en $t = v_0/5$ y recorre $\\tfrac{v_0^2}{10}$. Para 40 m: $v_0^2 = 400$, $v_0 = 20$ m/s (se detiene a los 4 s).',
      'Primero halla en qué instante la velocidad llega a cero; luego mira cuánto vale la posición en ese instante.'),
    x('cima-del-lanzamiento', 'Desde una terraza de **5 m** se lanza una pelota hacia arriba a **20 m/s** ($g = 10$). Arrastra el punto $(t, s)$ a la **cima** de su vuelo.',
      { s0: 5, v0: 20, g: 10, tmax: 5, smax: 45, ds: 5, ini: [0.5, 40], mira: 'Busca primero cuándo se anula la velocidad y luego evalúa la posición en ese instante.', ok: 'En la cima la velocidad es cero: arriba la pelota se detiene un instante.' },
      'De $a = -10$: $v(t) = 20 - 10t$, que se anula en $t = 2$. Integrando otra vez con $s(0) = 5$: $s(t) = 5 + 20t - 5t^2$ y $s(2) = 5 + 40 - 20 = 25$ m.',
      'La pelota sube mientras su velocidad es positiva. ¿En qué instante deja de subir? La posición tiene su propia constante: la terraza.'),
    x('caida-raiz-positiva', 'Desde una azotea de **40 m** se lanza una piedra hacia arriba a **10 m/s** ($g = 10$). Arrastra la $t$ al instante en que **toca el suelo**.',
      { s0: 40, v0: 10, g: 10, ini: 0, mira: 'El suelo es donde la posición vale cero: resuelve $s(t) = 0$.', ok: 'De las dos raíces solo la positiva es un instante del vuelo.' },
      '$s(t) = 40 + 10t - 5t^2 = 0$ equivale a $t^2 - 2t - 8 = 0$, es decir $(t - 4)(t + 2) = 0$. La raíz $t = -2$ es anterior al lanzamiento; la piedra toca el suelo a los 4 s.',
      'Escribe la posición con sus dos constantes, iguálala a cero y piensa cuál de las dos soluciones ocurre después de lanzar.'),
    x('lanza-a-la-cornisa', 'Cada pelota sube y se detiene en su cima. Fija la velocidad inicial para que la cima quede **justo** a la altura pedida y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Desde el suelo, hasta una cornisa a **20 m** ($g = 10$). ¿Con qué $v_0$?', s0: 0, h: 20, g: 10, r: 20, max: 40, que: 'cornisa' },
      { q: 'Desde un balcón a **15 m**, hasta un techo a **60 m** ($g = 10$). ¿Con qué $v_0$?', s0: 15, h: 60, g: 10, r: 30, max: 40, que: 'techo' },
      { q: 'En la Luna ($g = 1.6$), desde el suelo hasta una roca a **20 m**. ¿Con qué $v_0$?', s0: 0, h: 20, g: 1.6, r: 8, max: 40, que: 'roca' }] },
      'La cima llega cuando $v = 0$, en $t = v_0/g$, y está a $s_0 + \\tfrac{v_0^2}{2g}$. Así $v_0^2 = 2g(h - s_0)$: $400$, $900$ y $2 \\cdot 1.6 \\cdot 20 = 64$, es decir $20$, $30$ y $8$ m/s.',
      'Con $v(t) = v_0 - gt$ la pelota se detiene en $t = v_0/g$. Pon ese instante en $s(t)$ y pide que la altura sea la de la meta.'),
    sol('Desde un puente a **25 m** sobre el agua se lanza una piedra hacia arriba a **20 m/s** ($g = 10$). Halla su altura máxima.',
      ['Al integrar $a(t) = -10$ con $v(0) = 20$ queda $v(t) =$ [[20 − 10t]]', 'Al integrar otra vez con $s(0) = 25$: $s(t) = 25 + 20t - 5t^2$',
        'En la cima la velocidad vale [[0]], así que $t =$ [[2]] s', 'La altura máxima es $s(2) =$ [[45]] m'], ['20 + 10t', '65', '4'],
      'Cada integral trae su constante: $v(0) = 20$ y $s(0) = 25$. La cima es donde $v = 0$: $t = 2$, y $s(2) = 25 + 40 - 20 = 45$ m.',
      'Integra dos veces usando cada dato de partida y busca el instante en que la piedra deja de subir.'),
    err("Se busca la función con $f''(x) = 6x + 4$, $f'(0) = 1$ y $f(0) = -2$. Uno de los pasos está mal.",
      ["$f'(x) = 3x^2 + 4x + C_1$", "$f'(0) = 1$ da $C_1 = 1$", '$f(x) = x^3 + 2x^2 + C_2$', '$f(0) = -2$ da $C_2 = -2$'], 2,
      ['$f(x) = x^3 + 2x^2 + x + C_2$', '$f(x) = x^3 + 2x^2 + x$', '$f(x) = 6x^3 + 4x^2 + x + C_2$'],
      "Con $C_1 = 1$, $f'(x) = 3x^2 + 4x + 1$, y su primitiva es $x^3 + 2x^2 + x + C_2$: la constante $C_1$ se integra y da $x$. Con $f(0) = -2$ queda $f(x) = x^3 + 2x^2 + x - 2$.",
      'Revisa cada integral: al integrar $f\'$ hay que integrar todos sus términos, también la constante que ya se halló.'),
    opc('Una partícula se mueve con $v(t) = 3t^2 - 4$ (m/s) y está en $s = 5$ m cuando $t = 0$. Su posición es:',
      ['$s(t) = t^3 - 4t$', '$s(t) = t^3 - 4t + 5$', '$s(t) = 6t + 5$', '$s(t) = t^3 - 4t - 5$'], 1,
      'La posición es una primitiva de la velocidad: $s(t) = t^3 - 4t + C$. Con $s(0) = 5$ se tiene $C = 5$. Derivar $6t$ es ir al revés, y sin la constante no se cumple la condición inicial.',
      'Busca una función cuya derivada sea $3t^2 - 4$ y elige la constante con el dato de $t = 0$.'),
  ], [
    ['De las dos raíces de $s(t) = 0$ se descarta la negativa: es un instante anterior al lanzamiento.',
      x('caida-raiz-positiva', 'Desde un puente de **45 m** se **deja caer** una llave ($v_0 = 0$, $g = 10$). Arrastra la $t$ al instante en que llega al agua.',
        { s0: 45, v0: 0, g: 10, ini: 0, mira: 'El agua es donde la posición vale cero: resuelve $s(t) = 0$.', ok: 'Solo la raíz positiva es un instante de la caída.' },
        'Con $v_0 = 0$: $s(t) = 45 - 5t^2 = 0$ da $t^2 = 9$, es decir $t = \\pm 3$. La raíz negativa no ocurre: la llave llega al agua a los 3 s.',
        'Integra $a = -10$ dos veces con $v(0) = 0$ y $s(0) = 45$, iguala a cero y piensa qué raíz tiene sentido.')],
    ['El volumen es una primitiva del caudal; la condición inicial suma lo que había al empezar.',
      x('tanque-condicion-inicial', 'Una cisterna con **6 L** recibe agua con caudal $Q(t) = 4t + 1$ (L/min). Arrastra el nivel hasta el volumen a los **4 minutos**.',
        { Q: [1, 4], V0: 6, T: 4, max: 60, paso: 2, u: 'L', ut: 'min', mira: 'Integra el caudal y usa que al empezar había 6 L.', ok: 'Lo que entró más lo que había: la condición inicial completa la cuenta.' },
        '$V(t) = 2t^2 + t + C$ con $V(0) = 6$, así que $V(4) = 32 + 4 + 6 = 42$ L.',
        'Busca una función cuya derivada sea $4t + 1$; la constante es el volumen del principio.')],
    ['La condición inicial fija la constante: se evalúa la primitiva en el punto y se despeja $C$.',
      opc('La solución de $\\tfrac{dy}{dx} = 3x^2 - 3$ que pasa por $(2, 1)$ es:',
        ['$y = x^3 - 3x + 1$', '$y = 3x^2 - 3$', '$y = x^3 - 3x - 1$', '$y = x^3 - 3x + 3$'], 2,
        'Las soluciones son $y = x^3 - 3x + C$. En $x = 2$: $8 - 6 + C = 1$, así que $C = -1$. Poner $C = 1$ confunde la constante con la $y$ del punto.',
        'Integra, pon $x = 2$ en la primitiva y pide que dé 1.')],
  ]);
})();
;
//#archivo js/courses/integral-int-7.js
// Cálculo Integral · lección int-7 «La función área» (spec 2026-12-07-curso-calculo-integral). Teorema fundamental, parte 1:
// g(x) = ∫ₐˣ f(t) dt acumula; sube donde f > 0, se curva según crezca f, g′ = f y, con límites que se mueven, la regla de la
// cadena. Juegos en js/games/int-escena-7.js; explicación en js/explora-int-7.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-7', guion(
    ['El área que se acumula', 'Fija un punto de partida $a$ y deja correr $x$: $g(x) = \\int_a^x f(t)\\,dt$ es el área bajo $f$ desde $a$ hasta $x$, como un contador que suma lo que se barre. La $t$ recorre; la $x$ dice hasta dónde.'],
    ['Sube, baja y se curva', 'Donde $f > 0$ el área se suma y $g$ sube; donde $f < 0$ se resta y $g$ baja. La cumbre de $g$ está donde $f$ pasa de positiva a negativa. Si $f$ crece, $g$ se empina: es cóncava hacia arriba.'],
    ['La derivada de g es f', 'Si $x$ avanza un poquito $h$, $g$ gana una franja casi rectangular de alto $f(x)$: $\\tfrac{g(x+h) - g(x)}{h} \\to f(x)$. Con $f$ continua, $g\'(x) = f(x)$: la función área es una primitiva de $f$.'],
    ['Límites que se mueven', 'Si el límite de arriba es $u(x)$, el final del área corre a ritmo $u\'(x)$: $\\tfrac{d}{dx}\\int_a^{u(x)} f(t)\\,dt = f(u(x))\\,u\'(x)$. Con dos límites móviles, lo que entra por arriba menos lo que sale por abajo.'],
    ['Leer g desde la gráfica de f', 'Sin fórmulas: el signo de $f$ dice si $g$ sube, sus cruces con el eje dan los máximos y mínimos de $g$, y la inclinación de $f$ dice hacia dónde se curva $g$.']), [
    x('acumula-cuadritos', 'Sea $g(x) = \\int_1^x t\\,dt$: el área bajo $f(t) = t$ desde $t = 1$ hasta $t = x$. Arrastra **x** hasta que el área acumulada sea $g(x) = 4$.',
      { pts: [[0, 0], [6.5, 6.5]], a: 1, T: 4, x0: 1.5, x1: 6, ini: 1.5, sol: 3,
        trampa: 'En x = 4 la que vale 4 es la altura de la curva, f(x), no el área: g mide lo que se pintó desde a.',
        mira: ['El área pintada desde 1 todavía no alcanza 4: cuenta los cuadritos y los medios cuadritos.', 'Te pasaste: el área desde 1 ya es más de 4. Cuenta de nuevo, empezando en a = 1 y no en 0.'],
        ok: 'Desde 1 hasta 3 se juntan 4 unidades de área: g(3) = 4.' },
      'El área de 1 a 3 bajo $f(t) = t$ es un trapecio de bases 1 y 3 y ancho 2: $\\tfrac{1 + 3}{2} \\cdot 2 = 4$. En general $g(x) = \\tfrac{x^2 - 1}{2}$, y $g(3) = 4$.',
      'La función $g$ no es la altura de la curva: es el área pintada desde $t = 1$. Cuenta cuadritos y mitades de cuadrito mientras arrastras.'),
    x('acumula-cumbre', 'Sea $g(x) = \\int_0^x f(t)\\,dt$, con $f$ la de la gráfica. Arrastra **x** al punto de $[0, 8]$ donde $g$ alcanza su **valor más alto**.',
      { pts: [[0, 1], [1, 3], [2, 2], [3, 0], [4, -2], [5, -1], [6, 0], [7, 2], [8, 1]], a: 0, x0: 0.5, x1: 8, y0: -2.5, y1: 3.5, ini: 0.5, sol: 3, fmax: 1, valles: [6],
        trampa: 'En x = 1 f es más alta, pero sigue positiva después: el área se sigue sumando y g todavía sube.',
        valle: 'Ahí f pasa de negativa a positiva: g deja de bajar y vuelve a subir. Eso es un valle, no la cumbre.',
        final: 'Al final g vuelve a subir, pero no recupera todo lo que perdió bajo el eje. Compara las dos áreas.',
        sube: 'En ese punto f todavía es positiva: el área se sigue sumando y g sigue subiendo.',
        baja: 'Ahí f es negativa: g viene bajando, así que su cumbre quedó antes.',
        ok: 'En x = 3 f pasa de positiva a negativa: g deja de subir. Ahí acumula 5.5, más que al final (5).' },
      '$g$ sube mientras $f > 0$ y baja mientras $f < 0$. En $x = 3$ f pasa de positiva a negativa: $g(3) = 2 + 2.5 + 1 = 5.5$. Después pierde 3 y recupera 2.5, así que $g(8) = 5 < 5.5$.',
      'Mira el signo de $f$: el área sobre el eje suma y la de abajo resta. La cumbre de $g$ está donde $f$ deja de sumar.'),
    x('acumula-lee-grafica', 'Sea $g(x) = \\int_0^x f(t)\\,dt$, con $f$ la de la gráfica. Para cada tramo, arrastra si $g$ **sube o baja** (arriba) y hacia dónde se **curva** (abajo).',
      { pts: [[0, 0.5], [2, 3], [4, 0], [5, -2], [7, -0.5]], x1: 7, y0: -2.5, y1: 3.5, tramos: [[0, 2], [2, 4], [5, 7]],
        metas: ['sube', 'sube', 'baja', 'cóncava ↑', 'cóncava ↓', 'cóncava ↑'],
        fichas: ['sube', 'sube', 'baja', 'baja', 'cóncava ↑', 'cóncava ↑', 'cóncava ↓', 'cóncava ↓'],
        mira: ['Que g suba o baje lo decide el signo de f: sobre el eje suma, bajo el eje resta.', 'La curvatura de g la decide si f crece o decrece, porque g″ = f′.'],
        trampas: { '1:baja': 'En B la curva de f baja, pero sigue sobre el eje: el área todavía se suma, así que g no baja.',
          '2:sube': 'En C la curva de f está bajo el eje: esa área se resta.',
          '5:cóncava ↓': 'En C f es negativa, pero mira su inclinación: la concavidad de g la manda si f crece, no su signo.' },
        ok: 'Signo de f: g sube o baja. Inclinación de f: hacia dónde se curva g.' },
      'Como $g\' = f$: en A y B $f > 0$ y $g$ sube; en C $f < 0$ y $g$ baja. Como $g\'\' = f\'$: en A y C $f$ crece y $g$ es cóncava hacia arriba; en B $f$ decrece y $g$ es cóncava hacia abajo.',
      'Son dos preguntas distintas: el signo de $f$ dice si $g$ sube; que $f$ crezca o decrezca dice hacia dónde se curva $g$.'),
    x('acumula-pendiente', 'Abajo está $g(x) = \\int_0^x f(t)\\,dt$ y arriba $f$. Inclina la recta para que sea **tangente** a $g$ en $c = 1$: elige su **pendiente**.',
      { pts: [[0, 3], [4, -1], [6, -1]], a: 0, c: 1, x1: 6, y0: -1.5, y1: 3.5, m0: -2, sol: 2,
        trampa: 'Esa pendiente es g(1) = 2.5, el área acumulada. La pendiente de g no es su altura: es el valor de f en ese punto.',
        mira: 'Esa recta cruza la curva de g en vez de rozarla. La pendiente de g en c la da la altura de f en c.',
        ok: 'La pendiente de g en c es la altura de f en c: g′ = f.' },
      'Por el teorema fundamental, $g\'(x) = f(x)$: la pendiente de $g$ en 1 es $f(1) = 3 - 1 = 2$. No es $g(1) = \\int_0^1 (3 - t)\\,dt = 2.5$, que es el área.',
      'La pendiente de la función área en un punto es lo rápido que se acumula ahí. ¿Cuánto mide la franja nueva por cada unidad de ancho?'),
    x('acumula-cadena-limite', 'Sea $h(x) = \\int_0^{x^3} \\cos t\\,dt$: el área termina en $t = x^3$. Arrastra las piezas para escribir $h\'(x)$.',
      { h: 'h(x) = ∫ cos t dt, con t de 0 a x³', fn: 'cos', n: 3, u: 'x³', metas: ['x³', '3x²'], fichas: ['x³', '3x²', 'x', '1', '3x'],
        mira: ['Dentro del coseno va el límite de arriba de la integral, no x.', 'Falta multiplicar por lo rápido que se mueve el límite de arriba: su derivada.'],
        trampas: { '0:x': 'El coseno se evalúa donde termina el área: en t = x³, no en t = x.',
          '1:1': 'Sin la regla de la cadena: el límite de arriba no avanza al ritmo de x, avanza 3x² veces más rápido.',
          '1:3x': 'La derivada de x³ es 3x², no 3x.' },
        ok: 'El área gana una franja de alto cos(x³) y de ancho 3x² veces el paso de x.' },
      'Con $u = x^3$, $h(x) = g(u)$ con $g(u) = \\int_0^u \\cos t\\,dt$. Por la cadena, $h\'(x) = g\'(u)\\,u\' = \\cos(x^3) \\cdot 3x^2$. De hecho $h(x) = \\operatorname{sen}(x^3)$.',
      'Piensa en $h$ como el área hasta $u = x^3$: primero la altura de la curva donde termina el área, luego lo rápido que se mueve ese final.'),
    x('acumula-ventana', 'Sea $G(x) = \\int_x^{2x} f(t)\\,dt$, con $f$ la de la gráfica: el área en una ventana de $x$ a $2x$. Elige $G\'(2)$, el ritmo al que cambia esa área cuando $x = 2$.',
      { pts: [[0, 0], [2, 3], [4, 1], [6, 2]], k: 2, c: 2, x1: 6, y0: -0.5, y1: 3.5, d0: 0, min: -4, max: 6, sol: -1,
        trampas: { '-2': 'Falta el factor 2: el límite de arriba, 2x, corre el doble de rápido que x.',
          5: 'Lo que sale por la izquierda se resta, no se suma.',
          1: 'Eso es solo f(4), lo que entra por la derecha sin el factor 2; también sale área por la izquierda.',
          2: 'Eso es lo que entra por la derecha; falta restar lo que sale por la izquierda.',
          3: 'Ese es f(2), lo que sale por la izquierda; el ritmo es lo que entra menos lo que sale.' },
        mira: 'Cuenta lo que entra por la derecha (alto f(2x) y el doble de ancho) menos lo que sale por la izquierda (alto f(x)).',
        ok: 'Entra 2·f(4) = 2 y sale f(2) = 3: la ventana pierde área y G′(2) = −1.' },
      '$\\tfrac{d}{dx}\\int_x^{2x} f(t)\\,dt = f(2x) \\cdot 2 - f(x) \\cdot 1$. En $x = 2$: $2f(4) - f(2) = 2 \\cdot 1 - 3 = -1$: aunque la ventana se ensancha, pierde área.',
      'Parte la integral en $\\int_0^{2x} - \\int_0^{x}$ y deriva cada una; en la primera entra la regla de la cadena.'),
    x('acumula-tanque', 'El agua del tanque es $V(T) = V_0 + \\int_0^T r(t)\\,dt$. Fija el minuto y suelta: el tiempo corre y el tanque se llena o se vacía. Puedes fallar **una** vez.', { tiros: [
      { q: 'El tanque empieza vacío y entra agua con caudal $r(t) = 2 + t$ L/min. ¿En qué minuto el agua llega a la raya de **16** L?', pts: [[0, 2], [8, 10]], V0: 0, N: 16, T: 4, Tmax: 8, Vmax: 50 },
      { q: 'Un tanque con **30** L se desagua con caudal $r(t) = -1 - \\tfrac{2t}{3}$ L/min. ¿En qué minuto quedan **24** L?', pts: [[0, -1], [6, -5]], V0: 30, N: 24, T: 3, Tmax: 6, Vmax: 32 },
      { q: 'Con **5** L al empezar, el caudal es $r(t) = 6 - 2t$ L/min: primero entra y después sale agua. ¿En qué minuto el agua **vuelve a bajar** a **10** L?', pts: [[0, 6], [6, -6]], V0: 5, N: 10, T: 5, Tmax: 6, Vmax: 16,
        otra: 'A ese minuto el agua pasa por 10 L, pero subiendo. Se pide cuándo vuelve a bajar a la raya.' }] },
      '$\\int_0^4 (2 + t)\\,dt = 8 + 8 = 16$; $30 + \\int_0^3 (-1 - \\tfrac{2t}{3})\\,dt = 30 - 3 - 3 = 24$; $5 + \\int_0^T (6 - 2t)\\,dt = 5 + 6T - T^2 = 10$ da $T = 1$ (subiendo) o $T = 5$ (bajando).',
      'El agua del tanque es la que había más el área bajo el caudal; el área bajo el eje es agua que sale.'),
    sol('Sea $g(x) = \\int_2^x (t^2 - 4t + 3)\\,dt$. Halla dónde crece y decrece $g$ y sus extremos locales.',
      ['Por el teorema fundamental, $g\'(x) = x^2 - 4x + 3 = (x - 1)(x - 3)$, que se anula en $x = 1$ y en $x =$ [[3]]',
        'Entre esos dos valores $g\'$ es [[negativa]], así que $g$ decrece en $(1, 3)$',
        'En $x = 1$, $g$ pasa de crecer a decrecer: hay un [[máximo]] local',
        'En $x = 3$, $g$ pasa de decrecer a crecer: hay un [[mínimo]] local'], ['positiva', '2', '−3'],
      'No hace falta integrar: $g\' = x^2 - 4x + 3$ es positiva fuera de $[1, 3]$ y negativa dentro. Por eso $g$ sube, baja y vuelve a subir: máximo local en 1 y mínimo local en 3. El límite de abajo, 2, no cambia $g\'$.',
      'La derivada de la función área es el integrando evaluado en $x$. Factoriza y mira su signo a cada lado de las raíces.'),
    err('Se deriva $F(x) = \\int_x^{x^2} \\tfrac{1}{t}\\,dt$ para $x > 0$. Uno de los pasos está mal.',
      ['Se parte: $F(x) = \\int_1^{x^2} \\tfrac{1}{t}\\,dt - \\int_1^{x} \\tfrac{1}{t}\\,dt$', 'La primera, con la cadena: $\\tfrac{1}{x^2} \\cdot 2x = \\tfrac{2}{x}$', 'La segunda da $\\tfrac{1}{x}$', 'Así $F\'(x) = \\tfrac{2}{x} + \\tfrac{1}{x} = \\tfrac{3}{x}$'], 3,
      ['Así $F\'(x) = \\tfrac{2}{x} - \\tfrac{1}{x} = \\tfrac{1}{x}$', 'Así $F\'(x) = \\tfrac{2}{x} \\cdot \\tfrac{1}{x} = \\tfrac{2}{x^2}$', 'Así $F\'(x) = \\tfrac{1}{x^2} - \\tfrac{1}{x} = \\tfrac{1 - x}{x^2}$'],
      'La integral del límite de abajo se resta, y su derivada también: $F\'(x) = \\tfrac{2}{x} - \\tfrac{1}{x} = \\tfrac{1}{x}$. Se comprueba: $F(x) = \\ln x^2 - \\ln x = \\ln x$.',
      'Lo que entra por el límite de arriba suma; lo que sale por el de abajo resta. Revisa el signo de cada parte.'),
    opc('Si $g(x) = \\int_0^x f(t)\\,dt$ y en $[0, 4]$ la función $f$ es **positiva y decreciente**, entonces en ese intervalo $g$:',
      ['decrece y es cóncava hacia abajo', 'crece y es cóncava hacia arriba', 'crece y es cóncava hacia abajo', 'decrece y es cóncava hacia arriba'], 2,
      '$g\' = f > 0$, así que $g$ crece; $g\'\' = f\' < 0$, así que es cóncava hacia abajo: sube cada vez más despacio.',
      'El signo de $f$ dice si $g$ sube; que $f$ crezca o decrezca dice hacia dónde se curva $g$.'),
  ], [
    ['La cumbre de la función área está donde f pasa de positiva a negativa, no donde f es más alta.',
      x('acumula-cumbre', 'Sea $g(x) = \\int_0^x f(t)\\,dt$, con $f$ la de la gráfica. Arrastra **x** al punto de $[0, 8]$ donde $g$ es **máxima**.',
        { pts: [[0, -1], [1, 1], [2, 3], [3, 1], [4, -1], [5, -3], [6, -1], [7, 1], [8, 1]], a: 0, x0: 0.5, x1: 8, y0: -3.5, y1: 3.5, ini: 8, sol: 3.5, fmax: 2, valles: [0.5, 6.5],
          trampa: 'En x = 2 f es más alta, pero sigue positiva un rato: g todavía sube después.',
          valle: 'Ahí f pasa de negativa a positiva: g deja de bajar y vuelve a subir. Eso es un valle, no la cumbre.',
          final: 'Al final g vuelve a subir, pero no recupera lo que perdió bajo el eje. Compara las áreas.',
          sube: 'En ese punto f todavía es positiva: el área se sigue sumando y g sigue subiendo.',
          baja: 'Ahí f es negativa: g viene bajando, así que su cumbre quedó antes.',
          ok: 'En x = 3.5 f cruza el eje bajando: ahí g deja de subir y acumula 4.25.' },
        'g sube mientras $f > 0$. En $x = 3.5$ f pasa de positiva a negativa: $g(3.5) = 0 + 2 + 2 + 0.25 = 4.25$. Al final solo recupera hasta $g(8) = 1$.',
        'El área sobre el eje suma y la de abajo resta. Busca dónde $f$ deja de sumar y compara con el valor del final.')],
    ['El área en una ventana [x, kx] cambia con lo que entra por la derecha, k·f(kx), menos lo que sale por la izquierda, f(x).',
      x('acumula-ventana', 'Sea $G(x) = \\int_x^{3x} f(t)\\,dt$, con $f$ la de la gráfica. Elige $G\'(1)$, el ritmo al que cambia el área de la ventana cuando $x = 1$.',
        { pts: [[0, 2], [1, 1], [3, 2], [5, 0]], k: 3, c: 1, x1: 5, y0: -0.5, y1: 2.5, d0: 0, min: -3, max: 8, sol: 5,
          trampas: { 1: 'Falta el factor 3: el límite de arriba, 3x, corre el triple de rápido que x.',
            7: 'Lo que sale por la izquierda se resta, no se suma.',
            2: 'Eso es f(3), lo que entra por la derecha sin el factor 3; falta restar lo que sale.',
            6: 'Eso es lo que entra; falta restar lo que sale por la izquierda.' },
          mira: 'Cuenta lo que entra por la derecha (alto f(3x) y el triple de ancho) menos lo que sale por la izquierda (alto f(x)).',
          ok: 'Entra 3·f(3) = 6 y sale f(1) = 1: G′(1) = 5.' },
        '$G\'(x) = 3f(3x) - f(x)$. En $x = 1$: $3f(3) - f(1) = 3 \\cdot 2 - 1 = 5$.',
        'Escribe $G = \\int_0^{3x} f - \\int_0^{x} f$ y deriva cada parte; la primera lleva la regla de la cadena.')],
    ['Con el límite de arriba u(x), la derivada es el integrando evaluado en u(x) por u′(x).',
      opc('$\\dfrac{d}{dx}\\int_3^{\\operatorname{sen} x} \\sqrt{1 + t^2}\\,dt$ es:',
        ['$\\sqrt{1 + \\operatorname{sen}^2 x}$', '$\\sqrt{1 + \\operatorname{sen}^2 x}\\,\\cos x$', '$\\sqrt{1 + x^2}\\,\\cos x$', '$\\sqrt{1 + \\operatorname{sen}^2 x} - \\sqrt{10}$'], 1,
        'Por el teorema fundamental y la cadena: se evalúa el integrando en $u = \\operatorname{sen} x$ y se multiplica por $u\' = \\cos x$. El límite de abajo, 3, es constante y no aporta nada.',
        'Pon $u = \\operatorname{sen} x$: ¿qué queda al derivar el área hasta $u$, y por qué hay que multiplicar?')],
  ]);
})();
;
//#archivo js/courses/integral-int-8.js
// Cálculo Integral · lección int-8 «Evaluar con primitivas y cambio neto» (spec 2026-12-07-curso-calculo-integral).
// Juegos en js/games/int-escena-8.js; explicación en js/explora-int-8.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-8', guion(
    ['El área es lo que sube F', 'Si $F$ es una primitiva de $f$, el área acumulada bajo $f$ entre $a$ y $b$ es lo que $F$ sube en ese tramo: $\\int_a^b f(x)\\,dx = F(b) - F(a)$, que se escribe $F(x)\\big|_a^b$.'],
    ['La constante se cancela', 'Cualquier primitiva sirve: $F + C$ en $b$ menos $F + C$ en $a$ deja la misma diferencia. Por eso en la integral definida no se escribe $+C$.'],
    ['Primero, continuidad', 'La regla exige que $f$ sea continua en todo $[a, b]$. Si hay una asíntota adentro, $F(b) - F(a)$ da un número sin sentido, por ejemplo negativo con $f > 0$.'],
    ['Valor absoluto', 'Para $\\int_a^b |f|$ se parte el intervalo donde $f$ cambia de signo y se suma el valor absoluto de cada trozo: lo de abajo del eje ya no resta.'],
    ['Cambio neto', 'La integral de una razón de cambio es el cambio total: $\\int_a^b Q\'(t)\\,dt = Q(b) - Q(a)$. Con la velocidad, $\\int v$ es el desplazamiento y $\\int |v|$ la distancia recorrida.']), [
    x('primitiva-desnivel', 'A la izquierda, el área bajo $f(x) = 2x + 1$ entre $x = 1$ y $x = 3$; a la derecha, la primitiva $F(x) = x^2 + x$. La barra nace a la altura $F(1)$: arrastra su tope hasta que la barra **mida esa área**.',
      { f: [[2, 1], [1, 0]], a: 1, b: 3, x1: 4, yf: 10, dyf: 2, yF: 20, dyF: 5, max: 16, ft: 'f(x) = 2x + 1', Ft: 'F(x) = x² + x',
        ok: 'El área bajo f entre 1 y 3 es exactamente lo que F sube en ese tramo: F(3) − F(1).' },
      '$\\int_1^3 (2x + 1)\\,dx = F(3) - F(1) = (9 + 3) - (1 + 1) = 12 - 2 = 10$. El área es lo que sube la primitiva entre los dos extremos, no la altura de $F$ en uno de ellos.',
      'Calcula $F$ en los dos extremos con su fórmula. La barra arranca en $F(1)$, así que su tope tiene que tocar la gráfica de $F$ sobre $x = 3$.'),
    x('evalua-corchete', 'Evalúa $\\int_1^3 (3x^2 - 4x)\\,dx$ con la regla $F(x)\\big|_1^3 = F(3) - F(1)$: arrastra a cada renglón su ficha.',
      { q: '∫₁³ (3x² − 4x) dx', et: ['F(x) =', 'F(3) =', 'F(1) =', 'F(3) − F(1) ='],
        metas: ['x³ − 2x²', '9', '−1', '10'], fichas: ['x³ − 2x²', '9', '−1', '10', '6x − 4', '8', '−10'],
        subs: ['(x³ − 2x²)′ = 3x² − 4x', '27 − 18', '1 − 2', '9 − (−1)'],
        mira: ['Busca una función cuya derivada sea 3x² − 4x: al derivar baja un exponente, así que al integrar sube uno.', 'Reemplaza x = 3 en tu primitiva: 3³ − 2·3².', 'Reemplaza x = 1 en tu primitiva: 1³ − 2·1².', 'Resta el valor de abajo al de arriba, con cuidado con los signos.'],
        trampas: { '0:6x − 4': 'Esa es la derivada de 3x² − 4x, no una primitiva: al derivar F tiene que salir el integrando.',
          '3:8': 'Cuidado con el signo: F(1) es negativo, y restar un número negativo suma.', '3:−10': 'Restaste al revés: va F del extremo de arriba menos F del de abajo.' },
        ok: 'Primitiva, valor arriba, valor abajo y la resta: así se evalúa toda integral definida.' },
      'Una primitiva es $F(x) = x^3 - 2x^2$ (su derivada es $3x^2 - 4x$). $F(3) = 27 - 18 = 9$ y $F(1) = 1 - 2 = -1$, así que $\\int_1^3 = 9 - (-1) = 10$.',
      'Para cada término $x^n$ la primitiva es $\\tfrac{x^{n+1}}{n+1}$. Luego reemplaza los dos extremos y resta: arriba menos abajo.'),
    x('asintota-frontera', 'La regla $\\int_0^b f(x)\\,dx = F(b) - F(0)$, con $f(x) = \\tfrac{1}{(x - 4)^2}$ y $F(x) = -\\tfrac{1}{x - 4}$, solo vale si $f$ es continua en todo $[0, b]$. Arrastra **b** hasta el **mayor entero** con el que la regla todavía vale.',
      { k: 1, p: 4, a: 0, bmax: 8, b0: 1, ft: 'f(x) = 1/(x − 4)²', Ft: 'F(x) = −1/(x − 4)',
        ok: 'Hasta b = 3 la función es continua y la regla da un área positiva; desde 4 el intervalo contiene la asíntota.' },
      'En $x = 4$ el denominador se anula y $f$ no es continua. Con $b = 3$, $F(3) - F(0) = 1 - \\tfrac{1}{4} = \\tfrac{3}{4}$, positivo como debe ser. Con $b = 6$, por ejemplo, la regla daría $-\\tfrac{1}{2} - \\tfrac{1}{4} = -\\tfrac{3}{4}$: negativo con $f > 0$, imposible.',
      'Mira dónde se anula el denominador de $f$. El intervalo $[0, b]$ no puede llegar ni pasar ese punto.'),
    x('corte-en-raices', 'Para calcular $\\int_0^4 |x^2 - 4x + 3|\\,dx$ se parte $[0, 4]$ en trozos donde $f$ no cambia de signo. Arrastra los dos cortes, $c_1$ y $c_2$, a **donde hay que partir**.',
      { f: [[1, 2], [-4, 1], [3, 0]], a: 0, b: 4, n: 2, y0: -2, y1: 4, dy: 1, ini: [0, 4], ft: 'f(x) = x² − 4x + 3',
        ok: 'Partiendo donde f cruza el eje, cada trozo tiene un solo signo y su valor absoluto es su área.' },
      '$x^2 - 4x + 3 = (x - 1)(x - 3)$ cambia de signo en 1 y en 3. Con $F(x) = \\tfrac{x^3}{3} - 2x^2 + 3x$: $\\int_0^1 f = \\tfrac{4}{3}$, $\\int_1^3 f = -\\tfrac{4}{3}$ y $\\int_3^4 f = \\tfrac{4}{3}$. La integral de $|f|$ es $\\tfrac{4}{3} + \\tfrac{4}{3} + \\tfrac{4}{3} = 4$; sin partir saldría solo $\\tfrac{4}{3}$.',
      'Factoriza el polinomio: donde un factor se anula, $f$ cruza el eje y cambia de signo.'),
    x('costo-marginal-acumula', "Producir la unidad número $x$ cuesta $C'(x) = 2 + 0.02x$ miles de pesos (costo marginal). Producir 100 unidades cuesta 900 mil. Arrastra la barra hasta el **costo de producir 300 unidades**.",
      { cp: [[2, 0], [0.02, 1]], x1: 100, x2: 300, X: 400, ymax: 12, dy: 2, C1: 900, max: 3000, paso: 100, ct: 'C′(x) = 2 + 0.02x',
        ok: 'El costo nuevo es el de antes más el área bajo el costo marginal: el cambio neto.' },
      "$C(300) = C(100) + \\int_{100}^{300} (2 + 0.02x)\\,dx = 900 + \\left[2x + 0.01x^2\\right]_{100}^{300} = 900 + (600 + 900) - (200 + 100) = 900 + 1200 = 2100$ mil pesos.",
      "El área bajo $C'$ entre 100 y 300 es cuánto cambia el costo. Súmala a lo que ya costaban las primeras 100 unidades."),
    x('odometro-ida-vuelta', 'Un móvil sale de la posición $s = 2$ m con velocidad $v(t) = 4 - 2t$ m/s durante 5 segundos. Arrastra el móvil a **donde termina** y el odómetro a los **metros que recorrió**.',
      { v: [[4, 0], [-2, 1]], T: 5, s0: 2, smin: -8, smax: 8, dmax: 20, vy0: -7, vy1: 5, dyv: 2, vt: 'v(t) = 4 − 2t (m/s)',
        ok: 'El final sale de ∫ v, con signo; el odómetro, de ∫ |v|: avanzar y retroceder suman camino.' },
      '$\\int_0^5 (4 - 2t)\\,dt = 20 - 25 = -5$: termina en $2 - 5 = -3$. La velocidad cambia de signo en $t = 2$: $\\int_0^2 v = 4$ (avanza hasta 6) y $\\int_2^5 v = -9$ (retrocede 9). Recorre $4 + 9 = 13$ m.',
      'Mira en qué instante $v$ cruza el eje: ahí el móvil da la vuelta. El final usa el área con signo; el odómetro suma las áreas en positivo.'),
    x('varilla-balanza', 'La masa de una varilla es la integral de su densidad: $m = \\int_0^L \\rho(x)\\,dx$. Marca en la balanza la masa de cada varilla y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Varilla de **4 m** con densidad $\\rho(x) = 2 + x$ kg/m. ¿Cuánto pesa?', rho: [[2, 0], [1, 1]], L: 4, m: 16, dt: 'ρ(x) = 2 + x kg/m', tx: '(2 + x)' },
      { q: 'Varilla de **2 m** con densidad $\\rho(x) = 1 + 3x^2$ kg/m. ¿Cuánto pesa?', rho: [[1, 0], [3, 2]], L: 2, m: 10, dt: 'ρ(x) = 1 + 3x² kg/m', tx: '(1 + 3x^2)' },
      { q: 'Varilla de **4 m** con densidad $\\rho(x) = 6\\sqrt{x}$ kg/m. ¿Cuánto pesa?', rho: [[6, 0.5]], L: 4, m: 32, dt: 'ρ(x) = 6√x kg/m', tx: '6\\sqrt{x}' }] },
      '$\\int_0^4 (2 + x)\\,dx = 8 + 8 = 16$ kg; $\\int_0^2 (1 + 3x^2)\\,dx = 2 + 8 = 10$ kg; $\\int_0^4 6x^{1/2}\\,dx = 4x^{3/2}\\big|_0^4 = 4 \\cdot 8 = 32$ kg.',
      'Busca una primitiva de la densidad y evalúala en $L$ y en 0. No uses la densidad de un extremo para toda la varilla: cambia a lo largo.'),
    sol('Calcula $\\int_1^4 (6\\sqrt{x} + 2)\\,dx$ con el teorema fundamental.',
      ['Una primitiva de $6\\sqrt{x} + 2$ es $F(x) =$ [[4x√x + 2x]]', 'En el extremo de arriba: $F(4) =$ [[40]]', 'En el de abajo: $F(1) =$ [[6]]', 'La integral vale $F(4) - F(1) =$ [[34]]'],
      ['3/√x', '46', '−34'],
      '$6x^{1/2}$ tiene primitiva $6 \\cdot \\tfrac{x^{3/2}}{3/2} = 4x^{3/2} = 4x\\sqrt{x}$. $F(4) = 4 \\cdot 8 + 8 = 40$ y $F(1) = 4 + 2 = 6$, así que la integral es $40 - 6 = 34$.',
      'Escribe $\\sqrt{x}$ como $x^{1/2}$ y sube el exponente al integrar. Luego evalúa arriba, abajo y resta en ese orden.'),
    err('Se calcula la distancia que recorre un móvil con $v(t) = t - 3$ (m/s) entre $t = 0$ y $t = 5$. Un paso está mal.',
      ['$v < 0$ en $[0, 3)$ y $v > 0$ en $(3, 5]$: se parte en $t = 3$', '$\\int_0^3 (t - 3)\\,dt = \\tfrac{9}{2} - 9 = -\\tfrac{9}{2}$', '$\\int_3^5 (t - 3)\\,dt = \\left(\\tfrac{25}{2} - 15\\right) - \\left(\\tfrac{9}{2} - 9\\right) = 2$', 'Distancia: $-\\tfrac{9}{2} + 2 = -\\tfrac{5}{2}$ m'], 3,
      ['Distancia: $\\tfrac{9}{2} + 2 = \\tfrac{13}{2}$ m', 'Distancia: $\\left|-\\tfrac{9}{2} + 2\\right| = \\tfrac{5}{2}$ m', 'Distancia: $\\tfrac{9}{2} - 2 = \\tfrac{5}{2}$ m'],
      'La distancia suma el valor absoluto de cada trozo: $\\left|-\\tfrac{9}{2}\\right| + 2 = \\tfrac{13}{2}$ m. Lo que se escribió, $-\\tfrac{5}{2}$, es el desplazamiento; y una distancia nunca es negativa.',
      'Una distancia no puede ser negativa. Revisa qué se hace con el trozo donde la velocidad es negativa.'),
    opc('Alguien escribe $\\int_{\\pi/4}^{3\\pi/4} \\sec^2 x\\,dx = \\tan\\tfrac{3\\pi}{4} - \\tan\\tfrac{\\pi}{4} = -2$. ¿Qué está mal?',
      ['La primitiva de $\\sec^2 x$ es $\\sec x \\tan x$, no $\\tan x$', 'Falta sumar la constante $C$ al resultado', 'Nada: hay más área bajo el eje que sobre él', '$\\sec^2 x$ no es continua en $x = \\tfrac{\\pi}{2}$, que está dentro del intervalo'], 3,
      'La derivada de $\\tan x$ sí es $\\sec^2 x$, pero $\\sec^2 x = \\tfrac{1}{\\cos^2 x}$ no está definida en $\\tfrac{\\pi}{2}$: el teorema fundamental no se puede usar. Además $\\sec^2 x > 0$, así que un resultado negativo era imposible.',
      'Antes de evaluar, mira si el integrando es continuo en todo el intervalo. ¿Dónde se anula $\\cos x$?'),
  ], [
    ['Para $\\int |f|$ se parte donde $f$ cambia de signo y se suma el valor absoluto de cada trozo.',
      x('corte-en-raices', 'Para calcular $\\int_0^3 |3x^2 - 12|\\,dx$ se parte $[0, 3]$ donde $f$ cambia de signo. Arrastra el corte $c$ a **donde hay que partir**.',
        { f: [[3, 2], [-12, 0]], a: 0, b: 3, n: 1, y0: -13, y1: 16, dy: 5, ini: [0], ft: 'f(x) = 3x² − 12',
          ok: 'Con el corte en la raíz, cada trozo tiene un solo signo.' },
        '$3x^2 - 12 = 3(x - 2)(x + 2)$ cambia de signo en $x = 2$. Con $F(x) = x^3 - 12x$: $\\int_0^2 f = -16$ y $\\int_2^3 f = -9 - (-16) = 7$. Así $\\int_0^3 |f| = 16 + 7 = 23$.',
        'Busca la raíz de $3x^2 - 12$ que cae dentro de $[0, 3]$.')],
    ['El desplazamiento es $\\int v$ (con signo) y la distancia, $\\int |v|$, partiendo donde $v$ cambia de signo.',
      x('odometro-ida-vuelta', 'Un móvil sale de la posición $s = 4$ m con velocidad $v(t) = 2t - 6$ m/s durante 4 segundos. Arrastra el móvil a **donde termina** y el odómetro a los **metros que recorrió**.',
        { v: [[-6, 0], [2, 1]], T: 4, s0: 4, smin: -8, smax: 8, dmax: 20, vy0: -7, vy1: 3, dyv: 2, vt: 'v(t) = 2t − 6 (m/s)',
          ok: 'Primero retrocede y luego avanza: el final y el odómetro no coinciden.' },
        '$\\int_0^4 (2t - 6)\\,dt = 16 - 24 = -8$: termina en $4 - 8 = -4$. La velocidad cambia de signo en $t = 3$: retrocede 9 m y luego avanza 1 m. Recorre $9 + 1 = 10$ m.',
        'Halla cuándo $v = 0$: antes de ese instante el móvil va hacia atrás.')],
    ['Teorema del cambio neto: la cantidad final es la inicial más la integral de su razón de cambio.',
      opc("La población de una colonia cambia a razón de $P'(t) = 30 + 6t$ individuos por hora. Si al empezar hay 500, ¿cuántos hay a las 4 horas?",
        ['668', '168', '716', '554'], 0,
        "$P(4) = P(0) + \\int_0^4 (30 + 6t)\\,dt = 500 + (120 + 48) = 668$. 168 es solo el cambio; 716 toma la razón de las 4 h como si fuera constante, y 554 suma solo esa razón.",
        "Integra la razón de cambio de 0 a 4 y súmale lo que había al empezar.")],
  ]);
})();
;
//#archivo js/courses/integral-int-9.js
// Cálculo Integral · lección int-9 «Sustitución y simetría» (spec 2026-12-07-curso-calculo-integral).
// Juegos en js/games/int-escena-9.js; explicación en js/explora-int-9.js. Enunciados, números y contextos propios.
(() => {
  const { leccion, x, sol, err, opc, guion } = INT;
  leccion('int-9', guion(
    ['La cadena al revés', 'Derivar $F(g(x))$ da $F\'(g(x))\\,g\'(x)$. Si una integral trae ese producto, es la derivada de algo: $\\int f(g(x))\\,g\'(x)\\,dx = F(g(x)) + C$.'],
    ['Tres pasos', 'Se nombra lo de adentro $u = g(x)$, su derivada con el $dx$ se vuelve $du = g\'(x)\\,dx$, se integra en $u$ y al final se devuelve la $x$. Derivar comprueba.'],
    ['Ajustar constantes', 'Si falta un número, se acomoda: con $du = 2x\\,dx$, $x\\,dx = \\tfrac{1}{2}du$. Con lo de adentro lineal, $\\int f(ax + b)\\,dx = \\tfrac{1}{a}F(ax + b) + C$. Las constantes se ajustan; las $x$, no.'],
    ['Límites nuevos', 'En una integral definida los extremos viajan con la $u$: $\\int_a^b f(g(x))\\,g\'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du$. O se vuelve a $x$ antes de evaluar, pero nunca se mezclan.'],
    ['Simetría', 'En $[-a, a]$: si $f$ es par, $\\int_{-a}^{a} f = 2\\int_0^a f$; si es impar, las dos mitades se cancelan y $\\int_{-a}^{a} f = 0$.']), [
    x('sustituye-elige-u', 'En cada integral una parte es la derivada de otra. Arrastra a cada una la **u** que la convierte en $\\int f(u)\\,du$.',
      { ints: ['∫ 3x²·√(x³ + 5) dx', '∫ cos x · (sen x)⁴ dx', '∫ (ln x)³ / x dx'], metas: ['x³ + 5', 'sen x', 'ln x'], fichas: ['x³ + 5', 'sen x', 'ln x', '3x²', 'cos x', '1/x'],
        du: ['du = 3x² dx  →  ∫ √u du', 'du = cos x dx  →  ∫ u⁴ du', 'du = dx / x  →  ∫ u³ du'], texu: ['x^3 + 5', '\\operatorname{sen} x', '\\ln x'],
        mira: ['En la primera, deriva cada candidato y mira si esa derivada está multiplicando afuera.', 'En la segunda, lo que multiplica a la potencia tiene que ser la derivada de la u.', 'En la tercera, el 1/x tiene que ser la derivada de la u.'],
        trampas: { '0:3x²': 'Con u = 3x² queda du = 6x dx, y eso no está en la integral. Busca la parte cuya derivada sí multiplica afuera.',
          '1:cos x': 'Con u = cos x, du = −sen x dx: ese seno no está multiplicando afuera.',
          '2:1/x': 'Con u = 1/x, du = −dx / x², y en la integral no hay x². La u es la parte cuya derivada vale 1/x.' },
        ok: 'Lo de adentro es la u; su derivada, que ya estaba afuera, se vuelve du.' },
      '$u = x^3 + 5$ da $du = 3x^2\\,dx$ y queda $\\int \\sqrt{u}\\,du$; $u = \\operatorname{sen} x$ da $du = \\cos x\\,dx$ y queda $\\int u^4\\,du$; $u = \\ln x$ da $du = \\tfrac{dx}{x}$ y queda $\\int u^3\\,du$.',
      'Busca una función «de adentro» cuya derivada esté multiplicando afuera. Esa es la $u$, y su derivada con el $dx$ es $du$.'),
    x('sustituye-ajusta-constante', 'Para $\\int x\\,(x^2 + 1)^3\\,dx$ se usa $u = x^2 + 1$, y la primitiva es $c\\,(x^2 + 1)^4 + C$. Corre **c** hasta el número justo.',
      { fn: 'x-cubo', cs: ['1/16', '1/8', '1/4', '1/2', '1', '2', '4', '8'], k: 1, k0: 4,
        trampas: { 0: 'Con 1/16 dividiste dos veces: el 2 de du se cancela una sola vez.',
          5: 'Los números que salen al derivar se cancelan dividiendo, no multiplicando.',
          2: 'Con 1/4 solo dividiste por el exponente nuevo. Falta el ajuste de du = 2x dx: aquí solo hay x dx.',
          3: 'Con 1/2 acomodaste el du, pero al integrar u³ también se divide por el exponente nuevo.',
          4: 'Sin ajuste, la derivada de (x² + 1)⁴ sale varias veces mayor que lo pedido: deriva y cuenta cuántas.',
          6: 'Los números que salen al derivar se cancelan dividiendo, no multiplicando.', 7: 'Los números que salen al derivar se cancelan dividiendo, no multiplicando.' },
        mira: 'Deriva c·(x² + 1)⁴ con la regla de la cadena y compara con x·(x² + 1)³.',
        ok: 'Con 1/8 la derivada es justo el integrando: el 4 del exponente y el 2 de du quedan cancelados.' },
      'Con $u = x^2 + 1$, $du = 2x\\,dx$, así que $x\\,dx = \\tfrac{1}{2}du$: $\\int x(x^2+1)^3dx = \\tfrac{1}{2}\\int u^3\\,du = \\tfrac{1}{2}\\cdot\\tfrac{u^4}{4} + C = \\tfrac{1}{8}(x^2 + 1)^4 + C$.',
      'Hay dos números que dividir: el que falta para tener $2x\\,dx$ completo y el exponente nuevo al integrar $u^3$.'),
    x('sustituye-factor-lineal', 'Cuando lo de adentro es $ax + b$, basta un factor adelante. Arrastra a cada primitiva el **número** que la hace correcta.',
      { filas: [['∫ cos(5x) dx =', '· sen(5x) + C'], ['∫ e^(2x − 1) dx =', '· e^(2x − 1) + C'], ['∫ (4x + 1)³ dx =', '· (4x + 1)⁴ + C']],
        metas: ['1/5', '1/2', '1/16'], fichas: ['1/5', '1/2', '1/16', '5', '2', '1/4', '4'],
        deriv: ['1/5 · 5 · cos(5x) = cos(5x)', '1/2 · 2 · e^(2x − 1) = e^(2x − 1)', '1/16 · 4 · 4 · (4x + 1)³ = (4x + 1)³'],
        texu: ['$\\tfrac{1}{5}\\operatorname{sen}(5x)$', '$\\tfrac{1}{2}e^{2x-1}$', '$\\tfrac{1}{16}(4x+1)^4$'],
        mira: ['Deriva sen(5x): el 5 de adentro sale multiplicando y hay que cancelarlo.', 'Deriva e^(2x − 1): el 2 de adentro sale multiplicando y hay que cancelarlo.', 'Al derivar (4x + 1)⁴ salen dos números: el exponente y el 4 de adentro.'],
        trampas: { '0:5': 'Al derivar sen(5x) sale un 5; con otro 5 adelante quedaría 25 cos(5x). Ese 5 se cancela dividiendo.',
          '1:2': 'Al derivar e^(2x − 1) sale un 2; con otro 2 adelante quedaría 4 veces. Se cancela dividiendo.',
          '2:1/4': 'El 1/4 cancela el exponente que baja, pero falta el 4 de adentro: du = 4 dx también divide.',
          '2:4': 'Los dos números que salen al derivar se cancelan dividiendo, no multiplicando.' },
        ok: 'Con u = ax + b, du = a dx: siempre se divide entre a.' },
      '$\\int \\cos(5x)\\,dx = \\tfrac{1}{5}\\operatorname{sen}(5x) + C$; $\\int e^{2x-1}dx = \\tfrac{1}{2}e^{2x-1} + C$; $\\int (4x+1)^3dx = \\tfrac{1}{4}\\cdot\\tfrac{(4x+1)^4}{4} + C = \\tfrac{1}{16}(4x+1)^4 + C$.',
      'Deriva cada primitiva con la regla de la cadena: el número de adentro sale multiplicando, y el factor de adelante tiene que cancelarlo.'),
    x('sustituye-cambia-limites', 'Arriba está $\\int_0^2 2x\\sqrt{x^2 + 1}\\,dx$. Con $u = x^2 + 1$ es la misma área bajo $\\sqrt{u}$, abajo. Arrastra **u₁** y **u₂** a los límites nuevos.',
      { fn: 'raiz', a: 0, b: 2, u0: [0, 8],
        mira: ['El límite de abajo de u sale de poner x = 0 en u = x² + 1.', 'El límite de arriba de u sale de poner x = 2 en u = x² + 1.'],
        trampa: 'Dejaste los límites de x. Al cambiar de variable los extremos también cambian: se calculan con u = x² + 1.',
        ok: 'Con los límites de u las dos áreas son iguales, y ya no hace falta volver a x.' },
      '$x = 0$ da $u = 1$ y $x = 2$ da $u = 5$: $\\int_0^2 2x\\sqrt{x^2+1}\\,dx = \\int_1^5 \\sqrt{u}\\,du = \\tfrac{2}{3}u^{3/2}\\Big|_1^5 = \\tfrac{2}{3}(5\\sqrt{5} - 1) \\approx 6.79$.',
      'Los límites de la integral eran valores de $x$. Pásalos por la fórmula de la $u$: lo que salga son los extremos nuevos.'),
    x('simetria-espejo', 'La función $f$ es **par** y aquí ves su mitad derecha. Arrastra los tres puntos de la izquierda para completarla, y mira qué pasa con $\\int_{-3}^{3} f(x)\\,dx$.',
      { modo: 'par', d: [4, 3, 1, 2],
        trampa: 'Así la reflejaste como impar, hacia abajo. Una par se refleja en el eje y sin cambiar de lado del eje x.',
        mira: 'Algún punto no está donde lo pide una función par: f(−x) = f(x).',
        ok: 'Las dos mitades encierran la misma área: la integral de −3 a 3 es el doble de la de 0 a 3.' },
      'Par: $f(-1) = f(1) = 3$, $f(-2) = f(2) = 1$, $f(-3) = f(3) = 2$. Por trapecios $\\int_0^3 f = 3.5 + 2 + 1.5 = 7$, así que $\\int_{-3}^{3} f = 2 \\cdot 7 = 14$.',
      'En una función par el eje $y$ es un espejo: cada punto de la izquierda queda a la misma altura que su gemelo de la derecha.'),
    x('simetria-cancela-impar', 'La función $f(x) = x^3 - x$ es **impar**. Arrastra **c**, a la izquierda del 0, para que $\\int_c^{2} f(x)\\,dx = 0$. No hace falta la cuenta: usa la simetría.',
      { fn: 'cubica', b: 2, c: -2, c0: 0, min: -2.5,
        mira: ['La integral de c a 2 todavía es positiva: falta área por debajo del eje que la cancele.', 'Te pasaste: ahora pesa más el área por debajo del eje y la integral es negativa.'],
        trampas: { '-1': 'En −1 la curva corta el eje, pero eso no cancela nada: lo que se cancela es un intervalo simétrico alrededor de 0.' },
        ok: 'De −2 a 2 la impar se cancela sola: lo de la izquierda del 0 resta lo mismo que suma lo de la derecha.' },
      'Como $f$ es impar, $\\int_{-2}^{2} f = 0$, así que $c = -2$. Se comprueba con $F(x) = \\tfrac{x^4}{4} - \\tfrac{x^2}{2}$: $F(2) - F(-2) = 2 - 2 = 0$.',
      'En una función impar, la integral sobre un intervalo simétrico alrededor de 0 vale cero. Fíjate en el extremo que ya está fijo.'),
    x('sustituye-llena-tanque', 'Entra agua a un tanque con caudal $r(t)$ en litros por minuto. Pon la **marca** donde quedará el agua y suelta. Puedes fallar **una** vez.', { tiros: [
      { q: 'Caudal $r(t) = 6t\\,(t^2 + 1)^2$ de $t = 0$ a $t = 1$. ¿Cuántos litros entran?', fn: 'pol', r: 7, max: 20,
        trampas: { 1: 'Con 1 L integraste en u con los límites de t. Con u = t² + 1, los límites van de 1 a 2.', 14: 'Con 14 L faltó el ajuste: 6t dt es 3 du, no 6 du.' },
        cu: '$u = t^2 + 1$: $\\int_0^1 6t(t^2+1)^2dt = \\int_1^2 3u^2\\,du = u^3\\Big|_1^2 = 8 - 1 = 7$' },
      { q: 'Caudal $r(t) = \\tfrac{8t}{\\sqrt{t^2 + 16}}$ de $t = 0$ a $t = 3$. ¿Cuántos litros entran?', fn: 'raiz', r: 8, max: 20,
        trampas: { 16: 'Con 16 L faltó el ajuste: 8t dt es 4 du, no 8 du.' },
        cu: '$u = t^2 + 16$: $\\int_{16}^{25} 4u^{-1/2}\\,du = 8\\sqrt{u}\\Big|_{16}^{25} = 8(5 - 4) = 8$' },
      { q: 'Caudal $r(t) = 3\\,(2t + 1)^2$ de $t = 0$ a $t = 1$. ¿Cuántos litros entran?', fn: 'lin', r: 13, max: 30,
        trampas: { 26: 'Con 26 L faltó dividir entre 2: con u = 2t + 1, dt es du / 2.' },
        cu: '$u = 2t + 1$: $\\tfrac{3}{2}\\int_1^3 u^2\\,du = \\tfrac{1}{2}u^3\\Big|_1^3 = \\tfrac{27 - 1}{2} = 13$' }] },
      'Con $u = t^2 + 1$: $\\int_1^2 3u^2\\,du = 7$ L. Con $u = t^2 + 16$: $\\int_{16}^{25} 4u^{-1/2}\\,du = 8$ L. Con $u = 2t + 1$: $\\tfrac{3}{2}\\int_1^3 u^2\\,du = 13$ L.',
      'Cambia a $u$ con su $du$, ajusta la constante y pasa los límites de $t$ a $u$. El valor de la integral son los litros.'),
    sol('Calcula $\\int_0^{2} \\tfrac{x}{\\sqrt{x^2 + 5}}\\,dx$ con la sustitución $u = x^2 + 5$, cambiando los límites.',
      ['Con $u = x^2 + 5$, $du = 2x\\,dx$; entonces $x\\,dx$ es [[du/2]]', 'Si $x = 0$, $u =$ [[5]]; si $x = 2$, $u =$ [[9]]', 'Queda $\\tfrac{1}{2}\\int u^{-1/2}\\,du = \\sqrt{u}$, que entre esos límites vale [[3 − √5]]'],
      ['2 du', '2', '3 − √2'],
      '$x\\,dx = \\tfrac{1}{2}du$ y los límites pasan a $u = 5$ y $u = 9$: $\\tfrac{1}{2}\\int_5^9 u^{-1/2}\\,du = \\sqrt{u}\\Big|_5^9 = 3 - \\sqrt{5} \\approx 0.76$.',
      'Primero mira qué parte de $du$ tienes; luego pon $x = 0$ y $x = 2$ en la fórmula de $u$ para tener los límites nuevos.'),
    err('Se calcula $\\int_0^{1} 4x\\,(2x^2 + 1)^2\\,dx$ con $u = 2x^2 + 1$. Uno de los pasos está mal.',
      ['$du = 4x\\,dx$, justo lo que acompaña a la potencia', 'La integral queda $\\int_0^{1} u^2\\,du$', '$\\tfrac{u^3}{3}$ evaluada da $\\tfrac{27}{3} - \\tfrac{1}{3}$', 'Resultado: $\\tfrac{26}{3}$'], 1,
      ['La integral queda $\\int_1^{3} u^2\\,du$', 'La integral queda $\\int_0^{3} u^2\\,du$', 'La integral queda $\\int_1^{2} u^2\\,du$'],
      'Los límites tienen que pasar por $u = 2x^2 + 1$: $x = 0$ da $u = 1$ y $x = 1$ da $u = 3$. Queda $\\int_1^3 u^2\\,du = \\tfrac{27 - 1}{3} = \\tfrac{26}{3}$.',
      'Revisa los extremos de cada integral: ¿son valores de $x$ o de $u$?'),
    opc('¿Cuánto vale $\\int_{-2}^{2} (x^5 - 3x^3 + x^2)\\,dx$?', ['$0$', '$\\tfrac{16}{3}$', '$\\tfrac{8}{3}$', '$\\tfrac{32}{3}$'], 1,
      '$x^5$ y $-3x^3$ son impares: su integral de $-2$ a $2$ es 0. Queda $x^2$, que es par: $2\\int_0^2 x^2\\,dx = 2 \\cdot \\tfrac{8}{3} = \\tfrac{16}{3}$.',
      'Separa el integrando en términos y mira cuáles son pares y cuáles impares en el intervalo simétrico.'),
  ], [
    ['En una integral definida con sustitución, los límites de x se pasan por la fórmula de la u.',
      x('sustituye-cambia-limites', 'Arriba está $\\int_0^2 3x^2\\sqrt{x^3 + 1}\\,dx$. Con $u = x^3 + 1$ es la misma área bajo $\\sqrt{u}$, abajo. Arrastra **u₁** y **u₂** a los límites nuevos.',
        { fn: 'raiz3', a: 0, b: 2, u0: [0, 10],
          mira: ['El límite de abajo de u sale de poner x = 0 en u = x³ + 1.', 'El límite de arriba de u sale de poner x = 2 en u = x³ + 1.'],
          trampa: 'Dejaste los límites de x. Al cambiar de variable los extremos se calculan con u = x³ + 1.',
          ok: 'Las dos áreas coinciden: los extremos viajaron con la u.' },
        '$x = 0$ da $u = 1$ y $x = 2$ da $u = 9$: $\\int_1^9 \\sqrt{u}\\,du = \\tfrac{2}{3}u^{3/2}\\Big|_1^9 = \\tfrac{2}{3}(27 - 1) = \\tfrac{52}{3}$.',
        'Pon cada límite de $x$ en la fórmula de la $u$: lo que da son los extremos de la integral nueva.')],
    ['Una función impar se refleja con media vuelta: lo de la izquierda queda al otro lado del eje x y la integral simétrica vale 0.',
      x('simetria-espejo', 'Ahora $f$ es **impar** y ves su mitad derecha. Arrastra los tres puntos de la izquierda para completarla, y mira qué pasa con $\\int_{-3}^{3} f(x)\\,dx$.',
        { modo: 'impar', d: [0, 2, 3, -1],
          trampa: 'Así la reflejaste como par. Una impar da media vuelta: cada punto pasa al otro lado del eje x.',
          mira: 'Algún punto no está donde lo pide una función impar: f(−x) = −f(x).',
          ok: 'Las áreas de los dos lados son iguales con signo contrario: la integral de −3 a 3 vale 0.' },
        'Impar: $f(-1) = -2$, $f(-2) = -3$, $f(-3) = 1$. A la derecha $\\int_0^3 f = 1 + 2.5 + 1 = 4.5$ y a la izquierda $-4.5$: $\\int_{-3}^{3} f = 0$.',
        'En una función impar, el punto de $-x$ queda a la misma distancia del eje $x$ que el de $x$, pero del otro lado.')],
    ['Con lo de adentro lineal se divide entre el coeficiente de x: ∫ f(ax + b) dx = F(ax + b)/a + C.',
      opc('¿Cuál es $\\int \\operatorname{sen}(3x - 1)\\,dx$?', ['$-\\cos(3x - 1) + C$', '$-3\\cos(3x - 1) + C$', '$-\\tfrac{1}{3}\\cos(3x - 1) + C$', '$\\tfrac{1}{3}\\cos(3x - 1) + C$'], 2,
        'Con $u = 3x - 1$, $du = 3\\,dx$: $\\int \\operatorname{sen} u\\,\\tfrac{du}{3} = -\\tfrac{1}{3}\\cos u + C = -\\tfrac{1}{3}\\cos(3x - 1) + C$. Derivando sale otra vez $\\operatorname{sen}(3x - 1)$.',
        'Deriva cada opción: el 3 de adentro sale multiplicando y el signo del coseno al derivar es negativo.')],
  ]);
})();
;
const COURSES = [COURSE_INT];
;
//#archivo js/courses/integral.js
// Cálculo Integral (spec 2026-12-07-curso-calculo-integral): arma COURSE_INT desde el temario. Un mundo entra al mapa cuando
// todas sus lecciones están escritas (INT_LEC, de js/courses/integral-int-N.js), con su evaluación (tres preguntas por lección);
// los demás salen en «En preparación». Va después de data.js y antes de sin-escribir.js: pone el curso en COURSES (antes de Álgebra
// Lineal) para que data.js no dependa de este archivo. El curso sigue en borrador.
(() => {
  const iLin = COURSES.findIndex(c => c.id === 'lin');
  COURSES.splice(iLin < 0 ? COURSES.length : iLin, 0, COURSE_INT);
  COURSE_INT.units = [];
  COURSE_INT.soon = [];
  for (const [world, nombre, lecs] of INT_TEMARIO) {
    if (!lecs.every(([id]) => INT_LEC[id])) {
      COURSE_INT.soon.push({ world, title: nombre, area: 'Cálculo Integral', lessons: lecs.map(([, t]) => t) });
      continue;
    }
    const lessons = lecs.map(([id, title]) => ({ id, title, clip: { scenes: INT_LEC[id].scenes }, ex: INT_LEC[id].ex }));
    const items = lecs.flatMap(([id]) => INT_LEC[id].items.map(([review, ex]) => ({ lesson: id, review,
      ex: { ...ex, kind: ex.kind || INT.KIND, canvasGuide: true, exam: true, params: { ...ex.params, autoDemo: false } } })));
    COURSE_INT.units.push({ world, title: nombre, lessons,
      exam: { id: `exam-int-${world}`, title: `Evaluación · ${nombre}`, minutes: Math.max(8, Math.ceil(items.length * 1.5)), items } });
    INT_HECHOS.push(world);
  }
})();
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
ZUKA_DATOS(COURSES);
})();
