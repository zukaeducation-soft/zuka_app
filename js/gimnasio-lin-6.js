// Álgebra Lineal · gimnasio del mundo 6 «Base y Dimensión» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos de
// Élite, con los juegos de escena de js/games/lin-escena-21.js a -23.js y datos nuevos (ninguno repite un ejercicio de las
// lecciones ni de la evaluación). Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('bases-1', ['lin-21'], 2, 'Los comandos del brazo pintor', 'Primero se recorta lo que sobra, después se completa lo que falta',
    'Un brazo pintor recibe comandos de movimiento en $\\mathbb{R}^3$. Le llegaron cinco comandos repetidos o combinados, y en otra máquina solo dos que lo dejan atrapado en un plano. ¿Qué comandos forman una base en cada caso?', [
      ['Recortar los comandos', 'De izquierda a derecha: un comando se queda solo si no se arma con los que ya se quedaron.', 'lb-recorta-base',
        'Estos cinco comandos generan $\\mathbb{R}^3$. Recórtalos hasta una base: cada uno **queda** si no es combinación de los que ya quedaron y **sobra** si lo es.',
        { vs: [[0, 1, 1], [0, 2, 2], [1, 0, 1], [1, 1, 2], [1, 0, 0]], metas: ['queda', 'sobra', 'queda', 'sobra', 'queda'], fichas: ['queda', 'queda', 'queda', 'sobra', 'sobra', 'sobra'],
          rel: ['', 'v₂ = 2v₁', '', 'v₄ = v₁ + v₃', ''],
          mira: ['El primero, si no es el cero, siempre se queda.', 'Compara v₂ con v₁ coordenada por coordenada.', 'v₃ tiene primera coordenada 1 y v₁ tiene 0: no es múltiplo de v₁.',
            'Suma v₁ y v₃ y compara con v₄.', 'Con v₁ y v₃, una combinación con segunda coordenada 0 es múltiplo de (1, 0, 1): nunca da (1, 0, 0).'],
          ok: 'Quedan v₁, v₃ y v₅: tres comandos independientes, una base de ℝ³.' },
        '$\\mathbf{v}_2 = 2\\mathbf{v}_1$ y $\\mathbf{v}_4 = \\mathbf{v}_1 + \\mathbf{v}_3$ sobran. Quedan $(0, 1, 1), (1, 0, 1), (1, 0, 0)$, con determinante $1 \\neq 0$.',
        ['Para cada comando, intenta armarlo con los que ya se quedaron.', 'v₄ = (1, 1, 2): mira si es la suma de dos anteriores.'], 'base: v₁, v₃, v₅'],
      ['Completar la otra máquina', 'Los dos comandos generan un plano; hay que añadir uno que salga de él.', 'lb-completa-base',
        'La otra máquina solo tiene $(1, 1, 0)$ y $(0, 1, 1)$, que generan el plano $W: x - y + z = 0$. Elige el comando que **completa una base** de $\\mathbb{R}^3$.',
        { v1: [1, 1, 0], v2: [0, 1, 1], cand: [[1, 2, 1], [0, 0, 0], [2, 1, -1], [0, 1, 0], [3, 2, -1], [1, 1, 0]], sol: 3, k0: 0,
          cero: 'El vector cero nunca completa una base: el conjunto queda dependiente.', ok: '(0, 1, 0) no cumple x − y + z = 0: sale del plano y completa una base.' },
        'En $W$ todo vector cumple $x - y + z = 0$: $(1, 2, 1)$, $(2, 1, -1)$, $(3, 2, -1)$ y $(1, 1, 0)$ lo cumplen. $(0, 1, 0)$ da $-1$: sale de $W$.',
        ['Prueba cada candidato en la ecuación x − y + z = 0.', 'El que no da cero es el que sale del plano.'], 'se añade (0, 1, 0)'],
    ], 'Base del primero: (0, 1, 1), (1, 0, 1), (1, 0, 0). La segunda máquina se completa con (0, 1, 0).', 'Recortar quita lo que ya se genera; completar añade lo que sale de lo generado. Las dos terminan en 3 vectores.');

  reto('bases-2', ['lin-22'], 2, 'La consola de mezcla', 'El rango cuenta lo independiente; el nulo, lo que se cancela',
    'Una consola de sonido combina canales con una matriz. En una consola de 4 perillas se quiere saber cuántas son independientes, y en otra de 3 qué ajuste no produce ningún sonido.', [
      ['Rango y nulidad', 'Escalona y cuenta pivotes: eso es el rango; lo que queda libre es la nulidad.', 'lb-rango-barra',
        'Las 4 perillas de la consola dan la matriz $A$. Arrastra la división de la barra: **rango** a la izquierda y **nulidad** a la derecha.',
        { A: [[1, -1, 2, 0], [2, -2, 4, 1], [3, -3, 6, 1]], r0: 4, mira: ['Escalona A y cuenta los pivotes: son más.', 'Escalona A: las columnas 2 y 3 son múltiplos de la primera.'],
          ok: 'Pivotes en las columnas 1 y 4: rango 2. Las columnas 2 y 3 quedan libres: nulidad 2.' },
        '$F_2 - 2F_1 = (0, 0, 0, 1)$ y $F_3 - 3F_1 = (0, 0, 0, 1)$, que se anula con la anterior. Dos pivotes: rango 2 y nulidad $4 - 2 = 2$.',
        ['Resta a cada fila un múltiplo de la primera.', 'Las columnas 2 y 3 son −1 y 2 veces la primera: no pueden tener pivote.'], 'rango 2, nulidad 2'],
      ['El ajuste silencioso', 'Un ajuste silencioso es un vector del espacio nulo: los dos planos de las filas se cortan en él.', 'lb-nulo-flecha',
        'La otra consola da $A = \\begin{bmatrix} 1 & 1 & -1 \\\\ 1 & -1 & 3 \\end{bmatrix}$. Ajusta $a$ y $b$ para que $\\mathbf{x} = (a, b, 1)$ cumpla $A\\mathbf{x} = \\mathbf{0}$.',
        { A: [[1, 1, -1], [1, -1, 3]], a0: 0, b0: 0, ok: 'x = (−1, 2, 1) anula las dos filas: es un ajuste silencioso.' },
        'Con $z = 1$: $a + b = 1$ y $a - b = -3$. Sumando, $2a = -2$: $a = -1$ y $b = 2$.',
        ['Escribe las dos ecuaciones con z = 1.', 'Súmalas para que se vaya b.'], 'x = (−1, 2, 1)'],
    ], 'La primera consola tiene rango 2 y nulidad 2; la segunda se silencia con (−1, 2, 1).', 'Rango + nulidad = columnas: lo que no aporta una dirección nueva queda en el espacio nulo.');

  // -------------------------------------------------------------------------------------------- Élite
  reto('bases-3', ['lin-21', 'lin-22'], 3, 'El informe de la planta', 'La escalonada responde todo de una vez',
    'Una planta registra sus líneas de producción en matrices. Hay que hallar el valor de un parámetro que hace redundante una línea, las bases de los espacios de otra matriz y cómo se arma una columna con las demás.', [
      ['El parámetro que baja el rango', 'Rango 1 en una matriz de dos filas: una fila es múltiplo de la otra.', 'lb-rango-con-k',
        '¿Para qué $k$ la matriz $\\begin{bmatrix} 3 & 1 & -2 \\\\ 6 & 2 & k \\end{bmatrix}$ tiene **rango 1**?',
        { f1: [3, 1, -2], f2: [6, 2, null], k: -4, k0: 0, mira: 'Las dos primeras entradas dicen el factor entre las filas.', ok: 'Con k = −4 la fila₂ = 2·fila₁: rango 1.' },
        '$6 = 2 \\cdot 3$ y $2 = 2 \\cdot 1$: el factor es 2, así que $k = 2 \\cdot (-2) = -4$.',
        ['Halla el factor con las entradas conocidas.', 'Aplícalo a la tercera entrada de la primera fila.'], 'k = −4'],
      ['Las bases de la línea 2', 'Columnas pivote de A para Col A; filas no nulas de R para Fil A.', 'lb-bases-de-a',
        'Con $A$ y su escalonada $R$, arma una base de $\\operatorname{Col} A$ (con vectores de $A$) y una de $\\operatorname{Fil} A$. En cada pareja el orden no importa.',
        { A: [[1, 3, 1, 2], [2, 6, 0, 2], [1, 3, 2, 3]], metas: ['(1, 2, 1)', '(1, 0, 2)', '(1, 3, 0, 1)', '(0, 0, 1, 1)'],
          fichas: ['(1, 2, 1)', '(1, 0, 2)', '(1, 3, 0, 1)', '(0, 0, 1, 1)', '(1, 0, 0)', '(3, 6, 3)', '(0, 0, 0, 0)'],
          trampas: { '(1, 0, 0)': 'Esa es una columna de R, no de A: las columnas pivote se toman de A.', '(3, 6, 3)': 'La segunda columna de A es el triple de la primera: no tiene pivote.',
            '(0, 0, 0, 0)': 'La fila cero nunca entra en una base.' },
          mira: ['Para Col A, toma de A las columnas donde R tiene pivote.', 'Para Fil A, toma las filas no nulas de R.'],
          ok: 'Col A = gen{(1, 2, 1), (1, 0, 2)} y Fil A = gen{(1, 3, 0, 1), (0, 0, 1, 1)}: rango 2.' },
        'Los pivotes de $R$ están en las columnas 1 y 3: base de $\\operatorname{Col} A$, $(1, 2, 1)$ y $(1, 0, 2)$. Las filas no nulas de $R$ son base de $\\operatorname{Fil} A$.',
        ['Mira en R dónde están los pivotes.', 'Los vectores de Col A se copian de A, no de R.'], 'rango 2'],
      ['Una columna con las demás', 'Una columna sin pivote de R se lee directo: sus entradas son los coeficientes.', 'lb-relacion-columnas',
        'Completa $\\mathbf{c}_3 = \\square\\,\\mathbf{c}_1 + \\square\\,\\mathbf{c}_2$ con lo que dice $R$, y la dimensión de $\\operatorname{Col} A$.',
        { A: [[1, 1, 1, 0], [0, 1, 2, 0], [1, 0, -1, 1]], col: 2, metas: ['−1', '2', '3'], fichas: ['−1', '2', '3', '1', '−2', '0'],
          mira: ['La primera entrada de la columna 3 de R es el coeficiente de c₁.', 'La segunda entrada de la columna 3 de R es el coeficiente de c₂.', 'Cuenta los pivotes de R.'],
          trampas: { '0:1': 'En R la entrada es −1: el coeficiente lleva su signo.', '1:−2': 'En R la entrada es 2, positiva.', '2:2': 'La columna 4 también tiene pivote: son tres.' },
          ok: 'c₃ = −c₁ + 2c₂ = (1, 2, −1), y tres pivotes: dim Col A = 3.' },
        'En $R$ la columna 3 es $(-1, 2, 0)$: $\\mathbf{c}_3 = -\\mathbf{c}_1 + 2\\mathbf{c}_2 = -(1, 0, 1) + 2(1, 1, 0) = (1, 2, -1)$. Pivotes en 1, 2 y 4: dimensión 3.',
        ['Escalona A y mira la tercera columna de R.', 'Comprueba en A: −1·c₁ + 2·c₂ debe dar c₃.'], 'c₃ = −c₁ + 2c₂, dim 3'],
    ], 'k = −4; Col A y Fil A con dos vectores cada una; c₃ = −c₁ + 2c₂ y dim Col A = 3.', 'La escalonada da el rango, las bases y las relaciones entre columnas: todo se lee de sus pivotes.');

  reto('bases-4', ['lin-23'], 3, 'Dos mapas del mismo almacén', 'Traducir coordenadas con una matriz de cambio',
    'Un almacén usa dos sistemas de coordenadas para sus robots: uno con la base $B = \\{(1, 2), (3, 1)\\}$ y otro con la base $C = \\{(1, 1), (0, 1)\\}$. Hay que armar la matriz que traduce de uno a otro, usarla y ubicar un estante en una tercera rejilla.', [
      ['La matriz de B a C', 'Cada columna es un vector de B escrito con los de C.', 'lb-matriz-cambio',
        'Llena $P_{C \\leftarrow B}$: su columna $j$ son las coordenadas de $\\mathbf{b}_j$ en $C$.',
        { B: [[1, 2], [3, 1]], C: [[1, 1], [0, 1]], metas: ['1', '3', '1', '−2'], fichas: ['1', '3', '1', '−2', '2', '0'],
          mira: ['b₁ = (1, 2): solo c₁ aporta la primera coordenada.', 'b₂ = (3, 1): solo c₁ aporta la primera coordenada.', 'Lo que falta en la segunda coordenada de b₁ lo pone c₂.', 'Lo que falta en la segunda coordenada de b₂ lo pone c₂.'],
          trampas: { '2:2': 'Con 1·c₁ + 2·c₂ sale (1, 3), no (1, 2): c₁ ya aporta 1 arriba y abajo.', '3:1': 'Con 3·c₁ + 1·c₂ sale (3, 4): hay que bajar 2 en la segunda coordenada.' },
          ok: 'b₁ = c₁ + c₂ y b₂ = 3c₁ − 2c₂: P = [[1, 3], [1, −2]].' },
        '$(1, 2) = 1(1, 1) + 1(0, 1)$ y $(3, 1) = 3(1, 1) - 2(0, 1)$. Por columnas, $P_{C \\leftarrow B} = \\begin{bmatrix} 1 & 3 \\\\ 1 & -2 \\end{bmatrix}$.',
        ['Primero la coordenada de c₁: solo c₁ tiene primera entrada.', 'Después ajusta la segunda entrada con c₂.'], 'P = [[1, 3], [1, −2]]'],
      ['Usar la matriz', 'Multiplicar fila por columna traduce las coordenadas.', 'lb-aplica-cambio',
        'Con $P = \\begin{bmatrix} 1 & 3 \\\\ 1 & -2 \\end{bmatrix}$ y unas coordenadas $(2, 1)$, arrastra las entradas de $P(2, 1)$.',
        { P: [[1, 3], [1, -2]], c: [2, 1], metas: ['5', '0'], fichas: ['5', '0', '3', '4', '1'],
          mira: ['Primera entrada: fila 1 de P por (2, 1).', 'Segunda entrada: fila 2 de P por (2, 1).'],
          trampas: { '0:3': 'Multiplicaste por la transpuesta: la fila 1 de P es (1, 3).', '1:4': 'Multiplicaste por la transpuesta: la fila 2 de P es (1, −2).' },
          ok: 'P(2, 1) = (2 + 3, 2 − 2) = (5, 0).' },
        '$P(2, 1) = (1 \\cdot 2 + 3 \\cdot 1,\\ 1 \\cdot 2 - 2 \\cdot 1) = (5, 0)$.',
        ['Fila por columna.', 'La segunda fila es (1, −2).'], '(5, 0)'],
      ['El estante en la tercera rejilla', 'Coordenadas en una base: pasos sobre su rejilla.', 'lb-dos-rejillas',
        'Un tercer robot usa la base $\\{(1, -1), (1, 1)\\}$. Arrastra el punto por los nudos de su rejilla hasta el estante en $(3, -1)$.',
        { b1: [1, -1], b2: [1, 1], v: [3, -1], ini: [0, 0], ok: '2(1, −1) + 1(1, 1) = (3, −1): coordenadas (2, 1).' },
        '$c_1 + c_2 = 3$ y $-c_1 + c_2 = -1$: sumando, $2c_2 = 2$, $c_2 = 1$ y $c_1 = 2$.',
        ['Plantea c₁(1, −1) + c₂(1, 1) = (3, −1).', 'Suma las dos ecuaciones para despejar c₂.'], '(2, 1)'],
    ], 'P = [[1, 3], [1, −2]], P(2, 1) = (5, 0) y el estante tiene coordenadas (2, 1) en la tercera base.', 'Las columnas de una matriz de cambio son los vectores de una base escritos en la otra; usarla es multiplicar.');
}
