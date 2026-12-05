// Lecciones muy detalladas del mundo «icf-cn-indaga» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Indagación Científica», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
// resuelto despacio antes de cada ejercicio y los ejercicios van entre un concepto y otro (`practica`). Ejemplos propios.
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
  // Una rampa con un carrito arriba. `alt` = alto en cm (10 a 30); `d` = lo que ya rodó por el piso, en píxeles.
  const rampa = (K, alt, d, y0 = 160) => {
    const top = y0 - alt * 2.4;
    return K.p([[20, y0], [20, top], [130, y0]], 'fa') + K.l(14, y0, 328, y0, 'lm') +
      (d > 1 ? VV.carro(130 + d, y0, { w: 34, tono: 'fg' }) : VV.carro(40, top + 0.18 * (y0 - top), { w: 30, tono: 'fg' }));
  };
  // Un clavo parado dentro de un vaso; `ox` manchas de óxido (0 a 3).
  const clavo = (K, x, y, ox) => K.r(x - 2, y, 4, 40, 'fM', 1) + K.r(x - 6, y - 4, 12, 4, 'fM', 1) +
    [0, 1, 2].slice(0, ox).map(i => K.c(x, y + 8 + i * 12, 4, 'fF')).join('');
  // Tarjetas apiladas a la derecha: [título, contenido]; v.k dice cuántas van.
  const pila = (K, lista, k, x, w, alto = 40, paso = 46, y0 = 14, marca = 0) => lista.map(([t, c], i) => {
    const y = y0 + i * paso;
    return K.r(x, y, w, alto, 'fc d', 8) + K.f(k - i, K.r(x, y, w, alto, marca > 0.5 ? 'fa' : 'fc', 8) + K.t(x + w / 2, y + 16, t, 's ta') + K.t(x + w / 2, y + 33, c, 's'));
  }).join('');

  // ================================================================================== 1 · preguntas, variables y control
  {
    // Dos balones soltados desde la misma altura.
    const rebote = (v, K) => {
      let h = VV.suelo(150) + K.c(80, 48, 13, 'fn d') + K.c(260, 48, 13, 'fn d');
      h += K.f(v.a, K.l(80, 62, 80, 112, 'lm d') + K.c(80, 126, 13, 'ff') + K.t(80, 174, 'balón blando', 's tf'));
      h += K.f(v.b, K.c(260, 70, 13, 'fo') + K.ar(284, 136, 284, 72, 'lo') + K.t(260, 174, 'balón inflado', 's to'));
      h += K.f(v.q, K.t(170, 20, '¿el aire cambia el rebote?', 'ta'));
      h += K.f(v.e, K.r(112, 88, 116, 28, 'fg', 8) + K.t(170, 107, 'experimento', ''));
      return h + K.t(170, 200, v.r || '', 's tg');
    };
    // Tres plántulas de lenteja: germinar, promedio y masa seca.
    const plantulas = (v, K) => {
      let h = K.r(30, 12, 280, 30, 'fc', 8) + K.t(170, 32, 'informe: pregunta, prueba y resultado', 's');
      h += VV.suelo(150);
      [[70, 32, '4 cm'], [170, 40, '5 cm'], [270, 72, '9 cm']].forEach(([x, alto, et], i) => {
        const a = alto * Math.min(1, v.g), tono = v.d > 0.5 ? 'fg' : 'fo';
        h += K.c(x, 146, 5, 'fG');
        h += K.f(v.g, K.l(x, 146, x, 146 - a, v.d > 0.5 ? 'lg gr' : 'lo gr') + K.c(x - 9, 146 - a, 7, tono) + K.c(x + 9, 146 - a, 7, tono));
        h += K.f(v.m, K.t(x, 146 - alto - 13, et, 's ta'));
        h += K.t(x, 173, `planta ${i + 1}`, 's tm');
      });
      return h + K.t(170, 192, v.u || '', 'ta') + K.t(170, 211, v.t || '', 's tg');
    };
    // La rampa: qué se cambia, qué se mide y qué queda igual.
    const papeles = (v, K) => {
      let h = rampa(K, v.h, v.d);
      h += K.f(v.c, K.t(170, 20, 'cambia: la altura (10, 20, 30 cm)', 's tf') + K.cota(10, 160 - v.h * 2.4, 10, 160, '', 'tf'));
      h += K.t(170, 44, v.p || '', 's tm');
      h += K.f(v.m, K.ar(134, 176, 134 + Math.max(4, v.d), 176, 'la') + K.t(220, 193, 'se mide: la distancia', 's ta'));
      return h + K.f(v.g, K.t(170, 214, 'igual: el carrito y el piso', 's to'));
    };
    // El informe de los clavos: cuatro partes.
    const partes = (v, K) => {
      let h = '';
      [[36, 'con sal', 3], [86, 'sin sal', 1]].forEach(([x, n, ox]) => {
        h += K.r(x - 21, 60, 42, 70, 'fa', 6) + clavo(K, x, 76, v.c > 0.5 ? ox : 0) + K.t(x, 150, n, 's');
      });
      return h + pila(K, [['pregunta', '¿la sal adelanta el óxido?'], ['hipótesis', 'con sal aparecerá antes'], ['resultado', 'día 2: 5 con sal, 1 sin sal'], ['conclusión', 'la sal adelantó el óxido']], v.k, 118, 214, 40, 46, 12, v.h);
    };
    // Tres oraciones de un informe y una frase falsa que choca con una de ellas.
    const desmentir = (v, K) => {
      let h = '';
      ['1. ocho aguacates: 4 en bolsa', '2. todos en la misma cocina', '3. al día 3: maduros los de bolsa'].forEach((s, i) => {
        const y = 10 + i * 40;
        h += K.r(20, y, 300, 32, 'fc d', 8) + K.f(v.k - i, K.r(20, y, 300, 32, R(v.t) === i + 1 ? 'fo' : 'fc', 8) + K.t(170, y + 21, s, 's'));
      });
      if (v.f) h += K.r(20, 150, 300, 48, 'ff', 8) + K.t(170, 170, 'frase falsa', 's tf') + K.t(170, 189, v.f, 's');
      return h + K.f(v.t, K.t(170, 140, 'la oración marcada la desmiente', 's to'));
    };
    // Tres escalones: lo dice, se deduce, no se sabe.
    const escalones = (v, K) => {
      let h = K.t(48, 24, 'altura', 's ta') + K.t(112, 24, 'rodó', 's ta');
      [['10 cm', '40 cm'], ['20 cm', '80 cm'], ['30 cm', '120 cm']].forEach(([a, b], i) => {
        const y = 34 + i * 34;
        h += K.r(16, y, 130, 28, i === 1 && v.a > 0.5 && v.b < 0.5 ? 'fo' : 'fc', 6) + K.f(v.t, K.t(48, y + 19, a, 's') + K.t(112, y + 19, b, 's'));
      });
      [['lo dice', 'desde 20: rodó 80', 'fo'], ['se deduce', 'más alto, más lejos', 'fa'], ['no se sabe', v.n || '¿y un carro pesado?', 'ff']].forEach(([n, ej, cls], i) => {
        const y = 12 + i * 62;
        h += K.r(164, y, 168, 52, 'fc d', 8) + K.f([v.a, v.b, v.c][i], K.r(164, y, 168, 52, cls, 8) + K.t(248, y + 21, n, '') + K.t(248, y + 41, ej, 's'));
      });
      return h;
    };
    // Una balanza para pesar datos.
    const balanza = (v, K) => {
      const yl = 74 + v.t, yr = 74 - v.t;
      let h = K.t(170, 18, 'conclusión: más aire, rebota más', 's ta') + K.p([[150, 160], [190, 160], [170, 74]], 'fa') + K.l(70, yl, 270, yr, 'la gr');
      h += K.l(70, yl, 70, yl + 22, 'lm') + K.l(270, yr, 270, yr + 22, 'lm') + K.l(20, yl + 52, 120, yl + 52, 'gr') + K.l(220, yr + 52, 320, yr + 52, 'gr');
      h += K.f(v.a, K.r(22, yl + 24, 96, 26, 'fo', 6) + K.t(70, yl + 41, '90 contra 50', 's'));
      h += K.f(v.b, K.r(218, yr + 24, 104, 26, 'ff', 6) + K.t(270, yr + 41, 'otro: al revés', 's'));
      h += K.t(70, 180, 'a favor', 's to') + K.t(270, 180, 'en contra', 's tf');
      h += K.f(v.c, K.r(76, 188, 188, 26, 'fc', 6) + K.t(170, 205, 'comprado un lunes: no pesa', 's tm'));
      return h + K.f(v.q, K.t(170, 38, 'si es cierto, ¿creo más o menos?', 's tg'));
    };
    // El plan de una prueba con tres pisos.
    const plan = (v, K) => {
      const piso = R(v.f);
      let h = K.p([[14, 130], [14, 80], [70, 130]], 'fa') + VV.carro(28, 94, { w: 24, tono: 'fg' });
      h += K.r(14, 130, 100, 14, ['fc', 'fg', 'ff'][piso] || 'fc', 3) + K.t(64, 164, ['baldosa', 'madera', 'tapete'][piso] || '', 's');
      h += K.t(170, 18, v.q ? '¿el piso cambia lo que rueda?' : '', 'ta');
      [['cambio', 'el piso'], ['mido', 'los cm que rueda'], ['dejo igual', 'carro, rampa y altura'], ['repito', '4 veces en cada piso']].forEach(([a, b], i) => {
        const y = 32 + i * 42;
        h += K.r(130, y, 202, 36, 'fc d', 8) + K.f(v.k - i, K.r(130, y, 202, 36, i === 3 ? 'fo' : 'fc', 8) + K.t(231, y + 15, a, 's ta') + K.t(231, y + 31, b, 's'));
      });
      return h + K.f(v.x, K.t(64, 188, '¿salió raro?', 's tf'));
    };

    xpDetalla('icf-cn-indaga-1', {
      antes: [
        ['Desde cero: observar, preguntar, probar',
          xpMira('dibujo', 'Empecemos por lo más simple: **observar**, hacerse una **pregunta** y buscar la forma de probarla.', { dib: rebote, v: { a: 0, b: 0, q: 0, e: 0, r: 'observar: mirar con atención' }, alto: 210 }, [
            ['Observar es mirar con atención algo que pasa.', {}],
            ['Valeria suelta un balón blando: casi no rebota.', { a: 1, r: 'rebota poco' }],
            ['Después suelta uno bien inflado: sube mucho más.', { b: 1, r: 'rebota mucho' }],
            ['De ahí sale una pregunta: ¿el aire del balón cambia cuánto rebota?', { q: 1, r: 'una pregunta' }],
            ['Preparar una prueba para responderla se llama hacer un experimento.', { e: 1, r: 'una prueba' }],
            ['El aire sería la causa; el rebote, el efecto: lo que pasa por esa causa.', { r: 'causa: aire. efecto: rebote' }],
          ], 'Se observa, se pregunta y se prueba: un experimento averigua si una causa produce un efecto.'),
          xpHaz('hoja', 'Santiago estudia un balón en el parque. Pon al margen qué es cada frase.', { modo: 'margen', rotulos: ['observación', 'pregunta', 'experimento'], meta: [2, 1, 0], paras: [['Lo suelto sobre pasto y sobre cemento desde 1 m y mido'], ['¿El tipo de suelo cambia el rebote?'], ['Noté que en el pasto el balón salta poco']], pista: 'Una frase cuenta algo que se vio, otra duda y otra describe una prueba.' }, 'Primero se nota algo, luego se pregunta y después se arma la prueba.')],
      ],
      luego: {
        'Desde cero: qué es investigar': [['Desde cero: palabras de un informe',
          xpMira('dibujo', 'Lo que se investiga se cuenta en un **informe**. Vas a leer palabras nuevas: vamos una por una.', { dib: plantulas, v: { g: 0, m: 0, d: 0, u: '', t: '' }, alto: 216 }, [
            ['Un informe cuenta qué se preguntó, qué se hizo y qué salió.', {}],
            ['Germinar es que la semilla brote. La planta recién nacida es una plántula.', { g: 1 }],
            ['Estas tres plántulas de lenteja miden 4, 5 y 9 centímetros.', { m: 1 }],
            ['El promedio resume las tres. Primero se suman: 4 más 5 más 9 son 18.', { u: '4 + 5 + 9 = 18' }],
            ['Luego se reparte entre cuántas son: 18 entre 3 son 6 centímetros.', { t: '18 ÷ 3 = 6 cm: el promedio' }],
            ['La masa seca es lo que pesa la planta después de quitarle toda el agua.', { d: 1, u: 'masa seca: sin el agua', t: '' }],
            ['Una variedad es otra clase de la misma planta, como otra clase de lenteja.', { t: 'otra variedad: otra clase' }],
          ], 'El promedio resume varias medidas: se suman y se reparte la suma entre cuántas son.'),
          xpHaz('casillas', 'Tres plántulas miden **7, 8 y 12** cm.', { filas: [{ tex: 'suma de las tres', r: '27 cm' }, { tex: 'promedio', r: '9 cm' }], fichas: ['27 cm', '9 cm', '12 cm', '3 cm', '8 cm'], pista: 'Primero junta las tres medidas; después reparte esa suma entre el número de plántulas.' }, '$7 + 8 + 12 = 27$ y $27 \\div 3 = 9$ cm.')]],
        'Los nombres de las variables': [['Paso a paso: repartir los papeles',
          xpMira('dibujo', 'Repartamos los **tres papeles** en un experimento nuevo: un carrito que baja por una **rampa**, una tabla inclinada.', { dib: papeles, v: { h: 20, c: 0, d: 0, m: 0, g: 0, p: '' }, alto: 224 }, [
            ['Nicolás pregunta: ¿la altura de la rampa cambia lo lejos que rueda un carro?', {}],
            ['Primero: ¿qué cambia él a propósito? La altura: 10, 20 y 30 centímetros.', { c: 1, h: 30 }],
            ['Segundo: ¿qué mide después de soltarlo? La distancia que rueda.', { d: 150, m: 1 }],
            ['También puede contar otro resultado: los segundos que tarda en parar.', { p: 'también se mide: los segundos' }],
            ['Tercero: ¿qué deja igual? El mismo carrito y el mismo piso.', { g: 1 }],
            ['Truco: lo que se escoge antes, se cambia; lo que se lee después, se mide.', { h: 10, d: 50 }],
          ], 'Se cambia a propósito una cosa; lo que resulta se mide; lo demás se deja igual.'),
          xpHaz('hoja', '¿El largo de las alas de un avión de papel cambia lo lejos que vuela? Pon cada papel.', { modo: 'margen', rotulos: ['la cambia', 'la mide', 'la deja igual'], meta: [2, 1, 0], paras: [['La clase de papel de los aviones'], ['Los metros que vuela cada avión'], ['El largo de las alas']], pista: 'Mira qué se quiere probar, qué se averigua al lanzar y qué no debe estorbar.' }, 'Las alas se cambian, los metros se miden y el papel queda igual.')]],
        'Una hipótesis se puede tumbar': [['Paso a paso: las partes del informe',
          xpMira('dibujo', 'Un informe tiene **cuatro partes** que no se deben confundir. Probemos con clavos de hierro que se **oxidan**.', { dib: partes, v: { k: 0, c: 0, h: 0 }, alto: 206 }, [
            ['Oxidarse es cubrirse de esa capa café que le sale al hierro.', {}],
            ['La pregunta abre el trabajo: todavía no afirma nada.', { k: 1 }],
            ['La hipótesis es lo que se espera. Se escribe antes de probar.', { k: 2 }],
            ['El resultado es lo que se vio y se contó: un dato.', { c: 1, k: 3 }],
            ['La conclusión se piensa al final, mirando los resultados.', { k: 4 }],
            ['Pistas: pregunta con signos, hipótesis en futuro, resultado con números.', { h: 1 }],
          ], 'La pregunta abre, la hipótesis predice, el resultado es lo medido y la conclusión lo interpreta.'),
          xpHaz('hoja', 'Otro informe, de un carrito y una rampa. Pon al margen qué parte es cada oración.', { modo: 'margen', rotulos: ['resultado', 'conclusión', 'hipótesis', 'pregunta'], meta: [0, 3, 1, 2], paras: [['Desde 30 cm el carrito rodó 150 cm'], ['¿La altura cambia lo que rueda?'], ['En esta prueba, más alto fue más lejos'], ['Si subo la rampa, rodará más']], pista: 'Una trae signos de pregunta, otra una medida, otra habla en futuro y otra resume lo visto.' }, 'Medida: resultado. Signos: pregunta. Resumen: conclusión. Futuro: hipótesis.')],
        ['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es mostrar que es falsa con algo que **sí está escrito** en el informe.', { dib: desmentir, v: { k: 0, f: '', t: 0 }, alto: 204 }, [
            ['Vamos a revisar un informe sobre aguacates, oración por oración.', {}],
            ['Primera: se guardaron 8 aguacates verdes, 4 de ellos en bolsa de papel.', { k: 1 }],
            ['Segunda y tercera: la cocina era la misma y los de bolsa maduraron antes.', { k: 3 }],
            ['Alguien afirma que estaban en cocinas distintas. ¿Será cierto?', { f: '«estaban en cocinas distintas»' }],
            ['Busca su tema, la cocina. La segunda dice que era la misma: desmentida.', { t: 2 }],
            ['Otra: «ninguno maduró». La desmiente la tercera, que habla de madurar.', { f: '«ningún aguacate maduró»', t: 3 }],
          ], 'Toma la palabra clave de la afirmación, busca la oración que habla de eso y mira si dice lo contrario.'),
          xpHaz('hoja', 'Frase falsa: «La rampa se cambió en cada lanzamiento». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El carrito se lanzó tres veces desde cada altura'], ['Siempre se usó la misma tabla como rampa'], ['Desde más alto, el carrito rodó más'], ['La distancia se midió con una cinta']], pista: 'La palabra clave es la rampa: busca la oración que habla de ella.' }, 'Si siempre se usó la misma tabla, la rampa no cambió.')]],
        'Más difícil: el grupo de control': [['Paso a paso: lo dice o se deduce',
          xpMira('dibujo', 'Con un informe, una afirmación puede estar en **tres escalones**. **Deducir** es sacar algo que no está escrito, uniendo datos.', { dib: escalones, v: { t: 0, a: 0, b: 0, c: 0, n: '' }, alto: 200 }, [
            ['Usemos la tabla de un carrito: altura de la rampa y lo que rodó.', {}],
            ['Desde 10, 20 y 30 centímetros rodó 40, 80 y 120 centímetros.', { t: 1 }],
            ['Lo dice: «desde 20 rodó 80». Está en la tabla tal cual.', { a: 1 }],
            ['Se deduce: «a más altura, más lejos». Nadie lo escribió, pero se ve.', { b: 1 }],
            ['Ni lo dice ni se deduce: «un carro pesado llega más lejos». El peso no se cambió.', { c: 1 }],
            ['Tampoco se sabe qué pasa desde 3 metros: nadie probó tan alto.', { n: '¿y desde 3 metros?' }],
          ], 'Lo dice: está escrito. Se deduce: sale de juntar datos. Lo que no se probó, no se sabe.'),
          xpHaz('hoja', 'Clavos, día 2: había óxido en **5** clavos con sal y en **1** sin sal. Pon el escalón de cada frase.', { modo: 'margen', rotulos: ['lo dice', 'se deduce', 'no se sabe'], meta: [2, 0, 1], paras: [['En agua caliente se oxidarían igual'], ['Un clavo sin sal ya tenía óxido'], ['Con sal hubo más clavos oxidados']], pista: 'Mira si está escrito, si sale de comparar los dos números o si nadie lo probó.' }, 'El agua caliente no se probó; el clavo sin sal está escrito; «más con sal» sale de comparar.')],
        ['Paso a paso: pesar cada dato',
          xpMira('dibujo', 'Una conclusión se pone a prueba **pesando datos**, como en una balanza: unos la apoyan, otros la debilitan y otros no cuentan.', { dib: balanza, v: { t: 0, a: 0, b: 0, c: 0, q: 0 }, alto: 218 }, [
            ['La conclusión que vamos a pesar es: con más aire, el balón rebota más.', {}],
            ['Con más aire subió 90 cm y con menos, 50. Apoya: pesa a favor.', { a: 1, t: 16 }],
            ['Otro balón con más aire rebotó menos. Debilita: pesa en contra.', { b: 1, t: 4 }],
            ['El balón se compró un lunes. No habla del aire ni del rebote: no pesa.', { c: 1 }],
            ['Truco: imagina que el dato es cierto. ¿Crees más, menos o igual?', { q: 1 }],
          ], 'Apoya si te hace creer más, debilita si te hace creer menos y no pesa si no cambia nada.'),
          xpHaz('hoja', 'Conclusión: «la sal hace que el hierro se oxide antes». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['apoya', 'debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El informe se escribió a lápiz'], ['En otros 20 clavos, los de sal fueron primero'], ['Con otro hierro, la sal no adelantó nada']], pista: 'Supón que cada dato es cierto y mira si la conclusión queda más firme o más débil.' }, 'El lápiz no importa; los 20 clavos apoyan; el otro hierro debilita.')],
        ['Paso a paso: diseñar y repetir',
          xpMira('dibujo', '**Diseñar** es decidir el plan **antes** de empezar. Armemos uno para saber si el **piso** cambia lo que rueda un carrito.', { dib: plan, v: { f: 0, k: 0, q: 0, x: 0 }, alto: 200 }, [
            ['La pregunta: ¿el piso cambia lo que rueda el carrito?', { q: 1 }],
            ['Cambio el piso, baldosa, madera o tapete, y mido los centímetros.', { k: 2, f: 1 }],
            ['Dejo igual el carrito, la rampa y la altura desde donde lo suelto.', { k: 3, f: 2 }],
            ['Una sola prueba puede salir rara: un empujón sin querer la daña.', { x: 1 }],
            ['Por eso en cada piso se prueba 4 veces y se saca el promedio.', { k: 4, x: 0 }],
            ['Si algo más cambiara entre pisos, no sabrías a qué se debe la diferencia.', { f: 0 }],
            ['Disolverse es deshacerse en el agua hasta no verse, como el azúcar en el tinto.', {}],
          ], 'El plan: una cosa que cambio, una que mido, las demás iguales y cada prueba repetida.'),
          xpHaz('casillas', '¿Un paracaídas de juguete más **grande** tarda más en caer? Arma el plan.', { filas: [{ tex: 'lo que cambio', r: 'el tamaño' }, { tex: 'lo que mido', r: 'el tiempo' }, { tex: 'lo que dejo igual', r: 'la altura' }], fichas: ['el tamaño', 'el tiempo', 'la altura', 'mi opinión', 'el gusto'], pista: 'Una cosa la escoges distinta, otra la lees en el reloj y otra no debe estorbar.' }, 'Cambia el tamaño, se mide el tiempo y todos caen desde la misma altura.')],
        ['Errores al armar experimentos',
          xpMira('dibujo', 'Antes del examen, mira **tres errores** que dañan un experimento. Búscalos paso por paso.', { dib: malBien([['cambiar piso y altura', 'cambiar solo el piso'], ['solo con bolsa', 'con bolsa y sin ella'], ['medir una sola vez', 'repetir y promediar']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Error 1: cambiar dos cosas a la vez, como el piso y también la altura.', { f1: 1 }],
            ['Así no se sabe cuál de las dos movió el resultado.', {}],
            ['Error 2: no tener con qué comparar, como guardar todo en bolsa.', { f2: 1 }],
            ['Error 3: medir una sola vez y creerle sin revisar.', { f3: 1 }],
            ['Para cazarlos, mira en cada paso en qué se diferencian los grupos.', {}],
          ], 'Entre los grupos solo puede ser distinto lo que se prueba; además hay que comparar y repetir.'),
          xpHaz('hoja', '¿La bolsa de papel madura antes el aguacate? Toca el paso que **daña** la prueba.', { modo: 'toca', meta: [2], paras: [['Compra 6 aguacates verdes el mismo día'], ['Mete 3 en bolsa de papel y deja 3 afuera'], ['Pone la bolsa junto a la estufa y los otros en la nevera'], ['Cada día anota cuáles están blandos']], pista: 'Busca el paso donde los dos grupos dejan de ser iguales en algo que no es la bolsa.' }, 'El lugar también cambiaría: no se sabría si fue la bolsa o el calor.')]],
      },
      practica: {
        'Cambiar una sola cosa': ['indaga-macetas-justas'],
        'Paso a paso: repartir los papeles': ['indaga-vasos-pastilla'],
        'Más difícil: el grupo de control': ['indaga-reparte-grupos'],
        'Paso a paso: lo dice o se deduce': ['indaga-zona-probada'],
        'Paso a paso: pesar cada dato': ['indaga-dato-debilita'],
        'Paso a paso: diseñar y repetir': ['completa-solucion'],
        'Errores al armar experimentos': ['caza-error'],
      },
      cierre: 'Pregunta e hipótesis antes de medir; cambia una sola cosa, compara, repite y concluye solo lo que los datos muestran.',
    });
  }

  // ============================================================================================= 2 · datos y conclusiones
  {
    // Tres baldes que se llenan con una llave.
    const baldes = (v, K) => {
      const llave = R(v.m);
      let h = K.t(170, 20, llave ? 'cambio cuánto abro la llave' : 'cambio el color del balde', 'ta');
      [[60, v.a, v.x, 'ff'], [170, v.b, v.y, 'fa'], [280, v.c, v.z, 'fo']].forEach(([x, t, et, cls], i) => {
        h += K.p([[x - 34, 64], [x + 34, 64], [x + 26, 130], [x - 26, 130]], llave ? 'fc' : cls) + K.r(x - 24, 96, 48, 32, 'fa', 3);
        if (llave) h += K.r(x - 3 - i * 2, 34, 6 + i * 4, 30, 'fa', 2);
        h += K.t(x, 150, et, 's') + K.t(x, 172, t, 'b ta');
      });
      return h + K.t(170, 200, v.r || '', 's to');
    };
    // Bloques: una base de 3 y sus múltiplos.
    const veces = (v, K) => {
      let h = K.t(170, 18, v.r || '', 'ta') + K.l(20, 162, 320, 162, 'lm');
      [3, 6, 9, 12].forEach((n, i) => {
        const x = 56 + i * 76;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(x - 20, 152 - j * 9, 40, 8, i ? 'fg' : 'fa', 2);
        h += K.f(v.n - i, g + K.t(x, 180, n, '') + (i ? K.t(x, 152 - n * 9 + 2, `× ${i + 1}`, 's tg') : ''));
      });
      return h;
    };
    // Reloj de arena y sus dos series de datos.
    const arena = (v, K) => {
      const arenas = ['fG', 'fF', 'fo'][R(v.c)] || 'fG';
      let h = K.p([[28, 34], [86, 34], [57, 90]], 'fc') + K.p([[57, 90], [86, 146], [28, 146]], 'fc') + K.p([[40, 56], [74, 56], [57, 88]], arenas) + K.p([[57, 118], [74, 144], [40, 144]], arenas);
      [[v.a, 12, 'serie 1: color de la arena', 'amarilla, roja y verde', '30, 30 y 30 s'], [v.b, 90, 'serie 2: gramos de arena', '50, 100 y 150 g', '15, 30 y 45 s']].forEach(([f, y, t, d, r]) => {
        h += K.r(108, y, 226, 66, 'fc d', 8) + K.f(f, K.r(108, y, 226, 66, 'fc', 8) + K.t(221, y + 18, t, 's ta') + K.t(221, y + 38, d, 's') + K.t(221, y + 57, r, 's tg'));
      });
      return h + K.t(170, 180, v.t || '', 's to') + K.t(170, 200, v.u || '', 's to');
    };
    // Tres columnas: antes de medir, al medir y después.
    const momentos = (v, K) => {
      let h = K.ar(14, 28, 326, 28, 'lm');
      [['antes de medir', v.a, ['la gruesa', 'tardará', 'más'], 'hipótesis', 'fg'], ['al medir', v.b, ['fina: 28 s', 'gruesa:', '41 s'], 'dato', 'fa'], ['después', v.c, ['el grosor', 'cambia el', 'tiempo'], 'conclusión', 'fo']].forEach(([t, f, l, n, cls], i) => {
        const x = 62 + i * 108;
        h += K.t(x, 18, t, 's tm') + K.r(x - 50, 42, 100, 78, 'fc d', 8);
        h += K.f(f, K.r(x - 50, 42, 100, 78, cls, 8) + l.map((s, j) => K.t(x, 63 + j * 21, s, 's')).join('') + K.t(x, 142, n, ''));
      });
      return h + K.f(v.p, K.t(170, 172, '«tardará», futuro: es hipótesis', 's tg'));
    };
    // La sombra de un palo a lo largo del día y los cinco pasos.
    const sombra = (v, K) => {
      let h = K.l(8, 146, 172, 146, 'lm') + K.c(v.x, 28 + Math.abs(v.x - 95) * 0.35, 13, 'fG') + K.r(92, 84, 6, 62, 'fa', 2);
      h += K.l(95, 149, 95 + v.l, 149, 'lg gr') + K.t(90, 172, v.t || '', 's tg');
      ['1. pregunta', '2. hipótesis', '3. diseño', '4. medir', '5. concluir'].forEach((s, i) => {
        const y = 10 + i * 34;
        h += K.r(190, y, 140, 28, 'fc d', 8) + K.f(v.k - i, K.r(190, y, 140, 28, R(v.k) === i + 1 ? 'fa' : 'fc', 8) + K.t(260, y + 19, s, 's'));
      });
      return h;
    };
    // «Nada influye» frente a tres relojes.
    const tumbar = (v, K) => {
      let h = K.r(8, 12, 164, 38, 'fc', 14) + K.t(90, 36, '«nada influye»', '') + K.f(v.o, K.l(20, 18, 160, 44, 'lf gr'));
      [[v.x, 'repite: «casi igual»', 'ff'], [v.y, 'un dato: «50 g, 15 s»', 'ff'], [v.z, 'la tumba: «sube»', 'fo']].forEach(([f, s, cls], i) => {
        const y = 64 + i * 36;
        h += K.f(f, K.r(8, y, 164, 30, cls, 8) + K.t(90, y + 20, s, 's'));
      });
      h += K.l(188, 150, 330, 150, 'lm');
      [['50 g', 15], ['100 g', 30], ['150 g', 45]].forEach(([g, s], i) => {
        const x = 210 + i * 50, alto = s * 2 * v.a;
        h += K.r(x - 16, 150 - alto, 32, alto, 'fg', 3) + K.t(x, 168, g, 's') + K.f(v.a, K.t(x, 142 - alto, `${s} s`, 's ta'));
      });
      return h;
    };
    // Dos pares de relojes: cuántas cosas cambian.
    const pares = (v, K) => {
      let h = '';
      [[6, 'par A', v.a, [['fina', 'gruesa', 1], ['100 g', '100 g', 0], ['chico', 'chico', 0]], '1 diferencia: sirve'], [174, 'par B', v.b, [['gruesa', 'fina', 1], ['100 g', '100 g', 0], ['grande', 'chico', 1]], '2 diferencias: no']].forEach(([x, t, f, filas, fin], i) => {
        h += K.r(x, 6, 160, 112, 'fc d', 10) + K.t(x + 80, 24, t, 'ta');
        ['arena', 'cantidad', 'hueco'].forEach((n, j) => {
          const y = 50 + j * 26, [a, b, d] = filas[j];
          h += K.f(f, (v.c > 0.5 && d ? K.r(x + 58, y - 16, 98, 23, i ? 'ff' : 'fo', 6) : '') + K.t(x + 6, y, n, 's tm', 'start') + K.t(x + 82, y, a, 's') + K.t(x + 130, y, b, 's'));
        });
        h += K.f(v.c, K.t(x + 80, 138, fin, i ? 's tf' : 's to'));
      });
      return h + K.t(170, 162, v.r || '', 's ta');
    };
    // Un tanque que se llena a ritmo parejo.
    const tanque = (v, K) => {
      const alto = v.l / 55 * 130;
      let h = K.r(20, 20, 80, 130, 'fc', 6) + K.r(22, 150 - alto, 76, alto, 'fa', 3) + K.t(60, 170, `${R(v.l)} L`, 'ta');
      h += K.f(v.o, K.l(14, 20, 106, 20, 'lf gr') + K.t(60, 14, 'cabe 55 L', 's tf'));
      ['0 min: 15 L', '1 min: 19 L', '2 min: 23 L', '3 min: 27 L'].forEach((s, i) => { h += K.f(v.k - i, K.t(150, 36 + i * 22, s, 's', 'start')); });
      return h + K.t(220, 134, v.r || '', 's ta') + K.t(220, 156, v.s || '', 's tg') + K.t(220, 178, v.u || '', 's to');
    };
    // Una máquina que llena botellas: tiempo proporcional.
    const botellas = (v, K) => {
      let h = '';
      [3, 6, 9, 15].forEach((n, i) => {
        const y = 14 + i * 30;
        let g = '';
        for (let j = 0; j < n; j++) g += K.r(16 + j * 13, y + 5, 9, 18, 'fa', 3) + K.r(18 + j * 13, y, 5, 6, 'fa', 1);
        h += K.f(v.k - i, g + K.t(326, y + 18, `${n * 2} s`, i === 3 ? 'tg' : 'ta', 'end') + (n < 15 ? K.t(240, y + 18, `${n} botellas`, 's tm') : K.t(240, y + 18, '15', 's tm')));
      });
      return h + K.t(170, 150, v.r || '', 's ta') + K.t(170, 174, v.q || '', 's to');
    };

    xpDetalla('icf-cn-indaga-2', {
      antes: [
        ['Desde cero: ¿influye o no influye?',
          xpMira('dibujo', 'Una **variable** es algo que puede **cambiar**: un color, un largo, un tiempo. Se dice que **influye** si al moverla cambia el resultado.', { dib: baldes, v: { m: 0, a: '', b: '', c: '', x: 'rojo', y: 'azul', z: 'verde', r: '' }, alto: 208 }, [
            ['Vamos a cronometrar cuánto tarda en llenarse un balde.', {}],
            ['Primero cambio solo el color. Tarda 40, 40 y 40 segundos.', { a: '40 s', b: '40 s', c: '40 s' }],
            ['El tiempo quedó igual: el color no influye en el llenado.', { r: 'el color no influye' }],
            ['Ahora abro más la llave cada vez: 40, 30 y 20 segundos.', { m: 1, x: 'poco', y: 'medio', z: 'mucho', b: '30 s', c: '20 s', r: '' }],
            ['El tiempo bajó cada vez: abrir la llave sí influye. El tiempo disminuye.', { r: 'abrir más: el tiempo disminuye' }],
            ['Si el resultado creciera cada vez, se diría que aumenta.', { r: 'si creciera: aumenta' }],
          ], 'Influye si el resultado cambia cuando mueves la variable; si queda igual, no influye.'),
          xpHaz('casillas', 'Cada lista es un resultado mientras una variable iba **subiendo**. ¿Qué le pasó?', { filas: [{ tex: '7, 7 y 7', r: 'no cambia' }, { tex: '12, 15 y 19', r: 'aumenta' }, { tex: '50, 41 y 33', r: 'disminuye' }], fichas: ['no cambia', 'aumenta', 'disminuye', 'se duplica'], pista: 'Lee cada lista de izquierda a derecha: ¿los números suben, bajan o siguen iguales?' }, 'Iguales: no cambia. Cada vez más: aumenta. Cada vez menos: disminuye.')],
      ],
      luego: {
        'Desde cero: qué es un dato': [['Desde cero: doble, triple y cuádruple',
          xpMira('dibujo', 'Para comparar dos datos también se pregunta **cuántas veces** creció uno. Hay palabras para eso.', { dib: veces, v: { n: 1, r: '¿cuántas veces creció?' }, alto: 190 }, [
            ['No basta decir que creció: a veces importa cuántas veces.', {}],
            ['Partimos de un dato base: una torre de 3 bloques.', { r: 'base: 3' }],
            ['Duplicar es multiplicar por 2: de 3 se pasa a 6.', { n: 2, r: 'duplicar: 3 × 2 = 6' }],
            ['Triplicar es multiplicar por 3: de 3 se pasa a 9.', { n: 3, r: 'triplicar: 3 × 3 = 9' }],
            ['Cuadruplicar es multiplicar por 4: de 3 se pasa a 12.', { n: 4, r: 'cuadruplicar: 3 × 4 = 12' }],
            ['Para saber las veces, divide el nuevo entre el viejo: 12 entre 3 son 4.', { r: '12 ÷ 3 = 4 veces' }],
          ], 'Duplicar: por 2. Triplicar: por 3. Cuadruplicar: por 4. Las veces = dato nuevo ÷ dato viejo.'),
          xpHaz('casillas', 'Compara el número nuevo con el viejo y pon qué le pasó.', { filas: [{ tex: 'de $6$ a $12$', r: 'se duplicó' }, { tex: 'de $5$ a $15$', r: 'se triplicó' }, { tex: 'de $2$ a $8$', r: 'se cuadruplicó' }], fichas: ['se duplicó', 'se triplicó', 'se cuadruplicó', 'sumó 6'], pista: 'Divide el segundo número entre el primero y mira cuántas veces salió.' }, '$12 \\div 6 = 2$, $15 \\div 5 = 3$ y $8 \\div 2 = 4$.')]],
        'Leer la tendencia': [['Paso a paso: leer dos series',
          xpMira('dibujo', 'Una **serie** es un grupo de pruebas donde se mueve **una sola variable**. Mira un **reloj de arena** casero.', { dib: arena, v: { a: 0, b: 0, c: 0, t: '', u: '' }, alto: 208 }, [
            ['La arena cae por un hueco y se cronometra cuánto tarda.', {}],
            ['Serie 1: se cambia el color. Tarda 30, 30 y 30 segundos.', { a: 1, c: 1 }],
            ['Conclusión 1: al cambiar el color, el tiempo no cambia.', { t: 'otro color: el tiempo no cambia', c: 2 }],
            ['Serie 2: se echan 50, 100 y 150 g. Tarda 15, 30 y 45 segundos.', { b: 1, c: 0 }],
            ['Conclusión 2: al echar más arena, el tiempo aumenta.', { u: 'más arena: el tiempo aumenta' }],
            ['De 50 a 150 g es el triple, y de 15 a 45 s también. Haz las dos cuentas.', { t: '150 ÷ 50 = 3', u: '45 ÷ 15 = 3' }],
          ], 'Lee cada serie por separado y, para decir cuántas veces creció algo, haz su propia división.'),
          xpHaz('casillas', 'En una olla, **200, 400 y 600** mL de agua tardan **4, 6 y 8** minutos en hervir.', { filas: [{ tex: 'agua: de 200 a 600', r: '× 3' }, { tex: 'tiempo: de 4 a 8', r: '× 2' }, { tex: 'con más agua, el tiempo', r: 'aumenta' }], fichas: ['× 3', '× 2', 'aumenta', '× 4', 'no cambia'], pista: 'Divide cada dato final entre el inicial: el agua por un lado y el tiempo por el otro.' }, '$600 \\div 200 = 3$ y $8 \\div 4 = 2$: el tiempo aumenta, pero no igual que el agua.')]],
        'Qué se puede concluir': [['Paso a paso: dato, hipótesis, conclusión',
          xpMira('dibujo', 'En un informe hay tres clases de oración. Se distinguen preguntando **cuándo** se pudo decir cada una.', { dib: momentos, v: { a: 0, b: 0, c: 0, p: 0 }, alto: 184 }, [
            ['Ahora se compara arena fina con arena gruesa en el mismo reloj.', {}],
            ['Antes de medir: «la gruesa tardará más». Es una hipótesis.', { a: 1 }],
            ['Al medir: «la fina tardó 28 s y la gruesa 41». Son datos.', { b: 1 }],
            ['Después: «el grosor del grano cambia el tiempo». Es una conclusión.', { c: 1 }],
            ['Palabras como «tardará» o «debería» delatan una hipótesis.', { p: 1 }],
            ['Un número leído en un aparato es dato; la idea que junta datos, conclusión.', {}],
          ], 'Antes de medir: hipótesis. Lo leído en el aparato: dato. La idea que junta los datos: conclusión.'),
          xpHaz('hoja', 'Se estudia la sombra de un palo. Pon qué clase de oración es cada una.', { modo: 'margen', rotulos: ['dato', 'hipótesis', 'conclusión'], meta: [1, 2, 0], paras: [['Al mediodía la sombra debería ser más corta'], ['En general, la hora cambia el largo de la sombra'], ['A las 12 la sombra midió 20 cm']], pista: 'Mira cuál se dijo antes de medir, cuál trae una medida y cuál resume todo.' }, '«Debería» es hipótesis; la idea general es conclusión; los 20 cm son un dato.')],
        ['Paso a paso: el orden del método',
          xpMira('dibujo', 'Una investigación sigue un **orden**, llamado **método**: cada paso necesita lo que dejó el anterior.', { dib: sombra, v: { k: 0, x: 45, l: 55, t: '' }, alto: 184 }, [
            ['El tema de hoy: la sombra que hace un palo clavado en el patio.', {}],
            ['Uno, la pregunta: ¿la hora cambia el largo de la sombra?', { k: 1 }],
            ['Dos, la hipótesis: al mediodía la sombra será más corta.', { k: 2, x: 95, l: 8 }],
            ['Tres, el diseño: el mismo palo, en el mismo sitio, a varias horas.', { k: 3 }],
            ['Cuatro, medir: se anota la sombra por la mañana, al mediodía y de tarde.', { k: 4, x: 45, l: 55, t: '9 a. m.' }],
            ['Cinco, concluir: se comparan las medidas y se responde la pregunta.', { k: 5, x: 145, l: -50, t: '3 p. m.' }],
          ], 'Preguntar, suponer, diseñar, medir y concluir: no se puede medir sin saber antes qué se cambia.'),
          xpHaz('hoja', 'Estudio: ¿el piso cambia el rebote de una pelota? Pon el **orden** de cada acción.', { modo: 'margen', rotulos: ['1.º', '2.º', '3.º', '4.º'], meta: [2, 0, 3, 1], paras: [['Soltar la pelota en cada piso y medir'], ['Preguntarse si el piso cambia el rebote'], ['Comparar las alturas y responder'], ['Decidir que siempre se suelta desde 1 m']], pista: 'Piensa qué necesitas tener antes de poder medir y antes de poder comparar.' }, 'Preguntar, diseñar la prueba, medir y comparar para responder.')],
        ['Paso a paso: responder «nada influye»',
          xpMira('dibujo', 'A veces alguien concluye que **nada influye**. Para mostrarle que se equivoca, hay que escoger bien la frase.', { dib: tumbar, v: { a: 0, x: 0, y: 0, z: 0, o: 0 }, alto: 178 }, [
            ['Mateo mira el reloj de arena y dice: «aquí nada influye».', {}],
            ['Miremos los datos: con 50, 100 y 150 g tardó 15, 30 y 45 s.', { a: 1 }],
            ['Repetir lo que dijo Mateo no sirve: eso no lo desmiente.', { x: 1 }],
            ['Un dato suelto, «con 50 g tardó 15 s», no compara nada: tampoco lo desmiente.', { y: 1 }],
            ['Lo tumba un cambio claro: «con más arena, siempre tardó más».', { z: 1 }],
            ['Basta una variable que cambie el resultado siempre hacia el mismo lado.', { o: 1 }],
          ], 'Para tumbar «nada influye», muestra una variable que cambie el resultado siempre en el mismo sentido.'),
          xpHaz('hoja', 'Juan dice: «el sol no cambia nada al secar ropa». Toca la frase que lo **desmiente**.', { modo: 'toca', meta: [2], paras: [['Juan está seguro de que el sol no cambia nada'], ['Toda la ropa se lavó con el mismo jabón'], ['Los cuatro días, la ropa al sol secó antes que a la sombra'], ['Toda la ropa tendida era de algodón']], pista: 'Busca la frase donde, al cambiar el sol, el resultado cambia.' }, 'Al sol siempre secó antes: el sol sí influye.')]],
        'Repetir y medir bien': [['Paso a paso: una prueba que aísla',
          xpMira('dibujo', '**Aislar** una variable es lograr que sea **la única** que cambia entre las pruebas que comparas.', { dib: pares, v: { a: 0, b: 0, c: 0, r: '' }, alto: 170 }, [
            ['Quiero probar solamente si el grosor de la arena cambia el tiempo.', {}],
            ['Par A: igual cantidad e igual hueco; una arena fina y otra gruesa.', { a: 1 }],
            ['Par B: arena gruesa por un hueco grande y fina por uno chico.', { b: 1 }],
            ['Cuenta las diferencias de cada par: en A hay una; en B hay dos.', { c: 1 }],
            ['En B, si cambia el tiempo, no se sabe si fue la arena o el hueco.', { r: 'B mezcla dos variables' }],
          ], 'Una prueba sirve para estudiar una variable solo si esa es la única distinta.'),
          xpHaz('hoja', 'Quieres probar solo la **hora** en el largo de una sombra. Toca las **dos** pruebas que sirven.', { modo: 'toca', meta: [0, 2], paras: [['Mismo palo y mismo patio, a las 8 y a las 11'], ['Palo largo a las 8 y palo corto a las 12'], ['Un palo en un solo sitio, a cuatro horas distintas'], ['A las 9 en el patio y a las 4 sobre un techo inclinado']], pista: 'En cada prueba cuenta qué cambia además de la hora.' }, 'Sirven las que dejan igual el palo y el sitio, y solo cambian la hora.')]],
        'Más difícil: ir juntos no es causar': [['Paso a paso: predecir a ritmo parejo',
          xpMira('dibujo', '**Predecir** es calcular un dato que aún no se mide. Sirve si el cambio es **constante**: lo mismo cada vez.', { dib: tanque, v: { l: 15, k: 0, o: 0, r: '', s: '', u: '' }, alto: 188 }, [
            ['Un tanque tenía 15 litros cuando abrieron la llave.', {}],
            ['En los minutos 0, 1, 2 y 3 tenía 15, 19, 23 y 27 litros.', { k: 4, l: 27 }],
            ['Restas: sube 4, 4 y 4. Es constante; si fuera irregular, sería variable.', { r: 'sube 4 L cada minuto' }],
            ['Minuto 6: al comienzo súmale 6 veces 4. Primero 6 por 4, que es 24.', { s: '6 × 4 = 24', r: '¿y en el minuto 6?' }],
            ['Después 15 más 24: en el minuto 6 habrá 39 litros.', { l: 39, s: '15 + 24 = 39 L' }],
            ['El ritmo tiene límite: con 55 litros se llena y no sube más.', { o: 1, l: 55, r: 'tope: 55 L', s: '' }],
            ['En la estufa pasa igual: junto al mar, el agua hierve cerca de 100 °C y no se calienta más.', { r: 'el agua hierve', s: 'cerca de 100 °C', u: 'y ahí se queda' }],
          ], 'Ritmo parejo: al dato inicial súmale minutos × cambio por minuto. Y mira hasta dónde puede seguir.'),
          xpHaz('casillas', 'Una vela mide **18 cm** al encenderla y pierde **2 cm** cada hora.', { filas: [{ tex: 'altura a las 4 horas', r: '10 cm' }, { tex: 'se acaba a las', r: '9 horas' }], fichas: ['10 cm', '9 horas', '8 cm', '26 cm', '18 horas'], pista: 'Calcula cuánto pierde en 4 horas y réstalo. Para el final, mira cuántas veces caben 2 en 18.' }, 'En 4 horas pierde $4 \\times 2 = 8$ cm y quedan $18 - 8 = 10$. Dura $18 \\div 2 = 9$ horas.')],
        ['Paso a paso: ¿es proporcional?',
          xpMira('dibujo', 'Ya viste la relación **directa**: si una cantidad se **duplica**, la otra también. A eso se le llama ser **proporcional**.', { dib: botellas, v: { k: 0, r: '', q: '' }, alto: 186 }, [
            ['Una máquina llena botellas. Medimos cuántos segundos tarda.', { r: 'botellas y segundos' }],
            ['Llena 3 botellas en 6 s, 6 en 12 s y 9 en 18 s.', { k: 3 }],
            ['Doble de botellas, doble de tiempo: siempre son 2 s por botella.', { r: 'siempre 2 s por botella' }],
            ['Para 15 botellas: 15 es 5 veces 3, así que son 5 veces 6 s: 30 s.', { k: 4, r: '15 = 5 × 3, y 5 × 6 = 30 s' }],
            ['No sumes de a ojo: de 9 a 15 hay 6 botellas más, que piden 12 s más.', { q: '18 + 12 = 30 s' }],
            ['El tanque no era así: a los 3 min tenía 27 L y a los 6, 39 L, no el doble.', { r: 'el tanque no es proporcional' }],
          ], 'Si es proporcional, halla cuántas veces creció una cantidad y multiplica la otra por lo mismo.'),
          xpHaz('casillas', 'Una llave da **5 L en 2 minutos**, de forma proporcional.', { filas: [{ tex: 'tiempo para 20 L', r: '8 min' }, { tex: 'litros en 6 min', r: '15 L' }], fichas: ['8 min', '15 L', '17 min', '9 L', '24 min'], pista: 'Mira cuántas veces creció el dato que te dan y haz crecer el otro igual.' }, '20 L son 4 veces 5: $4 \\times 2 = 8$ min. 6 min son 3 veces 2: $3 \\times 5 = 15$ L.')],
        ['Errores al sacar conclusiones',
          xpMira('dibujo', 'Antes del examen, **tres errores** que se repiten al calcular y al concluir.', { dib: malBien([['8 cuadernos: 12 000', '4 × 6 000 = 24 000'], ['el tanque no se llena', 'vale hasta llenarse'], ['siempre pasa así', 'pasó en lo medido']]), v: { f1: 0, f2: 0, f3: 0 }, alto: 158 }, [
            ['Dos cuadernos valen 6 000 pesos. ¿Cuánto valen 8?', {}],
            ['Error 1: sumar 6 000 una sola vez más y decir 12 000, sin mirar cuántas veces creció.', { f1: 1 }],
            ['8 es 4 veces 2: se paga 4 veces 6 000, o sea 24 000.', {}],
            ['Error 2: alargar una tendencia sin límite, como un tanque sin fondo.', { f2: 1 }],
            ['Error 3: decir «siempre» cuando solo se midieron unos casos.', { f3: 1 }],
          ], 'Revisa cuántas veces creció, hasta dónde vale la tendencia y qué se midió de verdad.'),
          xpHaz('hoja', 'Una impresora sacó **10** hojas en 30 s y **30** hojas en 90 s. Toca las **dos** conclusiones bien hechas.', { modo: 'toca', meta: [0, 2], paras: [['Para 20 hojas gastaría unos 60 s'], ['Dentro de diez años seguirá igual de rápida'], ['En lo medido, gastó 3 s por hoja'], ['Es rápida porque es nueva']], pista: 'Descarta lo que habla del futuro lejano o de una causa que nadie probó.' }, 'Son 3 s por hoja y $20 \\times 3 = 60$ s; los años y la causa no se midieron.')]],
      },
      practica: {
        'Desde cero: ¿influye o no influye?': ['indaga-barras-dicen'],
        'Paso a paso: leer dos series': ['indaga-pendulo-doble'],
        'Paso a paso: una prueba que aísla': ['indaga-secado-aisla'],
        'Más difícil: ir juntos no es causar': ['indaga-calor-detras'],
        'Paso a paso: predecir a ritmo parejo': ['indaga-carro-cuerda'],
        'Paso a paso: ¿es proporcional?': ['completa-solucion'],
        'Errores al sacar conclusiones': ['caza-error'],
      },
      cierre: 'Lee cada serie, compara cuántas veces cambió, concluye solo lo medido y revisa hasta dónde vale la tendencia.',
    });
  }
}
