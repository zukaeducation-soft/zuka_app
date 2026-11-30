// Preicfes · Ciencias Naturales, mundo 10 «Ondas, Luz y Sonido» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Onda con n vueltas, amplitud A y fase g; un corcho en x = 170.
  const onda = (v, K) => { const y = x => 80 - v.A * Math.sin(2 * Math.PI * (v.n * (x - 24) / 292 - v.g)); return K.l(24, 80, 316, 80, 'lm') + K.pl(Array.from({ length: 121 }, (_, i) => { const x = 24 + 292 * i / 120; return [x, y(x)]; }), 'la gr') + K.f(v.k, K.c(170, y(170), 8, 'ff')) + K.t(170, 160, v.t, 'ta'); };
  // Espejo: llega a g de la normal y sale a s.
  const espejo = (v, K) => { const c = [170, 140]; return K.l(40, 140, 300, 140, 'gr') + K.f(v.nn, K.l(170, 20, 170, 140, 'lm d') + K.t(178, 26, 'normal', 's tm', 'start')) + K.l(...K.at(...c, 110, 90 + v.g), ...c, 'la gr') + K.f(v.s, K.l(...c, ...K.at(...c, 110, 90 - v.g), 'lg gr')) + K.t(170, 170, v.t, 'ta'); };
  // Aire arriba, agua abajo: entra a g, sale a r.
  const agua = (v, K) => { const c = [170, 90]; return K.r(20, 90, 300, 86, 'fa', 0) + K.l(170, 14, 170, 172, 'lm d') + K.l(...K.at(...c, 84, 90 + v.g), ...c, 'gr') + K.f(v.s, K.l(...c, ...K.at(...c, 84, 270 + v.r), 'lg gr')) + K.t(30, 24, 'aire', 's tm', 'start') + K.t(30, 168, 'agua', 's tm', 'start') + K.t(170, 196, v.t, 'ta'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  // Sonido en el aire sobre una regla de 4 m (70 por metro): r rapidez, a/f frecuencia, m/l longitud, g avance, u mismo medio.
  const regla = (v, K) => {
    const L = v.l * 70, uno = x => Math.round(x * 10) / 10;
    const x0 = 40 + L * ((((0.25 + v.g) % 1) + 1) % 1);
    let h = `<g class="xv-vibra">${K.c(24, 80, 11, 'ff')}</g>` + VV.onda(40, 80, 280, 26, L, v.g, 'la gr') + VV.punto(180, 80 - 26 * Math.sin(2 * Math.PI * (140 / L - v.g)), 'fA', 5);
    h += K.l(40, 124, 320, 124, 'lm') + [0, 1, 2, 3, 4].map(k => K.l(40 + 70 * k, 118, 40 + 70 * k, 130, 'lm') + K.t(40 + 70 * k, 144, `${k} m`, 's tm')).join('');
    h += K.f(v.r, VV.flecha(40, 20, 132, 20, 'la gr', { fluye: true }) + K.t(142, 25, 'rapidez', 's ta', 'start'));
    h += K.f(v.m, K.l(x0, 46, x0 + L, 46, 'lg') + K.l(x0, 41, x0, 52, 'lg') + K.l(x0 + L, 41, x0 + L, 52, 'lg') + K.t(x0 + L / 2, 40, `${uno(v.l)} m`, 's tg'));
    h += K.f(v.r, VV.chip(62, 172, '340 m/s', 'fa') + K.t(112, 177, '=', 'b')) + K.f(v.m, VV.chip(160, 172, `${uno(v.l)} m`, 'fg') + K.t(208, 177, '×', 'b')) +
      K.f(v.a, VV.chip(262, 172, `${Math.round(340 / v.l)} Hz`, 'ff'));
    return h + K.f(v.u, VV.chip(170, 210, 'mismo medio, misma rapidez', 'fa'));
  };
  // El eco: el pulso sale (t de 0 a 0.5), rebota en la pared y vuelve (hasta 1).
  const eco = (v, K) => {
    const ida = v.t <= 0.5, px = ida ? 58 + 456 * v.t : 286 - 456 * (v.t - 0.5);
    let h = VV.suelo(130, 14, 326) + K.c(34, 78, 10, 'fa') + K.l(34, 88, 34, 112) + K.l(34, 112, 24, 129) + K.l(34, 112, 44, 129) + K.l(34, 96, 48, 92) +
      K.r(300, 36, 24, 94, 'fc', 3) + [54, 74, 94, 114].map(y => K.l(300, y, 324, y, 'ls')).join('');
    if (v.t > 0.01) h += [12, 20, 28].map(r => (ida ? K.arc(px - 14, 98, r, -38, 38, 'la gr') : K.arc(px + 14, 98, r, 142, 218, 'lg gr'))).join('');
    h += K.t(170, 20, `t = ${(Math.round(v.t * 10) / 10).toFixed(1)} s`, 'b ta');
    h += K.f(v.r, VV.flecha(62, 50, 290, 50, 'la gr', { fluye: true }) + VV.flecha(290, 66, 62, 66, 'lg gr', { fluye: true }) + K.t(170, 154, 'recorrido: 340 m', 'tg'));
    h += K.f(v.i, K.t(176, 43, 'ida', 's ta') + K.t(176, 83, 'vuelta', 's tg'));
    h += K.f(v.d, K.cota(34, 168, 300, 168, 'distancia a la pared: 170 m', 'ta'));
    return h + K.f(v.b, VV.onda(44, 212, 96, 3, 24, v.b, 'la') + K.p([[66, 202], [118, 202], [106, 214], [78, 214]], 'fa') + K.l(92, 202, 92, 193) +
      [10, 19].map(r => K.arc(92, 216, r, 230, 310, 'lg gr')).join('') + K.t(92, 253, 'barcos', 's tm') +
      `<g class="xv-flota">${K.p([[240, 214], [214, 202], [224, 214], [218, 222], [234, 218]], 'fc') + K.p([[240, 214], [266, 202], [256, 214], [262, 222], [246, 218]], 'fc') + K.c(240, 215, 7, 'fc')}</g>` +
      [14, 22].map(r => K.arc(266, 218, r, -35, 35, 'lg gr')).join('') + K.t(246, 253, 'murciélagos', 's tm'));
  };

  xpLec('icf-cn-ondas-1', [
    ['Viaja la energía',
      xpMira('dibujo', 'Empecemos por la idea: la onda **viaja**; la materia **vibra** y se queda.', { dib: onda, v: { n: 3, A: 34, g: 0, k: 0, t: '' }, alto: 172 }, [
        ['Una onda avanza por el agua.', { g: 1 }],
        ['Hay un corcho flotando.', { k: 1 }],
        ['Cuando pasa la cresta, sube.', { g: 1.25, t: 'sube y baja' }],
        ['Después baja, en el mismo sitio.', { g: 1.75 }],
        ['Lo que avanzó fue la energía.', { t: 'viaja la energía' }],
      ], 'Viaja la energía, no la materia.'),
      xpHaz('hoja', 'En un estadio, la gente hace «la ola» sin moverse de su puesto. Subraya lo que viaja.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Las personas'], ['El movimiento que pasa de uno a otro'], ['Las sillas']], pista: '¿Alguien cambia de puesto?' }, 'La perturbación pasa; cada quien se queda.')],
    ['Medir una onda',
      xpMira('dibujo', 'Segunda idea: **amplitud**, **longitud** y **frecuencia** son medidas distintas.', { dib: onda, v: { n: 2, A: 20, g: 0, k: 0, t: '' }, alto: 172 }, [
        ['De cresta a cresta: la longitud de onda.', { t: 'longitud: cresta a cresta' }],
        ['Si crece la altura, crece la amplitud.', { A: 46, t: 'más amplitud: más fuerte' }],
        ['Si hay más crestas, la longitud es menor.', { A: 30, n: 5, t: 'menos longitud' }],
        ['La frecuencia cuenta vibraciones por segundo.', { t: 'frecuencia en hertz' }],
        ['El periodo es lo que tarda una.', {}, '$T = \\tfrac{1}{f}$'],
      ], 'Altura, distancia y cuántas por segundo.'),
      xpHaz('fichas', 'Un punto vibra 30 veces en 6 s. Pon la frecuencia (Hz) y el periodo (s).', { slots: fila('frecuencia', 'periodo'), fichas: ['5', '0.2', '6', '30', '2'], meta: ['5', '0.2'], alto: 96, pista: 'Divide las vibraciones entre los segundos.' }, '$30 \\div 6 = 5$ Hz y $1 \\div 5 = 0.2$ s.')],
    ['La rapidez',
      xpMira('dibujo', 'Tercera idea: **rapidez = longitud por frecuencia**, y la pone el **medio**.', { dib: regla, v: { r: 0, a: 0, f: 170, m: 0, l: 2, g: 0, u: 0 }, alto: 230 }, [
        ['En el aire el sonido va a 340.', { r: 1, g: 1 }],
        ['Con 170 vibraciones por segundo…', { a: 1, g: 2 }],
        ['…cada onda mide dos metros.', { m: 1, g: 3 }, '$2 \\cdot 170 = 340$'],
        ['Con el doble de frecuencia mediría uno.', { f: 340, l: 1, g: 4 }, '$1 \\cdot 340 = 340$'],
        ['La rapidez no cambió: el medio es el mismo.', { u: 1, g: 5 }],
      ], 'Si una sube, la otra baja.'),
      xpHaz('fichas', 'Una ola viaja a 6 m/s con longitud de 3 m. Pon la frecuencia, y la longitud si la frecuencia sube a 6 Hz.', { slots: fila('frecuencia', 'nueva longitud'), fichas: ['2', '1', '18', '3', '6'], meta: ['2', '1'], alto: 96, pista: 'El producto debe dar 6.' }, '$3 \\cdot 2 = 6$ y $1 \\cdot 6 = 6$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'En el mismo aire, un pito agudo y un tambor grave. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['El pito llega primero'], ['El tambor llega primero'], ['Llegan a la vez, si suenan juntos y a igual distancia']], pista: '¿Quién pone la rapidez?' }, 'El medio pone la rapidez: es la misma.')],
  ], 'Energía, medidas y rapidez.');

  xpLec('icf-cn-ondas-2', [
    ['Rebotar',
      xpMira('dibujo', 'Empecemos por la idea: en la **reflexión** sale con el **mismo ángulo**.', { dib: espejo, v: { g: 30, nn: 0, s: 0, t: '' }, alto: 180 }, [
        ['Un rayo llega a un espejo.', {}],
        ['La normal es perpendicular al espejo.', { nn: 1 }],
        ['Sale al otro lado, con el mismo ángulo.', { s: 1, t: '30° y 30°' }],
        ['Si llega más inclinado, sale más inclinado.', { g: 60, t: '60° y 60°' }],
        ['Los ángulos se miden desde la normal.', {}],
      ], 'El ángulo que llega es igual al que sale.'),
      xpHaz('fichas', 'Un rayo llega a 25° de la normal. Pon el ángulo de salida y el que hay entre los dos rayos.', { slots: fila('sale', 'entre los dos'), fichas: ['25', '50', '65', '90', '130'], meta: ['25', '50'], alto: 96, pista: 'La normal está en medio de los dos.' }, '25° a cada lado: 50°.')],
    ['El eco',
      xpMira('dibujo', 'Segunda idea: el **eco** recorre **ida y vuelta**.', { dib: eco, v: { t: 0, r: 0, i: 0, d: 0, b: 0 }, alto: 260 }, [
        ['El eco vuelve en un segundo.', { t: 1 }],
        ['El sonido recorrió 340 metros.', { r: 1 }],
        ['Pero fue y volvió.', { i: 1 }],
        ['La pared está a la mitad.', { d: 1 }, '$340 \\div 2 = 170$'],
        ['Así miden los barcos y los murciélagos.', { b: 1 }],
      ], 'Recorrido entre dos.'),
      xpHaz('fichas', 'En el agua (1 500 m/s) el eco vuelve en 2 s. Pon el recorrido y la profundidad, en metros.', { slots: fila('recorrido', 'profundidad'), fichas: ['3 000', '1 500', '750', '6 000', '2'], meta: ['3 000', '1 500'], alto: 96, pista: 'Multiplica y después parte en dos.' }, '$1\\,500 \\cdot 2 = 3\\,000$; la mitad, 1 500.')],
    ['Doblarse',
      xpMira('dibujo', 'Tercera idea: en la **refracción** cambia la rapidez y, si entra inclinada, la **dirección**.', { dib: agua, v: { g: 50, r: 35, s: 0, t: '' }, alto: 206 }, [
        ['Un rayo llega inclinado al agua.', {}],
        ['En el agua va más despacio.', { t: 'más despacio' }],
        ['Por eso se acerca a la normal.', { s: 1, t: 'se acerca a la normal' }],
        ['Si llega derecho, no se desvía.', { g: 0, r: 0, t: 'derecho: sin desvío' }],
        ['Al salir al aire ocurre lo contrario.', { g: 50, r: 35, t: 'al salir, se aleja' }],
      ], 'Más despacio, se acerca; más rápido, se aleja.'),
      xpHaz('hoja', 'La luz sale inclinada de un diamante al aire, donde va más rápido. Subraya lo que hace.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Se aleja de la normal'], ['Se acerca a la normal'], ['Cambia de color']], pista: '¿Va más rápido o más despacio al salir?' }, 'Al ir más rápido se aleja de la normal.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Pon al margen qué fenómeno hace posible cada cosa.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['reflexión total', 'refracción', 'absorción'], meta: [1, 0, 2], paras: [['Una lupa que agranda'], ['La luz que viaja por una fibra óptica'], ['Un estudio de grabación con espumas, sin eco']], pista: 'Alguna no va ahí: ¿se dobla, rebota adentro o se queda?' }, 'Se dobla, rebota toda adentro y se queda en la espuma.')],
  ], 'Rebotar, volver y doblarse.');
}
