// Lecciones muy detalladas del mundo «icf-cn-ondas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Ondas, Luz y Sonido», para quien no sabe nada de física: cada palabra (cresta, λ, hercio, normal, foco…) se
// dibuja antes de usarse, cada cuenta se resuelve despacio antes del ejercicio que la pide y los errores típicos se ven como
// situaciones. Tres simulaciones propias: el sonido que se ve, el eco que se lanza y la lente que enfoca. Ejemplos propios.
{
  const R = Math.round, PI2 = 2 * Math.PI;
  const mil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');
  const num = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Aire visto de lado como rayitas: quedan juntas donde está apretado y separadas donde está suelto. `lam`: de un apretón al
  // siguiente (px); `mod` (0 a 0.9): qué tanto se aprieta; `g`: fase en vueltas (la onda avanza al crecer); `hasta`: el frente.
  const aire = (K, x0, x1, y0, y1, lam, mod, g = 0, hasta = x1, cls = 'la') => {
    const a = mod * lam / PI2;
    let h = '';
    for (let x = x0; x <= x1 + 0.01; x += 6.5) {
      const q = x + a * Math.cos(PI2 * ((x - x0) / lam - g)) * Math.max(0, Math.min(1, (hasta - x) / 24));
      h += K.l(Math.max(x0, Math.min(x1, q)), y0, Math.max(x0, Math.min(x1, q)), y1, cls);
    }
    return h;
  };
  const parlante = K => K.r(14, 54, 12, 28, 'fz', 2) + `<g class="xv-vibra">${K.p([[26, 54], [46, 36], [46, 100], [26, 82]], 'fg')}</g>`;
  // Lo que se cree frente a lo que pasa: cada fila es una situación dibujada dos veces. La de la izquierda aparece con
  // v.f1, v.f2…; la de la derecha, con v.g1, v.g2… filas: [dibujo(K, x, y), rótulo, dibujo(K, x, y), rótulo].
  const frente = filas => (v, K) => {
    let h = K.t(87, 16, 'lo que se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([izq, ti, der, td], i) => {
      const y = 24 + i * 66;
      h += K.r(8, y, 158, 60, 'fc d', 8) + K.r(174, y, 158, 60, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], izq(K, 8, y) + K.t(87, y + 53, ti, 's tf'));
      h += K.f(v[`g${i + 1}`], K.r(174, y, 158, 60, 'fo', 8) + der(K, 174, y) + K.t(253, y + 53, td, 's'));
    });
    return h;
  };
  const F0 = { f1: 0, f2: 0, f3: 0, g1: 0, g2: 0, g3: 0 };

  // ------------------------------------------------------------------------------------------------- simulaciones propias
  // El sonido que se ve: un parlante aprieta y suelta el aire. En el aire todo sonido va a 340 m/s, así que de un apretón al
  // siguiente hay λ = 340 ÷ f. El volumen cambia cuánto se aprieta el aire (la amplitud), no esa distancia.
  SIM.modelos['ondas-sonido'] = {
    alto: 160, v: { f: 340, A: 2 },
    mandos: { f: { min: 170, max: 680, paso: 170, et: 'Frecuencia del parlante (Hz)' }, A: { min: 1, max: 4, paso: 1, et: 'Volumen (amplitud)' } },
    calc: v => ({ lam: 340 / v.f, tono: v.f < 255 ? 'grave' : v.f < 425 ? 'medio' : v.f < 595 ? 'agudo' : 'muy agudo', vol: ['suave', 'suave', 'medio', 'fuerte', 'muy fuerte'][R(v.A)] }),
    dib(v, K, c) {
      const L = c.lam * 65, a = 60 + L / 4;
      let h = parlante(K) + K.r(56, 32, 268, 72, 'fc', 6) + aire(K, 60, 320, 40, 96, L, 0.2 * v.A);
      h += K.l(a, 114, a + L, 114, 'lm') + K.l(a, 109, a, 119, 'lm') + K.l(a + L, 109, a + L, 119, 'lm');
      h += K.t(14, 20, `${R(v.f)} Hz: ${c.tono}`, 's', 'start') + K.t(326, 20, `volumen: ${c.vol}`, 's', 'end');
      return h + K.t(190, 134, `de un apretón al siguiente: ${num(c.lam)} m`, 's ta') + K.t(190, 154, 'en el aire: 340 m/s', 's tm');
    },
    lee: (v, c) => `$\\lambda = \\dfrac{340}{${v.f}} = ${num(c.lam)}\\ \\text{m}$`,
    dice: (v, c) => `A ${v.f} Hz suena ${c.tono}. El volumen aprieta más el aire, pero no cambia la distancia.`,
  };
  // El eco que se lanza: el sonido va hasta la pared y vuelve. Recorre 2 · d y tarda 2 · d ÷ 340. `p` (0 a 1) es por dónde
  // va el viaje, para la explicación que corre sola.
  SIM.modelos['ondas-eco'] = {
    alto: 170, v: { d: 170, p: 1 },
    mandos: { d: { min: 85, max: 680, paso: 85, et: 'Distancia a la pared (m)' } },
    calc: v => ({ rec: 2 * v.d, t: 2 * v.d / 340 }),
    dib(v, K, c) {
      const xw = 60 + v.d / 680 * 250, ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = VV.suelo(120) + VV.persona(36, 110) + K.r(xw, 34, 12, 86, 'fz', 2);
      h += VV.flecha(54, 66, 54 + (xw - 58) * ida, 66, 'la') + VV.flecha(xw - 4, 88, xw - 4 - (xw - 58) * vue, 88, 'lg');
      if (xw > 150) h += K.f(ida, K.t((54 + xw) / 2, 58, 'ida', 's ta')) + K.f(vue, K.t((54 + xw) / 2, 106, 'vuelta', 's tg'));
      h += K.cota(36, 132, xw, 132, `${R(v.d)} m`);
      return h + K.f(vue, K.t(14, 24, `recorre ${mil(c.rec)} m`, 's', 'start') + VV.num(300, 26, num(c.t), 's', 'ta', 'end'));
    },
    lee: (v, c) => `$2 \\cdot ${v.d} = ${c.rec}\\ \\text{m}$ · $\\dfrac{${c.rec}}{340} = ${num(c.t)}\\ \\text{s}$`,
    dice: (v, c) => `El sonido va y vuelve: recorre ${mil(c.rec)} m y el eco tarda ${num(c.t)} s.`,
  };
  // La lente que enfoca: una lente delgada de vidrio (índice 1.5) con dos caras de radio R tiene el foco a f = R
  // (1/f = (n − 1) · 2/R). La pantalla está a 6 cm: solo se ve nítido cuando el foco cae en ella.
  SIM.modelos['ondas-lente'] = {
    alto: 170, v: { R: 12 },
    mandos: { R: { min: 4, max: 12, paso: 2, et: 'Radio de las caras (cm): menos, más curva' } },
    calc: v => ({ f: v.R, en: Math.abs(v.R - 6) < 0.05 }),
    dib(v, K, c) {
      const Rp = K.n(18 * v.R), F = 100 + 18 * c.f, man = 30 * Math.abs(1 - 6 / c.f);
      let h = K.l(14, 85, 326, 85, 'lm d') + `<path class="xf fa" d="M100 33 A${Rp} ${Rp} 0 0 1 100 137 A${Rp} ${Rp} 0 0 1 100 33 Z"/>`;
      for (const d of [-30, -15, 15, 30]) {
        const ye = 85 + d * (1 - 6 / c.f);
        h += VV.flecha(14, 85 + d, 60, 85 + d, 'lg') + K.l(60, 85 + d, 100, 85 + d, 'lg') + K.l(100, 85 + d, 208, ye, 'lg');
        if (c.f > 6.05) h += K.l(208, ye, F, 85, 'lm d');
      }
      h += K.l(208, 30, 208, 140, 'gr') + K.t(208, 22, 'pantalla a 6 cm', 's tm');
      h += c.en ? VV.punto(208, 85, 'fG') : K.l(208, 85 - man, 208, 85 + man, 'lf gr') + K.c(F, 85, 4, 'fG');
      return h + K.t(14, 160, `foco a ${num(c.f)} cm de la lente`, 's', 'start') + K.t(326, 160, c.en ? 'imagen nítida' : 'imagen borrosa', `s ${c.en ? 'to' : 'tf'}`, 'end');
    },
    lee: (v, c) => `Foco a $${num(c.f)}$ cm de la lente · pantalla a $6$ cm`,
    dice: (v, c) => (c.en ? 'Los rayos se juntan justo en la pantalla: la imagen queda nítida.'
      : c.f > 6 ? 'Lente poco curva: dobla poco la luz y los rayos aún no se juntan al llegar a la pantalla.'
        : 'Lente muy curva: los rayos se cruzan antes de la pantalla y llegan otra vez abiertos.'),
  };

  // =============================================================================== 1 · frecuencia y longitud de onda
  {
    // Una cuerda (vibra atravesada) y un resorte (vibra hacia adelante y atrás).
    const lados = (v, K) => {
      const g = v.g, ym = 52 - 18 * Math.sin(PI2 * (130 / 90 - g)), xr = 170 + 9 * Math.cos(PI2 * (130 / 60 - g));
      let h = K.f(v.a, K.c(24, 52, 8, 'fz') + VV.onda(40, 52, 264, 18, 90, g, 'la gr') + K.l(308, 26, 308, 78, 'gr') + K.c(170, ym, 6, 'fF'));
      h += K.f(v.c, K.ar(196, 66, 196, 34, 'lf') + K.ar(196, 38, 196, 70, 'lf') + K.ar(226, 16, 286, 16, 'lm') + K.t(170, 100, 'transversal: vibra atravesada', 's tf'));
      h += K.f(v.b, K.c(24, 150, 8, 'fz') + aire(K, 40, 300, 132, 168, 60, 0.75, g, 300, 'la') + K.l(308, 124, 308, 176, 'gr') + K.l(xr, 128, xr, 172, 'lf gr'));
      h += K.f(v.d, K.ar(186, 120, 154, 120, 'lf') + K.ar(158, 120, 190, 120, 'lf') + K.ar(226, 120, 286, 120, 'lm'));
      return h + K.f(v.e, K.t(170, 196, 'longitudinal: va y viene al avanzar', 's tf'));
    };
    // Las partes de una onda congelada.
    const partes = (v, K) => {
      const y = x => 96 - 34 * Math.sin(PI2 * (x - 30) / 160);
      let h = K.pl(Array.from({ length: 146 }, (_, i) => [30 + 2 * i, y(30 + 2 * i)]), 'la gr');
      h += K.f(v.a, K.l(30, 96, 320, 96, 'lm d') + K.t(150, 88, 'equilibrio', 's tm'));
      h += K.f(v.b, K.c(70, 62, 5, 'fG') + K.c(230, 62, 5, 'fG') + K.t(230, 50, 'cresta', 's tg') + K.c(150, 130, 5, 'fF') + K.t(150, 152, 'valle', 's tf'));
      h += K.f(v.c, K.l(70, 96, 70, 62, 'lo gr') + K.t(70, 114, 'amplitud', 's to'));
      h += K.f(v.d, K.l(70, 32, 230, 32, 'lg') + K.l(70, 26, 70, 38, 'lg') + K.l(230, 26, 230, 38, 'lg') + K.t(150, 24, 'longitud de onda', 's tg'));
      return h + K.f(v.e, K.t(170, 182, 'longitud de onda: letra λ («lambda»)', 's ta') + K.t(170, 202, 'se mide en metros', 's tm'));
    };
    // Medir una longitud de onda con dos marcas sobre una regla en metros.
    const marca = (v, K) => {
      const X = m => 30 + m * 35, y = m => 70 - 30 * Math.cos(PI2 * (m - 1) / 3);
      let h = K.pl(Array.from({ length: 161 }, (_, i) => [X(i / 20), y(i / 20)]), 'la gr') + K.l(X(0), 134, X(8), 134, 'lm');
      for (let m = 0; m <= 8; m++) h += K.l(X(m), 130, X(m), 138, 'lm') + K.t(X(m), 154, m, 's tm');
      h += K.l(X(1), 30, X(1), 134, 'lg d') + K.l(X(v.d), 30, X(v.d), 134, 'lf d') + K.c(X(1), y(1), 5, 'fG') + K.c(X(v.d), y(v.d), 5, 'fF');
      return h + K.l(X(1), 116, X(v.d), 116, 'lf') + K.t(X(8), 20, `entre las marcas: ${num(v.d - 1)} m`, 's tf', 'end') + K.t(X(0), 20, 'regla en metros', 's tm', 'start');
    };
    // Un corcho sube y baja: contar vibraciones y mirar el reloj.
    const cuenta = (v, K) => {
      const n = v.n, fin = 40 + 32.5 * n;
      let h = K.l(40, 64, 304, 64, 'lm d') + K.l(40, 100, 304, 100, 'lm');
      [0, 1, 2].forEach(s => { h += K.l(40 + 130 * s, 96, 40 + 130 * s, 104, 'lm') + K.t(40 + 130 * s, 120, `${s} s`, 's tm'); });
      h += K.pl(Array.from({ length: Math.max(2, R((fin - 40) / 1.3) + 1) }, (_, i) => { const x = Math.min(fin, 40 + 1.3 * i); return [x, 64 - 22 * Math.sin(PI2 * (x - 40) / 32.5)]; }), 'la gr');
      h += K.c(fin, 64 - 22 * Math.sin(PI2 * (fin - 40) / 32.5), 6, 'fF');
      for (let k = 1; k <= 8; k++) h += K.f(v.a * (n >= k - 0.5 ? 1 : 0), K.t(40 + 32.5 * (k - 0.75), 32, k, 's tg'));
      h += K.f(v.a, K.t(170, 144, '8 vibraciones en 2 s', 's'));
      h += K.f(v.b, K.t(170, 164, 'frecuencia: 8 ÷ 2 = 4 Hz', 'tg'));
      h += K.f(v.e, K.t(170, 184, 'Hz, hercio: vibraciones cada segundo', 's tm'));
      h += K.f(v.c, K.t(170, 206, 'periodo: 1 ÷ 4 = 0.25 s', 'to'));
      return h + K.f(v.d, K.t(170, 226, 'más frecuencia, menos periodo', 's ta'));
    };
    // Ondas en fila: en un segundo salen f ondas de largo λ.
    const fila = (v, K) => {
      const fr = 40 + 88 * v.n;
      let h = `<g class="xv-vibra">${K.c(24, 60, 9, 'ff')}</g>` + K.l(40, 60, 310, 60, 'lm d');
      h += K.pl(Array.from({ length: Math.max(2, R(88 * v.n / 2) + 1) }, (_, i) => { const x = Math.min(fr, 40 + 2 * i); return [x, 60 - 20 * Math.sin(PI2 * (fr - x) / 88)]; }), 'la gr');
      [0, 1, 2].forEach(k => { h += K.f(v.a * (v.n >= k + 0.9 ? 1 : 0), K.cota(40 + 88 * k, 92, 128 + 88 * k, 92, '4 m', 'tg')); });
      h += K.f(v.b, K.t(170, 140, 'en 1 s salen 3 ondas: 3 Hz', 's'));
      h += K.f(v.c, K.t(170, 162, '3 × 4 m = 12 m en un segundo', 'tg'));
      h += K.f(v.d, K.t(170, 186, 'rapidez = λ × f = 12 m/s', 'ta'));
      return h + K.f(v.e, K.t(170, 210, 'longitud: λ = rapidez ÷ frecuencia', 's to'));
    };
    // Un parlante aprieta y suelta el aire.
    const sonido = (v, K) => {
      const fr = 56 + 228 * v.fr, a = 0.7 * 76 / PI2, xm = 170 + a * Math.cos(PI2 * (114 / 76 - v.g)) * Math.max(0, Math.min(1, (fr - 170) / 24));
      let h = parlante(K) + K.r(52, 30, 240, 76, 'fc', 6) + aire(K, 56, 284, 38, 98, 76, 0.7, v.g, fr) + VV.persona(314, 76);
      h += K.f(v.a, K.t(170, 18, 'juntas: apretado · separadas: suelto', 's tm'));
      h += K.f(v.c, K.l(xm, 34, xm, 102, 'lf gr') + K.t(170, 128, 'cada parte del aire solo va y viene', 's tf'));
      h += K.f(v.d, K.t(170, 150, 'avanza unos 340 m en cada segundo', 's ta'));
      return h + K.f(v.e, K.t(170, 172, 'sin aire (vacío): no hay sonido', 's tg'));
    };
    // Tono y volumen, cada uno con su par de tiras de aire.
    const tono = (v, K) => {
      const tira = (x, y, lam, mod, rot, f) => K.r(x - 4, y - 4, 148, 42, 'fc d', 6) + K.f(f, K.r(x - 4, y - 4, 148, 42, 'fc', 6) + aire(K, x, x + 140, y, y + 34, lam, mod) + K.t(x + 70, y + 54, rot, 's'));
      let h = K.t(170, 16, 'el tono es la frecuencia', 's tg') + K.t(170, 104, 'el volumen es la amplitud', 's to');
      h += tira(20, 28, 78, 0.6, 'grave: 110 Hz', v.a) + tira(180, 28, 26, 0.6, 'agudo: 880 Hz', v.b);
      h += tira(20, 116, 39, 0.2, 'suave: poca amplitud', v.c) + tira(180, 116, 39, 0.85, 'fuerte: mucha amplitud', v.d);
      return h + K.f(v.e, K.t(170, 196, 'en el mismo aire, todos: 340 m/s', 's ta')) + K.f(v.h, K.t(170, 216, 'oímos de 20 a 20 000 Hz', 's tm'));
    };
    // Un timbre y un bombillo en un frasco al que se le saca el aire. v.aire va de 100 a 0.
    const medios = (v, K) => {
      const q = v.aire / 100;
      let h = K.l(92, 152, 248, 152, 'gr') + K.r(112, 28, 116, 124, 'fc', 34) + VV.particulas(122, 40, 96, 104, R(26 * q), { r: 3, a: 10 });
      h += K.c(150, 104, 15, 'fg') + K.l(150, 119, 150, 150, 'lm') + `<g class="xv-vibra">${K.c(169, 96, 4, 'fz')}</g>`;
      h += K.c(196, 92, 11, 'fG') + K.r(191, 102, 10, 9, 'fz', 2) + K.l(196, 111, 196, 150, 'lm');
      h += K.f(v.s * q, [16, 28, 40].map(r => K.arc(104, 100, r, 150, 210, 'la')).join(''));
      h += VV.persona(40, 100, q > 0.05 ? 'lo oye' : 'silencio') + K.f(v.l, VV.flecha(232, 94, 274, 98, 'lg')) + VV.persona(300, 100, 've la luz');
      h += K.f(v.c, K.t(170, 18, 'luz, radio, microondas, rayos X', 's tg'));
      h += K.f(v.a, K.t(170, 178, 'mecánica: necesita un medio', 's ta'));
      h += K.f(v.b, K.t(170, 198, 'electromagnética: cruza el vacío', 's tg'));
      return h + K.f(v.d, K.t(170, 218, 'en el vacío: 300 000 km por segundo', 's tm'));
    };
    // El rayo y el trueno.
    const nube = (K, x) => K.c(x - 14, 36, 12, 'fz') + K.c(x + 2, 28, 13, 'fz') + K.c(x + 16, 38, 12, 'fz') + K.pl([[x + 4, 48], [x - 6, 76], [x + 8, 76], [x - 2, 110]], 'lg gr');
    const trueno = (v, K) => {
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, 280);
      h += K.f(v.l, VV.flecha(258, 60, 60, 80, 'lg') + K.t(14, 22, 'la luz llega casi al instante', 's tg', 'start'));
      for (let r = 30; r <= 230 * v.s + 0.01; r += 28) h += K.arc(280, 92, r, 172, 184, 'la');
      h += K.f(v.s, K.t(170, 136, `trueno: ${R(v.t)} s después`, 'ta'));
      h += K.f(v.a, K.t(170, 158, 'cada segundo avanza 340 m', 's'));
      h += K.f(v.b, K.t(170, 180, '340 × 4 = 1 360 m', 'tg'));
      return h + K.f(v.c, K.t(170, 202, 'casi 1.4 km', 's to'));
    };
    const tormenta = (v, K) => {
      const X = m => 40 + m * 280 / 3400, xr = X(2040), rec = 340 * v.t, xf = Math.max(14, xr - rec * 280 / 3400);
      let h = VV.suelo(110) + VV.persona(40, 100) + nube(K, xr) + VV.flecha(xr - 8, 84, xf, 84, 'la gr');
      h += K.cota(40, 124, xr, 124, '2 040 m') + K.t(326, 141, `340 × ${R(v.t)} = ${mil(rec)} m`, 's ta', 'end');
      return h + K.t(14, 20, rec < 2040 ? 'el trueno aún no llega' : rec > 2040 ? 'ya pasó de largo' : 'llega justo ahora', 's', 'start');
    };
    // Tres ideas equivocadas, cada una frente a lo que pasa.
    const errores = frente([
      [(K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 21.5, y + 14, 5, 'fn d') + VV.flecha(x + 32, y + 10, x + 102, y + 10, 'lf') + K.c(x + 113.5, y + 14, 5, 'fF'), 'el corcho viaja',
        (K, x, y) => VV.onda(x + 10, y + 26, 138, 7, 46, 0, 'lm') + K.c(x + 67.5, y + 14, 5, 'fG') + K.ar(x + 88, y + 30, x + 88, y + 6, 'lo') + K.ar(x + 88, y + 10, x + 88, y + 34, 'lo'), 'sube, baja y se queda'],
      [(K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lf') + VV.onda(x + 20, y + 32, 70, 5, 35, 0, 'lm'), 'el agudo llega antes',
        (K, x, y) => K.c(x + 12, y + 23, 4, 'fz') + VV.onda(x + 20, y + 14, 118, 5, 13, 0, 'lo') + VV.onda(x + 20, y + 32, 118, 5, 35, 0, 'lo'), 'llegan a la vez'],
      [(K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + [20, 38, 56, 74, 92].map(r => K.arc(x + 22, y + 22, r, -20, 20, 'lf')).join('') + K.c(x + 136, y + 22, 6, 'fz'), 'se oye en el espacio',
        (K, x, y) => K.c(x + 22, y + 22, 9, 'fG') + VV.flecha(x + 36, y + 22, x + 124, y + 22, 'lg') + K.c(x + 136, y + 22, 6, 'fz'), 'solo llega la luz'],
    ]);

    xpDetalla('icf-cn-ondas-1', {
      luego: {
        'Viaja la energía': [['Paso a paso: atravesada o hacia adelante',
          xpMira('dibujo', 'El medio puede vibrar de **dos maneras** mientras la onda avanza. Compara una **cuerda** con un **resorte**.', { dib: lados, v: { g: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
            ['Toda onda avanza, pero las partes del medio pueden moverse de dos maneras.', {}],
            ['En una cuerda, la onda avanza hacia el poste y cada trozo sube y baja.', { a: 1, g: 0.5 }],
            ['El trozo vibra atravesado al avance: es una onda transversal.', { c: 1, g: 1 }],
            ['En un resorte largo, empujas y jalas una punta: viajan zonas apretadas.', { b: 1, g: 1.5 }],
            ['Cada vuelta va y viene en la misma dirección en que avanza la onda.', { d: 1, g: 2 }],
            ['Esa es una onda longitudinal. El sonido es de esta clase.', { e: 1, g: 2.5 }],
          ], 'Transversal: el medio vibra atravesado al avance. Longitudinal: vibra en la misma dirección del avance.'),
          xpHaz('hoja', 'Pon al margen cómo vibra el medio en cada onda.', { modo: 'margen', rotulos: ['transversal', 'longitudinal'], meta: [0, 1, 0, 1], paras: [['La cuerda de una guitarra que tiembla de lado a lado'], ['Un resorte de juguete al que le empujan una punta'], ['«La ola» del estadio: la gente se para y se sienta'], ['El sonido de un tambor que viaja por el aire']], pista: 'Compara hacia dónde se mueve cada parte con la dirección en que avanza la onda.' }, 'De lado frente al avance: transversal. En la misma dirección del avance: longitudinal.')],
        ['Paso a paso: cresta, valle y la letra λ',
          xpMira('dibujo', 'Para medir una onda primero hay que **nombrar sus partes**. Aquí aparece una letra nueva: **λ**.', { dib: partes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
            ['Congela una onda, como en una foto, para ponerle nombre a sus partes.', {}],
            ['La línea del medio es donde estaría la cuerda quieta: el equilibrio.', { a: 1 }],
            ['El punto más alto es la cresta y el más bajo, el valle.', { b: 1 }],
            ['La amplitud va del equilibrio a la cresta. No es de valle a cresta.', { c: 1 }],
            ['La longitud de onda es la distancia entre dos crestas seguidas.', { d: 1 }],
            ['Se escribe con la letra griega lambda, λ, y se mide en metros.', { e: 1 }],
          ], 'Amplitud: del equilibrio a la cresta. Longitud de onda, λ: de una cresta a la siguiente.'),
          xpHaz('dibujo', 'Una marca está en una cresta. Arrastra la **otra marca** hasta que entre las dos haya **una longitud de onda**.', { dib: marca, v: { d: 2.5 }, metas: { d: 4 }, alto: 226,
            manijas: [{ k: 'd', min: 1.5, max: 8, paso: 0.5, et: 'marca de la derecha (m)' }], pista: 'Busca el siguiente punto que esté igual de alto que el primero.' }, 'De la cresta en 1 m a la cresta siguiente, en 4 m: $\\lambda = 3$ m.')]],
        'Medir una onda': [['Paso a paso: contar vibraciones',
          xpMira('dibujo', '**Frecuencia** y **periodo** salen de contar vibraciones y mirar el reloj. Mira un corcho en el agua.', { dib: cuenta, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 236 }, [
            ['Una vibración completa es subir, bajar y volver al punto de partida.', { n: 1 }],
            ['Este corcho hizo 8 vibraciones completas mientras pasaban 2 segundos.', { n: 8, a: 1 }],
            ['La frecuencia reparte: cuántas vibraciones tocan en cada segundo.', { b: 1 }, '$8 \\div 2 = 4$'],
            ['Su unidad es el hercio, Hz: 4 Hz son 4 vibraciones cada segundo.', { e: 1 }],
            ['El periodo es al revés: cuánto tiempo tarda una sola vibración.', { c: 1 }, '$1 \\div 4 = 0.25$'],
            ['Son inversos: si la frecuencia sube, el periodo baja.', { d: 1 }],
          ], 'Frecuencia = vibraciones ÷ segundos, en hercios (Hz). Periodo = 1 ÷ frecuencia, en segundos.'),
          xpHaz('casillas', 'Un colibrí bate las alas **200 veces** en **4 s**.', { filas: [{ tex: 'frecuencia del aleteo', r: '50 Hz' }, { tex: 'periodo: lo que tarda un aleteo', r: '0.02 s' }], fichas: ['50 Hz', '0.02 s', '800 Hz', '0.5 s', '4 Hz'], pista: 'Reparte los aleteos entre los segundos; el periodo es 1 entre ese resultado.' }, '$200 \\div 4 = 50$ Hz y $1 \\div 50 = 0.02$ s.')],
        ['Paso a paso: la cuenta de la rapidez',
          xpMira('dibujo', 'La fórmula **v = λ · f** no se memoriza a ciegas: sale de **poner ondas en fila**.', { dib: fila, v: { n: 0, a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 220 }, [
            ['Cada vez que la mano vibra una vez, sale una onda completa.', { n: 1 }],
            ['Esa onda mide una longitud de onda: aquí λ vale 4 metros.', { a: 1 }],
            ['La mano vibra 3 veces por segundo: en un segundo salen 3 ondas.', { n: 3, b: 1 }],
            ['Puestas en fila, la primera ya va en 12 metros: 3 veces 4.', { c: 1 }, '$3 \\times 4 = 12$'],
            ['Recorrió 12 metros en un segundo: su rapidez es 12 m/s.', { d: 1 }, '$v = \\lambda \\cdot f$'],
            ['Al revés: la longitud es la rapidez dividida entre la frecuencia.', { e: 1 }, '$\\lambda = v \\div f$'],
          ], 'En un segundo salen f ondas de largo λ: rapidez = λ × f. Para la longitud, rapidez ÷ frecuencia.'),
          simHaz('onda', 'Esta onda viaja a 8 m/s. Mueve la **frecuencia** hasta que cada onda mida **1 m**.', { v: { f: 2, A: 2 }, mueve: ['f'], hasta: c => c.lam === 1, sol: { f: 8 } }, 'Para que $\\lambda \\cdot f$ dé 8 con $\\lambda = 1$ m, hacen falta 8 ondas por segundo.')]],
        'La rapidez': [['El sonido: aire que se aprieta',
          xpMira('dibujo', 'El **sonido** también es una onda, pero no se ve. Mira qué le hace un parlante al **aire**.', { dib: sonido, v: { fr: 0, g: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
            ['Un parlante vibra: su cono empuja el aire de adelante y luego lo suelta.', { fr: 0.2, g: 0.25 }],
            ['El aire empujado queda apretado y empuja al aire que sigue.', { fr: 0.55, g: 1, a: 1 }],
            ['Así viajan zonas apretadas y zonas sueltas: eso es el sonido.', { fr: 1, g: 2 }],
            ['El aire no viaja hasta tu oído: cada parte solo va y viene.', { g: 2.5, c: 1 }],
            ['En el aire avanza unos 340 metros cada segundo: más de tres canchas de fútbol.', { g: 3, d: 1 }],
            ['Sin aire no hay qué apretar: en el vacío el sonido no viaja.', { g: 3.5, e: 1 }],
          ], 'El sonido: zonas de aire apretado y suelto que viajan a unos 340 m/s. Sin un medio no hay sonido.'),
          simHaz('ondas-sonido', 'Sube la **frecuencia** del parlante hasta que de un apretón al siguiente haya **0.5 m**.', { v: { f: 170, A: 2 }, mueve: ['f'], hasta: c => c.lam === 0.5, sol: { f: 680 },
            predice: { q: 'Si el parlante vibra más veces por segundo, los apretones de aire quedan…', ops: ['más juntos', 'más separados', 'igual'], bien: 0, porque: 'El aire lleva todos los sonidos a 340 m/s: más apretones por segundo van más juntos.' } }, 'En el mismo aire, más frecuencia da menos longitud de onda: $340 \\div 680 = 0.5$ m.')],
        ['Agudo o fuerte: tono y volumen',
          xpMira('dibujo', 'Subir el **volumen** y cantar más **agudo** no son lo mismo. Cada uno cambia una medida distinta de la onda.', { dib: tono, v: { a: 0, b: 0, c: 0, d: 0, e: 0, h: 0 }, alto: 226 }, [
            ['Dos cosas distintas cambian en un sonido: el tono y el volumen.', {}],
            ['Un bajo vibra pocas veces por segundo: suena grave.', { a: 1 }],
            ['Un pito vibra muchas veces por segundo: suena agudo. El tono es la frecuencia.', { b: 1 }],
            ['Si tocas suave, el aire se aprieta poco: la amplitud es pequeña.', { c: 1 }],
            ['Si tocas fuerte, se aprieta mucho. El volumen es la amplitud.', { d: 1 }],
            ['Grave o agudo, suave o fuerte: en el mismo aire todos viajan igual de rápido.', { e: 1 }],
            ['El oído humano capta de unos 20 a 20 000 Hz; más arriba es ultrasonido.', { h: 1 }],
          ], 'Tono (grave o agudo): frecuencia. Volumen (suave o fuerte): amplitud. La rapidez no depende de ellos.'),
          simHaz('ondas-sonido', 'Este pito suena agudo y suave. Déjalo lo **más grave** y lo **más fuerte** que permitan los mandos.', { v: { f: 680, A: 1 }, hasta: (c, v) => v.f === 170 && v.A === 4, sol: { f: 170, A: 4 } }, 'Grave: menos frecuencia. Fuerte: más amplitud. Son dos mandos que no dependen uno del otro.')],
        ['Con medio o sin medio',
          xpMira('dibujo', 'Hay ondas que **necesitan un medio** y ondas que **no**. Un timbre y un bombillo en un frasco lo muestran.', { dib: medios, v: { aire: 100, s: 0, l: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 228 }, [
            ['Dentro de un frasco con aire hay un timbre que suena y un bombillo encendido.', { s: 1, l: 1 }],
            ['El sonido necesita un medio que vibre: aire, agua, una pared. Es una onda mecánica.', { a: 1 }],
            ['Una bomba saca el aire del frasco: poco a poco el timbre deja de oírse.', { aire: 40 }],
            ['Sin aire, adentro queda vacío: el timbre sigue golpeando, pero no se oye.', { aire: 0 }],
            ['El bombillo se sigue viendo: la luz no necesita ningún medio.', { b: 1 }],
            ['La luz es una onda electromagnética, como la radio y los rayos X.', { c: 1 }],
            ['En el vacío, toda la luz va a unos 300 000 km cada segundo, sea del color que sea.', { d: 1 }],
          ], 'Mecánicas (sonido, olas, temblores): necesitan medio. Electromagnéticas (luz, radio): cruzan el vacío.'),
          xpHaz('dibujo', 'Saca el **aire** del frasco hasta que el timbre **ya no se oiga**. Fíjate en qué pasa con la luz.', { dib: medios, v: { aire: 100, s: 1, l: 1, a: 0, b: 0, c: 0, d: 0 }, metas: { aire: 0 }, alto: 226,
            manijas: [{ k: 'aire', min: 0, max: 100, paso: 25, et: 'aire que queda en el frasco (%)' }], pista: 'El sonido necesita algo que vibre entre el timbre y tu oído.' }, 'Sin aire el sonido no pasa, pero la luz del bombillo sigue llegando: no necesita medio.')]],
        'Más difícil: cuando la onda cambia de medio': [['Paso a paso: del trueno a la distancia',
          xpMira('dibujo', 'Se ve el **rayo** y un rato después suena el **trueno**. Con ese tiempo se saca **a qué distancia** cayó.', { dib: trueno, v: { l: 0, s: 0, t: 0, a: 0, b: 0, c: 0 }, alto: 212 }, [
            ['En una tormenta, el rayo produce luz y sonido en el mismo instante.', {}],
            ['La luz viaja tan rápido que te llega casi de inmediato: ves el destello.', { l: 1 }],
            ['El sonido va mucho más lento: el trueno viene en camino mientras cuentas.', { s: 0.5, t: 2 }],
            ['Llega a los 4 segundos. Cada segundo, el sonido avanzó 340 metros.', { s: 1, t: 4, a: 1 }],
            ['Multiplica la rapidez por el tiempo: 340 por 4 son 1 360 metros.', { b: 1 }, '$340 \\times 4 = 1\\,360$'],
            ['Mil metros hacen un kilómetro: el rayo cayó a casi 1.4 km.', { c: 1 }, '$1\\,360 \\div 1\\,000 = 1.36$'],
          ], 'Distancia del rayo = 340 m/s × los segundos que tarda el trueno. Entre 1 000 para pasar a km.'),
          xpHaz('dibujo', 'Otro rayo cayó a **2 040 m**. Pon cuántos **segundos** tarda en llegarte su trueno.', { dib: tormenta, v: { t: 2 }, metas: { t: 6 }, alto: 200,
            manijas: [{ k: 't', min: 1, max: 10, paso: 1, et: 'segundos entre el rayo y el trueno' }], pista: 'Busca cuántas veces caben 340 m en esa distancia.' }, '$2\\,040 \\div 340 = 6$ s.')],
        ['Errores sobre las ondas',
          xpMira('dibujo', 'Antes del final, **tres ideas equivocadas** muy comunes, cada una frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una creencia y, al lado, lo que ocurre en realidad.', {}],
            ['Se cree que la ola arrastra al corcho hasta la orilla, como una banda que lo lleva.', { f1: 1 }],
            ['En realidad el corcho sube, baja y se queda. Lo que viaja es la energía.', { g1: 1 }],
            ['Se cree que un sonido agudo viaja más rápido que uno grave.', { f2: 1 }],
            ['En el mismo aire todos van a 340 m/s: la rapidez la pone el medio.', { g2: 1 }],
            ['En las películas, las naves explotan con estruendo en el espacio.', { f3: 1 }],
            ['En el vacío no hay medio que vibre: se vería la luz, pero no se oiría nada.', { g3: 1 }],
          ], 'Viaja la energía, no la materia; la rapidez la pone el medio; sin medio no hay sonido, pero sí luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En una cuerda, la cinta amarrada en la mitad viaja hasta el poste con la onda'], ['Un trueno grave y un pito agudo recorren 340 m de aire en el mismo tiempo'], ['Si gritas más fuerte, tu voz llega antes al otro lado de la cancha'], ['Un astronauta ve la explosión de un cohete lejano, pero no la oye']], pista: 'Revisa en cada una qué es lo que viaja y quién decide la rapidez.' }, 'La rapidez la pone el aire, no el tono ni el volumen; y sin medio no hay sonido, pero sí luz.')]],
      },
      practica: {
        'Medir una onda': ['ondas-mide-cuerda'],
        'Paso a paso: contar vibraciones': ['ondas-destello-corcho'],
        'Paso a paso: la cuenta de la rapidez': ['ondas-cresta-orilla'],
        'Agudo o fuerte: tono y volumen': ['ondas-pito-pantalla'],
        'Más difícil: cuando la onda cambia de medio': ['ondas-dos-cuerdas'],
        'Paso a paso: del trueno a la distancia': ['completa-solucion'],
        'Errores sobre las ondas': ['caza-error'],
      },
      cierre: 'Una onda lleva energía, no materia. El medio pone la rapidez, $v = \\lambda f$; el tono es frecuencia y el volumen, amplitud.',
    });
  }

  // ====================================================================================== 2 · reflexión y refracción
  {
    // El rayo y el ángulo con la mesa. Con v.q se marca lo que falta para la perpendicular; con v.m no se rotula el rayo.
    const rayos = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 180 - v.g);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'mesa', 's tm', 'end');
      h += K.f(v.p, K.l(170, 150, 170, 30, 'lm d') + K.t(178, 24, 'perpendicular: 90°', 's tm', 'start'));
      h += K.f(v.q, K.ang(O, P, [170, 30], 60, '?', 'fa', 'ta'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 38, `${R(v.g)}°`, 'fg', 'tg'));
      h += K.f(v.r, VV.flecha(P[0], P[1], 170, 150, 'la gr') + (v.m ? '' : K.c(P[0], P[1], 7, 'fG') + K.t(P[0] - 12, P[1] - 12, 'rayo', 's', 'end')));
      return h + K.f(v.e, K.t(170, 190, 'de la mesa a la perpendicular: 90°', 's ta'));
    };
    // Tres destinos de la luz: pasar, rebotar o quedarse.
    const destinos = (v, K) => {
      const llega = cx => VV.flecha(cx - 34, 40, cx - 3, 93, 'la gr');
      let h = K.f(v.d, K.t(170, 20, 'absorber: quedarse con la energía', 's tf'));
      h += K.f(v.a, llega(60) + K.r(20, 96, 80, 10, 'fa', 2) + VV.flecha(63, 109, 86, 150, 'la gr') + VV.flecha(63, 93, 94, 40, v.a > 1.5 ? 'lg gr' : 'lm') + K.t(60, 172, 'vidrio', '') + K.t(60, 190, 'casi toda pasa', 's tm'));
      h += K.f(v.b, llega(170) + K.r(130, 96, 80, 10, 'fz', 2) + VV.flecha(173, 93, 204, 40, 'la gr') + K.t(170, 172, 'espejo', '') + K.t(170, 190, 'casi toda rebota', 's tm'));
      h += K.f(v.c, llega(280) + K.c(280, 101, 17, 'ff sn') + K.r(240, 96, 80, 10, 'fk', 2) + K.t(280, 172, 'tela negra', '') + K.t(280, 190, 'se absorbe', 's tm'));
      return h + K.f(v.e, K.t(170, 212, 'casi siempre: un poco de cada una', 's ta'));
    };
    // Del ángulo con el espejo al ángulo con la normal.
    const normal = (v, K) => {
      const O = [170, 150], e = v.e, P = K.at(170, 150, 105, 180 - e), Q = K.at(170, 150, 105, e), N = [170, 36];
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end');
      h += K.f(v.n, K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm'));
      h += K.f(v.a, K.ang(O, P, [30, 150], 40, `${R(e)}°`, 'fg', 'tg'));
      h += K.f(v.b, K.ang(O, P, N, 56, `${R(90 - e)}°`, 'fa', 'ta'));
      h += K.f(v.s, K.ang(O, Q, N, 56, `${R(90 - e)}°`, 'fo', 'to') + VV.flecha(170, 150, Q[0], Q[1], 'lo gr'));
      h += VV.flecha(P[0], P[1], 170, 150, 'la gr');
      return h + K.f(v.t, K.t(170, 190, 'con el espejo + con la normal = 90°', 's ta'));
    };
    // Un brazo que se abre desde la normal hasta quedar encima del rayo.
    const brazo = (v, K) => {
      const O = [170, 150], P = K.at(170, 150, 112, 160), B = K.at(170, 150, 96, 90 + v.n);
      let h = K.l(30, 150, 310, 150, 'gr') + K.t(306, 168, 'espejo', 's tm', 'end') + K.l(170, 150, 170, 30, 'lm d') + K.t(170, 22, 'normal', 's tm');
      h += K.ang(O, P, [30, 150], 62, '20°', 'fg', 'tg') + K.sec(170, 150, 40, 90, 90 + v.n, 'fa') + K.l(170, 150, B[0], B[1], 'lf');
      return h + VV.flecha(P[0], P[1], 170, 150, 'la gr') + K.t(326, 96, `desde la normal: ${R(v.n)}°`, 's ta', 'end');
    };
    // Ruedas que pasan del pavimento a la arena: la que entra primero se frena y el eje gira.
    const frena = (v, K) => {
      const g1 = 45 * Math.PI / 180, g2 = 28 * Math.PI / 180, s = v.s;
      const A = [150 - 100 * Math.sin(g1), 100 - 100 * Math.cos(g1)], B = [150 + 100 * Math.sin(g2), 100 + 100 * Math.cos(g2)];
      const C = s <= 1 ? [K.lerp(A[0], 150, s), K.lerp(A[1], 100, s)] : [K.lerp(150, B[0], s - 1), K.lerp(100, B[1], s - 1)];
      const th = g1 + (g2 - g1) * Math.max(0, Math.min(1, (s - 0.85) / 0.3)), ex = 17 * Math.cos(th), ey = -17 * Math.sin(th);
      let h = K.r(14, 100, 312, 100, 'fa sn', 0) + K.l(14, 100, 326, 100) + K.t(326, 22, 'pavimento: rápido', 's tm', 'end') + K.t(326, 192, 'arena: lento', 's tm', 'end');
      h += K.f(v.n, K.l(150, 16, 150, 196, 'lm d') + K.t(156, 44, 'normal', 's tm', 'start'));
      h += K.f(v.r, K.pl([A, [150, 100], B], 'lg gr'));
      h += K.f(s > 0.01 ? 1 : 0, K.l(C[0] - ex, C[1] - ey, C[0] + ex, C[1] + ey, 'gr') + K.c(C[0] - ex, C[1] - ey, 6, 'fz') + K.c(C[0] + ex, C[1] + ey, 6, 'fz'));
      h += K.f(v.a, K.t(326, 90, 'aire: 300 000 km/s', 's ta', 'end') + K.t(326, 118, 'agua: 225 000 km/s', 's ta', 'end'));
      return h + K.f(v.e, K.t(14, 192, 'de frente: no se quiebra', 's tg', 'start'));
    };
    // La moneda en la taza. La línea de mirada roza el borde (50° con la vertical) y, con agua hasta h, se quiebra en la
    // superficie (ley de Snell con 1.33): xb es el punto del fondo que el ojo alcanza a ver. La moneda va de 128 a 148.
    const T50 = Math.tan(50 * Math.PI / 180), TW = Math.tan(Math.asin(Math.sin(50 * Math.PI / 180) / 1.33));
    const xb = h => 230 - (100 - h) * T50 - h * TW;
    const moneda = (v, K) => {
      const a = v.h, ys = 170 - a, xs = 230 - (100 - a) * T50, b = xb(a);
      let h = K.r(110, ys, 120, a, 'fa sn', 0) + K.pl([[110, 62], [110, 170], [230, 170], [230, 70]], 'gr') + K.r(128, 164, 20, 6, 'fG', 2);
      h += K.c(288, 22, 7, 'fz') + K.c(285.5, 24, 2.5, 'fk') + K.t(326, 46, 'ojo', 's tm', 'end');
      h += K.f(v.r, K.pl([[283, 26], [230, 70], [xs, ys], [b, 170]], 'la'));
      h += K.f(v.b, K.l(140, 164, 230, 78, 'lf') + K.t(14, 22, 'recta: choca con la pared', 's tf', 'start'));
      h += K.f(v.n, K.l(xs, ys - 28, xs, ys + 34, 'lm d') + K.t(xs - 6, ys - 18, 'normal', 's tm', 'end'));
      h += K.f(v.g, K.l(xs, ys, 138, ys + (xs - 138) / T50, 'lm d') + K.r(128, ys + (xs - 138) / T50 - 3, 20, 6, 'fn d', 2));
      h += K.f(v.m, K.t(100, 150, 'se ve aquí', 's tg', 'end') + K.t(100, 174, 'está aquí', 's tm', 'end'));
      h += K.f(v.k, K.t(14, 22, b >= 148 ? 'ya la ve entera' : b >= 128 ? 'ya ve un pedazo' : 'el borde la tapa', 's', 'start'));
      return h + K.f(v.e, K.t(170, 200, 'parece menos honda de lo que es', 's ta'));
    };
    // Un prisma separa la luz blanca.
    const prisma = (v, K) => {
      let h = K.p([[150, 40], [100, 140], [200, 140]], 'fc') + K.f(v.w, K.l(20, 112, 125, 90, 'gr'));
      h += K.f(v.p, K.l(125, 90, 175, 90, 'lm'));
      [['lf', 96, 'rojo', 'tf'], ['lo', 116, 'verde', 'to'], ['la', 136, 'azul', 'ta']].forEach(([l, y, s, t]) => { h += K.f(v.c, K.l(175, 90, 288, K.lerp(104, y, Math.min(1, v.c)), `${l} gr`) + K.t(294, y + 4, s, `s ${t}`, 'start')); });
      h += K.f(v.o, K.t(170, 22, 'rojo: se dobla menos · azul: más', 's tm'));
      h += K.f(v.a, K.t(170, 180, 'cada color se dobla distinto', 's ta'));
      h += K.f(v.b, K.c(52, 158, 9, 'fa') + K.t(170, 200, 'una gota de lluvia: prisma diminuto', 's tg'));
      return h + K.f(v.g, K.arc(52, 168, 40, 20, 160, 'lf') + K.arc(52, 168, 34, 20, 160, 'lo') + K.arc(52, 168, 28, 20, 160, 'la'));
    };
    // Un barco mide el fondo con un eco.
    const sonar = (v, K) => {
      const ida = Math.min(1, 2 * v.p), vue = Math.max(0, 2 * v.p - 1);
      let h = K.r(14, 44, 312, 110, 'fa sn', 0) + K.p([[56, 30], [132, 30], [120, 44], [66, 44]], 'fz') + K.l(94, 30, 94, 12, 'lm') + K.pl(Array.from({ length: 40 }, (_, i) => [14 + i * 8, 154 + (i % 2) * 5]), 'lm');
      h += VV.flecha(84, 48, 84, 48 + 100 * ida, 'la') + VV.flecha(104, 148, 104, 148 - 100 * vue, 'lg');
      h += K.f(v.a, K.t(232, 72, 'recorrido: 1 500 × 1.2', 's')) + K.f(v.b, K.t(232, 92, '= 1 800 m, ida y vuelta', 's tg'));
      h += K.f(v.c, K.t(232, 116, 'profundidad: 1 800 ÷ 2', 's')) + K.f(v.d, K.t(232, 138, '= 900 m', 'to'));
      h += K.f(v.e, K.t(170, 182, 'en el agua: 1 500 m/s, no 340', 's ta'));
      return h + K.f(v.f, K.t(170, 204, 'así trabajan el sonar y la ecografía', 's tm'));
    };
    // Tres errores, cada uno frente a lo que pasa.
    const espejito = (K, x, y, g, cls) => K.l(x + 20, y + 40, x + 138, y + 40, 'gr') + K.l(x + 79, y + 40, x + 79, y + 4, 'lm d') + K.l(...K.at(x + 79, y + 40, 36, 150), x + 79, y + 40, 'la') + K.ar(x + 79, y + 40, ...K.at(x + 79, y + 40, 36, g), cls);
    const pared = (K, x, y) => K.c(x + 18, y + 24, 6, 'fz') + K.r(x + 134, y + 6, 8, 36, 'fz', 2);
    const vaso = (K, x, y) => K.r(x + 56, y + 20, 46, 22, 'fa sn', 0) + K.pl([[x + 56, y + 6], [x + 56, y + 42], [x + 102, y + 42], [x + 102, y + 6]], '');
    const errores = frente([
      [(K, x, y) => espejito(K, x, y, 60, 'lf'), '«sale a 30°»', (K, x, y) => espejito(K, x, y, 30, 'lo'), 'sale a 60° de la normal'],
      [(K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 24, x + 130, y + 24, 'lf'), '340 × 4 = 1 360 m',
        (K, x, y) => pared(K, x, y) + VV.flecha(x + 28, y + 16, x + 130, y + 16, 'lo') + VV.flecha(x + 130, y + 32, x + 28, y + 32, 'lo'), 'la mitad: 680 m'],
      [(K, x, y) => vaso(K, x, y) + K.pl([[x + 98, y + 2], [x + 86, y + 20], [x + 64, y + 40]], 'lf gr'), 'el pitillo se dobla',
        (K, x, y) => vaso(K, x, y) + K.l(x + 92, y + 2, x + 66, y + 40, 'lo gr') + K.pl([[x + 68, y + 38], [x + 96, y + 20], [x + 140, y + 8]], 'lg') + K.c(x + 146, y + 7, 4, 'fz'), 'se dobla la luz'],
    ]);

    xpDetalla('icf-cn-ondas-2', {
      antes: [
        ['Desde cero: rayos y ángulos',
          xpMira('dibujo', 'Para seguir a la luz hacen falta dos ideas de dibujo: el **rayo** y el **ángulo**, que se mide en **grados**.', { dib: rayos, v: { g: 30, r: 0, a: 0, p: 0, e: 0, q: 0, m: 0 }, alto: 200 }, [
            ['En la lección pasada viste que la luz es una onda que cruza hasta el vacío.', {}],
            ['Su camino se dibuja con una línea recta con flecha, llamada rayo.', { r: 1 }],
            ['Un ángulo mide la abertura entre dos líneas. Se cuenta en grados.', { a: 1 }],
            ['Si el rayo se levanta, el ángulo con la mesa crece: de 30° a 60°.', { g: 60 }],
            ['A 90° el rayo cae derecho, como la esquina de una hoja: es perpendicular.', { g: 90, p: 1 }],
            ['De la mesa a la perpendicular siempre hay 90°: recuérdalo para lo que viene.', { e: 1 }],
          ], 'Rayo: el camino recto de la luz. Ángulo: abertura en grados. Perpendicular: forma 90°.'),
          xpHaz('dibujo', 'Arrastra la punta del **rayo** hasta que le falten **20°** para quedar perpendicular a la mesa.', { dib: (v, K) => rayos({ g: v.g, r: 1, a: 1, p: 1, e: 0, q: 1, m: 1 }, K), v: { g: 30 }, metas: { g: 70 }, alto: 200,
            manijas: [{ k: 'g', min: 10, max: 90, paso: 10, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 112, 180 - v.g), de: (x, y) => Math.atan2(150 - y, 170 - x) * 180 / Math.PI }], pista: 'Perpendicular es 90°. Réstale lo que le falta.' }, '$90 - 20 = 70°$ con la mesa.')],
      ],
      luego: {
        'Desde cero: la luz cambia de camino': [['Tres destinos: rebotar, pasar o quedarse',
          xpMira('dibujo', 'Antes de los ángulos: al llegar a un material, una onda puede **rebotar**, **pasar** o ser **absorbida**.', { dib: destinos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Cuando la luz, o el sonido, llega a una superficie puede tener tres destinos.', {}],
            ['En un vidrio limpio casi toda pasa al otro lado; una parte pequeña rebota.', { a: 1 }],
            ['Por eso de noche te ves en la ventana: es esa parte pequeña que rebota.', { a: 2 }],
            ['En un espejo casi toda rebota: eso es reflejar.', { b: 1 }],
            ['Una tela negra se queda con casi toda la luz: la absorbe y se calienta.', { c: 1 }],
            ['Absorber es quedarse con la energía de la onda. Las cortinas absorben el sonido.', { d: 1 }],
            ['Casi siempre pasan las tres cosas a la vez, en distinta cantidad.', { e: 1 }],
          ], 'Reflejar: rebota. Transmitir: pasa. Absorber: se queda y calienta. Suelen ocurrir las tres a la vez.'),
          xpHaz('hoja', 'Pon al margen a dónde va a parar **casi toda** la onda en cada caso.', { modo: 'margen', rotulos: ['rebota', 'pasa', 'se absorbe'], meta: [0, 2, 1, 2], paras: [['Te miras en una cuchara brillante'], ['Una camiseta oscura se calienta mucho al sol'], ['Ves la calle a través de la ventana del bus'], ['En un cuarto con alfombra y cojines casi no retumba la voz']], pista: 'Pregunta si la onda vuelve, sigue al otro lado o se queda en el material.' }, 'Cuchara: rebota. Ventana: pasa. Camiseta y alfombra: absorben.')],
        ['Paso a paso: del espejo a la normal',
          xpMira('dibujo', 'En los problemas, el ángulo a veces se da **con el espejo** y a veces **con la normal**. Aprende a pasar de uno a otro.', { dib: normal, v: { e: 40, a: 0, n: 0, b: 0, s: 0, t: 0 }, alto: 200 }, [
            ['Un rayo llega a un espejo. Hay dos maneras de medir qué tan inclinado viene.', {}],
            ['Una es el ángulo con el espejo: aquí, 40°.', { a: 1 }],
            ['La normal es una línea imaginaria perpendicular al espejo: forma 90° con él.', { n: 1 }],
            ['El otro ángulo va del rayo a la normal. Entre los dos completan esos 90°.', { b: 1 }, '$90 - 40 = 50$'],
            ['La ley de la reflexión usa siempre el de la normal: sale a 50° de ella.', { s: 1 }],
            ['Si te dan el ángulo con el espejo, primero réstalo de 90°.', { t: 1 }],
            ['Más acostado sobre el espejo: menos con el espejo y más con la normal.', { e: 30 }],
          ], 'Ángulo con la normal = 90° − ángulo con el espejo. La reflexión se mide desde la normal.'),
          xpHaz('dibujo', 'El rayo forma **20° con el espejo**. Abre el **brazo** desde la normal hasta dejarlo encima del rayo.', { dib: brazo, v: { n: 25 }, metas: { n: 70 }, alto: 200,
            manijas: [{ k: 'n', min: 0, max: 90, paso: 5, r: 13, cara: 'xy', en: v => XPK.at(170, 150, 96, 90 + v.n), de: (x, y) => Math.atan2(170 - x, 150 - y) * 180 / Math.PI }], pista: 'Entre el espejo y la normal hay 90°: quítale lo que ya ocupa el rayo.' }, '$90 - 20 = 70°$ con la normal.')]],
        'El eco': [['Paso a paso: lanzar un eco',
          simMira('ondas-eco', 'Ahora **lanza tú el eco**. El sonido hace dos viajes: uno de **ida** y otro de **vuelta**.', { d: 425, p: 0 }, [
            ['Lanzas un grito frente a un cerro que está a 425 metros.', {}],
            ['El sonido viaja hasta el cerro: es la ida, 425 metros.', { p: 0.5 }],
            ['Rebota y regresa: es la vuelta, otros 425. Lo que oyes es el eco.', { p: 1 }],
            ['En total recorrió 850 metros. A 340 m/s tarda 2.5 segundos.', {}, '$850 \\div 340 = 2.5$'],
            ['Si el cerro estuviera más cerca, el eco volvería más pronto.', { d: 170 }],
            ['Al revés: con el tiempo sacas el recorrido, y la distancia es la mitad.', { d: 425 }],
          ], 'Tiempo del eco = (2 × distancia) ÷ rapidez. Distancia = (rapidez × tiempo) ÷ 2.'),
          simHaz('ondas-eco', 'Mueve la **pared** hasta que el eco tarde **3.5 s** en volver.', { v: { d: 170 }, mueve: ['d'], hasta: c => Math.abs(c.t - 3.5) < 1e-9, sol: { d: 595 },
            predice: { q: 'Si alejas la pared al doble de distancia, el eco tarda…', ops: ['lo mismo', 'el doble', 'la mitad'], bien: 1, porque: 'Doble distancia es doble ida y doble vuelta: el sonido recorre el doble.' } }, '$340 \\cdot 3.5 = 1\\,190$ m de ida y vuelta: la pared está a 595 m.')],
        ['Paso a paso: por qué se quiebra el pitillo',
          xpMira('dibujo', 'El pitillo se ve quebrado porque la luz **cambia de rapidez** al cambiar de material. Mira por qué eso la hace **girar**.', { dib: frena, v: { s: 0, r: 0, n: 0, a: 0, e: 0 }, alto: 204 }, [
            ['La luz cambia de rapidez según el material: en el agua va más lento que en el aire.', {}],
            ['Imagina dos ruedas unidas por un eje que pasan del pavimento a la arena.', { s: 0.8 }],
            ['Entran inclinadas: una rueda toca la arena primero y se frena antes que la otra.', { s: 1 }],
            ['Mientras la otra sigue rápido, el eje gira. Ya adentro, avanza en otra dirección.', { s: 1.6 }],
            ['Con la luz pasa igual: al frenarse, su camino se quiebra hacia la normal.', { r: 1, n: 1 }],
            ['En el aire va a unos 300 000 km/s; en el agua, a 225 000; en el vidrio, a 200 000.', { a: 1 }],
            ['Si entran de frente, las dos ruedas frenan a la vez: no hay giro.', { e: 1 }],
          ], 'Al entrar inclinada a un medio más lento, la luz gira hacia la normal; de frente, no se desvía.'),
          simHaz('rayo', 'Abajo hay vidrio. Mueve el **ángulo de llegada** hasta que el rayo de adentro quede a **13°** de la normal.', { v: { i: 60, n: 1.5 }, mueve: ['i'], hasta: c => Math.round(c.refr) === 13, sol: { i: 20 } }, 'Menos inclinado llega, menos inclinado entra; y en el vidrio siempre queda más cerca de la normal.')]],
        Doblarse: [['La moneda que aparece',
          xpMira('dibujo', 'La refracción **engaña al ojo**: una moneda escondida aparece cuando se echa agua. Sigue el camino de la luz.', { dib: moneda, v: { h: 0, r: 0, b: 0, n: 0, g: 0, m: 0, k: 0, e: 0 }, alto: 212 }, [
            ['Una moneda en el fondo de una taza. Desde donde miras, el borde la tapa.', { r: 1 }],
            ['La luz de la moneda viaja recta y choca contra la pared: no llega al ojo.', { b: 1 }],
            ['Alguien echa agua. Al salir del agua al aire, la luz va más rápido y se quiebra.', { h: 80, b: 0 }],
            ['Ese quiebre la aleja de la normal y la hace pasar por encima del borde.', { n: 1 }],
            ['El ojo supone que la luz vino en línea recta, y ve la moneda más arriba.', { g: 1, m: 1 }],
            ['Por eso una piscina parece menos honda y un pitillo parece partido.', { e: 1 }],
          ], 'Al salir del agua la luz se aleja de la normal; el ojo la cree recta y ve los objetos más arriba.'),
          xpHaz('dibujo', 'Echa **agua** en la taza hasta que el ojo alcance a ver la moneda **entera**.', { dib: moneda, v: { h: 0, r: 1, b: 0, n: 0, g: 0, m: 0, k: 1, e: 0 }, cumple: v => xb(v.h) >= 148, sol: { h: 80 }, alto: 236,
            manijas: [{ k: 'h', min: 0, max: 100, paso: 10, et: 'agua en la taza (%)' }], pista: 'Con más agua, la luz se quiebra más arriba y alcanza a pasar sobre el borde.' }, 'Con agua suficiente, la luz de la moneda se quiebra en la superficie y libra el borde.')],
        ['Lentes: la lupa y las gafas',
          simMira('ondas-lente', 'Una **lente** usa la refracción a propósito. Así funcionan la **lupa**, las **gafas** y tu propio ojo.', { R: 12 }, [
            ['Una lente es un vidrio de caras curvas. La luz se refracta al entrar y al salir.', {}],
            ['Si es más gruesa en el centro, dobla los rayos hacia adentro y los junta.', { R: 8 }],
            ['El punto donde se juntan se llama foco. Con una lupa al sol, ahí se quema el papel.', { R: 6 }],
            ['Más curva la lente, más dobla la luz: el foco queda más cerca.', { R: 4 }],
            ['Tu ojo tiene una lente propia; la pantalla del fondo es la retina.', { R: 6 }],
            ['Si tu ojo enfoca antes o después de la retina, ves borroso.', { R: 10 }],
            ['Las gafas son otra lente que corrige el camino para que el foco caiga en la retina.', { R: 6 }],
          ], 'Una lente curva refracta los rayos y los junta en el foco; más curva, foco más cerca. Las gafas lo ajustan.'),
          simHaz('ondas-lente', 'Cambia la **curvatura** de la lente hasta que los rayos se junten justo en la **pantalla**.', { v: { R: 12 }, hasta: c => c.en, sol: { R: 6 },
            predice: { q: 'Para acercar el foco a la lente, sus caras deben ser…', ops: ['más planas', 'más curvas', 'más anchas'], bien: 1, porque: 'Una cara más curva desvía más cada rayo, y se cruzan más cerca de la lente.' } }, 'Con caras de 6 cm de radio, esta lente de vidrio tiene el foco a 6 cm: justo en la pantalla.')],
        ['El prisma y el arcoíris',
          xpMira('dibujo', 'Un **prisma** de vidrio separa la luz blanca en colores. La misma idea explica el **arcoíris**.', { dib: prisma, v: { w: 0, p: 0, c: 0, o: 0, a: 0, b: 0, g: 0 }, alto: 212 }, [
            ['La luz blanca del Sol parece de un solo color, pero es una mezcla de todos.', { w: 1 }],
            ['Al entrar a un prisma de vidrio se refracta, como ya viste.', { p: 1 }],
            ['Cada color se frena un poco distinto en el vidrio, y por eso se dobla distinto.', { c: 1, a: 1 }],
            ['El rojo es el que menos se desvía; el azul y el violeta, los que más.', { o: 1 }],
            ['Una gota de lluvia hace lo mismo: refracta la luz y separa sus colores.', { b: 1 }],
            ['Millones de gotas, con el Sol a tu espalda, dibujan el arcoíris.', { g: 1 }],
          ], 'La luz blanca mezcla todos los colores; cada uno se refracta distinto, y un prisma o una gota los separa.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['La luz blanca está hecha de muchos colores mezclados'], ['El prisma pinta la luz: le añade colores que no tenía'], ['El arcoíris aparece porque las gotas refractan la luz del Sol y separan sus colores'], ['Todos los colores se desvían exactamente lo mismo al cruzar un vidrio inclinado']], pista: 'Pregunta de dónde salen los colores y por qué quedan en lugares distintos.' }, 'Los colores ya venían en la luz blanca; el vidrio y las gotas solo los separan.')]],
        'Más difícil: la luz atrapada': [['Paso a paso: el eco bajo el agua',
          xpMira('dibujo', 'El eco también sirve **bajo el agua**. La cuenta es la misma, pero cambia la **rapidez** del sonido.', { dib: sonar, v: { p: 0, a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 214 }, [
            ['Un barco quiere saber qué tan hondo está el fondo. Envía un sonido hacia abajo.', { p: 0.5 }],
            ['El sonido rebota en el fondo y vuelve al barco 1.2 segundos después.', { p: 1 }],
            ['Ojo con el medio: en el agua el sonido va a 1 500 m/s, no a 340.', { e: 1 }],
            ['Paso 1: rapidez por tiempo da todo lo que recorrió: 1 800 metros.', { a: 1, b: 1 }, '$1\\,500 \\times 1.2 = 1\\,800$'],
            ['Paso 2: eso fue ida y vuelta. El fondo está a la mitad: 900 metros.', { c: 1, d: 1 }, '$1\\,800 \\div 2 = 900$'],
            ['Con ecos de ultrasonido trabajan el sonar, los murciélagos y la ecografía.', { f: 1 }],
          ], 'Recorrido = rapidez del medio × tiempo; como fue ida y vuelta, la distancia es la mitad.'),
          xpHaz('casillas', 'Un pesquero recibe el eco de un banco de peces **0.8 s** después. En el agua el sonido va a **1 500 m/s**.', { filas: [{ tex: 'recorrido total del sonido', r: '1 200 m' }, { tex: 'distancia a los peces', r: '600 m' }], fichas: ['1 200 m', '600 m', '272 m', '2 400 m', '1 875 m'], pista: 'Multiplica la rapidez del agua por el tiempo y recuerda que el sonido hizo dos viajes.' }, '$1\\,500 \\cdot 0.8 = 1\\,200$ m en total; la mitad, 600 m.')],
        ['Errores sobre la luz y el eco',
          xpMira('dibujo', 'Antes del final, **tres errores** típicos de este tema, cada uno frente a lo que de verdad pasa.', { dib: errores, v: { ...F0 }, alto: 226 }, [
            ['Cada fila muestra una respuesta equivocada y, al lado, la situación bien resuelta.', {}],
            ['Te dan 30° con el espejo y respondes que sale a 30°. Falta pasar a la normal.', { f1: 1 }],
            ['Con la normal son 60°, y el rayo sale a 60° de ella, al otro lado.', { g1: 1 }, '$90 - 30 = 60$'],
            ['El eco vuelve en 4 s y se toma todo el recorrido como distancia.', { f2: 1 }],
            ['Esos 1 360 m son ida y vuelta: la pared está a la mitad, 680 m.', { g2: 1 }, '$1\\,360 \\div 2 = 680$'],
            ['Se dice que el agua dobla el pitillo. El pitillo sigue recto: se dobla la luz.', { f3: 1, g3: 1 }],
            ['Revisa siempre: ¿desde dónde se mide?, ¿fue ida y vuelta?, ¿qué es lo que cambia?', {}],
          ], 'Mide desde la normal, parte en dos el recorrido del eco y recuerda que lo que se dobla es la luz.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un rayo que llega a 10° del espejo sale a 80° de la normal'], ['Si el eco tarda 6 s en el aire, la pared está a 2 040 m'], ['Una cuchara metida en un vaso con agua parece partida, pero sigue entera'], ['La luz entra al agua y se aleja de la normal porque allí va más rápido']], pista: 'En cada una revisa desde dónde se mide, si el sonido fue y volvió y qué le pasa a la luz.' }, 'A 10° del espejo son 80° de la normal, y la cuchara solo se ve partida por la refracción.')]],
      },
      practica: {
        Rebotar: ['ondas-laser-espejo'],
        'Paso a paso: lanzar un eco': ['ondas-eco-canon'],
        Doblarse: ['ondas-tres-rayos'],
        'La moneda que aparece': ['ondas-arpon-pez'],
        'El prisma y el arcoíris': ['ondas-prisma-pantalla'],
        'Paso a paso: el eco bajo el agua': ['completa-solucion'],
        'Errores sobre la luz y el eco': ['caza-error'],
      },
      cierre: 'Mide desde la normal: la luz rebota con el mismo ángulo y se dobla si cambia de rapidez. El eco es ida y vuelta.',
    });
  }

  // Las simulaciones de estas dos lecciones también son práctica añadida: se cuentan donde las cuenta xpSuma (XP_SUMA).
  for (const id of ['icf-cn-ondas-1', 'icf-cn-ondas-2']) XP_SUMA[id] = (XP_SUMA[id] || 0) + EXPLORA[id].pasos.filter(p => p.tipo === 'simula').length;
}
