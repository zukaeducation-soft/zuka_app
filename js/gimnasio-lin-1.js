// Álgebra Lineal · gimnasio del mundo 1 «Vectores en ℝⁿ» (spec 2026-12-07-curso-algebra-lineal): dos retos de Fuerza y dos de
// Élite, con los juegos de escena de js/games/lin-escena-1.js a -3.js y datos nuevos (ninguno repite un ejercicio de las lecciones
// ni de la evaluación). Va después de gimnasio.js.
{
  // Un paso: [título, entrenador, juego, enunciado, datos, explicación, [ayuda, ayuda], nota].
  const reto = (id, after, level, title, strategy, problem, steps, answer, wrap) => GYM_RETOS.push({ id: `gym-lin-${id}`, after, level,
    title, strategy, problem, answer, wrap,
    steps: steps.map(([t, coach, game, q, params, explain, hints, note]) => ({ title: t, coach, ex: play(game, q, params, explain, { hint: hints[0] }), hints, note })) });

  // ------------------------------------------------------------------------------------------- Fuerza
  reto('vectores-1', ['lin-1'], 2, 'El gancho de la bodega', 'Primero la combinación, después el recorrido',
    'En una bodega, un gancho se mueve por dos rieles: cada tramo del riel 1 lo desplaza $(1, 1)$ y cada tramo del riel 2, $(-1, 2)$. Hay que dejar una caja en $(1, 4)$. ¿Cuántos tramos de cada riel?', [
      ['Los tramos de cada riel', 'Llegar a un punto con dos vectores es una combinación lineal: busca el nudo de la rejilla inclinada.', 'lv-rejilla-oblicua',
        'Cada tramo del riel 1 es $\\mathbf{v}_1 = (1, 1)$ y cada tramo del riel 2 es $\\mathbf{v}_2 = (-1, 2)$. Lleva el gancho al punto $\\mathbf{b} = (1, 4)$.',
        { v1: [1, 1], v2: [-1, 2], b: [1, 4], ini: [-1, 1], ok: '$2\\mathbf{v}_1 + 1\\mathbf{v}_2 = (2, 2) + (-1, 2) = (1, 4)$.' },
        'Se busca $c_1(1, 1) + c_2(-1, 2) = (1, 4)$: $c_1 - c_2 = 1$ y $c_1 + 2c_2 = 4$. Restando, $3c_2 = 3$, así que $c_2 = 1$ y $c_1 = 2$.',
        ['Plantea las dos ecuaciones, una por componente, y réstalas para que se vaya c₁.', 'La segunda componente sube 1 por tramo del riel 1 y 2 por tramo del riel 2.'], 'c₁ = 2, c₂ = 1'],
      ['El recorrido, punta con cola', 'Ahora sigue el gancho: primero los dos tramos del riel 1 juntos, después el del riel 2.', 'lv-punta-cola',
        'Los dos tramos del riel 1 suman $\\mathbf{u} = (2, 2)$ y el tramo del riel 2 es $\\mathbf{v} = (-1, 2)$. Arrastra el punto **adonde termina** el gancho.',
        { u: [2, 2], v: [-1, 2], ini: [-4, -3], ok: 'Punta con cola: $(2, 2) + (-1, 2) = (1, 4)$, justo donde va la caja.' },
        'Se pone la cola de $\\mathbf{v}$ en la punta de $\\mathbf{u}$: $(2 - 1, 2 + 2) = (1, 4)$.',
        ['Suma componente con componente: las x por un lado y las y por otro.', 'Desde (2, 2), un paso a la izquierda y dos hacia arriba.'], 'el gancho termina en (1, 4)'],
    ], '2 tramos del riel 1 y 1 tramo del riel 2: el gancho termina en (1, 4).', 'Una combinación lineal dice cuántas veces se usa cada vector; sumarlos punta con cola confirma adónde se llega.');

  reto('vectores-2', ['lin-2'], 2, 'La antena y el globo', 'La distancia es la norma de la diferencia',
    'Dos casas están en $A = (-2, -2)$ y $B = (4, -2)$ (en decenas de metros). Se pone una antena a 5 de cada una, y en otro sitio un globo atado al suelo con una cuerda tensa de 9 m. ¿Dónde va la antena y a qué altura vuela el globo?', [
      ['La antena, igual de lejos de las dos', 'Estar a la misma distancia de A y de B pone la antena sobre la recta del medio; la altura completa el 5.', 'lv-equidista',
        'Las casas están en $A = (-2, -2)$ y $B = (4, -2)$. Arrastra la antena **P** a un punto que quede a **5** de las dos.',
        { A: [-2, -2], B: [4, -2], d: 5, sol: [1, 2], ini: [-5, 3], ok: 'Desde $(1, 2)$: $P - A = (3, 4)$ y $P - B = (-3, 4)$, las dos de largo 5.' },
        'La mitad entre A y B es $x = 1$; ahí $\\|P - A\\|^2 = 3^2 + (y + 2)^2 = 25$, así que $y + 2 = 4$ e $y = 2$.',
        ['A y B están a la misma altura: el punto que equidista está en la vertical del medio.', 'Desde el medio hay 3 de ancho hasta cada casa; ¿cuánto de alto completa 5?'], 'P = (1, 2)'],
      ['El globo y su cuerda', 'La cuerda va del origen al globo: su largo es la norma del vector posición, ahora en tres dimensiones.', 'lv-dron-altura',
        'El globo está 4 m al este y 4 m al norte del ancla, con la cuerda **tensa de 9 m**: su posición es $(4, 4, z)$. Súbelo o bájalo hasta su **altura**.',
        { xy: [4, 4], L: 9, zmax: 8, ini: 2, ok: '$\\sqrt{16 + 16 + 49} = \\sqrt{81} = 9$: el globo vuela a 7 m.' },
        '$4^2 + 4^2 + z^2 = 81$, así que $z^2 = 49$ y $z = 7$.',
        ['Eleva al cuadrado: la suma de los tres cuadrados tiene que dar 81.', '16 + 16 = 32; ¿qué cuadrado le falta para 81?'], 'z = 7'],
    ], 'La antena va en (1, 2) y el globo vuela a 7 m.', 'Distancias y largos salen de la misma cuenta: la raíz de la suma de los cuadrados.');

  // -------------------------------------------------------------------------------------------- Élite
  reto('vectores-3', ['lin-3'], 3, 'El techo inclinado del galpón', 'Todo sale de la normal',
    'El techo plano de un galpón pasa por $(0, 0, 4)$ con normal $\\mathbf{n} = (2, 1, 2)$. Hay que cortar un poste que llegue al techo, saber a qué distancia del techo queda un detector y orientar una claraboya perpendicular a dos vigas.', [
      ['El poste que toca el techo', 'Un punto está en el plano si el vector que lo une con P es perpendicular a la normal.', 'lv-poste-techo',
        'El techo pasa por $P = (0, 0, 4)$ con normal $\\mathbf{n} = (2, 1, 2)$. Un poste vertical sale de $(1, 2, 0)$. Sube $Q$ hasta que **toque el techo**.',
        { P: [0, 0, 4], n: [2, 1, 2], ab: [1, 2], zmax: 6, ini: 5, ok: '$\\mathbf{n} \\cdot (Q - P) = (2, 1, 2) \\cdot (1, 2, -2) = 2 + 2 - 4 = 0$.' },
        '$2 \\cdot 1 + 1 \\cdot 2 + 2(z - 4) = 0$ da $2z = 4$ y $z = 2$. El techo es $2x + y + 2z = 8$.',
        ['Escribe n·(Q − P) con z como incógnita.', 'Las dos primeras componentes ya aportan 4; la tercera tiene que restar 4.'], 'el poste mide 2'],
      ['El detector y el techo', 'La distancia a un plano se mide sobre la normal: cuánto le sobra a n·Q, dividido entre el largo de n.', 'lv-distancia-plano',
        'Un detector está en $Q = (3, 4, 5)$ y el techo es $2x + y + 2z = 8$. Arrastra $|\\mathbf{n} \\cdot Q - d|$, la norma de $\\mathbf{n}$ y la **distancia**.',
        { n: [2, 1, 2], d: 8, Q: [3, 4, 5], metas: ['12', '3', '4'], fichas: ['12', '3', '4', '20', '9', '4/3', '20/3'],
          mira: ['n·Q = 2·3 + 4 + 2·5; réstale d = 8 y toma el valor absoluto.', 'La norma de n = (2, 1, 2) es la raíz de 4 + 1 + 4.', 'La distancia es el primer número dividido entre el segundo.'],
          trampas: { '0:20': '20 es n·Q, pero falta restar d = 8.', '1:9': '9 es ‖n‖²: falta la raíz.', '2:4/3': 'Dividiste entre ‖n‖² = 9: se divide entre ‖n‖ = 3.', '2:20/3': 'Ese 20 es n·Q sin restar d.' },
          ok: 'El detector queda a $\\tfrac{|20 - 8|}{3} = 4$ del techo.' },
        '$\\mathbf{n} \\cdot Q = 6 + 4 + 10 = 20$, $|20 - 8| = 12$, $\\|\\mathbf{n}\\| = 3$ y la distancia es $\\tfrac{12}{3} = 4$.',
        ['El plano no pasa por el origen: a n·Q hay que restarle d.', 'Se divide entre el largo de n, no entre su cuadrado.'], 'distancia 4'],
      ['La claraboya', 'Un vector perpendicular a dos vigas sale del producto cruz; revísalo con el producto punto.', 'lv-cruz-componentes',
        'En otro galpón, dos vigas siguen $\\mathbf{u} = (2, 0, 1)$ y $\\mathbf{v} = (1, 3, 0)$. La claraboya apunta en la dirección $\\mathbf{u} \\times \\mathbf{v}$. Arrastra sus componentes.',
        { u: [2, 0, 1], v: [1, 3, 0], metas: ['−3', '1', '6'], fichas: ['−3', '1', '6', '3', '−1', '−6'],
          mira: ['Primera componente: u₂v₃ − u₃v₂ = 0·0 − 1·3.', 'Segunda componente: u₃v₁ − u₁v₃ = 1·1 − 2·0.', 'Tercera componente: u₁v₂ − u₂v₁ = 2·3 − 0·1.'],
          trampas: { '0:3': 'La primera es u₂v₃ − u₃v₂ = 0 − 3: restaste al revés.', '1:−1': 'La segunda es u₃v₁ − u₁v₃ = 1 − 0: ojo con el orden.', '2:−6': 'La tercera es u₁v₂ − u₂v₁ = 6 − 0: restaste al revés.' },
          ok: '$\\mathbf{u} \\times \\mathbf{v} = (-3, 1, 6)$, perpendicular a las dos vigas.' },
        '$\\mathbf{u} \\times \\mathbf{v} = (0 \\cdot 0 - 1 \\cdot 3,\\; 1 \\cdot 1 - 2 \\cdot 0,\\; 2 \\cdot 3 - 0 \\cdot 1) = (-3, 1, 6)$; y $\\mathbf{u} \\cdot (-3, 1, 6) = -6 + 6 = 0$, $\\mathbf{v} \\cdot (-3, 1, 6) = -3 + 3 = 0$.',
        ['Cada componente tapa su propia letra y cruza las otras dos.', 'Comprueba al final que el producto punto con u y con v dé 0.'], 'u × v = (−3, 1, 6)'],
    ], 'El poste mide 2 m, el detector está a 4 del techo y la claraboya apunta en (−3, 1, 6).', 'La normal describe el plano, mide distancias a él, y el producto cruz la fabrica a partir de dos direcciones.');

  reto('vectores-4', ['lin-3'], 3, 'La vela y el viento', 'Partir un vector en dos piezas perpendiculares',
    'Un viento $\\mathbf{u} = (1, 8)$ sopla sobre una vela orientada como $\\mathbf{v} = (2, 1)$. Hay que saber qué parte empuja a lo largo de la vela, dónde cae la sombra de una cuerda sobre la botavara y cómo poner una banderola a 45° del mástil.', [
      ['A lo largo y de lado', 'La parte a lo largo es la proyección; la de lado es lo que sobra, y queda perpendicular.', 'lv-componente-ortogonal',
        'El viento es $\\mathbf{u} = (1, 8)$ y la vela sigue $\\mathbf{v} = (2, 1)$. Arrastra las componentes de $\\mathbf{p}$ (a lo largo de la vela) y de $\\mathbf{z}$ (perpendicular).',
        { u: [1, 8], v: [2, 1], metas: ['4', '2', '−3', '6'], fichas: ['4', '2', '−3', '6', '10', '3', '−6'],
          mira: ['p = (u·v / v·v)·v: aquí u·v = 10 y v·v = 5.', 'La segunda componente de p es el cociente por 1.', 'z = u − p: 1 menos la primera de p.', 'La segunda de z es 8 menos la segunda de p.'],
          trampas: { '0:10': '10 es u·v: falta dividir entre v·v = 5 y multiplicar por v.', '2:3': 'Restaste al revés: z = u − p, así que es 1 − 4.', '3:−6': 'Restaste al revés: es 8 − 2.' },
          ok: '$\\mathbf{u} = (4, 2) + (-3, 6)$ y $(-3, 6) \\cdot (2, 1) = 0$.' },
        '$\\tfrac{\\mathbf{u} \\cdot \\mathbf{v}}{\\mathbf{v} \\cdot \\mathbf{v}} = \\tfrac{2 + 8}{5} = 2$, así que $\\mathbf{p} = (4, 2)$ y $\\mathbf{z} = (1, 8) - (4, 2) = (-3, 6)$.',
        ['Primero el cociente u·v / v·v; luego multiplica v por él.', 'La parte de lado es u menos la proyección.'], 'p = (4, 2), z = (−3, 6)'],
      ['La sombra de la cuerda', 'La sombra cae en ángulo recto sobre la botavara, no en vertical.', 'lv-sombra-proyeccion',
        'Una cuerda va del origen a $\\mathbf{u} = (5, 5)$ y la botavara sigue $\\mathbf{v} = (3, 1)$. Desliza el pie de la **proyección** de la cuerda sobre la botavara.',
        { u: [5, 5], v: [3, 1], tmin: -1, tmax: 3, ini: 1, ok: 'La proyección es $\\tfrac{20}{10}(3, 1) = (6, 2)$ y $(5, 5) - (6, 2) = (-1, 3)$ es perpendicular a $(3, 1)$.' },
        '$t = \\tfrac{15 + 5}{9 + 1} = 2$, así que la proyección es $(6, 2)$; comprobación: $(-1, 3) \\cdot (3, 1) = 0$.',
        ['Calcula u·v y v·v y divide.', 'El segmento de la punta de la cuerda al pie debe formar ángulo recto con la botavara.'], 't = 2, sombra (6, 2)'],
      ['La banderola a 45°', 'El ángulo sale del producto punto: a 45°, el coseno es 1/√2.', 'lv-angulo-panel',
        'El mástil sigue $\\mathbf{u} = (1, 3)$. La banderola $\\mathbf{w}$ debe formar con él un ángulo de **45°**. Arrastra su punta.',
        { u: [1, 3], sol: [-1, 2], ini: [4, 1], ok: '$\\cos\\theta = \\tfrac{5}{\\sqrt{10}\\,\\sqrt{5}} = \\tfrac{1}{\\sqrt{2}}$: 45°.' },
        'Con $\\mathbf{w} = (-1, 2)$: $\\mathbf{u} \\cdot \\mathbf{w} = -1 + 6 = 5$, $\\|\\mathbf{u}\\| = \\sqrt{10}$, $\\|\\mathbf{w}\\| = \\sqrt{5}$ y $\\cos\\theta = \\tfrac{5}{\\sqrt{50}} = \\tfrac{1}{\\sqrt{2}}$. También sirve $(2, 1)$.',
        ['Prueba con vectores cortos y calcula el coseno.', 'Gira u un octavo de vuelta: (1, 3) girado da una dirección como (−1, 2).'], 'w = (−1, 2)'],
    ], 'p = (4, 2) y z = (−3, 6); la sombra de la cuerda es (6, 2); la banderola va como (−1, 2).', 'Proyectar es quedarse con la parte paralela; lo que sobra es perpendicular, y el producto punto mide el ángulo.');
}
