// Preicfes · Ciencias Naturales, mundo 3 «Movimiento y Fuerzas» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  // Gráfica posición contra tiempo: q son las posiciones de 0 a 4 s; n cuántas se ven.
  const X = t => 56 + t * 62, Y = q => 168 - q * 1.5;
  const pos = (v, K) => K.l(56, 168, 318, 168, 'lm') + K.l(56, 168, 56, 18, 'lm') + [0, 30, 60, 90].map(k => K.l(56, Y(k), 314, Y(k), 'ls') + K.t(48, Y(k) + 4, k, 's tm', 'end')).join('') + [0, 1, 2, 3, 4].map(t => K.t(X(t), 184, t, 's tm')).join('') + K.t(318, 200, 'segundos', 's tm', 'end') + K.t(60, 14, 'metros', 's tm', 'start') + K.pl(v.q.slice(0, v.n).map((q, t) => [X(t), Y(q)]), 'la gr') + v.q.slice(0, v.n).map((q, t) => K.c(X(t), Y(q), 5, 'fA')).join('') + K.t(190, 30, v.t || '', 'ta');
  // Caja con fuerzas hacia la derecha (d) y hacia la izquierda (i).
  const caja = (v, K) => K.l(20, 150, 320, 150, 'lm') + K.r(140, 100, 60, 50, 'fa', 4) + (v.d > 1 ? K.ar(200, 125, 200 + v.d, 125, 'lg gr') + K.t(204 + v.d / 2, 112, `${Math.round(v.d * 2)} N`, 's tg') : '') + (v.i > 1 ? K.ar(140, 125, 140 - v.i, 125, 'lf gr') + K.t(136 - v.i / 2, 112, `${Math.round(v.i * 2)} N`, 's tf') : '') + K.t(170, 40, v.t || '', 'ta') + K.t(170, 180, v.p || '', 's tm');
  // Torre: dos bolas que caen; y es la altura que han bajado (0 a 1).
  const torre = (v, K) => K.r(40, 30, 30, 140, 'fn', 2) + K.l(20, 172, 320, 172, 'lm') + K.c(120, 40 + v.y * 122, v.r1, 'fA') + K.c(210, 40 + v.z * 122, v.r2, 'fG') + K.t(120, 22, v.a || '', 's ta') + K.t(210, 22, v.b || '', 's tg') + K.t(170, 194, v.t || '', 's tm');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Tres viajes de 0 a 100 m en 20 s: con dos paradas (t), sin parar (u) y de regreso (r).
  const viajes = (v, K) => {
    const X = m => 40 + m * 2.6, tramos = [[0, 0], [5, 40], [9, 40], [14, 75], [16, 75], [20, 100]];
    const conParadas = t => { for (let i = 1; i < tramos.length; i++) { const [a, p] = tramos[i - 1], [b, q] = tramos[i]; if (t <= b) return p + (q - p) * (t - a) / (b - a); } return 100; };
    const via = (y, rot) => K.l(40, y, 300, y, 'lm') + K.t(40, y - 38, rot, 's tm', 'start');
    const media = y => K.f(v.m, VV.chip(298, y - 36, '5 m/s', 'fg'));
    let h = via(66, 'con dos paradas') + K.f(v.p, VV.chip(X(40), 83, 'paró', 'fc', 'tm') + VV.chip(X(75), 83, 'paró', 'fc', 'tm')) +
      VV.carro(X(conParadas(v.t)), 66, { w: 34, rueda: -v.t * 90 }) + media(66);
    h += K.f(v.b, via(132, 'sin parar') + VV.carro(X(5 * v.u), 132, { w: 34, tono: 'fg', rueda: -v.u * 90 }) + media(132));
    h += K.f(clip(v.r * 4), via(198, 'de regreso') + VV.carro(X(100 - 100 * v.r), 198, { w: 34, tono: 'ff', rueda: v.r * 1800 }) + VV.chip(276, 162, '−5 m/s', 'ff') +
      VV.flecha(X(100 - 100 * v.r) + 56, 188, X(100 - 100 * v.r) + 22, 188, 'lf gr', { fluye: v.s > 0.5 }));
    h += K.f(v.s, K.t(170, 232, 'el − dice hacia dónde va', 'tf'));
    return h + K.t(40, 216, '0 m', 's tm') + K.t(300, 216, '100 m', 's tm') + VV.num(176, 28, Math.round(v.b > 0.01 ? v.u : v.t), 's', 'ta');
  };
  // Tres carritos con la misma salida: la distancia recorrida es proporcional a la aceleración.
  const empujones = (v, K) => {
    const carril = (y, f, m, prog, d, tono, visto) => {
      const x = 92 + d * prog, largo = f * 0.6;
      let s = K.l(14, y, 326, y, 'lm') + K.t(14, y - 47, `${f} N · ${m} kg`, 's', 'start') + VV.flecha(x - 22 - largo, y - 13, x - 22, y - 13, 'lg gr', { fluye: prog > 0.02 && prog < 0.98 }) +
        VV.carro(x, y, { w: 40, tono, rueda: -prog * d * 4 });
      for (let k = 0; k < m / 10; k++) s += K.r(x - 7, y - 30 - k * 12, 16, 10, 'fc', 2);
      return K.f(visto, s + K.f(clip((prog - 0.8) * 5), VV.chip(284, y - 45, `${f / m} m/s²`, 'fg')));
    };
    return carril(66, 40, 10, v.a, 90, 'fa', 1) + carril(134, 80, 10, v.b, 180, 'fa', clip(v.b * 6)) +
      carril(202, 40, 20, v.c, 45, v.l > 0.5 ? 'ff' : 'fa', clip(v.c * 6)) + K.f(v.l, K.t(236, 191, 'como un camión lleno', 's tf')) +
      K.f(v.f, K.t(170, 234, 'F = m · a', 'B ta'));
  };
  // Tres parejas de empujones: iguales, contrarios y cada uno sobre un cuerpo distinto.
  const pares = (v, K) => {
    const par = (y, f, izq, der, dibujo) => K.f(f, dibujo + VV.flecha(146, y, 146 - 62 * f, y, 'lf gr', { fluye: true }) + VV.flecha(194, y, 194 + 62 * f, y, 'la gr', { fluye: true }) +
      K.t(110, y + 20, izq, v.o > 0.5 ? 's tf' : 's tm') + K.t(230, y + 20, der, v.o > 0.5 ? 's ta' : 's tm') +
      K.f(v.i, K.t(56, y + 5, '=', 'b', 'end') + K.t(284, y + 5, '=', 'b', 'start')));
    const bote = `<path class="xf fc" d="M146 30 L194 30 L184 48 L156 48 Z" style="stroke:var(--ink)"/>` + K.l(170, 24, 150, 56, 'lg gr') + VV.onda(40, 70, 260, 3, 40, v.i, 'la');
    const pie = K.c(170, 96, 8, 'fa') + K.l(170, 104, 166, 124, '') + K.l(166, 124, 156, 142, '') + K.l(166, 124, 182, 134, '') + K.l(182, 134, 180, 142, '') + VV.suelo(144, 40, 300);
    const cohete = `<path class="xf fa" d="M150 188 L186 188 L202 200 L186 212 L150 212 Z"/>` + VV.particulas(122, 190, 24, 20, 7, { tono: 'ff', r: 3, t: 0.45, a: 9 });
    return par(38, v.a, 'sobre el agua', 'sobre el bote', bote) + par(122, v.b, 'sobre el suelo', 'sobre el pie', pie) + par(200, v.c, 'sobre el gas', 'sobre el cohete', cohete) +
      K.f(v.o, K.t(170, 240, 'no se anulan: son dos cuerpos', 'tg'));
  };
  // La misma masa colgada de un resorte en tres lugares: el estirón es el peso.
  const resortes = (v, K) => {
    const col = (x, lugar, w, largo, visto, tono, flota) => {
      let d = `M${x} 26`;
      for (let k = 1; k <= 8; k++) d += ` L${x + (k === 8 ? 0 : k % 2 ? 8 : -8)} ${K.n(26 + (14 + largo) * k / 8)}`;
      const y = 40 + largo;
      return K.f(visto, K.l(x - 24, 24, x + 24, 24, 'gr') + `<path class="xl lm" d="${d}"/>` + `<g class="${flota ? 'xv-flota' : ''}">` + VV.bloque(x, y + 36, 56, 36, '60 kg', tono) + `</g>` +
        VV.num(x, 164, w, 'N', 'tg') + K.t(x, 188, lugar, 's tm'));
    };
    return col(58, 'Tierra', v.a > 0.02 ? Math.round(600 * v.a) : '?', 60 * v.a, 1, 'fa', false) + col(170, 'Luna', v.b > 0.02 ? Math.round(100 * v.b) : '?', 10 * v.b, v.l, 'fa', false) +
      col(282, 'lejos de todo', v.s > 0.5 ? '≈ 0' : '?', 0, v.s, 'fa', true) +
      K.f(v.u, VV.chip(104, 214, 'masa: kg', 'fa') + VV.chip(236, 214, 'peso: N', 'fg'));
  };
  // Lanzar desde una montaña muy alta: cada vez más rápido, hasta que se cae «alrededor» de la Tierra.
  const orbita = (v, K) => {
    const cx = 170, cy = 142, R = 66, r0 = 88;
    const vuelo = (grados, k, cls) => {
      if (k < 0.02) return '';
      const pts = [];
      for (let i = 0; i <= 24; i++) { const q = k * i / 24; pts.push(K.at(cx, cy, r0 - (r0 - R) * q * q, 90 - grados * q)); }
      const u = pts.at(-1);
      return K.pl(pts, cls) + K.c(u[0], u[1], 4.5, 'fk');
    };
    let h = `<circle class="xf fo" cx="${cx}" cy="${cy}" r="${R}"/>` + K.t(cx, cy + 5, 'Tierra', 'to') + K.p([[cx - 12, cy - R + 1], [cx, cy - r0 + 4], [cx + 12, cy - R + 1]], 'fc');
    h += vuelo(34, v.a, 'lm gr') + vuelo(92, v.b, 'lg gr');
    if (v.c > 0.02) h += v.c >= 0.99 ? `<circle class="xl la gr" cx="${cx}" cy="${cy}" r="${r0}"/>` : K.arc(cx, cy, r0, 90, 90 - 359 * v.c, 'la gr');
    h += K.f(v.d, `<g class="xv-orbita" style="transform-origin:${cx}px ${cy}px">${VV.punto(cx, cy - r0, 'fA', 6)}</g>`);
    h += K.f(v.n, `<g class="xv-orbita" style="transform-origin:${cx}px ${cy}px;--xd:-.35s">${K.c(cx, cy - r0, 5, 'fG')}</g>` + K.t(cx, 254, 'nave y astronauta caen juntos', 'tg'));
    return h + K.f(v.a * (1 - clip(v.b * 3)), K.t(222, 66, 'despacio', 's tm', 'start')) + K.f(v.b * (1 - clip(v.c * 3)), K.t(266, 104, 'más rápido', 's tg', 'start')) +
      K.f(v.c, K.t(cx, 24, 'órbita', 'ta'));
  };

  xpLec('icf-cn-movimiento-1', [
    ['La gráfica cuenta un viaje',
      xpMira('dibujo', 'Empecemos por la idea: la gráfica muestra **dónde está** en cada momento.', { dib: pos, v: { q: [0, 20, 40, 60, 80], n: 1, t: '' }, alto: 206 }, [
        ['A los cero segundos está en cero.', {}],
        ['Cada segundo avanza 20 metros.', { n: 5 }, '$20 \\text{ m cada segundo}$'],
        ['Una recta: la velocidad no cambia.', { t: 'constante' }],
        ['Si se queda en 40, la línea es horizontal: está quieto.', { q: [0, 20, 40, 40, 40], t: 'quieto desde 2 s' }],
        ['Si baja, se devuelve.', { q: [0, 30, 60, 40, 20], t: 'se devuelve' }],
      ], 'Recta: velocidad constante. Horizontal: quieto. Baja: se devuelve.'),
      xpHaz('hoja', 'La posición fue 0, 10, 20, 20, 20 m. Subraya lo que pasó.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Avanzó todo el tiempo.'], ['Avanzó y luego se quedó quieto.'], ['Se devolvió.']], pista: 'Mira si los números cambian al final.' }, 'De 20 a 20 no cambia: quieto.')],
    ['Más rápido o más lento',
      xpMira('dibujo', 'Segunda idea: la **inclinación** es la velocidad.', { dib: pos, v: { q: [0, 10, 20, 30, 40], n: 5, t: '10 m/s' }, alto: 206 }, [
        ['Diez metros por segundo: poca inclinación.', {}],
        ['Veinte metros por segundo: más empinada.', { q: [0, 20, 40, 60, 80], t: '20 m/s' }],
        ['Si cada segundo avanza más, la línea se curva.', { q: [0, 5, 20, 45, 80], t: 'acelera' }],
        ['Avanza 5, 15, 25 y 35: gana 10 cada vez.', {}, '$15 - 5 = 25 - 15 = 10$'],
        ['Eso es acelerar: cambiar la velocidad.', {}],
      ], 'Velocidad: cuánto cambia la posición. Aceleración: cuánto cambia la velocidad.'),
      xpHaz('fichas', 'Un carro pasa de 12 a 20 m/s en 4 s. Pon cuánto cambió la velocidad y la aceleración.', { slots: [{ x: 110, y: 46, w: 90, et: 'cambio (m/s)' }, { x: 230, y: 46, w: 90, et: 'm/s cada s' }], fichas: ['8', '2', '32', '5', '3'], meta: ['8', '2'], alto: 96, pista: 'Resta las velocidades y reparte en 4 segundos.' }, '$20 - 12 = 8$ y $8 \\div 4 = 2$.')],
    ['Media y signo',
      xpMira('dibujo', 'Tercera idea: la **media** mira todo el viaje y el **signo**, el sentido.', { dib: viajes, v: { t: 0, u: 0, b: 0, m: 0, p: 0, r: 0, s: 0 }, alto: 240 }, [
        ['La media es toda la distancia entre todo el tiempo.', { t: 20, m: 1 }, '$100 \\div 20 = 5$'],
        ['Sin parar da lo mismo.', { b: 1, u: 20 }, '$100 \\div 20 = 5$'],
        ['Por eso la media no cuenta las paradas.', { p: 1 }],
        ['De regreso la velocidad es −5.', { r: 1 }],
        ['El menos indica el sentido, no que vaya despacio.', { s: 1 }],
      ], 'Media: total entre total. Signo: hacia dónde.'),
      xpHaz('fichas', 'Una ciclista hace 30 km en 2 horas, con una parada de media hora incluida. Pon su velocidad media y la que llevó mientras rodaba.', { slots: [{ x: 110, y: 46, w: 90, et: 'media (km/h)' }, { x: 230, y: 46, w: 90, et: 'rodando' }], fichas: ['15', '20', '12', '60', '17'], meta: ['15', '20'], alto: 96, pista: 'La media usa las 2 horas; rodando fue hora y media.' }, '$30 \\div 2 = 15$ y $30 \\div 1.5 = 20$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Dos gráficas de posición se cruzan a los 3 s. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A los 3 s están en el mismo lugar.'], ['A los 3 s van igual de rápido.'], ['Chocan y se detienen.']], pista: 'El eje vertical es la posición.' }, 'El cruce es la misma posición, no la misma velocidad.')],
  ], 'Lee el eje, mira la inclinación y separa media, signo y lugar.');

  xpLec('icf-cn-movimiento-2', [
    ['Juntar las fuerzas',
      xpMira('dibujo', 'Empecemos por la idea: importa la **fuerza neta**, la que resulta de juntar todas.', { dib: caja, v: { d: 30, i: 0, t: '', p: '' }, alto: 196 }, [
        ['Sesenta newtons hacia la derecha.', { t: 'neta: 60 N' }],
        ['El piso frena con veinte: se restan.', { i: 10, t: 'neta: 40 N' }, '$60 - 20 = 40$'],
        ['Si frena con sesenta, la neta es cero.', { i: 30, t: 'neta: 0 N' }, '$60 - 60 = 0$'],
        ['Con neta cero no cambia su movimiento.', { p: 'quieta sigue quieta; si iba, sigue igual' }],
        ['No quiere decir que no haya fuerzas.', {}],
      ], 'Mismo sentido se suma; contrario se resta. Neta cero: no cambia.'),
      xpHaz('dibujo', 'Empujan con 80 N a la derecha. Mueve el roce hasta que la neta sea **30 N**.', { dib: (v, K) => caja({ d: 40, i: v.r / 2, t: `neta: ${80 - v.r} N` }, K), v: { r: 10 }, metas: { r: 50 }, alto: 240, manijas: [{ k: 'r', min: 0, max: 80, paso: 10, et: 'roce (N)' }], lee: v => `$80 - ${v.r} = ${80 - v.r}$`, dice: () => 'El roce va en sentido contrario.' }, '$80 - 50 = 30$.')],
    ['Fuerza, masa y aceleración',
      xpMira('dibujo', 'Segunda idea: la aceleración es la fuerza neta **repartida** en la masa.', { dib: empujones, v: { a: 0, b: 0, c: 0, l: 0, f: 0 }, alto: 244 }, [
        ['Cuarenta newtons sobre diez kilos.', { a: 1 }, '$40 \\div 10 = 4$'],
        ['El doble de fuerza: el doble de aceleración.', { b: 1 }, '$80 \\div 10 = 8$'],
        ['El doble de masa: la mitad.', { c: 1 }, '$40 \\div 20 = 2$'],
        ['Por eso un camión lleno arranca lento.', { l: 1 }],
        ['Se escribe: fuerza neta igual a masa por aceleración.', { f: 1 }, '$F = m \\cdot a$'],
      ], 'Más fuerza, más aceleración; más masa, menos.'),
      xpHaz('fichas', 'Fuerza neta 90 N, masa 30 kg. Pon la aceleración, y la que habría con 60 kg.', { slots: [{ x: 110, y: 46, w: 90, et: 'con 30 kg' }, { x: 230, y: 46, w: 90, et: 'con 60 kg' }], fichas: ['3', '1.5', '6', '2 700', '60'], meta: ['3', '1.5'], alto: 96, pista: 'Divide la fuerza entre la masa.' }, '$90 \\div 30 = 3$ y $90 \\div 60 = 1.5$.')],
    ['Fuerzas por pares',
      xpMira('dibujo', 'Tercera idea: si empujas algo, te **empuja** igual y al contrario.', { dib: pares, v: { a: 0, b: 0, c: 0, i: 0, o: 0 }, alto: 248 }, [
        ['Empujas el agua y ella empuja el bote.', { a: 1 }],
        ['Caminar es que el suelo te empuje.', { b: 1 }],
        ['El cohete sube porque el gas lo empuja.', { c: 1 }],
        ['Son iguales y contrarias.', { i: 1 }],
        ['No se anulan: actúan sobre objetos distintos.', { o: 1 }],
      ], 'Acción y reacción: iguales, contrarias y sobre cuerpos distintos.'),
      xpHaz('hoja', 'Pateas un balón. Subraya la **pareja** de esa fuerza.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El peso del balón'], ['El balón empuja tu pie'], ['El roce del pasto']], pista: 'Debe ser entre los mismos dos: pie y balón.' }, 'Pie y balón se empujan mutuamente.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Un tren va recto a 70 km/h sin cambiar. Subraya lo cierto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['No actúa ninguna fuerza.'], ['La del motor es mayor que el roce.'], ['Las fuerzas se equilibran: la neta es cero.']], pista: 'Su movimiento no cambia. ¿Qué dice eso de la neta?' }, 'Velocidad constante: neta cero, aunque haya fuerzas.')],
  ], 'Junta las fuerzas, reparte en la masa y busca la pareja.');

  xpLec('icf-cn-movimiento-3', [
    ['Caer igual',
      xpMira('dibujo', 'Empecemos por la idea: sin aire, **todo cae igual**.', { dib: torre, v: { y: 0, z: 0, r1: 9, r2: 14, a: '1 kg', b: '3 kg', t: '' }, alto: 202 }, [
        ['Dos bolas de masa distinta.', {}],
        ['Se sueltan al tiempo…', { y: 0.5, z: 0.5 }],
        ['…y llegan al tiempo.', { y: 1, z: 1, t: 'llegan juntas' }],
        ['Cada segundo ganan unos 10 m/s.', { t: '10, 20, 30 m/s' }, '$10 \\to 20 \\to 30$'],
        ['En el aire una pluma se demora: el aire la frena.', { t: '' }],
      ], 'Sin aire, la masa no cambia la caída: unos 10 m/s más cada segundo.'),
      xpHaz('fichas', 'Se suelta una piedra. Pon su velocidad a los 2 y a los 5 segundos (10 m/s más cada segundo).', { slots: [{ x: 110, y: 46, w: 90, et: 'a los 2 s' }, { x: 230, y: 46, w: 90, et: 'a los 5 s' }], fichas: ['20', '50', '10', '12', '25'], meta: ['20', '50'], alto: 96, pista: 'Empieza en cero y gana 10 en cada segundo.' }, '$2 \\cdot 10$ y $5 \\cdot 10$.')],
    ['Masa y peso',
      xpMira('dibujo', 'Segunda idea: la **masa** es materia; el **peso**, la fuerza con que te atraen.', { dib: resortes, v: { a: 0, l: 0, b: 0, s: 0, u: 0 }, alto: 232 }, [
        ['En la Tierra, 60 kilos y 600 newtons.', { a: 1 }, '$60 \\cdot 10 = 600$'],
        ['En la Luna, la misma masa.', { l: 1 }],
        ['Pero pesa seis veces menos.', { b: 1 }, '$600 \\div 6 = 100$'],
        ['Lejos de todo, la masa sigue ahí.', { s: 1 }],
        ['Kilogramos para masa; newtons para peso.', { u: 1 }],
      ], 'La masa no cambia de lugar a lugar; el peso, sí.'),
      xpHaz('fichas', 'Una roca de 12 kg pesa 120 N en la Tierra. En la Luna, pon su masa y su peso.', { slots: [{ x: 110, y: 46, w: 90, et: 'masa (kg)' }, { x: 230, y: 46, w: 90, et: 'peso (N)' }], fichas: ['12', '20', '2', '120', '720'], meta: ['12', '20'], alto: 96, pista: 'La masa no cambia; el peso es la sexta parte.' }, 'Masa 12 kg y peso $120 \\div 6 = 20$ N.')],
    ['Orbitar es caer',
      xpMira('dibujo', 'Tercera idea: una **órbita** es caer mientras se avanza de lado.', { dib: orbita, v: { a: 0, b: 0, c: 0, d: 0, n: 0 }, alto: 262 }, [
        ['Toda bola lanzada cae.', { a: 1 }],
        ['Con más velocidad llega más lejos.', { b: 1 }],
        ['Si va muy rápido, el suelo se curva al mismo ritmo.', { c: 1 }],
        ['Cae siempre, pero no llega.', { d: 1 }],
        ['Por eso flotan los astronautas: caen con su nave.', { n: 1 }],
      ], 'La Luna sí cae: cae alrededor de la Tierra.'),
      xpHaz('hoja', '¿Por qué flota una astronauta en la estación? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Allá no hay gravedad.'], ['No tiene masa.'], ['Cae junto con la estación.']], pista: 'La gravedad llega hasta allá y la masa no se pierde.' }, 'Ella y la estación caen a la vez.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se sueltan al tiempo, en el vacío, un tornillo y un papel. Subraya lo que ocurre.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Llegan al tiempo.'], ['Llega antes el tornillo.'], ['El papel flota.']], pista: 'En el vacío no hay aire que frene al papel.' }, 'Sin aire, caen igual.')],
  ], 'Caer igual, pesar distinto y orbitar cayendo.');
}
