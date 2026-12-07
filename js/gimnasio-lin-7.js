// Álgebra Lineal · gimnasio del mundo 7 «Transformaciones Lineales» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos
// de Élite, con los juegos de escena de js/games/lin-escena-24.js a -28.js y datos nuevos. Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('transformaciones-1', ['lin-27'], 2, 'La gráfica que se corre', 'Primero las columnas, después repetir',
    'Un programa de dibujo corre la gráfica de un polinomio dos unidades a la izquierda: $T(p)(x) = p(x + 2)$. ¿Cuál es su matriz en la base $1, x, x^2$ y qué pasa si se aplica varias veces?', [
      ['La matriz del corrimiento', 'Cada columna es la imagen de un vector de la base, escrita en coeficientes.', 'lt-columnas-polinomio',
        'En $P_2$ con la base $1, x, x^2$, $T(p)(x) = p(x + 2)$. Arrastra la **columna** de $[T]$ de cada vector de la base.',
        { f: 'T(p)(x) = p(x + 2)', base: 'base 1, x, x²', et: ['T(1)', 'T(x)', 'T(x²)'], exp: ['1', '2 + x', '4 + 4x + x²'],
          metas: ['(1, 0, 0)', '(2, 1, 0)', '(4, 4, 1)'], fichas: ['(1, 0, 0)', '(2, 1, 0)', '(4, 4, 1)', '(0, 1, 0)', '(4, 2, 1)'],
          mira: ['T(1) = 1: la constante no se mueve.', 'T(x) = x + 2: constante 2 y coeficiente de x igual a 1.', 'T(x²) = (x + 2)²: desarrolla el cuadrado.'],
          trampas: { '1:(0, 1, 0)': 'Esa es x sin correr; x + 2 también tiene constante.', '2:(4, 2, 1)': '(x + 2)² tiene 4x en el medio, no 2x.' },
          ok: 'Columnas (1, 0, 0), (2, 1, 0) y (4, 4, 1).' },
        '$T(1) = 1$, $T(x) = 2 + x$, $T(x^2) = 4 + 4x + x^2$: esas son las tres columnas.',
        ['Calcula $T$ en cada vector de la base y lee sus coeficientes.', 'En $(x + 2)^2$, el término del medio es $2 \\cdot 2 \\cdot x$.'], 'columnas (1,0,0), (2,1,0), (4,4,1)'],
      ['Aplicar varias veces', 'Aplicar la matriz k veces es correr la gráfica k veces.', 'lt-aplica-veces',
        'Las barras son los coeficientes y la matriz es la transformación. Fija **cuántas veces** se aplica y suelta. Puedes fallar **una** vez.', { tiros: [
          { q: '$S(p)(x) = p(x + 2)$ en $P_1$. ¿Cuántas veces se aplica a $x$ para obtener $x + 4$?', M: [[1, 2], [0, 1]], x0: [0, 1], k: 2, max: 4, et: 'veces que se corre' },
          { q: 'La derivada $D$ en $P_2$. ¿Cuántas veces se aplica a $3x^2$ para llegar **por primera vez** a $0$?', M: [[0, 1, 0], [0, 0, 2], [0, 0, 0]], x0: [0, 0, 3], k: 3, max: 4, et: 'veces que se deriva' },
          { q: '$S(p)(x) = p(x + 1)$ en $P_2$. ¿Cuántas veces se aplica a $x^2$ para obtener $(x + 2)^2 = x^2 + 4x + 4$?', M: [[1, 1, 1], [0, 1, 2], [0, 0, 1]], x0: [0, 0, 1], k: 2, max: 4, et: 'veces que se corre' }] },
        '$x \\to x + 2 \\to x + 4$; $3x^2 \\to 6x \\to 6 \\to 0$; $x^2 \\to (x + 1)^2 \\to (x + 2)^2$.',
        ['Aplica una vez a mano y mira cómo cambian los coeficientes.', 'Correr dos veces una unidad es correr dos unidades.'], '2, 3 y 2 veces'],
    ], 'La matriz tiene columnas (1, 0, 0), (2, 1, 0), (4, 4, 1); aplicarla k veces corre la gráfica 2k unidades.', 'Una transformación de polinomios se vuelve una matriz que multiplica coeficientes, y repetirla es multiplicar otra vez.');

  reto('isomorfismos-1', ['lin-28'], 2, 'El mensaje cifrado', 'La inversa deshace',
    'Un juego cifra cada par de cifras $\\mathbf{x}$ como $\\mathbf{c} = A\\mathbf{x}$ con $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$. Antes de descifrar, se practica deshacer una deformación con la matriz inversa.', [
      ['Deshacer la deformación', 'X·A = I: X debe devolver cada columna de A a e₁ y e₂.', 'lt-deshace',
        '$A = \\begin{bmatrix} 3 & 2 \\\\ 1 & 1 \\end{bmatrix}$ deformó la F. Arrastra las columnas de $X$ hasta que $XA = I$.',
        { A: [[3, 2], [1, 1]], trampas: [[[[3, 2], [1, 1]], 'Esa es A otra vez: la deforma el doble.']] },
        '$\\det A = 3 - 2 = 1$ y $A^{-1} = \\begin{bmatrix} 1 & -2 \\\\ -1 & 3 \\end{bmatrix}$.',
        ['Cambia los números de la diagonal y el signo de los otros dos.', 'Como el determinante es 1, no hay que dividir.'], 'X = [[1, −2], [−1, 3]]'],
      ['Descifrar', 'x = A⁻¹c: la inversa devuelve el mensaje.', 'lt-descifra',
        'Con $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}$, fija la cifra que se pide y suelta. Puedes fallar **una** vez.', { tiros: [
          { q: 'Llegó $\\mathbf{c} = (9, 5)$. ¿Cuánto vale $x_1$?', A: [[2, 1], [1, 1]], c: [9, 5], pide: 0, et: 'x₁' },
          { q: 'Llegó $\\mathbf{c} = (10, 8)$. ¿Cuánto vale $x_2$?', A: [[2, 1], [1, 1]], c: [10, 8], pide: 1, et: 'x₂' },
          { q: 'Llegó $\\mathbf{c} = (17, 10)$. ¿Cuánto vale $x_1$?', A: [[2, 1], [1, 1]], c: [17, 10], pide: 0, et: 'x₁' }] },
        '$A^{-1} = \\begin{bmatrix} 1 & -1 \\\\ -1 & 2 \\end{bmatrix}$: $(9, 5) \\to (4, 1)$, $(10, 8) \\to (2, 6)$, $(17, 10) \\to (7, 3)$.',
        ['Primero halla $A^{-1}$; luego multiplica por $\\mathbf{c}$.', '$x_1 = c_1 - c_2$ y $x_2 = -c_1 + 2c_2$.'], '4, 6 y 7'],
    ], 'Los mensajes eran (4, 1), (2, 6) y (7, 3).', 'Una matriz invertible cifra sin perder información: su inversa lo devuelve todo.');

  // ------------------------------------------------------------------------------------------- Élite
  reto('transformaciones-2', ['lin-27'], 3, 'La base que simplifica', 'Cambia de base y mira la diagonal',
    'La matriz $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ mezcla las dos coordenadas. En la base $B = \\{(1, 1), (1, -1)\\}$, ¿cómo se ve? ¿Y cómo se escribe ese cambio de base como producto de matrices?', [
      ['Lo que hace en cada eje', 'En la base buena T solo estira: busca cuánto.', 'lt-base-buena',
        '$A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ y $B = \\{(1, 1), (1, -1)\\}$. Elige $a$ y $d$ para que $[T]_B = \\begin{bmatrix} a & 0 \\\\ 0 & d \\end{bmatrix}$.',
        { A: [[1, 2], [2, 1]], B: [[1, 1], [1, -1]], D: [3, -1] },
        '$A(1, 1) = (3, 3) = 3\\,\\mathbf{b}_1$ y $A(1, -1) = (-1, 1) = -1\\,\\mathbf{b}_2$: $[T]_B = \\operatorname{diag}(3, -1)$.',
        ['Multiplica $A$ por cada vector de la base.', 'Un número negativo voltea el vector: también es estirar.'], 'diag(3, −1)'],
      ['Otra base, otra transformación', 'Las columnas de [T]_B son las imágenes de la base, contadas en la base.', 'lt-imagen-base-b',
        '$T$ refleja el plano en el eje $x$. Con la base $B = \\{(1, 0), (1, 1)\\}$, arrastra $T(\\mathbf{b}_1)$ y $T(\\mathbf{b}_2)$ a los nudos de la rejilla de $B$.',
        { B: [[1, 0], [1, 1]], M: [[1, 2], [0, -1]], que: 'T refleja en el eje x' },
        '$T(1, 0) = (1, 0) = \\mathbf{b}_1$ y $T(1, 1) = (1, -1) = 2\\,\\mathbf{b}_1 - \\mathbf{b}_2$: $[T]_B = \\begin{bmatrix} 1 & 2 \\\\ 0 & -1 \\end{bmatrix}$.',
        ['Refleja cada vector de la base y escríbelo con $\\mathbf{b}_1$ y $\\mathbf{b}_2$.', '$(1, -1) = c_1(1, 0) + c_2(1, 1)$ pide $c_2 = -1$.'], 'columnas (1, 0) y (2, −1)'],
      ['El producto del cambio', 'Traducir, transformar, traducir de vuelta.', 'lt-orden-cambio',
        'Para $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ y $B = \\{(1, 1), (1, -1)\\}$, con $P$ de columnas $\\mathbf{b}_1$, $\\mathbf{b}_2$, arrastra los factores de $[T]_B$ en orden.',
        { que: 'B = {(1, 1), (1, −1)} y A = [[1, 2], [2, 1]]', cuenta: 'P⁻¹AP = diag(3, −1)',
          metas: ['P⁻¹', 'A', 'P'], fichas: ['P⁻¹', 'A', 'P', 'Aᵀ', 'P²'],
          mira: ['A la izquierda va el último paso: volver a la base B.', 'En el medio actúa T en la base de siempre.', 'A la derecha va lo primero: pasar de B a la base de siempre.'],
          trampas: { '0:P': 'P pasa de B a la base de siempre; para volver hace falta P⁻¹.', '2:P⁻¹': 'Lo primero es traducir [v]_B a la base de siempre: eso hace P.', '1:Aᵀ': 'En el medio va A misma.' },
          ok: 'P⁻¹AP: traducir, transformar y volver.' },
        '$[T]_B = P^{-1}AP$, que aquí da $\\operatorname{diag}(3, -1)$, lo mismo que se vio en el primer paso.',
        ['Lee el producto de derecha a izquierda.', 'El factor que actúa primero va más a la derecha.'], 'P⁻¹AP'],
    ], 'En la base B, A es diag(3, −1), y eso es P⁻¹AP.', 'La misma transformación tiene muchas matrices; la buena base la deja diagonal.');

  reto('isomorfismos-2', ['lin-28'], 3, 'Guardar polinomios en una tabla', 'Cuenta la dimensión',
    'Una hoja de cálculo guarda polinomios de grado a lo sumo 7 en una tabla de $m \\times n$ casillas, uno por casilla de coeficiente. ¿Qué tamaños sirven? Y al revés: ¿qué polinomio es un vector dado, y cómo se deshace una transformación de dos pasos?', [
      ['El tamaño de la tabla', 'Isomorfos = misma dimensión.', 'lt-rejilla-coeficientes',
        '$P_7$ tiene que caber exacto en $M_{m \\times n}$. Elige $m$ y $n$ para que cada coeficiente tenga su casilla y no sobre ninguna.',
        { dim: 8, et: 'P₇', base: ['1', 'x', 'x²', 'x³', 'x⁴', 'x⁵', 'x⁶', 'x⁷'], sol: [2, 4], ini: [3, 3], max: 8 },
        '$\\dim P_7 = 8$: sirve $mn = 8$, como $2 \\times 4$, $4 \\times 2$, $1 \\times 8$ u $8 \\times 1$.',
        ['Cuenta los coeficientes de $P_7$, con el constante.', 'Busca dos números cuyo producto sea 8.'], 'm · n = 8'],
      ['Un polinomio como vector', 'Los coeficientes, en orden, son las coordenadas.', 'lt-polinomio-punto',
        'Arma con las perillas el vector de $\\mathbb{R}^3$ que corresponde a **$(x - 1)(x + 3)$**.',
        { sol: [-3, 2, 1], raices: [1, -3], que: 'raíces 1 y −3' },
        '$(x - 1)(x + 3) = x^2 + 2x - 3$: el vector es $(-3, 2, 1)$.',
        ['Desarrolla el producto.', 'Ordena: constante, $x$, $x^2$.'], '(−3, 2, 1)'],
      ['Deshacer dos pasos', 'Al revés y en el orden contrario.', 'lt-deshaz-pasos',
        '$T$ primero cizalla con $s = -1$ y luego gira $270°$. Arma lo que la deshace: primero un giro $\\varphi$ y después una cizalla $k$.',
        { th: 270, s: -1 },
        'Primero se deshace el giro de $270°$ girando $90°$; después la cizalla con $k = 1$.',
        ['Lo último que hizo $T$ se deshace primero.', 'Girar $270°$ y luego $90°$ completa la vuelta.'], 'φ = 90°, k = 1'],
    ], 'Sirve cualquier m × n = 8; el polinomio es (−3, 2, 1); se deshace girando 90° y cizallando con 1.', 'Contar la dimensión basta para saber si dos espacios son el mismo con otro nombre.');
}
