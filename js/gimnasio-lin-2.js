// Álgebra Lineal · gimnasio del mundo 2 «Sistemas Lineales» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos de
// Élite, con los juegos de escena de js/games/lin-escena-4.js a -6.js y datos nuevos (ninguno repite un ejercicio de las lecciones
// ni de la evaluación). Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('sistemas-1', ['lin-4'], 2, 'El puesto de jugos', 'Tres datos, un solo punto; después, un sistema equivalente',
    'Un puesto vende jugos de mango ($x$) y de mora ($y$). El lunes vendió 9 en total; el martes, el doble de mango y lo mismo de mora, 14; y siempre vende uno más de mango que de mora. ¿Cuántos de cada uno vende? Después, el dueño anota otro sistema y quiere que dé lo mismo.', [
      ['Las tres órdenes', 'Cada dato es una recta; la respuesta tiene que estar en las tres a la vez.', 'ls-tres-rectas',
        'Los datos son $x + y = 9$, $2x + y = 14$ y $x - y = 1$. Arrastra el punto al que cumple **las tres**.',
        { E: [[1, 1, 9], [2, 1, 14], [1, -1, 1]], sol: [5, 4], ini: [1, 6],
          mira: 'Ese punto no cumple ninguno de los tres datos: llévalo primero a una recta y recórrela.',
          ok: 'Las tres rectas pasan por $(5, 4)$: 5 de mango y 4 de mora.' },
        'Restando las dos primeras, $x = 5$; entonces $y = 4$, y la tercera también se cumple: $5 - 4 = 1$.',
        ['Resta la primera ecuación de la segunda: se va la y.', 'Con la x encontrada, la primera ecuación da la y; revisa la tercera.'], '(x, y) = (5, 4)'],
      ['Un sistema equivalente', 'Equivalente es tener exactamente las mismas soluciones: T tiene que pasar por (5, 4).', 'ls-equivalente',
        'El sistema S es $x + y = 9$, $x - y = 1$. El sistema T es $2x + 3y = c$, $3x - y = 11$. Elige $c$ para que T tenga la misma solución.',
        { S: [[1, 1, 9], [1, -1, 1]], T: [[2, 3], [3, -1, 11]], c0: 0, rc: [0, 26],
          mira: 'T tiene que tener la misma solución que S, el punto (5, 4).', ok: 'Con $c = 22$ las rectas de T también se cortan en $(5, 4)$.' },
        'En $(5, 4)$: $2 \\cdot 5 + 3 \\cdot 4 = 22$, y la otra fila de T ya cumple $15 - 4 = 11$.',
        ['Reemplaza x = 5 y y = 4 en la primera ecuación de T.', '2 por 5 más 3 por 4.'], 'c = 22'],
    ], '5 jugos de mango y 4 de mora; T es equivalente con c = 22.', 'Un sistema con más ecuaciones que incógnitas solo tiene solución si todas pasan por el mismo punto.');

  reto('sistemas-2', ['lin-5'], 2, 'La fábrica de muebles', 'Ceros bajo el pivote y luego de abajo hacia arriba',
    'Una fábrica hace sillas ($x$), mesas ($y$) y estantes ($z$) por hora. Corte, armado y pintura dan $x + y + z = 6$, $2x + 3y + z = 11$ y $-x + y + 2z = 7$. ¿Cuántos de cada uno salen por hora?', [
      ['Ceros bajo el primer pivote', 'El pivote de la primera fila ya vale uno: el múltiplo es el número de abajo con el signo cambiado.', 'ls-multiplicador-fila',
        'La matriz aumentada es la del sistema. Elige $k_2$ y $k_3$ para que $F_2 + k_2F_1$ y $F_3 + k_3F_1$ dejen **ceros bajo el pivote**.',
        { M: [[1, 1, 1, 6], [2, 3, 1, 11], [-1, 1, 2, 7]], rk: [-5, 5], ok: 'Con $F_2 - 2F_1$ y $F_3 + F_1$ quedan $(0, 1, -1 \\mid -1)$ y $(0, 2, 3 \\mid 13)$.' },
        'Bajo el pivote 1 hay un 2 y un −1: $k_2 = -2$ y $k_3 = 1$.',
        ['Divide cada número de abajo entre el pivote y cambia el signo.', 'Con pivote 1, el múltiplo es el mismo número de abajo con el signo contrario.'], 'k₂ = −2, k₃ = 1'],
      ['La escalera, de abajo hacia arriba', 'Después de $F_3 - 2F_2$ queda la escalera: se despeja z, luego y, luego x.', 'ls-sustitucion-atras',
        'Con $F_3 - 2F_2$ la matriz queda escalonada. Arrastra el valor de cada incógnita junto a su fila, de abajo hacia arriba.',
        { M: [[1, 1, 1, 6], [0, 1, -1, -1], [0, 0, 5, 15]], extra: ['15', '−4', '5'],
          mira: ['La última fila dice 5z = 15.', 'Con z = 3, la segunda fila dice y − 3 = −1.', 'Con y = 2 y z = 3, la primera dice x + 2 + 3 = 6.'],
          trampas: { '0:15': 'Eso vale 5z: falta dividir entre 5.', '1:−4': 'y − 3 = −1 da y = 2: el 3 pasa sumando.' },
          ok: 'Salen 1 silla, 2 mesas y 3 estantes por hora.' },
        '$5z = 15$ da $z = 3$; $y - 3 = -1$ da $y = 2$; $x + 2 + 3 = 6$ da $x = 1$.',
        ['Empieza por la fila con una sola incógnita.', 'Cada valor nuevo se reemplaza en la fila de arriba.'], '(1, 2, 3)'],
    ], '1 silla, 2 mesas y 3 estantes por hora.', 'Gauss deja una escalera; la sustitución hacia atrás la recorre de abajo hacia arriba.');

  // -------------------------------------------------------------------------------------------- Élite
  reto('sistemas-3', ['lin-6'], 3, 'La mezcla con un ajuste k', 'Primero el valor de k, después las libres y la solución',
    'Tres abonos se mezclan para un cultivo. Las cantidades $x$, $y$, $z$ cumplen $x + 2y + z = 4$, $2x + 5y + 3z = 9$ y $x + 3y + (k^2 - 2)z = k + 3$, donde $k$ es un ajuste del tercer nutriente. ¿Con qué $k$ hay muchas mezclas posibles, y cuáles son?', [
      ['El ajuste que da infinitas', 'Escalona dejando k indicada: el caso cambia donde se anula el último pivote.', 'ls-parametro-k',
        'La tercera fila tiene el ajuste $k$. Mueve $k$ hasta que el sistema tenga **infinitas soluciones**.',
        { M: [[1, 2, 1, 4], [2, 5, 3, 9], [1, 3, [-2, 0, 1], [3, 1, 0]]], rk: [-5, 5], caso: 'infinitas', k0: -1,
          sim: 'fila 3 del sistema: (1, 3, k² − 2 | k + 3)', ult: 'tras escalonar: (0, 0, k² − 4 | k − 2)',
          ok: 'Con $k = 2$ la última fila es toda de ceros: rangos 2 y 2 con tres incógnitas.' },
        '$F_2 - 2F_1 = (0, 1, 1 \\mid 1)$ y $F_3 - F_1 - F_2$ deja $(0, 0, k^2 - 4 \\mid k - 2)$. En $k = 2$ es $(0\\,0\\,0 \\mid 0)$; en $k = -2$, $(0\\,0\\,0 \\mid -4)$.',
        ['Busca los k que vuelven cero k² − 4.', 'De esos dos, el que también anula k − 2 deja la fila entera en ceros.'], 'k = 2'],
      ['Básicas y libres', 'Con k = 2 la forma reducida tiene dos pivotes: la columna que queda sin pivote es la libre.', 'ls-columnas-libres',
        'Con $k = 2$ la forma reducida es esta. Baja a «libres» la incógnita cuya columna no tiene pivote.',
        { M: [[1, 0, -1, 2], [0, 1, 1, 1], [0, 0, 0, 0]], ok: 'Dos pivotes y tres incógnitas: $x_3$, la cantidad del tercer abono, es libre.' },
        'Los pivotes están en las columnas de $x_1$ y $x_2$; la de $x_3$ no tiene: es libre.',
        ['Mira en qué columna empieza cada fila con un 1.', 'La fila de ceros no aporta pivote.'], 'x₃ libre'],
      ['Todas las mezclas', 'La libre se llama t y las básicas se despejan: un punto más t veces una dirección.', 'ls-arma-parametrica',
        'Con $z = t$, arrastra el **punto** y la **dirección** de todas las mezclas posibles.',
        { M: [[1, 0, -1, 2], [0, 1, 1, 1], [0, 0, 0, 0]], extra: ['−2', '−1', '3'], ok: 'Todas las mezclas son $(2, 1, 0) + t\\,(1, -1, 1)$; con cantidades positivas, $0 \\le t \\le 1$.' },
        'Las filas dicen $x - z = 2$ y $y + z = 1$: $x = 2 + t$, $y = 1 - t$, $z = t$.',
        ['El punto sale de la columna b con t = 0.', 'Para la dirección, el número de z cambia de signo al pasar al otro lado.'], '(2, 1, 0) + t(1, −1, 1)'],
    ], 'Con k = 2 hay infinitas mezclas: (2, 1, 0) + t(1, −1, 1).', 'Un parámetro se resuelve donde anula un pivote; las columnas sin pivote dan la familia de soluciones.');

  reto('sistemas-4', ['lin-6'], 3, 'Los dos senderos del parque', 'Los valores especiales de k y la geometría de cada caso',
    'Dos senderos de un parque siguen las rectas $x + ky = 3$ y $kx + 9y = 9$, donde $k$ depende del diseño. Hay que saber para qué $k$ los senderos se cruzan en un punto, nunca se tocan o son el mismo, y cómo ajustar otros senderos para que queden paralelos.', [
      ['La recta de los k', 'Escalona con k indicada: el segundo pivote es 9 − k², y se anula en dos valores.', 'ls-recta-de-k',
        'El sistema es $x + ky = 3$, $kx + 9y = 9$. Arrastra qué pasa en los dos valores especiales de $k$ y en cualquier otro.',
        { q: 'x + ky = 3     y     kx + 9y = 9', E: [[1, [0, 1, 0], 3], [[0, 1, 0], 9, 9]], kN: -3, kI: 3, otro: 0, extra: ['dos', 'una'],
          mira: ['Con k = −3 quedan x − 3y = 3 y −3x + 9y = 9: compara inclinaciones y términos.', 'Con k = 3 quedan x + 3y = 3 y 3x + 9y = 9: ¿es la segunda la primera por 3?', 'Para los demás k, 9 − k² no es cero: las rectas se cortan.'],
          trampas: { '0:infinitas': 'Con k = −3, −3x + 9y = 9 es x − 3y = −3, no x − 3y = 3: paralelas distintas.', '1:ninguna': 'Con k = 3 la segunda ecuación es la primera por 3: es el mismo sendero.' },
          ok: '$F_2 - kF_1 = (0,\\; 9 - k^2 \\mid 9 - 3k)$: en $k = 3$ todo es cero; en $k = -3$ queda $(0\\,0 \\mid 18)$.' },
        'En $k = 3$ la fila es $(0\\,0 \\mid 0)$: infinitas. En $k = -3$ es $(0\\,0 \\mid 18)$: ninguna. En los demás $k$ hay dos pivotes: una.',
        ['Calcula F₂ − k·F₁ dejando k como letra.', 'Revisa la columna b en los dos k que anulan 9 − k².'], 'k = −3: ninguna; k = 3: infinitas; otro: una'],
      ['Senderos paralelos', 'Paralelas es filas de A proporcionales: la y se multiplica por lo mismo que la x.', 'ls-gira-paralela',
        'Ajusta $k$ para que el segundo sendero quede **paralelo** al primero, y suelta. Puedes fallar **una** vez.', { tiros: [
          { q: '$x + 2y = 1$ y $4x + ky = 3$. ¿Qué $k$ las deja paralelas?', a1: 1, b1: 2, c1: 1, a2: 4, c2: 3, k: 8 },
          { q: '$x + 3y = 6$ y $2x + ky = 5$. ¿Qué $k$ las deja paralelas?', a1: 1, b1: 3, c1: 6, a2: 2, c2: 5, k: 6 },
          { q: '$x + 4y = 4$ y $3x + ky = 2$. ¿Qué $k$ las deja paralelas?', a1: 1, b1: 4, c1: 4, a2: 3, c2: 2, k: 12 }] },
        '$1 \\cdot k = 2 \\cdot 4$: $k = 8$. $k = 3 \\cdot 2 = 6$. $k = 4 \\cdot 3 = 12$. En los tres casos la b no sigue la proporción: paralelas distintas.',
        ['La x se multiplicó por a₂: la y tiene que multiplicarse por lo mismo.', 'k = b₁ · a₂.'], 'k = 8, 6 y 12'],
      ['Tres caminos, tres planos', 'En el espacio pasa lo mismo: los rangos dicen si los planos comparten un punto, una recta o nada.', 'ls-rango-geometria',
        'Tres diseños de una estructura con tres planos cada uno. Arrastra bajo cada escena el rango de $A$ y el de $[A \\mid b]$.',
        { orden: ['tunel', 'punto', 'recta'], extra: ['3 y 2', '1 y 2'], ok: 'Sin punto común: 2 y 3. Un punto: 3 y 3. Una recta: 2 y 2.' },
        'El túnel no tiene punto común: $[A \\mid b]$ tiene un pivote más, 2 y 3. Un punto: 3 y 3. Una recta común: 2 y 2.',
        ['Primero decide cuántas soluciones tiene cada escena.', 'Ninguna: rangos distintos. Una: los dos iguales a 3. Infinitas: iguales y menores que 3.'], 'túnel 2 y 3, punto 3 y 3, recta 2 y 2'],
    ], 'k = −3: nunca se tocan; k = 3: el mismo sendero; cualquier otro k: se cruzan en un punto.', 'Donde un pivote depende de k, ahí cambia el caso; la columna b decide entre ninguna e infinitas.');
}
