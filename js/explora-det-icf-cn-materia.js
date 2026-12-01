// Lecciones muy detalladas del mundo «icf-cn-materia» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Materia y Mezclas», para quien casi no sabe nada: cada palabra se explica antes de usarse, hay un ejemplo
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
  // Renglones con una tarjeta de color: cada uno aparece con v[clave]. filas: [clave, texto, color, segundo renglón?].
  const renglones = (filas, o = {}) => (v, K) => {
    const paso = o.paso || 34, alto = paso - 6, y0 = o.y || 8;
    let h = '';
    filas.forEach(([k, s, f, s2], i) => {
      const y = y0 + i * paso;
      h += K.r(14, y, 312, alto, 'fc d', 8);
      h += K.f(v[k], K.r(14, y, 312, alto, f || 'fa', 8) + (s2 ? K.t(170, y + alto / 2 - 3, s, 's') + K.t(170, y + alto / 2 + 12, s2, 's') : K.t(170, y + alto / 2 + 4, s, 's')));
    });
    return h;
  };
  // Un vaso: borde, líquido, puntos disueltos y granos en el fondo.
  const vaso = (K, x, y, w, h, nivel = 0.7, puntos = 0, fondo = 0, tono = 'fa') => {
    const yl = y + h * (1 - nivel);
    let s = K.r(x, y, w, h, 'fn', 6) + K.r(x + 3, yl, w - 6, y + h - 3 - yl, tono, 4);
    for (let i = 0; i < R(puntos); i++) s += K.c(x + 11 + (i * 37) % (w - 22), yl + 8 + (i * 23) % Math.max(10, y + h - yl - 24), 2.6, 'fk');
    for (let i = 0; i < R(fondo); i++) s += K.r(x + 10 + (i % 6) * ((w - 24) / 6), y + h - 12 - Math.floor(i / 6) * 8, 7, 7, 'fG', 1);
    return s;
  };

  // ================================================================================== 1 · estados y propiedades
  {
    // Balanza, cubito y termómetro.
    const tresMedidas = (v, K) => {
      let h = '';
      [[10, 'masa'], [120, 'volumen'], [230, 'temperatura']].forEach(([x, s]) => { h += K.r(x, 10, 100, 142, 'fc d', 10) + K.t(x + 50, 30, s, 'ta'); });
      h += K.f(v.m, K.r(36, 62, 48, 28, 'fg', 5) + K.r(22, 92, 76, 8, 'fz', 3) + K.r(34, 100, 52, 20, 'fa', 5) + K.t(60, 142, 'gramos: g', 's'));
      h += K.f(v.u, K.p([[150, 70], [180, 70], [180, 100], [150, 100]], 'fa') + K.p([[150, 70], [162, 58], [192, 58], [180, 70]], 'fa') + K.p([[180, 70], [192, 58], [192, 88], [180, 100]], 'fa') + K.t(170, 142, 'cm³', 's'));
      h += K.f(v.u - 1, K.t(170, 120, 'lado: 1 cm', 's tm'));
      h += K.f(v.t, K.r(273, 46, 14, 62, 'fc', 7) + K.r(276, 76, 8, 38, 'fF', 3) + K.c(280, 116, 11, 'fF') + K.t(280, 142, 'grados: °C', 's'));
      return h + K.f(v.r, K.t(170, 176, 'masa, espacio y qué tan caliente', 's tg'));
    };
    // Los tres estados y una olla que hierve.
    const estados = (v, K) => {
      let h = '';
      [[10, 'sólido'], [120, 'líquido'], [230, 'gas']].forEach(([x, s], i) => {
        h += K.r(x, 28, 100, 80, 'fn', 8) + K.t(x + 50, 18, s, 'ta');
        let d = '';
        if (i === 0) for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) d += K.c(x + 26 + a * 12, 72 + b * 12, 5.5, 'fA');
        if (i === 1) d += VV.particulas(x + 5, 66, 90, 40, 18, { r: 5.5, a: 8, t: 1.6, semilla: 4, tono: 'fA' });
        if (i === 2) d += VV.particulas(x + 5, 33, 90, 70, 8, { r: 5.5, a: 28, t: 0.7, semilla: 9, tono: 'fA' });
        h += K.f(v.k - i, d);
      });
      h += K.f(v.d, K.r(100, 120, 140, 78, 'fn', 8) + K.t(52, 156, 'olla que', 's') + K.t(52, 172, 'hierve', 's') + VV.particulas(108, 168, 124, 28, 14, { r: 5, a: 7, semilla: 2, tono: 'fA' }));
      return h + K.f(v.d - 1, VV.particulas(108, 124, 124, 36, 4, { r: 5, a: 18, t: 0.7, semilla: 8, tono: 'fG' }) + K.t(290, 156, 'líquido', 's ta') + K.t(290, 172, 'y gas', 's tg'));
    };
    // Dos columnas de cambios: físico y químico.
    const cambios = (v, K) => {
      let h = K.r(8, 8, 158, 42, 'fc d', 8) + K.r(174, 8, 158, 42, 'fc d', 8);
      h += K.f(v.a, K.r(8, 8, 158, 42, 'fa', 8) + K.t(87, 25, 'físico', 's') + K.t(87, 42, 'la misma sustancia', 's'));
      h += K.f(v.c, K.r(174, 8, 158, 42, 'ff', 8) + K.t(253, 25, 'químico', 's') + K.t(253, 42, 'sustancias nuevas', 's'));
      h += K.f(v.b, `<path class="xl la gr" d="M46 90 Q87 56 128 90"/>` + K.t(87, 110, 'estirar un caucho', 's') + K.t(87, 127, 'sigue siendo caucho', 's ta'));
      h += K.f(v.d, `<ellipse class="xf fc" cx="253" cy="76" rx="40" ry="17"/>` + K.c(253, 76, 10, 'fG') + K.t(253, 110, 'fritar un huevo', 's') + K.t(253, 127, 'ya son otras', 's tf'));
      return h + K.f(v.e, K.p([[46, 150], [78, 144], [70, 168]], 'fa') + K.p([[90, 146], [118, 158], [88, 170]], 'fa') + K.t(224, 155, 'vidrio roto: sigue', 's') + K.t(224, 171, 'siendo vidrio', 's'));
    };
    // Tres oraciones de un párrafo y el oficio de cada una.
    const porque = (v, K) => {
      let h = '';
      [['Al salir del río, Ana sintió frío.', '', 'b', 'dato'], ['El agua de su piel, al evaporarse,', 'toma energía de la piel.', 'c', 'causa'], ['Por eso un trapo húmedo refresca', 'una frente caliente.', 'd', 'otro caso']].forEach(([a, b, k, r], i) => {
        const y = 8 + i * 52;
        h += K.r(8, y, 254, 44, 'fc d', 8) + K.f(v.a, b ? K.t(135, y + 19, a, 's') + K.t(135, y + 35, b, 's') : K.t(135, y + 27, a, 's'));
        h += K.f(v[k], K.r(268, y + 8, 68, 28, k === 'c' ? 'fo' : 'fz', 8) + K.t(302, y + 27, r, 's'));
      });
      return h + K.f(v.e, K.t(170, 184, '¿por qué? busca la causa', 's tg'));
    };
    // Tres datos y la palabra que sale de cada comparación.
    const ajustar = (v, K) => {
      let h = '';
      [8, 72, 136].forEach(y => { h += K.r(8, y, 324, 56, 'fc d', 10); });
      h += K.f(v.a, K.t(112, 30, 'sopa: 20 °C, luego 60 °C', 's') + K.t(112, 50, '4 minutos después', 's tm') + K.r(232, 20, 92, 32, 'ff', 8) + K.t(278, 40, 'subió', 's'));
      h += K.f(v.b, K.t(112, 94, 'miel, 10 cm³: 14 g', 's tg') + K.t(112, 114, 'agua, 10 cm³: 10 g', 's ta'));
      h += K.f(v.c, K.r(232, 84, 92, 32, 'fg', 8) + K.t(278, 104, 'más densa', 's'));
      h += K.f(v.d, K.t(112, 158, 'hielo al sol: 50 g', 's') + K.t(112, 178, 'luego quedan 20 g', 's tm') + K.r(232, 148, 92, 32, 'fa', 8) + K.t(278, 168, 'bajó', 's'));
      return h + K.f(v.e, K.t(170, 212, 'cada palabra sale de comparar', 's to'));
    };
    // Dos jeringas tapadas: aire y agua.
    const jeringas = (v, K) => {
      const jeringa = (x, baja, gas) => {
        const top = 66 + baja;
        let s = K.r(x - 30, 46, 60, 104, 'fn', 6) + K.r(x - 27, top + 8, 54, 139 - top, gas ? 'fc' : 'fa', 3) + K.r(x - 27, top, 54, 8, 'fz', 2) + K.r(x - 4, top - 28, 8, 28, 'fz', 2) + K.r(x - 20, top - 36, 40, 8, 'fz', 3) + K.r(x - 10, 150, 20, 8, 'fF', 3);
        if (gas) s += VV.particulas(x - 24, top + 10, 48, 135 - top, 8, { r: 4, a: 8, semilla: 5, tono: 'fA' });
        else for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) s += K.c(x - 20 + i * 10, top + 15 + j * 10, 4.5, 'fA');
        return s;
      };
      let h = K.f(v.a, K.t(170, 18, '¿se aprietan igual?', 's tg'));
      h += K.f(v.b, jeringa(90, 44 * v.c, true) + jeringa(250, 3 * v.d, false) + K.t(90, 176, 'aire', '') + K.t(250, 176, 'agua', ''));
      h += K.f(v.c, K.t(90, 195, 'baja bastante', 's tg')) + K.f(v.d, K.t(250, 195, 'casi no baja', 's tf'));
      return h + K.f(v.e, K.t(170, 216, 'la frase queda desmentida', 's to'));
    };
    // 45 g repartidos en 50 cubitos.
    const vela = (v, K) => {
      let h = K.f(v.a, K.t(170, 20, 'vela: 45 g en 50 cm³', 'tg'));
      for (let k = 0; k < 50; k++) {
        const x = 51 + (k % 10) * 24, y = 32 + Math.floor(k / 10) * 18;
        h += K.r(x, y, 22, 16, 'fc', 3) + K.r(x, y + 16 - 14.4 * v.b, 22, 14.4 * v.b, 'fg', 2);
      }
      h += K.f(v.c, K.t(170, 140, 'en cada cm³: 0.9 g', 's tg'));
      h += K.f(v.d, K.r(40, 150, 260, 54, 'fn', 8) + K.r(43, 168, 254, 33, 'fa', 5) + K.t(236, 190, 'agua: 1 g/cm³', 's'));
      return h + K.f(v.e, K.r(70, 160, 56, 18, 'fg', 6) + K.t(170, 222, '0.9 es menor que 1: flota', 's to'));
    };

    xpDetalla('icf-cn-materia-1', {
      antes: [
        ['Desde cero: masa, volumen y temperatura',
          xpMira('dibujo', 'Antes de empezar, tres palabras que se usan para medir las cosas: **masa**, **volumen** y **temperatura**.', { dib: tresMedidas, v: { m: 0, u: 0, t: 0, r: 0 }, alto: 188 }, [
            ['A una misma cosa se le pueden hacer tres preguntas muy distintas.', {}],
            ['Masa: cuánta cosa hay en un objeto. Se mide con una balanza, en gramos, g.', { m: 1 }],
            ['Volumen: cuánto espacio ocupa. Se puede medir en centímetros cúbicos, cm³.', { u: 1 }],
            ['Un centímetro cúbico es el espacio de un cubito de 1 cm de lado.', { u: 2 }],
            ['Temperatura: qué tan caliente está algo. Se mide en grados Celsius, °C.', { t: 1 }],
            ['Una no reemplaza a otra: algo grande y frío puede tener poca masa.', { r: 1 }],
          ], 'Masa en gramos, volumen en cm³ y temperatura en °C: tres medidas distintas.'),
          xpHaz('hoja', 'Pon al margen qué se está midiendo en cada frase.', { modo: 'margen', rotulos: ['volumen', 'masa', 'temperatura'], meta: [1, 2, 0], paras: [['Una panela marca 450 g en la balanza'], ['Un jarabe está a 18 °C'], ['Una caja ocupa 300 cm³']], pista: 'Mira la unidad que acompaña a cada número.' }, 'Gramos: masa. Grados: temperatura. Centímetros cúbicos: volumen.')],
      ],
      luego: {
        'Partículas': [
          ['Paso a paso: cada estado y sus partículas',
            xpMira('dibujo', 'Una misma materia puede estar **sólida**, **líquida** o **gaseosa**: son sus **estados**. Míralos despacio.', { dib: estados, v: { k: 0, d: 0 }, alto: 206 }, [
              ['Los círculos son partículas: así se dibujan, porque son demasiado pequeñas para verlas.', {}],
              ['Sólido: están juntas y cada una vibra en su puesto. Conserva su forma.', { k: 1 }],
              ['Líquido: siguen juntas, pero resbalan. Toma la forma del vaso.', { k: 2 }],
              ['Gas: están lejos y libres. Se riega por todo el recipiente.', { k: 3 }],
              ['A veces hay dos estados a la vez. En una olla que hierve hay líquido.', { d: 1 }],
              ['Y también gas: unas resbalan juntas y otras ya vuelan separadas.', { d: 2 }],
            ], 'Sólido: vibran en su puesto. Líquido: resbalan. Gas: libres. En un cambio pueden convivir dos.'),
            xpHaz('hoja', 'Pon al margen el estado de cada cosa.', { modo: 'margen', rotulos: ['gas', 'líquido', 'sólido'], meta: [2, 0, 1], paras: [['Un anillo guardado en un cajón'], ['El aire encerrado en un balón'], ['La leche quieta en una jarra']], pista: 'Pregunta cuál conserva su forma, cuál toma la del recipiente y cuál lo llena todo.' }, 'El anillo es sólido, el aire es gas y la leche es líquida.')],
          ['Paso a paso: cambio físico o químico',
            xpMira('dibujo', 'Las cosas cambian de dos maneras: con un cambio **físico** o con un cambio **químico**.', { dib: cambios, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 182 }, [
              ['Una sustancia es una clase de materia, como el agua, la sal o el cobre.', {}],
              ['Cambio físico: cambia la forma o el estado, pero la sustancia sigue siendo la misma.', { a: 1 }],
              ['Estiras un caucho: cambia de forma y sigue siendo caucho. Es físico.', { b: 1 }],
              ['Cambio químico: aparecen sustancias nuevas, distintas de las del comienzo.', { c: 1 }],
              ['Al fritar un huevo, sus sustancias se transforman en otras. Es químico.', { d: 1 }],
              ['No basta que se vea distinto: un vidrio roto sigue siendo vidrio.', { e: 1 }],
            ], 'Pregunta decisiva: al final, ¿es la misma sustancia? Sí: físico. No, hay otras: químico.'),
            xpHaz('hoja', 'Toca los **dos** cambios **químicos**.', { modo: 'toca', meta: [1, 3], paras: [['Una olla de aluminio se abolla'], ['La leche olvidada fuera de la nevera se agria'], ['Se moldea una figura de plastilina'], ['La masa de un pan se hornea y se dora']], pista: 'En cada caso pregunta si al final hay una sustancia distinta o solo otra forma.' }, 'La leche agria y el pan dorado tienen sustancias nuevas; abollar y moldear solo cambian la forma.')],
        ],
        'El tramo plano': [['Paso a paso: la oración que dice por qué',
          xpMira('dibujo', 'Un **párrafo** es un bloque de texto y cada **oración** termina en punto. No todas hacen lo mismo.', { dib: porque, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 194 }, [
            ['A veces piden la oración que explica por qué pasa algo.', {}],
            ['Mira este párrafo corto, de tres oraciones, sobre una tarde en el río.', { a: 1 }],
            ['La primera cuenta lo que pasó. Es un dato: no dice la causa.', { b: 1 }],
            ['La segunda dice la causa: para evaporarse, o sea pasar a gas, toma energía.', { c: 1 }],
            ['La tercera lleva la idea a otro caso. Tampoco es la explicación.', { d: 1 }],
            ['Pregunta «¿por qué?» y quédate con la oración que responde.', { e: 1 }],
          ], 'La oración que explica da la causa; las otras cuentan un dato o aplican la idea.'),
          xpHaz('hoja', 'Toca la oración que explica **por qué** se infló el globo.', { modo: 'toca', meta: [1], paras: [['Una botella con un globo en la boca se metió en agua caliente'], ['El aire caliente se mueve más, ocupa más espacio y empuja el globo'], ['El globo era rojo y quedó inflado un rato']], pista: 'Descarta lo que solo cuenta qué se hizo o cómo se veía.' }, 'La causa es el aire caliente, que necesita más espacio.')]],
        'Densidad': [['Paso a paso: ajustar una frase a los datos',
          xpMira('dibujo', 'Una frase sobre un experimento solo puede decir lo que sus **datos** muestran. Vamos a completar tres.', { dib: ajustar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
            ['Primero se leen los datos; después se escoge la palabra que encaja.', {}],
            ['Una sopa marca 20 °C y luego 60: la temperatura subió.', { a: 1 }],
            ['Para comparar densidades, toma el mismo volumen: 10 cm³ de cada líquido.', { b: 1 }],
            ['La miel tiene 14 g y el agua 10: la miel es más densa.', { c: 1 }],
            ['Un hielo al sol pasa de 50 g a 20 g: la cantidad de hielo bajó.', { d: 1 }],
            ['Subió, más densa, bajó: cada palabra salió de comparar dos datos.', { e: 1 }],
          ], 'Compara dos datos y elige la palabra: subió, bajó o no cambió; más, igual o menos.'),
          xpHaz('hoja', 'En 10 cm³: alcohol 8 g y agua 10 g. Un agua pasó de 15 a 40 °C. Toca las **dos** frases ciertas.', { modo: 'toca', meta: [1, 2], paras: [['El alcohol es más denso que el agua'], ['La temperatura del agua subió 25 grados'], ['En igual volumen, el alcohol tiene menos masa'], ['El agua llegó a hervir junto al mar']], pista: 'Resta las temperaturas y compara los gramos de los dos líquidos.' }, '$40 - 15 = 25$, y 8 g son menos que 10 g en el mismo volumen.')]],
        'Más difícil: evaporar no es hervir': [
          ['Paso a paso: desmentir una frase',
            xpMira('dibujo', '**Desmentir** es mostrar con un hecho que una frase es falsa. Probemos con dos **jeringas**.', { dib: jeringas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Vamos a poner a prueba una frase y buscar un hecho que choque con ella.', {}],
              ['Frase: «el aire y el agua se aprietan igual». La palabra clave es apretar.', { a: 1 }],
              ['Dos jeringas tapadas, con aire y con agua. Se empuja el émbolo, la parte móvil.', { b: 1 }],
              ['Con aire, el émbolo baja: entre las partículas del gas queda mucho espacio.', { c: 1 }],
              ['Con agua casi no se mueve: sus partículas ya están muy juntas.', { d: 1 }],
              ['El hecho «el agua casi no se deja apretar» tumba la frase.', { e: 1 }],
            ], 'Para desmentir: toma la palabra clave y busca un hecho sobre eso que diga lo contrario.'),
            xpHaz('hoja', 'Frase falsa: «un sólido toma la forma del vaso». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [1], paras: [['El jugo se puede pasar de un vaso a otro'], ['Una piedra conserva su forma al meterla en un vaso'], ['Hay vasos de vidrio y de plástico']], pista: 'Busca el hecho que no puede ser cierto al mismo tiempo que la frase.' }, 'La piedra es un sólido y no tomó la forma del vaso.')],
          ['Paso a paso: calcular una densidad',
            xpMira('dibujo', 'La **densidad** es la masa que le toca a cada cm³. Se calcula **dividiendo**: masa entre volumen.', { dib: vela, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 230 }, [
              ['Su unidad es g/cm³, que se lee gramos por cada centímetro cúbico.', {}],
              ['Una vela tiene 45 g de masa y ocupa 50 cm³.', { a: 1 }],
              ['Dividir es repartir en partes iguales: 45 gramos entre 50 cubitos.', { b: 1 }],
              ['A cada cubito le tocan 0.9 gramos: su densidad es 0.9 g/cm³.', { c: 1 }, '$45 \\div 50 = 0.9$'],
              ['El agua tiene 1 g/cm³: contra ese número se compara.', { d: 1 }],
              ['0.9 es menor que 1, así que flota. Lo que pasa de 1 se hunde.', { e: 1 }],
            ], 'Densidad: masa entre volumen. Menor que la del agua, flota; mayor, se hunde.'),
            xpHaz('dibujo', 'Un bloque ocupa **40 cm³**. Pon la **masa** que le da una densidad de **2 g/cm³**.', { dib: (v, K) => K.r(110, 24, 120, 74, 'fa', 8) + K.t(170, 56, '40 cm³', 'b') + K.t(170, 84, `${R(v.m)} g`, 'b tg') + K.r(90, 102, 160, 8, 'fz', 3) + K.t(170, 134, 'densidad que se busca: 2 g/cm³', 's tm'), v: { m: 10 }, metas: { m: 80 }, alto: 200,
              manijas: [{ k: 'm', min: 10, max: 150, paso: 10, et: 'masa (g)' }], pista: 'Cada uno de los 40 cubitos debe recibir los mismos gramos que pide la densidad.' }, '$80 \\div 40 = 2$ g/cm³, más que el agua: ese bloque se hunde.')],
          ['Errores sobre la materia',
            xpMira('dibujo', 'Antes del final, mira **cuatro errores** muy comunes sobre la materia y sus cambios.', { dib: (v, K) => malBien([['la partícula crece', 'cambia la separación'], ['el vapor desaparece', 'pasa al aire'], ['más espacio, más masa', 'son cosas distintas'], ['tapado gana materia', 'nada entra ni sale']])(v, K) + K.f(v.w, K.t(170, 196, 'el agua, al congelarse, ocupa más', 's ta')), v: { f1: 0, f2: 0, f3: 0, f4: 0, w: 0 }, alto: 208 }, [
              ['Error 1: creer que al calentar cada partícula crece. Cambia la separación.', { f1: 1 }],
              ['Error 2: creer que lo evaporado desaparece. Pasó al aire como gas.', { f2: 1 }],
              ['Error 3: creer que ocupar más es tener más masa. Una almohada esponjada pesa igual.', { f3: 1 }],
              ['Error 4: creer que un frasco tapado gana materia al calentarlo. Nada entra ni sale.', { f4: 1 }],
              ['Un dato especial: el agua, al congelarse, ocupa un poco más de espacio.', { w: 1 }],
            ], 'Masa y volumen son distintos: sin que nada entre ni salga, la masa se queda igual.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una bolsa cerrada con 200 g de mantequilla sigue en 200 g al derretirse'], ['Al calentar un clavo, cada partícula se agranda'], ['Cuando un trapo se seca, su agua sigue existiendo, repartida en el aire'], ['Calentar un frasco tapado le agrega materia']], pista: 'Revisa si algo entra o sale, y qué les pasa de verdad a las partículas.' }, 'Cerrada, la masa no cambia; lo evaporado sigue existiendo en el aire.')],
        ],
      },
      practica: {
        'Paso a paso: cada estado y sus partículas': ['pista-tipo'],
        'Paso a paso: cambio físico o químico': ['genero-o-cita'],
        'Paso a paso: la oración que dice por qué': ['comprueba-apuesta'],
        'Paso a paso: ajustar una frase a los datos': ['ajusta-alcance'],
        'Paso a paso: desmentir una frase': ['descarta-prueba'],
        'Paso a paso: calcular una densidad': ['completa-solucion'],
        'Errores sobre la materia': ['caza-error'],
      },
      cierre: 'El estado depende del movimiento; en lo físico la sustancia sigue; al cambiar de estado hay tramo plano; densidad: masa entre volumen.',
    });
  }

  // ====================================================================================== 2 · mezclas y separación
  {
    // Un vinagre y un bronce parejos, y dos mezclas con partes.
    const parejas = (v, K) => {
      let h = '';
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 92, 'fc d', 10) + K.f(f, K.r(x, y, 158, 92, 'fc', 10) + dib + K.t(x + 79, y + 82, rot, 's'));
      h += caja(8, 8, v.a, 'vinagre: homogénea', vaso(K, 54, 16, 66, 50, 0.75));
      h += caja(174, 8, v.b, 'bronce: homogénea', K.r(224, 20, 58, 44, 'fg', 6));
      let ar = vaso(K, 54, 112, 66, 52, 0.75, 0, 0);
      [[68, 138], [84, 150], [100, 134], [74, 154], [104, 152]].forEach(([x, y]) => { ar += K.c(x, y, 5, 'fo'); });
      h += caja(8, 106, v.c, 'caldo con arvejas', ar);
      let gr = '';
      for (let i = 0; i < 12; i++) gr += i % 2 ? K.c(210 + (i % 6) * 17, 128 + Math.floor(i / 6) * 24, 7, 'fz') : K.r(204 + (i % 6) * 17, 122 + Math.floor(i / 6) * 24, 12, 12, 'fg', 4);
      h += caja(174, 106, v.d, 'café y maíz en grano', gr);
      return h + K.f(v.e, K.t(170, 216, 'pareja no quiere decir pura', 's tg'));
    };
    // Cada método con la diferencia que usa.
    const metodoProp = (v, K) => {
      let h = K.t(68, 18, 'mezcla', 's tm') + K.t(172, 18, 'diferencia', 's tm') + K.t(274, 18, 'método', 's tm');
      [['a', 'hierro en harina', 'lo atrae', 'imán'], ['b', 'semillas en jugo', 'tamaño', 'filtro o colador'], ['c', 'vinagre y aceite', 'densidad', 'decantación'], ['d', 'agua y metanol', 'hervor', 'destilación']].forEach(([k, caso, dif, met], i) => {
        const y = 26 + i * 40;
        h += K.r(8, y, 120, 32, 'fc d', 8) + K.r(134, y, 76, 32, 'fc d', 8) + K.r(216, y, 116, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 120, 32, 'fc', 8) + K.t(68, y + 20, caso, 's') + K.r(134, y, 76, 32, 'fg', 8) + K.t(172, y + 20, dif, 's') + K.r(216, y, 116, 32, 'fo', 8) + K.t(274, y + 20, met, 's'));
      });
      return h + K.f(v.e, K.t(170, 204, 'metanol: 65 °C · agua: 100 °C', 's ta'));
    };
    // Un relato con palabras guía.
    const relato = (v, K) => {
      let h = '';
      [['a', 'Primero', 'se cuela: salen las piedras'], ['b', 'Después', 'reposa: el barro baja'], ['c', 'Luego', 'el agua clara pasa a otro balde'], ['d', 'Al final', 'esa agua se hierve']].forEach(([k, g, s], i) => {
        const y = 10 + i * 42;
        h += K.r(8, y, 78, 34, 'fc d', 8) + K.r(92, y, 240, 34, 'fc d', 8) + K.f(v[k], K.r(8, y, 78, 34, 'fg', 8) + K.t(47, y + 22, g, 's') + K.r(92, y, 240, 34, 'fa', 8) + K.t(212, y + 22, s, 's'));
        if (i) h += K.f(v[k], K.ar(47, y - 8, 47, y, 'lg'));
      });
      return h + K.f(v.e, K.t(170, 196, 'cada paso necesita el anterior', 's to'));
    };
    // Tres escalones.
    const escalones = (v, K) => {
      let h = K.r(8, 8, 324, 46, 'fc d', 10) + K.f(v.a, K.t(170, 27, 'había 100 g de mezcla', 's') + K.t(170, 45, 'el imán sacó 30 g de hierro', 's'));
      [['b', 'lo dice', '«salieron 30 g de hierro»', 'fo'], ['c', 'se deduce', '«quedaron 70 g»', 'fg'], ['d', 'ni dice ni deja ver', '«el hierro era nuevo»', 'ff']].forEach(([k, r, s, f], i) => {
        const y = 64 + i * 46;
        h += K.r(8, y, 132, 38, 'fc d', 8) + K.r(146, y, 186, 38, 'fc d', 8) + K.f(v[k], K.r(8, y, 132, 38, f, 8) + K.r(146, y, 186, 38, 'fc', 8) + K.t(239, y + 24, s, 's')) + K.t(74, y + 24, r, 's');
      });
      return h + K.f(v.e, K.t(170, 216, 'deducir no es imaginar', 's to'));
    };
    // Balanza de una idea con tres datos.
    const balanzaAceite = (v, K) => {
      const g = v.d * 4 - v.c * 10;   // el contraejemplo pesa más que un caso a favor
      let h = K.f(v.b, K.r(30, 8, 280, 30, 'fg', 8) + K.t(170, 28, '«el aceite siempre queda debajo»', 's'));
      h += K.l(80, 82 + g, 260, 82 - g, 'gr') + K.p([[156, 122], [184, 122], [170, 84]], 'fz');
      h += K.f(v.a, K.t(80, 60 + g, 'apoya', 's to') + K.t(260, 60 - g, 'debilita', 's tf'));
      h += K.f(v.c, K.r(180, 130, 152, 40, 'ff', 8) + K.t(256, 147, 'el aceite de cocina', 's') + K.t(256, 163, 'quedó arriba', 's'));
      h += K.f(v.d, K.r(8, 130, 152, 40, 'fo', 8) + K.t(84, 147, 'el aceite de clavo', 's') + K.t(84, 163, 'quedó debajo', 's'));
      return h + K.f(v.e, K.r(70, 180, 200, 30, 'fc', 8) + K.t(170, 200, '«era amarillo»: no pesa', 's tm'));
    };
    // 15 g de azúcar en 285 g de agua.
    const parte = (v, K) => {
      let h = K.f(v.a, K.r(20, 40, 15, 40, 'fg', 3) + K.r(35, 40, 285, 40, 'fa', 3) + K.t(20, 30, 'azúcar: 15 g', 's tg', 'start') + K.t(220, 30, 'agua: 285 g', 's ta'));
      h += K.f(v.b, K.cota(20, 98, 320, 98, 'en total: 300 g', 'to'));
      h += K.f(v.c, K.t(170, 146, '15 ÷ 300 = 0.05', 'b tg'));
      h += K.f(v.d, K.t(170, 176, '0.05 × 100 = 5 %', 'b to'));
      return h + K.f(v.e, K.t(170, 204, '5 g en cada 100 g de mezcla', 's tm'));
    };

    xpDetalla('icf-cn-materia-2', {
      antes: [
        ['Desde cero: las propiedades son pistas',
          xpMira('dibujo', 'Para separar cosas revueltas hay que conocer sus **propiedades**: lo que se puede observar o medir de cada una.', { dib: renglones([['a', 'color y olor: se notan sin aparatos', 'fc'], ['b', 'imán: atrae el hierro, no la madera', 'fz'], ['c', 'densidad: decide qué queda encima', 'fg'], ['d', 'ebullición: a qué temperatura hierve', 'ff'], ['e', 'disolverse: repartirse sin verse', 'fa']], { paso: 38 }), v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Una propiedad es una seña que ayuda a distinguir una sustancia de otra.', { a: 1 }],
            ['Otra seña: un imán atrae el hierro, pero no atrae la madera.', { b: 1 }],
            ['Densidad es la masa de cada cm³: lo menos denso tiende a quedar arriba.', { c: 1 }],
            ['Temperatura de ebullición: a la que hierve. El agua, a 100 °C junto al mar.', { d: 1 }],
            ['Disolverse es repartirse en un líquido hasta no ver granos, como la sal.', { e: 1 }],
          ], 'Cada sustancia tiene sus señas: color, imán, densidad, hervor y si se disuelve.'),
          xpHaz('hoja', 'Pon al margen lo que le pasa a cada cosa.', { modo: 'margen', rotulos: ['se disuelve', 'lo atrae el imán', 'flota en agua'], meta: [1, 2, 0], paras: [['Una puntilla de hierro'], ['Un corcho'], ['Una cucharada de azúcar revuelta en agua']], pista: 'Imagina cada cosa cerca de un imán y dentro de un vaso de agua.' }, 'La puntilla es atraída, el corcho flota y el azúcar se disuelve.')],
      ],
      luego: {
        'Mezcla o compuesto': [['Paso a paso: pareja o con partes',
          xpMira('dibujo', 'Una mezcla es **homogénea** si se ve igual en todas partes, y **heterogénea** si se distinguen sus partes.', { dib: parejas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
            ['Una sola pregunta decide: mirando de cerca, ¿todo se ve igual?', {}],
            ['Vinagre: agua y ácido acético. Se ve igual en todas partes: homogénea.', { a: 1 }],
            ['Bronce: cobre y estaño fundidos juntos. También se ve parejo: homogénea.', { b: 1 }],
            ['Un caldo con arvejas deja ver las arvejas aparte: heterogénea.', { c: 1 }],
            ['Granos de café y de maíz revueltos se distinguen uno por uno: heterogénea.', { d: 1 }],
            ['Homogénea no quiere decir pura: puede llevar varias sustancias.', { e: 1 }],
          ], 'Si todo se ve igual, homogénea; si se distinguen partes, heterogénea.'),
          xpHaz('hoja', 'Toca las **dos** mezclas **heterogéneas**.', { modo: 'toca', meta: [1, 3], paras: [['Alcohol antiséptico: alcohol y agua'], ['Una mazamorra con granos de maíz'], ['Agua de panela colada, con todo disuelto'], ['Una caja con tornillos y tuercas']], pista: 'Pregunta en cuáles podrías señalar una parte distinta de otra.' }, 'En la mazamorra y en la caja se ven las partes; las otras dos se ven parejas.')]],
        'Busca la diferencia': [['Paso a paso: cada método y su propiedad',
          xpMira('dibujo', 'Cada método usa **una diferencia** entre las sustancias. Primero la encuentras y después eliges el método.', { dib: metodoProp, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['La pregunta es siempre: ¿en qué se diferencia una cosa de la otra?', {}],
            ['Limaduras de hierro en harina: al hierro lo atrae el imán.', { a: 1 }],
            ['Semillas en un jugo: son grandes y no se disuelven. Se filtran o cuelan.', { b: 1 }],
            ['Vinagre y aceite no se mezclan: quedan en capas según su densidad. Se decantan.', { c: 1 }],
            ['Agua y metanol hierven a temperaturas distintas: se destilan.', { d: 1 }],
            ['Al destilar, el primer vapor trae sobre todo lo que hierve antes: metanol.', { e: 1 }],
          ], 'Imán: atracción. Filtro: tamaño. Decantación: densidad. Destilación: temperatura de ebullición.'),
          xpHaz('hoja', 'Pon al margen la **diferencia** que usarías para separar cada mezcla.', { modo: 'margen', rotulos: ['densidad', 'atracción del imán', 'tamaño de los trozos'], meta: [2, 1, 0], paras: [['Cáscaras sueltas en una aromática'], ['Grapas de acero regadas entre granos de arroz'], ['Petróleo que flota sobre el agua de un tanque']], pista: 'Imagina cómo sacarías una cosa sin la otra.' }, 'Las cáscaras se cuelan por tamaño, las grapas salen con imán y el petróleo flota.')]],
        'Más difícil: separar en varios pasos': [
          ['Paso a paso: seguir el orden de un relato',
            xpMira('dibujo', 'Un relato de laboratorio marca el orden con **palabras guía**: primero, después, luego y al final.', { dib: relato, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
              ['Hay un balde con agua, piedras y barro, y se limpia por pasos.', {}],
              ['«Primero» abre la historia: se cuela y salen las piedras.', { a: 1 }],
              ['«Después»: se deja quieto el balde y el barro baja al fondo.', { b: 1 }],
              ['«Luego»: con cuidado se pasa el agua clara a otro balde.', { c: 1 }],
              ['«Al final»: esa agua se hierve para matar microbios.', { d: 1 }],
              ['Revisa la lógica: no se pasa el agua clara antes de que repose.', { e: 1 }],
            ], 'Busca las palabras guía y comprueba que cada paso se pueda hacer solo después del anterior.'),
            xpHaz('hoja', 'Pon al margen el orden para preparar un café colado.', { modo: 'margen', rotulos: ['primero', 'segundo', 'tercero'], meta: [2, 0, 1], paras: [['Se bota el residuo que quedó en el filtro'], ['Se muele el grano tostado'], ['Se pasa agua caliente por el café molido']], pista: 'Pregunta qué se necesita tener antes de hacer cada cosa.' }, 'Moler, pasar el agua y, de último, botar el residuo.')],
          ['Paso a paso: lo dice o se deduce',
            xpMira('dibujo', 'Hay tres escalones: lo que un texto **dice**, lo que **se deduce** de él, y lo que **ni dice ni deja deducir**.', { dib: escalones, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 226 }, [
              ['Texto: había 100 g de mezcla y el imán sacó 30 g de hierro.', { a: 1 }],
              ['«Salieron 30 g de hierro» está escrito en el texto: lo dice.', { b: 1 }],
              ['«Quedaron 70 g» no está escrito, pero sale de restar 30 a 100.', { c: 1 }, '$100 - 30 = 70$'],
              ['De la edad del hierro no hay nada: ni está escrito ni se puede calcular.', { d: 1 }],
              ['Se deduce solo lo que los datos obligan a pensar. Imaginar no cuenta.', { e: 1 }],
            ], 'Dice: está escrito. Deduce: sale de unir datos. Ni lo uno ni lo otro: no hay de dónde.'),
            xpHaz('hoja', 'Texto: «En 10 cm³, un aceite tiene 9 g y el agua, 10 g». Pon cada frase en su escalón.', { modo: 'margen', rotulos: ['se deduce', 'lo dice', 'ni lo uno ni lo otro'], meta: [1, 0, 2], paras: [['En 10 cm³, el agua tiene 10 g'], ['El aceite es menos denso que el agua'], ['El aceite era de girasol']], pista: 'Mira cuál se puede señalar en el texto y cuál sale de comparar.' }, 'La primera está escrita, la segunda sale de comparar 9 con 10 y la tercera no aparece.')],
          ['Paso a paso: apoya, debilita o no pesa',
            xpMira('dibujo', 'Un dato **apoya** una afirmación si la hace más creíble, la **debilita** si va en contra, o **no pesa**.', { dib: balanzaAceite, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 218 }, [
              ['Imagina una balanza: cada dato inclina un lado o ninguno.', { a: 1 }],
              ['Afirmación a prueba: «el aceite siempre queda debajo del agua».', { b: 1 }],
              ['«El aceite de cocina quedó arriba»: va en contra, la debilita.', { c: 1 }],
              ['«El aceite de clavo quedó debajo»: es un caso a favor, la apoya algo.', { d: 1 }],
              ['Un caso a favor no la prueba entera: ya hubo otro en contra.', {}],
              ['«El aceite era amarillo»: no dice dónde quedó. No pesa.', { e: 1 }],
            ], 'Supón que el dato es cierto y pregunta: ¿la afirmación gana, pierde o queda igual?'),
            xpHaz('hoja', 'Afirmación: «todos los metales se pegan al imán». Pon qué hace cada dato.', { modo: 'margen', rotulos: ['la apoya', 'la debilita', 'no pesa'], meta: [2, 0, 1], paras: [['El trozo de hierro medía 5 cm'], ['Diez puntillas de hierro se pegaron'], ['Un alambre de cobre no se pegó']], pista: 'Pregunta si cada dato habla de pegarse o no pegarse.' }, 'El largo no pesa; las puntillas la apoyan y el cobre la debilita.')],
          ['Paso a paso: qué parte del total',
            xpMira('dibujo', 'Un **porcentaje**, %, dice cuántos gramos de cada **100 gramos de mezcla** son de una sustancia.', { dib: parte, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
              ['Se calcula en tres pasos: total, división y multiplicar por cien.', {}],
              ['Se disuelven 15 g de azúcar en 285 g de agua.', { a: 1 }],
              ['Paso 1, el total: 15 más 285 son 300 gramos.', { b: 1 }, '$15 + 285 = 300$'],
              ['Paso 2: la parte entre el total. 15 entre 300 es 0.05.', { c: 1 }, '$15 \\div 300 = 0.05$'],
              ['Paso 3: por cien. 0.05 por 100 son 5: hay un 5 % de azúcar.', { d: 1 }, '$0.05 \\times 100 = 5$'],
              ['Compruébalo: 5 g por cada 100, tres veces, son los 15 g.', { e: 1 }],
            ], 'Porcentaje: la parte dividida entre el total de la mezcla, por cien.'),
            xpHaz('dibujo', 'Prepara **60 g** de mezcla con **30 %** de sal. Pon cuántos gramos de **sal** lleva.', { dib: (v, K) => K.r(30, 50, 280, 44, 'fa', 3) + K.r(30, 50, v.s * 280 / 60, 44, 'fg', 3) + K.t(30, 38, `sal: ${R(v.s)} g`, 'tg', 'start') + K.t(310, 38, `agua: ${60 - R(v.s)} g`, 'ta', 'end') + K.cota(30, 112, 310, 112, 'mezcla: 60 g', 'tm'), v: { s: 30 }, metas: { s: 18 }, alto: 210,
              manijas: [{ k: 's', min: 0, max: 60, paso: 3, et: 'sal (g)' }], pista: 'Busca primero cuánto es el 10 % de la mezcla y repítelo las veces que haga falta.' }, '$18 \\div 60 = 0.3$, o sea 30 %: lleva 18 g de sal y 42 g de agua.')],
          ['Errores al separar mezclas',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes con las mezclas y su separación.', { dib: malBien([['parejo es puro', 'puede ser mezcla'], ['todo metal se pega', 'no todos'], ['dividir entre el agua', 'entre el total'], ['evaporar da agua', 'enfriar el vapor']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo que se ve parejo es una sola sustancia.', { f1: 1 }],
              ['Error 2: creer que cualquier metal se pega. El aluminio y el cobre no.', { f2: 1 }],
              ['Error 3: sacar el porcentaje dividiendo entre el agua y no entre el total.', { f3: 1 }],
              ['Error 4: evaporar a olla abierta y esperar guardar el agua.', { f4: 1 }],
              ['El vapor se va al aire: solo se recupera si se enfría y se recoge.', {}],
            ], 'Revisa qué hay dentro, qué atrae el imán, cuál es el total y adónde va el vapor.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Un imán no sirve para sacar alambres de cobre de la arena'], ['Toda mezcla homogénea es una sustancia pura'], ['Con 9 g de sal y 51 g de agua, la sal es el 15 %'], ['Hervir a olla abierta sirve para guardar el agua']], pista: 'Piensa qué atrae el imán y, en la cuenta, suma primero las dos masas.' }, '$9 \\div 60 = 0.15$, que es 15 %, y el cobre no es atraído.')],
        ],
      },
      practica: {
        'Paso a paso: pareja o con partes': ['genero-o-cita'],
        'Paso a paso: cada método y su propiedad': ['voz-de-la-fuente'],
        'Paso a paso: seguir el orden de un relato': ['pasos-del-proceso'],
        'Paso a paso: lo dice o se deduce': ['dice-deduce'],
        'Paso a paso: apoya, debilita o no pesa': ['balanza-tesis'],
        'Paso a paso: qué parte del total': ['completa-solucion'],
        'Errores al separar mezclas': ['caza-error'],
      },
      cierre: 'Busca la diferencia entre las sustancias, elige el método, cuida el orden y calcula la parte sobre el total.',
    });
  }

  // ============================================================================================== 3 · solubilidad
  {
    // Los tres datos de un vaso.
    const datos = (v, K) => {
      let h = vaso(K, 118, 42, 104, 100, 0.68, 0, 0);
      h += K.f(v.a, K.r(8, 20, 92, 46, 'fg', 8) + K.t(54, 39, 'polvo', 's') + K.t(54, 57, '4 g', 's') + K.ar(100, 46, 130, 64, 'lg'));
      h += K.f(v.b, K.r(120, 150, 100, 28, 'fa', 8) + K.t(170, 169, 'agua: 100 g', 's'));
      h += K.f(v.c, K.r(284, 30, 14, 92, 'fc', 7) + K.r(287, 74, 8, 52, 'fF', 3) + K.c(291, 128, 11, 'fF') + K.t(291, 160, '20 °C', 's tf'));
      h += K.f(v.d, K.t(58, 100, 'máximo:', 's tg') + K.t(58, 118, 'lo más', 's tg') + K.t(58, 136, 'que cabe', 's tg'));
      return h + K.f(v.e, K.t(170, 200, 'comparar justo: mismos datos', 's to'));
    };
    // Comienzos de párrafo y preguntas.
    const comienzos = (v, K) => {
      let h = K.t(105, 18, 'comienzo de cada párrafo', 's tm') + K.t(284, 18, 'pregunta', 's tm');
      ['«El bicarbonato se usa…»', '«Para fabricarlo se parte…»', '«Hace un siglo se vendía…»'].forEach((s, i) => {
        const y = 28 + i * 46;
        h += K.r(8, y, 196, 36, 'fc d', 8) + K.f(v.a, K.r(8, y, 196, 36, 'fa', 8) + K.t(106, y + 23, s, 's'));
      });
      h += K.f(v.b, K.r(236, 74, 96, 36, 'fg', 8) + K.t(284, 97, '¿se hace?', 's') + K.ar(232, 92, 208, 92, 'lg gr'));
      h += K.f(v.c, K.r(236, 120, 96, 36, 'fo', 8) + K.t(284, 143, '¿antes?', 's') + K.ar(232, 138, 208, 138, 'lo gr'));
      h += K.f(v.d, K.t(170, 176, '«fabricarlo» responde «¿se hace?»', 's tg'));
      return h + K.f(v.e, K.t(170, 198, 'después se lee el párrafo entero', 's to'));
    };
    // Un vaso que pasa por varios nombres (polvo A: caben 60 g).
    const nombres = (v, K) => {
      const s = R(v.s);
      const [echado, disuelto, fondo, rot] = [['', 0, 0, ''], ['25 g', 5, 0, 'insaturada'], ['60 g', 12, 0, 'saturada'], ['70 g', 12, 2, 'saturada con sobrante'], ['70 g', 14, 0, 'ya fría, sigue todo disuelto'], ['70 g', 12, 2, 'estaba sobresaturada']][s];
      let h = K.r(50, 8, 240, 28, 'fc', 8) + K.t(170, 27, 'polvo A a 20 °C: caben 60 g', 's');
      h += vaso(K, 112, 50, 116, 104, 0.8, disuelto, fondo);
      if (s) h += K.t(54, 94, 'echados', 's tm') + K.t(54, 116, echado, 'b tg') + K.t(170, 176, rot, 'ta');
      if (s === 3) h += K.t(286, 100, 'abajo', 's tm') + K.t(286, 120, '10 g', 'tg');
      if (s === 5) h += K.p([[286, 52], [296, 66], [286, 80], [276, 66]], 'fG') + K.t(286, 100, 'un cristal', 's tg') + K.t(286, 116, 'y cae', 's tg') + K.t(286, 132, 'el exceso', 's tg');
      return h + K.f(v.s - 3, K.t(170, 200, 'antes se calentó y se dejó enfriar', 's tm'));
    };
    // Dos pruebas con datos: ¿cambió el tiempo o lo que sobra?
    const pruebas = (v, K) => {
      let h = K.t(120, 18, 'polvo A en el vaso', 's tm') + K.t(236, 18, 'tarda', 's tm') + K.t(302, 18, 'sobran', 's tm');
      [['a', 'en grumos', '90 s', '5 g', 'fc'], ['b', 'molido fino', '20 s', '5 g', 'fc'], ['d', 'con el doble de agua', '90 s', '0 g', 'fc']].forEach(([k, s, t, q, f], i) => {
        const y = 28 + i * 40 + (i === 2 ? 36 : 0);
        h += K.r(8, y, 196, 32, 'fc d', 8) + K.r(210, y, 56, 32, 'fc d', 8) + K.r(272, y, 60, 32, 'fc d', 8);
        h += K.f(v[k], K.r(8, y, 196, 32, f, 8) + K.t(106, y + 20, s, 's') + K.r(210, y, 56, 32, f, 8) + K.t(238, y + 20, t, 's') + K.r(272, y, 60, 32, f, 8) + K.t(302, y + 20, q, 's'));
      });
      h += K.f(v.c, K.t(170, 122, 'cambió el tiempo: más rápido', 's ta'));
      return h + K.f(v.e, K.t(170, 188, 'cambió lo que sobra: cabe más', 's tg'));
    };
    // Una frase, su palabra clave y la prueba.
    const grasa = renglones([['a', 'frase: «el agua sola quita la grasa»', 'fg'], ['b', 'texto: «la grasa casi no se', 'fa', 'disuelve en el agua»'], ['c', 'no pueden ser ciertas las dos', 'fo'], ['d', '«la sal se disuelve»: otro tema', 'fz'], ['e', 'prueba: mismo tema, idea contraria', 'fc']], { paso: 40 });
    // Tabla de un gas y un polvo.
    const series = (v, K) => {
      let h = '';
      [['10 °C', 118], ['40 °C', 192], ['70 °C', 266]].forEach(([s, x]) => { h += K.t(x, 20, s, 's tm'); });
      h += K.t(44, 52, 'polvo Y', 's tg') + K.t(44, 100, 'gas G', 's ta');
      [[118, '20 g', '12 mg'], [192, '40 g', '8 mg'], [266, '80 g', '5 mg']].forEach(([x, a, b]) => {
        h += K.r(x - 33, 32, 66, 32, 'fc d', 6) + K.r(x - 33, 80, 66, 32, 'fc d', 6);
        h += K.f(v.a, K.r(x - 33, 32, 66, 32, 'fg', 6) + K.t(x, 53, a, '')) + K.f(v.c, K.r(x - 33, 80, 66, 32, 'fa', 6) + K.t(x, 101, b, ''));
      });
      h += K.f(v.b, K.t(170, 134, 'Y: 80 es cuatro veces 20', 's tg'));
      h += K.f(v.c, K.t(170, 152, 'G: de 12 a 5, baja', 's ta'));
      h += K.f(v.d, K.r(20, 164, 300, 28, 'ff', 8) + K.t(170, 183, '30 g de Y a 40 °C: caben 40, sobra 0', 's'));
      return h + K.f(v.e, K.t(170, 214, 'mira qué sustancia y qué temperatura', 's to'));
    };
    // El máximo crece con el agua.
    const triple = (v, K) => {
      let h = K.f(v.a, vaso(K, 34, 34, 56, 50, 0.8, 6, 0) + K.t(62, 102, '100 g de agua', 's') + K.t(62, 118, 'caben 60 g', 's tg'));
      h += K.f(v.b, [0, 1, 2].map(i => vaso(K, 134 + i * 64, 34, 56, 50, 0.8, 5, 0)).join('') + K.t(226, 102, '300 g de agua', 's') + K.t(226, 118, 'caben 3 × 60 = 180 g', 's tg'));
      h += K.f(v.c, K.r(30, 130, 280, 28, 'ff', 8) + K.t(170, 149, 'echas 130 g: aún caben 180 − 130 = 50', 's'));
      h += K.f(v.d, K.t(170, 180, 'aún cabe más: está insaturada', 's to'));
      return h + K.f(v.e, K.t(170, 202, 'siempre a la misma temperatura', 's tm'));
    };

    xpDetalla('icf-cn-materia-3', {
      antes: [
        ['Desde cero: pesar, medir y calentar',
          xpMira('dibujo', 'Antes de hablar de **disolver**, tres datos que se anotan en un vaso: cuánto polvo, cuánta agua y qué temperatura.', { dib: datos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 210 }, [
            ['Todo pasa en un vaso, y de ese vaso se toman medidas.', {}],
            ['El polvo se mide en gramos, g. Una cucharadita de azúcar tiene unos 4 g.', { a: 1 }],
            ['El agua también. 100 g de agua llenan cerca de medio vaso corriente.', { b: 1 }],
            ['La temperatura se mide en grados Celsius, que se escriben °C.', { c: 1 }],
            ['Máximo quiere decir lo más que se puede: el tope de lo que cabe.', { d: 1 }],
            ['Para comparar dos sustancias, usa la misma agua y la misma temperatura.', { e: 1 }],
          ], 'Gramos de polvo, gramos de agua y grados: con esos tres datos se compara.'),
          xpHaz('hoja', 'Vas a comparar cuánta sal y cuánta azúcar caben revueltas en agua. Toca las **dos** cosas que deben ser **iguales** en ambos vasos.', { modo: 'toca', meta: [0, 2], paras: [['La cantidad de agua'], ['La sustancia que se echa'], ['La temperatura del agua'], ['El color de la cuchara']], pista: 'Debe cambiar solo lo que quieres comparar; iguala lo demás que sí influye.' }, 'Misma agua y misma temperatura; la sustancia es justo lo que cambia.')],
      ],
      luego: {
        'Desde cero: qué es disolver': [['Paso a paso: a qué párrafo ir',
          xpMira('dibujo', 'Un texto largo se divide en **párrafos**, y casi siempre las **primeras palabras** de cada uno anuncian su tema.', { dib: comienzos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
            ['A veces solo se pide dónde buscar, sin responder todavía.', {}],
            ['Antes de leerlo todo, mira cómo empieza cada párrafo.', { a: 1 }],
            ['Pregunta «¿cómo se hace?»: busca el comienzo que habla de fabricar.', { b: 1 }],
            ['Pregunta «¿cómo era antes?»: va al comienzo que habla del pasado.', { c: 1 }],
            ['La palabra no tiene que ser idéntica: basta que hable de lo mismo.', { d: 1 }],
            ['Ya elegido el párrafo, léelo entero para hallar la respuesta.', { e: 1 }],
          ], 'Saca la palabra clave de la pregunta y búscala en los comienzos de los párrafos.'),
          xpHaz('hoja', 'Pon a cada comienzo de párrafo la pregunta que ayuda a responder.', { modo: 'margen', rotulos: ['¿quién lo usa?', '¿dónde se consigue?', '¿qué riesgos tiene?'], meta: [2, 0, 1], paras: [['«Cuidado: en gran cantidad puede hacer daño…»'], ['«Panaderos y enfermeras lo emplean a diario…»'], ['«Se vende en tiendas y droguerías…»']], pista: 'Fíjate en de qué habla cada comienzo: de personas, de lugares o de peligros.' }, 'Cuidado es riesgo; panaderos son quienes lo usan; en tiendas se consigue.')]],
        'Hasta cuánto cabe': [['Paso a paso: el nombre de cada vaso',
          xpMira('dibujo', 'Según cuánto tenga disuelto frente a su **máximo**, una **disolución** (o solución) recibe un nombre. Sigue este vaso.', { dib: nombres, v: { s: 0 }, alto: 212 }, [
            ['En 100 g de agua a 20 °C caben, como máximo, 60 g del polvo A.', {}],
            ['Con 25 g disueltos todavía cabe más: está insaturada.', { s: 1 }],
            ['Con 60 g justos ya no cabe más y no sobra: está saturada.', { s: 2 }],
            ['Si echas 70 g, quedan 10 en el fondo: saturada con sobrante.', { s: 3 }],
            ['Caliente se disuelven los 70; al enfriar sin moverla, a veces siguen disueltos.', { s: 4 }],
            ['Ahí tenía de más: sobresaturada. Un cristal hace caer el exceso.', { s: 5 }],
          ], 'Insaturada: cabe más. Saturada: llegó al máximo. Sobresaturada: tiene disuelto más que el máximo.'),
          xpHaz('dibujo', 'En 100 g de agua caben **45 g**. Pon cuánto **echar** para que quede saturada con **8 g** en el fondo.', { dib: (v, K) => vaso(K, 112, 20, 116, 108, 0.8, Math.min(v.e, 45) / 4, 0) + (v.e > 45 ? K.p([[130, 125], [170, 125 - (v.e - 45) * 0.9], [210, 125]], 'fG') : '') + K.t(54, 70, 'echados', 's tm') + K.t(54, 94, `${R(v.e)} g`, 'b tg') + K.t(284, 70, 'caben', 's tm') + K.t(284, 94, '45 g', 'b'), v: { e: 20 }, metas: { e: 53 }, alto: 210,
            manijas: [{ k: 'e', min: 0, max: 75, paso: 1, et: 'polvo que echas (g)' }], pista: 'Primero llena hasta el tope y después añade lo que quieres ver sobrar.' }, '$45 + 8 = 53$ g: se disuelven 45 y 8 quedan abajo.')]],
        'Más rápido o más': [['Paso a paso: rapidez o capacidad',
          xpMira('dibujo', 'Dos efectos distintos: disolver **más rápido** o lograr que **quepa más**. Se descubren comparando dos pruebas.', { dib: pruebas, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Para saber qué logra un cambio, mide el tiempo y lo que sobra.', {}],
            ['Vaso 1: polvo en grumos. Tarda 90 s y quedan 5 g sin disolver.', { a: 1 }],
            ['Vaso 2: igual, pero molido fino. Tarda 20 s y quedan los mismos 5 g.', { b: 1 }],
            ['Solo cambió el tiempo: moler logró que fuera más rápido, no que cupiera más.', { c: 1 }],
            ['Vaso 3: en grumos, con el doble de agua. Ya no sobra nada.', { d: 1 }],
            ['Cambió lo que queda sin disolver: con más agua cabe más.', { e: 1 }],
          ], 'Si solo cambia el tiempo que tarda, es rapidez; si cambia lo que alcanza a disolverse, cabe más.'),
          xpHaz('hoja', 'Antes de cada cambio sobraban 8 g y tardaba 60 s. Toca los **dos** cambios que logran que **quepa más**.', { modo: 'toca', meta: [1, 3], paras: [['Cambio P: tarda 10 s y sobran 8 g'], ['Cambio Q: tarda 60 s y no sobra nada'], ['Cambio R: tarda 45 s y sobran 8 g'], ['Cambio S: tarda 70 s y sobran 2 g']], pista: 'No te guíes por el reloj: mira cuánto queda sin disolver.' }, 'Con Q y con S sobra menos: se disolvió más. P y R solo cambian el tiempo.')]],
        'Gases y semejantes': [['Paso a paso: desmentir con una oración',
          xpMira('dibujo', '**Desmentir** una frase es hallar una oración que no permite que sea cierta. Se busca por su **palabra clave**.', { dib: grasa, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
            ['Frase para revisar: «el agua sola quita la grasa».', { a: 1 }],
            ['La palabra clave es grasa. En un texto aparece esta oración.', { b: 1 }],
            ['Las dos no pueden ser ciertas a la vez: la frase queda desmentida.', { c: 1 }],
            ['Una oración sobre la sal habla de otra cosa: no sirve de prueba.', { d: 1 }],
            ['La prueba debe tocar el mismo asunto y decir lo contrario.', { e: 1 }],
          ], 'Busca la oración que habla de lo mismo que la frase falsa y la contradice.'),
          xpHaz('hoja', 'Frase falsa: «el alcohol y el agua no se mezclan». Toca la oración que la **desmiente**.', { modo: 'toca', meta: [0], paras: [['El alcohol antiséptico trae alcohol y agua bien repartidos'], ['El alcohol se evapora pronto sobre la piel'], ['El agua hierve a 100 °C junto al mar']], pista: 'Pregunta cuál de los hechos choca de frente con la frase.' }, 'Si vienen bien repartidos en un mismo frasco, sí se mezclan.')]],
        'Más difícil: leer la curva y enfriar': [
          ['Paso a paso: comparar dos series',
            xpMira('dibujo', 'Una **serie** es la misma medida repetida en varias condiciones. Aquí: cuánto cabe en 100 g de agua.', { dib: series, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
              ['Hay un polvo Y y un gas G, medidos a tres temperaturas.', {}],
              ['Del polvo Y caben 20 g a 10 °C, 40 a 40 y 80 a 70.', { a: 1 }],
              ['Compara el primero con el último: 80 es cuatro veces 20.', { b: 1 }, '$80 \\div 20 = 4$'],
              ['Del gas G caben 12, 8 y 5 mg, milésimas de gramo: al calentar, baja.', { c: 1 }],
              ['Si a 40 °C echas 30 g de Y, caben 40: se disuelve todo.', { d: 1 }],
              ['Antes de afirmar, mira de qué sustancia y de qué temperatura se habla.', { e: 1 }],
            ], 'Compara extremos para ver cómo cambia, y compara lo que echas con el máximo de esa temperatura.'),
            xpHaz('casillas', 'Del polvo C caben **50 g** a 10 °C y **90 g** a 40 °C, en 100 g de agua.', { filas: [{ tex: 'de 10 a 40 °C, sube', r: '40 g' }, { tex: 'echas 100 g a 40 °C, sobran', r: '10 g' }], fichas: ['40 g', '10 g', '50 g', '90 g', '140 g'], pista: 'Resta los dos máximos; para lo que sobra, usa el máximo de esa temperatura.' }, '$90 - 50 = 40$ g y $100 - 90 = 10$ g.')],
          ['Paso a paso: cambia la cantidad de agua',
            xpMira('dibujo', 'El máximo que cabe crece con el **agua**: con el doble de agua, el doble; con el triple, el triple.', { dib: triple, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 212 }, [
              ['Las tablas hablan de 100 g de agua, pero puedes tener otra cantidad.', {}],
              ['En 100 g de agua caben 60 g de un polvo.', { a: 1 }],
              ['Con 300 g de agua, tres veces más, caben tres veces 60: 180 g.', { b: 1 }, '$3 \\times 60 = 180$'],
              ['Si echas 130 g, se disuelven todos y todavía caben 50.', { c: 1 }, '$180 - 130 = 50$'],
              ['Como aún cabe más, esa disolución está insaturada.', { d: 1 }],
              ['Todo vale a la misma temperatura: si cambia, cambia el máximo.', { e: 1 }],
            ], 'Ajusta el máximo a la cantidad de agua y después compáralo con lo que echaste.'),
            xpHaz('dibujo', 'En **100 g** de agua caben **80 g** de un polvo. Pon cuánto cabe en **25 g** de agua.', { dib: (v, K) => vaso(K, 40, 14, 90, 80, 0.8, 16, 0) + K.t(85, 114, '100 g de agua', 's') + K.t(85, 132, 'caben 80 g', 's tg') + vaso(K, 232, 52, 56, 42, 0.8, v.c / 8, 0) + K.t(260, 114, '25 g de agua', 's') + K.t(260, 132, `¿${R(v.c)} g?`, 's tg'), v: { c: 80 }, metas: { c: 20 }, alto: 210,
              manijas: [{ k: 'c', min: 0, max: 100, paso: 5, et: 'lo que cabe en 25 g (g)' }], pista: 'Mira qué parte de 100 es 25 y toma esa misma parte del polvo.' }, '25 g es la cuarta parte del agua: cabe la cuarta parte de 80, que son 20 g.')],
          ['Errores sobre disoluciones',
            xpMira('dibujo', 'Antes del final, **cuatro errores** muy comunes sobre lo que se disuelve.', { dib: malBien([['lo disuelto se va', 'sigue ahí y pesa'], ['agitar sube el tope', 'solo apura'], ['igual con poca agua', 'cabe menos'], ['saturar exige sobra', 'puede no sobrar']]), v: { f1: 0, f2: 0, f3: 0, f4: 0 }, alto: 190 }, [
              ['Error 1: creer que lo disuelto desaparece. Sigue ahí y suma masa.', { f1: 1 }],
              ['Error 2: creer que agitar mucho hace caber más. Solo apura.', { f2: 1 }],
              ['Error 3: usar el mismo máximo aunque haya menos agua.', { f3: 1 }],
              ['Error 4: pensar que saturada exige algo en el fondo.', { f4: 1 }],
              ['Si tiene justo el máximo ya está saturada, aunque no se vea sobrante.', {}],
            ], 'Lo disuelto sigue ahí, el máximo depende de agua y temperatura, y agitar no lo cambia.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Si en 100 g de agua caben 60 g, en 50 g de agua caben 30 g'], ['Un vaso sin nada en el fondo nunca puede estar saturado'], ['Al disolver 8 g de sal, la masa del vaso sube 8 g'], ['Agitar sin parar aumenta el máximo que cabe']], pista: 'Piensa de qué depende el máximo, qué quiere decir saturado y adónde va lo disuelto.' }, 'Con la mitad del agua cabe la mitad, y lo disuelto sigue pesando.')],
        ],
      },
      practica: {
        'Paso a paso: a qué párrafo ir': ['donde-mirar'],
        'Paso a paso: el nombre de cada vaso': ['pista-tipo'],
        'Paso a paso: rapidez o capacidad': ['genero-o-cita'],
        'Paso a paso: desmentir con una oración': ['descarta-prueba'],
        'Paso a paso: comparar dos series': ['ajusta-alcance'],
        'Paso a paso: cambia la cantidad de agua': ['completa-solucion'],
        'Errores sobre disoluciones': ['caza-error'],
      },
      cierre: 'El máximo que cabe depende del agua y la temperatura; agitar solo apura; en frío cabe más gas.',
    });
  }
}
