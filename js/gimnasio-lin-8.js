// Álgebra Lineal · gimnasio del mundo 8 «Valores y Vectores Propios» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y
// dos de Élite, con los juegos de escena de js/games/lin-escena-29.js a -31.js y datos nuevos (ninguno repite un ejercicio de las
// lecciones ni de la evaluación). Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('propios-1', ['lin-29'], 2, 'La lámina elástica', 'Primero los valores propios, después la dirección',
    'Una lámina de caucho se deforma con $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$. ¿Por cuánto estira la lámina sin torcer, y en qué dirección la estira más?', [
      ['Los factores de estiramiento', 'Los valores propios son las raíces del polinomio característico.', 'lp-anula-determinante',
        'Con $A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$, mueve $\\lambda_1$ y $\\lambda_2$ hasta los valores que hacen $\\det(A - \\lambda I) = 0$: el **menor** primero.',
        { A: [[1, 2], [2, 1]],
          mira: ['λ₁ todavía no anula el determinante.', 'λ₂ todavía no anula el determinante.'],
          diag: 'Esos son los números de la diagonal; como A no es triangular, hay que resolver det(A − λI) = 0.',
          signo: 'Revisa los signos: det(A − λI) = λ² − 2λ − 3.',
          ok: 'λ = −1 y λ = 3: la lámina voltea una dirección y triplica otra.' },
        '$\\det(A - \\lambda I) = (1 - \\lambda)^2 - 4 = \\lambda^2 - 2\\lambda - 3 = (\\lambda + 1)(\\lambda - 3)$: $\\lambda_1 = -1$ y $\\lambda_2 = 3$.',
        ['Desarrolla $(1 - \\lambda)^2 - 4$ y factoriza.', 'Busca dos números que sumen 2 y multiplicados den −3.'], 'λ = −1 y λ = 3'],
      ['La dirección que se triplica', 'Con el valor propio mayor, busca el vector que A no tuerce.', 'lp-alinea-propio',
        'Arrastra $\\mathbf{v}$ hasta la dirección que la lámina **triplica** sin torcer: $A\\mathbf{v} = 3\\mathbf{v}$.',
        { A: [[1, 2], [2, 1]], lam: 3, ini: [1, 0],
          mira: 'A·v y v todavía apuntan a rectas distintas.',
          otro: 'Esa dirección no se tuerce, pero A la voltea (λ = −1). Se pide la que se triplica.',
          cero: 'El vector cero no cuenta: A·0 = 3·0 vale para cualquier matriz.',
          ok: 'A(1, 1) = (3, 3): la diagonal de la lámina se triplica sin girar.' },
        '$A - 3I = \\begin{bmatrix} -2 & 2 \\\\ 2 & -2 \\end{bmatrix}$ pide $x = y$: $\\mathbf{v} = (1, 1)$ o sus múltiplos.',
        ['Resta 3 en la diagonal y mira qué vectores anula esa matriz.', 'Las dos filas de A − 3I dicen lo mismo: x − y = 0.'], 'v = (1, 1)'],
    ], 'Estira por 3 en la dirección (1, 1) y voltea (λ = −1) la dirección (1, −1).', 'Primero el polinomio da los factores; luego cada factor tiene su dirección propia.');

  reto('propios-2', ['lin-31'], 2, 'Bicicletas en la ciudad', 'Lo que sale es lo que entra',
    'Un sistema de bicicletas compartidas tiene primero dos estaciones y después tres. ¿Cómo quedan repartidas las bicicletas cuando el reparto ya no cambia?', [
      ['Dos estaciones', 'El reparto estable es el que deja iguales las dos flechas: lo que sale y lo que entra.', 'lp-reparto-que-no-cambia',
        'Hay 120 bicicletas. Cada día el 25 % de las de la **Sede A** pasa a la Sede B y el 50 % de las de la **Sede B** pasa a la Sede A. Desliza cuántas hay en la Sede A para que el reparto no cambie.',
        { a: 0.25, b: 0.5, T: 120, paso: 10, n: ['Sede A', 'Sede B'], mira: 'Ese reparto todavía cambia.', ok: 'Salen 20 de la Sede A y entran 20 de la Sede B: (80, 40) es el estado estable.' },
        '$0.25\\,s = 0.5\\,(120 - s)$ da $0.75\\,s = 60$ y $s = 80$: el reparto estable es $(80, 40)$.',
        ['Iguala lo que sale de la Sede A con lo que entra desde la Sede B.', 'Prueba con 80: salen 20 y entran 0.5 · 40.'], '80 en la Sede A y 40 en la Sede B'],
      ['Tres estaciones en fila', 'En cada estación, lo que entra debe dar lo mismo que hay. Empieza por las de los extremos.', 'lp-cadena-tres',
        'Ahora son 1300 bicicletas en tres estaciones en fila. Arrastra cuántas habrá en cada una **a la larga**.',
        { n: ['Norte', 'Centro', 'Sur'], N: 1300, et: [['2/3', '1/6', ''], ['1/3', '1/2', '1/2'], ['', '1/3', '1/2']],
          metas: ['300', '600', '400'], fichas: ['300', '600', '400', '433', '500', '200'], revela: 'Norte: 200 + 100 = 300 · Sur: 200 + 200 = 400',
          mira: ['En Norte, ⅔ de Norte más ⅙ de Centro debe dar lo mismo que hay.', 'Centro recibe de las dos vecinas.', 'En Sur, ⅓ de Centro más ½ de Sur debe dar lo mismo que hay.'],
          trampas: { '0:433': 'Partes iguales no sirven: las flechas no son simétricas.', '2:433': 'Partes iguales no sirven: las flechas no son simétricas.', '1:500': 'Los tres juntos deben sumar 1300.' },
          ok: 'Cada estación recibe exactamente lo que tiene: (300, 600, 400) es el vector propio de λ = 1 que suma 1300.' },
        'De Norte: $\\tfrac{1}{3}q_1 = \\tfrac{1}{6}q_2$, así $q_2 = 2q_1$. De Sur: $\\tfrac{1}{3}q_2 = \\tfrac{1}{2}q_3$, así $q_3 = \\tfrac{2}{3}q_2$. Con $q_1 + 2q_1 + \\tfrac{4}{3}q_1 = 1300$: $q_1 = 300$, $q_2 = 600$, $q_3 = 400$.',
        ['Lo que sale de Norte hacia Centro debe ser lo que vuelve de Centro a Norte.', 'Escribe q₂ y q₃ en términos de q₁ y usa que suman 1300.'], '(300, 600, 400)'],
    ], 'Dos estaciones: 80 y 40. Tres estaciones: 300, 600 y 400.', 'El reparto estable es el vector propio de λ = 1: en cada estación lo que sale es lo que entra.');

  // ------------------------------------------------------------------------------------------- Élite
  reto('propios-3', ['lin-30'], 3, 'La tercera copia', 'Diagonalizar y elevar la diagonal',
    'Una fotocopiadora deforma cada imagen con $A = \\begin{bmatrix} 5 & -2 \\\\ 2 & 0 \\end{bmatrix}$ y se saca copia de la copia tres veces. ¿Cuánto vale la entrada $(1, 2)$ de $A^3$?', [
      ['Las columnas de P', 'Diagonaliza: los valores propios de A son 1 y 4.', 'lp-arma-p-y-d',
        'Arma $P$ (vectores propios en columnas) y $D$ para que $A = PDP^{-1}$, con el valor propio **menor primero**.',
        { A: [[5, -2], [2, 0]], metas: ['(1, 2)', '(2, 1)', '1', '4'], fichas: ['(1, 2)', '(2, 1)', '1', '4', '(1, 1)', '5', '(2, −1)'],
          revela: ['A(1, 2) = (1, 2) = 1·(1, 2)', 'A(2, 1) = (8, 4) = 4·(2, 1)'],
          mira: ['La columna 1 de P es un vector propio de λ = 1.', 'La columna 2 es un vector propio de λ = 4.', 'd₁ es el valor propio de la columna 1.', 'd₂ es el valor propio de la columna 2.'],
          trampas: { orden: 'P y D van en el mismo orden: la columna k de P tiene que ser vector propio de dₖ.', '0:(1, 1)': 'A(1, 1) = (3, 2): A tuerce ese vector.', '1:(2, −1)': 'A(2, −1) = (12, 4): A tuerce ese vector.', '3:5': '5 es la traza, 1 + 4; en D va el valor propio.' },
          ok: 'P = [(1, 2) | (2, 1)] y D = diag(1, 4).' },
        '$A - I = \\begin{bmatrix} 4 & -2 \\\\ 2 & -1 \\end{bmatrix}$ da $(1, 2)$ y $A - 4I = \\begin{bmatrix} 1 & -2 \\\\ 2 & -4 \\end{bmatrix}$ da $(2, 1)$.',
        ['Multiplica cada ficha por A: el que sale estirado es propio.', 'Traza 5 y determinante 4: λ = 1 y λ = 4.'], 'P = [(1, 2) | (2, 1)], D = diag(1, 4)'],
      ['La tercera potencia', 'Con la diagonal, la potencia es elevar dos números y hacer un producto.', 'lp-potencia-diagonal',
        'Con $P = \\begin{bmatrix} 1 & 2 \\\\ 2 & 1 \\end{bmatrix}$ y $D = \\operatorname{diag}(1, 4)$, calcula $A^3 = PD^3P^{-1}$: arrastra las entradas de $D^3$ y la entrada $(1, 2)$ de $A^3$.',
        { P: [[1, 2], [2, 1]], D: [[1, 0], [0, 4]], k: 3, metas: ['1', '64', '−42'], fichas: ['1', '64', '−42', '12', '42', '3'],
          mira: ['En D³ cada número de la diagonal se eleva al cubo.', '4³ = 4 · 4 · 4.', 'Multiplica la fila 1 de P·D³ por la columna 2 de P⁻¹.'],
          trampas: { '1:12': '4 · 3 no es 4³: en una potencia de D cada número de la diagonal se eleva.', '0:3': '1 · 3 no es 1³: 1 elevado a cualquier potencia es 1.', '2:42': 'Revisa el signo: la columna 2 de P⁻¹ es (2/3, −1/3).' },
          ok: 'A³ = [[85, −42], [42, −20]]: tres copias sin multiplicar tres veces.' },
        '$D^3 = \\operatorname{diag}(1, 64)$ y $PD^3 = \\begin{bmatrix} 1 & 128 \\\\ 2 & 64 \\end{bmatrix}$. Con $P^{-1} = \\tfrac{1}{3}\\begin{bmatrix} -1 & 2 \\\\ 2 & -1 \\end{bmatrix}$, la entrada $(1, 2)$ es $\\tfrac{1}{3}(2 - 128) = -42$.',
        ['Primero eleva la diagonal; luego multiplica P · D³.', 'La entrada (1, 2) usa la fila 1 de P·D³ y la columna 2 de P⁻¹.'], 'la entrada (1, 2) de A³ es −42'],
    ], 'La entrada (1, 2) de A³ es −42 (A³ = [[85, −42], [42, −20]]).', 'Diagonalizar convierte una potencia de matrices en potencias de números.');

  reto('propios-4', ['lin-31'], 3, 'El rastro de dos especies', 'Fórmula cerrada, dirección dominante y tiempo continuo',
    'Dos especies conviven y su cuenta cambia con $A = \\begin{bmatrix} 2 & 1 \\\\ 1 & 2 \\end{bmatrix}$ cada año. ¿Cuánto habrá en dos años, hacia dónde tiende la proporción y qué pasa en un modelo continuo?', [
      ['La fórmula cerrada', 'Escribe el inicio en la base propia: (1, 1) con λ = 3 y (1, −1) con λ = 1.', 'lp-formula-cerrada',
        'Con $\\mathbf{x}_{k+1} = A\\mathbf{x}_k$ y $\\mathbf{x}_0 = (5, 1)$, escribe la fórmula de $\\mathbf{x}_k$ y úsala para $\\mathbf{x}_2$.',
        { A: [[2, 1], [1, 2]], x0: [5, 1], v1: [1, 1], l1: 3, v2: [1, -1], l2: 1, k: 2, metas: ['3', '2', '29', '25'], fichas: ['3', '2', '29', '25', '27', '31', '−2'],
          mira: ['c₁ y c₂ cumplen c₁(1, 1) + c₂(1, −1) = (5, 1).', 'c₂ es la mitad de la diferencia 5 − 1.', 'Primera coordenada: 3·3² + 2.', 'Segunda coordenada: 3·3² − 2.'],
          trampas: { '2:27': 'Falta la parte de (1, −1): también va en xₖ, aunque λ = 1 no la cambie.', '3:27': 'Falta la parte de (1, −1): 27 − 2.', '2:31': 'La primera coordenada suma 2, no 4: c₂ · 1ᵏ · 1.' },
          ok: 'xₖ = 3·3ᵏ(1, 1) + 2(1, −1); x₂ = (29, 25).' },
        '$(5, 1) = 3(1, 1) + 2(1, -1)$, así $\\mathbf{x}_k = 3 \\cdot 3^k(1, 1) + 2(1, -1)$ y $\\mathbf{x}_2 = (27 + 2,\\ 27 - 2) = (29, 25)$.',
        ['Suma y resta: c₁ + c₂ = 5 y c₁ − c₂ = 1.', 'La parte de λ = 1 no cambia con k.'], 'x₂ = (29, 25)'],
      ['Hacia dónde tiende', 'La parte de λ = 3 crece y manda; la de λ = 1 se queda igual.', 'lp-hacia-donde-tiende',
        'Con la misma $A$, casi todo inicio termina girando hacia la recta de $(1, 1)$. Arrastra $\\mathbf{x}_0$ a uno que **nunca** gire hacia ella.',
        { A: [[2, 1], [1, 2]], dom: [1, 1], otra: [1, -1], ldom: 3, lotra: 1, ini: [1, 0], mira: 'Ese punto termina girando.',
          ok: 'Sobre la recta de (1, −1), A no cambia nada: λ = 1. No tiene parte dominante que crezca.' },
        'Si $\\mathbf{x}_0 = c_1(1, 1) + c_2(1, -1)$, la parte $c_1 3^k$ manda salvo que $c_1 = 0$: solo los múltiplos de $(1, -1)$ no giran.',
        ['Busca los puntos sin nada de (1, 1).', 'En ellos la primera y la segunda coordenada son opuestas.'], 'x₀ sobre la recta de (1, −1)'],
      ['El modelo continuo', "En $\\mathbf{x}' = B\\mathbf{x}$, la parte de λ negativo se apaga y la de λ positivo se escapa.", 'lp-silla-de-montar',
        "En un modelo continuo $\\mathbf{x}' = B\\mathbf{x}$ con $B = \\begin{bmatrix} 3 & 0 \\\\ -4 & -1 \\end{bmatrix}$, arrastra el inicio a uno cuya trayectoria **llegue al origen**.",
        { A: [[3, 0], [-4, -1]], v1: [1, -1], l1: 3, v2: [0, 1], l2: -1, ini: [1, 1], mira: 'Esa trayectoria se escapa.', ok: 'Sobre la recta de (0, 1) solo actúa λ = −1: la trayectoria se encoge hasta el origen.' },
        "Los valores propios son 3, con $(1, -1)$, y $-1$, con $(0, 1)$. La solución es $c_1e^{3t}(1, -1) + c_2e^{-t}(0, 1)$: llega al origen solo si $c_1 = 0$.",
        ['Halla la dirección propia de λ = −1.', 'B + I = [[4, 0], [−4, 0]] anula a (0, 1).'], 'el inicio sobre la recta de (0, 1)'],
    ], 'x₂ = (29, 25); la proporción tiende a (1, 1); en el modelo continuo solo llegan al origen los inicios sobre (0, 1).', 'Los valores propios cuentan toda la historia: cuánto crece cada parte y cuál termina mandando.');
}
