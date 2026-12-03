// Simulacro impreso 1 · Matemáticas (24 preguntas A–D). Formato en ../FORMATO.md.
const P = (m, q, o, r, e, d, g) => ({ m, q, o, r, e, d: d ?? null, g: g ?? null });
const T = (title, paras, g) => ({ title, paras, g: g ?? null });

module.exports = {
  textos: {
    cafeteria: T('Ventas de la cafetería escolar', [
      'La cafetería de un colegio anotó durante una semana cuántas empanadas, jugos y porciones de fruta vendió cada día.',
    ], { t: 'tabla', filas: [
      ['Día', 'Empanadas', 'Jugos', 'Frutas'],
      ['Lunes', '40', '25', '15'],
      ['Martes', '35', '30', '20'],
      ['Miércoles', '50', '20', '10'],
      ['Jueves', '45', '35', '25'],
      ['Viernes', '30', '40', '20'],
    ] }),
    bicis: T('Alquiler de bicicletas', [
      'En un parque del municipio hay dos empresas que alquilan bicicletas. La empresa P cobra una tarifa de entrada más un valor fijo por cada hora; la empresa Q solo cobra por hora. La gráfica muestra el costo total de cada una según las horas de uso.',
    ], { t: 'lineas', titulo: 'Costo del alquiler', ejeX: 'Horas', ejeY: 'Costo (pesos)', series: [
      { nombre: 'Empresa P', puntos: [[0, 4000], [2, 7000], [4, 10000], [6, 13000]] },
      { nombre: 'Empresa Q', puntos: [[0, 0], [2, 5000], [4, 10000], [6, 15000]] },
    ] }),
    arco: T('El arco de la entrada', [
      'La entrada de un parque tiene un arco con forma de parábola. Si x es la distancia horizontal en metros desde la base izquierda del arco, su altura en metros es y = −0,5x² + 4x. La gráfica muestra el arco de una base a la otra.',
    ], { t: 'lineas', titulo: 'Forma del arco', ejeX: 'x (m)', ejeY: 'Altura (m)', series: [
      { nombre: 'Arco', puntos: [[0, 0], [1, 3.5], [2, 6], [3, 7.5], [4, 8], [5, 7.5], [6, 6], [7, 3.5], [8, 0]] },
    ] }),
  },
  preguntas: [
    // 1 · A
    P('icf-ma-datos', 'Según la tabla, ¿qué día vendió la cafetería el mayor número de productos en total?',
      ['Jueves', 'Viernes', 'Miércoles', 'Martes'], 0,
      'Los totales son 80, 85, 80, 105 y 90: el jueves suma 45 + 35 + 25 = 105. El viernes tiene más jugos y el miércoles más empanadas, pero no más productos en total.', 'cafeteria'),
    // 2 · B
    P('icf-ma-datos', 'Cada empanada cuesta 2 500 pesos y cada jugo 2 000 pesos. ¿Cuánto dinero recibió la cafetería el jueves por empanadas y jugos?',
      ['160 000 pesos', '182 500 pesos', '200 000 pesos', '112 500 pesos'], 1,
      'El jueves se vendieron 45 empanadas y 35 jugos: 45 × 2 500 + 35 × 2 000 = 112 500 + 70 000 = 182 500 pesos.', 'cafeteria'),
    // 3 · C
    P('icf-ma-proporcion', 'En el plano de una casa, hecho a escala 1 : 50, una habitación rectangular mide 8 cm por 6 cm. ¿Cuál es el área real de la habitación?',
      ['0,24 m²', '24 m²', '12 m²', '2,4 m²'], 2,
      'Cada medida se multiplica por 50: 8 cm pasan a 400 cm = 4 m y 6 cm a 300 cm = 3 m. El área es 4 × 3 = 12 m². Multiplicar el área del plano por 50 da 0,24 m², que es un error.'),
    // 4 · D
    P('icf-ma-azar', 'La tabla muestra cuántos estudiantes de dos grados usan la ruta escolar. Se elige al azar un estudiante entre los que usan la ruta. ¿Cuál es la probabilidad de que sea de grado 11?',
      ['1/5', '2/5', '7/20', '4/7'], 3,
      'Solo cuentan los 42 que usan la ruta, y de ellos 24 son de grado 11: 24/42 = 4/7. El 2/5 sería la probabilidad de usar la ruta si ya se sabe que es de grado 11.', null,
      { t: 'tabla', filas: [
        ['Grado', 'Usa la ruta', 'No usa la ruta', 'Total'],
        ['10', '18', '42', '60'],
        ['11', '24', '36', '60'],
        ['Total', '42', '78', '120'],
      ] }),
    // 5 · B
    P('icf-ma-medida', 'El piso de un salón comunal tiene la forma de la figura: un rectángulo de 10 m por 6 m con un semicírculo sobre uno de los lados de 6 m. Con π ≈ 3,14, ¿cuál es el área del piso?',
      ['88,26 m²', '74,13 m²', '78,84 m²', '69,42 m²'], 1,
      'El rectángulo mide 10 × 6 = 60 m² y el semicírculo, de radio 3 m, mide 3,14 × 9 ÷ 2 = 14,13 m². En total, 74,13 m². Con el círculo completo saldría 88,26 m².', null,
      { t: 'svg', ancho: 80, svg: '<svg viewBox="0 0 200 110"><rect class="fi" x="20" y="20" width="120" height="72"/><path class="fi" d="M140 20 A36 36 0 0 1 140 92 Z"/><rect class="tr" x="20" y="20" width="120" height="72"/><path class="tr" d="M140 20 A36 36 0 0 1 140 92"/><text class="lb" x="80" y="106">10 m</text><text class="lb" x="4" y="60">6 m</text></svg>' }),
    // 6 · A
    P('icf-ma-lineal', 'Según la gráfica, ¿para cuántas horas de uso las dos empresas cobran lo mismo?',
      ['4 horas', '2 horas', '6 horas', '10 horas'], 0,
      'Las rectas se cruzan en el punto (4, 10 000): con 4 horas las dos cobran 10 000 pesos. El 10 se confunde con el costo en miles.', 'bicis'),
    // 7 · D
    P('icf-ma-lineal', '¿Qué expresión da el costo C, en pesos, de alquilar una bicicleta en la empresa P durante h horas?',
      ['C = 1 500 + 4 000h', 'C = 5 500h', 'C = 4 000 − 1 500h', 'C = 4 000 + 1 500h'], 3,
      'La recta de P empieza en 4 000 y sube 3 000 cada 2 horas, es decir, 1 500 por hora: C = 4 000 + 1 500h.', 'bicis'),
    // 8 · C
    P('icf-ma-forma', 'En la estructura de un techo, la viga DE es paralela a la base BC. Si AD = 2 m, DB = 3 m y DE = 1,2 m, ¿cuánto mide la base BC?',
      ['1,8 m', '4,2 m', '3 m', '2 m'], 2,
      'Los triángulos ADE y ABC son semejantes: AD/AB = DE/BC, es decir, 2/5 = 1,2/BC, y BC = 1,2 × 5 ÷ 2 = 3 m. Usar DB en lugar de AB da 1,8 m.', null,
      { t: 'svg', ancho: 70, svg: '<svg viewBox="0 0 130 125"><polygon class="fi" points="65,10 15,110 115,110"/><polygon class="tr" points="65,10 15,110 115,110"/><line class="ac" x1="45" y1="50" x2="85" y2="50"/><text class="lb" x="61" y="8">A</text><text class="lb" x="34" y="50">D</text><text class="lb" x="89" y="50">E</text><text class="lb" x="5" y="120">B</text><text class="lb" x="117" y="120">C</text></svg>' }),
    // 9 · A
    P('icf-ma-ecuaciones', 'En una papelería cada cuaderno cuesta 4 500 pesos y cada lapicero 1 500 pesos. Mariana compró 9 artículos entre cuadernos y lapiceros y pagó 25 500 pesos. ¿Cuántos cuadernos compró?',
      ['4', '5', '6', '3'], 0,
      'Con c cuadernos: 4 500c + 1 500(9 − c) = 25 500, así que 3 000c + 13 500 = 25 500 y c = 4. Compró 4 cuadernos y 5 lapiceros.'),
    // 10 · C
    P('icf-ma-argumenta', 'En un colegio, el grupo 1 (20 estudiantes) tuvo un promedio de 3,0 y el grupo 2 (30 estudiantes), un promedio de 4,0. Andrés afirma que el promedio de los 50 estudiantes es (3,0 + 4,0) ÷ 2 = 3,5. ¿Cuál es el error de Andrés?',
      ['Debió sumar los dos promedios sin dividir', 'Debió dividir la suma de los promedios entre 50', 'No tuvo en cuenta que los grupos tienen distinto número de estudiantes; el promedio es 3,6', 'No hay error: el promedio de dos promedios siempre es el promedio total'], 2,
      'Las notas suman 20 × 3,0 + 30 × 4,0 = 180 y 180 ÷ 50 = 3,6. El grupo más grande pesa más, por eso el promedio no es 3,5.'),
    // 11 · B
    P('icf-ma-finanzas', 'Un almacén ofrece una nevera con las condiciones de la tabla. El interés se calcula sobre el precio de contado y el total se paga en cuotas iguales. ¿Cuál es el valor de cada cuota?',
      ['300 000 pesos', '336 000 pesos', '306 000 pesos', '2 016 000 pesos'], 1,
      'El interés es 1 800 000 × 0,02 × 6 = 216 000; el total, 2 016 000, y cada cuota, 2 016 000 ÷ 6 = 336 000 pesos.', null,
      { t: 'tabla', filas: [
        ['Condición', 'Valor'],
        ['Precio de contado', '1 800 000 pesos'],
        ['Plazo', '6 cuotas mensuales'],
        ['Interés simple', '2 % mensual'],
      ] }),
    // 12 · D
    P('icf-ma-dispersion', 'La tabla muestra los tiempos, en segundos, de dos atletas en cinco carreras de 400 m. Los dos tienen un promedio de 53 s. El entrenador quiere enviar a una competencia al atleta más constante. ¿A quién debe escoger y por qué?',
      ['A S, porque logró el mejor tiempo, 48 s', 'A cualquiera, porque tienen el mismo promedio', 'A S, porque su rango es mayor', 'A R, porque el rango de sus tiempos es 4 s y el de S es 10 s'], 3,
      'Ser constante es tener poca dispersión. Los tiempos de R van de 51 a 55 (rango 4) y los de S de 48 a 58 (rango 10): R es más constante.', null,
      { t: 'tabla', filas: [
        ['Atleta', 'Carrera 1', 'Carrera 2', 'Carrera 3', 'Carrera 4', 'Carrera 5'],
        ['R', '52', '54', '53', '55', '51'],
        ['S', '48', '58', '53', '50', '56'],
      ] }),
    // 13 · C
    P('icf-ma-curvas', '¿Cuál es la altura máxima del arco?',
      ['4 m', '16 m', '8 m', '6 m'], 2,
      'El arco toca el suelo en x = 0 y en x = 8, así que el punto más alto está en x = 4: y = −0,5 × 16 + 16 = 8 m. El 4 es la posición del máximo, no la altura.', 'arco'),
    // 14 · D
    P('icf-ma-curvas', 'Un camión de 3 m de ancho pasa por el centro del arco. ¿Cuál es la mayor altura que puede tener el camión para pasar sin tocarlo?',
      ['8 m', '7,5 m', '3 m', '6,875 m'], 3,
      'El camión ocupa de x = 2,5 a x = 5,5, y ahí el arco es más bajo: y = −0,5 × 6,25 + 4 × 2,5 = 6,875 m. Con x = 3 se obtiene 7,5 m, que es un error.', 'arco'),
    // 15 · A
    P('icf-ma-espacio', 'El triángulo de la figura tiene vértices (1, 1), (3, 1) y (1, 4). Se amplía con una homotecia de centro en el origen y razón 2. ¿Cuáles son los vértices del triángulo ampliado?',
      ['(2, 2), (6, 2) y (2, 8)', '(3, 3), (5, 3) y (3, 6)', '(2, 1), (6, 1) y (2, 4)', '(1, 1), (6, 2) y (2, 8)'], 0,
      'Con centro en el origen y razón 2, cada coordenada se multiplica por 2. Sumar 2 sería una traslación, no una ampliación.', null,
      { t: 'svg', ancho: 60, svg: '<svg viewBox="0 0 120 140"><line class="tr" x1="20" y1="130" x2="115" y2="130"/><line class="tr" x1="20" y1="130" x2="20" y2="5"/><polygon class="fi" points="35,115 65,115 35,70"/><polygon class="ac" points="35,115 65,115 35,70"/><text class="lb" x="10" y="138">0</text><text class="lb" x="108" y="126">x</text><text class="lb" x="24" y="12">y</text></svg>' }),
    // 16 · B
    P('icf-ma-numeros', 'Con palillos se arman cuadrados en fila, como en la figura: la figura 1 usa 4 palillos, la figura 2 usa 7 y la figura 3 usa 10. Si se sigue el patrón, ¿cuántos palillos usa la figura 25?',
      ['100', '76', '75', '79'], 1,
      'Cada figura agrega 3 palillos al primer cuadrado: la figura n usa 3n + 1, y la 25 usa 3 × 25 + 1 = 76. Contar 4 por cuadrado (100) repite los lados compartidos.', null,
      { t: 'svg', ancho: 100, svg: '<svg viewBox="0 0 240 60"><rect class="tr" x="10" y="15" width="25" height="25"/><rect class="tr" x="60" y="15" width="25" height="25"/><rect class="tr" x="85" y="15" width="25" height="25"/><rect class="tr" x="135" y="15" width="25" height="25"/><rect class="tr" x="160" y="15" width="25" height="25"/><rect class="tr" x="185" y="15" width="25" height="25"/><text class="lb" x="8" y="55">Figura 1</text><text class="lb" x="66" y="55">Figura 2</text><text class="lb" x="152" y="55">Figura 3</text></svg>' }),
    // 17 · D
    P('icf-ma-potencias', 'Un disco duro guarda 2 × 10¹² bytes y cada foto de una cámara ocupa 4 × 10⁶ bytes. ¿Cuántas fotos caben en el disco?',
      ['8 × 10¹⁸', '2 × 10⁶', '5 × 10⁶', '5 × 10⁵'], 3,
      'Se divide: 2 ÷ 4 = 0,5 y 10¹² ÷ 10⁶ = 10⁶, así que caben 0,5 × 10⁶ = 5 × 10⁵ = 500 000 fotos.'),
    // 18 · C
    P('icf-ma-azar', 'En un conjunto residencial, cada bicicleta lleva un código con una de las letras A, B, C, D o E seguida de dos dígitos distintos (por ejemplo, C07). ¿Cuántos códigos diferentes se pueden formar?',
      ['500', '24', '450', '90'], 2,
      'Hay 5 letras, 10 opciones para el primer dígito y 9 para el segundo, porque no se puede repetir: 5 × 10 × 9 = 450. Con repetición serían 500.'),
    // 19 · B
    P('icf-ma-argumenta', 'Camila afirma: «Si el lado de una baldosa cuadrada se duplica, su área también se duplica». ¿Qué se puede decir de esta afirmación?',
      ['Es correcta, porque el área es proporcional al lado', 'Es incorrecta, porque el área se multiplica por 4: (2a)² = 4a², si a es el lado', 'Es incorrecta, porque el área se multiplica por 8', 'Es correcta, porque el perímetro también se duplica'], 1,
      'Una baldosa de lado 1 tiene área 1 y una de lado 2 tiene área 4. Lo que se duplica es el perímetro; el área crece con el cuadrado del lado.'),
    // 20 · A
    P('icf-ma-proporcion', 'Un tubo que arroja 15 litros por minuto llena un tanque en 6 horas. Si se cambia por uno que arroja 20 litros por minuto, ¿en cuánto tiempo se llena el mismo tanque?',
      ['4 horas y 30 minutos', '8 horas', '4 horas y 50 minutos', '5 horas'], 0,
      'Más caudal, menos tiempo: 6 × 15 ÷ 20 = 4,5 horas, que son 4 horas y 30 minutos. Hacer la regla de tres directa da 8 horas.'),
    // 21 · C
    P('icf-ma-datos', 'El diagrama muestra cómo reparte una familia su presupuesto mensual. Si gastan 540 000 pesos en alimentación, ¿cuánto pagan de arriendo?',
      ['1 800 000 pesos', '189 000 pesos', '630 000 pesos', '575 000 pesos'], 2,
      'El 30 % son 540 000, así que el presupuesto es 540 000 ÷ 0,30 = 1 800 000 y el arriendo, el 35 %, es 630 000 pesos.', null,
      { t: 'torta', titulo: 'Presupuesto mensual', datos: [['Arriendo', 35], ['Alimentación', 30], ['Transporte', 15], ['Servicios', 10], ['Otros', 10]] }),
    // 22 · A
    P('icf-ma-dispersion', 'Un profesor anotó las horas que estudiaron seis estudiantes para una prueba y el puntaje que obtuvieron. ¿Qué afirmación describe mejor estos datos?',
      ['Hay una correlación positiva: el puntaje tiende a subir cuando suben las horas', 'Hay una correlación negativa: a más horas, menor puntaje', 'No hay ninguna relación entre las horas y el puntaje', 'Cada hora de estudio sube el puntaje exactamente 30 puntos'], 0,
      'Los puntajes crecen con las horas, aunque no siempre lo mismo: los aumentos son 30, 15, 35, 10 y 30. Hay tendencia positiva, pero no un aumento fijo.', null,
      { t: 'tabla', filas: [
        ['Horas de estudio', '1', '2', '3', '4', '5', '6'],
        ['Puntaje', '210', '240', '255', '290', '300', '330'],
      ] }),
    // 23 · D
    P('icf-ma-argumenta', 'Unos tenis cuestan hoy 75 000 pesos, después de un aumento del 25 %. Para hallar el precio anterior, Tomás calcula 75 000 − 0,25 × 75 000 = 56 250. ¿Cuál es el error de Tomás?',
      ['Debió sumar el 25 %: 75 000 + 18 750 = 93 750', 'Debió restar 25 000 pesos', 'No hay error: quitar el 25 % deshace el aumento', 'El 25 % se aplicó sobre el precio anterior, no sobre el actual: el precio era 75 000 ÷ 1,25 = 60 000'], 3,
      'Si el precio anterior es p, entonces 1,25p = 75 000 y p = 60 000. Comprobación: 60 000 más su 25 % (15 000) da 75 000; en cambio, 56 250 más su 25 % da 70 312,5.'),
    // 24 · B
    P('icf-ma-medida', 'Para saber cuántos litros caben en un tanque cúbico de 50 cm de arista, Daniel escribe: «50 × 50 × 50 = 125 000 cm³, así que caben 125 000 litros». ¿Cuál es el error de Daniel?',
      ['El volumen de un cubo es 3 × 50, no 50 × 50 × 50', 'Convirtió mal las unidades: 1 litro son 1 000 cm³, así que caben 125 litros', 'Debió sumar las tres aristas: caben 150 litros', 'No hay error: 1 cm³ es 1 litro'], 1,
      'El volumen sí es 125 000 cm³, pero 1 litro = 1 000 cm³: 125 000 ÷ 1 000 = 125 litros.'),
  ],
};
