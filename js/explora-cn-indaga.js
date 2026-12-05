// Ciencias del Preicfes, mundo indaga: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala (regla o resorte). o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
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
  // Plano de una gráfica: abajo de 0 a xm (marcas cada sx), a la izquierda de 0 a ym (rayas cada sy, número cada et).
  const G = { x0: 56, y0: 160, W: 250, H: 120 };
  const px = (o, a) => G.x0 + a / o.xm * G.W, py = (o, b) => G.y0 - b / o.ym * G.H;
  const plano = (K, o) => {
    let s = '';
    for (let a = 0; a <= o.xm + 1e-9; a += o.sx) s += K.l(px(o, a), G.y0, px(o, a), G.y0 - G.H, 'ls') + K.t(px(o, a), G.y0 + 22, fmt(a), 's tm');
    for (let b = 0; b <= o.ym + 1e-9; b += o.sy) s += K.l(G.x0, py(o, b), G.x0 + G.W, py(o, b), 'ls') + (Math.abs(b / o.et - Math.round(b / o.et)) < 1e-9 ? K.t(G.x0 - 8, py(o, b) + 4, fmt(b), 's tm', 'end') : '');
    s += K.l(G.x0, G.y0, G.x0 + G.W + 6, G.y0, 'lm') + K.l(G.x0, G.y0, G.x0, G.y0 - G.H - 6, 'lm');
    return s + K.t(G.x0 + G.W, G.y0 + 38, o.ex, 's ta', 'end') + K.t(12, 22, o.ey, 's tg', 'start');
  };

  // ───────────────────────────────── indaga-1: conecta medir-4 (el resorte, relación directa) y prepara indaga-2 (el promedio)
  const RES = { x: 196, w: 40, y0: 30, h: -150, min: 0, max: 20, marca: 1, et: 5, paso: 1, cls: 'fg' };
  // La regla del resorte crece hacia abajo: y0 arriba y h negativa.
  const resorte = (v, K) => {
    const y = Yv(RES, v.e);
    let s = K.r(110, 14, 120, 10, 'fk', 3) + K.t(100, 22, 'soporte', 's tm', 'end');
    for (let i = 0; i <= 10; i++) s += K.l(150 + (i % 2 ? 10 : -10), 24 + (y - 24) * i / 10, 150 + ((i + 1) % 2 ? 10 : -10), 24 + (y - 24) * (i + 1) / 10, 'lm');
    s += [0, 1, 2, 3].map(i => K.r(132, y + 2 + i * 9, 36, 8, 'ff', 3)).join('') + K.t(176, y + 22, '4 pesas', 's tm', 'start');
    for (let k = 0; k <= 20; k++) { const yy = Yv(RES, k), big = k % 5 === 0; s += K.l(236, yy, 236 + (big ? 10 : 5), yy, 'lm') + (big ? K.t(250, yy + 4, k, 's tm', 'start') : ''); }
    return s + K.l(232, 30, 232, 180, 'lm') + K.t(250, 196, 'cm', 's tm', 'start') + K.t(60, 70, 'con 2 pesas:', 's tm') + K.t(60, 88, '6 cm', 's tg');
  };
  const REG = { x: 160, w: 40, y0: 180, h: 150, min: 30, max: 50, marca: 1, et: 5, paso: 1, uni: 'cm', cls: 'fa' };
  const promedio = (v, K) => {
    let s = columna(K, REG, v.m);
    [[40, '1', 120], [47, '2', 120], [42, '3', 62]].forEach(([c, n, x]) => { const y = Yv(REG, c); s += K.l(x, y, 158, y, 'lf d') + K.t(x - 6, y + 4, `ensayo ${n}`, 's tf', 'end'); });
    return s + K.t(60, 22, 'altura del rebote', 's tm');
  };
  xpCambia('icf-cn-indaga-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de la relación directa: con **2 pesas** el resorte se estira **6 cm**. Arrastra el final del resorte hasta lo que se estira con **4 pesas** iguales.', {
      dib: resorte, v: { e: 2 }, metas: { e: 12 }, alto: 224,
      manijas: [{ k: 'e', min: 0, max: 20, paso: 1, cara: 'v', en: v => [150, Yv(RES, v.e)], de: (x, y) => (y - 30) / 150 * 20 }],
      lee: v => `$${v.e} \\div 4 = ${r2(v.e / 4)} \\text{ cm por pesa}$`, dice: () => 'Si las pesas se duplican, el estiramiento también.',
    }, 'Doble de pesas, doble de estiramiento: $6 \\cdot 2 = 12$ cm. Las pesas son la variable independiente; el estiramiento, la dependiente.'), conecta: 'icf-cn-medir-4' },
    '$': { ...xpHaz('dibujo', 'Repetiste el ensayo **tres veces**: la pelota rebotó **40**, **47** y **42 cm**. Arrastra la marca hasta el promedio. En Datos y conclusiones resumirás así cada grupo de ensayos.', {
      dib: promedio, v: { m: 30 }, metas: { m: 43 }, alto: 204,
      manijas: [sube('m', REG)],
      lee: v => `$3 \\cdot ${v.m} = ${3 * v.m}$`, dice: () => 'El promedio, tres veces, tiene que dar lo mismo que la suma de los tres ensayos.',
    }, 'Se suman y se reparten: $40 + 47 + 42 = 129$ y $129 \\div 3 = 43$ cm. Repetir y promediar quita el azar de un solo ensayo.'), prepara: 'icf-cn-indaga-2' },
  });

  // ───────────────────────────────── indaga-2: conecta medir-3 (armar barras) y prepara materia-3 (seguir la tendencia)
  const BA = { xm: 8, ym: 12, sx: 2, sy: 1, et: 3, ex: 'horas de luz', ey: 'cm que creció' };
  const barras = (v, K) => {
    let s = plano(K, BA);
    [[2, 3], [4, 6]].forEach(([h, c]) => { s += K.r(px(BA, h) - 14, py(BA, c), 28, G.y0 - py(BA, c), 'fG', 4); });
    return s + K.r(px(BA, 6) - 14, py(BA, v.c), 28, G.y0 - py(BA, v.c), 'fa', 4);
  };
  const SO = { xm: 80, ym: 80, sx: 20, sy: 5, et: 20, ex: 'temperatura (°C)', ey: 'g que se disuelven' };
  const tendencia = (v, K) => {
    let s = plano(K, SO);
    [[20, 30], [40, 40]].forEach(([t, g]) => { s += K.c(px(SO, t), py(SO, g), 5, 'fG'); });
    return s + K.l(px(SO, 60), G.y0, px(SO, 60), py(SO, v.g), 'la d') + K.c(px(SO, 60), py(SO, v.g), 6, 'fa');
  };
  xpCambia('icf-cn-indaga-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes armar una gráfica de barras: la tabla dice que con **6 horas** de luz la planta creció **9 cm**. Arrastra la barra de las 6 horas hasta su altura.', {
      dib: barras, v: { c: 0 }, metas: { c: 9 }, alto: 204,
      manijas: [{ k: 'c', min: 0, max: 12, paso: 1, cara: 'v', en: v => [px(BA, 6), py(BA, v.c)], de: (x, y) => (G.y0 - y) / G.H * BA.ym }],
      lee: v => `$${v.c}$ cm`, dice: () => 'Busca el 9 en el eje de la izquierda: hay un número cada tres rayas.',
    }, 'La barra llega al 9 de la izquierda: 2 h → 3 cm, 4 h → 6 cm, 6 h → 9 cm. Con la gráfica armada, la tendencia salta a la vista.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Un polvo se disuelve **30 g** a 20 °C y **40 g** a 40 °C: sube lo mismo cada 20 °C. Arrastra el punto de **60 °C** siguiendo la tendencia. Así leerás las curvas de Solubilidad.', {
      dib: tendencia, v: { g: 0 }, metas: { g: 50 }, alto: 204,
      manijas: [{ k: 'g', min: 0, max: 80, paso: 5, cara: 'v', en: v => [px(SO, 60), py(SO, v.g)], de: (x, y) => (G.y0 - y) / G.H * SO.ym }],
      lee: v => `$${v.g} - 40 = ${v.g - 40} \\text{ g más}$`, dice: () => 'De 40 a 60 °C hay otro salto de 20 °C: suma lo mismo que en el salto anterior.',
    }, 'Cada 20 °C, 10 g más: $40 + 10 = 50$ g a 60 °C. Seguir la tendencia de los datos es predecir; una curva de solubilidad se lee igual.'), prepara: 'icf-cn-materia-3' },
  });
}
