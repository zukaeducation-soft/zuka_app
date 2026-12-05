// Ciencias del Preicfes, mundo movimiento: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  const d1 = x => String(Math.round(x * 10) / 10);

  // ─────────────────────────────────────────────── movimiento-1: un patinador en la gráfica y una piedra que cae
  // Plano posición–tiempo: 0 a 6 s y 0 a 30 m. Solo se ven los dos datos y el punto que se arrastra (sin recta que lo delate).
  const PX = t => 44 + t * 44, PY = m => 170 - m * 5;
  const patinador = (v, K) => {
    let s = K.l(PX(0), PY(0), PX(6), PY(0), 'lm') + K.l(PX(0), PY(0), PX(0), PY(30), 'lm');
    for (let t = 1; t <= 6; t++) s += K.l(PX(t), PY(0) - 4, PX(t), PY(0) + 4, 'lm') + K.t(PX(t), 192, t, 's tm');
    for (let m = 10; m <= 30; m += 10) s += K.l(PX(0), PY(m), PX(6), PY(m), 'ls') + K.t(PX(0) - 8, PY(m) + 4, m, 's tm', 'end');
    s += K.t(PX(6), 208, 'segundos', 's tm', 'end') + K.t(PX(0) + 6, 14, 'metros', 's tm', 'start');
    s += K.c(PX(0), PY(0), 5, 'fG') + K.c(PX(2), PY(10), 5, 'fG') + K.t(PX(2) + 8, PY(10) - 8, '(2, 10)', 's tg', 'start');
    return s + K.l(PX(5), PY(0), PX(5), PY(v.y), 'lm d') + K.c(PX(5), PY(v.y), 6, 'fA');
  };
  const PIEDRA = v => 46 + v * 2.4;
  const piedra = (v, K) => {
    let s = K.r(150, 20, 40, 14, 'fz', 4) + K.c(170, 40, 11, 'fg') + K.t(118, 44, 'a los 3 s', 's tm', 'end');
    for (let k = 0; k <= 50; k += 10) s += K.l(236, PIEDRA(k), 246, PIEDRA(k), 'lm') + K.t(252, PIEDRA(k) + 4, `${k} m/s`, 's tm', 'start');
    s += K.l(241, PIEDRA(0), 241, PIEDRA(50), 'lm');
    return s + (v.v > 0 ? K.ar(170, 52, 170, PIEDRA(v.v), 'la gr') : '') + K.t(118, 64, 'velocidad', 's tm', 'end');
  };

  xpCambia('icf-cn-movimiento-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes **ubicar un punto** en una gráfica. Un patinador avanza parejo: en el segundo **2** iba en **10 m**. Arrastra su punto del segundo **5**.', {
      dib: patinador, v: { y: 0 }, metas: { y: 25 }, alto: 216,
      manijas: [{ k: 'y', min: 0, max: 30, paso: 1, cara: 'v', en: v => [PX(5), PY(v.y)], de: (x, y) => (170 - y) / 5 }],
      lee: v => `$${v.y} \\div 5 = ${d1(v.y / 5)}$ metros por segundo`, dice: () => 'Parejo quiere decir lo mismo en cada segundo, también del 2 al 5.',
    }, 'Parejo: $10 \\div 2 = 5$ m cada segundo, y en 5 s, $5 \\times 5 = 25$ m. Esa inclinación de la gráfica es la velocidad.'), conecta: 'icf-cn-medir-3' },
    '$': { ...xpHaz('dibujo', 'Una piedra se suelta quieta y gana **10 m/s cada segundo**. Arrastra la flecha de su velocidad a los **3 s**: lo vas a usar en la lección de gravedad.', {
      dib: piedra, v: { v: 0 }, metas: { v: 30 }, alto: 180,
      manijas: [{ k: 'v', min: 0, max: 50, paso: 5, cara: 'v', en: v => [170, PIEDRA(v.v)], de: (x, y) => (y - 46) / 2.4 }],
      lee: v => `$${v.v} \\div 3 = ${d1(v.v / 3)}$ m/s cada segundo`, dice: () => 'Parte de 0 y cada segundo suma lo mismo.',
    }, 'Parte de 0 y suma 10 cada segundo: $3 \\times 10 = 30$ m/s. En la lección de gravedad verás que así cae todo sin aire.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ─────────────────────────────────────────────── movimiento-2: el carrito que acelera y el peso de una caja
  // Barras de velocidad cada segundo: se ven la del segundo 0 y la del 4; la del 2 se arrastra.
  const BX = t => 64 + t * 56, BY = v => 172 - v * 9;
  const carrito = (v, K) => {
    let s = K.l(30, BY(0), 320, BY(0), 'lm');
    for (let k = 4; k <= 16; k += 4) s += K.l(30, BY(k), 320, BY(k), 'ls') + K.t(24, BY(k) + 4, k, 's tm', 'end');
    for (let t = 0; t <= 4; t++) s += K.t(BX(t), 190, `${t} s`, 's tm');
    s += K.r(BX(0) - 14, BY(2), 28, BY(0) - BY(2), 'fg', 4) + K.t(BX(0), BY(2) - 6, '2 m/s', 's tg');
    s += K.r(BX(4) - 14, BY(14), 28, BY(0) - BY(14), 'fg', 4) + K.t(BX(4), BY(14) - 6, '14 m/s', 's tg');
    s += K.r(BX(2) - 14, BY(v.v), 28, BY(0) - BY(v.v), 'fa', 4);
    return s + K.t(30, 12, 'velocidad (m/s)', 's tm', 'start');
  };
  const CAJA = p => 84 + p * 2;
  const caja = (v, K) => {
    let s = K.l(120, 10, 220, 10, 'lm') + K.l(170, 10, 170, 28, 'lm') + VV.bloque(170, 84, 64, 56, '3 kg', 'fa');
    for (let k = 0; k <= 50; k += 10) s += K.l(244, CAJA(k), 254, CAJA(k), 'lm') + K.t(260, CAJA(k) + 4, `${k} N`, 's tm', 'start');
    s += K.l(249, CAJA(0), 249, CAJA(50), 'lm') + K.t(100, 160, 'peso', 's tm', 'end');
    return s + (v.p > 0 ? K.ar(170, 84, 170, CAJA(v.p), 'lf gr') : '');
  };

  xpCambia('icf-cn-movimiento-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes **calcular una aceleración**. Un carrito pasa parejo de **2 m/s** a **14 m/s** en **4 s**. Sube la barra de su velocidad a los **2 s**.', {
      dib: carrito, v: { v: 2 }, metas: { v: 8 }, alto: 200,
      manijas: [{ k: 'v', min: 0, max: 16, paso: 1, cara: 'v', en: v => [BX(2), BY(v.v)], de: (x, y) => (172 - y) / 9 }],
      lee: v => `$${v.v} - 2 = ${v.v - 2}$ m/s ganados en 2 s`, dice: () => 'Primero halla cuánto gana en cada segundo; después cuenta dos segundos.',
    }, 'Gana $(14 - 2) \\div 4 = 3$ m/s cada segundo: a los 2 s, $2 + 2 \\times 3 = 8$ m/s. Ese cambio lo causa una fuerza neta.'), conecta: 'icf-cn-movimiento-1' },
    '$': { ...xpHaz('dibujo', 'En la Tierra cada kilo **pesa unos 10 N**. Arrastra la flecha del **peso** de esta caja de **3 kg**: en la lección de gravedad separarás masa y peso.', {
      dib: caja, v: { p: 0 }, metas: { p: 30 }, alto: 196,
      manijas: [{ k: 'p', min: 0, max: 50, paso: 5, cara: 'v', en: v => [170, CAJA(v.p)], de: (x, y) => (y - 84) / 2 }],
      lee: v => `$${v.p} \\div 3 = ${d1(v.p / 3)}$ N por cada kilo`, dice: () => 'Cada kilo de la caja aporta lo mismo al peso.',
    }, 'Peso = masa × 10: $3 \\times 10 = 30$ N. En la Luna la masa seguiría en 3 kg; el peso no, porque allá la gravedad hala menos.'), prepara: 'icf-cn-movimiento-3' },
  });

  // ─────────────────────────────────────────────── movimiento-3: la fuerza neta y la energía que se guarda en lo alto
  const MY = h => 178 - 28 * h;
  const maleta = (v, K) => {
    let s = K.l(52, 178, 200, 178, 'lm');
    for (let k = 1; k <= 5; k++) s += K.l(52, MY(k), 200, MY(k), 'ls') + K.t(44, MY(k) + 4, `${k} m`, 's tm', 'end');
    s += VV.bloque(116, MY(v.h), 52, 30, '', 'fa') + K.t(150, MY(v.h) - 10, '20 N', 's', 'start');
    return s + K.t(266, 70, 'peso × altura', 's tm') + K.t(266, 96, `${d1(20 * v.h)} J`, 'b ta') + K.t(266, 120, 'se buscan 60 J', 's tg');
  };

  xpCambia('icf-cn-movimiento-3', {
    '^': { ...simHaz('fuerzas', 'Ya sabes que la aceleración es la **fuerza neta entre la masa**. El bloque de **3 kg** recibe **9 N** a la derecha: ajusta el **empuje a la izquierda** para que acelere **1 m/s²**.',
      { v: { F1: 9, F2: 0, m: 3 }, mueve: ['F2'], hasta: c => Math.abs(c.a - 1) < 1e-9, sol: { F2: 6 } },
      'Neta $= 3 \\times 1 = 3$ N, y $9 - 6 = 3$. Al caer sin aire la neta es el peso, $m \\times 10$: entre la masa da 10 m/s² para todos.'), conecta: 'icf-cn-movimiento-2' },
    '$': { ...xpHaz('dibujo', 'Una maleta pesa **20 N**. Súbela hasta que **peso × altura** dé **60 J**: así contarás la energía que guarda en lo alto, en la lección de energía mecánica.', {
      dib: maleta, v: { h: 0 }, metas: { h: 3 }, alto: 190,
      manijas: [{ k: 'h', min: 0, max: 5, paso: 0.5, cara: 'v', en: v => [116, MY(v.h) - 15], de: (x, y) => (163 - y) / 28 }],
      lee: v => `$20 \\times ${d1(v.h)} = ${d1(20 * v.h)}$ J`, dice: () => 'Cada metro que la subes guarda lo que pesa.',
    }, '$20 \\times 3 = 60$ J. Peso por altura es la energía potencial, $m \\cdot g \\cdot h$: $m \\cdot g$ es el peso de esta lección.'), prepara: 'icf-cn-energia-1' },
  });
}
