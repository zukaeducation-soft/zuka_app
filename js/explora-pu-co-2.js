// Preuniversitario · pu-co-2 «Permutaciones» (Explora). Los ejemplos no son los de los ejercicios.
{
  const fila = (n, y, w = 54) => Array.from({ length: n }, (_, i) => ({ x: 170 + (i - (n - 1) / 2) * (w + 10), y, w }));
  const FAC = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];
  // n puestos con las opciones que quedan en cada uno.
  const puestos = (v, K) => {
    const n = Math.round(v.n), w = Math.min(50, 290 / n); let h = '';
    for (let i = 0; i < n; i++) h += K.r(170 + (i - n / 2) * w + 2, 50, w - 4, 46, 'fa', 8) + K.t(170 + (i - n / 2 + 0.5) * w, 80, n - i, 'b ta');
    return h + K.t(170, 32, `${n} personas, ${n} puestos`, 'tm');
  };

  // Cuadros que se cuelgan: cada puesto gasta una opción.
  const vCuadros = (v, K) => {
    const X = i => 74 + i * 64, orden = { C: 0, A: 1, D: 2, B: 3 }, forma = { A: (x, y) => K.c(x, y, 9, 'fa'), B: (x, y) => K.r(x - 9, y - 9, 18, 18, 'fg', 3), C: (x, y) => K.p([[x - 11, y + 9], [x, y - 11], [x + 11, y + 9]], 'ff'), D: (x, y) => K.p([[x, y - 12], [x + 12, y], [x, y + 12], [x - 12, y]], 'fo') };
    let h = [0, 1, 2, 3].map(i => `<rect class="xf fn d" x="${X(i) - 27}" y="106" width="54" height="62" rx="8"/>`).join('');
    Object.keys(orden).forEach((n, k) => {
      const j = orden[n], p = Math.max(0, Math.min(1, v.n - j)), x = K.lerp(X('ABCD'.indexOf(n)), X(j), p), y = K.lerp(44, 137, p);
      h += K.r(x - 26, y - 29, 52, 58, 'fc', 6) + forma[n](x, y - 6) + K.t(x, y + 22, n, 's');
    });
    h += [0, 1, 2, 3].map(j => K.f(v.n - j, K.t(X(j), 192, 4 - j, 'b ta'))).join('') + K.f(v.n - 1, [0, 1, 2].map(j => K.f(v.n - j - 1, K.t(X(j) + 32, 192, '·', 'b tm'))).join(''));
    return h + K.f(v.f, K.t(170, 222, '4! = 4 · 3 · 2 · 1 = 24', 'b ta'));
  };
  const vCargos = (v, K) => {
    const N = ['Ana', 'Beto', 'Ciro', 'Dora', 'Eva', 'Fito'], B = i => [34 + i * 54.4, 46], P = [[90, 130], [170, 130], [250, 130]];
    let h = P.map(([x], i) => `<rect class="xf fn d" x="${x - 32}" y="96" width="64" height="62" rx="10"/>` + K.t(x, 176, ['capitán', 'portero', 'árbitro'][i], 's tm')).join('');
    N.forEach((n, k) => {
      const j = { Dora: 0, Ana: 1, Fito: 2 }[n], p = j === undefined ? 0 : Math.max(0, Math.min(1, v.n - j)), q = j === 0 || j === 1 ? v.s : 0;
      const destino = j === undefined ? B(k) : P[j === 0 ? 0 : 1], to = j === undefined ? B(k) : P[j];
      const x = K.lerp(B(k)[0], K.lerp(to[0], j === 0 ? P[1][0] : P[0][0], q), p), y = K.lerp(B(k)[1], to[1] - q * (j === 0 ? 20 : -14) * Math.sin(Math.PI * q), p);
      h += VV.persona(x, y, n, j === undefined ? 'fc' : ['fa', 'fg', 'ff'][j]);
    });
    h += [0, 1, 2].map(j => K.f(v.n - j, K.t(P[j][0], 200, 6 - j, 'b ta'))).join('') + K.t(130, 200, v.n > 1.5 ? '·' : '', 'b tm') + K.t(210, 200, v.n > 2.5 ? '·' : '', 'b tm');
    return h + K.f(v.f, K.t(170, 226, '6 · 5 · 4 = 120', 'b ta')) + K.f(v.s, K.t(170, 18, 'cambiar cargos: otro reparto', 's tg'));
  };
  // Dos letras iguales: al cambiarlas la palabra se ve igual.
  const vIguales = (v, K) => {
    const X = [106, 170, 234], ficha = (x, y, s, t) => K.r(x - 24, y - 24, 48, 48, t, 10) + K.t(x, y + 7, s, 'b');
    const a = v.q, x1 = K.lerp(X[0], X[2], a), x2 = K.lerp(X[2], X[0], a), alza = 36 * Math.sin(Math.PI * a), solo = v.sub < 0.5;
    let h = K.f(1 - v.pal, `<path class="xl lg d xv-fluye" d="M${X[0]} 106 Q${X[1]} 152 ${X[2]} 106"/>`) + ficha(X[1], 78, 'L', 'fg') + ficha(x1, 78 - alza, solo ? 'A₁' : 'A', 'fa') + ficha(x2, 78 + alza * 0.5, solo ? 'A₂' : 'A', solo ? 'ff' : 'fa');
    h += K.f(1 - v.pal, K.t(170, 22, v.sub > 0.5 ? '6 ÷ 2' : '3! = 6 órdenes', 'b ta') + K.f(a * (1 - v.sub), K.t(170, 160, 'se ve la misma palabra', 's tg')));
    ['ALA', 'AAL', 'LAA'].forEach((w, i) => { h += K.f(v.pal, VV.chip(80 + i * 90, 150, w, 'fa')); });
    return h + K.f(v.pal, K.t(170, 28, '3! ÷ 2! = 3 palabras', 'b ta'));
  };
  // Los que van juntos se atan: primero se ordenan los paquetes, luego lo de adentro.
  const vAtados = (v, K) => {
    const X = i => 74 + i * 64, ficha = (x, y, s, t) => K.r(x - 25, y - 25, 50, 50, t, 10) + K.t(x, y + 7, s, 'b');
    const arco = 30 * Math.sin(Math.PI * v.s), m = K.lerp(X(0), X(1), v.s), n = K.lerp(X(1), X(0), v.s);
    let h = K.f(v.b, `<rect class="xf fn" x="${X(0) - 31}" y="56" width="126" height="68" rx="16" style="stroke:var(--gold)"/>` + K.pl([[X(0), 122], [X(0), 132], [X(1), 132], [X(1), 122]], 'lg gr') + K.t(X(0) + 32, 148, 'paquete', 's tg'));
    h += ficha(m, 90 - arco, 'M', 'fg') + ficha(n, 90 + arco, 'N', 'fg') + ficha(X(2), 90, 'P', 'fa') + ficha(X(3), 90, 'Q', 'fa');
    const t = ['4 fichas, M y N pegadas', 'se ordenan 3 cosas: 3! = 6', 'adentro hay 2 órdenes: 3! · 2!', '6 · 2 = 12'][Math.round(v.e)];
    h += K.t(170, 28, t, 'b ta');
    for (let i = 0; i < 12; i++) h += K.f(v.e - 2, VV.chip(40 + (i % 6) * 52, 172 + Math.floor(i / 6) * 32, ['MNPQ', 'MNQP', 'PMNQ', 'QMNP', 'PQMN', 'QPMN', 'NMPQ', 'NMQP', 'PNMQ', 'QNMP', 'PQNM', 'QPNM'][i], i < 6 ? 'fc' : 'fg'));
    return h;
  };
  xpLec('pu-co-2', [
    ['Ordenar a todos',
      xpMira('dibujo', 'Empecemos por la idea: al ordenar, cada puesto **gasta** una opción.', { dib: vCuadros, v: { n: 0, f: 0 }, alto: 236 }, [
        ['Cuatro cuadros distintos en una pared. ¿De cuántas maneras se cuelgan en fila?', {}],
        ['Para el primer puesto hay 4 opciones. Ponemos uno.', { n: 1 }],
        ['Para el segundo ya solo quedan 3.', { n: 2 }],
        ['Luego 2, y al final 1.', { n: 4 }],
        ['Se multiplican: 24 órdenes. Se escribe 4! y se lee «cuatro factorial».', { f: 1 }, '$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$'],
      ], 'Ordenar n cosas distintas: $n! = n \\cdot (n-1) \\cdots 2 \\cdot 1$ maneras.'),
      xpHaz('dibujo', 'Un grupo de amigos puede hacer fila de 5 040 maneras. Arrastra hasta descubrir cuántos son.', { dib: puestos, v: { n: 2 }, metas: { n: 7 }, alto: 170, manijas: [{ k: 'n', min: 2, max: 8, paso: 1, et: 'amigos' }],
        lee: v => `$${v.n}! = ${FAC[v.n]}$`, dice: v => `Con ${v.n} amigos hay ${FAC[v.n]} filas distintas.` }, '$7! = 5\\,040$: son siete.')],
    ['Solo algunos puestos',
      xpMira('dibujo', 'Segunda idea: si solo hay **algunos puestos**, se deja de multiplicar antes.', { dib: vCargos, v: { n: 0, s: 0, f: 0 }, alto: 236 }, [
        ['Seis amigos, y en la mesa hay tres cargos: capitán, portero y árbitro.', {}],
        ['Para capitán hay 6 opciones.', { n: 1 }],
        ['Portero: quedan 5. Árbitro: quedan 4.', { n: 3 }],
        ['Y ahí se para: no hay más puestos. Son 120 repartos.', { f: 1 }, '$6 \\cdot 5 \\cdot 4 = 120$'],
        ['Aquí el orden importa: Ana de portera y Dora de capitana no es lo mismo que al revés.', { s: 1 }],
      ], 'Con k puestos se multiplican k números que bajan de uno en uno desde n.'),
      xpHaz('fichas', 'De 7 candidatos se elige presidente y secretario. Pon las opciones de cada cargo y el total.', { slots: [{ x: 70, y: 56, w: 76, et: 'presidente' }, { x: 166, y: 56, w: 76, et: 'secretario' }, { x: 270, y: 56, w: 80, et: 'total' }], fichas: ['7', '6', '42', '49', '21', '2'], meta: ['7', '6', '42'], alto: 104, fondo: K => K.t(118, 61, '·', 'b') + K.t(218, 61, '=', 'b'), pista: 'Quien es presidente no puede ser también secretario.' }, '$7 \\cdot 6 = 42$.')],
    ['Letras repetidas',
      xpMira('dibujo', 'Tercera idea: si hay cosas **iguales**, algunos órdenes se ven idénticos.', { dib: vIguales, v: { q: 0, sub: 0, pal: 0 }, alto: 172 }, [
        ['Las letras de ALA. Si las dos A fueran distintas, habría 3! = 6 órdenes.', {}],
        ['Pero al cambiar una A por la otra, la palabra se ve igual.', { q: 1 }],
        ['Cada palabra se contó 2 veces: una por cada orden de las dos A.', { q: 0, sub: 1 }],
        ['Entonces se divide entre 2!: quedan 3 palabras. ALA, AAL y LAA.', { pal: 1 }, '$\\tfrac{3!}{2!} = 3$'],
      ], 'Con repetidas: el factorial del total entre el factorial de cada grupo de iguales.'),
      xpHaz('fichas', '¿Cuántos órdenes distintos tienen las letras de TACTO? Completa la cuenta.', { slots: [{ x: 66, y: 60, w: 80, et: '5!' }, { x: 170, y: 60, w: 80, et: '2!' }, { x: 276, y: 60, w: 80, et: 'órdenes' }], fichas: ['120', '2', '60', '24', '4', '30'], meta: ['120', '2', '60'], alto: 108, fondo: K => K.t(118, 65, '÷', 'b') + K.t(223, 65, '=', 'b'), pista: 'Son cinco letras y solo la T se repite, dos veces.' }, '$\\tfrac{5!}{2!} = \\tfrac{120}{2} = 60$.')],
    ['Los que van juntos',
      xpMira('dibujo', 'Cuarta idea: los que van **juntos** se atan y cuentan como uno.', { dib: vAtados, v: { b: 0, s: 0, e: 0 }, alto: 222 }, [
        ['Cuatro fichas en fila, con una condición: M y N van pegadas.', {}],
        ['Las atamos en un paquete. Ahora se ordenan 3 cosas: el paquete, P y Q.', { b: 1, e: 1 }],
        ['Pero dentro del paquete también hay orden: M-N o N-M, 2 maneras.', { s: 1, e: 2 }],
        ['En total, 6 por 2: doce.', { e: 3 }, '$3! \\cdot 2! = 12$'],
      ], 'Ata a los que van juntos, ordena los paquetes y multiplica por los órdenes de adentro.'),
      xpHaz('fichas', 'Cinco libros en fila, y tres son de una saga que va junta. Completa: paquetes, orden adentro y total.', { slots: [{ x: 66, y: 60, w: 80, et: 'paquetes' }, { x: 170, y: 60, w: 80, et: 'adentro' }, { x: 276, y: 60, w: 80, et: 'total' }], fichas: ['6', '6', '36', '120', '24', '12'], meta: ['6', '6', '36'], alto: 108, fondo: K => K.t(118, 65, '·', 'b') + K.t(223, 65, '=', 'b'), pista: 'La saga es un paquete: con los otros dos libros son 3 cosas. Adentro hay 3 tomos.' }, '$3! \\cdot 3! = 6 \\cdot 6 = 36$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Con 1, 3, 4, 6 y 7, sin repetir, se forman números de 3 cifras que terminen en impar. Llena las casillas en orden y el total.', { slots: [{ x: 50, y: 60, w: 70, et: 'última' }, { x: 134, y: 60, w: 70, et: 'primera' }, { x: 218, y: 60, w: 70, et: 'del medio' }, { x: 300, y: 60, w: 70, et: 'total' }], fichas: ['3', '4', '3', '36', '60', '5', '2'], meta: ['3', '4', '3', '36'], alto: 108, fondo: K => K.t(92, 65, '·', 'b') + K.t(176, 65, '·', 'b') + K.t(259, 65, '=', 'b'), pista: 'La última es la exigente: solo 1, 3 o 7.' }, '$3 \\cdot 4 \\cdot 3 = 36$: primero la casilla exigente.')],
  ], 'Factorial, puestos que se agotan, repetidas que se dividen y paquetes que van juntos.');
}
