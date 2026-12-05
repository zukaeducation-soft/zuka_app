// Ciencias del Preicfes, mundo atomo: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
// Cada lección recuerda una anterior (conecta) y dice para qué sirve después (prepara), con la escena en la mano.
// Cambia pasos con xpCambia (js/explora-simula.js), sin tocar los archivos viejos. Va después de explora-sim-icf-cn-2.js.
{
  // Un modelo de SIM dibujado como `dibujo`: la escena del modelo y, debajo, su mando como una vía con manija que se arrastra.
  // (En las lecciones con práctica de XP_SUMA no se añaden pasos `simula`: la prueba los cuenta.)
  const simDib = (n, texto, o, idea) => {
    const M = SIM.modelos[n], k = o.mueve[0], m = M.mandos[k], y = M.alto + 30, X = x => 34 + (x - m.min) / (m.max - m.min) * 272;
    return xpHaz('dibujo', texto, {
      alto: M.alto + 58, v: { ...M.v, ...o.v }, metas: o.sol, cumple: v => !!o.hasta(M.calc(v), v),
      dib: (v, K) => {
        let s = M.dib(v, K, M.calc(v)) + K.l(34, y, 306, y, 'lm') + K.t(34, y - 12, m.et, 's tm', 'start');
        for (let x = m.min; x <= m.max + 1e-9; x += m.paso) s += K.l(X(x), y - 4, X(x), y + 4, 'lm') + K.t(X(x), y + 22, m.rot ? m.rot({ ...v, [k]: x }) : String(x).replace('-', '−'), 's tm');
        return s;
      },
      manijas: [{ k, min: m.min, max: m.max, paso: m.paso, cara: 'h', en: v => [X(v[k]), y], de: x => m.min + (x - 34) / 272 * (m.max - m.min) }],
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    }, idea);
  };

  // ─────────────────────────────────────────────── atomo-1: contar átomos en una fórmula (de Átomo y molécula)
  // Un contador de diez puestos: los encendidos son los átomos que el estudiante cuenta. La fórmula no se dibuja bolita a bolita.
  const CX = k => 44 + k * 28;
  const contador = (v, K) => {
    let s = K.r(110, 14, 120, 50, 'fc', 10) + K.t(170, 48, '2 H₂O', 'b') + K.t(170, 82, 'dos moléculas de agua', 's tm');
    for (let k = 1; k <= 10; k++) s += K.c(CX(k), 130, 10, k <= v.n ? 'fA' : 'fc') + K.t(CX(k), 160, k, 's tm');
    return s + K.l(CX(1) - 14, 130, CX(10) + 14, 130, 'ls') + K.t(CX(1) - 14, 184, 'átomos contados', 's tm', 'start');
  };

  xpCambia('icf-cn-atomo-1', {
    '^': { ...xpHaz('dibujo', 'Ya sabes leer una fórmula: el número grande cuenta **moléculas**; el pequeño, **átomos**. Arrastra el contador al **total de átomos** de **2 H₂O**.', {
      dib: contador, v: { n: 0 }, metas: { n: 6 }, alto: 192,
      manijas: [{ k: 'n', min: 0, max: 10, paso: 1, cara: 'h', en: v => [CX(v.n), 104], de: x => (x - 44) / 28 }],
      lee: v => `$${v.n}$ átomos contados`, dice: () => 'Cuenta los átomos de una molécula y después repite por cada molécula.',
    }, 'Cada H₂O trae 3 átomos (2 H y 1 O); con 2 moléculas, $2 \\times 3 = 6$. Ahora verás qué hay dentro de cada átomo.'), conecta: 'icf-cn-particulas-1' },
    '$': { ...simDib('cargas-cero', 'Un metal pierde **2 electrones** y cada no metal gana **1**. Pon cuántos átomos del **no metal** dejan todo neutro: así se arma el enlace iónico que sigue.',
      { v: { a: 1, b: 1, m: 2, x: 1 }, mueve: ['b'], hasta: c => c.total === 0, sol: { b: 2 } },
      'Salen 2 electrones y cada no metal recibe 1: hacen falta 2. $1 \\times (+2) + 2 \\times (-1) = 0$, como en el MgCl₂.'), prepara: 'icf-cn-atomo-2' },
  });

  // ─────────────────────────────────────────────── atomo-2: el octeto del cloro y los átomos que no se pierden
  xpCambia('icf-cn-atomo-2', {
    '^': { ...simHaz('atomo-ion', 'Ya sabes la **regla del octeto**: se ganan o pierden electrones para completar la última capa. Este es **cloro** neutro: complétala por el camino **más corto**.',
      { v: { p: 17, e: 17 }, mueve: ['e'], hasta: c => c.completa && Math.abs(c.carga) <= 3, sol: { e: 18 } },
      'El cloro tiene 2, 8 y 7: le falta 1. Con 18 queda Cl⁻, como el argón. Ese electrón se lo entrega el sodio en la sal.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...simHaz('reacciones-balanza-nh3', 'Se rompen los **enlaces** de **2 NH₃** y salen N₂ y H₂. Pon el coeficiente del **H₂** para que no sobre ni falte hidrógeno: lo usarás en Reacciones.',
      { v: { a: 2, b: 1, c: 1 }, mueve: ['c'], hasta: c => c.ok && c.min, sol: { c: 3 } },
      'Hay $2 \\times 3 = 6$ hidrógenos y cada H₂ lleva 2: hacen falta 3. Cambian los enlaces; los átomos no se crean ni se destruyen.'), prepara: 'icf-cn-reacciones-1' },
  });
}
