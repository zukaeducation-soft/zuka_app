// Maqueta 3D del mundo «Ecosistemas» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes armados una vez y
// mostrados de a uno (c.muestra): una charca que se mira de cerca y de lejos, la pirámide de la energía, la cadena pasto →
// saltamontes → sapo → culebra, el ciclo del agua, el carbono del aire, un lago con abono, tres parejas que viven pegadas,
// presas y depredadores a lo largo de los años y un bosque con su capacidad de carga.
TRES.escenas['icf-cn-ecosistemas'] = {
  titulo: 'Ecosistemas en 3D: arrastra para girar, toca los seres vivos y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.8, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { g: {}, nivel: 0, paso: 0, sinSapos: false, sol: 0, co2: 400, tocados: new Set(), abono: 0, parejas: new Set(), anio: 0, anioM: 0 };
    const az = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    const base = g => T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    const miles = v => String(v).replace(/\B(?=(\d{3})+$)/g, ' ');   // 20000 → «20 000»
    // seres sencillos, armados con piezas
    const rana = (dentro, en, esc = 1) => { const g = T.grupo({ dentro, en, esc }); T.esfera({ r: 0.3, c: 'd', esc: [1.2, 0.7, 1], en: [0, 0.2, 0], dentro: g }); [-0.12, 0.12].forEach(z => T.esfera({ r: 0.08, c: 'blanco', en: [0.22, 0.42, z], dentro: g, sombra: false })); return g; };
    const mata = (dentro, en, esc = 1) => { const g = T.grupo({ dentro, en, esc }); T.cono({ r: 0.3, h: 0.9, c: 'c', en: [0, 0.45, 0], dentro: g }); return g; };
    const pez = (dentro, en, esc = 1, col = 'b') => { const g = T.grupo({ dentro, en, esc }); T.esfera({ r: 0.25, c: col, esc: [1.6, 0.7, 0.5], dentro: g }); T.cono({ r: 0.18, h: 0.3, c: col, en: [-0.45, 0, 0], rot: [0, 0, Math.PI / 2], dentro: g }); return g; };

    // --- la charca: individuo, población, comunidad y ecosistema ---
    const cha = c.g.cha = T.grupo(); base(cha);
    c.agua = T.cilindro({ r: 3, h: 0.1, c: 'b', opac: 0.6, en: [0, 0.05, 0], dentro: cha });
    c.capas = [T.grupo({ dentro: cha }), T.grupo({ dentro: cha }), T.grupo({ dentro: cha }), T.grupo({ dentro: cha })];
    rana(c.capas[0], [0.6, 0.1, 0.8]);
    for (let k = 0; k < 6; k++) rana(c.capas[1], [-2 + az(k) * 4, 0.1, -1.5 + az(k + 9) * 3], 0.8);
    const garza = T.grupo({ dentro: c.capas[2], en: [-2.6, 0, -1] });
    [-0.1, 0.1].forEach(z => T.cilindro({ r: 0.03, h: 1, c: 'gris', en: [0, 0.5, z], dentro: garza }));
    T.esfera({ r: 0.35, c: 'blanco', esc: [1.4, 0.8, 0.8], en: [0, 1.2, 0], dentro: garza }); T.cilindro({ r: 0.05, h: 0.6, c: 'blanco', en: [0.4, 1.55, 0], rot: [0, 0, -0.5], dentro: garza });
    for (let k = 0; k < 3; k++) pez(c.capas[2], [-1 + k, 0.15, 1.4 - k * 0.5], 0.8);
    for (let k = 0; k < 5; k++) mata(c.capas[2], [-4 + k * 0.4 + (k > 2 ? 7 : 0), 0, -2 + az(k) * 4]);
    T.esfera({ r: 0.6, c: 'oro', brillo: true, en: [3.8, 3.6, -2], dentro: c.capas[3], etq: 'luz', etqOff: [0, 0.9, 0] });
    T.caja({ t: [10, 0.2, 1.2], c: 'n3', en: [0, 0.1, 2.3], dentro: c.capas[3], etq: 'suelo', etqOff: [3, 0.4, 0] });
    c.lecC = T.etiqueta('', { obj: c.agua, off: [0, 3.2, 0], cls: 'grande' });

    // --- pirámide de la energía: cuatro pisos que se tocan de abajo hacia arriba ---
    const pir = c.g.pir = T.grupo(); base(pir);
    const PISOS = [['pasto', 'd', 20000], ['saltamontes', 'c', 2000], ['sapo', 'b', 200], ['culebra', 'a', 20]];
    c.pisos = PISOS.map(([n, col, e], k) => {
      const p = T.caja({ t: [7 - k * 1.6, 0.8, 3.4 - k * 0.6], c: col, en: [0, 0.4 + k * 0.85, 0], dentro: pir, redondo: 0.08 });
      const et = T.etiqueta('', { obj: p, off: [(7 - k * 1.6) / 2 + 1.2, 0, 0] });
      T.toca(p, () => { if (k === c.paso + 1) { c.paso = k; pinta(); T.dice(`Al ${n} le llega la décima parte: ${miles(e)}.`); } });
      return { p, et, n, e };
    });
    // el calor que se escapa en cada paso
    T.particulas(18, { r: 0.07, c: 'oro', dentro: pir, mueve: (q, t, k) => {
      const piso = k % 3; if (piso >= c.paso) return q.set(0, -50, 0);
      const f = (t * 0.3 + az(k)) % 1; q.set(-2.8 + piso * 0.8 + az(k + 3) * 0.4, 0.9 + piso * 0.85 + f * 1.6, 1.8 - piso * 0.3);
    } });

    // --- la cadena en fila: cuatro poblaciones ---
    const fila = c.g.fila = T.grupo(); base(fila);
    const pob = (n, x, hace) => { const g = T.grupo({ dentro: fila, en: [x, 0, 0] }); const xs = []; for (let k = 0; k < n; k++) xs.push(hace(g, [(az(k + x * 7) - 0.5) * 1.6, 0, (az(k + x * 13) - 0.5) * 3.6])); return { g, xs }; };
    c.pasto = pob(14, -3.9, (g, en) => mata(g, en, 0.7));
    c.salta = pob(10, -1.3, (g, en) => { const s = T.grupo({ dentro: g, en }); T.esfera({ r: 0.16, c: 'c1', esc: [1.8, 0.7, 0.7], en: [0, 0.15, 0], dentro: s }); return s; });
    c.sapos = pob(5, 1.3, (g, en) => rana(g, en, 0.9));
    c.culeb = pob(2, 3.9, (g, en) => { const s = T.grupo({ dentro: g, en }); T.tubo([[-0.5, 0.1, 0], [-0.2, 0.1, 0.2], [0.1, 0.1, -0.2], [0.4, 0.1, 0.1], [0.55, 0.15, 0]], { r: 0.08, c: 'a', dentro: s }); return s; });
    [['pasto', c.pasto], ['saltamontes', c.salta], ['sapos', c.sapos], ['culebras', c.culeb]].forEach(([n, p]) => { p.e = T.etiqueta(n, { obj: p.g, off: [0, -0.4, 2.4] }); });
    c.flechasF = [-2.6, 0, 2.6].map(x => T.flecha([x - 0.5, 1.2, 0], [x + 0.5, 1.2, 0], { c: 'oro', r: 0.05, dentro: fila }));
    T.toca(c.sapos.g, () => { if (c.sinSapos) return; c.sinSapos = true; pinta(); T.dice('Una enfermedad acabó con los sapos.'); });

    // --- ciclo del agua: mar, montaña, sol, nube y río ---
    const ag = c.g.ag = T.grupo(); base(ag);
    T.caja({ t: [4, 0.4, 5], c: 'b', opac: 0.75, en: [-3, 0.2, 0], dentro: ag, etq: 'mar', etqOff: [0, 0.5, 2.6] });
    T.cono({ r: 2, h: 2.6, c: 'n1', en: [3, 1.3, -0.6], dentro: ag });
    T.tubo([[2.4, 0.4, 0.8], [1.2, 0.2, 1.4], [-0.6, 0.2, 1.2], [-1.3, 0.3, 0.9]], { r: 0.12, c: 'b', dentro: ag, etq: 'río', etqOff: [0, 0.5, 0] });
    c.solE = T.esfera({ r: 0.6, c: 'oro', brillo: true, en: [-4.5, 4, -2], dentro: ag });
    c.nube = T.grupo({ dentro: ag, en: [1.5, 3.4, -0.4] });
    [[-0.5, 0], [0, 0.25], [0.5, 0], [0.2, -0.15]].forEach(([x, y]) => T.esfera({ r: 0.55, c: 'blanco', opac: 0.9, en: [x, y, 0], dentro: c.nube }));
    T.particulas(24, { r: 0.06, c: 'b1', dentro: ag, mueve: (q, t, k) => {
      const f = (t * 0.3 + az(k)) % 1;
      if (k < 12) { if (k >= c.solV * 4) return q.set(0, -50, 0); q.set(-4 + az(k + 1) * 2.4 + f * 3, 0.4 + f * 3, (az(k + 5) - 0.5) * 2); }   // evaporación
      else { if (c.solV < 2) return q.set(0, -50, 0); q.set(1 + az(k) * 1.6, 3 - f * 2.4, -0.4 + (az(k + 2) - 0.5)); }                   // lluvia sobre la montaña
    } });
    c.lecA = T.etiqueta('', { obj: c.nube, off: [0, 1.3, 0], cls: 'grande' });

    // --- el carbono del aire: un árbol, una vaca y una fábrica; arriba, el CO₂ ---
    const ca = c.g.ca = T.grupo(); base(ca);
    c.arbol = T.grupo({ dentro: ca, en: [-3, 0, 0] });
    T.cilindro({ r: 0.2, h: 1.6, c: 'n1', en: [0, 0.8, 0], dentro: c.arbol }); T.esfera({ r: 1, c: 'd', en: [0, 2, 0], dentro: c.arbol });
    c.vaca = T.grupo({ dentro: ca, en: [0, 0, 0.5] });
    T.caja({ t: [1.4, 0.7, 0.7], c: 'blanco', en: [0, 0.9, 0], dentro: c.vaca, redondo: 0.3 }); T.caja({ t: [0.45, 0.45, 0.45], c: 'blanco', en: [0.85, 1.15, 0], dentro: c.vaca });
    [[-0.5, -0.25], [-0.5, 0.25], [0.5, -0.25], [0.5, 0.25]].forEach(([x, z]) => T.cilindro({ r: 0.07, h: 0.6, c: 'gris', en: [x, 0.3, z], dentro: c.vaca }));
    c.fabrica = T.grupo({ dentro: ca, en: [3, 0, -0.4] });
    T.caja({ t: [1.8, 1.2, 1.4], c: 'gris', en: [0, 0.6, 0], dentro: c.fabrica }); T.cilindro({ r: 0.2, h: 1.6, c: 'n1', en: [0.5, 2, 0], dentro: c.fabrica });
    c.medidor = T.caja({ t: [0.6, 1, 0.6], c: 'gris', opac: 0.8, en: [0, 3, -2.3], dentro: ca });
    [[c.arbol, 'árbol', -10, 'La fotosíntesis toma CO₂ del aire y lo guarda en azúcar.'], [c.vaca, 'vaca', 5, 'Al respirar, la vaca devuelve CO₂ al aire.'], [c.fabrica, 'fábrica', 20, 'Quemar combustible devuelve CO₂, y muy rápido.']].forEach(([o, n, d, txt]) => T.toca(o, () => {
      c.tocados.add(n); c.co2 += d; pinta(); T.dice(txt);
      T.flecha(d < 0 ? [o.position.x, 3.6, 0] : [o.position.x, 2.4, 0], d < 0 ? [o.position.x, 2.6, 0] : [o.position.x, 3.6, 0], { c: 'gris', r: 0.06 });   // fuera del grupo: se quita al terminar el acto
    }));
    c.lecCa = T.etiqueta('', { obj: c.medidor, off: [0, 1.2, 0], cls: 'grande' });

    // --- un lago con peces; el abono que sobra hace crecer las algas ---
    const la = c.g.la = T.grupo(); base(la);
    T.caja({ t: [8, 1.6, 4.4], c: 'b', opac: 0.35, en: [0, 0.8, 0], dentro: la, redondo: 0.05 });
    c.algas = T.caja({ t: [7.8, 0.15, 4.2], c: 'd', en: [0, 1.55, 0], dentro: la });
    c.peces = [0, 1, 2, 3].map(k => pez(la, [-2.4 + k * 1.6, 0.6 + (k % 2) * 0.4, (k % 2 ? -0.8 : 0.8)], 1.1));
    c.saco = T.caja({ t: [0.6, 0.8, 0.5], c: 'blanco', en: [-4.6, 0.4, 2.6], dentro: la, etq: 'abono', etqOff: [0, 0.8, 0] });
    c.OX = [9, 7, 5, 2, 1];   // oxígeno disuelto (mg/L) según el abono
    c.lecL = T.etiqueta('', { obj: c.algas, off: [0, 1.4, 0], cls: 'grande' });

    // --- tres parejas que viven pegadas ---
    const pa = c.g.pa = T.grupo(); base(pa);
    const pareja = (x, arma, n, signos, txt) => {
      const g = T.grupo({ dentro: pa, en: [x, 0, 0] }); arma(g);
      const es = signos.map((s, k) => { const e = T.etiqueta(s, { obj: g, off: [k ? 0.9 : -0.9, 3, 0], cls: 'signo' }); e.ver(false); return e; });
      T.toca(g, () => { c.parejas.add(n); es.forEach(e => e.ver(true)); T.dice(txt); });
      return { g, es };
    };
    c.trio = [
      pareja(-3.4, g => { T.cilindro({ r: 0.06, h: 1.4, c: 'c', en: [0, 0.7, 0], dentro: g }); T.cono({ r: 0.5, h: 0.5, c: 'b1', en: [0, 1.6, 0], rot: [Math.PI, 0, 0], dentro: g }); const ab = T.esfera({ r: 0.2, c: 'oro', esc: [1.3, 1, 1], en: [0.4, 2.1, 0], dentro: g }); T.cada(t => { ab.position.set(Math.cos(t) * 0.5, 2.1 + Math.sin(t * 2) * 0.1, Math.sin(t) * 0.5); }); }, 'mutualismo', ['+', '+'], 'La abeja come néctar y la flor queda polinizada: las dos ganan.'),
      pareja(0, g => { T.cilindro({ r: 0.35, h: 3, c: 'n1', en: [0, 1.5, 0], dentro: g }); T.esfera({ r: 0.25, c: 'd1', en: [0.4, 2, 0], dentro: g }); T.cono({ r: 0.2, h: 0.3, c: 'b1', en: [0.5, 2.3, 0], dentro: g }); }, 'comensalismo', ['+', '0'], 'La orquídea gana un lugar alto con luz; al árbol le da igual.'),
      pareja(3.4, g => { T.caja({ t: [1.6, 0.8, 0.8], c: 'blanco', en: [0, 0.9, 0], dentro: g, redondo: 0.3 }); T.caja({ t: [0.5, 0.5, 0.5], c: 'blanco', en: [0.95, 1.2, 0], dentro: g }); [[-0.55, -0.25], [-0.55, 0.25], [0.55, -0.25], [0.55, 0.25]].forEach(([x, z]) => T.cilindro({ r: 0.07, h: 0.6, c: 'gris', en: [x, 0.3, z], dentro: g })); T.esfera({ r: 0.12, c: 'n', en: [0.2, 1.32, 0.3], dentro: g }); }, 'parasitismo', ['+', '−'], 'La garrapata se alimenta de la sangre del animal: ella gana y él pierde, sin morir.'),
    ];

    // --- presas y depredadores a lo largo de los años ---
    const pd = c.g.pd = T.grupo(); base(pd);
    c.PRESAS = [40, 60, 80, 60, 40, 30, 40, 60, 80]; c.DEPRE = [10, 12, 18, 24, 20, 14, 10, 12, 18];
    T.caja({ t: [9.4, 3.6, 0.1], c: 'n1', opac: 0.5, en: [0, 1.9, -2.4], dentro: pd });
    c.puntos = c.PRESAS.map((p, a) => [T.esfera({ r: 0.12, c: 'b', en: [-4 + a, 0.3 + p / 25, -2.3], dentro: pd }), T.esfera({ r: 0.12, c: 'oro', en: [-4 + a, 0.3 + c.DEPRE[a] / 25 * 2, -2.3], dentro: pd })]);
    c.liebres = []; for (let k = 0; k < 8; k++) { const s = T.esfera({ r: 0.2, c: 'blanco', esc: [1.3, 1, 1], en: [-3.5 + (k % 4) * 0.6, 0.2, -0.6 + Math.floor(k / 4) * 0.8], dentro: pd }); c.liebres.push(s); }
    c.zorros = []; for (let k = 0; k < 6; k++) { const s = T.cono({ r: 0.2, h: 0.5, c: 'oro', en: [1.5 + (k % 3) * 0.7, 0.25, -0.6 + Math.floor(k / 3) * 0.8], dentro: pd }); c.zorros.push(s); }
    c.lecPD = T.etiqueta('', { obj: c.puntos[4][0], off: [0, 3.2, 0], cls: 'grande' });
    T.etiqueta('presas', { obj: c.liebres[0], off: [0.9, 0.7, 1.4] }); T.etiqueta('depredadores', { obj: c.zorros[0], off: [0.7, 0.8, 1.4] });

    // --- un bosque de 20 hectáreas con monos ---
    const bo = c.g.bo = T.grupo(); base(bo);
    for (let i = 0; i < 20; i++) { const x = -3.6 + (i % 5) * 1.8, z = -1.8 + Math.floor(i / 5) * 1.2; T.caja({ t: [1.7, 0.1, 1.1], c: 'c3', en: [x, 0.05, z], dentro: bo }); T.cono({ r: 0.3, h: 0.9, c: 'c', en: [x - 0.5, 0.5, z - 0.2], dentro: bo }); }
    c.MONOS = [10, 18, 30, 44, 54, 59, 60, 60];
    T.particulas(60, { r: 0.1, c: 'oro', dentro: bo, mueve: (q, t, k) => {
      if (k >= c.MONOS[c.anioM]) return q.set(0, -50, 0);
      const i = k % 20, x = -3.6 + (i % 5) * 1.8, z = -1.8 + Math.floor(i / 5) * 1.2, j = Math.floor(k / 20);
      q.set(x + (j - 1) * 0.4, 0.25 + Math.abs(Math.sin(t * 2 + k)) * 0.08, z + 0.25);
    } });
    c.lecBo = T.etiqueta('', { obj: bo, off: [0, 3, -1], cls: 'grande' });

    function pinta() {
      // charca
      c.capas.forEach((g, k) => T.ver(g, k <= c.nivel));
      c.lecC.texto(['un individuo', 'una población', 'una comunidad', 'un ecosistema'][c.nivel]);
      // pirámide
      c.pisos.forEach((p, k) => { p.et.texto(k <= c.paso ? `${p.n}: ${miles(p.e)}` : `${p.n}: ?`); T.brillo(p.p, k === c.paso + 1, 'blanco'); });
      // fila de la cadena: sin sapos suben los saltamontes, baja el pasto y baja la culebra
      const s = c.sinSapos;
      c.sapos.xs.forEach(x => T.ver(x, !s));
      c.salta.g.scale.setScalar(s ? 1.5 : 1);
      c.pasto.xs.forEach((x, k) => T.ver(x, !s || k < 6));
      c.culeb.xs.forEach((x, k) => T.ver(x, !s || k < 1));
      c.salta.e.texto(s ? 'saltamontes ↑' : 'saltamontes'); c.pasto.e.texto(s ? 'pasto ↓' : 'pasto'); c.culeb.e.texto(s ? 'culebras ↓' : 'culebras');
      // agua
      c.solV = c.sol;
      c.nube.scale.setScalar(0.6 + c.sol * 0.25);
      c.lecA.texto(['el sol apenas calienta', 'se evapora un poco', 'se forman nubes y llueve', 'mucha evaporación y mucha lluvia'][c.sol]);
      // carbono
      c.medidor.scale.y = c.co2 / 200; c.medidor.position.y = 2.4 + c.medidor.scale.y / 2;
      c.lecCa.texto(`CO₂ en el aire: ${c.co2}`);
      // lago
      const ox = c.OX[c.abono];
      c.algas.scale.y = 1 + c.abono * 2; T.color(c.algas, c.abono >= 3 ? 'd3' : 'd');
      c.peces.forEach((p, k) => { const muere = ox <= 2 && k > 0; T.color(p, muere ? 'gris' : 'b'); p.rotation.z = muere ? Math.PI : 0; });
      c.lecL.texto(`abono ${c.abono} · oxígeno en el agua: ${ox} mg/L`);
      // presas y depredadores
      c.puntos.forEach((pp, a) => pp.forEach(o => T.ver(o, a <= c.anio)));
      c.liebres.forEach((o, k) => T.ver(o, k < c.PRESAS[c.anio] / 10));
      c.zorros.forEach((o, k) => T.ver(o, k < c.DEPRE[c.anio] / 4));
      c.lecPD.texto(`año ${c.anio} · presas ${c.PRESAS[c.anio]} · depredadores ${c.DEPRE[c.anio]}`);
      // bosque
      c.lecBo.texto(`año ${c.anioM} · monos: ${c.MONOS[c.anioM]}`);
    }
    c.pinta = pinta;
    const etqs = { cha: [c.lecC], ag: [c.lecA], ca: [c.lecCa], la: [c.lecL], pd: [c.lecPD], bo: [c.lecBo] };
    c.muestra = cual => {
      for (const [n, g] of Object.entries(c.g)) T.ver(g, n === cual);
      for (const [n, es] of Object.entries(etqs)) es.forEach(e => e.ver(n === cual));
    };
    pinta();
    return c;
  },
  actos: {
    'icf-cn-ecosistemas-1': {
      0: {
        invita: 'Mira esta rana en su charca. Arrastra el mando para alejar la mirada, paso a paso, y fíjate en qué se suma cada vez.',
        pon(T, c) {
          c.muestra('cha'); c.nivel = 0; c.pinta(); T.camara([0.6, 2.6, 3.4], [0.6, 0.3, 0.8], 700);
          const m = T.esfera({ r: 0.22, c: 'blanco', en: [-2, 0.3, 2.9] });
          const vistas = [[[0.6, 2.6, 3.4], [0.6, 0.3, 0.8]], [[0, 5, 6.5], [0, 0.3, 0]], [[0, 6.5, 8], [0, 0.6, 0]], [[0, 7.5, 9.5], [0, 1, 0]]];
          T.arrastra(m, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Alejar', texto: v => ['individuo', 'población', 'comunidad', 'ecosistema'][v], mapa: v => -2 + v * 1.2, al: (v, desde) => { c.nivel = v; c.pinta(); if (desde !== 'ini') T.camara(vistas[v][0], vistas[v][1], 600); } });
        },
        meta: { cumple: c => c.nivel === 3, bien: 'Una rana es un individuo; todas las ranas, la población; con garzas, peces y matas, la comunidad; y con agua, luz y suelo, el ecosistema.', resuelve(c) { c.nivel = 3; c.pinta(); } },
      },
      13: {
        invita: 'El pasto guarda 20 000 unidades de energía. Toca cada piso de la pirámide, de abajo hacia arriba, para pasarle la energía y lee cuánto llega arriba.',
        pon(T, c) { c.muestra('pir'); c.paso = 0; c.pinta(); T.camara([3, 6, 8.5], [0, 1.6, 0], 700); },
        meta: { cumple: c => c.paso === 3, bien: 'En cada paso llega cerca de la décima parte: 20 000, 2 000, 200 y solo 20 arriba. Lo demás se va como calor; por eso arriba hay pocos.', resuelve(c) { c.paso = 3; c.pinta(); } },
      },
      21: {
        invita: 'Esta es la cadena: pasto, saltamontes, sapos y culebras. Una enfermedad llega a los sapos: tócalos y mira qué les pasa a los demás.',
        pon(T, c) { c.muestra('fila'); c.sinSapos = false; c.pinta(); T.camara([0, 6.5, 8.5], [0, 0.6, 0], 700); },
        meta: { cumple: c => c.sinSapos, bien: 'Sin sapos que los coman, suben los saltamontes; comen más y el pasto baja. Y la culebra pierde su comida: también baja.', resuelve(c) { c.sinSapos = true; c.pinta(); } },
      },
    },
    'icf-cn-ecosistemas-2': {
      3: {
        invita: 'Sube el calor del sol con el mando y sigue el agua del mar: ¿a dónde va, qué forma arriba y cómo vuelve?',
        pon(T, c) {
          c.muestra('ag'); c.sol = 0; c.pinta(); T.camara([0, 6, 9], [0, 1.6, 0], 700);
          T.arrastra(T.esfera({ r: 0.22, c: 'oro', en: [-4.5, 0.3, 2.8] }), { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Calor del sol', texto: v => ['poco', 'medio', 'alto', 'muy alto'][v], mapa: v => -4.5 + v * 0.9, al: v => { c.sol = v; c.pinta(); } });
        },
        meta: { cumple: c => c.sol === 3, bien: 'El sol evapora el agua del mar; arriba se enfría y forma nubes; llueve y los ríos la devuelven al mar. La materia no se gasta: da vueltas.', resuelve(c) { c.sol = 3; c.pinta(); } },
      },
      7: {
        invita: 'Arriba se mide el CO₂ del aire. Toca el árbol, la vaca y la fábrica y mira cuáles lo sacan del aire y cuáles lo devuelven.',
        pon(T, c) { c.muestra('ca'); c.co2 = 400; c.tocados.clear(); c.pinta(); T.camara([0, 6, 9], [0, 1.8, 0], 700); },
        meta: { cumple: c => c.tocados.size === 3, bien: 'La fotosíntesis saca CO₂ del aire; respirar y quemar lo devuelven, y quemar lo hace muy rápido.', resuelve(c) { ['árbol', 'vaca', 'fábrica'].forEach(n => c.tocados.add(n)); } },
      },
      20: {
        invita: 'A este lago le llega el abono que sobra de los cultivos. Arrastra el saco para echar más abono y mira las algas, el oxígeno y los peces.',
        pon(T, c) {
          c.muestra('la'); c.abono = 0; c.pinta(); T.camara([0, 6, 8.5], [0, 1, 0], 700);
          T.arrastra(c.saco, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Abono', texto: v => `${v}`, mapa: v => -4.6 + v * 0.5, al: v => { c.abono = v; c.pinta(); } });
        },
        meta: { cumple: c => c.abono >= 3, bien: 'Con tanto abono las algas se disparan, mueren y las bacterias que las descomponen gastan el oxígeno. Los peces no mueren por el abono: les falta oxígeno.', resuelve(c) { c.abono = 3; c.pinta(); } },
      },
    },
    'icf-cn-ecosistemas-3': {
      7: {
        invita: 'Aquí hay tres parejas que viven pegadas. Toca cada una y mira qué gana o pierde cada ser: más, menos o cero.',
        pon(T, c) { c.muestra('pa'); c.parejas.clear(); c.trio.forEach(p => p.es.forEach(e => e.ver(false))); T.camara([0, 5.5, 8.5], [0, 1.4, 0], 700); },
        meta: { cumple: c => c.parejas.size === 3, bien: 'Mutualismo: los dos ganan (+ +). Comensalismo: uno gana y al otro le da igual (+ 0). Parasitismo: uno gana y el otro pierde, sin morir (+ −).', resuelve(c) { ['mutualismo', 'comensalismo', 'parasitismo'].forEach(n => c.parejas.add(n)); } },
      },
      12: {
        invita: 'Liebres y zorros en el mismo bosque. Avanza los años con el mando y busca el año con más zorros. ¿Llega antes o después del máximo de liebres?',
        pon(T, c) {
          c.muestra('pd'); c.anio = 0; c.pinta(); T.camara([0, 5, 9], [0, 1.6, -0.6], 700);
          const m = T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Año', texto: v => `${v}`, mapa: v => -4 + v, al: v => { c.anio = v; c.pinta(); } });
        },
        meta: { cumple: c => c.anio === 3, bien: 'Las liebres llegan a su máximo en el año 2 y los zorros en el año 3: primero sube la comida y después quien se la come. Luego bajan las dos.', resuelve(c) { c.anio = 3; c.pinta(); } },
      },
      17: {
        invita: 'Diez monos llegan a un bosque de 20 hectáreas. Avanza los años y mira cómo crece la manada. ¿Crece para siempre?',
        pon(T, c) {
          c.muestra('bo'); c.anioM = 0; c.pinta(); T.camara([0, 7, 8], [0, 0.4, 0], 700);
          const m = T.esfera({ r: 0.22, c: 'blanco', en: [-3.5, 0.3, 2.8] });
          T.arrastra(m, { eje: 'x', de: 0, a: 7, paso: 1, valor: 0, nombre: 'Años', texto: v => `${v}`, mapa: v => -3.5 + v, al: v => { c.anioM = v; c.pinta(); } });
        },
        meta: { cumple: c => c.anioM >= 6, bien: 'Crece rápido y luego se frena en 60: el bosque sostiene tres monos por hectárea, 3 × 20 = 60. Esa es su capacidad de carga.', resuelve(c) { c.anioM = 6; c.pinta(); } },
      },
    },
  },
};
