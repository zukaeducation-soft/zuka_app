// Álgebra · «Sucesiones y Series» con el molde único (spec 2026-12-26-molde-unico): los juegos de alg-14 a alg-15. Se responden
// moviendo la figura (XG.tacto, XG.ensayo y XG.suelta, js/games/tacto-kit.js). Al fallar por primera vez la escena ejecuta lo que
// puso el estudiante y muestra a dónde lleva: nunca dibuja la respuesta buena. Los datos, en js/courses/algebra-molde.js.
(() => {
  const lista = (n, f) => Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => f(i));
  const c01 = x => Math.max(0, Math.min(1, x)), R = Math.round, r2 = x => Math.round(x * 100) / 100;
  const S = x => String(r2(x)).replace('-', '−');
  const geo = (a, r, n) => lista(n, i => a * r ** i).reduce((x, y) => x + y, 0);
  const salto = (K, x1, x2, y, h, cls) => `<path class="xl ${cls}" d="M${K.n(x1)} ${y} Q${K.n((x1 + x2) / 2)} ${K.n(y - 2 * h)} ${K.n(x2)} ${y}"/>`;
  const regla = (K, X, y, max, cada) => K.l(X(0), y, X(max), y, 'lm') + lista(max / cada + 1, i => K.l(X(i * cada), y, X(i * cada), y + 5, 'lm') + K.t(X(i * cada), y + 18, i * cada, 's tm')).join('');
  const h = XG.asa.h, v = XG.asa.v;

  // ================================================================================================= alg-14 · saltos iguales
  // La cerca: se ven dos postes; se clava el n-ésimo. Al comprobar, se devuelven los saltos desde donde quedó.
  const CX = m => 18 + m * 5;
  XG.tacto('sr-cerca', {
    guia: [['drag', 'Arrastra el poste dorado hasta el metro donde va.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el poste.', alto: () => 176,
    ini: p => ({ x: p.a + 2 * p.d }),
    asas: () => [{ k: 'x', min: 0, max: 60, paso: 1, cara: h, en: q => [CX(q.x), 58], de: x => (x - 18) / 5 }],
    ok: (q, p) => q.x === p.a + (p.n - 1) * p.d, sol: p => ({ x: p.a + (p.n - 1) * p.d }), texto: p => `metro ${p.a + (p.n - 1) * p.d}`,
    vivo: (q, p) => `Poste ${p.n}: metro ${q.x}`,
    dib(q, K, p, f) {
      const poste = (x, cls, y = 84) => K.r(x - 4, y, 8, 128 - y, cls, 2);
      let s = K.r(8, 128, 324, 9, 'fz', 2) + regla(K, CX, 140, 60, 10);
      [0, 1].forEach(i => { s += poste(CX(p.a + i * p.d), 'fa') + K.t(CX(p.a + i * p.d), 76, i + 1, 's ta'); });
      s += poste(CX(q.x), 'fg', 72) + K.t(CX(q.x), 34, `poste ${p.n}`, 's tg');
      // Hacia atrás desde el poste: n − 1 saltos deberían terminar en el primero.
      for (let i = 0; i < p.n - 1; i++) { const x1 = CX(q.x - i * p.d), x2 = CX(q.x - (i + 1) * p.d); s += K.f(c01(f * (p.n - 1) - i), salto(K, x1, x2, 126, 11, 'lg gr')); }
      return s;
    },
    aviso: (q, p) => (q.x === p.a + p.n * p.d ? 'Diste un salto de más: al primer poste se llega sin saltar.' : q.x === (p.n - 1) * p.d ? `Contaste desde el metro 0, pero la cerca empieza en el ${p.a}.` : `Devolviendo ${p.n - 1} saltos de ${p.d} m desde tu poste no se llega al primero.`),
    bien: (q, p) => `Son ${p.n - 1} saltos de ${p.d} m desde el metro ${p.a}: el poste queda en el ${p.a + (p.n - 1) * p.d}.`,
    lee: (q, p) => `$${p.a} + ${p.n - 1} \\cdot ${p.d} = ${p.a + (p.n - 1) * p.d}$`,
  });

  // La escalera con dos peldaños conocidos: se ponen el primero y el último.
  const EX = i => 34 + (i - 0.5) * 28, EY = y => 158 - y * 0.8;
  const eD = p => (p.hj - p.hi) / (p.j - p.i), eA = p => p.hi - (p.i - 1) * eD(p), eZ = p => eA(p) + 9 * eD(p);
  XG.tacto('sr-escalera', {
    guia: [['drag', 'Sube o baja el primer peldaño y el último hasta su altura.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el primer peldaño y el último.', alto: () => 182,
    ini: () => ({ a: 10, z: 100 }),
    asas: () => [['a', 1], ['z', 10]].map(([k, i]) => ({ k, min: 0, max: 170, paso: 2, cara: v, en: q => [EX(i), EY(q[k])], de: (x, y) => (158 - y) / 0.8 })),
    ok: (q, p) => q.a === eA(p) && q.z === eZ(p), sol: p => ({ a: eA(p), z: eZ(p) }), texto: p => `${eA(p)} cm y ${eZ(p)} cm`,
    vivo: q => `Primero: ${q.a} cm · Décimo: ${q.z} cm`,
    dib(q, K, p, f) {
      let s = K.l(20, 158, 326, 158, 'lm');
      for (let i = 1; i <= 10; i++) {
        const fijo = i === p.i ? p.hi : i === p.j ? p.hj : null, y = i === 1 ? q.a : i === 10 ? q.z : fijo;
        if (y != null) s += K.r(EX(i) - 12, EY(y), 24, y * 0.8, fijo != null ? 'fa' : 'fg', 2) + (fijo != null ? K.t(EX(i), EY(y) - 8, y, 's ta') : '');
        else s += K.f(f, K.r(EX(i) - 12, EY(q.a + (q.z - q.a) * (i - 1) / 9), 24, (q.a + (q.z - q.a) * (i - 1) / 9) * 0.8, 'fn d', 2));
        s += K.t(EX(i), 174, i, 's tm');
      }
      return s + K.f(f, K.l(EX(1), EY(q.a), EX(10), EY(q.z), 'lg d'));
    },
    aviso: (q, p) => (q.a === eA(p) ? 'El primero está bien. Cuenta cuántos saltos faltan hasta el décimo.' : q.z === eZ(p) ? 'El último está bien. Ahora devuélvete hasta el primero, salto por salto.' : `Entre los peldaños ${p.i} y ${p.j} hay ${p.j - p.i} saltos: reparte ahí lo que sube.`),
    bien: (q, p) => `${p.hj - p.hi} cm en ${p.j - p.i} saltos son ${eD(p)} por peldaño: va de ${eA(p)} a ${eZ(p)}.`,
    lee: (q, p) => `$d = \\tfrac{${p.hj} - ${p.hi}}{${p.j} - ${p.i}} = ${eD(p)}$`,
  });

  // Dos puertas y un tope: se elige la separación y cuántos faroles, y se enciende la calle.
  const pasa = (q, p, m) => (m - p.a) % q.d === 0 && (m - p.a) / q.d < q.n;
  XG.ensayo('sr-puerta', {
    guia: [['drag', 'Arrastra el segundo farol, elige cuántos compras y toca ▶ para encender.', { tile: '●', slot: 'ahí' }]],
    pie: 'Separa los faroles, elige cuántos y enciende.', alto: () => 206, ms: 1900, lanza: () => [314, 182],
    ini: () => ({ d: 5, n: 3 }),
    asas: p => [{ k: 'd', min: 2, max: p.dmax, paso: 1, cara: h, en: q => [CX(p.a + q.d), 40], de: x => (x - 18) / 5 - p.a },
      { k: 'n', min: 2, max: 10, paso: 1, cara: h, teclaH: true, en: q => [90 + (q.n - 2) * 22, 182], de: x => (x - 90) / 22 + 2 }],
    logra: (q, p) => pasa(q, p, p.m1) && p.a + (q.n - 1) * q.d === p.m2,
    resultado: (q, p) => { const z = p.a + (q.n - 1) * q.d; return !pasa(q, p, p.m1) ? 'La primera puerta quedó sin farol.' : z < p.m2 ? 'No alcanzó para llegar a la segunda puerta.' : z > p.m2 ? 'Los faroles se pasaron de la segunda puerta.' : 'Las dos puertas quedaron alumbradas y no sobró ninguno.'; },
    sol: p => p.sol, texto: p => `${p.sol.n} faroles, cada ${p.sol.d} m`,
    aviso: (q, p) => `Los saltos deben salir justos dos veces: en los ${p.m1 - p.a} m hasta la primera puerta y en los ${p.m2 - p.a} m hasta la segunda.`,
    bien: (q, p) => `${p.m2 - p.a} ÷ ${q.d} = ${(p.m2 - p.a) / q.d} saltos, y con el primero son ${q.n} faroles.`,
    lee: (q, p) => `$${p.a} + ${q.n - 1} \\cdot ${q.d} = ${p.a + (q.n - 1) * q.d}$`,
    dib(q, K, p, t, mem) {
      const farol = (x, on) => K.f(on ? 1 : 0.4, (on ? K.p([[x, 48], [x - 9, 126], [x + 9, 126]], 'ag') : '') + K.l(x, 126, x, 46, 'lm gr') + K.c(x, 42, 5.5, on ? 'fG' : 'fc'));
      let s = K.r(8, 126, 324, 8, 'fz', 2) + regla(K, CX, 137, 60, 10);
      [p.m1, p.m2].forEach(m => { s += K.r(CX(m) - 8, 98, 16, 28, 'fg', 2) + K.t(CX(m), 22, `${m} m`, 's tg'); });
      mem.rastros.forEach(r => { s += K.f(0.35, lista(r.v.n, i => (CX(p.a + i * r.v.d) < 334 ? K.c(CX(p.a + i * r.v.d), 122, 3, 'fF') : '')).join('')); });
      s += farol(CX(p.a), true) + (t === 0 ? farol(CX(p.a + q.d), false) : '');
      for (let i = 1; i < q.n; i++) { const x = CX(p.a + i * q.d); if (t * q.n > i && x < 334) s += farol(x, true); }
      s += K.t(12, 186, 'faroles', 's tm', 'start') + K.l(90, 182, 266, 182, 'lm gr') + lista(9, i => K.l(90 + i * 22, 178, 90 + i * 22, 186, 'lm')).join('');
      return s + K.t(90 + (q.n - 2) * 22, 164 + 40, R(q.n), 's tg');
    },
  });

  // La marea que baja: se elige en qué lectura el agua llega a la marca. Al comprobar, el agua baja hasta esa lectura.
  const MY = y => 146 - y * 1.25, LX = n => 62 + (n - 1) * 19;
  XG.tacto('sr-mareas', {
    guia: [['drag', 'Lleva la señal hasta la lectura en que el agua toca la marca.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la señal de la lectura.', alto: () => 206, vive: true, ms: 1700,
    ini: () => ({ n: 1 }),
    asas: () => [{ k: 'n', min: 1, max: 14, paso: 1, cara: h, en: q => [LX(q.n), 170], de: x => (x - 62) / 19 + 1 }],
    ok: (q, p) => q.n === (p.a - p.m) / p.b + 1, sol: p => ({ n: (p.a - p.m) / p.b + 1 }), texto: p => `lectura ${(p.a - p.m) / p.b + 1}`,
    vivo: q => `Lectura ${q.n}`,
    dib(q, K, p, f, mem) {
      const y = MY(p.a - p.b * (q.n - 1) * f), o = mem.reloj || 0, on = lista(17, i => [20 + i * 18.75, y + Math.sin(i * 0.9 + o * 1.6) * 2]);
      return K.p([[20, 150], ...on, [320, 150]], 'ag') + K.pl(on, 'la gr') + K.r(262, 26, 14, 124, 'fz', 2) + K.r(250, 20, 70, 8, 'fz', 2)
        + K.l(236, MY(p.m), 290, MY(p.m), 'lg gr') + K.t(230, MY(p.m) + 5, `${p.m} cm`, 's tg', 'end') + K.t(26, MY(p.a) - 8, `${p.a} cm`, 's ta', 'start')
        + K.t(10, 200, 'lectura', 's tm', 'start') + K.l(LX(1), 170, LX(14), 170, 'lm') + lista(14, i => K.t(LX(i + 1), 200, i + 1, 's tm')).join('');
    },
    aviso: (q, p) => (q.n === (p.a - p.m) / p.b ? 'Esos son los descensos. La primera lectura se tomó antes de que bajara.' : p.a - p.b * (q.n - 1) > p.m ? 'En esa lectura el agua todavía está por encima de la marca.' : 'En esa lectura el agua ya pasó la marca hacia abajo.'),
    bien: (q, p) => `Bajó ${p.a - p.m} cm, de a ${p.b}: ${(p.a - p.m) / p.b} descensos, y es la lectura ${(p.a - p.m) / p.b + 1}.`,
    lee: (q, p) => `$${p.a} - ${(p.a - p.m) / p.b} \\cdot ${p.b} = ${p.m}$`,
  });

  XG.suelta('sr-canguro', {
    guia: [['drag', 'Clava la bandera donde caerá la huella que piden y suelta: el canguro sale.', { tile: '●', slot: 'ahí' }]],
    alto: 160, ms: 2000,
    asa: () => ({ min: 0, max: 60, paso: 1, ini: 30, cara: h, en: x => [CX(x), 46], de: px => (px - 18) / 5 }),
    meta: t => t.a + (t.n - 1) * t.d,
    dib(t, x, K, p, f) {
      const u = f * (t.n - 1), i = Math.min(t.n - 2, Math.floor(u)), k = u - i, px = CX(t.a + u * t.d), py = 112 - Math.sin(Math.PI * c01(k)) * 34;
      let s = K.r(8, 122, 324, 6, 'fz', 2) + regla(K, CX, 130, 60, 10) + K.l(CX(x), 122, CX(x), 46, 'lg gr') + K.p([[CX(x), 60], [CX(x) + 20, 67], [CX(x), 74]], 'fG');
      s += lista(t.n, j => (j <= u + 0.001 ? K.c(CX(t.a + j * t.d), 119, 3.5, 'fA') + K.t(CX(t.a + j * t.d), 114 - (j === i && k < 1 ? 60 : 8), j + 1, 's ta') : '')).join('');
      return s + K.c(px, py, 9, 'fF') + K.c(px + (t.d > 0 ? 7 : -7), py - 9, 5, 'fF') + K.l(px, py, px - (t.d > 0 ? 14 : -14), py + 8, 'lf gr');
    },
    falla: (t, x) => (x === t.a + t.n * t.d ? 'Le contaste un salto de más: la huella 1 es la de salida.' : `La huella ${t.n} se alcanza con ${t.n - 1} saltos.`),
    cuenta: t => `$${t.a} ${t.d < 0 ? "-" : "+"} ${t.n - 1} \\cdot ${Math.abs(t.d)} = ${t.a + (t.n - 1) * t.d}$`,
  });

  // ============================================================================================== alg-14b · sumar por parejas
  const tot = p => p.n * (2 * p.a + (p.n - 1) * p.d) / 2;
  // Ladrillos apilados en escalera: se arma un rectángulo del mismo número de filas. Al comprobar, los ladrillos se acomodan en él.
  XG.tacto('sr-nivela', {
    guia: [['drag', 'Arrastra el borde del marco hasta que quepan justos todos los ladrillos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el borde del marco.', alto: () => 188,
    ini: p => ({ w: p.a }),
    asas: () => [{ k: 'w', min: 2, max: 16, paso: 1, cara: h, en: q => [178 + q.w * 8.6, 90], de: x => (x - 178) / 8.6 }],
    ok: (q, p) => q.w * p.n === tot(p), sol: p => ({ w: tot(p) / p.n }), texto: p => `${tot(p) / p.n} en cada fila`,
    vivo: (q, p) => `${p.n} filas de ${q.w}`,
    dib(q, K, p, f) {
      const H = 138 / p.n, y = i => 20 + i * H + H / 2; let s = '', k = 0;
      for (let i = 0; i < p.n; i++) {
        const m = p.a + i * p.d;
        for (let j = 0; j < m; j++, k++) {
          const W = Math.max(1, R(q.w)), fila = Math.floor(k / W), fuera = fila >= p.n, x2 = 178 + (k % W + 0.5) * 8.6, y2 = fuera ? 176 : y(p.n - 1 - fila), g = c01(f * 2 - k / tot(p));
          s += K.r(K.lerp(22 + j * 9.4, fuera ? 182 + (k - W * p.n) * 6 : x2, g) - 4, K.lerp(y(i), y2, g) - 4, 7.8, 8, fuera && g > 0.5 ? 'fF' : 'fA', 1.5);
        }
        s += K.f(1 - f, K.t(8, y(i) + 4, m, 's tm'));
      }
      return s + K.r(174, 16, q.w * 8.6 + 4, 146, 'fn', 4) + K.f(1 - f, K.t(178 + q.w * 4.3, 178, `${p.n} filas iguales`, 's tg'));
    },
    aviso: (q, p) => (q.w === p.a + (p.n - 1) * p.d ? 'Ese marco sirve para la fila más larga, pero las demás tienen menos.' : q.w * p.n < tot(p) ? 'Quedaron ladrillos por fuera: el marco es angosto.' : 'Quedaron huecos: el marco es más ancho de lo que hace falta.'),
    bien: (q, p) => `El promedio de ${p.a} y ${p.a + (p.n - 1) * p.d} es ${tot(p) / p.n}: ${p.n} filas de ${tot(p) / p.n} son ${tot(p)} ladrillos.`,
    lee: (q, p) => `$${p.n} \\cdot \\tfrac{${p.a} + ${p.a + (p.n - 1) * p.d}}{2} = ${tot(p)}$`,
  });

  // El abanico: cada número con su pareja del otro lado; todas las parejas suman igual.
  const AX = (p, i) => 26 + i * 288 / (p.n - 1), aV = (p, i) => p.a + i * p.d;
  XG.tacto('sr-abanico', {
    guia: [['drag', 'Lleva la punta de cada cinta hasta el número que hace la misma suma.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la punta de cada cinta.', alto: () => 186,
    ini: p => ({ x: p.i + 1, y: p.j + 1 }),
    asas: p => [['x', 138], ['y', 162]].map(([k, y]) => ({ k, min: 0, max: p.n - 1, paso: 1, cara: h, en: q => [AX(p, q[k]), y], de: x => (x - 26) * (p.n - 1) / 288 })),
    ok: (q, p) => q.x === p.n - 1 - p.i && q.y === p.n - 1 - p.j, sol: p => ({ x: p.n - 1 - p.i, y: p.n - 1 - p.j }),
    texto: p => `${aV(p, p.i)} con ${aV(p, p.n - 1 - p.i)} y ${aV(p, p.j)} con ${aV(p, p.n - 1 - p.j)}`,
    vivo: (q, p) => `${aV(p, p.i)} con ${aV(p, q.x)} · ${aV(p, p.j)} con ${aV(p, q.y)}`,
    dib(q, K, p, f) {
      const arco = (i, j, alto, cls) => salto(K, AX(p, i), AX(p, j), 92, alto, cls);
      let s = lista(p.n, i => K.r(AX(p, i) - 13, 94, 26, 26, i === p.i || i === R(q.x) ? 'fg' : i === p.j || i === R(q.y) ? 'ff' : 'fa', 6) + K.t(AX(p, i), 112, aV(p, i), 's')).join('');
      s += arco(0, p.n - 1, 40, 'la gr') + arco(p.i, q.x, 26, 'lg gr') + arco(p.j, q.y, 13, 'lf gr') + K.t(170, 32, `${aV(p, 0)} + ${aV(p, p.n - 1)}`, 's ta');
      s += K.l(AX(p, q.x), 120, AX(p, q.x), 138, 'lg') + K.l(AX(p, q.y), 120, AX(p, q.y), 162, 'lf');
      return s + K.f(f, K.t(14, 182, `${aV(p, p.i)} + ${aV(p, R(q.x))} = ${aV(p, p.i) + aV(p, R(q.x))}`, 's tg', 'start') + K.t(326, 182, `${aV(p, p.j)} + ${aV(p, R(q.y))} = ${aV(p, p.j) + aV(p, R(q.y))}`, 's tf', 'end'));
    },
    aviso: (q, p) => `Cada cinta debe sumar lo mismo que los extremos: ${aV(p, 0)} + ${aV(p, p.n - 1)}. Alguna de las tuyas da otra cosa.`,
    bien: (q, p) => `Las ${p.n / 2} parejas suman ${aV(p, 0) + aV(p, p.n - 1)}: en total, ${tot(p)}.`,
    lee: (q, p) => `$${p.n / 2} \\cdot ${aV(p, 0) + aV(p, p.n - 1)} = ${tot(p)}$`,
  });

  // La pila de latas: cuántas filas y cuántas latas pedir. Al lanzar se arma de arriba hacia abajo.
  const lF = p => (p.z - p.a) / p.d + 1, lT = p => lF(p) * (p.a + p.z) / 2;
  const armadas = (q, p) => { let k = q.L, n = 0; while (n < q.n && k >= p.a + n * p.d) { k -= p.a + n * p.d; n++; } return { n, sobra: k }; };
  XG.ensayo('sr-latas', {
    guia: [['drag', 'Elige cuántas filas y cuántas latas pides, y toca ▶ para armar la pila.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige filas y latas, y arma la pila.', alto: () => 226, ms: 2200, lanza: () => [314, 24],
    ini: () => ({ n: 3, L: 30 }),
    asas: () => [{ k: 'n', min: 1, max: 10, paso: 1, cara: h, teclaH: true, en: q => [90 + (q.n - 1) * 20, 176], de: x => (x - 90) / 20 + 1 },
      { k: 'L', min: 30, max: 120, paso: 3, cara: h, teclaH: true, en: q => [90 + (q.L - 30) * 2, 208], de: x => (x - 90) / 2 + 30 }],
    logra: (q, p) => q.n === lF(p) && q.L === lT(p),
    resultado: (q, p) => { const a = armadas(q, p), ult = p.a + (q.n - 1) * p.d; return a.n < q.n ? `Se acabaron las latas en la fila ${a.n + 1}.` : ult !== p.z ? `La fila de abajo quedó de ${ult} latas, no de ${p.z}.` : a.sobra ? `La pila quedó bien, pero sobraron ${a.sobra} latas.` : 'La pila quedó completa y no sobró ninguna.'; },
    sol: p => ({ n: lF(p), L: lT(p) }), texto: p => `${lF(p)} filas y ${lT(p)} latas`,
    aviso: (q, p) => (q.n === lF(p) ? 'Las filas están bien. Para las latas, junta la fila de arriba con la de abajo y recuerda la mitad.' : `Primero las filas: de ${p.a} a ${p.z} se sube de a ${p.d}. Cuenta esos saltos y suma la primera fila.`),
    bien: (q, p) => `${lF(p) - 1} saltos dan ${lF(p)} filas, y ${lF(p)} · ${p.a + p.z} ÷ 2 = ${lT(p)} latas.`,
    lee: (q, p) => { const z = p.a + (q.n - 1) * p.d; return `$\\tfrac{${q.n} \\cdot (${p.a} + ${z})}{2} = ${q.n * (p.a + z) / 2}$`; },
    dib(q, K, p, t) {
      const a = armadas(q, p), fila = i => lista(p.a + i * p.d, j => K.r(155 + (j - (p.a + i * p.d) / 2) * 13, 157 - (q.n - i) * 14, 11.5, 12.5, i % 2 ? 'fg' : 'fa', 2)).join('');
      let s = K.l(20, 158, 300, 158, 'lm') + (t === 0 ? fila(0) + K.t(150, 11, `…de ${p.d} en ${p.d} hasta ${p.z} abajo`, 's tm') : '');
      if (t > 0) for (let i = 0; i < a.n; i++) s += K.f(c01(t * (a.n + 0.5) - i), fila(i));
      s += K.t(12, 180, 'filas', 's tm', 'start') + K.l(90, 176, 270, 176, 'lm gr') + K.t(328, 180, R(q.n), 'tg', 'end');
      return s + K.t(12, 212, 'latas', 's tm', 'start') + K.l(90, 208, 270, 208, 'lm gr') + K.t(328, 212, R(q.L), 'tg', 'end');
    },
  });

  // Los impares en escuadras: de qué lado queda el cuadrado.
  XG.tacto('sr-esquina', {
    guia: [['drag', 'Arrastra la esquina del marco hasta el tamaño del cuadrado.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la esquina del marco.', alto: () => 196,
    ini: () => ({ n: 2 }),
    asas: () => [{ k: 'n', min: 1, max: 11, paso: 1, cara: XG.asa.xy, en: q => [24 + q.n * 14 + 8, 10 + q.n * 14 + 8], de: (x, y) => Math.max(x - 32, y - 18) / 14 }],
    ok: (q, p) => q.n === (p.u + 1) / 2, sol: p => ({ n: (p.u + 1) / 2 }), texto: p => `lado ${(p.u + 1) / 2}`,
    vivo: q => `Lado ${q.n}`,
    dib(q, K, p, f) {
      let s = lista(12, i => K.l(24 + i * 14, 10, 24 + i * 14, 164, 'lr') + K.l(24, 10 + i * 14, 178, 10 + i * 14, 'lr')).join('');
      for (let k = 0; k < q.n; k++) { let e = ''; for (let j = 0; j <= k; j++) { e += K.r(25 + k * 14, 11 + j * 14, 12, 12, k % 2 ? 'fg' : 'fa', 2); if (j < k) e += K.r(25 + j * 14, 11 + k * 14, 12, 12, k % 2 ? 'fg' : 'fa', 2); } s += K.f(c01(f * (q.n + 1) - k), e); }
      s += K.r(24, 10, q.n * 14, q.n * 14, 'fn', 2);
      return s + K.t(262, 50, `1 + 3 + 5 + …`, '') + K.t(262, 74, `… + ${p.u}`, 'tg') + K.f(f, K.t(262, 118, 'tu última escuadra', 's tm') + K.t(262, 140, `${2 * R(q.n) - 1} baldosas`, 's ta'));
    },
    aviso: (q, p) => `Con ese lado, la última escuadra lleva ${2 * q.n - 1} baldosas y debía llevar ${p.u}.`,
    bien: (q, p) => `De 1 a ${p.u} hay ${(p.u + 1) / 2} impares: el cuadrado es de ${(p.u + 1) / 2} por ${(p.u + 1) / 2}.`,
    lee: (q, p) => `$1 + 3 + \\cdots + ${p.u} = ${(p.u + 1) / 2}^2 = ${((p.u + 1) / 2) ** 2}$`,
  });

  // La báscula: de un lado la pila en escalera; del otro, el peso que pone el estudiante.
  XG.suelta('sr-bascula', {
    guia: [['drag', 'Pon el peso igual al total de cajas y suelta: la báscula se mueve.', { tile: '●', slot: 'ahí' }]],
    alto: 206, ms: 1500,
    asa: () => ({ min: 0, max: 120, paso: 5, ini: 0, cara: h, en: x => [30 + x * 2.33, 176], de: px => (px - 30) / 2.33 }),
    meta: t => tot(t),
    dib(t, x, K, p, f) {
      const g = Math.max(-1, Math.min(1, (x - tot(t)) / 30)) * Math.sin(Math.min(1, f) * Math.PI / 2) * 16, yi = 116 - g, yd = 116 + g, u = Math.min(6, 120 / (t.a + (t.n - 1) * t.d)), hh = Math.min(13, 92 / t.n);
      let s = K.p([[170, 118], [156, 150], [184, 150]], 'fz') + K.l(80, yi, 260, yd, 'gr') + K.l(18, yi, 146, yi, 'la gr') + K.l(204, yd, 316, yd, 'lg gr');
      for (let i = 0; i < t.n; i++) { const m = t.a + i * t.d, y = yi - (t.n - i) * hh; s += lista(m, j => K.r(20 + j * u, y, u - 1, hh - 1.5, i % 2 ? 'fg' : 'fa', 1)).join(''); }
      const k = 18 + x * 0.32;
      s += K.p([[260 - k * 0.7, yd - 1], [260 + k * 0.7, yd - 1], [260 + k * 0.5, yd - k], [260 - k * 0.5, yd - k]], 'fG') + K.t(260, yd - k - 8, x, '');
      return s + K.l(30, 176, 309.6, 176, 'lm gr') + lista(7, i => K.t(30 + i * 20 * 2.33, 202, i * 20, 's tm')).join('');
    },
    falla: (t, x) => (x === 2 * tot(t) ? 'Pesaste dos pilas: faltó tomar la mitad.' : x < tot(t) ? 'La pila pesa más que eso.' : 'La pila pesa menos que eso.'),
    cuenta: t => `$\\tfrac{${t.n} \\cdot (${t.a} + ${t.a + (t.n - 1) * t.d})}{2} = ${tot(t)}$`,
  });

  // ============================================================================================ alg-14c · multiplicar siempre
  // El árbol que se parte: cuántas puntas hay en el nivel n. Al comprobar, se desanda dividiendo.
  XG.tacto('sr-ramas', {
    guia: [['drag', 'Lleva la señal hasta el número de puntas del nivel que piden.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la señal.', alto: () => 210,
    ini: () => ({ x: 0 }),
    asas: () => [{ k: 'x', min: 0, max: 180, paso: 6, cara: h, en: q => [26 + q.x * 1.6, 172], de: x => (x - 26) / 1.6 }],
    ok: (q, p) => q.x === p.a * p.r ** (p.n - 1), sol: p => ({ x: p.a * p.r ** (p.n - 1) }), texto: p => `${p.a * p.r ** (p.n - 1)} puntas`,
    vivo: (q, p) => `Nivel ${p.n}: ${q.x} puntas`,
    dib(q, K, p, f) {
      const X = (n, i) => 14 + (i + 0.5) * 236 / (p.a * p.r ** (n - 1)), Y = n => 146 - n * 30; let s = K.r(126, 138, 12, 16, 'fz', 2);
      for (let n = 1; n <= 2; n++) for (let i = 0; i < p.a * p.r ** (n - 1); i++) s += K.l(n === 1 ? 132 : X(n - 1, Math.floor(i / p.r)), n === 1 ? 140 : Y(n - 1), X(n, i), Y(n), 'la' + (n === 1 ? ' gr' : '')) + K.c(X(n, i), Y(n), 4, 'fA');
      for (let n = 3; n <= p.n; n++) s += K.l(20, Y(n), 246, Y(n), 'lm d');
      for (let n = 1; n <= p.n; n++) s += K.t(262, Y(n) + 4, `nivel ${n}`, 's tm', 'start');
      // Lo que puso, partido entre r nivel por nivel hacia abajo.
      for (let n = p.n; n >= 1; n--) s += K.f(c01(f * p.n - (p.n - n)), K.t(332, Y(n) + 4, S(q.x / p.r ** (p.n - n)), 's tg', 'end'));
      return s + K.l(26, 172, 314, 172, 'lm gr') + lista(7, i => K.t(26 + i * 48, 200, i * 30, 's tm')).join('');
    },
    aviso: (q, p) => (q.x === p.a * p.r ** p.n ? 'Multiplicaste una vez de más: en el nivel 1 todavía no se ha partido nada.' : `Devolviéndote entre ${p.r} en cada nivel, abajo no quedan ${p.a} ramas.`),
    bien: (q, p) => `Se multiplica por ${p.r} ${p.n - 1} veces: ${p.a} · ${p.r ** (p.n - 1)} = ${p.a * p.r ** (p.n - 1)} puntas.`,
    lee: (q, p) => `$${p.a} \\cdot ${p.r}^{${p.n - 1}} = ${p.a * p.r ** (p.n - 1)}$`,
  });

  // Diseñar la cadena: cuántos empiezan y a cuántos les pasa cada uno para que una ronda llegue justo a la meta.
  XG.ensayo('sr-alcanza', {
    guia: [['drag', 'Elige cuántos empiezan y a cuántos les pasa cada uno; toca ▶ para mandar el mensaje.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige cuántos empiezan y a cuántos les pasa cada uno.', alto: () => 226, ms: 2200, lanza: () => [314, 190],
    ini: () => ({ a: 1, r: 1 }),
    asas: () => [['a', 8, 176, 22], ['r', 5, 206, 38.5]].map(([k, mx, y, u]) => ({ k, min: 1, max: mx, paso: 1, cara: h, teclaH: true, en: q => [112 + (q[k] - 1) * u, y], de: x => (x - 112) / u + 1 })),
    logra: (q, p) => q.a * q.r ** (p.n - 1) === p.m,
    resultado: (q, p) => { const y = q.a * q.r ** (p.n - 1); return y === p.m ? `En la ronda ${p.n} les llegó justo a ${p.m}.` : `En la ronda ${p.n} les llegó a ${y}: ${y < p.m ? "faltaron" : "sobraron"} ${Math.abs(p.m - y)}.`; },
    sol: p => p.sol, texto: p => `empiezan ${p.sol.a} y cada uno se lo pasa a ${p.sol.r}`,
    aviso: (q, p) => `Hasta la ronda ${p.n} se multiplica ${p.n - 1} veces por lo mismo. Prueba qué número, usado ${p.n - 1} veces, cabe justo en ${p.m}.`,
    bien: (q, p) => `${q.a} · ${lista(p.n - 1, () => q.r).join(" · ")} = ${p.m}.`,
    lee: (q, p) => `$${q.a} \\cdot ${q.r}^{${p.n - 1}} = ${q.a * q.r ** (p.n - 1)}$`,
    dib(q, K, p, t, mem) {
      let s = K.l(16, 144, 324, 144, 'lm');
      for (let i = 0; i < p.n; i++) {
        const c = R(q.a * q.r ** i), x = 48 + i * 82, ve = t > 0 ? c01(t * p.n - i) : i === 0 ? 1 : 0, col = 9, m = Math.min(c, 126);
        s += K.f(ve, lista(m, j => K.c(x + (j % col - (Math.min(m, col) - 1) / 2) * 7.4, 136 - Math.floor(j / col) * 7.4, 2.8, i % 2 ? 'fG' : 'fA')).join('') + K.t(x, 124 - Math.floor((m - 1) / col) * 7.4, c, 's')) + K.t(x, 159, `ronda ${i + 1}`, 's tm');
        if (i === p.n - 1) { s += K.r(x - 38, 6, 76, 20, 'fg', 5) + K.t(x, 21, `meta: ${p.m}`, 's'); if (t === 0) s += mem.rastros.map((r, j) => K.t(x, 48 + j * 16, `antes: ${r.v.a * r.v.r ** (p.n - 1)}`, 's tm')).join(''); }
      }
      s += K.t(12, 180, 'empiezan', 's tm', 'start') + K.l(112, 176, 266, 176, 'lm gr') + K.t(92, 180, R(q.a), 'tg', 'end');
      return s + K.t(12, 210, 'cada uno a', 's tm', 'start') + K.l(112, 206, 266, 206, 'lm gr') + K.t(92, 210, R(q.r), 'tg', 'end');
    },
  });

  // La lámpara que se mece: a un lado y al otro, cada vez menos.
  const GX = i => 48 + i * 82, GY = y => 94 - y * 9.4;
  XG.tacto('sr-mesa', {
    guia: [['drag', 'Sube o baja cada punto: el signo dice de qué lado va.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los tres puntos.', alto: () => 196,
    ini: () => ({ b: 0, c: 0, d: 0 }),
    asas: () => ['b', 'c', 'd'].map((k, i) => ({ k, min: -9, max: 9, paso: 1, cara: v, en: q => [GX(i + 1), GY(q[k])], de: (x, y) => (94 - y) / 9.4 })),
    ok: (q, p) => ['b', 'c', 'd'].every((k, i) => q[k] === p.a * p.r ** (i + 1)), sol: p => Object.fromEntries(['b', 'c', 'd'].map((k, i) => [k, p.a * p.r ** (i + 1)])),
    texto: p => [1, 2, 3].map(i => S(p.a * p.r ** i)).join(', '),
    vivo: (q, p) => [p.a, q.b, q.c, q.d].map(S).join(' · '),
    dib(q, K, p, f) {
      const ys = [p.a, q.b, q.c, q.d]; let s = K.l(16, 94, 328, 94, 'lm') + K.t(12, 20, '+', 'tm') + K.t(12, 186, '−', 'tm') + lista(9, i => K.l(20, GY((i - 4) * 2), 326, GY((i - 4) * 2), 'lr')).join('');
      s += ys.map((y, i) => K.l(GX(i), 94, GX(i), GY(y), 'la gr') + (i ? '' : K.c(GX(0), GY(y), 8, 'fA') + K.t(GX(0) + 16, GY(y) + 5, y, 'ta', 'start'))).join('');
      return s + K.f(f, K.pl(ys.map((y, i) => [GX(i), GY(y)]), 'lg d') + [0, 1, 2].map(i => K.t((GX(i) + GX(i + 1)) / 2, 190, ys[i] ? `× ${S(ys[i + 1] / ys[i])}` : '× ?', 's tg')).join(''));
    },
    aviso: (q, p) => (q.b * p.a > 0 ? 'La razón es negativa: en cada paso se cambia de lado.' : q.b !== p.a * p.r ? 'Mira el segundo: es el primero multiplicado por la razón, con su signo.' : 'El segundo está bien. Repite lo mismo desde ahí: cambia de lado y encoge.'),
    bien: (q, p) => `Cada uno es el anterior por ${S(p.r)}: cambia de signo y se encoge a la mitad.`,
    lee: (q, p) => `$${p.a}, \\ ${p.a * p.r}, \\ ${p.a * p.r ** 2}, \\ ${p.a * p.r ** 3}$`,
  });

  // Cuatro cuadros que crecen con la misma razón: se ajustan los dos de en medio.
  const QX = [30, 96, 186, 282], QU = 3.1;
  XG.tacto('sr-cuadros', {
    guia: [['drag', 'Estira los dos cuadros de en medio hasta que todos crezcan con la misma razón.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra el borde de los dos cuadros de en medio.', alto: () => 180,
    ini: p => ({ b: p.w[0] + 1, c: p.w[0] + 1 }),
    asas: p => ['b', 'c'].map((k, i) => ({ k, min: p.w[0], max: p.w[3], paso: 1, cara: v, en: q => [QX[i + 1], 132 - q[k] * QU], de: (x, y) => (132 - y) / QU })),
    ok: (q, p) => q.b === p.w[1] && q.c === p.w[2], sol: p => ({ b: p.w[1], c: p.w[2] }), texto: p => `${p.w[1]} cm y ${p.w[2]} cm`,
    vivo: (q, p) => `${p.w[0]} · ${q.b} · ${q.c} · ${p.w[3]} cm`,
    dib(q, K, p, f) {
      const w = [p.w[0], q.b, q.c, p.w[3]]; let s = K.l(8, 132, 332, 132, 'lm');
      w.forEach((l, i) => { const L = l * QU; s += K.r(QX[i] - L / 2, 132 - L, L, L, i % 3 ? 'fg' : 'fa', 3) + K.p([[QX[i] - L * 0.36, 132 - L * 0.12], [QX[i] - L * 0.08, 132 - L * 0.62], [QX[i] + L * 0.36, 132 - L * 0.12]], 'fz sn') + K.t(QX[i], 149, R(l), 's' + (i % 3 ? ' tg' : ' ta')); });
      return s + K.f(f, [0, 1, 2].map(i => K.t((QX[i] + QX[i + 1]) / 2, 172, `× ${S(w[i + 1] / w[i])}`, 's tm')).join(''));
    },
    aviso: (q, p) => ((q.b - p.w[0]) === (q.c - q.b) && Math.abs(p.w[3] - 2 * q.c + q.b) <= 1 ? 'Sumaste lo mismo cada vez. Aquí cada cuadro es el anterior multiplicado por lo mismo.' : `Del primero al último se multiplica por ${p.w[3]}/${p.w[0]} en tres saltos iguales. Los tuyos no salen iguales.`),
    bien: (q, p) => `La razón es ${S(p.w[1] / p.w[0])}: ${p.w.join(", ")}.`,
    lee: (q, p) => `$r^3 = \\tfrac{${p.w[3]}}{${p.w[0]}} \\ \\Rightarrow \\ r = ${r2(p.w[1] / p.w[0])}$`,
  });

  // El aro a la altura de un bote.
  const BH = y => 150 - y * 1.55, BX = i => 34 + i * 74, hB = (t, i) => t.h * (t.p / t.q2) ** i;
  XG.suelta('sr-aro', {
    guia: [['drag', 'Pon el aro a la altura del bote que piden y suelta: cae la pelota.', { tile: '●', slot: 'ahí' }]],
    alto: 180, ms: 2400,
    asa: t => ({ min: 0, max: 80, paso: 5, ini: 0, cara: v, en: x => [BX(t.n) + 34, BH(x)], de: (px, py) => (150 - py) / 1.55 }),
    meta: t => R(hB(t, t.n)),
    dib(t, x, K, p, f) {
      const u = f * (t.n + 0.5), Y = z => { const i = Math.floor(z + 0.5), k = (z - i) * 2; return hB(t, i) * (1 - k * k); }, Z = z => BX(0) + z * 74;
      let s = K.r(8, 154, 324, 7, 'fz', 2) + K.t(BX(0) + 14, BH(t.h) + 4, `${t.h} cm`, 's tf', 'start');
      const pts = []; for (let z = 0; z <= Math.min(u, t.n) + 0.001; z += 0.05) pts.push([Z(z), BH(Y(z))]);
      s += (pts.length > 1 ? K.pl(pts, 'lm d') : '') + `<ellipse class="xl lg gr" cx="${BX(t.n)}" cy="${K.n(BH(x))}" rx="19" ry="6"/>` + K.l(BX(t.n) + 19, BH(x), BX(t.n) + 34, BH(x), 'lg gr');
      s += lista(t.n, i => K.t(BX(i + 1), 176, `bote ${i + 1}`, 's tm')).join('');
      return s + K.c(Z(Math.min(u, t.n)), BH(Y(Math.min(u, t.n))) - 5, 8, 'fF');
    },
    falla: (t, x) => (x > hB(t, t.n) ? 'La pelota no subió tanto: cada bote toma una fracción del anterior.' : 'La pelota subió más: cada bote toma una fracción del anterior, no resta siempre lo mismo.'),
    cuenta: t => `$${t.h} \\cdot (\\tfrac{${t.p}}{${t.q2}})^{${t.n}} = ${R(hB(t, t.n))}$`,
  });

  // =================================================================================== alg-14d · sumas geométricas y sin fin
  // S y rS: se señala qué queda después de restar. Al comprobar, se tachan los que estaban en las dos filas.
  const KX = i => 34 + i * 45;
  XG.tacto('sr-bloques', {
    guia: [['drag', 'Lleva las dos señales a los números que quedan al restar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra las dos señales.', alto: () => 190,
    ini: () => ({ x: 3, y: 3 }),
    asas: p => [['x', 160, 1], ['y', 26, 0]].map(([k, y, mn]) => ({ k, min: mn, max: p.n - 1 + mn, paso: 1, cara: h, en: q => [KX(q[k]), y], de: x => (x - 34) / 45 })),
    ok: (q, p) => q.x === p.n && q.y === 0, sol: p => ({ x: p.n, y: 0 }), texto: p => `${p.a * p.r ** p.n} − ${p.a}`,
    vivo: (q, p) => `${p.r}S − S = ${p.a * p.r ** q.x} − ${p.a * p.r ** q.y}`,
    dib(q, K, p, f) {
      const caja = (i, y, cls) => K.r(KX(i) - 20, y - 14, 40, 28, cls, 7) + K.t(KX(i), y + 5, p.a * p.r ** i, 's');
      let s = K.t(4, 74, 'S', 's ta', 'start') + K.t(332, 124, `${p.r}S`, 's tg', 'end') + lista(p.n, i => caja(i, 70, 'fa')).join('') + lista(p.n, i => caja(i + 1, 118, 'fg')).join('');
      s += K.l(KX(q.x), 146, KX(q.x), 134, 'lg gr') + K.l(KX(q.y), 40, KX(q.y), 54, 'la gr') + K.t(KX(q.x), 186, 'queda', 's tg') + K.t(KX(q.y) + (q.y > 5 ? -18 : 18), 30, 'se resta', 's ta', q.y > 5 ? 'end' : 'start');
      const tacha = (i, y) => K.l(KX(i) - 16, y + 11, KX(i) + 16, y - 11, 'lf gr');
      return s + K.f(f, (q.x >= 1 && q.x < p.n ? tacha(R(q.x), 118) : '') + (q.y >= 1 && q.y < p.n ? tacha(R(q.y), 70) : ''));
    },
    aviso: (q, p) => (q.x === p.n ? 'Lo que queda de abajo está bien. Arriba se resta el número que no tiene igual abajo.' : q.y === 0 ? 'Lo que se resta está bien. Abajo queda el número que no tiene igual arriba.' : 'Los que señalaste están en las dos filas, así que se cancelan. Busca los que no tienen pareja.'),
    bien: (q, p) => `Solo sobreviven las puntas: ${p.a * p.r ** p.n} − ${p.a} = ${p.a * p.r ** p.n - p.a}.`,
    lee: (q, p) => `$S = \\tfrac{${p.a * p.r ** p.n} - ${p.a}}{${p.r} - 1} = ${(p.a * p.r ** p.n - p.a) / (p.r - 1)}$`,
  });

  // El tanque que se llena doblando: cuántos litros el primer día y cuántos días.
  XG.ensayo('sr-tanque', {
    guia: [['drag', 'Elige los litros del primer día y cuántos días; toca ▶ para llenar.', { tile: '●', slot: 'ahí' }]],
    pie: 'Elige los litros del primer día y los días.', alto: () => 226, ms: 2200, lanza: () => [314, 190],
    ini: () => ({ a: 1, n: 2 }),
    asas: () => [['a', 1, 8, 176, 22], ['n', 1, 6, 206, 30.8]].map(([k, mn, mx, y, u]) => ({ k, min: mn, max: mx, paso: 1, cara: h, teclaH: true, en: q => [112 + (q[k] - mn) * u, y], de: x => (x - 112) / u + mn })),
    logra: (q, p) => q.a * (2 ** q.n - 1) === p.V,
    resultado: (q, p) => { const y = q.a * (2 ** q.n - 1); return y === p.V ? `Quedó lleno justo: ${p.V} litros.` : y < p.V ? `Entraron ${y} litros: faltaron ${p.V - y}.` : `Se derramó: echaste ${y} litros.`; },
    sol: p => p.sol, texto: p => `${p.sol.a} litros el primer día, ${p.sol.n} días`,
    aviso: (q, p) => `El total es el primer día por 1, 3, 7, 15, 31 o 63, según los días. ¿Cuál de esos cabe justo en ${p.V}?`,
    bien: (q, p) => `${lista(q.n, i => q.a * 2 ** i).join(" + ")} = ${p.V} litros.`,
    lee: (q, p) => `$${q.a} \\cdot (2^{${q.n}} - 1) = ${q.a * (2 ** q.n - 1)}$`,
    dib(q, K, p, t, mem) {
      const u = 122 / p.V, H = y => 146 - y * u; let s = K.t(262, 20, `${p.V} litros`, 's tg') + K.l(112, H(p.V), 228, H(p.V), 'lg d'), ac = 0;
      mem.rastros.forEach(r => { const y = r.v.a * (2 ** r.v.n - 1); if (y < p.V) s += K.l(232, H(y), 246, H(y), 'lf gr') + K.t(250, H(y) + 4, y, 's tm', 'start'); });
      const n = Math.floor(t * q.n + 0.001);
      for (let i = 0; i < q.n; i++) { const m = q.a * 2 ** i, y = Math.min(m, Math.max(0, p.V - ac)) * c01(t * q.n - i); s += K.r(112, H(ac + y), 116, y * u, i % 2 ? 'fg' : 'fa', 1); ac += m; }
      s += K.pl([[112, 18], [112, 146], [228, 146], [228, 18]], 'gr') + (t > 0 ? K.t(12, 40, `día ${Math.min(q.n, n + 1)}`, '', 'start') : '') + (ac > p.V && t > 0.9 ? K.pl([[228, 20], [238, 34], [238, 146]], 'la gr') : '');
      s += K.t(12, 180, 'día 1, litros', 's tm', 'start') + K.l(112, 176, 266, 176, 'lm gr') + K.t(286, 180, R(q.a), 'tg');
      return s + K.t(12, 210, 'días', 's tm', 'start') + K.l(112, 206, 266, 206, 'lm gr') + K.t(286, 210, R(q.n), 'tg');
    },
  });

  // La rana: a dónde se acerca. Al comprobar se arma la copia encogida: primer salto + fracción de tu total.
  const NX = m => 20 + m * 10, inf = p => p.a * p.q / (p.q - p.p);
  XG.tacto('sr-rana', {
    guia: [['drag', 'Clava la bandera en el metro al que se acercan todos los saltos.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la bandera.', alto: () => 188,
    ini: p => ({ x: p.a }),
    asas: () => [{ k: 'x', min: 0, max: 30, paso: 1, cara: h, en: q => [NX(q.x), 34], de: x => (x - 20) / 10 }],
    ok: (q, p) => q.x === inf(p), sol: p => ({ x: inf(p) }), texto: p => `metro ${inf(p)}`,
    vivo: q => `Bandera en el metro ${q.x}`,
    dib(q, K, p, f) {
      const r = p.p / p.q; let s = regla(K, NX, 92, 30, 5) + K.l(NX(q.x), 34, NX(q.x), 92, 'lg gr') + K.p([[NX(q.x), 48], [NX(q.x) + 18, 54], [NX(q.x), 60]], 'fG');
      s += salto(K, NX(0), NX(p.a), 90, 18, 'la gr') + salto(K, NX(p.a), NX(p.a + p.a * r), 90, 14, 'la gr') + K.t(NX(p.a / 2), 68, `${p.a} m`, 's ta') + K.c(NX(p.a + p.a * r), 84, 7, 'fO') + K.t(NX(p.a + p.a * r) + 12, 80, '…', 'tm', 'start');
      return s + K.f(f, K.r(NX(0), 128, p.a * 10, 16, 'fa', 3) + K.r(NX(p.a), 128, q.x * r * 10 * c01(f), 16, 'fo', 3) + K.l(NX(q.x), 92, NX(q.x), 150, 'lg d')
        + K.t(NX(0), 166, `${p.a} + ${p.p}/${p.q} de ${R(q.x)} = ${S(p.a + q.x * r)}`, 's', 'start'));
    },
    aviso: (q, p) => `El primer salto más ${p.p}/${p.q} de tu total debería dar otra vez tu total, y da ${S(p.a + q.x * p.p / p.q)}.`,
    bien: (q, p) => `El primer salto es ${p.q - p.p}/${p.q} del total: ${p.a} ÷ ${p.q - p.p}/${p.q} = ${inf(p)} m.`,
    lee: (q, p) => `$\\tfrac{${p.a}}{1 - \\tfrac{${p.p}}{${p.q}}} = ${inf(p)}$`,
  });

  // Al revés: el total está dado; se elige hasta dónde llega el segundo salto. Al comprobar, se sigue con esa razón.
  XG.tacto('sr-segundo-salto', {
    guia: [['drag', 'Arrastra hasta donde debe caer el segundo salto.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra la caída del segundo salto.', alto: () => 140, ms: 1900,
    ini: p => ({ x: p.a + 0.5 }),
    asas: p => [{ k: 'x', min: p.a + 0.5, max: p.T, paso: 0.5, cara: h, en: q => [MX(p, q.x), 92], de: x => (x - 20) * p.T * 1.3 / 300 }],
    ok: (q, p) => Math.abs((q.x - p.a) - p.a * (1 - p.a / p.T)) < 1e-9, sol: p => ({ x: p.a + p.a * (1 - p.a / p.T) }), texto: p => `segundo salto de ${S(p.a * (1 - p.a / p.T))} m`,
    vivo: (q, p) => `Segundo salto: ${S(q.x - p.a)} m`,
    dib(q, K, p, f) {
      const X = m => MX(p, m), r = (q.x - p.a) / p.a; let s = K.l(20, 92, 326, 92, 'lm') + K.l(X(p.T), 28, X(p.T), 92, 'lg gr') + K.p([[X(p.T), 28], [X(p.T) + 18, 34], [X(p.T), 40]], 'fG') + K.t(X(p.T), 128, `${p.T} m`, 's tg') + K.t(20, 128, '0', 's tm');
      s += salto(K, X(0), X(p.a), 92, 26, 'la gr') + K.t(X(p.a / 2), 58, `${p.a} m`, 's ta') + salto(K, X(p.a), X(q.x), 92, 14, 'lg gr');
      let x = q.x, w = (q.x - p.a) * r;
      for (let i = 0; i < 24 && w > 0.02; i++) { if (f * 24 > i && X(x + w) < 334) s += salto(K, X(x), X(x + w), 92, 14 * r ** (i + 1) + 1, 'lf gr'); x += w; w *= r; }
      return s;
    },
    aviso: (q, p) => (q.x === p.T ? 'Con ese salto llega de una vez y los que siguen se pasan.' : p.a / (1 - (q.x - p.a) / p.a) > p.T || q.x - p.a >= p.a ? 'Con ese segundo salto la rana se pasa de la bandera.' : 'Con ese segundo salto la rana se queda corta para siempre.'),
    bien: (q, p) => `Faltan ${p.T - p.a} de ${p.T}: la razón es ${S(1 - p.a / p.T)} y el segundo salto, ${S(p.a * (1 - p.a / p.T))} m.`,
    lee: (q, p) => `$r = 1 - \\tfrac{${p.a}}{${p.T}} = ${r2(1 - p.a / p.T)}$`,
  });
  function MX(p, m) { return 20 + m * 300 / (p.T * 1.3); }

  // La pintura que no se acaba: dónde se detiene la franja.
  XG.suelta('sr-pintura', {
    guia: [['drag', 'Pon la cinta donde se detendrá la pintura y suelta.', { tile: '●', slot: 'ahí' }]],
    alto: 150, ms: 2200,
    asa: () => ({ min: 0, max: 12, paso: 1, ini: 0, cara: h, en: x => [20 + x * 25, 30], de: px => (px - 20) / 25 }),
    meta: t => R(12 * (t.a / t.b) / (1 - t.p / t.q2)),
    dib(t, x, K, p, f) {
      let s = K.r(20, 52, 300, 46, 'fc', 3), y = 0, w = t.a / t.b;
      for (let i = 0; i < 16; i++) { s += K.f(c01(f * 12 - i), K.r(20 + y * 300, 52, w * 300, 46, i % 2 ? 'fg' : 'fa', 0)); y += w; w *= t.p / t.q2; }
      s += lista(13, i => K.l(20 + i * 25, 98, 20 + i * 25, 104, 'lm') + (i % 3 ? '' : K.t(20 + i * 25, 121, ['0', '1/4', '1/2', '3/4', '1'][i / 3], 's tm'))).join('');
      return s + K.l(20 + x * 25, 30, 20 + x * 25, 104, 'lo gr') + K.t(170, 144, 'la pared, partida en doce', 's tm');
    },
    falla: (t, x) => (x < 12 * (t.a / t.b) / (1 - t.p / t.q2) ? 'La pintura pasó de la cinta: faltó contar los pedazos que siguen.' : 'La pintura no llegó: los pedazos se encogen y se detiene antes.'),
    cuenta: t => `$\\tfrac{${t.a}}{${t.b}} \\div (1 - \\tfrac{${t.p}}{${t.q2}}) = \\tfrac{${R(12 * (t.a / t.b) / (1 - t.p / t.q2))}}{12}$`,
  });

  // ================================================================================================== alg-15 · sumar con orden
  // Dónde empieza y dónde acaba k. Al comprobar, la máquina hace los números de ese tramo.
  const DX = k => 34 + k * 27;
  XG.tacto('sr-limites', {
    guia: [['drag', 'Mueve los dos topes: desde qué k empieza y hasta cuál llega.', { tile: '●', slot: 'ahí' }]],
    pie: 'Arrastra los dos topes.', alto: () => 190,
    ini: () => ({ lo: 0, hi: 10 }),
    asas: () => [['lo', 104], ['hi', 150]].map(([k, y]) => ({ k, min: 0, max: 10, paso: 1, cara: h, limita: q => q.lo <= q.hi, en: q => [DX(q[k]), y], de: x => (x - 34) / 27 })),
    ok: (q, p) => q.lo === p.lo && q.hi === p.hi, sol: p => ({ lo: p.lo, hi: p.hi }), texto: p => `de k = ${p.lo} a ${p.hi}`,
    vivo: (q, p) => `$\\textstyle\\sum_{k=${q.lo}}^{${q.hi}} (${p.c}k + ${p.d})$`,
    dib(q, K, p, f) {
      let s = K.t(170, 26, lista(p.hi - p.lo + 1, i => p.c * (p.lo + i) + p.d).join(' + '), 'b') + K.t(170, 48, `receta: ${p.c}k + ${p.d}`, 's tm') + K.l(DX(0), 127, DX(10), 127, 'lm');
      s += K.r(DX(q.lo) - 11, 116, DX(q.hi) - DX(q.lo) + 22, 22, 'fa', 8) + lista(11, i => K.t(DX(i), 131, i, 's')).join('') + K.t(8, 82, 'empieza', 's tm', 'start') + K.t(332, 184, 'acaba', 's tm', 'end');
      return s + K.f(f, lista(q.hi - q.lo + 1, i => (i < 6 || i === R(q.hi - q.lo) ? K.t(DX(R(q.lo) + i), 82 - (R(q.lo) + i < 2 ? 12 : 0), p.c * (R(q.lo) + i) + p.d, 's tg') : '')).join(''));
    },
    aviso: (q, p) => { const a = p.c * q.lo + p.d, b = p.c * q.hi + p.d; return `Con tus topes la suma va de ${a} a ${b}. Busca qué k da el primer número y cuál da el último.`; },
    bien: (q, p) => `Con k = ${p.lo} la receta da ${p.c * p.lo + p.d} y con k = ${p.hi} da ${p.c * p.hi + p.d}: son ${p.hi - p.lo + 1} sumandos.`,
    lee: (q, p) => `$\\textstyle\\sum_{k=${p.lo}}^{${p.hi}} (${p.c}k + ${p.d})$`,
  });

  // La receta: cuántos cubos por k y cuántos fijos. Al comprobar, salen las torres de esa receta junto a las pedidas.
  XG.tacto('sr-receta', {
    guia: [['drag', 'Sube cada columna: lo que se repite con k y lo que va fijo.', { tile: '●', slot: 'ahí' }]],
    pie: 'Sube las dos columnas de la receta.', alto: () => 190,
    ini: () => ({ c: 0, d: 0 }),
    asas: () => [['c', 36], ['d', 88]].map(([k, x]) => ({ k, min: 0, max: 9, paso: 1, cara: v, en: q => [x, 148 - q[k] * 13], de: (px, y) => (148 - y) / 13 })),
    ok: (q, p) => q.c === p.c && q.d === p.d, sol: p => ({ c: p.c, d: p.d }), texto: p => `${p.c}k + ${p.d}`,
    vivo: q => `$${q.c}k + ${q.d}$`,
    dib(q, K, p, f) {
      let s = K.l(12, 148, 112, 148, 'lm') + lista(q.c, i => K.r(22, 148 - (i + 1) * 13, 28, 12, 'fa', 2)).join('') + lista(q.d, i => K.r(74, 148 - (i + 1) * 13, 28, 12, 'fg', 2)).join('') + K.t(36, 178, 'por cada k', 's ta') + K.t(96, 178, 'fijos', 's tg') + K.l(132, 14, 132, 170, 'ls');
      const u = K.lerp(5.2, Math.min(5.2, 126 / Math.max(1, 4 * q.c + q.d)), c01(f * 3));   // una receta muy alta encoge todas las torres por igual
      for (let k = 1; k <= 4; k++) {
        const m = p.c * k + p.d, x = 160 + (k - 1) * 46;
        s += K.r(x - 12, 148 - m * u, 16, m * u, 'fc', 2) + K.t(x - 4, 142 - m * u, m, 's') + K.t(x + 3, 166, `k = ${k}`, 's tm');
        const A = q.c * k * u * c01(f * 4 - k + 1), B = q.d * u * c01(f * 4 - k + 1);
        s += K.r(x + 6, 148 - A, 14, A, 'fa', 1) + K.r(x + 6, 148 - A - B, 14, B, 'fg', 1);
      }
      return s + K.l(140, 148, 330, 148, 'lm');
    },
    aviso: (q, p) => (q.c === p.c ? 'Lo que crece por cada k está bien. Con k = 1, mira cuánto falta para la primera torre.' : q.c + q.d === p.c + p.d ? 'La primera torre coincide, pero las demás no: mira cuánto crece de una a la siguiente.' : 'De una torre a la siguiente siempre crece lo mismo: eso es lo que va con k.'),
    bien: (q, p) => `Crece de a ${p.c}, y a la primera le sobran ${p.d}: la receta es ${p.c}k + ${p.d}.`,
    lee: (q, p) => `$\\textstyle\\sum_{k=1}^{4} (${p.c}k + ${p.d})$`,
  });

  // Dos frascos: lo que sale de la parte con k y lo que sale de la constante.
  const gau = n => n * (n + 1) / 2;
  XG.tacto('sr-dos-partes', {
    guia: [['drag', 'Llena cada frasco hasta lo que aporta su parte de la suma.', { tile: '●', slot: 'ahí' }]],
    pie: 'Llena los dos frascos.', alto: () => 200,
    ini: () => ({ a: 0, b: 0 }),
    asas: p => [['a', 84, p.pa], ['b', 236, p.pb]].map(([k, x, ps]) => ({ k, min: 0, max: 20 * ps, paso: ps, cara: v, en: q => [x, 148 - q[k] * 5.8 / ps], de: (px, y) => (148 - y) * ps / 5.8 })),
    ok: (q, p) => q.a === p.c * gau(p.n) && q.b === p.d * p.n, sol: p => ({ a: p.c * gau(p.n), b: p.d * p.n }), texto: p => `${p.c * gau(p.n)} y ${p.d * p.n}`,
    vivo: q => `$${q.a} + ${q.b}$`,
    dib(q, K, p, f) {
      const fr = (x, y, ps, cls) => { const H = y * 5.8 / ps; return K.r(x - 34, 148 - H, 68, H, cls, 2) + K.pl([[x - 34, 24], [x - 34, 148], [x + 34, 148], [x + 34, 24]], 'gr') + K.t(x + 40, 153 - H, R(y), 's', 'start'); };
      return fr(84, q.a, p.pa, 'fa') + fr(236, q.b, p.pb, 'fg') + K.t(84, 174, `${p.c}k, de k = 1 a ${p.n}`, 's ta') + K.t(236, 174, `${p.d}, de k = 1 a ${p.n}`, 's tg')
        + K.f(f, K.t(84, 194, `${R(q.a)} ÷ ${p.c} = ${S(q.a / p.c)}`, 's') + K.t(236, 194, `${R(q.b)} ÷ ${p.n} = ${S(q.b / p.n)}`, 's'));
    },
    aviso: (q, p) => (q.b === p.d ? `El ${p.d} se suma una vez por cada k, no una sola vez.` : q.b !== p.d * p.n ? `En el frasco dorado, cada una de las ${p.n} torres pone ${p.d}.` : q.a === gau(p.n) ? `Eso suma las k solas: falta el ${p.c} de adelante.` : `En el azul: suma las k de 1 a ${p.n} por parejas y multiplica por ${p.c}.`),
    bien: (q, p) => `${p.c} · ${gau(p.n)} = ${p.c * gau(p.n)} y ${p.n} · ${p.d} = ${p.d * p.n}: en total, ${p.c * gau(p.n) + p.d * p.n}.`,
    lee: (q, p) => `$${p.c} \\cdot ${gau(p.n)} + ${p.n} \\cdot ${p.d} = ${p.c * gau(p.n) + p.d * p.n}$`,
  });

  // La repisa: cuántos libros para tener ese número de órdenes.
  const fac = n => (n <= 1 ? 1 : n * fac(n - 1));
  XG.ensayo('sr-repisa', {
    guia: [['drag', 'Arrastra para poner libros y toca ▶ para contar los órdenes.', { tile: '●', slot: 'ahí' }]],
    pie: 'Pon libros en la repisa y cuenta los órdenes.', alto: () => 196, ms: 2200, intentos: 2, lanza: () => [314, 160],
    ini: () => ({ n: 1 }),
    asas: () => [{ k: 'n', min: 1, max: 7, paso: 1, cara: h, en: q => [42 + (q.n - 1) * 38 + 20, 26], de: x => (x - 62) / 38 + 1 }],
    logra: (q, p) => fac(q.n) === p.m,
    resultado: (q, p) => `Con ${q.n} ${q.n === 1 ? "libro" : "libros"} hay ${fac(q.n)} ${fac(q.n) === 1 ? "orden" : "órdenes"}${fac(q.n) === p.m ? "" : fac(q.n) < p.m ? ": son pocos" : ": son demasiados"}.`,
    sol: p => ({ n: p.n }), texto: p => `${p.n} libros`,
    aviso: (q, p) => `Cada libro nuevo multiplica los órdenes, no los suma. Ve multiplicando 1 · 2 · 3… hasta llegar a ${p.m}.`,
    bien: (q, p) => `${lista(p.n, i => i + 1).join(" · ")} = ${p.m} órdenes.`,
    lee: q => `$${q.n}! = ${fac(q.n)}$`,
    dib(q, K, p, t) {
      let s = K.r(14, 100, 290, 7, 'fz', 2) + K.t(16, 184, `se buscan ${p.m} órdenes`, 's tg', 'start');
      for (let i = 0; i < 7; i++) { const on = c01(q.n - i), H = [54, 46, 58, 50, 44, 56, 48][i]; s += K.f(0.18 + 0.82 * on, K.r(28 + i * 38, 100 - H, 28, H, i % 2 ? 'fg' : 'fa', 2) + K.l(34 + i * 38, 110 - H, 50 + i * 38, 110 - H, 'lm')); }
      for (let i = 0; i < Math.round(q.n); i++) s += K.f(c01(t * (q.n + 1) - i), K.t(42 + i * 38, 128, i + 1, 'ta') + (i ? K.t(23 + i * 38, 128, '×', 's tm') : ''));
      return s + K.f(c01(t * (q.n + 1) - q.n), K.t(42, 158, `= ${fac(R(q.n))}`, 'b', 'start'));
    },
  });

  // La torre de la Σ: hasta dónde sube al apilar todos los sumandos.
  const val = (t, k) => (t.f === 'cua' ? k * k : t.c * k + t.d), sig = t => lista(t.hi - t.lo + 1, i => val(t, t.lo + i)), SY = y => 172 - y * 3.7;
  XG.suelta('sr-apila', {
    guia: [['drag', 'Pon la raya a la altura del total y suelta: los sumandos se apilan.', { tile: '●', slot: 'ahí' }]],
    alto: 194, ms: 2000,
    asa: () => ({ min: 0, max: 42, paso: 1, ini: 0, cara: v, en: x => [300, SY(x)], de: (px, py) => (172 - py) / 3.7 }),
    meta: t => sig(t).reduce((a, b) => a + b, 0),
    dib(t, x, K, p, f) {
      const l = sig(t); let s = K.l(204, 172, 288, 172, 'lm') + lista(5, i => K.l(196, SY(i * 10), 202, SY(i * 10), 'lm') + K.t(190, SY(i * 10) + 4, i * 10, 's tm', 'end')).join(''), ac = 0;
      s += K.t(66, 66, 'Σ', 'B ta') + K.t(66, 40, t.hi, 's tg') + K.t(66, 88, `k = ${t.lo}`, 's tg') + K.t(66, 116, t.tx, '');
      l.forEach((y, i) => { const g = c01(f * (l.length + 0.4) - i); s += K.f(g, K.r(222, SY(ac + y) - (1 - g) * 26, 44, y * 3.7 - 1, i % 2 ? 'fg' : 'fa', 2) + (y > 2 ? K.t(244, SY(ac + y / 2) + 4 - (1 - g) * 26, y, 's') : '')); ac += y; });
      return s + K.l(204, SY(x), 288, SY(x), 'lo gr') + K.t(320, SY(x) + 4, x, 's to');
    },
    falla: (t, x) => (x === val(t, t.hi) ? 'Ese es solo el último sumando: hay que juntarlos todos.' : x < sig(t).reduce((a, b) => a + b, 0) ? 'La torre subió más. ¿Pusiste todos los k, con el de abajo y el de arriba?' : 'La torre no llegó. Revisa desde qué k se empieza.'),
    cuenta: t => `$${sig(t).join(" + ")} = ${sig(t).reduce((a, b) => a + b, 0)}$`,
  });
})();
