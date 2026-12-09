// Maqueta 3D del mundo «Átomos, Moléculas y Calor» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// química con bolitas: un papel de aluminio que se parte hasta llegar al átomo, moléculas que se arman con mandos y cuyas
// fórmulas se escriben solas, frascos con partículas que se mueven (elemento, compuesto o mezcla), hierro y azufre con un imán
// y una llama, y vasos con partículas que se agitan según la temperatura y se pasan calor al tocarse.
TRES.escenas['icf-cn-particulas'] = (() => {
  // Color y tamaño de cada clase de átomo (las etiquetas dicen cuál es cuál).
  const AT = { H: ['blanco', 0.2], O: ['a', 0.3], C: ['gris', 0.3], N: ['c', 0.29], S: ['d', 0.34], Cl: ['b', 0.32], He: ['a1', 0.24], Ne: ['c1', 0.26], Al: ['gris', 0.22] };
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => (n > 1 ? String(n).split('').map(d => SUB[+d]).join('') : '');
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

  // Una molécula: el primer átomo en el centro y los demás alrededor, de cara a la cámara. `doblada` para el agua.
  function molecula(c, partes, en, op = {}) {
    const g = c.pz('grupo', { en, dentro: op.dentro });
    const pon = (s, p) => { const [col, r] = AT[s]; c.T.esfera({ r: r * (op.esc || 1), c: col, en: p, dentro: g }); };
    if (partes.length === 1) pon(partes[0], [0, 0, 0]);
    else if (partes.length === 2) { const d = (AT[partes[0]][1] + AT[partes[1]][1]) * 0.75 * (op.esc || 1); pon(partes[0], [-d / 2, 0, 0]); pon(partes[1], [d / 2, 0, 0]); }
    else {
      pon(partes[0], [0, 0, 0]);
      const otros = partes.slice(1), n = otros.length;
      otros.forEach((s, i) => {
        const a = op.doblada ? -Math.PI / 2 + (i - (n - 1) / 2) * 1.82 : Math.PI + i * 2 * Math.PI / n;
        const d = (AT[partes[0]][1] + AT[s][1]) * 0.8 * (op.esc || 1);
        pon(s, [d * Math.cos(a), -d * Math.sin(a) * (op.doblada ? 1 : 0.75), op.doblada ? 0 : d * Math.sin(a) * 0.4]);
      });
    }
    return g;
  }
  // Partículas que rebotan en una caja [x0,x1]×[y0,y1]×[z0,z1]; `reloj` lleva el tiempo de cada caja (cambia su rapidez).
  const rebota = (o, k, u, b) => o.position.set(b[0] + (b[1] - b[0]) * tri(u * (0.08 + 0.07 * rnd(k, 1)) + rnd(k, 2)),
    b[2] + (b[3] - b[2]) * tri(u * (0.07 + 0.06 * rnd(k, 3)) + rnd(k, 4)), b[4] + (b[5] - b[4]) * tri(u * (0.06 + 0.05 * rnd(k, 5)) + rnd(k, 6)));
  // Un frasco de vidrio con partículas que vuelan dentro.
  function frasco(c, x, especies, op = {}) {
    c.pz('cilindro', { r: 1.35, h: 2.8, c: 'b1', opac: 0.13, en: [x, 1.45, 0], sombra: false });
    c.pz('cilindro', { r: 1.0, h: 0.3, c: 'gris', en: [x, 3.0, 0] });
    const ps = [];
    especies.forEach(([partes, n]) => { for (let i = 0; i < n; i++) ps.push(molecula(c, partes, [x, 1.4, 0], { esc: op.esc || 0.7 })); });
    return t => ps.forEach((o, k) => { rebota(o, k, t * 1.4, [x - 0.85, x + 0.85, 0.45, 2.5, -0.7, 0.7]); o.rotation.set(0, t * 0.4 + k, Math.sin(t * 0.6 + k) * 0.5); });
  }
  // Un vaso con agua y partículas que se agitan más rápido cuanto más caliente.
  const rapidez = T => 0.25 + Math.max(0, T) / 30;

  return {
    titulo: 'Partículas en 3D: arrastra para girar, toca los frascos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 1, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.T = T;
      c.escena(() => { c.mueve = frasco(c, 0, [[['O', 'H', 'H'], 5], [['O', 'O'], 4]]); });
      return c;
    },
    actos: {
      'icf-cn-particulas-1': {
        0: {
          invita: 'Este es un cuadro de papel de aluminio. Tócalo para partirlo por la mitad, una y otra vez. ¿Hasta dónde puedes seguir partiendo y que siga siendo aluminio?',
          pon(T, c) {
            c.cortes = 0;
            const lado = k => 3.2 * Math.pow(0.6, k);
            const hoja = T.caja({ t: [3.2, 0.06, 3.2], c: 'gris', metal: 0.7, rugoso: 0.3, en: [0, 0.6, 0] });
            const rot = T.etiqueta('aluminio', { obj: hoja, off: [0, 0.8, 0], cls: 'grande' });
            const DICE = ['Dos pedazos: cada uno sigue siendo aluminio.', 'Más pequeño, y todavía es aluminio.', 'Ya casi no se ve, y sigue siendo aluminio.', 'Llegaste a la pieza más pequeña que aún es aluminio: el átomo.'];
            c.escena(() => {
              if (c.cortes < 4) return;
              for (let k = 0; k < 27; k++) c.pz('esfera', { r: 0.28, c: 'gris', metal: 0.5, en: [-0.7 + (k % 3) * 0.7, 0.9 + Math.floor(k / 9) * 0.7, -0.7 + (Math.floor(k / 3) % 3) * 0.7] });
              c.et('átomos de aluminio, millones de veces más grandes', { en: [0, 3.4, 0] });
            });
            T.toca(hoja, () => {
              if (c.cortes >= 4) { T.dice('Si partes un átomo, ya no tienes aluminio: esa es la pieza más pequeña.'); return; }
              c.cortes++;
              const trozo = T.caja({ t: [lado(c.cortes), 0.06, lado(c.cortes)], c: 'gris', metal: 0.7, en: [0, 0.6, 0] });
              T.anima(trozo, { en: [-3.6 + c.cortes * 0.9, 0.2, 1.8 - c.cortes * 0.2] }, 700);
              T.anima(hoja, { esc: [Math.pow(0.6, c.cortes), 1, Math.pow(0.6, c.cortes)] }, 600, { resorte: true });
              if (c.cortes >= 4) { T.ver(hoja, false); rot.ver(false); c.redib(); T.camara([0, 4.5, 6], [0, 1.6, 0], 900); }
              T.dice(DICE[c.cortes - 1]);
            });
            T.camara([0, 6.5, 7.5], [0, 0.8, 0], 700);
          },
          meta: { cumple: c => c.cortes >= 4, bien: 'Cada pedazo seguía siendo aluminio hasta llegar a la pieza más pequeña que todavía lo es: el átomo. Todo está hecho de átomos.', resuelve(c) { c.cortes = 4; c.redib(); } },
        },
        9: {
          invita: 'Mueve los mandos de carbonos y oxígenos para armar una molécula. Mira qué fórmula aparece y junto a qué letra sale el número pequeño. Arma la de CO₂.',
          pon(T, c) {
            c.nC = 1; c.nO = 1;
            c.dib = () => {
              const partes = [...Array(c.nC).fill('C'), ...Array(c.nO).fill('O')];
              const m = molecula(c, partes, [0, 1.9, 0], { esc: 1.6 });
              c.mueve = t => { m.rotation.y = Math.sin(t * 0.5) * 0.5; };
              c.et(`$\\mathrm{C${c.nC > 1 ? '_' + c.nC : ''}${c.nO ? 'O' + (c.nO > 1 ? '_' + c.nO : '') : ''}}$`, { en: [0, 3.8, 0], cls: 'grande' });
              c.et(`${c.nC} de carbono + ${c.nO} de oxígeno = ${c.nC + c.nO} átomos`, { en: [0, 3.25, 0] });
            };
            c.mando({ nombre: 'Carbonos', de: 1, a: 2, valor: 1, x: [-4.4, -0.8], c: 'gris', al: v => { c.nC = v; } });
            c.mando({ nombre: 'Oxígenos', de: 0, a: 3, valor: 1, x: [0.8, 4.4], c: 'a', al: v => { c.nO = v; } });
            c.redib(); T.camara([0, 5.5, 8], [0, 1.8, 0], 700);
          },
          meta: { cumple: c => c.nC === 1 && c.nO === 2, bien: 'Un carbono y dos oxígenos: CO₂. El 2 pequeño va con el oxígeno, el símbolo que tiene antes; el carbono, sin número, es uno solo.', resuelve(c) { c.nC = 1; c.nO = 2; c.redib(); } },
        },
        15: {
          invita: 'Mueve el mando del número grande y mira cuántas moléculas de agua aparecen y cuántos átomos de cada clase hay. Deja sobre la mesa justo 6 hidrógenos.',
          pon(T, c) {
            c.coef = 1;
            c.dib = () => {
              const ms = [];
              for (let i = 0; i < c.coef; i++) ms.push(molecula(c, ['O', 'H', 'H'], [(i - (c.coef - 1) / 2) * 2.1, 1.6, 0], { doblada: true, esc: 1.5 }));
              c.mueve = t => ms.forEach((m, k) => { m.position.y = 1.6 + 0.12 * Math.sin(t * 1.2 + k); });
              c.et(`$${c.coef > 1 ? c.coef + '\\,' : ''}\\mathrm{H_2O}$`, { en: [0, 3.6, 0], cls: 'grande' });
              c.et(`hidrógenos: ${c.coef} × 2 = ${2 * c.coef} · oxígenos: ${c.coef} × 1 = ${c.coef}`, { en: [0, 3.05, 0] });
            };
            c.mando({ nombre: 'Número grande', de: 1, a: 4, valor: 1, x: [-3, 3], c: 'b', al: v => { c.coef = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.coef === 3, bien: 'Tres moléculas de H₂O traen 3 × 2 = 6 hidrógenos y 3 oxígenos. El número grande multiplica toda la molécula; el pequeño, solo su símbolo.', resuelve(c) { c.coef = 3; c.redib(); } },
        },
        23: {
          invita: 'Con átomos sueltos se arman moléculas de agua solas, cada una con 2 H y 1 O. Mueve los mandos hasta armar 3 moléculas sin que sobre ningún átomo.',
          pon(T, c) {
            c.H = 4; c.O = 1;
            c.dib = () => {
              const m = Math.min(Math.floor(c.H / 2), c.O), sH = c.H - 2 * m, sO = c.O - m;
              for (let i = 0; i < m; i++) molecula(c, ['O', 'H', 'H'], [0.8 + i * 1.5, 1.4, 0], { doblada: true, esc: 1.2 });
              for (let i = 0; i < sH; i++) c.pz('esfera', { r: 0.24, c: 'blanco', en: [-4.2 + (i % 3) * 0.6, 0.4 + Math.floor(i / 3) * 0.55, 0.3] });
              for (let i = 0; i < sO; i++) c.pz('esfera', { r: 0.36, c: 'a', en: [-2.2 + (i % 2) * 0.8, 0.5 + Math.floor(i / 2) * 0.8, 0.3] });
              c.et(`moléculas de agua: ${m}`, { en: [2.3, 3.2, 0], cls: 'grande' });
              c.et(sH || sO ? `sobran: ${sH} H y ${sO} O` : 'no sobra nada', { en: [-3, 3.2, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Hidrógenos', de: 2, a: 8, valor: 4, x: [-4.4, -0.8], c: 'gris', al: v => { c.H = v; } });
            c.mando({ nombre: 'Oxígenos', de: 1, a: 4, valor: 1, x: [0.8, 4.4], c: 'a', al: v => { c.O = v; } });
            c.redib(); T.camara([0, 6, 8.5], [0, 1.3, 0], 700);
          },
          meta: { cumple: c => c.H === 6 && c.O === 3, bien: 'Seis hidrógenos y tres oxígenos: tres aguas y no sobra nada. Si falta una clase de átomo, esa es la que manda cuántas moléculas salen.', resuelve(c) { c.H = 6; c.O = 3; c.redib(); } },
        },
      },
      'icf-cn-particulas-2': {
        3: {
          invita: 'Toca cada frasco para mirarlo con la lupa. Cuenta cuántas clases de partícula distintas hay en cada uno.',
          pon(T, c) {
            c.vistos = [false, false];
            c.dib = () => {
              const a = frasco(c, -2.4, [[['N', 'N'], 8]]), b = frasco(c, 2.4, [[['N', 'N'], 5], [['O', 'O'], 4]]);
              c.mueve = t => { a(t); b(t); };
              c.vistos.forEach((v, k) => v && c.et(k ? '2 clases de partícula: mezcla' : '1 clase de partícula: sustancia pura', { en: [k ? 2.4 : -2.4, 3.7, 0], cls: 'grande' }));
            };
            [-2.4, 2.4].forEach((x, k) => {
              const zona = T.cilindro({ r: 1.45, h: 3, c: 'blanco', opac: 0.05, en: [x, 1.5, 0], sombra: false });
              T.toca(zona, () => { c.vistos[k] = true; c.redib(); T.dice(k ? 'Moléculas de nitrógeno y de oxígeno revueltas: dos clases.' : 'Todas las moléculas son iguales, de nitrógeno: una sola clase.'); });
            });
            c.redib(); T.camara([0, 5.5, 9], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.vistos[0] && c.vistos[1], bien: 'En uno todas las partículas son iguales: sustancia pura. En el otro hay dos clases revueltas: mezcla.', resuelve(c) { c.vistos = [true, true]; c.redib(); } },
        },
        7: {
          invita: 'Este frasco tiene moléculas de hidrógeno y átomos de neón revueltos. Mueve el mando del neón y mira qué dice el letrero cuando todas las partículas quedan iguales.',
          pon(T, c) {
            c.ne = 4;
            c.dib = () => {
              c.mueve = frasco(c, 0, [[['H', 'H'], 6], [['Ne'], c.ne]], { esc: 0.95 });
              c.et(c.ne ? `2 clases de partícula (H₂ y Ne): mezcla` : 'solo H₂: una clase de átomo, un elemento', { en: [0, 3.8, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Átomos de neón', de: 0, a: 6, valor: 4, x: [-3, 3], c: 'c', al: v => { c.ne = v; } });
            c.redib(); T.camara([0, 5, 8], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.ne === 0, bien: 'Sin el neón quedan solo moléculas H₂: partículas iguales y, dentro de cada una, una sola clase de átomo. Es un elemento.', resuelve(c) { c.ne = 0; c.redib(); } },
        },
        13: {
          invita: 'Toca el imán para pasarlo por la mezcla de hierro y azufre. Luego toca la llama para calentarla fuerte y vuelve a probar el imán. ¿Qué cambió?',
          pon(T, c) {
            c.levantado = false; c.calentado = false; c.antes = false; c.despues = false;
            T.caja({ t: [4.4, 0.15, 3], c: 'n1', en: [0, 0.1, 0], redondo: 0.3 });
            const iman = T.grupo({ en: [3.8, 2.4, 0] });
            T.caja({ t: [1.4, 0.5, 0.5], c: 'a', dentro: iman }); [-0.5, 0.5].forEach(x => T.caja({ t: [0.4, 0.8, 0.5], c: 'gris', en: [x, -0.6, 0], dentro: iman }));
            T.etiqueta('imán', { obj: iman, off: [0, 0.7, 0], cls: 'eje' });
            const llama = T.cono({ r: 0.45, h: 1, c: 'oro', brillo: true, en: [-3.8, 0.55, 0] });
            T.etiqueta('llama', { obj: llama, off: [0, 0.9, 0], cls: 'eje' });
            c.dib = () => {
              for (let k = 0; k < 14; k++) {
                const x = -1.8 + 3.6 * rnd(k, 7), z = -1.1 + 2.2 * rnd(k, 8);
                if (c.calentado) {
                  const g = c.pz('grupo', { en: [x, 0.32, z] });
                  T.caja({ t: [0.22, 0.22, 0.22], c: 'n1', metal: 0.5, en: [-0.1, 0, 0], dentro: g }); T.esfera({ r: 0.13, c: 'd3', en: [0.13, 0, 0], dentro: g });
                } else {
                  c.pz('caja', { t: [0.22, 0.22, 0.22], c: 'gris', metal: 0.6, en: c.levantado ? [3.3 + 0.9 * rnd(k, 9), 1.45, -0.2 + 0.4 * rnd(k, 10)] : [x, 0.3, z] });
                  c.pz('esfera', { r: 0.13, c: 'd', en: [-1.8 + 3.6 * rnd(k, 11), 0.3, -1.1 + 2.2 * rnd(k, 12)] });
                }
              }
              c.et(c.calentado ? 'sulfuro de hierro, FeS: unidos' : c.levantado ? 'el imán sacó el hierro' : 'hierro (gris) y azufre (lima) revueltos', { en: [0, 3.3, 0], cls: 'grande' });
            };
            T.toca(iman, () => {
              if (c.calentado) { c.despues = true; T.dice('Ahora el imán no saca el hierro: quedó unido al azufre en una sustancia nueva.'); return; }
              c.levantado = !c.levantado; c.antes = true; c.redib();
              T.dice(c.levantado ? 'El imán levantó el hierro y dejó el azufre: estaban solo revueltos.' : 'Devolviste el hierro a la bandeja.');
            });
            T.toca(llama, () => {
              if (c.calentado) { T.dice('Ya reaccionaron: ahora prueba el imán.'); return; }
              c.calentado = true; c.levantado = false; c.redib();
              T.dice('Al calentar fuerte, el hierro y el azufre se unieron: nació el sulfuro de hierro, FeS.');
            });
            c.redib(); T.camara([0, 6, 8], [0, 1, 0], 700);
          },
          meta: { cumple: c => c.antes && c.calentado && c.despues, bien: 'Revueltos, el imán sacó el hierro: era una mezcla. Al calentar se unieron en FeS, una sustancia nueva, y el imán ya no lo separa: es un compuesto.', resuelve(c) { c.antes = c.calentado = c.despues = true; c.redib(); } },
        },
      },
      'icf-cn-particulas-3': {
        3: {
          invita: 'Mueve el mando de la temperatura: enfría el vaso hasta abajo y luego caliéntalo hasta arriba. Mira cómo se mueven las partículas del agua.',
          pon(T, c) {
            c.temp = 40; c.frio = false; c.caliente = false; c.reloj = 0;
            c.dib = () => {
              c.pz('cilindro', { r: 1.4, h: 2.6, c: 'b1', opac: 0.14, en: [0, 1.35, 0], sombra: false });
              const ps = Array.from({ length: 16 }, () => c.pz('esfera', { r: 0.16, c: 'b', en: [0, 1, 0] }));
              c.pz('cilindro', { r: 0.12, h: 3, c: 'gris', opac: 0.3, en: [2.4, 1.6, 0], sombra: false });
              const h = 0.1 + c.temp / 100 * 2.8;
              c.pz('cilindro', { r: 0.08, h, c: 'oro', en: [2.4, 0.15 + h / 2, 0] });
              c.et(`${c.temp} °C`, { en: [2.4, 3.5, 0], cls: 'num' });
              c.mueve = (t, dt) => { c.reloj += dt * rapidez(c.temp); ps.forEach((o, k) => rebota(o, k, c.reloj * 2.2, [-1.05, 1.05, 0.3, 2.4, -1, 1])); };
              c.et(c.temp <= 10 ? 'frías: se mueven despacio' : c.temp >= 90 ? 'calientes: se mueven rápido' : 'se mueven sin parar', { en: [0, 3.5, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Temperatura', de: 0, a: 100, paso: 10, valor: 40, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.temp = v; if (v <= 10) c.frio = true; if (v >= 90) c.caliente = true; } });
            c.redib(); T.camara([0, 5, 8], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.frio && c.caliente, bien: 'Nunca se quedan quietas: frías se mueven despacio y calientes, rápido. La temperatura mide esa agitación.', resuelve(c) { c.frio = c.caliente = true; } },
        },
        11: {
          invita: 'A la izquierda, agua a 80 °C; a la derecha, a 20 °C. Toca un bloque para juntarlos. Mira hacia dónde va la flecha del calor y dónde se detienen los termómetros.',
          pon(T, c) {
            c.junto = false; c.Ta = 80; c.Tb = 20; c.xa = -2.3; c.xb = 2.3; c.relA = 0; c.relB = 0;
            const A = T.caja({ t: [2.2, 2.2, 2.2], c: 'b1', opac: 0.14, en: [-2.3, 1.2, 0], sombra: false });
            const B = T.caja({ t: [2.2, 2.2, 2.2], c: 'b1', opac: 0.14, en: [2.3, 1.2, 0], sombra: false });
            c.dib = () => {
              const pa = Array.from({ length: 12 }, () => c.pz('esfera', { r: 0.14, c: 'b', en: [-2, 1, 0] }));
              const pb = Array.from({ length: 12 }, () => c.pz('esfera', { r: 0.14, c: 'a', en: [2, 1, 0] }));
              const fl = c.fl([-0.9, 2.9, 0], [0.9, 2.9, 0], { c: 'oro', r: 0.08 });
              const ea = c.et('80 °C', { en: [-2.3, 3.6, 0], cls: 'grande' }), eb = c.et('20 °C', { en: [2.3, 3.6, 0], cls: 'grande' });
              const ec = c.et('calor', { en: [0, 3.4, 0], cls: 'eje' });
              c.mueve = (t, dt) => {
                c.relA += dt * rapidez(c.Ta); c.relB += dt * rapidez(c.Tb);
                pa.forEach((o, k) => rebota(o, k, c.relA * 2, [c.xa - 0.9, c.xa + 0.9, 0.3, 2.1, -0.9, 0.9]));
                pb.forEach((o, k) => rebota(o, k + 20, c.relB * 2, [c.xb - 0.9, c.xb + 0.9, 0.3, 2.1, -0.9, 0.9]));
                A.position.x = c.xa; B.position.x = c.xb;
                const hay = c.junto && c.Ta - c.Tb > 0.5;
                fl.visible = hay; ec.ver(hay);
                ea.texto(`${Math.round(c.Ta)} °C`); eb.texto(`${Math.round(c.Tb)} °C`);
              };
            };
            const junta = () => {
              if (c.junto) { T.dice(Math.abs(c.Ta - c.Tb) < 0.5 ? 'Ya están iguales: el calor dejó de pasar.' : 'El calor sigue pasando mientras haya diferencia.'); return; }
              c.junto = true;
              T.tween(900, k => { c.xa = -2.3 + 1.2 * k; c.xb = 2.3 - 1.2 * k; })
                .then(() => T.tween(5000, k => { c.Ta = 80 - 30 * k; c.Tb = 20 + 30 * k; }));
              T.dice('Al tocarse, las partículas rápidas chocan con las lentas y les pasan energía: eso es el calor.');
            };
            T.toca(A, junta); T.toca(B, junta);
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.junto && Math.abs(c.Ta - c.Tb) < 0.5, bien: 'El calor pasó del agua caliente a la fría: una bajó y la otra subió hasta quedar iguales, en 50 °C. Ahí dejó de pasar calor.', resuelve(c) { c.junto = true; c.Ta = c.Tb = 50; c.xa = -1.1; c.xb = 1.1; } },
        },
        13: {
          invita: 'La rodilla está a 32 °C y encima tiene una bolsa. Mueve el mando de la bolsa y mira hacia dónde apunta la flecha del calor. Haz que el calor entre a la piel.',
          pon(T, c) {
            c.Tb = 0; c.relA = 0; c.relB = 0;
            c.dib = () => {
              c.pz('caja', { t: [4.2, 1.3, 2.2], c: 'c3', en: [0, 0.75, 0], redondo: 0.45 });
              c.pz('caja', { t: [2.6, 0.7, 1.6], c: 'b1', opac: 0.5, en: [0, 1.8, 0], redondo: 0.5 });
              const pr = Array.from({ length: 8 }, () => c.pz('esfera', { r: 0.12, c: 'c1', en: [0, 0.7, 0] }));
              const pb = Array.from({ length: 8 }, () => c.pz('esfera', { r: 0.12, c: 'b', en: [0, 1.8, 0] }));
              if (c.Tb !== 32) {
                const entra = c.Tb > 32;
                c.fl(entra ? [2.6, 2.6, 0] : [2.6, 0.6, 0], entra ? [2.6, 0.6, 0] : [2.6, 2.6, 0], { c: 'oro', r: 0.09 });
                c.et(entra ? 'el calor entra a la piel' : 'el calor sale de la rodilla', { en: [0, 3.6, 0], cls: 'grande' });
              } else c.et('misma temperatura: no pasa calor', { en: [0, 3.6, 0], cls: 'grande' });
              c.et(`bolsa: ${c.Tb} °C`, { en: [-2.9, 2.2, 0], cls: 'num' });
              c.et('rodilla: 32 °C', { en: [-2.9, 0.9, 0], cls: 'num' });
              c.mueve = (t, dt) => {
                c.relA += dt * rapidez(32); c.relB += dt * rapidez(c.Tb);
                pr.forEach((o, k) => rebota(o, k, c.relA * 2, [-1.8, 1.8, 0.35, 1.2, -0.8, 0.8]));
                pb.forEach((o, k) => rebota(o, k + 9, c.relB * 2, [-1.1, 1.1, 1.6, 2.05, -0.6, 0.6]));
              };
            };
            c.mando({ nombre: 'Temperatura de la bolsa', de: 0, a: 60, paso: 4, valor: 0, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.Tb = v; } });
            c.redib(); T.camara([0, 4.5, 8.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.Tb > 32, bien: 'Con la bolsa más caliente que la piel, el calor entra a la piel. Con la bolsa fría, el calor sale de ti: por eso sientes frío. Siempre va de lo más caliente a lo más frío.', resuelve(c) { c.Tb = 44; c.redib(); } },
        },
        17: {
          invita: 'Dos vasos iguales de agua se vierten en la jarra del medio. Mueve los mandos de sus temperaturas hasta que la jarra termine en 50 °C, con un vaso frío y otro caliente.',
          pon(T, c) {
            c.Ta = 10; c.Tb = 40; c.r = [0, 0, 0];
            c.dib = () => {
              const Tf = (c.Ta + c.Tb) / 2, xs = [-3.2, 0, 3.2], Ts = [c.Ta, Tf, c.Tb];
              const ps = [];
              xs.forEach((x, i) => {
                c.pz('cilindro', { r: i === 1 ? 1.2 : 0.85, h: i === 1 ? 2.2 : 1.6, c: 'b1', opac: 0.14, en: [x, i === 1 ? 1.15 : 0.85, 0], sombra: false });
                for (let k = 0; k < (i === 1 ? 14 : 7); k++) ps.push([c.pz('esfera', { r: 0.12, c: i === 1 ? 'c' : 'b', en: [x, 0.8, 0] }), i, k]);
                c.et(`${i === 1 ? 'jarra: ' : ''}${+Ts[i].toFixed(1)} °C`, { en: [x, i === 1 ? 2.9 : 2.2, 0], cls: i === 1 ? 'grande' : 'num' });
              });
              c.et(`(${c.Ta} + ${c.Tb}) ÷ 2 = ${+Tf.toFixed(1)}`, { en: [0, 3.6, 0] });
              c.mueve = (t, dt) => {
                Ts.forEach((T_, i) => { c.r[i] += dt * rapidez(T_); });
                ps.forEach(([o, i, k]) => { const w = i === 1 ? 0.85 : 0.55; rebota(o, k + i * 20, c.r[i] * 2, [xs[i] - w, xs[i] + w, 0.25, i === 1 ? 2 : 1.45, -w, w]); });
              };
            };
            c.mando({ nombre: 'Vaso izquierdo', de: 0, a: 100, paso: 10, valor: 10, x: [-4.6, -1.4], c: 'b', texto: v => `${v} °C`, al: v => { c.Ta = v; } });
            c.mando({ nombre: 'Vaso derecho', de: 0, a: 100, paso: 10, valor: 40, x: [1.4, 4.6], c: 'b', texto: v => `${v} °C`, al: v => { c.Tb = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.3, 0], 700);
          },
          meta: { cumple: c => c.Ta + c.Tb === 100 && c.Ta !== c.Tb, bien: 'Con cantidades iguales de agua, la jarra queda justo en la mitad: se suman las dos temperaturas y se divide entre 2. Por ejemplo, 20 y 80 dan 100, y la mitad es 50.', resuelve(c) { c.Ta = 20; c.Tb = 80; c.redib(); } },
        },
      },
    },
  };
})();
