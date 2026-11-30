// Preuniversitario · pu-lo-5 «Verdad y mentira» (Explora). Los ejemplos no son los de los ejercicios.
{
  const globo = (K, y, n, t, cls) => K.c(38, y, 16, cls) + K.t(38, y + 5, n[0], 's') + K.r(64, y - 18, 258, 36, 'fc', 12) + K.t(193, y + 5, t, 's');
  const Z = (y = 150) => [{ x: 88, y, w: 156, h: 74, n: 3, et: 'dice la verdad', ey: -42 }, { x: 252, y, w: 156, h: 74, n: 3, et: 'miente', ey: -42 }];
  const caso = (filas, cols, o = {}) => ({ f: filas.length, c: cols.length, filas, cols, izq: 92, cw: 70, ch: 40, estados: 3, rot: ['', 'V', 'F'], unoAUno: true, ...o });

  const zonasVivas = (K, y) => [[6, 'dice la verdad', 'lo'], [174, 'miente', 'lf']].map(([x, t, c]) => `<rect class="xf fn d" x="${x}" y="${y}" width="160" height="78" rx="12"/>` + K.t(x + 80, y + 94, t, 's tm')).join('');
  const globoVivo = (K, y, quien, frase, tono) => VV.chip(40, y, quien, tono) + K.t(84, y + 4, frase, 's', 'start');
  // Supón quién dice la verdad y mira si algo choca.
  const vSupon = (v, K) => {
    let h = globoVivo(K, 20, 'Ana', '«Beto miente»', 'fa') + globoVivo(K, 54, 'Beto', '«Ana y yo mentimos»', 'fg') + zonasVivas(K, 96);
    const A = VV.camino(v.a, [284, 24], [[62, 130], [230, 130]]), B = VV.camino(v.b, [316, 58], [[110, 130], [280, 130]]);
    h += VV.persona(A[0], A[1], 'Ana', 'fa') + VV.persona(B[0], B[1], 'Beto', 'fg');
    const t = ['', 'supongamos que Beto dice la verdad', '¡choca! él diría que miente', 'Beto miente y Ana no', 'todo cuadra'][Math.round(v.e)];
    return h + K.f(v.mal, K.l(86, 104, 134, 162, 'lf gr') + K.l(134, 104, 86, 162, 'lf gr')) + K.t(170, 214, t, v.mal > 0.5 ? 's tf' : 's ta');
  };
  // Dos frases contrarias: una de las dos es la verdad.
  const vContra = (v, K) => {
    let h = globoVivo(K, 20, 'Eva', '«Fue Gina»', 'fa') + globoVivo(K, 54, 'Fito', '«Yo fui»', 'fg') + globoVivo(K, 88, 'Gina', '«Yo no fui»', 'ff') + zonasVivas(K, 122);
    h += K.f(v.par, K.pl([[178, 20], [192, 20], [192, 88], [178, 88]], 'lg gr') + K.t(200, 50, 'una sí', 's tg', 'start') + K.t(200, 68, 'y una no', 's tg', 'start'));
    const P = [[40, 156], [210, 156], [88, 156], [258, 156], [136, 156], [306, 156]];
    const E = VV.camino(v.eva, [286, 24], [P[0], P[1]]), F = VV.camino(v.fito, [318, 58], [[40, 156], [258, 156]]), G = VV.camino(v.gina, [286, 96], [[88, 156], [306, 156]]);
    h += VV.persona(E[0], E[1], 'Eva', 'fa') + VV.persona(F[0], F[1], 'Fito', 'fg') + VV.persona(G[0], G[1], 'Gina', 'ff');
    return h + K.f(v.duda, K.t(170, 238, 'caben dos casos: falta una pista', 's ta'));
  };
  xpLec('pu-lo-5', [
    ['Suponer y mirar si choca',
      xpMira('dibujo', 'Empecemos por la idea: **supón** que alguien dice la verdad y mira si algo choca.', { dib: vSupon, v: { a: -1, b: -1, mal: 0, e: 0 }, alto: 222 }, [
        ['Ana dice que Beto miente. Beto dice que los dos mienten.', {}],
        ['Supongamos que Beto dice la verdad.', { b: 0, e: 1 }],
        ['Entonces los dos mienten… ¡y Beto estaría mintiendo! Choca: no puede ser.', { mal: 1, e: 2 }],
        ['Beto miente. Su frase es falsa: no mienten los dos. Entonces Ana dice la verdad.', { b: 1, a: 0, mal: 0, e: 3 }],
        ['Comprobamos: Ana dijo «Beto miente», y es cierto. Todo cuadra.', { e: 4 }],
      ], 'Supón una cosa; si choca, la contraria es la verdadera. Al final, comprueba todo.'),
      xpHaz('fichas', '¿Quién dice la verdad y quién miente?', { slots: Z(), fichas: ['Cata', 'Dino'], meta: [[], ['Cata', 'Dino']], alto: 192, fondo: K => globo(K, 26, 'Cata', '«Dino dice la verdad»', 'fa') + globo(K, 68, 'Dino', '«Solo uno de los dos miente»', 'fg'), pista: 'Si Dino dijera la verdad, Cata también: serían dos, no uno.' }, 'Si Dino dijera la verdad, Cata también, y entonces nadie mentiría: choca. Los dos mienten.')],
    ['¿Quién fue? Una tabla de casos',
      xpMira('rejilla', 'Segunda idea: si hay un culpable, revisa **cada sospechoso** en una tabla.', caso(['si fue Leo', 'si fue Mía', 'si fue Nico'], ['Leo', 'Mía', 'Nico'], { pie: 'Leo: «fue Mía» · Mía: «fue Nico» · Nico: «Mía miente»' }), [
        ['Alguien se comió el ponqué, y se sabe que **solo uno** miente.', {}],
        ['Si fue Leo: Leo miente y Mía miente. Nico acierta. Dos mentiras: no.', { x: [0, 1], on: [2] }],
        ['Si fue Mía: Leo acierta, Mía miente y Nico acierta. ¡Una sola mentira!', { on: [3, 5], x: [4] }],
        ['Si fue Nico: Leo miente, Mía acierta y Nico miente. Dos: no.', { x: [6, 8], on: [7] }],
        ['Solo la segunda fila cumple. Fue Mía.', { luz: [3, 4, 5] }],
      ], 'Una fila por sospechoso: escribe V o F en cada frase y busca la fila que cumple la condición.'),
      xpHaz('rejilla', 'P: «fue Q». Q: «yo no fui». R: «yo no fui». Solo **una** frase es verdadera. Llena la tabla: ¿quién fue?', caso(['si fue P', 'si fue Q', 'si fue R'], ['P', 'Q', 'R'], { meta: { 0: 2, 1: 1, 2: 1, 3: 1, 4: 2, 5: 1, 6: 2, 7: 1, 8: 2 }, dice: c => `${c.filter(x => x).length} de 9 casillas. Un toque pone V, otro F.`, lleno: c => c.every(x => x), pista: 'Revisa fila por fila: si fue P, la frase de P («fue Q») es falsa, y las de Q y R, verdaderas.' }), 'Con P hay dos verdades, con Q también y con R solo una: fue R.')],
    ['Atajos',
      xpMira('dibujo', 'Tercera idea: dos frases que **se contradicen** ya dan información.', { dib: vContra, v: { eva: -1, fito: -1, gina: -1, par: 0, duda: 0 }, alto: 246 }, [
        ['Alguien rompió el florero, y solo uno de los tres dice la verdad.', {}],
        ['Eva dice «fue Gina» y Gina dice «yo no fui». Una es verdad y la otra no.', { par: 1 }],
        ['La única verdad está entre ellas. Entonces Fito miente: él no fue.', { fito: 1 }],
        ['Fue Eva o Gina. Si fue Gina, Eva dice la verdad y Gina miente: cumple.', { eva: 0, gina: 1 }],
        ['Si fue Eva, Gina dice la verdad y Eva miente: también cumple. Faltaría otra pista.', { eva: 1, gina: 0, duda: 1 }],
      ], 'Frases opuestas: una es verdad y la otra mentira, sin saber cuál. Eso decide a los demás.'),
      xpHaz('fichas', 'De estos tres, **exactamente uno** miente. Ubícalos.', { slots: Z(174), fichas: ['Hugo', 'Inés', 'Juan'], meta: [['Hugo', 'Juan'], 'Inés'], alto: 214, fondo: K => globo(K, 20, 'Hugo', '«Inés miente»', 'fa') + globo(K, 58, 'Inés', '«Juan miente»', 'fg') + globo(K, 96, 'Juan', '«Hugo dice la verdad»', 'ff'), pista: 'Hugo e Inés: si Inés dijera la verdad, Hugo mentiría y Juan también.' }, 'Hugo e Inés se contradicen: uno miente. Si fuera Hugo, también mentiría Juan. Miente Inés.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una isla cada uno dice siempre la verdad o siempre miente. Kira habla por las dos. Ubícalas.', { slots: Z(132), fichas: ['Kira', 'Lola'], meta: ['Kira', 'Lola'], alto: 174, fondo: K => globo(K, 34, 'Kira', '«Al menos una de las dos miente»', 'fa'), pista: 'Si Kira mintiera, su frase sería falsa: ninguna mentiría. ¿Se puede?' }, 'Si Kira mintiera, su frase sería cierta: choca. Dice la verdad, así que miente Lola.')],
  ], 'Suponer hasta que choque, revisar a cada sospechoso y aprovechar las frases opuestas.');
}
