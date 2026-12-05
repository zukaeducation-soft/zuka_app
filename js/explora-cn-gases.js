// Ciencias del Preicfes, mundo gases: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, cada mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], ks = o.mueve, Y = i => M.alto + 30 + i * 46;
    const via = ks.map((k, i) => { const m = M.mandos[k]; return { k, m, y: Y(i), X: x => 34 + (x - m.min) / (m.max - m.min) * 272 }; });
    return xpHaz('dibujo', texto, {
      alto: M.alto + 12 + 46 * ks.length, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v));
        for (const { k, m, y, X } of via) {
          s += K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
          const n = Math.round((m.max - m.min) / m.paso), cada = n > 12 ? Math.ceil(n / 10) : 1;
          for (let i = 0; i <= n; i++) {
            const x = m.min + i * m.paso;
            s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + (i % cada ? '' : K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm'));
          }
        }
        return s;
      },
      manijas: via.map(({ k, m, y, X }) => ({ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) })),
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };
  // ───────────────────────────────────────────── gases-1: lo inverso de «Directa, inversa y al cuadrado» (medir-4)
  // El trabajo como columnas: cada bomba es una columna y su alto son las horas. Bombas por horas siempre da 24.
  const bombas = (v, K) => {
    const a = Math.max(1, Math.round(v.a)), h = 24 / a * 6;
    let s = K.l(30, 170, 322, 170, 'lm') + K.t(18, 16, `${a} ${a === 1 ? 'bomba' : 'bombas'}`, 's ta', 'start');
    for (let c = 0; c < a; c++) s += K.r(38 + c * 22, 170 - h, 18, h, 'fa', 3);
    for (let k = 0; k <= 24; k += 6) s += K.l(30, 170 - k * 6, 36, 170 - k * 6, 'lm') + (k % 12 ? '' : K.t(26, 174 - k * 6, k, 's tm', 'end'));
    return s + K.t(322, 16, 'el tanque pide 4 · 6 horas de bomba', 's tm', 'end') + K.t(170, 214, 'alto de cada columna: horas', 's tm');
  };

  xpCambia('icf-cn-gases-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de relaciones **inversas**: **4** bombas vacían un tanque en **6** horas. Arrastra la última columna hasta las bombas que lo vacían en **3** horas.', {
      dib: bombas, v: { a: 4 }, metas: { a: 8 }, alto: 222,
      manijas: [{ k: 'a', min: 1, max: 12, paso: 1, cara: 'h', en: v => [25 + v.a * 22, 184], de: x => (x - 25) / 22 }],
      lee: v => `$${v.a} \\cdot h = 24 \\;\\Rightarrow\\; h = ${Math.round(24 / v.a * 100) / 100}$ horas`,
      dice: () => 'Bombas por horas tiene que dar siempre lo mismo: 24.',
    }, 'Lo fijo es el producto: $4 \\cdot 6 = 24$ y $24 \\div 3 = 8$. Boyle es igual: con la mitad del volumen, el doble de presión.'), conecta: 'icf-cn-medir-4' },
    '$': { ...simDib('diluye', 'Un gas apretado tiene más partículas por litro; lo disuelto, igual. Hay **30 g** de azúcar: cambia el **volumen** hasta dejar **10 g por litro**. Es la lección que sigue.',
      { v: { g: 30, V: 1 }, mueve: ['V'], hasta: c => Math.abs(c.conc - 10) < 1e-9, sol: { V: 3 } },
      'Concentración es soluto entre volumen: $30 \\div 3 = 10$ g/L. Con más volumen queda más repartido, como el gas.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────────────────── gases-2: lo que cabe, de «Solubilidad» (materia-3)
  // Un vaso con 250 g de agua y, en la balanza, la sal que se va a echar (columna que sube).
  const salero = (v, K) => {
    const s = Math.round(v.s), hs = s * 1.2;
    let h = K.r(36, 56, 118, 118, 'fn', 8) + K.r(40, 78, 110, 92, 'fa', 6) + K.t(95, 194, '250 g de agua', 's');
    h += K.r(214, 172, 72, 6, 'fz', 3) + K.l(250, 178, 250, 190, 'lm') + K.l(226, 190, 274, 190, 'lm');
    if (s > 0) h += K.r(228, 170 - hs, 44, hs, 'fg', 4);
    for (let k = 0; k <= 120; k += 30) h += K.l(292, 170 - k * 1.2, 300, 170 - k * 1.2, 'lm') + K.t(304, 174 - k * 1.2, `${k} g`, 's tm', 'start');
    return h + K.t(250, 206, `${s} g de sal`, 's tg');
  };

  xpCambia('icf-cn-gases-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en **100 g** de agua caben **36 g** de sal. Tienes **250 g** de agua: sube la sal de la balanza hasta dejar el vaso justo **saturado**.', {
      dib: salero, v: { s: 0 }, metas: { s: 90 }, alto: 212,
      manijas: [{ k: 's', min: 0, max: 120, paso: 6, cara: 'v', en: v => [250, 170 - v.s * 1.2], de: (x, y) => (170 - y) / 1.2 }],
      lee: v => `$\\dfrac{${Math.round(v.s)}}{250} = \\dfrac{${Math.round(v.s * 40) / 100}}{100}$ · sal por cada 100 g de agua`,
      dice: () => 'Lo que cabe crece con el agua: ¿cuántas veces 100 g hay en 250 g?',
    }, '250 g son 2.5 veces 100 g: caben $2.5 \\cdot 36 = 90$ g. La concentración dice cuánto soluto hay por cada cantidad.'), conecta: 'icf-cn-materia-3' },
    '$': { ...simDib('cts-riesgo', 'Contar **por cada 100**, como el % en masa, deja comparar grupos distintos. B tiene **150** personas: sube sus **casos** hasta igualar el riesgo de A. Va en Salud y tecnología.',
      { v: { n2: 150, c2: 0 }, mueve: ['c2'], hasta: c => c.igual, sol: { c2: 36 } },
      'A: $12 \\div 50 \\cdot 100 = 24$ por cada 100. B igual: $24 \\cdot 1.5 = 36$ casos de 150.'), prepara: 'icf-cn-cts-1' },
  });
}
