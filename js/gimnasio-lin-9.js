// Álgebra Lineal · gimnasio del mundo 9 «Ortogonalidad» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos de
// Élite, con los juegos de escena de js/games/lin-escena-32.js a -35.js y datos nuevos (ninguno repite un ejercicio de las
// lecciones ni de la evaluación). Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('ortogonal-1', ['lin-32'], 2, 'El riel y el brazo', 'Primero la dirección a 90°, después la longitud 1',
    'Un riel sigue la dirección $\\mathbf{w} = (2, -1)$ y un brazo debe salir de él a 90°. Además, un sensor apunta en la dirección $(1, 2, 2)$ y necesita su vector unitario. ¿Qué direcciones quedan?', [
      ['El brazo a 90°', 'Perpendicular quiere decir producto punto cero con la dirección del riel.', 'lw-recta-perpendicular',
        'El riel es la recta $W = \\operatorname{gen}\\{\\mathbf{w}\\}$ con $\\mathbf{w} = (2, -1)$. Arrastra la punta de $\\mathbf{v}$ hasta un vector **no nulo** de $W^{\\perp}$.',
        { w: [2, -1], ini: [2, 2], sol: [1, 2] },
        '$W^{\\perp}$ pide $2v_1 - v_2 = 0$, es decir $v_2 = 2v_1$: por ejemplo $(1, 2)$, pues $2 \\cdot 1 - 1 \\cdot 2 = 0$.',
        ['Escribe $\\mathbf{v}\\cdot\\mathbf{w} = 2v_1 - v_2$ y busca dónde da cero.', 'Intercambia las componentes de $\\mathbf{w}$ y cambia un signo.'], 'v = (1, 2)'],
      ['El sensor unitario', 'Para que mida 1, se divide el vector entre su norma, no entre su norma al cuadrado.', 'lw-normaliza',
        'El sensor apunta como $\\mathbf{u} = (1, 2, 2)$. Arrastra su norma y las componentes del vector unitario $\\mathbf{q} = \\mathbf{u} / \\|\\mathbf{u}\\|$.',
        { u: [1, 2, 2], extra: ['9', '1/9', '2/9'] },
        '$\\|\\mathbf{u}\\| = \\sqrt{1 + 4 + 4} = 3$ y $\\mathbf{q} = \\left(\\tfrac{1}{3}, \\tfrac{2}{3}, \\tfrac{2}{3}\\right)$, que apunta igual que $\\mathbf{u}$ y mide 1.',
        ['La norma es la raíz de $1^2 + 2^2 + 2^2$.', 'Cada componente se divide entre 3.'], 'q = (1/3, 2/3, 2/3)'],
    ], 'El brazo sigue $(1, 2)$ y el sensor usa $\\mathbf{q} = \\left(\\tfrac{1}{3}, \\tfrac{2}{3}, \\tfrac{2}{3}\\right)$.', 'Producto punto cero da la dirección a 90°; dividir entre la norma da longitud 1.');

  reto('ortogonal-2', ['lin-33'], 2, 'Dos antenas sin interferencia', 'Quitar la sombra y guardar lo que se quitó',
    'Dos antenas emiten en las direcciones $(1, 1)$ y $(3, 1)$, que se interfieren. Se quiere una segunda dirección perpendicular a la primera y, en el espacio, una factorización $A = QR$. ¿Cómo quedan?', [
      ['La segunda antena', 'A v₂ se le resta su sombra sobre v₁; lo que queda es perpendicular a v₁.', 'lw-quita-sombra',
        'Gram-Schmidt con $\\mathbf{v}_1 = (1, 1)$ y $\\mathbf{v}_2 = (3, 1)$. La punta de $\\mathbf{w}_2$ empieza en $\\mathbf{v}_2$: arrástrala hasta **quitarle su sombra** sobre $\\mathbf{v}_1$.',
        { v1: [1, 1], v2: [3, 1], ini: [3, 1], B: { x0: -2, x1: 5, y0: -2, y1: 4 }, px: 30 },
        '$\\tfrac{\\mathbf{v}_2\\cdot\\mathbf{v}_1}{\\mathbf{v}_1\\cdot\\mathbf{v}_1} = \\tfrac{4}{2} = 2$, así que $\\mathbf{w}_2 = (3, 1) - 2(1, 1) = (1, -1)$, y $\\mathbf{w}_2\\cdot\\mathbf{v}_1 = 0$.',
        ['Calcula el coeficiente $\\tfrac{\\mathbf{v}_2\\cdot\\mathbf{v}_1}{\\mathbf{v}_1\\cdot\\mathbf{v}_1}$.', 'Resta a $(3, 1)$ dos veces $(1, 1)$.'], 'w₂ = (1, −1)'],
      ['Guardar los pasos en R', 'R guarda las longitudes de cada paso y la sombra que se quitó: R = QᵀA.', 'lw-arma-qr',
        'Ahora en el espacio: las columnas de $A$ son $\\mathbf{a}_1 = (2, 1, 2)$ y $\\mathbf{a}_2 = (4, 5, -2)$, y $Q$ ya salió de Gram-Schmidt. Arrastra las entradas de $R$.',
        { A: [[2, 4], [1, 5], [2, -2]], extra: ['9', '36', '5'] },
        '$r_{11} = \\|\\mathbf{a}_1\\| = 3$, $r_{12} = \\mathbf{q}_1\\cdot\\mathbf{a}_2 = \\tfrac{8 + 5 - 4}{3} = 3$ y $r_{22} = \\|\\mathbf{a}_2 - 3\\mathbf{q}_1\\| = \\|(2, 4, -4)\\| = 6$.',
        ['En la diagonal van longitudes, no sus cuadrados.', 'Para $r_{12}$ usa $\\mathbf{q}_1 = \\tfrac{1}{3}(2, 1, 2)$, no $\\mathbf{a}_1$.'], 'R = [3 3; 0 6]'],
    ], 'La segunda antena va por $(1, -1)$ y $R = \\begin{bmatrix} 3 & 3 \\\\ 0 & 6 \\end{bmatrix}$.', 'Gram-Schmidt quita sombras; R anota cuánto se quitó y cuánto quedó.');

  // -------------------------------------------------------------------------------------------- Élite
  reto('ortogonal-3', ['lin-34'], 3, 'El termómetro que se calienta', 'Las sumas primero, la recta después',
    'Un termómetro de laboratorio anotó lecturas que no caen en una recta. Hay que armar las ecuaciones normales de un primer ensayo y luego ajustar la recta de un segundo ensayo. ¿Qué recta resulta?', [
      ['Las ecuaciones normales', 'Cada entrada de AᵀA y Aᵀb es un producto punto entre columnas: unos, los x y los y.', 'lw-arma-normales',
        'Primer ensayo (minuto, grados): $(0, 1)$, $(1, 3)$, $(2, 4)$, $(3, 8)$. Para $y = a + mx$, arrastra las entradas de $A^TA$ y de $A^T\\mathbf{b}$.',
        { xs: [0, 1, 2, 3], ys: [1, 3, 4, 8], extra: ['36', '4', '64'] },
        '$\\sum x = 6$, $\\sum x^2 = 14$, $\\sum y = 16$ y $\\sum xy = 0 + 3 + 8 + 24 = 35$: $A^TA = \\begin{bmatrix} 4 & 6 \\\\ 6 & 14 \\end{bmatrix}$ y $A^T\\mathbf{b} = (16, 35)$.',
        ['$\\sum x^2$ suma los cuadrados uno por uno, no eleva al cuadrado la suma.', '$\\sum xy$ multiplica cada minuto por su lectura.'], 'AᵀA = [4 6; 6 14], Aᵀb = (16, 35)'],
      ['La recta del segundo ensayo', 'Con minutos simétricos alrededor de cero, a es el promedio de las lecturas y m = Σxy / Σx².', 'lw-recta-residuos',
        'Segundo ensayo, con el minuto 0 en el centro: $(-2, 1)$, $(-1, 0)$, $(0, 4)$, $(1, 8)$, $(2, 7)$. Arrastra los extremos de la recta hasta la **menor suma de cuadrados**.',
        { xs: [-2, -1, 0, 1, 2], ys: [1, 0, 4, 8, 7], ini: [6, 6], B: { x0: -3, x1: 3, y0: -3, y1: 11 }, sy: 13 },
        'Con $\\sum x = 0$: $a = \\tfrac{20}{5} = 4$ y $m = \\tfrac{\\sum xy}{\\sum x^2} = \\tfrac{-2 + 0 + 0 + 8 + 14}{10} = 2$. La recta es $y = 4 + 2x$.',
        ['Fija primero la altura en $x = 0$: el promedio de las lecturas.', 'La pendiente es $\\tfrac{\\sum xy}{\\sum x^2}$, con $\\sum x^2 = 10$.'], 'y = 4 + 2x'],
    ], 'Primer ensayo: $A^TA = \\begin{bmatrix} 4 & 6 \\\\ 6 & 14 \\end{bmatrix}$, $A^T\\mathbf{b} = (16, 35)$. Segundo ensayo: $y = 4 + 2x$.', 'Las ecuaciones normales son sumas; con datos centrados se separan y salen solas.');

  reto('ortogonal-4', ['lin-35'], 3, 'El mapa con escalas', 'Otro producto interno, la misma idea de sombra',
    'En un mapa el norte y el este se miden con escalas distintas, y en una señal la mejor constante se mide con una integral. ¿Qué dirección es ortogonal con esa escala y qué constante imita mejor la señal?', [
      ['Ortogonal con pesos', 'Escribe el producto con sus pesos y despeja: la condición sigue siendo una recta por el origen.', 'lw-ponderado',
        'En el mapa $\\langle \\mathbf{u}, \\mathbf{v}\\rangle = 3u_1v_1 + u_2v_2$ y $\\mathbf{u} = (1, 3)$. Arrastra un $\\mathbf{v} \\neq \\mathbf{0}$ **ortogonal a $\\mathbf{u}$ con este producto**.',
        { u: [1, 3], w: [3, 1], ini: [2, 1], sol: [1, -1] },
        '$\\langle \\mathbf{u}, \\mathbf{v}\\rangle = 3v_1 + 3v_2 = 0$ da $v_2 = -v_1$: por ejemplo $(1, -1)$. Con el producto punto usual daría $1 - 3 = -2$.',
        ['Multiplica cada coordenada de $\\mathbf{u}$ por su peso: $3 \\cdot 1$ y $1 \\cdot 3$.', 'Necesitas $3v_1 + 3v_2 = 0$.'], 'v = (1, −1)'],
      ['La mejor constante', 'La mejor constante es la sombra de f sobre la función 1: su promedio en el intervalo.', 'lw-mejor-constante',
        'Una señal vale $f(x) = x + x^2$ en $[0, 1]$. Sube o baja la recta hasta la constante $c$ con menor $\\|f - c\\|^2 = \\int_0^1 (f - c)^2\\,dx$.',
        { f: [0, 1, 1], den: 6, ini: 2, Y: [-0.1, 2.1] },
        '$c = \\tfrac{\\langle f, 1\\rangle}{\\langle 1, 1\\rangle} = \\int_0^1 (x + x^2)\\,dx = \\tfrac{1}{2} + \\tfrac{1}{3} = \\tfrac{5}{6}$.',
        ['Calcula la integral de $f$ entre 0 y 1.', 'Suma $\\tfrac{1}{2}$ y $\\tfrac{1}{3}$.'], 'c = 5/6'],
    ], 'Con la escala del mapa, $\\mathbf{v} = (1, -1)$; la mejor constante para la señal es $\\tfrac{5}{6}$.', 'Con cualquier producto interno, lo ortogonal y la mejor aproximación salen de la misma sombra.');
}
