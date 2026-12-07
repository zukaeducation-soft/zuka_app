// Gimnasio de Álgebra Lineal, mundo 3 «Álgebra de Matrices» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos de
// Élite, con los juegos de escena de js/games/lin-escena-10.js a -13.js y datos nuevos. Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('matrices-1', ['lin-10'], 2, 'La cocina del comedor', 'Primero las tallas, después la mezcla',
    'Un comedor guarda en matrices lo que pide cada turno, lo que lleva cada plato y lo que cuesta cada ingrediente. Antes de multiplicar hay que saber qué productos existen; después, cuántas tandas de cada plato gastan justo la despensa.', [
      ['Qué productos existen', 'Dos matrices se multiplican si las medidas de adentro coinciden; las de afuera dan el tamaño.', 'lm-tallas-encajan',
        '$A$ es $3 \\times 2$, $B$ es $2 \\times 4$ y $C$ es $4 \\times 3$. Arrastra a cada producto su **tamaño**, o «no existe».',
        { mats: [['A', 3, 2], ['B', 2, 4], ['C', 4, 3]], pide: [['A', 'B'], ['C', 'A'], ['B', 'C'], ['Aᵀ', 'Cᵀ']], extra: ['2×3', '4×4', '3×3'],
          ok: 'Adentro deciden si existe; afuera, el tamaño. Aᵀ es 2 × 3 y Cᵀ es 3 × 4.' },
        '$AB$ es $3 \\times 4$; $CA$ es $4 \\times 2$; $BC$ es $2 \\times 3$; $A^TC^T$ es $(2 \\times 3)(3 \\times 4)$, o sea $2 \\times 4$.',
        ['Escribe las tallas una junto a la otra: los dos números del medio tienen que ser iguales.', 'La transpuesta cambia el orden de la talla: $3 \\times 2$ pasa a $2 \\times 3$.'], 'AB 3×4, CA 4×2, BC 2×3, AᵀCᵀ 2×4'],
      ['Gastar justo la despensa', 'A·x es la mezcla de las columnas de A: cada tanda suma su columna entera.', 'lm-recetas-columnas',
        'Cada columna de $A$ es un plato: lo que gasta **una tanda** de sopa, de arroz o de guiso. Mueve las tandas para que el gasto sea $A\\mathbf{x} = (11, 7, 7)$.',
        { A: [[2, 1, 3], [1, 2, 0], [0, 1, 2]], x: [1, 3, 2], filas: ['papa', 'arroz', 'carne'], cols: ['sopa', 'arroz', 'guiso'], u: 'kilos',
          ok: '1 tanda de sopa, 3 de arroz y 2 de guiso gastan justo la despensa.' },
        '$1(2, 1, 0) + 3(1, 2, 1) + 2(3, 0, 2) = (11, 7, 7)$.',
        ['Empieza por la carne: solo la usan el arroz y el guiso.', 'Fíjate en el arroz: lo usan la sopa y el plato de arroz, no el guiso.'], 'x = (1, 3, 2)'],
    ], 'AB es 3 × 4 y se cocinan 1, 3 y 2 tandas.', 'Las tallas dicen qué producto existe; A·x combina las columnas de A con los pesos de x.');

  reto('matrices-2', ['lin-11'], 2, 'La clave del candado', 'Arma la inversa y deshaz',
    'Un candado digital mezcla dos números con una matriz $A$: muestra $A\\mathbf{x}$ en vez de $\\mathbf{x}$. Para abrirlo hay que armar $A^{-1}$ y deshacer la mezcla.', [
      ['La inversa con la fórmula', 'Determinante afuera, la diagonal cambia de lugar y la otra cambia de signo.', 'lm-formula-dos',
        'Arma la inversa de $A = \\begin{bmatrix} 7 & 3 \\\\ 2 & 1 \\end{bmatrix}$: el número de afuera y las cuatro casillas.',
        { A: [[7, 3], [2, 1]], extra: ['3', '2', '−7'], ok: 'A⁻¹ = [1 −3; −2 7], porque ad − bc = 7 − 6 = 1.' },
        '$ad - bc = 7 - 6 = 1$ y $A^{-1} = \\begin{bmatrix} 1 & -3 \\\\ -2 & 7 \\end{bmatrix}$.',
        ['Primero $ad - bc$. Si da 1, la inversa no lleva fracciones.', 'Cambian de lugar 7 y 1; 3 y 2 cambian de signo.'], 'A⁻¹ = [1 −3; −2 7]'],
      ['Deshacer la mezcla', 'x = A⁻¹b: la inversa lleva el punto de vuelta.', 'lm-vuelve-origen',
        'Otro candado usa $A = \\begin{bmatrix} 3 & 2 \\\\ 1 & 1 \\end{bmatrix}$ y muestra $\\mathbf{b} = (4, 1)$. Arrastra $\\mathbf{x}$ hasta la clave.',
        { A: [[3, 2], [1, 1]], b: [4, 1] },
        '$A^{-1} = \\begin{bmatrix} 1 & -2 \\\\ -1 & 3 \\end{bmatrix}$ y $\\mathbf{x} = (4 - 2, -4 + 3) = (2, -1)$. Comprobación: $(6 - 2, 2 - 1) = (4, 1)$.',
        ['Arma primero $A^{-1}$ con la fórmula: $\\det A = 1$.', 'Multiplica $A^{-1}$ por $(4, 1)$, fila por columna.'], 'x = (2, −1)'],
    ], 'La clave es (2, −1).', 'Con det ≠ 0 la inversa existe y x = A⁻¹b deshace la mezcla.');

  // ------------------------------------------------------------------------------------------- Élite
  reto('matrices-3', ['lin-12'], 3, 'La misma fábrica, otro pedido', 'Factoriza una vez, sustituye dos',
    'Una fábrica resuelve cada semana $A\\mathbf{x} = \\mathbf{b}$ con la misma $A$ y otro pedido $\\mathbf{b}$. Ya hizo la eliminación una vez: con $A = LU$ y el pedido $\\mathbf{b} = (2, 1, 9)$, cada semana bastan dos sustituciones.', [
      ['Guardar los multiplicadores', 'En L va, bajo la diagonal, lo que se restó en cada paso.', 'lm-multiplicadores-l',
        'Las operaciones llevaron $A$ a la triangular $U$. Arrastra cada **multiplicador** a su casilla de $L$, para que $A = LU$.',
        { L: [[1, 0, 0], [-1, 1, 0], [2, 1, 1]], U: [[1, 1, 2], [0, 2, 1], [0, 0, 2]], extra: ['1', '−2', '−1'],
          ok: 'L guarda lo que se restó: −1, 2 y 1.' },
        'Se sumó $F_1$ a $F_2$ (multiplicador $-1$), se restó $2F_1$ de $F_3$ (multiplicador 2) y se restó $F_2$ de $F_3$ (multiplicador 1).',
        ['El número de $L$ es el que se **restó**: si se sumó, va con signo menos.', 'Compara la fila de $A$ con la de $U$ para ver cuántas veces se restó la de arriba.'], 'ℓ₂₁ = −1, ℓ₃₁ = 2, ℓ₃₂ = 1'],
      ['Hacia abajo con L', 'Ly = b se resuelve de arriba hacia abajo.', 'lm-cascada-l',
        'Con esa $L$, resuelve $L\\mathbf{y} = \\mathbf{b}$ para el pedido $\\mathbf{b} = (2, 1, 9)$.',
        { L: [[1, 0, 0], [-1, 1, 0], [2, 1, 1]], b: [2, 1, 9], extra: ['5', '−3', '11'], ok: 'y = (2, 3, 2).' },
        '$y_1 = 2$; $-2 + y_2 = 1$ da $y_2 = 3$; $4 + 3 + y_3 = 9$ da $y_3 = 2$.',
        ['$y_1$ sale de la primera fila sola.', 'En cada fila, pasa restando lo que aportan las $y$ de arriba.'], 'y = (2, 3, 2)'],
      ['Hacia arriba con U', 'Ux = y se resuelve de abajo hacia arriba.', 'lm-atras-u',
        'Ahora $U\\mathbf{x} = \\mathbf{y}$ con $\\mathbf{y} = (2, 3, 2)$. Nivela las tres balanzas, empezando por abajo.',
        { U: [[1, 1, 2], [0, 2, 1], [0, 0, 2]], y: [2, 3, 2], ok: 'x = (−1, 1, 1).' },
        '$2x_3 = 2$ da $x_3 = 1$; $2x_2 + 1 = 3$ da $x_2 = 1$; $x_1 + 1 + 2 = 2$ da $x_1 = -1$.',
        ['La fila de abajo solo tiene a $x_3$.', 'Con $x_3$ ya fijo, la fila del medio deja una sola incógnita.'], 'x = (−1, 1, 1)'],
    ], 'x = (−1, 1, 1).', 'A = LU convierte cada sistema en dos sustituciones: hacia abajo con L y hacia arriba con U.');

  reto('matrices-4', ['lin-13'], 3, 'La audiencia de tres medios', 'Arma la transición, predice y cuenta caminos',
    'Cada semana la audiencia de una radio, un canal y una página web se reparte según una matriz de transición. Hay que completarla, predecir la semana siguiente y contar por cuántas rutas de dos saltos se comparte una noticia entre cuatro portales.', [
      ['Completar la transición', 'Cada columna reparte a toda la audiencia de un medio: suma 1.', 'lm-columna-completa',
        'Dos casillas de la matriz de transición quedaron tapadas. Complétalas para que cada columna sume 1.',
        { P: [[6, 1, 2], [3, 8, 3], [1, 1, 5]], huecos: [[2, 0], [1, 2]], est: ['Radio', 'Tele', 'Web'] },
        'La columna de Radio: $0.6 + 0.3 + p_{31} = 1$ da $0.1$. La de Web: $0.2 + p_{23} + 0.5 = 1$ da $0.3$.',
        ['Suma lo que ya tiene cada columna: lo que falta para 1 es la casilla tapada.', 'Las que suman 1 son las columnas, no las filas.'], 'p₃₁ = 0.1 y p₂₃ = 0.3'],
      ['La semana que viene', 'Cada medio de la semana siguiente es una fila de P por x.', 'lm-flujo-ciudades',
        'Otra ciudad tiene tres medios con 10 mil personas cada uno y se reparten según $P$. Arrastra cuántos miles tendrá cada uno la semana que viene.',
        { P: [[9, 2, 1], [0, 7, 2], [1, 1, 7]], x: [10, 10, 10], c: ['Radio', 'Tele', 'Web'] },
        '$P\\mathbf{x}$: Radio $9 + 2 + 1 = 12$, Tele $0 + 7 + 2 = 9$ y Web $1 + 1 + 7 = 9$. El total sigue en 30 mil.',
        ['Con 10 mil en cada medio, cada fila de $P$ en décimas da directamente los miles.', 'El total tiene que seguir siendo 30 mil.'], 'x′ = (12, 9, 9)'],
      ['Rutas de dos saltos', 'La casilla (i, j) de A² cuenta los caminos de dos pasos.', 'lm-cuenta-caminos',
        'Cuatro portales se pasan noticias siguiendo las flechas. ¿Por cuántas rutas de **dos** saltos llega una noticia en cada caso?',
        { A: [[0, 1, 1, 1], [1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 0]], pide: [[0, 0], [1, 2], [3, 3]], extra: ['0', '3'],
          ok: 'Dos saltos: una flecha hasta un intermedio y otra desde él.' },
        'De 1 a 1: por 2, una ruta. De 2 a 3: por 1 y por 4, dos rutas. De 4 a 4: por 3, una ruta.',
        ['Desde el primer portal sigue cada flecha y mira si desde ahí hay flecha al último.', 'Un camino de 1 a 1 en dos pasos es ir y volver.'], '1, 2 y 1 rutas'],
    ], 'p₃₁ = 0.1, p₂₃ = 0.3; la semana siguiente (12, 9, 9); 1, 2 y 1 rutas.', 'Una matriz de transición reparte por columnas y predice con P·x; las potencias de la adyacencia cuentan caminos.');
}
