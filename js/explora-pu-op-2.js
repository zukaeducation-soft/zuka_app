// Preuniversitario · pu-op-2 «Anidados y ecuaciones» (Explora). Los ejemplos no son los de los ejercicios.
{
  // Renglones de una cuenta que se van revelando.
  const pasos = (v, K) => K.t(170, 28, v.re, 'b tg') + v.l.map((t, i) => K.f(Math.max(0, Math.min(1, v.n - i)), K.t(170, 72 + i * 38, t, i === v.l.length - 1 ? 'B ta' : 'b'))).join('');
  // Balanza de una ecuación: izquierda y derecha en números.
  const bal = (K, izq, der, ti, td) => { const a = Math.max(-14, Math.min(14, (der - izq) * 1.2)), d = a; return K.l(80, 96 - d, 260, 96 + d, 'gr') + K.p([[170, 96], [156, 140], [184, 140]], 'fc') + K.r(44, 58 - d, 84, 36, 'fa', 8) + K.t(86, 81 - d, ti, '') + K.r(212, 58 + d, 84, 36, 'fg', 8) + K.t(254, 81 + d, td, ''); };

  // La receta como una máquina: entran dos números y sale uno, que puede entrar en la siguiente.
  const maq = (K, x, y, sim, a, b, r, tono, sale = 1) => {
    let h = K.l(x - 34, y - 46, x - 18, y - 22, 'lm') + K.l(x + 34, y - 46, x + 18, y - 22, 'lm') + VV.bola(x - 40, y - 58, 15, 'fc', a) + VV.bola(x + 40, y - 58, 15, 'fc', b);
    h += K.r(x - 34, y - 22, 68, 44, tono, 12) + K.t(x, y + 8, sim, 'B') + K.ar(x, y + 22, x, y + 44, 'la gr');
    return h + K.f(sale, VV.bola(x, y + 62, 17, 'fo', r));
  };
  const vAdentro = (v, K) => {
    const e = Math.round(v.e), otro = e === 3;
    let h = K.t(170, 18, 'a ⊕ b = a + 2b', 'b tg');
    h += maq(K, 90, 112, '⊕', otro ? '1' : '3', otro ? '4' : '1', otro ? '9' : '5', 'fa', v.a);
    h += maq(K, 248, 112, '⊕', otro ? '3' : v.a > 0.5 ? '5' : '?', otro ? '9' : '4', otro ? '21' : '13', 'fg', v.b);
    const via = otro ? K.pl([[108, 174], [170, 174], [170, 32], [288, 32]], 'lo d') + K.ar(288, 32, 288, 37, 'lo') : K.pl([[108, 174], [170, 174], [170, 54]], 'lo d') + K.ar(170, 54, 191, 54, 'lo');
      return h + K.f(v.a, via) + K.t(170, 212, otro ? '3 ⊕ (1 ⊕ 4) = 21' : e ? (e > 1 ? '(3 ⊕ 1) ⊕ 4 = 13' : 'primero el paréntesis') : '(3 ⊕ 1) ⊕ 4', 'b ta');
  };
  // Con una x: se recorre la máquina al revés.
  const vIncognita = (v, K) => {
    const e = Math.round(v.e), x = e >= 2 ? '7' : 'x';
    let h = K.t(170, 18, 'a ⊕ b = a + 2b', 'b tg') + maq(K, 150, 112, '⊕', x, '4', '15', 'fa', 1);
    h += K.f(v.r, K.ar(190, 172, 190, 142, 'lf gr') + K.ar(114, 92, 100, 70, 'lf gr') + K.t(206, 166, '− 8', 'b tf', 'start'));
    const t = ['x ⊕ 4 = 15', 'x + 2 · 4 = 15', 'x = 15 − 8 = 7', '7 + 8 = 15: cumple'][e];
    return h + K.t(170, 212, t, e === 3 ? 'b to' : 'b ta');
  };
  // Dos máquinas con recetas distintas.
  const vDos = (v, K) => {
    const e = Math.round(v.e);
    let h = K.t(16, 18, 'a ⊙ b = a·b − 1', 's tg', 'start') + K.t(324, 18, 'a ⊕ b = a + 2b', 's ta', 'end');
    h += maq(K, 90, 112, '⊙', '2', '3', '5', 'fg', v.a) + maq(K, 248, 112, '⊕', v.a > 0.5 ? '5' : '?', '4', '13', 'fa', v.b);
    h += K.f(v.a, K.ar(112, 174, 190, 66, 'lo d')) + K.f(v.n, K.t(170, 52, '1.º', 's tg') + K.t(170, 128, '2.º', 's ta'));
    return h + K.t(170, 212, e === 0 ? '(2 ⊙ 3) ⊕ 4' : e === 1 ? '2 · 3 − 1 = 5' : e === 2 ? '5 + 2 · 4 = 13' : 'cada símbolo, su receta', 'b ta');
  };
  xpLec('pu-op-2', [
    ['De adentro hacia afuera',
      xpMira('dibujo', 'Empecemos por la idea: si hay paréntesis, primero lo de **adentro**.', { dib: vAdentro, v: { e: 0, a: 0, b: 0 }, alto: 222 }, [
        ['Con esta receta queremos (3 ⊕ 1) ⊕ 4.', {}, '$a \\oplus b = a + 2b$'],
        ['Adentro: 3 más el doble de 1 son 5. El paréntesis se cambia por 5.', { e: 1, a: 1 }, '$3 + 2 \\cdot 1 = 5$'],
        ['Ahora 5 ⊕ 4: 5 más 8, trece.', { e: 2, b: 1 }, '$5 + 2 \\cdot 4 = 13$'],
        ['Si el paréntesis está al otro lado cambia: 1 ⊕ 4 son 9, y 3 ⊕ 9 son 21.', { e: 3 }, '$3 + 2 \\cdot 9 = 21$'],
      ], 'Resuelve el paréntesis, ponlo como un solo número y sigue.'),
      xpHaz('fichas', 'Con $a \\oplus b = a + 2b$, calcula $(2 \\oplus 5) \\oplus 1$: primero lo de adentro y luego el final.', { slots: [{ x: 110, y: 56, w: 92, et: '2 ⊕ 5' }, { x: 230, y: 56, w: 92, et: 'resultado' }], fichas: ['12', '14', '9', '25', '7'], meta: ['12', '14'], alto: 104, pista: '2 más el doble de 5. Ese resultado es el nuevo primer número.' }, '$2 + 10 = 12$ y $12 + 2 = 14$.')],
    ['Cuando hay una x',
      xpMira('dibujo', 'Segunda idea: con una x se reemplaza igual, y queda una **ecuación**.', { dib: vIncognita, v: { e: 0, r: 0 }, alto: 222 }, [
        ['¿Qué x cumple x ⊕ 4 = 15? Aquí x es el primero y 4 el segundo.', {}],
        ['Reemplazamos: x más el doble de 4.', { e: 1 }, '$x + 2 \\cdot 4 = 15$'],
        ['Quitamos 8 a los dos lados: x es 7.', { e: 2, r: 1 }, '$x = 15 - 8 = 7$'],
        ['Comprobamos: 7 ⊕ 4 son 7 más 8, quince.', { e: 3, r: 0 }, '$7 + 8 = 15$'],
      ], 'Reemplaza, y resuelve la ecuación que queda. Al final, comprueba.'),
      xpHaz('dibujo', 'Con $a \\oplus b = a + 2b$, mueve la x hasta que $5 \\oplus x = 19$.', { dib: (v, K) => bal(K, 5 + 2 * v.x, 19, `5 + 2·${v.x}`, '19'), v: { x: 2 }, metas: { x: 7 }, alto: 205, manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'x' }],
        lee: v => `$5 + 2 \\cdot ${v.x} = ${5 + 2 * v.x}$`, dice: v => (5 + 2 * v.x < 19 ? 'Le falta peso a la izquierda.' : 5 + 2 * v.x > 19 ? 'La izquierda pesa de más.' : 'En equilibrio.') }, '$5 + 2x = 19$, así que $2x = 14$ y $x = 7$.')],
    ['Dos operaciones juntas',
      xpMira('dibujo', 'Tercera idea: con **dos símbolos**, cada uno usa su propia receta.', { dib: vDos, v: { e: 0, a: 0, b: 0, n: 0 }, alto: 222 }, [
        ['Ahora hay dos recetas. Queremos (2 ⊙ 3) ⊕ 4.', {}],
        ['Adentro está ⊙: 2 por 3, menos 1, da 5.', { e: 1, a: 1 }, '$2 \\cdot 3 - 1 = 5$'],
        ['Afuera está ⊕: 5 más el doble de 4, trece.', { e: 2, b: 1 }, '$5 + 8 = 13$'],
        ['Escribe cada receta antes de empezar, para no mezclarlas.', { e: 3, n: 1 }],
      ], 'Cada símbolo, su receta; primero el de adentro.'),
      xpHaz('fichas', 'Con $a \\oplus b = a + 2b$ y $a \\odot b = a \\cdot b - 1$, calcula $(1 \\oplus 3) \\odot 2$.', { slots: [{ x: 110, y: 56, w: 92, et: '1 ⊕ 3' }, { x: 230, y: 56, w: 92, et: 'resultado' }], fichas: ['7', '13', '2', '11', '3'], meta: ['7', '13'], alto: 104, pista: 'Adentro: 1 más el doble de 3.' }, '$1 + 6 = 7$ y $7 \\cdot 2 - 1 = 13$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Con $a \\oplus b = a + 2b$, ¿qué número operado consigo mismo da 24? Mueve la x.', { dib: (v, K) => bal(K, 3 * v.x, 24, `${v.x} + 2·${v.x}`, '24'), v: { x: 2 }, metas: { x: 8 }, alto: 205, manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'x' }],
        lee: v => `$${v.x} \\oplus ${v.x} = ${v.x} + 2 \\cdot ${v.x} = ${3 * v.x}$`, dice: v => (3 * v.x < 24 ? 'Aún no llega a 24.' : 3 * v.x > 24 ? 'Se pasó de 24.' : 'En equilibrio.') }, '$x + 2x = 3x = 24$: $x = 8$.')],
  ], 'De adentro hacia afuera, reemplazar la x y no mezclar las recetas.');
}
