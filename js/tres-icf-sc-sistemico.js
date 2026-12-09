// Maqueta 3D del mundo «Problemas complejos» (Sociales y Ciudadanas del Preicfes; spec 2026-12-09-clase-3d-narrada).
// Lección 1: fichas de dominó (causa y consecuencia), una fogata con leña acumulada (detonante y fondo) y dos pueblos con su
// recibo del agua (juntas no es por). Lección 2: un proyecto que se gira para ver sus caras y una acera con puestos de
// venta y dos barras que chocan. Lección 3: un globo que se aprieta, ratas en la calle y en jaulas, y dos contadores de un
// cruce peligroso. Lo de cada acto se crea en `pon` y se quita solo al terminar.
(() => {
  const persona = (T, en, c, dentro) => {
    const g = T.grupo({ en, dentro });
    T.cilindro({ r: 0.16, r2: 0.2, h: 0.5, c, en: [0, 0.25, 0], dentro: g });
    T.esfera({ r: 0.15, c: 'a1', en: [0, 0.64, 0], dentro: g });
    return g;
  };
  // Dos barras que se leen juntas (de 0 a 100): devuelve una función que las pinta.
  const barras = (T, x0, nombres, cols) => {
    const bs = nombres.map((n, k) => {
      const b = T.caja({ t: [0.9, 1, 0.9], c: cols[k], en: [x0 + k * 1.3, 0.5, 1.4], redondo: 0.1 });
      T.etiqueta(n, { en: [x0 + k * 1.3, 0.1, 2.2], cls: 'num' });
      b.userData.v = T.etiqueta('', { obj: b, off: [0, 0.2, 0.6] });
      return b;
    });
    return vals => vals.forEach((v, k) => { const h = Math.max(0.05, v / 100 * 3); T.anima(bs[k], { esc: [1, h, 1], en: [bs[k].position.x, h / 2, 1.4] }, 350); bs[k].userData.v.texto(`${Math.round(v)} %`); });
  };

  TRES.escenas['icf-sc-sistemico'] = {
    titulo: 'Causas, dimensiones e intervenciones en 3D: arrastra para girar, toca las piezas y mueve los mandos',
    camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
    orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { cayo: false, fondo: 0, fuego: '', comparo: false, caras: {}, puestos: 20, aprieto: 0, mes: 0, elegido: '' };
      T.caja({ t: [10.4, 0.3, 5.6], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-sc-sistemico-1': {
        0: {
          invita: 'Toca la primera ficha de dominó y mira qué pasa con las demás. Fíjate cuál fue la causa y cuál la última consecuencia.',
          pon(T, c) {
            c.cayo = false;
            const fichas = [0, 1, 2, 3, 4, 5].map(k => T.caja({ t: [0.22, 1.3, 0.8], c: k ? 'a' : 'd', en: [-3.5 + k * 1.2, 0.65, 0], redondo: 0.2 }));
            T.etiqueta('la fábrica bota residuos al río', { obj: fichas[0], off: [0, 1.1, 0] });
            T.etiqueta('desaparecen los peces', { obj: fichas[5], off: [0, 1.1, 0] });
            const rio = T.tubo([[-4.8, 0.03, 1.6], [0, 0.03, 1.3], [4.8, 0.03, 1.7]], { r: 0.2, c: 'b' });
            T.toca(fichas[0], () => {
              if (c.cayo) return; c.cayo = true;
              fichas.forEach((f, k) => setTimeout(() => T.anima(f, { rot: [0, 0, -1.2], en: [f.position.x + 0.45, 0.4, 0] }, 380), k * 320));
              setTimeout(() => { T.color(rio, 'gris'); T.dice('Una ficha tumba a la siguiente: de la causa a la consecuencia, siempre en orden.'); }, 6 * 320);
            });
            T.camara([0, 4.5, 8], [0, 0.8, 0.3], 700);
          },
          meta: { cumple: c => c.cayo, bien: 'Botar residuos al río es la causa; que desaparezcan los peces, la consecuencia. Van en orden, como fichas de dominó.', resuelve(c) { c.cayo = true; } },
        },
        2: {
          invita: 'Toca el fósforo con la leña que hay. Luego suma leña con el mando y vuelve a tocarlo. ¿Qué hace grande el fuego: la chispa o lo que se venía juntando?',
          pon(T, c) {
            c.fondo = 0; c.fuego = '';
            const nombres = ['un año sin alumbrado', 'tres robos en el mes', 'nadie respondía las cartas'];
            const lenos = nombres.map((n, k) => {
              const l = T.cilindro({ r: 0.18, h: 2, c: 'n1', en: [-0.2 + k * 0.2, 0.2 + k * 0.3, 0], rot: [0, k * 1.1, Math.PI / 2] });
              l.userData.e = T.etiqueta(n, { obj: l, off: [2.2, 0.1, 0], cls: 'num' });
              return l;
            });
            const llama = T.cono({ r: 0.6, h: 1.6, c: 'oro', en: [0, 0.8, 0], brillo: 'oro', esc: 0.01 });
            const fosforo = T.grupo({ en: [3, 0, 1] });
            T.cilindro({ r: 0.05, h: 0.9, c: 'blanco', en: [0, 0.45, 0], dentro: fosforo });
            T.esfera({ r: 0.1, c: 'bad', en: [0, 0.95, 0], dentro: fosforo });
            T.etiqueta('el bombillo que se fundió', { obj: fosforo, off: [0, 1.3, 0] });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.2, 2] });
            const lee = T.etiqueta('', { en: [0, 3.2, -0.8], cls: 'grande' });
            c.pintaL = () => {
              lenos.forEach((l, k) => { T.ver(l, k < c.fondo); l.userData.e.ver(k < c.fondo); });
              if (c.fuego) { const e = c.fondo === 3 ? 1.3 : c.fondo ? 0.3 + c.fondo * 0.25 : 0.12; T.anima(llama, { esc: e }, 600, { resorte: true }); }
              lee.texto(c.fuego ? (c.fondo === 3 ? 'protesta grande: el fondo venía preparándola' : c.fondo ? 'algo de fuego: falta leña acumulada' : 'la chispa sola se apaga') : `leña acumulada: ${c.fondo} de 3`);
            };
            T.toca(fosforo, () => { c.fuego = c.fondo === 3 ? 'grande' : 'chico'; T.anima(fosforo, { en: [0.4, 0.3, 0.4] }, 500).then?.(() => T.anima(fosforo, { en: [3, 0, 1] }, 600)); c.pintaL(); });
            T.camara([0, 4.5, 8], [0, 1, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Leña acumulada', texto: v => `${v}`, mapa: v => -3 + v * 0.6, al: v => { c.fondo = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.fuego === 'grande', bien: 'El bombillo fundido fue solo el detonante. Lo que hizo grande la protesta fue lo de fondo: un año a oscuras, los robos y que nadie respondiera.', resuelve(c) { c.fondo = 3; c.fuego = 'grande'; c.pintaL?.(); } },
        },
        6: {
          invita: 'En este pueblo llegó una familia nueva el mismo mes en que subió el agua. Toca el pueblo de al lado, donde no llegó nadie, y compara su recibo del agua.',
          pon(T, c) {
            c.comparo = false;
            const pueblo = (x, nombre) => {
              const g = T.grupo({ en: [x, 0, -0.4] });
              T.caja({ t: [3, 0.15, 2.4], c: 'c3', en: [0, 0.08, 0], dentro: g, redondo: 0.2 });
              [[-0.8, -0.4], [0.2, -0.6], [0.8, 0.4]].forEach(([a, b]) => { T.caja({ t: [0.5, 0.4, 0.5], c: 'a1', en: [a, 0.35, b], dentro: g }); T.cono({ r: 0.42, h: 0.35, c: 'n1', en: [a, 0.72, b], dentro: g }); });
              T.etiqueta(nombre, { obj: g, off: [0, 0.3, 1.6], cls: 'num' });
              return g;
            };
            pueblo(-2.4, 'este pueblo'); const b = pueblo(2.4, 'pueblo vecino');
            const fam = persona(T, [-1.6, 0.15, 0.3], 'd');
            T.etiqueta('familia nueva', { obj: fam, off: [0, 1.1, 0] });
            const recibo = (x, txt) => { const r = T.caja({ t: [1, 0.06, 1.3], c: 'blanco', en: [x, 1.8, -0.4], rot: [0.9, 0, 0] }); T.etiqueta(txt, { obj: r, off: [0, 0.7, 0] }); return r; };
            recibo(-2.4, 'agua: sube');
            const tapa = T.caja({ t: [1.1, 0.1, 1.4], c: 'n1', en: [2.4, 1.8, -0.4], rot: [0.9, 0, 0] });
            T.etiqueta('¿y aquí?', { obj: tapa, off: [0, 0.7, 0] });
            T.toca(b, () => {
              if (c.comparo) return; c.comparo = true; T.quita(tapa);
              recibo(2.4, 'agua: también sube');
              T.dice('Aquí no llegó nadie y el agua subió igual. Ese mes subió en todo el país.');
            });
            T.camara([0, 5, 8], [0, 0.9, -0.3], 700);
          },
          meta: { cumple: c => c.comparo, bien: 'En el pueblo vecino el agua también subió: la familia no es la causa. Que dos cosas pasen juntas no prueba que una cause la otra.', resuelve(c) { c.comparo = true; } },
        },
      },
      'icf-sc-sistemico-2': {
        2: {
          invita: 'Una cantera llega al pueblo. Toca la maqueta para girarla y mira cada cara: ¿qué toca este proyecto además del dinero?',
          pon(T, c) {
            c.caras = {};
            const cubo = T.grupo({ en: [0, 1.3, 0] });
            T.caja({ t: [2.2, 2.2, 2.2], c: 'n1', dentro: cubo, redondo: 0.08 });
            const caras = [['económica', 'da empleo a cien personas', 'd'], ['ambiental', 'seca un humedal', 'c'], ['cultural', 'tapa un camino sagrado', 'b'], ['legal', 'le falta un permiso', 'a']];
            caras.forEach(([n, , col], k) => {
              const ang = k * Math.PI / 2;   // la cara k mira hacia afuera; al girar el cubo k cuartos de vuelta, queda al frente
              const p = T.caja({ t: [1.6, 1.6, 0.06], c: col, en: [Math.sin(ang) * 1.12, 0, Math.cos(ang) * 1.12], rot: [0, ang, 0], dentro: cubo });
              T.etiqueta(n, { obj: p, off: [0, 1, 0], cls: 'num' });
            });
            const lee = T.etiqueta('', { en: [0, 3.4, 0], cls: 'grande' });
            let giro = 0;
            const muestra = () => { const k = ((giro % 4) + 4) % 4, [n, que] = caras[k]; c.caras[k] = true; lee.texto(`${n}: ${que}`); };
            T.toca(cubo, () => { giro++; T.anima(cubo, { rot: [0, -giro * Math.PI / 2, 0] }, 600, { resorte: true }); muestra(); });
            muestra();
            T.camara([0, 4, 7.5], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => Object.keys(c.caras).length === 4, bien: 'Empleo (económica), un humedal (ambiental), un camino sagrado (cultural) y un permiso (legal): un mismo proyecto tiene varias dimensiones a la vez.', resuelve(c) { c.caras = { 0: 1, 1: 1, 2: 1, 3: 1 }; } },
        },
        4: {
          invita: 'Veinte familias venden en la acera. Quita puestos con el mando hasta dejarla libre y mira las dos barras: ¿mejoran las dos a la vez?',
          pon(T, c) {
            c.puestos = 20;
            T.caja({ t: [8, 0.12, 1.4], c: 'gris', en: [-0.8, 0.06, -1.4] });
            const puestos = Array.from({ length: 20 }, (_, k) => T.caja({ t: [0.32, 0.4, 0.5], c: k % 2 ? 'b' : 'c', en: [-4.4 + k * 0.38, 0.32, -1.6], redondo: 0.2 }));
            const gente = [0, 1, 2].map(k => persona(T, [-3 + k * 2.4, 0.12, -1.1], 'a1'));
            const pinta = barras(T, 2.4, ['espacio para caminar', 'familias con ingreso'], ['a', 'd']);
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-2, 0.2, 1.6] });
            c.pintaL = () => {
              puestos.forEach((p, k) => T.ver(p, k < c.puestos));
              gente.forEach((g, k) => T.anima(g, { en: [-3 + k * 2.4 + (20 - c.puestos) * 0.04, 0.12, -1.1] }, 300));
              pinta([100 - 4 * c.puestos, 5 * c.puestos]);
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 20, nombre: 'Puestos en la acera', texto: v => `${v}`, mapa: v => -4 + v * 0.15, al: v => { c.puestos = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.puestos === 0, bien: 'Con la acera libre se camina mejor, pero las veinte familias pierden su ingreso: mejorar una dimensión empeoró otra. Eso es un choque.', resuelve(c) { c.puestos = 0; c.pintaL?.(); } },
        },
        6: {
          invita: 'Ninguna de las dos barras puede quedar por debajo de la mitad. Mueve el mando de los puestos por turnos y busca un arreglo que sostenga a los dos lados.',
          pon(T, c) {
            c.puestos = 0;
            T.caja({ t: [8, 0.12, 1.4], c: 'gris', en: [-0.8, 0.06, -1.4] });
            const franja = T.caja({ t: [8, 0.02, 0.5], c: 'a1', en: [-0.8, 0.13, -0.95], sombra: false });
            T.etiqueta('franja libre para caminar', { obj: franja, off: [-2.8, 0.2, 0.4], cls: 'num' });
            const puestos = Array.from({ length: 20 }, (_, k) => T.caja({ t: [0.32, 0.4, 0.5], c: k % 2 ? 'b' : 'c', en: [-4.4 + k * 0.38, 0.32, -1.7], redondo: 0.2 }));
            const pinta = barras(T, 2.4, ['espacio para caminar', 'familias con ingreso'], ['a', 'd']);
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.2, 1.6] });
            const lee = T.etiqueta('', { en: [0, 3.6, -0.6], cls: 'grande' });
            c.pintaL = () => {
              puestos.forEach((p, k) => T.ver(p, k < c.puestos));
              const cam = 100 - 4 * c.puestos, ing = 5 * c.puestos;
              pinta([cam, ing]);
              lee.texto(cam >= 50 && ing >= 50 ? 'los dos lados ceden un poco y se sostienen' : 'un lado queda por debajo de la mitad');
            };
            T.camara([0, 5.5, 8], [0, 0.6, 0], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 20, paso: 5, valor: 0, nombre: 'Puestos por turno', texto: v => `${v}`, mapa: v => -4 + v * 0.15, al: v => { c.puestos = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.puestos === 10, bien: 'Con diez puestos por turno y una franja libre se camina y la mitad de las familias vende cada día: nadie gana todo, pero la salida se sostiene.', resuelve(c) { c.puestos = 10; c.pintaL?.(); } },
        },
      },
      'icf-sc-sistemico-3': {
        0: {
          invita: 'Aprieta el globo con el mando, poco a poco. Mira el otro lado: lo que hundes por una parte, ¿desaparece o sale por otra?',
          pon(T, c) {
            c.aprieto = 0;
            const globo = T.esfera({ r: 1.2, c: 'b', en: [0, 1.4, 0] });
            const mano = T.caja({ t: [0.5, 1.2, 1], c: 'a1', en: [-2, 1.4, 0], redondo: 0.4 });
            T.etiqueta('la medida', { obj: mano, off: [0, 1, 0] });
            const lee = T.etiqueta('', { en: [0, 3.5, 0], cls: 'grande' });
            c.pintaL = () => {
              const k = c.aprieto / 3;
              T.anima(globo, { esc: [1 - 0.3 * k, 1 + 0.2 * k, 1 + 0.2 * k], en: [0.45 * k, 1.4, 0] }, 400, { resorte: true });
              lee.texto(k ? (k === 1 ? 'se hundió de un lado y salió por el otro' : 'el lado de la derecha empieza a crecer') : 'globo quieto');
            };
            T.camara([0, 4, 7], [0, 1.3, 0], 700);
            T.arrastra(mano, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Apretar', texto: v => `${v} de 3`, mapa: v => -2 + v * 0.3, al: v => { c.aprieto = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.aprieto === 3, bien: 'Lo que hundes por un lado sale por otro. Así pasa con una intervención: tiene una meta, pero la gente se acomoda y el efecto aparece en otra parte.', resuelve(c) { c.aprieto = 3; c.pintaL?.(); } },
        },
        2: {
          invita: 'La alcaldía paga por cada rata muerta. Mueve el mando de los meses y cuenta las ratas de la calle y las de las jaulas. ¿Qué hizo alguien para cobrar?',
          pon(T, c) {
            c.mes = 0;
            const calle = [12, 8, 5, 6, 8], jaula = [0, 0, 6, 14, 22];
            const jaulaG = T.grupo({ en: [3, 0, -0.6] });
            T.caja({ t: [2.4, 1.2, 1.6], c: 'gris', en: [0, 0.6, 0], dentro: jaulaG, opac: 0.25 });
            T.etiqueta('criadero', { obj: jaulaG, off: [0, 1.6, 0] });
            // 12 ratas posibles en la calle y 22 en el criadero; las que no están se esconden bajo la mesa
            const fuera = [0, -5, 0];
            const meta = Array.from({ length: 34 }, () => fuera);
            T.particulas(34, { r: 0.13, c: 'n1', mueve: (q, t, k) => q.set(...meta[k]) });
            const lee = T.etiqueta('', { en: [0, 3, -0.6], cls: 'grande' });
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.2, 2] });
            c.pintaL = () => {
              const enCalle = calle[c.mes], enJaula = jaula[c.mes];
              for (let k = 0; k < 12; k++) meta[k] = k < enCalle ? [-4 + (k % 6) * 0.7, 0.15, -0.6 + Math.floor(k / 6) * 0.8] : fuera;
              for (let j = 0; j < 22; j++) meta[12 + j] = j < enJaula ? [2.1 + (j % 6) * 0.36, 0.15 + Math.floor(j / 6) * 0.26, -1.2 + (j % 3) * 0.3] : fuera;
              lee.texto(`mes ${c.mes} · en la calle ${enCalle} · criadas ${enJaula} · total ${enCalle + enJaula}`);
            };
            T.camara([0, 6, 7.5], [0, 0.4, -0.3], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Meses', texto: v => `mes ${v}`, mapa: v => -3 + v * 0.8, al: v => { c.mes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.mes === 4, bien: 'Al comienzo bajan las ratas de la calle: efecto buscado. Luego alguien las cría para cobrar y al final hay más ratas que al principio: un efecto no buscado.', resuelve(c) { c.mes = 4; c.pintaL?.(); } },
        },
        6: {
          invita: 'Pusieron cámaras con multas para tener menos accidentes en este cruce. Mueve los meses y luego toca el contador que de verdad te dice si la medida funciona.',
          pon(T, c) {
            c.elegido = ''; c.mes = 0;
            T.caja({ t: [10, 0.04, 1.2], c: 'gris', en: [0, 0.03, 0.4], sombra: false });
            T.caja({ t: [1.2, 0.04, 5], c: 'gris', en: [0, 0.035, 0], sombra: false });
            const cam = T.caja({ t: [0.4, 0.3, 0.3], c: 'n1', en: [1, 1.6, -0.6] });
            T.cilindro({ r: 0.04, h: 1.5, c: 'gris', en: [1, 0.75, -0.6] });
            T.etiqueta('cámara', { obj: cam, off: [0, 0.4, 0] });
            const multas = [0, 40, 75, 110], heridos = [12, 11, 6, 4];
            const cont = [['multas puestas', 'a', -3.4], ['personas heridas', 'c', 3.4]].map(([n, col, x]) => {
              const b = T.caja({ t: [1.6, 1, 0.5], c: col, en: [x, 0.5, -1.6], redondo: 0.15 });
              T.etiqueta(n, { obj: b, off: [0, 0.8, 0] });
              b.userData.v = T.etiqueta('', { obj: b, off: [0, 0, 0.35], cls: 'grande' });
              return b;
            });
            c.pintaL = () => { cont[0].userData.v.texto(String(multas[c.mes])); cont[1].userData.v.texto(String(heridos[c.mes])); };
            cont.forEach((b, k) => T.toca(b, () => {
              c.elegido = k ? 'heridos' : 'multas';
              T.color(b, k ? 'ok' : 'bad');
              T.dice(k ? 'Ese mide la meta: menos accidentes, menos heridos.' : 'Las multas dicen cuánto se castigó, no si hubo menos accidentes.');
            }));
            const mando = T.esfera({ r: 0.2, c: 'blanco', en: [-1.5, 0.2, 2.3] });
            T.camara([0, 6.5, 7.5], [0, 0.4, -0.4], 700);
            T.arrastra(mando, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Meses', texto: v => `mes ${v}`, mapa: v => -1.5 + v, al: v => { c.mes = v; c.pintaL(); } });
            c.pintaL();
          },
          meta: { cumple: c => c.elegido === 'heridos', bien: 'Contar heridos se acerca a la meta; contar multas solo mide cuánto se castigó. Mide lo que importa, no lo más fácil, y decide antes cuándo corregir.', resuelve(c) { c.elegido = 'heridos'; } },
        },
      },
    },
  };
})();
