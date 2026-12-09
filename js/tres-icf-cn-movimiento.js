// Maqueta 3D del mundo «Movimiento y Fuerzas» (Ciencias del Preicfes; spec 2026-12-09-clase-3d-narrada). Tres montajes:
// una pista con metros y un carrito que deja una marca cada segundo (velocidad y aceleración), una mesa con carritos,
// pesas de 1 kg y flechas de fuerza (fuerza neta, F = m · a, acción y reacción) y un tubo sin aire con dos bolas junto a un
// dinamómetro (caída libre, masa y peso). Cada acto va antes de un paso de la explicación y muestra uno solo.
TRES.escenas['icf-cn-movimiento'] = {
  titulo: 'Pista, carritos, fuerzas y caída en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7, 9.5], mira: [0, 0.6, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { modo: 'v', v: 2, a: 2, t: 0, tFin: 5, anima: false, verMarcas: false,
      der: 60, izq: 0, m: 2, pares: false, empujo: 0, tc: 0, t0: null, sueltas: 0, luna: 0 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const mesa = (g, fondo) => T.caja({ t: [10.4, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro: g, redondo: 0.06, rugoso: 0.9 });
    // Un carrito: cuerpo redondeado y cuatro ruedas (el eje de cada rueda va a lo largo de z).
    const carro = (g, col) => {
      const k = T.grupo({ dentro: g });
      T.caja({ t: [0.8, 0.34, 0.52], c: col, en: [0, 0.4, 0], dentro: k, redondo: 0.25 });
      [[-0.25, -0.28], [0.25, -0.28], [-0.25, 0.28], [0.25, 0.28]].forEach(([x, z]) => T.cilindro({ r: 0.13, h: 0.08, c: 'n1', en: [x, 0.14, z], rot: [Math.PI / 2, 0, 0], dentro: k }));
      return k;
    };

    // --- pista: 30 m a lo largo de la mesa (1 m = 0.3 de escena) ---
    const pista = c.pista = T.grupo();
    mesa(pista, 3);
    const X = p => -4.5 + Math.min(30, Math.max(0, p)) * 0.3;
    [-0.35, 0.35].forEach(z => T.linea([[-4.6, 0.02, z], [4.6, 0.02, z]], { c: 'gris', dentro: pista }));
    for (let p = 0; p <= 30; p += 5) T.caja({ t: [0.04, 0.03, p % 10 ? 0.5 : 1], c: p % 10 ? 'gris' : 'blanco', en: [X(p), 0.02, 0], dentro: pista, sombra: false });
    [0, 10, 20, 30].forEach(p => T.etiqueta(`${p} m`, { obj: ancla(pista, [X(p), 0, 0.95]), cls: 'num' }));
    c.carro = carro(pista, 'a');
    // marcas de estroboscopio: dónde estaba el carrito en cada segundo entero
    c.estrobo = Array.from({ length: 7 }, () => T.caja({ t: [0.06, 0.55, 0.75], c: 'b', opac: 0.45, en: [0, 0.28, 0], dentro: pista, sombra: false }));
    c.lee = T.etiqueta('', { obj: c.carro, off: [0, 1.25, 0], cls: 'grande' });
    c.p = t => (c.modo === 'v' ? c.v * t : c.a * t * t / 2);
    const saltos = () => [1, 2, 3, 4].map(k => +(c.p(k) - c.p(k - 1)).toFixed(1)).join(', ');

    // --- fuerzas: un carrito con pesas de 1 kg y flechas; otro carrito para acción y reacción ---
    const fz = c.fz = T.grupo();
    mesa(fz, 3);
    c.cA = carro(fz, 'a'); c.cB = carro(fz, 'c');
    c.pesas = Array.from({ length: 6 }, (_, k) => T.caja({ t: [0.3, 0.16, 0.38], c: 'gris', en: [k % 2 ? 0.17 : -0.17, 0.66 + Math.floor(k / 2) * 0.18, 0], dentro: c.cA, redondo: 0.2 }));
    c.eDer = T.etiqueta('', { obj: ancla(c.cA, [1.5, 0.95, 0]), cls: 'num' });
    c.eIzq = T.etiqueta('', { obj: ancla(c.cA, [-1.5, 0.95, 0]), cls: 'num' });
    c.eNeta = T.etiqueta('', { obj: ancla(c.cA, [0, 2.25, 0]), cls: 'grande' });
    c.eB = T.etiqueta('', { obj: ancla(c.cB, [0.9, 1.1, 0]), cls: 'num' });
    c.fl = [];

    // --- caída: tubo sin aire (80 m de alto) con dos bolas, botón para soltar, y un dinamómetro con una roca ---
    const cd = c.cd = T.grupo();
    mesa(cd, 4);
    const ARR = 3.8, yDe = d => ARR - Math.min(80, d) / 80 * 3.4;   // altura en la escena según los metros caídos
    T.cilindro({ r: 0.95, h: 4.1, c: 'b1', opac: 0.16, en: [-2.4, 2.1, 0], dentro: cd, sombra: false });
    [0.08, 4.2].forEach(y => T.cilindro({ r: 1.05, h: 0.14, c: 'gris', en: [-2.4, y, 0], dentro: cd }));
    for (let k = 0; k <= 4; k++) T.caja({ t: [0.3, 0.03, 0.03], c: 'blanco', en: [-1.35, yDe(5 * k * k), 0], dentro: cd, sombra: false });
    T.etiqueta('una raya por segundo', { obj: ancla(cd, [-0.3, 2.2, 0]), cls: 'eje' });
    T.etiqueta('sin aire', { obj: ancla(cd, [-2.4, 4.75, 0]) });
    c.bolas = [T.esfera({ r: 0.22, c: 'b', en: [-2.75, ARR, 0], dentro: cd }), T.esfera({ r: 0.38, c: 'a', en: [-2.0, ARR, 0], dentro: cd })];
    c.eBolas = [T.etiqueta('1 kg', { obj: c.bolas[0], off: [-0.55, 0, 0], cls: 'num' }), T.etiqueta('5 kg', { obj: c.bolas[1], off: [0.7, 0, 0], cls: 'num' })];
    c.boton = T.cilindro({ r: 0.35, h: 0.2, c: 'd', en: [-0.6, 0.12, 1.4], dentro: cd });
    T.etiqueta('soltar', { obj: c.boton, off: [0, 0.5, 0] });
    c.eVel = T.etiqueta('', { obj: ancla(cd, [-2.4, 5.3, 0]), cls: 'grande' });
    // dinamómetro: soporte, resorte (hélice de largo 1 que se estira con la escala) y roca de 6 kg
    const din = c.din = T.grupo({ dentro: cd });
    T.caja({ t: [0.2, 4.6, 0.2], c: 'gris', en: [3.7, 2.3, 0], dentro: din });
    T.caja({ t: [1.5, 0.16, 0.2], c: 'gris', en: [3.05, 4.55, 0], dentro: din });
    c.resorte = T.grupo({ en: [2.4, 4.5, 0], dentro: din });
    const helice = []; for (let k = 0; k <= 160; k++) { const u = k / 160; helice.push([0.22 * Math.cos(u * 20 * Math.PI), -u, 0.22 * Math.sin(u * 20 * Math.PI)]); }
    T.tubo(helice, { r: 0.03, c: 'blanco', dentro: c.resorte, seg: 320 });
    c.roca = T.caja({ t: [0.8, 0.6, 0.6], c: 'n1', en: [2.4, 2, 0], dentro: din, redondo: 0.45 });
    T.etiqueta('6 kg', { obj: c.roca, off: [0, 0, 0.5], cls: 'num' });
    c.ePeso = T.etiqueta('', { obj: ancla(din, [1.3, 3.4, 0]), cls: 'grande' });
    T.esfera({ r: 0.32, c: 'c', en: [1.6, 0.35, 1.6], dentro: din, etq: 'Tierra', etqOff: [0, 0.6, 0] });
    T.esfera({ r: 0.22, c: 'gris', en: [3.2, 0.25, 1.6], dentro: din, etq: 'Luna', etqOff: [0, 0.5, 0] });
    c.perilla = T.esfera({ r: 0.16, c: 'blanco', en: [1.6, 0.95, 1.6], dentro: din });

    function pinta() {
      // pista
      c.carro.position.x = X(c.p(c.t));
      c.estrobo.forEach((m, k) => { const ve = c.verMarcas && k <= c.tFin; T.ver(m, ve); if (ve) m.position.x = X(c.p(k)); });
      c.lee.texto(c.verMarcas
        ? (c.modo === 'v' ? `${c.v} m/s · en ${c.tFin} s llega a ${c.p(c.tFin)} m` : `saltos: ${saltos()} m`)
        : `$t = ${c.t}$ s · $x = ${+c.p(c.t).toFixed(1)}$ m`);
      // fuerzas
      c.fl.forEach(f => T.quita(f)); c.fl = [];
      const L = F => F / 25;
      c.pesas.forEach((p, k) => T.ver(p, !c.pares && k < c.m));
      T.ver(c.cB, c.pares);
      if (c.pares) {
        c.eDer.texto(''); c.eIzq.texto('');
        if (c.empujo) {
          c.fl.push(T.flecha([-0.45, 0.4, 0], [-0.45 + 1.4, 0.4, 0], { c: 'b', dentro: c.cB }));
          c.fl.push(T.flecha([0.45, 0.4, 0], [0.45 - 1.4, 0.4, 0], { c: 'c', dentro: c.cA }));
          c.eNeta.texto('B empuja a A: 35 N'); c.eB.texto('A empuja a B: 35 N');
        } else { c.eNeta.texto(''); c.eB.texto(''); }
      } else {
        const N = c.der - c.izq, a = +(N / c.m).toFixed(2);
        c.fl.push(T.flecha([0.45, 0.4, 0], [0.45 + L(c.der), 0.4, 0], { c: 'b', dentro: c.cA }));
        if (c.izq) c.fl.push(T.flecha([-0.45, 0.4, 0], [-0.45 - L(c.izq), 0.4, 0], { c: 'c', dentro: c.cA }));
        if (N) c.fl.push(T.flecha([0, 1.7, 0], [Math.sign(N) * Math.max(0.3, L(Math.abs(N))), 1.7, 0], { c: 'd', r: 0.08, dentro: c.cA }));
        c.eDer.texto(`${c.der} N`); c.eIzq.texto(c.izq ? `${c.izq} N` : '');
        c.eNeta.texto(`neta ${Math.abs(N)} N · ${c.m} kg · $a = ${a}$ m/s²`); c.eB.texto('');
      }
      // caída
      if (c.t0 == null) { c.bolas.forEach(b => { b.position.y = yDe(5 * c.tc * c.tc); }); c.eVel.texto(`$t = ${c.tc}$ s · $v = ${10 * c.tc}$ m/s`); }
      const g = c.luna ? 10 / 6 : 10, P = 6 * g, Lr = 0.7 + P / 60 * 1.7;
      c.resorte.scale.y = Lr; c.roca.position.y = 4.5 - Lr - 0.32;
      c.ePeso.texto(`${+P.toFixed(1)} N`);
    }
    c.pinta = pinta;
    c.muestra = cual => { T.ver(pista, cual === 'pista'); T.ver(fz, cual === 'fz'); T.ver(cd, cual === 'cd'); };
    c.suelta = () => { c.t0 = c.ahora || 0; c.sueltas++; T.dice('Las dos bolas salen juntas.'); };

    // Movimiento: el carrito de la pista recorre el viaje una y otra vez; el de fuerzas acelera según la neta; las bolas caen.
    let antes = 0, reloj = 0;
    T.cada(t => {
      const dt = Math.min(0.05, t - antes || 0); antes = t; c.ahora = t;
      if (c.anima) { reloj = (reloj + dt * 0.8) % (c.tFin + 2); c.t = Math.min(c.tFin, reloj); c.carro.position.x = X(c.p(c.t)); }
      if (!c.pares) { const N = c.der - c.izq, tau = (t * 0.8) % 3; c.cA.position.x = Math.max(-3.6, Math.min(3.6, -0.5 + Math.sign(N) * 0.5 * Math.abs(N / c.m) * tau * tau * 0.06)); }
      if (c.t0 != null) {
        const tau = Math.min(4, (t - c.t0) * 0.9), y = yDe(5 * tau * tau);
        c.bolas.forEach(b => { b.position.y = y; });
        c.eVel.texto(`$t = ${tau.toFixed(1)}$ s · $v = ${(10 * tau).toFixed(0)}$ m/s`);
      }
    });
    pinta();
    return c;
  },
  actos: {
    'icf-cn-movimiento-1': {
      3: {
        invita: 'Este carrito avanza parejo por la pista. Arrastra el cronómetro con el mando hasta el segundo 10 y lee dónde está el carrito.',
        pon(T, c) {
          c.muestra('pista'); Object.assign(c, { modo: 'v', v: 2, t: 0, anima: false, verMarcas: false, tFin: -1 }); c.pinta();
          T.camara([0, 6.5, 8.5], [0, 0.6, 0], 700);
          const reloj = T.cilindro({ r: 0.28, h: 0.14, c: 'blanco', en: [-4.5, 0.1, 1.6] });
          T.etiqueta('cronómetro', { obj: reloj, off: [0, 0.5, 0] });
          T.arrastra(reloj, { eje: 'x', de: 0, a: 15, paso: 1, valor: 0, nombre: 'Tiempo', texto: v => `${v} s`, mapa: v => -4.5 + v * 0.6, al: v => { c.t = v; c.pinta(); } });
        },
        meta: { cumple: c => c.t === 10, bien: 'A los 10 segundos está a 20 m de la esquina: avanzó 2 m en cada segundo. Esa es su velocidad, $20 \\div 10 = 2$ m/s.', resuelve(c) { c.t = 10; c.pinta(); } },
      },
      7: {
        invita: 'Ahora el carrito deja una marca en cada segundo. Mueve su velocidad con el mando y haz que en 5 segundos llegue justo a la marca de 20 m.',
        pon(T, c) {
          c.muestra('pista'); Object.assign(c, { modo: 'v', v: 1, tFin: 5, anima: true, verMarcas: true }); c.pinta();
          T.camara([0, 6, 8], [0, 0.5, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, -1.1] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Velocidad', texto: v => `${v} m/s`, mapa: v => -4 + (v - 1) * 0.6, al: v => { c.v = v; c.pinta(); } });
        },
        meta: { cumple: c => c.v === 4, bien: 'Con 4 m/s avanza 4 m cada segundo: las marcas quedan a la misma distancia. Saltos iguales, velocidad constante, y $20 \\div 5 = 4$.', resuelve(c) { c.v = 4; c.pinta(); } },
      },
      13: {
        invita: 'Este carrito arranca quieto y acelera. Sube la aceleración con el mando y mira cómo se separan las marcas: déjala donde los saltos sean de 1, 3, 5 y 7 m.',
        pon(T, c) {
          c.muestra('pista'); Object.assign(c, { modo: 'a', a: 1, tFin: 4, anima: true, verMarcas: true }); c.pinta();
          T.camara([0, 6, 8], [0, 0.5, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, -1.1] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 3, paso: 0.5, valor: 1, nombre: 'Aceleración', texto: v => `${v} m/s²`, mapa: v => -4 + (v - 1) * 1.2, al: v => { c.a = v; c.pinta(); } });
        },
        meta: { cumple: c => c.modo === 'a' && c.a === 2, bien: 'Con 2 m/s² las posiciones son 0, 1, 4, 9 y 16 m. Los saltos crecen de 2 en 2 porque la velocidad gana 2 m/s cada segundo: eso es acelerar.', resuelve(c) { c.a = 2; c.pinta(); } },
      },
    },
    'icf-cn-movimiento-2': {
      5: {
        invita: 'Alguien hala el carrito con 60 N hacia la derecha. Mueve con el mando la fuerza hacia la izquierda hasta que la flecha verde, la neta, quede en 20 N.',
        pon(T, c) {
          c.muestra('fz'); Object.assign(c, { pares: false, der: 60, izq: 0, m: 2 }); c.pinta();
          T.camara([0, 6, 8], [0, 0.8, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, 1.1] });
          T.arrastra(perilla, { eje: 'x', de: 0, a: 80, paso: 10, valor: 0, nombre: 'Fuerza a la izquierda', texto: v => `${v} N`, mapa: v => -4 + v * 0.03, al: v => { c.izq = v; c.pinta(); } });
        },
        meta: { cumple: c => !c.pares && c.der - c.izq === 20, bien: 'Con 40 N en contra queda $60 - 40 = 20$ N hacia la derecha: las fuerzas contrarias se restan y gana la mayor.', resuelve(c) { c.izq = 40; c.pinta(); } },
      },
      14: {
        invita: 'Ahora la fuerza neta es de 12 N. Pon o quita pesas de 1 kg con el mando hasta que el carrito acelere 3 m/s².',
        pon(T, c) {
          c.muestra('fz'); Object.assign(c, { pares: false, der: 12, izq: 0, m: 1 }); c.pinta();
          T.camara([1.5, 5, 6.5], [0, 0.8, 0], 700);
          const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.25, 1.1] });
          T.arrastra(perilla, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Pesas de 1 kg', texto: v => `${v} kg`, mapa: v => -4 + (v - 1) * 0.5, al: v => { c.m = v; c.pinta(); } });
        },
        meta: { cumple: c => !c.pares && c.m === 4, bien: 'Con 4 kg: $12 \\div 4 = 3$ m/s². La misma fuerza acelera menos cuanta más masa tiene que mover.', resuelve(c) { c.m = 4; c.pinta(); } },
      },
      19: {
        invita: 'Dos carritos iguales están juntos sobre la mesa. Toca el azul para que empuje al otro y mira las dos flechas.',
        pon(T, c) {
          c.muestra('fz'); Object.assign(c, { pares: true, empujo: 0 }); c.pinta();
          c.cA.position.x = -0.42; c.cB.position.x = 0.42;
          T.camara([0, 5.5, 7.5], [0, 0.8, 0], 700);
          T.toca(c.cA, () => {
            c.empujo++; c.pinta();
            T.anima(c.cA, { en: [-2.4, 0, 0] }, 1200); T.anima(c.cB, { en: [2.4, 0, 0] }, 1200);
            T.dice('Se empujan uno al otro con la misma fuerza.');
          });
        },
        meta: { cumple: c => c.empujo >= 1, bien: 'Cada carrito empuja al otro con la misma fuerza y en sentido contrario. Son un par: actúan sobre cuerpos distintos, por eso los dos se mueven.', resuelve(c) { c.empujo = 1; c.pinta(); } },
      },
    },
    'icf-cn-movimiento-3': {
      7: {
        invita: 'En este tubo no hay aire. Una bola es de 1 kg y la otra de 5 kg. Toca el botón verde para soltarlas juntas y mira cuál llega primero.',
        pon(T, c) {
          c.muestra('cd'); Object.assign(c, { t0: null, tc: 0, sueltas: 0, luna: 0 }); c.pinta();
          T.ver(c.din, false);
          T.camara([-1.2, 4.5, 8.5], [-1.6, 2, 0], 700);
          T.toca(c.boton, () => c.suelta());
        },
        meta: { cumple: c => c.sueltas >= 1, bien: 'Llegan juntas. Sin aire la masa no cambia la caída: las dos ganan unos 10 m/s cada segundo.', resuelve(c) { c.sueltas = 1; c.t0 = c.ahora || 0; } },
      },
      11: {
        invita: 'Esta roca de 6 kg cuelga de un resorte en la Tierra. Lleva el mando hasta la Luna y mira qué marca el resorte y qué le pasa a la masa.',
        pon(T, c) {
          c.muestra('cd'); Object.assign(c, { t0: null, tc: 0, luna: 0 }); T.ver(c.din, true); c.pinta();
          T.camara([3, 4, 7], [2.4, 2, 0], 700);
          T.arrastra(c.perilla, { eje: 'x', de: 0, a: 1, paso: 1, valor: 0, nombre: 'Lugar', texto: v => (v ? 'Luna' : 'Tierra'), mapa: v => 1.6 + v * 1.6, al: v => { c.luna = v; c.pinta(); } });
        },
        meta: { cumple: c => c.luna === 1, bien: 'En la Luna el resorte marca 10 N y no 60 N, pero la roca sigue teniendo 6 kg: el peso cambia con el lugar y la masa no. $60 \\div 6 = 10$.', resuelve(c) { c.luna = 1; c.pinta(); } },
      },
      23: {
        invita: 'Una piedra se suelta en el tubo sin aire. Mueve el reloj con el mando, segundo a segundo, hasta el momento en que va a 40 m/s.',
        pon(T, c) {
          c.muestra('cd'); Object.assign(c, { t0: null, tc: 0, luna: 0 }); T.ver(c.din, true); c.pinta();
          T.camara([-1.2, 4.5, 8.5], [-1.6, 2, 0], 700);
          const reloj = T.cilindro({ r: 0.26, h: 0.14, c: 'blanco', en: [-0.2, 0.1, 1.8] });
          T.etiqueta('reloj', { obj: reloj, off: [0, 0.5, 0] });
          T.arrastra(reloj, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Tiempo', texto: v => `${v} s`, mapa: v => -0.2 + v * 0.5, al: v => { c.tc = v; c.pinta(); } });
        },
        meta: { cumple: c => c.tc === 4, bien: 'Parte de 0 y suma 10 cada segundo: a los 4 s va a 40 m/s. Las rayas se separan cada vez más porque cada segundo baja más rápido.', resuelve(c) { c.tc = 4; c.pinta(); } },
      },
    },
  },
};
