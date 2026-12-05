// Ciencias del Preicfes, mundo medir: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const r2 = x => Math.round(x * 100) / 100;
  const fmt = x => String(r2(x));
  // Columna con escala: probeta, báscula, dinamómetro o jeringa. o = { x, w, y0 (abajo), h, min, max, marca, et, uni, cls }.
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

  // ───────────────────────────────── medir-1: (primera de la ruta, sin conecta) prepara medir-2 con la báscula en gramos
  const BAS = { x: 150, w: 50, y0: 176, h: 140, min: 0, max: 2000, marca: 100, et: 500, paso: 100, uni: 'gramos' };
  const bascula = (v, K) => K.r(30, 120, 86, 56, 'fg', 10) + K.t(73, 144, 'arroz', 's') + K.t(73, 162, '1.5 kg', 's tg')
    + columna(K, BAS, v.g) + K.ar(126, 148, 144, 148, 'lm');
  xpCambia('icf-cn-medir-1', {
    '$': { ...xpHaz('dibujo', 'Una bolsa de arroz dice **1.5 kg**, pero la báscula marca en **gramos**. Arrastra la aguja hasta esa masa: en la lección que sigue medirás masas así, en gramos y kilos.', {
      dib: bascula, v: { g: 0 }, metas: { g: 1500 }, alto: 204,
      manijas: [sube('g', BAS)],
      lee: v => `$${v.g} \\div 1\\,000 = ${r2(v.g / 1000)} \\text{ kg}$`, dice: () => 'Kilo quiere decir mil: cuenta cuántos gramos hay en un kilo y medio.',
    }, 'Kilo es mil: $1.5 \\cdot 1\\,000 = 1\\,500$ g. De kilos a gramos, el punto corre tres lugares a la derecha.'), prepara: 'icf-cn-medir-2' },
  });

  // ───────────────────────────────── medir-2: conecta medir-1 (mili) y prepara movimiento-3 (el peso en la Luna)
  const JAR = { x: 140, w: 64, y0: 180, h: 144, min: 0, max: 500, marca: 25, et: 100, paso: 25, uni: 'mL', cls: 'fa' };
  const jarra = (v, K) => columna(K, JAR, v.m) + K.t(70, 100, 'leche', 's tm') + K.t(70, 120, '0.35 L', 's tg');
  const DIN = { x: 196, w: 40, y0: 176, h: 140, min: 0, max: 20, marca: 1, et: 5, paso: 1, uni: 'newtons', cls: 'fg' };
  const dinamo = (v, K) => {
    const y = Math.min(Yv(DIN, v.p), 156);
    return K.t(80, 22, 'en la Luna', 's tg') + columna(K, DIN, v.p) + K.l(150, 30, 150, y, 'lm d') + K.l(150, y, 196, y, 'lm')
      + K.r(110, y + 4, 80, 40, 'ff', 10) + K.t(150, y + 22, 'mochila', 's') + K.t(150, y + 38, '5 kg', 's tm');
  };
  xpCambia('icf-cn-medir-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes de prefijos: **mili** es la milésima parte. Una receta pide **0.35 L** de leche. Arrastra el nivel de la jarra, marcada en **mL**, hasta esa cantidad.', {
      dib: jarra, v: { m: 0 }, metas: { m: 350 }, alto: 204,
      manijas: [sube('m', JAR)],
      lee: v => `$${v.m} \\div 1\\,000 = ${r2(v.m / 1000)} \\text{ L}$`, dice: () => 'Un litro tiene mil mililitros: pasa de litros a mililitros corriendo el punto.',
    }, '$0.35 \\cdot 1\\,000 = 350$ mL: de litros a mililitros el punto corre tres lugares a la derecha.'), conecta: 'icf-cn-medir-1' },
    '$': { ...xpHaz('dibujo', 'En la Luna cada kilo pesa **1.6 N**. Arrastra el dinamómetro hasta el peso de una mochila de **5 kg** allá. En Gravedad verás por qué la masa no cambia y el peso sí.', {
      dib: dinamo, v: { p: 0 }, metas: { p: 8 }, alto: 204,
      manijas: [sube('p', DIN)],
      lee: v => `$${v.p} \\div 5 = ${r2(v.p / 5)} \\text{ N por kilo}$`, dice: () => 'El peso es la masa por lo que jala cada kilo en ese lugar.',
    }, 'Peso = masa · g: $5 \\cdot 1.6 = 8$ N. La masa, 5 kg, es la misma en la Tierra y en la Luna; el peso cambia con g.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ───────────────────────────────── medir-3: conecta medir-2 (cada raya vale) y prepara medir-4 (los puntos del grifo)
  const PRO = { x: 140, w: 46, y0: 180, h: 150, min: 0, max: 50, marca: 2, et: 10, paso: 2, uni: 'mL', cls: 'fa' };
  const probeta = (v, K) => columna(K, PRO, v.n) + K.t(64, 96, 'cada raya', 's tm') + K.t(64, 114, 'vale lo mismo', 's tm');
  const GR = { xm: 6, ym: 24, sx: 1, sy: 4, et: 8, ex: 'minutos', ey: 'litros' };
  const grifo = (v, K) => {
    let s = plano(K, GR);
    [1, 2, 3].forEach(a => { s += K.c(px(GR, a), py(GR, 4 * a), 5, 'fG'); });
    return s + K.l(px(GR, 5), G.y0, px(GR, 5), py(GR, v.y), 'la d') + K.c(px(GR, 5), py(GR, v.y), 6, 'fa');
  };
  xpCambia('icf-cn-medir-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una escala: entre dos números hay **5 rayas**, y cada raya vale lo mismo. Arrastra el nivel hasta **26 mL**: así se leen también los ejes de una gráfica.', {
      dib: probeta, v: { n: 0 }, metas: { n: 26 }, alto: 204,
      manijas: [sube('n', PRO)],
      lee: v => `$${v.n / 2}$ rayas desde el 0`, dice: () => 'Mira cuánto hay entre dos números y repártelo entre los saltos de raya a raya.',
    }, 'Entre 20 y 30 hay 5 saltos: $10 \\div 5 = 2$ mL por raya. 26 mL son tres rayas sobre el 20.'), conecta: 'icf-cn-medir-2' },
    '$': { ...xpHaz('dibujo', 'Un grifo echa **4 litros cada minuto**; ya están los minutos 1, 2 y 3. Arrastra el punto del minuto **5** a su altura. En la lección que sigue verás qué dice esa fila.', {
      dib: grifo, v: { y: 0 }, metas: { y: 20 }, alto: 204,
      manijas: [{ k: 'y', min: 0, max: 24, paso: 1, cara: 'v', en: v => [px(GR, 5), py(GR, v.y)], de: (x, y) => (G.y0 - y) / G.H * GR.ym }],
      lee: v => `$${v.y} \\div 5 = ${r2(v.y / 5)} \\text{ L por minuto}$`, dice: () => 'Cada minuto suma lo mismo: cuenta cuánto llevan cinco minutos.',
    }, '$5 \\cdot 4 = 20$ litros. Los puntos quedan en una recta que sale del 0: eso es una relación directa.'), prepara: 'icf-cn-medir-4' },
  });

  // ───────────────────────────────── medir-4: conecta medir-3 (leer un punto) y prepara gases-1 (la jeringa de Boyle)
  const BUS = { xm: 5, ym: 250, sx: 1, sy: 50, et: 100, ex: 'horas', ey: 'km' };
  const bus = (v, K) => plano(K, BUS) + K.c(px(BUS, 3), py(BUS, 150), 6, 'fG') + K.t(px(BUS, 3) + 10, py(BUS, 150) - 8, 'el bus', 's tg', 'start')
    + K.l(G.x0, py(BUS, v.y), G.x0 + G.W, py(BUS, v.y), 'la d');
  const JER = { x: 150, w: 52, y0: 180, h: 144, min: 0, max: 120, marca: 5, et: 20, paso: 5, uni: 'mL', cls: 'fa' };
  const jeringa = (v, K) => {
    const y = Yv(JER, v.V);
    return columna(K, JER, v.V) + K.r(146, y - 6, 60, 8, 'fk', 3) + K.l(176, y - 6, 176, 26, 'lm') + K.r(156, 18, 40, 8, 'fk', 3)
      + K.t(72, 70, 'antes: 1 atm', 's tm') + K.t(72, 88, '60 mL', 's tm') + K.t(72, 130, 'ahora: 3 atm', 's tg') + K.t(176, 196, 'tapada', 's tm');
  };
  xpCambia('icf-cn-medir-4', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una gráfica: abajo van las **horas** y a la izquierda los **km**. Arrastra la raya hasta la altura del punto de las **3 horas** para saber cuántos km lleva el bus.', {
      dib: bus, v: { y: 0 }, metas: { y: 150 }, alto: 204,
      manijas: [{ k: 'y', min: 0, max: 250, paso: 10, cara: 'v', en: v => [G.x0 + 20, py(BUS, v.y)], de: (x, y) => (G.y0 - y) / G.H * BUS.ym }],
      lee: v => `$${v.y}$ km`, dice: () => 'La raya tiene que tocar el punto; las líneas sin número también valen 50.',
    }, 'El punto es (3, 150): en 3 horas, 150 km. Leer los dos ejes es lo primero para ver una relación: $150 \\div 3 = 50$ km por hora.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'En una jeringa tapada, **presión · volumen** no cambia: a **1 atm** el aire ocupa **60 mL**. Arrastra el émbolo hasta **3 atm**. Es la ley de Boyle, de Leyes de los gases.', {
      dib: jeringa, v: { V: 120 }, metas: { V: 20 }, alto: 204,
      manijas: [sube('V', JER)],
      lee: v => `$3 \\cdot ${v.V} = ${3 * v.V}$`, dice: () => 'Con el triple de presión, el producto tiene que seguir dando lo mismo que antes.',
    }, 'Inversa: $1 \\cdot 60 = 3 \\cdot V$, así que $V = 60 \\div 3 = 20$ mL. Triple de presión, un tercio del volumen.'), prepara: 'icf-cn-gases-1' },
  });
}
