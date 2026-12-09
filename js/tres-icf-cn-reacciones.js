// Maqueta 3D del mundo «Reacciones y Cantidades» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// reacciones con bolitas: una pastilla que burbujea en el agua, moléculas que se reacomodan a los dos lados de una flecha, una
// balanza de átomos que se inclina hasta que la ecuación cuadra, un matraz abierto o tapado sobre una balanza, moles en bolsas,
// la receta que se multiplica, una bodega de bicicletas (reactivo límite) y vasos con iones H⁺ y OH⁻ y la escala de pH.
TRES.escenas['icf-cn-reacciones'] = (() => {
  const AT = { H: ['blanco', 0.2], O: ['a', 0.3], C: ['gris', 0.3], N: ['c', 0.29], Fe: ['n1', 0.32], Cl: ['b', 0.3] };
  const rnd = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
  const rebota = (o, k, u, b) => o.position.set(b[0] + (b[1] - b[0]) * tri(u * (0.08 + 0.07 * rnd(k, 1)) + rnd(k, 2)),
    b[2] + (b[3] - b[2]) * tri(u * (0.07 + 0.06 * rnd(k, 3)) + rnd(k, 4)), b[4] + (b[5] - b[4]) * tri(u * (0.06 + 0.05 * rnd(k, 5)) + rnd(k, 6)));
  const num = v => String(+v.toFixed(2));

  // Herramientas comunes: piezas que se redibujan (c.dib), movimiento de cada cuadro (c.mueve) y mandos sobre un riel.
  function base(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.6, 0.24, 6.6], c: 'n', en: [0, -0.12, 0], redondo: 0.05, rugoso: 0.9 });
    const c = { g: T.grupo(), dyn: [], etqs: [], mueve: null, dib: null, T };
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
  // Una molécula: el primer átomo en el centro y los demás alrededor, de cara a la cámara.
  function molecula(c, partes, en, op = {}) {
    const g = c.pz('grupo', { en }), e = op.esc || 1;
    const pon = (s, p) => c.T.esfera({ r: AT[s][1] * e, c: AT[s][0], en: p, dentro: g });
    if (partes.length === 1) pon(partes[0], [0, 0, 0]);
    else if (partes.length === 2) { const d = (AT[partes[0]][1] + AT[partes[1]][1]) * 0.75 * e; pon(partes[0], [-d / 2, 0, 0]); pon(partes[1], [d / 2, 0, 0]); }
    else {
      pon(partes[0], [0, 0, 0]);
      const otros = partes.slice(1), n = otros.length;
      otros.forEach((s, i) => {
        const a = op.doblada ? -Math.PI / 2 + (i - (n - 1) / 2) * 1.82 : Math.PI + i * 2 * Math.PI / n, d = (AT[partes[0]][1] + AT[s][1]) * 0.8 * e;
        pon(s, [d * Math.cos(a), -d * Math.sin(a) * (op.doblada ? 1 : 0.8), 0]);
      });
    }
    return g;
  }
  // Fila de moléculas iguales en x ∈ [x0, x1].
  const fila = (c, partes, n, x0, x1, y, op) => Array.from({ length: n }, (_, i) => molecula(c, partes, [n > 1 ? x0 + (x1 - x0) * i / (n - 1) : (x0 + x1) / 2, y + (i % 2) * 0.5, 0], op));
  // Balanza de platos sobre la mesa; devuelve el brazo, que se inclina con `inclina(dif)`.
  function balanza(c, x, ancho) {
    c.pz('cilindro', { r: 0.12, h: 1.6, c: 'gris', en: [x, 0.8, -0.6] });
    const brazo = c.pz('grupo', { en: [x, 1.65, -0.6] });
    c.T.caja({ t: [ancho, 0.1, 0.18], c: 'gris', metal: 0.4, dentro: brazo });
    [-1, 1].forEach(s => c.T.cilindro({ r: 0.8, h: 0.06, c: 'n1', en: [s * ancho / 2, -0.15, 0.6], dentro: brazo }));
    return brazo;
  }

  return {
    titulo: 'Reacciones en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 1.2, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.escena(() => {
        const ms = fila(c, ['C', 'O', 'O'], 3, -2.4, 2.4, 1.6, { esc: 1.3 });
        c.mueve = t => ms.forEach((m, k) => { m.rotation.y = t * 0.3 + k; });
      });
      return c;
    },
    actos: {
      'icf-cn-reacciones-1': {
        3: {
          invita: 'Toca la pastilla para dejarla caer en el agua y mira qué sale. ¿Ese gas estaba antes en el vaso?',
          pon(T, c) {
            c.cayo = false;
            const pastilla = T.cilindro({ r: 0.55, h: 0.16, c: 'blanco', en: [0, 3.6, 0] });
            T.etiqueta('pastilla', { obj: pastilla, off: [0, 0.5, 0], cls: 'eje' });
            c.dib = () => {
              c.pz('cilindro', { r: 1.3, h: 2.6, c: 'b1', opac: 0.12, en: [0, 1.35, 0], sombra: false });
              c.pz('cilindro', { r: 1.24, h: 2, c: 'b', opac: 0.25, en: [0, 1.05, 0], sombra: false });
              if (!c.cayo) return;
              const bur = Array.from({ length: 24 }, () => c.pz('esfera', { r: 0.1, c: 'blanco', opac: 0.75, sombra: false, en: [0, 0.3, 0] }));
              c.mueve = t => bur.forEach((o, k) => { const u = (t * (0.35 + 0.2 * rnd(k, 1)) + rnd(k, 2)) % 1; o.position.set(-0.9 + 1.8 * rnd(k, 3) + 0.08 * Math.sin(t * 3 + k), 0.3 + u * 2.6, -0.8 + 1.6 * rnd(k, 4)); o.visible = u < 0.98; });
              c.et('dióxido de carbono, CO₂: un gas nuevo', { en: [0, 3.7, 0], cls: 'grande' });
            };
            T.toca(pastilla, () => {
              if (c.cayo) return;
              c.cayo = true;
              T.anima(pastilla, { en: [0, 0.25, 0], esc: [0.7, 1, 0.7] }, 900).then(() => { c.redib(); T.anima(pastilla, { esc: 0.2 }, 9000); });
              T.dice('La pastilla cae y empieza a burbujear.');
            });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.cayo, bien: 'Salieron burbujas de un gas que no estaba, dióxido de carbono: los átomos de la pastilla rompieron sus enlaces y se unieron de otra forma. Eso es una reacción química.', resuelve(c) { c.cayo = true; c.redib(); } },
        },
        9: {
          invita: 'Un O₂ reacciona con moléculas de CO para formar CO₂. Mueve el mando de los CO de la izquierda hasta que no sobre ni falte ningún átomo.',
          pon(T, c) {
            c.nCO = 1;
            c.dib = () => {
              const m = Math.min(c.nCO, 2), sobraO = 2 - m, sobraCO = c.nCO - m;
              fila(c, ['C', 'O'], c.nCO, -4.4, -3, 1.2, { esc: 1.2 }); molecula(c, ['O', 'O'], [-1.6, 1.4, 0], { esc: 1.2 });
              c.fl([-0.9, 1.5, 0], [0.4, 1.5, 0], { c: 'gris', r: 0.05 });
              fila(c, ['C', 'O', 'O'], m, 1.4, 2.8, 1.2, { esc: 1.2 });
              for (let i = 0; i < sobraO; i++) c.pz('esfera', { r: 0.36, c: 'a', en: [4.2, 1.2, 0] });
              for (let i = 0; i < sobraCO; i++) molecula(c, ['C', 'O'], [4.2, 1.2, 0], { esc: 1.2 });
              c.et(`izquierda: ${c.nCO} C y ${c.nCO + 2} O`, { en: [-2.8, 3.0, 0], cls: 'num' });
              c.et(`derecha: ${m} CO₂${sobraO ? ' + 1 O suelto' : ''}${sobraCO ? ' + 1 CO sin reaccionar' : ''}`, { en: [2.6, 3.0, 0], cls: 'num' });
              c.et(sobraO ? 'sobra un oxígeno' : sobraCO ? 'sobra un CO' : 'todo cuadra', { en: [0, 3.7, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Moléculas de CO', de: 1, a: 3, valor: 1, x: [-3, 3], c: 'gris', al: v => { c.nCO = v; } });
            c.redib(); T.camara([0, 5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.nCO === 2, bien: 'Con dos CO salen dos CO₂: dos carbonos y cuatro oxígenos a cada lado. Los átomos no se crean ni se pierden: solo se reacomodan. Así se escribe 2CO + O₂ → 2CO₂.', resuelve(c) { c.nCO = 2; c.redib(); } },
        },
        13: {
          invita: 'Hierro con cloro dan FeCl₃. Mueve los mandos de Cl₂ y de FeCl₃ y mira la balanza de los cloros. Busca los números más pequeños que la dejan quieta.',
          pon(T, c) {
            c.a = 1; c.b = 1;
            c.dib = () => {
              const izq = 2 * c.a, der = 3 * c.b;
              const brazo = balanza(c, 0, 6);
              brazo.rotation.z = Math.max(-0.3, Math.min(0.3, (der - izq) * 0.06));
              for (let i = 0; i < c.b; i++) c.pz('esfera', { r: 0.3, c: 'n1', en: [-3.6 + i * 0.7, 2.3, 0] });
              fila(c, ['Cl', 'Cl'], c.a, -3.4, -1.6, 2.9, { esc: 0.9 });
              for (let i = 0; i < c.b; i++) molecula(c, ['Fe', 'Cl', 'Cl', 'Cl'], [1.8 + i * 1.3, 2.6, 0], { esc: 0.9 });
              c.et(`${c.b} Fe + ${c.a} Cl₂ → ${c.b} FeCl₃`, { en: [0, 4.2, 0], cls: 'grande' });
              c.et(`cloros: ${izq} antes · ${der} después`, { en: [0, 3.7, 0], cls: izq === der ? 'num' : 'eje' });
            };
            c.mando({ nombre: 'Cl₂', de: 1, a: 4, valor: 1, x: [-4.4, -0.8], c: 'b', al: v => { c.a = v; } });
            c.mando({ nombre: 'FeCl₃ (y Fe)', de: 1, a: 4, valor: 1, x: [0.8, 4.4], c: 'n1', al: v => { c.b = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 2, 0], 700);
          },
          meta: { cumple: c => c.a === 3 && c.b === 2, bien: 'Tres Cl₂ y dos FeCl₃: seis cloros a cada lado, y con dos Fe el hierro también cuadra: 2Fe + 3Cl₂ → 2FeCl₃. Solo se cambian coeficientes, nunca los números pequeños.', resuelve(c) { c.a = 3; c.b = 2; c.redib(); } },
        },
        17: {
          invita: 'El matraz está sobre una balanza. Toca la pastilla para echarla con el matraz abierto y mira la lectura. Luego toca el tapón para cerrarlo y repite.',
          pon(T, c) {
            c.tapado = false; c.abierto = false; c.cerrado = false; c.masa = 150; c.gas = 0;
            T.caja({ t: [3, 0.4, 2.2], c: 'gris', en: [0, 0.2, 0], redondo: 0.2 });
            const lect = T.etiqueta('150.0 g', { en: [0, 0.35, 1.3], cls: 'num' });
            T.cilindro({ r: 1, h: 1.4, c: 'b1', opac: 0.14, en: [0, 1.1, 0], sombra: false });
            T.cono({ r: 1, h: 1, c: 'b1', opac: 0.14, en: [0, 2.3, 0], sombra: false });
            T.cilindro({ r: 0.95, h: 1, c: 'b', opac: 0.3, en: [0, 0.92, 0], sombra: false });
            const tapon = T.cilindro({ r: 0.3, h: 0.35, c: 'c', en: [1.8, 0.6, 0.8] });
            T.etiqueta('tapón', { obj: tapon, off: [0, 0.55, 0], cls: 'eje' });
            const pastilla = T.cilindro({ r: 0.3, h: 0.1, c: 'blanco', en: [-2, 0.5, 0.8] });
            T.etiqueta('pastilla', { obj: pastilla, off: [0, 0.5, 0], cls: 'eje' });
            const bur = Array.from({ length: 16 }, () => T.esfera({ r: 0.09, c: 'blanco', opac: 0.75, sombra: false, en: [0, -1, 0] }));
            T.cada(t => bur.forEach((o, k) => {
              const u = (t * (0.3 + 0.2 * rnd(k, 1)) + rnd(k, 2)) % 1, sube = c.tapado ? 2.4 : 4.6;
              o.visible = c.gas > 0;
              o.position.set((-0.6 + 1.2 * rnd(k, 3)) * (1 - u * 0.6), 0.5 + u * (sube - 0.5), (-0.6 + 1.2 * rnd(k, 4)) * (1 - u * 0.6));
            }));
            T.toca(tapon, () => {
              c.tapado = !c.tapado;
              T.anima(tapon, { en: c.tapado ? [0, 2.9, 0] : [1.8, 0.6, 0.8] }, 600);
              T.dice(c.tapado ? 'Matraz tapado: nada entra ni sale.' : 'Matraz abierto.');
            });
            T.toca(pastilla, () => {
              const tapado = c.tapado;
              if (tapado) c.cerrado = true; else c.abierto = true;
              c.gas = 1; c.masa = 150; lect.texto('150.0 g');
              T.anima(pastilla, { en: [0, 0.6, 0] }, 300).then(() => T.anima(pastilla, { en: [-2, 0.5, 0.8] }, 10));
              T.tween(4000, k => { c.masa = tapado ? 150 : 150 - 0.8 * k; lect.texto(`${c.masa.toFixed(1)} g`); }).then(() => { c.gas = 0; });
              T.dice(tapado ? 'Burbujea, pero el gas queda adentro: mira la balanza.' : 'Burbujea y el gas se escapa por la boca: mira la balanza.');
            });
            T.camara([0, 5, 8], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.abierto && c.cerrado, bien: 'Abierto, el gas se escapó y la lectura bajó a 149.2 g; tapado, la masa no cambió. La materia no se destruye: si la balanza baja, es porque algo se fue al aire.', resuelve(c) { c.abierto = c.cerrado = true; } },
        },
      },
      'icf-cn-reacciones-2': {
        3: {
          invita: 'En la balanza hay un mol de nitrógeno, 14 g. Mueve el mando para unirle hidrógenos de 1 g cada uno y arma un mol de amoníaco, NH₃. ¿Cuánto pesa?',
          pon(T, c) {
            c.h = 0;
            c.dib = () => {
              c.pz('caja', { t: [3, 0.3, 2.2], c: 'gris', en: [0, 0.15, 0], redondo: 0.2 });
              c.pz('cilindro', { r: 1.1, h: 0.08, c: 'n1', en: [0, 0.35, 0] });
              const m = molecula(c, ['N', ...Array(c.h).fill('H')], [0, 1.6, 0], { esc: 1.9 });
              c.mueve = t => { m.rotation.y = Math.sin(t * 0.6) * 0.6; };
              c.et(`${14 + c.h} g`, { en: [0, 0.3, 1.3], cls: 'num' });
              c.et(`$\\mathrm{NH${c.h > 1 ? '_' + c.h : ''}}$`.replace('NH}', c.h ? 'NH}' : 'N}'), { en: [0, 3.5, 0], cls: 'grande' });
              c.et(`14 + ${c.h} × 1 = ${14 + c.h} g por mol`, { en: [0, 3.0, 0] });
            };
            c.mando({ nombre: 'Hidrógenos', de: 0, a: 4, valor: 0, x: [-3, 3], c: 'gris', al: v => { c.h = v; } });
            c.redib(); T.camara([0, 4.5, 7.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.h === 3, bien: '14 + 3 × 1 = 17 g: esa es la masa molar del amoníaco. Se suman las masas de todos sus átomos, y cada subíndice multiplica la de su átomo.', resuelve(c) { c.h = 3; c.redib(); } },
        },
        5: {
          invita: 'Cada bolsa es un mol de agua: 18 g. Mueve el mando de los gramos y mira cuántas bolsas se llenan. Pon en la balanza justo 5 moles.',
          pon(T, c) {
            c.gr = 18;
            c.dib = () => {
              const n = c.gr / 18;
              c.pz('caja', { t: [6, 0.3, 2.2], c: 'gris', en: [0, 0.15, 0], redondo: 0.15 });
              for (let i = 0; i < n; i++) {
                c.pz('caja', { t: [0.75, 0.9, 0.75], c: 'b', opac: 0.7, redondo: 0.35, en: [-2.4 + i * 0.8, 0.8, 0] });
                c.pz('esfera', { r: 0.1, c: 'blanco', en: [-2.4 + i * 0.8, 1.3, 0] });
              }
              c.et(`${c.gr} g`, { en: [0, 0.3, 1.3], cls: 'num' });
              c.et(`${c.gr} g ÷ 18 g por mol = ${n} ${n === 1 ? 'mol' : 'moles'}`, { en: [0, 3.0, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Gramos de agua', de: 18, a: 126, paso: 18, valor: 18, x: [-3, 3], c: 'b', texto: v => `${v} g`, al: v => { c.gr = v; } });
            c.redib(); T.camara([0, 4.5, 8], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.gr === 90, bien: '90 g repartidos en bolsas de 18 g son 90 ÷ 18 = 5 moles. De gramos a moles se divide entre la masa molar; de moles a gramos, se multiplica.', resuelve(c) { c.gr = 90; c.redib(); } },
        },
        9: {
          invita: 'La receta dice: 2 H₂ con 1 O₂ dan 2 H₂O. Mueve el mando para hacer la receta varias veces y lleva los productos hasta 6 moléculas de agua.',
          pon(T, c) {
            c.v = 1;
            c.dib = () => {
              fila(c, ['H', 'H'], 2 * c.v, -4.6, -2.2, 1.2, { esc: 1.1 });
              fila(c, ['O', 'O'], c.v, -1.6, -1.0, 1.4, { esc: 1.1 });
              c.fl([-0.4, 1.5, 0], [0.8, 1.5, 0], { c: 'gris', r: 0.05 });
              fila(c, ['O', 'H', 'H'], 2 * c.v, 1.4, 4.6, 1.2, { esc: 1.1, doblada: true });
              c.et(`${2 * c.v} H₂ + ${c.v} O₂ → ${2 * c.v} H₂O`, { en: [0, 3.4, 0], cls: 'grande' });
              c.et(`la receta, ${c.v} ${c.v === 1 ? 'vez' : 'veces'}`, { en: [0, 2.9, 0] });
            };
            c.mando({ nombre: 'Veces la receta', de: 1, a: 3, valor: 1, x: [-3, 3], c: 'c', al: v => { c.v = v; } });
            c.redib(); T.camara([0, 5, 8.5], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.v === 3, bien: 'Tres veces la receta: 6 H₂ y 3 O₂ dan 6 H₂O. Todo se multiplica por el mismo número. Y los coeficientes cuentan moles, no gramos.', resuelve(c) { c.v = 3; c.redib(); } },
        },
        15: {
          invita: 'En la bodega hay 10 ruedas y 7 marcos; cada bicicleta lleva 2 ruedas y 1 marco. Toca la mesa de armado para armar bicicletas una por una, hasta que no se pueda más.',
          pon(T, c) {
            c.ruedas = 10; c.marcos = 7; c.bicis = 0;
            const mesa = T.caja({ t: [2.4, 0.5, 1.6], c: 'c3', en: [0, 0.25, 1.8], redondo: 0.2 });
            T.etiqueta('mesa de armado', { obj: mesa, off: [0, 0.7, 0], cls: 'eje' });
            c.dib = () => {
              for (let i = 0; i < c.ruedas; i++) c.pz('toro', { r: 0.32, grosor: 0.07, c: 'gris', en: [-4.4 + (i % 5) * 0.4, 0.4 + Math.floor(i / 5) * 0.72, -1.4], rot: [0, 0.4, 0] });
              for (let i = 0; i < c.marcos; i++) c.pz('caja', { t: [0.9, 0.1, 0.1], c: 'a', rot: [0, 0, 0.5], en: [-1.6 + (i % 4) * 0.5, 0.3 + Math.floor(i / 4) * 0.5, -1.4] });
              for (let i = 0; i < c.bicis; i++) {
                const b = c.pz('grupo', { en: [1.4 + (i % 3) * 1.2, 0.35 + Math.floor(i / 3) * 0.05, -1.4 + Math.floor(i / 3) * 1.1] });
                [-0.4, 0.4].forEach(x => c.T.toro({ r: 0.3, grosor: 0.06, c: 'gris', en: [x, 0, 0], dentro: b }));
                c.T.caja({ t: [0.8, 0.08, 0.08], c: 'a', en: [0, 0.25, 0], rot: [0, 0, 0.3], dentro: b });
              }
              c.et(`ruedas: ${c.ruedas} · marcos: ${c.marcos}`, { en: [-2.8, 2.4, -1.4], cls: 'num' });
              c.et(`bicicletas: ${c.bicis}`, { en: [2.6, 2.4, -1.4], cls: 'grande' });
            };
            T.toca(mesa, () => {
              if (c.ruedas < 2 || c.marcos < 1) { T.dice(`Ya no alcanza: se acabaron las ruedas y sobran ${c.marcos} marcos.`); return; }
              c.ruedas -= 2; c.marcos -= 1; c.bicis++; c.redib();
              T.dice(`Bicicleta ${c.bicis}: gastó 2 ruedas y 1 marco.`);
            });
            c.redib(); T.camara([0, 6, 8.5], [0, 0.8, 0], 700);
          },
          meta: { cumple: c => c.bicis === 5, bien: 'Salieron 5 bicicletas y sobraron 2 marcos. Las ruedas se acabaron primero: son el reactivo límite y deciden cuánto producto sale, aunque había más ruedas que marcos.', resuelve(c) { c.ruedas = 0; c.marcos = 2; c.bicis = 5; c.redib(); } },
        },
      },
      'icf-cn-reacciones-3': {
        3: {
          invita: 'En el vaso hay 6 iones H⁺ del ácido. Echa gotas de base con el mando y mira qué pasa cuando un H⁺ se encuentra con un OH⁻. Déjalo neutro.',
          pon(T, c) {
            c.b = 0;
            c.dib = () => {
              const agua = Math.min(6, c.b), h = 6 - agua, oh = c.b - agua;
              c.pz('cilindro', { r: 1.5, h: 2.6, c: 'b1', opac: 0.12, en: [0, 1.35, 0], sombra: false });
              c.pz('cilindro', { r: 1.44, h: 2.1, c: 'b', opac: 0.18, en: [0, 1.1, 0], sombra: false });
              const ps = [];
              for (let i = 0; i < h; i++) ps.push(c.pz('esfera', { r: 0.2, c: 'a', brillo: true, en: [0, 1, 0] }));
              for (let i = 0; i < oh; i++) { const g = c.pz('grupo', { en: [0, 1, 0] }); c.T.esfera({ r: 0.24, c: 'd', dentro: g }); c.T.esfera({ r: 0.14, c: 'blanco', en: [0.25, 0.1, 0], dentro: g }); ps.push(g); }
              for (let i = 0; i < agua; i++) ps.push(molecula(c, ['O', 'H', 'H'], [0, 1, 0], { doblada: true, esc: 0.8 }));
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.8, [-1, 1, 0.35, 1.9, -1, 1]));
              c.et(`H⁺ (azules): ${h} · OH⁻ (lima): ${oh} · agua formada: ${agua}`, { en: [0, 3.4, 0] });
              c.et(h > 0 ? 'ácido' : oh > 0 ? 'básico' : 'neutro', { en: [0, 3.9, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Gotas de base', de: 0, a: 10, valor: 0, x: [-3, 3], c: 'd', al: v => { c.b = v; } });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.5, 0], 700);
          },
          meta: { cumple: c => c.b === 6, bien: 'Cada H⁺ se unió con un OH⁻ y formó agua. Con 6 y 6 no sobra ninguno: el vaso quedó neutro. Si echas más base, sobran OH⁻ y queda básico.', resuelve(c) { c.b = 6; c.redib(); } },
        },
        9: {
          invita: 'Arrastra el marcador por la escala de pH y mira qué pasa con los iones H⁺ del vaso. Encuentra el punto en que el vaso queda neutro.',
          pon(T, c) {
            c.pH = 3;
            const X = v => -4.2 + v * 0.6;
            for (let v = 0; v <= 14; v++) {
              const col = v < 7 ? (v < 4 ? 'a3' : 'a') : v === 7 ? 'gris' : v < 11 ? 'c' : 'd';
              T.caja({ t: [0.55, 0.2, 0.7], c: col, en: [X(v), 0.12, 2.2], redondo: 0.3 });
              if (v % 7 === 0 || v === 14) T.etiqueta(String(v), { en: [X(v), 0.2, 2.9], cls: 'num' });
            }
            const marca = T.cono({ r: 0.25, h: 0.5, c: 'blanco', rot: [Math.PI, 0, 0], en: [X(3), 0.65, 2.2] });
            c.dib = () => {
              const nH = Math.max(1, Math.round(Math.pow(10, (7 - c.pH) / 3))), nOH = Math.max(1, Math.round(Math.pow(10, (c.pH - 7) / 3)));
              c.pz('cilindro', { r: 1.4, h: 2.4, c: 'b1', opac: 0.12, en: [0, 1.6, -0.6], sombra: false });
              const ps = [];
              for (let i = 0; i < Math.min(nH, 40); i++) ps.push(c.pz('esfera', { r: 0.12, c: 'a', brillo: true, en: [0, 1.5, -0.6] }));
              for (let i = 0; i < Math.min(nOH, 40); i++) ps.push(c.pz('esfera', { r: 0.12, c: 'd', en: [0, 1.5, -0.6] }));
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.8, [-1, 1, 0.6, 2.6, -1.5, 0.3]));
              c.et(`pH ${c.pH}: ${c.pH < 7 ? 'ácido' : c.pH > 7 ? 'básico' : 'neutro'}`, { en: [0, 3.6, -0.6], cls: 'grande' });
              c.et('H⁺ azules · OH⁻ lima', { en: [2.8, 2.4, -0.6], cls: 'eje' });
            };
            T.arrastra(marca, { eje: 'x', de: 0, a: 14, paso: 1, valor: 3, nombre: 'pH', mapa: X, al: v => { c.pH = v; c.redib(); } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.4, 0.4], 700);
          },
          meta: { cumple: c => c.pH === 7, bien: 'En 7 el vaso es neutro: H⁺ y OH⁻ se equilibran. Por debajo de 7 es ácido y tiene más H⁺, tanto más cuanto más bajo; por encima, básico.', resuelve(c) { c.pH = 7; c.redib(); } },
        },
        11: {
          invita: 'Esta muestra tiene pH 6, y su cubito representa su cantidad de H⁺. Baja el pH con el mando de uno en uno y cuenta cuántos cubitos aparecen cada vez.',
          pon(T, c) {
            c.pH = 6;
            c.dib = () => {
              const n = Math.pow(10, 6 - c.pH), lado = n === 100 ? 0.2 : n === 10 ? 0.4 : 0.6;
              for (let i = 0; i < n; i++) {
                const col = n === 100 ? i % 10 : i % 5, fil = n === 100 ? Math.floor(i / 10) : Math.floor(i / 5);
                c.pz('caja', { t: [lado * 0.85, lado * 0.85, lado * 0.85], c: 'a', redondo: 0.2, en: [(col - (n === 100 ? 4.5 : n === 10 ? 2 : 0)) * lado, 0.1 + lado / 2 + fil * lado * 0.9 * (n === 100 ? 0 : 1), n === 100 ? (fil - 4.5) * lado : 0] });
              }
              c.et(`pH ${c.pH}: ${n === 1 ? 'la cantidad de partida' : n === 10 ? '10 veces más H⁺' : '10 × 10 = 100 veces más H⁺'}`, { en: [0, 3.2, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'pH', de: 4, a: 6, valor: 6, x: [-2.5, 2.5], c: 'a', al: v => { c.pH = v; } });
            c.redib(); T.camara([0, 5.5, 7], [0, 0.8, 0], 700);
          },
          meta: { cumple: c => c.pH === 4, bien: 'Dos pasos de pH son 10 × 10 = 100 veces más H⁺. Los pasos no se restan: se multiplican dieces. Por eso un cambio pequeño de pH es grande.', resuelve(c) { c.pH = 4; c.redib(); } },
        },
        16: {
          invita: 'El vaso tiene ácido con pH 2. Mueve primero el mando del agua hasta el final y mira si el ácido se vuelve base. Luego prueba con el mando de la base.',
          pon(T, c) {
            c.w = 0; c.b = 0;
            c.ph = () => {
              const V = 1 + c.w, ex = 0.01 - 0.002 * c.b;
              if (Math.abs(ex) < 1e-9) return 7;
              return ex > 0 ? Math.min(7, -Math.log10(ex / V + 1e-7)) : Math.max(7, 14 + Math.log10(-ex / V));
            };
            const X = v => -4.2 + v * 0.6;
            for (let v = 0; v <= 14; v++) T.caja({ t: [0.55, 0.15, 0.5], c: v < 7 ? 'a' : v === 7 ? 'gris' : 'd', en: [X(v), 0.1, -2.3], redondo: 0.3 });
            T.etiqueta('7', { en: [X(7), 0.2, -1.8], cls: 'num' });
            c.dib = () => {
              const pH = c.ph(), alto = 0.8 + c.w * 0.25;
              c.pz('cilindro', { r: 1.1, h: 3.4, c: 'b1', opac: 0.12, en: [0, 1.75, 0], sombra: false });
              c.pz('cilindro', { r: 1.05, h: alto, c: 'b', opac: 0.25, en: [0, alto / 2 + 0.05, 0], sombra: false });
              const nH = pH < 7 ? Math.max(1, Math.round((7 - pH) * 2)) : 0, nOH = pH > 7 ? Math.max(1, Math.round((pH - 7) * 2)) : 0;
              const ps = [...Array.from({ length: nH }, () => c.pz('esfera', { r: 0.12, c: 'a', brillo: true, en: [0, 0.5, 0] })), ...Array.from({ length: nOH }, () => c.pz('esfera', { r: 0.12, c: 'd', en: [0, 0.5, 0] }))];
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.8, [-0.8, 0.8, 0.2, alto - 0.1, -0.8, 0.8]));
              c.pz('cono', { r: 0.22, h: 0.45, c: 'blanco', rot: [Math.PI, 0, 0], en: [X(pH), 0.5, -2.3] });
              c.et(`pH ${num(pH)}: ${pH < 6.995 ? 'ácido' : pH > 7.005 ? 'básico' : 'neutro'}`, { en: [0, 3.9, 0], cls: 'grande' });
            };
            c.mando({ nombre: 'Agua (litros)', de: 0, a: 9, valor: 0, x: [-4.4, -0.8], c: 'b', al: v => { c.w = v; } });
            c.mando({ nombre: 'Gotas de base', de: 0, a: 10, valor: 0, x: [0.8, 4.4], c: 'd', al: v => { c.b = v; } });
            c.redib(); T.camara([0, 5.5, 8.5], [0, 1.4, -0.4], 700);
          },
          meta: { cumple: c => c.ph() > 7, bien: 'Con agua el pH se acercó a 7, pero no lo cruzó: el ácido solo se diluye. Con base los H⁺ se gastaron formando agua y, al pasarse, el vaso quedó básico.', resuelve(c) { c.b = 7; c.redib(); } },
        },
      },
    },
  };
})();
