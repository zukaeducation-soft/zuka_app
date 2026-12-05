// Ciencias del Preicfes, mundo reacciones: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Una regla horizontal con sus marcas; la manija es el valor que se arrastra sobre ella.
  const eje = (min, max, cada, y, x0 = 40, x1 = 300) => {
    const X = x => x0 + (x - min) / (max - min) * (x1 - x0);
    return {
      X,
      dib: (K, ud = '') => {
        let s = K.l(x0, y, x1, y, 'lm');
        for (let k = 0; min + k * cada <= max + 1e-9; k++) { const x = min + k * cada; s += K.l(X(x), y - 5, X(x), y + 5, 'lm') + K.t(X(x), y + 25, simV(x), 's tm'); }
        return s + (ud ? K.t(x1, y + 40, ud, 's tm', 'end') : '');
      },
      asa: (k, paso) => ({ k, min, max, paso, cara: 'h', en: v => [X(v[k]), y], de: x => min + (x - x0) / (x1 - x0) * (max - min) }),
    };
  };
  const bola = (K, x, y, el, r, cls) => K.c(x, y, r, cls) + K.t(x, y + 4, el, 's');

  // ───────────────────────────────────────────────────────────── reacciones-1: reacciones y conservación
  // Cuatro moléculas de agua arriba; abajo, la bandeja con los hidrógenos que se cuentan. v.h hidrógenos.
  const aguas = (v, K) => {
    let s = K.t(170, 16, '4 moléculas de H₂O', 's tm');
    for (let i = 0; i < 4; i++) { const x = 58 + i * 75; s += bola(K, x, 52, 'O', 13, 'ff') + bola(K, x - 17, 70, 'H', 8, 'fc') + bola(K, x + 17, 70, 'H', 8, 'fc'); }
    s += K.r(18, 130, 312, 40, 'fz', 10) + K.t(24, 122, 'átomos de hidrógeno contados', 's tm', 'start');
    for (let i = 0; i < v.h; i++) s += bola(K, 42 + i * 24, 150, 'H', 8, 'fc');
    return s;
  };

  xpCambia('icf-cn-reacciones-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes multiplicar los átomos de una fórmula. Hay **4 moléculas de H₂O**: arrastra la fila hasta tener todos los átomos de **hidrógeno** que suman.', {
      dib: aguas, v: { h: 4 }, metas: { h: 8 }, alto: 190,
      manijas: [{ k: 'h', min: 0, max: 12, paso: 1, cara: 'h', en: v => [42 + v.h * 24, 150], de: x => (x - 42) / 24 }],
      lee: v => `$${v.h}$ átomos de H en la bandeja`,
      dice: v => (v.h === 4 ? 'Cuatro es el número de moléculas, no de hidrógenos.' : 'Mira el subíndice: cada molécula de agua trae su propia pareja de H.'),
    }, '$4 \\times 2 = 8$ átomos de H, y 4 de O. Balancear una reacción es esto mismo: contar los átomos a cada lado de la flecha.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...simHaz('reacciones-balanza-fe', 'El hierro arde en cloro: Fe + Cl₂ → FeCl₃. Mueve los **coeficientes** hasta balancearla con los números más pequeños: con ellos se calculan los gramos después.',
      { hasta: c => c.ok && c.min, sol: { a: 2, b: 3, c: 2 } },
      '$2\\,\\text{Fe} + 3\\,\\text{Cl}_2 \\to 2\\,\\text{FeCl}_3$: 6 cloros a cada lado. Esos números dicen en qué proporción de moles reaccionan.'), prepara: 'icf-cn-reacciones-2' },
  });

  // ───────────────────────────────────────────────────────────── reacciones-2: estequiometría
  // El cloro natural: de cada 4 átomos, 3 son cloro 35 y 1 es cloro 37. v.m la masa promedio que se propone.
  const M2 = eje(34, 38, 1, 160);
  const cloros = (v, K) => {
    let s = K.t(170, 16, 'de cada 4 átomos de cloro', 's tm');
    [35, 35, 35, 37].forEach((a, i) => { const x = 62 + i * 72; s += K.c(x, 58, a === 37 ? 22 : 20, a === 37 ? 'fg' : 'fa') + K.t(x, 63, 'Cl', 's') + K.t(x, 98, `cloro ${a}`, 's tm'); });
    return s + K.t(170, 128, 'masa promedio', 's ta') + M2.dib(K, 'masa de un átomo promedio');
  };
  // Un litro de agua por cada marca: 117 g de sal disueltos hasta completar 2 L. v.c los moles por litro.
  const C2 = eje(0, 3, 0.5, 168);
  const molar = (v, K) => {
    let s = K.pl([[110, 24], [110, 130], [230, 130], [230, 24]], 'lm') + K.r(112, 50, 116, 78, 'fa sn', 0) + K.l(104, 50, 116, 50, 'lm') + K.t(100, 54, '2 L', 's tm', 'end');
    s += K.r(250, 30, 82, 46, 'fc', 8) + K.t(291, 50, '117 g', 's') + K.t(291, 68, 'de NaCl', 's tm');
    s += K.t(24, 40, '1 mol', 's tm', 'start') + K.t(24, 56, 'de NaCl', 's tm', 'start') + K.t(24, 74, '= 58.5 g', 's tg', 'start');
    return s + C2.dib(K, 'moles por litro (mol/L)');
  };

  xpCambia('icf-cn-reacciones-2', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que la masa de la tabla es un **promedio**. De cada **4** átomos de cloro, **3** son cloro 35 y **1** es cloro 37. Arrastra la masa promedio: con ella se pesa un mol.', {
      dib: cloros, v: { m: 36 }, metas: { m: 35.5 }, alto: 214, manijas: [M2.asa('m', 0.5)],
      lee: v => `$4 \\times ${v.m} = ${4 * v.m}$`,
      dice: v => (v.m === 36 ? 'Con 36 los dos tipos pesarían lo mismo, pero el cloro 35 es mucho más común.' : 'Los cuatro átomos juntos deben pesar lo mismo que tres de 35 y uno de 37.'),
    }, '$(3 \\cdot 35 + 37) \\div 4 = 142 \\div 4 = 35.5$. La tabla dice 35.45: por eso un mol de cloro pesa unos 35.5 g.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...xpHaz('dibujo', 'Se disuelven **117 g** de sal, NaCl, que pesa **58.5 g por mol**, hasta completar **2 L**. Arrastra los **moles por litro**: así se mide la concentración, más adelante.', {
      dib: molar, v: { c: 0.5 }, metas: { c: 1 }, alto: 222, manijas: [C2.asa('c', 0.25)],
      lee: v => `$${v.c} \\times 2 = ${2 * v.c}$ mol en el vaso`,
      dice: () => 'Primero pasa los gramos a moles; después reparte esos moles entre los litros.',
    }, '$117 \\div 58.5 = 2$ mol, y $2 \\div 2 = 1$ mol/L. Primero gramos a moles, después moles entre litros: eso es la molaridad.'), prepara: 'icf-cn-gases-2' },
  });

  // ───────────────────────────────────────────────────────────── reacciones-3: ácidos, bases y pH
  // El átomo del mundo del átomo (js/explora-det-icf-cn-atomo.js), con una vía abajo para poner los electrones.
  const ION = SIM.modelos['atomo-ion'], E3 = eje(8, 12, 1, 196);
  // La tira del pH: la manija se lleva sobre la casilla. Solo dice cuántas veces bajó la acidez frente al limpiador.
  const tiraPH = (v, K) => {
    let s = K.r(110, 14, 120, 44, 'fc', 8) + K.t(170, 32, 'limpiador: pH 1', 's') + K.t(170, 50, '+ agua', 's tm');
    for (let k = 0; k <= 14; k++) s += K.r(20 + k * 20, 98, 19, 18, k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo', 3) + K.t(29.5 + k * 20, 140, k, 's tm');
    return s + K.t(20, 164, 'muy ácido', 's tm', 'start') + K.t(320, 164, 'muy básico', 's tm', 'end');
  };

  xpCambia('icf-cn-reacciones-3', {
    '^': { ...xpHaz('dibujo', 'Ya sabes que en un enlace iónico un átomo entrega electrones. El HCl y el NaOH dejan **sal**: Na⁺ y Cl⁻. Ajusta los **electrones** del sodio hasta que sea el ion **Na⁺**.',
      { dib: (v, K) => ION.dib(v, K, ION.calc(v)) + E3.dib(K, 'electrones del sodio'), v: { p: 11, e: 11 }, metas: { e: 10 }, alto: 240, manijas: [E3.asa('e', 1)],
        lee: v => `Carga: $11 - ${v.e} = ${11 - v.e}$`, dice: v => (v.e === 11 ? 'Neutro, con un solo electrón afuera: el sodio tiende a soltarlo.' : 'Mira la carga y la última capa.') },
      'Con 11 protones y 10 electrones, el sodio queda $11 - 10 = +1$ y con su capa completa: así está en la sal de una neutralización.'), conecta: 'icf-cn-atomo-2' },
    '$': { ...xpHaz('dibujo', 'Un limpiador ácido tiene **pH 1**. Al diluirlo con agua, su acidez queda **1 000** veces más baja. Busca su **pH** nuevo: diluir lo verás en la lección de concentración.',
      { dib: tiraPH, v: { pH: 1 }, metas: { pH: 4 }, alto: 176,
        manijas: [{ k: 'pH', min: 0, max: 14, paso: 1, cara: 'h', en: v => [29.5 + v.pH * 20, 107], de: x => (x - 29.5) / 20 }],
        lee: v => `$10^{${v.pH - 1}}$ veces menos ácido que el limpiador`, dice: () => 'Cada paso del pH hacia el 7 divide la acidez entre 10.' },
      'Diluir 1 000 veces es $10^3$: tres pasos hacia el 7, de pH 1 a pH 4. Sigue siendo ácido, pero mucho menos.'), prepara: 'icf-cn-gases-2' },
  });
}
