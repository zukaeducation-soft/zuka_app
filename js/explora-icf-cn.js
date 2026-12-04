// Preicfes · Ciencias Naturales, mundo 1 «Indagación Científica» (Explora, escenas «hoja» y «dibujo»). Experimentos cortos propios.
{
  const n1 = x => String(Math.round(x * 10) / 10);
  // Dos vasos con hielo: lo que queda (0 a 1) en cada uno y lo que cambia entre ellos.
  const vasos = (v, K) => [[90, v.a, v.ra], [250, v.b, v.rb]].map(([x, h, r]) => K.pl([[x - 40, 40], [x - 34, 150], [x + 34, 150], [x + 40, 40]], 'lm') + K.r(x - 26, 146 - 90 * h, 52, 90 * h, 'fa', 6) + K.t(x, 172, r, 's')).join('') + K.f(v.f, K.t(170, 24, v.txt, 'ta'));
  // Puntos sobre ejes: datos [x, y], con X de 0 a 5 y Y de 0 a hi.
  const X = x => 52 + x * 52, Y = (y, hi) => 160 - y / hi * 130;
  const ejes = (K, hi, st, ex, ey) => { let h = K.l(52, 160, 322, 160, 'lm') + K.l(52, 160, 52, 22, 'lm') + K.t(187, 194, ex, 's tm') + K.t(56, 16, ey, 's tm', 'start'); for (let k = 0; k <= hi; k += st) h += K.l(52, Y(k, hi), 318, Y(k, hi), 'ls') + K.t(46, Y(k, hi) + 4, k, 's tm', 'end'); for (let k = 1; k <= 5; k++) h += K.t(X(k), 176, k, 's tm'); return h; };
  const puntos = (v, K) => ejes(K, 50, 10, 'cucharadas de sal', 'minutos') + [[1, 40], [2, 34], [3, 28], [4, 22]].map(([x, y], i) => K.f(v.n - i, K.c(X(x), Y(y, 50), 6, 'fA'))).join('') + K.f(v.l, K.l(X(0.6), Y(42.4, 50), X(4.3), Y(20.2, 50), 'lg')) + K.f(v.q, K.l(X(4.3), Y(20.2, 50), X(5), Y(16, 50), 'lg d') + K.t(X(5), Y(16, 50) - 10, '?', 'ta'));
  // Tres materas con distinta agua (y una de control): qué se cambia, qué se mide y qué se deja igual.
  const papeles = (v, K) => {
    const mata = (x, alto, gotas, f) => {
      let s = '';
      const t = 170 - 8 - alto;
      s += K.l(x, 170, x, t, 'lo gr') + `<ellipse class="xf fo" cx="${x - 9}" cy="${K.n(t + 8 + alto * 0.35)}" rx="10" ry="5"/><ellipse class="xf fo" cx="${x + 9}" cy="${K.n(t + 4)}" rx="10" ry="5"/>`;
      s += K.p([[x - 22, 170], [x + 22, 170], [x + 16, 196], [x - 16, 196]], v.c > 0.5 ? 'fg' : 'fc') + K.l(x - 19, 176, x + 19, 176, 'lm');
      for (let k = 0; k < gotas; k++) s += K.f(f, `<g class="xv-flota" style="--xd:${-k * 0.5}s">${K.c(x, 18 + k * 15, 5.5, 'fa')}</g>`);
      return s;
    };
    let h = [0, 1, 2].map(i => mata(54 + i * 76, 8 + [22, 42, 62][i] * v.b, i + 1, v.a)).join('');
    h += K.f(v.e, mata(290, 8 + 42 * v.b, 2, v.e) + K.t(290, 66, 'lo de', 's tf') + K.t(290, 82, 'siempre', 's tf') + K.t(290, 210, 'control', 's tf'));
    h += K.f(v.c, `<g class="xv-late">${K.c(16, 22, 10, 'fG')}</g>`);
    [0, 1, 2].forEach(i => {
      const t = 162 - (8 + [22, 42, 62][i] * v.b);
      h += K.f(v.d, VV.flecha(54 + i * 76, 26 + (i + 1) * 15, 54 + i * 76, t - 8, 'lg', { fluye: true }));
    });
    h += K.f(v.a, K.t(30, 224, 'se cambia: el agua', 'ta', 'start')) + K.f(v.b, K.t(30, 241, 'se mide: la altura', 'tg', 'start'));
    return h + K.f(v.c, K.t(30, 257, 'igual en todas: tierra y sol', 's tm', 'start'));
  };
  // Tres frases y una prueba: la hipótesis predice; si los puntos la contradicen, se cambia ella.
  const hipotesis = (v, K) => {
    const turno = v.d > 0.5 ? 0 : v.c > 0.5 ? 2 : v.b > 0.5 ? 1 : v.a > 0.5 ? 0 : -1;   // la frase de la que se habla
    let h = [['más abono, más crece', 'hipótesis', v.a], ['las plantas son bonitas', 'opinión', v.b], ['¿crecen con abono?', 'pregunta', v.c]]
      .map(([s, tag, f], i) => VV.chip(112, 20 + i * 32, s, i === turno ? 'fa' : 'fc') + K.f(f, VV.chip(280, 20 + i * 32, tag, i ? 'fc' : 'fg'))).join('');
    const E = VV.ejes(70, 222, 214, 96, { xl: 'abono', yl: 'altura' });
    h += E.h + K.f(v.l, K.l(84, 204, 84 + 188 * v.l, 204 - 70 * v.l, v.d > 0.5 ? 'lm d' : 'la d') + K.f(1 - v.d, K.t(272, 120, 'predice', 's ta', 'end')));
    h += [182, 178, 184, 180].map((y, i) => K.f(v.d * 4 - i, VV.punto(104 + i * 48, y, 'fG', 6))).join('');
    h += K.f(v.d, K.l(264, 126, 280, 142, 'lf gr') + K.l(280, 126, 264, 142, 'lf gr') + K.l(90, 181, 280, 181, 'lg d') + K.t(284, 168, 'se cambia', 's tf'));
    return h + K.f(v.e, [0, 1, 2, 3].map(i => `<circle class="xl lf" cx="${104 + i * 48}" cy="${[182, 178, 184, 180][i]}" r="12"/>`).join('') + K.t(168, 244, 'los datos no se retocan', 's tf'));
  };
  // Veinte pilas probadas: hasta dónde llega cada conclusión.
  const pilas = (v, K) => {
    const pila = (x, y, tono) => K.r(x + 5, y - 4, 6, 4, tono, 1) + K.r(x, y, 16, 18, tono, 3);
    let h = '';
    for (let i = 0; i < Math.round(20 * v.a); i++) h += pila(26 + (i % 5) * 24, 34 + Math.floor(i / 5) * 24, 'fa');
    h += K.f(v.a, K.t(82, 142, '20 pilas: 9 h', 'ta'));
    h += K.f(v.v, '<rect class="xl lo gr" x="16" y="22" width="132" height="104" rx="8"/>');
    h += K.f(v.m, Array.from({ length: 12 }, (_, i) => { const x = 206 + (i % 4) * 26, y = 38 + Math.floor(i / 4) * 28; return pila(x, y, 'fc') + K.t(x + 8, y + 13, '?', 's tm'); }).join('') +
      '<rect class="xl lf d" x="8" y="14" width="324" height="116" rx="10"/>' + K.t(250, 142, '¿otras marcas?', 's tf'));
    h += K.f(v.k, VV.chip(268, 158, '¿por el color?', 'ff') + VV.flecha(214, 158, 150, 118, 'lf', { fluye: true }));
    h += K.f(v.v, K.t(20, 184, 'esas 20 duraron 9 h: válida', 'to', 'start'));
    h += K.f(v.m, K.t(20, 204, 'todas las marcas: dice de más', 'tf', 'start'));
    h += K.f(v.k, K.t(20, 224, 'por su color: inventa la causa', 'tf', 'start'));
    return h + K.f(v.z, VV.chip(70, 246, 'todos', 'ff') + VV.chip(170, 246, 'siempre', 'ff') + VV.chip(272, 246, 'porque', 'ff'));
  };
  // Cuatro medidas del mismo experimento sobre una escala de segundos.
  const repite = (v, K) => {
    const Q = x => 90 + (x - 4) * 40, D = [5.1, 5.0, 8.7, 4.9];
    let h = K.f(v.g * (1 - v.s), K.r(Q(4.7), 26, Q(5.3) - Q(4.7), 138, 'fa', 8)) + K.l(82, 170, 334, 170, 'lm');
    for (let t = 4; t <= 10; t++) h += K.l(Q(t), 166, Q(t), 174, 'lm') + K.t(Q(t), 188, t, 's tm');
    h += K.t(320, 160, 'segundos', 's tm', 'end');
    D.forEach((d, i) => {
      const y = 44 + i * 30, f = Math.max(0, Math.min(1, v.n - i)) * (i === 2 ? 1 : 1 - 0.85 * v.s);
      h += K.f(f, K.t(14, y + 4, `medida ${i + 1}`, 's tm', 'start') + K.l(82, y, Q(d), y, 'ls') + VV.punto(Q(d), y, i === 2 && v.r > 0.5 ? 'fF' : 'fA', 6) + K.t(Q(d) + 13, y + 4, d.toFixed(1), 's', 'start'));
    });
    h += K.f(v.g * (1 - v.s) * (1 - v.p), K.t(Q(5), 18, 'se parecen', 's ta'));
    h += K.f(v.r * (1 - v.p), K.t(Q(8.7), 86, 'sospechosa', 's tf'));
    h += K.f(v.s, K.t(250, 140, '¿quién lo notaría?', 's tf'));
    h += K.f(v.p, K.l(Q(5), 28, Q(5), 164, 'lg gr') + K.l(Q(5.925), 28, Q(5.925), 164, 'lf d'));
    return h + K.f(v.p, K.t(170, 210, 'promedio sin el raro: 5.0 s', 'tg') + K.t(170, 230, 'con el raro: 5.9 s', 'tf'));
  };

  xpLec('icf-cn-indaga-1', [
    ['Cambiar una sola cosa',
      xpMira('dibujo', 'Empecemos por la idea: para saber si algo influye, se cambia **solo eso**.', { dib: vasos, v: { a: 1, b: 1, ra: 'con sal', rb: 'sin sal', f: 0, txt: '' }, alto: 186 }, [
        ['Dos vasos con el mismo hielo. A uno se le echa sal.', {}],
        ['A los diez minutos, el de sal se derritió más.', { a: 0.3, b: 0.7 }],
        ['Como solo cambió la sal, la diferencia es por la sal.', { f: 1, txt: 'solo cambió la sal' }],
        ['Pero si el de sal estuviera además al sol…', { f: 1, txt: '¿sal o sol?', ra: 'sal y sol', rb: 'sin sal, sombra' }],
        ['…no se sabría cuál de las dos cosas lo derritió.', {}],
      ], 'Si cambian dos cosas a la vez, no se sabe cuál fue.'),
      xpHaz('hoja', '¿El color del vaso influye en que se caliente el agua? Subraya la prueba que sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Vaso negro al sol, blanco a la sombra.'], ['Vaso negro y blanco, iguales, los dos al sol.'], ['Vaso negro lleno, blanco a la mitad.']], pista: 'En esa cambian dos cosas. Busca la que solo cambia el color.' }, 'Solo debe ser distinto el color.')],
    ['Los nombres de las variables',
      xpMira('dibujo', 'Segunda idea: en todo experimento hay tres papeles.', { dib: papeles, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 260 }, [
        ['Lo que el investigador cambia a propósito: el agua.', { a: 1 }],
        ['Lo que mide para ver el efecto: cuánto crecen.', { b: 1 }],
        ['Lo que deja igual para no confundirse.', { c: 1 }],
        ['La dependiente «depende» de la que se cambió.', { d: 1 }],
        ['Y un grupo sin el cambio sirve de comparación: el control.', { e: 1, d: 0 }],
      ], 'Independiente: se cambia. Dependiente: se mide. Controlada: igual.'),
      xpHaz('hoja', 'Se prueban tres jabones en manchas iguales y se mide cuánto tardan en salir. Pon los papeles.', { modo: 'margen', letras: ['A', 'B', 'C'], rotulos: ['dependiente', 'controlada', 'independiente'], meta: [2, 0, 1], paras: [['El jabón'], ['El tiempo'], ['La mancha']], pista: 'Pregunta qué se cambia, qué se mide y qué se deja igual.' }, 'El jabón se cambia, el tiempo se mide, la mancha es igual.')],
    ['Una hipótesis se puede tumbar',
      xpMira('dibujo', 'Tercera idea: una **hipótesis** es una respuesta que los datos pueden desmentir.', { dib: hipotesis, v: { a: 0, l: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 252 }, [
        ['Esta dice qué pasará: se puede medir y fallar.', { a: 1, l: 1 }],
        ['Esta es un gusto: ninguna regla la mide.', { b: 1 }],
        ['Esta pregunta, todavía no responde.', { c: 1 }],
        ['Si los datos la contradicen, se cambia la hipótesis.', { d: 1 }],
        ['Los datos no se cambian para darle la razón.', { e: 1 }],
      ], 'Una hipótesis dice algo que se puede medir y que puede resultar falso.'),
      xpHaz('hoja', 'Subraya la hipótesis que se puede poner a prueba.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El perro es el mejor animal.'], ['¿Duermen mucho los gatos?'], ['Un gato duerme más horas que un perro.'], ['Los gatos son misteriosos.']], pista: 'Esa pregunta u opina. Busca la que se puede medir con un reloj.' }, 'Horas de sueño: se miden y se comparan.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Se quiere saber si el agua caliente disuelve más rápido el azúcar. **Tacha** las dos cosas que **no** deben cambiar.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['Cuánta azúcar se echa'], ['La temperatura del agua'], ['Cuánta agua hay']], pista: 'Alguna de las tachadas es justo lo que se quiere estudiar.' }, 'Solo la temperatura cambia.')],
  ], 'Cambia una cosa, mide otra, deja lo demás igual y acepta lo que digan los datos.');

  xpLec('icf-cn-indaga-2', [
    ['Leer la tendencia',
      xpMira('dibujo', 'Empecemos por la idea: más que un dato suelto, importa **hacia dónde van** todos.', { dib: puntos, v: { n: 0, l: 0, q: 0 }, alto: 200 }, [
        ['Con una cucharada de sal, el hielo tarda 40 minutos en derretirse.', { n: 1 }],
        ['Con dos, 34; con tres, 28; con cuatro, 22.', { n: 4 }],
        ['Todos bajan: a más sal, menos tiempo.', { l: 1 }],
        ['Y bajan parejo: 6 minutos por cucharada.', {}, '$40 - 34 = 6 \\qquad 28 - 22 = 6$'],
        ['Para cinco cucharadas se puede predecir, no asegurar.', { q: 1 }, '$22 - 6 = 16$'],
      ], 'Mira si sube, baja o sigue igual, y cuánto en cada paso.'),
      xpHaz('dibujo', 'Con 1, 2 y 3 cucharadas de levadura, una masa tarda 48, 40 y 32 minutos en crecer. Si sigue igual, lleva el punto a lo que tardaría con **4**.', { dib: (v, K) => ejes(K, 50, 10, 'cucharadas de levadura', 'minutos') + [[1, 48], [2, 40], [3, 32]].map(([x, y]) => K.c(X(x), Y(y, 50), 6, 'fA')).join('') + K.l(X(4), 160, X(4), Y(v.y, 50), 'lm d'), v: { y: 44 }, metas: { y: 24 }, alto: 200, manijas: [{ k: 'y', min: 0, max: 50, paso: 2, r: 10, en: v => [X(4), Y(v.y, 50)], de: (x, y) => (160 - y) / 130 * 50 }],
        lee: v => `$32 \\to ${n1(v.y)}$`, dice: v => `De 3 a 4 cucharadas cambiaría ${Math.abs(32 - v.y)} minutos.` }, 'Baja 8 en cada paso: $32 - 8 = 24$.')],
    ['Qué se puede concluir',
      xpMira('dibujo', 'Segunda idea: una conclusión no puede decir **más** que los datos.', { dib: pilas, v: { a: 0, v: 0, m: 0, k: 0, z: 0 }, alto: 260 }, [
        ['Estos son los datos: veinte pilas de una marca, 9 horas.', { a: 1 }],
        ['Esta dice justo lo que se midió.', { v: 1 }],
        ['Esta habla de marcas que nadie probó.', { m: 1 }],
        ['Esta da una causa que nadie investigó.', { k: 1 }],
        ['Cuidado con «todos», «siempre» y «porque».', { z: 1 }],
      ], 'Si habla de algo que no se midió, dice de más.'),
      xpHaz('hoja', 'En 30 casas con huerta se gastó menos en mercado que en 30 sin huerta. **Tacha** las dos que dicen de más.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['En todo el país pasa lo mismo.'], ['Esas 30 casas con huerta gastaron menos.'], ['La huerta cura enfermedades.']], pista: 'Alguna de las tachadas dice justo lo que se midió.' }, 'Ni el país ni las enfermedades se midieron.')],
    ['Repetir y medir bien',
      xpMira('dibujo', 'Tercera idea: una medida puede fallar; **repetir** descubre el error.', { dib: repite, v: { n: 0, g: 0, r: 0, s: 0, p: 0 }, alto: 238 }, [
        ['Cuatro veces el mismo experimento.', { n: 4 }],
        ['Tres se parecen: alrededor de 5 segundos.', { g: 1 }],
        ['Una se aparta: algo pasó al medir.', { r: 1 }],
        ['Si solo se hubiera medido esa, el error no se vería.', { s: 1 }],
        ['Con muchos datos se usa el promedio, revisando los raros.', { s: 0, p: 1 }],
      ], 'Una sola medida no muestra su error; varias, sí.'),
      xpHaz('hoja', 'Subraya la medida que habría que **repetir**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['21.2 °C'], ['12.1 °C'], ['21.0 °C'], ['21.3 °C']], pista: 'Esa se parece a las otras. Busca la que se aparta.' }, 'Parece que cambiaron las cifras de lugar.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Con 10, 20 y 30 g de abono la planta creció 4, 7 y 7 cm. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['A más abono, siempre crece más.'], ['De 20 a 30 g no creció más.'], ['Con 40 g va a morir.']], pista: 'Esa no cuadra con los tres datos o habla de algo que no se probó.' }, 'De 20 a 30 g siguió en 7 cm: eso dicen los datos.')],
  ], 'Lee la tendencia, no concluyas de más y repite para ver el error.');
}
