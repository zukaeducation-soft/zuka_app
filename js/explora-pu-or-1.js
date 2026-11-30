// Preuniversitario · pu-or-1 «Orden en línea» (Explora, escena «fichas»). Los ejemplos no son los de los ejercicios.
{
  const fila = (n, y = 100) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * (n > 4 ? 66 : 78), y, w: n > 4 ? 62 : 72, et: String(i + 1) }));
  const pistas = (...l) => K => l.map((t, i) => K.t(170, 20 + i * 18, t, 's')).join('');

  // Una fila de puestos: la gente camina desde la banca hasta el suyo.
  const filaGente = (v, K, gente, n, titulo, mal) => {
    const W = 330 / n, P = Array.from({ length: n }, (_, i) => [5 + W * (i + 0.5), 136]);
    let h = K.t(170, 20, titulo || '', mal ? 'tf' : 'ta') + P.map(([x], i) => `<rect class="xf fn d" x="${x - W / 2 + 3}" y="102" width="${W - 6}" height="68" rx="10"/>` + K.t(x, 188, i + 1, 's tm')).join('');
    gente.forEach(([k, nombre, tono], i) => {
      const [x, y] = VV.camino(v[k], [P[0][0] + W * i, 62], P);
      h += VV.persona(x, y, nombre, tono);
    });
    return h;
  };
  const vFirmes = (v, K) => filaGente(v, K, [['a', 'Ana', 'fa'], ['l', 'Leo', 'fg'], ['m', 'Mar', 'ff'], ['p', 'Pol', 'fo']], 4, v.t);
  const vBloque = (v, K) => {
    const gente = [['e', 'Eva', 'fa'], ['f', 'Flor', 'fa'], ['g', 'Gus', 'fg'], ['h', 'Hugo', 'ff'], ['i', 'Inés', 'fo']];
    const W = 66, P = [0, 1, 2, 3, 4].map(i => [5 + W * (i + 0.5), 136]), E = VV.camino(v.e, [P[0][0], 62], P), F = VV.camino(v.f, [P[1][0], 62], P);
    return filaGente(v, K, gente, 5, v.t) + K.pl([[E[0], E[1] + 30], [E[0], E[1] + 36], [F[0], F[1] + 36], [F[0], F[1] + 30]], 'la gr');
  };
  const vPrueba = (v, K) => filaGente(v, K, [['s', 'Sol', 'fa'], ['t', 'Tito', 'fg'], ['l', 'Leo', 'ff'], ['a', 'Ana', 'ff']], 4, v.p, v.mal) + K.f(v.mal, K.t(170, 214, 'se separan: ese camino no sirve', 's tf'));
  xpLec('pu-or-1', [
    ['Dibuja la fila',
      xpMira('dibujo', 'Empecemos por la idea: las pistas de orden se **dibujan**, no se memorizan.', { dib: vFirmes, v: { a: -1, l: -1, m: -1, p: -1, t: '' }, alto: 196 }, [
        ['Cuatro personas hacen fila. Dibujamos cuatro casillas: la 1 es la primera.', {}],
        ['Primero las pistas firmes, las que dicen un puesto exacto: «Mar es la tercera».', { t: 'Mar es la tercera', m: 2 }],
        ['«Leo está justo detrás de Mar»: justo detrás es la casilla siguiente.', { t: 'Leo está justo detrás de Mar', l: 3 }],
        ['Quedan Ana y Pol. «Ana está antes que Pol»: antes no quiere decir pegada, solo más adelante.', { t: 'Ana está antes que Pol', a: 0 }],
        ['Y Pol ocupa el único lugar libre. La fila quedó armada.', { p: 1, t: 'Ana · Pol · Mar · Leo' }],
      ], 'Dibuja casillas numeradas y pon primero las pistas que dicen un puesto exacto.'),
      xpHaz('fichas', 'Ordena cuatro libros en el estante con estas pistas.', { slots: fila(4, 112), fichas: ['rojo', 'azul', 'verde', 'negro'], meta: ['verde', 'rojo', 'azul', 'negro'], alto: 158,
        fondo: pistas('El verde va en el puesto 1.', 'El negro es el último de la derecha.', 'El rojo está antes que el azul.'), pista: 'Empieza por el verde y el negro: dicen un puesto exacto.' }, 'Con el verde y el negro fijos, solo el rojo puede ir antes que el azul.')],
    ['Bloques que viajan juntos',
      xpMira('dibujo', 'Segunda idea: lo que va **pegado** viaja como un bloque.', { dib: vBloque, v: { e: -1, f: -1, g: -1, h: -1, i: -1, t: '' }, alto: 196 }, [
        ['Cinco puestos. «Flor está justo después de Eva»: son un bloque, Eva-Flor.', { t: 'bloque Eva–Flor' }],
        ['«Gus está en el centro.» El bloque no cabe partido: va antes o después de Gus.', { t: 'Gus está en el centro', g: 2 }],
        ['Probamos el bloque a la izquierda.', { e: 0, f: 1 }],
        ['Pero falta otra pista: «Hugo es el primero». Choca. El bloque debe ir a la derecha.', { t: 'Hugo es el primero', h: 0, e: 3, f: 4 }],
        ['Inés toma el lugar que queda: la segunda.', { i: 1 }],
      ], 'Junta en un bloque lo que va pegado y busca dónde cabe entero.'),
      xpHaz('fichas', 'Cinco camisetas cuelgan en fila. Cuélgalas con las pistas.', { slots: fila(5, 130), fichas: ['A', 'B', 'C', 'D', 'E'], meta: ['E', 'C', 'A', 'B', 'D'], alto: 176,
        fondo: pistas('C es la segunda.', 'B va justo después de A.', 'D es la última.', 'E está antes que A.'), pista: 'Con C en el 2 y D en el 5, ¿dónde cabe entero el bloque A-B?' }, 'Con C en el 2 y D en el 5, el bloque A-B solo cabe en 3-4, y E queda de primera.')],
    ['Probar y descartar',
      xpMira('dibujo', 'Tercera idea: si quedan dos caminos, se **prueba** cada uno hasta que uno choque.', { dib: vPrueba, v: { s: -1, t: -1, l: -1, a: -1, p: '', mal: 0 }, alto: 222 }, [
        ['Sol es la primera, Leo va justo delante de Ana, y Tito no es el último.', { s: 0, p: 'Tito no es el último', mal: 0 }],
        ['Tito puede ser el segundo o el tercero. Probemos el tercero.', { t: 2 }],
        ['Leo y Ana quedarían en 2 y 4, separados por Tito. Choca: ese camino se borra.', { l: 1, a: 3, p: 'Leo y Ana deben ir pegados', mal: 1 }],
        ['Entonces Tito es el segundo, y Leo con Ana quedan al final. Todo cumple.', { t: 1, l: 2, a: 3, p: 'Sol · Tito · Leo · Ana', mal: 0 }],
      ], 'Con dos posibilidades, supón una; si choca con una pista, la otra es la verdadera.'),
      xpHaz('fichas', 'Cuatro carros están parqueados del 1 al 4. Ubícalos.', { slots: fila(4, 112), fichas: ['rojo', 'gris', 'blanco', 'negro'], meta: ['blanco', 'negro', 'gris', 'rojo'], alto: 158,
        fondo: pistas('El blanco está justo a la izquierda del negro.', 'El gris no está en una punta.', 'El rojo no está en el 1.'), pista: 'Prueba el bloque blanco-negro en 1-2, en 2-3 y en 3-4.' }, 'En 2-3 el gris caería en una punta; en 3-4 el rojo caería en el 1. Solo queda 1-2.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una línea de metro tiene cinco estaciones. Ponlas en orden con las pistas.', { slots: fila(5, 130), fichas: ['Sol', 'Río', 'Faro', 'Luna', 'Prado'], meta: ['Sol', 'Prado', 'Río', 'Faro', 'Luna'], alto: 176,
        fondo: pistas('Río queda en el centro.', 'Prado está justo antes de Río.', 'Luna es la última.', 'Sol está antes que Faro.'), pista: 'Pon primero Río y Luna, que dicen un puesto exacto.' }, 'Fijas Río y Luna, pegas Prado a Río, y los dos puestos que quedan los decide «Sol antes que Faro».')],
  ], 'Casillas numeradas, pistas firmes primero, bloques pegados y probar hasta que un camino choque.');
}
