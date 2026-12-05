// Ciencias del Preicfes, mundo materia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (probeta, balanza, regla de densidad). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
  const Yv = (o, x) => o.y0 - (x - o.min) / (o.max - o.min) * o.h;
  const columna = (K, o, val) => {
    const w = o.w || 56, top = o.y0 - o.h, yv = Yv(o, val);
    let s = val > o.min ? K.r(o.x + 2, yv, w - 4, o.y0 - yv - 2, o.cls || 'fa', 3) : '';
    s += K.pl([[o.x, top - 6], [o.x, o.y0], [o.x + w, o.y0], [o.x + w, top - 6]], 'gr');
    for (let k = o.min; k <= o.max + 1e-9; k += o.marca) {
      const y = Yv(o, k), big = Math.abs((k - o.min) / o.et - Math.round((k - o.min) / o.et)) < 1e-9;
      s += K.l(o.x + w, y, o.x + w + (big ? 10 : 5), y, 'lm') + (big ? K.t(o.x + w + 14, y + 4, fmt(k), 's tm', 'start') : '');
    }
    return s + (o.uni ? K.t(o.x + w + 14, top - 12, o.uni, 's tm', 'start') : '');
  };
  const sube = (k, o) => ({ k, min: o.min, max: o.max, paso: o.paso, cara: 'v', en: v => [o.x + (o.w || 56) / 2, Yv(o, v[k])], de: (x, y) => o.min + (o.y0 - y) / o.h * (o.max - o.min) });

  // ───────────────────────────────── materia-1: conecta medir-2 (volumen por lo que sube el agua) y prepara materia-2 (capas)
  const PR = { x: 140, w: 56, y0: 180, h: 150, min: 0, max: 100, marca: 5, et: 20, paso: 5, uni: 'mL', cls: 'fa' };
  const piedra = (v, K) => columna(K, PR, v.n) + K.p([[46, 160], [56, 142], [74, 138], [84, 150], [80, 161]], 'fk') + K.ar(92, 148, 132, 148, 'lm d')
    + K.t(66, 90, 'antes: 40 mL', 's tm') + K.t(66, 110, 'piedra: 25 cm³', 's tg');
  const DE = { x: 150, w: 44, y0: 180, h: 150, min: 0, max: 2, marca: 0.1, et: 0.5, paso: 0.1, uni: 'g/mL', cls: 'fa' };
  const densidad = (v, K) => {
    const yA = Yv(DE, 1);
    return columna(K, DE, v.d) + K.l(110, yA, 150, yA, 'lg d') + K.t(104, yA + 4, 'agua', 's tg', 'end')
      + K.r(30, 40, 70, 44, 'fz', 8) + K.t(65, 60, '50 mL', 's') + K.t(65, 76, '40 g', 's tm');
  };
  xpCambia('icf-cn-materia-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes medir volumen por lo que sube el agua: la probeta tiene **40 mL** y entra una piedra de **25 cm³**. Arrastra el nivel hasta donde sube.', {
      dib: piedra, v: { n: 40 }, metas: { n: 65 }, alto: 204,
      manijas: [sube('n', PR)],
      lee: v => `$${v.n} - 40 = ${v.n - 40} \\text{ mL}$`, dice: () => 'La piedra empuja el agua hacia arriba tanto como espacio ocupa.',
    }, 'Un cm³ ocupa lo mismo que un mL: $40 + 25 = 65$ mL. Con ese volumen y la masa se calcula la densidad.'), conecta: 'icf-cn-medir-2' },
    '$': { ...xpHaz('dibujo', 'Un líquido: **50 mL** tienen **40 g**. Arrastra la marca hasta su densidad, en g/mL. En Mezclas y separación verás que con el agua queda en capas y se separa con un embudo.', {
      dib: densidad, v: { d: 0 }, metas: { d: 0.8 }, alto: 204,
      manijas: [sube('d', DE)],
      lee: v => `$${r2(v.d)} \\cdot 50 = ${r2(v.d * 50)} \\text{ g}$`, dice: () => 'La densidad es lo que pesa cada mililitro: reparte la masa entre el volumen.',
    }, '$40 \\div 50 = 0.8$ g/mL, menos que el agua (1 g/mL): ese líquido no se mezcla con ella y flota encima.'), prepara: 'icf-cn-materia-2' },
  });

  // ───────────────────────────────── materia-2: conecta particulas-2 (la mezcla conserva sus partes) y prepara gases-2 (% en masa)
  const BAL = { x: 200, w: 44, y0: 180, h: 150, min: 0, max: 150, marca: 5, et: 25, paso: 5, uni: 'g', cls: 'fg' };
  const balanza = (v, K) => K.r(30, 60, 60, 46, 'fa', 8) + K.t(60, 82, 'agua', 's') + K.t(60, 98, '80 g', 's tm')
    + K.t(108, 86, '+', 'ta') + K.r(124, 66, 50, 34, 'fa', 8) + K.t(149, 82, 'sal', 's') + K.t(149, 96, '20 g', 's tm')
    + K.r(40, 140, 130, 30, 'fz', 8) + K.t(105, 160, 'mezcla en la balanza', 's tm') + columna(K, BAL, v.m);
  const POR = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 50, marca: 1, et: 10, paso: 1, uni: '%', cls: 'fa' };
  const porcentaje = (v, K) => {
    // Un gramo, un píxel: la mezcla entera mide 150; abajo, la parte que dice tu porcentaje.
    let s = K.r(24, 50, 150, 26, 'fz', 4) + K.t(99, 68, 'mezcla: 150 g', 's') + K.t(24, 40, 'azúcar disuelta: 15 g', 's tg', 'start');
    s += K.pl([[24, 96], [24, 126], [174, 126], [174, 96]], 'gr') + K.r(25, 98, v.p * 1.5, 26, 'fa', 3);
    return s + K.t(99, 146, 'tu porcentaje de la mezcla', 's tm') + columna(K, POR, v.p);
  };
  xpCambia('icf-cn-materia-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en una mezcla cada sustancia sigue siendo ella: echas **20 g** de sal en **80 g** de agua. Arrastra la aguja de la balanza hasta la masa de la mezcla.', {
      dib: balanza, v: { m: 0 }, metas: { m: 100 }, alto: 204,
      manijas: [sube('m', BAL)],
      lee: v => `$${v.m} - 80 = ${v.m - 80} \\text{ g de sal}$`, dice: () => 'Al mezclar no se pierde nada: la sal sigue ahí aunque no se vea.',
    }, 'Nada se crea ni se pierde al mezclar: $80 + 20 = 100$ g. La sal sigue ahí y se puede recuperar evaporando el agua.'), conecta: 'icf-cn-particulas-2' },
    '$': { ...xpHaz('dibujo', 'Disuelves **15 g** de azúcar y la mezcla pesa **150 g** en total. Arrastra la marca hasta el porcentaje de azúcar. En Concentración lo llamarás **% en masa**.', {
      dib: porcentaje, v: { p: 0 }, metas: { p: 10 }, alto: 204,
      manijas: [sube('p', POR)],
      lee: v => `$${v.p}\\,\\% \\text{ de } 150 = ${r2(v.p * 1.5)} \\text{ g}$`, dice: () => 'El porcentaje dice cuántos gramos de azúcar hay en cada 100 g de mezcla.',
    }, '$15 \\div 150 = 0.1$, o sea 10 %: de cada 100 g de mezcla, 10 son azúcar.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────── materia-3: conecta medir-4 (directa) y prepara gases-2 (concentración en g/L)
  const SAL = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 40, marca: 1, et: 10, paso: 1, uni: 'g de sal', cls: 'fa' };
  const vaso = (v, K) => K.r(30, 70, 70, 80, 'fa', 8) + K.t(65, 104, '100 g', 's') + K.t(65, 122, 'agua', 's tm') + K.t(65, 168, 'caben 36 g', 's tg')
    + K.r(124, 100, 52, 50, 'fa', 8) + K.t(150, 124, '50 g', 's') + K.t(150, 168, 'caben ?', 's tm') + columna(K, SAL, v.s);
  const GL = { x: 210, w: 40, y0: 180, h: 150, min: 0, max: 40, marca: 1, et: 10, paso: 1, uni: 'g/L', cls: 'fa' };
  const litro = (v, K) => {
    let s = K.r(42, 106, 76, 68, 'fa', 6) + K.pl([[40, 30], [40, 176], [120, 176], [120, 30]], 'gr') + K.l(120, 106, 132, 106, 'lm') + K.t(136, 110, '0.5 L', 's tm', 'start');
    s += K.l(120, 38, 132, 38, 'lm') + K.t(136, 42, '1 L', 's tm', 'start');
    return s + K.t(80, 196, 'con 12 g de sal', 's tg') + columna(K, GL, v.c);
  };
  xpCambia('icf-cn-materia-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: **100 g** de agua disuelven a lo sumo **36 g** de sal. Arrastra la marca hasta la sal que cabe en **50 g** de agua.', {
      dib: vaso, v: { s: 0 }, metas: { s: 18 }, alto: 204,
      manijas: [sube('s', SAL)],
      lee: v => `$2 \\cdot ${v.s} = ${2 * v.s} \\text{ g}$`, dice: () => 'Con la mitad del agua cabe la mitad de la sal.',
    }, 'La mitad del agua, la mitad de la sal: $36 \\div 2 = 18$ g. Lo que cabe depende de cuánta agua hay y de la temperatura.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'Disuelves **12 g** de sal en agua hasta tener **0.5 L** de mezcla. Arrastra la marca hasta su concentración en **g/L**. En Concentración la usarás para comparar mezclas.', {
      dib: litro, v: { c: 0 }, metas: { c: 24 }, alto: 204,
      manijas: [sube('c', GL)],
      lee: v => `$${v.c} \\cdot 0.5 = ${r2(v.c * 0.5)} \\text{ g}$`, dice: () => 'Gramos por litro: cuánta sal habría si la mezcla llenara un litro entero.',
    }, 'Gramos por cada litro: $12 \\div 0.5 = 24$ g/L. Un litro de esa misma mezcla tendría el doble de sal, 24 g.'), prepara: 'icf-cn-gases-2' },
  });
}
