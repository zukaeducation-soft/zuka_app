// Lecciones muy detalladas del mundo «icf-cn-atomo» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Átomo y Enlaces», para quien no sabe nada de química: el picómetro, los modelos del átomo, las capas y los
// electrones de valencia, los niveles y la luz, el octeto, metales y no metales, la masa promedio; y en los enlaces, las tres
// pruebas (fundir, disolver, conducir), quién jala más el par, la red, la molécula y el mar, y las cargas que suman cero.
// Trae cuatro modelos de simulación propios: `atomo-ion`, `enlace-jala`, `probador` y `cargas-cero`.
{
  const R = Math.round, TAU = Math.PI * 2;
  const SIMB = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  const NOMB = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón', 'sodio', 'magnesio', 'aluminio', 'silicio', 'fósforo', 'azufre', 'cloro', 'argón', 'potasio', 'calcio'];
  const NOBLE = { 2: 'helio', 10: 'neón', 18: 'argón' };
  const dec = x => String(Math.round(x * 100) / 100);

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Cuántos electrones van en cada capa (hasta el calcio): 2, 8, 8 y 2.
  const capas = e => { const c = []; let q = Math.max(0, R(e)); for (const m of [2, 8, 8, 2]) { if (q <= 0) break; c.push(Math.min(m, q)); q -= m; } return c; };
  const cargaTxt = q => (q === 0 ? '0' : `${Math.abs(q)}${q > 0 ? '+' : '−'}`);
  const aro = (K, x, y, r, cls = 'lm d') => `<circle class="xl ${cls}" cx="${K.n(x)}" cy="${K.n(y)}" r="${K.n(r)}"/>`;
  // Un átomo con sus capas. o: { r1, dr, capas (mínimo de aros), ult (resalta la última capa), rn, re }.
  const atomo = (K, cx, cy, e, o = {}) => {
    const cs = capas(e), r1 = o.r1 || 20, dr = o.dr || 13, n = Math.max(cs.length, o.capas || 0);
    let h = '';
    for (let i = 0; i < n; i++) h += aro(K, cx, cy, r1 + i * dr);
    h += K.c(cx, cy, o.rn || 6, 'fF');
    cs.forEach((m, i) => {
      for (let k = 0; k < m; k++) {
        const a = k / m * TAU - Math.PI / 2 + i * 0.4, r = r1 + i * dr;
        h += K.c(cx + r * Math.cos(a), cy + r * Math.sin(a), o.re || 3.6, o.ult && i === cs.length - 1 ? 'fG' : 'fA');
      }
    });
    return h;
  };
  // Lo que se cree (izquierda) frente a lo que pasa (derecha): una fila por error, con su dibujito. Aparecen con v.f1, v.f2…
  const creePasa = filas => (v, K) => {
    let h = K.t(87, 16, 'lo que se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([icoL, tL, icoR, tR], i) => {
      const y = 24 + i * 46;
      h += K.r(8, y, 158, 40, 'fc d', 8) + K.r(174, y, 158, 40, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(8, y, 158, 40, 'ff', 8) + icoL(K, 28, y + 20) + K.t(48, y + 17, tL[0], 's', 'start') + K.t(48, y + 33, tL[1], 's', 'start')
        + K.r(174, y, 158, 40, 'fo', 8) + icoR(K, 194, y + 20) + K.t(214, y + 17, tR[0], 's', 'start') + K.t(214, y + 33, tR[1], 's', 'start'));
    });
    return h;
  };
  const icoBola = (K, x, y) => K.c(x, y, 11, 'fz');
  const icoVacio = (K, x, y) => aro(K, x, y, 12) + K.c(x, y, 2, 'fF') + K.c(x + 12, y, 2.6, 'fA');
  const icoAtomo = nuc => (K, x, y) => aro(K, x, y, 11) + K.c(x, y, 4, nuc) + K.c(x - 11, y, 2.6, 'fA');
  const icoNucleo = (K, x, y) => K.c(x - 4, y - 4, 4.5, 'fF') + K.c(x + 4, y - 4, 4.5, 'fz') + K.c(x - 4, y + 4, 4.5, 'fz') + K.c(x + 4, y + 4, 4.5, 'fF');
  const icoEntra = (K, x, y) => aro(K, x + 3, y, 9) + K.c(x + 3, y, 3, 'fF') + K.c(x - 12, y, 2.6, 'fA') + K.l(x - 9, y, x - 6, y, 'la');
  const icoVaso = puntos => (K, x, y) => K.r(x - 10, y - 12, 20, 24, 'fn', 3) + K.r(x - 8, y - 4, 16, 14, 'fa sn', 2) + puntos.map(([a, b, f]) => K.c(x + a, y + b, 2.4, f)).join('');
  const icoRed = (K, x, y) => K.c(x - 6, y - 6, 5.5, 'fa') + K.c(x + 6, y - 6, 3.5, 'fF') + K.c(x - 6, y + 6, 3.5, 'fF') + K.c(x + 6, y + 6, 5.5, 'fa');
  const icoBarra = (K, x, y) => K.r(x - 12, y - 5, 24, 10, 'fg', 3);
  // Un vaso: borde, líquido y puntos disueltos.
  const vaso = (K, x, y, w, h, nivel = 0.7, puntos = 0) => {
    const yl = y + h * (1 - nivel);
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, y + h - 3 - yl, 'fa', 4);
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, y + h - yl - 20), 2.6, 'fk');
    return s;
  };
  // Luz que sale: una onda con su punta.
  const onda = (K, x, y, n, cls = 'lg gr') => `<path class="xl ${cls}" d="M${x} ${K.n(y)}${' q6 -9 12 0 t12 0'.repeat(n)}"/>` + K.ar(x + 24 * n, y, x + 24 * n + 12, y, 'lg');

  // =========================================================================================== modelos de simulación
  // Armar un ion: los protones dicen el elemento; al quitar o poner electrones cambian la carga y la última capa.
  SIM.modelos['atomo-ion'] = {
    alto: 170, v: { p: 11, e: 11 },
    mandos: { p: { min: 3, max: 20, paso: 1, et: 'Protones (qué elemento es)' }, e: { min: 0, max: 20, paso: 1, et: 'Electrones' } },
    calc(v) {
      const p = R(v.p), e = R(v.e), cs = capas(e);
      return { p, e, cs, ult: cs.length ? cs[cs.length - 1] : 0, completa: e in NOBLE, noble: NOBLE[e] || '', carga: p - e, sim: SIMB[p], nombre: NOMB[p] };
    },
    dib(v, K, c) {
      let h = atomo(K, 104, 84, c.e, { r1: 22, dr: 15, capas: 3, rn: 12, ult: true }) + K.c(104, 84, 12, 'fc') + K.t(104, 88, `${c.p}+`, 's tf');
      h += VV.num(262, 50, c.sim) + K.t(262, 72, c.nombre, 's tm') + K.t(262, 98, `carga ${cargaTxt(c.carga)}`, c.carga ? 's tf' : 's');
      h += K.t(262, 124, c.e ? `última capa: ${c.ult}` : 'sin electrones', 's tg');
      return h + K.t(262, 144, c.completa ? 'completa' : 'incompleta', c.completa ? 's to' : 's tm');
    },
    lee: (v, c) => `Carga: $${c.p} - ${c.e} = ${c.carga}$${c.e ? ` · por capas: $${c.cs.join(',\\ ')}$` : ''}`,
    dice(v, c) {
      if (!c.e) return 'Sin electrones no hay capas: solo queda el núcleo, con toda su carga positiva.';
      if (c.carga === 0) return c.completa ? `Es ${c.nombre}, un gas noble: neutro y con la última capa completa. No necesita cambiar.` : `Neutro: ${c.p} protones y ${c.e} electrones. Su última capa tiene ${c.ult}: no está completa.`;
      return c.completa ? `Quedó con ${c.e} electrones, como el ${c.noble}: última capa completa. Es un ion ${cargaTxt(c.carga)}.` : `Es un ion ${cargaTxt(c.carga)}, pero su última capa tiene ${c.ult}: todavía no está completa.`;
    },
  };

  // Dos átomos y los electrones del enlace: se quedan donde manda la diferencia de electronegatividad (escala de Pauling).
  const PARES = [
    { a: 'Na', b: 'Cl', na: 'sodio', nb: 'cloro', xa: 0.9, xb: 3.2, est: 4 },
    { a: 'Cl', b: 'Cl', na: 'cloro', nb: 'cloro', xa: 3.2, xb: 3.2, est: 2 },
    { a: 'H', b: 'Cl', na: 'hidrógeno', nb: 'cloro', xa: 2.2, xb: 3.2, est: 3 },
  ];
  SIM.modelos['enlace-jala'] = {
    alto: 170, v: { par: 0, e: 0 },
    mandos: { par: { min: 0, max: 2, paso: 1, et: 'Pareja de átomos', rot: () => '' }, e: { min: 0, max: 4, paso: 1, et: 'Dónde quedan los electrones del enlace', rot: () => '' } },
    calc(v) { const P = PARES[xpClamp(R(v.par), 0, 2)], e = xpClamp(v.e, 0, 4); return { ...P, e, i: xpClamp(R(v.par), 0, 2), dif: Math.round((P.xb - P.xa) * 10) / 10, estable: R(e) === P.est }; },
    dib(v, K, c) {
      const x = 90 + c.e * 35;
      let h = K.t(170, 20, c.i === 1 ? 'cloro y cloro' : `${c.na} y ${c.nb}`, 's tm');
      h += K.c(90, 78, c.a === 'H' ? 22 : c.a === 'Na' ? 34 : 30, 'fa') + K.c(230, 78, 30, 'fg') + K.t(90, 100, c.a, '') + K.t(230, 100, c.b, '');
      h += K.t(90, 132, `jala ${dec(c.xa)}`, 's tm') + K.t(230, 132, `jala ${dec(c.xb)}`, 's tm');
      h += K.c(x - 5, 66, 4.2, 'fk') + K.c(x + 5, 66, 4.2, 'fk');
      if (!c.estable) return h + K.t(160, 158, 'ahí no se quedan', 's tf');
      if (c.est === 4) return h + K.t(90, 52, '+', 'b tf') + K.t(250, 44, '−', 'b tf') + K.t(160, 158, 'enlace iónico', 's to');
      if (c.est === 3) return h + K.t(90, 52, 'un poco +', 's tf') + K.t(248, 44, 'un poco −', 's tf') + K.t(160, 158, 'covalente polar', 's to');
      return h + K.t(160, 158, 'covalente apolar', 's to');
    },
    lee: (v, c) => `Diferencia de fuerza: $${dec(c.xb)} - ${dec(c.xa)} = ${dec(c.dif)}$`,
    dice(v, c) {
      if (c.estable) return c.est === 4 ? 'El cloro jala tanto más que se queda con el electrón: quedan Na⁺ y Cl⁻. Enlace iónico.' : c.est === 3 ? 'El cloro jala más, pero no los arranca: quedan más cerca de él. Covalente polar.' : 'Los dos jalan igual: el par queda justo en el medio. Covalente apolar.';
      if (c.est === 2) return 'Ahí no se quedan: los dos átomos jalan con la misma fuerza.';
      return R(c.e) > c.est ? 'Tan lejos no llegan: el hidrógeno también jala y no los suelta del todo.' : `Ahí no se quedan: el ${c.nb} los jala con más fuerza que el ${c.na}.`;
    },
  };

  // Probador de conductividad: pila, bombillo y dos electrodos. Enciende solo si en la muestra hay cargas que se muevan.
  const MUESTRAS = [
    ['sal en grano', 0, 'La sal sólida tiene iones, pero están fijos en la red: no pueden llevar la carga.'],
    ['sal disuelta en agua', 1, 'El agua separó los iones de la sal: ahora se mueven y llevan la carga. Enciende.'],
    ['azúcar disuelta en agua', 0, 'El azúcar se disuelve en moléculas enteras, sin carga: nada lleva la corriente.'],
    ['alambre de cobre', 1, 'El cobre conduce aun sólido: sus electrones libres corren por todo el alambre.'],
    ['agua destilada', 0, 'El agua destilada casi no tiene iones: sola, prácticamente no conduce.'],
    ['sal fundida, muy caliente', 1, 'Fundida, la red se desarma y los iones quedan libres: conduce sin necesidad de agua.'],
  ];
  SIM.modelos.probador = {
    alto: 176, v: { m: 0 },
    mandos: { m: { min: 0, max: 5, paso: 1, et: 'Muestra que se prueba', rot: () => '' } },
    calc(v) { const i = xpClamp(R(v.m), 0, 5); return { i, nombre: MUESTRAS[i][0], on: MUESTRAS[i][1], por: MUESTRAS[i][2] }; },
    dib(v, K, c) {
      let h = K.r(24, 20, 40, 18, 'fz', 3) + K.t(44, 56, 'pila', 's tm') + K.pl([[64, 29], [124, 29], [124, 60]]) + K.pl([[200, 60], [200, 29], [257, 29]]) + K.pl([[283, 29], [312, 29], [312, 8], [12, 8], [12, 29], [24, 29]]);
      h += K.c(270, 29, 13, c.on ? 'fG' : 'fc') + K.t(270, 62, c.on ? 'enciende' : 'apagado', c.on ? 's tg' : 's tm');
      if (c.on) h += K.l(250, 12, 244, 6, 'lg') + K.l(290, 12, 296, 6, 'lg') + K.l(250, 46, 244, 52, 'lg') + K.l(290, 46, 296, 52, 'lg');
      const liquido = cls => K.pl([[100, 72], [100, 142], [224, 142], [224, 72]]) + K.r(102, 86, 120, 54, cls, 2);
      if (c.i === 0) for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) h += (r + k) % 2 ? K.c(132 + k * 15, 96 + r * 15, 4, 'fF') : K.c(132 + k * 15, 96 + r * 15, 6.5, 'fa');
      if (c.i === 1 || c.i === 5) h += liquido(c.i === 5 ? 'ff sn' : 'fa sn') + VV.particulas(132, 90, 62, 46, 6, { r: 3.5, a: 12, t: 1.4, tono: 'fF', semilla: 3 }) + VV.particulas(132, 90, 62, 46, 6, { r: 5, a: 12, t: 1.8, tono: 'fk', semilla: 8 });
      if (c.i === 2) h += liquido('fa sn') + VV.particulas(132, 90, 62, 46, 8, { r: 5, a: 10, t: 2, tono: 'fG', semilla: 5 });
      if (c.i === 3) h += K.r(124, 98, 76, 16, 'fg', 4) + VV.particulas(128, 100, 68, 12, 7, { r: 2.2, a: 12, t: 0.8, tono: 'fk', semilla: 2 });
      if (c.i === 4) h += liquido('fa sn');
      h += K.r(120, 60, 8, 72, 'fz', 2) + K.r(196, 60, 8, 72, 'fz', 2);
      return h + K.t(162, 164, c.nombre, '');
    },
    lee: (v, c) => (c.on ? 'Hay cargas que se mueven: pasa corriente' : 'No hay cargas que se muevan: no pasa corriente'),
    dice: (v, c) => c.por,
  };

  // Un compuesto iónico es neutro: los electrones que sueltan los metales son los que reciben los no metales.
  SIM.modelos['cargas-cero'] = {
    alto: 170, v: { a: 1, b: 1, m: 2, x: 1 },
    mandos: { a: { min: 1, max: 3, paso: 1, et: 'Átomos del metal' }, b: { min: 1, max: 3, paso: 1, et: 'Átomos del no metal' },
      m: { min: 1, max: 3, paso: 1, et: 'Electrones que pierde cada metal' }, x: { min: 1, max: 3, paso: 1, et: 'Electrones que gana cada no metal' } },
    calc(v) { const a = R(v.a), b = R(v.b), m = R(v.m), x = R(v.x); return { a, b, m, x, salen: a * m, entran: b * x, total: a * m - b * x }; },
    dib(v, K, c) {
      let h = K.t(58, 16, 'metal', 's tm') + K.t(168, 16, 'no metal', 's tm');
      for (let i = 0; i < c.a; i++) h += K.c(58, 44 + i * 46, 17, 'fa') + K.t(58, 49 + i * 46, `${c.m}+`, 's');
      for (let i = 0; i < c.b; i++) h += K.c(168, 44 + i * 46, 19, 'fg') + K.t(168, 49 + i * 46, `${c.x}−`, 's');
      for (let j = 0; j < c.entran; j++) { const px = 196 + (j % c.x) * 10, py = 44 + Math.floor(j / c.x) * 46; h += j < c.salen ? K.c(px, py, 3.6, 'fk') : aro(K, px, py, 3.6); }
      for (let j = c.entran; j < c.salen; j++) h += K.c(104 + ((j - c.entran) % 2) * 12, 34 + Math.floor((j - c.entran) / 2) * 14, 3.6, 'fF');
      if (c.total > 0) h += K.t(110, 150, 'sin dueño', 's tf');
      h += VV.num(284, 62, cargaTxt(c.total), '', c.total ? 'tf' : 'ta') + K.t(284, 86, 'carga total', 's tm');
      return h + K.t(284, 112, c.total ? 'no es neutro' : 'neutro', c.total ? 's tf' : 's to');
    },
    lee: (v, c) => `$${c.a} \\times (+${c.m}) + ${c.b} \\times (-${c.x}) = ${c.total}$`,
    dice: (v, c) => (c.total === 0 ? `Cada electrón que sale tiene dónde llegar: ${c.salen} salen y ${c.entran} entran. Queda neutro.`
      : c.total > 0 ? `${c.total === 1 ? 'Sobra 1 electrón' : `Sobran ${c.total} electrones`} sin dueño: falta no metal que reciba, o sobra metal.`
        : `${c.total === -1 ? 'Queda 1 puesto vacío' : `Quedan ${-c.total} puestos vacíos`}: falta metal que entregue, o sobra no metal.`),
  };

  // ================================================================================ 1 · el átomo y la tabla periódica
  {
    // De la regla al átomo: milímetro, micrómetro, picómetro.
    const escalaPm = (v, K) => {
      let h = '';
      let regla = K.r(16, 16, 96, 24, 'fg', 3);
      for (let k = 1; k < 10; k++) regla += K.l(16 + k * 9.6, 16, 16 + k * 9.6, k === 5 ? 30 : 25, 'lm');
      h += K.f(v.a, regla + K.t(222, 26, 'entre dos rayitas:', 's') + K.t(222, 42, '1 milímetro (mm)', 's tg'));
      h += K.f(v.b, K.c(64, 76, 17, 'fa') + K.c(60, 73, 5, 'fA') + K.t(222, 70, 'micrómetro: 1 mm ÷ 1 000', 's') + K.t(222, 86, 'una célula mide unos 10', 's tm'));
      h += K.f(v.c, atomo(K, 64, 128, 6, { r1: 9, dr: 8, rn: 2.4, re: 2.4 }) + K.t(222, 114, 'picómetro (pm):', 's') + K.t(222, 130, '1 micrómetro ÷ 1 000 000', 's tg'));
      h += K.f(v.d, K.t(222, 160, 'ancho de un átomo:', 's') + K.t(222, 176, 'de 60 a 500 pm', 's ta'));
      h += K.f(v.e, K.t(64, 164, 'núcleo: un punto', 's tf'));
      return h + K.f(v.f, K.t(64, 180, 'lo demás: vacío', 's tm'));
    };
    // Cuatro modelos del átomo, uno al lado del otro. Con v.m (práctica) se resalta el elegido y no hay notas.
    const modelos = (v, K) => {
      const X = [47, 129, 211, 293], sel = R(v.m || 0), y = 88;
      const pic = [
        x => K.c(x, y, 26, 'fa'),
        x => K.c(x, y, 26, 'ff') + [[-10, -8], [9, -11], [-3, 6], [12, 7], [-13, 9]].map(([a, b]) => K.c(x + a, y + b, 3.4, 'fA')).join(''),
        x => aro(K, x, y, 26) + K.c(x, y, 3.2, 'fF') + [[-17, -12], [19, -6], [-6, 21]].map(([a, b]) => K.c(x + a, y + b, 3.4, 'fA')).join(''),
        x => aro(K, x, y, 13, 'lm') + aro(K, x, y, 26, 'lm') + K.c(x, y, 3.2, 'fF') + K.c(x + 13, y, 3.4, 'fA') + K.c(x - 18.4, y - 18.4, 3.4, 'fA') + K.c(x, y + 26, 3.4, 'fA'),
      ];
      const quien = [['Dalton', '1803'], ['Thomson', '1897'], ['Rutherford', '1911'], ['Bohr', '1913']];
      const nota = [['esfera', 'maciza'], ['masa con', 'electrones'], ['núcleo', 'y vacío'], ['niveles', 'de energía']];
      let h = '';
      X.forEach((x, i) => {
        h += K.r(x - 38, 8, 76, 152, sel === i + 1 ? 'fa' : 'fc d', 10);
        h += K.f(v.m ? 1 : v.k - i, K.t(x, 26, quien[i][0], 's') + K.t(x, 42, quien[i][1], 's tm') + pic[i](x));
        h += K.f(v.m ? 0 : v.k - i, K.t(x, 134, nota[i][0], 's ta') + K.t(x, 150, nota[i][1], 's ta'));
      });
      return h + K.f(v.z, K.t(170, 180, 'cada modelo corrige al anterior', 's to'));
    };
    // Un átomo que se llena capa por capa.
    const capasDib = (v, K) => {
      const e = R(v.e), cs = capas(e);
      let h = atomo(K, 100, 92, e, { r1: 20, dr: 15, capas: 3, ult: v.u > 0.5 });
      if (e < 1) return h + K.t(250, 62, 'solo el núcleo', 's tm');
      h += K.t(250, 36, NOMB[e], 'ta') + K.t(250, 58, `${e} ${e === 1 ? 'electrón' : 'electrones'}`, 's') + K.t(250, 86, cs.join(' · '), 'b') + K.t(250, 104, 'por capa', 's tm');
      h += K.f(v.u, K.t(250, 130, `externos: ${cs[cs.length - 1]}`, 's tg'));
      return h + K.f(v.w, K.t(250, 154, 'los que se mueven', 's tm') + K.t(250, 170, 'al unirse', 's tm'));
    };
    // Escalera de niveles de energía (los de arriba quedan más juntos) y un electrón que sube o baja.
    const NY = [0, 150, 100, 66, 44];
    const yNivel = n => { const a = xpClamp(n, 1, 4), i = Math.floor(a); return i >= 4 ? NY[4] : NY[i] + (NY[i + 1] - NY[i]) * (a - i); };
    const escalera = K => { let h = K.c(135, 176, 7, 'fF') + K.t(150, 180, 'núcleo', 's tm', 'start'); for (let n = 1; n <= 4; n++) h += K.l(70, NY[n], 200, NY[n], 'lm') + K.t(62, NY[n] + 4, `nivel ${n}`, 's tm', 'end'); return h; };
    const nivelesDib = (v, K) => {
      let h = escalera(K) + K.c(135, yNivel(v.n || 1), 6, 'fA');
      h += K.f(v.c, K.ar(226, 150, 226, 70, 'lf gr') + K.t(278, 106, 'recibe', 's tf') + K.t(278, 122, 'energía', 's tf'));
      h += K.f(v.p, K.t(135, 26, 'arriba no se queda', 's tm'));
      h += K.f(v.l, onda(K, 150, 112, 4) + K.t(294, 116, 'luz', 'tg'));
      h += K.f(v.s, K.t(276, 142, 'salto grande:', 's tm') + K.t(276, 158, 'más energía', 's tg'));
      return h + K.f(v.h, K.t(250, 196, 'litio: rojo · potasio: lila', 's ta'));
    };
    // Las primeras veinte casillas de la tabla: metales, no metales y gases nobles.
    const CLASE = z => ([2, 10, 18].includes(z) ? 'o' : [3, 4, 11, 12, 13, 19, 20].includes(z) ? 'm' : [5, 14].includes(z) ? 'x' : 'n');
    const CASILLAS = [[1, 0, 0], [2, 7, 0], [19, 0, 3], [20, 1, 3]];
    for (let z = 3; z <= 18; z++) CASILLAS.push([z, (z - 3) % 8, 1 + Math.floor((z - 3) / 8)]);
    const tablaMini = (v, K) => {
      let h = '';
      for (const [z, col, fila] of CASILLAS) {
        const x = 26 + col * 36, y = 34 + fila * 34, c = CLASE(z);
        const f = c === 'm' && v.m > 0.5 ? 'fa' : c === 'o' && v.o > 0.5 ? 'fo' : c === 'n' && (z === 1 ? v.h > 0.5 : v.n > 0.5) ? 'fg' : 'fc';
        h += K.r(x, y, 34, 30, f, 4) + K.t(x + 17, y + 20, SIMB[z], 's');
      }
      let cab = '';
      for (let c = 0; c < 8; c++) cab += K.t(43 + c * 36, 26, c + 1, 's tm');
      h += K.f(v.g, cab);
      return h + K.f(v.m, VV.chip(60, 188, 'metales', 'fa')) + K.f(v.n, VV.chip(162, 188, 'no metales', 'fg')) + K.f(v.o, VV.chip(272, 188, 'gases nobles', 'fo'));
    };
    // Cuatro átomos de cloro y su promedio.
    const bola = (K, x, y, r, s, f, cls = '') => K.c(x, y, r, f) + K.t(x, y + 5, s, cls);
    const promedioDib = (v, K) => {
      let h = K.f(v.a, bola(K, 60, 56, 24, '35', 'fa') + K.t(60, 100, '17 p + 18 n', 's tm'));
      h += K.f(v.b, bola(K, 280, 56, 24, '37', 'fg') + K.t(280, 100, '17 p + 20 n', 's tm'));
      h += K.f(v.c, bola(K, 132, 56, 24, '35', 'fa') + bola(K, 204, 56, 24, '35', 'fa'));
      h += K.f(v.d, K.t(170, 134, '3 × 35 + 37 = 142', ''));
      h += K.f(v.e, K.t(170, 160, '142 ÷ 4 = 35.5', 'b tg'));
      return h + K.f(v.f, K.t(170, 186, 'ningún átomo vale 35.5: es un promedio', 's tm'));
    };

    xpDetalla('icf-cn-atomo-1', {
      luego: {
        'Desde cero: de qué está hecha la materia': [
          ['Paso a paso: el picómetro, la regla de los átomos',
            xpMira('dibujo', 'Un átomo es tan pequeño que el milímetro no sirve para medirlo. Su unidad es el **picómetro**, que se escribe **pm**.', { dib: escalaPm, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 192 }, [
              ['Un milímetro es el espacio entre dos rayitas seguidas de una regla escolar.', { a: 1 }],
              ['Parte ese milímetro en mil pedazos: cada uno es un micrómetro. Una célula mide unos diez.', { b: 1 }],
              ['Parte un micrómetro en un millón de pedazos: cada uno es un picómetro.', { c: 1 }],
              ['Un átomo mide entre 60 y 500 picómetros de ancho. Por eso nadie lo ve.', { d: 1 }],
              ['Y el núcleo es decenas de miles de veces más angosto que el átomo entero.', { e: 1 }],
              ['Casi todo el átomo es espacio vacío, con los electrones lejos del núcleo.', { f: 1 }],
            ], 'Picómetro, pm: la unidad para medir átomos. Un átomo mide cientos de pm y casi todo es vacío.'),
            xpHaz('dibujo', 'El radio de un átomo de cloro es de unos **100 pm**. Sube la barra hasta ese valor: las líneas van de 40 en 40.', {
              dib: (v, K) => { let h = K.t(60, 14, 'radio (pm)', 's tm'); for (let k = 0; k <= 4; k++) { const y = 150 - k * 30; h += K.l(96, y, 250, y, k ? 'ls' : 'lm') + K.t(88, y + 4, k * 40, 's tm', 'end'); } return h + K.r(150, 150 - v.h * 0.75, 46, v.h * 0.75, 'fa', 3) + K.t(173, 168, 'cloro', 's'); },
              v: { h: 40 }, metas: { h: 100 }, alto: 226, dice: () => 'Cada línea vale 40 pm: mira entre cuáles dos queda el tope de la barra.',
              manijas: [{ k: 'h', min: 10, max: 160, paso: 10, et: 'altura de la barra', rot: () => '' }], pista: 'Busca las dos líneas entre las que cae el valor y decide a qué parte del camino queda.' }, 'Entre 80 y 120 hay 40: el 100 queda justo a la mitad del camino.')],
        ],
        'Tres partículas': [
          ['La historia de una idea: cuatro modelos del átomo',
            xpMira('dibujo', 'Nadie ha visto un átomo por dentro. Lo que hay son **modelos**: dibujos que se corrigen cuando un experimento los contradice.', { dib: modelos, v: { k: 0, z: 0 }, alto: 190 }, [
              ['Un modelo es una idea de cómo es algo que no se puede ver directamente.', {}],
              ['Dalton, en 1803: cada átomo es una esfera maciza, sin partes por dentro.', { k: 1 }],
              ['Thomson descubrió el electrón en 1897: el átomo sí tiene partes, y con carga.', { k: 2 }],
              ['Rutherford, en 1911, disparó partículas contra una lámina de oro: casi todas pasaron derecho.', { k: 3 }],
              ['Concluyó que hay un núcleo diminuto en el centro y que el resto es vacío.', {}],
              ['Bohr, en 1913: los electrones solo pueden estar en ciertos niveles de energía.', { k: 4 }],
              ['Ninguno se equivocó por descuido: cada uno explicó lo que se sabía en su época.', { z: 1 }],
            ], 'Dalton: esfera. Thomson: electrón. Rutherford: núcleo. Bohr: niveles. Cada modelo corrige al anterior.'),
            xpHaz('dibujo', 'Recorre la historia y detente en el **primer** modelo en el que el átomo tiene un **núcleo** pequeño y casi todo es vacío.', {
              dib: modelos, v: { m: 1 }, metas: { m: 3 }, alto: 214,
              dice: v => ['', 'Una esfera maciza: aquí todavía no hay partes.', 'Electrones repartidos dentro de una masa positiva.', 'Un punto en el centro y los electrones lejos.', 'El centro sigue ahí; ahora los electrones van por niveles.'][R(v.m)],
              manijas: [{ k: 'm', min: 1, max: 4, paso: 1, et: 'modelo', rot: () => '' }], pista: 'Mira los dibujos, no los nombres: busca el primero que tiene un punto en el centro.' }, 'El experimento de la lámina de oro mostró el núcleo: es el modelo de Rutherford.')],
          ['Capas: dónde se acomodan los electrones',
            xpMira('dibujo', 'Los electrones se acomodan en **capas** alrededor del núcleo. Los de la última capa se llaman **electrones de valencia**.', { dib: capasDib, v: { e: 0, u: 0, w: 0 }, alto: 184 }, [
              ['Los electrones no andan en cualquier parte: se acomodan por capas. Este es el hidrógeno.', { e: 1 }],
              ['La primera capa, la más cercana al núcleo, se llena con solo dos electrones.', { e: 2 }],
              ['El tercer electrón ya no cabe ahí: abre una segunda capa. Así es el litio.', { e: 3 }],
              ['La segunda capa recibe hasta ocho. Con diez electrones, el neón la deja llena.', { e: 10 }],
              ['El sodio tiene once: el último queda solo en una tercera capa.', { e: 11 }],
              ['Los de la última capa se llaman electrones externos o de valencia.', { u: 1 }],
              ['Son los que el átomo pierde, gana o comparte cuando se une con otros.', { w: 1 }],
            ], 'Las capas se llenan de adentro hacia afuera: 2, 8, 8. Los de la última son los de valencia.'),
            xpHaz('dibujo', 'Agrega electrones de uno en uno hasta armar el átomo neutro con **3 capas** y **6 electrones externos**.', {
              dib: capasDib, v: { e: 1, u: 1, w: 0 }, cumple: v => R(v.e) === 16, sol: { e: 16 }, alto: 232,
              lee: v => `$${capas(v.e).join(' + ')} = ${R(v.e)}$`, dice: v => `${capas(v.e).length} ${capas(v.e).length === 1 ? 'capa' : 'capas'} y ${capas(v.e).at(-1)} en la última. Una capa nueva solo se abre cuando la anterior se llena.`,
              manijas: [{ k: 'e', min: 1, max: 18, paso: 1, et: 'electrones' }], pista: 'Llena primero las dos capas de adentro y después cuenta los que van en la tercera.' }, '$2 + 8 + 6 = 16$ electrones: es el azufre, con 6 electrones de valencia.')],
          ['Niveles de energía: de dónde sale la luz',
            xpMira('dibujo', 'Cada capa es también un **nivel de energía**. Cuando un electrón baja de nivel, el átomo **emite luz**.', { dib: nivelesDib, v: { n: 1, c: 0, p: 0, l: 0, s: 0, h: 0 }, alto: 206 }, [
              ['Cuanto más lejos del núcleo está un nivel, más energía tiene el electrón que anda en él.', {}],
              ['Si el átomo recibe energía, por ejemplo calor, un electrón salta a un nivel más alto.', { n: 3, c: 1 }],
              ['Allá arriba no se queda: es inestable, como una pelota en lo alto de una escalera.', { p: 1 }],
              ['Al regresar a su nivel devuelve esa energía, y la devuelve en forma de luz.', { n: 1, c: 0, p: 0, l: 1 }],
              ['Un salto grande da luz de más energía; uno corto, de menos. Cada salto tiene su color.', { s: 1 }],
              ['Cada elemento tiene sus propios niveles: el litio da llama roja y el potasio, lila.', { h: 1 }],
              ['Por eso, mirando la luz que emite algo, se sabe qué elementos tiene.', {}],
            ], 'Sube de nivel: absorbe energía. Baja de nivel: emite luz. Cada elemento emite sus propios colores.'),
            xpHaz('dibujo', 'Escoge de qué nivel **sale** el electrón y a cuál **llega** para que el átomo **emita luz** con el salto más grande.', {
              dib: (v, K) => {
                const a = R(v.a), b = R(v.b), ym = (NY[a] + NY[b]) / 2;
                let h = escalera(K) + K.c(135, NY[a], 7, 'fc') + (a === b ? '' : K.ar(135, NY[a], 135, NY[b] + (b > a ? 7 : -7), b > a ? 'lf' : 'lg')) + K.c(135, NY[b], 6, 'fA');
                if (b < a) h += onda(K, 152, ym, a - b) + K.t(288, ym + 5, 'luz', 'tg');
                if (b > a) h += K.t(270, ym - 4, 'recibe', 's tf') + K.t(270, ym + 12, 'energía', 's tf');
                return a === b ? h + K.t(270, 104, 'sin salto', 's tm') : h;
              },
              v: { a: 1, b: 3 }, cumple: v => R(v.a) === 4 && R(v.b) === 1, sol: { a: 4, b: 1 }, alto: 276,
              dice: v => (v.b > v.a ? 'Sube de nivel: para eso tiene que recibir energía, no la emite.' : v.a === v.b ? 'Sale y llega al mismo nivel: no hay salto ni luz.' : v.a === 4 && v.b === 1 ? 'Baja por toda la escalera: el salto más grande que hay.' : 'Baja y emite luz, pero todavía hay un salto más grande que este.'),
              manijas: [{ k: 'a', min: 1, max: 4, paso: 1, et: 'sale del nivel' }, { k: 'b', min: 1, max: 4, paso: 1, et: 'llega al nivel' }], pista: 'Para emitir luz tiene que bajar. Y para que el salto sea grande, que baje lo más que pueda.' }, 'Del nivel 4 al 1: el electrón baja lo máximo y el átomo emite la luz de más energía.')],
        ],
        'Isótopos e iones': [
          ['La regla del octeto: por qué se forman los iones',
            simMira('atomo-ion', 'Los **gases nobles** casi no reaccionan. La **regla del octeto** dice que los demás átomos ganan o pierden electrones para parecerse a ellos.', { p: 10, e: 10 }, [
              ['Los gases nobles, como el neón, tienen su última capa completa. Por eso casi no reaccionan.', {}],
              ['Regla del octeto: los demás átomos tienden a quedar con ocho electrones en la última capa.', {}],
              ['El sodio tiene un solo electrón externo. Le queda más fácil soltarlo que conseguir siete.', { p: 11, e: 11 }],
              ['Al perderlo queda con diez electrones, como el neón, y con carga positiva.', { e: 10 }],
              ['Al cloro, en cambio, le falta uno para completar ocho en su última capa.', { p: 17, e: 17 }],
              ['Lo gana: queda con dieciocho, como el argón, y con carga negativa.', { e: 18 }],
              ['El helio es la excepción: su única capa se llena con dos electrones.', { p: 2, e: 2 }],
            ], 'Octeto: los átomos ganan o pierden electrones hasta quedar con la última capa completa, como un gas noble.'),
            xpHaz('hoja', 'Pon al margen qué hará cada átomo para quedar con la última capa completa.', { modo: 'margen', rotulos: ['gana 1 electrón', 'pierde 2 electrones', 'no cambia'], meta: [1, 2, 0], paras: [['Calcio: tiene 2 electrones externos'], ['Argón: su última capa ya tiene 8'], ['Flúor: tiene 7 electrones externos']], pista: 'Pregunta qué es más corto para llegar a ocho: soltar los pocos que hay o conseguir los que faltan.' }, 'El calcio suelta sus 2, el flúor consigue 1 y el argón, que es gas noble, se queda como está.')],
        ],
        'La tabla': [
          ['Metales, no metales y gases nobles',
            xpMira('dibujo', 'En la tabla, los **metales** quedan a la izquierda, los **no metales** a la derecha y los **gases nobles** en la última columna.', { dib: tablaMini, v: { g: 0, m: 0, n: 0, o: 0, h: 0 }, alto: 208 }, [
              ['Esta es la parte alta de la tabla. Cada casilla es un elemento, ordenado por sus protones.', {}],
              ['El número de arriba dice cuántos electrones externos tienen los de esa columna.', { g: 1 }],
              ['A la izquierda están los metales: brillan, conducen la electricidad y tienen pocos electrones externos.', { m: 1 }],
              ['Como son pocos, tienden a perderlos: los metales forman iones positivos.', {}],
              ['A la derecha están los no metales: les faltan pocos para ocho y tienden a ganarlos.', { n: 1 }],
              ['La última columna son los gases nobles: capa completa, casi no reaccionan.', { o: 1 }],
              ['El hidrógeno es un no metal aunque esté a la izquierda. Casi todo el resto de la tabla son metales.', { h: 1 }],
            ], 'Metales a la izquierda: pierden electrones. No metales a la derecha: los ganan. Gases nobles: completos.'),
            xpHaz('dibujo', 'Recorre el tercer periodo, del sodio al argón, hasta el elemento que **gana 2 electrones** para completar ocho.', {
              dib: (v, K) => {
                const k = R(v.k), z = 10 + k;
                let h = atomo(K, 80, 66, z, { r1: 13, dr: 12, ult: true }) + K.t(232, 40, NOMB[z], 'ta') + K.t(232, 62, `externos: ${k}`, 's tg') + K.t(232, 84, ['', 'metal', 'metal', 'metal', 'metaloide', 'no metal', 'no metal', 'no metal', 'gas noble'][k], 's');
                for (let i = 1; i <= 8; i++) h += K.r(26 + (i - 1) * 36, 122, 34, 30, i === k ? 'fa' : 'fc', 4) + K.t(43 + (i - 1) * 36, 142, SIMB[10 + i], 's');
                return h;
              },
              v: { k: 1 }, metas: { k: 6 }, alto: 232,
              dice: v => (v.k <= 3 ? 'Metal: tiene pocos externos y le queda más fácil perderlos.' : v.k === 4 ? 'Metaloide: a medio camino entre metal y no metal; suele compartir.' : v.k === 8 ? 'Gas noble: capa completa. No gana ni pierde.' : 'No metal: cuenta cuántos le faltan a sus externos para llegar a ocho.'),
              manijas: [{ k: 'k', min: 1, max: 8, paso: 1, et: 'casilla del tercer periodo', rot: () => '' }], pista: 'Si gana 2 y queda con ocho, antes de ganarlos tenía dos menos.' }, 'El azufre tiene 6 electrones externos: con 2 más completa ocho y queda como ion 2−.')],
        ],
        'Más difícil: leer una casilla de la tabla': [
          ['Paso a paso: número de masa y masa atómica promedio',
            xpMira('dibujo', 'El **número de masa** es de un solo átomo y siempre es entero. La **masa atómica** de la tabla es el promedio de muchos átomos.', { dib: promedioDib, v: { a: 0, b: 0, c: 0, d: 0, e: 0, f: 0 }, alto: 198 }, [
              ['El número de masa cuenta los protones y neutrones de un átomo: siempre da un entero.', { a: 1 }],
              ['Pero el cloro de la naturaleza mezcla dos isótopos: el cloro 35 y el cloro 37.', { b: 1 }],
              ['De cada cuatro átomos de cloro, más o menos tres son del liviano y uno del pesado.', { c: 1 }],
              ['Se promedian: tres veces 35 más una vez 37, y el total entre cuatro.', { d: 1 }, '$3 \\times 35 + 37 = 142$'],
              ['Da 35.5: esa es la masa atómica que trae la casilla del cloro.', { e: 1 }, '$142 \\div 4 = 35.5$'],
              ['Ningún átomo de cloro tiene masa 35.5: es un promedio, como decir 2.5 hijos por familia.', { f: 1 }],
            ], 'Número de masa: entero, de un átomo. Masa atómica: promedio de los isótopos, por eso trae decimales.'),
            xpHaz('dibujo', 'El boro natural mezcla **boro 10** y **boro 11**. Pon cuántos de cada 10 átomos son boro 11 para que el promedio dé **10.8**.', {
              dib: (v, K) => { const k = R(v.k); let h = ''; for (let i = 0; i < 10; i++) h += bola(K, 35 + i * 30, 46, 13, i < k ? '11' : '10', i < k ? 'fg' : 'fa', 's'); return h + VV.num(170, 112, dec(10 + k / 10)) + K.t(170, 134, 'promedio de los 10', 's tm'); },
              v: { k: 5 }, metas: { k: 8 }, alto: 222,
              lee: v => `$\\dfrac{${R(v.k)} \\times 11 + ${10 - R(v.k)} \\times 10}{10} = ${dec(10 + R(v.k) / 10)}$`, dice: () => 'Con más átomos pesados, el promedio se acerca a 11; con menos, a 10.',
              manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'átomos de boro 11' }], pista: 'El promedio queda mucho más cerca de 11 que de 10: tiene que haber más del pesado.' }, '$(8 \\times 11 + 2 \\times 10) \\div 10 = 10.8$: ocho de cada diez átomos son boro 11.')],
          ['Errores comunes sobre el átomo',
            xpMira('dibujo', 'Antes del final, **cuatro ideas equivocadas** muy comunes sobre el átomo. Mira lo que se cree y lo que pasa de verdad.', { dib: (v, K) => creePasa([
              [icoBola, ['átomo: bolita', 'maciza'], icoVacio, ['casi todo', 'es vacío']],
              [icoAtomo('fz'), ['perdió un electrón', 'ya no es sodio'], icoAtomo('fF'), ['11 protones:', 'aún es sodio']],
              [icoNucleo, ['masa 23:', '23 neutrones'], icoNucleo, ['23 − 11 protones', '= 12 neutrones']],
              [icoEntra, ['ganó un electrón:', 'carga positiva'], icoEntra, ['el electrón es −:', 'carga negativa']],
            ])(v, K) + K.f(v.z, K.t(170, 220, 'gana electrones: −  ·  los pierde: +', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, z: 0 }, alto: 228 }, [
              ['Error 1: imaginar el átomo como una bolita maciza. Casi todo él es espacio vacío.', { f1: 1 }],
              ['Error 2: creer que un ion es otro elemento. Los protones no cambiaron: es el mismo.', { f2: 1 }],
              ['Error 3: creer que el número de masa son los neutrones. Hay que restarle los protones.', { f3: 1 }],
              ['Error 4: creer que ganar un electrón deja carga positiva. El electrón es negativo.', { f4: 1 }],
              ['Ganar electrones deja carga negativa; perderlos, positiva. Suena al revés, pero así es.', { z: 1 }],
            ], 'Vacío por dentro; el ion sigue siendo el mismo elemento; neutrones = masa − protones; ganar electrones da carga −.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un átomo con 15 protones y 18 electrones tiene carga 3−'], ['El ion K⁺ dejó de ser potasio'], ['Con número de masa 31 y 15 protones hay 16 neutrones'], ['El átomo es una esfera maciza, sin huecos']], pista: 'Compara protones con electrones, y réstale los protones al número de masa.' }, '$15 - 18 = -3$ y $31 - 15 = 16$: la carga sale de los electrones y los neutrones, de restar.')],
        ],
      },
      practica: {
        'La historia de una idea: cuatro modelos del átomo': ['atomo-lamina-oro'],
        'Niveles de energía: de dónde sale la luz': ['atomo-salto-luz'],
        'Isótopos e iones': ['atomo-isotopo-ion'],
        'Metales, no metales y gases nobles': ['atomo-casilla-tabla'],
        'Paso a paso: número de masa y masa atómica promedio': ['atomo-mezcla-isotopos', 'completa-solucion'],
        'Errores comunes sobre el átomo': ['caza-error'],
      },
      cierre: 'Protones: qué elemento es. Capas y electrones externos: cómo reacciona. Octeto: por qué hay iones. La tabla lo ordena.',
    });

    // Armar un ion moviendo los electrones de la última capa (va después de la explicación del octeto).
    xpSuma('icf-cn-atomo-1', {
      'La regla del octeto: por qué se forman los iones': [
        simHaz('atomo-ion', 'Este es **magnesio** neutro. Quítale o ponle **electrones** hasta que su última capa quede completa por el camino más corto.',
          { v: { p: 12, e: 12 }, mueve: ['e'], hasta: (c, v) => v.p === 12 && v.e === 10, sol: { e: 10 } },
          'Soltó sus 2 electrones externos: quedó con 10, como el neón, y con carga 2+.'),
        simHaz('atomo-ion', 'Este es **azufre** neutro. Dale los **electrones** que le faltan para completar su última capa.',
          { v: { p: 16, e: 16 }, mueve: ['e'], hasta: (c, v) => v.p === 16 && v.e === 18, sol: { e: 18 },
            predice: { q: 'Al azufre le faltan 2 electrones para completar ocho. Si los gana, su carga queda…', ops: ['2−', '2+', 'en cero'], bien: 0,
              porque: 'Cada electrón que entra suma una carga negativa: con dos de más queda 2−.' } },
          'Ganó 2 electrones: quedó con 18, como el argón, y con carga 2−.'),
      ],
    });
  }

  // ============================================================================================== 2 · tipos de enlace
  {
    // Las tres pruebas: fundir, disolver y conducir.
    const pruebas = (v, K) => {
      let h = '';
      [[60, 'fundir'], [170, 'disolver'], [280, 'conducir']].forEach(([x, s]) => { h += K.r(x - 50, 8, 100, 150, 'fc d', 10) + K.t(x, 28, s, 'ta'); });
      h += K.f(v.a, K.r(24, 66, 28, 26, 'fz', 3) + K.ar(58, 80, 72, 80, 'lm') + `<ellipse class="xf fa" cx="90" cy="88" rx="16" ry="6"/>` + K.t(60, 124, 'de sólido', 's') + K.t(60, 140, 'a líquido', 's'));
      h += K.f(v.b, vaso(K, 146, 46, 48, 56, 0.75, 8) + K.t(170, 124, 'se reparte', 's') + K.t(170, 140, 'en el agua', 's'));
      h += K.f(v.c, K.r(244, 84, 30, 14, 'fz', 3) + K.pl([[259, 84], [259, 60], [288, 60]]) + K.pl([[274, 91], [300, 91], [300, 72]]) + K.c(300, 60, 12, 'fG') + K.t(280, 124, 'deja pasar', 's') + K.t(280, 140, 'la corriente', 's'));
      h += K.f(v.c - 1, K.c(259, 70, 2.6, 'fk') + K.c(272, 60, 2.6, 'fk') + K.c(288, 91, 2.6, 'fk') + K.t(170, 192, 'corriente: cargas que se mueven', 's ta'));
      return h + K.f(v.a - 1, K.t(170, 174, 'fusión alta: partículas bien agarradas', 's tg'));
    };
    // Sodio, neón y cloro con su última capa.
    const octeto2 = (v, K) => {
      let h = K.f(v.a, atomo(K, 60, 76, 11, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(60, 22, 'sodio', 's') + K.t(60, 128, 'externos: 1', 's tg'));
      h += K.f(v.b, atomo(K, 170, 76, 10, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(170, 22, 'neón', 's') + K.t(170, 128, 'externos: 8', 's tg') + K.t(170, 146, 'estable', 's to'));
      h += K.f(v.c, K.t(60, 146, 'metal: suelta 1', 's ta'));
      h += K.f(v.d, atomo(K, 280, 76, 17, { r1: 10, dr: 9, rn: 4, re: 3, ult: true }) + K.t(280, 22, 'cloro', 's') + K.t(280, 128, 'externos: 7', 's tg') + K.t(280, 146, 'no metal: falta 1', 's ta'));
      return h + K.f(v.e, K.t(170, 178, 'solos no pueden: necesitan a otro átomo', 's to'));
    };
    // Los tres enlaces por dentro: red de iones, moléculas sueltas y mar de electrones.
    const tresClases = (v, K) => {
      let h = '';
      [[60, 'iónico'], [170, 'covalente'], [280, 'metálico']].forEach(([x, s]) => { h += K.r(x - 52, 8, 104, 150, 'fc d', 10) + K.t(x, 26, s, 'ta'); });
      let red = '';
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) red += (r + c) % 2 ? K.c(27 + c * 22, 44 + r * 22, 6, 'fF') : K.c(27 + c * 22, 44 + r * 22, 9.5, 'fa');
      h += K.f(v.a, red + K.t(60, 134, 'red de iones', 's')) + K.f(v.a - 1, K.t(60, 150, 'fijos', 's tf'));
      let mol = '';
      [[140, 52], [192, 48], [162, 82], [200, 96], [140, 108]].forEach(([x, y], i) => { const g = i * 1.3; mol += K.c(x + 9 * Math.cos(g), y + 9 * Math.sin(g), 4.5, 'fc') + K.c(x + 9 * Math.cos(g + 1.9), y + 9 * Math.sin(g + 1.9), 4.5, 'fc') + K.c(x, y, 7.5, 'fg'); });
      h += K.f(v.b, mol + K.t(170, 134, 'moléculas', 's') + K.t(170, 150, 'sin carga', 's tm'));
      let mar = '';
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) mar += K.c(244 + c * 24, 48 + r * 28, 8, 'fz');
      h += K.f(v.c, mar + VV.particulas(232, 36, 96, 84, 10, { r: 2.6, a: 14, t: 1.1, tono: 'fA', semilla: 6 }) + K.t(280, 134, 'mar de electrones', 's') + K.t(280, 150, 'libres', 's to'));
      return h + K.f(v.d, K.t(170, 184, 'conduce: si hay cargas que se muevan', 's tg'));
    };
    // Tres medidas de una planta y cuánto creció cada tramo.
    const pctDib = (v, K) => {
      let h = K.l(30, 150, 310, 150, 'lm');
      h += K.f(v.a, [[60, 20], [150, 30], [240, 42]].map(([x, n]) => K.r(x, 150 - n * 2, 40, n * 2, 'fa', 3) + K.t(x + 20, 144 - n * 2, n, 's')).join(''));
      h += K.f(v.b, K.ar(104, 104, 144, 90, 'lg') + K.t(118, 82, '+10', 's tg') + K.ar(194, 84, 234, 66, 'lg') + K.t(208, 58, '+12', 's tg'));
      h += K.f(v.c, K.t(125, 174, '10 ÷ 20: 50 %', 's tg'));
      h += K.f(v.d, K.t(225, 174, '12 ÷ 30: 40 %', 's tm'));
      return h + K.f(v.e, K.t(170, 198, 'en porcentaje gana el primer tramo', 's to'));
    };

    xpDetalla('icf-cn-atomo-2', {
      luego: {
        'Desde cero: por qué se pegan los átomos': [
          ['Tres pruebas: fundir, disolver y conducir',
            xpMira('dibujo', 'Un enlace no se ve, pero se delata. A cada sustancia se le hacen tres pruebas: **fundirla**, **disolverla** y ver si **conduce**.', { dib: pruebas, v: { a: 0, b: 0, c: 0 }, alto: 202 }, [
              ['Para descubrir un enlace no hace falta ver átomos: basta hacerle tres pruebas a la sustancia.', {}],
              ['Fundir es pasar de sólido a líquido. La temperatura a la que ocurre es el punto de fusión.', { a: 1 }],
              ['Un punto de fusión alto dice que las partículas están agarradas con mucha fuerza.', { a: 2 }],
              ['Disolverse es repartirse en el agua hasta que no se ven granos.', { b: 1 }],
              ['Conducir es dejar pasar la corriente eléctrica. Se prueba con una pila y un bombillo.', { c: 1 }],
              ['La corriente son cargas que se mueven. Sin cargas libres, el bombillo no enciende.', { c: 2 }],
            ], 'Fundir: de sólido a líquido. Disolver: repartirse en el agua. Conducir: dejar pasar cargas que se mueven.'),
            xpHaz('dibujo', 'Hay tres sólidos en la estufa. Calienta hasta que **dos** estén fundidos y el otro siga sólido.', {
              dib: (v, K) => {
                let h = VV.num(170, 34, R(v.T), '°C');
                [[60, 'azufre', 115], [170, 'estaño', 232], [280, 'bromuro de sodio', 747]].forEach(([x, s, pf]) => {
                  h += (v.T >= pf ? `<ellipse class="xf fa" cx="${x}" cy="98" rx="30" ry="8"/>` : K.r(x - 20, 70, 40, 34, 'fz', 4)) + K.t(x, 128, s, 's') + K.t(x, 144, `funde a ${pf} °C`, 's tm');
                });
                return h;
              },
              v: { T: 0 }, cumple: v => v.T >= 250 && v.T < 750, sol: { T: 400 }, alto: 226,
              dice: v => (v.T < 115 ? 'Todavía ninguno llega a su punto de fusión.' : v.T < 232 ? 'Ya se fundió el azufre: sus partículas eran las menos agarradas.' : v.T < 747 ? 'Dos ya son líquidos. La sal sigue sólida: su red es muy firme.' : 'Se fundieron los tres: te pasaste del punto de fusión de la sal.'),
              manijas: [{ k: 'T', min: 0, max: 900, paso: 50, et: 'temperatura (°C)' }], pista: 'Busca una temperatura que quede por encima de dos puntos de fusión y por debajo del tercero.' }, 'Entre 232 °C y 747 °C: el azufre y el estaño ya fundieron; la sal, de unión más fuerte, todavía no.'),
          ],
          ['Recuerda: ocho electrones y quién los consigue',
            xpMira('dibujo', 'Todo enlace sale de lo mismo: cada átomo busca **ocho electrones** en su última capa, y **solo** no lo logra.', { dib: octeto2, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 190 }, [
              ['En la lección anterior viste las capas: los electrones de la última son los externos.', { a: 1 }],
              ['También viste el octeto: un átomo queda estable con ocho electrones en su última capa.', { b: 1 }],
              ['Un metal, como el sodio, tiene pocos externos: le sale más fácil soltarlos.', { c: 1 }],
              ['Un no metal, como el cloro, tiene siete: le sale más fácil conseguir el que falta.', { d: 1 }],
              ['Ninguno lo logra solo. Para completar su capa necesita a otro átomo: eso es un enlace.', { e: 1 }],
            ], 'Metal: pocos electrones externos, los suelta. No metal: casi ocho, consigue los que faltan.'),
            xpHaz('hoja', 'Pon al margen qué hace cada átomo para completar su última capa.', { modo: 'margen', rotulos: ['pierde electrones', 'gana electrones', 'ya está completo'], meta: [1, 0, 2], paras: [['Yodo: no metal con 7 electrones externos'], ['Potasio: metal con 1 electrón externo'], ['Kriptón: gas noble con 8 electrones externos']], pista: 'Mira si es metal o no metal y cuántos electrones externos tiene.' }, 'El yodo consigue 1, el potasio suelta el suyo y el kriptón no necesita nada.')],
        ],
        Compartir: [
          ['Paso a paso: quién jala más los electrones',
            simMira('enlace-jala', 'Cada átomo **jala** los electrones del enlace con cierta fuerza: eso es su **electronegatividad**. Compararlas decide el enlace.', { par: 1, e: 2 }, [
              ['La electronegatividad es un número: cuanto más alto, más fuerte jala ese átomo los electrones.', {}],
              ['Dos cloros jalan igual, 3.2 cada uno: el par queda en el medio. Es covalente apolar.', {}],
              ['Hidrógeno y cloro: 2.2 contra 3.2. En el medio los electrones no se quedan.', { par: 2, e: 2 }],
              ['Se corren hacia el cloro, que queda un poco negativo. Es covalente polar.', { e: 3 }],
              ['Sodio y cloro: 0.9 contra 3.2. La diferencia es enorme.', { par: 0, e: 2 }],
              ['El cloro se lleva el electrón del todo: ya no comparten. Es iónico.', { e: 4 }],
              ['Diferencia nula, apolar; mediana, polar; muy grande, iónico.', {}],
            ], 'Electronegatividad: qué tan fuerte jala. Igual: apolar. Algo distinta: polar. Muy distinta: iónico.'),
            simHaz('enlace-jala', 'Pasa a la pareja **hidrógeno y cloro** y deja los **electrones** del enlace donde se quedan de verdad.',
              { v: { par: 1, e: 2 }, hasta: (c, v) => v.par === 2 && c.estable, sol: { par: 2, e: 3 },
                predice: { q: 'El cloro jala más que el hidrógeno. Los electrones del enlace quedan…', ops: ['más cerca del cloro', 'justo en el medio', 'más cerca del hidrógeno'], bien: 0,
                  porque: 'El que más jala acerca los electrones, y ese lado queda un poco negativo.' } },
              'Jalan distinto, pero ninguno se los arranca al otro: covalente polar.'),
            simHaz('enlace-jala', 'Ahora la pareja **sodio y cloro**: lleva los **electrones** hasta donde quedan estables.',
              { v: { par: 2, e: 3 }, hasta: (c, v) => v.par === 0 && c.estable, sol: { par: 0, e: 4 } },
              'Con una diferencia tan grande, el electrón pasa completo al cloro: enlace iónico.')],
        ],
        'Un mar': [
          ['Paso a paso: red, molécula y mar frente al bombillo',
            xpMira('dibujo', 'Los tres enlaces arman cosas distintas: una **red de iones**, **moléculas** sueltas o un **mar de electrones**.', { dib: tresClases, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 196 }, [
              ['Así se verían por dentro, muy aumentadas, una sal, el agua y un metal.', {}],
              ['Iónico: iones positivos y negativos intercalados en una red ordenada. No hay moléculas sueltas.', { a: 1 }],
              ['En el sólido cada ion está fijo en su puesto: hay cargas, pero no se pueden mover.', { a: 2 }],
              ['Covalente: grupos pequeños de átomos, las moléculas. Cada una es neutra, sin carga.', { b: 1 }],
              ['Metálico: átomos en fila que soltaron sus electrones externos. Esos electrones andan libres.', { c: 1 }],
              ['Solo conduce lo que tiene cargas que se muevan: electrones libres o iones sueltos.', { d: 1 }],
            ], 'Red iónica: cargas fijas. Moléculas: sin carga. Mar de electrones: cargas libres. Conduce lo que mueve cargas.'),
            simHaz('probador', 'El probador está sobre **sal en grano** y no enciende. Cambia la muestra a **sal disuelta en agua**.',
              { v: { m: 0 }, hasta: (c, v) => v.m === 1, sol: { m: 1 },
                predice: { q: 'La sal sólida no enciende el bombillo. Disuelta en agua…', ops: ['sí lo enciende', 'tampoco lo enciende', 'depende del color de la sal'], bien: 0,
                  porque: 'Disuelta, sus iones quedan sueltos y llevan la carga de un electrodo al otro.' } },
              'Son los mismos iones: fijos en la red no conducen; sueltos en el agua, sí.'),
            simHaz('probador', 'Busca la muestra que tiene algo **disuelto** y aun así **no** enciende el bombillo.',
              { v: { m: 1 }, hasta: (c, v) => v.m === 2, sol: { m: 2 } },
              'El azúcar se disuelve en moléculas sin carga: disolverse no basta para conducir.'),
            simHaz('probador', 'Ahora encuentra la única muestra **sólida** que sí enciende el bombillo.',
              { v: { m: 0 }, hasta: (c, v) => v.m === 3, sol: { m: 3 } },
              'Solo el metal conduce estando sólido: su mar de electrones ya anda suelto.')],
        ],
        'Más difícil: el enlace por sus propiedades': [
          ['Paso a paso: crecer en porcentaje',
            xpMira('dibujo', 'A veces preguntan en qué tramo algo creció más **en porcentaje**. No gana el salto más alto: se compara con el valor de **partida**.', { dib: pctDib, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
              ['Una planta medía 20 centímetros, después 30 y después 42.', { a: 1 }],
              ['Primer tramo: creció 10. Segundo tramo: creció 12. En centímetros gana el segundo.', { b: 1 }],
              ['En porcentaje se divide lo que creció entre el valor con que empezó el tramo.', {}],
              ['Primer tramo: 10 entre 20 da 0.5, o sea 50 %.', { c: 1 }, '$10 \\div 20 = 0.5$'],
              ['Segundo tramo: 12 entre 30 da 0.4, o sea 40 %.', { d: 1 }, '$12 \\div 30 = 0.4$'],
              ['En porcentaje gana el primero: creció menos centímetros, pero partía de menos.', { e: 1 }],
            ], 'Crecimiento en porcentaje: lo que creció dividido entre el valor de partida del tramo.'),
            xpHaz('dibujo', 'Una barra vale **25**. Súbela hasta que haya crecido un **40 %**.', {
              dib: (v, K) => K.l(60, 150, 280, 150, 'lm') + K.r(110, 150 - v.x * 2.4, 50, v.x * 2.4, 'fa', 3) + K.r(110, 90, 50, 60, 'fn d', 3) + K.t(86, 94, 'antes: 25', 's tm', 'end') + K.t(226, 100, `creció ${R(v.x) - 25}`, 'tg'),
              v: { x: 25 }, metas: { x: 35 }, alto: 226, lee: v => `$${R(v.x) - 25} \\div 25$`, dice: () => 'Lo que creció se compara con el valor de partida, que es 25.',
              manijas: [{ k: 'x', min: 25, max: 50, paso: 5, et: 'valor de la barra' }], pista: 'Halla primero cuánto es el 10 % de 25 y repítelo cuatro veces.' }, '$10 \\div 25 = 0.4$, o sea 40 %: la barra llega a 35.')],
          ['Paso a paso: cargas que suman cero',
            simMira('cargas-cero', 'Un compuesto iónico es **neutro**: los electrones que entrega el metal son justo los que reciben los no metales.', { a: 1, b: 1, m: 2, x: 1 }, [
              ['El bario es un metal que pierde 2 electrones: queda con carga 2+.', {}],
              ['Cada yodo es un no metal que gana 1 electrón: queda con carga 1−.', {}],
              ['Con un solo yodo sobra un electrón sin dueño: la cuenta da 1+, no cero.', {}],
              ['Con dos yodos cada electrón tiene dónde llegar: la suma da cero.', { b: 2 }, '$+2 - 1 - 1 = 0$'],
              ['Al revés: el potasio pierde 1 y el azufre gana 2. Con uno de cada uno queda un puesto vacío.', { a: 1, b: 1, m: 1, x: 2 }],
              ['Hacen falta dos potasios por cada azufre para que la suma dé cero.', { a: 2 }, '$+1 + 1 - 2 = 0$'],
            ], 'Las cargas de un compuesto iónico suman cero: se ajusta cuántos átomos de cada uno hacen falta.'),
            simHaz('cargas-cero', 'El sodio pierde 1 electrón y el oxígeno gana 2. Pon cuántos **átomos de cada uno** dejan la carga total en **cero**.',
              { v: { a: 1, b: 2, m: 1, x: 2 }, mueve: ['a', 'b'], hasta: c => c.total === 0, sol: { a: 2, b: 1 } },
              'Dos sodios entregan 2 electrones y un oxígeno los recibe: $+1 + 1 - 2 = 0$.')],
          ['Errores comunes sobre los enlaces',
            xpMira('dibujo', 'Antes del final, **cuatro ideas equivocadas** sobre los enlaces. Mira lo que se cree y lo que pasa de verdad.', { dib: (v, K) => creePasa([
              [icoVaso([[-4, 0, 'fA'], [3, 4, 'fA'], [4, -1, 'fA']]), ['sal disuelta:', 'electrones libres'], icoVaso([[-4, 0, 'fF'], [3, 4, 'fk'], [4, -1, 'fF']]), ['lleva la carga', 'con iones sueltos']],
              [icoVaso([[-3, 2, 'fk']]), ['todo lo disuelto', 'conduce'], icoVaso([[-4, 0, 'fG'], [3, 4, 'fG']]), ['azúcar disuelta:', 'no conduce']],
              [icoBola, ['sal sólida:', 'no tiene iones'], icoRed, ['sí tiene: están', 'fijos en la red']],
              [icoRed, ['funde muy alto:', 'es una sal'], icoBarra, ['un metal también', 'funde muy alto']],
            ])(v, K) + K.f(v.z, K.t(170, 220, 'pregunta siempre: ¿qué carga se mueve?', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, z: 0 }, alto: 228 }, [
              ['Error 1: creer que la sal disuelta conduce con electrones libres. Conduce con iones.', { f1: 1 }],
              ['Error 2: creer que todo lo que se disuelve conduce. El azúcar se disuelve y no conduce.', { f2: 1 }],
              ['Error 3: creer que la sal sólida no tiene iones. Los tiene, pero fijos en la red.', { f3: 1 }],
              ['Error 4: decidir con una sola pista. Un metal también puede fundir muy alto.', { f4: 1 }],
              ['Ante cada prueba pregunta lo mismo: ¿hay cargas?, ¿se pueden mover?', { z: 1 }],
            ], 'Metal: electrones libres. Sal disuelta o fundida: iones sueltos. Sal sólida: iones fijos. Azúcar: sin cargas.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['Un cristal de sal tiene iones, pero no se pueden mover'], ['El alcohol disuelto en agua conduce solo por estar disuelto'], ['El aluminio conduce porque sus iones nadan en agua'], ['Una sal fundida conduce porque sus iones quedan libres']], pista: 'En cada frase busca qué carga hay y si de verdad se puede mover.' }, 'Iones fijos no conducen; iones libres, sí. El alcohol no forma iones y el aluminio conduce con electrones.')],
        ],
      },
      practica: {
        'Compartir': ['atomo-comparte-hidrogenos'],
        'Paso a paso: quién jala más los electrones': ['atomo-jala-par'],
        'Paso a paso: red, molécula y mar frente al bombillo': ['atomo-probador-bombillo'],
        'Más difícil: el enlace por sus propiedades': ['atomo-estufa-molecular'],
        'Paso a paso: cargas que suman cero': ['atomo-pareja-tabla', 'completa-solucion'],
        'Errores comunes sobre los enlaces': ['caza-error'],
      },
      cierre: 'Entregar, compartir o soltar electrones: se descubre fundiendo, disolviendo y probando si hay cargas que se muevan.',
    });

    // La explicación de «Un mar» que ya estaba casi no cambiaba de un momento a otro: ahora el metal conduce y se dobla a la vista.
    const marDib = (v, K) => {
      let h = '';
      for (let i = 0; i < 6; i++) h += K.c(50 + i * 40, 62, 13, 'fz') + K.c(50 + i * 40 + 20 * (v.d || 0), 98, 13, 'fz');
      h += K.f(v.m, VV.particulas(34, 44, 262, 72, 16, { r: 2.6, a: 16, t: 1.1, tono: 'fA', semilla: 4 }));
      h += K.f(v.c, VV.flecha(40, 136, 300, 136, 'la gr', { fluye: true }));
      h += K.f(v.x, K.c(292, 160, 6.5, 'fa') + K.c(308, 160, 4, 'fF') + K.c(300, 176, 6.5, 'fa') + K.c(316, 176, 4, 'fF') + K.l(284, 168, 324, 168, 'lf'));
      const s = v.x > 0.5 ? 'la sal se parte: cargas iguales chocan' : v.d > 0.5 ? 'se dobla: una capa resbala sobre otra' : v.s > 0.5 ? 'conduce aunque esté sólido' : v.c > 0.5 ? 'las cargas corren: conduce' : v.m > 0.5 ? 'mar de electrones' : '';
      return h + K.t(150, 172, s, 's ta');
    };
    const L2 = EXPLORA['icf-cn-atomo-2'], iMar = L2.pasos.findIndex(p => p.tipo === 'muestra' && L2.caps[p.cap] === 'Un mar');
    if (iMar >= 0) L2.pasos[iMar] = { ...xpMira('dibujo', L2.pasos[iMar].texto, { dib: marDib, v: { m: 0, c: 0, s: 0, d: 0, x: 0 }, alto: 190 }, [
      ['Los electrones externos quedan sueltos entre los átomos del metal.', { m: 1 }],
      ['Por eso conduce la electricidad y el calor: esas cargas pueden correr.', { c: 1 }],
      ['Y conduce aunque esté sólido, sin fundirlo ni disolverlo.', { s: 1 }],
      ['También se dobla: una capa de átomos resbala sobre otra y el mar las sigue uniendo.', { d: 1, c: 0 }],
      ['Una sal, en cambio, se parte: al correrse la red quedan frente a frente cargas iguales.', { x: 1 }],
    ], L2.pasos[iMar].idea), cap: L2.pasos[iMar].cap };
  }
}
