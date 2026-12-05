// Ciencias del Preicfes, mundo ecosistemas: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '', rot = simV) => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let k = 0; min + k * cada <= max + 1e-9; k++) { const x = min + k * cada; s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, rot(x), 's tm'); }
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  const co2 = (K, x, y, cls = 'fc') => K.c(x - 6, y, 3.5, 'ff') + K.c(x, y, 4.5, cls) + K.c(x + 6, y, 3.5, 'ff');
  const hexa = (K, cx, cy, r, cls) => K.p([0, 1, 2, 3, 4, 5].map(j => [cx + r * Math.cos(Math.PI / 3 * j), cy + r * Math.sin(Math.PI / 3 * j)]), cls);
  const arbolito = (K, x, y, cls = 'fo') => K.r(x - 1.5, y, 3, 7, 'fz', 1) + K.p([[x - 7, y + 1], [x + 7, y + 1], [x, y - 13]], cls);

  // ───────────────────────────────────────────────────────────── ecosistemas-1: cadenas y pirámides tróficas
  // Lo que fija la hoja, lo que respira y lo que le queda guardado. v.q la barra de lo guardado; 12 unidades por porción.
  const BASE = 170, U = 12;
  const guarda = (v, K) => {
    const barra = (x, q, cls, nom) => K.r(x - 26, BASE - q * U, 52, q * U, cls, 5) + K.t(x, BASE + 16, nom, 's tm');
    let s = K.l(20, BASE, 320, BASE, 'lm');
    s += barra(70, 10, 'fo', 'fija con luz') + K.t(70, BASE - 10 * U - 6, '10', 's') + barra(170, 4, 'ff', 'respira') + K.t(170, BASE - 4 * U - 6, '4', 's');
    s += barra(270, v.q, 'fg', 'queda guardado');
    for (let k = 0; k <= 12; k += 2) s += K.l(312, BASE - k * U, 318, BASE - k * U, 'lm') + K.t(324, BASE - k * U + 4, k, 's tm', 'start');
    return s;
  };

  // El ciclo del carbono del mundo (js/explora-det-icf-cn-ecosistemas.js), con una vía abajo para llevar el átomo.
  const CARB = SIM.modelos['ecosistemas-carbono'], L1 = eje(0, 3, 1, 214, 70, 270);

  xpCambia('icf-cn-ecosistemas-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que de día la hoja hace fotosíntesis y a la vez **respira**. Fija **10** porciones de carbono y respira **4**: sube la barra de lo que **le queda guardado**.', {
      dib: guarda, v: { q: 10 }, metas: { q: 6 }, alto: 196,
      manijas: [{ k: 'q', min: 0, max: 12, paso: 1, cara: 'v', en: v => [270, BASE - v.q * U], de: (x, y) => (BASE - y) / U }],
      lee: v => `$${v.q} + 4 = ${v.q + 4}$ porciones`,
      dice: v => (v.q === 10 ? 'La planta también gasta: lo que respira no se queda en su cuerpo.' : 'Lo guardado más lo respirado tiene que dar lo que fijó.'),
    }, '$10 - 4 = 6$ porciones quedan en el cuerpo de la planta. Solo eso puede pasar al herbívoro: es la base de la pirámide.'), conecta: 'icf-cn-organelos-3' },
    '$': { ...xpHaz('dibujo', 'El carbono del cuy no se queda en él. Lleva el **átomo** al lugar al que vuelve cuando el cuy **respira**: así empieza la lección de los ciclos.', {
      dib: (v, K) => CARB.dib(v, K, CARB.calc(v)) + L1.dib(K, '', l => ['aire', 'pasto', 'cuy', 'suelo'][l]), v: { l: 2 }, metas: { l: 0 }, alto: 250, manijas: [L1.asa('l', 1)],
      dice: v => (v.l === 2 ? 'Mira los caminos que salen del cuy: uno es su respiración.' : 'Busca a dónde lleva la respiración del cuy.'),
    }, 'Al respirar, el cuy suelta CO₂ y el carbono vuelve al aire. La energía se pierde en la cadena; la materia da la vuelta.'), prepara: 'icf-cn-ecosistemas-2' },
  });

  // ───────────────────────────────────────────────────────────── ecosistemas-2: ciclos de la materia
  // Dos glucosas que se respiran y la fila de CO₂ que sale al aire. v.c moléculas de CO₂.
  const respira = (v, K) => {
    let s = K.t(80, 18, '2 glucosas respiradas', 's tm') + hexa(K, 56, 54, 20, 'fg') + hexa(K, 106, 54, 20, 'fg') + K.ar(140, 54, 186, 54, 'lm');
    s += K.r(196, 26, 132, 56, 'fc', 26) + K.t(262, 58, 'aire', 's tm');
    s += K.r(14, 126, 312, 40, 'fz', 10) + K.t(20, 118, 'CO₂ que vuelve al aire', 's tm', 'start');
    for (let i = 0; i < v.c; i++) s += co2(K, 30 + i * 16, 146);
    return s;
  };
  // Un carro, lo que suelta al año y los árboles que lo compensan. v.a árboles.
  const A2 = eje(0, 200, 50, 160);
  const compensa = (v, K) => {
    let s = K.r(20, 36, 70, 26, 'fa', 8) + K.r(34, 22, 40, 18, 'fa', 6) + K.c(36, 64, 8, 'fz') + K.c(74, 64, 8, 'fz') + K.t(55, 92, '2 000 kg de CO₂', 's') + K.t(55, 108, 'al año', 's tm');
    s += K.t(220, 22, 'cada árbol toma unos 20 kg al año', 's tg');
    for (let i = 0; i < Math.round(v.a / 10); i++) s += arbolito(K, 120 + (i % 10) * 20, 56 + Math.floor(i / 10) * 30);
    s += K.t(220, 124, 'cada árbol dibujado vale por 10', 's tm');
    return s + A2.dib(K, 'árboles');
  };

  xpCambia('icf-cn-ecosistemas-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes la regla del seis: cada **glucosa** que se respira suelta **6 CO₂**. Un cuy respiró **2 glucosas**: arrastra la fila hasta las moléculas de CO₂ que devolvió al aire.', {
      dib: respira, v: { c: 6 }, metas: { c: 12 }, alto: 182,
      manijas: [{ k: 'c', min: 0, max: 18, paso: 1, cara: 'h', en: v => [22 + v.c * 16, 146], de: x => (x - 22) / 16 }],
      lee: v => `$${v.c}$ CO₂ en el aire`,
      dice: v => (v.c === 6 ? 'Seis es lo que suelta una sola glucosa.' : 'Cuenta seis CO₂ por cada glucosa respirada.'),
    }, '$2 \\times 6 = 12$ CO₂. Ese carbono vuelve al aire y la fotosíntesis lo puede tomar otra vez: así gira el ciclo.'), conecta: 'icf-cn-organelos-2' },
    '$': { ...xpHaz('dibujo', 'Un carro suelta **2 000 kg** de CO₂ al año y un árbol toma unos **20 kg** al año. Arrastra cuántos **árboles** compensan ese carro: lo usarás en recursos y ambiente.', {
      dib: compensa, v: { a: 20 }, metas: { a: 100 }, alto: 214, manijas: [A2.asa('a', 10)],
      lee: v => `$${v.a} \\times 20 = ${simMil(v.a * 20).replace(/ /g, '\\,')}$ kg al año`,
      dice: () => 'Los árboles deben tomar del aire lo mismo que suelta el carro.',
    }, '$2\\,000 \\div 20 = 100$ árboles. Compensar es tomar del aire lo mismo que se suelta.'), prepara: 'icf-cn-cts-2' },
  });

  // ───────────────────────────────────────────────────────────── ecosistemas-3: relaciones entre especies
  // Las polillas que sobreviven en troncos oscuros: 10 claras y 40 oscuras. v.p el porcentaje de oscuras que se propone.
  const P3 = eje(0, 100, 20, 166);
  const polillas = (v, K) => {
    const pol = (x, y, cls) => K.p([[x, y], [x - 9, y - 6], [x - 8, y + 5]], cls) + K.p([[x, y], [x + 9, y - 6], [x + 8, y + 5]], cls);
    let s = K.r(14, 22, 312, 84, 'fz', 10) + K.t(170, 16, 'sobreviven en los troncos oscuros', 's tm');
    for (let i = 0; i < 10; i++) s += pol(36 + i * 28, 42, 'fc');
    for (let i = 0; i < 40; i++) s += pol(30 + (i % 14) * 22, 64 + Math.floor(i / 14) * 14, 'fk');
    s += K.t(24, 124, 'claras: 10', 's', 'start') + K.t(316, 124, 'oscuras: 40', 's', 'end');
    return s + P3.dib(K, '% de oscuras entre las que sobreviven');
  };

  // La red trófica del potrero (js/explora-det-icf-cn-ecosistemas.js), con una vía abajo para escoger la especie que falta.
  const RED = SIM.modelos['ecosistemas-red'], Q3 = eje(0, 5, 1, 210);

  xpCambia('icf-cn-ecosistemas-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una red trófica. Quita la **especie** cuya falta deja **más ranas y más ratones**, y con **menos comida al gavilán**.', {
      dib: (v, K) => RED.dib(v, K, RED.calc(v)) + Q3.dib(K, 'especie que desaparece (0: ninguna)'), v: { q: 0 }, metas: { q: 4 }, alto: 256, manijas: [Q3.asa('q', 1)],
      dice: v => (v.q ? RED.dice(v, RED.calc(v)) : 'Mueve la vía para quitar una especie y mira quién sube y quién baja.'),
    }, 'Sin culebra suben sus presas, la rana y el ratón, y el gavilán pierde una de las suyas: cada relación toca a varias especies.'), conecta: 'icf-cn-ecosistemas-1' },
    '$': { ...xpHaz('dibujo', 'En un bosque de troncos oscuros había **50** polillas claras y **50** oscuras. Las aves se comieron **40 claras** y **10 oscuras**. Arrastra el **porcentaje** de oscuras que quedan.', {
      dib: polillas, v: { p: 50 }, metas: { p: 80 }, alto: 222, manijas: [P3.asa('p', 10)],
      lee: v => `$${v.p}\\ \\%$ de las 50 que quedan`,
      dice: v => (v.p === 50 ? 'Antes eran mitad y mitad; mira cuántas de cada color quedaron.' : 'Compara las oscuras con el total de las que sobrevivieron.'),
    }, 'Quedan 10 claras y 40 oscuras: $40 \\div 50 = 80\\ \\%$. Si el depredador escoge, la población cambia: es la selección natural.'), prepara: 'icf-cn-herencia-3' },
  });
}
