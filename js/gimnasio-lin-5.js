// Álgebra Lineal · gimnasio del mundo 5 «Espacios Vectoriales» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos
// de Élite con los juegos de escena de js/games/lin-escena-17.js a -20.js y datos nuevos. Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('esp-1', ['lin-18'], 2, 'El dron y su corredor', 'De las reglas a las tres pruebas',
    'Un dron recibe dos órdenes de vuelo, $\\mathbf{u} = (3, -1)$ y $\\mathbf{v} = (-1, 2)$, y un multiplicador $k = -2$ que invierte y duplica el trayecto. Después debe volar por un corredor recto que sea subespacio y pase por la boya $(2, -2)$.', [
      ['Estirar la suma', 'La regla distributiva dice que da igual sumar y luego estirar, o estirar cada orden y sumar.', 'le-distribuye',
        'Con $\\mathbf{u} = (3, -1)$, $\\mathbf{v} = (-1, 2)$ y $k = -2$, arrastra la punta de $\\mathbf{w}$ hasta $k(\\mathbf{u} + \\mathbf{v})$.',
        { u: [3, -1], v: [-1, 2], k: -2, ini: [1, 1], ok: 'El dron llega al mismo punto por los dos caminos.' },
        '$\\mathbf{u} + \\mathbf{v} = (2, 1)$ y $-2(2, 1) = (-4, -2)$. También $-2\\mathbf{u} - 2\\mathbf{v} = (-6, 2) + (2, -4) = (-4, -2)$.',
        ['Suma primero las dos órdenes; después multiplica por −2, que voltea y duplica.', 'u + v = (2, 1): ¿a dónde va con k = −2?'], 'w = (−4, −2)'],
      ['Un corredor que sea subespacio', 'Una recta del plano es subespacio solo si pasa por el origen.', 'le-recta-por-cero',
        'Arrastra los dos puntos de la recta para que sea un **subespacio** que contenga a la boya $\\mathbf{w} = (2, -2)$.',
        { w: [2, -2], xs: 3, ini: [2, 1], ok: 'El corredor y = −x pasa por el origen y por la boya.' },
        'Por el origen: $b = 0$. Por $(2, -2)$: pendiente $-1$, la recta $y = -x$, que en $x = 3$ vale $-3$.',
        ['Pon primero el punto de x = 0 en el origen.', 'La pendiente es −2/2: ¿cuánto vale la recta en x = 3?'], 'y = −x'],
    ], 'w = (−4, −2) y el corredor y = −x',
    'Las reglas de los vectores dicen cómo combinar órdenes; un corredor por el origen es cerrado: el dron nunca se sale de él.');

  reto('esp-2', ['lin-19'], 2, 'Curvas y alturas', 'Igualar coeficiente a coeficiente',
    'Un diseñador mezcla dos curvas base, $p_1 = x^2 + 1$ y $p_2 = x - 1$, para trazar el perfil $2x^2 + 3x - 1$. Luego revisa si un punto de anclaje $(2, 4, z)$ queda en el plano que generan $(1, 1, 0)$ y $(0, 2, 1)$.', [
      ['La mezcla de curvas', 'Cada potencia de x da una ecuación; empieza por la que solo tiene una curva.', 'le-combina-curvas',
        'Con $p_1 = x^2 + 1$ y $p_2 = x - 1$, mueve $c_1$ y $c_2$ para que $c_1p_1 + c_2p_2 = 2x^2 + 3x - 1$.',
        { p1: [1, 0, 1], p2: [0, 1, -1], b: [2, 3, -1], ini: [1, 1], ok: 'El perfil es 2p₁ + 3p₂.' },
        'El $x^2$ solo está en $p_1$: $c_1 = 2$. La $x$ solo en $p_2$: $c_2 = 3$. Término independiente: $2 - 3 = -1$, que cuadra.',
        ['El coeficiente de x² sale solo de p₁.', 'Con c₁ = 2, la x pide c₂ = 3: comprueba el término independiente.'], 'c₁ = 2, c₂ = 3'],
      ['El anclaje en el plano', 'Dos componentes fijan los pesos; la tercera tiene que salir de ellos.', 'le-altura-en-plano',
        'Los vectores $\\mathbf{u} = (1, 1, 0)$ y $\\mathbf{v} = (0, 2, 1)$ generan un plano. Elige $z$ para que $(2, 4, z)$ esté en él.',
        { u: [1, 1, 0], v: [0, 2, 1], b2: [2, 4], ini: 3, ok: 'b = 2u + v: el anclaje está en el plano.' },
        'Primera componente: el peso de $\\mathbf{u}$ es 2. Segunda: $2 + 2\\beta = 4$, así que $\\beta = 1$. Tercera: $0 + 1 = 1$.',
        ['La primera componente solo viene de u.', 'Con los dos pesos, calcula 2·0 + 1·1.'], 'z = 1'],
    ], 'c₁ = 2, c₂ = 3 y z = 1',
    'Estar en el generado es tener pesos que cumplan todas las ecuaciones a la vez: con curvas o con flechas, el método es el mismo.');

  // --------------------------------------------------------------------------------------------- Élite
  reto('esp-3', ['lin-20'], 3, 'Tres curvas y un polígono', 'Generar, depender y cerrar',
    'En un taller de diseño se trabaja con curvas de $P_2$: hay que completar una para que quede en un generado, encontrar cuándo tres curvas dependen y, al final, cerrar un recorrido de tres flechas.', [
      ['El coeficiente obligado', 'Los coeficientes conocidos fijan los pesos; el que falta queda obligado.', 'le-coef-faltante',
        'Con $g_1 = x^2 + 1$ y $g_2 = x - 1$, elige $a$ para que $p = 3x^2 + ax + 1$ esté en $\\operatorname{gen}\\{g_1, g_2\\}$.',
        { g1: [1, 0, 1], g2: [0, 1, -1], p: [3, null, 1], k: 1, ini: 0, ok: 'p = 3g₁ + 2g₂.' },
        '$x^2$: $c_1 = 3$. Término independiente: $3 - c_2 = 1$, así que $c_2 = 2$. Entonces el coeficiente de $x$ es $c_2 = 2$.',
        ['El x² dice el peso de g₁.', 'Con c₁ = 3, el término independiente da c₂.'], 'a = 2'],
      ['Cuándo dependen', 'Tres polinomios dependen si uno es combinación de los otros dos.', 'le-k-dependiente',
        'Con $p_1 = x^2 + 1$, $p_2 = x + 1$ y $p_3 = x^2 + kx + 2$, elige $k$ para que sean **dependientes**.',
        { p1: [1, 0, 1], p2: [0, 1, 1], p3: [1, null, 2], j: 1, ini: -2, ok: 'p₃ = p₁ + p₂.' },
        '$p_1 + p_2 = x^2 + x + 2$, que es $p_3$ con $k = 1$. El determinante de los coeficientes es $1 - k$.',
        ['Suma p₁ y p₂ y compara con p₃.', 'El x² y el término independiente ya cuadran con pesos 1 y 1.'], 'k = 1'],
      ['El recorrido que se cierra', 'Si una combinación no trivial da cero, las tres flechas son dependientes.', 'le-cierra-poligono',
        'Con $\\mathbf{u} = (2, 1)$, $\\mathbf{v} = (1, -1)$ y $\\mathbf{w} = (-5, -1)$, elige $a$ y $b$ para que $a\\mathbf{u} + b\\mathbf{v} + \\mathbf{w} = \\mathbf{0}$.',
        { u: [2, 1], v: [1, -1], w: [-5, -1], ini: [0, 0], ok: '2u + v + w = 0: el recorrido se cierra.' },
        'Se necesita $2a + b = 5$ y $a - b = 1$: sumando, $3a = 6$, así que $a = 2$ y $b = 1$.',
        ['Escribe la ecuación de cada componente.', 'Suma las dos ecuaciones para eliminar b.'], 'a = 2, b = 1'],
    ], 'a = 2, k = 1, y los pesos 2 y 1',
    'Generar y depender son la misma pregunta vista de dos lados: ¿hay pesos que cumplan un sistema?');

  reto('esp-4', ['lin-20'], 3, 'Lo que sobra', 'Quitar lo repetido sin perder nada',
    'Un equipo de robótica tiene varios mandos de movimiento en $\\mathbb{R}^3$ y otros dos en forma de funciones. Quiere quedarse solo con los que aportan una dirección nueva, sin perder ningún movimiento posible.', [
      ['El tercero en el plano', 'Si el tercer vector cae en el plano de los otros dos, el determinante se anula.', 'le-aplana-tercero',
        'Con $\\mathbf{a} = (1, 2, 0)$ y $\\mathbf{b} = (0, 1, 1)$, elige $z$ en $\\mathbf{c} = (1, 3, z)$ para que los tres sean **dependientes**.',
        { a: [1, 2, 0], b: [0, 1, 1], c2: [1, 3], ini: -2, ok: 'c = a + b: cae en el plano.' },
        'Primera componente: $\\alpha = 1$. Segunda: $2 + \\beta = 3$, así que $\\beta = 1$. Tercera: $0 + 1 = 1$.',
        ['Halla los pesos de a y b con las dos primeras componentes.', 'Con α = 1 y β = 1, la tercera es 1·0 + 1·1.'], 'z = 1'],
      ['El mando repetido', 'Recorre la lista en orden: el primero que se arma con los anteriores sobra.', 'le-sobra-uno',
        'Recorre la lista en orden. Arrastra el **primer** mando que es combinación de los anteriores y lo que generan los cuatro.',
        { vs: [[1, 1, 0], [0, 1, 1], [1, 2, 1], [1, 0, 0]], metas: ['v₃', 'todo ℝ³'], fichas: ['v₁', 'v₂', 'v₃', 'v₄', 'un plano', 'todo ℝ³'], cuenta: 'v₃ = v₁ + v₂;  v₁, v₂, v₄ son independientes',
          mira: ['Prueba si el tercero es la suma de los dos primeros.', 'Quitando el que sobra quedan tres independientes en ℝ³.'],
          trampas: { '0:v₄': 'v₄ = (1, 0, 0) no sale de v₁ y v₂: la tercera componente obligaría pesos cero.', '1:un plano': 'v₁, v₂ y v₄ tienen determinante 1: no están en un plano.' },
          ok: 'Sin v₃ quedan tres mandos independientes que generan todo el espacio.' },
        '$\\mathbf{v}_1 + \\mathbf{v}_2 = (1, 2, 1) = \\mathbf{v}_3$. El determinante de $\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_4$ es $1$: generan todo $\\mathbb{R}^3$.',
        ['Suma v₁ y v₂ y compara con v₃.', 'Después revisa si v₄ se sale del plano de v₁ y v₂.'], 'sobra v₃; generan todo ℝ³'],
      ['Las funciones gemelas', 'Dos funciones dependen si una es múltiplo constante de la otra.', 'le-multiplo-funcion',
        'Con $f = x - 2$ y $g = -3x + 6$, mueve $c$ hasta que $g - cf$ sea la función cero.',
        { f: [0, 1, -2], g: [0, -3, 6], ini: 2, ok: 'g = −3f: dependientes.' },
        '$g = -3(x - 2) = -3f$, así que $g - (-3)f = 0$ para todo $x$.',
        ['Compara los coeficientes de x.', 'Comprueba el término independiente con ese mismo c.'], 'c = −3'],
    ], 'z = 1, sobra v₃ y c = −3',
    'Un conjunto independiente que genera lo mismo no pierde ningún movimiento: solo quita los repetidos.');
}
