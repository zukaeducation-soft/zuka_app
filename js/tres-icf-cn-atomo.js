// Maqueta 3D del mundo «Átomo y Enlaces» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Un átomo de Bohr que se
// arma con mandos (protones, neutrones, electrones y sus capas), los niveles de energía con su luz, y los enlaces: el sodio
// que entrega su electrón al cloro, un par compartido que se corre hacia el que más jala, el mar de electrones de un metal,
// un bombillo que prueba muestras y las cargas de un compuesto iónico que suman cero.
TRES.escenas['icf-cn-atomo'] = (() => {
  const EL = [null, ['H', 'hidrógeno'], ['He', 'helio'], ['Li', 'litio'], ['Be', 'berilio'], ['B', 'boro'], ['C', 'carbono'], ['N', 'nitrógeno'],
    ['O', 'oxígeno'], ['F', 'flúor'], ['Ne', 'neón'], ['Na', 'sodio'], ['Mg', 'magnesio'], ['Al', 'aluminio'], ['Si', 'silicio'], ['P', 'fósforo'],
    ['S', 'azufre'], ['Cl', 'cloro'], ['Ar', 'argón'], ['K', 'potasio'], ['Ca', 'calcio']];
  const NEU = [0, 0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20];   // neutrones del isótopo común
  const capas = e => [Math.min(e, 2), Math.min(Math.max(e - 2, 0), 8), Math.min(Math.max(e - 10, 0), 8), Math.max(e - 18, 0)];
  const R = [1.1, 1.85, 2.6, 3.3], Y = 1.6;
  const carga = q => (q === 0 ? 'neutro' : `carga ${Math.abs(q)}${q > 0 ? '+' : '−'}`);
  const rnd = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };

  // Herramientas comunes: piezas que se redibujan (c.dib), movimiento de cada cuadro (c.mueve) y mandos sobre un riel.
  function base(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.6, 0.24, 6.6], c: 'n', en: [0, -0.12, 0], redondo: 0.05, rugoso: 0.9 });
    const c = { g: T.grupo(), dyn: [], etqs: [], mueve: null, dib: null };
    c.pz = (tipo, op = {}) => { const o = T[tipo]({ dentro: c.g, ...op }); c.dyn.push(o); return o; };
    c.tz = (tipo, pts, op = {}) => { const o = T[tipo](pts, { dentro: c.g, ...op }); c.dyn.push(o); return o; };
    c.fl = (de, a, op = {}) => { const o = T.flecha(de, a, { dentro: c.g, ...op }); c.dyn.push(o); return o; };
    c.et = (t, op = {}) => { const e = T.etiqueta(t, op); c.etqs.push(e); return e; };
    c.limpia = () => { c.mueve = null; c.dyn.forEach(o => T.quita(o)); c.etqs.forEach(e => e.quita()); c.dyn = []; c.etqs = []; };
    c.redib = () => { c.limpia(); if (c.dib) c.dib(); };
    c.escena = dib => { c.dib = dib; c.redib(); };
    let antes = null;
    T.cada(t => { const dt = antes == null ? 0 : Math.min(0.05, t - antes); antes = t; if (c.mueve) c.mueve(t, dt); });
    c.mando = op => {
      const [x0, x1] = op.x || [-4.4, -0.8], z = op.z ?? 3.5;
      T.caja({ t: [x1 - x0 + 0.5, 0.08, 0.2], c: 'gris', en: [(x0 + x1) / 2, 0.06, z], redondo: 0.45 });
      const bola = T.esfera({ r: 0.25, c: op.c || 'b', en: [x0, 0.32, z] });
      T.etiqueta(op.nombre, { en: [(x0 + x1) / 2, 0.85, z], cls: 'eje' });
      return T.arrastra(bola, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto || (v => String(v)),
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * (x1 - x0), al: v => { op.al(v); c.redib(); } });
    };
    return c;
  }

  // Átomo: núcleo con protones (azules) y neutrones (grises); electrones (lima) en sus capas. Devuelve los electrones.
  function atomo(c, { p, n, e, en = [0, Y, 0], abierto = false }) {
    const N = p + n, rr = N > 1 ? 0.2 * Math.cbrt(N) * (abierto ? 2.8 : 1) : 0;
    let quedan = p;
    for (let k = 0; k < N; k++) {
      const y = N > 1 ? 1 - 2 * (k + 0.5) / N : 0, r = Math.sqrt(Math.max(0, 1 - y * y)), th = k * 2.39996;
      const esP = quedan > 0 && (k % 2 === 0 || N - k <= quedan);
      if (esP) quedan--;
      c.pz('esfera', { r: 0.19, c: esP ? 'a' : 'gris', en: [en[0] + rr * r * Math.cos(th), en[1] + rr * y, en[2] + rr * r * Math.sin(th)] });
    }
    const els = [];
    capas(e).forEach((m, s) => {
      if (!m) return;
      c.pz('toro', { r: R[s], grosor: 0.018, c: 'gris', en, rot: [Math.PI / 2, 0, 0], opac: 0.55, sombra: false });
      for (let j = 0; j < m; j++) {
        const f = j / m * Math.PI * 2 + s * 0.6;
        els.push({ o: c.pz('esfera', { r: 0.12, c: 'd', brillo: true, en: [en[0] + R[s] * Math.cos(f), en[1], en[2] + R[s] * Math.sin(f)] }), s, f });
      }
    });
    c.mueve = t => els.forEach(q => { const a = q.f + t * 0.5 / (q.s + 1); q.o.position.set(en[0] + R[q.s] * Math.cos(a), en[1], en[2] + R[q.s] * Math.sin(a)); });
    return els;
  }
  // Nombre del elemento y cuenta de partículas, arriba del átomo.
  function rotulos(c, st, extra) {
    const el = EL[st.p] || ['?', '?'];
    c.et(`${el[1]} (${el[0]})`, { en: [0, 4.1, 0], cls: 'grande' });
    c.et(`${st.p} protones · ${st.n} neutrones · ${st.e} electrones`, { en: [0, 3.55, 0] });
    if (extra) c.et(extra, { en: [0, 3.1, 0], cls: 'num' });
  }
  const dibAtomo = (c, extra) => () => { atomo(c, { ...c.st, abierto: c.abierto }); rotulos(c, c.st, extra && extra()); };
  const CAM = [[0, 7.2, 8.6], [0, 1.6, 0]];

  // Enlaces: dos átomos con su nube; el par de electrones se corre hacia el que más jala.
  const ATS = [['Na', 0.9, 'sodio'], ['H', 2.2, 'hidrógeno'], ['C', 2.6, 'carbono'], ['Cl', 3.2, 'cloro']];

  return {
    titulo: 'Átomos y enlaces en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.st = { p: 6, n: 6, e: 6 };
      c.abierto = false;
      c.escena(dibAtomo(c));
      return c;
    },
    actos: {
      'icf-cn-atomo-1': {
        0: {
          invita: 'Este es un átomo de carbono, aumentado millones de veces. Toca el centro para abrirlo y toca después la órbita de afuera. ¿Qué hay en el medio y qué gira alrededor?',
          pon(T, c) {
            c.st = { p: 6, n: 6, e: 6 }; c.abierto = false; c.visto = { nuc: false, capa: false };
            c.escena(dibAtomo(c, () => (c.abierto ? 'protones (azules) y neutrones (grises)' : '')));
            T.camara(CAM[0], CAM[1], 700);
            const nuc = T.esfera({ r: 0.8, c: 'blanco', en: [0, Y, 0], opac: 0.06, sombra: false });
            T.toca(nuc, () => {
              c.abierto = !c.abierto; c.visto.nuc = true; c.redib();
              T.dice(c.abierto ? 'El núcleo: 6 protones con carga positiva y 6 neutrones sin carga, bien apretados.' : 'Cerrado otra vez: el núcleo es diminuto comparado con todo el átomo.');
            });
            const capa = T.toro({ r: R[1], grosor: 0.28, c: 'blanco', en: [0, Y, 0], rot: [Math.PI / 2, 0, 0], opac: 0.06, sombra: false });
            T.toca(capa, () => { c.visto.capa = true; T.dice('Electrones: carga negativa, girando lejos del núcleo. Entre ellos y el núcleo casi todo es vacío.'); });
          },
          meta: { cumple: c => c.visto.nuc && c.visto.capa, bien: 'Eso es: en el centro, el núcleo con protones y neutrones; alrededor, los electrones. Y casi todo lo demás es espacio vacío.', resuelve(c) { c.visto.nuc = c.visto.capa = true; } },
        },
        5: {
          invita: 'Arma un núcleo de carbono con masa 12. Mueve el mando de protones y mira cómo cambia el nombre; luego mueve el de neutrones y mira la masa.',
          pon(T, c) {
            c.st = { p: 5, n: 4, e: 5 }; c.abierto = false;
            c.dib = dibAtomo(c, () => `masa = ${c.st.p} + ${c.st.n} = ${c.st.p + c.st.n}`);
            c.mando({ nombre: 'Protones', de: 1, a: 10, valor: 5, x: [-4.4, -0.8], al: v => { c.st.p = v; c.st.e = v; } });
            c.mando({ nombre: 'Neutrones', de: 0, a: 10, valor: 4, x: [0.8, 4.4], c: 'gris', al: v => { c.st.n = v; } });
            c.redib(); T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.st.p === 6 && c.st.n === 6, bien: 'Seis protones lo hacen carbono y, con seis neutrones, la masa es 6 + 6 = 12. Los protones deciden el elemento; la masa suma protones y neutrones.', resuelve(c) { c.st = { p: 6, n: 6, e: 6 }; c.redib(); } },
        },
        10: {
          invita: 'Agrega electrones con el mando, de uno en uno, y mira en qué capa se acomoda cada uno. Busca el átomo que deja llenas sus dos primeras capas.',
          pon(T, c) {
            c.st = { p: 1, n: 0, e: 1 }; c.abierto = false;
            c.dib = dibAtomo(c, () => `capas: ${capas(c.st.e).filter(Boolean).join(' · ')}`);
            c.mando({ nombre: 'Electrones', de: 1, a: 18, valor: 1, x: [-3, 3], c: 'd', al: v => { c.st = { p: v, n: NEU[v], e: v }; } });
            c.redib(); T.camara([0, 8, 8.5], CAM[1], 700);
          },
          meta: { cumple: c => c.st.e === 10, bien: 'El neón: 2 electrones en la primera capa y 8 en la segunda, las dos llenas. El que sigue, el sodio, ya tiene que abrir una tercera.', resuelve(c) { c.st = { p: 10, n: 10, e: 10 }; c.redib(); } },
        },
        12: {
          invita: 'Toca la llama para darle energía al átomo y mira qué hace el electrón. Después toca el electrón para que regrese a su nivel. ¿Qué sale cuando baja?',
          pon(T, c) {
            const RN = [0.9, 1.6, 2.3, 3.0];
            c.nivel = 1; c.destellos = 0; c.rE = RN[0];
            c.escena(() => {
              for (let k = 0; k < 7; k++) c.pz('esfera', { r: 0.17, c: k % 2 ? 'gris' : 'a', en: [0.16 * Math.cos(k * 2.4), Y + 0.16 * Math.sin(k * 1.7), 0.16 * Math.sin(k * 2.4)] });
              RN.forEach((r, s) => c.pz('toro', { r, grosor: 0.02, c: 'gris', en: [0, Y, 0], rot: [Math.PI / 2, 0, 0], opac: 0.5, sombra: false }));
              ['nivel 1', 'nivel 4'].forEach((t, k) => c.et(t, { en: [RN[k * 3] + 0.2, Y + 0.35, 0], cls: 'eje' }));
              c.et('más lejos del núcleo, más energía', { en: [0, 3.6, 0] });
            });
            const el = T.esfera({ r: 0.16, c: 'd', brillo: true, en: [RN[0], Y, 0] });
            T.cada(t => el.position.set(c.rE * Math.cos(t * 0.5), Y, c.rE * Math.sin(t * 0.5)));
            const ir = n => { const r0 = c.rE, r1 = RN[n - 1]; c.nivel = n; return T.tween(600, k => { c.rE = r0 + (r1 - r0) * k; }); };
            const llama = T.cono({ r: 0.4, h: 0.9, c: 'oro', brillo: true, en: [-4, 0.5, 1.6] });
            T.etiqueta('energía', { obj: llama, off: [0, 0.9, 0], cls: 'eje' });
            T.toca(llama, () => {
              if (c.nivel >= 4) { T.dice('Ya está en el nivel más alto que dibujamos. Ahora toca el electrón.'); return; }
              ir(c.nivel + 1); T.dice(`Recibió energía: el electrón subió al nivel ${c.nivel}. Allá arriba es inestable.`);
            });
            T.toca(el, () => {
              const salto = c.nivel - 1;
              if (!salto) { T.dice('Está en su nivel de abajo: primero dale energía con la llama.'); return; }
              const luz = T.esfera({ r: 0.12 + 0.08 * salto, c: 'oro', brillo: true, en: [el.position.x, Y, el.position.z] });
              T.anima(luz, { en: [el.position.x * 2.4, Y + 1 + salto * 0.4, el.position.z * 2.4], esc: 1.6 + salto * 0.4, opac: 0 }, 1500).then(() => T.quita(luz));
              ir(1); c.destellos++;
              T.dice(`Bajó ${salto} ${salto > 1 ? 'niveles' : 'nivel'} y devolvió la energía como luz${salto === 3 ? ': el salto más grande, la luz de más energía' : ''}.`);
            });
            T.camara([0, 6.8, 8], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.destellos >= 1, bien: 'Al recibir energía el electrón subió de nivel; al regresar la devolvió como luz. Entre más grande el salto, más energía lleva esa luz.', resuelve(c) { c.destellos = 1; c.nivel = 1; } },
        },
        14: {
          invita: 'Este es litio: 3 protones, 4 neutrones y 3 electrones. Mueve los mandos y conviértelo en un ion de carga 1+. Fíjate si sigue siendo litio.',
          pon(T, c) {
            c.st = { p: 3, n: 4, e: 3 }; c.abierto = false;
            c.dib = dibAtomo(c, () => `masa ${c.st.p + c.st.n} · ${carga(c.st.p - c.st.e)}`);
            c.mando({ nombre: 'Neutrones', de: 2, a: 6, valor: 4, x: [-4.4, -0.8], c: 'gris', al: v => { c.st.n = v; } });
            c.mando({ nombre: 'Electrones', de: 0, a: 6, valor: 3, x: [0.8, 4.4], c: 'd', al: v => { c.st.e = v; } });
            c.redib(); T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.st.p === 3 && c.st.e === 2, bien: 'Con un electrón menos es Li⁺: 3 positivos contra 2 negativos, carga 1+. Sigue siendo litio porque los protones no cambiaron. Cambiar neutrones da un isótopo; cambiar electrones, un ion.', resuelve(c) { c.st.e = 2; c.redib(); } },
        },
        17: {
          invita: 'Este es sodio, con un solo electrón en su última capa. Mueve el mando de electrones hasta que su última capa quede completa por el camino más corto.',
          pon(T, c) {
            c.st = { p: 11, n: 12, e: 11 }; c.abierto = false;
            c.dib = dibAtomo(c, () => { const cs = capas(c.st.e).filter(Boolean); return `última capa: ${cs[cs.length - 1] || 0} · ${carga(c.st.p - c.st.e)}`; });
            c.mando({ nombre: 'Electrones', de: 7, a: 14, valor: 11, x: [-3, 3], c: 'd', al: v => { c.st.e = v; } });
            c.redib(); T.camara([0, 8, 9], CAM[1], 700);
          },
          meta: { cumple: c => c.st.e === 10, bien: 'Soltó su único electrón externo y quedó con 10, como el neón: capa completa y carga 1+. Conseguir siete le costaría mucho más.', resuelve(c) { c.st.e = 10; c.redib(); } },
        },
      },
      'icf-cn-atomo-2': {
        0: {
          invita: 'A la izquierda, sodio, con un electrón suelto afuera; a la derecha, cloro. Toca el sodio y mira adónde va su electrón y qué carga queda en cada uno.',
          pon(T, c) {
            c.entregado = false; c.dib = null; c.limpia();
            const na = T.grupo({ en: [-2.2, Y, 0] }), cl = T.grupo({ en: [2.2, Y, 0] });
            T.esfera({ r: 0.5, c: 'a', dentro: na }); T.esfera({ r: 1.3, c: 'a1', opac: 0.16, dentro: na, sombra: false });
            T.esfera({ r: 0.55, c: 'b', dentro: cl }); T.esfera({ r: 1.1, c: 'b1', opac: 0.16, dentro: cl, sombra: false });
            const eNa = T.etiqueta('Na · neutro', { obj: na, off: [0, 1.7, 0], cls: 'grande' }), eCl = T.etiqueta('Cl · neutro', { obj: cl, off: [0, 1.6, 0], cls: 'grande' });
            const el = T.esfera({ r: 0.15, c: 'd', brillo: true, en: [-0.9, Y, 0] });
            c.ec = -2.2; c.er = 1.3;
            T.cada(t => el.position.set(c.ec + c.er * Math.cos(t * 1.1), Y + 0.15 * Math.sin(t * 2.2), c.er * Math.sin(t * 1.1)));
            T.toca(na, () => {
              if (c.entregado) { T.dice('Ya lo entregó: ahora quedan con cargas opuestas y se atraen.'); return; }
              c.entregado = true;
              T.tween(1800, k => {
                const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1), xNa = -2.2 + 0.7 * b, xCl = 2.2 - 0.7 * b;
                na.position.x = xNa; cl.position.x = xCl; c.ec = xNa + (xCl - xNa) * a; c.er = 1.3 - 0.2 * a;
              });
              eNa.texto('Na⁺ · perdió uno'); eCl.texto('Cl⁻ · ganó uno');
              T.dice('El sodio le regaló su electrón al cloro. Quedan Na⁺ y Cl⁻: cargas opuestas que se atraen.');
            });
            T.camara([0, 5.5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.entregado, bien: 'El sodio regaló su electrón y el cloro lo recibió: quedaron Na⁺ y Cl⁻, y las cargas opuestas los pegan. Así es el enlace iónico.', resuelve(c) { c.entregado = true; } },
        },
        11: {
          invita: 'A la derecha hay cloro, que jala los electrones con 3.2. Mueve el mando para cambiar el átomo de la izquierda y busca uno con el que el par quede justo en el medio.',
          pon(T, c) {
            c.idx = 0;
            c.dib = () => {
              const [sim, en, nom] = ATS[c.idx], dif = +(3.2 - en).toFixed(1), ion = dif >= 1.8;
              c.pz('esfera', { r: 0.55, c: 'a', en: [-2.2, Y, 0] }); c.pz('esfera', { r: 1.15, c: 'a1', opac: 0.14, en: [-2.2, Y, 0], sombra: false });
              c.pz('esfera', { r: 0.55, c: 'b', en: [2.2, Y, 0] }); c.pz('esfera', { r: 1.15, c: 'b1', opac: 0.14, en: [2.2, Y, 0], sombra: false });
              if (!ion) c.tz('linea', [[-1.6, Y, 0], [1.6, Y, 0]], { r: 0.05, c: 'gris' });
              const x = ion ? 1.25 : dif / 1.8 * 1.1;
              const par = [c.pz('esfera', { r: 0.15, c: 'd', brillo: true, en: [x, Y + 0.25, 0] }), c.pz('esfera', { r: 0.15, c: 'd', brillo: true, en: [x, Y - 0.25, 0] })];
              c.mueve = t => par.forEach((o, k) => o.position.set(x + 0.08 * Math.sin(t * 3 + k), Y + (k ? -0.25 : 0.25), 0.1 * Math.cos(t * 2.5 + k)));
              c.et(`${nom} (${sim}) · jala ${en}`, { en: [-2.2, 3.1, 0] });
              c.et('cloro (Cl) · jala 3.2', { en: [2.2, 3.1, 0] });
              c.et(dif === 0 ? 'jalan igual: covalente apolar' : ion ? `diferencia ${dif}: el cloro se lo lleva, iónico` : `diferencia ${dif}: covalente polar`, { en: [0, 3.9, 0], cls: 'grande' });
              if (dif > 0) c.et(ion ? 'Cl⁻' : 'δ−', { en: [2.2, 0.25, 0.9], cls: 'signo' });
            };
            c.mando({ nombre: 'Átomo de la izquierda', de: 0, a: 3, valor: 0, x: [-3, 3], c: 'a', texto: v => ATS[v][2], al: v => { c.idx = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.idx === 3, bien: 'Dos cloros jalan igual, 3.2 y 3.2: el par queda en el medio, covalente apolar. Si uno jala un poco más, se corre hacia él; si jala muchísimo más, se lo lleva: iónico.', resuelve(c) { c.idx = 3; c.redib(); } },
        },
        14: {
          invita: 'Este es un trozo de cobre por dentro: átomos en fila y electrones sueltos. Toca la fila de arriba para correrla un puesto y mira si el metal se rompe.',
          pon(T, c) {
            c.corridas = 0; c.dib = null; c.limpia();
            const filas = [0, 1, 2].map(f => { const g = T.grupo({ en: [0, 0.6 + f * 0.85, 0] }); for (let i = 0; i < 6; i++) T.esfera({ r: 0.36, c: 'a', en: [-2.5 + i, 0, 0], dentro: g }); return g; });
            const arriba = filas[2];
            T.etiqueta('átomos de cobre (sin sus electrones externos)', { en: [0, 3.2, 0] });
            const libres = Array.from({ length: 26 }, (_, k) => T.esfera({ r: 0.09, c: 'd', brillo: true, sombra: false, en: [0, 1, 0] }));
            T.cada(t => libres.forEach((o, k) => o.position.set(-3.1 + 6.2 * tri(t * (0.05 + 0.06 * rnd(k, 1)) + rnd(k, 2)), 0.3 + 2.3 * tri(t * (0.07 + 0.05 * rnd(k, 3)) + rnd(k, 4)), -0.6 + 1.2 * tri(t * 0.08 + rnd(k, 5)))));
            T.etiqueta('electrones libres', { en: [3.9, 2.4, 0], cls: 'eje' });
            T.toca(arriba, () => {
              c.corridas++;
              T.anima(arriba, { en: [c.corridas % 2 ? 1 : 0, arriba.position.y, 0] }, 700, { resorte: true });
              T.dice('La capa resbaló un puesto y el mar de electrones la sigue uniendo: se dobla, no se parte.');
            });
            T.camara([0, 4.5, 8.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.corridas >= 1, bien: 'La fila resbaló y el mar de electrones la siguió uniendo: por eso un metal se dobla sin partirse. Y esos electrones sueltos son los que conducen.', resuelve(c) { c.corridas = 1; } },
        },
        16: {
          invita: 'Toca cada una de las cuatro muestras para meterla al circuito. Mira con cuáles prende el bombillo y qué tienen por dentro las que lo prenden.',
          pon(T, c) {
            const MU = [['sal sólida', 'fija'], ['sal en agua', 'iones'], ['azúcar en agua', 'neutra'], ['cobre', 'metal']];
            c.sel = -1; c.probadas = {};
            T.cilindro({ r: 0.35, h: 1.4, c: 'a', en: [-3.8, 0.6, -1.4], rot: [0, 0, Math.PI / 2] });
            const bulbo = T.esfera({ r: 0.5, c: 'oro', opac: 0.85, en: [0, 3.2, -1.6] }); T.cilindro({ r: 0.22, h: 0.4, c: 'gris', en: [0, 2.6, -1.6] });
            T.linea([[-3.1, 0.6, -1.4], [-0.45, 0.6, -1.4], [-0.45, 2.3, 0.2]], { r: 0.04, c: 'gris' });
            T.linea([[-4.5, 0.6, -1.4], [-4.8, 0.6, -2.4], [0, 0.6, -2.4], [0, 2.4, -1.6]], { r: 0.04, c: 'gris' });
            T.linea([[0, 2.4, -1.6], [0.45, 2.4, -0.6], [0.45, 2.3, 0.2]], { r: 0.04, c: 'gris' });
            T.cilindro({ r: 1, h: 1.6, c: 'b1', opac: 0.15, en: [0, 0.82, 0.2], sombra: false });
            [-0.45, 0.45].forEach(x => T.cilindro({ r: 0.06, h: 1.8, c: 'gris', en: [x, 1.4, 0.2] }));
            MU.forEach(([nom], k) => {
              const pad = T.caja({ t: [1.7, 0.25, 0.8], c: 'n1', en: [-3.75 + k * 2.5, 0.15, 2.6], redondo: 0.3 });
              T.etiqueta(nom, { obj: pad, off: [0, 0.5, 0] });
              T.toca(pad, () => {
                c.sel = k; c.probadas[k] = true; c.redib();
                T.dice(k === 0 ? 'Sal sólida: hay iones, pero fijos en la red. El bombillo no prende.' : k === 1 ? 'Sal disuelta: los iones quedaron sueltos y se mueven. ¡Prende!'
                  : k === 2 ? 'Azúcar disuelta: moléculas sin carga. No prende.' : 'Cobre: electrones libres que corren. ¡Prende, aun sólido!');
              });
            });
            c.dib = () => {
              const prende = c.sel === 1 || c.sel === 3, cs = [];
              T.brillo(bulbo, prende, 'oro');
              if (c.sel === 1 || c.sel === 2) c.pz('cilindro', { r: 0.92, h: 1.2, c: 'b', opac: 0.22, en: [0, 0.65, 0.2], sombra: false });
              if (c.sel === 0) for (let k = 0; k < 18; k++) c.pz('esfera', { r: 0.13, c: (k + Math.floor(k / 3)) % 2 ? 'a' : 'b', en: [-0.3 + (k % 3) * 0.3, 0.3 + Math.floor(k / 9) * 0.3, -0.1 + (Math.floor(k / 3) % 3) * 0.3] });
              if (c.sel === 1) for (let k = 0; k < 10; k++) cs.push(c.pz('esfera', { r: 0.12, c: k % 2 ? 'a' : 'b', en: [0, 0.6, 0.2] }));
              if (c.sel === 2) for (let k = 0; k < 6; k++) { const g = c.pz('grupo', { en: [0, 0.6, 0.2] }); T.esfera({ r: 0.12, c: 'gris', en: [-0.1, 0, 0], dentro: g }); T.esfera({ r: 0.1, c: 'blanco', en: [0.12, 0.05, 0], dentro: g }); cs.push(g); }
              if (c.sel === 3) { c.pz('caja', { t: [1.3, 0.4, 0.5], c: 'gris', en: [0, 0.4, 0.2], metal: 0.6 }); for (let k = 0; k < 8; k++) cs.push(c.pz('esfera', { r: 0.07, c: 'd', brillo: true, en: [0, 0.65, 0.2] })); }
              c.mueve = t => cs.forEach((o, k) => o.position.set(c.sel === 3 ? -0.6 + 1.2 * tri(t * 0.15 + k / 8) : -0.6 + 1.2 * tri(t * (0.06 + 0.04 * rnd(k, 1)) + rnd(k, 2)),
                c.sel === 3 ? 0.65 : 0.25 + 0.75 * tri(t * (0.05 + 0.04 * rnd(k, 3)) + rnd(k, 4)), 0.2 + (c.sel === 3 ? 0 : -0.5 + tri(t * 0.07 + rnd(k, 5)))));
              c.et(c.sel < 0 ? 'toca una muestra' : prende ? 'el bombillo prende' : 'el bombillo no prende', { en: [0, 4.1, -1.6], cls: 'grande' });
            };
            c.redib(); T.camara([0, 6.5, 9], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.probadas).length >= 4, bien: 'Prendió con el cobre y con la sal disuelta: los dos tienen cargas que se mueven. La sal sólida tiene iones, pero fijos; el azúcar disuelta no tiene cargas.', resuelve(c) { c.probadas = { 0: 1, 1: 1, 2: 1, 3: 1 }; } },
        },
        24: {
          invita: 'El bario entrega 2 electrones y cada yodo recibe solo 1. Mueve el mando de los yodos hasta que la suma de las cargas dé cero y no sobre ningún electrón.',
          pon(T, c) {
            c.nI = 1;
            c.dib = () => {
              const ba = [0, Y, 0];
              c.pz('esfera', { r: 0.62, c: 'c', en: ba });
              c.et(c.nI >= 2 ? 'Ba²⁺' : 'Ba · le queda un electrón', { en: [0, Y + 1, 0], cls: 'grande' });
              for (let i = 0; i < c.nI; i++) {
                // un yodo: a la derecha; varios: en fila por delante del bario
                const pos = c.nI === 1 ? [2.4, Y, 0] : [(i - (c.nI - 1) / 2) * 2.2, Y, 1.9];
                c.pz('esfera', { r: 0.55, c: 'b', en: pos });
                c.et(i < 2 ? 'I⁻' : 'I · sin electrón', { en: [pos[0], Y + 0.95, pos[2]], cls: i < 2 ? 'signo' : 'eje' });
                if (i < 2) c.fl([pos[0] * 0.2, Y, pos[2] * 0.2], [pos[0] * 0.78, Y, pos[2] * 0.78], { c: 'd', r: 0.04 });
              }
              const suma = 2 - Math.min(c.nI, 2);
              c.et(`suma de cargas: +2 ${Array.from({ length: Math.min(c.nI, 2) }, () => '− 1').join(' ')} = ${suma ? '+' + suma : '0'}${c.nI > 2 ? ' · sobra un yodo' : ''}`, { en: [0, 3.9, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Yodos', de: 1, a: 4, valor: 1, x: [-3, 3], c: 'b', al: v => { c.nI = v; } });
            c.redib(); T.camara([0, 6.5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.nI === 2, bien: 'Con dos yodos cada electrón del bario tiene adónde llegar: +2 − 1 − 1 = 0. Por eso la fórmula es BaI₂.', resuelve(c) { c.nI = 2; c.redib(); } },
        },
      },
    },
  };
})();
