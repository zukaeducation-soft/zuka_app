// Lecciones muy detalladas del mundo «icf-cn-particulas» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «De Qué Está Hecho Todo», para quien casi no sabe nada: cada palabra y cada símbolo se explica antes de usarse,
// hay un ejemplo resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro. Ejemplos propios.
{
  const R = Math.round;

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  // Tabla «mal / bien»: cada fila aparece con v.f1, v.f2…
  const malBien = filas => (v, K) => {
    let h = K.t(89, 20, 'mal', 's tf') + K.t(251, 20, 'bien', 's to');
    filas.forEach(([m, b], i) => {
      const y = 54 + i * 40;
      h += K.r(10, y - 22, 158, 32, 'fc d', 8) + K.r(172, y - 22, 158, 32, 'fc d', 8);
      h += K.f(v[`f${i + 1}`], K.r(10, y - 22, 158, 32, 'ff', 8) + K.t(89, y - 2, m, 's') + K.r(172, y - 22, 158, 32, 'fo', 8) + K.t(251, y - 2, b, 's'));
    });
    return h;
  };
  // Un átomo: bolita con su símbolo (cada clase, un tono).
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', S: 'fg', Cl: 'fo', Ne: 'fv', He: 'fg', Fe: 'fz' };
  const at = (K, x, y, s, r = 14) => K.c(x, y, r, TONO[s] || 'fa') + K.t(x, y + 4, s, 's');
  // Moléculas planas, centradas en (x, y).
  const dos = (K, x, y, a, b, r = 12) => at(K, x - r * 0.85, y, a, r) + at(K, x + r * 0.85, y, b, r);
  const angulo = (K, x, y, centro, otro, r = 13) => at(K, x - r * 1.45, y + r * 0.9, otro, r) + at(K, x + r * 1.45, y + r * 0.9, otro, r) + at(K, x, y, centro, r);
  const metano = (K, x, y, r = 11) => [[-1.7, 0], [1.7, 0], [0, -1.7], [0, 1.7]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'C', r + 1);
  const amoniaco = (K, x, y, r = 11) => [[-1.7, 0.3], [1.7, 0.3], [0, 1.75]].map(([a, b]) => at(K, x + a * r, y + b * r, 'H', r)).join('') + at(K, x, y, 'N', r + 1);
  const frasco = (K, x, y, w, h) => K.r(x + w * 0.22, y - 12, w * 0.56, 14, 'fa', 4) + K.r(x, y, w, h, 'fc', 14);

  // =============================================================================================== 1 · átomo y molécula
  {
    // Un papel de aluminio que se parte hasta llegar al átomo.
    const partir = (v, K) => {
      const k = R(v.k), n = [1, 2, 4][k] || 1, hueco = k ? 6 : 0, lado = (110 - hueco * (n - 1)) / n;
      let h = '';
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) h += K.r(24 + i * (lado + hueco), 30 + j * (lado + hueco), lado, lado, 'fz', 3);
      h += K.t(80, 166, 'papel de aluminio', 's');
      let lupa = K.c(256, 86, 62, 'fc');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) lupa += K.c(224 + i * 16, 54 + j * 16, 7, 'fa');
      h += K.f(v.z, K.ar(142, 86, 188, 86, 'la') + lupa + K.t(256, 166, 'átomos de aluminio', 's ta'));
      h += K.f(v.o, K.c(240, 54, 12, 'ff') + K.c(272, 118, 12, 'fg'));
      return h + K.t(170, 196, v.n || '', 's tg');
    };
    // Fichas de símbolos con su nombre.
    const simbolos = (v, K) => {
      let h = '';
      const ficha = (x, y, s, n, f) => K.r(x, y, 74, 52, 'fc d', 8) + K.f(f, K.r(x, y, 74, 52, 'fa', 8) + K.t(x + 37, y + 24, s, 'b') + K.t(x + 37, y + 43, n, 's'));
      [['P', 'fósforo'], ['I', 'yodo'], ['B', 'boro'], ['K', 'potasio']].forEach(([s, n], i) => { h += ficha(10 + i * 82, 10, s, n, v.a); });
      h += ficha(10, 74, 'He', 'helio', v.b) + ficha(92, 74, 'Ca', 'calcio', v.c) + ficha(174, 74, 'Cl', 'cloro', v.c) + ficha(256, 74, 'S', 'azufre', v.d);
      h += ficha(92, 138, 'Na', 'sodio', v.d) + ficha(174, 138, 'Fe', 'hierro', v.d);
      return h + K.t(170, 210, v.r || '', 's tg');
    };
    // Armar SO₂ y N₂O.
    const armar = (v, K) => {
      let h = K.t(170, 32, v.f, 'B ta');
      if (v.f === 'SO₂') h += K.f(v.s, at(K, 170, 90, 'S', 24)) + K.f(v.o, at(K, 128, 122, 'O', 24) + at(K, 212, 122, 'O', 24));
      else h += at(K, 126, 104, 'N', 24) + at(K, 170, 104, 'N', 24) + at(K, 214, 104, 'O', 24);
      return h + K.t(170, 176, v.t || '', 'tg');
    };
    // Contar todos los átomos de una molécula.
    const total = (v, K) => {
      let h = K.t(170, 28, v.f, 'B ta');
      [['C', v.a, 'carbono'], ['H', v.b, 'hidrógeno'], ['O', v.c, 'oxígeno']].forEach(([s, n, nom], i) => {
        const x = 70 + i * 100;
        h += K.r(x - 38, 44, 76, 76, TONO[s], 10) + K.t(x, 66, s, 'b') + K.t(x, 84, nom, 's') + K.f(v.k - i, K.t(x, 110, R(n), 'b tg'));
      });
      return h + K.t(170, 148, v.s || '', 'b to');
    };
    // Cuatro moléculas de SO₂.
    const cuatro = (v, K) => {
      let h = '';
      for (let i = 0; i < R(v.n); i++) h += angulo(K, 46 + i * 83, 42, 'S', 'O', 13);
      h += K.t(170, 94, `${R(v.n)} SO₂`, 'ta');
      h += K.f(v.s, K.t(170, 118, 'azufre: 4 × 1 = 4', 'tg'));
      h += K.f(v.o, K.t(170, 142, 'oxígeno: 4 × 2 = 8', 'tf'));
      return h + K.t(170, 170, v.r || '', 's to');
    };
    // Juzgar frases: átomo, molécula, varias moléculas y quién está hecho de quién.
    const juzgar = (v, K) => {
      let h = K.r(8, 8, 90, 102, 'fc d', 10) + K.r(108, 8, 110, 102, 'fc d', 10) + K.r(228, 8, 104, 102, 'fc d', 10);
      h += K.f(v.a, at(K, 53, 52, 'Ne', 20) + K.t(53, 98, 'Ne: átomo', 's'));
      h += K.f(v.b, dos(K, 163, 52, 'Cl', 'Cl', 20) + K.t(163, 98, 'Cl₂: molécula', 's'));
      let cinco = '';
      [[255, 28], [305, 28], [255, 53], [305, 53], [280, 76]].forEach(([x, y]) => { cinco += K.c(x - 7, y, 9, 'fo') + K.c(x + 7, y, 9, 'fo'); });
      h += K.f(v.c, cinco + K.t(280, 102, '5 Cl₂', 's'));
      h += K.f(v.d, K.r(60, 122, 220, 56, 'fa', 28) + dos(K, 110, 150, 'Cl', 'Cl', 18) + K.t(205, 146, 'molécula, hecha', 's') + K.t(205, 163, 'de átomos', 's'));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Propano en dos pasos.
    const propano = (v, K) => {
      let h = '';
      [120, 170, 220].forEach(x => { h += at(K, x, 38, 'H', 12) + at(K, x, 106, 'H', 12); });
      h += at(K, 88, 72, 'H', 12) + at(K, 252, 72, 'H', 12);
      [120, 170, 220].forEach(x => { h += at(K, x, 72, 'C', 21); });
      for (let i = 0; i < R(v.n); i++) h += K.r(14 + i * 82, 126, 66, 28, 'fg', 8) + K.t(47 + i * 82, 145, 'C₃H₈', 's');
      return h + K.t(170, 176, v.r || '', 'ta') + K.t(170, 200, v.s || '', 'tg');
    };

    xpDetalla('icf-cn-particulas-1', {
      antes: [
        ['Desde cero: partir hasta lo más pequeño',
          xpMira('dibujo', 'Todo lo que ocupa espacio y tiene masa es **materia**. ¿Qué pasa si la partes en pedazos **cada vez más pequeños**?', { dib: partir, v: { k: 0, z: 0, o: 0, n: '' }, alto: 206 }, [
            ['Toma un cuadro de papel de aluminio: es materia, se ve y se toca.', {}],
            ['Lo cortas en cuatro: cada pedazo sigue siendo aluminio.', { k: 1 }],
            ['Cortas otra vez y quedan trocitos. Todavía son aluminio.', { k: 2 }],
            ['Si siguieras muchísimo más, llegarías a la pieza más pequeña que aún es aluminio: un átomo.', { z: 1, n: 'átomo: aún es aluminio' }],
            ['Son diminutos: en el ancho de un cabello caben cientos de miles en fila.', { n: 'invisibles a simple vista' }],
            ['Hay distintas clases: un átomo de oxígeno no es igual a uno de aluminio.', { o: 1, n: 'cada clase es distinta' }],
          ], 'La materia está hecha de átomos: piezas diminutas, de distintas clases, que no se ven.'),
          xpHaz('hoja', 'Toca las **dos** frases ciertas sobre los átomos.', { modo: 'toca', meta: [1, 3], paras: [['Con buena luz, un átomo se ve a simple vista'], ['El aire de una llanta está hecho de átomos'], ['Todos los átomos son de la misma clase'], ['Una moneda tiene muchísimos átomos']], pista: 'Piensa en su tamaño, en cuántas clases hay y en que el aire también es materia.' }, 'El aire y la moneda están hechos de átomos, que son diminutos y de varias clases.')],
      ],
      luego: {
        'Desde cero: todo está hecho de átomos': [['Paso a paso: símbolos y nombres',
          xpMira('dibujo', 'Cada clase de átomo tiene un **nombre** y un **símbolo**: una o dos letras. Hay una regla para leerlos.', { dib: simbolos, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 218 }, [
            ['Un símbolo es la forma corta de escribir una clase de átomo.', {}],
            ['Unos tienen una sola mayúscula: P fósforo, I yodo, B boro y K potasio.', { a: 1 }],
            ['Otros tienen dos: la primera grande y la segunda pequeña. He es helio.', { b: 1, r: 'He es un solo átomo' }],
            ['Ca es calcio, el de los huesos, y Cl es cloro. Empiezan por C, pero no son C.', { c: 1, r: 'Ca y Cl no son carbono' }],
            ['Na es sodio y Fe es hierro: sus letras vienen del latín. S es azufre.', { d: 1, r: '' }],
            ['Una minúscula nunca va sola: pertenece a la mayúscula de antes.', { r: 'cada mayúscula abre un símbolo' }],
          ], 'Un símbolo empieza con mayúscula y puede seguir con una minúscula: He es un solo átomo.'),
          xpHaz('casillas', 'Cada mayúscula abre un símbolo. ¿Cuántas **clases** de átomo hay en cada escritura?', { filas: [{ tex: 'Ne', r: '1' }, { tex: 'HCl', r: '2' }, { tex: 'NaOH', r: '3' }], fichas: ['1', '2', '3', '4'], pista: 'Cuenta solo las letras mayúsculas; las minúsculas acompañan a la de antes.' }, 'Ne tiene un símbolo; HCl, dos: H y Cl; NaOH, tres: Na, O y H.')]],
        'El numerito de la fórmula': [['Paso a paso: armar una molécula',
          xpMira('dibujo', '**Armar** una molécula es juntar exactamente los átomos que pide su **fórmula**. Vamos con dos nuevas.', { dib: armar, v: { f: 'SO₂', s: 0, o: 0, t: '' }, alto: 188 }, [
            ['Esta fórmula es SO₂, un gas que sale de los volcanes.', {}],
            ['La S es azufre y no lleva numerito: va un solo átomo de azufre.', { s: 1, t: '1 azufre' }],
            ['La O lleva un 2 pequeño abajo: van dos oxígenos.', { o: 1, t: '2 oxígenos' }],
            ['En total, 1 más 2: tres bolitas unidas.', { t: '1 + 2 = 3 átomos' }],
            ['En N₂O el 2 está junto a la N: dos nitrógenos y un oxígeno.', { f: 'N₂O', t: '2 de N y 1 de O' }],
            ['El numerito vale solo para el símbolo que tiene justo antes.', { t: 'el numerito mira hacia atrás' }],
          ], 'El numerito cuenta los átomos del símbolo que está antes; sin numerito, hay uno.'),
          xpHaz('dibujo', 'Arma una molécula de **N₂O₄**: arrastra cuántos átomos de cada clase lleva.', { dib: (v, K) => { let h = K.t(170, 26, 'N₂O₄', 'B ta'); for (let i = 0; i < R(v.n); i++) h += at(K, 170 + (i - (R(v.n) - 1) / 2) * 38, 62, 'N', 16); for (let i = 0; i < R(v.o); i++) h += at(K, 170 + (i - (R(v.o) - 1) / 2) * 38, 108, 'O', 16); return h; }, v: { n: 0, o: 0 }, metas: { n: 2, o: 4 }, pista: 'Mira qué numerito va justo después de cada letra.', alto: 240,
            manijas: [{ k: 'n', min: 0, max: 5, paso: 1, et: 'átomos de N' }, { k: 'o', min: 0, max: 6, paso: 1, et: 'átomos de O' }] }, 'El 2 va con la N y el 4 con la O: dos nitrógenos y cuatro oxígenos.')],
        ['Paso a paso: contar todos los átomos',
          xpMira('dibujo', 'El **total** de átomos de una molécula se halla **sumando** los de cada símbolo.', { dib: total, v: { f: 'C₂H₆O', a: 2, b: 6, c: 1, k: 0, s: '' }, alto: 162 }, [
            ['El alcohol antiséptico tiene esta fórmula: C₂H₆O.', {}],
            ['Primero el carbono: su numerito es 2.', { k: 1, s: '2' }],
            ['Luego el hidrógeno, con un 6. Van 2 más 6, que son 8.', { k: 2, s: '2 + 6 = 8' }],
            ['El oxígeno no tiene numerito: vale 1. Total: 8 más 1 son 9 átomos.', { k: 3, s: '8 + 1 = 9 átomos' }],
            ['La glucosa, un azúcar de la sangre, es C₆H₁₂O₆. El 12 se lee entero.', { f: 'C₆H₁₂O₆', a: 6, b: 12, c: 6, s: '6, 12 y 6' }],
            ['Se suman: 6 más 12 más 6 son 24 átomos.', { s: '6 + 12 + 6 = 24' }],
          ], 'Total de átomos: suma los numeritos de todos los símbolos y cuenta 1 donde no haya.'),
          xpHaz('casillas', 'Pon cuántos átomos **en total** tiene cada molécula.', { filas: [{ tex: 'HCl', r: '2' }, { tex: 'HNO₃', r: '5' }, { tex: 'C₄H₁₀', r: '14' }], fichas: ['2', '5', '14', '3', '4', '11'], pista: 'Anota cuántos hay de cada símbolo, sin olvidar los que valen 1, y súmalos.' }, '$1 + 1 = 2$; $1 + 1 + 3 = 5$ y $4 + 10 = 14$.')]],
        'Varias moléculas': [['Paso a paso: multiplicar los átomos',
          xpMira('dibujo', 'Con varias moléculas iguales no hace falta contar bolita por bolita: se **multiplica**.', { dib: cuatro, v: { n: 1, s: 0, o: 0, r: '' }, alto: 182 }, [
            ['Una molécula de SO₂ trae 1 azufre y 2 oxígenos.', {}],
            ['El número grande de 4 SO₂ pide cuatro moléculas separadas.', { n: 4 }],
            ['Multiplicar es sumar lo mismo varias veces: 4 × 2 es 2 + 2 + 2 + 2.', { r: '4 × 2 = 2 + 2 + 2 + 2' }],
            ['Azufre: 4 moléculas con 1 cada una. 4 por 1 son 4.', { s: 1, r: '' }],
            ['Oxígeno: 4 moléculas con 2 cada una. 4 por 2 son 8.', { o: 1 }],
            ['El número grande vale para toda la molécula; el pequeño, para su símbolo.', { r: 'grande: toda. pequeño: su símbolo' }],
          ], 'Átomos de una clase = número de moléculas × átomos de esa clase en cada una.'),
          xpHaz('casillas', 'Hay **5 moléculas de NO₂**. ¿Cuántos átomos de cada clase hay?', { filas: [{ tex: 'átomos de N', r: '5' }, { tex: 'átomos de O', r: '10' }], fichas: ['5', '10', '7', '2', '15'], pista: 'Mira cuántos de cada clase trae una molécula y repítelo cinco veces.' }, '$5 \\times 1 = 5$ de nitrógeno y $5 \\times 2 = 10$ de oxígeno.')]],
        'Átomo o molécula': [['Paso a paso: juzgar una frase',
          xpMira('dibujo', 'Para saber si una frase de química es **cierta**, revísala con cuatro preguntas.', { dib: juzgar, v: { a: 0, b: 0, c: 0, d: 0, r: '' }, alto: 210 }, [
            ['Vamos a usar neón, que se escribe Ne, y cloro, que se escribe Cl.', {}],
            ['Uno: ¿cuántas bolitas van unidas? El neón anda solo: es un átomo.', { a: 1 }],
            ['Dos: Cl₂ une dos átomos. Es una sola molécula, no dos.', { b: 1 }],
            ['Tres: el número grande cuenta moléculas. 5 Cl₂ son cinco.', { c: 1 }],
            ['Cuatro: ¿qué está dentro de qué? Los átomos son las piezas de las moléculas.', { d: 1 }],
            ['Nunca al revés: la pared se hace de ladrillos, no el ladrillo de paredes.', { r: 'la pieza pequeña es el átomo' }],
          ], 'Una molécula está hecha de átomos unidos; el número grande dice cuántas moléculas hay.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['En 2 NH₃ hay una sola molécula'], ['En 6 N₂ hay seis moléculas'], ['En CO hay dos moléculas'], ['Una molécula de HCl tiene dos átomos']], pista: 'Separa el número grande, el pequeño y las dos letras de un mismo símbolo.' }, '2 NH₃ son dos moléculas y CO es una sola; las otras dos son ciertas.')]],
        'Más difícil: lo que se acaba primero': [['Paso a paso: contar en dos pasos',
          xpMira('dibujo', 'A veces piden **todos** los átomos de muchas moléculas. Se resuelve en **dos pasos**.', { dib: propano, v: { n: 0, r: '', s: '' }, alto: 210 }, [
            ['El gas de las pipetas de cocina trae propano, C₃H₈.', {}],
            ['Queremos todos los átomos que hay en 4 moléculas.', { n: 4 }],
            ['Paso 1, una sola molécula: 3 de carbono y 8 de hidrógeno.', { r: 'una: 3 de C y 8 de H' }],
            ['Sumados: 3 más 8 son 11 átomos en cada molécula.', { r: 'una: 3 + 8 = 11' }],
            ['Paso 2: son 4 moléculas, así que 4 por 11 son 44 átomos.', { s: 'cuatro: 4 × 11 = 44' }],
            ['Comprueba por clases: 12 de carbono y 32 de hidrógeno suman 44.', { r: 'C: 12 y H: 32', s: '12 + 32 = 44' }],
          ], 'Primero los átomos de una molécula; después multiplica por el número de moléculas.'),
          xpHaz('casillas', 'Hay **3 moléculas de C₂H₆**.', { filas: [{ tex: 'átomos en una molécula', r: '8' }, { tex: 'átomos en las tres', r: '24' }], fichas: ['8', '24', '11', '6', '18'], pista: 'Suma los dos numeritos y repite ese resultado tres veces.' }, '$2 + 6 = 8$ y $3 \\times 8 = 24$.')],
        ['Errores al contar átomos',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes al leer fórmulas.', { dib: malBien([['6 NH₃: H = 6 + 3', 'H = 6 × 3 = 18'], ['N₂O: dos oxígenos', 'dos nitrógenos'], ['CO₂: cero carbonos', 'un carbono'], ['Co: dos átomos', 'Co: un átomo']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: sumar el número grande en vez de multiplicar por él.', { f1: 1 }],
            ['Son 6 moléculas con 3 hidrógenos cada una: 18 hidrógenos.', {}],
            ['Error 2: pasarle el numerito a la letra equivocada.', { f2: 1 }],
            ['Error 3: contar cero cuando un símbolo no tiene numerito. Vale 1.', { f3: 1 }],
            ['Error 4: confundir Co, un átomo de cobalto, con CO, que une C y O.', { f4: 1 }],
          ], 'Multiplica por el número grande, mira de quién es el numerito y cuenta 1 si no hay.'),
          xpHaz('hoja', 'Toca las **dos** cuentas correctas.', { modo: 'toca', meta: [1, 3], paras: [['4 NO₂ tienen 4 + 2 = 6 oxígenos'], ['4 NO₂ tienen 4 × 2 = 8 oxígenos'], ['Una molécula de SO₃ tiene 3 azufres'], ['4 NO₂ tienen 4 nitrógenos']], pista: 'Cada molécula repite sus átomos: revisa qué número acompaña a cada letra.' }, '$4 \\times 2 = 8$ oxígenos y $4 \\times 1 = 4$ nitrógenos.')]],
      },
      practica: {
        'Paso a paso: símbolos y nombres': ['nombra-atomos'],
        'Paso a paso: armar una molécula': ['arma-molecula'],
        'Paso a paso: contar todos los átomos': ['lee-formula'],
        'Paso a paso: multiplicar los átomos': ['cuenta-atomos'],
        'Paso a paso: juzgar una frase': ['toca-moleculas'],
        'Paso a paso: contar en dos pasos': ['completa-solucion'],
        'Errores al contar átomos': ['caza-error'],
      },
      cierre: 'Los átomos forman moléculas. El numerito cuenta átomos de un símbolo y el número grande, moléculas: se multiplican.',
    });
  }

  // ====================================================================================== 2 · elemento, compuesto y mezcla
  {
    // Dos frascos, dos sustancias: hierro y cloro.
    const sustancias = (v, K) => {
      let h = frasco(K, 24, 34, 130, 110) + frasco(K, 186, 34, 130, 110);
      let fe = '';
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) fe += at(K, 41 + i * 24, 84 + j * 24, 'Fe', 12);
      h += K.f(v.a, fe + K.t(89, 166, 'hierro', ''));
      h += K.f(v.b, dos(K, 220, 62, 'Cl', 'Cl') + dos(K, 280, 78, 'Cl', 'Cl') + dos(K, 228, 114, 'Cl', 'Cl') + dos(K, 282, 124, 'Cl', 'Cl') + K.t(251, 166, 'cloro', ''));
      h += K.f(v.c, K.t(89, 184, 'gris y sólido', 's tm') + K.t(251, 184, 'gas verdoso', 's tm'));
      return h + K.t(170, 210, v.r || '', 's ta');
    };
    // Dos revisiones para saber si un frasco guarda un solo elemento.
    const revisar = (v, K) => {
      const m = R(v.m);
      let h = frasco(K, 90, 26, 160, 112);
      if (m < 2) h += dos(K, 130, 52, 'H', 'H') + dos(K, 206, 62, 'H', 'H') + dos(K, 142, 110, 'H', 'H') + (m === 0 ? at(K, 214, 108, 'Ne', 15) + at(K, 166, 80, 'Ne', 15) : dos(K, 214, 108, 'H', 'H'));
      else h += amoniaco(K, 130, 52) + amoniaco(K, 206, 58) + amoniaco(K, 170, 100);
      return h + K.t(170, 164, v.u || '', 's ta') + K.t(170, 188, v.w || '', 's to');
    };
    // Elemento o no, solo con la fórmula.
    const formulas = (v, K) => {
      let h = K.t(170, 20, 'cuenta las mayúsculas distintas', 's tm');
      [['Cl₂', '1 símbolo', 'elemento', 'fo'], ['CH₄', '2 símbolos', 'no lo es', 'ff'], ['Fe', '1 símbolo', 'elemento', 'fo']].forEach(([f, n, r, cls], i) => {
        const x = 12 + i * 110;
        h += K.r(x, 32, 96, 92, 'fc d', 10) + K.f(v.k - i, K.r(x, 32, 96, 92, cls, 10) + K.t(x + 48, 62, f, 'B') + K.t(x + 48, 90, n, 's') + K.t(x + 48, 114, r, ''));
      });
      return h + K.t(170, 148, v.r || '', 's tg');
    };
    // Hierro y azufre: revueltos o unidos.
    const polvos = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.l(50, 156, 290, 156, 'lm');
      const sitios = [[70, 144], [108, 138], [146, 146], [184, 136], [222, 145], [260, 139]];
      if (v.u < 0.5) {
        sitios.forEach(([x, y], i) => {
          if (i % 2) h += at(K, x, y, 'S', 12);
          else h += at(K, x + (90 + i * 22 - x) * v.i, y + (84 - y) * v.i, 'Fe', 12);
        });
      } else sitios.slice(0, 5).forEach(([x, y]) => { h += dos(K, x + 8, y, 'Fe', 'S', 11); });
      h += K.f(Math.max(v.i, v.g), K.r(74, 42, 156, 22, 'ff', 6) + K.t(152, 58, 'imán', 's'));
      return h + K.t(170, 180, v.s || '', 's to');
    };
    // Árbol de decisión.
    const arbol = (v, K) => {
      let h = K.r(76, 6, 188, 30, 'fa', 8) + K.t(170, 26, '¿varias sustancias?', 's');
      h += K.f(v.a, K.l(110, 36, 68, 68, 'lm') + K.t(66, 52, 'sí', 's to') + K.r(14, 70, 108, 32, 'fg', 8) + K.t(68, 91, 'mezcla', ''));
      h += K.f(v.b, K.t(68, 122, 'vinagre', 's tm'));
      h += K.f(v.c, K.l(224, 36, 240, 68, 'lm') + K.t(256, 52, 'no', 's tf') + K.r(142, 70, 190, 32, 'fa', 8) + K.t(237, 91, '¿varias clases de átomo?', 's'));
      h += K.f(v.d, K.l(204, 102, 186, 132, 'lm') + K.t(176, 120, 'no', 's tf') + K.r(138, 134, 90, 32, 'fg', 8) + K.t(183, 155, 'elemento', 's') + K.t(183, 186, 'cobre', 's tm'));
      return h + K.f(v.e, K.l(278, 102, 286, 132, 'lm') + K.t(306, 120, 'sí', 's to') + K.r(238, 134, 96, 32, 'fg', 8) + K.t(286, 155, 'compuesto', 's') + K.t(286, 186, 'sal pura', 's tm'));
    };
    // Contar clases de partícula y de átomo en una caja.
    const caja = (v, K) => {
      let h = K.r(14, 8, 312, 124, 'fc', 12);
      [[46, 36], [292, 36], [56, 102], [266, 104]].forEach(([x, y]) => { h += at(K, x, y, 'He', 12); });
      h += dos(K, 120, 40, 'C', 'O', 11) + dos(K, 188, 106, 'C', 'O', 11) + metano(K, 214, 42, 9) + metano(K, 118, 98, 9);
      return h + K.t(170, 154, v.r || '', 's ta') + K.t(170, 178, v.s || '', 's tg');
    };
    // Cuatro formas de separar.
    const separar = (v, K) => {
      let h = '';
      const panel = (x, y, f, rot, dib) => K.r(x, y, 158, 94, 'fc d', 10) + K.f(f, K.r(x, y, 158, 94, 'fc', 10) + dib + K.t(x + 79, y + 84, rot, 's'));
      h += panel(8, 8, v.k, 'colar: arroz y agua', K.p([[42, 28], [132, 28], [108, 60], [66, 60]], 'fa') + K.c(72, 36, 5, 'fg') + K.c(90, 40, 5, 'fg') + K.c(108, 35, 5, 'fg') + K.l(76, 62, 76, 70, 'la d') + K.l(98, 62, 98, 70, 'la d'));
      h += panel(174, 8, v.k - 1, 'filtrar: café molido', K.p([[210, 24], [296, 24], [262, 62], [244, 62]], 'fc') + K.c(240, 34, 4, 'fF') + K.c(253, 40, 4, 'fF') + K.c(268, 33, 4, 'fF') + K.l(253, 64, 253, 72, 'lg d'));
      h += panel(8, 110, v.k - 2, 'evaporar: panela', K.r(52, 148, 70, 28, 'fa', 6) + K.r(58, 168, 58, 6, 'fG', 2) + `<path class="xl lm d" d="M68 142 Q 60 132 68 122 M88 142 Q 80 132 88 122 M108 142 Q 100 132 108 122"/>`);
      h += panel(174, 110, v.k - 3, 'imán: clavos y aserrín', K.r(228, 120, 50, 18, 'ff', 5) + K.l(240, 140, 240, 154, 'gr') + K.l(254, 140, 254, 158, 'gr') + K.l(268, 140, 268, 152, 'gr') + K.c(212, 170, 4, 'fg') + K.c(232, 174, 4, 'fg') + K.c(280, 171, 4, 'fg') + K.c(298, 175, 4, 'fg'));
      return h + K.t(170, 224, v.r || '', 's ta');
    };
    // Un filtro: lo disuelto pasa y la arena se queda.
    const filtro = (v, K) => {
      let h = K.t(170, 20, v.r || '', 's ta') + K.p([[104, 38], [236, 38], [184, 110], [156, 110]], 'fc') + K.r(128, 128, 84, 54, 'fa', 6) + K.l(170, 110, 170, 128, 'lm d');
      [[134, 52], [156, 66], [178, 50], [200, 64], [170, 82]].forEach(([x, y], i) => { h += K.c(x + (142 + i * 14 - x) * v.p, y + (150 + (i % 2) * 16 - y) * v.p, 5, 'fF'); });
      h += K.f(v.e, `<path class="xl lm d" d="M138 124 Q 126 114 138 102 M206 124 Q 194 114 206 102"/>` + K.t(272, 122, 'vapor', 's tm'));
      h += K.f(v.a, K.c(152, 60, 7, 'fG') + K.c(188, 76, 7, 'fG') + K.c(170, 96, 7, 'fG') + K.t(280, 66, 'arena', 's tg'));
      return h + K.t(170, 204, v.s || '', 's to');
    };

    xpDetalla('icf-cn-particulas-2', {
      antes: [
        ['Desde cero: partículas y sustancias',
          xpMira('dibujo', 'Una **partícula** es cada pedacito diminuto que forma una cosa: puede ser un **átomo** o una **molécula**.', { dib: sustancias, v: { a: 0, b: 0, c: 0, r: '' }, alto: 218 }, [
            ['Imagina dos frascos y una lupa capaz de ver sus partículas.', {}],
            ['En el hierro, las partículas son átomos de hierro, Fe, muy juntos.', { a: 1 }],
            ['En el gas cloro, las partículas son moléculas Cl₂, de a dos átomos.', { b: 1 }],
            ['Una sustancia es una clase de materia con partículas y propiedades propias.', { r: 'sustancia: una clase de materia' }],
            ['El hierro y el cloro son sustancias distintas: se ven y actúan distinto.', { c: 1 }],
            ['La pregunta de hoy: ¿hay una sola sustancia o varias revueltas?', { r: '¿una sustancia o varias?' }],
          ], 'Cada sustancia tiene su clase de partícula: átomos sueltos o moléculas.'),
          xpHaz('casillas', 'Según la fórmula, ¿cómo son las partículas de cada gas?', { filas: [{ tex: 'gas neón, Ne', r: 'átomos sueltos' }, { tex: 'gas hidrógeno, H₂', r: 'moléculas de 2' }, { tex: 'gas metano, CH₄', r: 'moléculas de 5' }], fichas: ['átomos sueltos', 'moléculas de 2', 'moléculas de 5', 'moléculas de 4'], pista: 'Cuenta todos los átomos que escribe cada fórmula.' }, 'Ne anda suelto, H₂ une 2 átomos y CH₄ une 5: un carbono y cuatro hidrógenos.')],
      ],
      luego: {
        'Elemento': [['Paso a paso: armar un solo elemento',
          xpMira('dibujo', 'Un frasco guarda **un solo elemento** si pasa **dos revisiones**. Vamos a hacerlas.', { dib: revisar, v: { m: 0, u: '', w: '' }, alto: 200 }, [
            ['Este frasco tiene moléculas de hidrógeno, H₂, y átomos de neón, Ne.', {}],
            ['Revisión 1: ¿todas las partículas son iguales? Aquí no: hay dos clases.', { u: '1. ¿todas iguales? no' }],
            ['Sacamos el neón y quedan solo moléculas H₂. Ahora sí son iguales.', { m: 1, u: '1. ¿todas iguales? sí' }],
            ['Revisión 2: ¿cada partícula tiene una sola clase de átomo? H y H: sí.', { w: '2. ¿una clase de átomo? sí' }],
            ['Probemos puro amoniaco, NH₃: las partículas son todas iguales.', { m: 2, u: '1. ¿todas iguales? sí', w: '' }],
            ['Pero cada una une N con H. Es una sustancia, pero no es un elemento.', { w: '2. ¿una clase de átomo? no' }],
          ], 'Un solo elemento: partículas iguales y, dentro de ellas, una sola clase de átomo.'),
          xpHaz('dibujo', 'Deja en el frasco **4** moléculas de un **elemento** y nada más.', { dib: (v, K) => { let h = frasco(K, 58, 18, 268, 118); [['Cl₂', v.a, 42], ['HCl', v.b, 76], ['CH₄', v.c, 114]].forEach(([n, q, y]) => { h += K.t(8, y + 4, n, 's', 'start'); for (let i = 0; i < R(q); i++) { const x = 88 + i * 52; h += y < 50 ? dos(K, x, y - 4, 'Cl', 'Cl', 11) : y < 100 ? dos(K, x, y - 4, 'H', 'Cl', 11) : metano(K, x, y - 4, 9); } }); return h; }, v: { a: 1, b: 2, c: 2 }, metas: { a: 4, b: 0, c: 0 }, alto: 290,
            manijas: [{ k: 'a', min: 0, max: 5, paso: 1, et: 'moléculas Cl₂' }, { k: 'b', min: 0, max: 5, paso: 1, et: 'moléculas HCl' }, { k: 'c', min: 0, max: 5, paso: 1, et: 'moléculas CH₄' }], pista: 'Cuenta las clases de átomo de cada molécula: solo sirve la que tiene una.' }, 'Solo Cl₂ tiene una única clase de átomo: HCl y CH₄ unen dos clases.')],
        ['Paso a paso: leer la fórmula',
          xpMira('dibujo', 'Sin ver las bolitas, la **fórmula** basta para saber si algo es un **elemento**.', { dib: formulas, v: { k: 0, r: '' }, alto: 158 }, [
            ['Cada mayúscula abre un símbolo, o sea una clase de átomo.', {}],
            ['Cl₂ tiene un solo símbolo, Cl: es un elemento, aunque lleve un 2.', { k: 1 }],
            ['CH₄ tiene dos símbolos, C y H: no es un elemento.', { k: 2 }],
            ['Fe es un símbolo de dos letras: una clase de átomo. Elemento.', { k: 3 }],
            ['El numerito dice cuántos átomos hay, no cuántas clases.', { r: 'numerito: cuántos, no qué clases' }],
          ], 'Un solo símbolo: elemento, tenga uno o varios átomos. Dos o más símbolos: no es elemento.'),
          xpHaz('hoja', 'Toca las **dos** sustancias que son **elementos**.', { modo: 'toca', meta: [1, 3], paras: [['Dióxido de azufre: SO₂'], ['Cobre: Cu'], ['Monóxido de carbono: CO'], ['Gas hidrógeno: H₂']], pista: 'Cuenta las mayúsculas de cada fórmula: solo puede haber una.' }, 'Cu y H₂ tienen un símbolo; SO₂ y CO tienen dos.')]],
        'Compuesto': [['Paso a paso: unidos o solo revueltos',
          xpMira('dibujo', 'Los mismos dos materiales pueden estar **revueltos** o **unidos**, y no es lo mismo. Mira hierro y azufre.', { dib: polvos, v: { i: 0, u: 0, g: 0, r: '', s: '' }, alto: 190 }, [
            ['Dos polvos: granitos grises de hierro y granitos amarillos de azufre.', { r: 'hierro (Fe) y azufre (S)' }],
            ['Revueltos son una mezcla: el imán levanta el hierro y deja el azufre.', { i: 1, s: 'el imán los separa' }],
            ['Si se calientan con fuerza, los átomos de hierro y azufre se unen.', { i: 0, u: 1, r: 'se unen: FeS', s: '' }],
            ['Nace el sulfuro de hierro, FeS: un compuesto, una sustancia nueva.', { s: 'una sustancia nueva' }],
            ['Ahora el imán no saca el hierro solo: habría que romper la unión.', { g: 1, s: 'el imán ya no los separa' }],
            ['Unidos, forman un compuesto; solo juntos, forman una mezcla.', { s: 'unidos o juntos: no es igual' }],
          ], 'En un compuesto los átomos quedan unidos y la sustancia es otra; en una mezcla cada una sigue igual.'),
          xpHaz('hoja', 'Pon al margen qué es cada muestra.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [0, 2, 1], paras: [['Granos de carbón y gas oxígeno, sin unirse'], ['Un alambre con solo átomos de cobre'], ['Carbono y oxígeno unidos en moléculas CO₂']], pista: 'Pregunta si hay una o varias clases de átomo y, si hay varias, si están unidas.' }, 'Sin unirse: mezcla. Una sola clase de átomo: elemento. Unidos: compuesto.')]],
        'Mezcla': [['Paso a paso: tres cajas para clasificar',
          xpMira('dibujo', 'Toda muestra cabe en una de tres cajas: **elemento**, **compuesto** o **mezcla**. Se decide con dos preguntas.', { dib: arbol, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 198 }, [
            ['Primera pregunta: ¿la muestra tiene varias sustancias?', {}],
            ['Si las tiene, es una mezcla, y ahí termina el trabajo.', { a: 1 }],
            ['El vinagre lleva agua y ácido acético, dos sustancias: mezcla.', { b: 1 }],
            ['Si hay una sola, segunda pregunta: ¿tiene varias clases de átomo?', { c: 1 }],
            ['El cobre solo tiene átomos de cobre: es un elemento.', { d: 1 }],
            ['La sal pura une sodio y cloro, siempre uno por uno: es un compuesto.', { e: 1 }],
          ], 'Primero cuenta sustancias; si es una sola, cuenta sus clases de átomo.'),
          xpHaz('hoja', 'Pon cada muestra en su caja.', { modo: 'margen', rotulos: ['mezcla', 'compuesto', 'elemento'], meta: [2, 1, 0], paras: [['Aluminio puro: Al'], ['Amoniaco puro: NH₃'], ['Una limonada']], pista: 'Di primero cuántas sustancias lleva cada una.' }, 'El aluminio es elemento, el amoniaco compuesto y la limonada mezcla.')],
        ['Paso a paso: contar clases en una caja',
          xpMira('dibujo', 'En una caja se pueden contar **dos cosas distintas**: clases de **partícula** y clases de **átomo**.', { dib: caja, v: { r: '', s: '' }, alto: 188 }, [
            ['La caja tiene helio, monóxido de carbono, CO, y metano, CH₄.', {}],
            ['Clases de partícula: grupos distintos. He, CO y CH₄ son 3.', { r: 'partículas: He, CO y CH₄, son 3' }],
            ['No importa cuántas haya de cada una: cuatro helios son una sola clase.', { r: 'repetidas cuentan una vez' }],
            ['Clases de átomo: símbolos distintos dentro de todas. He, C, O y H.', { s: 'átomos: He, C, O y H' }],
            ['El C está en dos clases de molécula, pero se cuenta una sola vez: son 4.', { s: 'clases de átomo: 4' }],
            ['Como hay varias sustancias juntas, esta caja es una mezcla.', { r: '3 de partícula y 4 de átomo' }],
          ], 'Clases de partícula: formas distintas. Clases de átomo: símbolos distintos. Nada se cuenta dos veces.'),
          xpHaz('casillas', 'Otra caja tiene **5 H₂**, **3 N₂** y **2 NH₃**.', { filas: [{ tex: 'clases de partícula', r: '3' }, { tex: 'clases de átomo', r: '2' }], fichas: ['3', '2', '10', '5', '4'], pista: 'Para lo primero, mira las fórmulas distintas; para lo segundo, las letras distintas.' }, 'Hay tres fórmulas distintas, pero solo dos símbolos: H y N.')],
        ['Paso a paso: separar sin romper',
          xpMira('dibujo', '**Separar** una mezcla es dejar cada sustancia aparte **sin romper** sus partículas. Hay varias herramientas.', { dib: separar, v: { k: 0, r: '' }, alto: 232 }, [
            ['Cada método aprovecha una diferencia entre las sustancias.', {}],
            ['Colar: el colador deja pasar el agua y retiene el arroz, que es grande.', { k: 1 }],
            ['Filtrar: un papel de huecos muy finos retiene el café molido.', { k: 2 }],
            ['Evaporar: el agua se vuelve vapor y la panela disuelta se queda.', { k: 3 }],
            ['Imán: atrae los clavitos de hierro y deja quieto el aserrín.', { k: 4 }],
            ['Para elegir, mira si difieren en tamaño, si algo se disolvió o si es de hierro.', { r: 'busca la diferencia' }],
          ], 'Tamaños distintos: colar o filtrar. Algo disuelto: evaporar. Hierro: imán.'),
          xpHaz('hoja', 'Pon el método más sencillo para cada mezcla.', { modo: 'margen', rotulos: ['colar', 'evaporar', 'imán'], meta: [1, 2, 0], paras: [['Azúcar disuelta en agua: quieres el azúcar'], ['Puntillas de hierro entre bolitas de plástico'], ['Lentejas remojando en agua']], pista: 'Pregunta si algo está disuelto, si es de hierro o si los pedazos son grandes.' }, 'El azúcar sale al evaporar, el hierro con imán y las lentejas colando.')]],
        'Más difícil: parecen iguales': [['Paso a paso: lo disuelto pasa el filtro',
          xpMira('dibujo', '**Disolver** es repartir una sustancia en partículas tan pequeñas que **ya no se ven**. ¿Un filtro la detiene?', { dib: filtro, v: { p: 0, e: 0, a: 0, r: '', s: '' }, alto: 212 }, [
            ['Echamos en agua un polvo de color para hacer un refresco.', { r: 'polvo de color en agua' }],
            ['Se disuelve: sus partículas se reparten entre las del agua.', { r: 'ya no se ven granitos' }],
            ['No nace una sustancia nueva: el agua sigue siendo agua.', { s: 'siguen siendo las mismas' }],
            ['Si la pasas por papel de filtro, el color atraviesa junto con el agua.', { p: 1, r: 'el color pasa el filtro', s: '' }],
            ['Para recuperar el polvo hay que dejar ir el agua, calentando hasta evaporar.', { e: 1, s: 'se va el agua, queda el color' }],
            ['La arena, en cambio, no se disuelve: esa sí se queda en el papel.', { a: 1, e: 0, s: 'la arena no pasa' }],
          ], 'Lo disuelto sigue en la mezcla y cruza el filtro; evaporando el agua vuelve a aparecer.'),
          xpHaz('hoja', 'Toca las **dos** cosas que un papel de filtro **sí** detiene en el agua.', { modo: 'toca', meta: [0, 2], paras: [['La tierra que enturbia el agua'], ['El azúcar ya disuelta'], ['El aserrín que cayó en el agua'], ['La sal ya disuelta']], pista: 'El papel solo detiene pedazos que no se han disuelto.' }, 'La tierra y el aserrín son pedazos; el azúcar y la sal disueltas pasan.')],
        ['Errores al clasificar',
          xpMira('dibujo', 'Antes del examen, **tres errores** muy comunes al clasificar sustancias.', { dib: malBien([['O₃: es compuesto', 'O₃: es elemento'], ['parejo: es puro', 'mirar partículas'], ['CH₄: C y H revueltos', 'C y H unidos']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: creer que el ozono es compuesto porque tiene tres átomos.', { f1: 1 }],
            ['Se cuentan clases, no átomos: solo hay oxígeno. Es un elemento.', {}],
            ['Error 2: creer que lo transparente y parejo es una sola sustancia.', { f2: 1 }],
            ['Error 3: llamar «revueltos» a átomos que van unidos en una molécula.', { f3: 1 }],
            ['Unidos dentro de una partícula es una cosa; partículas vecinas, otra.', {}],
          ], 'Cuenta clases de átomo, no átomos, y distingue lo unido de lo que solo está al lado.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 3], paras: [['El gas HCl puro es una mezcla de hidrógeno y cloro'], ['El fósforo blanco, P₄, es un elemento'], ['El agua de panela es un compuesto'], ['El aire es una mezcla de gases']], pista: 'En cada frase pregunta: ¿cuántas sustancias hay y cuántas clases de átomo?' }, 'P₄ tiene una sola clase de átomo y el aire varias sustancias; el HCl es un compuesto.')]],
      },
      practica: {
        'Paso a paso: armar un solo elemento': ['llena-frasco'],
        'Paso a paso: leer la fórmula': ['toca-elementos'],
        'Paso a paso: tres cajas para clasificar': ['que-sustancia'],
        'Paso a paso: contar clases en una caja': ['cuenta-clases'],
        'Paso a paso: separar sin romper': ['separa-mezcla'],
        'Paso a paso: lo disuelto pasa el filtro': ['completa-solucion'],
        'Errores al clasificar': ['caza-error'],
      },
      cierre: 'Una clase de átomo: elemento. Átomos distintos unidos: compuesto. Varias sustancias juntas sin unirse: mezcla.',
    });
  }

  // ======================================================================== 3 · calor y temperatura en las partículas
  {
    // Un termómetro grande y una bola que se mueve.
    const termo = (v, K) => {
      const Y = t => 158 - t * 1.26;
      let h = K.r(60, 22, 20, 146, 'fc', 10) + K.r(65, Y(v.t), 10, 170 - Y(v.t), 'fF', 4) + K.c(70, 176, 17, 'fF');
      h += K.f(v.m, K.l(80, Y(0), 92, Y(0), 'lm') + K.t(96, Y(0) + 4, '0 °C: el hielo se derrite', 's', 'start') + K.l(80, Y(100), 92, Y(100), 'lm') + K.t(96, Y(100) + 4, '100 °C: hierve junto al mar', 's', 'start'));
      h += K.f(v.p, K.l(80, Y(37), 92, Y(37), 'lg') + K.t(96, Y(37) + 4, '37 °C: tu cuerpo', 's tg', 'start'));
      if (v.e > 0.5) { h += K.c(296, 86, 14, 'fa'); for (let i = 0; i < R(v.e) * 2; i++) h += K.l(272 - i * 12, 76 + (i % 2) * 18, 262 - i * 12, 76 + (i % 2) * 18, 'la'); }
      return h + K.t(204, 202, v.r || '', 's ta');
    };
    // Un vaso con partículas que se agitan según su temperatura.
    const vaso = (K, x, y, w, alto, t, sem) => K.r(x - w / 2, y, w, alto, 'fa', 8) +
      VV.particulas(x - w / 2 + 4, y + 6, w - 8, alto - 12, 9, { t: Math.max(0.35, 2.6 - t * 0.027), a: 4 + t * 0.22, r: 4, semilla: sem, tono: 'fA' });
    const tres = (v, K) => {
      let h = K.t(170, 20, v.f || '', 'ta');
      h += vaso(K, 62, 40, 84, 90, 10, 1) + K.t(62, 152, '10 °C', '') + vaso(K, 278, 40, 84, 90, 80, 3) + K.t(278, 152, '80 °C', '');
      h += v.s > 0.5 ? vaso(K, 170, 40, 84, 90, R(v.m), 2) + K.t(170, 152, `${R(v.m)} °C`, 'tg') : K.r(128, 40, 84, 90, 'fc d', 8) + K.t(170, 92, '?', 'B tg');
      return h + K.t(170, 174, v.u || '', 's to');
    };
    // Tres bebidas para ordenar.
    const bebidas = (v, K) => {
      let h = '';
      [[60, 'leche', 8, 1], [170, 'chocolate', 68, 2], [280, 'avena', 35, 3]].forEach(([x, n, t, s]) => {
        const g = n === 'leche' ? v.g : 0;
        h += v.k > 0.5 ? vaso(K, x, 38 - g * 18, 76 + g * 14, 66 + g * 18, t, s) : K.r(x - 38, 38, 76, 66, 'fc d', 8);
        h += K.t(x, 124, n, 's') + K.f(v.k, K.t(x, 142, `${t} °C`, 'ta'));
      });
      ['1. chocolate: se agita más', '2. avena: queda en medio', '3. leche: se agita menos'].forEach((s, i) => { h += K.f(v.o - i, K.t(170, 164 + i * 20, s, 's tg')); });
      return h + K.t(170, 14, v.r || '', 's to');
    };
    // Calor entre dos cuerpos.
    const hacia = (v, K) => {
      const s = R(v.s);
      const [a, ta, b, tb] = s ? ['bolsa tibia', '45 °C', 'espalda', '33 °C'] : ['bolsa de hielo', '0 °C', 'rodilla', '32 °C'];
      let h = K.r(14, 40, 110, 80, s ? 'ff' : 'fa', 14) + K.r(216, 40, 110, 80, s ? 'fa' : 'ff', 26);
      h += K.t(69, 26, a, 's') + K.t(271, 26, b, 's') + K.f(v.a, K.t(69, 86, ta, 'b') + K.t(271, 86, tb, 'b'));
      if (v.d > 0.5) h += s ? VV.flecha(132, 80, 208, 80, 'lf gr', { fluye: true }) : VV.flecha(208, 80, 132, 80, 'lf gr', { fluye: true });
      return h + K.f(v.d, K.t(170, 66, 'calor', 's tf')) + K.t(170, 152, v.r || '', 's ta') + K.t(170, 174, v.u || '', 's to');
    };
    // Dos vasos iguales que se juntan: la mitad del camino.
    const mitad = (v, K) => {
      const X = t => 40 + (t - 12) / 36 * 260;
      let h = vaso(K, 76, 14, 76, 54, 12, 4) + vaso(K, 264, 14, 76, 54, 48, 5) + K.t(76, 86, '12 °C', 'ta') + K.t(264, 86, '48 °C', 'tf');
      h += K.l(40, 120, 300, 120, 'lm') + [12, 48].map(t => K.l(X(t), 113, X(t), 127, 'lm') + K.t(X(t), 142, t, 's tm')).join('');
      const m = 30 + v.g * 8;
      h += K.f(v.s, K.c(X(m), 120, 8, 'fG') + K.t(X(m), 108, v.h > 0.5 && v.g < 0.5 ? `${R(m)} °C` : '?', 'tg'));
      h += K.f(v.q, K.ar(X(12), 154, X(29), 154, 'la') + K.ar(X(48), 154, X(31), 154, 'lf') + K.t(104, 170, 'sube 18', 's ta') + K.t(236, 170, 'baja 18', 's tf'));
      return h + K.t(170, 192, v.r || '', 's to');
    };
    // Una casa tibia en una noche fría.
    const casa = (v, K) => {
      let h = K.p([[20, 70], [100, 18], [180, 70]], 'fz') + K.r(30, 70, 140, 90, 'ff', 4) + K.c(306, 34, 15, 'fG') + K.c(298, 28, 13, 'fop');
      h += VV.particulas(36, 100, 128, 54, 10, { t: 0.8 + v.c * 1.6, a: 18 - v.c * 10, r: 4, semilla: 6, tono: 'fF' });
      h += K.t(100, 92, 'adentro: 20 °C', 's') + K.t(266, 74, 'afuera: 8 °C', 's ta');
      h += K.f(v.a, VV.flecha(174, 112, 252, 112, 'lf gr', { fluye: true }) + K.t(214, 100, 'calor', 's tf'));
      h += K.f(v.e, K.r(212, 128, 44, 34, 'fa', 6) + K.r(268, 128, 44, 34, 'fa', 6) + K.t(234, 150, '15°', 's') + K.t(290, 150, '15°', 's'));
      return h + K.t(170, 184, v.r || '', 's to');
    };
    // Un huevo caliente en una taza de agua.
    const huevo = (v, K) => {
      const caliente = v.h > v.a + 2;
      let h = K.r(100, 56, 140, 112, 'fa', 14) + `<ellipse class="xf ${caliente ? 'ff' : 'fg'}" cx="170" cy="118" rx="27" ry="35"/>`;
      h += K.t(58, 24, 'huevo', 's tm') + K.t(58, 44, `${R(v.h)} °C`, 'b tf') + K.t(282, 24, 'agua', 's tm') + K.t(282, 44, `${R(v.a)} °C`, 'b ta');
      h += K.f(v.k, VV.flecha(198, 108, 234, 90, 'lf gr', { fluye: true }) + VV.flecha(142, 108, 106, 90, 'lf gr', { fluye: true }));
      return h + K.t(170, 192, v.r || '', 's to');
    };

    xpDetalla('icf-cn-particulas-3', {
      antes: [
        ['Desde cero: grados y energía',
          xpMira('dibujo', 'Dos palabras para empezar: los **grados**, con los que se escribe qué tan caliente está algo, y la **energía**.', { dib: termo, v: { t: 20, m: 0, p: 0, e: 0, r: '' }, alto: 212 }, [
            ['Un termómetro sirve para medir qué tan caliente está algo.', {}],
            ['El número se da en grados Celsius, que se escriben °C.', { r: '°C: grados Celsius' }],
            ['El hielo se derrite a 0 °C y, junto al mar, el agua hierve a 100 °C.', { m: 1, t: 100, r: '' }],
            ['Por dentro, tu cuerpo está cerca de 37 °C.', { p: 1, t: 37 }],
            ['Energía es lo que permite producir cambios. Lo que se mueve la tiene.', { e: 1, r: 'lo que se mueve tiene energía' }],
            ['Entre más rápido se mueve algo, más energía de movimiento tiene.', { e: 3, r: 'más rápido, más energía' }],
          ], 'La temperatura se escribe en grados Celsius y todo lo que se mueve tiene energía.'),
          xpHaz('dibujo', 'Un amanecer en la montaña está a **14 °C**. Pon el termómetro en esa temperatura.', { dib: (v, K) => { const Y = t => 138 - t * 2.9; let h = K.r(150, 14, 20, 138, 'fc', 10) + K.r(155, Y(v.t), 10, 150 - Y(v.t), 'fF', 4) + K.c(160, 156, 16, 'fF'); [0, 10, 20, 30, 40].forEach(t => { h += K.l(170, Y(t), 180, Y(t), 'lm') + K.t(186, Y(t) + 4, t, 's tm', 'start'); }); return h + K.t(250, 90, `${R(v.t)} °C`, 'B ta'); }, v: { t: 30 }, metas: { t: 14 }, alto: 240,
            manijas: [{ k: 't', min: 0, max: 40, paso: 2, et: 'temperatura (°C)' }], pista: 'Busca las marcas de 10 y de 20 y sube de 2 en 2 desde el 10.' }, '14 °C está entre las marcas de 10 y de 20.')],
      ],
      luego: {
        'Desde cero: partículas inquietas': [['Paso a paso: entre dos temperaturas',
          xpMira('dibujo', 'A veces se pide una temperatura que dé una agitación **intermedia**: entre la de otros dos vasos.', { dib: tres, v: { s: 0, m: 45, f: '', u: '' }, alto: 184 }, [
            ['Hay dos vasos de agua: uno a 10 °C y otro a 80 °C.', {}],
            ['A más temperatura, las partículas se agitan más rápido.', { f: 'más grados, más agitación' }],
            ['Queremos un vaso del medio: más agitado que uno y menos que el otro.', { s: 1, f: 'el del medio' }],
            ['Con 5 °C no sirve: sería el menos agitado de los tres.', { m: 5, u: '5 °C: queda por debajo' }],
            ['Con 90 °C tampoco: se agitaría más que el de la derecha.', { m: 90, u: '90 °C: queda por encima' }],
            ['Sirve cualquier valor entre 10 y 80, como 45. Hay muchas respuestas.', { m: 45, u: 'entre 10 y 80: sí sirve' }],
          ], 'Una agitación intermedia necesita una temperatura intermedia: por encima de la menor y por debajo de la mayor.'),
          xpHaz('dibujo', 'El vaso del medio debe agitarse más que a **40 °C** y menos que a **50 °C**.', { dib: (v, K) => vaso(K, 62, 20, 84, 90, 40, 1) + K.t(62, 132, '40 °C', '') + vaso(K, 170, 20, 84, 90, R(v.m), 2) + K.t(170, 132, `${R(v.m)} °C`, 'tg') + vaso(K, 278, 20, 84, 90, 50, 3) + K.t(278, 132, '50 °C', ''), v: { m: 30 }, cumple: v => v.m > 40 && v.m < 50, sol: { m: 45 }, alto: 220,
            manijas: [{ k: 'm', min: 30, max: 60, paso: 1, et: 'temperatura del vaso del medio' }], pista: 'La del medio debe quedar por encima de una y por debajo de la otra.' }, 'Cualquier valor mayor que 40 y menor que 50 sirve.')]],
        'Desde cero: qué marca el termómetro': [['Paso a paso: ordenar por agitación',
          xpMira('dibujo', 'Para **ordenar** muestras según cuánto se agitan sus partículas, basta ordenar sus **temperaturas**.', { dib: bebidas, v: { k: 0, o: 0, g: 0, r: '' }, alto: 216 }, [
            ['Tres bebidas sobre la mesa: leche, chocolate y avena.', {}],
            ['La leche está a 8 °C, el chocolate a 68 y la avena a 35.', { k: 1 }],
            ['Primero el número más grande: en el chocolate se agitan más.', { o: 1 }],
            ['Después el que sigue, 35: la avena queda en el medio.', { o: 2 }],
            ['El número más pequeño es 8: en la leche se agitan menos.', { o: 3 }],
            ['Aunque haya más leche, su agitación no sube: manda la temperatura.', { g: 1, r: 'más cantidad, igual temperatura' }],
          ], 'Mayor temperatura, mayor agitación, sin importar cuánta cantidad haya.'),
          xpHaz('hoja', 'Pon al margen cómo se agitan sus partículas, comparando las tres.', { modo: 'margen', rotulos: ['las que más', 'las del medio', 'las que menos'], meta: [1, 2, 0], paras: [['El aire de la sala: 24 °C'], ['Agua muy fría, casi helada: 1 °C'], ['El aceite de una sartén: 150 °C']], pista: 'Ordena primero los tres números de mayor a menor.' }, '150 °C es la mayor, 24 °C la del medio y 1 °C la menor.')]],
        'El calor viaja': [['Paso a paso: hacia dónde pasa',
          xpMira('dibujo', 'Para saber **hacia dónde** va el calor, compara las dos temperaturas: sale de la **más alta**.', { dib: hacia, v: { s: 0, a: 0, d: 0, r: '', u: '' }, alto: 184 }, [
            ['Sobre una rodilla golpeada se pone una bolsa de hielo.', {}],
            ['La bolsa está a 0 °C y la piel de la rodilla, cerca de 32 °C.', { a: 1 }],
            ['La rodilla está más caliente: el calor sale de ella y entra al hielo.', { d: 1, r: 'de la rodilla al hielo' }],
            ['Sientes frío porque tu piel está entregando energía.', { u: 'sentir frío: tu piel entrega calor' }],
            ['Otro caso: una bolsa de agua a 45 °C sobre la espalda a 33 °C.', { s: 1, d: 0, r: '', u: '' }],
            ['Ahora la bolsa está más caliente: el calor entra a la espalda.', { d: 1, r: 'de la bolsa a la espalda', u: 'sentir tibio: tu piel recibe calor' }],
          ], 'El calor pasa de lo que tiene más temperatura a lo que tiene menos.'),
          xpHaz('dibujo', 'Tus pies, a **31 °C**, pisan una baldosa a **17 °C**. Arrastra el sentido del calor.', { dib: (v, K) => K.r(14, 30, 110, 74, 'ff', 22) + K.t(69, 62, 'pies', '') + K.t(69, 88, '31 °C', 'b') + K.r(216, 30, 110, 74, 'fa', 6) + K.t(271, 62, 'baldosa', '') + K.t(271, 88, '17 °C', 'b') + (R(v.d) > 0 ? K.ar(134, 68, 206, 68, 'lf gr') : R(v.d) < 0 ? K.ar(206, 68, 134, 68, 'lf gr') : K.t(170, 74, '?', 'B tg')) + K.t(170, 128, R(v.d) > 0 ? 'de los pies a la baldosa' : R(v.d) < 0 ? 'de la baldosa a los pies' : 'sin paso de calor', 's ta'), v: { d: 0 }, metas: { d: 1 }, alto: 200,
            manijas: [{ k: 'd', min: -1, max: 1, paso: 1, et: 'sentido de la flecha', rot: v => (v.d > 0 ? '→' : v.d < 0 ? '←' : '0') }], pista: 'Compara las dos temperaturas: el calor sale de la más alta.' }, 'Los pies están más calientes: el calor sale de ellos hacia la baldosa.')]],
        'Hasta empatar': [['Paso a paso: la mitad del camino',
          xpMira('dibujo', 'Si juntas **cantidades iguales** de agua y no escapa calor, quedan justo en la **mitad** de las dos temperaturas.', { dib: mitad, v: { s: 0, h: 0, q: 0, g: 0, r: '' }, alto: 200 }, [
            ['Dos vasos iguales de agua, a 12 y 48 °C, se vierten en una jarra.', {}],
            ['Como hay la misma cantidad de cada uno, el final queda en la mitad.', { s: 1 }],
            ['Para hallarla, primero se suman: 12 más 48 son 60.', { r: '12 + 48 = 60' }],
            ['Después se reparte entre 2: 60 entre 2 son 30 °C.', { h: 1, r: '60 ÷ 2 = 30 °C' }],
            ['Comprueba: el frío sube 18 grados y el caliente baja 18.', { q: 1 }],
            ['Con más agua del vaso caliente, el final quedaría más cerca de 48.', { g: 1, q: 0, r: 'cantidades distintas: no es la mitad' }],
          ], 'Con cantidades iguales de agua: suma las dos temperaturas y divide entre 2.'),
          xpHaz('casillas', 'Mezclas dos vasos iguales de agua, a **16 °C** y **58 °C**, sin que escape calor.', { filas: [{ tex: 'las dos sumadas', r: '74' }, { tex: 'temperatura final', r: '37 °C' }], fichas: ['74', '37 °C', '42', '21 °C', '58 °C'], pista: 'Primero junta las dos temperaturas y después saca la mitad.' }, '$16 + 58 = 74$ y $74 \\div 2 = 37$ °C.')]],
        'Temperatura no es calor': [['Paso a paso: el frío no viaja',
          xpMira('dibujo', 'Decimos «cierra, que se entra el frío». En ciencias pasa otra cosa: lo que se mueve es el **calor**.', { dib: casa, v: { a: 0, c: 0, e: 0, r: '' }, alto: 192 }, [
            ['En una noche fría, la casa está a 20 °C y afuera hay 8.', {}],
            ['No existe una cosa llamada frío que camine. Frío es poca temperatura.', { r: 'frío: poca temperatura' }],
            ['Lo que ocurre es que sale calor de la casa hacia afuera.', { a: 1, r: 'sale calor' }],
            ['Si nada la calienta, sus partículas pierden energía y se agitan menos.', { c: 1, r: 'adentro se agitan menos' }],
            ['Dos bloques a igual temperatura, 15 y 15, no se pasan calor.', { e: 1, r: 'iguales: no pasa calor' }],
            ['Por sí solo, el calor nunca pasa de lo frío a lo caliente.', { r: 'solo de caliente a frío' }],
          ], 'No viaja el frío: viaja el calor, desde lo caliente, y solo si hay diferencia de temperatura.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [1, 2], paras: [['El frío del metal se sube por tu mano'], ['Tu mano le entrega calor a una baranda fría'], ['Entre dos bloques a 30 °C no pasa calor'], ['Un hielo le pasa calor a tu mano']], pista: 'Mira qué viaja, desde cuál sale y si hay diferencia de temperatura.' }, 'Sale calor de lo caliente, y con temperaturas iguales no pasa.')]],
        'Más difícil: igual temperatura, distinta energía': [['Paso a paso: contar el encuentro',
          xpMira('dibujo', 'Contar un paso de calor es responder tres cosas: **de dónde a dónde**, **qué le pasa** a cada uno y **hasta cuándo**.', { dib: huevo, v: { h: 85, a: 18, k: 0, r: '' }, alto: 202 }, [
            ['Un huevo recién cocido, a 85 °C, se mete en una taza de agua a 18.', {}],
            ['De dónde a dónde: del huevo, más caliente, hacia el agua.', { k: 1, r: 'del huevo al agua' }],
            ['Qué le pasa a cada uno: el huevo baja de temperatura y el agua sube.', { h: 58, a: 28, r: 'uno baja, el otro sube' }],
            ['Hasta cuándo: hasta que los dos marquen la misma temperatura.', { h: 36, a: 36, r: 'hasta quedar iguales' }],
            ['Ahí deja de pasar calor del uno al otro.', { k: 0, r: 'iguales: se detiene' }],
            ['No son cantidades iguales de lo mismo: el final no tiene que ser la mitad.', { r: '36 no es la mitad de camino' }],
          ], 'El calor va de lo caliente a lo frío, uno baja, el otro sube y se detiene cuando se igualan.'),
          xpHaz('casillas', 'Metes en un río a **16 °C** una botella de jugo a **28 °C** y la dejas un buen rato.', { filas: [{ tex: 'quién entrega calor', r: 'el jugo' }, { tex: 'su temperatura', r: 'baja' }, { tex: 'queda cerca de', r: '16 °C' }], fichas: ['el jugo', 'el río', 'baja', 'sube', '16 °C', '22 °C'], pista: 'Compara las temperaturas y piensa cuál de los dos es muchísimo más grande.' }, 'El jugo entrega calor y baja; el río es tan grande que casi no cambia: quedan cerca de 16 °C.')],
        ['Errores al hablar del calor',
          xpMira('dibujo', 'Antes del examen, mira **cuatro errores** muy comunes sobre calor y temperatura.', { dib: malBien([['el frío se mete', 'el calor sale'], ['manda el más grande', 'manda la temperatura'], ['calor = grados', 'calor: lo que pasa'], ['siempre la mitad', 'solo si son iguales']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
            ['Error 1: decir que el frío se mete en las cosas calientes.', { f1: 1 }],
            ['Error 2: creer que lo grande siempre le da calor a lo pequeño.', { f2: 1 }],
            ['Una chispa muy caliente le entrega calor a un balde tibio, no al revés.', {}],
            ['Error 3: confundir los grados de algo con la energía que pasa.', { f3: 1 }],
            ['Error 4: sacar la mitad cuando las cantidades de agua no son iguales.', { f4: 1 }],
          ], 'El calor sale de lo de mayor temperatura; no es lo mismo que los grados ni viaja ningún frío.'),
          xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 3], paras: [['Una vela le entrega calor al aire de la sala'], ['La nevera le manda frío a la comida'], ['Una piscina a 24 °C le pasa calor a una taza a 70 °C'], ['Una taza a 70 °C le pasa calor a una piscina a 24 °C']], pista: 'En cada frase mira quién tiene más temperatura y qué es lo que viaja.' }, 'El calor sale de la vela y de la taza, que son las más calientes.')]],
      },
      practica: {
        'Paso a paso: entre dos temperaturas': ['agita-particulas'],
        'Paso a paso: ordenar por agitación': ['ordena-agitacion'],
        'Paso a paso: hacia dónde pasa': ['flecha-calor'],
        'Paso a paso: la mitad del camino': ['temperatura-final'],
        'Paso a paso: el frío no viaja': ['toca-calor'],
        'Paso a paso: contar el encuentro': ['completa-solucion'],
        'Errores al hablar del calor': ['caza-error'],
      },
      cierre: 'A más temperatura, más agitación. El calor va de lo caliente a lo frío hasta igualar; con vasos iguales, quedan en la mitad.',
    });
  }
}
