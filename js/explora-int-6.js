// Cálculo Integral · explicación de int-6 «Condiciones iniciales y movimiento» (spec 2026-12-07-curso-calculo-integral).
// Intuición primero: la familia F + C sube y baja, y un dato de partida escoge una copia; en el movimiento se integra dos veces.
// Los ejemplos no son los de los ejercicios.
{
  // Kit mínimo de plano (como INTK de js/games/int-kit.js, que carga con los juegos y no con las explicaciones).
  const N = (v, d = 2) => { if (!Number.isFinite(v)) return '—'; const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('-', '−'); };
  const plano = (B, c) => { const ux = c.w / (B.x1 - B.x0), uy = c.h / (B.y1 - B.y0); return { ...B, X: x => c.x + (x - B.x0) * ux, Y: y => c.y + c.h - (y - B.y0) * uy, ux, uy }; };
  const marcas = (a, b, d) => { const l = []; for (let v = Math.ceil(a / d - 1e-9) * d; v <= b + 1e-9; v += d) l.push(Math.round(v * 100) / 100); return l; };
  const ejes = (K, P, { dx = 1, dy = 1, etx = 'x', ety = 'y' } = {}) => {
    const ox = Math.min(Math.max(0, P.x0), P.x1), oy = Math.min(Math.max(0, P.y0), P.y1);
    let h = K.l(P.X(P.x0), P.Y(oy), P.X(P.x1), P.Y(oy), 'lm') + K.l(P.X(ox), P.Y(P.y0), P.X(ox), P.Y(P.y1), 'lm');
    for (const v of marcas(P.x0, P.x1, dx)) if (Math.abs(v - ox) > 1e-9) h += K.l(P.X(v), P.Y(oy) - 3, P.X(v), P.Y(oy) + 3, 'lm') + K.t(P.X(v), P.Y(oy) + 14, N(v), 's tm');
    for (const v of marcas(P.y0, P.y1, dy)) if (Math.abs(v - oy) > 1e-9) h += K.l(P.X(ox) - 3, P.Y(v), P.X(ox) + 3, P.Y(v), 'lm') + K.t(P.X(ox) - 6, P.Y(v) + 4, N(v), 's tm', 'end');
    return h + K.t(P.X(P.x1) + 4, P.Y(oy) - 6, etx, 's tm', 'start') + K.t(P.X(ox) + 6, P.Y(P.y1) + 4, ety, 's tm', 'start');
  };
  const curva = (K, P, f, cls, a = P.x0, b = P.x1) => {
    const out = []; let cur = [];
    for (let i = 0; i <= 120; i++) {
      const x = a + (b - a) * i / 120, y = f(x);
      if (Number.isFinite(y) && y >= P.y0 - 1e-9 && y <= P.y1 + 1e-9) cur.push([P.X(x), P.Y(y)]);
      else { if (cur.length > 1) out.push(cur); cur = []; }
    }
    if (cur.length > 1) out.push(cur);
    return out.map(t => K.pl(t, cls)).join('');
  };
  const IK = { plano, ejes, curva };
  const ev = (cs, x) => cs.reduce((a, c, i) => a + c * x ** i, 0);

  // 1 · la familia de y' = 2x: copias de x² que suben y bajan
  const P1 = IK.plano({ x0: -3, x1: 3, y0: -2, y1: 10 }, { x: 34, y: 30, w: 290, h: 180 });
  const familia = (v, K) => {
    let h = IK.ejes(K, P1, { dx: 1, dy: 2 }) + K.t(8, 16, 'dy/dx = 2x', 's tg', 'start');
    let campo = '';
    for (let x = -2.5; x <= 2.6; x += 1) for (let y = 0; y <= 8; y += 2) {
      const m = 2 * x, d = 0.35 / Math.sqrt(1 + m * m * (P1.uy / P1.ux) ** 2);
      campo += K.l(P1.X(x - d), P1.Y(y - m * d), P1.X(x + d), P1.Y(y + m * d), 'lm');
    }
    h += K.f(v.s, campo);
    for (const c of [-2, 0, 2, 4, 6, 8]) h += K.f(v.g, IK.curva(K, P1, x => x * x + c, 'ls'));
    h += K.f(v.c, IK.curva(K, P1, x => x * x + v.k, 'la gr') + K.t(332, 16, `y = x² + ${N(v.k)}`, 's ta', 'end'));
    return h + K.f(v.p, K.c(P1.X(1), P1.Y(3), 6, 'fo') + K.t(P1.X(1) + 10, P1.Y(3) + 4, '(1, 3)', 's to', 'start'));
  };
  const P1b = IK.plano({ x0: -4, x1: 2, y0: -4, y1: 6 }, { x: 34, y: 26, w: 290, h: 150 });
  const turno1 = (v, K) => IK.ejes(K, P1b, { dx: 1, dy: 2 }) + IK.curva(K, P1b, x => x * x + 2 * x + v.C, 'la gr')
    + K.c(P1b.X(1), P1b.Y(1), 6, 'fk') + K.t(P1b.X(1) - 8, P1b.Y(1) + 4, '(1, 1)', 's', 'end') + K.t(8, 14, `y = x² + 2x + ${N(v.C)}`, 's ta', 'start');

  // 2 · f'' = −2: C₁ inclina, C₂ sube
  const P2 = IK.plano({ x0: -2, x1: 5, y0: -6, y1: 8 }, { x: 34, y: 30, w: 290, h: 190 });
  const dos = (v, K) => {
    const f = x => -x * x + v.c1 * x + v.c2;
    let h = IK.ejes(K, P2, { dx: 1, dy: 2 }) + K.t(8, 16, 'f″ = −2', 's tg', 'start')
      + K.f(v.a, IK.curva(K, P2, f, 'la gr') + K.t(332, 16, `f = −x² + ${N(v.c1)}x + ${N(v.c2)}`, 's ta', 'end'));
    return h + K.f(v.t, K.l(P2.X(-1), P2.Y(v.c2 - v.c1), P2.X(1), P2.Y(v.c2 + v.c1), 'lo gr') + K.c(P2.X(0), P2.Y(v.c2), 5, 'fo')
      + K.t(332, 34, `f(0) = ${N(v.c2)}, f′(0) = ${N(v.c1)}`, 's to', 'end'));
  };
  const P2b = IK.plano({ x0: -2, x1: 4, y0: -4, y1: 8 }, { x: 34, y: 26, w: 290, h: 130 });
  const turno2 = (v, K) => IK.ejes(K, P2b, { dx: 1, dy: 2 }) + IK.curva(K, P2b, x => x * x + v.c1 * x + v.c2, 'la gr')
    + K.c(P2b.X(1), P2b.Y(2), 6, 'fk') + K.l(P2b.X(0.4), P2b.Y(2), P2b.X(1.6), P2b.Y(2), 'lm d')
    + K.t(8, 14, `f = x² + ${N(v.c1)}x + ${N(v.c2)}`, 's ta', 'start');

  // 3 y 4 · una pelota que sale de 15 m a 10 m/s: v(t) = 10 − 10t, s(t) = 15 + 10t − 5t²
  const PV = IK.plano({ x0: 0, x1: 3, y0: -20, y1: 10 }, { x: 34, y: 50, w: 120, h: 150 });
  const PS = IK.plano({ x0: 0, x1: 3, y0: 0, y1: 25 }, { x: 206, y: 50, w: 120, h: 150 });
  const sube = (v, K) => {
    let h = IK.ejes(K, PV, { dx: 1, dy: 10, etx: 't', ety: 'v' }) + IK.ejes(K, PS, { dx: 1, dy: 5, etx: 't', ety: 's' })
      + K.f(v.a, K.t(8, 18, 'a = −10 siempre', 's tg', 'start'))
      + K.f(v.v, IK.curva(K, PV, t => 10 - 10 * t, 'la gr') + K.t(94, 32, 'v = 10 − 10t', 's ta'))
      + K.f(v.s, IK.curva(K, PS, t => 15 + 10 * t - 5 * t * t, 'lg gr') + K.t(266, 32, 's = 15 + 10t − 5t²', 's tg'));
    return h + K.f(v.m, K.c(PV.X(1), PV.Y(0), 5, 'fo') + K.l(PS.X(1), PS.Y(0), PS.X(1), PS.Y(20), 'lm d'))
      + K.f(v.h, K.c(PS.X(1), PS.Y(20), 6, 'fo') + K.t(PS.X(1) + 8, PS.Y(20) - 8, 'cima: 20 m', 's to', 'start'));
  };
  const PT = IK.plano({ x0: 0, x1: 6, y0: -30, y1: 30 }, { x: 34, y: 26, w: 290, h: 150 });
  const turno3 = (v, K) => IK.ejes(K, PT, { dx: 1, dy: 10, etx: 't', ety: 'v' }) + IK.curva(K, PT, t => 30 - 10 * t, 'la gr')
    + K.l(PT.X(v.t), PT.Y(-30), PT.X(v.t), PT.Y(30), 'lf d') + K.t(8, 14, 'v(t) = 30 − 10t', 's ta', 'start');

  const PR = IK.plano({ x0: -2, x1: 4, y0: -25, y1: 25 }, { x: 30, y: 30, w: 296, h: 190 });
  const suelo = (v, K) => {
    const s = t => 15 + 10 * t - 5 * t * t;
    let h = IK.ejes(K, PR, { dx: 1, dy: 10, etx: 't', ety: 's' }) + IK.curva(K, PR, s, 'la gr', 0, 3)
      + K.t(332, 16, '15 + 10t − 5t² = 0', 's ta', 'end');
    h += K.f(v.e, IK.curva(K, PR, s, 'lm d', -2, 0)) + K.f(v.r, K.c(PR.X(3), PR.Y(0), 6, 'fA') + K.c(PR.X(-1), PR.Y(0), 6, 'fA')
      + K.t(PR.X(3), PR.Y(0) + 20, 't = 3', 's') + K.t(PR.X(-1), PR.Y(0) - 12, 't = −1', 's'));
    return h + K.f(v.x, K.c(PR.X(-1), PR.Y(0), 7, 'ff') + K.t(PR.X(-1), PR.Y(0) + 22, 'antes de lanzar', 's tf'))
      + K.f(v.ok, K.c(PR.X(3), PR.Y(0), 7, 'fo') + K.t(PR.X(3), PR.Y(0) - 12, 'toca el suelo', 's to'));
  };
  const PU = IK.plano({ x0: -3, x1: 4, y0: -20, y1: 20 }, { x: 30, y: 26, w: 296, h: 150 });
  const turno4 = (v, K) => IK.ejes(K, PU, { dx: 1, dy: 10, etx: 't', ety: 's' }) + K.c(PU.X(0), PU.Y(10), 5, 'fk')
    + K.l(PU.X(v.t), PU.Y(-20), PU.X(v.t), PU.Y(20), 'lf d') + K.t(8, 14, 'a = −10, v(0) = 5, s(0) = 10', 's ta', 'start');

  // Problema: un trineo en una ladera
  const trineo = (v, K) => {
    const X = s => 30 + s * 7, Y = s => 60 + s * 3.2;
    let h = K.l(X(0), Y(0), X(40), Y(40), 'lm gr');
    for (let s = 0; s <= 40; s += 5) h += K.l(X(s), Y(s) - 5, X(s), Y(s) + 5, 'lm') + K.t(X(s) - 4, Y(s) + 18, `${s}`, 's tm');
    return h + K.c(X(3), Y(3), 4, 'fk') + K.t(X(3), Y(3) - 12, 'sale', 's', 'middle')
      + K.r(X(v.s) - 12, Y(v.s) - 16, 24, 10, 'fa', 3) + K.t(332, 16, `posición: ${N(v.s)} m`, 's ta', 'end')
      + K.t(8, 16, 'a = 2 m/s², v(0) = 1, s(0) = 3', 's tg', 'start');
  };

  xpLec('int-6', [
    ['Una familia de curvas',
      xpMira('dibujo', 'Saber la derivada no basta para saber la función: hay muchas con la misma pendiente en cada punto.', { dib: familia, v: { s: 0, c: 0, k: 0, g: 0, p: 0 }, alto: 226 }, [
        ['La ecuación dy/dx = 2x pide una curva cuya pendiente, en cada x, sea 2x.', { s: 1 }, '$\\tfrac{dy}{dx} = 2x$'],
        ['Una respuesta es y = x²: su derivada es justo 2x.', { c: 1, k: 0 }, '$(x^2)\' = 2x$'],
        ['Pero y = x² + 3 también sirve: subir la curva no cambia ninguna pendiente.', { k: 3 }, '$(x^2 + 3)\' = 2x$'],
        ['Todas las copias y = x² + C son soluciones. A eso se le llama la solución general.', { g: 1 }],
        ['Si además la curva debe pasar por (1, 3), de toda la familia solo una copia sirve.', { p: 1 }],
        ['En x = 1 debe valer 3, así que C = 2: la solución particular es y = x² + 2.', { k: 2, g: 0.3 }, '$1 + C = 3 \\Rightarrow C = 2$'],
      ], 'Las soluciones de $\\tfrac{dy}{dx} = f(x)$ son $F(x) + C$; un punto por donde pasa la curva fija la constante.'),
      xpHaz('dibujo', 'Las soluciones de $\\tfrac{dy}{dx} = 2x + 2$ son $y = x^2 + 2x + C$. Elige $C$ para que la curva pase por $(1, 1)$.', { dib: turno1, v: { C: 0 }, metas: { C: -2 }, alto: 236,
        manijas: [{ k: 'C', min: -5, max: 5, paso: 1, et: 'C, la constante' }],
        lee: v => `$y(1) = 1 + 2 + (${v.C}) = ${3 + v.C}$`,
        dice: v => (v.C === -2 ? 'Pasa por (1, 1): es la solución particular.' : `En x = 1 la curva vale ${N(3 + v.C)}; debe valer 1.`) },
        'En $x = 1$: $3 + C = 1$, así que $C = -2$.')],
    ['Dos derivadas, dos constantes',
      xpMira('dibujo', 'Si lo que se conoce es la segunda derivada, hay que integrar dos veces, y cada vez aparece una constante.', { dib: dos, v: { a: 0, c1: 0, c2: 0, t: 0 }, alto: 236 }, [
        ['Ahora se sabe que f″ = −2. Integrando una vez: f′ = −2x + C₁.', {}, "$f' = -2x + C_1$"],
        ['Integrando otra vez: f = −x² + C₁x + C₂. Dos integrales, dos constantes.', { a: 1 }, '$f = -x^2 + C_1x + C_2$'],
        ['C₁ inclina la curva: es la pendiente que tiene en x = 0.', { c1: 4 }],
        ['C₂ la sube o la baja sin cambiar su forma: es el valor en x = 0.', { c2: 1 }],
        ['Con f′(0) = 4 se fija C₁ = 4, y con f(0) = 1 se fija C₂ = 1.', { t: 1 }, "$f'(0) = C_1,\\; f(0) = C_2$"],
        ['Dos condiciones para dos constantes: f(x) = −x² + 4x + 1.', {}],
      ], "Con $f''$ dada se integra dos veces: $C_1$ y $C_2$ necesitan dos condiciones, una para cada una."),
      xpHaz('dibujo', "Se sabe que $f'' = 2$, $f'(1) = 0$ y $f(1) = 2$, así que $f = x^2 + C_1x + C_2$. Ajusta las dos constantes.", { dib: turno2, v: { c1: 0, c2: 0 }, metas: { c1: -2, c2: 3 }, alto: 260,
        manijas: [{ k: 'c1', min: -4, max: 4, paso: 1, et: 'C₁' }, { k: 'c2', min: -4, max: 4, paso: 1, et: 'C₂' }],
        lee: v => `$f'(1) = 2 + (${v.c1}) = ${2 + v.c1}$ y $f(1) = 1 + (${v.c1}) + (${v.c2}) = ${1 + v.c1 + v.c2}$`,
        dice: v => { const a = 2 + v.c1 === 0, b = 1 + v.c1 + v.c2 === 2; return a && b ? 'Cumple las dos condiciones: pendiente 0 y altura 2 en x = 1.' : a ? 'La pendiente en x = 1 ya es 0; falta la altura.' : 'Primero la pendiente: f′(1) = 2 + C₁ debe ser 0.'; } },
        "$f'(1) = 2 + C_1 = 0$ da $C_1 = -2$; $f(1) = 1 - 2 + C_2 = 2$ da $C_2 = 3$.")],
    ['De la aceleración a la posición',
      xpMira('dibujo', 'En una recta, la velocidad es la derivada de la posición y la aceleración es la derivada de la velocidad. Se va de a a v y de v a s.', { dib: sube, v: { a: 0, v: 0, s: 0, m: 0, h: 0 }, alto: 226 }, [
        ['Una pelota sale de 15 m hacia arriba a 10 m/s. La gravedad la frena: a = −10 siempre.', { a: 1 }, '$a(t) = -10$'],
        ['La velocidad es una primitiva de a: v = −10t + C₁. Como v(0) = 10, C₁ = 10.', { v: 1 }, '$v(t) = 10 - 10t$'],
        ['La posición es una primitiva de v. Su constante es la altura de partida, 15 m.', { s: 1 }, '$s(t) = 15 + 10t - 5t^2$'],
        ['Mientras v es positiva la pelota sube; cuando v llega a 0, se detiene arriba.', { m: 1 }, '$10 - 10t = 0 \\Rightarrow t = 1$'],
        ['En t = 1 está la cima: s(1) = 15 + 10 − 5 = 20 m.', { h: 1 }, '$s(1) = 20$'],
      ], 'Se integra $a$ para tener $v$ y $v$ para tener $s$; las constantes son la velocidad y la posición iniciales.'),
      xpHaz('dibujo', 'Una pelota sale del suelo hacia arriba a 30 m/s, con $g = 10$. Mueve $t$ al instante en que llega a la **cima**.', { dib: turno3, v: { t: 0 }, metas: { t: 3 }, alto: 236,
        manijas: [{ k: 't', min: 0, max: 6, paso: 0.5, et: 't, en segundos' }],
        lee: v => `$v(${v.t}) = 30 - 10 \\cdot ${v.t} = ${N(30 - 10 * v.t).replace('−', '-')}$`,
        dice: v => (v.t === 3 ? 'Ahí v = 0: la pelota se detiene un instante arriba.' : `En t = ${N(v.t)} la velocidad es ${N(30 - 10 * v.t)}: aún no es la cima.`) },
        'La cima es donde $v(t) = 30 - 10t = 0$: en $t = 3$ s.')],
    ['¿Cuándo llega al suelo?',
      xpMira('dibujo', 'Para saber cuándo cae, se pide que la altura sea cero. La ecuación da dos raíces, y hay que pensar cuál tiene sentido.', { dib: suelo, v: { e: 0, r: 0, x: 0, ok: 0 }, alto: 236 }, [
        ['La misma pelota toca el suelo cuando su altura es cero: 15 + 10t − 5t² = 0.', {}, '$s(t) = 0$'],
        ['Dividiendo entre −5 queda t² − 2t − 3 = 0, que se factoriza como (t − 3)(t + 1).', { e: 1 }, '$(t - 3)(t + 1) = 0$'],
        ['Salen dos raíces: t = 3 y t = −1.', { r: 1 }],
        ['t = −1 sería un segundo antes de lanzar: la fórmula vale ahí, pero el vuelo no existía.', { x: 1 }],
        ['Se queda la positiva: la pelota toca el suelo a los 3 segundos.', { ok: 1 }, '$t = 3$ s'],
      ], 'El suelo es $s(t) = 0$; de sus dos raíces se descarta la negativa, que es anterior al lanzamiento.'),
      xpHaz('dibujo', 'Con $a = -10$, $v(0) = 5$ y $s(0) = 10$ queda $s(t) = 10 + 5t - 5t^2$. Mueve $t$ al instante en que **toca el suelo**.', { dib: turno4, v: { t: 0 }, metas: { t: 2 }, alto: 236,
        manijas: [{ k: 't', min: -3, max: 4, paso: 0.5, et: 't, en segundos' }],
        lee: v => `$s(${v.t}) = ${N(10 + 5 * v.t - 5 * v.t * v.t).replace('−', '-')}$`,
        dice: v => (v.t === 2 ? 'Altura cero después de lanzar: toca el suelo a los 2 s.' : v.t === -1 ? 'Altura cero, pero antes de lanzar: esa raíz se descarta.' : `En t = ${N(v.t)} la altura es ${N(10 + 5 * v.t - 5 * v.t * v.t)} m, no cero.`) },
        '$10 + 5t - 5t^2 = 0$ es $(t - 2)(t + 1) = 0$; se queda $t = 2$ s.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un trineo baja por una ladera con aceleración de 2 m/s². Sale de la marca de 3 m a 1 m/s. Pon el trineo donde estará a los **4 segundos**.', { dib: trineo, v: { s: 0 }, metas: { s: 23 }, alto: 260,
        manijas: [{ k: 's', min: 0, max: 40, paso: 1, et: 'posición del trineo (m)' }],
        lee: v => `Tu posición: $${v.s}$ m`,
        dice: v => (v.s === 23 ? 'Justo: s(4) = 3 + 4 + 16 = 23 m.' : 'Integra dos veces: v = 2t + 1 y s = t² + t + 3. Evalúa en t = 4.') },
        '$v(t) = 2t + 1$ y $s(t) = t^2 + t + 3$, así que $s(4) = 16 + 4 + 3 = 23$ m.')],
  ], 'Integrar da una familia; los datos de partida (un punto, la velocidad y la posición iniciales) escogen la que es.');
}
