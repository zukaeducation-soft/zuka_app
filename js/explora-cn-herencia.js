// Ciencias del Preicfes, mundo herencia: el hilo entre lecciones (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»).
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
  // herencia-1: el gen como tramo de ADN que se copia (celula-3), y la mitad que llevan los gametos (herencia-2).
  xpCambia('icf-cn-herencia-1', {
    '^': { ...simDib('celula-gen', 'Ya sabes que un **gen** es ADN que se copia en ARN; un **alelo** es una versión del gen con alguna letra distinta. Un alelo dice **G A T**: arma su ARN.',
      { v: { adn: 0, d: 1, r1: 0, r2: 0, r3: 0 }, mueve: ['r1', 'r2', 'r3'], hasta: c => c.bien === 3, sol: { r1: 1, r2: 0, r3: 2 } },
      'G da C, A da U y T da A: CUA, leucina. Otro alelo, con otra letra, puede dar otra proteína y otro rasgo.'), conecta: 'icf-cn-celula-3' },
    '$': { ...simDib('herencia-divide', 'Cada progenitor da **un** alelo de cada par: sus gametos llevan la **mitad**. Avanza la **etapa** de una célula de **8** cromosomas hasta tener gametos. Es la lección que sigue.',
      { v: { n: 8, e: 0 }, mueve: ['e'], hasta: c => c.mei.cel === 4, sol: { e: 3 } },
      'La meiosis deja 4 gametos de $8 \\div 2 = 4$: uno de cada par. Al unirse dos gametos se vuelve a 8.'), prepara: 'icf-cn-herencia-2' },
  });

  // herencia-2: el cuadro de Punnett (herencia-1) y la variación que luego escoge el ambiente (herencia-3).
  xpCambia('icf-cn-herencia-2', {
    '^': { ...simDib('punnett', 'Ya sabes que cada hijo recibe **un** alelo de cada progenitor. El progenitor 2 es **aa**: cambia el **progenitor 1** hasta que **todos** los hijos salgan **Aa**.',
      { v: { a: 1, b: 2 }, mueve: ['a'], hasta: c => c.hijos.every(g => g === 'Aa'), sol: { a: 0 } },
      'Con AA × aa uno solo da A y el otro solo a: los 4 hijos son Aa. La reproducción sexual junta una mitad de cada uno.'), conecta: 'icf-cn-herencia-1' },
    '$': { ...simDib('herencia-poblacion', 'Los hijos salen **distintos** y el ambiente escoge. En pasto **seco** y con aves, avanza las **generaciones** hasta que los **pardos** sean la **mitad**. Lo verás en Selección natural.',
      { v: { f: 1, d: 1, g: 0 }, mueve: ['g'], hasta: c => c.par === 10, sol: { g: 2 } },
      'En pasto seco los pardos se esconden y dejan más crías: de 4 a 10 de 20. Sin variación no habría qué escoger.'), prepara: 'icf-cn-herencia-3' },
  });

  // herencia-3: el depredador que decide quién sobrevive (ecosistemas-3) y la resistencia a los antibióticos (cts-1).
  xpCambia('icf-cn-herencia-3', {
    '^': { ...simDib('ecosistemas-presa', 'Ya sabes que un **depredador** controla a su presa. Llegaron **4** gavilanes: mueve el **año** hasta el momento en que quedan **menos ratones**.',
      { v: { d: 4, a: 0 }, mueve: ['a'], hasta: c => c.n === Math.min(...c.N), sol: { a: 10 } },
      'En el año 10 quedan 22 ratones. Los que se libran dejan las crías: así el depredador escoge qué rasgos siguen.'), conecta: 'icf-cn-ecosistemas-3' },
    '$': { ...simDib('cts-resiste', 'Un antibiótico escoge como las aves. Úsalo varias **veces** hasta que las **resistentes** sean **más de la mitad** de la colonia. Lo usarás en Salud y tecnología.',
      { v: { n: 0 }, mueve: ['n'], hasta: c => c.k > 50, sol: { n: 2 } },
      'Cada uso mata 9 de cada 10 sensibles y ninguna resistente: con dos usos ya son 67 de 100.'), prepara: 'icf-cn-cts-1' },
  });
}
