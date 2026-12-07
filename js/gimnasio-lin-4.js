// Álgebra Lineal · gimnasio del mundo 4 «Determinantes» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos de
// Élite con los juegos de escena de js/games/lin-escena-14.js a -16.js y datos nuevos. Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('det-1', ['lin-14'], 2, 'La placa y el filtro', 'Del área al desarrollo',
    'Un taller corta una placa con forma de paralelogramo cuyos lados son $\\mathbf{u} = (4, 1)$ y $\\mathbf{v}$, y debe medir 10 m² con el giro de $\\mathbf{u}$ a $\\mathbf{v}$ contra el reloj. Después, un filtro de color usa una matriz $3 \\times 3$ y hay que saber si es invertible.', [
      ['El lado que falta', 'El determinante de los dos lados es el área con signo: positivo si giras contra el reloj.', 'ld-area-signo',
        'Con $\\mathbf{u} = (4, 1)$, arrastra la punta de $\\mathbf{v}$ hasta que $\\det[\\mathbf{u}\\;\\mathbf{v}] = 10$.',
        { u: [4, 1], meta: 10, ini: [1, 1], sol: [2, 3],
          mira: 'El determinante es u₁·v₂ − u₂·v₁ = 4·v₂ − v₁.',
          trampa: 'El área es 10, pero el giro quedó con el reloj: el determinante es −10. Lleva v al otro lado de u.',
          ok: 'Área 10 con giro contra el reloj: la placa queda bien.' },
        'Con $\\mathbf{v} = (2, 3)$: $4 \\cdot 3 - 1 \\cdot 2 = 10$. Cualquier punta sobre la recta $4v_2 - v_1 = 10$ sirve, como $(-2, 2)$.',
        ['Mueve la punta en paralelo a u: el área no cambia. Lo que cambia el área es alejarte de la recta de u.', 'Prueba con v₂ = 3: ¿qué v₁ hace 4·3 − v₁ = 10?'], 'v = (2, 3) o cualquier punta en la recta 4v₂ − v₁ = 10'],
      ['¿El filtro se puede deshacer?', 'Una matriz es invertible si su determinante no es cero. En 3 × 3, Sarrus es rápido.', 'ld-sarrus',
        'El filtro usa $F = \\begin{bmatrix} 1 & 2 & -1 \\\\ 3 & 0 & 2 \\\\ 2 & 1 & 4 \\end{bmatrix}$. Arrastra la suma de las diagonales que bajan, la de las que suben y $\\det F$.',
        { A: [[1, 2, -1], [3, 0, 2], [2, 1, 4]], metas: ['5', '26', '−21'], fichas: ['5', '26', '−21', '21', '31', '11'],
          mira: ['Multiplica las tres diagonales que bajan y suma los productos.', 'Multiplica las tres diagonales que suben y suma.', 'El determinante es lo que baja menos lo que sube.'],
          trampas: { '0:11': 'La tercera diagonal es (−1)·3·1 = −3: el signo del −1 cuenta.', '2:21': 'Al revés: es lo que baja menos lo que sube.', '2:31': 'Las que suben se restan, no se suman.' },
          ok: 'Bajan 0 + 8 − 3 = 5, suben 0 + 2 + 24 = 26 y det F = −21: el filtro se puede deshacer.' },
        'Bajan: $1 \\cdot 0 \\cdot 4 + 2 \\cdot 2 \\cdot 2 + (-1) \\cdot 3 \\cdot 1 = 5$. Suben: $(-1) \\cdot 0 \\cdot 2 + 1 \\cdot 2 \\cdot 1 + 2 \\cdot 3 \\cdot 4 = 26$. $\\det F = -21 \\neq 0$.',
        ['Copia las dos primeras columnas a la derecha y sigue cada diagonal completa de tres números.', 'El cero de la diagonal principal anula ese producto entero.'], 'det F = −21, así que F es invertible']],
    'v = (2, 3) (o cualquier punta con 4v₂ − v₁ = 10) y det F = −21: el filtro es invertible.',
    'El determinante sirvió dos veces: como área con signo para cortar la placa y como prueba de que el filtro se puede deshacer.');

  reto('det-2', ['lin-15'], 2, 'Sin ver las matrices', 'Factores de escala',
    'Un programa de animación guarda solo los determinantes: $\\det A = -2$ y $\\det B = 5$, las dos de $3 \\times 3$. Hay que saber cuánto escalan los volúmenes las combinaciones que usa, sin conocer las entradas.', [
      ['Cuatro propiedades', 'Producto: se multiplican. Transpuesta: igual. Inversa: el inverso. Escalar: elevado a n.', 'ld-propiedades-fichas',
        'Con $\\det A = -2$ y $\\det B = 5$ (de $3 \\times 3$), arrastra el valor de cada determinante.',
        { dA: -2, dB: 5, n: 3, et: ['det(AB) =', 'det(Aᵀ) =', 'det(A⁻¹) =', 'det(3A) ='], reglas: ['det A · det B = (−2)·5', 'igual que det A', '1 / det A', '3³ · det A = 27 · (−2)'],
          metas: ['−10', '−2', '−1/2', '−54'], fichas: ['−10', '−2', '−1/2', '−54', '−6', '2', '1/2', '−8'],
          mira: ['El determinante de un producto es el producto de los determinantes.', 'Transponer no cambia el determinante.', 'A·A⁻¹ = I: det A⁻¹ es el inverso de det A.', '3A multiplica cada una de las tres filas por 3.'],
          trampas: { '3:−6': '3A multiplica las tres filas: el factor es 3³ = 27, no 3.', '1:2': 'Transponer no cambia el determinante, ni su signo.', '2:1/2': 'La inversa conserva el signo: 1/(−2) = −1/2.' },
          ok: 'AB: −10; Aᵀ: −2; A⁻¹: −1/2; 3A: 27·(−2) = −54.' },
        '$\\det(AB) = -2 \\cdot 5 = -10$; $\\det A^T = -2$; $\\det A^{-1} = -\\tfrac{1}{2}$; $\\det(3A) = 3^3 \\cdot (-2) = -54$.',
        ['Cada regla sale de pensar en factores de volumen: componer multiplica, deshacer divide.', 'En 3A el 3 aparece una vez por cada fila.'], 'los cuatro valores'],
      ['Cadenas de factores', 'Parte cada expresión en factores y multiplícalos uno a uno.', 'ld-cadena-det',
        'Fija el valor de cada determinante y suelta. Puedes fallar **una** vez.', { tiros: [
          { q: '$A$ es $2 \\times 2$ y $\\det A = 5$. ¿Cuánto vale $\\det(-A)$?', fac: [['(−1)² (n = 2)', 1], ['det A', 5]] },
          { q: '$A$ y $B$ son $3 \\times 3$, $\\det A = 10$ y $\\det B = -5$. ¿Cuánto vale $\\det(A^TB^{-1})$?', fac: [['det Aᵀ', 10], ['det B⁻¹ = −1/5', [-1, 5]]] },
          { q: '$A$ es $3 \\times 3$ y $\\det A = -1$. ¿Cuánto vale $\\det(2A^3)$?', fac: [['2³ (n = 3)', 8], ['(det A)³', -1]] }] },
        '$\\det(-A) = (-1)^2 \\cdot 5 = 5$; $\\det(A^TB^{-1}) = 10 \\cdot (-\\tfrac{1}{5}) = -2$; $\\det(2A^3) = 2^3 \\cdot (-1)^3 = -8$.',
        ['En 2 × 2, el −1 sale al cuadrado: no cambia el signo.', 'Una potencia de A eleva su determinante a esa potencia.'], '5, −2 y −8']],
    'det(AB) = −10, det Aᵀ = −2, det A⁻¹ = −1/2, det(3A) = −54; y 5, −2, −8 en las cadenas.',
    'Con solo dos números se predice el efecto de cualquier combinación: el determinante es un factor de escala que se multiplica.');

  // ------------------------------------------------------------------------------------------- Élite
  reto('det-3', ['lin-14', 'lin-15'], 3, 'La pieza que debe caber', 'Cofactores y luego escala',
    'Una impresora 3D deforma cada pieza con $A = \\begin{bmatrix} 1 & 2 & k \\\\ 0 & 1 & 2 \\\\ 3 & 1 & 1 \\end{bmatrix}$ y la pieza debe cambiar su volumen por un factor 2. Luego otro modelo, con $\\det M = 3$, se escala como $cM$ y debe dar $-24$.', [
      ['El parámetro de la máquina', 'Desarrolla por la fila donde está k: así aparece una sola vez, con su cofactor.', 'ld-k-del-det',
        'Elige $k$ para que $\\det A = 2$ con $A = \\begin{bmatrix} 1 & 2 & k \\\\ 0 & 1 & 2 \\\\ 3 & 1 & 1 \\end{bmatrix}$.',
        { A: [[1, 2, 'k'], [0, 1, 2], [3, 1, 1]], pos: [0, 2], meta: 2, k: 3, k0: 0, trampaK: -3,
          mira: 'Desarrolla por la fila 1: det = 1·M₁₁ − 2·M₁₂ + k·M₁₃, y despeja k.',
          trampa: 'Con ese k el término de k cambió de signo: M₁₃ = −3, así que el término es −3k.',
          ok: 'det A = 11 − 3k, y con k = 3 vale 2.' },
        '$M_{11} = 1 - 2 = -1$, $M_{12} = 0 - 6 = -6$, $M_{13} = 0 - 3 = -3$. Entonces $\\det A = -1 + 12 - 3k = 11 - 3k$, que vale 2 con $k = 3$.',
        ['La casilla de arriba a la derecha lleva signo +, pero su menor es negativo.', 'Calcula los tres menores de la fila 1 antes de despejar.'], 'k = 3'],
      ['El modelo escalado', 'En 3 × 3, cM multiplica las tres filas: det(cM) = c³ det M.', 'ld-caja-escala',
        'Con $\\det M = 3$, elige $c$ para que $\\det(cM) = -24$.',
        { d0: 3, meta: -24, k: -2, k0: 1,
          mira: 'det(cM) = c³ · det M: busca c³ = −8.',
          trampa: 'El tamaño está bien, pero sale +24: el factor necesita un c negativo.',
          ok: 'c = −2: el volumen se multiplica por 8 y la pieza queda reflejada.' },
        '$c^3 \\cdot 3 = -24$ da $c^3 = -8$ y $c = -2$. El signo negativo dice que la pieza queda volteada, como en un espejo.',
        ['Divide primero: ¿qué cubo vale −24 / 3?', 'Un cubo negativo viene de un número negativo.'], 'c = −2']],
    'k = 3 y c = −2.',
    'Los cofactores dejan despejar un parámetro escondido, y la regla det(cM) = cⁿ det M dice cuánto y hacia dónde cambia el volumen.');

  reto('det-4', ['lin-16'], 3, 'La dieta del zoológico', 'Cramer y la adjunta',
    'Un zoológico mezcla tres alimentos en cantidades $x$, $y$, $z$ (sacos) para cumplir proteína, fibra y grasa: $2x + y + z = 8$, $x + 3y + 2z = 11$ y $x + z = 5$. Además el programa necesita una entrada de la inversa de otra matriz de mezcla.', [
      ['Solo una incógnita', 'Cramer saca una sola incógnita sin resolver todo: cambia su columna por b.', 'ld-cramer-fichas',
        'Con la **regla de Cramer**, arrastra $\\det A$, $\\det A_x$ y el valor de $x$.',
        { A: [[2, 1, 1], [1, 3, 2], [1, 0, 1]], b: [8, 11, 5], k: 0, nom: 'x', metas: ['4', '8', '2'], fichas: ['4', '8', '2', '−4', '1/2', '12'],
          mira: ['Calcula det A por cofactores o con Sarrus.', 'Para x se cambia la primera columna de A por b.', 'x = det A_x / det A.'],
          trampas: { '1:12': 'Ese es det A_z: para x se cambia la primera columna.', '2:1/2': 'Al revés: x = det A_x / det A.', '0:−4': 'Revisa los signos del desarrollo: det A = 4.' },
          ok: 'x = 8 / 4 = 2 sacos.' },
        '$\\det A = 2 \\cdot 3 - 1 \\cdot (-1) + 1 \\cdot (-3) = 4$. Con $\\mathbf{b}$ en la primera columna, $\\det A_x = 8 \\cdot 3 - 1 \\cdot 1 + 1 \\cdot (-15) = 8$: $x = 2$. (La solución completa es $(2, 1, 3)$.)',
        ['Desarrolla det A por la fila 3, que tiene un cero.', 'En A_x, la primera columna es (8, 11, 5).'], 'x = 2'],
      ['Una entrada de la inversa', 'Adjunta = cofactores transpuestos; luego se divide entre el determinante.', 'ld-adjunta-fichas',
        'Para $B = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 1 \\\\ 0 & 3 & 1 \\end{bmatrix}$, completa los dos huecos de la **adjunta**, el determinante y la entrada $(1, 2)$ de $B^{-1}$.',
        { A: [[1, 0, 2], [2, 1, 1], [0, 3, 1]], metas: ['6', '−2', '10', '3/5'], fichas: ['6', '−2', '10', '3/5', '−6', '2', '1/10', '−10'],
          mira: ['En la adjunta, el lugar (1, 2) lleva el cofactor C₂₁.', 'El lugar (2, 1) de la adjunta lleva el cofactor C₁₂.', 'Desarrolla B por la fila 1, que tiene un cero.', 'B⁻¹ = adj B / det B: divide la entrada (1, 2) de la adjunta entre det B.'],
          trampas: { '0:−2': '−2 es C₁₂, que va en el lugar (2, 1): la adjunta está transpuesta.', '1:6': '6 es C₂₁, que va en el lugar (1, 2).', '0:−6': '−6 es el menor M₂₁; su casilla lleva signo −.', '1:2': '2 es el menor M₁₂; con el signo de su casilla queda −2.', '3:1/10': 'Falta multiplicar por la entrada de la adjunta: 6/10.', '2:−10': 'Revisa los signos del desarrollo: det B sale positivo.' },
          ok: 'adj B tiene C₂₁ = 6 en (1, 2) y C₁₂ = −2 en (2, 1); det B = 10 y (B⁻¹)₁₂ = 3/5.' },
        '$C_{21} = -\\det\\begin{bmatrix} 0 & 2 \\\\ 3 & 1 \\end{bmatrix} = 6$ y $C_{12} = -\\det\\begin{bmatrix} 2 & 1 \\\\ 0 & 1 \\end{bmatrix} = -2$. Por la fila 1, $\\det B = 1 \\cdot (-2) + 2 \\cdot 6 = 10$, y $(B^{-1})_{12} = \\tfrac{6}{10} = \\tfrac{3}{5}$.',
        ['Primero calcula el cofactor y luego ponlo en su lugar transpuesto.', 'det B por la fila 1: el 0 del medio borra un término.'], '(B⁻¹)₁₂ = 3/5']],
    'x = 2 sacos y (B⁻¹)₁₂ = 3/5.',
    'Cramer y la adjunta usan los mismos cofactores: uno saca una incógnita y el otro una entrada de la inversa, sin eliminar.');
}
