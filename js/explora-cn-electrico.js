// Ciencias del Preicfes, mundo electrico: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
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
  // electrico-1: el probador de «Tipos de enlace» (atomo-2) y la potencia que luego se cuenta en kWh (cts-2).
  xpCambia('icf-cn-electrico-1', {
    '^': { ...simDib('probador', 'Ya sabes que conduce lo que tiene cargas **libres**. Un cable debe conducir estando **sólido**: cambia la **muestra** hasta dar con el material para hacer cables.',
      { v: { m: 0 }, mueve: ['m'], hasta: c => c.i === 3, sol: { m: 3 } },
      'En el cobre los electrones andan sueltos aun en el sólido: con una pila todos avanzan, y eso es la corriente.'), conecta: 'icf-cn-atomo-2' },
    '$': { ...simDib('circuito', 'La **potencia** es la energía que gasta un aparato cada segundo. Con **6 Ω**, sube el **voltaje** hasta gastar **24 W**: con vatios y horas contarás kWh en Recursos y ambiente.',
      { v: { V: 6, R: 6 }, mueve: ['V'], hasta: c => Math.abs(c.P - 24) < 1e-9, sol: { V: 12 } },
      'Con 12 V pasan $12 \\div 6 = 2$ A y $12 \\cdot 2 = 24$ W. Encendido 10 horas gasta 0.24 kWh.'), prepara: 'icf-cn-cts-2' },
  });

  // electrico-2: la carga del átomo (atomo-1) y la electricidad de los generadores y su CO₂ (cts-2).
  xpCambia('icf-cn-electrico-2', {
    '^': { ...simDib('atomo-ion', 'Ya sabes que la carga de un átomo es **protones menos electrones**. Este sodio tiene **11** protones y es neutro: cambia sus **electrones** hasta dejarlo con carga **1+**.',
      { v: { p: 11, e: 11 }, mueve: ['e'], hasta: (c, v) => Math.round(v.p) === 11 && Math.round(v.e) === 10, sol: { e: 10 } },
      '$11 - 10 = 1+$: le falta un electrón. Cargar algo es quitar o poner electrones; las cargas distintas se atraen.'), conecta: 'icf-cn-atomo-1' },
    '$': { ...simDib('cts-casa', 'Los generadores giran imanes en bobinas; a carbón, cada kWh suelta **1 kg** de CO₂. Sube la **ducha** hasta que la casa suelte **60 kg** al mes. Lo verás en Recursos y ambiente.',
      { v: { d: 0, t: 2, b: 6 }, mueve: ['d'], hasta: c => Math.abs(c.mes - 60) < 1e-9, sol: { d: 30 } },
      'La ducha gasta 1.5 kWh al mes por minuto diario: $1.5 \\cdot 30 + 6 + 9 = 60$ kWh, 60 kg de CO₂.'), prepara: 'icf-cn-cts-2' },
  });
}
