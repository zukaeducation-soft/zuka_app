// Maqueta 3D del mundo «Materia y Mezclas» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Un laboratorio sobre
// la mesa: una caja con doce partículas que pasan de sólido a líquido y a gas, una olla con su curva de calentamiento, un
// tanque de agua con un bloque que flota o se hunde, dos jeringas, un embudo de decantar, un imán y un colador, una balanza
// con agua y sal, estaciones para separar en orden y vasos donde se disuelve un polvo hasta el máximo.
TRES.escenas['icf-cn-materia'] = (() => {
  const rnd = (k, s) => { const x = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
  const rebota = (o, k, u, b) => o.position.set(b[0] + (b[1] - b[0]) * tri(u * (0.08 + 0.07 * rnd(k, 1)) + rnd(k, 2)),
    b[2] + (b[3] - b[2]) * tri(u * (0.07 + 0.06 * rnd(k, 3)) + rnd(k, 4)), b[4] + (b[5] - b[4]) * tri(u * (0.06 + 0.05 * rnd(k, 5)) + rnd(k, 6)));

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
  const estado = T => (T < 0 ? 'sólido' : T < 100 ? 'líquido' : 'gas');
  // Curva de calentamiento: temperatura tras cada toque de la llama (dos tramos planos: fusión a 0 °C y ebullición a 100 °C).
  const CURVA = [-20, -10, 0, 0, 0, 20, 40, 60, 80, 100, 100, 100];
  // Un vaso con agua: polvo disuelto (puntos que se mueven) y lo que no cabe, en el fondo.
  function vaso(c, x, op) {
    const alto = op.alto || 2.2, r = op.r || 1.2;
    c.pz('cilindro', { r: r + 0.06, h: alto + 0.5, c: 'b1', opac: 0.12, en: [x, (alto + 0.5) / 2, 0], sombra: false });
    c.pz('cilindro', { r, h: alto, c: 'b', opac: 0.22, en: [x, alto / 2 + 0.03, 0], sombra: false });
    const ps = Array.from({ length: Math.round(op.disuelto / (op.porPunto || 2)) }, () => c.pz('esfera', { r: 0.08, c: 'blanco', sombra: false, en: [x, 1, 0] }));
    const nf = Math.round(op.fondo / (op.porPunto || 2));
    for (let k = 0; k < nf; k++) { const a = k * 2.4, rr = 0.15 * Math.sqrt(k); c.pz('caja', { t: [0.16, 0.16, 0.16], c: 'blanco', en: [x + rr * Math.cos(a), 0.12 + 0.05 * (k % 3), rr * Math.sin(a) * 0.8] }); }
    let reloj = 0;
    return (t, dt) => { reloj += dt * (op.rapido ? 3 : 1); ps.forEach((o, k) => rebota(o, k, reloj * 2, [x - r * 0.7, x + r * 0.7, 0.2, alto - 0.1, -r * 0.7, r * 0.7])); };
  }

  return {
    titulo: 'Materia y mezclas en 3D: arrastra para girar, toca los aparatos y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 1, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      const c = base(T);
      c.escena(() => { c.mueve = vaso(c, 0, { disuelto: 20, fondo: 0 }); });
      return c;
    },
    actos: {
      'icf-cn-materia-1': {
        5: {
          invita: 'En esta caja hay doce partículas de agua. Mueve el mando de la temperatura de lo más frío a lo más caliente. ¿Cambian las partículas o solo cómo se mueven?',
          pon(T, c) {
            c.temp = -20; c.vistos = { 'sólido': true };
            c.dib = () => {
              c.pz('caja', { t: [3.4, 2.8, 2.4], c: 'b1', opac: 0.1, en: [0, 1.45, 0], sombra: false });
              const ps = Array.from({ length: 12 }, (_, k) => c.pz('esfera', { r: 0.26, c: 'b', en: [0, 0.4, 0] }));
              const est = estado(c.temp);
              let reloj = 0;
              c.mueve = (t, dt) => {
                reloj += dt;
                ps.forEach((o, k) => {
                  if (est === 'sólido') o.position.set(-0.85 + (k % 4) * 0.57 + 0.04 * Math.sin(t * 9 + k), 0.35 + Math.floor(k / 8) * 0.55 + 0.04 * Math.cos(t * 8 + k), -0.3 + (Math.floor(k / 4) % 2) * 0.6);
                  else if (est === 'líquido') rebota(o, k, reloj * (0.8 + c.temp / 80), [-1.4, 1.4, 0.3, 0.95, -0.9, 0.9]);
                  else rebota(o, k, reloj * (2.5 + c.temp / 60), [-1.45, 1.45, 0.3, 2.6, -0.95, 0.95]);
                });
              };
              c.et(`${c.temp} °C · ${est}`, { en: [0, 3.4, 0], cls: 'grande' });
              c.et(est === 'sólido' ? 'juntas, vibran en su puesto' : est === 'líquido' ? 'juntas, pero resbalan' : 'separadas y libres', { en: [0, 3.0, 0] });
              c.et('12 partículas', { en: [2.4, 0.4, 1.3], cls: 'num' });
            };
            c.mando({ nombre: 'Temperatura', de: -20, a: 140, paso: 20, valor: -20, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.temp = v; c.vistos[estado(v)] = true; } });
            c.redib(); T.camara([0, 5.5, 8], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.vistos['líquido'] && c.vistos.gas, bien: 'Son las mismas doce partículas: en el sólido vibran en su puesto, en el líquido resbalan y en el gas vuelan separadas. Cambia el movimiento, no las partículas.', resuelve(c) { c.vistos = { 'sólido': true, 'líquido': true, gas: true }; } },
        },
        11: {
          invita: 'La olla tiene hielo a −20 °C. Toca la llama varias veces para darle energía y mira el termómetro y la gráfica. ¿Hay toques en los que la temperatura no sube?',
          pon(T, c) {
            c.E = 0; c.planos = 0;
            const llama = T.cono({ r: 0.5, h: 0.9, c: 'oro', brillo: true, en: [2.4, 0.5, 0.6] });
            T.etiqueta('llama', { obj: llama, off: [0, 0.85, 0], cls: 'eje' });
            c.dib = () => {
              const Tt = CURVA[c.E], gx = E => -4.6 + E * 0.33, gy = Tt_ => 0.6 + (Tt_ + 20) / 120 * 2.8;
              // gráfica: energía (abajo) contra temperatura (al lado)
              c.tz('linea', [[-4.7, 0.6, -2], [-0.6, 0.6, -2]], { r: 0.02, c: 'gris' });
              c.tz('linea', [[-4.7, 0.6, -2], [-4.7, 3.6, -2]], { r: 0.02, c: 'gris' });
              c.et('temperatura', { en: [-4.7, 3.9, -2], cls: 'eje' }); c.et('energía', { en: [-1.4, 0.3, -2], cls: 'eje' });
              const pts = CURVA.slice(0, c.E + 1).map((v, E) => [gx(E), gy(v), -2]);
              pts.forEach(p => c.pz('esfera', { r: 0.08, c: 'b', en: p }));
              if (pts.length > 1) c.tz('linea', pts, { r: 0.035, c: 'b' });
              // olla con su contenido
              c.pz('cilindro', { r: 1.1, h: 1.2, c: 'gris', metal: 0.6, opac: 0.45, en: [2.4, 1.55, 0.6] });
              const hielo = c.E <= 1 ? 6 : c.E <= 4 ? 4 - (c.E - 2) * 2 + 2 : 0;
              for (let k = 0; k < hielo; k++) c.pz('caja', { t: [0.4, 0.4, 0.4], c: 'a1', opac: 0.8, en: [2.0 + (k % 3) * 0.42, 1.3 + Math.floor(k / 3) * 0.42, 0.4 + (k % 2) * 0.4] });
              if (c.E >= 2) c.pz('cilindro', { r: 1.0, h: 0.8, c: 'b', opac: c.E >= 11 ? 0.25 : 0.5, en: [2.4, 1.35, 0.6], sombra: false });
              const burb = c.E >= 9 ? Array.from({ length: 10 }, () => c.pz('esfera', { r: 0.08, c: 'blanco', opac: 0.7, sombra: false, en: [2.4, 1.2, 0.6] })) : [];
              c.mueve = t => burb.forEach((o, k) => o.position.set(2.4 + 0.7 * Math.cos(k * 2.1), 1.1 + ((t * 0.6 + k / 10) % 1) * 1.8, 0.6 + 0.6 * Math.sin(k * 2.1)));
              c.et(`${Tt} °C`, { en: [2.4, 3.2, 0.6], cls: 'grande' });
              c.et(c.E >= 2 && c.E <= 4 ? 'se derrite' : c.E >= 9 ? 'hierve' : c.E < 2 ? 'hielo' : 'agua', { en: [2.4, 2.7, 0.6] });
            };
            T.toca(llama, () => {
              if (c.E >= CURVA.length - 1) { T.dice('Sigue hirviendo a 100 °C mientras quede agua.'); return; }
              c.E++;
              const plano = CURVA[c.E] === CURVA[c.E - 1];
              if (plano) c.planos++;
              c.redib();
              T.dice(plano ? `Le diste energía y el termómetro sigue en ${CURVA[c.E]} °C.` : `Sube a ${CURVA[c.E]} °C.`);
            });
            c.redib(); T.camara([-0.8, 5.5, 8.5], [-0.8, 1.6, 0], 700);
          },
          meta: { cumple: c => c.planos >= 2, bien: 'Mientras el hielo se derrite, la energía se usa en soltar partículas y la temperatura se queda en 0 °C: ese es el tramo plano. Igual pasa al hervir, en 100 °C.', resuelve(c) { c.E = 4; c.planos = 2; c.redib(); } },
        },
        16: {
          invita: 'Este bloque ocupa 20 cm³. Mueve el mando de su masa y mira cuándo flota y cuándo se hunde. Haz que flote con la mitad de su cuerpo afuera del agua.',
          pon(T, c) {
            c.m = 30; c.y = 0.6;
            T.caja({ t: [4.2, 3, 2.6], c: 'b1', opac: 0.1, en: [0, 1.5, 0], sombra: false });
            T.caja({ t: [4, 2.4, 2.4], c: 'b', opac: 0.25, en: [0, 1.2, 0], sombra: false });
            const bloque = T.caja({ t: [1.2, 1.2, 1.2], c: 'c', en: [0, 0.6, 0], redondo: 0.1 });
            T.cada((t) => { bloque.position.y += (c.y - bloque.position.y) * 0.08; bloque.rotation.z = c.y > 1 ? Math.sin(t) * 0.04 : 0; });
            c.dib = () => {
              const d = c.m / 20, sup = 2.4, h = 1.2;
              c.y = d < 1 ? sup + h / 2 - d * h : d === 1 ? 1.4 : 0.66;
              c.et(`${c.m} g ÷ 20 cm³ = ${+d.toFixed(2)} g/cm³`, { en: [0, 3.9, 0], cls: 'grande' });
              c.et(d < 1 ? 'flota (el agua tiene 1)' : d === 1 ? 'igual al agua: queda suspendido' : 'se hunde (el agua tiene 1)', { en: [0, 3.4, 0] });
            };
            c.mando({ nombre: 'Masa del bloque', de: 2, a: 40, paso: 2, valor: 30, x: [-3, 3], c: 'c', texto: v => `${v} g`, al: v => { c.m = v; } });
            c.redib(); T.camara([0, 4.5, 8], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.m === 10, bien: '10 g en 20 cm³ da 0.5 g/cm³, la mitad de la densidad del agua: por eso flota con la mitad afuera. No importa cuánto pese, sino la masa comparada con el volumen.', resuelve(c) { c.m = 10; c.redib(); } },
        },
        24: {
          invita: 'Una jeringa tapada tiene aire y la otra, agua. Empuja los dos émbolos con el mando, hasta el fondo, y compara cuál se deja apretar.',
          pon(T, c) {
            c.p = 0;
            c.dib = () => {
              [['aire', 1.2, 0.55], ['agua', -1.2, 0.03]].forEach(([nom, z, k], j) => {
                const largo = 3.6 - c.p * k * 1.15;   // lo que queda de gas o de líquido
                c.pz('cilindro', { r: 0.55, h: 4, c: 'b1', opac: 0.14, en: [0.4, 1.2, z], rot: [0, 0, Math.PI / 2], sombra: false });
                c.pz('cilindro', { r: 0.12, h: 0.5, c: 'gris', en: [-1.85, 1.2, z], rot: [0, 0, Math.PI / 2] });
                c.pz('cilindro', { r: 0.5, h: 0.2, c: 'gris', en: [-1.5 + largo, 1.2, z], rot: [0, 0, Math.PI / 2] });
                c.pz('cilindro', { r: 0.1, h: 2.2, c: 'gris', en: [-0.4 + largo + 1.1, 1.2, z], rot: [0, 0, Math.PI / 2] });
                if (j) c.pz('cilindro', { r: 0.5, h: largo, c: 'b', opac: 0.35, en: [-1.6 + largo / 2, 1.2, z], rot: [0, 0, Math.PI / 2], sombra: false });
                const n = j ? 18 : 8, ps = Array.from({ length: n }, () => c.pz('esfera', { r: 0.12, c: j ? 'b' : 'a1', en: [-1, 1.2, z] }));
                c.mueve = ((ant) => (t, dt) => { if (ant) ant(t, dt); ps.forEach((o, i) => j ? o.position.set(-1.5 + (i % 9) * (largo - 0.2) / 8.5 + 0.03 * Math.sin(t * 6 + i), 1.05 + Math.floor(i / 9) * 0.3, z) : rebota(o, i, t, [-1.5, -1.6 + largo, 0.85, 1.55, z - 0.3, z + 0.3])); })(c.mueve);
                c.et(`${nom}: ${j ? '10 cm³ → casi 10' : `10 cm³ → ${+(10 * largo / 3.6).toFixed(1)}`} cm³`, { en: [-3.2, 1.9, z], cls: 'num' });
              });
            };
            c.mando({ nombre: 'Empuje', de: 0, a: 4, valor: 0, x: [-3, 3], c: 'gris', al: v => { c.p = v; } });
            c.redib(); T.camara([0, 5.5, 7.5], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.p === 4, bien: 'La de aire se apretó mucho: entre las partículas de un gas hay mucho espacio. La de agua casi no se movió: sus partículas ya están juntas. Ese hecho tumba la frase «se aprietan igual».', resuelve(c) { c.p = 4; c.redib(); } },
        },
      },
      'icf-cn-materia-2': {
        5: {
          invita: 'En este embudo hay agua y aceite, que no se mezclan y forman dos capas. Toca la llave de abajo para abrirla y mira cuál de los dos líquidos sale primero.',
          pon(T, c) {
            c.abierto = false; c.dib = null; c.limpia();
            T.cilindro({ r: 1, h: 2.6, c: 'b1', opac: 0.12, en: [0, 2.6, 0], sombra: false });
            T.cono({ r: 1, h: 0.8, c: 'b1', opac: 0.12, en: [0, 0.9, 0], rot: [Math.PI, 0, 0], sombra: false });
            const agua = T.cilindro({ r: 0.94, h: 1.1, c: 'b', opac: 0.5, en: [0, 1.9, 0], sombra: false });
            const aceite = T.cilindro({ r: 0.94, h: 0.9, c: 'd', opac: 0.6, en: [0, 2.9, 0], sombra: false });
            const ea = T.etiqueta('agua: más densa', { obj: agua, off: [1.9, 0, 0] }), eo = T.etiqueta('aceite: menos denso', { obj: aceite, off: [1.9, 0.2, 0] });
            const llave = T.caja({ t: [0.6, 0.18, 0.18], c: 'c', en: [0, 0.45, 0], redondo: 0.4 });
            T.etiqueta('llave', { obj: llave, off: [-0.8, 0, 0], cls: 'eje' });
            T.cilindro({ r: 0.75, h: 1.2, c: 'b1', opac: 0.12, en: [0, -0.0 + 0.6, 2.1], sombra: false });
            const abajo = T.cilindro({ r: 0.7, h: 1, c: 'b', opac: 0.5, en: [0, 0.05, 2.1], esc: [1, 0.02, 1], sombra: false });
            T.toca(llave, () => {
              if (c.abierto) { T.dice('Ya salió el agua; cierra cuando llegue el aceite y quedan separados.'); return; }
              c.abierto = true;
              T.anima(llave, { rot: [0, Math.PI / 2, 0] }, 300);
              T.anima(agua, { esc: [1, 0.02, 1], en: [0, 1.4, 0] }, 2600);
              T.anima(aceite, { en: [0, 1.85, 0] }, 2600);
              T.anima(abajo, { esc: [1, 1, 1], en: [0, 0.55, 2.1] }, 2600);
              ea.ver(false); eo.texto('aceite: queda arriba');
              T.dice('Sale primero el agua, la de abajo: es la más densa. El aceite se queda.');
            });
            T.camara([2.5, 5, 7.5], [0, 1.6, 0.6], 700);
          },
          meta: { cumple: c => c.abierto, bien: 'Salió primero el agua: es la más densa y quedó abajo. Así se separan dos líquidos que no se mezclan: decantando.', resuelve(c) { c.abierto = true; } },
        },
        11: {
          invita: 'En la bandeja hay clavitos de hierro, granos de arroz y harina revueltos. Toca el imán y luego el colador, y mira qué saca cada uno.',
          pon(T, c) {
            c.iman = false; c.colador = false;
            T.caja({ t: [4, 0.15, 2.8], c: 'n1', en: [0, 0.1, 0], redondo: 0.3 });
            const iman = T.grupo({ en: [3.9, 2.6, 0] });
            T.caja({ t: [1.4, 0.5, 0.5], c: 'a', dentro: iman }); [-0.5, 0.5].forEach(x => T.caja({ t: [0.4, 0.8, 0.5], c: 'gris', en: [x, -0.6, 0], dentro: iman }));
            T.etiqueta('imán', { obj: iman, off: [0, 0.7, 0], cls: 'eje' });
            const col = T.grupo({ en: [-3.9, 2.4, 0] });
            T.toro({ r: 0.8, grosor: 0.07, c: 'gris', rot: [Math.PI / 2, 0, 0], dentro: col });
            T.cilindro({ r: 0.78, r2: 0.3, h: 0.6, c: 'gris', opac: 0.35, en: [0, -0.3, 0], dentro: col });
            T.etiqueta('colador', { obj: col, off: [0, 0.7, 0], cls: 'eje' });
            c.dib = () => {
              c.pz('caja', { t: [3.6, 0.12, 2.4], c: 'blanco', opac: 0.75, en: [0, 0.22, 0] });
              for (let k = 0; k < 10; k++) c.pz('cilindro', { r: 0.04, h: 0.5, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, k], en: c.iman ? [3.4 + 0.9 * rnd(k, 1), 1.85, -0.3 + 0.6 * rnd(k, 2)] : [-1.6 + 3.2 * rnd(k, 3), 0.33, -1 + 2 * rnd(k, 4)] });
              for (let k = 0; k < 14; k++) c.pz('esfera', { r: 0.09, esc: [1.8, 1, 1], c: 'blanco', rot: [0, k, 0], en: c.colador ? [-3.9 - 0.4 + 0.8 * rnd(k, 5), 2.2, -0.4 + 0.8 * rnd(k, 6)] : [-1.6 + 3.2 * rnd(k, 7), 0.34, -1 + 2 * rnd(k, 8)] });
              c.et(c.iman && c.colador ? 'en la bandeja solo queda la harina' : 'clavitos, arroz y harina', { en: [0, 3.4, 0], cls: 'grande' });
            };
            T.toca(iman, () => { c.iman = true; c.redib(); T.dice('El imán atrajo los clavitos de hierro: la harina y el arroz no se pegan.'); });
            T.toca(col, () => { c.colador = true; c.redib(); T.dice('El colador retuvo el arroz, que es grande; la harina, fina, pasa.'); });
            c.redib(); T.camara([0, 6, 8], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.iman && c.colador, bien: 'El imán sacó el hierro porque lo atrae; el colador retuvo el arroz porque es grande. Cada método aprovecha una diferencia entre las sustancias.', resuelve(c) { c.iman = c.colador = true; c.redib(); } },
        },
        15: {
          invita: 'En la balanza hay 200 g de agua. Mueve el mando de la sal y mira el total y qué parte del total es sal. Busca la mezcla que tenga 20 % de sal.',
          pon(T, c) {
            c.sal = 0;
            c.dib = () => {
              const tot = 200 + c.sal;
              c.pz('caja', { t: [3, 0.3, 2.2], c: 'gris', en: [0, 0.2, 0], redondo: 0.3 });
              c.pz('caja', { t: [1.2, 0.5, 0.1], c: 'n1', en: [0, 0.25, 1.15] });
              c.pz('cilindro', { r: 0.9, h: 1.8, c: 'b1', opac: 0.14, en: [0, 1.3, 0], sombra: false });
              c.pz('cilindro', { r: 0.84, h: 1.4, c: 'b', opac: 0.3, en: [0, 1.1, 0], sombra: false });
              const ps = Array.from({ length: c.sal / 5 }, () => c.pz('esfera', { r: 0.06, c: 'blanco', sombra: false, en: [0, 1, 0] }));
              c.mueve = t => ps.forEach((o, k) => rebota(o, k, t * 0.6, [-0.6, 0.6, 0.5, 1.7, -0.6, 0.6]));
              c.et(`${tot} g`, { en: [0, 0.3, 1.5], cls: 'num' });
              c.et(`200 g de agua + ${c.sal} g de sal = ${tot} g`, { en: [0, 3.6, 0], cls: 'grande' });
              c.et(`sal: ${c.sal} ÷ ${tot} = ${+(c.sal / tot).toFixed(3)} → ${+(c.sal / tot * 100).toFixed(1)} %`, { en: [0, 3.05, 0] });
            };
            c.mando({ nombre: 'Sal', de: 0, a: 100, paso: 10, valor: 0, x: [-3, 3], c: 'blanco', texto: v => `${v} g`, al: v => { c.sal = v; } });
            c.redib(); T.camara([0, 5, 8], [0, 1.6, 0], 700);
          },
          meta: { cumple: c => c.sal === 50, bien: 'Con 50 g de sal el total es 250 g, y 50 ÷ 250 = 0.2: un 20 %. El porcentaje se saca sobre el total de la mezcla, no sobre el agua. Y nada se pierde: 200 + 50 = 250.', resuelve(c) { c.sal = 50; c.redib(); } },
        },
        17: {
          invita: 'El vaso tiene aceite, arena, sal disuelta y agua. Toca las estaciones en el orden que creas: decantar, filtrar o evaporar. Si el orden falla, toca el vaso para empezar de nuevo.',
          pon(T, c) {
            const reinicia = () => { c.mez = { aceite: true, arena: true, agua: true }; c.salLimpia = false; c.arruinado = false; };
            reinicia();
            const ests = [['decantar', -3.4], ['filtrar', 0], ['evaporar', 3.4]].map(([nom, x]) => {
              const g = T.grupo({ en: [x, 0.2, -1.4] });
              T.caja({ t: [2, 0.3, 1.4], c: 'n1', dentro: g, redondo: 0.3 });
              if (nom === 'decantar') { T.cilindro({ r: 0.4, h: 1.3, c: 'b1', opac: 0.3, en: [0, 1.2, 0], dentro: g }); T.cono({ r: 0.4, h: 0.5, c: 'b1', opac: 0.3, en: [0, 0.35, 0], rot: [Math.PI, 0, 0], dentro: g }); }
              if (nom === 'filtrar') { T.cono({ r: 0.6, h: 0.9, c: 'blanco', opac: 0.8, en: [0, 1.1, 0], rot: [Math.PI, 0, 0], dentro: g }); }
              if (nom === 'evaporar') { T.cilindro({ r: 0.7, h: 0.15, c: 'gris', metal: 0.6, en: [0, 0.9, 0], dentro: g }); T.cono({ r: 0.3, h: 0.6, c: 'oro', brillo: true, en: [0, 0.45, 0], dentro: g }); }
              T.etiqueta(nom, { obj: g, off: [0, 2.1, 0] });
              return [nom, g];
            });
            const vasoG = T.cilindro({ r: 0.9, h: 1.8, c: 'b1', opac: 0.14, en: [0, 0.95, 1.8], sombra: false });
            c.dib = () => {
              const m = c.mez;
              if (m.agua) c.pz('cilindro', { r: 0.84, h: 1.1, c: 'b', opac: 0.35, en: [0, 0.65, 1.8], sombra: false });
              if (m.aceite) c.pz('cilindro', { r: 0.84, h: 0.35, c: 'd', opac: 0.6, en: [0, 1.4, 1.8], sombra: false });
              if (m.arena) for (let k = 0; k < 12; k++) c.pz('esfera', { r: 0.1, c: 'c3', en: [-0.5 + rnd(k, 1), 0.14, 1.4 + 0.8 * rnd(k, 2)] });
              if (!m.agua) for (let k = 0; k < (m.arena ? 14 : 8); k++) c.pz('caja', { t: [0.13, 0.13, 0.13], c: k % 2 && m.arena ? 'c3' : 'blanco', en: [-0.4 + 0.8 * rnd(k, 3), 0.12, 1.5 + 0.6 * rnd(k, 4)] });
              c.et(c.salLimpia ? 'sal limpia en el plato' : c.arruinado ? 'sal revuelta con arena: toca el vaso' : `queda: ${[m.aceite && 'aceite', m.arena && 'arena', m.agua && 'agua con sal'].filter(Boolean).join(', ')}`, { en: [0, 3.2, 1.8], cls: 'grande' });
            };
            const usa = nom => {
              const m = c.mez;
              if (c.salLimpia || c.arruinado) { T.dice('Toca el vaso para empezar de nuevo.'); return; }
              if (nom === 'decantar') { if (!m.aceite) T.dice('Ya no hay capa de aceite que sacar.'); else { m.aceite = false; T.dice('El aceite flota: se separó por arriba.'); } }
              if (nom === 'filtrar') { if (m.aceite) T.dice('El aceite tapa el papel del filtro. Hay que sacarlo antes.'); else if (!m.arena) T.dice('Ya no hay granos que atrapar.'); else { m.arena = false; T.dice('El papel atrapó la arena. La sal disuelta pasó con el agua.'); } }
              if (nom === 'evaporar') {
                if (m.aceite) T.dice('Con el aceite encima no sirve evaporar todavía.');
                else if (m.arena) { m.agua = false; c.arruinado = true; T.dice('Se fue el agua, pero la sal quedó revuelta con la arena.'); }
                else { m.agua = false; c.salLimpia = true; T.dice('El agua se evaporó y la sal quedó sola en el plato.'); }
              }
              c.redib();
            };
            ests.forEach(([nom, g]) => T.toca(g, () => usa(nom)));
            T.toca(vasoG, () => { reinicia(); c.redib(); T.dice('Vaso lleno otra vez: aceite, arena, sal y agua.'); });
            c.redib(); T.camara([0, 6.5, 8.5], [0, 1, 0], 700);
          },
          meta: { cumple: c => c.salLimpia, bien: 'Primero el aceite (decantar), luego la arena (filtrar) y al final la sal disuelta (evaporar). Lo disuelto se deja para el final: si evaporas antes de filtrar, la sal queda revuelta con la arena.', resuelve(c) { c.mez = { aceite: false, arena: false, agua: false }; c.salLimpia = true; c.redib(); } },
        },
      },
      'icf-cn-materia-3': {
        7: {
          invita: 'En 100 g de agua de este vaso caben como mucho 24 g de un polvo. Echa polvo con el mando y mira qué se disuelve y qué se queda en el fondo. Déjalo justo en el límite.',
          pon(T, c) {
            c.s = 0;
            c.dib = () => {
              const dis = Math.min(c.s, 24), fondo = c.s - dis;
              c.mueve = vaso(c, 0, { disuelto: dis, fondo, porPunto: 1.5 });
              c.et(`${dis} g disueltos · ${fondo} g en el fondo`, { en: [0, 3.5, 0], cls: 'grande' });
              c.et(c.s < 24 ? 'insaturada: todavía cabe más' : c.s === 24 ? 'saturada: ya no cabe más' : 'saturada, con sobrante', { en: [0, 3.0, 0] });
            };
            c.mando({ nombre: 'Polvo', de: 0, a: 36, paso: 3, valor: 0, x: [-3, 3], c: 'blanco', texto: v => `${v} g`, al: v => { c.s = v; } });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.s === 24, bien: 'Con 24 g quedó saturada: ya no cabe más y no sobra nada. Con 30 g, 30 − 24 = 6 se quedarían en el fondo.', resuelve(c) { c.s = 24; c.redib(); } },
        },
        11: {
          invita: 'En el fondo quedan 6 g sin disolver. Toca la cuchara para agitar y después toca la llama para calentar. Mira con cuál de las dos desaparece lo del fondo.',
          pon(T, c) {
            c.agito = false; c.calento = false; c.rapido = false;
            const cuchara = T.grupo({ en: [-3, 1.6, 0] });
            T.cilindro({ r: 0.06, h: 2.2, c: 'gris', metal: 0.6, rot: [0, 0, 0.4], dentro: cuchara }); T.esfera({ r: 0.25, esc: [1, 0.4, 1.4], c: 'gris', en: [0.4, -1, 0], dentro: cuchara });
            T.etiqueta('agitar', { obj: cuchara, off: [0, 1.4, 0], cls: 'eje' });
            const llama = T.cono({ r: 0.5, h: 0.9, c: 'oro', brillo: true, en: [3, 0.5, 0] });
            T.etiqueta('calentar', { obj: llama, off: [0, 0.9, 0], cls: 'eje' });
            c.dib = () => {
              c.mueve = vaso(c, 0, { disuelto: 24, fondo: c.calento ? 0 : 6, porPunto: 1.5, rapido: c.rapido });
              c.et(c.calento ? '60 °C: cupo más y se disolvió todo' : c.rapido ? 'agitado: va más rápido, pero el fondo sigue' : '20 °C · 6 g en el fondo', { en: [0, 3.4, 0], cls: 'grande' });
            };
            T.toca(cuchara, () => {
              c.agito = true; c.rapido = true; c.redib();
              T.anima(cuchara, { rot: [0, Math.PI * 2, 0] }, 1200);
              T.dice(c.calento ? 'Agitar solo apura lo que ya cabe.' : 'Se mueve más rápido, pero los 6 g siguen en el fondo.');
            });
            T.toca(llama, () => { c.calento = true; c.redib(); T.dice('A 60 °C cabe más polvo: lo del fondo se disolvió.'); });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.agito && c.calento, bien: 'Agitar solo apuró: el fondo seguía ahí. Calentar sí hizo que cupiera más y se disolvió todo. Más rápido no es lo mismo que más.', resuelve(c) { c.agito = c.calento = true; c.redib(); } },
        },
        19: {
          invita: 'El vaso tiene 64 g disueltos a 40 °C, justo lo que cabe. Mueve el mando para enfriarlo y mira la curva y lo que aparece en el fondo. ¿Cuánto sale?',
          pon(T, c) {
            const MAX = { 20: 32, 30: 48, 40: 64, 50: 87, 60: 110 };
            c.temp = 40;
            c.dib = () => {
              const max = MAX[c.temp], dis = Math.min(64, max), cri = 64 - dis;
              const gx = T_ => -4.6 + (T_ - 20) / 40 * 3.2, gy = g => 0.5 + g / 110 * 2.8;
              c.tz('linea', [[-4.8, 0.5, -1], [-1.2, 0.5, -1]], { r: 0.02, c: 'gris' });
              c.tz('linea', [[-4.8, 0.5, -1], [-4.8, 3.5, -1]], { r: 0.02, c: 'gris' });
              c.tz('tubo', Object.entries(MAX).map(([t, g]) => [gx(+t), gy(g), -1]), { r: 0.04, c: 'b', tension: 0.3 });
              c.pz('esfera', { r: 0.14, c: 'd', brillo: true, en: [gx(c.temp), gy(max), -1] });
              c.et('máximo que cabe', { en: [-3, 3.8, -1], cls: 'eje' });
              c.mueve = vaso(c, 2.2, { disuelto: dis, fondo: cri, porPunto: 4 });
              c.et(`a ${c.temp} °C caben ${max} g`, { en: [2.2, 3.6, 0], cls: 'grande' });
              c.et(cri ? `cristales: 64 − ${max} = ${cri} g` : 'todo disuelto', { en: [2.2, 3.1, 0] });
            };
            c.mando({ nombre: 'Temperatura', de: 20, a: 60, paso: 10, valor: 40, x: [-3, 3], c: 'oro', texto: v => `${v} °C`, al: v => { c.temp = v; } });
            c.redib(); T.camara([-0.8, 5.5, 8.5], [-0.8, 1.6, 0], 700);
          },
          meta: { cumple: c => c.temp === 20, bien: 'A 20 °C solo caben 32 g: los otros 64 − 32 = 32 g salen como cristales. Al enfriar una solución saturada, lo que ya no cabe se separa.', resuelve(c) { c.temp = 20; c.redib(); } },
        },
        23: {
          invita: 'Echaste 130 g de polvo, y en cada 100 g de agua caben solo 60 g. Mueve el mando del agua y busca con cuánta agua se disuelve todo el polvo.',
          pon(T, c) {
            c.agua = 100;
            c.dib = () => {
              const max = 0.6 * c.agua, dis = Math.min(130, max), fondo = 130 - dis;
              c.mueve = vaso(c, 0, { disuelto: dis, fondo, porPunto: 6, alto: 0.7 + c.agua / 100 * 0.8, r: 1.3 });
              c.et(`${c.agua} g de agua: caben ${max} g`, { en: [0, 3.6, 0], cls: 'grande' });
              c.et(fondo ? `quedan ${fondo} g en el fondo` : `se disuelve todo y aún caben ${max - 130} g`, { en: [0, 3.1, 0] });
            };
            c.mando({ nombre: 'Agua', de: 100, a: 300, paso: 100, valor: 100, x: [-3, 3], c: 'b', texto: v => `${v} g`, al: v => { c.agua = v; } });
            c.redib(); T.camara([0, 5, 7.5], [0, 1.4, 0], 700);
          },
          meta: { cumple: c => c.agua === 300, bien: 'Con 300 g de agua, tres veces 100, caben 3 × 60 = 180 g: los 130 g se disuelven y todavía caben 50 más. El máximo depende de la cantidad de agua.', resuelve(c) { c.agua = 300; c.redib(); } },
        },
      },
    },
  };
})();
