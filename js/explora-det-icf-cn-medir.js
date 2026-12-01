// Lecciones muy detalladas del mundo «icf-cn-medir» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Medir y Leer Datos», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Plano de una gráfica: eje de abajo de xmin a xm (marcas cada sx), eje izquierdo de 0 a ym (cada sy).
  const plano = (K, o) => {
    const x0 = 56, y0 = 160, W = 250, H = 118, xmin = o.xmin || 0;
    const px = a => x0 + (a - xmin) / (o.xm - xmin) * W, py = b => y0 - b / o.ym * H;
    let h = '';
    for (let a = xmin; a <= o.xm; a += o.sx) h += K.l(px(a), y0, px(a), y0 - H, 'ls') + K.t(px(a), y0 + 16, a, 's tm');
    for (let b = 0; b <= o.ym; b += o.sy) h += K.l(x0, py(b), x0 + W, py(b), 'ls') + K.t(x0 - 8, py(b) + 4, b, 's tm', 'end');
    h += K.l(x0, y0, x0 + W + 8, y0, 'lm') + K.l(x0, y0, x0, y0 - H - 6, 'lm');
    h += K.t(x0 + W / 2, y0 + 36, o.ex, 's ta') + K.t(10, y0 - H - 14, o.ey, 's tf', 'start');
    return { h, px, py };
  };
  // Línea quebrada que se va dibujando: k = cuántos tramos van (admite partes).
  const tramos = (K, g, pts, k, cls = 'la gr') => {
    let h = K.c(g.px(pts[0][0]), g.py(pts[0][1]), 4.5, 'fa');
    for (let i = 1; i < pts.length; i++) {
      const f = Math.max(0, Math.min(1, k - (i - 1)));
      if (f <= 0) break;
      const [a, b] = pts[i - 1], [c, d] = pts[i], x = a + (c - a) * f, y = b + (d - b) * f;
      h += K.l(g.px(a), g.py(b), g.px(x), g.py(y), cls) + K.c(g.px(x), g.py(y), 4.5, 'fa');
    }
    return h;
  };

  // ================================================================================================ 1 · unidades y prefijos
  {
    // Una mesa medida con una mano grande (5 veces) y con una pequeña (7 veces).
    const manos = (v, K) => {
      let h = K.r(30, 100, 280, 14, 'fa', 3) + K.r(40, 114, 10, 34, 'fc', 2) + K.r(290, 114, 10, 34, 'fc', 2);
      for (let i = 0; i < R(v.a); i++) h += K.r(32 + i * 56, 70, 52, 24, 'fg', 8) + K.t(58 + i * 56, 87, i + 1, 's');
      for (let i = 0; i < R(v.b); i++) h += K.r(32 + i * 40, 40, 36, 24, 'ff', 8) + K.t(50 + i * 40, 57, i + 1, 's');
      if (v.a >= 0.5) h += K.t(310, 24, `mano grande: ${R(v.a)}`, 's tg', 'end');
      if (v.b >= 0.5) h += K.t(30, 24, `mano pequeña: ${R(v.b)}`, 's tf', 'start');
      h += K.f(v.c, K.l(30, 164, 310, 164, 'lo gr') + K.l(30, 156, 30, 172, 'lo') + K.l(310, 156, 310, 172, 'lo') + K.t(170, 190, 'una unidad igual para todos', 's to'));
      return h + K.f(v.m, K.t(170, 214, 'magnitud: largo · unidad: metro', 's ta'));
    };
    // Un cuaderno y los borradores que caben a lo largo.
    const borradores = (v, K) => {
      let h = K.r(50, 34, 240, 40, 'fa', 6) + K.t(170, 59, 'cuaderno', '');
      h += K.l(50, 74, 50, 116, 'lm d') + K.l(290, 74, 290, 116, 'lm d');
      for (let i = 0; i < R(v.n); i++) h += K.r(52 + i * 40, 86, 36, 24, 'fg', 5) + K.t(70 + i * 40, 103, i + 1, 's');
      return h;
    };
    // Las cuatro magnitudes con su unidad.
    const cuatro = (v, K) => {
      const k = v.k;
      let h = K.t(170, 18, '¿qué se puede medir?', 'ta');
      const nom = (x, y, m, u) => K.t(x, y, m, '') + K.t(x, y + 19, u, v.s > 0.5 ? 'tg' : 's tm');
      let a = K.r(30, 36, 110, 18, 'fg', 3);
      for (let i = 1; i < 11; i++) a += K.l(30 + i * 10, 36, 30 + i * 10, i % 5 ? 43 : 48, 'lm');
      h += K.f(k, a + nom(85, 74, 'largo', 'metro: m'));
      h += K.f(k - 1, K.r(230, 30, 50, 26, 'ff', 6) + K.l(214, 59, 296, 59, 'gr') + nom(255, 78, 'masa', 'gramo: g'));
      h += K.f(k - 2, K.r(79, 112, 12, 12, 'fc', 2) + K.r(68, 124, 34, 40, 'fa', 8) + K.r(71, 140, 28, 21, 'fA', 5) + nom(85, 184, 'volumen', 'litro: L'));
      h += K.f(k - 3, K.c(255, 138, 25, 'fc') + K.l(255, 138, 255, 120, 'gr') + K.l(255, 138, 269, 144, 'la gr') + K.c(255, 138, 3, 'fk') + nom(255, 184, 'tiempo', 'segundo: s'));
      return h;
    };
    // Regla ampliada de 0 a 3 cm (10 px por milímetro).
    const lupa = (v, K) => {
      const X = mm => 20 + mm * 10;
      let h = K.r(X(0), 52, Math.max(0, v.l) * 10, 24, 'ff', 5);
      h += K.r(10, 90, 320, 42, 'fc', 4);
      for (let mm = 0; mm <= 30; mm++) {
        h += K.l(X(mm), 90, X(mm), mm % 10 ? (mm % 5 ? 100 : 105) : 111, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm), 127, mm / 10, 's');
      }
      h += K.t(170, 148, 'cm', 's tm');
      h += K.f(v.z, K.l(X(0), 156, X(10), 156, 'lg gr') + K.t(X(5) + 8, 175, '10 mm = 1 cm', 's tg'));
      if (v.p >= 0.5) h += K.l(X(0), 40, X(20), 40, 'la gr') + K.t(X(10), 28, '2 cm', 's ta');
      if (v.p >= 1.5) h += K.l(X(20) + 2, 40, X(24), 40, 'lg gr') + K.t(X(24) + 8, 28, '4 mm', 's tg', 'start');
      if (v.p >= 2.5) h += K.t(250, 176, 'largo: 2.4 cm', 'to');
      if (v.p >= 3.5) h += K.t(170, 198, '0.4 cm = 4 décimas de cm', 's to');
      return h;
    };
    // Restar con decimales sobre la regla: de 1.3 a 5.8 cm.
    const resta = (v, K) => {
      const X = c => 30 + c * 40;
      let h = K.r(X(1.3), 34, X(5.8) - X(1.3), 20, 'ff', 5) + K.r(20, 72, 300, 36, 'fc', 4);
      for (let mm = 0; mm <= 70; mm++) {
        h += K.l(X(mm / 10), 72, X(mm / 10), mm % 10 ? (mm % 5 ? 78 : 83) : 89, mm % 10 ? 'lm' : 'la');
        if (mm % 10 === 0) h += K.t(X(mm / 10), 103, mm / 10, 's');
      }
      if (v.p >= 0.5) h += K.l(X(1.3), 28, X(1.3), 72, 'la d') + K.t(X(1.3), 20, '1.3', 'ta');
      if (v.p >= 1.5) h += K.l(X(5.8), 28, X(5.8), 72, 'lg d') + K.t(X(5.8), 20, '5.8', 'tg');
      if (v.p >= 2.5) h += K.t(200, 134, '5.8', 'b tg', 'end') + K.t(200, 158, '− 1.3', 'b ta', 'end') + K.l(140, 167, 204, 167, 'gr');
      if (v.p >= 3.5) h += K.t(200, 190, '4.5', 'b to', 'end') + K.t(210, 190, 'cm', 's to', 'start');
      if (v.p >= 4.5) h += K.ar(X(1.3), 63, X(5.8), 63, 'lo gr') + K.t(170, 214, 'comprobar: 1.3 + 4.5 = 5.8', 's to');
      return h;
    };
    // Referencias conocidas para saber si una medida tiene sentido.
    const referencias = (v, K) => {
      let h = '';
      [['largo', 'uña: 1 cm', 'paso: 1 m'], ['masa', 'billete: 1 g', 'azúcar: 1 kg'], ['volumen', 'cucharadita: 5 mL', 'leche: 1 L'], ['tiempo', 'latido: 1 s', 'minuto: 60 s']].forEach(([m, a, b], i) => {
        const y = 28 + i * 42;
        h += K.t(10, y + 5, m, 'ta', 'start') + K.f(v.k - i, K.r(78, y - 16, 128, 32, 'fc', 8) + K.t(142, y + 4, a, 's') + K.r(210, y - 16, 124, 32, 'fc', 8) + K.t(272, y + 4, b, 's'));
      });
      h += K.f(v.km, K.r(60, 188, 220, 32, 'fa', 8) + K.t(170, 209, '1 km = 1 000 m', ''));
      return h + K.f(v.q, K.r(30, 188, 280, 32, 'ff', 8) + K.t(170, 209, 'cuaderno de 30 kg: imposible', 's'));
    };
    // Las cifras se corren por las casillas al multiplicar o dividir por 10, 100, 1 000.
    const casillas = (v, K) => {
      const X = i => 34 + i * 44 + (i > 3 ? 14 : 0), Xf = i => { const a = Math.floor(i); return X(a) + (X(a + 1) - X(a)) * (i - a); };
      let h = '';
      ['1 000', '100', '10', '1', '0.1', '0.01', '0.00<tspan>1</tspan>'].forEach((t, i) => { h += K.t(X(i), 40, t, 's tm') + K.r(X(i) - 19, 52, 38, 42, 'fc', 6); });
      h += K.c(195, 88, 4.5, 'fA') + K.t(195, 112, 'punto', 's ta');
      h += K.t(Xf(3 - v.k), 80, '3', 'b') + K.t(Xf(4 - v.k), 80, '5', 'b');
      const k = R(v.k);
      if (Math.abs(v.k - k) < 0.02) for (let j = 0; j < 7; j++) if ((k > 0 && j > 4 - k && j <= 3) || (k < 0 && j >= 3 && j < 3 - k)) h += K.t(X(j), 80, '0', 'b tg');
      return h + K.t(170, 140, v.t, 'b ta') + K.t(170, 20, 'cada casilla vale 10 veces la siguiente', 's tm');
    };
    // Escalera de unidades con los valores de 7 km.
    const escalera = (v, K) => {
      const val = v.val.split('|'), por = ['× 1 000', '× 100', '× 10'];
      let h = '';
      ['km', 'm', 'cm', 'mm'].slice(0, R(v.k)).forEach((u, i) => {
        const x = 14 + i * 80, y = 30 + i * 28;
        h += K.r(x, y, 68, 30, i ? 'fc' : 'fg', 7) + K.t(x + 34, y + 21, u, '');
        if (i) h += K.t(x + 34, y - 7, por[i - 1], 's tf');
        if (val[i]) h += K.t(x + 34, y + 49, val[i], 's ta');
      });
      return h + K.t(170, 190, v.t, 'b');
    };
    // El punto decimal corre por las casillas; v.p lugares (+ derecha). d: las cifras; n: cuántas van antes del punto.
    const punto = (d, n) => (v, K) => {
      const X = i => 50 + i * 40;
      let h = K.t(170, 28, v.t, 'b ta');
      for (let i = 0; i < 7; i++) {
        const c = d[i], cero = c == null && i < n + R(v.p);
        h += K.r(X(i) - 17, 52, 34, 40, c != null ? 'fa' : 'fc d', 6) + (c != null ? K.t(X(i), 79, c, 'b') : cero ? K.t(X(i), 79, '0', 'b tg') : '');
      }
      const base = X(n - 1) + 20, p = R(v.p);
      for (let j = 0; j < Math.abs(p); j++) {
        const a = base + Math.sign(p) * j * 40, b = a + Math.sign(p) * 40;
        h += `<path class="xl lg" d="M${K.n(a)} 112 Q ${K.n((a + b) / 2)} 134 ${K.n(b)} 112"/>`;
      }
      return h + K.c(X(n - 1) + 20 + v.p * 40, 102, 5, 'fA') + K.t(170, 152, v.r || '', 'to');
    };
    // De la unidad pequeña a la grande (y una de vuelta).
    const subir = (v, K) => {
      let h = '';
      [['380 cm', '÷ 100', '3.8 m'], ['650 g', '÷ 1 000', '0.65 kg'], ['5 kg', '× 1 000', '5 000 g']].forEach(([a, op, b], i) => {
        const y = 36 + i * 50;
        h += K.f(v.k - i, K.r(14, y - 18, 96, 36, 'fg', 8) + K.t(62, y + 5, a, '') + K.ar(118, y + 8, 218, y + 8, 'la') + K.t(166, y - 2, op, 's tf'));
        h += K.f(v.r - i, K.r(226, y - 18, 100, 36, 'fo', 8) + K.t(276, y + 5, b, ''));
      });
      return h + K.t(170, 192, v.t, 's ta');
    };
    // 300 cm cortados en trozos de 50 cm.
    const cortar = (v, K) => {
      let h = K.t(170, 26, v.t, 'ta') + K.r(20, 56, 300, 34, 'fc', 4);
      for (let i = 0; i < R(v.c); i++) h += K.r(21 + i * 50, 58, 48, 30, 'fa', 4) + K.t(45 + i * 50, 78, i + 1, 's');
      h += K.cota(20, 104, 320, 104, v.q, 'tm') + K.t(170, 154, v.r, 'b to');
      return h + K.f(v.x, K.r(40, 168, 260, 30, 'ff', 8) + K.t(170, 188, '3 ÷ 50 = 0.06 : sin sentido', 's'));
    };

    xpDetalla('icf-cn-medir-1', {
      antes: [
        ['Desde cero: ¿qué es medir?',
          xpMira('dibujo', 'Empecemos desde el principio. **Medir** es averiguar cuántas veces cabe una cosa conocida en lo que quieres saber.', { dib: manos, v: { a: 0, b: 0, c: 0, m: 0 }, alto: 224 }, [
            ['Quiero contarle a alguien qué tan larga es mi mesa.', {}],
            ['Pongo la mano abierta una y otra vez a lo largo: cabe 5 veces.', { a: 5 }],
            ['Un niño usa su mano, que es más pequeña: le caben 7.', { b: 7 }],
            ['La mesa no cambió, pero salieron dos números distintos.', {}],
            ['Por eso se usa una medida igual para todos. Se llama unidad: por ejemplo, el metro.', { c: 1 }],
            ['Lo que se mide, aquí el largo, se llama magnitud.', { m: 1 }],
          ], 'Medir es comparar con una unidad. La magnitud es lo que se mide; la unidad, con qué se compara.'),
          xpHaz('dibujo', 'Mide el cuaderno usando borradores: arrastra hasta que lo cubran justo de punta a punta.', { dib: borradores, v: { n: 0 }, metas: { n: 6 }, alto: 180,
            manijas: [{ k: 'n', min: 0, max: 8, paso: 1, et: 'borradores en fila' }], lee: v => `$${R(v.n)}$ borradores` }, 'El cuaderno mide 6 borradores: el borrador sirvió de unidad.')],
        ['Desde cero: cuatro magnitudes',
          xpMira('dibujo', 'En ciencias vas a medir sobre todo **cuatro cosas**. Cada una tiene su unidad y un símbolo corto.', { dib: cuatro, v: { k: 0, s: 0 }, alto: 212 }, [
            ['Una magnitud es algo que se puede medir con un número.', {}],
            ['El largo dice cuánto hay de punta a punta. Su unidad es el metro.', { k: 1 }],
            ['La masa dice cuánta materia tiene algo. Se mide en gramos.', { k: 2 }],
            ['El volumen dice cuánto espacio ocupa algo. Para líquidos se usa el litro.', { k: 3 }],
            ['El tiempo dice cuánto dura algo. Su unidad es el segundo.', { k: 4 }],
            ['El símbolo es la forma corta: m, g, L y s. Va sin punto al final.', { s: 1 }],
          ], 'Largo: metro (m). Masa: gramo (g). Volumen: litro (L). Tiempo: segundo (s).'),
          xpHaz('hoja', 'Pon al margen la magnitud que se está preguntando.', { modo: 'margen', rotulos: ['largo', 'tiempo', 'volumen'], meta: [1, 2, 0], paras: [['¿Cuánto dura una canción?'], ['¿Cuánto jugo cabe en un termo?'], ['¿Qué tan alto es un poste?']], pista: 'Pregunta si se habla de duración, de espacio ocupado o de punta a punta.' }, 'Duración: tiempo. Lo que cabe: volumen. Altura: largo.')],
      ],
      luego: {
        'Desde cero: medir es comparar': [['Paso a paso: centímetros y milímetros',
          xpMira('dibujo', 'Miremos la regla **con lupa**. Un **centímetro** (cm) se divide en 10 partes iguales llamadas **milímetros** (mm).', { dib: lupa, v: { l: 0, z: 0, p: 0 }, alto: 206 }, [
            ['Acercamos la regla. Los números grandes marcan los centímetros.', {}],
            ['Entre el 0 y el 1 hay diez espacios iguales: cada uno es un milímetro.', { z: 1 }],
            ['La barra pasa del 2 y no llega al 3. Primero: 2 centímetros completos.', { l: 24, p: 1 }],
            ['Después cuenta los espacios de más, desde el 2: son 4 milímetros.', { p: 2 }],
            ['Se escribe 2.4 cm. El punto separa los centímetros de sus partes.', { p: 3 }],
            ['Cada parte es una décima: el 4 son 4 de las 10 partes de un centímetro.', { p: 4 }],
          ], 'Antes del punto van los centímetros completos; después, los milímetros sobrantes: $2.4$ cm.'),
          xpHaz('casillas', 'Escribe cada largo como un solo número en centímetros.', { filas: [{ tex: '$3$ cm y $5$ mm', r: '3.5 cm' }, { tex: '$0$ cm y $8$ mm', r: '0.8 cm' }], fichas: ['3.5 cm', '0.8 cm', '35 cm', '8 cm', '5.3 cm'], pista: 'Los centímetros completos van antes del punto y los milímetros, después.' }, '$3$ cm y $5$ mm son $3.5$ cm; $8$ mm son $0.8$ cm, porque no completan un centímetro.')]],
        'Desde cero: cuando no empieza en cero': [['Paso a paso: restar para saber el largo',
          xpMira('dibujo', 'Ahora con decimales. Para **restar** dos marcas se escribe un número debajo del otro, con el punto alineado.', { dib: resta, v: { p: 0 }, alto: 224 }, [
            ['Esta barra empieza en 1.3 y termina en 5.8. Vamos despacio.', {}],
            ['Primero anota la marca donde empieza: 1.3 centímetros.', { p: 1 }],
            ['Ahora anota la marca donde termina: 5.8 centímetros.', { p: 2 }],
            ['Pon el final arriba y el comienzo abajo, punto debajo de punto.', { p: 3 }],
            ['Resta: 8 décimas menos 3 son 5; 5 enteros menos 1 son 4. Mide 4.5 cm.', { p: 4 }],
            ['Comprueba: desde 1.3, avanzar 4.5 centímetros te deja en 5.8.', { p: 5 }],
          ], 'Largo = marca final − marca inicial. Se restan primero las décimas y luego los enteros.'),
          xpHaz('casillas', 'Cada objeto va de una marca a otra de la regla. Pon cuánto mide.', { filas: [{ tex: 'de $3.1$ a $8.4$ cm', r: '5.3 cm' }, { tex: 'de $2.7$ a $4.9$ cm', r: '2.2 cm' }], fichas: ['5.3 cm', '2.2 cm', '8.4 cm', '11.5 cm', '7.6 cm'], pista: 'Resta la marca donde empieza de la marca donde termina.' }, '$8.4 - 3.1 = 5.3$ cm y $4.9 - 2.7 = 2.2$ cm.')]],
        'Elegir la unidad': [['Paso a paso: ¿esa medida tiene sentido?',
          xpMira('dibujo', 'Para saber si una medida es **razonable**, compárala con cosas que ya conoces. Guarda estas referencias.', { dib: referencias, v: { k: 0, q: 0, km: 0 }, alto: 226 }, [
            ['Antes de creer una medida, compárala con algo conocido.', {}],
            ['Largo: una uña tiene cerca de 1 cm de ancho; un paso largo mide cerca de 1 m.', { k: 1 }],
            ['Para distancias grandes está el kilómetro, km: son 1 000 metros.', { km: 1 }],
            ['Masa: un billete tiene cerca de 1 g; una bolsa de azúcar, 1 kg, que son 1 000 g.', { k: 2, km: 0 }],
            ['Volumen: una cucharadita son 5 mililitros, mL. En 1 litro caben 1 000 mL.', { k: 3 }],
            ['Tiempo: un latido dura cerca de 1 segundo; un minuto son 60 segundos.', { k: 4 }],
            ['Un cuaderno de 30 kg es imposible: esa es la masa de un niño.', { q: 1 }],
          ], 'Una medida es razonable si se parece a lo que ya conoces. Revisa el número y también la unidad.'),
          xpHaz('hoja', 'Toca las **dos** medidas que son imposibles.', { modo: 'toca', meta: [1, 3], paras: [['Un perro mediano de 20 kg'], ['Un celular de 40 kg'], ['Una cucharada de sopa de 15 mL'], ['Un bus largo que mide 12 cm']], pista: 'Compara cada una con la bolsa de azúcar, la cucharadita o el ancho de la uña.' }, 'Un celular de 40 kg pesaría como 40 bolsas de azúcar, y un bus no mide 12 cm, sino unos 12 m.')]],
        'Convertir sin enredos': [['Paso a paso: bajar varios escalones',
          xpMira('dibujo', '**Convertir** es escribir la misma medida con otra unidad. A veces hay que bajar **varios escalones**, de uno en uno.', { dib: escalera, v: { k: 1, val: '7', t: '7 km' }, alto: 200 }, [
            ['Pregunta: ¿cuánto son 7 km en metros, en centímetros y en milímetros?', {}],
            ['Primer escalón: 1 km son 1 000 m. Entonces 7 km son 7 000 m.', { k: 2, val: '7|7 000', t: '7 × 1 000 = 7 000' }],
            ['Segundo escalón: 1 m son 100 cm. Los 7 000 m son 700 000 cm.', { k: 3, val: '7|7 000|700 000', t: '7 000 × 100' }],
            ['Tercer escalón: 1 cm son 10 mm. Salen 7 000 000 mm.', { k: 4, val: '7|7 000|700 000|7 000 000', t: '700 000 × 10' }],
            ['Cada escalón usa el resultado del anterior, no el 7 del comienzo.', { t: 'de escalón en escalón' }],
            ['Es la misma distancia: unidad más pequeña, número más grande.', { t: 'la distancia no cambia' }],
          ], 'km a m: por 1 000. m a cm: por 100. cm a mm: por 10. Cada paso sale del anterior.'),
          xpHaz('casillas', 'Una viga mide **8 m**. Baja la escalera.', { filas: [{ tex: '$8$ m en cm', r: '800' }, { tex: '$8$ m en mm', r: '8 000' }], fichas: ['800', '8 000', '80', '80 000', '108'], pista: 'Primero pasa a centímetros y usa ese resultado para pasar a milímetros.' }, '$8 \\cdot 100 = 800$ cm y $800 \\cdot 10 = 8\\,000$ mm.')],
        ['Paso a paso: correr el punto',
          xpMira('dibujo', 'Hay un atajo para multiplicar por 10, 100 o 1 000: **correr el punto** tantos lugares como ceros haya.', { dib: punto('236', 1), v: { p: 0, t: '2.36 L → mL', r: '' }, alto: 170 }, [
            ['¿Cuántos mililitros son 2.36 litros? Un litro tiene 1 000 mL.', {}],
            ['Vamos a una unidad más pequeña: hay que multiplicar por 1 000.', { t: '2.36 × 1 000' }],
            ['El 1 000 tiene tres ceros: el punto correrá tres lugares a la derecha.', { r: '3 ceros: 3 lugares' }],
            ['Con dos saltos el punto ya pasó todas las cifras: vamos en 236.', { p: 2, r: 'van 2 saltos: 236' }],
            ['Falta un salto. En la casilla vacía se escribe un cero: 2 360.', { p: 3, r: '2.36 L = 2 360 mL' }],
            ['Si tocara dividir, el punto correría hacia la izquierda.', { r: 'dividir: a la izquierda' }],
          ], 'Por 1 000: tres lugares a la derecha. Entre 1 000: tres lugares a la izquierda.'),
          xpHaz('dibujo', 'Pasa **2 700 mL** a litros. Eso es dividir entre 1 000: mueve el punto con la perilla.', { dib: punto('2700', 4), v: { p: 0, t: '2 700 mL → L' }, metas: { p: -3 }, alto: 210,
            manijas: [{ k: 'p', min: -3, max: 3, paso: 1, et: 'lugares (negativo: izquierda)' }] }, '$2\\,700 \\div 1\\,000 = 2.7$ L: el punto corrió tres lugares a la izquierda.')],
        ['Paso a paso: subir dividiendo',
          xpMira('dibujo', 'Antes de calcular, pregunta: ¿la unidad nueva es **más grande** o **más pequeña**? Eso decide si divides o multiplicas.', { dib: subir, v: { k: 0, r: 0, t: '¿la unidad nueva es más grande?' }, alto: 204 }, [
            ['Ahora el viaje puede ir al revés: de una unidad pequeña a una grande.', {}],
            ['Para pasar 380 cm a metros: el metro es más grande, así que se divide.', { k: 1 }],
            ['Un metro tiene 100 cm. 380 entre 100 es 3.8: dos lugares a la izquierda.', { r: 1 }],
            ['650 g en kilogramos: 1 kg son 1 000 g. 650 entre 1 000 es 0.65.', { k: 2, r: 2 }],
            ['Pero 5 kg en gramos va a una unidad pequeña: 5 por 1 000 son 5 000 g.', { k: 3, r: 3 }],
            ['Revisa: unidad más grande, número más pequeño. Y al contrario.', { t: 'unidad grande, número pequeño' }],
          ], 'Hacia una unidad más grande se divide; hacia una más pequeña se multiplica.'),
          xpHaz('casillas', 'Decide si se multiplica o se divide y pon cada resultado.', { filas: [{ tex: '$720$ cm en m', r: '7.2' }, { tex: '$6$ L en mL', r: '6 000' }, { tex: '$900$ g en kg', r: '0.9' }], fichas: ['7.2', '6 000', '0.9', '72', '600', '9 000'], pista: 'Metro y kilogramo son unidades grandes; el mililitro es pequeña.' }, '$720 \\div 100 = 7.2$; $6 \\cdot 1\\,000 = 6\\,000$; $900 \\div 1\\,000 = 0.9$.')]],
        'Más difícil: el tiempo va de sesenta en sesenta': [['Paso a paso: convertir antes de repartir',
          xpMira('dibujo', '**Dividir** también es preguntar cuántas veces cabe un trozo en un total. Las dos medidas deben tener la **misma unidad**.', { dib: cortar, v: { c: 0, t: '¿cuántos trozos caben?', q: 'el total', r: '', x: 0 }, alto: 204 }, [
            ['Repartir es preguntar cuántas veces cabe un trozo en el total.', {}],
            ['Una cuerda de 3 m se corta en trozos de 50 cm. Hay dos unidades.', { t: 'trozos de 50 cm', q: '3 m' }],
            ['Primero se igualan: 3 m por 100 son 300 cm.', { q: '300 cm' }],
            ['Ahora se corta: un trozo, dos, tres.', { c: 3 }],
            ['Cuatro, cinco y seis. Se escribe 300 entre 50 igual a 6.', { c: 6, r: '300 ÷ 50 = 6 trozos' }],
            ['Si divides 3 entre 50 sin convertir, sale 0.06: ni un trozo.', { x: 1 }],
          ], 'Primero la misma unidad en las dos medidas; después se divide.'),
          xpHaz('casillas', 'Una tira de **4 m** se corta en trozos de **80 cm**.', { filas: [{ tex: 'la tira, en cm', r: '400' }, { tex: 'trozos que salen', r: '5' }], fichas: ['400', '5', '40', '20', '80'], pista: 'Convierte los metros y después mira cuántas veces cabe el trozo.' }, '$4$ m $= 400$ cm y $400 \\div 80 = 5$ trozos.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Antes del examen, los **cuatro errores** más comunes al medir. Míralos con calma para no repetirlos.', { dib: malBien([['5 ÷ 20 = 0.25', '500 ÷ 20 = 25'], ['240 cm = 24 000 m', '240 cm = 2.4 m'], ['de 3 a 9: mide 9', 'de 3 a 9: mide 6'], ['la tiza mide 8', 'la tiza mide 8 cm']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: dividir sin tener la misma unidad. Aquí eran 5 m en trozos de 20 cm.', { f1: 1 }],
            ['5 m son 500 cm. Ahora sí: 500 entre 20 son 25 trozos.', {}],
            ['Error 2: multiplicar cuando la unidad nueva es más grande.', { f2: 1 }],
            ['El metro es más grande: 240 entre 100 son 2.4 m. Eso sí tiene sentido.', {}],
            ['Error 3: leer solo la marca final cuando el objeto no empieza en cero.', { f3: 1 }],
            ['Error 4: dar un número sin unidad. Un 8 solo no dice 8 de qué.', { f4: 1 }],
          ], 'Misma unidad antes de operar, pensar si divides o multiplicas, restar marcas y escribir la unidad.'),
          xpHaz('hoja', 'Toca las **dos** igualdades que están bien.', { modo: 'toca', meta: [0, 2], paras: [['60 cm = 0.6 m'], ['4 km = 40 m'], ['800 mL = 0.8 L'], ['2 kg = 0.002 g']], pista: 'Si la unidad de la derecha es más grande, su número debe ser más pequeño. Cuenta los lugares.' }, '$60 \\div 100 = 0.6$ m y $800 \\div 1\\,000 = 0.8$ L. En cambio, 4 km son 4 000 m y 2 kg son 2 000 g.')]],
      },
      previo: {
        'Los prefijos': [['Desde cero: por 10, 100 y 1 000',
          xpMira('dibujo', 'Para cambiar de unidad hay que **multiplicar** o **dividir** por 10, 100 o 1 000. Mira cómo se mueven las cifras.', { dib: casillas, v: { k: 0, t: '3.5' }, alto: 158 }, [
            ['Este número es 3.5: tres unidades y cinco décimas.', {}],
            ['Multiplicar por 10 corre cada cifra una casilla a la izquierda: 35.', { k: 1, t: '3.5 × 10 = 35' }],
            ['Por 100 son dos casillas. El hueco se llena con un cero: 350.', { k: 2, t: '3.5 × 100 = 350' }],
            ['Por 1 000 son tres casillas: 3 500. Tantas casillas como ceros.', { k: 3, t: '3.5 × 1 000 = 3 500' }],
            ['Dividir va al revés: entre 10, una casilla a la derecha: 0.35.', { k: -1, t: '3.5 ÷ 10 = 0.35' }],
            ['Entre 100, dos casillas: 0.035. Multiplicar agranda y dividir achica.', { k: -2, t: '3.5 ÷ 100 = 0.0<tspan>35</tspan>' }],
            ['Una centésima es 1 de 100 partes iguales; una milésima, 1 de 1 000.', { t: '0.01 y 0.00<tspan>1</tspan>' }],
          ], 'Por 10, 100, 1 000 las cifras suben 1, 2 o 3 casillas; al dividir, bajan esas mismas.'),
          xpHaz('casillas', 'Corre las cifras en tu cabeza y pon cada resultado.', { filas: [{ tex: '$6.2 \\times 100$', r: '620' }, { tex: '$47 \\div 100$', r: '0.47' }], fichas: ['620', '0.47', '62', '4.7', '6 200'], pista: 'El 100 tiene dos ceros: son dos casillas. Mira si el número debe crecer o achicarse.' }, '$6.2 \\times 100 = 620$ y $47 \\div 100 = 0.47$.')]],
      },
      practica: {
        'Paso a paso: restar para saber el largo': ['regla-mide'],
        'Paso a paso: ¿esa medida tiene sentido?': ['elige-unidad'],
        'Paso a paso: bajar varios escalones': ['escalera-unidades'],
        'Paso a paso: correr el punto': ['corre-coma'],
        'Paso a paso: subir dividiendo': ['convierte-unidades'],
        'Paso a paso: convertir antes de repartir': ['completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Medir es comparar con una unidad. Resta las marcas, revisa que la medida tenga sentido y usa la misma unidad antes de operar.',
    });
  }

  // =============================================================================================== 2 · masa, volumen y peso
  {
    // Cinco cosas: cuáles son materia.
    const materia = (v, K) => {
      const X = i => 40 + i * 65;
      let h = K.t(170, 20, v.t, 'ta');
      const cosa = [
        () => K.p([[X(0) - 24, 96], [X(0) - 16, 70], [X(0) + 4, 62], [X(0) + 22, 76], [X(0) + 24, 96]], 'fz'),
        () => K.r(X(1) - 8, 48, 16, 12, 'fc', 2) + K.r(X(1) - 17, 60, 34, 38, 'fa', 8),
        () => K.c(X(2), 68, 23, 'ff') + K.l(X(2), 91, X(2) - 6, 108, 'lm'),
        () => `<ellipse class="xf fn d" cx="${X(3)}" cy="92" rx="26" ry="8"/>`,
        () => K.t(X(4), 90, '♪', 'B tg'),
      ];
      ['piedra', 'agua', 'aire', 'sombra', 'música'].forEach((n, i) => {
        h += K.f(v.k - i, cosa[i]() + K.t(X(i), 132, n, 's')) + K.f(v.s - i, K.t(X(i), 158, i < 3 ? 'sí' : 'no', i < 3 ? 'to' : 'tf'));
      });
      return h;
    };
    // Pesas de 100 g que completan un kilogramo.
    const pesas = (v, K) => {
      let h = '';
      for (let i = 0; i < 10; i++) {
        const x = 40 + (i % 5) * 56, y = 24 + Math.floor(i / 5) * 54;
        h += i < R(v.n) ? K.r(x + 14, y, 12, 8, 'fg', 2) + K.r(x - 2, y + 8, 44, 36, 'fg', 6) + K.t(x + 20, y + 31, '100 g', 's') : K.r(x - 2, y + 8, 44, 36, 'fc d', 6);
      }
      return h + K.t(170, 164, v.r, 'b ta');
    };
    // Balanza de dos platos. v.w: pesas disponibles «200,200»; v.n: cuántas van puestas; v.t: inclinación.
    const balanza = (v, K) => {
      const yl = 112 + v.t, yr = 112 - v.t, w = v.w.split(',');
      let h = K.p([[150, 176], [190, 176], [170, 114]], 'fa') + K.l(40, yl, 300, yr, 'la gr');
      h += K.r(44, yl - 48, 62, 46, 'ff', 8) + K.t(75, yl - 20, 'bolsa', 's') + K.l(40, yl - 1, 110, yl - 1, 'gr') + K.l(228, yr - 1, 312, yr - 1, 'gr');
      w.slice(0, R(v.n)).forEach((m, i) => { const x = 236 + (i % 2) * 36, y = yr - 26 - Math.floor(i / 2) * 27; h += K.r(x, y, 32, 23, 'fg', 4) + K.t(x + 16, y + 16, m, 's'); });
      return h + K.t(170, 26, 'balanza de dos platos', 's tm') + K.t(170, 200, v.r || '', 'ta');
    };
    // Un cubito de 1 cm³ y un cubo de un litro.
    const espacio = (v, K) => K.t(170, 22, v.t, 'ta') +
      K.f(v.a, K.caja([70, 150], 24, 1, 1, 1, 'fg') + K.t(72, 176, '1 cm³', '')) + K.f(v.b, K.t(72, 200, '= 1 mL', 'tg')) +
      K.f(v.c, K.caja([236, 190], 7, 10, 10, 10, 'fa') + K.t(236, 214, '1 000 cm³ = 1 L', 's ta'));
    // Probeta ampliada: de v.b a v.b + 10, con 5 espacios de 2 mL.
    const rayas = (v, K) => {
      const Y = m => 164 - (m - v.b) * 11.4, y = Y(v.n);
      let h = K.p([[121, y - 7], [136, y - 2], [170, y], [204, y - 2], [219, y - 7], [219, 186], [121, 186]], 'fa');
      h += K.l(120, 24, 120, 187, 'gr') + K.l(220, 24, 220, 187, 'gr') + K.l(120, 187, 220, 187, 'gr');
      for (let i = 0; i <= 5; i++) h += K.l(120, Y(v.b + i * 2), i % 5 ? 138 : 150, Y(v.b + i * 2), i % 5 ? 'lm' : 'lg');
      h += K.t(112, Y(v.b) + 5, v.b, '', 'end') + K.t(112, Y(v.b + 10) + 5, v.b + 10, '', 'end') + K.t(170, 18, 'mL', 's tm');
      h += K.f(v.m, K.t(40, 112, 'menisco', 's tf') + K.l(68, 108, 160, y, 'lf'));
      h += K.f(v.e, `<ellipse class="xf fc" cx="296" cy="${K.n(y)}" rx="17" ry="9"/>` + K.c(292, y, 4, 'fk') + K.l(276, y, 226, y, 'lg d') + K.t(284, y + 28, 'ojo al nivel', 's tg'));
      return h + K.t(170, 212, v.r || '', 's ta');
    };
    // Dos probetas: el agua sola y con un candado hundido.
    const candado = (v, K) => {
      const tubo = (x, mL, hay) => {
        const Y = m => 176 - m * 2.8;
        let h = K.r(x - 30, 30, 60, 150, 'fc', 6) + K.r(x - 28, Y(mL), 56, 178 - Y(mL), 'fa', 3);
        for (let i = 1; i <= 10; i++) h += K.l(x - 30, Y(i * 5), x - (i % 2 ? 22 : 17), Y(i * 5), 'lm');
        if (hay) h += K.arc(x, 156, 8, 0, 180, 'lg gr') + K.r(x - 13, 156, 26, 18, 'fg', 4);
        return h;
      };
      let h = tubo(90, v.a, false) + K.t(90, 198, 'agua sola', 's tm');
      h += K.f(v.l, K.t(90, 176 - v.a * 2.8 - 8, `${R(v.a)} mL`, 'ta'));
      h += K.f(v.w, tubo(250, v.d, true) + K.t(250, 176 - v.d * 2.8 - 8, `${R(v.d)} mL`, 'tg') + K.t(250, 198, 'con el candado', 's tm'));
      return h + K.t(170, 220, v.r, 's to');
    };
    // Una caja que se llena por capas de cubitos.
    const capas = (a, b, u, cuenta) => (v, K) => {
      let h = K.caja([150, 180], u, a, b, Math.max(0.001, v.c), 'fa');
      h += K.t(284, 60, `capas: ${R(v.c)}`, 'ta');
      if (cuenta) h += K.t(284, 86, `cubitos: ${a * b * R(v.c)}`, 's tg');
      return h + K.t(170, 208, v.r || '', 's to');
    };
    // Empujar, jalar y la gravedad.
    const fuerzas = (v, K) => K.t(170, 20, 'fuerza: un empujón o un jalón', 'ta') +
      K.f(v.a, K.r(60, 70, 40, 40, 'fa', 5) + K.ar(16, 90, 56, 90, 'lf gr') + K.t(58, 142, 'empujón', 's')) +
      K.f(v.b, K.r(124, 62, 52, 60, 'fc', 5) + K.r(146, 80, 42, 22, 'fg', 4) + K.ar(190, 91, 228, 91, 'lf gr') + K.t(174, 142, 'jalón', 's')) +
      K.f(v.c, K.c(286, 58, 13, 'ff') + K.l(286, 45, 292, 38, 'lo') + K.ar(286, 76, 286, 112, 'lf gr') + K.l(250, 120, 322, 120, 'lg gr') + K.t(286, 142, 'gravedad', 's')) +
      K.f(v.n, K.t(170, 174, 'unidad de fuerza: newton (N)', 'tg')) + K.f(v.m, K.t(170, 200, 'sostener 100 g: cerca de 1 N', 's to'));
    // Balanza, probeta y dinamómetro.
    const tres = (v, K) => {
      let h = K.p([[48, 116], [72, 116], [60, 82]], 'fa') + K.l(20, 82, 100, 82, 'la gr') + K.r(22, 62, 24, 18, 'ff', 3) + K.r(74, 66, 22, 14, 'fg', 3);
      h += K.r(154, 44, 32, 74, 'fc', 4) + K.r(156, 78, 28, 38, 'fA', 2);
      for (let i = 1; i < 6; i++) h += K.l(154, 118 - i * 12, 164, 118 - i * 12, 'lm');
      const largo = 40 + 24 * v.s, zig = [];
      for (let i = 0; i <= 8; i++) zig.push([280 + (i === 0 || i === 8 ? 0 : i % 2 ? 9 : -9), 30 + largo * i / 8]);
      h += K.l(254, 30, 306, 30, 'gr') + K.pl(zig, 'lm') + K.r(266, 30 + largo, 28, 24, 'fg', 4);
      [[60, 'balanza', 'masa', 'g o kg'], [170, 'probeta', 'volumen', 'mL o L'], [280, 'dinamómetro', 'peso', 'newtons: N']].forEach(([x, n, m, u], i) => {
        h += K.t(x, 144, n, 's') + K.f(v.k - i, K.t(x, 166, m, 'ta') + K.t(x, 186, u, 's tm'));
      });
      return h + K.f(v.e, K.t(170, 212, 'regla: longitud · reloj: tiempo', 's tg'));
    };
    // El peso de la misma maleta en la Tierra y en la Luna (flechas a escala).
    const maleta = (v, K) => {
      const col = (x, lugar, g, largo, n, ver) => K.t(x, 48, lugar, '') + K.f(v.g, K.t(x, 66, g, 's tg')) +
        K.r(x - 30, 78, 60, 30, 'fa', 6) + K.t(x, 98, '20 kg', 's') + K.ar(x, 110, x, 110 + largo, 'lf gr') + K.f(ver, K.t(x, 196, n, 'b tf'));
      let h = K.t(170, 22, 'peso = masa × g', 'b ta');
      h += K.f(v.t, col(86, 'Tierra', 'g: unos 10 N/kg', 64, '200 N', 1));
      h += K.f(v.l, col(254, 'Luna', 'g: 1.6 N/kg', 11, '32 N', v.v));
      return h + K.t(170, 220, v.r || '', 's to');
    };
    // Una persona de 45 kg en dos lugares.
    const dos = (v, K) => K.t(86, 22, 'Tierra: g = 10', 'ta') + K.t(254, 22, 'Luna: g = 1.6', 'tg') +
      VV.persona(86, 62, '45 kg', 'fa') + VV.persona(254, 62, '45 kg', 'fg') + K.l(170, 36, 170, 168, 'ls d') +
      K.f(v.a, K.t(86, 118, '45 × 10', '') + K.t(86, 142, '= 450 N', 'b ta')) +
      K.f(v.b, K.t(254, 112, '45 × 1 = 45', 's')) + K.f(v.c, K.t(254, 132, '45 × 0.6 = 27', 's')) + K.f(v.d, K.t(254, 158, '45 + 27 = 72 N', 'tg')) +
      K.f(v.e, K.r(50, 178, 240, 30, 'fo', 8) + K.t(170, 198, 'masa: 45 kg en los dos', 's'));

    xpDetalla('icf-cn-medir-2', {
      antes: [
        ['Desde cero: ¿qué es la materia?',
          xpMira('dibujo', 'Esta lección habla de las cosas que te rodean. En ciencias, aquello de lo que están hechas se llama **materia**.', { dib: materia, v: { k: 0, s: 0, t: '¿qué es materia?' }, alto: 172 }, [
            ['Materia es todo lo que ocupa un espacio y tiene masa.', {}],
            ['Una piedra es materia: ocupa un lugar y cuesta levantarla.', { k: 1, s: 1 }],
            ['El agua también: llena una botella y la hace más difícil de cargar.', { k: 2, s: 2 }],
            ['El aire es materia aunque no se vea: al inflar un balón ocupa su interior.', { k: 3, s: 3 }],
            ['Una sombra no es materia: no ocupa espacio ni tiene masa. La música tampoco.', { k: 5, s: 5 }],
            ['A la materia se le pueden medir cosas distintas. Vamos una por una.', { t: '¿qué se le puede medir?' }],
          ], 'Materia es lo que ocupa espacio y tiene masa, aunque sea un gas que no se ve.'),
          xpHaz('hoja', 'Toca las **dos** cosas que son materia.', { modo: 'toca', meta: [1, 3], paras: [['El eco de un grito'], ['La arena de una playa'], ['La sombra de un poste'], ['El gas guardado en una pipeta de cocina']], pista: 'Pregunta si ocupa un espacio y si tiene masa, aunque no se vea.' }, 'La arena y el gas ocupan espacio y tienen masa; el eco y la sombra, no.')],
        ['Desde cero: gramos y kilogramos',
          xpMira('dibujo', 'La **masa** de algo se escribe en **gramos** o en **kilogramos**. Antes de usar la balanza, repasemos cómo se juntan.', { dib: pesas, v: { n: 0, r: 'g y kg' }, alto: 176 }, [
            ['La masa se mide en gramos, g, y en kilogramos, kg.', {}],
            ['Esta pesa pequeña tiene una masa de 100 gramos.', { n: 1, r: '100 g' }],
            ['Cinco pesas iguales juntan 500 gramos.', { n: 5, r: '5 × 100 = 500 g' }],
            ['Diez pesas juntan 1 000 gramos.', { n: 10, r: '10 × 100 = 1 000 g' }],
            ['A 1 000 gramos se les llama 1 kilogramo. Es la misma masa.', { r: '1 000 g = 1 kg' }],
          ], 'Las masas se suman. 1 kg = 1 000 g.'),
          xpHaz('casillas', 'Junta las masas.', { filas: [{ tex: '$3$ pesas de $200$ g', r: '600 g' }, { tex: '$2$ kg en gramos', r: '2 000 g' }], fichas: ['600 g', '2 000 g', '200 g', '203 g', '500 g'], pista: 'Repite la pesa tantas veces como haya. Cada kilogramo trae mil gramos.' }, '$3 \\cdot 200 = 600$ g y $2$ kg $= 2\\,000$ g.')],
      ],
      previo: {
        'El volumen y la probeta': [['Desde cero: el espacio que ocupa',
          xpMira('dibujo', 'Segunda pregunta sobre la materia: ¿cuánto **espacio** ocupa? Eso es el **volumen**. Tiene dos tipos de unidades.', { dib: espacio, v: { a: 0, b: 0, c: 0, t: 'volumen: espacio ocupado' }, alto: 226 }, [
            ['Volumen es cuánto espacio ocupa algo.', {}],
            ['Este dado mide 1 cm por cada lado: ocupa 1 centímetro cúbico, 1 cm³.', { a: 1 }],
            ['El 3 pequeño recuerda que cuentan tres medidas: largo, ancho y alto.', { t: 'largo, ancho y alto' }],
            ['Ese mismo espacio, lleno de líquido, se llama 1 mililitro: 1 mL.', { b: 1, t: '1 cm³ = 1 mL' }],
            ['Un cubo de 10 cm de lado guarda 1 000 dados pequeños: es 1 litro.', { c: 1, t: '1 000 mL = 1 L' }],
          ], '1 cm³ = 1 mL, y 1 000 cm³ = 1 000 mL = 1 L.'),
          xpHaz('casillas', 'El mismo espacio con otro nombre.', { filas: [{ tex: '$250$ cm³ en mL', r: '250' }, { tex: '$3$ L en cm³', r: '3 000' }], fichas: ['250', '3 000', '25', '300', '2 500'], pista: 'Un centímetro cúbico es igual a un mililitro, y un litro trae mil.' }, '$250$ cm³ $= 250$ mL y $3$ L $= 3\\,000$ cm³.')],
        ['Paso a paso: leer la probeta',
          xpMira('dibujo', 'La **probeta** es un tubo de vidrio o plástico con rayas. Antes de leerla, averigua **cuánto vale cada raya**.', { dib: rayas, v: { b: 20, n: 20, m: 0, e: 0, r: '' }, alto: 220 }, [
            ['La probeta sirve para medir el volumen de un líquido.', {}],
            ['Entre 20 y 30 mL hay 5 espacios iguales: cada raya vale 2 mL.', { r: '10 ÷ 5 = 2 mL por raya' }],
            ['El agua forma una curva llamada menisco. Se lee en su punto más bajo.', { n: 26, m: 1, r: 'se lee el fondo de la curva' }],
            ['Pon los ojos a la altura del agua, no la mires desde arriba.', { e: 1 }],
            ['El fondo de la curva está 3 rayas sobre el 20: son 20 más 6, o sea 26 mL.', { r: '20 + 3 × 2 = 26 mL' }],
          ], 'Halla cuánto vale cada raya y lee el punto más bajo del menisco, con los ojos a su altura.'),
          xpHaz('dibujo', 'Llena esta probeta hasta que marque **38 mL**.', { dib: rayas, v: { b: 30, n: 30, m: 0, e: 0, r: '' }, metas: { n: 38 }, alto: 260,
            manijas: [{ k: 'n', min: 30, max: 40, paso: 2, et: 'echa agua', rot: () => '' }] }, 'Cada raya vale 2 mL: 38 mL son cuatro rayas por encima del 30.')]],
        'El peso y la gravedad': [['Desde cero: fuerza y gravedad',
          xpMira('dibujo', 'Tercera pregunta: **con qué fuerza** cae algo. Antes hay que saber qué es una **fuerza** y qué es la **gravedad**.', { dib: fuerzas, v: { a: 0, b: 0, c: 0, n: 0, m: 0 }, alto: 210 }, [
            ['Una fuerza es un empujón o un jalón.', {}],
            ['Cuando empujas una caja, le haces una fuerza.', { a: 1 }],
            ['Cuando abres un cajón, lo jalas: también es una fuerza.', { b: 1 }],
            ['La Tierra jala hacia abajo todo lo que tiene masa. Ese jalón es la gravedad.', { c: 1 }],
            ['Las fuerzas se miden en newtons, que se escriben con una N.', { n: 1 }],
            ['Para sostener algo de 100 gramos haces cerca de 1 newton de fuerza.', { m: 1 }],
          ], 'La gravedad es el jalón de un planeta o luna. Las fuerzas se miden en newtons (N).'),
          xpHaz('hoja', 'Pon al margen qué clase de fuerza actúa.', { modo: 'margen', rotulos: ['gravedad', 'empujón', 'jalón'], meta: [1, 0, 2], paras: [['Cierras una gaveta desde afuera, hacia adentro'], ['Un mango se suelta y cae de la rama'], ['Arrastras un trineo con una cuerda']], pista: 'Mira si algo empuja, si algo tira o si nadie toca y aun así cae.' }, 'Empujar la gaveta es un empujón; el mango cae por la gravedad; la cuerda jala.')]],
      },
      luego: {
        'La masa y la balanza': [['Paso a paso: sumar las pesas',
          xpMira('dibujo', 'La **balanza de dos platos** compara dos masas. Cuando queda **derecha**, a cada lado hay la misma masa.', { dib: balanza, v: { w: '200,200,200,100', n: 0, t: 16, r: '' }, alto: 210 }, [
            ['A un lado va la bolsa; al otro se ponen pesas de masa conocida.', {}],
            ['Con 200 g el plato de las pesas sigue arriba: la bolsa tiene más masa.', { n: 1, t: 12, r: '200 g: faltan pesas' }],
            ['Con dos y tres pesas de 200 g la barra se va enderezando.', { n: 3, t: 3, r: '600 g: falta poco' }],
            ['Al sumar una de 100 g, la barra queda derecha.', { n: 4, t: 0, r: 'quedó derecha' }],
            ['Derecha quiere decir masas iguales. Entonces se suman las pesas.', { r: '200+200+200+100 = 700 g' }],
            ['En la Luna se equilibraría con las mismas pesas: compara materia.', { r: 'en la Luna: también 700 g' }],
          ], 'Balanza derecha: la masa del objeto es la suma de todas las pesas del otro plato.'),
          xpHaz('dibujo', 'Esta bolsa equilibra las pesas que ves. Arrastra **su masa**.', { dib: balanza, v: { w: '400,400,100,50', n: 4, t: 0, g: 0 }, metas: { g: 950 }, alto: 244,
            manijas: [{ k: 'g', min: 0, max: 1200, paso: 50, et: 'masa de la bolsa (g)' }], lee: v => `$${v.g}$ g` }, '$400 + 400 + 100 + 50 = 950$ g.')]],
        'El volumen y la probeta': [['Paso a paso: restar para saber el volumen',
          xpMira('dibujo', 'Un objeto de forma rara se mide **hundiéndolo** en agua. Lo que **sube** el nivel es el volumen del objeto.', { dib: candado, v: { a: 24, d: 24, l: 0, w: 0, r: '' }, alto: 228 }, [
            ['Un candado tiene curvas y huecos: con una regla no se mide su volumen.', {}],
            ['Primero se anota el agua sola: 24 mL.', { l: 1 }],
            ['Se mete el candado, que se hunde del todo: el agua sube a 39 mL.', { w: 1, d: 39 }],
            ['No hay más agua que antes: el candado la empujó hacia arriba.', { r: 'el candado empuja el agua' }],
            ['Se resta: 39 menos 24 son 15 mL. Ese es el volumen del candado.', { r: '39 − 24 = 15 mL' }],
            ['Cuidado: 39 mL es hasta dónde llega el agua, no lo que ocupa el candado.', { r: '39 es el nivel, no el objeto' }],
          ], 'Volumen del objeto = nivel con el objeto − nivel del agua sola.'),
          xpHaz('casillas', 'Al hundir dos objetos, el agua subió así. Pon el **volumen** de cada objeto.', { filas: [{ tex: 'de $55$ a $78$ mL', r: '23 mL' }, { tex: 'de $12$ a $20$ mL', r: '8 mL' }], fichas: ['23 mL', '8 mL', '78 mL', '32 mL', '133 mL'], pista: 'Quita del nivel final el agua que ya estaba antes.' }, '$78 - 55 = 23$ mL y $20 - 12 = 8$ mL.')],
        ['Paso a paso: contar cubitos por capas',
          xpMira('dibujo', 'Una caja también tiene volumen. Se cuenta cuántos **cubitos de 1 cm³** caben, **capa por capa**.', { dib: capas(4, 3, 22, true), v: { c: 0, r: '' }, alto: 214 }, [
            ['Esta caja se llena con cubitos de 1 cm³, uno junto a otro.', {}],
            ['En el piso caben 4 a lo largo y 3 a lo ancho: 4 por 3 son 12.', { r: 'piso: 4 × 3 = 12 cubitos' }],
            ['Al llenar ese piso queda una capa: 12 cm³.', { c: 1, r: '1 capa = 12 cm³' }],
            ['Con tres capas iguales son 12, 24 y 36 cm³.', { c: 3, r: '3 capas = 36 cm³' }],
            ['¿Cuántas capas dan 60 cm³? Se divide el total entre una capa.', { r: '60 ÷ 12 = ?' }],
            ['60 entre 12 son 5: hacen falta cinco capas.', { c: 5, r: '5 capas = 60 cm³' }],
          ], 'Volumen = cubitos de una capa × número de capas. Capas = volumen ÷ una capa.'),
          xpHaz('dibujo', 'El piso de esta caja es de **3 por 3** cubitos. Apila capas hasta tener **36 cm³**.', { dib: capas(3, 3, 18, false), v: { c: 1 }, metas: { c: 4 }, alto: 240,
            manijas: [{ k: 'c', min: 1, max: 7, paso: 1, et: 'capas' }] }, 'Cada capa tiene 9 cm³ y $36 \\div 9 = 4$ capas.')]],
        'El peso y la gravedad': [['Paso a paso: cada instrumento',
          xpMira('dibujo', 'Repasemos despacio los **instrumentos**: cada uno mide una magnitud y usa sus propias unidades.', { dib: tres, v: { k: 0, s: 0, e: 0 }, alto: 220 }, [
            ['Cada instrumento sirve para medir una magnitud distinta.', {}],
            ['En la balanza, un queso queda parejo con pesas conocidas: eso da su masa.', { k: 1 }],
            ['En la probeta, el jugo sube hasta una raya: dice cuánto espacio ocupa.', { k: 2 }],
            ['El dinamómetro es un resorte con gancho que se estira según el jalón.', { s: 1 }],
            ['Ese jalón de la Tierra es el peso, y se escribe en newtons.', { k: 3 }],
            ['Para el largo, o longitud, está la regla; para el tiempo, el reloj.', { e: 1 }],
          ], 'Antes de escoger aparato, di qué buscas: materia, espacio, fuerza, largo o tiempo.'),
          xpHaz('hoja', 'Pon al margen el instrumento que usarías.', { modo: 'margen', rotulos: ['balanza', 'probeta', 'dinamómetro'], meta: [1, 2, 0], paras: [['Saber cuánta leche hay en un frasco'], ['Saber con qué fuerza cuelga una sandía'], ['Saber cuánta materia hay en un paquete de café']], pista: 'Primero di la magnitud de cada caso: espacio, fuerza o materia.' }, 'La leche en la probeta, la sandía en el dinamómetro y el café en la balanza.')],
        ['Paso a paso: calcular el peso',
          xpMira('dibujo', 'El peso se puede **calcular** sin resorte: se multiplica la masa por la **gravedad** del lugar, que se escribe **g**.', { dib: maleta, v: { g: 0, t: 0, l: 0, v: 0, r: '' }, alto: 228 }, [
            ['Peso es igual a masa multiplicada por g.', {}],
            ['g dice cuántos newtons jalan a cada kilogramo. Esta g no es el gramo.', { g: 1, r: 'g: newtons por cada kg' }],
            ['Una maleta de 20 kg en la Tierra: 20 por 10 son 200 N.', { t: 1, r: '20 × 10 = 200 N' }],
            ['En la Luna g es 1.6. Para 20 por 1.6, parte el 1.6 en 1 y 0.6.', { l: 1, r: '1.6 = 1 + 0.6' }],
            ['20 por 1 es 20. Para 20 por 0.6: 20 por 6 son 120, y corre el punto: 12.', { r: '20 y 12' }],
            ['Se suman: 20 más 12 son 32 N. Pesa mucho menos allá, con igual masa.', { v: 1, r: '20 + 12 = 32 N' }],
          ], 'Peso (N) = masa (kg) × g (N por cada kg). Con 1.6: la masa más 0.6 veces la masa.'),
          xpHaz('casillas', 'Un bulto de **25 kg**. En la Tierra g = 10 N por kg; en la Luna, 1.6.', { filas: [{ tex: 'peso en la Luna', r: '40 N' }, { tex: 'peso en la Tierra', r: '250 N' }], fichas: ['40 N', '250 N', '25 N', '2.5 N', '400 N'], pista: 'Multiplica los 25 kg por la g de cada lugar. Para 1.6, parte en 1 y 0.6.' }, '$25 \\cdot 1.6 = 25 + 15 = 40$ N y $25 \\cdot 10 = 250$ N.')]],
        'Más difícil: la misma masa, distinto peso': [['Paso a paso: dos lugares, una persona',
          xpMira('dibujo', 'Resolvamos un problema completo: **cuánto pesa** alguien en dos lugares y **qué pasa con su masa**.', { dib: dos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Una joven de 45 kg quiere saber su peso en la Tierra y en la Luna.', {}],
            ['En la Tierra: 45 por 10 son 450 N.', { a: 1 }],
            ['En la Luna es 45 por 1.6. Primero 45 por 1: son 45.', { b: 1 }],
            ['Luego 45 por 0.6: 45 por 6 es 270 y, corriendo el punto, 27.', { c: 1 }],
            ['Se suma: 45 más 27 son 72 N en la Luna.', { d: 1 }],
            ['¿Y su masa allá? Sigue siendo 45 kg: no perdió materia.', { e: 1 }],
          ], 'Calcula cada peso con su g. La masa se copia igual: no depende del lugar.'),
          xpHaz('casillas', 'Un niño de **15 kg** viaja a la Luna, donde g = 1.6 N por kg.', { filas: [{ tex: 'su peso allá', r: '24 N' }, { tex: 'su masa allá', r: '15 kg' }], fichas: ['24 N', '15 kg', '150 N', '9 N', '24 kg'], pista: 'Para el peso, multiplica por 1.6. Para la masa, piensa si cambió su materia.' }, 'Peso: $15 \\cdot 1.6 = 15 + 9 = 24$ N. Masa: los mismos 15 kg.')],
        ['Errores que quitan puntos',
          xpMira('dibujo', 'Tres **errores** que se repiten mucho. Casi siempre vienen de mezclar las palabras masa, peso y volumen.', { dib: malBien([['su peso es 3 kg', 'masa 3 kg, peso 30 N'], ['allá pierde materia', 'igual masa, menos peso'], ['volumen: 75 mL', '75 − 54 = 21 mL']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: decir en ciencias que algo «pesa 3 kilos».', { f1: 1 }],
            ['Los kilos miden la masa. El peso va en newtons: en la Tierra, unos 30 N.', {}],
            ['Error 2: creer que un ladrillo llevado a Marte tiene menos materia.', { f2: 1 }],
            ['La materia es la misma. Lo que cambia es el jalón de la gravedad: el peso.', {}],
            ['Como pesa menos, allá cuesta menos levantarlo con los mismos brazos.', {}],
            ['Error 3: tomar el nivel final de la probeta como volumen del objeto.', { f3: 1 }],
            ['Hay que restar el agua que ya estaba: 75 menos 54 son 21 mL.', {}],
          ], 'Kilos: masa. Newtons: peso. La masa no cambia al viajar y un volumen hundido es una resta.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['En Marte una roca tiene menos masa'], ['La masa de una roca es igual en Marte'], ['En la Luna una roca pesa menos'], ['El peso se mide en kilogramos']], pista: 'Separa la materia de la roca de la fuerza con que la jalan.' }, 'La masa se conserva y el peso baja donde la gravedad es menor; el peso va en newtons.')]],
      },
      practica: {
        'Paso a paso: sumar las pesas': ['balanza-masa'],
        'Paso a paso: restar para saber el volumen': ['probeta-desplaza'],
        'Paso a paso: contar cubitos por capas': ['capas-caja'],
        'Paso a paso: cada instrumento': ['que-mide'],
        'Paso a paso: calcular el peso': ['peso-planeta'],
        'Paso a paso: dos lugares, una persona': ['completa-solucion'],
        'Errores que quitan puntos': ['caza-error'],
      },
      cierre: 'Masa es materia (balanza, kg), volumen es espacio (probeta, mL) y peso es fuerza (N): masa por g.',
    });
  }

  // =============================================================================================== 3 · gráficas de dos ejes
  {
    // Tabla de datos de una mata de fríjol.
    const tabla = (cab, filas) => (v, K) => {
      const alto = filas.length > 4 ? 26 : 32;
      let h = K.r(56, 12, 228, 28, v.c > 0.5 ? 'fg' : 'fa', 6) + K.t(110, 31, cab[0], '') + K.t(222, 31, cab[1], '');
      filas.forEach(([a, b], i) => {
        const y = 44 + i * alto;
        h += K.f(v.k - i, K.r(56, y, 228, alto - 4, R(v.h) === i + 1 ? 'fo' : 'fc', 5) + K.t(110, y + alto / 2 + 3, a, '') + K.t(222, y + alto / 2 + 3, b, ''));
      });
      return h + K.t(170, 194, v.r || '', 's to');
    };
    // Una recta con marcas cada v.s.
    const regleta = (v, K) => {
      let h = K.t(170, 24, 'una recta con marcas', 'ta') + K.l(20, 80, 322, 80, 'gr');
      for (let i = 0; i <= 6; i++) {
        const x = 30 + i * 46.5;
        h += K.l(x, 72, x, 88, 'lm') + K.f(v.o, K.t(x, 108, R(i * v.s), 's'));
      }
      h += K.f(v.p, K.c(216, 80, 7, 'fF'));
      h += K.f(v.o, K.t(170, 136, `cada paso vale ${R(v.s)}`, 'b tg'));
      return h + K.f(v.b, K.t(216, 56, `punto: ${R(4 * v.s)}`, 'tf'));
    };
    // Armar los ejes de una gráfica: la estatura según la edad.
    const arma = (v, K) => {
      const px = e => 70 + e / 10 * 240, py = c => 150 - c / 140 * 100;
      let h = K.l(70, 150, 318, 150, 'lm') + K.l(70, 150, 70, 46, 'lm');
      h += K.f(v.t, K.t(170, 18, 'La estatura según la edad', 'b'));
      h += K.f(v.x, K.t(200, 188, 'edad (años)', 'ta'));
      h += K.f(v.y, K.t(10, 38, 'estatura (cm)', 'tf', 'start'));
      h += K.f(v.n, [2, 4, 6, 8].map(e => K.l(px(e), 150, px(e), 155, 'lm') + K.t(px(e), 168, e, 's tm')).join('') + [40, 80, 120].map(c => K.l(70, py(c), 318, py(c), 'ls') + K.t(62, py(c) + 4, c, 's tm', 'end')).join(''));
      h += K.f(v.p, [[2, 86], [4, 101], [6, 115], [8, 127]].map(([e, c]) => K.c(px(e), py(c), 5, 'fa')).join(''));
      return h + K.f(v.k, VV.persona(300, 96, '', 'fg') + K.l(278, 66, 322, 112, 'lf gr') + K.l(322, 66, 278, 112, 'lf gr') + K.t(210, 94, 'no va en un eje', 's tf'));
    };
    // Poner un punto: primero a lo largo, después hacia arriba.
    const cometa = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 25, sy: 5, ex: 'segundo', ey: 'altura (m)' });
      let h = g.h;
      h += K.l(g.px(0), g.py(0), g.px(v.a), g.py(0), 'lg gr') + K.l(g.px(v.a), g.py(0), g.px(v.a), g.py(v.b), 'la gr');
      if (v.o > 0.5) h += K.c(g.px(v.a), g.py(v.b), 6.5, 'fF');
      return h + K.t(220, 18, v.r || '', 'b to');
    };
    const libre = (g) => (v, K) => {
      const q = plano(K, g);
      return q.h + K.l(q.px(v.x), q.py(0), q.px(v.x), q.py(v.y), 'la d') + K.l(q.px(0), q.py(v.y), q.px(v.x), q.py(v.y), 'la d');
    };
    const arrastra = (xm, ym, sx, sy) => [{ k: ['x', 'y'], min: [0, 0], max: [xm, ym], paso: [sx, sy], r: 11, en: v => [56 + v.x / xm * 250, 160 - v.y / ym * 118], de: (a, b) => [(a - 56) / 250 * xm, (160 - b) / 118 * ym] }];
    // Barras con líneas de 40 en 40.
    const lineas = (v, K) => {
      const Y = m => 165 - m / 120 * 130;
      let h = '';
      for (let m = 0; m <= 120; m += 40) h += K.l(48, Y(m), 320, Y(m), m ? 'ls' : 'lm') + K.t(40, Y(m) + 4, m, 's', 'end');
      [['enero', v.a], ['febrero', v.b], ['marzo', v.c]].forEach(([m, val], i) => {
        const x = 96 + i * 80;
        h += K.r(x - 22, Y(val), 44, 165 - Y(val), i === 1 ? 'fg' : 'fa', 3) + K.t(x, 182, m, 's');
        if (v.k >= i + 0.5) h += K.t(x, Y(val) - 7, [40, 60, 110][i], 'to');
      });
      return h + K.t(180, 16, v.r || '', 'ta');
    };
    // De la tabla a las barras (líneas de 10 en 10).
    const aBarras = (v, K) => {
      const Y = m => 165 - m * 2.4;
      let h = K.t(48, 44, 'botellas', 's tm');
      [['rojo', 35], ['azul', 20], ['verde', 45]].forEach(([n, q], i) => { h += K.r(8, 54 + i * 32, 82, 28, 'fc', 6) + K.t(49, 73 + i * 32, `${n}: ${q}`, 's'); });
      for (let m = 0; m <= 50; m += 10) h += K.l(142, Y(m), 326, Y(m), v.h > 0.5 && m ? 'lg' : m ? 'ls' : 'lm') + K.t(134, Y(m) + 4, m, 's', 'end');
      [['rojo', v.a, 'ff'], ['azul', v.b, 'fa'], ['verde', v.c, 'fo']].forEach(([n, val, cls], i) => {
        const x = 174 + i * 60;
        h += K.r(x - 18, Y(val), 36, 165 - Y(val), cls, 3) + K.t(x, 182, n, 's');
      });
      return h + K.t(170, 20, v.r || '', 'ta');
    };
    // Una sola barra para subir (líneas de 20 en 20).
    const unaBarra = (v, K) => {
      const Y = m => 150 - m * 1.1;
      let h = '';
      for (let m = 0; m <= 120; m += 20) h += K.l(60, Y(m), 300, Y(m), m ? 'ls' : 'lm') + K.t(50, Y(m) + 4, m, 's', 'end');
      return h + K.r(150, Y(v.h), 60, 150 - Y(v.h), 'ff', 3);
    };
    // La temperatura de una nevera: baja, se queda y sube.
    const nevera = (v, K) => {
      const g = plano(K, { xm: 6, sx: 1, ym: 12, sy: 2, ex: 'horas', ey: '°C' });
      return g.h + tramos(K, g, [[0, 10], [2, 4], [4, 4], [6, 8]], v.k) + K.t(200, 20, v.r || '', 'b ta');
    };
    // Dos restas: cuánto cambió y cuánto duró.
    const restas = (v, K) => {
      const tanque = (x, litros, hora, ver) => K.r(x - 34, 36, 68, 84, 'fc', 6) + K.f(ver, K.r(x - 32, 118 - litros * 3.4, 64, litros * 3.4, 'fa', 3) + K.t(x, 140, `${hora}: ${R(litros)} L`, ''));
      let h = tanque(90, v.a, '7 h', v.u) + tanque(250, v.b, '11 h', v.w) + K.ar(138, 80, 202, 80, 'lm');
      h += K.f(v.e, K.t(170, 20, 'final − comienzo', 'b tg'));
      return h + K.f(v.c, K.t(170, 170, 'cambió: 22 − 10 = 12 L', 'ta')) + K.f(v.d, K.t(170, 196, 'duró: 11 − 7 = 4 h', 'tg'));
    };
    // El estanque: cuánto sube en cada hora.
    const estanque = (v, K) => {
      const g = plano(K, { xmin: 2, xm: 7, sx: 1, ym: 4, sy: 1, ex: 'hora (p. m.)', ey: 'metros' });
      let h = g.h + K.l(g.px(2), g.py(1.4), g.px(7), g.py(3.4), 'la gr') + K.c(g.px(2), g.py(1.4), 5, 'fa') + K.c(g.px(7), g.py(3.4), 5, 'fa');
      h += K.f(v.v, K.l(g.px(7) + 4, g.py(1.4), g.px(7) + 4, g.py(3.4), 'lf gr') + K.t(g.px(7) - 4, g.py(2.1), '2 m', 'tf', 'end'));
      h += K.f(v.h, K.l(g.px(2), g.py(1.4), g.px(7), g.py(1.4), 'lg gr') + K.t(g.px(4.5), g.py(1.4) + 18, '5 horas', 's tg'));
      for (let i = 0; i < R(v.s); i++) h += K.l(g.px(2 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * i), 'lo d') + K.l(g.px(3 + i), g.py(1.4 + 0.4 * i), g.px(3 + i), g.py(1.4 + 0.4 * (i + 1)), 'lo gr');
      return h + K.t(210, 16, v.r || '', 's to');
    };

    xpDetalla('icf-cn-medir-3', {
      antes: [
        ['Desde cero: datos en una tabla',
          xpMira('dibujo', 'Empecemos por lo que se va a dibujar: los **datos**. Lo primero suele ser anotarlos en una **tabla** de filas y columnas.', { dib: tabla(['día', 'altura (cm)'], [[1, 3], [2, 5], [3, 6], [4, 9]]), v: { k: 0, h: 0, c: 0, r: '' }, alto: 200 }, [
            ['Un dato es algo que se anota al observar o al medir.', {}],
            ['Ana mide su mata de fríjol cada día y lo apunta en una tabla.', { k: 2 }],
            ['La primera columna dice el día; la segunda, la altura en centímetros.', { c: 1 }],
            ['Cada fila junta dos datos: el día 3 va con 6 cm.', { k: 4, c: 0, h: 3 }],
            ['La tabla sirve, pero un dibujo deja ver el cambio de un solo vistazo.', { h: 0, r: 'ahora: dibujar esos datos' }],
          ], 'En una tabla, cada fila une dos datos que van juntos.'),
          xpHaz('dibujo', 'Una tienda anotó las arepas vendidas. Marca la fila del **día en que se vendieron 21**.', { dib: tabla(['día', 'arepas'], [['lunes', 12], ['martes', 18], ['miércoles', 9], ['jueves', 21], ['viernes', 15]]), v: { k: 5, h: 1, c: 0, r: '' }, metas: { h: 4 }, alto: 244,
            manijas: [{ k: 'h', min: 1, max: 5, paso: 1, et: 'mueve la marca' }] }, 'La fila del jueves une ese día con 21 arepas.')],
        ['Desde cero: la escala',
          xpMira('dibujo', 'Una gráfica usa rectas con **marcas**. La **escala** es lo que vale cada paso de una marca a la siguiente.', { dib: regleta, v: { s: 1, o: 0, p: 0, b: 0 }, alto: 150 }, [
            ['En una gráfica hay rectas con marcas igual de separadas.', {}],
            ['Si cada paso vale 1, las marcas dicen 0, 1, 2, 3.', { o: 1 }],
            ['Pongamos un punto sobre la cuarta marca después del 0.', { p: 1 }],
            ['El mismo dibujo puede ir de 5 en 5: 0, 5, 10, 15.', { s: 5 }],
            ['O de 20 en 20. A lo que vale cada paso se le llama escala.', { s: 20 }],
            ['El punto no se movió, pero ahora vale 80 en vez de 4.', { b: 1 }],
          ], 'Antes de leer una gráfica, averigua cuánto vale cada paso.'),
          xpHaz('casillas', 'La primera marca es el 0. Pon el número que se pide, contando pasos después del 0.', { filas: [{ tex: 'de $10$ en $10$, paso $3$', r: '30' }, { tex: 'de $4$ en $4$, paso $5$', r: '20' }], fichas: ['30', '20', '13', '9', '25'], pista: 'Multiplica lo que vale un paso por los pasos que diste desde el cero.' }, '$3 \\cdot 10 = 30$ y $5 \\cdot 4 = 20$.')],
      ],
      luego: {
        'Desde cero: dos ejes': [['Paso a paso: armar los ejes',
          xpMira('dibujo', 'Armemos una gráfica completa. Las dos rectas que la sostienen se llaman **ejes**, y cada una lleva algo distinto.', { dib: arma, v: { t: 0, x: 0, y: 0, k: 0, n: 0, p: 0 }, alto: 196 }, [
            ['Vamos a dibujar la estatura de un niño según su edad.', {}],
            ['Arriba va el título: dice de qué trata la gráfica.', { t: 1 }],
            ['Abajo va lo que se escoge para medir: la edad, en años.', { x: 1 }],
            ['A la izquierda va lo que resulta al medir: la estatura, en centímetros.', { y: 1 }],
            ['El niño no es un número con unidad: no va en ninguno de los ejes.', { k: 1 }],
            ['Al final se ponen números en pasos iguales y los puntos de los datos.', { k: 0, n: 1, p: 1 }],
          ], 'Título arriba; abajo lo que se escoge, a la izquierda lo que se mide; cada eje con su unidad.'),
          xpHaz('hoja', 'Vas a graficar una caminata. Pon al margen dónde va cada cosa.', { modo: 'margen', rotulos: ['en ningún eje', 'eje de abajo', 'eje de la izquierda'], meta: [2, 1, 0], paras: [['Los kilómetros que lleva recorridos'], ['Las horas que han pasado'], ['El nombre de la persona que camina']], pista: 'Una cosa la escoges para saber cuándo medir, otra la mides y otra no es una cantidad.' }, 'Las horas abajo, los kilómetros a la izquierda y el nombre en ningún eje.')]],
        'Leer un punto y una barra': [['Paso a paso: poner un punto',
          xpMira('dibujo', 'Ahora al revés: tienes un **dato** y quieres **ubicarlo**. Son dos movimientos, siempre en el mismo orden.', { dib: cometa, v: { a: 0, b: 0, o: 0, r: '' }, alto: 204 }, [
            ['Dato: a los 3 segundos, una cometa va a 15 metros de altura.', {}],
            ['Empezamos en la esquina, donde los dos ejes marcan 0.', { o: 1 }],
            ['Primero caminamos por el eje de abajo hasta el 3.', { a: 3 }],
            ['Después subimos. Cada línea vale 5: una es 5 y dos son 10.', { b: 10 }],
            ['La tercera línea es 15. Allí queda el punto.', { b: 15 }],
            ['Se escribe (3, 15): primero el de abajo y después el de la izquierda.', { r: '(3, 15)' }],
          ], 'Primero a lo largo del eje de abajo, después hacia arriba. Se escribe (abajo, izquierda).'),
          xpHaz('dibujo', 'En el segundo **7**, un ave volaba a **10 m** de altura. Arrastra el punto a ese dato.', { dib: libre({ xm: 8, sx: 1, ym: 16, sy: 2, ex: 'segundo', ey: 'altura (m)' }), v: { x: 0, y: 0 }, metas: { x: 7, y: 10 }, alto: 204,
            manijas: arrastra(8, 16, 1, 2) }, 'Siete a lo largo y diez hacia arriba: el punto (7, 10).')],
        ['Paso a paso: leer entre líneas',
          xpMira('dibujo', 'Muchas barras no terminan justo en una línea. Hay que mirar **qué parte del paso** alcanzan.', { dib: lineas, v: { a: 0, b: 0, c: 0, k: 0, r: '' }, alto: 190 }, [
            ['Aquí las líneas van de 40 en 40: 0, 40, 80 y 120.', { r: 'pasos de 40' }],
            ['La barra de enero toca justo una línea: vale 40.', { a: 40, k: 1, r: 'enero: 40' }],
            ['La de febrero queda a mitad de camino entre 40 y 80.', { b: 60, r: 'a mitad entre 40 y 80' }],
            ['La mitad de un paso de 40 es 20: febrero vale 40 más 20, o sea 60.', { k: 2, r: '40 + 20 = 60' }],
            ['Un cuarto es 1 de 4 partes iguales del paso: aquí 10. Marzo sube tres cuartos.', { c: 110, r: 'tres cuartos: 3 × 10 = 30' }],
            ['Marzo vale 80 más 30: son 110.', { k: 3, r: '80 + 30 = 110' }],
            ['¿Cuánto más es marzo que enero? Se resta: 110 menos 40 son 70.', { r: '110 − 40 = 70 más' }],
          ], 'Línea de abajo + la parte del paso que falta. «Cuánto más» se responde restando.'),
          xpHaz('casillas', 'Un **cuarto** es una de cuatro partes iguales del paso. Pon cada lectura.', { filas: [{ tex: 'a mitad entre $30$ y $40$', r: '35' }, { tex: 'a un cuarto, de $200$ a $300$', r: '225' }], fichas: ['35', '225', '70', '250', '275'], pista: 'Calcula cuánto mide el paso, parte esa cantidad y súmala a la línea de abajo.' }, '$30 + 5 = 35$; y un cuarto de 100 son 25: $200 + 25 = 225$.')],
        ['Paso a paso: de la tabla a las barras',
          xpMira('dibujo', 'También se hace el camino contrario: de una **tabla** a una gráfica de **barras**. La altura de cada barra es su número.', { dib: aBarras, v: { a: 0, b: 0, c: 0, h: 0, r: '' }, alto: 190 }, [
            ['La tabla trae las botellas que recogió cada grupo.', { r: 'de la tabla a la gráfica' }],
            ['Antes de dibujar, mira las líneas: aquí van de 10 en 10.', { h: 1, r: 'cada línea vale 10' }],
            ['El grupo rojo juntó 35: la barra llega a mitad entre 30 y 40.', { a: 35, h: 0 }],
            ['El azul juntó 20: su barra toca justo la línea del 20.', { b: 20 }],
            ['El verde juntó 45: mitad de camino entre 40 y 50.', { c: 45 }],
            ['Al final revisa barra por barra contra la tabla.', { r: 'tabla y barras coinciden' }],
          ], 'Mira cuánto vale cada línea y sube cada barra hasta su número, aunque quede entre dos líneas.'),
          xpHaz('dibujo', 'El grupo naranja juntó **90** botellas. Sube su barra hasta ese número.', { dib: unaBarra, v: { h: 0 }, metas: { h: 90 }, alto: 230,
            manijas: [{ k: 'h', min: 0, max: 120, paso: 5, et: 'altura de la barra', rot: () => '' }] }, '90 queda a mitad de camino entre las líneas de 80 y 100.')]],
        'Sube, quieto o baja': [['Paso a paso: contar la historia',
          xpMira('dibujo', 'Con la **forma** de la línea se cuenta qué pasó, **tramo por tramo**. Un tramo es un pedazo de la línea.', { dib: nevera, v: { k: 0, r: '' }, alto: 204 }, [
            ['Una gráfica se lee de izquierda a derecha, como una historia.', {}],
            ['Esta es la temperatura dentro de una nevera durante seis horas.', { r: 'una nevera' }],
            ['Primer tramo: la línea baja. La temperatura disminuye: se enfría.', { k: 1, r: 'baja: se enfría' }],
            ['Segundo tramo: va horizontal. Pasa el tiempo y la temperatura no cambia.', { k: 2, r: 'horizontal: no cambia' }],
            ['Tercer tramo: sube. La temperatura aumenta: algo la calienta.', { k: 3, r: 'sube: se calienta' }],
            ['Horizontal no quiere decir cero: aquí se quedó en 4 grados.', { r: 'se quedó en 4 °C' }],
          ], 'Mira primero qué mide el eje izquierdo; luego di si en cada tramo sube, baja o no cambia.'),
          xpHaz('hoja', 'La gráfica muestra los **litros** de un tanque. Pon qué pasa en cada tramo.', { modo: 'margen', rotulos: ['se vacía', 'se llena', 'no entra ni sale'], meta: [2, 1, 0], paras: [['Tramo 1: la línea va horizontal'], ['Tramo 2: la línea sube'], ['Tramo 3: la línea baja']], pista: 'El eje izquierdo son litros: piensa qué les pasa a los litros en cada forma.' }, 'Horizontal: los litros no cambian. Sube: se llena. Baja: se vacía.')]],
        'Qué tan rápido': [['Paso a paso: cuánto sube por hora',
          xpMira('dibujo', 'Hagamos la cuenta completa con **decimales**: cuánto subió el agua, cuánto tiempo pasó y cuánto sube **en cada hora**.', { dib: estanque, v: { v: 0, h: 0, s: 0, r: '' }, alto: 204 }, [
            ['Un estanque marca 1.4 m a las 2 p. m. y 3.4 m a las 7 p. m.', {}],
            ['Cuánto subió: 3.4 menos 1.4 son 2 metros.', { v: 1, r: '3.4 − 1.4 = 2 m' }],
            ['Cuánto tiempo pasó: 7 menos 2 son 5 horas.', { h: 1, r: '7 − 2 = 5 horas' }],
            ['Para saber lo de una hora, se reparten los 2 metros en 5 partes iguales.', { s: 5, r: '2 ÷ 5' }],
            ['2 metros son 20 décimas, y 20 entre 5 son 4 décimas: 0.4 m.', { r: '20 décimas ÷ 5 = 4 décimas' }],
            ['El agua sube 0.4 m cada hora. Comprueba: 5 veces 0.4 son 2.', { r: '0.4 m por hora' }],
          ], 'Rapidez = lo que sube ÷ el tiempo que pasó. Las dos cantidades salen de restar final menos comienzo.'),
          xpHaz('casillas', 'Un río pasa de **1 m** a **2.5 m** entre las 3 y las 6 de la tarde.', { filas: [{ tex: 'cuánto subió', r: '1.5 m' }, { tex: 'cuánto sube por hora', r: '0.5 m' }], fichas: ['1.5 m', '0.5 m', '3.5 m', '4.5 m', '0.2 m'], pista: 'Resta los niveles, cuenta las horas y reparte. Piensa en décimas.' }, '$2.5 - 1 = 1.5$ m en 3 horas: $1.5 \\div 3 = 0.5$ m por hora.')]],
        'Más difícil: comparar dos líneas': [['Errores al leer gráficas',
          xpMira('dibujo', 'Antes del examen, mira los **errores** más comunes al leer una gráfica. Casi todos vienen de leer con afán.', { dib: malBien([['mirar abajo otra vez', 'mirar a la izquierda'], ['horizontal = cero', 'horizontal = no cambia'], ['cada línea vale 1', 'mirar los números'], ['subió 6 en 3 h: 6', '6 ÷ 3 = 2 por hora']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: entrar por abajo y volver a leer la respuesta en ese mismo eje.', { f1: 1 }],
            ['Se entra por abajo, se sube hasta la línea y se lee a la izquierda.', {}],
            ['Error 2: creer que un tramo horizontal vale cero.', { f2: 1 }],
            ['Horizontal solo dice que el valor no cambia durante ese rato.', {}],
            ['Error 3: suponer que cada línea vale 1 sin mirar los números.', { f3: 1 }],
            ['Error 4: dar todo lo que subió como rapidez, sin repartirlo en el tiempo.', { f4: 1 }],
          ], 'Entra por un eje y sal por el otro, mira la escala y, para la rapidez, divide entre el tiempo.'),
          xpHaz('hoja', 'Una gráfica muestra las ventas de cada mes. Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['El mes se busca abajo y lo vendido se lee a la izquierda'], ['Un tramo horizontal indica que no se vendió nada'], ['Cada eje dice qué muestra y en qué unidad'], ['El mes se lee en el eje de la izquierda']], pista: 'Recuerda qué va en cada eje y qué cuenta una línea que no sube ni baja.' }, 'El mes va abajo y las ventas a la izquierda; cada eje se rotula. Horizontal es igual venta, no cero.')]],
      },
      practica: {
        'Paso a paso: armar los ejes': ['toca-ejes'],
        'Paso a paso: poner un punto': ['pon-dato'],
        'Paso a paso: leer entre líneas': ['lee-escala'],
        'Paso a paso: de la tabla a las barras': ['pasa-tabla'],
        'Paso a paso: contar la historia': ['historia-grafica'],
        'Paso a paso: cuánto sube por hora': ['completa-solucion'],
        'Errores al leer gráficas': ['caza-error'],
      },
      previo: {
        'Qué tan rápido': [['Desde cero: dos restas',
          xpMira('dibujo', 'Para saber **qué tan rápido** cambia algo hay que saber dos cosas: **cuánto cambió** y **cuánto tiempo** pasó.', { dib: restas, v: { a: 0, b: 0, u: 0, w: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['Miremos un tanque de agua en dos momentos del día.', {}],
            ['A las 7 tenía 10 litros.', { u: 1, a: 10 }],
            ['A las 11 tenía 22 litros.', { w: 1, b: 22 }],
            ['Primera resta, cuánto cambió: 22 menos 10 son 12 litros.', { c: 1 }],
            ['Segunda resta, cuánto duró: 11 menos 7 son 4 horas.', { d: 1 }],
            ['En las dos restas va primero el final y después el comienzo.', { e: 1 }],
          ], 'Cambio = valor final − valor inicial. Tiempo = hora final − hora inicial.'),
          xpHaz('casillas', 'Resta final menos comienzo.', { filas: [{ tex: 'subió de $14$ a $23$ m', r: '9 m' }, { tex: 'duró de las $2$ a las $8$', r: '6 h' }], fichas: ['9 m', '6 h', '37 m', '10 h', '4 h'], pista: 'En cada caso, quita el valor del comienzo al del final.' }, '$23 - 14 = 9$ m y $8 - 2 = 6$ horas.')]],
      },
      cierre: 'Abajo lo que se escoge y a la izquierda lo que se mide. Mira la escala; la forma cuenta la historia y la rapidez se reparte.',
    });
  }

  // ====================================================================================== 4 · directa, inversa y al cuadrado
  {
    // Boletas de cine y lo que cuestan.
    const boletas = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += K.r(26 + i * 74, 48, 66, 40, 'fg', 8) + K.t(59 + i * 74, 73, 'boleta', 's');
      if (n) h += K.t(170, 124, `${n} ${n === 1 ? 'boleta' : 'boletas'}`, '') + K.t(170, 158, `${n * 8} mil pesos`, 'B ta');
      return h;
    };
    // Antes y después: cuántas veces.
    const veces = (v, K) => {
      const col = (x, n, val, cls) => K.r(x - 36, 150 - val * 3.6, 72, val * 3.6, cls, 5) + K.t(x, 142 - val * 3.6, R(val), 'b') + K.t(x, 170, n, 's tm');
      return K.t(170, 18, v.r, 'ta') + col(100, 'antes', v.a, 'fa') + col(240, 'después', v.b, 'fg') + K.l(40, 150, 300, 150, 'lm') + K.ar(148, 120, 192, 120, 'lm');
    };
    // Tabla de lapiceros y precios.
    const lapiceros = (v, K) => {
      let h = K.t(8, 73, 'lapiceros', 's ta', 'start') + K.t(8, 117, 'miles', 's tg', 'start');
      [[4, '10', 1, 1], [1, '2.5', 2, 2], [6, '15', 3, 3], [8, '20', 4, 4]].forEach(([n, p, kn, kp], i) => {
        const x = 108 + i * 58;
        h += K.r(x - 26, 50, 52, 36, 'fa', 6) + K.r(x - 26, 94, 52, 36, 'fg', 6) + K.f(v.k - kn + 1, K.t(x, 74, n, '')) + K.f(v.k - kp + 1, K.t(x, 118, p, ''));
      });
      return h + K.t(170, 24, 'tabla de precios', 's tm') + K.t(170, 164, v.r || '', 'b to');
    };
    // Gráfica de una relación directa: kilos de yuca.
    const yuca = (v, K) => {
      const g = plano(K, { xm: 10, sx: 1, ym: 30, sy: 5, ex: 'kilos', ey: 'miles' });
      const pt = (a, b, f) => K.f(f, K.l(g.px(a), g.py(0), g.px(a), g.py(b), 'lm d') + K.l(g.px(0), g.py(b), g.px(a), g.py(b), 'lm d') + K.c(g.px(a), g.py(b), 6, 'fF'));
      return g.h + K.f(v.l, K.l(g.px(0), g.py(0), g.px(10), g.py(30), 'la gr')) + pt(5, 15, v.a) + pt(1, 3, v.b) + pt(9, 27, v.c) + K.t(210, 18, v.r || '', 's to');
    };
    const precioLibre = (v, K) => {
      const g = plano(K, { xm: 8, sx: 1, ym: 35, sy: 7, ex: 'kilos', ey: 'miles' });
      return g.h + K.c(g.px(4), g.py(14), 6, 'fa') + K.t(g.px(4) - 10, g.py(14) - 8, '4 kg: 14', 's ta', 'end') + K.l(g.px(6), g.py(0), g.px(6), g.py(35), 'lg d');
    };
    // Un total fijo que se reparte entre n personas.
    const taxi = (v, K) => {
      const n = Math.max(1, R(v.n)), w = 288 / n;
      let h = K.t(170, 20, v.r, 'ta');
      for (let i = 0; i < n; i++) h += VV.persona(26 + w * (i + 0.5), 56, '', 'fa') + K.r(26 + i * w + 1, 80, w - 2, 36, 'fg', 5) + K.t(26 + w * (i + 0.5), 104, `${R(24 / n)} mil`, 's');
      return h + K.cota(26, 130, 314, 130, 'total fijo: 24 mil', 'tm') + K.t(170, 172, v.e || '', 'b to');
    };
    // El trabajo como un rectángulo de casillas: máquinas × horas.
    const trabajo = (v, K) => {
      const a = R(v.a), alto = 60 / a;
      let h = '';
      for (let c = 0; c < a; c++) for (let r = 0; r < alto; r++) h += K.r(24 + c * 28, 14 + r * 11, 25, 9, v.k >= 0.5 ? (v.k >= 1.5 && !c && !r ? 'fF' : 'fa') : 'fc', 2);
      h += K.t(108, 192, 'máquinas →', 's tm');
      h += K.f(v.k, K.t(268, 52, `máquinas: ${a}`, 'ta') + K.t(268, 80, a === 6 || v.k >= 3.5 ? `horas: ${alto}` : 'horas: ?', 'tg'));
      return h + K.f(v.k - 2, K.t(268, 120, 'total: 60', 'b to'));
    };
    // Un número al cuadrado como un cuadrado de puntos.
    const puntos = (v, K) => {
      const n = Math.max(1, R(v.n)), c = Math.min(22, 128 / n);
      let h = '';
      for (let i = 0; i < n * n; i++) h += K.c(40 + (i % n) * c + c / 2, 24 + Math.floor(i / n) * c + c / 2, Math.min(7, c * 0.34), 'fa');
      h += K.t(254, 62, `${n}² = ${n} × ${n}`, 'b ta');
      h += K.f(v.k, K.t(254, 94, `= ${n * n}`, 'B to'));
      if (R(v.k) === 2) h += K.t(254, 128, '5 × 2 = 10: el doble', 's tf');
      return h + K.t(104, 172, n === 1 ? '1 fila de 1' : `${n} filas de ${n}`, 's tm');
    };
    // La canica que baja por una rampa: 2 · t².
    const rampa = (v, K) => {
      const P = d => [30 + d / 32 * 288, 44 + d / 32 * 120];
      let h = K.l(30, 54, 318, 174, 'gr') + K.l(30, 174, 318, 174, 'lm') + K.c(30, 44, 7, 'fc');
      [[2, '1 s: 2 m', 'start', 8, -8], [8, '2 s: 8 m', 'start', 8, -8], [18, '3 s: 18 m', 'start', 8, -8], [32, '4 s: 32 m', 'end', -4, 32]].forEach(([d, t, a, dx, dy], i) => {
        const [x, y] = P(d);
        h += K.f(v.k - i, K.c(x, y, 7, 'fa') + (i < 3 ? K.t(x + dx, y + dy, t, 's', a) : ''));
      });
      const [x, y] = P(v.b);
      return h + K.c(x, y, 8, 'fF') + K.t(14, 200, v.r || '', 'to', 'start');
    };
    // La frenada de una moto a dos rapideces.
    const frenar = (v, K) => {
      let h = K.t(10, 24, 'a 30 km/h', 's ta', 'start') + K.t(10, 86, 'a 90 km/h', 's tf', 'start');
      h += VV.carro(46, 62, { w: 44, tono: 'fa' }) + VV.carro(46, 124, { w: 44, tono: 'ff' }) + K.l(78, 62, 320, 62, 'ls') + K.l(78, 124, 320, 124, 'ls');
      h += K.f(v.a, K.r(78, 48, 25, 12, 'fa', 3) + K.t(110, 58, '6 m', '', 'start'));
      h += K.f(v.b, K.r(78, 110, 225, 12, 'ff', 3) + K.t(190, 104, '54 m', 'tf'));
      h += K.f(v.u, K.l(153, 100, 153, 134, 'lg d gr') + K.t(153, 144, '18 m: no', 's tg'));
      return h + K.f(v.k, K.t(170, 164, 'rapidez: 90 ÷ 30 = 3 veces', 's')) + K.f(v.k - 1, K.t(170, 182, 'distancia: 3² = 9 veces', 's')) + K.f(v.b, K.t(170, 200, '9 × 6 = 54 m', 'to'));
    };

    xpDetalla('icf-cn-medir-4', {
      antes: [
        ['Desde cero: cantidades que van juntas',
          xpMira('dibujo', 'Una **cantidad** es algo que se cuenta o se mide. En ciencias interesa saber cómo **dos** de ellas cambian **juntas**.', { dib: boletas, v: { n: 0, r: 'dos cantidades' }, alto: 176 }, [
            ['Por ejemplo: las boletas de cine, los kilos de arroz o las horas de estudio.', {}],
            ['Muchas veces dos van juntas. Una boleta de cine cuesta 8 mil pesos.', { n: 1 }],
            ['Dos boletas cuestan 16 mil.', { n: 2 }],
            ['Cuatro boletas cuestan 32 mil: cambia una y cambia la otra.', { n: 4 }],
            ['A esa manera de ir juntas se le llama relación.', { r: 'boletas y pesos: una relación' }],
          ], 'Una relación dice qué le pasa a una cantidad cuando cambia la otra.'),
          xpHaz('casillas', 'Un pasaje de bus vale **3 mil** pesos. Pon lo que se paga.', { filas: [{ tex: '$3$ pasajes', r: '9 mil' }, { tex: '$5$ pasajes', r: '15 mil' }], fichas: ['9 mil', '15 mil', '6 mil', '8 mil', '12 mil'], pista: 'Se paga el valor de un pasaje tantas veces como pasajes haya.' }, '$3 \\cdot 3 = 9$ mil y $5 \\cdot 3 = 15$ mil.')],
        ['Desde cero: doble, mitad y veces',
          xpMira('dibujo', 'Para describir un cambio se usan palabras como **doble**, **mitad** o **triple**. Todas dicen **por cuánto** se multiplicó o dividió.', { dib: veces, v: { a: 6, b: 6, r: 'comparar antes y después' }, alto: 180 }, [
            ['El doble es dos veces: se multiplica por 2. Ese 2 se llama factor.', { b: 12, r: '6 × 2 = 12: el doble' }],
            ['La mitad es partir en dos: se divide entre 2.', { a: 12, b: 6, r: '12 ÷ 2 = 6: la mitad' }],
            ['El triple es tres veces: se multiplica por 3.', { a: 5, b: 15, r: '5 × 3 = 15: el triple' }],
            ['La tercera parte es dividir entre 3.', { a: 15, b: 5, r: '15 ÷ 3 = 5: un tercio' }],
            ['Para saber cuántas veces creció algo, divide el nuevo entre el de antes.', { a: 7, b: 28, r: 'de 7 a 28, ¿cuántas veces?' }],
            ['28 entre 7 es 4: creció 4 veces.', { r: '28 ÷ 7 = 4 veces' }],
            ['El resultado de dividir se llama cociente; el de multiplicar, producto.', { r: 'cociente (÷) y producto (×)' }],
          ], 'Veces que creció = valor nuevo ÷ valor de antes.'),
          xpHaz('casillas', 'Usa doble, mitad y división.', { filas: [{ tex: 'el doble de $35$', r: '70' }, { tex: 'la mitad de $90$', r: '45' }, { tex: 'veces: de $6$ a $30$', r: '5' }], fichas: ['70', '45', '5', '24', '180', '37'], pista: 'Doble multiplica, mitad divide y para las veces divide el nuevo entre el de antes.' }, '$35 \\cdot 2 = 70$, $90 \\div 2 = 45$ y $30 \\div 6 = 5$ veces.')],
      ],
      luego: {
        'Directa': [['Paso a paso: completar una tabla',
          xpMira('dibujo', 'En una relación **directa** con precios, la llave es saber cuánto vale **una sola** unidad. Con eso se llena toda la tabla.', { dib: lapiceros, v: { k: 0, r: '' }, alto: 176 }, [
            ['La tabla pone arriba cuántos lapiceros y abajo cuántos miles de pesos.', {}],
            ['Dato conocido: 4 lapiceros cuestan 10 mil.', { k: 1 }],
            ['Primero, el precio de uno: 10 entre 4 es 2.5 mil.', { k: 2, r: '10 ÷ 4 = 2.5' }],
            ['Para 6 lapiceros: 6 veces 2.5 son 15 mil.', { k: 3, r: '6 × 2.5 = 15' }],
            ['Al revés, ¿cuántos compro con 20 mil? Cuántas veces cabe 2.5 en 20.', { r: '20 ÷ 2.5 = ?' }],
            ['Cabe 8 veces: con 20 mil se compran 8 lapiceros.', { k: 4, r: '20 ÷ 2.5 = 8' }],
          ], 'Precio de uno = precio ÷ cantidad. Para hallar el precio multiplicas; para hallar la cantidad, divides.'),
          xpHaz('casillas', '**5** cuadernos iguales cuestan **30 mil**. Completa.', { filas: [{ tex: 'un cuaderno cuesta', r: '6 mil' }, { tex: '$8$ cuadernos cuestan', r: '48 mil' }, { tex: 'cuadernos con $12$ mil', r: '2' }], fichas: ['6 mil', '48 mil', '2', '5 mil', '38 mil', '4'], pista: 'Halla primero el precio de uno. Después decide si toca multiplicar o dividir.' }, '$30 \\div 5 = 6$; $8 \\cdot 6 = 48$; $12 \\div 6 = 2$.')],
        ['Paso a paso: primero una unidad',
          xpMira('dibujo', 'La misma idea vista en una **gráfica**. Para un precio nuevo se dan dos pasos: **uno** y luego **todos**.', { dib: yuca, v: { a: 0, b: 0, c: 0, l: 0, r: '' }, alto: 204 }, [
            ['En una relación directa, el precio de un kilo nunca cambia.', { r: 'mismo precio por kilo' }],
            ['5 kilos de yuca cuestan 15 mil pesos.', { a: 1, r: '5 kg: 15 mil' }],
            ['Paso uno, el valor de un kilo: 15 entre 5 son 3 mil.', { b: 1, r: '15 ÷ 5 = 3' }],
            ['Paso dos, para 9 kilos: 9 veces 3 mil, o sea 27 mil.', { c: 1, r: '9 × 3 = 27' }],
            ['En la gráfica, esos puntos quedan en una recta que sale del 0.', { l: 1, r: 'recta que sale de (0, 0)' }],
            ['La recta sirve de control: un precio bien calculado cae sobre ella.', { r: 'todos sobre la recta' }],
          ], 'Dos pasos: divide para hallar el valor de uno y multiplica por la cantidad que quieres.'),
          xpHaz('dibujo', '**4** kilos de papaya cuestan **14 mil**. Sube el punto al precio de **6** kilos.', { dib: precioLibre, v: { y: 7 }, metas: { y: 21 }, alto: 204,
            manijas: [{ k: 'y', min: 0, max: 35, paso: 0.5, r: 11, rot: v => String(v.y), en: v => [56 + 6 / 8 * 250, 160 - v.y / 35 * 118], de: (a, b) => (160 - b) / 118 * 35 }] }, 'Un kilo: $14 \\div 4 = 3.5$ mil. Seis kilos: $6 \\cdot 3.5 = 21$ mil.')]],
        'Inversa': [['Paso a paso: ¿hay algo fijo que repartir?',
          xpMira('dibujo', 'Para **reconocer** una relación inversa, busca un **total que no cambia** y que se reparte.', { dib: taxi, v: { n: 1, r: 'un taxi cuesta 24 mil', e: '' }, alto: 184 }, [
            ['La pregunta clave es: ¿hay un total fijo que se reparte?', {}],
            ['Si viaja 1 persona, paga los 24 mil completos.', { e: '1 × 24 = 24' }],
            ['Si viajan 2, cada una paga 12 mil.', { n: 2, e: '2 × 12 = 24' }],
            ['Si viajan 4, cada una paga 6 mil: más gente, parte más pequeña.', { n: 4, e: '4 × 6 = 24' }],
            ['Personas por parte siempre da 24: esa relación es inversa.', { r: 'producto fijo: inversa' }],
            ['Boletas y dinero no reparten nada fijo: crecen juntos. No es inversa.', { r: '¿crecen juntas? no es inversa' }],
          ], 'Inversa: al duplicar una, la otra queda a la mitad, porque se reparte algo fijo.'),
          xpHaz('hoja', 'Toca las **dos** parejas inversas.', { modo: 'toca', meta: [0, 2], paras: [['Grifos iguales abiertos y minutos para llenar una alberca'], ['Mangos comprados y dinero que se paga'], ['Páginas leídas cada día y días para acabar un libro'], ['Pasos dados y distancia caminada']], pista: 'Duplica la primera cosa e imagina si la segunda sube o baja.' }, 'Con el doble de grifos o de páginas diarias se tarda la mitad: la alberca y el libro son fijos.')],
        ['Paso a paso: el trabajo total',
          xpMira('dibujo', 'En problemas de **obras** y **tiempos**, lo fijo es el **trabajo total**: trabajadores multiplicados por tiempo.', { dib: trabajo, v: { a: 6, k: 0 }, alto: 196 }, [
            ['Un trabajo se puede ver como un rectángulo lleno de casillas.', {}],
            ['6 máquinas iguales trabajan 10 horas: 6 columnas de 10 casillas.', { k: 1 }],
            ['Cada casilla es lo que hace una máquina durante una hora.', { k: 2 }],
            ['En total son 6 por 10: 60 casillas de trabajo.', { k: 3 }],
            ['Con 4 máquinas, las mismas 60 casillas se acomodan en 4 columnas.', { a: 4 }],
            ['60 entre 4 son 15 horas: menos máquinas, más horas.', { k: 4 }],
          ], 'Trabajo total = cantidad × tiempo. El tiempo nuevo = trabajo total ÷ cantidad nueva.'),
          xpHaz('casillas', '**3** bombas iguales vacían un pozo en **8** horas.', { filas: [{ tex: 'trabajo total', r: '24' }, { tex: 'horas con $6$ bombas', r: '4 h' }], fichas: ['24', '4 h', '16 h', '11', '48 h'], pista: 'Multiplica bombas por horas y reparte ese total entre las bombas nuevas.' }, '$3 \\cdot 8 = 24$ y $24 \\div 6 = 4$ horas: el doble de bombas, la mitad del tiempo.')]],
        'Al cuadrado': [['Paso a paso: una caída al cuadrado',
          xpMira('dibujo', 'Hay distancias que crecen con el **cuadrado del tiempo**: se multiplica el tiempo por sí mismo y luego por un número fijo.', { dib: rampa, v: { k: 0, b: 0, r: '' }, alto: 208 }, [
            ['Una canica se suelta desde arriba en una rampa larga y pareja.', {}],
            ['Al cabo de 1 segundo ha avanzado 2 metros.', { k: 1, b: 2, r: '2 × 1² = 2' }],
            ['A los 2 segundos no lleva 4: lleva 8, porque 2² es 4 y 2 por 4 es 8.', { k: 2, b: 8, r: '2 × 2² = 8' }],
            ['A los 3 segundos: 3² es 9, y 2 por 9 son 18 metros.', { k: 3, b: 18, r: '2 × 3² = 18' }],
            ['A los 4 segundos: 2 por 16, o sea 32 metros.', { k: 4, b: 32, r: '4 s: 2 × 4² = 32 m' }],
            ['Cada segundo avanza más que el anterior: 2, luego 6, 10 y 14 metros.', { r: 'tramos: 2, 6, 10, 14 m' }],
          ], 'Distancia = número fijo × tiempo². El número fijo se saca del caso de 1 segundo.'),
          xpHaz('casillas', 'En otra rampa, la canica avanza **3 m** en 1 s y la distancia crece con el cuadrado del tiempo.', { filas: [{ tex: 'en $2$ s', r: '12 m' }, { tex: 'en $4$ s', r: '48 m' }], fichas: ['12 m', '48 m', '6 m', '24 m', '9 m'], pista: 'Primero el tiempo por sí mismo; después, por los metros del primer segundo.' }, '$3 \\cdot 2^2 = 12$ m y $3 \\cdot 4^2 = 48$ m.')]],
        'Más difícil: reconocer sin saber el tema': [['Paso a paso: cuántas veces creció',
          xpMira('dibujo', 'A veces no dan la fórmula: dan **un caso** y piden **otro**. Se resuelve mirando **cuántas veces** creció la primera cantidad.', { dib: frenar, v: { a: 0, k: 0, b: 0, u: 0 }, alto: 206 }, [
            ['A 30 km/h, o 30 kilómetros por hora, una moto frena en 6 m. ¿Y a 90?', { a: 1 }],
            ['Dato clave: la distancia de frenado crece con el cuadrado de la rapidez.', {}],
            ['Paso 1: ¿cuántas veces creció la rapidez? 90 entre 30 es 3.', { k: 1 }],
            ['Paso 2: la distancia crece ese número al cuadrado: 3² es 9.', { k: 2 }],
            ['Paso 3: multiplica la distancia conocida: 9 por 6 son 54 m.', { b: 1 }],
            ['Si fuera directa serían solo 18 m. Por eso importa saber el tipo.', { u: 1 }],
          ], 'Al cuadrado: halla las veces, elévalas al cuadrado y multiplica la cantidad conocida.'),
          xpHaz('casillas', 'Otra moto frena en **3 m** a 20 km/h. Ahora va a **100 km/h**.', { filas: [{ tex: 'veces la rapidez', r: '5' }, { tex: 'ahora frena en', r: '75 m' }], fichas: ['5', '75 m', '15 m', '25', '80 m'], pista: 'Divide las rapideces, multiplica ese número por sí mismo y úsalo con los 3 metros.' }, '$100 \\div 20 = 5$ veces; $5^2 = 25$ y $25 \\cdot 3 = 75$ m.')],
        ['Errores al reconocer relaciones',
          xpMira('dibujo', 'Tres **errores** que cambian por completo la respuesta. Antes de calcular, pregúntate qué **tipo** de relación es.', { dib: malBien([['mitad: 9 ÷ 2 días', 'mitad: 9 × 2 = 18 días'], ['todo lo que sube', 'directa: doble y doble'], ['6² = 12', '6² = 36']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: con la mitad de la gente, dividir también el tiempo.', { f1: 1 }],
            ['10 obreros tardan 9 días. Con 5, la mitad, tardan el doble: 18 días.', {}],
            ['Error 2: creer que todo lo que crece es directo.', { f2: 1 }],
            ['Un taxi cobra 5 mil fijos y 2 mil por km: 1 km vale 7 mil y 2 km, 9 mil.', {}],
            ['9 no es el doble de 7: crece, pero no es una relación directa.', {}],
            ['Error 3: tomar el cuadrado como si fuera el doble.', { f3: 1 }],
            ['6 al cuadrado es 6 por 6: da 36, no 12.', {}],
          ], 'Duplica y compara: doble es directa, mitad es inversa, cuatro veces es al cuadrado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Con la mitad de grifos, la alberca tarda el doble'], ['Si el lado de un cuadrado se triplica, su área también se triplica'], ['Si el doble de kilos cuesta el doble, es directa'], ['Con más máquinas, el mismo trabajo tarda más']], pista: 'Revisa en cada una si la respuesta tiene sentido y si hay un cuadrado.' }, 'Menos grifos, más tiempo; doble y doble es directa. El área sería 9 veces y con más máquinas se tarda menos.')]],
      },
      previo: {
        'Al cuadrado': [['Desde cero: elevar al cuadrado',
          xpMira('dibujo', 'Antes de la tercera relación, una operación: **elevar al cuadrado**. Se escribe con un **2** pequeño arriba del número.', { dib: puntos, v: { n: 1, k: 0 }, alto: 180 }, [
            ['Un número al cuadrado es ese número multiplicado por sí mismo.', {}],
            ['Se escribe 5² y se lee «cinco al cuadrado».', { n: 5 }],
            ['Son 5 filas de 5 puntos: 25. Forman un cuadrado, de ahí el nombre.', { k: 1 }],
            ['No es el doble: 5 por 2 sería 10, y 5² es 25.', { k: 2 }],
            ['Otro: 4² es 4 por 4, que da 16.', { n: 4, k: 1 }],
            ['Y 7² es 7 por 7: da 49.', { n: 7 }],
          ], '$5^2 = 5 \\cdot 5 = 25$. El 2 pequeño no multiplica: dice cuántas veces se repite el número.'),
          xpHaz('casillas', 'Calcula. Cuando hay un número delante, primero se hace el cuadrado.', { filas: [{ tex: '$8^2$', r: '64' }, { tex: '$2 \\cdot 3^2$', r: '18' }], fichas: ['64', '18', '16', '36', '12'], pista: 'Multiplica el número por sí mismo; en la segunda, multiplica por 2 al final.' }, '$8^2 = 8 \\cdot 8 = 64$ y $2 \\cdot 3^2 = 2 \\cdot 9 = 18$.')]],
      },
      practica: {
        'Paso a paso: completar una tabla': ['tabla-directa'],
        'Paso a paso: primero una unidad': ['precio-unidad'],
        'Paso a paso: ¿hay algo fijo que repartir?': ['crece-o-baja'],
        'Paso a paso: el trabajo total': ['rectangulo-trabajo'],
        'Paso a paso: una caída al cuadrado': ['caida-cuadrado'],
        'Paso a paso: cuántas veces creció': ['completa-solucion'],
        'Errores al reconocer relaciones': ['caza-error'],
      },
      cierre: 'Duplica una y mira la otra: doble es directa, mitad es inversa y cuatro veces es al cuadrado. Calcula según el tipo.',
    });
  }
}
