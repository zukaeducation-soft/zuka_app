// Cálculo Integral · explicación de int-26 «Bombear líquidos» (spec 2026-12-07-curso-calculo-integral). Intuición primero: el agua
// de un tanque no sube toda lo mismo, así que se rebana en capas; cada capa pesa ρg·A(y)·dy y sube su distancia hasta la salida, y
// el trabajo es la suma (una integral) solo donde hay agua. Los ejemplos no son los de los ejercicios.
{
  // Plano con la misma escala en x y en y, centrado en cx (las escalas de INTK, escritas aquí para no depender del kit).
  const pl = (B, cx, top, h) => { const u = h / (B.y1 - B.y0), w = u * (B.x1 - B.x0), c = { x: cx - w / 2, y: top, w, h };
    return { ...B, c, u, X: x => c.x + (x - B.x0) * u, Y: y => c.y + c.h - (y - B.y0) * u, xi: px => B.x0 + (px - c.x) / u, yi: py => B.y0 + (c.y + c.h - py) / u }; };
  const nm = (v, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const tx = (v, d = 3) => String(Math.round(v * 10 ** d) / 10 ** d);
  const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const regla = (K, P, x, y1) => {
    let h = K.l(P.X(x), P.Y(0), P.X(x), P.Y(y1), 'lm');
    for (let y = 0; y <= y1 + 1e-9; y++) h += K.l(P.X(x) - 3, P.Y(y), P.X(x) + 3, P.Y(y), 'lm') + K.t(P.X(x) + 7, P.Y(y) + 4, nm(y), 's tm', 'start');
    return h;
  };
  const caja = (K, P, a, H) => K.pl([[P.X(-a), P.Y(H)], [P.X(-a), P.Y(0)], [P.X(a), P.Y(0)], [P.X(a), P.Y(H)]], 'lm gr');
  const agua = (K, P, a, h0, h1, cls = 'fa') => (h1 > h0 ? K.r(P.X(-a), P.Y(h1), P.X(a) - P.X(-a), P.Y(h0) - P.Y(h1), cls, 0) : '');
  const salida = (K, P, x, y, cls = 'fk') => K.c(P.X(x), P.Y(y), 4, cls) + K.t(P.X(x), P.Y(y) - 9, 'salida', 's tm');

  // 1 · capas que suben: tanque recto de 3 m, lleno, salida en el borde
  const P1 = pl({ x0: -2.6, x1: 3.4, y0: -0.4, y1: 4 }, 150, 16, 210);
  const capas = (v, K) => {
    let h = agua(K, P1, 1.5, 0, 3) + caja(K, P1, 1.5, 3) + regla(K, P1, 2.2, 3) + salida(K, P1, 0, 3);
    h += K.f(v.fl, K.ar(P1.X(-1), P1.Y(2.7), P1.X(-1), P1.Y(3) + 3, 'lo gr') + K.ar(P1.X(1), P1.Y(0.3), P1.X(1), P1.Y(3) + 3, 'lf gr')
      + K.t(P1.X(-1) - 6, P1.Y(2.6) + 4, 'poco', 's to', 'end') + K.t(P1.X(1) + 6, P1.Y(1.5), 'todo', 's tf', 'start'));
    for (let k = 1; k < 6; k++) h += K.f(v.n, K.l(P1.X(-1.5), P1.Y(k / 2), P1.X(1.5), P1.Y(k / 2), 'lr'));
    h += K.f(v.sel, K.r(P1.X(-1.5), P1.Y(v.y + 0.25), P1.X(1.5) - P1.X(-1.5), P1.Y(v.y) - P1.Y(v.y + 0.25), 'fk', 0)
      + K.t(P1.X(-1.5) - 6, P1.Y(v.y + 0.12) + 4, 'y', 's ta', 'end'));
    h += K.f(v.d, K.ar(P1.X(0.6), P1.Y(v.y + 0.25), P1.X(0.6), P1.Y(3) + 3, 'la gr') + K.t(P1.X(0.6) + 6, P1.Y((v.y + 3) / 2), '3 − y', 's ta', 'start'));
    return h + K.f(v.form, K.t(8, 14, 'W = ∫ ρg · A · (3 − y) dy', 's ta', 'start'));
  };
  const PH1 = pl({ x0: -2.6, x1: 3.4, y0: -0.4, y1: 4.2 }, 150, 12, 200);

  // 2 · la forma del tanque: cono con la punta abajo (alto 4, radio 2) y esfera de radio 2
  const P2 = pl({ x0: -3, x1: 3.4, y0: -0.4, y1: 4.6 }, 150, 16, 210);
  const forma = (v, K) => {
    const y = v.y, r = y / 2, cono = 1 - v.esf;
    let h = K.f(cono, K.p([[P2.X(0), P2.Y(0)], [P2.X(2), P2.Y(4)], [P2.X(-2), P2.Y(4)]], 'fa') + K.l(P2.X(0), P2.Y(0), P2.X(2), P2.Y(4), 'lm gr') + K.l(P2.X(0), P2.Y(0), P2.X(-2), P2.Y(4), 'lm gr')
      + K.l(P2.X(-2), P2.Y(4), P2.X(2), P2.Y(4), 'lm gr') + K.t(P2.X(1), P2.Y(4) - 8, 'radio 2', 's tm')
      + K.r(P2.X(-r), P2.Y(y) - 3, P2.X(r) - P2.X(-r), 6, 'fk', 2)
      + K.f(v.tri, K.l(P2.X(0), P2.Y(0), P2.X(0), P2.Y(4), 'lo d') + K.l(P2.X(0), P2.Y(y), P2.X(r), P2.Y(y), 'lo gr') + K.l(P2.X(0), P2.Y(4), P2.X(2), P2.Y(4), 'lo gr')
        + K.t(P2.X(r / 2), P2.Y(y) + 14, 'r', 's to') + K.t(P2.X(0) - 6, P2.Y(y / 2), 'y', 's to', 'end') + K.t(P2.X(0) - 6, P2.Y(3.4), '4', 's to', 'end')));
    const rs = Math.sqrt(Math.max(0, 4 - (y - 2) ** 2));
    h += K.f(v.esf, `<circle class="xf fa" cx="${K.n(P2.X(0))}" cy="${K.n(P2.Y(2))}" r="${K.n(2 * P2.u)}"/>` + `<circle class="xl lm gr" cx="${K.n(P2.X(0))}" cy="${K.n(P2.Y(2))}" r="${K.n(2 * P2.u)}"/>`
      + K.r(P2.X(-rs), P2.Y(y) - 3, P2.X(rs) - P2.X(-rs), 6, 'fk', 2) + K.c(P2.X(0), P2.Y(2), 3, 'fk')
      + K.l(P2.X(0), P2.Y(2), P2.X(rs), P2.Y(y), 'lo') + K.l(P2.X(0), P2.Y(2), P2.X(0), P2.Y(y), 'lo gr') + K.t(P2.X(rs / 2), P2.Y(y) + 14, 'r', 's to')
      + K.t(P2.X(0) + 6, P2.Y(2) - 6, 'centro', 's tm', 'start'));
    return h + regla(K, P2, 2.7, 4) + K.t(8, 14, `capa en y = ${nm(y)}: r = ${nm(v.esf > 0.5 ? rs : r)}`, 's ta', 'start');
  };
  const PH2 = pl({ x0: -4, x1: 4, y0: -0.6, y1: 4.8 }, 170, 16, 196);

  // 3 · por encima del borde y a medias: cilindro de radio 1 y 4 m, salida 1 m sobre el borde
  const P3 = pl({ x0: -2.4, x1: 2.6, y0: -0.4, y1: 5.6 }, 150, 14, 216);
  const medias = (v, K) => {
    let h = agua(K, P3, 1, 0, v.h) + caja(K, P3, 1, 4) + regla(K, P3, 1.6, 5)
      + K.l(P3.X(-0.6), P3.Y(0.2), P3.X(-0.6), P3.Y(4 + v.s), 'lm gr') + K.l(P3.X(-0.6), P3.Y(4 + v.s), P3.X(-1.8), P3.Y(4 + v.s), 'lm gr') + salida(K, P3, -1.8, 4 + v.s);
    h += K.f(v.fl, K.r(P3.X(-1), P3.Y(1.12), P3.X(1) - P3.X(-1), 6, 'fk', 1) + K.ar(P3.X(0.4), P3.Y(1.1), P3.X(0.4), P3.Y(4 + v.s) + 3, 'lo gr')
      + K.t(P3.X(0.4) - 5, P3.Y(2.6), '5 − y', 's to', 'end'));
    h += K.f(v.mal, K.ar(P3.X(-0.2), P3.Y(0), P3.X(-0.2), P3.Y(1) + 3, 'lf gr') + K.t(P3.X(-0.2) - 6, P3.Y(0.5) + 4, 'y: lo ya subido', 's tf', 'end'));
    return h + K.f(v.lim, K.l(P3.X(-1.3), P3.Y(v.h), P3.X(1.3), P3.Y(v.h), 'la d') + K.t(8, 14, `se integra de 0 a ${nm(v.h)}`, 's ta', 'start'));
  };
  const PH3 = pl({ x0: -2, x1: 3.4, y0: -0.4, y1: 4.6 }, 150, 12, 200);
  const W3 = h => 4 * h - h * h / 2;

  // Problema: la cisterna enterrada (2 m de hondo, borde 1 m bajo el suelo, base 3 × 2 m)
  const P5 = pl({ x0: -2.4, x1: 2.6, y0: -0.4, y1: 3.8 }, 110, 18, 176);
  const cisterna = (v, K) => {
    const hecho = 400 * 60 * v.t, q = Math.min(4, hecho / 60000), l = 3 - Math.sqrt(1 + 2 * q);
    let h = K.r(P5.X(-2.4), P5.Y(3), P5.X(2.6) - P5.X(-2.4), P5.Y(-0.4) - P5.Y(3), 'fn', 0) + K.l(P5.X(-2.4), P5.Y(3), P5.X(2.6), P5.Y(3), 'lm gr')
      + K.t(P5.X(2.4), P5.Y(3) - 6, 'suelo', 's tm', 'end') + K.r(P5.X(-1.5), P5.Y(2), P5.X(1.5) - P5.X(-1.5), P5.Y(0) - P5.Y(2), 'fc', 0)
      + agua(K, P5, 1.5, 0, Math.max(0, l)) + caja(K, P5, 1.5, 2) + regla(K, P5, 2, 3)
      + K.l(P5.X(-0.8), P5.Y(0.2), P5.X(-0.8), P5.Y(3.3), 'lm gr') + K.l(P5.X(-0.8), P5.Y(3.3), P5.X(-1.8), P5.Y(3.3), 'lm gr') + salida(K, P5, -1.8, 3.3);
    return h + K.t(226, 60, 'motor: 400 W', 's ta', 'start') + K.t(226, 84, `t = ${nm(v.t)} min`, 's tm', 'start') + K.t(226, 108, `trabajo: ${mil(hecho)} J`, 's tm', 'start');
  };

  xpLec('int-26', [
    ['Capas que suben',
      xpMira('dibujo', 'El agua de un tanque **no sube toda lo mismo**.', { dib: capas, v: { fl: 0, n: 0, sel: 0, y: 1, d: 0, form: 0 }, alto: 236 }, [
        ['Un tanque de 3 m de alto, lleno de agua. La bomba la saca por el borde.', {}],
        ['Levantar un balde es peso por distancia. Aquí no: el agua de arriba sale ya y la del fondo sube 3 m.', { fl: 1 }, '$W = F \\cdot d$ no basta'],
        ['Por eso rebanamos el agua en capas delgadas. En cada capa, todo el agua sube casi lo mismo.', { fl: 0, n: 1 }],
        ['La capa a la altura y, de grosor dy, tiene volumen A·dy y pesa ρg·A·dy.', { sel: 1 }, '$dF = \\rho g\\,A\\,dy$'],
        ['A esa capa le faltan 3 − y metros para el borde: su trabajo es peso por esa distancia.', { d: 1 }, '$dW = \\rho g\\,A\\,(3 - y)\\,dy$'],
        ['Sumar todas las capas, del fondo a la superficie, es integrar de 0 a 3.', { form: 1 }, '$W = \\int_0^3 \\rho g\\,A\\,(3 - y)\\,dy$'],
      ], 'Se rebana el líquido en capas: cada una pesa $\\rho g\\,A(y)\\,dy$ y sube su propia distancia; el trabajo es la suma.'),
      xpHaz('dibujo', 'El tanque tiene 3 m y la salida está **0.5 m** sobre el borde. Arrastra la capa que tiene que subir **2 m**.', {
        dib: (v, K) => agua(K, PH1, 1.5, 0, 3) + caja(K, PH1, 1.5, 3) + regla(K, PH1, 2.2, 4) + K.l(PH1.X(0), PH1.Y(3), PH1.X(0), PH1.Y(3.5), 'lm gr') + salida(K, PH1, 0, 3.5)
          + K.r(PH1.X(-1.5), PH1.Y(v.y + 0.12), PH1.X(1.5) - PH1.X(-1.5), PH1.Y(v.y - 0.12) - PH1.Y(v.y + 0.12), 'fk', 1),
        v: { y: 0.5 }, metas: { y: 1.5 }, alto: 220,
        manijas: [{ k: 'y', min: 0.5, max: 3, paso: 0.5, en: v => [PH1.X(1.5), PH1.Y(v.y)], de: (x, y) => PH1.yi(y) }],
        lee: v => `La capa en $y = ${v.y}$ sube $3.5 - ${v.y} = ${tx(3.5 - v.y)}$ m`,
        dice: v => (v.y === 1.5 ? 'Eso: de 1.5 hasta la salida, en 3.5, hay 2 m.' : v.y === 2 ? 'Esa sube 2 m hasta el borde, pero la salida está más arriba.' : `Esa capa sube ${nm(3.5 - v.y)} m.`) },
        'La salida está en $3.5$: la capa en $y$ sube $3.5 - y$, que vale 2 en $y = 1.5$.')],
    ['La forma del tanque',
      xpMira('dibujo', 'Si las paredes no son rectas, las capas cambian de **tamaño**.', { dib: forma, v: { y: 2, tri: 0, esf: 0 }, alto: 236 }, [
        ['Este tanque es un cono con la punta abajo: 4 m de alto y 2 m de radio arriba.', { y: 2 }],
        ['La capa a la altura y es un disco. Su radio r sale de dos triángulos con la misma forma.', { tri: 1 }],
        ['Arriba, radio 2 a 4 m de la punta; en la capa, radio r a y metros. Entonces r/y = 2/4.', { y: 3 }, '$r = \\tfrac{y}{2}$'],
        ['El área de la capa cambia con y: las capas altas son más anchas y pesan más.', { y: 3.6 }, '$A(y) = \\pi \\left(\\tfrac{y}{2}\\right)^2$'],
        ['En una esfera de radio 2, con el centro en y = 2, el radio de la capa sale de Pitágoras.', { esf: 1, y: 1 }, '$r^2 = 2^2 - (y - 2)^2$'],
        ['La capa del centro es la más ancha; cerca del fondo y de la tapa casi no hay agua.', { y: 2 }, '$A(y) = \\pi\\,[4 - (y - 2)^2]$'],
      ], 'El área de la capa, $A(y)$, sale de la forma del tanque: semejanza en un cono, Pitágoras en una esfera.'),
      xpHaz('dibujo', 'Un cono con la punta abajo mide **4 m** de alto y **3 m** de radio arriba; la pared está tapada. Arrastra el borde de la capa en **y = 2**.', {
        dib: (v, K) => K.l(PH2.X(-3), PH2.Y(4), PH2.X(3), PH2.Y(4), 'lm gr') + K.c(PH2.X(0), PH2.Y(0), 4, 'fk') + K.l(PH2.X(0), PH2.Y(0), PH2.X(0), PH2.Y(4), 'lm d')
          + K.t(PH2.X(1.5), PH2.Y(4) - 8, 'radio 3', 's tm') + regla(K, PH2, 3.6, 4) + K.r(PH2.X(-v.r), PH2.Y(2) - 3, PH2.X(v.r) - PH2.X(-v.r), 6, 'fk', 2),
        v: { r: 3 }, metas: { r: 1.5 }, alto: 220,
        manijas: [{ k: 'r', min: 0.5, max: 3, paso: 0.5, en: v => [PH2.X(v.r), PH2.Y(2)], de: x => PH2.xi(x) }],
        lee: v => `$r = 3 \\cdot \\tfrac{2}{4} = 1.5$; tu radio: $${v.r}$`,
        dice: v => (v.r === 1.5 ? 'Eso: a mitad de altura, la mitad del radio.' : v.r === 3 ? 'Ese es el radio de arriba; más abajo el cono se angosta.' : `Con r = ${nm(v.r)} no se cumple r/2 = 3/4.`) },
        'Por semejanza, $\\tfrac{r}{2} = \\tfrac{3}{4}$: $r = 1.5$ y la capa tiene área $\\pi \\cdot 1.5^2$.')],
    ['Hasta la salida y solo con agua',
      xpMira('dibujo', 'Dos detalles cambian la cuenta: **dónde sale** el agua y **hasta dónde** hay.', { dib: medias, v: { h: 4, s: 0, fl: 0, mal: 0, lim: 0 }, alto: 246 }, [
        ['Ahora el tubo de la bomba sube 1 m por encima del borde de este tanque de 4 m.', { s: 1 }],
        ['La capa en y no para en el borde: sube hasta la salida, en y = 5. Le faltan 5 − y.', { fl: 1 }, '$d(y) = 5 - y$'],
        ['Error típico: usar y como distancia. La y dice cuánto ya subió la capa, no cuánto le falta.', { mal: 1 }],
        ['Si el tanque está a medias, el agua llega solo hasta su nivel. Arriba no hay capas.', { mal: 0, fl: 0, h: 2 }],
        ['Por eso se integra de 0 al nivel del agua, no hasta el borde del tanque.', { lim: 1 }, '$W = \\int_0^{2} \\rho g\\,\\pi\\,(5 - y)\\,dy$'],
      ], 'La distancia es lo que le falta a la capa hasta la salida; y se integra solo donde hay líquido.'),
      xpHaz('dibujo', 'Un tanque recto de 3 m tiene la salida **1 m** sobre el borde. Mueve el nivel del agua hasta que vaciarlo cueste $6\\,\\rho g A$.', {
        dib: (v, K) => agua(K, PH3, 1.2, 0, v.h) + caja(K, PH3, 1.2, 3) + regla(K, PH3, 1.9, 4) + K.l(PH3.X(-0.6), PH3.Y(0.2), PH3.X(-0.6), PH3.Y(4), 'lm gr')
          + K.l(PH3.X(-0.6), PH3.Y(4), PH3.X(-1.6), PH3.Y(4), 'lm gr') + salida(K, PH3, -1.6, 4) + K.t(332, 16, `W = ${nm(W3(v.h), 3)} ρgA`, 's ta', 'end'),
        v: { h: 3 }, metas: { h: 2 }, alto: 214,
        manijas: [{ k: 'h', min: 0.5, max: 3, paso: 0.5, en: v => [PH3.X(1.2), PH3.Y(v.h)], de: (x, y) => PH3.yi(y) }],
        lee: v => `$W = \\rho g A \\int_0^{${v.h}} (4 - y)\\,dy = ${tx(W3(v.h))}\\,\\rho g A$`,
        dice: v => (v.h === 2 ? 'Eso: de 0 a 2 las capas suben de 4 a 2 m, y suman 6.' : W3(v.h) < 6 ? 'Todavía no llega a 6: hace falta más agua.' : 'Pasa de 6: sobra agua.') },
        '$W(h) = \\rho g A\\int_0^h (4 - y)\\,dy = \\rho g A\\,(4h - \\tfrac{h^2}{2})$, que vale 6 en $h = 2$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una cisterna llena de **3 × 2 m** de base y **2 m** de hondo tiene el borde **1 m** bajo el suelo. Un motor de **400 W** sube el agua al suelo ($g = 10$). ¿Cuántos minutos?', {
        dib: cisterna, v: { t: 0 }, metas: { t: 10 }, alto: 214,
        manijas: [{ k: 't', min: 0, max: 15, paso: 1, et: 'minutos con el motor encendido' }],
        lee: v => `Trabajo del motor: $400 \\cdot ${60 * v.t} = ${400 * 60 * v.t}$ J`,
        dice: v => (v.t === 10 ? 'Justo: 240 000 J en 600 s. La cisterna queda vacía.' : 400 * 60 * v.t < 240000 ? 'Todavía queda agua: cada capa sube 3 − y hasta el suelo.' : 'Ya estaba vacía antes: sobra tiempo.') },
        'Cada capa sube $3 - y$: $W = 6 \\cdot 10^4\\int_0^2 (3 - y)\\,dy = 240\\,000$ J, y $240\\,000 / 400 = 600$ s $= 10$ min.')],
  ], 'Bombear es sumar capas: $W = \\int \\rho g\\,A(y)\\,(\\text{distancia hasta la salida})\\,dy$, solo donde hay líquido.');
}
