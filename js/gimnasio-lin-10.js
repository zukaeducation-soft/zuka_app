// Gimnasio de Álgebra Lineal, mundo 10 «Diagonalización Ortogonal» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y
// dos de Élite, con los juegos de escena de js/games/lin-escena-36.js y -37.js y datos nuevos. Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('espectral-1', ['lin-36'], 2, 'La membrana del tambor', 'Primero los ejes, después las piezas',
    'Una membrana se estira según la matriz simétrica $A = \\begin{bmatrix} 3 & -1 \\\\ -1 & 3 \\end{bmatrix}$. ¿En qué dirección se estira más, y cómo se arma $A$ con sus dos ejes?', [
      ['El eje mayor', 'Los ejes de la elipse son las direcciones en que A no gira: solo estira.', 'lq-eje-elipse',
        'La membrana $A = \\begin{bmatrix} 3 & -1 \\\\ -1 & 3 \\end{bmatrix}$ vuelve el círculo unidad una elipse. Gira $\\mathbf{u}$ hasta el **eje mayor**.',
        { A: [[3, -1], [-1, 3]], ev: [[1, -1], [1, 1]], lam: [4, 2], pide: 0, ini: 0,
          mira: 'A·u todavía gira respecto a u: busca la dirección en que solo se estira.',
          trampa: 'Ahí A·u sigue la recta de u, pero solo se estira 2: es el eje menor.',
          ok: 'Sobre (1, −1), A·u = 4u: el eje mayor de la elipse, con semieje 4.' },
        '$A(1, -1) = (4, -4) = 4(1, -1)$ y $A(1, 1) = (2, 2)$: el eje mayor va a $315^\\circ$ (o $135^\\circ$), con estiramiento 4; el menor, sobre $(1, 1)$, con 2.',
        ['El término de fuera es negativo: el eje mayor no va por la diagonal $(1, 1)$.', 'Prueba con $\\mathbf{u}$ en la dirección $(1, -1)$ y mira cuánto se estira.'], 'eje mayor sobre (1, −1), λ = 4'],
      ['Las dos piezas', 'Ya tienes los dos ejes: A es la suma de sus proyectores pesados por lo que estira cada uno.', 'lq-suma-espectral',
        'Con $\\mathbf{q}_1 = (1, 1)$ y $\\mathbf{q}_2 = (1, -1)$ y sus proyectores $P_1$, $P_2$, elige $a$ y $b$ para que $aP_1 + bP_2 = A$.',
        { A: [[3, -1], [-1, 3]], q: [[1, 1], [1, -1]], l: [2, 4], ini: [1, 1], rng: [-4, 6],
          mira: 'Esa combinación no da A: los pesos son los valores propios de q₁ y q₂.',
          trampa: 'Quedaron al revés: A(1, 1) = (2, 2), así que el peso de P₁ es 2.',
          ok: 'A = 2P₁ + 4P₂: cada eje con su estiramiento.' },
        '$A(1, 1) = 2(1, 1)$ y $A(1, -1) = 4(1, -1)$: $A = 2P_1 + 4P_2$.',
        ['Multiplica $A$ por cada $\\mathbf{q}$: el factor que sale es su peso.', 'Del paso anterior ya sabes que sobre $(1, -1)$ estira 4.'], 'A = 2P₁ + 4P₂'],
    ], 'Se estira más sobre (1, −1), por 4; y A = 2P₁ + 4P₂.', 'Los ejes de una simétrica son sus vectores propios, y con ellos la matriz se arma pieza por pieza.');

  reto('formas-1', ['lin-37'], 2, 'La placa caliente', 'De la fórmula a la matriz, de la matriz a los ejes',
    'La temperatura de una placa sube como $T = 8x^2 - 4xy + 5y^2$. La curva donde $T = 36$ es una elipse inclinada. ¿Cuál es su matriz y cuánto miden sus semiejes?', [
      ['La matriz de la forma', 'En la diagonal van x² e y²; fuera, la mitad del término cruzado.', 'lq-forma-matriz',
        'La forma es $T = 8x^2 - 4xy + 5y^2$. Arrastra las cuatro entradas de su matriz **simétrica**.',
        { co: [8, -4, 5], niveles: [9, 36], fichas: ['8', '−2', '−2', '5', '−4', '4', '2'],
          mira: ['En la diagonal va el coeficiente de x².', 'Fuera de la diagonal va la mitad del coeficiente de xy.', 'Fuera de la diagonal va la mitad del coeficiente de xy.', 'En la diagonal va el coeficiente de y².'],
          trampas: { '1:−4': 'El −4xy se reparte en dos casillas: cada una lleva la mitad.', '2:−4': 'El −4xy se reparte en dos casillas: cada una lleva la mitad.', '1:2': 'Revisa el signo del término cruzado.', '2:2': 'Revisa el signo del término cruzado.', '0:5': 'El coeficiente de x² es 8.', '3:8': 'El coeficiente de y² es 5.' },
          ok: 'A tiene 8 y 5 en la diagonal y −2 fuera: xᵀAx = T.' },
        '$A = \\begin{bmatrix} 8 & -2 \\\\ -2 & 5 \\end{bmatrix}$: el $-4xy$ se parte en $-2xy - 2yx$.',
        ['Escribe $\\mathbf{x}^TA\\mathbf{x}$ con letras: el término $xy$ sale dos veces.', 'Cada casilla de fuera lleva $-4/2$.'], 'A = [8 −2; −2 5]'],
      ['La elipse en sus ejes', 'Los coeficientes en los ejes propios son los valores propios; cada semieje sale anulando la otra variable.', 'lq-ecuacion-principal',
        'La elipse $8x^2 - 4xy + 5y^2 = 36$ tiene ejes $y_1$ sobre $(1, 2)$ e $y_2$ sobre $(2, -1)$. Arrastra los coeficientes y los **semiejes**.',
        { A: [[8, -2], [-2, 5]], c: 36, q: [[1, 2], [2, -1]], metas: ['4', '9', '3', '2'], fichas: ['4', '9', '3', '2', '8', '5', '6'],
          mira: ['El coeficiente de y₁² es el valor propio de (1, 2): calcula A·(1, 2).', 'El coeficiente de y₂² es el valor propio de (2, −1).', 'Sobre y₁ es y₂ = 0: 4y₁² = 36.', 'Sobre y₂ es y₁ = 0: 9y₂² = 36.'],
          trampas: { '0:9': 'Quedaron al revés: A·(1, 2) = (4, 8).', '1:4': 'Quedaron al revés: A·(2, −1) = (18, −9).', '0:8': 'El 8 es una entrada de A, no un valor propio.', '1:5': 'El 5 es una entrada de A, no un valor propio.', '2:6': 'Así no: 4y₁² = 36 da y₁² = 9, y el semieje es 3.' },
          ok: '4y₁² + 9y₂² = 36: semiejes 3 sobre y₁ y 2 sobre y₂.' },
        '$A(1, 2) = (4, 8) = 4(1, 2)$ y $A(2, -1) = (18, -9) = 9(2, -1)$: $4y_1^2 + 9y_2^2 = 36$, es decir $\\tfrac{y_1^2}{9} + \\tfrac{y_2^2}{4} = 1$.',
        ['Multiplica $A$ por cada dirección para hallar su coeficiente.', 'Para el semieje, despeja $y_1$ con $y_2 = 0$: $4y_1^2 = 36$.'], '4y₁² + 9y₂² = 36'],
    ], 'A = [8 −2; −2 5]; en sus ejes 4y₁² + 9y₂² = 36, semiejes 3 y 2.', 'Primero la matriz simétrica; sus valores propios dan la ecuación sin término cruzado.');

  // ------------------------------------------------------------------------------------------- Élite
  reto('espectral-2', ['lin-36'], 3, 'Los tres ejes del cristal', 'Completa la base y luego deja que cada eje trabaje solo',
    'Un cristal responde a la presión con una matriz simétrica $3 \\times 3$ cuyos ejes son perpendiculares. Se conocen dos ejes; falta el tercero. Después, una matriz $2 \\times 2$ se aplica varias veces sin multiplicar matrices.', [
      ['El tercer eje', 'En una simétrica los tres ejes son perpendiculares, y la traza es la suma de los valores propios.', 'lq-tercer-eje',
        'La simétrica $A$ de la figura tiene $\\mathbf{q}_1 = (2, 2, 1)$ con $\\lambda_1 = 6$ y $\\mathbf{q}_2 = (1, -2, 2)$ con $\\lambda_2 = -3$. Arrastra el **tercer** vector propio y su valor propio.',
        { A: [[9, 0, -6], [0, 3, 6], [-6, 6, 6]], q1: [2, 2, 1], q2: [1, -2, 2], l1: 6, l2: -3, metas: ['2', '−1', '−2', '15'], fichas: ['2', '−1', '−2', '15', '1', '18', '6'],
          mira: ['q₃ es perpendicular a q₁ y a q₂: usa su producto cruz.', 'Revisa q₁·q₃ = 0.', 'Revisa q₂·q₃ = 0.', 'La traza de A es 9 + 3 + 6 = 18.'],
          trampas: { '3:18': 'Esa es la traza entera: réstale λ₁ y λ₂.', '3:6': 'Cuidado con el signo de λ₂: 18 − 6 − (−3) = 15.' },
          ok: 'q₃ ⟂ q₁, q₂ y A·q₃ = 15·q₃.' },
        '$\\mathbf{q}_1 \\times \\mathbf{q}_2 = (6, -3, -6) = 3(2, -1, -2)$. Traza: $18 = 6 - 3 + \\lambda_3$, así que $\\lambda_3 = 15$. Comprobación: $A(2, -1, -2) = (30, -15, -30)$.',
        ['El producto cruz de dos ejes da el tercero.', 'Suma la diagonal de $A$ y réstale los dos valores conocidos.'], 'q₃ = (2, −1, −2), λ₃ = 15'],
      ['Cada componente por su lado', 'Parte x en sus componentes sobre los ejes: allí A solo multiplica.', 'lq-estira-componentes',
        'La simétrica $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ estira por 3 sobre $\\mathbf{q}_1 = (1, 1)$ y por $-1$ sobre $\\mathbf{q}_2 = (1, -1)$. Con $\\mathbf{x} = (3, 1)$, arrastra el punto adonde cae $A\\mathbf{x}$.',
        { A: [[1, 2], [2, 1]], q: [[1, 1], [1, -1]], l: [3, -1], x: [3, 1], B: { x0: -2, x1: 7, y0: -2, y1: 8 }, o: [60, 180, 20], ini: [1, 1],
          mira: 'Ese no es A·x: estira cada componente por el valor propio de su eje y suma.',
          trampa: 'Cambiaste los valores propios: la componente sobre q₁ va por 3 y la de q₂ por −1.',
          quieto: 'Ese es x mismo: A todavía no actuó.',
          ok: 'A·x = 3·2(1, 1) − 1·(1, −1) = (5, 7).' },
        '$\\mathbf{x} = 2(1, 1) + 1(1, -1)$, así que $A\\mathbf{x} = 6(1, 1) - (1, -1) = (5, 7)$. Comprobación: $A(3, 1) = (5, 7)$.',
        ['Primero escribe $(3, 1)$ como $c_1(1, 1) + c_2(1, -1)$.', 'La componente sobre $(1, -1)$ se voltea: su valor propio es $-1$.'], 'A·x = (5, 7)'],
      ['Muchas veces seguidas', 'Aplicar A k veces eleva cada valor propio a la k, eje por eje.', 'lq-potencia-espectral',
        'Con los ejes $\\mathbf{q}_1 = (1, 1)$ y $\\mathbf{q}_2 = (1, -1)$: $A^k\\mathbf{x} = c_1\\lambda_1^k\\mathbf{q}_1 + c_2\\lambda_2^k\\mathbf{q}_2$. Fija la coordenada pedida y suelta. Puedes fallar **una** vez.', { tiros: [
          { q: 'Con $\\lambda_1 = 2$, $\\lambda_2 = -1$ y $\\mathbf{x} = \\mathbf{q}_1 + 2\\mathbf{q}_2$: ¿cuál es la coordenada **x** de $A^3\\mathbf{x}$?', l: [2, -1], c: [1, 2], k: 3, i: 0, min: 0, max: 12, et: 'x de A³x' },
          { q: 'Con $\\lambda_1 = -2$, $\\lambda_2 = 1$ y $\\mathbf{x} = \\mathbf{q}_1 + \\mathbf{q}_2$: ¿cuál es la coordenada **y** de $A^2\\mathbf{x}$?', l: [-2, 1], c: [1, 1], k: 2, i: 1, min: 0, max: 8, et: 'y de A²x' },
          { q: 'Con $\\lambda_1 = 2$, $\\lambda_2 = 3$ y $\\mathbf{x} = \\mathbf{q}_1 - \\mathbf{q}_2$: ¿cuál es la coordenada **y** de $A^2\\mathbf{x}$?', l: [2, 3], c: [1, -1], k: 2, i: 1, min: 0, max: 16, et: 'y de A²x' }] },
        'Primero: $8(1, 1) + 2(-1)(1, -1) = (6, 10)$. Segundo: $4(1, 1) + (1, -1) = (5, 3)$. Tercero: $4(1, 1) - 9(1, -1) = (-5, 13)$.',
        ['Eleva cada valor propio a la $k$ y multiplica su componente; luego suma las dos flechas.', 'Una potencia impar de $-1$ es $-1$; una par de $-2$ es positiva.'], '6, 3 y 13'],
    ], 'q₃ = (2, −1, −2) con λ₃ = 15; A(3, 1) = (5, 7); y las potencias dan 6, 3 y 13.', 'Con una base ortogonal de vectores propios, cada eje trabaja solo: así se completan bases y se calculan potencias sin multiplicar matrices.');

  reto('formas-2', ['lin-37'], 3, 'El plato de la antena', 'Gira a los ejes, ubica los extremos y busca los máximos',
    'Una antena tiene un corte que cumple $-x^2 + 6xy - y^2 = 4$ y un reflector elíptico $10x^2 + 12xy + 10y^2 = 16$. ¿Qué curva es el corte, dónde termina el eje mayor del reflector y qué valores extremos toman otras formas sobre el círculo unidad?', [
      ['El corte sin término cruzado', 'Los ejes que borran el término xy son los vectores propios.', 'lq-gira-conica',
        'La curva $-x^2 + 6xy - y^2 = 4$ está girada. Gira los ejes nuevos hasta que en ellos **no haya término** $y_1y_2$.',
        { A: [[-1, 3], [3, -1]], c: 4, ev: [[1, 1], [1, -1]], ini: 15,
          mira: 'Todavía queda término cruzado: los ejes buenos son los vectores propios de la matriz.',
          ok: 'En los ejes propios queda 2y₁² − 4y₂² = 4: una hipérbola.' },
        'La matriz $\\begin{bmatrix} -1 & 3 \\\\ 3 & -1 \\end{bmatrix}$ tiene $\\lambda = 2$ sobre $(1, 1)$ y $\\lambda = -4$ sobre $(1, -1)$: a $45^\\circ$ queda $2y_1^2 - 4y_2^2 = 4$, una hipérbola.',
        ['Con la diagonal igual, los vectores propios son $(1, 1)$ y $(1, -1)$.', 'Lleva el eje $y_1$ a $45^\\circ$.'], '2y₁² − 4y₂² = 4, hipérbola'],
      ['El borde del reflector', 'El eje mayor va sobre el valor propio menor: ahí hay que ir más lejos.', 'lq-vertice-rotado',
        'El reflector $10x^2 + 12xy + 10y^2 = 16$ tiene ejes $y_1$ sobre $(1, 1)$ e $y_2$ sobre $(-1, 1)$. Arrastra el punto a un extremo del **eje mayor**.',
        { A: [[10, 6], [6, 10]], c: 16, q: [[1, 1], [-1, 1]], lam: [16, 4], sols: [[0, 2], [0, -2]], trampas: [[1, 0], [-1, 0]], ini: [2, 1],
          mira: 'Ese punto no es un extremo del eje mayor.',
          trampa: 'Ese punto está en la elipse, pero es un extremo del eje menor: 16y₁² = 16 da y₁ = ±1.',
          ok: 'En sus ejes 16y₁² + 4y₂² = 16: el eje mayor va sobre y₂ y llega a 2.' },
        'Con $\\lambda = 16$ sobre $(1, 1)$ y $\\lambda = 4$ sobre $(-1, 1)$: $16y_1^2 + 4y_2^2 = 16$. Semiejes $1$ y $2$: el extremo del eje mayor es $(y_1, y_2) = (0, \\pm 2)$.',
        ['Halla los valores propios multiplicando por $(1, 1)$ y $(-1, 1)$.', 'El semieje sobre un eje es $\\sqrt{c/\\lambda}$: el mayor sale del $\\lambda$ menor.'], '(y₁, y₂) = (0, ±2)'],
      ['Los extremos en el círculo', 'Sobre los vectores unitarios, una forma va de su valor propio menor a su mayor.', 'lq-maximo-circulo',
        'Sobre el círculo unidad cada forma llega a su máximo y a su mínimo en sus vectores propios. Fija el valor pedido y suelta. Puedes fallar **una** vez.', { tiros: [
          { q: '¿Cuál es el **máximo** de $q = 6x^2 + 4xy + 3y^2$ con $x^2 + y^2 = 1$?', A: [[6, 2], [2, 3]], f: 'q = 6x² + 4xy + 3y²', pide: 'max', min: 0, max: 10, et: 'Máximo de q' },
          { q: '¿Cuál es el **mínimo** de $q = x^2 + 8xy - 5y^2$ con $x^2 + y^2 = 1$?', A: [[1, 4], [4, -5]], f: 'q = x² + 8xy − 5y²', pide: 'min', min: -10, max: 4, et: 'Mínimo de q' },
          { q: '¿Cuál es el **máximo** de $q = 4x^2 - 12xy - y^2$ con $x^2 + y^2 = 1$?', A: [[4, -6], [-6, -1]], f: 'q = 4x² − 12xy − y²', pide: 'max', min: 0, max: 10, et: 'Máximo de q' }] },
        'Primera: traza 9, determinante 14, valores $7$ y $2$: máximo 7. Segunda: traza $-4$, determinante $-21$, valores $3$ y $-7$: mínimo $-7$. Tercera: traza 3, determinante $-40$, valores $8$ y $-5$: máximo 8.',
        ['Los valores propios de una $2 \\times 2$ salen de $\\lambda^2 - (\\text{traza})\\lambda + \\det = 0$.', 'El máximo es el valor propio mayor y el mínimo, el menor.'], '7, −7 y 8'],
    ], 'El corte es una hipérbola, 2y₁² − 4y₂² = 4; el eje mayor del reflector termina en (0, ±2); y los extremos son 7, −7 y 8.', 'Los valores propios ordenan todo: el tipo de curva, el tamaño de sus ejes y los extremos sobre el círculo.');
}
